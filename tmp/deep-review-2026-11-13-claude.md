# Deep Review 2026-11-13 — das Maß, das die Baseline nicht sehen kann

Geplanter Lauf, Zähler 50 -> 51. Gebaut auf dem Kettenkopf v171 (`9215211`) im zugewiesenen
Worktree `modest-lamarr-feb5ac`, per `git merge --ff-only` von v136 aufgeholt. Ahnenprüfung über
alle `refs/heads` und `refs/remotes`: keine Spitze außerhalb des Kopfs; `origin/main` (`781cdad`)
ist Vorfahre. Die jüngsten Deep-Review-Worktrees (`dazzling-banach`, `wt171`) sind sauber, keine
uncommittete Arbeit zu bergen. Keine laufende Codex-Session (Haupt-Checkout-mtimes vom 05.10.).

## 1. Der notierte Hebel — nachgemessen

v171 nannte als nächsten Kandidaten die Trace-Zeilen mit `# @inspect`, deren Wert die PDF nicht
druckt. Gemessen über alle neun Traces (312 `@inspect`-Zeilen):

| Lecture | rechnende Inspect-Zeilen | Befund gegen den Kopf |
|---|---|---|
| L01 | Kompressionsraten, BPE-Merges | abgedeckt (`compression-ratio`, BPE-Labs) |
| L02 | 70B × 15T auf 1024 H100 → 143,93 Tage; größtes Modell auf 8 H100 | abgedeckt (`FB_NAPKIN`; `zero-stage-ceiling`) |
| L06 | Benchmarks | hardwareabhängig, nicht rechenbar |
| L08 | `int_divide` | trivial |
| L10 | Llama 2 13B: Speicher, Latenz, Durchsatz bei B = 1/64/256, GQA K = 8 | vollständig abgedeckt (13.015.449.600 Parameter, 26,87 GB, 8,02 ms …) |
| L14 | Bloom-Filter, DSIR, LSH | abgedeckt (m/n = 10, k* = 6,93, f ≈ 0,0082) |
| L17 | Baseline-Beispiel, Sortier-Rewards, `freezing_parameters`, `compute_deltas` | **hier die Lücken** |

Die Achse ist damit ausgemessen. Lecture 17 trägt als einzige mehrere rechnende Stellen, die die
App nicht hat.

## 2. Der Befund

Lecture 17 (Zeilen 84–100) begründet die Baseline an zwei Zuständen: s₁ bringt 11 oder 9, s₂ bringt
0 oder 2, alles gleich wahrscheinlich, „|∇π(a|s)| = 1“. Sie druckt `torch.std([11, 9, 0, 2])` = 5,323
und nach b(s₁) = 10, b(s₂) = 1 `torch.std([1, −1, −1, 1])` = 1,155.

**Beide Zahlen stimmen, das Maß ist das falsche.** `torch.std` ist verschiebungsinvariant: Für jede
Konstante c ist `torch.std(R − c)` = 5,3229. Die Lecture-Zahl „ohne Baseline“ ist also schon die
Streuung *mit* dem globalen Mittel 5,5 als Baseline. Der Schätzer ist ĝ = ∇log π(a|s)·(R − b(s)),
und der Score hat in jedem Zustand den Mittelwert null (genau das macht jede Baseline zulässig) —
also streut ĝ um die Null, und was zählt, ist das zweite Moment E[(R − b(s))²]:

| Baseline | E[(R − b)²] | Var(ĝ) | Lecture-Maß `torch.std` |
|---|---|---|---|
| b = 0 | 51,5 = 1 + 20,25 + 30,25 | 51 | 5,3229 |
| c = 5,5 (global) | 21,25 = 1 + 20,25 | 20,75 | 5,3229 |
| c = 10 | 41,5 = 1 + 20,25 + 20,25 | 41 | 5,3229 |
| b(s) = Zustandsmittel | 1 | 0,5 | 1,1547 |
| b(s) vertauscht | 82 | 81,5 | 10,4563 |

