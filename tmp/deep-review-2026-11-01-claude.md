# Deep Review 2026-11-01 — welcher Teil eines RL-Schritts überhaupt lernt

Branch `claude/deep-review-v161`, gebaut auf dem Kettenkopf v160 (`250b60c`).
Geplanter Lauf, Iteration Counter 40 → 41.

## Der Hebel

v160 schloss die Brücke von Wall-Clock-Stunden zu FLOPs und notierte als nächsten Hebel die
A5-Laufzeitaussagen gegen dieselbe Brücke. Prüffrage: nennt eine Aussage über RL-Kosten eine
Zeit, ein Budget oder eine Hardware, ohne dass irgendwo stünde, welcher Anteil davon Generierung
(Vorwärtsläufe mit KV-Cache) und welcher Gradientenarbeit ist?

Die Antwort ist: ja, durchgehend — und die Quellen sagen selbst, dass es darauf ankommt.
Lecture 16 schreibt auf Folie 57: „Systems and utilization aspects of RL are very important. Why
is RL hard to make efficient? • On policy = rollouts, which means (slow) inference". A5 §6 macht
daraus die Leitfrage der ganzen Off-Policy-Sektion: „Does making training off-policy actually make
it faster, and to what extent do we lose stability?"

## Was fehlte

Für die Stabilitätshälfte hatte die App Zahlen — Clip Fraction, Staleness, leere Schritte, das
Nullsignal einer Gruppe. Für die Geschwindigkeitshälfte keine. Gegen `250b60c` gemessen:

| gesucht | Treffer in `index.html` |
| --- | --- |
| `2ND` | 1 (ein Prosa-Primer) |
| `6ND` | 74 |
| `0,0025` | 0 |
| `Rollout-Schritt` | 0 |
| `9 Sekunden` | 0 |
| `zero-advantage` | 0 |

Das Concept `off-policy` trug die Kostenaussage zweimal qualitativ: „Mehr Minibatch-Epochen pro
Rolloutbatch **sparen Inferenz**" und „Um **Inferenzzeit zu sparen**". Keine Zahl.

Der eigentliche Defekt ist ein **Bezugspunkt**. Das `offpolicy-clip`-Lab rechnet A5 §6.4 sehr
genau durch — es zählt `oldPasses`, prüft `p⁸ + (1−p)⁸`, nennt die 51.200 Antworten eines Laufs —
und preist den zusätzlichen Forward für `old_log_probs` mit „+33,33 % Rechenzeit im Training bei
Forward : Backward = 1 : 2". Das ist ein Anteil **des Trainingsschritts**. Die Generierung
derselben 256 Antworten hat in keiner Zeile des Labs einen Preis. Die RL-Sektion bepreiste also
einen Teil und nannte sein Ganzes nicht.

## Die neue Karte `rollout-cost-split`

DE/EN mit Antwortschlüssel, Quellen `a5`, `l16`, `a4`, angehängt an das Concept `rlvr-systems`
und an Lecture 16.

```
F_gen  = 2·N·D_gen
F_grad = (6φ + 2r)·N·D_gen
σ      = F_gen/(F_gen + F_grad) = 1/(1 + 3φ + r)
Dekodiertiefe je Update = L·tb/B
```

φ = 1 − p^k − (1−p)^k bei `baseline = "mean"`, φ = p bei `baseline = "none"` (RFT);
r = 1, wenn die Variante `old_log_probs` braucht.

### σ ist der scharfe Anker

σ hängt allein an φ und r. Über 5 Parameterzahlen (10⁶ bis 7·10¹⁰) mal 4 Tokenmengen (1.024 bis
2³³) bleibt es bitgleich konstant, während beide FLOPs-Beträge an jeder der 20 Kombinationen
wandern. Beide Richtungen sind geprüft: eine Invarianz, bei der sich auch die Beträge nicht
bewegen, würde nichts messen.

### Die 25 % sind ein Grenzwert, kein Wert

Bei voller Beteiligung ist Generierung genau 25,0000 %, weil 2/(2+6) = 1/4 — und das ist die
kleinste Zahl, die je herauskommt, weil Pruning nur den Nenner angreift. φ = 1 ist unerreichbar:
bei k = 8 wird φ bei p = 0,5 maximal (0,9921875, Ort über 999 Stützstellen gemessen), also ist
σ ≥ 25,1473 % und der Gradientenanteil ≤ 74,8527 %.

