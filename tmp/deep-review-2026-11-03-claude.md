# Deep Review v163 — 2026-11-03

**Branch:** `claude/deep-review-v163`, gebaut auf dem Kettenkopf v162 (`1dadfe5`).
**Status:** abgeschlossen. Cache v141, 111 Formeln, 120 Guard-Blöcke.

## Vorweg: der zugewiesene Worktree war 26 Versionen alt

Der Scheduled Task hat mir einen Worktree auf v136 (`781cdad`, identisch mit `origin/main`)
gegeben. Der eigentliche Kettenkopf ist `claude/deep-review-v162` (`1dadfe5`). Die Ahnenprüfung
über **alle** `refs/heads` und `refs/remotes` hat keine Spitze außerhalb dieses Kopfs gefunden, und
`781cdad` ist ein Vorfahre davon — es ist also nichts verlorengegangen. Ich habe auf den Kopf
gewechselt und von dort gebaut.

**Für dich offen:** `origin/main` steht weiter auf v136 und liegt damit 27 Versionen zurück. Die
ganze Lectures-Arbeit seit v100 ist ungepusht.

## Die Lücke dieses Durchgangs

Die Prüffrage kam aus v162: *Nennt eine Aussage über den Speicher eines Trainingsschritts
Aktivierungsposten, ohne den einen zu nennen, dessen Breite V ist und nicht d_model?*

**Antwort: ja — im Handout und in der App.**

A2 hat mit §3 eine eigene Sektion „Single-GPU Memory", und sie *misst*: §3.2 druckt
„Total size of saved tensors in single TransformerBlock: 3651.31 MiB" und rechnet daraus
„114 GiB of activations, just saved for backward". Alles, was dabei gezählt wird, liegt **in** einem
TransformerBlock — §3.1 schaut in eine RMSNorm, §3.1.1 fusioniert sie, §3.2.1 rekonstruiert ganze
Blöcke. Der Tensor am **Kopf** des Modells kommt in der ganzen Sektion nicht vor. A2 nennt ihn genau
einmal, in der Ideenliste des Leaderboards in §9 — „The base implementation is materializing the
full logits ([batch, seq_len, vocab_size])" — als Vorschlag für einen fusionierten Kernel, **ohne
eine einzige Zahl**.

Die App stand genauso: `B·T·V` kam null Mal vor, das Concept `resource-accounting` versprach
„Der Aktivierungsspeicher skaliert linear mit Batchgröße B, Sequenzlänge T, Schichten L und Breite
D: B·T·L·D" — eine Formel **ohne V** — und der Hinweis der Mission `compile-checkpoint` sagte sogar
„suche den dominanten Tensor außerhalb der checkpointed Region", ohne ihn zu benennen.

## Was jetzt dasteht: die Karte `activation-ledger`

Zweisprachig, mit Antwortschlüssel, kuratiert im Concept `checkpointing` (hinter `memory-state`) und
in Lecture 5 (hinter `global-memory-traffic`). Quellen: A2, Lecture 5.

Modell: `A_hidden = B·T·D·b`, `A_head = m·B·T·V·b`, `q = V/D`,
`M_peak(k) = ⌈L/k⌉·A_hidden + k·r + A_head`, `V* = (⌈L/k⌉·A_hidden + k·r)/(m·B·T·b)`.

### 1. Die Kennzahl, die keine Messung braucht

`q = V/D` sagt, wie viele Hidden-Aktivierungen **ein** Logit-Tensor wert ist — B, T und das
Zahlenformat kürzen sich heraus. Bei A2s xl ist das **3,90625**, in A2s Leaderboard-Config
**37,09375**. Über A2s fünf Tabellengrößen bei V = 10.000: 13,0208 / 9,7656 / 7,8125 / 3,90625 /
2,1701 — **am größten beim kleinsten Modell**, weil nur D wächst und V stehen bleibt. Das ist die
Gegenrichtung zu der Stelle, an der man suchen würde.

