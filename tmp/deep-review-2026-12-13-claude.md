# Deep Review 2026-12-13 — zwei der drei Zahlen in Etappe 2 sind Konventionen

Geplanter Lauf. Kettenkopf v196 (`844db8a`), gebaut auf `claude/deep-review-v197`
(`git worktree add -b` im Scratchpad, weil der zugewiesene Worktree auf v136 stand).
Ahnenprüfung über `refs/heads` und `refs/remotes` vor dem Lauf: nichts außerhalb von v196.

## 1. Was geprüft wurde

Punkt 3 des v196-Reports: Die Shortcut-Etappen 2 bis 4 auf dieselbe Frage abklopfen, die v196 für
Etappe 1 gestellt hatte — *welche Prüfung, die eine Etappe vorschlägt, ist für welchen ihrer eigenen
Fehler blind?*

Das Ergebnis ist eine Ebene allgemeiner, als die Frage es erwartete. **Etappe 2 ist die einzige der
vier, die überhaupt keine Prüfung nennt.** Ihr ganzer Nachweis ist der Selbstvergleich mit der
Lösungsskizze — und ein Selbstvergleich gegen *eine* Konfiguration kann eine Formel von einer
Koinzidenz grundsätzlich nicht trennen. Wer B_w = I schrieb und wer B_w = I · b_w/2 schrieb, bekommt
in BF16 beide dieselbe 295.

Das ist nicht Theorie. Zwei der drei Zahlen, die Etappe 2 in Punkt (5) druckt, sind genau solche
Koinzidenzen.

## 2. Der Befund

Punkt (5) der Etappe druckt drei Schwellen nebeneinander:

> „Die Gewichts-GEMMs werden ab B ≈ 295 compute-bound – doch bei 4k Kontext liest der Cache schon ab
> B ≈ 105 mehr Byte als die Gewichte, und die Attention bleibt bei Intensität 8 memory-bound."

- Die **295** ist die Maschinenintensität 989/3,35 = 295,2239 FLOP/Byte. Sie ist *auch* die
  Batchgröße, ab der die Gewichts-GEMMs compute-bound werden — aber nur, weil ein Gewicht 2 FLOPs je
  Token kostet und in BF16 2 Byte wiegt. Allgemein: **B_w = I · b_w/2**, in FP8 also **147,6119**, in
  W4A16 **73,8060**.
- Die **8** ist H/H_kv = 64/8. Sie ist *auch* die Arithmetic Intensity der Decode-Attention — aber
  nur bei BF16-Cache. Allgemein: **I_attn = 2H/(H_kv · b_kv)**, mit FP8-Cache **16**.

Beide Koinzidenzen haben **denselben Grund**: In BF16 wiegt ein Wert genau so viele Byte, wie ein
Multiply-Accumulate FLOPs kostet, und deshalb lesen sich beide Intensitäten dieses Decodes als reine
Stückzahlen — die der Maschine und die der Query-Heads je KV-Head. Punkt (2) **derselben Etappe**
führt FP8 und W4A16 ein, und Etappe 4 empfiehlt FP8. Verbunden wurde das nirgends.

### Die Zeile, die ganz fehlte: die Reihenfolge

Die Etappe stellt 295 und 105 mit einem „doch" nebeneinander und sagt nicht, was daraus folgt.
B_c/B_w = 2N/(I · Cache je Token · S) **kürzt b_w vollständig heraus** — keine Quantisierung der
Gewichte dreht die Reihenfolge, weil sie beide Schwellen um denselben Faktor verschiebt. Bei 4k
Kontext ist das Verhältnis 0,3561: **das Gewichts-Knie ist dort in keinem Gewichtsformat
erreichbar.** Lange bevor der Batch groß genug für compute-bound wird, ist der Cache der größere
Byte-Strom. Erst unter

> **S\* = 2N/(I · Cache je Token) = 1.458,6 Tokens** (bei BF16-Cache; 2.917,2 bei FP8-Cache)

wird das Knie die bindende Schwelle. Das ist eine Zahl, die in keiner der 17 Lectures und nirgends
in der App stand.

### Der Befund an Etappe 4, an ihren eigenen Zahlen

Etappe 4 empfiehlt FP8-Gewichte bei B = 64, 4k Kontext, TP = 4 und schreibt:

> „FP8-Gewichte halbieren den Gewichtsanteil am TPOT (10,5 → 5,3 ms)."

