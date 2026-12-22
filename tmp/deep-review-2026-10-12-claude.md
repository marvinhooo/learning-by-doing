# Deep Review v142 — 2026-10-12

Geplanter Lauf (Iteration Counter 21 → 22). Branch `claude/deep-review-v142`, gebaut auf dem
Kettenkopf v141 (`ee553c7`) per `git switch -c`. Der zugewiesene Worktree stand auf `781cdad`
(= `origin/main`, v136); die Ahnenprüfung über alle Branch-Spitzen (`refs/heads` und
`refs/remotes`) fand **keinen Zweig außerhalb des Kopfs**. Haupt-Checkout dirty, aber mtimes vom
5./6. Oktober — keine aktive Codex-Session, unberührt gelassen.

## Der Hebel: Trace-Lecture 2, in den gedruckten Abschnittskörpern

Der in v141 notierte nächste Griff. Lecture 2 ist die **eine Trace-Lecture, deren Ausdruck
praktisch vollständig ist** (988 Zeilen, 19 Seiten) und gleichzeitig die zahlendichteste — sie ist
die Ressourcen-Accounting-Lecture, und A1 hängt direkt an ihr.

**Geprüft und abgedeckt befunden** (kein Handlungsbedarf): das Speicher-Accounting
(`bytes_per_parameter = 4 + 4 + (4 + 4)` → 16 Byte je Parameter, steht in `memory-state`),
`Total: 6 (# data points) (# parameters) FLOPs` (`training-flops`), MFU, die Linear-Zählung
(`linear-params`, `actual_num_flops = 2*B*D*K`), das Parameter-/FLOP-Ledger. Der Underflow-Vergleich
fp16 gegen bf16 ist im Lab `mixed-precision` abgedeckt, die Stride-Rechnung im Konzept
`pytorch-tensors`.

## Die Lücke: eine Begründung, die die Quelle ankündigt und nie liefert

Im Abschnitt `module_parameters()` (Trace-Zeilen 579–605, S. 12):

```
input_dim = 16384; output_dim = 32
w = nn.Parameter(torch.randn(input_dim, output_dim))     # std = 1
Note that each element of output scales as sqrt(input_dim): 18.919979095458984.
Large values can cause gradients to blow up and cause training to be unstable.
We want an initialization that is invariant to input_dim.  ->  / np.sqrt(input_dim)
Up to a constant, this is Xavier initialization.
```

Und A1 §3.3.1 dazu:

> Training neural networks effectively often requires careful initialization … bad initializations
> can lead to undesirable behavior such as vanishing or exploding gradients. … Since this assignment
> is already long, **we will save the details for assignment 3**, and instead give you some
> approximate initializations …
> Linear weights: 𝒩(μ = 0, σ² = 2/(d_in+d_out)) truncated at [−3σ, 3σ].

**A3 liefert sie nicht.** Das A3-Handout ist die Scaling-Laws-API; `initializ` kommt dort nur in
`model_seed` vor. Die Begründung wird also ausdrücklich verschoben und nie nachgereicht — das ist
eine *belegte* Lücke, keine vermutete.

**Stand der App:** `Xavier` kam im Markup **null Mal** vor, `Glorot` ebenso, und `d_out·σ²` — der
Rückwärtsfaktor, der der eigentliche Grund dafür ist, dass die Regel überhaupt zwei Breiten enthält
— gar nicht. Der *Vorwärts*faktor `d_in·σ²` war dagegen schon da: das Lab
„Die Initialisierung, die kein Test sieht" (`init-scale`) rechnet ihn für alle fünf A1-Tabellen aus
und schreibt in seiner Fehlannahme sogar: *„Dass die Regel Varianz erhält, gilt nur für quadratische
Tabellen."* Das Lab stellte damit eine Frage, die die Plattform nicht beantwortete: **warum wählt
dann irgendjemand diese Regel?**

## Neue Formelkarte `init-variance`

DE/EN, Antwortschlüssel, hinter `parameter-init` im Tafelwerk, ans Ende des Konzepts
`parameter-initialization`, neu von Lecture 2 kuratiert, neues l02-Lernziel.

```
f = d_in·σ²   ·   b = d_out·σ²   ·   f/b = d_in/d_out   ·   σ² = 2/(d_in+d_out) ⟺ f + b = 2
```

**Eine Schraube, zwei Enden.** Vorwärts addiert ein Ausgang d_in Produkte, rückwärts addiert ein
Eingangsgradient d_out Produkte. σ ist die einzige freie Zahl, verschiebt also f und b **immer
gemeinsam** — ihr Verhältnis f/b = d_in/d_out steht fest, bevor σ überhaupt gewählt ist. Beide auf
eins geht nur bei einer quadratischen Tabelle. A1s Regel ist genau das σ, bei dem
f + b = (d_in+d_out)·σ² = 2 wird: **kein Varianzerhalt, sondern eine Mittelung** — und das ist die
Antwort auf die Frage des Labs.

