# Deep Review v193 (Analyse) — 2026-12-05

**Kein Build in diesem Lauf.** `AGENTS.md` setzt für den 05.12.2026 eine einmalige Ruhezeit von
03:00 bis 11:00 Uhr (Europe/Berlin): keine `localsub`-Aufrufe, keine Replays, keine lokal
rechenintensiven Arbeiten — ausdrücklich auch für delegierte und automatische Aufgaben. Der Lauf
startete um **07:15 CET**, also mitten im Fenster. Die volle Guard-Suite (8:41 min Node), der
Mutationstest und das Headless-Rendern aller Zustände fallen damit aus; eine Version ohne diese
Prüfungen zu committen würde die Disziplin der Kette brechen. Dieser Lauf liefert deshalb die
Analysehälfte: gemessene Befunde und ein verifizierter Kandidat, den der nächste Lauf ab 11:00
direkt bauen kann. Alle Messungen unten sind reines Lesen und Parsen.

Kettenkopf: **v192** (`70e1bdc`, `claude/deep-review-v192`, 2026-12-04). Der zugewiesene Worktree
`agitated-engelbart-03d473` stand auf v136 (`781cdad`) — Vorfahre, nicht divergent. Analysiert in
einem neuen Worktree per `git worktree add -b` im Scratchpad (`claude/deep-review-v193`).
**Ahnenprüfung über alle Spitzen von `refs/heads`: keine Spitze außerhalb der Kette.** Keine aktive
Codex-Session im CS336-Repo (die laufenden Codex-Prozesse gehören zur ChatGPT-App und zu einem
Antigravity-Watchdog für das AiBot-Repo). Haupt-Checkout steht unberührt auf `1461c41`.

---

## 1. Antwort auf die vier Fragen des Auftrags

Gemessen am Kettenkopf, nicht geschätzt:

| Achse | Stand |
|---|---|
| Lectures | 17 / 17, jede mit `plain`, `why`, `outcomes`, `prereqs`, Konzepten, Formeln, Labs, Symbolen |
| Konzepte | 75 |
| Formelkarten | 137 |
| Labs | 73, davon **57 mit festem Antwortschlüssel** (objektiv auswertbar) |
| Handout-Probleme | **124**, und **jedes einzelne** hat eine Konzeptzuordnung — 0 Lücken |
| Schnellpfad | 17 Stationen über A1–A5, je mit konkretem `gain` |
| Diagnose | 36 Fragen über 12 Gebiete, je 3 |

**„Wird sich wirklich an den Vorlesungen und Assignments entlang gehangelt?"** — Ja, und das ist
messbar statt behauptet: Jedes der 124 Handout-Probleme aus A1–A5 ist namentlich erfasst
(`HANDOUT_PROBLEMS`) und auf Konzepte abgebildet (`PROBLEM_CONCEPTS`), ohne eine einzige leere
Zuordnung. Jedes Problem erreicht mindestens ein Lab. Das ist die stärkste Form der Rückverfolgung,
die die PRD verlangt.

