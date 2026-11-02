# Deep Review 2026-11-02 — wie viele Kopien des Modells gleichzeitig im Speicher liegen

Geplanter Lauf, Branch `claude/deep-review-v162`, gebaut auf dem Kettenkopf v161 (`5e5e307`).
Der zugewiesene Worktree stand auf v136 (`781cdad` = `origin/main`); die Ahnenprüfung über **alle**
`refs/heads` und `refs/remotes` fand keine Spitze außerhalb des Kopfs. Weil v161 schon in einem
anderen Worktree ausgecheckt war, lief die Arbeit über `git worktree add -b` im Scratchpad. Das
Haupt-Checkout trägt seit dem Leseposition-Merge unveränderte uncommittete Arbeit, also keine
laufende Parallelsession.

## Der Hebel

v161 hat A5s Laufzeitseite geschlossen und diese Prüffrage hinterlassen:

> Nennt eine Aussage über einen RL-Lauf eine Modellgröße oder eine Batchbreite, ohne dass
> irgendwo stünde, wie viele Kopien des Modells dabei gleichzeitig im Speicher liegen?

Die Antwort war durchgehend ja. Gegen `5e5e307` gemessen:

| gesucht | Fundstellen in der App |
| --- | --- |
| `gpu_memory_utilization` | 0 |
| „Kopien des Modells" | 0 |
| Summe des Speichers eines RLVR-Systems | keine Karte |

`memory-state` rechnete den Trainingszustand je Parameter, `kv-cache` den Cache — aber niemand
addierte sie für einen RL-Lauf, und das Concept `rlvr-systems` listete Current Policy, Old Rollout
Policy, Reference Policy, Verifier und Critic auf, **ohne zu sagen, welche davon in A5s Lauf
überhaupt Parameter hat**.

## Der Fundort ist A5s eigene Begründung

§4.2.4 rechtfertigt den einzigen Speichereingriff des ganzen Assignments mit einem Satz ohne Zahl:

> „our GPU will not have enough memory to compute the gradient on the entire batch at once"

und setzt `gradient_accumulation_steps = 32`. §4.2.2 legt gleichzeitig fest, dass das Modell
zweimal dasteht — „the Hugging Face model and optimizer on one GPU for training, and vLLM (which
includes the model and kv cache) on the other GPU" — und §6.4 spricht von „our GPUs".

## Die Inventur

A5s Ladecode ist `torch_dtype=torch.bfloat16` plus ein blankes `torch.optim.AdamW` über
`policy.parameters()`. Damit liegt alles im Parameterformat:

| Gerät | Tensoren | Byte je Parameter | bei N = 1·10⁹ |
| --- | --- | --- | --- |
| 0 (Training) | Gewichte, Gradienten, exp_avg, exp_avg_sq | 8 | 8,0000 GB |
| 1 (vLLM) | Gewichte | 2 | 2,0000 GB |
| **zusammen** | **5 Kopien** | **10** | **10,0000 GB** |

**80,0000 %** der parameterproportionalen Bytes liegen auf dem Trainingsgerät. Einen fp32-Master
gibt es nicht: `memory-state` führt M_master als *optionalen* Term, und A5 setzt ihn auf null — ein
Mixed-Precision-Wrapper machte daraus 16 statt 8 Byte, Faktor 2.

## Der Eingriff des Handouts teilt keine dieser fünf Kopien

Gradient Accumulation teilt `M_logits = (B/k)·L·V·b_log`, und der Logit-Tensor enthält **keinen
einzigen Parameter**. Von den 8 Byte je Parameter teilt k nichts.

Der Posten, der die Mikrobatchgröße bestimmt, hängt am **Vokabular**. Bei k = 1 wäre er
256·512·V·2 = 262.144·V Byte und übersteigt den ganzen dauerhaften Trainingszustand ab

> **V\* = 8·10⁹/262.144 = 30.517,578125**

Diese Schwelle liegt **zwischen den zwei Vokabularen, mit denen A1 selbst trainiert**:

