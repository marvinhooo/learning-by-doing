# Deep Review v148 — wie viele Bytes ein Zeichen kostet

**Lauf:** geplanter Task, 2026-10-17 (zweiter Lauf des Tages, nach v147).
**Branch:** `claude/deep-review-v148`, gebaut auf dem Kettenkopf v147 (`ad949db`) per
`git worktree add -b` im Scratchpad. Der zugewiesene Worktree stand auf `781cdad`
(= `origin/main`, v136); die Ahnenprüfung über `refs/heads` und `refs/remotes` fand keinen
Zweig außerhalb der Kette. Keine aktive Codex-Session (mtimes im Haupt-Checkout 11 Tage alt).

## Der Hebel

Fortsetzung des Handout-Abgleichs: je Kernproblem einer Schnellpfad-Station fragen, welche
Rechnung das Handout verlangt, die keine Fläche der App vorrechnet. v147 nannte als nächsten
Kandidaten A1 `unicode1`. Die Vorprüfung zeigte eine größere Lücke als erwartet — sie betrifft
**beide** Unicode-Probleme, also zwei der vier Kernprobleme der Station `a1-bpe` und zusammen
4 Punkte.

Quellseitig gezählt, im gesamten Markup:

| Token | Treffer vor v148 |
|---|---|
| `UTF-16`, `UTF-32` | 0 |
| `chr(0)`, `NUL`, `\x00`, `__repr__` | 0 |
| UTF-8-Bitmuster (`0xxxxxxx`, `110xxxxx`, `10xxxxxx`) | 0 |
| `selbstsynchron` / `self-synchron`, `BOM`, `Endian` | 0 |

A1 §2.2 fragt in `unicode2` (a) ausdrücklich, warum der Tokenizer auf UTF-8-Bytes trainiert wird
„rather than UTF-16 or UTF-32", und empfiehlt, die Ausgaben der drei Kodierungen zu vergleichen.
Die Station `a1-bpe` führt `unicode1` und `unicode2` als Kern, trug aber nur die Karte
`compression-ratio` — die UTF-8-Bytes bereits *voraussetzt*. Die einzige Aussage zum Thema stand
als ein Satz im Antwortschlüssel über Fortsetzungsbytes.

## Was die neue Karte rechnet

**`utf8-byte-width` — „Bytes je Zeichen: UTF-8 gegen UTF-16 und UTF-32"** (DE/EN,
Antwortschlüssel, Kategorie Tokenisierung).

Mit n₁…n₄ als Anzahl der Codepunkte je UTF-8-Breite:

```
len₈  = n₁ + 2n₂ + 3n₃ + 4n₄
len₁₆ = 2(n₁+n₂+n₃) + 4n₄
len₃₂ = 4(n₁+n₂+n₃+n₄)
```

Der Kern ist, dass sich die Differenzen kürzen:

```
len₁₆ − len₈ = n₁ − n₃
len₃₂ − len₈ = 3n₁ + 2n₂ + n₃
```

Gegen UTF-16 fallen die 2-Byte- und die 4-Byte-Gruppe **exakt** weg: dort kosten beide
Kodierungen dasselbe (2 Bytes bzw. 4 Bytes als Surrogatpaar). Übrig bleibt allein der Vergleich
der ASCII-Gruppe mit der 3-Byte-Gruppe. **UTF-8 ist also genau dann kürzer, wenn n₃ ≤ n₁** — und
der Vorsprung ist auf das Byte genau die Differenz dieser zwei Anzahlen. Gegen UTF-32 kann UTF-8
nie verlieren, weil 4 Bytes schon das Maximum einer UTF-8-Folge sind.

Verankert an A1s eigenem Teststring „hello! こんにちは!", von dem das Handout zwei Zahlen
ausdruckt: 13 Codepunkte und 23 UTF-8-Bytes. n₁ = 8, n₃ = 5, n₂ = n₄ = 0; UTF-16 = 26,
UTF-32 = 52; Kontrolle 26 − 23 = 3 = 8 − 5 und 52 − 23 = 29 = 3·8 + 5.