**„Wie baue ich extrem schnell die nötigen Prerequisites auf?"** — Der Weg existiert bereits und ist
als solcher benannt: Modul `foundations`, `n: "00"`, `stage: "Prerequisite Sprint"`, **330 Minuten**,
10 Konzepte, 6 Labs (`pytorch-debugger`, `shapes`, `einsum-pattern`, `ffn-backward`,
`mixed-precision`, `resources`), Quellen `l02`, `a1`, `a2`. Er ist im Code lebendig verdrahtet (sechs
Lesestellen, u. a. Lesezeit-Schätzung und Konzept-Herkunftslabel „Modul 00"), nicht toter Datenbestand.
Dazu kommen 2–3 **erklärte** Voraussetzungen je Lecture (Label + Erklärung in Alltagssprache +
Konzeptzeiger) und die Diagnose, die nur Auffrischungen empfiehlt. Auf dieser Achse sehe ich keine
Lücke, die eine Version rechtfertigt.

**„Interaktive Bereiche optimieren?"** — Der konkrete offene Punkt steht unten als Befund 2.

**„Fehlen Infos?"** — Ja, genau eine substanzielle Stelle. Befund 1.

---

## 2. Befund 1 (neu, verifiziert): Lecture 12 ist die dünnste Lecture, und ihre eine rechenbare Aussage fehlt

### Die Messung

Pro Lecture gezählt (Konzepte / Formeln / Labs) ist **l12 „Evaluation" mit 2 / 3 / 4 die dünnste**
Lecture der App — bei 22 Seiten Quellumfang (`LECTURE_PAGES.l12 = "1–22"`). Die PRD führt
„Evaluationstaxonomie und Safety-Evaluation" selbst als offene P1-Breite.

Anders als bei den meisten Trace-PDFs sind in Lecture 12 **alle elf Abschnittskörper gedruckt**
(`what_you_see`, `how_to_think_about_evaluation`, `perplexity`, `knowledge_benchmarks`,
`instruction_following_benchmarks`, `agent_benchmarks`, `pure_reasoning_benchmarks`,
`safety_benchmarks`, `realism`, `validity`, `what_are_we_evaluating`) — die übliche
„nur ~3 Körper"-Regel aus [[cs336-lecture-toc-from-traces]] greift hier nicht. Es gibt in der ganzen
Lecture **kein `assert` und keine Arithmetik**. Sie ist qualitativ — was die dünne Formelzahl
weitgehend erklärt, aber nicht vollständig.

### Die Lücke

Lecture 12 Zeile 121 begründet, warum Perplexity trotz der Verschiebung zu Downstream-Accuracy
weiter benutzt wird:

> „Smoother than downstream task accuracy (for fitting scaling laws)"

Das ist **eine qualitative Aussage ohne Zahl** — exakt das Signal aus
[[cs336-inverted-question-gaps]] und derselbe Hebel, den v192 bei Sequence Parallelism benutzt hat.
Und es ist die Begründung für eine Entscheidung, die der Lernende in A3 selbst trifft: dort wird der
Scaling-Law-Fit auf **Loss** gelegt, nicht auf Accuracy.

Die App hat beide Hälften und verbindet sie nicht: `perplexity` (PPL = exp(L)) und `accuracy-se`
(SE ≈ √(Acc(1−Acc)/n)) sind beide hochwertige Karten in `l12`. Was fehlt, ist der Vergleich.
Gegen den Kettenkopf gegrept, alle null Treffer: `chance level`, `Zufallsniveau`, `Rateniveau`,
`Ratestufe`, `emergen`, `Emergenz`, `smoother`, `discontinuous metric`. Der einzige Treffer für
„glatter" gehört zur Tile-Quantisierung und ist unverwandt. **Die Lücke ist echt.**

`seed-variance` behandelt Streuung zwischen Runs (A5), `scaling-fit` die Mechanik des Power-Law-Fits
auf Loss. Keines von beiden stellt die Frage nach der **Wahl der Metrik**. Der Kandidat sitzt genau
zwischen ihnen.

### Der Befund, der die Folie präzisiert statt sie zu wiederholen

Die naheliegende Erklärung — „Accuracy ist stufig, k/n springt in Schritten von 1/n" — ist **falsch
gewichtet**. Rauschen und Auflösung sind zwei verschiedene Schranken, und man kann ausrechnen,
welche zuerst bindet:

- Auflösungsschritt: 1/n
- Rauschband: 2·SE = 2√(p(1−p)/n)
- Verhältnis: 2·SE / (1/n) = **2√(n·p(1−p))**

Gleich wären sie bei n\* = 1/(4p(1−p)): das sind **1,3333** bei p = 0,25 und **2,7778** bei p = 0,10.
Für jedes realistische n ist das Verhältnis also weit über 1 — **die Stufigkeit ist nie die bindende
Schranke**, und sie wird mit wachsendem n sogar relativ unwichtiger (das Verhältnis wächst wie √n).
Die richtige Diagnose lautet nicht „Accuracy ist grob", sondern „Accuracy mittelt über **Items**,
Loss über **Tokens**".

Vollständig an den gedruckten Zahlen der Lecture verankert:

| Verankerung in L12 | p | n | SE | 2·SE | Schritt 1/n | Verhältnis |
|---|---|---|---|---|---|---|
| MMLU, 4 Antworten (Z. 156) | 0,25 | 100 | 0,043301 | 0,086603 | 0,010000 | **8,660254** |
| MMLU-Pro, 10 Antworten (Z. 156) | 0,10 | 100 | 0,030000 | 0,060000 | 0,010000 | **6,000000** |
| Humanity's Last Exam, 2.500 Fragen (Z. 173) | 0,10 | 2.500 | 0,006000 | 0,012000 | 0,000400 | **30,000000** |

Die 30 ist exakt, nicht gerundet: 2√(2.500 · 0,09) = 2 · 15. Eine glatte ganze Zahl aus den eigenen
Zahlen der Lecture.

**Dazu die Umkehrung, die der Name „Emergenz" verdeckt.** Accuracy hat einen Boden, den kein
Skalieren senkt: das Rateniveau 1/C. Unterhalb der Schwelle, ab der das Modell das Raten schlägt,
trägt die Metrik **null Information** über Skalierung, während der Loss ununterbrochen weiterfällt.
Bei MMLUs vier Antworten und n = 100 muss die wahre Accuracy erst über 0,25 + 2·0,043301 =
**0,336603** steigen, bevor ein einziger Sweep-Punkt vom Raten unterscheidbar ist — das sind
**34,6410 %** relativ über dem Rateniveau. Ein IsoFLOPs-Sweep auf Accuracy zeigt über diese Strecke
also eine **Steigung von exakt null** und danach einen scheinbaren Sprung. Der Sprung gehört dann
zum Teil der Metrik, nicht dem Modell.

**Und die Designentscheidung, die die Lecture nur halb begründet.** Zeile 156 nennt MMLU-Pros
Erweiterung von 4 auf 10 Antworten und begründet sie mit Sättigung („not as saturated", Z. 158).
Sie tut aber zwei Dinge: Der Kopfraum wächst von 0,75 auf 0,90 (Faktor **1,2**) — und das Rauschen
**am Boden** fällt von √(0,25·0,75) = 0,433013 auf √(0,10·0,90) = 0,300000, also um den Faktor
**0,692820** (= 0,4√3). Der zweite Vorteil steht auf keiner Folie.

**Gegenprobe aus der Lecture selbst:** GPQA (Z. 166–168) gibt PhD-Experten 65 %, Nicht-Experten
34 %, GPT-4 39 %. Bei vier Antworten liegt GPT-4 also 14 Prozentpunkte über dem Raten — unterscheidbar
bei 2·SE < 0,14 erst ab **n ≥ 49**. Und die einzige Perplexity-Zahlenpaarung der Lecture (Z. 112,
1BW, 51,3 → 30,0) ist in Loss ein Schritt von ln(51,3) − ln(30,0) = **0,536493** Nats/Token — eine
Größe, die auf jeder Tokenzahl weit außerhalb jedes Rauschbands liegt.

Der Hebel schließt an [[cs336-extrapolation-lever-arm]] an: Ein Höhenfehler im Fit geht eins zu eins
ein, ein **Steigungsfehler** mal Dekaden. Eine rauschdominierte Metrik beschädigt also nicht nur die
Punkte, sondern genau den Parameter, der extrapoliert wird. Und an [[cs336-tolerance-is-resolution]]:
Die Auflösung 1/n ist hier die *schwächere* der beiden Schranken — die Lehre jener Notiz gilt, aber
mit umgekehrtem Vorzeichen.

### Vorschlag für den nächsten Lauf

Formelkarte **`eval-metric-floor`**, Kategorie Evaluation, kuratiert in `l12` (angehängt — die
Reihenfolge in `CONCEPTS[].formulas` ist tragend) und im Konzept `perplexity-eval`. Seitenverweis
„L12 S. 9–11, 14 · A3". Dazu ein Lab mit Reglern für C (Antwortzahl), n und wahre Accuracy, das
beide Schranken nebeneinander zeichnet und den Rateboden als Fläche zeigt. Das wäre zugleich das
**einzige Lab, das die Wahl der Metrik** statt ihrer Mechanik übt, und die direkte Begründung für
A3s Fit auf Loss.

---

## 3. Befund 2 (verifiziert): `moe-capacity` zitiert eine Gleichung, die L4 nirgends druckt

v192 notierte den Verdacht. Er ist **bestätigt, und schärfer als vermutet**:

- `FORMULA_REFS` setzt `moe_capacity: "L4 S. 34"` (dieselbe Seite auch für `moe_drop_ledger`).
- Das Wort „capacity" kommt im extrahierbaren Text **aller 48 Seiten** von Lecture 4 **null Mal** vor.
- Seite 34 gerendert und angesehen: Die Folie heißt „Fun side issue – stochasticity of MoE models".
  `capacity_factor=1` und „Drop tokens that exceed expert capacity." stehen **ausschließlich als
  Beschriftungen innerhalb der eingebetteten Grafik**. Die eigene Zeile der Folie ist „Token dropping
  from routing happens at a batch level – this means that other people's queries can drop your token!"

Damit ist die Zuordnung für `moe_drop_ledger` **korrekt** (das ist genau der Satz der Folie, vgl.
[[cs336-batch-drop-routing-group]]) und für `moe_capacity` **überzogen**: Sie behauptet eine
gedruckte Gleichung, wo das Deck eine Grafikbeschriftung hat. Der Fix folgt dem Standard, den v192
für `activation-parallel-floor` selbst gesetzt hat („Die 34 steht auf keiner Folie, und die Karte
sagt das"): Die Karte soll ausweisen, dass L4 S. 34 `capacity_factor = 1` nur als Grafiklabel zeigt
und die Gleichung ⌈T·k·c_f/E⌉ im Deck nicht gedruckt ist.

---

## 4. Befund 3: offene Punkte aus v192, Status korrigiert

| Punkt aus v192 | Status heute |
|---|---|
| Lab zu `activation-parallel-floor` | **offen, bestätigt.** Die Formelkarte existiert, ein gleichnamiges Lab nicht (73 Labs geprüft). |
| `moe-capacity` zitiert L4 S. 34 | **offen, bestätigt und belegt** — siehe Befund 2. |
| Repo-weiter `toFixed`-Sweep | **erledigt, nicht mehr offen.** In `index.html` verbleiben genau **2** Vorkommen: ein Kommentar (Z. 6284) und `rcSame` (Z. 12961), ein Vergleich auf 12 Dezimalen — keine Anzeige. In `i18n-en.js`: **0**. Der Punkt kann aus der Liste gestrichen werden. |

---

## 5. Empfohlene Reihenfolge für den Lauf ab 11:00

1. **`eval-metric-floor`** (Befund 1) — größter inhaltlicher Hebel, füllt die dünnste Lecture,
   begründet A3s Metrikwahl, vollständig an gedruckten L12-Zahlen verankert, und die Kernzahl
   (Verhältnis 30 bei n = 2.500) ist exakt.
2. **Lab zu `activation-parallel-floor`** — der von v192 benannte nächste Hebel, Karte liegt bereit.
3. **`moe-capacity`-Zitat** (Befund 2) — kleiner, aber belegt und schnell.

Für 1 gilt die Falle aus [[cs336-lab-namespace-collision]]: Lab-Präfix vorher greppen (`emf`, `mtr`
sind zu prüfen). Für den Guard gilt [[cs336-suite-slice-drift]]: Slices am Marker des Labs enden
lassen, das wirklich folgt, und die Obergrenze mitprüfen.

---

## Nicht getan in diesem Lauf

- Keine Guard-Suite, kein Mutationstest, kein Headless-Render, kein `localsub` — Ruhezeit.
- Keine Änderung an `index.html`, `i18n-en.js` oder `sw.js`; kein Cache-Bump; kein Commit auf
  `claude/deep-review-v193` über den Branchpunkt hinaus.
- Die Behauptungen in Befund 1 sind **gerechnet, aber nicht guard-geprüft**. Der nächste Lauf muss
  sie wie üblich auf zwei Wegen nachrechnen, bevor sie in eine Karte gehen.
