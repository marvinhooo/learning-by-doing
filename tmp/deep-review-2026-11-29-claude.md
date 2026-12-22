# Deep Review 2026-11-29 — v187: MLA, ein Latentvektor statt Keys und Values

Geplanter Lauf. Der zugewiesene Worktree `musing-nobel-454b31` stand auf v136 (`781cdad`); der Kettenkopf
war v186 (`0979d74`, Branch `claude/optimistic-hellman-2bfe93`). Gebaut wurde in einem neuen Worktree
(`git worktree add -b claude/deep-review-v187` in den Scratchpad) auf dem Kettenkopf. Ahnenprüfung über
alle Spitzen in `refs/heads` und `refs/remotes`: **keine Spitze außerhalb** des Kettenkopfs. Haupt-Checkout
seit dem 6. Oktober unberührt, also keine aktive Codex-Session.

v186 war **nur Befund** (Usage-Limit vor dem Bauen). Dieser Lauf baut dessen Bauplan.

## Lücke (gemessen, nicht vermutet)

MLA stand in der App als **ein Glossarsatz** ohne eine einzige Zahl: „komprimiert … auf wenige latente
Dimensionen pro Token“. Gegengeprüft wurde nicht nach Wörtern, sondern nach den Zahlen des Handouts —
`512`, `576`, `2,25`, `16.384` kommen in der App vor, aber keine davon in MLA-Kontext.

Nicht in der App: Lecture 4 S. 45 (die drei Gleichungen, „W^UK can be merged into the Q projection“,
der RoPE-Konflikt), Lecture 10 Z. 333–335 (die Maße) und Z. 339–341 (Tabellen 8 und 9).

## Was ich selbst nachgerechnet habe

Quellen lokal: `CS336 lectures/2025 Lecture 4 - MoEs.pdf` S. 44–45 und `Trace - lecture_10.pdf` S. 9
(Z. 331–343, Tabellen 8 und 9 im Bild abgedruckt). Beide gelesen, nicht aus dem v186-Report übernommen.

**Drei verschiedene Faktoren gehören zu derselben Folie — und nur einer ist gemessen:**

| Lesart | Rechnung | Faktor |
|---|---|---|
| wie die Folie es schreibt | 16.384 / 512 | 32 |
| dieselbe Lesart mit den 64 | 16.384 / 576 | 28,4444 |
| vollständig, Keys **und** Values | 2 · 128 · 128 / 576 = 32.768 / 576 | **56,8889** |
| was Table 9 misst (Large) | 860,2K / 34,6K | **24,8613** |

Der vergessene Faktor 2 ist **die halbe Ersparnis**: Lecture 10s `N*H` ist die Breite von Keys *oder*
Values, MHA speichert beide. Genau dieser Punkt unterscheidet MLA von GQA, wo kein Trick die Zwei halbiert.

**Warum der gemessene Faktor nicht der gerechnete ist** (das ist der eigentliche Befund dieses Laufs,
im v186-Bauplan noch nicht enthalten): Alle vier gedruckten Cachezahlen von Table 9 entstehen **exakt**
als `576 · L` und `2 · Breite · L`:

- Small MoE: 576 · 27 = 15.552 → 15,6K  und  2 · 2.048 · 27 = 110.592 → 110,6K
- Large MoE: 576 · 60 = 34.560 → 34,6K  und  2 · 7.168 · 60 = 860.160 → 860,2K

Die MLA-Seite trägt also wirklich DeepSeek-V2s 576. Der MHA-Zwilling trägt aber **nicht** dessen
128 × 128 = 16.384, sondern **7.168** — er wurde auf dieselbe Parameterzahl gebaut, nicht auf dieselbe
Kopfform. Deshalb misst Table 9 24,8889 (exakt) statt 56,8889. Beide Zahlen sind richtig; sie beantworten
verschiedene Fragen. Vier unabhängige Werte, die alle korrekt runden, sind kein Zufall.

**Als GQA ausgedrückt:** 576/(2 · 128) = **2,25 Gruppen** — ein Wert, den GQA nicht annehmen kann, weil
seine Breite aus ganzen Köpfen besteht (2 Gruppen = 512, 3 Gruppen = 768).