**Der Punkt, der die Frage dreht:** dieselben fünf Kana ohne das englische Beiwerk geben n₁ = 0,
n₃ = 5 — UTF-8 braucht 15 Bytes, UTF-16 nur 10. „UTF-8 ist immer kleiner" ist falsch, und auf
chinesischem oder japanischem Text ist es die schlechtere Antwort. Die Größe ist damit das
schwächste der drei Argumente; sie ist das einzige, das vom Text abhängt. Der Antwortschlüssel
trägt die drei, die in jedem Mischungsverhältnis gleich entscheiden:

1. **Das Bytealphabet bleibt dicht.** UTF-8 bildet die 128 ASCII-Zeichen unverändert auf die Bytes
   0 bis 127 ab und erzeugt kein Nullbyte; englischer Text besteht in UTF-16 zu 50 % und in UTF-32
   zu 75 % aus Nullbytes. Ein BPE-Training auf UTF-16 verbrauchte seine ersten Merges darauf,
   Nullbytes an ihre Nachbarn zu kleben.
2. **UTF-8 ist selbstsynchronisierend.** Erste Bytes (179 Werte) und Fortsetzungsbytes (64 Werte)
   sind disjunkt, also erkennt man an jedem einzelnen Byte, ob man mitten in einem Zeichen steht,
   und findet die Zeichengrenze durch Rückwärtsgehen um höchstens drei Bytes. Genau das braucht A1,
   wenn es einen Korpus für die parallele Pretokenisierung in Chunks schneidet.
3. **Keine Bytereihenfolge, keine BOM.** Beim Nachmessen in Python eine eigene Falle:
   `encode("utf-16")` und `encode("utf-32")` stellen eine BOM voran und liefern 28 und 56 statt
   26 und 52.

## Konzept `unicode` vervollständigt

`unicode1` und `unicode2` (b)/(c) verlangen keine Zahl, sondern je einen Satz — qualitative
Lücken, die in das Konzept gehören, nicht auf eine Formelkarte. Zwei neue Checks mit Antworten:

- **`chr(0)`:** gibt den Codepunkt 0, das Steuerzeichen NUL, als String der Länge 1 zurück. `repr`
  macht es sichtbar und schreibt `'\x00'`, die gedruckte Darstellung zeigt nichts. A1s eigenes
  Beispiel `"this is a test" + chr(0) + "string"` druckt wie „this is a teststring", hat aber die
  Länge 21 statt 20 und steht in der Datei als zusätzliches Byte 0 — das einzige Zeichen, dessen
  UTF-8-Byte die 0 ist. Verlassen kann man sich auf `len` und `repr`, nie auf das Druckbild.
- **Die Zwei-Byte-Folge:** `b"\x80\x80"` ergibt kein Zeichen, weil beide Bytes im Bereich der
  Fortsetzungsbytes (128 bis 191) liegen, in dem keine Folge beginnt. Subtiler ist `b"\xc0\x80"`:
  die Bitmuster passen formal zu einer 2-Byte-Folge für den Codepunkt 0, aber UTF-8 verlangt die
  kürzeste Form. Genau deshalb kommen **13 der 256 Bytewerte** in gültigem UTF-8 nie vor: C0, C1
  und F5 bis FF. Jedes Byte einzeln zu dekodieren gelingt genau dann, wenn jeder Codepunkt unter
  128 liegt, also `len(text)` und `len(text.encode("utf-8"))` gleich sind.

## Der Guard

**`card utf8 byte width`** (106 Blöcke, 3010 Prüfungen). Was er beweist statt nachzusprechen:

- **Ein Encoder aus dem Bitmuster**, nicht aus einer Breitentabelle: eine Regel, den Codepunkt in
  die wenigsten verfügbaren Nutzbits (7/11/16/21) zu packen. Die Bytezahlen kommen aus dem, was er
  ausgibt. Zweiter Rechenweg: Node's eigene Encoder müssen auf 10 Strings byteweise zustimmen.
- **Die beiden Identitäten** über 400 Zufallsstrings aus allen vier Breitenklassen, mit einer
  Untergrenze dafür, wie oft alle vier gleichzeitig vorkommen — sonst wäre das Kürzen von n₂ und n₄
  kaum geprüft. Sehnachweise: eine verschobene 2-Byte-Grenze bricht die len₈-Identität, ein Encoder
  ohne Surrogatpaare die len₁₆-Identität, ein 2-Byte-UTF-32 die len₃₂-Identität.