| Betriebspunkt | φ | σ |
| --- | --- | --- |
| volle Beteiligung | 1 | 25,0000 % |
| baseline mean, p = 0,5 | 0,9921875 | 25,1473 % |
| baseline mean, p = 0,25 (benotet) | 0,8998718262 | **27,0298 %** |
| dito mit `old_log_probs` | 0,8998718262 | 21,2783 % |
| RFT, p = 0,25 (benotet) | 0,25 | **57,1429 %** |
| RFT, Umschlagpunkt | 1/3 | 50,0000 % |

**RFT kippt die Mehrheit.** Bei `baseline = "none"` fällt jede Antwort mit Reward null weg, also
ist φ = p. Der Umschlagpunkt liegt exakt bei p = 1/3 und ist von beiden Seiten auf 1e-9 gemessen;
A5s benotetes Ziel von „at least 25%" liegt darunter. Bei den benoteten 25 % geht die Mehrheit
der Arithmetik ins Erzeugen.

### Der zusätzliche Forward kostet genau eine Generierung

`old_log_probs` läuft über den ganzen Rollout-Batch ohne Backward: 2ND — genau so viel wie das
Erzeugen derselben Antworten. Als Identität über 9 Kombinationen von N und D belegt. Deshalb wird
der Schritt um **exakt σ** teurer, und das „kein Zufall" der Karte ist gemessen statt behauptet.

### Das Lab-Drittel braucht zwei Korrekturen in entgegengesetzte Richtungen

`rsPlan` rechnet `extraCost: oldPasses / (3 * micro)` — es zählt Mikrobatches und kennt dort kein
φ. Das „+33,33 %" bezieht sich also auf den **ungeprunten** Trainingsterm 6ND. Gegen den Term,
der bei p = 0,25 wirklich läuft, sind es 32.768/88.461 = **37,0423 %** (mehr als ein Drittel),
gegen den ganzen Schritt dagegen **27,0298 %** (weniger). Das Lab nennt keine der beiden.

## Die Nutzlast: A5s drei Budgetzeilen sind eine Identität

| Problem | B200-Stunden | Läufe | Schritte | je Schritt |
| --- | --- | --- | --- | --- |
| `grpo_experiments_standard_on_policy` | 2 | 4 | 800 | 0,0025 h = 9,0000 s |
| `grpo_experiments_variants_on_policy` | 8 | 16 | 3.200 | 0,0025 h = 9,0000 s |
| `grpo_experiments_off_policy` | 8 | 16 | 3.200 | 0,0025 h = 9,0000 s |

Drei Zeilen, drei Algorithmenfamilien, ein Preis — obwohl die Gradientenarbeit zwischen RFT und
einer reweighteten Off-Policy-Variante um den Faktor **4,9328** auseinanderliegt. Die Budgets sind
nicht getippt, sondern aus `HANDOUT_PROBLEMS` gelesen, das sie schon trug. Die Identität bricht an
vier abweichenden Laufzahlen. Die zwei Zeilen mit 4 B200-Stunden (`grpo_learning_rate`,
`grpo_prompt_ablation`) sind mit Grund ausgenommen — das Handout lässt ihre Seedzahl ausdrücklich
offen — und dieser Grund ist selbst geprüft.

### Gegen v160s Brücke ist der Preis nicht die Arithmetik

Beim nominellen N = 1·10⁹ kostet ein Rollout-Schritt 9,6983·10¹⁴ FLOPs (2,6214·10¹⁴ Generierung
plus 7,0769·10¹⁴ Gradientenarbeit), mit `old_log_probs` 1,2320·10¹⁵.

| Schranke für 9 s | FLOPs | davon braucht der Schritt |
| --- | --- | --- |
| dichter BF16-Peak der B200 (2,25 PFLOP/s) | 2,0250·10¹⁶ | 4,7893 % (Decke = 20,8799-fach) |
| A4s gemessene Rate (384,7575 TFLOP/s) | 3,4628·10¹⁵ | 28,0070 % |
| dito, teuerste Variante | 3,4628·10¹⁵ | 35,5773 % |

Peak und Rate sind aus `wallclock-bridge` **zurückgelesen** statt ein zweites Mal getippt, in
beiden Sprachen.