### 2. Ein Faktor, drei Auftritte

| | vor Checkpointing | nach Checkpointing (k = 1) |
|---|---|---|
| Blockstapel | 116.842,0000 MiB (= 114,1035 GiB) | 6.211,3125 MiB |
| Logit-Tensor | 312,5000 MiB | 312,5000 MiB |
| Anteil | 0,2675 % | 5,0311 % |
| Schwelle V* | 3.738.944 | 198.762 |

Checkpointing spart den Faktor **f = 18,8112** — und sowohl der Anstieg des Anteils als der Abfall
von V* sind **exakt f**. Der Grund ist allgemein: eine Ersparnis, die einen Summanden nicht anfasst,
hebt ihn relativ um genau den Faktor, um den sie den Rest senkt. Daraus folgt die Lehre, die über
A2 hinausgeht: **der Anteil eines unberührten Postens ist *vor* der Maßnahme kein Argument.**

### 3. Der Befund ist nicht der Verdacht

v162s Bild — V* liegt zwischen zwei realen Vokabularen — überträgt sich **nicht**. Bei A2s eigenem
V = 10.000 bleibt der Posten bei 5,0311 %, und V*(m = 1) = 198.762 liegt über jedem Vokabular, das
jemand baut. Dominant wird er erst am Vokabular: 16,0997 % bei V = 32.000 (A1s OpenWebText),
64,5274 % bei 128.256 (Llama-3), **76,4412 %** bei 151.936.

### 4. Das Leaderboard ist die Stelle, wo der Speicher wirklich klemmt

A2 §9 schreibt selbst: „It is intentionally difficult to fit the model in memory." Bei B = 2,
T = 32.768, bfloat16, V = 151.936, D = 4.096, L = 34:

- eine Hidden-Aktivierung: **512,0000 MiB**
- alle 34 Grenztensoren zusammen: **17,0000 GiB**
- der Logit-Tensor allein: **18,5469 GiB** → **1,0910-mal so viel wie alles, was Checkpointing
  stehen lässt**, und 30,6351 % des dauerhaften Trainingszustands von 65,0056 GB
  (N = 8,1257·10⁹ bei 8 Byte je Parameter)
- mit dem zweiten Tensor derselben Form, den Cross-Entropy im Peak hält: 37,0938 GiB, Faktor 2,1820

Und warum §4 trotzdem vor §3 steht: die Scorematrix ist dort **128,0000 GiB**, das 6,9014-fache des
Logit-Tensors. Das ist der Posten, den FlashAttention herausnimmt. **Danach** ist der Logit-Tensor
der größte verbliebene Einzeltensor.

### 5. Was ihn teilt — und was nicht

Nicht der Mikrobatch: B steht in **beiden** Posten, also lässt Gradient Accumulation das Verhältnis
unverändert. Das ist der scharfe Unterschied zu `rl-memory-copies`, wo k den Logit-Tensor gegen
einen Zustand teilt, der nicht an B hängt. Es teilt ihn nur ein Kernel, der LM Head und
Cross-Entropy verschmilzt — A2s eigener §9-Vorschlag, zu dem das Handout keine Zahl nennt.

### 6. Zwei Dinge, die beim Nachrechnen stolpern lassen

- **A2 §3.2 misst eine Konfiguration, die Tabelle 1 nicht listet.** Der Code setzt
  `num_heads = 16`, Tabelle 1 nennt für xl 32. `B·H·T²` ist der einzige Aktivierungsposten, der an
  H hängt: eine Scorematrix dieser Form ist bei 16 Heads 1.024,0000 MiB (28,0447 % des gemessenen
  Blocks) und bei 32 Heads 2.048,0000 MiB. Wer die 3.651,31 MiB mit Tabelle 1 nachmisst, bekommt
  aus diesem Grund eine andere Zahl.