Beide Zahlen stimmen. Was die Zeile nicht sagt: **An ihrer eigenen Stellung senkt FP8 den
Wendepunkt von 105,1332 auf 52,5666, und B = 64 liegt darüber.**

| | TPOT-Boden | Gewichtsanteil | Boden gegen BF16 |
|---|---|---|---|
| BF16-Gewichte, BF16-Cache | 16,9408 ms | 62,1600 % | — |
| FP8-Gewichte, BF16-Cache | 11,6756 ms | **45,0958 %** | −31,0800 % |
| FP8-Gewichte, FP8-Cache | 8,4704 ms | 62,1600 % | −50,0000 % |

Der Cache wird also der größere der beiden Ströme, und der Boden fällt nur um **31,0800 %** statt um
die Hälfte — eine Hälfte zu halbieren halbiert keine Summe. Exakt 50 % gibt es erst mit
quantisiertem Cache, und dann steht der Gewichtsanteil wieder bei genau 62,1600 %, weil in ihn nur
das Verhältnis b_w/b_kv eingeht. **Die Etappe optimiert den Posten in dem Moment, in dem er aufhört,
der größere zu sein.**

### Der Befund an der eigenen Prüfung

Der Guard `shortcut path` rechnete beide Zahlen nach — durch genau die kürzende Route:

```js
[math, de ? `ab B ≈ ${Math.round(P / BW)} compute-bound` : ...],
[math, de ? `Intensität ${group} memory-bound` : ...],   // group = H / Hkv
```

Ein zweiter Rechenweg, der dieselbe Koinzidenz benutzt, ist kein zweiter Rechenweg: **der Guard
zertifizierte die Koinzidenz als Formel.** Beide Routen sind jetzt allgemein (`kneeAt(b)`,
`attnAt(b)`), und die Koinzidenz wird in beiden Richtungen zugesichert statt unterstellt — sie muss
bei 2 Byte gelten und bei 1 Byte brechen.

## 3. Was gebaut wurde

**Neues Lab `precision-thresholds` — „Drei Schwellen der Etappe 2, und welche davon eine Konvention
ist"** (DE/EN, Modul `inference`, 15 min, Präfix `pth` vorher gegreppt). Fünf Regler — b_w, b_kv, B,
S, t —, 288 Zustände, alles in geschlossener Form aus der Konfiguration, die Etappe 2 selbst
ausschreibt. Kein simuliertes Modell, also auch keine Spielzeugmodell-Falle (Punkt 4 des
v196-Reports: ein Lab, dessen Modell exakt ist, kann sie nicht haben).

Der Kern ist eine **gemessene Abhängigkeitstabelle**. Jede Größe wird einmal bei der aktuellen
Reglerstellung und einmal bei verdoppelter Achse gerechnet; der Exponent ist der Zweierlogarithmus
des Verhältnisses. Nichts daran ist getippt:

| Größe | b_w | b_kv | B | S | t |
|---|---|---|---|---|---|
| Gewichts-Knie B_w | ∝ b_w | — | — | — | — |
| Attention-Intensität | — | ∝ 1/b_kv | — | — | — |
| Gewichts-Byte je GPU | ∝ b_w | — | — | — | ∝ 1/t |
| Cache-Byte je GPU | — | ∝ b_kv | ∝ B | ∝ S | ∝ 1/t |
| Verhältnis Gewichte/Cache | ∝ b_w | ∝ 1/b_kv | ∝ 1/B | ∝ 1/S | — |
| TPOT-Boden | keine Potenz | keine Potenz | keine Potenz | keine Potenz | ∝ 1/t |

Fünf der sechs Zeilen sind reine Potenzen, und ihre Vorzeichen sind die ganze Aussage. Die letzte
ist keine — und das ist nicht ein Darstellungsproblem, sondern der Befund: Der TPOT-Boden ist eine
Summe zweier Ströme, und genau deshalb bringt eine halbierte Hälfte nie die halbe Latenz. Zwei
Zeilen hängen *nur* am Verhältnis b_w/b_kv, weshalb eine Quantisierung beider Seiten Wendepunkt und
Gewichtsanteil exakt stehen lässt.

