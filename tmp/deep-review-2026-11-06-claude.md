# Deep Review 2026-11-06 — der Posten, der die Batchgröße nicht trägt (v166)

**Branch** `claude/deep-review-v166`, gebaut auf dem Kettenkopf v165 (`7138ba8`).
Der zugewiesene Worktree stand auf v136 (`781cdad` = `origin/main`), also 29 Versionen zurück;
`git switch` war nicht gesperrt, der Kettenkopf wurde direkt ausgecheckt. Die Ahnenprüfung über
**alle** `refs/heads` und `refs/remotes` fand **keine** Spitze außerhalb des Kopfs.
Haupt-Checkout seit dem 6. Oktober unberührt, keine laufende Codex-Session.

## Der Hebel

v165 schrieb seinen eigenen nächsten Schritt auf: „Fachlich offen bleibt die zweite Hälfte
desselben Problems: (c) FLOPs je AdamW-Schritt und (d) 400.000 Schritte, Batch 1.024, H100 mit
495 TFLOP/s bei 50 % MFU — `495` kommt in der App weiter null Mal vor."

Nachgemessen gegen `7138ba8`: `495` als **eigenständige** Zahl (nicht als Teil einer längeren —
die beiden Treffer von `grep 495` steckten in `2,4953`) stand in `index.html` und `i18n-en.js`
**null Mal**, und ebenso keine Antwortzahl. Vorhanden war
die Speicherseite (`adamw-peak-memory`), die FLOPs-Stückliste einer Sequenz
(`transformer-ledger`) und die MFU als Definition (`mfu`) — aber **keine Karte verband eine
FLOPs-Zahl mit einer Stundenzahl auf dieser Hardware**. `wallclock-bridge` tut das für A4s
*gemessenen* B200-Lauf; A1 verlangt die Gegenrichtung: die Vorhersage eines geplanten Laufs.

## Was gerechnet wurde

**(c)** `F_step = c·P`, c = 14 zeilenweise aus A1s Algorithm 1 (Zeile 8: 2, Zeile 9: 3,
Zeile 10: 4, Zeile 11: 5; Zeile 7 ist ein Skalar und O(1)).
Für GPT-2 XL: F_step = 14 · 1.640.452.800 = **22.966.339.200 FLOPs**.

**(d)** Ein Schritt kostet 3 · 3.516.769.894.400 · 1.024 = 10.803.517.115.596.800 FLOPs,
400.000 Schritte 4,3214·10²¹; geteilt durch 2,475·10¹⁴ FLOP/s sind das 17.460.229,6818 s =
**4.850,0638 Stunden** = 202,0860 Tage. Auf zwei unabhängigen Wegen gerechnet (über die
Schritt-FLOPs und über die FLOPs je Token).

## Die fünf Pointen

1. **Die Form ist die Antwort.** In `14·P` steht kein B und kein T — der einzige Posten des ganzen
   Problems, der die Batchgröße nicht trägt. Der *Anteil* des Optimizers ist damit keine
   Eigenschaft von AdamW, sondern eine des Batches. Im Guard **durch Variation** bewiesen.
2. **Die Größenordnung.** Der ganze AdamW-Schritt über 1,64 Mrd. Parameter kostet so viel wie
   **2,2291 Token**; über alle 400.000 Schritte sind das **37,1173 Sekunden** von 4.850 Stunden.
3. **Die Konventionsfrage ist gemessen, nicht weggeredet.** c = 8 bis 30 → Anteil 0,0001215 % bis
   0,0004555 %, Gesamtarbeit 21,2099 bis 79,5371 s. Für eine Stunde bräuchte es c = 1.357,8568,
   für 1 % eines Schritts c = 66.522,1429.
4. **6ND ist 4,4678 % zu niedrig — und 9,0288 Tage zu kurz.** Die drei Stufen der Abkürzung in
   Stunden: 4.633,3722 / 4.406,2550 / 4.850,5022 gegen exakt 4.850,0638. Die Zerlegung ist als
   Identität an 20 Größe/Kontext-Kombinationen geprüft: 164.682.137.600 + 317.849.600 −
   322.122.547.200 = −157.122.560.000 = 2PT − F_fwd.