**Table 8 ist die Leiter, die MLA schlagen muss:** MQA < GQA < MHA auf allen vier Benchmarks — weniger
KV-Heads sparen Speicher und kosten Qualität. Table 9 ist deshalb die eigentliche Aussage: MLA ist in
**sieben von acht** Spalten auch *besser* als MHA (die eine Ausnahme ist C-Eval im kleinen Paar).

**Die Absorption, mit kleinen ganzen Zahlen:** 2 Dimensionen, RoPE-Winkel π/2, also ganzzahlige Rotationen.
h = (1; 2), W^Q = [(1;0) (1;1)], W^UK = [(2;0) (1;1)], c = (1; 2) → q = (3; 2), k = (2; 3), Score 12.
Absorbiert: W^Q W^UK = [(2;0) (3;1)], h·davon = (8; 2), ·c = 12. Gleich.
Mit RoPE auf allen Dimensionen: 12, −5, −12, 5 über Δ = 0…3, während die absorbierte Rechnung stur 12
behauptet. **Bei Δ = 0 stimmt die unzulässige Verschmelzung** — R_0 ist die Einheitsmatrix. Wer seine
Implementierung nur am gerade erzeugten Token gegen sich selbst prüft, bekommt grün und hat den Fehler
trotzdem. Entkoppelt (DeepSeeks Ausweg): 15, 13, 9, 11 — der latente Teil bleibt konstant 12, die ganze
Positionsabhängigkeit sitzt in den geteilten 64 Dimensionen. Deshalb 512 + 64 und nicht 512.

## Gebaut

- **Formelkarte `mla-latent-cache`** (DE/EN): `M_MLA = L · B · S · (d_c + d_h^R) · b_KV`, Quelle
  „L4 S. 44–45 · L10 Z. 331–341“, in Lecture 10 direkt nach `kv-cache` (der Formel, die sie ersetzt) und
  in Lecture 4 als letzte Formel, weil deren Bonusfolien 44–45 die Gleichungen drucken. Die Karte ist damit
  von beiden Lectures kuratiert, die sie als Quelle nennt — das Lab bleibt bei Lecture 10, deren Maße es
  nachrechnet. **132 → 133 Formeln.**
- **Concept `attention-variants`** von „MHA, MQA & GQA“ auf „MHA, MQA, GQA & MLA“ erweitert: zwei Begriffe
  (MLA, Absorption von W^UK), zwei Details, zwei Fallstricke, ein Selbstcheck mit Antwort.
- **Lab `mla-cache`** (14 min, Modul `inference`, Lecture 10) mit drei Ansichten:
  (A) Cache-Ledger — vier Varianten in DeepSeek-V2s Maßen, die drei Faktoren nebeneinander, 2,25 Gruppen;
  (B) Table 8 und 9 — die Rekonstruktion und der Zwilling, der nicht DeepSeek-V2 ist;
  (C) Absorptionsprobe — Variante (ohne RoPE / RoPE überall / entkoppelt) × Positionsabstand Δ.
  Die zwei Regler sind in (A) und (B) wirkungslos und werden dort **ausgeblendet**.
  Kurzcheck mit vier Fragen; die vierte fragt nach der Falle bei Δ = 0. **69 → 70 Labs.**
- **Guard-Block `card mla latent cache`** (142 → 143 Blöcke), **1.374 Prüfungen**, plus Registrierung im
  Render-Sweep (36 Zustände, Anker und `forbid`-Anker für die Falle).

## Wie der Guard prüft

- Externe Konstanten aus den PDFs getippt (16.384, 512, 64, 576, 128 × 128, Tabellen 8 und 9 wie gedruckt),
  nicht aus der App gelesen.
- **Zweiter Rechenweg** für jeden Score: komplexe Arithmetik statt Matrizen — die Rotation ist
  Multiplikation mit i^Δ, der Score ist Re(conj(q)·i^Δ·k). Matrixweg und gedruckte Tabelle bezeugen
  einander nie.