**Etappe 2 bekommt die Prüfung, die ihr fehlte** — als siebte Zeile ihrer Lösungsskizze, und sie ist
die allgemeine Lehre dieses Laufs: *Rechne jede Zahl aus (5) ein zweites Mal in FP8. Bewegt sich
eine bei dir nicht, hast du einen kürzenden Faktor vergessen; bewegt sich eine, von der du es nicht
erwartet hättest, trägt sie die Präzision mit.* Eine Konfiguration kann eine Formel nicht von einer
Koinzidenz trennen; eine zweite kann es.

Etappen 2 und 4 tragen die korrigierten Zahlen in beiden Sprachen; Etappe 2 verlinkt das Lab, das
sie korrigiert.

## 4. Prüfung

**Guard `precision-thresholds`, 36.592 Checks.** Nicht ein zweites Eintippen, sondern vier Routen,
die mit dem Lab nichts teilen:

1. **Exakte Rationalarithmetik** in BigInt-Brüchen, kein Float — über eine Konfiguration, die aus
   der Etappe-2-Aufgabe in **beiden** Schreibweisen zurückgelesen wird. Die Konstanten des Labs
   antworten damit dem Handout-Text und nicht einer zweiten Eintipperei. 2.592 Größen über 288
   Reglerstellungen.
2. **Eine von Hand geschriebene Exponententabelle** (die fünf Abhängigkeiten jeder Größe, aus den
   Formeln abgeleitet) gegen die gemessene des Labs — 8.640 Zellen, davon 1.152, die *keine* reine
   Potenz sein dürfen. Und weil „keine Potenz" sonst von allem erfüllt wäre: mit dem Cache-Strom auf
   null ist derselbe Boden eine reine Potenz 1 in b_w, gemessen.
3. **Beide Richtungen jeder Invarianz.** B_c/B_w muss von b_w frei sein *und* mit b_kv und S wandern;
   Wendepunkt und Gewichtsanteil müssen bei gleichem b_w/b_kv übereinstimmen *und* bei
   verschiedenem auseinandergehen (36 Paare, beide Zweige gezählt); keine Schwelle darf mit t
   wandern, der Boden muss exakt mit 1/t fallen. Die zwei Koinzidenzen müssen bei 2 Byte gelten und
   in **jedem** anderen Format der eigenen Optionsliste brechen.
4. **Der Bildschirm in beiden Sprachen**, 6.912 Zellen über alle 288 Zustände, inklusive jeder
   einzelnen Exponentenzelle gegen die Regeltabelle — nicht nur der einen, die „keine Potenz" sagen
   muss.

**Negativkontrollen durch dieselben Vergleichsfunktionen.** Eine Toleranz, die am Vergleichsort
steht und woanders gebunden wird, sind zwei Kopien einer Konstante: Lockert man den Ort, hält die
Bindung weiter. Deshalb läuft die Kontrolle durch `pthCompare` selbst und verlangt, dass eine
Abweichung vom Zehnfachen der Toleranz gemeldet wird — für jede der neun Größen. Dieselbe Bauart für
die Invarianz: eine Konstante und ein Produkt der beiden Präzisionen müssen von ihr abgelehnt
werden, sonst prüft sie nur eine Richtung.

**Die Toleranz von beiden Seiten gebunden:** die Floats des Labs weichen um höchstens ~1e-16 ab, die
kleinste Abweichung, die ein falsches Modell machen würde, ist relativ 0,5 — zwölf Dekaden Fenster
um die 1e-12.

**Mutationstest: 63 Mutanten, 61 gefangen, 0 entkommen, 2 inert mit gemessenem Grund.** Kontrolle
vor und nach dem Lauf grün (Schlankfassung, 1,4 s statt 15 min; Fang an `^Error:
precision-thresholds: ` erkannt, nicht am Blocknamen).

Die inerten beiden, beide mit *gemessenem* und nicht behauptetem Grund:
- Die Reduktion in `F` abzuschalten ändert nichts, weil `cmp` kreuzmultipliziert — eine eingebaute
  Fixture rechnet das vor (`eqF({n:2n,d:4n}, F(1n,2n))`).
- `<` gegen `<=` an der 50-%-Grenze ist dasselbe Test, weil der Gewichtsanteil **4,9042 Punkte**
  davon entfernt liegt; der Guard verlangt jetzt einen Abstand von mindestens 4 Punkten, also ist
  der Befund keine Grenzwertfrage.

Drei Mutanten, die nur eine Zusicherung abschalten, sind per Konstruktion nicht fangbar und nicht
mitgezählt.

