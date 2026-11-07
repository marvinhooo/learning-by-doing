# Deep Review 2026-11-07 — v167: das Byte, das es in zwei Formen gibt

Geplanter Lauf. Branch `claude/deep-review-v167`, gebaut auf dem Kettenkopf v166 (`3a40ede`),
Commit `4c699f2`. Der zugewiesene Worktree stand auf v136 (`781cdad` = `origin/main`), also 30
Versionen zurück; `git switch` war nicht gesperrt. Die Ahnenprüfung über alle `refs/heads` und
`refs/remotes` fand keine Spitze außerhalb des Kopfs.

## 1. Der erste Befund ist einer über die Suche, nicht über den Stoff

v166 nannte als nächsten Hebel A1s `transformer_accounting` (c)/(d), als weiteren A2 §8s
Kommunikationsschranken. **Beide waren schon geschlossen:**

- Modus B des Labs `transformer-ledger` deckt (d) und (e) seit v106 vollständig ab, mit den
  Anteilszahlen in beiden Sprachen (der LM Head fällt von 27,1037 % bei small auf 4,6828 % bei XL).
- Das Lab `comm-crossover` trägt DP, FSDP und TP samt 2D-Modus, Overlap-Schalter und dem
  Viertel-Faktor; die geschlossenen Formen `N < 1 + B·W/C` und `N < 1 + (3/2)·D_FF·W/C` stehen im
  Lab und im Concept.

Daraus die erste Lehre für künftige Läufe: **einen notierten Hebel nachmessen, nicht glauben.**
Die Notiz in `memory.md` und im Auto-Memory ist korrigiert.

## 2. Vier mechanische Sweeps, alle leer — und was das bedeutet

| Sweep | Ergebnis |
|---|---|
| Alle 122 Problemnamen der sechs Handouts gegen `index.html` | keiner fehlt |
| Jede Handout-Konstante mit ≥ 3 Stellen, je Problem, mit Punkt- *und* Komma-Gruppierung | 20 Fehlstellen, alle Rauschen: Jahreszahlen, arXiv-IDs, Ports, `1023` = 10²³, `10242` = 1024² |
| Schnellpfad-Partition (`HANDOUT_PROBLEMS` gegen `core` + `QUICK_PATH.later`) | vollständig, vom Block `quick path` erzwungen, inkl. der 16 Supplement-Probleme |
| Alle 17 Lecture-PDFs, Zahlen mit ≥ 4 Stellen | 33 Fehlstellen, 32 davon Rauschen |

**Die Handout-Achse ist damit ausgemessen.** Der nächste Hebel liegt nicht mehr in fehlenden
Zahlen, sondern in Lecture-Aussagen ohne Zahl.

## 3. Die eine echte Lücke: die 33. Fehlstelle

Trace Lecture 2, Zeile 155 des gedruckten Abschnitts `tensors_dtypes`:

> „H100s support two variants of FP8: E4M3 (range [-448, 448]) and E5M2 ([-57344, 57344])."

`E4M3`, `E5M2` und `57344` kamen in `index.html` und `i18n-en.js` **null Mal** vor. Das Einzige zu
FP8 war der Glossareintrag „8-Bit-Gleitkommaformat mit sehr geringer Präzision und begrenztem
Wertebereich" — ein Satz ohne eine einzige Zahl. Die Sprosse darüber war dagegen voll ausgebaut:
das Lab `mixed-precision` rechnet mit echter FP16-/BF16-Arithmetik und argumentiert aus 65.504, aus
6,103515625·10⁻⁵ und aus zehn gegen sieben Mantissenbits.

Eine Leiter, deren obere Sprossen fertig sind, ist kein Beleg, dass die unterste existiert.

## 4. Was gebaut wurde

**Neue Formelkarte `float-format-range`** (DE/EN, Antwortschlüssel, Quellen `l02`/`a2`, Kategorie
Numerik), kuratiert in Lecture 2 und im Concept `pytorch-tensors` hinter `memory-state` — dort, wo
die Bytes je Parameter schon gezählt sind und „was passt in ein Byte" als Nächstes kommt. `matmul`
bleibt der Primer der Seite.

Die Regel:

```
x_max = 2^(e_top − bias) · m_top      bias  = 2^(E−1) − 1
IEEE : e_top = 2^E − 2, m_top = 2 − 2^(−M)
E4M3 : e_top = 2^E − 1, m_top = 2 − 2^(1−M)
x_norm = 2^(1−bias)   x_sub = 2^(1−bias−M)   ulp(1) = 2^(−M)
```