- **Der Sieger wird gesucht, nicht behauptet**: über jede ASCII/CJK-Mischung bis 40 Zeichen gewinnt
  UTF-8 genau dann, wenn n₃ ≤ n₁, mit Gleichstand bei der Hälfte; UTF-32 gewinnt nie.
- **Welche Klassen kürzen und welche verschwinden müssen, wird abgeleitet**, nicht getippt: eine
  Klasse kürzt genau dann, wenn beide Encoder gleich viele Bytes ausgeben. Die Karte nennt in
  `intuition` die 2- und die 4-Byte-Gruppe und in `dims` n₂ = n₃ = n₄ = 0 — beide Listen kommen aus
  dem Modell.
- **Die 13 unmöglichen Bytewerte** entstehen aus einem Sweep über alle Codepunkte, nicht aus einer
  Liste. Sehnachweis: erlaubt man die überlange 2-Byte-Form für ASCII, werden genau zwei Werte
  frei — C0 und C1, also die beiden, die der Kürzeste-Form-Regel zum Opfer fallen. Die 64
  Fortsetzungswerte folgen aus dem 6-Bit-Nutzfeld; fünf Bits gäben 32.
- **Ein Decoder aus demselben Bitmuster.** Die Zurückweisung ist abgeleitet: eine Folge gilt nur,
  wenn das Rückkodieren ihres Codepunkts dieselben Bytes gibt (kürzeste Form) und der Codepunkt
  real ist. Nichts über C0, C1 oder F5–FF ist getippt. Sehnachweis: ohne die Kürzeste-Form-Regel
  geht die Überlangform durch, während die Kontrolle das fehlende erste Byte weiter fängt.
- **179 Leads + 64 Fortsetzungen + 13 Unmögliche = 256** als Partition, und jedes Byte ohne Breite
  muss auch allein als schlechtes Startbyte gelten.
- Kartentexte DE/EN aus dem Modell (Ausdruck, Beispiel, Intuition, Dims, Vars, Pitfall,
  Antwortschlüssel), die beiden neuen Konzeptantworten ebenso, Verdrahtung, acht Fixtures und eine
  Kontrolle, die grün bleiben muss.

## Mutationstest

Schlankfassung (Setup bis `englishFormulas` plus nur der neue Block, 0,25 s statt 88 s).
**92 Mutationen, 0 entkommen, 0 inert.**

Erster Lauf: 22 entkommen. Die Befunde, die zu echten Guard-Lücken führten:

- **Eine nackte Zahl prüft nichts, wenn der Satz sie noch anderswo trägt.** „Zusammen 13
  Codepunkte" → 12 entkam, weil das Token nur `13` war und der Satz später `13·2 = 26` trägt.
  Dasselbe beim Antwortschlüssel: die Kante steht als „genau 50 % zu 50 %", also überlebte eine
  Mutation der ersten Hälfte. Beide Tokens tragen jetzt die ganze Phrase.
- **`dims`, `vars` und `intuition` wurden gar nicht geprüft.** Drei Inhaltsmutationen gingen
  deshalb durch. Alle drei Felder haben jetzt abgeleitete Tokens — und zwei davon (welche Klassen
  kürzen, welche verschwinden müssen) sind neue Ableitungen, die die Karte vorher nur behauptete.
- **Eine Reihenfolgeaussage braucht ein geordnetes Prädikat.** Die Konzeptantwort prüfte „21" und
  „20" mit `includes`, also überlebte das Vertauschen beider Zahlen. Jetzt steht die geordnete
  Phrase „die Länge 21 statt 20" im Token.
- **Eine Konstante, die zweimal dasteht, ist gegen Mutation blind.** Die Obergrenze U+10FFFF stand
  in der Klassentabelle *und* in jeder Sweep-Schranke; eine falsche Tabelle rutschte durch, weil
  die Sweeps ihre eigene Zahl trugen. Jetzt liest `UW_MAX` die Tabelle, und Node ist der externe
  Zeuge: `String.fromCodePoint(UW_MAX)` muss gehen, `UW_MAX + 1` nicht.