- **Eine Zahlenkoinzidenz, die die Karte selbst ausschreibt.** `2·A_head` sind im Leaderboard
  37,0938 GiB, und `q` ist 37,09375 — dieselbe Zahl, weil `2·B·T·b·D` bei B = 2, T = 32.768, b = 2
  und D = 4.096 genau 2³⁰ ist, also die GiB-Umrechnung. Die beiden Zahlen messen Verschiedenes.

## Außerdem geschlossen

Der Term `Aktivierungsspeicher` im Concept `resource-accounting` trägt jetzt in beiden Sprachen
einen zweiten Satz, der den Posten der Form `[B, T, V]` benennt und sagt, dass er an der
Vokabulargröße hängt und nicht mit L wächst. Die Formel `B·T·L·D` bleibt stehen — sie beschreibt den
Blockstapel richtig —, ist aber nicht mehr als „der ganze Aktivierungsspeicher" ausgegeben.

## Verifikation

- **Guard `card activation ledger`** (neu, Suite 119 → 120 Blöcke): **462 Prüfungen** im neuen
  Block. V, D, L, B und A2s Default-Kontext 512 aus den Konstanten des `distributed-runtime`-Labs
  gelesen, r und der Grenztensor aus denen des `checkpoint-segments`-Labs; q als Identität an 24
  Kombinationen von Batch, Kontext und Zahlenformat mit geprüfter Gegenrichtung; Anteilsanstieg und
  V*-Abfall je als Identität gleich f (an 10 Kombinationen von m und V, nicht am gedruckten Punkt);
  V* als Definition an 8 Blockanteilen und umgekehrt proportional zu m; die Leaderboard-Aussagen als
  **strikte Ungleichungen, die kippen**, sobald das Vokabular auf A2s Tabellenwert fällt; die
  Parameterzahl gegen A2s eigenes Wort „8B" über die Formel von `transformer-ledger`; die drei
  Sätze, auf die sich die Karte beruft, mit ausgeschnittener eigener Karte je auf genau eine
  Fundstelle gepinnt; neun Fixtures und eine Kontrolle.
- **Volle Suite:** alle 120 Blöcke grün.
- **Mutationstest:** **84 Mutationen, 0 entkommen, 0 inert**, 4 Kontrollmutationen grün, Kontrolle
  vor und nach grün (Schlankfassung, 0,3 s je Lauf).
- **Kein Browsertest** (unbeaufsichtigter Lauf). Ersatz: headless Render der Karte in beiden
  Sprachen über eine Sandbox, die das ganze Seitenskript auswertet und `renderFormulaDetail`,
  `formulaAccordion` und `formulaLearningSequence` ruft. Detailseite 17.674 Zeichen DE / 17.283 EN,
  Akkordeon 17.800 / 17.487, Lernsequenz 8.382 / 8.258; jeder Tagname in beiden Sprachen
  ausbalanciert; alle 42 Figuren je Sprache vorhanden, 0 aus der anderen Sprache, kein `undefined`,
  `NaN`, `[object Object]` oder uninterpoliertes Template.

## Was das für den Lernpfad bringt

Die Karte sitzt genau dort, wo A2 dich das Gegenteil denken lässt. Wenn du A2 §3 durcharbeitest und
danach `gradient_checkpointing` schreibst, hast du nach dem Handout gelernt, dass Aktivierungsspeicher
mit B, T, D und L wächst — und dein Peak sinkt trotzdem nicht so weit wie erwartet. Die Karte sagt
dir vorher, welcher Tensor das ist, wie groß er ist, warum Checkpointing ihn nicht erreicht, und
warum er in A2s eigenem Leaderboard der größte Posten ist, den die Sektion über Speicher gar nicht
erwähnt. Das ist der Unterschied zwischen „ich kenne die Technik" und „ich weiß, wogegen sie nicht
hilft" — und genau darauf läuft A2s eigene Fehlersuchspur hinaus.