- **Beide Richtungen** der Falle: unter RoPE *muss* die verbotene Absorption bei Δ = 0 zustimmen und bei
  Δ ∈ {1,2,3} abweichen.
- **Beide Richtungen** der Rekonstruktion: die Layerzahl muss die einzige im Bereich 1…200 sein, die die
  gedruckte MLA-Zahl trifft — und DeepSeek-V2s eigene 16.384 darf die gedruckte MHA-Zahl *nicht* treffen.
- 72 Renders (36 Zustände × 2 Sprachen); die beiden Tabellenansichten müssen über alle Regler**stellungen**
  byte-identisch bleiben (Beleg der Wirkungslosigkeit), und die Panel-Gruppe muss genau die zwei
  wirkungslosen Regler enthalten.
- Jede Zahl der Karte, des Labs und der Datenstrings angeheftet; DE und EN müssen dieselben Zahlen in
  derselben Reihenfolge drucken.

Die volle Suite (143 Blöcke, alle grün) hat dabei vier echte Inkonsistenzen gefunden, die der schlanke
Block allein nicht sieht, weil sie außerhalb seines Reviers liegen: die englischen Fallstricke des
Concepts standen in anderer Reihenfolge als die deutschen (ein Sprachwechsel hätte an derselben Stelle
einen anderen Punkt gezeigt), zwei Zählkommentare im Quelltext waren veraltet (133 Detailseiten, 412
Akkordeon-Instanzen), und `aliases` trug mit „2,25“ ein deutsches Dezimalkomma ohne englischen Zwilling.
Dazu die inhaltliche: Die Karte nannte Lecture 4 als
Quelle, ohne dass Lecture 4 sie kuratierte. Statt die Quelle zu streichen wurde die Kuratierung ergänzt —
die Gleichungen stehen wirklich auf Folie 45 — und der Guard hält jetzt für *jede* genannte Quelle, dass
die Lecture die Karte auch führt.

## Mutationstest

**37 Mutationen, 0 entkommen, 0 inert**, 2 Kontrollmutationen blieben grün, Kontrolllauf vor und nach grün.
Schlankfassung (Setup bis `englishFormulas` plus nur der neue Block und seine Helfer): **~1 s je Lauf**
statt mehrerer Minuten.

Zwei Funde des Guards an meiner eigenen Arbeit:

1. **Die Karte druckte 24,8611**, richtig ist 24,8613 (860,2/34,6 = 24,86127…). Eine getippte Zahl, die
   der Anker sofort gefangen hat — in DE und EN je zweimal korrigiert.
2. **Eine entkommene Mutation**: 2.048 → 2.049 blieb ungefangen, weil die auf 0,1K gerundete Tabellenzahl
   die Breite gar nicht eindeutig festlegt — 2.049 rundet ebenso auf 110,6K. Die Eindeutigkeit kommt erst
   aus einer sachlichen Zusatzannahme: eine Attention-Breite ist eine ganze Zahl von Köpfen der Breite
   d_head = 128. Genau eine der Kandidatenbreiten ist das, und der Guard verlangt jetzt das — statt die
   Eindeutigkeit zu behaupten, die die Rundung nicht hergibt. (7.168 = 56 · 128 ist im großen Paar auch
   ohne diese Annahme eindeutig.)

Der zweite Fund ist der inhaltlich wichtigere: Er hat die Behauptung des Labs geschärft, nicht nur den Test.

## Kein Browsertest

Geplanter Lauf, `preview_start` ist unbeaufsichtigt gesperrt. Ersatz ist das headless Rendern aller 36
Zustände in beiden Sprachen (72 Renders) mit Rückleseprüfung jeder gedruckten Zahl, dazu der eingebaute
Render-Sweep über dieselben Zustände samt DOM-Stub-Pfad.

## Cache

**v162 → v163** (sw.js zweimal, index.html, README; README-Zählungen 132 → 133 Formeln und 69 → 70 Labs).

## Weiter offen

L4 S. 34 (Token Dropping batchabhängig), L15 (RLHF, ein Lab), L11 S. 48, Lingle Tab. 7 λ = 0.