### Was die 9 Sekunden stattdessen kaufen, ist Tiefe

512 Dekodierschritte laufen hintereinander, 200-mal über den Lauf, also 102.400 sequenzielle
Schritte — in jeder Variante dieselbe Zahl. Die Dekodiertiefe je Optimizer-Update ist L·tb/B:
512 im On-Policy-Lauf gegen 16 im 32-fachen Off-Policy-Lauf, **Faktor 32**. „Inferenz sparen"
heißt hier nicht weniger Rechnen, sondern dasselbe Rechnen auf 32-mal so viele Updates verteilt.
Dieselben 256 Antworten, in beiden Fällen Mikrobatches von 8: die Forward-Backward-Arbeit je
Rollout-Batch ist identisch, nur die Zahl der Updates geht von 1 auf 32.

### Vierter Fallstrick mit eigener Zahl

A5 verlangt alle 10 Rollout-Batches eine Evaluation über mindestens 1.024 Beispiele. Über 200
Schritte sind das 20·1.024 = 20.480 Generierungen gegen 51.200 Trainings-Rollouts: **28,5714 %
aller erzeugten Antworten des Laufs tragen keinen Gradienten**, und sie legen 40,0000 % obendrauf.
Die Regel dahinter ist VAL/(every·B) und keine getippte Zahl.

## Guard `card rollout cost split`

Neu, Suite 117 → 118 Blöcke, **1.471 Prüfungen**. Nichts Wesentliches ist getippt:

- B, group_size, Mikrobatch und Schrittzahl aus den Konstanten des `offpolicy-clip`-Labs,
- D_gen aus `pruning-denominator`s Antwort in **beiden** Sprachen,
- die Budgets aus `HANDOUT_PROBLEMS`,
- Peak und gemessene Rate aus `wallclock-bridge` in beiden Sprachen,
- die drei tragenden Lab-Ausdrücke (`uniform`, `extraCost`, `oldPasses`) im Markup verlangt.

Dazu: die geschlossene Form gegen den Quotienten an 20 Betriebspunkten; σ über N und D invariant
in beide Richtungen; Umschlagpunkt und Ort des φ-Maximums von beiden Seiten; die 2ND-Identität
über 9 Kombinationen; Position als letzte Karte in `rlvr-systems` **und** in Lecture 16; alle
Figuren beider Sprachen in Reihenfolge, mit gepinnten Fundstellenzahlen für die sieben doppelt
gedruckten.

**Acht Richtungen ohne Zahl** sind eigens gehalten, weil jede Figurenliste für sie blind ist:
„hängt weder an N noch an D_gen", „obere Schranke für den Generierungsanteil", „nicht weniger
Arithmetik, sondern weniger Wartezeit je Update", „die kleinste Zahl ist, die je herauskommt",
„die Forward-Backward-Arbeit je Rollout-Batch ist identisch", „die Verhältniszahlen hängen nicht
daran", „nicht von der Arithmetik bestimmt", „kann einen Preis nicht senken, der nicht an
Gradientenarbeit hängt".

## Mutationstest

**72 Mutationen, 0 entkommen, 0 inert**, 4 Kontrollmutationen grün (eine andere Zahl in derselben
Karte, aus der dieser Block D_gen liest; eine Zahl in einem Feld von `wallclock-bridge`, das
dieser Block nicht liest; ein nicht tokenisiertes Wort in der neuen Karte; eine fremde
Lab-Konstante). Schlankfassung: 0,31 s je Lauf statt 101 s.

Zwei Lehren aus dem ersten Durchgang:

1. **Die Rücklese-Prüfung war blind.** `includes("384.7575")` auf `wallclock-bridge`s Beispiel
   ließ die Mutation einer Fundstelle durch, weil die Karte ihre Rate zweimal druckt und die
   zweite für die erste bürgte. Jetzt müssen **alle** TFLOP/s-Figuren jener Karte A4s Rate sein,
   und der dichte Peak muss **genau einmal** dastehen.
2. **Eine Kontrolle war falsch gewählt, nicht zu groß.** Sie mutierte genau die Zahl, die der
   gehärtete Rücklese-Block danach zu Recht sieht. Ersetzt durch eine Zahl in einem Feld, das
   dieser Block nicht liest.

