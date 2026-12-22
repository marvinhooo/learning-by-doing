# Deep Review v192 — 2026-12-04

**Der Boden, den kein Zukauf an GPUs senkt.** Lecture 7 Folien 40–45, der einzige Block des Decks,
den die App zweimal versprach und nie rechnete.

Kettenkopf vor dem Lauf: v191 (`4f32f62`, `claude/deep-review-v191`). Gebaut in einem neuen Worktree
per `git worktree add -b`, Branch `claude/deep-review-v192`, Commit `8f865ad`. Der zugewiesene
Worktree `exciting-khayyam-697f35` stand auf v136 (`781cdad`). Ahnenprüfung über alle Spitzen von
`refs/heads`: keine Spitze außerhalb der Kette; der v191-Worktree ist clean.

## Zuerst: v191s offene Stelle war ein roter Kettenkopf

v191 notierte „Ein bestätigender voller Lauf steht noch aus." Der Lauf ist rot — und zwar auf dem
**unveränderten** Kettenkopf, nachgefahren auf einer reinen Kopie von `4f32f62` (`git archive`):
identische Meldung, exit 1.

Zwei Ankerliterale des Render-Sweeps von `bon-kl-ledger` waren von der **Anzeige** abgeschrieben
statt vom **Attribut**. `bklKey` schreibt `String(Math.round(v*1e6)/1e6)` — sechs Dezimalen, ohne
nachlaufende Null —, während der Kasten `fixedNum(v,4)` zeigt:

| Literal | gedruckt | Attribut |
|---|---|---|
| `data-bkl-over` | 8,5587 | `8.558714` |
| `data-bkl-ratio` | 94,3010 % | `94.300952` |

Das zweite war schon durch die nachlaufende Null **nie** erreichbar, denn `String` druckt keine. Die
Fehlermeldung des Sweeps lautet „is missing from the render at {state}" und liest sich wie ein
Zustand, den das Panel nicht erzeugen kann — der Zustand war in Ordnung, das Literal war vertippt.

**Und ein Fehler in Block 32 verdeckt alles ab Block 33.** Erst nachdem die Anker weg waren, kamen
drei weitere vorbestehende Defekte zum Vorschein (siehe unten). Ein „bestätigender voller Lauf" ist
kein Formalismus; er ist die einzige Messung.

## Die Lücke

`LECTURE_PAGES.l07` nennt für Lecture 7 die Seiten „7–45". Das Concept `model-parallelism` heißt
„Tensor-, Pipeline- & Sequenzparallelismus" und sagte über Sequence Parallelism nur, es shardet
punktweise Operationen „um Aktivierungsspeicher zu sparen" — eine qualitative Aussage ohne Zahl,
gestützt von genau **einer** Formel, und die war `pipeline-efficiency` (Pipeline-Bubbles).

Gegen den Kettenkopf gegrept: `s·b·h` null Treffer, `sbh` null, `Korthikanti` null.

Der erste Verdacht war falsch und gehört dazu: L7 hat nur **einen** Seitenverweis der Form „L7 S. n",
aber `zero-stage-ceiling` deckt Folie 25 vollständig ab und zitiert sie als „Folie 25". Eine
Treffermessung nach Lecture-Präfix ist kein Abdeckungsmaß.

## Was die Karte rechnet

In Bytes je Element des s·b·h-Gitters, je Schicht und je Rank:

| Zeile | Ausdruck | bei t = 8 |
|---|---|---|
| ohne Parallelismus | `34 + 5·a·s/h` | 114 → 2.736 MiB |
| Tensor-Parallelismus | `10 + 24/t + 5·a·s/(h·t)` | 23 → 552 MiB |
| dazu Sequence-Parallelismus | `(34 + 5·a·s/h)/t` | 14,25 → 342 MiB |
| Boden, bei jedem t | `10` | 240 MiB |

Die Konfiguration kommt vollständig aus dem Kurs: Lecture 3 Folie 43 gibt für GPT-3 96 Köpfe,
Kopfbreite 128 und d_model 12.288, Folie 45 das Verhältnis d_model/n_layer = 128 (also 96 Schichten);
s = 2.048 ist A2s eigene Sequenzlänge.

**Die 34 steht auf keiner Folie, und die Karte sagt das.** Das Deck druckt nur die 10 und ihre
Zerlegung 4 + 2 + 4 (Folie 43) und die 5 (Folie 42), und es nennt seine Quelle (Korthikanti et al.
2022, Folie 41). 34 = 4 (zwei LayerNorms) + 11 (Attention) + 19 (MLP) und 24 = 8 + 16 sind
hergeleitet.

## Der Befund

**Die absolute Ersparnis des Sequence-Parallelismus ist konfigurationsfrei, die der Rekomputation
nicht — deshalb kreuzen sich die beiden Maßnahmen.**