- **Eine zweite Hex-Tabelle im Decoder.** Die Breite eines ersten Bytes stand als
  `b < 0xe0 ? 1 : b < 0xf0 ? 2 : b < 0xf8 ? 3 : -1` neben der Klassentabelle, die dasselbe schon
  sagt. Eine Mutation daran entkam zuerst — und der Grund war messbar: beide Decoder weichen auf
  155.904 von 327.680 Folgen ab, aber **nur im Fehlergrund für F8–FF**, nie im Urteil. Die Breite
  folgt jetzt aus der Prefixregel der Klassentabelle, womit die Doppelung weg ist.

Zwei Mutanten als **äquivalent ausgesondert** statt gezählt:

- `& 0xff` in der Prefixprüfung weglassen: für alle 256 Bytewerte und alle vier Breiten identisch —
  nachgemessen, 0 Unterschiede. Es war toter Code und ist entfernt.
- ASCII und CJK in der Mischungsfunktion vertauschen: die Schleife läuft über alle Mischungen, die
  Menge der geprüften Strings ist unter der Vertauschung dieselbe, und das Prädikat liest beide
  Anzahlen aus dem wirklichen String. Symmetrisch, also nicht fangbar.

Dazu drei Mutanten verworfen, die eine **Assertion abschalten, ohne einen Defekt einzuführen** —
die können bei korrekten Daten gar nicht gefangen werden.

## Folgeanpassungen

- Der Guard `card bpe merge rule` (v144) pinnte die kuratierte Formelliste von Lecture 1 auf genau
  `["compression-ratio","bpe-merge-rule"]`. Dieselbe Lage wie in v147: statt die Zusicherung zu
  löschen, auf die Aussage gelockert, die sie wirklich trifft — weil Lecture 1 mindestens eine
  Karte des Konzepts `bpe` kuratiert, ist der Primer-Fallback aus, also muss **jede** Karte dieses
  Konzepts dort stehen, in der Reihenfolge des Konzepts; Karten anderer Konzepte dürfen dazukommen,
  müssen aber namentlich genannt sein.
- **Abweichung von der „neue Karte ans Ende"-Konvention, mit Grund:** `utf8-byte-width` steht im
  Konzept `unicode` und in l01 **vorn**, vor `compression-ratio`. Das folgt der Ordnung des
  Handouts (A1 §2.1–2.2 vor §2.4) und der Sache: `compression-ratio` zählt bereits in
  UTF-8-Bytes. Damit wird die neue Karte auch der Primer des Konzepts, was sie inhaltlich ist. Der
  Guard prüft genau diese Position, damit die Aussage nachlesbar bleibt.
- README 100 Formeln; Akkordeon-Kommentar 100 / 316 / 319 (Werte aus dem Guard, nicht geschätzt).
- Cache-Bump auf **v126** (sw.js zweimal, index.html, README).

## Verifikation

- Volle Suite grün: **106 Blöcke**, 88 s, Exit 0.
- `check-term-examples.py` grün.
- Kein Browsertest (geplanter Lauf). Ersatz: der Akkordeon-Block rendert ohnehin jede Karte in
  beiden Sprachen; zusätzlich die Detailseite der neuen Karte einmalig headless gerendert
  (`formulaLearningSequence` + `formulaMarkup` im Sandbox-Kontext) — 4495 Zeichen DE, 4586 EN, alle
  9 Kennzahlen aus dem echten Markup zurückgelesen, kein `undefined`, schließendes `div` intakt.
- `check-reading-sync.mjs` läuft hier nicht: `playwright` ist nicht installiert. Vorbestehend und
  von dieser Änderung unberührt.

## Nächster Kandidat

Der Handout-Hebel ist für A1 §2 damit durch. Offen aus derselben Vorprüfung: die Kernprobleme der
Stationen, deren Rechnung noch keine Fläche nachvollzieht — als nächstes A1 `transformer_accounting`
gegen `transformer-ledger` prüfen (ob die Karte die vom Handout verlangte Aufschlüsselung je
Komponente wirklich trägt oder nur die Summe).