Zerlegung: E[(R − c)²] = innerhalb (1) + zwischen den Zuständen (20,25) + Versatz (μ̄ − c)².
`torch.std` sieht nur die ersten beiden. Die globale Baseline senkt die Varianz um den Faktor 2,4578
— unsichtbar im Lecture-Maß —, die zustandsweise um den Faktor 102. Das Verhältnis der Lecture,
85/3 zu 4/3 = 21,25, ist genau E[(R − μ̄)²] gegen E[(R − μ(s))²]: die Lecture vergleicht, ohne es
zu sagen, die globale mit der zustandsweisen Baseline.

Realisierung: tabellarische Policy mit einem Logit je Zustand, π(a₁|s) = σ(2θ_s), gleichverteilt —
Score +1/−1, per Autograd bestätigt; Monte Carlo mit 200.000 Stichproben je Baseline trifft 51,04 /
20,76 / 0,50. Dass das Zustandsmittel hier zugleich varianzoptimal ist, liegt an der
Gleichverteilung (Score-Beträge gleich); bei π(a₁|s) = 0,8 wandert das Optimum auf (1 − q)R₁ + qR₂
(9,4 statt 10,6) — dieselbe Koinzidenz, vor der `baseline-variance` bei p = 0,5 schon warnt.

**Warum das eine Lücke war, obwohl v141 das Beispiel als „abgedeckt“ führte:** `baseline-variance`
ist ein Ein-Zustands-Modell. Es ist tiefer als die Lecture bei der Frage *innerhalb* eines Zustands
(b* = 1 − p), trägt den Term *zwischen* den Zuständen aber gar nicht — und genau der ist der Grund
für ein Gruppenmittel je Prompt statt eines Batchmittels. Die Karte `advantage` sagte dazu nur
qualitativ „Das Zentrieren reduziert meist das Rauschen zwischen unterschiedlich schweren Prompts“.
„5,323“, „1,155“, eine konstante Baseline und ein zweites Moment kamen im RL-Teil null Mal vor.

## 3. Umsetzung

- **Formelkarte `baseline-two-states`** (DE/EN, Antwortschlüssel, `l17`/`a5`), kuratiert in der
  Lecture-17-Station und im Concept `policy-gradient`, jeweils nach `advantage`. 118 -> 119 Formeln.
  Kurzcheck: (a) warum `advantages.std()` für Batchmittel und keine Baseline dasselbe zeigt und
  welche Zahl stattdessen zählt; (b) welchen Teil das Gruppenmittel herausnimmt, den das Batchmittel
  stehen lässt (20,25).
- **Lab `baseline-variance`, Modus C „Zwei Zustände · Lecture 17s eigenes Beispiel“**: fünf
  Baselines (keine, global 5,5, Konstante 10, Zustandsmittel, vertauscht), n geteilt mit A/B; je
  Stichprobe Beitrag und Richtung („macht a₂ wahrscheinlicher · falsch“ — das „9 > 2“ der Lecture),
  darunter die Zerlegung, Var₁, Var_n, Faktor gegen b = 0 und Lecture 17s `torch.std` daneben.
  Vierte Kurzcheck-Frage zum Modus C.
- Render-Sweep: Modus C registriert (bvStateBaseline nur in C, n in allen drei Modi), zehn neue
  Anker; die 18 alten Anker tragen den neuen, dort inerten Regler.

## 4. Verifikation

- Neuer Guard-Block `card baseline two states` (v172): die vier Rewards einmal aus dem Trace getippt,
  alles andere hergeleitet — Score per finiter Differenz von log σ(2θ) statt getippter ±1,
  `torch.std` mit Bessel nachgebaut und gegen die zwei gedruckten Zahlen gehalten (die
  Populationsform druckt sie nicht), Verschiebungsinvarianz auf 161 Konstanten, Unverzerrtheit und
  Zerlegung auf 1.369 Baselines, Optimum per Rastersuche (Zustandsmittel bei q = 0,5, nicht bei
  0,8), Modus C in allen 20 Zuständen zellweise zurückgelesen, die Lab-Funktionen zusätzlich auf
  841 Raster-Baselines, die Kartenzahlen in beiden Sprachen feldgebunden.