`A_TP(t) − A_TP+SP(t) = 10·s·b·h·(1 − 1/t)` enthält **kein** a und **kein** s/d_head. Was Folie 42
per Rekomputation spart, ist `5·a·s/(h·t)` und wächst mit der Sequenz. Gleich sind sie bei

`s* = (Boden/Quadratkoeffizient) · d_head · (t − 1)`

also **1.792** mit Dropout und **3.584** ohne (ohne Dropout heißt das Buch 32 + 2·a·s/h, Boden 8, die
geteilten 24 bleiben 24). **A2s eigene 2.048 liegt zwischen den beiden Schwellen** — also entscheidet
eine Architekturentscheidung, die Folie 42 nicht nennt, welche der beiden Maßnahmen der größere Hebel
ist. GPT-3 hat Dropout; **A1s Modell nicht** — das Wort kommt im Handout null Mal vor, und Lecture 3
Folie 50 führt LLaMA und PaLM mit 0 und setzt in der Fußnote nach, dass das bei offenen Modellen auf
kein Dropout hinausläuft.

Bei t = 8 und s = 2.048 spart die Rekomputation 10 Bytes je Element und Sequence-Parallelismus 8,75.
Ohne Dropout sind es 4 gegen 7 — **die Rangfolge dreht sich.**

**Und die Umkehrung, die der Name verdeckt:** Sequence-Parallelismus hilft dort am wenigsten, wo die
Sequenz am längsten ist, weil der Posten, der mit der Sequenz wächst, derjenige ist, den
Tensor-Parallelismus schon teilt. Das Verhältnis A_TP/A_TP+SP bei t = 8 ist **1,6140** bei s = 2.048,
nur **1,1977** bei s = 8.192 — nach der Rekomputation dagegen **3,0588**, und dort kommen s, h und a
überhaupt nicht mehr vor. Drei Zahlen für eine Maßnahme, weil sich der Nenner bewegt.

Der Boden als Rechnung statt als Faustregel: 43,4783 % des Postens bei t = 8. Deshalb kauft eine
Verdopplung auf t = 16 unter reinem Tensor-Parallelismus nur **28,2609 %** weniger Speicher, mit
Sequence-Parallelismus dagegen genau **50,0000 %**.

## Der Guard

Block `card activation parallel floor` (147 → 148 Blöcke, **10.648 Prüfungen**, 0,29 s in der
Schlankfassung):

- Alle vier Koeffizienten kommen aus einem **15-zeiligen Posten-Ledger** dessen, was eine Schicht
  aufhebt — und das Ledger ist an genau den vier Zahlen verankert, die die Folien drucken (Folie 43s
  4 + 2 + 4 = 10 und Folie 42s 5). Erst daraus 34, 24 und die Blockaufteilung 4 + 11 + 19.
- 504 Konfigurationen in **exakter Bruchrechnung** (BigInt-Zähler und -Nenner) — also **keine
  Toleranzkonstante zu begründen und damit auch keine ungeprüfte**: A_TP+SP ist exakt A_1/t,
  A_TP erreicht den Boden nie, die Ersparnis ist exakt 10(1 − 1/t).
- Das Verhältnis **fällt** mit s und **steigt** mit t, beides als Monotonie über Gitter bewiesen.
- Die Schwelle s* mit Vorzeichenprobe auf **beiden** Seiten an jeder Einstellung, in beiden Ledgern;
  dazu die Forderung, dass beide Ledger die zwei Maßnahmen bei s = 2.048 **verschieden** ranken —
  sonst wäre der Fallstrick ein Vergleich einer Zahl mit sich selbst.
- Jede gedruckte Zahl in Reihenfolge in beiden Sprachen, mit festgeschriebener Fundstellenzahl, wo
  eine zweimal steht, und mit **Verbot der Schreibweise der anderen Sprache**. Nötig, weil 25.165.824
  auch in `adamw-peak-memory` steht und 8,75 in den μP-Exponenten: die Zählung läuft nur innerhalb
  der Karte.

## Mutationstest

**79 Mutationen, 76 gefangen, 0 entkommen, 0 inert**, 3 grüne Kontrollen, Kontrolle vor und nach dem
Lauf grün. An einer Kopie gefahren, Schlankfassung nach jeder Mutation neu gebaut, Fang nur bei
`^Error: card activation parallel floor:`.

Darunter alle 15 Ledger-Zeilen einzeln (Koeffizient, Punktweise-Flagge, Blockzuordnung,
Dropout-Flagge) und **acht Mutationen am Guard selbst**: die vier von den Folien abgeschriebenen
Zahlen, beide Rechenwege, die Kreuzungsformel ohne ihr (t − 1), die invertierte
Bruchvergleichsfunktion, beide Sprachen deutsch formatiert, das auf eine Sequenzlänge geschrumpfte
Gitter. Die Gegenprobe ist also selbst geprüft.