| V | M_logits(k=1) / M_train | M_logits(k=1) |
| --- | --- | --- |
| 10.000 (A1 TinyStories) | 0,3277 | 2,6214 GB |
| 32.000 (A1 OpenWebText) | **1,0486** | 8,3886 GB |
| 128.256 (Llama 3) | 4,2027 | 33,6215 GB |

V\* wandert proportional zu k. Mit A5s k = 32 liegt sie bei **976.562,5** — eine Vokabulargröße,
die niemand baut —, und der Tensor fällt auf 0,2621 GB, also 3,2768 % des Trainingszustands.
**Die Mikrobatchgröße 8 ist am Vokabular bemessen, nicht an den Parametern**, und das Handout nennt
keine dieser Zahlen.

## Off-Policy kostet keine Kopie

Das Gegenstück zu v161. `old_log_probs` sind B·L = 131.072 Zahlen, in fp32 **524.288 Byte**: gegen
eine Gewichtskopie von 2,0000 GB der Faktor **3.814,6973**, also 0,0262 %. Die alte Policy ist kein
Tensor von Modellgröße, sondern eine eingefrorene Zahlenspalte; §6 kostet einen Forward (genau σ
aus `rollout-cost-split`) und an Speicher praktisch nichts. **Die zweite Modellkopie, die A5
wirklich hält, legt §4.2.2 an — lange vor jedem Off-Policy-Schritt.**

## Warum fünf und nicht elf

| Lauf | trainierbar (4 je) | eingefroren (1 je) | Servierkopie | Summe |
| --- | --- | --- | --- | --- |
| PPO-RLHF | Policy, Critic | Reward Model, Reference | 1 | **11** |
| A5 (RLVR) | Policy | — | 1 | **5** |

Faktor **2,2000**. Der Verifier ist Code mit null Parametern, das Gruppenmittel ersetzt den Critic,
und einen KL-Term gegen eine Reference Policy verlangt A5s Rollout-Loop nirgends. Belegt ist das an
A5s eigener Problemliste: unter den 28 Problemen der RL-Sektion heißt keines Critic, Value Function
oder KL, und die einzige feste Reference Policy gehört zum DPO-Pfad (`dpo_loss`, `dpo_training`),
der kein Rollout hat. **Der Speicher eines RLVR-Laufs ist billig, weil drei von PPOs vier Modellen
fehlen.**

## Die Gewichtssynchronisation ist umsonst — aus demselben Grund, aus dem der Schritt langsam ist

`sync_policy_weights` kopiert je Rollout-Schritt 2,0000 GB von Gerät 0 nach Gerät 1, über 200
Schritte 400,0000 GB. Ein Dekodierschritt liest denselben Gewichtssatz einmal, 512 Schritte lesen
ihn 512-mal, also 1,0240 TB: die Synchronisation ist davon **genau 1/512 = 0,1953 %**.

Dieselbe Dekodiertiefe L, die v161 als Preis der 9 Sekunden benannt hat, macht hier die
Synchronisation vernachlässigbar — und das Verhältnis braucht **keinen einzigen Datenblattwert**,
was es schärfer macht als jede Bandbreitenrechnung.

## Eine Korrektur an v161s Karte, nicht an ihrer Rechnung

`0,0025 B200-Stunden` sind **9,0000 Geräte-Sekunden**, und A5 belegt je Lauf **zwei** Geräte.

| Größe | v161 | korrigiert |
| --- | --- | --- |
| Geräte-Sekunden je Rollout-Schritt | 9,0000 | 9,0000 |
| Wall-Clock je Rollout-Schritt | 9,0000 s | **4,5000 s** |
| lockerste Schranke je Dekodierschritt | 17,5781 ms | **8,7891 ms** |
| FLOPs-Decke am dichten Peak | 2,0250·10¹⁶ | unverändert |

Die FLOPs-Decke bleibt **richtig**, weil eine Decke in Geräte-Sekunden gerechnet wird; falsch war
allein das Wort „s". `dims` jener Karte trägt jetzt einen eigenen Punkt (7), der die Einheit
benennt und auf die neue Karte zeigt — und der neue Guard liest die Figur dort mit **gepinnter
Fundstellenzahl 1** zurück, statt sie ein zweites Mal zu tippen.

