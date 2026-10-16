# Deep Review 2026-10-16 (Claude, geplanter Lauf) — v146

## Kurzfassung

Nachdem alle 17 Lectures quellseitig abgeglichen sind, beginnt dieser Lauf den nächsten Hebel: die
Kernprobleme der Schnellpfad-Stationen gegen das, was die Plattform vorrechnet. Der erste Fund
liegt in der Station `a1-train`: A1 `learning_rate_tuning`. Das Problem verlangt einen Lauf, den
keine Fläche der App vorhersagt, obwohl er sich exakt vorhersagen lässt. Dafür gibt es die neue
Formelkarte `sgd-lr-toy` und den Guard `card sgd lr toy`.

## Kettenstand

- Gebaut auf v145 (`366676b`), Branch `claude/deep-review-v146`. Die Ahnenprüfung über
  `refs/heads` und `refs/remotes` findet keinen Zweig außerhalb.
- **Alles ab v137 ist weiter ungepusht**; `origin/main` = `781cdad` (v136). Ob die Kette nach
  `main` gepusht oder gemergt wird, entscheidest du.

## Die Lücke

A1 §4.2 (S. 30–31) zeigt eine SGD-Klasse mit abklingender Lernrate α/√(t+1) und eine
Mini-Schleife: `weights = 5*randn(10,10)`, `loss = (weights**2).mean()`, `lr = 1`.
`learning_rate_tuning` verlangt dieselbe Schleife mit 1e1, 1e2 und 1e3 über 10 Iterationen.

Was es in der App gab:

- die Station `a1-train` mit dem Problem als Kern, aber nur mit den Karten cross-entropy, adamw,
  cosine-lr und gradient-clip;
- das Lab `stability-edge` mit η_div = 2/λ_max. Es dient aber A1 `learning_rate` (b), das auf
  dem Schnellpfad unter „später“ steht, und rechnet ohne Schedule.

`√(t+1)` kam im Markup null Mal vor.

## Was die Karte jetzt rechnet

- Der Loss ist isotrop. Jeder Schritt multipliziert **alle** Gewichte mit
  f_t = 1 − α/(50·√(t+1)) und den Loss mit f_t². Die Initialisierung kürzt sich heraus, und jedes
  Verhältnis gedruckter Werte steht vor dem Lauf fest.
- lr = 1: L_9/L_0 ≈ 0,8275, nach 100 Werten 0,476. lr = 1e1: 0,1344.
- **lr = 1e2:** f_0 = −1 spiegelt jedes Gewicht an der Null, und der zweite Wert gleicht dem
  ersten *exakt*. Danach kommen 0,1716 und 0,0041, und f_3 = 0 setzt alle Gewichte auf null
  (L_4 = 0; in float32 bleibt nur Rauschen weit unter 10⁻¹⁰). Diese Rate ist die schnellste, sieht
  in den ersten beiden Werten aber nach Stillstand aus.
- **lr = 1e3:** f_0 = −19, also ×361 im ersten Schritt, und L_9/L_0 ≈ 9,27·10¹⁶. Der Schedule
  rettet den Lauf erst ab t = 99, in der 100er-Schleife des Handouts also nie.
- Die Kante liegt bei 100 und nicht bei 1, weil der Mittelwert die Krümmung durch n = 100 teilt.
  Die Karte schließt damit an die Regel η = 2/λ aus `stability-edge` an.

Die Karte steht im Tafelwerk und in Lecture 2 direkt hinter `adamw`, am Ende des Konzepts `adamw`
und auf dem Schnellpfad-Schritt `a1-train`. Dazu kommen ein neues l02-Lernziel und der
Seitenverweis A1 S. 30–31 · L2 S. 15.

## Guard und Verifikation

- `card sgd lr toy` (Block 104, 170 Prüfungen) fährt eine echte Schleife auf zufälligen
  10×10-Gewichten mit Finite-Differenzen-Gradient. Das Ergebnis muss mit der geschlossenen Form
  übereinstimmen, bei vier Lernraten und zwei Seeds. Die Isotropie hat einen Sehnachweis: Ein
  gewichteter Loss liefert seedabhängige Verhältnisse. Die Krümmung wird per zweiter Differenz
  gemessen. Die Kanten werden gesucht statt eingetippt. float32 wird mit `Math.fround` in der
  Reihenfolge von torch nachgerechnet, mit lr = 99 als Sehnachweis. Alle Kartentexte DE/EN werden
  aus dem Modell gebaut; dazu kommen die Verdrahtung, sieben Fixtures und eine Kontrolle.
- Mutationstest: 42 Mutationen, **0 entkommen, 0 inert**. Im ersten Lauf entkamen drei. Der
  float32-Sehnachweis fiel über die falsche Klausel. Eine Schleife war redundant und folgte schon
  aus der Suche. Zwei Tokens hatten keine Fixture. Alle drei sind behoben. Zwei äquivalente
  Mutanten wurden ausgesondert und benannt.
- Volle Suite: 104 Blöcke grün. **Kein Browsertest** (geplanter Lauf). Offen bleibt der
  Browsertest v139–v146.

## Nächste Hebel

1. Browsertest v139–v146 (DE/EN, 360 px) in einer beaufsichtigten Sitzung.
2. Push/Merge der Kette v137–v146 nach `main` (Nutzerentscheidung).
3. Den Handout-Abgleich fortsetzen. Kandidaten aus der Vorprüfung dieses Laufs:
   - **A2 `alternate_ring_all_reduce`** (Kern in `a2-calcs`): Das Handout fragt nach der Zeit
     des alternativen Rings. Jeder Schritt schickt ein ganzes x der Größe S, also (N−1)·S/W gegen
     2(N−1)·S/(N·W) beim Reduce-Scatter-plus-All-Gather-Ring, rund N/2-mal langsamer. Das Lab
     `comm-crossover` rechnet diese Variante nicht.
   - **A1 `unicode1`** (Kern in `a1-bpe`): `chr(0)`, `repr` gegen `print`. „NUL“ und `\x00` haben
     null Treffer.
