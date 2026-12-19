# Deep Review v141 — 2026-10-11

Geplanter Lauf (Iteration Counter 20 → 21). Branch `claude/deep-review-v141`, gebaut auf dem
Kettenkopf v140 (`aa13170`). Der zugewiesene Worktree stand auf `781cdad` (= `origin/main`, v136);
der Kettenkopf lag auf `claude/nice-bhaskara-0cc517` und wurde über die Ahnenprüfung aller
Branch-Spitzen gefunden. Haupt-Checkout dirty, aber mtimes vom 5./6. Oktober — keine aktive
Codex-Session, unberührt gelassen und nach dem Lauf erneut geprüft.

## Der Hebel: Trace-Lectures über den `main()`-Index

Der in v140 notierte nächste Griff. Die neun Trace-PDFs (L01, L02, L06, L08, L10, L12, L13, L14,
L17) per `pdftotext -layout` eingelesen, Zeilennummern am Dreierabstand getrennt, dedupliziert und
ab `def main():` gesammelt: **86 Abschnitte** — genau die Zahl, die das Referenz-Memo unabhängig
festhält, also hat die Methode reproduziert.

**Befund zur Methode selbst (neu und wichtig für den nächsten Lauf):** Die Ausdrucke enthalten das
`main()` vollständig, aber nur die **ersten rund drei Abschnittskörper** je Lecture (höchste
Zeilennummer 419–988, 3–4 `def`-Blöcke je Datei). 68 der 86 Abschnitte haben im PDF keinen Körper.
Der Index taugt damit zur Abdeckungsprüfung, die Suche nach einer fehlenden **Rechnung** nur in den
gedruckten Körpern — dort allerdings mit guter Trefferquote, weil gerade die zahlendichten
Abschnitte am Anfang stehen.

## Geprüft und abgedeckt befunden (kein Handlungsbedarf)

- **L17 `policy_gradient`:** das Baseline-Beispiel der Lecture (Rewards 11/9/0/2, Streuung
  5,323 → 1,155) ist im Lab `baseline-variance` **tiefer** behandelt als in der Vorlesung — die App
  kennt den varianzoptimalen Baseline b = 1−p und die Gewichtung mit dem Score-Quadrat, die Lecture
  nennt ihn nur „difficult to compute".
- **L10 `review_of_arithmetic_intensity`:** die Accelerator Intensity (989e12/3,35e12 = 295) und
  die Schwelle compute- gegen memory-limited stehen in `roofline`.
- **Bewusst qualitativ gelassen:** L17s k3-Schätzer für die KL, E_p[q/p − log(q/p) − 1]. Er ist
  schön (unverzerrt **und** punktweise ≥ 0), aber A5 verlangt nirgends eine KL — Lecture-Stoff
  ohne Assignment-Bezug. Als Kandidat für einen späteren Lauf notiert.

## Die Lücke: Lecture 6, „Leveraging L2 cache"

Zeilen 806–813 des Ausdrucks zeigen zwei Wege, dieselben 9 Ausgabe-Tiles zu berechnen, und drucken
nur die Ergebnisse — „Loads 9 + 81 = 90 blocks" gegen „Loads 27 + 27 = 54 blocks" — plus „Process
the blocks in an order that minimizes the reads". Keine Herleitung, keine Begründung, welche
Reihenfolge die richtige ist.

Die App trug die Tile-**Zahl** (`tile-wave-quantization`) und den DRAM-Verkehr **je Lesezugriff**
(`global-memory-traffic`), aber nichts zur **Reihenfolge**: `9 + 81`, `27 + 27` und `GROUP_SIZE_M`
kamen im Markup **null** Mal vor. Das ist eine dritte, unabhängige Achse — die Arithmetik ändert
sich nicht, nur der Ablaufplan.

## Neue Formelkarte `tile-group-order`

DE/EN, Antwortschlüssel, letzte Karte von `l06` und von Konzept `fusion-tiling`.

`g = G_M · G_N`, `L = (G_M + G_N) · K_t`, `L/g`.

Bei K_t = 9 liefert zeilenweise (1 × 9) 9 + 81 = 90 und gruppiert (3 × 3) 27 + 27 = 54 — die Zahlen
der Folie, jetzt hergeleitet. Je Ausgabe-Tile 10 gegen 6, Faktor 1,667 = (1 + g)/(2·√g), bei
identischer Arithmetik (81 Tile-Matmuls auf beiden Wegen).

**Lehre fürs Fach: Ladungen sind ein Umfang, Ergebnisse eine Fläche.** Bei fester Fläche minimiert
das Quadrat den Umfang, und zeilenweise ist das dünnste Rechteck, das es gibt (1 × g). Der Vorteil
wächst deshalb mit der Gruppe: bei g = 64 stehen 585 gegen 144, Faktor 4,063 — der gerechnete Grund
für Tritons `GROUP_SIZE_M = 8`.