**Zwölf zunächst entkommene Mutanten waren alle echte Lücken**, keine Streichkandidaten. Die
lehrreichsten:
- Eine Option durfte „FP8" heißen und zwei Byte tragen — der Byte-Wert war eine zweite, stille Kopie
  dessen, was das Label sagt. Jetzt wird die Zahl aus dem Label gelesen und muss zum Feld passen,
  für alle fünf Reglerlisten.
- Der S\*-Straddle war gegen getippte 1.024 und 4.096 geprüft statt gegen die **eigenen**
  Kontextoptionen des Labs — eine verschobene Option hätte den einzigen Zustand gelöscht, der die
  andere Reihenfolge zeigt.
- `B_w = I · b_w/2` steht in Etappe 2 **zweimal** (Punkt 5 und der neue Punkt 7). Ein Needle ohne
  Trefferzahl ist für eine kaputte Kopie blind; der Guard zählt jetzt.
- Die Prüffunktion und die gespeicherte Antwortkarte waren zwei Kopien desselben Schlüssels. Sie
  müssen jetzt übereinstimmen.

**Volle Suite auf dem Endstand grün: 152 Blöcke, exit 0.** Fünf echte Lücken fand sie dabei:
1. Die README zählte 74 Labs statt 75.
2. `sw.js` nennt die Cache-Version **zweimal**.
3. Der `aria-label` der Bühne war unübersetzt — dieselbe Falle, die v196 traf.
4. `concept experiments` verlangt, dass Lab und Konzept in einem *echten* Container (Lecture, Modul,
   Mission) zusammenstehen; die Verdrahtung in Lecture 10 und das Modul `inference` kam daher.
5. `lab prose anchors` zeigte zwei inhaltliche Lücken: Die Bühne druckte ihre **eigene
   Reglerstellung** nicht (B, S, t standen nur in den Controls), und die Transferantwort nannte eine
   Kontextlänge von 8k, die das Lab nicht erreichen konnte. Daher die neue Option **S = 8.192** —
   jetzt ist die Transferfrage im Lab selbst nachrechenbar.

**Kein Browsertest** (geplanter Lauf, `preview_start` gesperrt). Ersatz: der Guard rendert alle 288
Zustände in DE und EN durch den echten Übersetzer, prüft jeden gegen `NaN`, `undefined` und
unaufgelöste Platzhalter, liest 6.912 Zellen zurück und verlangt, dass die beiden Renders sich
unterscheiden und der englische die übersetzte Beschriftung trägt. Dazu `panel i18n`,
`attribute i18n` und `english render` der Suite.

## 5. Nächste Hebel

1. **Browsertest nachholen** (DE/EN, 360 px) — offen seit v195, jetzt für `causal-invariance`,
   `kv-equivalence`, `precision-thresholds` und die Shortcut-Seite.
2. **Etappe 3 ist die letzte ungeprüfte.** Etappe 1 (v196), Etappe 2 und 4 (dieser Lauf) sind durch.
   Etappe 3 nennt als Gegenprobe nur „Chinchilla-optimales Pretraining dauerte 273 Tage" — eine
   Plausibilitätsprüfung, die über die Speicherrechnungen je GPU nichts sagt. Welche ihrer Zahlen
   (17,6 GB, 30,9 GB, Bubble 1/17) würde ein plausibler Fehler unverändert lassen?
3. Aus v194 offen: Lab zu `eval-metric-floor`, Lab zu `activation-parallel-floor`, `moe-capacity`
   zitiert L4 S. 34, wo „capacity" nur Grafikbeschriftung ist.
4. **Die Lehre dieses Laufs ist größer als die Etappe.** Überall, wo die App eine Intensität, eine
   Schwelle oder ein Verhältnis als nackte Zahl druckt, lohnt die Frage: Welche Konvention steckt in
   ihr? Kandidaten mit demselben Bau: `decode-intensity-heads`, `mlp-arithmetic-intensity`,
   `attention-arithmetic-intensity` und die Roofline-Karte — alle rechnen in BF16, und keine sagt
   es.
5. Der `bon-kl-ledger`-Guard prüft in `OBJECTIVE_LAB_IDS` eine wörtliche Adjazenz zum Spread. Diese
   Sprödheit traf auch diesen Lauf (die neue ID musste davor); sie trifft jedes nächste Lab.
