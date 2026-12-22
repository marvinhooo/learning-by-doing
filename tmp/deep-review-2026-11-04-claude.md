# Deep Review 2026-11-04 — Befund ohne Umsetzung (Usage-Limit)

Status: **nur Analyse**. Kein Inhalt, kein Guard, kein Cache-Bump. Branch
`claude/deep-review-v164` auf dem Kettenkopf v163 (`898cb74`); Ahnenprüfung über alle
`refs/heads` und `refs/remotes` fand **keine Spitze außerhalb des Kopfs**, `781cdad`
(= `origin/main`, der zugewiesene Worktree, 27 Versionen zurück) ist Vorfahre. Der
v163-Worktree `quirky-curran-10cc5f` wurde zuletzt 2026-11-03 08:03 angefasst, das
Haupt-Checkout trägt unveränderte uncommittete Arbeit — keine laufende Parallelsession.

## Der Hebel aus v163, angewandt auf A1

v163 fragte: nennt eine Speicheraussage Aktivierungsposten, ohne den einen zu nennen,
dessen Breite V ist? A2 antwortete mit Schweigen. **A1 antwortet mit einer vollständigen
Liste** — und genau deshalb liegt die Lücke hier anders.

`adamw_accounting` (A1 §4.3, 2 Punkte) zählt die zu berücksichtigenden Aktivierungen
selbst auf: RMSNorm(s), QKV-Projektionen, QKᵀ, Softmax, gewichtete Summe, Output-Projektion,
SwiGLUs W1/W2/SiLU/Produkt/W3, finale RMSNorm, **output embedding** und
**cross-entropy on logits**. Der V-Posten, den A2 §3 verschweigt, steht bei A1 im Aufgabentext.
Teil (b) verlangt `a · batch_size + b` und die maximale Batchgröße in 80 GB.

**Die Lücke: niemand addiert die Liste.** Gegen `898cb74` geprüft:

| gesucht | Vorkommen `index.html` / `i18n-en.js` |
|---|---|
| `16.373` (a in Byte) | 0 / 0 |
| `15,2490` (a in GiB) | 0 / 0 |
| `24,4453` (b in GiB) | 0 / 0 |
| `26.247` (b in Byte) | 0 / 0 |
| `4.093.347` (Aktivierungselemente) | 0 / 0 |
| `83.099.648` (Elemente je Block) | 0 / 0 |

Vorhanden ist die Parameterseite (`memory-state`, 16 Byte je Parameter) und die FLOPs-Seite
(`transformer-ledger`, alle fünf Teile von `transformer_accounting`). Das Lab sagt in der
Precision-Stufe `train` sogar ausdrücklich: „Nicht mehr die Frage aus (a), sondern die aus
adamw_accounting … **und noch immer ohne eine einzige Aktivierung**." Die Schnellpfad-Station
`a1-accounting` nennt beide Probleme als Kern und verspricht „Weggelassen: nichts. Beide
Probleme sind reine Rechnung" — die Zahl, die (b) abliefern will, erzeugt die App nicht.
`activation-ledger` (v163) hilft nicht: es ist A2s Grobmodell (ein `r` gemessen, A_hidden als
*ein* Tensor) und sagt selbst, Parameter/Gradienten/Optimizer stünden nicht darin.

## Das Modell und die Zahlen (A1 §3.4: V=50.257, T=1.024, L=48, D=1.600, H=25, F=4.288, FP32)

A(B) = B·[ L·(8TD + 4TF + 2HT²) + TD + 2TV ],  M(B) = 16·P + 4·A(B)/B · B

- P = 1.640.452.800 (deckt sich mit der App), b = 16·P = **26.247.244.800 Byte = 24,4447 GiB**
- je Block: 13.107.200 (D-Terme) + 17.563.648 (F) + 52.428.800 (T²) = 83.099.648 Elemente
- a = 4.093.347.840 Elemente · 4 Byte = **16.373.391.360 Byte = 15,2489 GiB je Sequenz**
- **a/b = 0,6238** — eine einzige Sequenz von 1.024 Token kostet 62,38 % des ganzen
  dauerhaften Zustands, und 2,4953-mal die Gewichte allein