| Format | E / M | bias | e_top | m_top | x_max | x_norm | x_sub | ulp(1) |
|---|---|---|---|---|---|---|---|---|
| FP32 | 8 / 23 | 127 | 254 | 2 − 2⁻²³ | 3,4028·10³⁸ | 1,1755·10⁻³⁸ | 1,4013·10⁻⁴⁵ | 1,1921·10⁻⁷ |
| BF16 | 8 / 7 | 127 | 254 | 1,9921875 | 3,3895·10³⁸ | 1,1755·10⁻³⁸ | 9,1835·10⁻⁴¹ | 0,0078125 |
| FP16 | 5 / 10 | 15 | 30 | 1,9990234375 | 65.504 | 0,0000610351562500 | 5,9605·10⁻⁸ | 0,0009765625 |
| FP8 E5M2 | 5 / 2 | 15 | 30 | 1,75 | **57.344** | 0,0000610351562500 | 0,0000152587890625 | 0,25 |
| FP8 E4M3 | 4 / 3 | 7 | **15** | 1,75 | **448** | 0,015625 | 0,001953125 | 0,125 |

## 5. Die fünf Pointen

1. **Eine Regel, die vier von fünf Fällen exakt trifft, ist dadurch nicht bestätigt, sondern
   getarnt.** Die IEEE-Form ist für FP32, BF16, FP16 *und* E5M2 bitgenau und gibt für E4M3
   2⁷·1,875 = **240 statt 448** — Faktor 1,8667 = 28/15 zu klein. Der Unterschied ist eine
   Konvention: E4M3 hat keine Unendlichkeit und opfert nur ein Bitmuster an NaN.
2. **Der Umtauschkurs eines Bits ist 16.384 gegen 2.** Oben 57.344/448 = 128, unten
   0,001953125/0,0000152587890625 = 128; das Fenster x_max/x_sub also um 128² = 16.384 weiter (von
   229.376 auf 3.758.096.384) gegen genau Faktor 2 gröbere Auflösung. Deshalb gibt es zwei
   FP8-Varianten statt einer.
3. **Diese Zweierpotenz ist eine Koinzidenz zweier verschiedener Opfer.** Sie gilt nur, weil beide
   Varianten denselben Mantissenfaktor 1,75 erreichen — E5M2 schöpft seine zwei Bits aus, E4M3
   verliert von drei das oberste Muster. Unter gemeinsamer Konvention wäre es
   57.344/240 = 238,9333.
4. **Das Gegenbeispiel der Lecture ist für diese Wahl inert.** Lecture 2s 10⁻⁸ trennt FP16 von BF16
   und ist in *beiden* FP8-Varianten null. Trennen kann nur ein Wert zwischen den
   Unterlaufschwellen: 10⁻⁴ → 7·2⁻¹⁶ = 0,0001068115234375 in E5M2, exakt null in E4M3.
5. **Welches Ende entscheidet, ist nicht das, an das man denkt.** Bei Werten zwischen 10⁻⁴ und 300
   hält E4M3 das obere Ende sogar feiner (300 → 288 gegen E5M2s 320, 4 % gegen 6,6667 %) und
   verliert das untere auf null. Ein zu groß gerundeter Wert bleibt ein relativer Fehler; eine
   exakte Null ist ein lautloser Totalverlust.

## 6. Lab `mixed-precision` erweitert, nicht umgebaut

`PREC_DTYPES` trägt jetzt fünf Zeilen mit ihrer Bitaufteilung (`exponent`, `mantissa`, `topField`)
und die zwei FP8-Varianten als `storageOnly`. Die neue Funktion `precRangeOf` rechnet die Ränder aus
der Aufteilung. Die Tabelle heißt „Die fünf Formate im Vergleich" und zeigt Bitaufteilung, kleinste
normale Zahl und den Marker „nur Speicherformat, dieses Lab rechnet nicht darin".

**Der autocast-Regler bleibt bei FP16 und BF16**, weil torchs autocast-Listen für diese zwei
geschrieben sind. Dass FP8 ihn nie erreicht und `precRound` nie erreicht, prüft der neue Block
selbst — die Regel gegen inerte Regler darf nicht geliehen sein.

## 7. Guard-Block und Mutationstest

**`card float format range`, 494 Prüfungen, Suite 122 → 123 grüne Blöcke.**

- **Drei unabhängige Wege** auf dieselben Ränder: die Gleichung der Karte im Guard neu geschrieben,
  die app-eigene `precRangeOf` und das Literal jeder `PREC_DTYPES`-Zeile — fünf Formate × vier
  Ränder.
