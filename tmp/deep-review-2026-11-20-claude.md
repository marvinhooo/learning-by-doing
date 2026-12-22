# Deep Review 2026-11-20 — v178: was Lecture 14 misst und was ihre eigene Tabelle vorhersagt

Geplanter Lauf. Gebaut im zugewiesenen Worktree `amazing-swirles-a036c3`, nachdem er per
`git merge --ff-only` auf den geborgenen Kettenkopf v177 gezogen war. Ahnenpruefung ueber alle
`refs/heads` und `refs/remotes` gegen `1cbf0d6`: keine Spitze ausserhalb. Keine laufende
Codex-Session (Haupt-Checkout seit dem 6. Oktober unberuehrt, seine uncommittete Arbeit
unangetastet).

## Zuerst: v177 war nie committet

`claude/deep-review-v177` stand auf der v176-SHA `1cbf0d6`. Die ganze v177-Arbeit (Karte
`length-vs-difficulty-bias`, Spalte `advTokenWeights`, Guard-Block, Report) lag **uncommittet** im
Scratchpad-Worktree `wt177`, letzte mtime 2026-11-19 08:24, also seit fast 23 Stunden ruhend. Das
ist das in der Audit-Notiz beschriebene Muster „Branch mit neuer Versionsnummer auf alter SHA".

- Volle Suite dort nachgefahren, bevor irgendetwas committet wurde: **134 Bloecke, exit 0, 360 s**.
- Geborgen als `b86bca1` (feat: Code, Uebersetzung, Guards, Cache, README) und `34d4a30` (docs:
  activity, memory, Report) auf `claude/deep-review-v177` selbst — die Arbeit liegt damit exakt so
  im Repo, wie sie getestet wurde.

## Der Kandidat, den v177 notiert hatte

„L14 Bloom-Filter, `FP/(TP+FP)` statt FPR — seit v175 offen." Nachgemessen vor dem Bauen: die App
fuehrte die **generische** Warnung („Beim Messen eingefuegte Elemente in den FPR-Nenner
aufnehmen", Concept `bloom-filters`), aber `num_mistakes` stand **null Mal** in beiden Dateien, und
nirgends war die Messung der Lecture selbst nachgerechnet. Das Bloom-Lab las das DOM selbst, also
konnte **kein Guard es rendern**.

### Was Lecture 14 schreibt (Trace S. 10, Zeilen 452–476)

```
items = ["the", "cat", "in", "the", "hat"]
non_items = ["what", "who", "why", "when", "where", "which", "how"]
m = 8
...
false_positive_rate = num_mistakes / (len(items) + num_mistakes)   # @inspect
...
k = 2
...
false_positive_rate = num_mistakes / (len(items) + num_mistakes)   # @inspect
Reduced the false positive rate!
```

Der PDF-Trace druckt die `@inspect`-Werte nicht. Nachgerechnet mit einer eigenen MurmurHash3
(gegen fuenf veroeffentlichte Testvektoren geprueft, in Python; im Guard ein drittes Mal in BigInt
gegen 13 Vektoren):

| k | gesetzte Bits | B | FP | gedruckt FP/(5+FP) | FPR = FP/7 | Tabelle (B/8)^k | Modell f(k), n = 4 |
|---|---|---|---|---|---|---|---|
| 1 | 1, 2, 4, 7 | 4 | 4 | 4/9 = 0,4444 | 4/7 = 0,5714 | 0,5 | 0,4138 |
| 2 | 1, 2, 4, 5, 6, 7 | 6 | 3 | 3/8 = 0,375 | 3/7 = 0,4286 | 9/16 = 0,5625 | 0,4308 |
| 3 | 0, 1, 2, 4, 5, 6, 7 | 7 | 6 | 6/11 = 0,5455 | 6/7 = 0,8571 | 0,6699 | 0,5093 |

### Drei Befunde, alle aus der Lecture selbst

1. **Die gedruckte Zahl ist keine FPR.** `num_mistakes / (len(items) + num_mistakes)` ist
   FP/(TP+FP), der Anteil der Fehlalarme unter allen „ja"-Antworten (False Discovery Rate,
   1 − Precision). Er haengt davon ab, wie oft man nach Enthaltenem fragt: dieselben Tabellen mit
   50 statt 5 positiven Anfragen drucken 4/54 statt 4/9. Die FPR der naechsten Trace-Funktion
   (`false_positive_rate_analysis`) teilt nur durch Negative; **nur FP/N₋ ist mit ihr vergleichbar**.
   Weil TP = 5 in beiden Laeufen gleich ist, bleibt die Richtung erhalten, der Wert nicht.