Dasselbe Muster hat v160 schon bei A3 gesehen: „12 B200-hours" neben `total_budget_seconds =
43.200`, und beides fällt nur zusammen, wenn die API je Experiment genau eine B200 stellt.

## Und keine Phase benutzt beide Geräte

Synchronisieren, 256 Antworten generieren, 32 Optimizer-Schritte: während der Generierung steht
Gerät 0, während des Trainings Gerät 1. **Höchstens 50,0000 % der Geräte-Sekunden der Zuteilung
arbeiten** — und auf einem einzigen Gerät bräuchte man 8 + 2 = 10 Byte je Parameter plus KV-Cache
plus Logit-Tensor gleichzeitig. Die Trennung auf zwei Geräte ist in A5 keine Geschwindigkeits-,
sondern eine **Speicherentscheidung**.

## KV ist der einzige Posten ohne Betrag, und das ist der Befund

`gpu_memory_utilization = 0.9` ist in der vLLM-Schnittstelle festgelegt, die Gerätegröße M_HBM in
keiner Zeile von A5. Die Karte schreibt diese Grenze aus statt sie zu überdecken: KV ist das, was
nach den Gewichten von dem reservierten Anteil übrig bleibt, und mehr lässt sich aus dem Handout
nicht sagen.

## Der Guard

`card rl memory copies`, Suite 118 → 119 Blöcke, 133.493 Prüfungen (376 im neuen Block).

- B, Mikrobatch und Schrittzahl aus den Konstanten des `offpolicy-clip`-Labs gelesen, L aus
  `pruning-denominator`s Antwort in beiden Sprachen — keine Zahl des Handouts ist getippt.
- V\* als **Definition** gehalten: `M_logits(V*) == M_train` an 25 Kombinationen von N und k, und
  an 7 k-Werten als proportional zu k gemessen.
- Die Kopienzahl und vier Verhältniszahlen über 5 Parameterzahlen **bitgleich invariant**, während
  alle drei N-abhängigen Beträge an jeder wandern — beide Richtungen, sonst messe die Invarianz
  nichts.
- Der Straddle von V\* zwischen A1s zwei Vokabularen, mit allen drei Vokabularen als im Markup
  vorhanden geprüft.
- Die Geräte-Sekunden-Figur aus `rollout-cost-split` mit gepinnter Fundstellenzahl 1 zurückgelesen,
  plus die Forderung, dass jene Karte ihre eigene Einheit benennt.
- `memory-state`s *optionaler* M_master-Term und `kv-cache`s Existenz als Träger der Modellgrenzen
  geprüft.
- A5s Problemliste segmentweise gegen Critic, Value, KL und Reference durchgesehen.
- Position per `indexOf` plus Vorgänger, nie als Index vom Ende.
- Alle Figuren beider Sprachen in Reihenfolge, mit drei gepinnten Fundstellenzahlen für die
  mehrfach gedruckten; neun Richtungen ohne Zahl eigens gehalten.
- Acht Fixtures und eine Kontrolle, bei jedem Lauf.

## Ein Guard-Defekt im Block von v161

Gefunden durch das Anhängen selbst: `card rollout cost split` pinnte seine eigene Karte als
**letzten** Eintrag von `rlvr-systems` **und** von Lecture 16. Das ist exakt das Muster, das v160 in
vier Blöcken und v161 in `card kimi length` korrigiert hat — diesmal im Block, der die Lehre
aufgeschrieben hat. Pinnt man die Position als Index vom Ende, prüft man zwei Dinge auf einmal: die
Nachbarschaft, die der Kommentar begründet, und zusätzlich, dass nie etwas angehängt werden darf —
was die Regel „neue Karte ans Ende" direkt verbietet.

Umgeschrieben statt gelockert: `indexOf`, die Vorgänger, auf die sich der Kommentar beruft
(`gspo-ratio`/`dpo` bzw. `kimi-length-reward`/`ppo-clip`), und „nicht an Position null".

## Mutationstest

**87 Mutationen, 0 entkommen, 0 inert** (jeder Anker vor dem Mutieren auf genau eine Fundstelle
geprüft, also hat jede Mutation wirklich etwas geändert), 4 Kontrollmutationen grün: `RS_GROUP`
(das `group_size`, das nur `rollout-cost-split` liest), ein Feld von `rollout-cost-split`, das
dieser Block nicht liest, der Titel von `memory-state`, und die eigenen `aliases`.

Drei Lehren aus dem ersten Durchgang:

1. **Ein Guard-Formatter ohne Tausendertrennung prüft einen String, den der Leser nie sieht.**
   „3.814,6973" braucht gruppierende *und* lokalisierte Formatierung, genau wie `fixedNum` der App.
   Ein `toFixed`-Nachbau findet die Figur gar nicht — und hätte ohne den ersten Fehlschlag jede
   Mutation dieser Stelle durchgelassen.
2. **Eine Zahl neben ihrer Zählung in Prosa ist zweimal mutierbar.** „8,0000 GB in vier Tensoren":
   der Betrag war gehalten, das Wort „vier" nicht, und „Fünf Kopien" zwei Sätze weiter deckte die
   Lücke zu.
3. **Die Richtung einer Kopie ist eine eigene Behauptung.** „von Gerät 0 nach Gerät 1" war nicht
   gehalten; eine umgekehrte Synchronisation wäre eine andere Aussage über dieselben Bytes.

## Kein Browsertest

In geplanten Läufen gesperrt. Ersatz: headless Render über eine Sandbox, die das ganze Seitenskript
auswertet und `renderFormulaDetail`, `formulaAccordion` und `formulaLearningSequence` ruft — mit
`activateCourseLanguage` als echtem Sprachumschalter, weil `currentLanguage` allein die
Inhaltspakete nicht tauscht (der erste Versuch rendert sonst beide Male Englisch, und genau das hat
die Figurenprüfung gezeigt).

| Ansicht | DE | EN | Tagpaare |
| --- | --- | --- | --- |
| Detailseite | 18.809 Zeichen | 18.455 | 106 |
| Akkordeon | 18.900 | 18.644 | 91 |
| Lernsequenz | 9.078 | 8.990 | 55 |

Alle 25 geprüften Figuren je Sprache vorhanden, **0 aus der anderen Sprache**, alle Tagpaare
ausbalanciert, kein `undefined`, `NaN`, `[object Object]` oder uninterpoliertes Template.

**Grenze dieser Messung:** die UI-Rahmung um die Karte (Primer-Überschriften, Begriffsliste) setzt
der DOM-basierte Übersetzer der App und bleibt headless in der Bootstrap-Sprache. Dafür stehen
`panel i18n` und `english render` der vollen Suite.

## Cache und Zählstände

Cache-Bump auf **v140** (sw.js zweimal, index.html zweimal, README); README 109 → 110 Formeln. Dazu
die vier Kommentarzahlen, die `accordion route` aus den Daten zurückrechnet: 110 Detailseiten, 344
Akkordeon-Instanzen in der Aufteilung 110 Tafelwerk / 102 Lectures / 132 Konzeptseiten, 347 im
Maximum.

## Offener Rest für den Menschen

Unverändert: der Push nach `origin/main`. `main` steht seit v99 plus dem Leseposition-Merge auf
`781cdad` und trägt die Lectures-Arbeit seit v100 nicht.

## Nächster Hebel

Dieselbe Prüffrage an A2. A2 §8 rechnet Kommunikationsschranken für eine 8B-Konfiguration und das
Leaderboard nennt `d_model = 4096`, `d_ff = 11008`, Batch 2 × Kontext 32768 — aber nach dieser
Karte ist klar, dass der Logit-Tensor bei genügend großem Vokabular jeden Aktivierungsposten
dominiert, und A2s Speicheranalyse rechnet ihn nirgends. Prüffrage: nennt eine Aussage über den
Speicher eines Trainingsschritts einen Aktivierungsposten, ohne den einen zu nennen, der am
Vokabular statt an d_model hängt? Das `comm-crossover`-Lab und `zero-stage-ceiling` sind die Orte,
an denen das auffallen müsste.
