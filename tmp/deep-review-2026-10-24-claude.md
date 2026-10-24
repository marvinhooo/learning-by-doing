# Deep Review 2026-10-24 (geplanter Lauf) - v155

Branch `claude/deep-review-v155`, Kettenkopf jetzt v155 auf v154 `ac3f9a4`. Alles ab v137 ist
weiterhin ungepusht; `origin/main` = `781cdad`. Vor dem Lauf: alle Branch-Spitzen (lokal und
remote) liegen in `ac3f9a4`; die uncommitteten Worktrees sind die bekannten alten
(`charming-mccarthy-525697`, `gracious-booth-5724b3`, `upbeat-bartik-bc0268`,
`xenodochial-jones-725f8d`, `frosty-swirles-966e50`, alle geborgen oder ueberholt).

## 1. Der Hebel: Optimizer-Annahmen-Sweep, Teil 2

Der v154-Kandidat: Modus B des Labs `stability-edge` rechnete die optimale Lernrate als
B/(B + B_crit) und druckte daraus exakte Faktoren, ohne den Optimizer zu nennen. Die Bedingung aus
v154 war, vor einer Aenderung eine Quelle zu haben. Die Quelle ist die Arbeit, die L1 fuer die
kritische Batchgroesse nennt: **McCandlish et al. 2018, arXiv 1812.06162.**

| Stelle in der Arbeit | Aussage |
|---|---|
| §2.2, Gl. 2.6 | ε_opt(B) = ε_max/(1 + B_noise/B), hergeleitet fuer reines SGD |
| §3.1 | fuer Adam und RMSProp folgt die optimale Lernrate anfangs B^α mit α zwischen 0,5 und 1 je nach Aufgabe, dann wird sie etwa konstant |
| Anhang A.2, Gl. A.3 | Zentrum der Rastersuche (B/(B + B*))^α: α = 1 fuer SGD und Momentum, 0,5 < α < 1 fuer Adam |
| Anhang E.2 | α = 0,5 folgt aus Adams Nenner √v; ein grosses β₂ wie 0,999 schiebt α Richtung 1 |
| §2.3, Gl. 2.11/2.12 | die Hyperbel folgt aus dem Rauschmodell, B_crit = E_min/S_min ist durch einen Fit an sie definiert |

L9 und A1 nennen keine Regel. A1 trainiert mit AdamW (§4.3). Der Befund ist also derselbe wie in
v153/v154: **eine SGD-Regel stand ohne Optimizer da, wo das Assignment AdamW vorschreibt.** Die
Folge war hier praktisch: wer A1s `batch_size_experiment` nach dem Lab nachtunt, zentriert das
Raster bei B = 1 um den Faktor 85,6667 zu tief. Unter AdamW liegt das Optimum irgendwo zwischen
9,2556- und 85,6667-mal unter dem bei B = 128.

## 2. Was sich im Lab geaendert hat

- **Neuer Regler** „Welcher Optimizer die Lernratenregel bestimmt“: SGD oder Momentum (α = 1,
  Default, §2.2) und AdamW mit schnellem zweitem Moment (α = 0,5, Anhang E.2). Die Spalte der
  optimalen Lernrate, die Abstandsspalte und der Ledger folgen α.
- **Zwei neue Ledgerzeilen**, unabhaengig vom Regler: das AdamW-Band gegenueber B = 128 und seine
  Breite in Verdopplungen.

| B | SGD (α = 1) | AdamW (α = 0,5) | Band | Rasterpunkte in Zweierschritten |
|---|---|---|---|---|
| 1 | 85,6667 zu gross | 9,2556 zu gross | 3,2103 Verdopplungen | 4 |
| 32 | 3 zu gross | 1,7321 zu gross | 0,7925 | 1 |
| 64 | 1,6667 zu gross | 1,2910 zu gross | 0,3685 | 1 |
| 128 | getroffen | getroffen | 0 | - |
| 256 | 1,5 zu klein | 1,2247 zu klein | 0,2925 | 1 |
| 1024 | 2,4 zu klein | 1,5492 zu klein | 0,6315 | 1 |

- **Neuer Kasten „Warum Adam die Wurzel zieht“**: derselbe erwartete Loss nach einem verrauschten
  Schritt, aus dem McCandlish die SGD-Regel herleiten. Bei Kruemmung 1 ist der Gewinn η·G², der
  Preis ½η²(G² + σ²/B). SGD: η_opt = G²/(G² + σ²/B) = B/(B + B_crit). Adam teilt durch
  √v = √(G² + σ²/B), der Preis wird ½η² bei jeder Batchgroesse, und es bleibt
  η_opt = G²/√(G² + σ²/B) ∝ (B/(B + B_crit))^0,5. Die Haelfte des Exponenten liefert schon der
  Nenner. Der Kasten endet mit der Konsequenz fuer A1s Sweep (Band statt Punkt, vier Rasterpunkte
  bei B = 1, einer bei B = 1024).