Ein erster Anlauf meldete 17 Mutationen als **mehrdeutig** statt als gefangen: die Suchstrings waren
im File nicht eindeutig. Eine mehrdeutige Mutation ist keine bestandene — präzisiert und nachgefahren.

## Drei weitere vorbestehende Defekte, alle von derselben Bauart

1. **`card depth residual scaling` baute `new RegExp` mit unmaskiertem Punkt.** `s:\s*1.4` ist also
   „s:", Leerraum, „1", beliebiges Zeichen, „4" — und traf damit die drei Ziffern von „s: 114/8" in
   der neuen Karte. Gemeldet als zweite Deklaration von MiniCPMs 1,4.

2. **Vier Quelltext-Slices endeten an einem Marker, der *damals* der nächste war.**
   `speculative-sampling` → `lsh-bands` umspannte seit v185 fünf später gebaute Labs (**410 statt 46**
   `tr()`-Literale), ebenso `mla-cache`, `moe-batch-drop` und `bon-difficulty-filter`. Jeder Block
   beurteilte damit die Übersetzungen fremder Labs nach **seiner eigenen** Regel — hier: gleiche
   Zahlen in gleicher **Reihenfolge**. Genau daran fiel ein korrekter v191-Satz: „schon bei n = 64
   nicht mehr von 100 % zu unterscheiden" gegen „indistinguishable from 100 % at n = 64" — dieselben
   Zahlen, andere Reihenfolge, richtige Übersetzung.

3. **Dieselbe Bauart im Panel-Slice von `card bon dead group`.** v191 schob seinen Panel-Zweig
   zwischen `bon-difficulty-filter` und `moe-batch-drop`; der Slice wuchs von 31 auf 62
   `localizedUi`-Strings, und der Block meldete einen deutschen Textknoten des **anderen** Panels.

Alle fünf Slices enden jetzt am Marker dessen, was wirklich folgt, und **jeder Block prüft selbst,
dass er nicht wieder darüber hinausreicht.**

> **Lehre:** Ein Slice von „meinem Marker" bis „dem nächsten Marker" ist eine Wette darauf, dass
> niemand dazwischen baut — und in diesem Repo baut jede Version dazwischen.

## Kein Browsertest

Geplanter Lauf, `preview_start` gesperrt. Ersatz: `accordion route` rendert jede Karte in beiden
Sprachen (jetzt 424 Akkordeon-Instanzen, 137 Tafelwerk-Seiten), und `formula field fallthrough`,
`card numerals`, `card comma lists` und `english numerals` prüfen die englische Karte und ihre
Zahlformate. `card numerals` hat dabei selbst gefangen, dass „T5 v1.1" in deutscher Prosa als
Dezimalpunkt gelesen wird — die Modellnamen stehen jetzt ohne Versionsnummer da, in beiden Sprachen.

## Volle Suite

**148 OK-Zeilen, exit 0, 8:41 min** — der erste grüne volle Lauf seit v188.

Cache-Bump **v167 → v168** (sw.js zweimal, index.html, README; README-Zählung 137 Formeln).

## Was das für den Lernpfad bedeutet

Wer A2 fährt, hat zwei Speicherbücher vor sich, die beide „Speicher" heißen. Das eine zählt
Parameter, Gradienten und Optimizerzustand — dort ist `zero-stage-ceiling` die Karte, und dort senkt
Sharding den Boden. Das andere zählt Aktivierungen, und dort gibt es einen Posten, den keine
Tensor-Parallel-Stufe anfasst: 10·s·b·h je Schicht, bei 96 Schichten und s = 2.048 zusammen
22,5000 GiB auf jeder einzelnen GPU, bei jedem t. Beide Bücher haben also dieselbe Form
„b_fix + b_shard/G", und beide haben einen anderen b_fix.

Und für die Reihenfolge der Maßnahmen gilt: die Karte sagt nicht, welche zuerst zu greifen ist,
sondern **woran das hängt**. Es hängt an s/d_head und am Dropout, und das Modell, das A1 baut, liegt
auf der anderen Seite der Schwelle als das Modell, für das die Folie rechnet.

## Weiter offen

- Ein **Lab** zu dieser Karte: die drei Zeilen mit Reglern für t, s, Dropout und Rekomputation wären
  der nächste Hebel, und es ist der einzige Weg, die Kreuzung bei s* anfassbar zu machen.
- `moe-capacity` zitiert L4 S. 34 für eine Gleichung, die dort nur als Grafikbeschriftung steht.
- Der repo-weite `toFixed`-Hebel aus dem deutschen Dezimal-Sweep; `decay-horizon` ist die Vorlage.
- `origin/main` ist Vorfahre der Kette, die Kette aber ungepusht — **Pushen bleibt beim Menschen.**