## Drei Funde der bestehenden Suite

Jeder davon ein echter, und jeder von einem Guard, der genau dafür gebaut war.

1. **`accordion route`** rechnet vier Kommentarzahlen aus den Daten zurück und hält sie gegen den
   Quelltextkommentar, der sie erklärt. Mit der neuen Karte wandern sie auf 109 / 341 / (109, 101,
   131) / 344 und wurden mitgezogen.
2. **`card comma lists`** fing `0,0025` im `aliases`-Feld der neuen Karte. Das Feld hat keinen
   englischen Zwilling, also kann nichts entscheiden, ob das Komma ein Dezimal- oder ein
   Listentrenner ist — genau die Lücke, für die der Sweep gebaut ist. Ersetzt durch „9 sekunden je
   rollout-schritt".
3. **`card kimi length`** pinnte seine Karte als **letzten** Eintrag der Formelliste von Lecture 16.
   Das ist dasselbe Muster, das v160 in vier anderen Blöcken korrigiert hat: es prüft zwei Dinge auf
   einmal — die Nachbarschaft, die sein Kommentar begründet, und zusätzlich, dass nie etwas
   angehängt werden darf, was die Regel „neue Karte ans Ende" direkt verbietet. Umgeschrieben statt
   gelockert: `indexOf` plus die beiden Vorgänger, auf die sich der Kommentar beruft
   (`grpo-variants`, `ppo-clip`), und zusätzlich, dass die Karte nicht an Position null steht.

## Ein Sachfehler im eigenen Entwurf

Vor dem Guard gefunden: der erste Text schrieb, Off-Policy lasse „die Arithmetik je Update
steigen". Falsch — je Update **sinkt** sie um Faktor 32; was steigt, ist die Arithmetik je
Rollout-Batch, und nur durch `old_log_probs`. In beiden Sprachen korrigiert.

## Kein Browsertest

In geplanten Läufen gesperrt. Ersatz: headless Render der Karte in beiden Sprachen über eine
Sandbox, die das ganze Seitenskript auswertet und `renderFormulaDetail`, `formulaAccordion` und
`formulaLearningSequence` ruft.

| Ansicht | DE | EN |
| --- | --- | --- |
| Detailseite | 18.447 Zeichen | 17.931 |
| Akkordeon | 18.511 | 17.961 |
| Lernsequenz | 8.575 | 8.326 |

Je 101 ausbalancierte Tagpaare, alle 31 geprüften Figuren je Sprache vorhanden, kein `undefined`,
`NaN`, `[object Object]` oder uninterpoliertes Template, und je 5 eigene Kartensätze vorhanden
gegen 0 aus der anderen Sprache.

**Grenze dieser Messung:** die UI-Rahmung um die Karte (Primer-Überschriften, Begriffsliste) wird
vom DOM-basierten Übersetzer der App gesetzt und bleibt headless in der Bootstrap-Sprache. Dafür
stehen `panel i18n` und `english render` der vollen Suite.

## Cache und Zählstände

Cache-Bump auf **v139** (sw.js zweimal, index.html, README); README 108 → 109 Formeln. Dazu die
vier Kommentarzahlen, die `accordion route` nachrechnet: 109 Detailseiten, 341 Akkordeon-Instanzen
in der Aufteilung 109 Tafelwerk / 101 Lectures / 131 Konzeptseiten, 344 im Maximum. Diese vier hat
der erste vollständige Suite-Lauf gefunden — der Guard liest sie aus den Daten zurück und hält sie
gegen den Quelltextkommentar, der sie erklärt.

## Nächster Hebel

Dieselbe Frage an A5s Speicherseite. A5 trainiert eine 1B-Policy, hält laut `rlvr-systems`
gleichzeitig Current Policy, eingefrorene Old Rollout Policy, feste Reference Policy und einen
vLLM-Server mit KV-Cache, und das Handout nennt dafür keine Zahl. Die App rechnet mit
`memory-state` AdamW-Speicher und mit `kv-cache` den Cache, aber nirgends die Summe eines
RLVR-Systems gegen den Speicher eines Geräts. Prüffrage: nennt eine Aussage über einen RL-Lauf
eine Modellgröße oder eine Batchbreite, ohne dass irgendwo stünde, wie viele Kopien des Modells
dabei gleichzeitig im Speicher liegen?
