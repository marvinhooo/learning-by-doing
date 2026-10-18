# Deep Review v149 — der Hebelarm der Extrapolation

**Lauf:** geplanter Task, 2026-10-18.
**Branch:** `claude/deep-review-v149`, gebaut auf dem Kettenkopf v148 (`97568cb`) per `git switch -c`.
Der zugewiesene Worktree stand auf `781cdad` (= `origin/main`, v136); die Ahnenprüfung über
`refs/heads` und `refs/remotes` fand keinen Zweig außerhalb der Kette. Keine aktive Codex-Session
(Haupt-Checkout seit dem 6. Oktober unberührt).

## Vier geschlossene Türen, bevor der Hebel wechselte

v148 nannte als nächsten Kandidaten A1 `transformer_accounting`. Die Vorprüfung zeigte: Das Lab
`transformer-ledger` trägt bereits (a) bis (e) vollständig, inklusive der Anteilsverschiebung über
vier Modellgrößen und fünf Kontextlängen und der Überraschung darin (auch der Anteil der
Attention-Scores *fällt* mit der Modellgröße, weil ihr Verhältnis zu den Projektionen T/(2D) ist).

Drei weitere große Schreibprobleme ebenso geprüft und geschlossen gefunden:

| Problem | Punkte | Fläche | Zustand |
|---|---|---|---|
| A1 `transformer_accounting` | 5 | `transformer-ledger` | (a)–(e) vollständig |
| A2 `gradient_checkpointing` | 4 | `checkpoint-segments` | beide Teile, samt ρ = c/r |
| A5 `derive_difficulty_reweightings` | 6 | `advantage-normalizers` Modus B | alle drei Umgewichtungen |
| A5 `baseline_calcs` | 5 | `baseline-variance` | bis b\* = 1−p mit Varianz null |

Der Handout-Hebel auf der Ebene „Kernproblem einer Schnellpfad-Station" ist damit durch.

## Der neue Hebel: der mechanische Zahlen-Sweep

Alle fünf Handouts nach Text extrahiert und jede auffällige Zahl — Dezimalzahlen,
Exponentialschreibweise, Ganzzahlen ab vier Stellen — gegen das Markup gehalten, in beiden
deutschen und englischen Schreibweisen (Komma/Punkt, Tausenderpunkt/Tausenderkomma). Der Ertrag war
fast ausschließlich Beiwerk: arXiv-IDs, Jahreszahlen, Portnummern, PDF-Artefakte. Mit einer
Ausnahme:

**A3s `chinchilla_isoflops` (5 Punkte, eines von zwei Kernproblemen der Station `a3-scaling`)
verlangt in (a) und (b) ausdrücklich die Vorhersage bei 10²³ und bei 10²⁴ FLOPs — und beide Budgets
kamen im ganzen Markup null Mal vor.**

| Token | Treffer vor v149 |
|---|---|
| `10²³`, `10²⁴`, `10^23`, `10^24`, `1e23`, `1e24` | 0 |
| `Dekade` / `decade` | 0 / 1 |
| `Steigungsfehler` / `slope error` | 0 |
| `Gitterschritt`, `Drehpunkt`, `Pivot` | 0 |

Die App kannte den Fit (`scaling-optimal-fit`) und die Konsistenzprobe a+b≈1
(`compute-optimal-predictions`, samt dem scharfen Hinweis, dass vertauschte Exponenten dieselbe
Probe bestehen). Was fehlte, war die Frage, was der Weg von den Profilen bis zu diesen zwei Budgets
kostet — und das Handout empfiehlt dort selbst eine Abkürzung gegen Hoffmann: nicht je Profil eine
quadratische Funktion fitten, sondern „simply take the run with the lowest training loss".

## Die neue Karte `isoflops-extrapolation`

Kern ist die Trennung zweier Fehlerarten, die eine Extrapolation völlig verschieden behandelt:

- Ein **Höhenfehler** des Fits wird eins zu eins weitergetragen — Λ steht nicht im Exponenten.
- Ein **Steigungsfehler** wird mit dem Hebelarm Λ in Dekaden multipliziert.

Genau den zweiten Typ erzeugt die empfohlene Abkürzung: Der Parabelscheitel wandert mit a Dekaden je
Dekade C durch ein **festes** Gitter von Modellgrößen, seine Lage innerhalb der Zelle wandert also
mit — und ein mitwandernder Versatz ist ein Winkelfehler.

Verankert an den zwei Läufen, die A3 selbst abdruckt (N = 49.999.999 und N = 78.730.505, beide bei
C = 6·10¹⁸):

| Größe | Wert |
|---|---|
| Gitterverhältnis g | 1,5746 |
| Zellbreite h | 0,1972 Dekaden |
| halber Schritt, in N | Faktor √g = 1,2548 (25,48 %) |
| Hebelarm 6·10¹⁸ → 10²³ / 10²⁴ | 4,2218 / 5,2218 Dekaden |
| als Höhenfehler, bei beiden Budgets | 1,2548 |
| als Steigungsfehler, Schranke bei 10²⁴ | 10,7055 |
| gemessen (6 Budgets, 1 Dekade, 2.000 Gitterlagen) | Höhenfehler ≤ 0,0471, Steigungsfehler 0,1197 (rms 0,0487) |
| Faktor bei 10²⁴ vom Log-Schwerpunkt 10^19,2782 | schlechtestens 3,6740, typisch 1,6987 |

Die dritte Hälfte der Karte ist eine **Gegenprobe, die nichts kostet**: Die beiden gefragten Budgets
liegen genau eine Dekade auseinander, also muss das Verhältnis der beiden Antworten exakt 10^a sein
— bei Chinchillas a = 0,5 also 3,1623. Wer 10 meldet, hat N ∝ C gefittet; wer zweimal dieselbe Zahl
meldet, hat die Steigung 0 gefittet. Die Probe prüft die Steigung, und genau an ihr hängt der Hebel.

Dieselbe Gegenprobe steht jetzt auch als dritter Check mit Antwort im Konzept `isoflops`, in beiden
Sprachen. Formuliert **ohne** die Abkürzung „A3", weil der vorbestehende Abkürzungs-Guard sie sonst
zu Recht zurückweist — der erste Fang des Tages.

## Was der Guard beweist statt nachzusprechen

`card isoflops extrapolation` (Suite 106 → 107 Blöcke, 309 Prüfungen) **läuft die Methode des
Handouts**: je Budget ein parabolisches IsoFLOPs-Profil, abgetastet auf einem festen Log-Gitter,
dessen Verhältnis aus A3s zwei gedruckten Läufen kommt; der Lauf mit dem niedrigsten Loss wird als
N_opt genommen und eine Kleinste-Quadrate-Gerade durchgelegt. Daraus:

1. **Der argmin ist der nächste Gitterpunkt** (97 Gitterlagen geprüft) — der Fehler ist also eine
   Quantisierung und kein Rauschen. Die Karte belegt das zusätzlich am Handout selbst: dessen zwei
   gedruckte Läufe trennt ein Lossabstand von 0,4426.
2. **Die Zerlegung** err = Höhenfehler + Δa·Λ hält bis auf Maschinengenauigkeit (1e-12) an beiden
   Zielbudgets, und ein Höhenversatz von 0,37 Dekaden verschiebt die Vorhersage um genau 0,37 bei
   beiden Budgets und die Steigung um null.
3. **Hoffmanns eigenes Verfahren als Kontrolle:** der Scheitel der Parabel durch die drei
   niedrigsten Läufe holt den Exponenten in jeder Gitterlage exakt zurück (≤ 1,2e-15), während der
   argmin es nicht tut. Genau das fixiert das Gitter als Ursache, statt es zu behaupten.