- **max. Batchgröße = 3.** Bei B = 3: 70,1914 GiB, davon 65,1743 % Aktivierungen

## Die vier Pointen, die den Kartenwert tragen

1. **Die Antwort ist robust, die Frage nicht.** A1s Liste ist an zwei Stellen mehrdeutig
   („RMSNorm(s)" = 1 oder 2; Cross-Entropy als zweiter [B,T,V]-Tensor oder nicht), und „80GB"
   ist 80·10⁹ oder 80·2³⁰. **Alle acht Kombinationen geben 3** (Quotient 3,2829 bis 3,7628);
   die Spanne von a ist nur 3,2828 %. Der Grund ist Pointe 2.
2. **Im Speicher dominiert der quadratische Term — anders als in den FLOPs.**
   2HT² ist **61,4798 %** aller Aktivierungen, derselbe Term trägt in den Forward-FLOPs
   **9,1596 %** (Faktor 6,7121). Verhältnis Scores zu D-Termen im Speicher ist
   2HT²/(8TD) = **T/(4·d_head)**, also **exakt 4** — und weil alle vier GPT-2-Größen
   d_head = 64 haben, ist es für small, medium, large und XL **dieselbe Zahl**, während das
   FLOPs-Verhältnis T/(2D) mit 0,6667 / 0,5 / 0,4 / 0,32 fällt. Das Lab `transformer-ledger`
   lehrt heute „Der quadratische Term wird über die Modellgröße hinweg unwichtiger" — für
   FLOPs richtig, **für Speicher falsch**, und (b) hängt an der Speicherseite.
   Umschlagpunkt: ab T* = 641,5875 wiegen die Scores allein mehr als alles andere zusammen;
   A1s eigenes T = 1.024 liegt darüber.
3. **Die Robustheit ist eine Eigenschaft dieser Konfiguration, kein Satz.** Nimmt man die
   zwei T×T-Tensoren heraus (FlashAttention, A2 §4), fällt a auf 5,8739 GiB (Faktor 2,5960) —
   und dann **kippt die Einheitenfrage die Antwort: 8 bei 80·10⁹, 9 bei 80·2³⁰**. Der
   Fallstrick schreibt sich selbst.
4. **Der V-Posten ist hier benannt und trotzdem klein.** Logits + Cross-Entropy sind
   2,5145 % der Aktivierungen (gegen v163: A2 verschweigt ihn, dort 5,03 % bis 76,44 %).
   Das vervollständigt das Bild von [[cs336-activation-two-posts]] in beide Richtungen.

## Was zu tun bleibt

Neue Formelkarte (Arbeitsname `adamw-peak-memory`), DE/EN, Antwortschlüssel, Quellen
`a1`, `l02`; kuratiert im Concept `resource-accounting` (dessen erster Selbstcheck
„Welche vier großen Speicherblöcke …" genau A1s (a) ist und von keiner Formel bedient wird)
und in Lecture `l02` hinter `memory-state`. Konstanten **nicht tippen**: V, L, D, H und F aus
`TL_V` / `TL_MODELS` / `TL_ROUND64` des `transformer-ledger`-Labs lesen, die 16 Byte aus
`TL_PRECISIONS[train]` (bytes · factor), P über die in `transformer-ledger.expr` deklarierte
Formel. Guard mit Mutationstest wie v163 (Identitäten statt gedruckter Punkte: T/(4·d_head)
über alle vier Größen, die acht Lesarten gegen *eine* Batchzahl, das Kippen nach
FlashAttention). Zweite, noch offene Hälfte desselben Problems: (c) FLOPs je AdamW-Schritt
und (d) 400.000 Schritte, Batch 1.024, H100 mit 495 TFLOP/s bei 50 % MFU — `495` kommt in der
App null Mal vor.

Unverändert offener Rest für den Menschen: Push nach `origin/main`.