- **Mutationstest: 59 Mutationen, 56 gefangen, 2 Kontrollen grün, 1 äquivalent, 0 inert.**
  Äquivalent: die Versatz-Zeile mit b[1] statt b[0] — sie erscheint nur für Konstanten, und dass sie
  *genau* dort erscheint, beweist der Block selbst. Zwei Entkommer des ersten Laufs haben den Block
  verschärft: (1) „Null-Beitrag als falsch gezählt“ war auf den angebotenen Baselines äquivalent,
  weil die einzige Null in s₂ liegt, wo a₂ ohnehin besser ist — jetzt hält ein Raster die
  Lab-Funktionen auch bei b(s₁) = 11; (2) zwei Zahlen stehen in Beispiel *und* Antwort, ein Test
  über den Gesamttext war für eine einzelne Drift blind — die Phrasen sind jetzt an ihr Feld gebunden.
- Volle Suite grün: 129 Blöcke, exit 0, 306 s; render coverage 20 Labs / 104.569 Zustände. Drei
  ältere Blöcke fingen unterwegs je einen echten Fehler: die Render-Sweep die 18 alten Anker ohne
  den neuen Regler; `card numerals` die deutschen Aliasse „5.323 1.155“ (deutsch gelesen
  Tausendergruppen); `data value i18n` die Eigenschaft `title` der neuen Lab-Daten, die den Scan auf
  82 anderswo übersetzte Titel ausgeweitet hätte (jetzt `heading`; 723 Werte über 35 Eigenschaften).
- **Kein Browsertest** (unbeaufsichtigt gesperrt). Ersatz: headless Render aller Modus-C-Zustände
  in DE und EN (Render-Sweep und englischer Render über den echten Übersetzer).

## 5. Offen / nächste Hebel (gemessen, nicht gebaut)

Alle vier fehlen gegen den Kopf und sind Lecture-Stoff mit Rechnung:

1. **L17 `freezing_parameters`:** ratio = p/p_old ohne `no_grad` hat den Gradienten exakt 0, mit
   `no_grad` 1 − σ(2) = 0,1192. Die App nennt „ohne Gradient“ nur als Quiz-Option, nie die Folge.
   A5 §6 verlangt „a few lines“ für `old_log_probs`.
2. **L17 Sortier-Task:** zwei Reward-Funktionen auf [3, 1, 0, 2] — exakte Positionen geben
   [0, 3, 1, 2] und [7, 2, 2, 5] beide 1, Inklusion + Ordnung 6 und 3. „Teilpunkte“ steht in der App
   nur als A5s „keine Teilpunkte“.
3. **L17 Zeile 555:** die Lecture begründet den Verzicht auf die Std-Normalisierung (Dr. GRPO) mit
   Längenbias; der Std-Nenner erzeugt aber eine Gewichtung nach Schwierigkeit (A5 §5.4
   `derive_difficulty_reweightings`), der Längenbias kommt vom 1/|o|-Nenner. Die App trägt beides
   korrekt, markiert aber die Verwechslung der Quelle nicht.
4. **L14 Bloom:** `false_positive_rate = num_mistakes / (len(items) + num_mistakes)` ist ein Anteil
   an den positiven Antworten (FP/(TP+FP)), keine False-Positive-Rate (FP/Negative), die die App
   korrekt lehrt — die Abweichung der Quelle ist nicht markiert.

Außerdem weiter offen: Push nach `origin/main` (Entscheidung des Menschen), Browsertest der Modi C
von `lsh-bands` und `baseline-variance` bei 360 px in DE/EN, `FC_PUBLISHED` (tote Daten).