- **Extern verankert** auf 65.504, 3,4028·10³⁸, 3,3895·10³⁸ und FP16s kleinste normale Zahl.
- **Die Konvention wird gemessen, nicht behauptet:** der Block rechnet die IEEE-Lesart von E4M3 aus
  und verlangt 240, und er verlangt, dass dieselbe Regel für die anderen vier exakt bleibt — sonst
  ist „vier von fünf bestätigen sie" falsch.
- **Jede Aussage über Werte wird gerundet:** ein Round-to-Nearest-Even allein aus der Bitaufteilung,
  das zuerst die app-eigene FP16-/BF16-Arithmetik auf zehn Werten reproduzieren muss.
- 38 Zahlen im Beispiel, 21 im Fallstrick, 10 in der Intuition und 18 im Antwortschlüssel in
  Reihenfolge mit festgeschriebener Fundstellenzahl, Token für Token zwischen den Sprachen.
- **Grenze des Blocks:** getippt sind nur die zwei Zahlen der Folie. `57344` ungruppiert darf
  außerhalb der Karte genau einmal stehen (die `PREC_DTYPES`-Zeile, die der Guard nachrechnet). Für
  `448` geht das nicht — es ist auch A3s d_model 448 und steht 25-mal in der Datei; dort prüft der
  Block die Zahl der **Deklarationen** (`maxFinite:448`) statt die der Vorkommen.

**Mutationstest: 68 Mutationen, 65 gefangen, 0 entkommen, 0 unerklärt inert.** Drei
Kontrollmutationen in bewusst ungebundenen Feldern (DE-Titel-Interpunktion, erstes Alias-Wort,
EN-`read`-Einstieg) blieben grün; Kontrolllauf vor und nach jedem Durchgang grün. Fünf Suchstrings
des ersten Durchgangs waren mehrdeutig (zwei Fundstellen) und wurden präzisiert, nicht gestrichen.
Schlankfassung 0,3 s je Lauf.

## 8. Verifikation

- **Volle Suite grün: 123 Blöcke**, 194 s.
- **Kein Browsertest** (geplanter Lauf, `preview_start` unbeaufsichtigt gesperrt). Ersatz: die Karte
  durch die app-eigenen Renderer (`formulaSummaryPrimer`, `formulaPrimerMarkup`,
  `formulaLearningSequence`, `formulaNotationMarkup`, `formulaMarkup`, `formulaText`) headless
  gerendert — DE 17.767 und EN 17.269 Zeichen, **alle Zahlen jedes Feldes erreichen den Leser**,
  Tagpaare balanciert, kein `undefined`, kein uninterpoliertes Template, kein vom Rendern erzeugtes
  NaN, die geschlossene Karte zeigt keine Gleichung, das Beispiel steht vor der allgemeinen Regel,
  und im englischen Render steht kein deutsches Wort. Das erweiterte Lab ist durch
  `lab render sweep` (1.414 Renders, beide Sprachen), `panel decimal point`, `panel i18n` und
  `render coverage` abgedeckt.
- Cache-Bump auf **v144** (sw.js zweimal, index.html einmal, README); README 113 → 114 Formeln,
  Quellkommentar der Accordion-Route auf 114/356/114/106/136/359.

## 9. Zwei Funde beim Schreiben, beide vor dem Guard behoben

1. Der englische Antwortschlüssel rechnete einen Schritt weniger als der deutsche, weil „so e_top
   stays 2^E − 1" das Gleichheitszeichen verlor, das das Deutsche setzt. `worked steps` hat es
   gefangen.
2. Zwei deutsche Sätze stellten eine Ziffer direkt hinter einen Formatnamen („bei E5M2 64",
   „FP16 10"), wodurch der Ziffernvergleich „264" und „1610" sah; beide umformuliert. Und die
   Bitmuster-Notation `S.1111.111` las sich für einen deutschen Leser als Dezimalzahl — `card
   numerals` hat es gefangen, jetzt `S|1111|111`.

## 10. Offener Rest

- **Für den Menschen:** Push nach `origin/main` (steht weiter auf v136, also 31 Versionen zurück).
- **Fachlich:** nach den vier leeren Sweeps bleibt keine Handout-Lücke, die eine Zahl benennt. Der
  nächste prüfbare Punkt sind Lecture 3s Konsens-Tabellen (Vokabulargrößen 100.276, 152.064,
  250.000, 255.000, 256.000) — aber das ist eine Referenztabelle und kein Rechenweg, also ein
  schwächerer Hebel als alles bisher.