- **Prosa korrigiert (DE/EN):** der Confound-Kasten nennt SGD und die AdamW-Werte, der Kasten „Was
  dieser Modus nicht behauptet“ trennt die Hyperbel (an SGD, Momentum, Adam und RMSProp gefittet)
  von der optimizerabhaengigen Regel und nennt B* = B_crit als zweite Vereinfachung. Symboltabelle,
  Formelzeile, Beobachtungsauftrag (letzter Schritt: Optimizer auf AdamW) und Transferantwort
  („mindestens neunmal zu gross“ statt „fast zwei Groessenordnungen“, Raster ueber
  3,2103 Verdopplungen).
- **Nebenbefund im selben Modus:** „Daraus folgen die beiden Beziehungen“ behauptete, die Hyperbel
  folge aus der Definition B_crit = E_min/S_min. Bei McCandlish ist es umgekehrt. Neu formuliert.

## 3. Nebenbefund im Glossar

Konzept `scaling-practice`, Begriff „Kritische Schrittzahl-Skalierung“: „Ein 7B-Modell kann bei
4-facher Batchgroesse in einem Viertel der Schritte trainiert werden, ohne an Generalisierung
einzubuessen“ (EN: „without sacrificing final validation loss“). Die Zahl hatte keine Quelle, und die
App rechnet selbst das Gegenteil: auf der Hyperbel gilt das Viertel nur weit unterhalb von B_crit;
genau an B_crit braucht die Vervierfachung 62,5 % der Schritte und das 2,5-Fache der Tokens. Neu
geschrieben, mit L9s „The smaller the loss target, the bigger the batch“ als Grund, warum groessere
Modelle groessere Batches vertragen.

## 4. Pruefung

- Alle Zahlen in Python unabhaengig gerechnet; die Herleitung zusaetzlich numerisch: der Minimierer
  des erwarteten Loss auf fuenf ungleichen Koordinaten trifft B/(B + 256) bzw. √(B/(B + 256)) auf
  10⁻⁹.
- Guard `stability-edge`: 283 statt 191 Werte. Beide Exponenten als Minimierer derselben Formel
  (P = 1 gegen P = 1/√v), Band und Breite gegen diesen zweiten Rechenweg, beide Reglerzustaende in DE
  und EN gerendert, Regler vorgewaehlt, gebunden und durchgereicht, Metadaten und Glossar mit
  gerechneten Zahlen, die SGD-Saetze als verschwunden.
- **Mutationstest: 62 Mutationen, 62 gefangen, 2 Kontrollen gruen, 0 entkommen, 0 inert.** Der erste
  Lauf fand eine echte Luecke im Guard (der englische Satz zur umgekehrten Herleitung war
  ungeprueft), geschlossen.
- Volle Suite gruen (112 Bloecke; Lab-Render-Sweep 1374 Renders). Eigener Headless-Render aller
  24 Modus-B-Zustaende je Sprache mit echter de-DE-Locale: ohne Befund.
- Eine Formulierungsentscheidung: Gleichungsnummern stehen im sichtbaren Text als
  Abschnittsverweise (§2.2, §2.3, §3.1, Anhang E.2). Der Panel-Dezimal-Guard las „Gl. 2.6“ als
  deutschen Dezimalpunkt; § ist die Referenzklasse, die er strukturell kennt, also musste der Guard
  nicht aufgeweicht werden.

## 5. Offen

1. **Browsertest v139-v155** steht aus (in geplanten Laeufen gesperrt; Ersatz war Headless-Render).
2. **Push**: Kette v137-v155 liegt nur lokal.
3. **Nutzerentscheidung**: der Default des neuen Reglers ist SGD (der hergeleitete Fall, und der
   Beobachtungsauftrag schaltet zuletzt auf AdamW). Wer will, dass das Lab mit A1s Optimizer
   startet, stellt `SE_OPTIMIZERS` um; dann muessen Beobachtungsauftrag und Guard mit.
4. **Naechster Kandidat (Teil 3 des Sweeps):** A3 und A5 auf Skalierungsregeln pruefen, deren
   Herleitung einen anderen Optimizer voraussetzt als das Handout. Erster Pruefling: A3s Hinweis, die
   Lernrate je Modellgroesse zu waehlen, gegen die μP-Karten (Adam-Tabelle, v137) und
   `scaling-transfer`.