4. **Die Gegenprobe in beiden Richtungen:** sie ist exakt 10^(gefittete Steigung) und exakt blind
   gegen einen Höhenfehler — und das zweite ist der Grund, warum sie genau die eine Größe prüft, die
   der Hebelarm multipliziert.
5. **Beide Richtungen der Spannweite:** nach oben erweitert wandert der Log-Schwerpunkt nach rechts
   und Λ fällt, nach unten wandert er nach links und Λ steigt. Der schlechteste Steigungsfehler
   bleibt in beiden Fällen bei 0,1197 — er hängt an Zellbreite und Gitterlage, nicht an der
   Spannweite. Was fällt, ist der typische Fehler (0,0487 → 0,0262).

## Mutationstest

**93 Mutationen, 0 entkommen, 0 inert**, zwei Kontrollmutationen grün. Schlankfassung 0,3 s je Lauf.

Drei Lehren, die in `memory.md` stehen:

- Der erste Durchlauf meldete 22 Entkommene — die **Schlankfassung war veraltet**. Nach jeder
  Guard-Änderung neu bauen, sonst zählt jede neue Prüfung als Lücke.
- Zwei echte Entkommene im ersten Durchlauf. Die eine war ein **Phrasen-Token, das ein früheres
  Token enthält**: steht „3,1623" als eigenes Token vor „Verhältnis ist 1 statt 3,1623", findet der
  Cursor die Zahl zuerst und die umschließende Phrase danach nie. Die Phrase *ersetzt* die nackte
  Zahl. Die andere war ein `nth`-Treffer, der eine andere Fundstelle erwischte als gemeint („mal
  10^a sein" stand in der Konzept-Antwort *und* im Kartenbeispiel).
- Fünf Entkommene im zweiten Durchlauf, alle **Prosa-Regexe, die im selben Feld zu anderem Zweck
  wiederkehren**: `Parabelscheitel` steht in Schritt (1) als Bezugspunkt und in Schritt (5) als
  Kontrollverfahren, `Versatz` und `Winkel` kehren im selben Absatz als „mitwandernder Versatz" und
  „Winkelfehler" wieder. Auf die tragende Phrase verankern, nicht auf das Wort.

Eine Mutation (`sources` auf l11 gesetzt) wird vom vorbestehenden Lecture-Zitat-Guard gefangen,
bevor der neue Block läuft. Dass der neue Block sie ebenfalls sieht, belegt eine zweite Mutation,
die die Quellenliste nur **vertauscht** — l09 bleibt zitiert, der Setup-Guard schweigt, der neue
Block fängt.

## Prüfungen

- Volle Suite grün: **107 Blöcke, 86 s**.
- `check-term-examples.py` grün.
- `check-reading-sync.mjs` läuft hier nicht (kein `playwright` installiert) — vorbestehend und
  unberührt.
- **Kein Browsertest** (geplanter Lauf, `preview_start` ist unbeaufsichtigt gesperrt). Ersatz: der
  Akkordeon-Block der Suite rendert jede Karte in beiden Sprachen, und die Detailseite wurde
  zusätzlich headless gerendert — 9.758 Zeichen DE und 9.307 EN, je 19 Kennzahlen aus dem erzeugten
  Markup zurückgelesen, 10 Abschnitte, kein uninterpoliertes `${...}` und kein Deutsch im
  englischen Markup.
- Folgeanpassungen: README 101 Formeln, Akkordeon-Kommentar (101 / 319 / 322), Cache-Bump auf v127.

## Nächster Kandidat

A3 `scaling_laws` (b) gegen `run-budget-ledger` prüfen: Das Handout verlangt nicht nur die optimale
Modellgröße, sondern auch **die Vorhersage des Validation Loss** für die gewählte Konfiguration —
und benotet sie. Trägt eine Fläche die Unsicherheit *dieser* Vorhersage, oder nur die der
Modellgröße? Der Loss-Fit hat mit E einen dritten Parameter, und die Karte
`compute-optimal-predictions` nennt dessen Sensitivität nur als Check.
