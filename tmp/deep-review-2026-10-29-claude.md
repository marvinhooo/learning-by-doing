# Deep Review v159 — was der Lauf von deinen Tokens überhaupt liest

**Optimizer-Annahmen-Sweep, Teil 6 (Abschluss, A4).** Geplanter Lauf, 2026-10-29.
Branch `claude/deep-review-v159` auf dem Kettenkopf v158 (`b5efafc`).

## Der Hebel

Teil 6 war die eine Stelle, die der Sweep noch nicht berührt hatte: **A4**. Die Teile 2 bis 4
fragten nach Lernratenregeln, Teil 5 nach Zustandsgrößen. Die Frage an A4 lautete: unterstellt eine
Aussage über Tokenmengen oder Epochen stillschweigend einen Optimizer?

**Die Antwort ist nein — und genau das ist der Befund.** A4 nennt in der ganzen Aufgabe keinen
Optimizer (0 Treffer für `adam`, `learning rate`; `optimiz*` nur in „optimization steps" und „do
not modify the … optimization procedure"). Statt Epochen fixiert A4 die **Schritte**:

> 8 B200 GPUs, data parallelism, batch size 128 per device, and 16,384 optimization steps. With
> context length 512, this corresponds to about 2³³ = 8.6B training tokens sampled during training.

8 · 128 · 512 · 16.384 = **8.589.934.592 = 2³³**, exakt. Wie oft ein Token gesehen wird, ist damit
kein Hyperparameter, sondern der Quotient 2³³/S — entschieden allein vom Filter des Studenten.
Chinchillas D/N = 20 ist die andere Art von Aussage: ein unter AdamW gefitteter Optimalwert.

## Die Lücke

Die App hatte **beide Hälften und hat sie nie multipliziert**:

- `cascade-yield` rechnet Dokumente hinein und Dokumente heraus — und hört dort auf.
- `batch-windows` zieht Fenster mit Zurücklegen nach A1s `data_loading` — ohne Bezug zu A4.

Gegen `b5efafc` geprüft, je **null Treffer** in `index.html`: „16.384 Optimierungsschritte", `2³³`,
`8.589.934.592 Tokens`, `C = W`. Es gab also keine Zahl für die Frage, wie oft der Lauf die eigenen
Tokens anfasst — obwohl die Schnellpfad-Station „Tokenisieren & Datenqualität messen"
(`tokenize_data · train_model`) genau verlangt, „das Tokenbudget vor dem Vergleich zu definieren".

## Die neue Karte `budget-coverage`

C = W·b·m·T = 2³³ · E = C/S · nie gezogen ≈ e^(−E) · **ν = (1 − e^(−E))/E** = distinkte Tokens / C

**ν ist der scharfe Anker**, weil es allein an E hängt — nicht an S, nicht an C, nicht an N. Über
acht E-Werte mal 17 Skalen (S von 2²⁰ bis 2³⁶, C mitgezogen) bleibt es bitgleich konstant, während
beide Beträge um Zehnerpotenzen laufen. Drei falsche Modelle desselben Handels reißen es.

Drei Filterstärken auf S_roh = 2³⁵ = 34.359.738.368:

| Filter | Behaltequote | S | E | nie gezogen | distinkte Tokens |
|---|---|---|---|---|---|
| locker | 1 | 34.359.738.368 | 0,250000 | 77,8801 % | 7.600.347.221 |
| mittel | 1/4 | 8.589.934.592 (= C) | 1,000000 | 36,7879 % | 5.429.874.255 |
| streng | 1/16 | 2.147.483.648 | 4,000000 | 1,8316 % | 2.108.151.113 |

Drei Befunde daraus, alle im Guard gehalten:

1. **Die Decke.** Die distinkten Tokens steigen streng mit S, bleiben aber stets unter C: dieser
   Lauf kann dem Modell **nie mehr als 2³³ verschiedene Tokens** zeigen, wie locker man auch
   filtert. 2³³ → 2³⁵ kauft Faktor **1,3997** für den vierfachen Korpus. Über S = 2²⁸..2⁵⁰ geprüft,
   bei 2⁵⁰ sind 99,9996 % der Decke erreicht — die Grenze wird erreicht, nicht nur behauptet.
2. **Der Drehpunkt ist bewiesen, nicht behauptet.** min(1, E) − (1 − e^(−E)), der Abstand der
   beiden Lesarten von „sampled", hat sein Maximum **exakt bei E = 1** und beträgt dort
   e^(−1) = 0,367879 — also 3.160.060.337 gefilterte und tokenisierte, aber nie trainierte Tokens.
   Ein Sweep über 200.000 Werte belegt den Argmax.
3. **Die Chinchilla-Falle.** C/N = 8.589.934.592/430.000.000 = **19,9766**, nur 0,1170 % neben
   Hoffmanns 20, die das Glossar als Empfehlung führt. Wer A4s Budget deshalb für eine
   Chinchilla-Wahl liest, glaubt, Filtern verschiebe D/N. Tut es nicht: alle drei Filterstärken
   haben dieselbe C/N, und E ist darin unsichtbar. Beide Richtungen im Guard.

## Zwei Koinzidenzen, die den mittleren Fall blind machen

Die Karte schreibt sie selbst aus, statt an ihnen vorbeizurechnen:

1. **ν und der gesehene Anteil fallen bei E = 1 auf dieselbe Zahl 0,632121 zusammen** — und nur
   dort (für alle anderen geprüften E getrennt). Am lockeren Filter trennen sie sich als 0,884797
   gegen 0,221199, am strengen als 0,245421 gegen 0,981684.
2. **E = 1 ist sein eigener Kehrwert.** Wer C/S und S/C vertauscht, vertauscht genau den lockeren
   mit dem strengen Filter und bleibt am mittleren unauffällig.

Ein Beispiel mit nur dem mittleren Fall wäre gegen zwei verschiedene Verwechslungen blind. Deshalb
rechnet die Karte drei Fälle.

## Ein echter Textdefekt, beim Schreiben gefunden

Die Station nannte als **erste Spur** für einen besseren Loss „mehr Tokens" — eine Ursache, die A4s
festes Budget ausschließt, denn jede Datenvariante trainiert auf denselben 2³³ Tokens. Jetzt „mehr
**distinkten** Tokens" plus dem Satz, der das Budget nennt, in beiden Sprachen. Der Guard verlangt
beide Richtungen: die ausgeschlossene Ursache muss als ausgeschlossen dastehen, die richtige
genannt sein.

**Prüffrage für künftige Blöcke:** nennt eine Fehlersuchliste eine Ursache, die der vorgeschriebene
Lauf gar nicht zulässt?

## Mutationstest

**33 Mutationen, 0 entkommen, 0 inert** (keine von einem anderen Block gefangen), zwei
Kontrollmutationen grün.

Der erste Durchgang ließ **eine** durch: „Der Drehpunkt E = 1" auf „E = 2" geändert. Der Block hielt
den Drehpunkt als Rechnung, hatte aber den Satz, der ihn benennt, nicht verankert — die Prüfung
steht jetzt darin.

Ein zweiter Fund kam aus dem Guard selbst: ein Token, das auf eine Ziffer endet, ließ
„7.600.347.2210" als „7.600.347.221" durch. `bcHold` verlangt jetzt, dass das Zeichen vor **und**
nach dem Treffer keine Ziffer ist, statt die Nachbarwörter von Hand anzuhängen.

Ein dritter Fund kam von einem **bestehenden** Block: `card numerals` färbte die volle Suite rot, weil
der deutsche `vars`-Eintrag A4s Satz wörtlich zitierte — „about 2³³ = **8.6B** training tokens
sampled during training“. Für einen deutschen Leser ist das ein Dezimalpunkt. Ein englisches
Originalzitat ist damit eine Quelle derselben Kollision wie eine eigene Zahl; die Karte zitiert jetzt
nur noch „training tokens sampled during training“ — die Wörter, auf die es ankommt — und lässt die
Zahl in der eigenen Schreibweise daneben stehen.

Gearbeitet mit der Schlankfassung (Setup bis `englishFormulas` plus nur dem neuen Block):
**0,26 s statt 181 s**.

## Platzierung

Die Karte zitiert `a4` (das Budget) und `a1` (den Ziehvertrag) und **keine Lecture** — keine
Lecture-PDF nennt A4s Lauf. Der Reachability-Guard bot genau zwei Wege an („curate it where its
source teaches it, or declare it off-path with a reason"); kuratiert werden darf sie nicht, weil ein
Guard eine kuratierte Karte verlangt, die ihre Lecture zitiert. Also off-path, mit einer eigenen,
rein strukturellen Regel neben der bestehenden: eine Karte, die keine Lecture zitiert, kann per
Konstruktion von keiner kuratiert werden; getragen wird sie von der Assignment-Seite, die
`renderConceptDetail` ohne `lectureId` aufruft und alle Formeln des Konzepts druckt. Beide
Richtungen gehalten — zitiert sie je eine Lecture, schlägt das fehl und die Platzierung wird neu
entschieden.

## Prüfungen

- **Guard-Suite 115 → 116 Blöcke**, neuer Block `card budget coverage`, **826 Prüfungen**.
- `node scripts/build-site.mjs` grün.
- Cache-Bump auf **v137** (sw.js zweimal, index.html, README); README 106 → 107 Formeln.
- **Kein Browsertest** (in geplanten Läufen gesperrt). Ersatz: die Karte wird von `accordion route`
  in beiden Sprachen gerendert und von `card numerals`, `content numerals`, `expr markup safety`,
  `copy latex` und `formula field fallthrough` geprüft.

## Nächster Kandidat

Der Optimizer-Sweep ist mit Teil 6 abgeschlossen: A1 bis A5 sind durch. Der nächste Hebel ist
derselbe Gedanke eine Ebene höher — **die Aussagen, die die App über die Hardware macht**. A4s Lauf
ist mit „8 B200 GPUs … finished in around 2:00 hours" die einzige Stelle der fünf Assignments, die
eine Wall-Clock-Zahl zu einer festen Konfiguration nennt. `mfu`, `training-flops` und
`eval-overhead` rechnen in FLOPs; ob irgendeine der App-Zahlen eine Durchsatzannahme trägt, die
A4s zwei Stunden widerspricht, ist ungeprüft — 6ND/t mit N = 430 Mio., D = 2³³ und t = 7.200 s ist
eine Zahl, die die App bisher nirgends zieht.
