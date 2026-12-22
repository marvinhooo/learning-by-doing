# Deep Review v194 — 2026-12-10

**Der Boden, unter dem eine Accuracy nichts meldet.** Gebaut wurde der Kandidat, den der Analyselauf
v193 vorbereitet hatte: Lecture 12 ist die dünnste Lecture der App, und ihre eine rechenbare Aussage —
Zeile 121, Perplexity sei „Smoother than downstream task accuracy (for fitting scaling laws)“ — stand
ohne Zahl da. Neue Formelkarte **`eval-metric-floor`** (DE/EN) mit Guard-Block.

Kettenkopf vorher: **v193** (`c52fd08`, reiner Analyselauf). Der zugewiesene Worktree
`infallible-kilby-9ee553` stand auf v136 (`781cdad`, Vorfahre) und wurde per `git merge --ff-only`
auf den Kopf gezogen; gebaut wurde dort. `claude/deep-review-v194` stand leer auf der v193-SHA, sein
Scratchpad-Worktree `wt194` ist gelöscht und kein Scratchpad der letzten Tage enthält einen Entwurf
— ein leerer Abbruch, nichts zu bergen. Ahnenprüfung über `refs/heads` **und** `refs/remotes`: keine
Spitze außerhalb der Kette, auch `origin/main` ist inzwischen Vorfahre. Haupt-Checkout unberührt.

---

## 1. Was v193 vorschlug, und was davon nicht hielt

v193 hatte gerechnet, aber nicht guard-geprüft. Beim Gegenlesen gegen die Quellen hielten die meisten
Zahlen, eine nicht:

- **Die „exakt 30“ bei Humanity's Last Exam war nicht verankert.** Sie entsteht aus n = 2.500 (L12
  Z. 173, gedruckt) und p = 0,10 — aber p = 0,10 steht für HLE nirgends; HLE mischt laut derselben
  Zeile Multiple-Choice und Kurzantwort und hat gar keinen einheitlichen Boden. Die Karte nennt HLE
  nur noch mit der gedruckten Fragenzahl (Schwelle 0,267321 und Verhältnis 43,301270 bei vier
  Optionen) und sagt, dass der Kurzantwort-Teil keinen Boden 1/C hat.
- **Die GPQA-Gegenprobe (n ≥ 49) fiel weg.** L12 druckt die drei Prozentwerte, aber nicht, dass GPQA
  vier Optionen hat, und v193 rechnete den Standardfehler bei 0,39 statt beim Rateniveau — mit der
  Schwellendefinition der Karte (Fehler *unter der Nullhypothese*) wären es n ≥ 39. Eine Zahl, die eine
  externe Annahme und eine zweite Konvention braucht, ist keine Gegenprobe.

## 2. Was stattdessen trägt — drei Anker, die v193 nicht hatte

1. **Lecture 1 S. 3** zeigt die Emergenz-Grafik von Wei et al. 2022, gerendert und angesehen: Panel
   (G) „Multi-task NLU“ (MMLU) sitzt auf der gestrichelten „Random“-Linie bei **25 %**, Panel (H)
   „Word in context“ auf **50 %**, und in Panel (F) „Grounded mappings“ liegen Modelle **unter** der
   Linie. Damit ist der Boden nicht nur eine Rechnung, sondern ein Bild aus dem Kurs — und (F) belegt
   die Modellgrenze, dass der Boden ein Niveau ist und keine untere Schranke.
2. **L12 Z. 123** nennt selbst den Ausweg: bedingte Perplexity auf der Aufgabe („used for scaling
   laws“). Die Karte rechnet ihn an einem Beispiel: q der richtigen Option steigt von 0,20 auf 0,24,
   eine falsche liegt mit 0,253333 weiter vorne, die Accuracy der Frage bleibt 0, −ln q fällt um
   0,182322 Nats.
3. **A5 §4.3 (S. 24)**: „You should make sure to evaluate on at least 1024 validation examples, as
   CoT/RL evaluations can be noisy.“ GSM8K ist Kurzantwort, Boden nahe 0; das Verhältnis von
   Rauschband zu Stufe ist dort höchstens √n = **32**, exakt bei p = 0,5 (2·√(1.024·0,25) = 2·16). Das
   ersetzt die unverankerte 30 durch eine verankerte 32.

## 3. Der Befund, der die Folie präzisiert

Die naheliegende Erklärung für „smoother“ — k/n springt in Stufen — ist falsch gewichtet (v193): das
Rauschband ist 2·√(n·p(1−p)) Stufen breit, gleich wären beide erst bei n* = 1/(4p(1−p)), also 4/3
bzw. 25/9 Aufgaben.

**Neu in diesem Lauf: im Kopfraum gemessen ist das Band am Boden 2/√((C−1)·n).** Die Antwortzahl C
und die Aufgabenzahl n stehen darin nur als Produkt. Daraus folgen zwei Dinge, die keine Folie sagt:

- **MMLU-Pros Wechsel von 4 auf 10 Antworten wirkt am Boden wie eine Verdreifachung von n**
  (9/3 = 3; exakt geprüft bei jedem n). L12 Z. 158 begründet den Wechsel nur mit Sättigung.
- **Der naheliegende Nenner rankt falsch herum.** Relativ zum Rateniveau liegt die Schwelle bei n = 100
  für vier Optionen 34,6410 % und für zehn 60,0000 % über dem Boden — MMLU-Pro sähe schlechter aus.
  Im Kopfraum: 0,115470 gegen 0,066667, MMLU-Pro ist besser. Die beiden Maße ranken **jedes** Paar von
  Optionszahlen bei **jedem** n entgegengesetzt (2·√((C−1)/n) steigt in C, 2/√((C−1)·n) fällt).
- Ein binärer Test ist am Boden der teuerste: um im Kopfraum so genau zu sein wie MMLU-Pro mit 100
  Aufgaben, braucht er 900.

Und die Übungsaufgabe hat eine exakte Grenze: eine wahre Accuracy von 0,30 bei vier Optionen braucht
n > 300, also **301** — bei n = 300 liegt die Schwelle genau auf 0,30. Die Strenge der Ungleichung ist
die Frage.

## 4. Was gebaut wurde

- Formelkarte `eval-metric-floor` (DE/EN), Kategorie Evaluation, in Lecture 12 **angehängt** und im
  Konzept `perplexity-eval` als dritte Formel (dessen Detailtext schon behauptete, Perplexity sei
  „glatt“, ohne Zahl). Seitenverweis „L12 S. 6–9 · L1 S. 3 · A5 S. 24 · A3 S. 1–2“. **137 → 138
  Formeln.** Antwortschlüssel in beiden Sprachen.
- Guard-Block `card eval metric floor` (**148 → 149 Blöcke, 1.917 Prüfungen**): exakte Bruchrechnung
  (BigInt) über 9 Optionszahlen × 12 Aufgabenzahlen für die Identität der vierten Zeile, die
  Verdreifachung, die Rangumkehr der beiden Nenner, n* und die √n-Schranke; die Übung strikt und nicht
  strikt; jede gedruckte Zahl auf zwei Rechenwegen und in Reihenfolge in beiden Sprachen, mit
  festgeschriebener Fundstellenzahl und verbotener Schreibweise der anderen Sprache; die Quellen
  (Zeilen, Seiten, Panels, beide Zitate) in beiden Sprachen; die Behauptung „null Mal im Markup“ als
  Invariante (die Wörter des Bodens dürfen nur in der Karte stehen); vier eingebaute Fixtures.
- **Mutationstest:** 64 Mutationen an einer Kopie, Schlankfassung je Mutation neu gebaut, Fang nur
  bei `^Error: card eval metric floor:` — **62 gefangen, 0 entkommen, 0 inert, 2 grüne Kontrollen**,
  Kontrolle vor und nach dem Lauf grün. Darunter 13 Mutationen am Guard-Modell selbst. Eine zunächst
  inerte Mutation war ein falscher Suchstring des Treibers, keine Lücke.
- Cache-Bump auf **v169**.
- **Die volle Suite fand, was die Schlankfassung nicht sehen kann:** Block 44 `formula sources` war rot,
  weil die Karte `l01` als Quelle nennt, Lecture 1 sie aber nicht kuratiert. Derselbe Fall wie
  `activation-parallel-floor:l03` in v192 — die Karte gehört zu Lecture 12, Lecture 1 liefert nur das
  Bild. Eingetragen als belegte Ausnahme `eval-metric-floor:l01` (S. 3, Z. 86, Panels G, H, F).
- Ein weiterer Lauf war rot an Block 71 `accordion route`: der Quellkommentar über `formulaAccordion`
  muss die Zählungen der Daten nennen — jetzt 138 Detailseiten, 427 Akkordeon-Instanzen (138 Tafelwerk,
  134 in den Lectures, 155 auf Konzeptseiten), 432 im Maximum; mit der Logik des Blocks nachgerechnet.
- **Volle Suite grün: 149 OK-Zeilen, exit 0, 9:50 min.**

## 5. Nicht getan

- **Kein Browsertest** — in geplanten Läufen gesperrt. Die volle Suite rendert die Karte in
  `accordion route` und prüft sie in `formula field fallthrough`, `card numerals`, `card comma lists`.
- **Kein Lab.** v193 schlug zusätzlich ein Lab mit Reglern für C, n und wahre Accuracy vor. Es ist der
  natürliche nächste Schritt (Präfix vorher greppen; `emf` ist frei).

## 6. Nächste Kandidaten

1. Lab zu `eval-metric-floor` (Regler C, n, wahre Accuracy; Rateboden als Fläche; die Rangumkehr der
   beiden Nenner als Kurzcheck).
2. Lab zu `activation-parallel-floor` (aus v192, weiter offen).
3. `moe-capacity`-Zitat L4 S. 34 (aus v193 belegt: dort nur Grafikbeschriftung).