**Das Beispiel ist Lecture 2s eigener Layer 16384 → 32:**

| | f (vorwärts) | b (rückwärts) | √f | √b |
|---|---|---|---|---|
| std = 1 (erster Versuch der Lecture) | 16384 | — | **128** | — |
| σ = 1/√d_in (Korrektur der Lecture) | 1 | 0,001953125 | 1 | 0,04419417 |
| σ² = 2/16416 (A1s Regel) | 1,9961014 | 0,0038986 | **1,4128345** | **0,0624391** |

Die 128 ist das „scales as sqrt(input_dim)" der Folie. Die 0,04419417 ist das *vanishing gradient*,
das A1 namentlich nennt: die Korrektur der Lecture kauft f = 1 zum Preis von b = 1/512.
Und A1s Regel **gibt vorwärts genau den Faktor her, den sie rückwärts gewinnt** —
0,0624391/0,04419417 = 1,4128345 = √(2·16384/16416), in beide Richtungen dieselbe Zahl.

**Die Koinzidenz, die eine Fehllesung zertifiziert hätte** (die Prüffrage aus v141): auf einer
**quadratischen** Tabelle gibt A1s Regel f = b = 1, und dort sind „erhält die Varianz" und
„f + b = 2" **derselbe Satz**. Ein Beispiel mit d_in = d_out — also die naheliegende Wahl, denn
Q/K/V/O ist quadratisch — hätte das Gegenteil seiner eigenen Pointe gelehrt. Darum das Verhältnis
512 im Beispiel, und darum verlangt der Guard d_in ≠ d_out, f ≠ 1, b ≠ 1 und f ≠ b, **bevor** er die
Karte überhaupt liest.

**Vier Fallstricke in der Karte.** (1) 2/(d_in+d_out) ist σ², nicht σ. (2) Die 2 im Zähler zählt
keine zwei Durchläufe, sondern ist eins geteilt durch den **Mittelwert** der beiden Breiten — die
richtige Formel mit falscher Begründung ist der Fall, den keine Zahl aufdeckt, deshalb steht er in
Prosa. (3) In A1s eigener TinyStories-Konfiguration (V = 10000, D = 512, F = 1344) ist Q/K/V/O die
einzige quadratische und einzige varianzerhaltende Tabelle; der LM-Head 512 → 10000 hat
f = 0,0974125 und b = 1,9025875. Zehn Layer mit √f = 1,4128345 ergäben 31,6893 — dass davon nichts
zu sehen ist, liegt an Pre-Norm, und genau deshalb nennt A1 Pre-Norm-Transformer „unusually robust
to initializations". (4) f und b gelten bei der Initialisierung, für unkorrelierte Eingaben mit
Mittelwert null und ohne Nichtlinearität, und sind Nominalwerte **vor** dem Abschneiden — die
±3σ-Grenzen senken die realisierte Streuung um weitere 1,342161 %, was das Lab getrennt rechnet.

## Folgefund: der Primer-Fallback ist eine Schwelle, nicht eine Konstante

