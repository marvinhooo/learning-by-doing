# Deep Review 2026-11-21 — v179: was Dolmas 1e-15 kostet

Geplanter Lauf. Gebaut im zugewiesenen Worktree `ecstatic-murdock-307ba7`, nachdem er per
`git merge --ff-only` auf den Kettenkopf v178 (`79edea9`, Branch `claude/amazing-swirles-a036c3`)
gezogen war. Ahnenpruefung ueber alle `refs/heads` und `refs/remotes`: keine Spitze ausserhalb.
Die juengsten Worktrees (`amazing-swirles`, `admiring-sinoussi`, `suspicious-golick`) sind sauber,
es lag keine uncommittete Arbeit herum. Keine laufende Codex-Session.

## Der Kandidat, den v178 notiert hatte

„Lecture 14s *polynomially* (Zeile 466) gegen *exponentially with more time/compute* (Zeile 450)
und Dolmas 1e-15." Vor dem Bauen nachgemessen: die App hatte die Bloom-Formel nur **vorwaerts**
(m, n → k*, f). `71,8879`, `4,7925`, `49,83`, `0,6185` standen in keiner der beiden Sprachdateien,
und keine Stelle loeste die zwei Lecture-Saetze auf. Der Hebel war also echt.

## Was die Lecture sagt und was das Modell sagt

Trace S. 10–11:

- Z. 450: „Can drive the false positive rate down exponentially with more time/compute"
- Z. 466: „Error probability is O(1/num_bins), decreases polynomially with memory"
- Z. 502–505: k* = ln 2 · m/n, „results in f ~ 0.5", f = 0.5^k
- Z. 509–511: „Example: Dolma — Set false positive rate to 1e-15 — Perform on items = paragraphs"

Zusammen gelesen legen 450 und 466 nahe: *Speicher ist der schwache Hebel, Rechenzeit der starke.*
Das Modell der Lecture selbst sagt etwas anderes:

| Frage | Antwort |
|---|---|
| beste Rate bei gegebenem m/n | f* = 2^(−k*) = e^(−(ln 2)²·m/n) — ln f* ist **linear in Bits je Element** |
| Preis einer Dekade beim Optimum | **4,7925 Bits je Element** und **3,3219 Hashes je Anfrage**, beide additiv |
| Dolmas 1e-15 | k* = 49,83 → **k = 50**, **71,8879 Bits ≈ 9 Bytes je Absatz** (8,99 GB je Mrd. Absaetze); bei k = 50 Rate 1,0001e-15 |
| dieselbe Rate mit festem k | k = 1: 10¹⁵ Bits (125 TB) je Absatz · k = 2: 6,32e7 · k = 8: 595,91 · k = 32: 77,06 |
| Rechenzeit allein (m/n = 10, die Analyse der Lecture: m = 1000, n = 100) | Untergrenze 0,0082 fuer jedes k; k = 7 exakt optimal (0,0082), **das k = 10 der Lecture gibt 0,0102**, k = 20 0,0547 |

Also halten die beiden Saetze **verschiedene Partner** fest: 466 haelt k = 1 fest (dann ist
f ≈ n/m, jede Dekade kostet das Zehnfache an Speicher), 450 laesst den Speicher stillschweigend
mitwachsen. Exponentiell faellt die Rate in den Bits je Element, wenn k mit ihnen waechst. Und die
eigene Beispielwahl der Lecture (k = 10 bei m/n = 10) liegt jenseits des Optimums, 24 % schlechter
als k = 7.

## Was gebaut ist