2. **Die Tabelle mit zwei Hashes ist fuer eine neue Anfrage schlechter.** Bei gegebener Tabelle
   trifft eine neue negative Anfrage mit (B/m)^k: 1/2 bei k = 1, 9/16 bei k = 2. Das Modell sagt
   dasselbe: f(1) = 0,4138 < f(2) = 0,4308, k* = (8/4)·ln 2 = 1,3863. Dass die Lecture trotzdem
   3 statt 4 Fehlalarme sieht, ist **eine Anfrage von sieben** — genau die Aufloesung 1/7 = 0,1429.
   Sieben neue Negative bekommen von der k = 2-Tabelle in **36,54 %** der Faelle hoechstens drei
   Fehlalarme (exakt 24521413/67108864). „Reduced the false positive rate!" beschreibt hier die
   sieben Fragewoerter, nicht k = 2.
3. **Wann ein zweiter Hash ueberhaupt hilft, ist eine geschlossene Bedingung.** Mit
   x = (1 − 1/m)^n ist f(1) = 1 − x und f(2) = (1 − x²)², also exakt
   **f(2) − f(1) = x(1 − x)(1 − x − x²)**. Der zweite Hash hilft genau dann, wenn x² + x − 1 > 0,
   also **x > (√5 − 1)/2 = 0,6180**, der Kehrwert des Goldenen Schnitts. Bei m = 8 heisst das
   n ≤ 3 — die Lecture hat n = 4 verschiedene Elemente („the" zweimal) und steht mit
   x = (7/8)⁴ = 0,5862 knapp auf der falschen Seite. Fuer grosses m liegt die Schwelle bei
   m/n = 1/ln φ = 2,0781 Bits je Element.

Fuer A4 und das Lernziel: dieselbe Nennerfrage stellt sich bei jeder Filtermessung (Qualitaetsfilter,
PII-Masking mit „false positives and false negatives", A4 S. 6): ein Nenner, der Positive enthaelt,
misst die Abfragemischung mit; und ein Vergleich, der um eine Einheit von sieben auseinanderliegt,
ist die Aufloesung, kein Befund (vgl. v171, Lecture 14s MinHash-Toleranz).

## Gebaut

- **Formelkarte `bloom-measured-rate`** (Daten, Quelle L14 S. 10–11), DE und EN, mit Lesart,
  Variablen (inkl. FDR = 1 − Precision und dem Goldenen Schnitt), Intuition (die Identitaet),
  Fallstrick (die gedruckte Zahl), vollstaendig eingesetztem Beispiel, Kurzcheck und
  Antwortschluessel. Kuratiert in Lecture 14 und im Concept `bloom-filters`, jeweils **hinter**
  `bloom-filter` (Abhaengigkeit, keine Position). 124 -> **125 Formeln**.
- **Lab `bloom-filter`: Modus B „Lecture 14s eigene Messung bei m = 8".** Rechnet die Positionen
  live mit der MurmurHash3, die `lsh-bands` schon gegen Testvektoren haelt, zeigt die gebaute
  Tabelle, die Positionen jedes Elements und jeder der sieben Anfragen, eine Tabelle der vier Raten
  fuer k = 1, 2, 3, Aufloesung, Standardfehler, P(X ≤ FP | Tabelle) und die Zweit-Hash-Bedingung.
  Ein zweiter Regler waehlt, **wie viele positive Anfragen** im Nenner der Lecture stehen (4, 5 wie
  die Lecture, 50) — nur die gedruckte Spalte bewegt sich. Default k = 2 und 5.
- **Refactor dafuer:** `updateBloomFilter` las das DOM selbst; jetzt reine Funktionen
  `bloomModelStage(binding)`, `bloomLectureStage(binding)`, `bloomStageMarkup(binding)` und ein
  duenner Updater. Modus A ist Zeichen fuer Zeichen derselbe Render. Die drei `<output>` der Slider
  tragen `for=` statt `id=`, damit die ausblendbare Gruppe nur ihre eigenen Regler enthaelt (die
  Render-Harness verlangt das).
- **`bloom-filter` ist dem Render-Sweep beigetreten** (180 Zustaende, 5 Anker: 3/8 = 0,3750,
  3/7 = 0,4286, 0,5625, 36,54 %, und Modus A's Rechenbeispiel).
- **Neuer Guard-Block `card bloom measured rate`** (1.098 Pruefungen, 134 -> **135 Bloecke**):
  dritte MurmurHash3 in BigInt gegen 13 veroeffentlichte Vektoren; Positionen als die unteren drei
  Bits des vorzeichenlosen Hashs, was Pythons `% 8` auf dem vorzeichenbehafteten **nur deshalb**
  gleicht, weil 8 die 2³² teilt — gehalten, nicht angenommen, und mit dem Nachweis, dass die
  Konvention an den Lecture-Hashes ueberhaupt greift (negative Reste kommen vor); die Tabellen und
  jede Anfrage nachgebaut, die Asserts der Lecture (Zeilen 459/472) mitgeprueft; jede Rate als
  exakter Bruch; die Identitaet f(2) − f(1) = x(1 − x)(1 − x − x²) **exakt an 40 rationalen
  Punkten** (ein Polynom vierten Grades, also bewiesen, nicht abgetastet); die Goldener-Schnitt-
  Bedingung gegen das exakte Modell fuer n = 1…40 bei m = 8; die Schwelle 1/ln φ bei m = 10⁶; alle
  neun Zustaende des Lecture-Modus in DE und EN Zelle fuer Zelle zurueckgelesen; die Panel-Gruppen;
  jede Kartenzahl aus der Rechnung abgeleitet und je Feld in beiden Sprachen gezaehlt, samt
  Zahlenreihenfolge; ein Ausschluss-Sweep fuer die Kartenzahlen; elf Fixtures und eine Kontrolle.
- Cache-Bump auf **v155**; Akkordeon-Kommentar 125/387/119/143/391.

## Verifikation

- **Mutationstest: 58 Mutationen, 58 gefangen, 0 entkommen, 0 inert, 3 gruene Kontrollen**,
  Kontrolle vor und nach dem Lauf gruen (Schlankfassung: Setup + Render-Helfer + Uebersetzer + der
  neue Block, ~0,5 s je Lauf). Abgedeckt: Lab-Daten und -Arithmetik (12), der gerenderte Stand (11),
  das Panel (5), die statischen Saetze in beiden Sprachen (7), Kuratierung (2), Kartentext DE/EN
  (16), das Modell des Guards selbst (5).
- **Eine Blindstelle zeigte erst der Mutationstest:** eine auf „x lies below it." gekuerzte
  *englische* Uebersetzung des Zweit-Hash-Satzes lief gruen, weil der Block nur pruefte, dass
  *eine* Uebersetzung existiert und gerendert wird. Jetzt muessen die englischen Lab-Saetze
  dieselben Zahlen in derselben Reihenfolge tragen wie die deutschen, und jede Richtung („steigt",
  „fallen", „hebt … von f(1) auf f(2)", „liegt darunter") steht in **beiden** Sprachen als Anker,
  der gegen die Rechnung geprueft wird.
- **Kein Browsertest** — in unbeaufsichtigten Laeufen gesperrt. Ersatz headless: Render-Sweep
  (180 Zustaende ohne DOM, jeder Regler bewegt seinen Modus und nur ihn, DOM- und Binding-Pfad
  identisch), Panel-i18n (1.150 Textknoten, alle uebersetzt), englischer Render (180 Zustaende,
  kein Deutsch, kein Platzhalter) und die Zellrueckleseprobe des neuen Blocks.
- **Volle Suite gruen: 135 Bloecke, exit 0, 368 s** (render coverage 117.927 Zustaende ueber 22
  Labs). Aeltere Bloecke fingen unterwegs drei eigene Fehler: den fehlenden englischen
  `formulaRefs`-Eintrag, die letzte Akkordeon-Zahl (391 statt 389 — Tafelwerk, Lecture-Summe und
  Concept-Maximum wachsen alle) und ein rohes `>` im `expr` (`expr markup safety`, jetzt `&gt;`).
- Commits: `425e97f` (feat), `c2422cc` (docs), `7862150` (fix), dazu dieser Nachtrag.

## Offener Rest

- Push nach `origin/main` bleibt Entscheidung des Menschen. `origin/main` steht auf `781cdad`
  und traegt die Kette ab v137 nicht.
- **Naechster gemessener Kandidat:** Lecture 14s eigene Skalierungsaussage im selben Abschnitt.
  Zeile 466 sagt „Error probability is O(1/num_bins), decreases polynomially with memory", Zeile 450
  „Can drive the false positive rate down exponentially with more time/compute", und das Dolma-
  Beispiel setzt die Rate auf 1e-15. Gerechnet: mit optimalem k ist f* = 2^(−(m/n)·ln 2), also
  **exponentiell in Bits je Element**, nicht in Rechenzeit allein (bei festem m/n hat k ein Minimum);
  1e-15 kostet **71,8879 Bits je Element und k* = 49,83 ≈ 50 Hashes**, jede weitere Dekade
  **4,7925 Bits und 3,3219 Hashes**, waehrend k = 1 fuer dieselbe Rate rund **10¹⁵ Bits je Element**
  braeuchte. Gegen den Kopf: „1e-15" steht nur als Float-Toleranz in einem fremden Lab, Dolma nur
  als Datensatzname, keiner der Saetze und keine der Zahlen in der App.