5. **Der Widerspruch, den A1 selbst aufmacht.** (b) sagt B_max = **3**; (d) verlangt Batch
   **1.024** auf **einer** H100 — M(1.024) = 15.639,3275 GiB, also 210 Karten. Gradient
   Accumulation löst es: 342 Mikrobatches (341·3 + 1) ändern den **Speicher, nicht die FLOPs**.
   Die 4.850,0638 Stunden stehen unverändert, und der AdamW-Schritt bleibt einer je Schritt.

Dazu: die 50 % MFU sind A1s **Annahme**. `t·MFU = 2.425,0319 h` ist über sechs MFU-Werte bewiesen;
bei A4s gemessenen 17,1003 % (aus `wallclock-bridge` gelesen) wären es 14.181,2243 h, das
2,9239-Fache.

## Nebenbefund, mit umgesetzt

Die Schnellpfad-Station `a1-accounting` nennt `adamw_accounting` als Kern und versprach
„Weggelassen: nichts", beschrieb in `task` aber nur (a) und (b) und führte in `formulas` weder
`adamw-peak-memory` (v165) noch die neue Karte. Beide ergänzt, `task` zweisprachig um die zwei
Compute-Teile erweitert.

## Verifikation

- **Guard `card adamw step flops`**: 485 Prüfungen, Suite 120 → 121 Blöcke. V, L, D, H, F, T aus
  `TL_V`/`TL_MODELS`/`TL_ROUND64`/`TL_CTX`, P über die von `transformer-ledger.expr` deklarierte
  Formel, die vier FLOPs-Terme über die `term`-Strings des Labs, A4s MFU aus `wallclock-bridge`,
  a/b gegen das, was `adamw-peak-memory` druckt. **Getippt sind nur A1s eigene Vorgaben**
  (495, 50 %, 400.000, 1.024, 80 GB) — und das steht als Grenze im Block.
- **Mutationstest: 187 Mutationen, 182 von diesem Block gefangen, 0 entkommen, 0 unerklärt inert**,
  5 Kontrollmutationen in bewusst ungebundenen Feldern blieben grün, Kontrolllauf vor und nach grün.
  Schlankfassung 0,3 s je Lauf.
- **Zwei echte Guard-Lücken, die erst der Mutationstest zeigte, und beide geschlossen:**
  (1) Die `intuition` druckte 2,2291 und 1.048.576, und nichts hielt sie — `intuition` ist jetzt
  gebundenes Feld. (2) „Liegt T darunter, wiegt das Embedding schwerer" nach „darüber" zu kippen
  ließ **jede Zahl an ihrem Platz** und entkam; jetzt ist jede Richtungshälfte an ihre Folge
  gebunden.
- **Ein echter Fehler in der Karte, vor dem Guard gefunden:** der Fallstrick schrieb 79,5370, wo
  der Wert 79,5371 ist. In beiden Sprachen korrigiert.
- **Kein Browsertest** (geplanter Lauf, `preview_start` unbeaufsichtigt gesperrt). Ersatz: die
  Karte durch die app-eigenen Renderer (`formulaSummaryPrimer`, `formulaPrimerMarkup`,
  `formulaLearningSequence`, `formulaNotationMarkup`, `formulaMarkup`, `formulaText`) headless
  gerendert — DE 10.786 und EN 10.508 Zeichen, **alle 58 bzw. 62 Zahlen erreichen den Leser**,
  zehn Tagpaare balanciert, kein `undefined`, kein uninterpoliertes Template, kein NaN, die
  geschlossene Karte zeigt keine Gleichung, das Beispiel steht vor der allgemeinen Regel, und im
  englischen Render steht kein deutsches Wort.
- Zähler nachgezogen: README 113 Formeln, Quellkommentar der Accordion-Route
  (113/353/105/17/135/356). Cache-Bump auf **v143**.

## Offener Rest

- Push nach `origin/main` (Mensch). `origin/main` steht weiter auf v136.
- Fachlich ist `adamw_accounting` damit vollständig. Der nächste Hebel derselben Art wäre A1s
  `transformer_accounting` (c)/(d) gegen die App zu messen.