1. **Formelkarte `bloom-bits-per-element`** (DE/EN, L14 S. 10–11) mit der vollen Reihenfolge der
   Leitplanken: Problem, Namen, Zahlenfall (Dolma), allgemeine Formel, Intuition (faire Muenzwuerfe:
   jede Probe halbiert, aber nur fuer 1/ln 2 = 1,4427 Bits mehr), Fallstrick (450/466 als
   „Speicher polynomiell, Rechenzeit exponentiell" gelesen), Selbstcheck und Antwortschluessel.
   Kuratiert in Lecture 14 und im Concept `bloom-filters` nach `bloom-measured-rate`.
2. **Lab `bloom-filter`, Modus C „Dolmas Ziel 1e-15: was eine Rate kostet"** — ein Regler fuer die
   Zielrate 10^−d (d = 1 … 18, Start bei Dolmas 15). Gezeigt werden das Optimum (k*, Bits, Bytes,
   Rate bei ganzem k), eine Tabelle „dieselbe Rate mit festem k" mit dem Faktor fuer eine Dekade
   mehr (bei Dolmas 1e-15: k = 1 ×10, k = 2 ×3,16, beim Optimum k = 50 nur ×1,07), Lecture 14s eigene Analyse bei m/n = 10 mit
   Untergrenze, ob m/n = 10 das Ziel erreicht (nur fuer d ≤ 2), und das Urteil zu 450/466.
3. **Nebenbefund korrigiert:** das 1-%-Beispiel im Concept `bloom-filters` schrieb
   „9,58 Millionen Bits (ca. 1,14 MB)". Richtig: 9.585.058 Bits = **9,59 Mio.**, und 1,198 MB =
   **1,20 MB** (1,14 ist die Zahl in MiB). Es ist genau d = 2 der neuen Karte (2 · 4,7925 = 9,5851).

## Pruefung

- **Neuer Guard-Block `card bloom bits per element`** (135 → 136 Bloecke, 1.761 Pruefungen): das
  Modell auf zweitem Weg (Bisektion mit `expm1` statt geschlossener Form mit `log1p`;
  Goldener-Schnitt-Suche ueber reelles k statt k* = r·ln 2; die exakte Analyse ueber
  `exp(kn·log1p(−1/m))`), alle 18 Zielraten in DE und EN gerendert und Zelle fuer Zelle
  zurueckgelesen, Zeilenbeschriftungen und Ja/Nein-Richtung in beiden Sprachen verankert, das Panel,
  die Traegheit der alten Modi gegen den neuen Regler, das korrigierte Concept-Beispiel, alle
  Kartenzahlen abgeleitet und je Feld gezaehlt, gleiche Zahlenfolge DE/EN, Ausschluss-Sweep, acht
  Fixtures und eine Kontrolle.
- **Render-Sweep** um Modus C erweitert; alle alten Anker tragen den Startwert `bloomTarget: "15"`,
  drei neue Anker (71.8879, 1.0000e+15, das 0.0102 der Lecture).
- **Mutationstest: 58 Mutationen, 55 vom neuen Block gefangen, 0 anderswo, 0 entkommen, 0 inert,
  3 gruene Kontrollen**, Kontrolle vor und nach gruen. Der erste Durchgang zeigte zwei Dinge: ein
  Render-Absturz (Routing kaputt → Modell-Modus greift nach dem DOM) kam als nackter `ReferenceError`
  statt als Meldung des Blocks — jetzt faengt der Block ihn und benennt ihn; und zwei
  Mutationsstrings waren mehrdeutig bzw. passten nicht (praezisiert). Vorab aus der Planung zwei
  Luecken geschlossen: die Beschriftungen der Analysezeilen und die Richtung der englischen
  Ja/Nein-Saetze waren nur auf Existenz geprueft.
- **Kein Browsertest** (unbeaufsichtigt gesperrt); Ersatz headless wie oben.
- **Volle Suite gruen: 136 Bloecke, exit 0** (368 s mit der Vorfassung des Blocks, 371 s mit der
  endgueltigen); render coverage 118.267 Zustaende ueber 22 Labs. Feature-Commit `d6d5ae7`.

## Fuer dich als Lernenden

Der Modus beantwortet eine Pruefungsfrage, die die Lecture nur andeutet: *Wie skaliert ein Bloom
Filter?* Die kurze Antwort, die man sich merken sollte: **„Pro Dekade FPR rund 4,8 Bits und 3,3
Hashes je Element — additiv, solange k mitwaechst; mit festem k wird es polynomiell teuer, und mehr
Hashes bei festem Speicher helfen nur bis k*."** Probier im Lab d = 2 gegen d = 3 aus: genau dort
kippt, ob die 10 Bits je Element der Lecture-Analyse noch reichen.

## Naechster Kandidat (ungeprueft)

Lecture 11, MiniCPM-Folie: „the gap between the largest model here and the actual model they train
is ~5x". In der App steht das nicht (0 Treffer fuer die Aussage). Ob sich daraus eine Rechnung
machen laesst, haengt an den Modellgroessen der Folie (9M, 30M, 170M fuer die Batch-Fits; die
Zielmodelle 1,2B/2,4B) — **vor dem Bauen nachmessen**, ob die Zahlen in der PDF stehen; Werkzeug
dafuer ist der Hebelarm der Extrapolation (Hoehenfehler eins zu eins, Steigungsfehler mal Dekaden).

Push nach `origin/main` bleibt deine Entscheidung.