`init-variance` auf l02 zu kuratieren ließ `lecture formulas` sofort rot laufen — und zwar für die
**alte** Karte. Solange l02 **keine** Formel des Konzepts `parameter-initialization` kuratierte,
erreichte der Fallback `curatedFormulaId || c.formulas?.[0]` noch `parameter-init`. Mit der
**ersten** kuratierten Karte fällt der Fallback weg, und die Regel hätte den Lernpfad vollständig
verlassen. Das ist die v123-Lehre („eine neue Karte gehört ans Ende") in der anderen Richtung:
**eine Karte auf einer Lecture zu kuratieren heißt, die vorhandenen mitzukuratieren.**
l02 führt jetzt `parameter-init` vor `init-variance`, und `parameter-init` nennt l02 in `sources`
und im Quellenverweis (L2 S. 12) — Lecture 2 hat einen Abschnitt „Parameter initialization" und
schreibt `trunc_normal_(..., a=-3, b=3)` selbst hin, die Zuordnung war also ohnehin zu knapp.

## Guard `card init variance` (99 → 100 Blöcke, 253 Prüfungen, 8 Fixtures plus Kontrolle)

- **Das Modell zweiwegig.** Route 1: f und b sind Varianzen von Summen, also werden die Summen
  **Term für Term aufaddiert** statt in geschlossener Form getippt. Route 2: ein gesäter Zug von
  **2097152 echten Gewichten** wird durch eine echte Matmul geschoben, vorwärts und rückwärts, und
  die gemessene Varianz gegen die vorhergesagte gehalten (f 2,220e-1 gegen 2,222e-1, b 1,731e+0
  gegen 1,778e+0) — das ist die Annahme, die die Identität macht und die ein Leser glauben soll.
  Mit Beweis, dass ein um 20 % falsches σ dabei auffliegt.
- **Die Äquivalenz in beiden Richtungen** über neun Formen: A1s Regel ⇒ f + b = 2, und
  f + b = 2 ⇒ A1s Regel. Dazu **Eindeutigkeit** (f + b ist streng monoton in σ², also kann kein
  zweites σ sie erfüllen) und f/b = d_in/d_out über **sechs Dekaden** von σ.
- **Die Symmetrie und die Asymmetrie, die sie nicht verdecken darf.** σ hängt nur an der Summe, W1
  und W2 teilen es also — bewiesen; und der Guard verlangt, dass f und b beim Transponieren
  **tauschen**, sonst wäre die Grenze breiter als die Karte behauptet.
- **A1s fünf Tabellen aus den Konstanten des Labs** (`IS_VOCAB`/`IS_DMODEL`/`IS_DFF`) statt aus der
  Tastatur — und das Modell reproduziert **alle drei Aussagen, die das Lab in Prosa druckt**: genau
  eine quadratische und genau eine varianzerhaltende Tabelle, LM-Head „unter ein Zehntel"
  (0,0974125), W1 gegen W2 „um mehr als das Zweieinhalbfache" getrennt (F/D = 2,625).
- **Die Abschneide-Zahl des Labs** (1,342161 %) wird aus dem zweiten Moment der abgeschnittenen
  Normalverteilung per Simpson nachgerechnet (keine erf-Approximation) und muss im Lab noch stehen.
- **Das σ² des Guards hängt an der Aussage der App:** `parameter-init` muss „2/(d_in+d_out)" in
  `expr` führen, sonst fällt der Block aus.

## Mutationstest: 50 Mutationen, 0 entkommen, 0 inert

Schlankfassung (0,25 s je Lauf), Kontrolle vor und nach dem Lauf grün, zwei grüne
Kontrollmutationen. Zwei Methodenfunde:

1. **Eine Mutation gehört in die Datei, die der Lauf liest.** Der erste Durchgang mutierte
   `scripts/check-i18n.mjs`, während die Schlankfassung `scripts/_slim.mjs` lief — drei Mutationen
   *am Modell des Guards selbst* galten als entkommen, obwohl sie in einer Datei standen, die
   niemand ausführte.
2. **Eine Tokenliste aus Literalen prüft den Text, nicht das Modell.** Als die drei
   Modell-Mutationen dann wirklich liefen, gingen sie durch: die 17 Zahlen der Karte standen als
   Literale in der Prüfliste, also hielt sie nur die Schreibweise. Alle Zahlen kommen jetzt aus dem
   gerechneten Modell (`+f.toFixed(7)`); die einzigen Literale sind die zwei, die die Lecture selbst
   druckt (16384 und 128), und die Breiten, die aus dem Lab kommen.

Eine Mutation (`parameter-init` verliert l02 in `sources`) fing ein **älterer** Guard zuerst; das
eigene Prädikat ist darum separat als sehend belegt.

## Verifikation

- `node scripts/check-i18n.mjs`: **alle 100 Blöcke grün**, Exit 0.
- **Kein Browsertest** — `preview_start` ist in geplanten Läufen gesperrt. Ersatz: die Karte in
  beiden Sprachen **headless durch die Renderer der App selbst** (`formulaPrimerMarkup`,
  `formulaNotationMarkup`, `formulaLearningSequence`, `selfCheckMarkup`): 6577 und 6337 Zeichen,
  12 ausbalancierte Tagpaare je Sprache, kein `undefined`, kein uninterpoliertes Template, kein NaN,
  kein Deutsch in der englischen Fassung, kein Dezimalpunkt in der deutschen. Dazu rendert die volle
  Suite die Karte in `accordion route` (299 Akkordeon-Instanzen) und prüft sie in
  `formula field fallthrough`, `card numerals`, `card comma lists`, `card arithmetic`, `copy latex`
  und `expr markup safety`.
- Cache-Bump auf **v120** (sw.js zweimal, index.html, README), README 94 Formeln,
  Akkordeon-Kommentar auf 94/299/87/118/302.

## Offen

- Die gedruckten Trace-Körper von **L01, L08, L12, L13, L14** (L10 und L17 geprüft und abgedeckt,
  L06 mit v141, L02 mit v142). Die nicht gedruckten Abschnittskörper sind aus den PDFs nicht
  prüfbar — dort endet dieser Hebel.
- **Browsertest** für v139–v142 steht weiter aus (unbeaufsichtigt gesperrt).
- **Push nach `origin/main`**: alles ab v137 ist ungepusht, `origin/main` steht auf `781cdad`.
  Das bleibt eine Entscheidung für den Menschen.