**Die Folie versteckt eine Koinzidenz.** Ihr Gitter ist quadratisch, also K_t = g = 9. Wer K_t für
die Gruppengröße hält, rechnet (3+3)·9 = 54 und landet auf derselben Zahl — eine Karte, die nur
dieses Beispiel rechnet, zertifiziert den Irrtum. Die Karte trägt darum eine zweite Konfiguration
bei K_t = 4 (40 gegen 24, gleiches Verhältnis), und der Guard verlangt, dass die Fehllesung die
Folienzahl noch reproduziert — sonst wacht die Verteidigung über einer leeren Menge.

**Und das Quadrat ist nicht immer die Antwort.** Deckelt das Gitter eine Seite — eine Ausgabematrix
2 Tiles breit —, wächst stattdessen die andere: 1 × 2 zahlt 1,5 · K_t, 2 × 2 zahlt 1 · K_t, 32 × 2
zahlt 34/64 = 0,53125 · K_t, Untergrenze K_t/2. Das ist der Selbstcheck. Ein Extremum gilt nur im
zulässigen Bereich — wer das nicht mitschreibt, lehrt die Regel ohne ihre Grenze.

## Guard `card tile group order`

98 → 99 Blöcke, **198 Prüfungen**, 7 eingebaute Fixtures.

- **Zweiwegig:** geschlossene Form gegen eine **Aufzählung** der tatsächlich berührten Tiles in
  Mengen — keine zweite Eintipperei derselben Formel.
- Leerlaufprüfung: K_t ≠ 1, g ≠ 1, die beiden Summanden der Zeile ungleich (sonst wäre der Tausch
  9 ↔ 81 unsichtbar), Verhältnis ≠ 1, Richtung der Ungleichung.
- Das Quadrat als **eindeutiges** Minimum über alle drei Faktorisierungen von 9.
- Die Gleichheit der Tile-Matmuls, also die Behauptung „identische Arithmetik".
- **Die Grenze des Modells in beide Richtungen:** L ist symmetrisch in G_M und G_N (2 × 4 = 4 × 2);
  die Karte sagt das, der Guard beweist es und fällt aus, wenn jemand sie in eine Asymmetrie
  umschreibt — während die Aufteilung je Matrix sich beim Transponieren sehr wohl bewegen muss.
- Die L2-Schranke **gemessen statt behauptet**: 32 KiB je Tile, 1280 Streifen in 40 MiB, Quadrat
  bis 640 × 640 — und beide Seiten des Vergleichs „das Gitter bindet vor dem Cache" gerechnet.
- Die Monotonie des gedeckelten Gitters über alle 32 Schritte.
- Verdrahtung: `sources`, Position in `l06.formulas` und in `fusion-tiling.formulas` (am Ende),
  und dass deren erstes Element nicht verrutscht.

## Mutationstest

Schlankfassung (Setup bis `englishFormulas` plus nur der neue Block), **0,65 s je Lauf**.

**42 Mutationen, 0 entkommen, 0 inert**, zwei grüne Kontrollmutationen, Kontrolle vor und nach
grün. Eine Mutation (`sources` auf `l05`) fing ein **älterer** Guard zuerst; die eigene Prüfung
wurde darum separat an `["l06","l05"]` belegt, das jener Guard durchlässt — 43. gefangene Mutation.

## Verifikation

- Volle Suite: **exit 0, 99 Blöcke grün.**
- **Kein Browsertest** (geplanter Lauf, `preview_start` unbeaufsichtigt gesperrt). Ersatz: die neue
  Karte headless durch die eigenen Renderer der App (`formulaPrimerMarkup`,
  `formulaLearningSequence`, `formulaNotationMarkup`, `formulaMarkup`) in beiden Sprachen —
  5179 und 4887 Zeichen, 4 Sektionen, 10 Variablenzeilen, 1 Display-Box, kein `undefined`, kein
  `NaN`, kein uninterpoliertes Template, kein `[object Object]`, Tags ausbalanciert. Dazu deckt die
  volle Suite die Karte über `accordion route`, `formula field fallthrough`, `card numerals`,
  `card comma lists`, `copy latex` und `expr markup safety` ab.
- Folgeanpassungen: README 93 Formeln, Cache v119 (sw.js zweimal, index.html, README),
  Akkordeon-Kommentar auf 93/294/297 fortgeschrieben (der Guard rechnet diese Zahlen nach).

## Offen / nächste Hebel

1. **Derselbe Griff für die übrigen gedruckten Trace-Körper:** L01 `why_this_course_exists`,
   L02 `tensors_basics`, L08 `torch_distributed`, L12 `how_to_think_about_evaluation`,
   L13 `framework`, L14 `kenlm_main`. L10 und L17 sind geprüft und abgedeckt. Die **nicht**
   gedruckten Abschnittskörper sind aus den PDFs nicht prüfbar — dort endet dieser Hebel.
2. **Browsertest v139/v140/v141** steht weiter aus (braucht eine interaktive Session).
3. L17s k3-KL-Schätzer als bewusst offener, rein fachlicher Kandidat.
4. Unverändert offen: allgemeiner Guard für Lab-Startzustände; die Notations-Klasse (34 Strings)
   als Nutzerentscheidung; Korpus-Detektor auf Konzept- und Lecture-Seiten.
