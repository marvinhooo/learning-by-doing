# Deep Review 2026-11-12 — die Zusicherung, die an ihren Seeds haengt

Geplanter Lauf, Zaehler 49 -> 50. Gebaut auf dem Kettenkopf v170 (`ce70024`) im zugewiesenen
Worktree `dazzling-banach-a1b04c`, per `git merge --ff-only` von v136 aufgeholt (34 Versionen).
`claude/deep-review-v171` stand bereits auf der v170-SHA, sein Scratchpad-Worktree war sauber und
ohne Report — ein abgebrochener Lauf vom 11.11. ohne Arbeit, nichts zu bergen. Ahnenpruefung ueber
alle `refs/heads` und `refs/remotes`: keine Spitze ausserhalb des Kopfs. Keine laufende
Codex-Session; die bekannten uncommitteten Altstaende sind unberuehrt.

## 1. Der notierte Hebel — nachgemessen, bevor gebaut wurde

v170 nannte Lecture 14s `assert abs(estimated_jaccard - jaccard) < 0.01` als einzige `assert`-Zeile
der neun Traces mit einer **Toleranzkonstante** — eine Aussage ueber einen Schaetzfehler statt ueber
einen Wert. Gegen den Kopf:

| Pruefung | Befund |
|---|---|
| `estimated_jaccard` in `index.html` / `i18n-en.js` | 0 / 0 |
| Standardfehler der MinHash-Schaetzung, irgendwo | nirgends |
| MinHash-Karte | „sehr verrauscht", rechnet 80/100 = 0,8 **ohne Streuung** |
| Lab `lsh-bands` | „nur MinHash ist eine Schaetzung" — rechnet nur die Bandkurve |
| A4 `minhash_deduplication` | verlangt „compute the true ngram Jaccard similarity" — **warum, rechnete die App nie** |

Die Signatur aus `cs336-inverted-question-gaps`: eine qualitative Aussage („verrauscht") ohne Zahl.

## 2. Der Befund

Die Zeile prueft an A = {1,2,3,4}, B = {1,2,3,5}, J = 3/5, ueber n = 100 Seeds.

- Die Treffer sind **Bin(100, 3/5)**, der Standardfehler ist **0,0490**, die Toleranz also nur
  **0,2041 Standardfehler** breit.
- Bei k = 100 ist 0,01 **genau die Aufloesung 1/k**. Von 101 moeglichen Trefferzahlen besteht nur
  **X = 60**. Bei zufaelligen Seeds: **P = C(100,60)·0,6⁶⁰·0,4⁴⁰ = 8,1219 %**.
- Die Lecture besteht, weil ihre Seeds 0..99 genau 60 Treffer geben. **Die naechsten neun
  Hunderterbloecke geben 57, 64, 64, 53, 62, 67, 58, 58, 57 — keiner besteht.**
- k = 1.000: 19 zulaessige Zahlen, P = 46,0249 %. Lee+ 2021s k = 9.000 (derselbe Trace, Zeile 644):
  94,5869 %. Normalnaeherung fuer 95 %: k ≈ 9.220; exakt pendelt P wegen des Gitters bis k = 9.300.
- **Die A4-Seite:** auf der Uebereinstimmungsrate statt auf dem wahren Jaccard entschieden, bei
  k = 100 und τ = 0,8: J = 0,75 wird in **9,9530 %** als Duplikat durchgelassen, J = 0,85 in
  **10,6544 %** verpasst. Bei k = 1.000 nur noch 0,0080 % fuer J = 0,75. Darum verlangt das Handout
  das wahre Jaccard.

**Extern verifiziert:** MurmurHash3 x86_32 in Python und zweimal in JS (verschiedene Stile) gegen
13 veroeffentlichte Vektoren (SMHasher-Liste, plus `mmh3.hash("foo")` = −156908512 und
`mmh3.hash("foo", 42)` = −1322301282 aus der mmh3-Dokumentation). Damit ist die Lecture-Zeile mit
ihrer eigenen Hashfunktion nachgerechnet: **Seeds 0..99 geben genau 60.** Ueber eine Million Seeds
halten 840 von 10.000 Bloecken (8,40 % gegen exakt 8,12 %), die Rate ist 0,599171.

**Ein Befund, den erst der Mutationstest zeigte:** `<` → `<=` ist in Gleitkomma aequivalent, weil
0,59 − 0,6 und 0,61 − 0,6 den Betrag **0,010000000000000009** haben. Das strikte < ist nicht der
Grund, warum 59 und 61 durchfallen; exakt gerechnet liesse ≤ sie zu (24,0345 %). Steht jetzt in der
Karte und ist vom Guard ueber den ganzen Bereich bewiesen.

## 3. Umsetzung

- **Formelkarte `minhash-error`** (DE/EN, Antwortschluessel, `l14`/`a4`), kuratiert in Lecture 14
  und im Concept `dedup` jeweils nach `minhash`. 117 -> 118 Formeln. Kurzcheck: was prueft ein
  gruener eigener Test mit dieser Toleranz, und warum hilft 0,02 kaum (24,0345 % gegen 99,7100 % bei
  drei Standardfehlern)?
- **Lab `lsh-bands`, Modus C „Wie genau die Schaetzung ist"**: Regler k (4 · A4s Beispiel, 12 ·
  Lecture 14s Bandbeispiel, 100 · die Zusicherung, 1.000, 9.000 · Lee+ 2021), Seed-Block (0..900),
  τ; 150 Zustaende. MurmurHash3 laeuft live, eine Million Seeds einmal je Sitzung (~40 ms).
- **`lsh-bands` in die Render-Sweep**: 19 -> 20 Labs, 98.329 Zustaende. Stage-Funktionen nehmen ein
  Binding, Ausblenden ueber `.hidden`.

## 4. Zweiter Befund: v170s offene Messfrage beantwortet

v170 fragte, ob weitere Labs ausserhalb der Sweep dasselbe i18n-Problem tragen wie
`pytorch-debugger`. Gemessen ueber alle Datenkonstanten, deren Eigenschaften ein Renderer als *Wert*
an `tr()`/`localizedUi()` gibt, durch den echten Uebersetzer: **11 deutsche Strings erreichten einen
englischen Bildschirm** — sechs `<option>`-Labels (`MBD_RULES`, `PS_BREAKS`, `SE_PROBES` ×2,
`SE_TUNING` ×2) und fuenf Notizen des Decay-Horizont-Labs (`DH_HORIZONS`). Keine der bestehenden
Sweeps konnte sie sehen: die Panel-Sweep ersetzt `${...}` durch Leerzeichen, die Render-Sweep kennt
diese Labs nicht. Alle 11 sind uebersetzt, und der neue Block `data value i18n` haelt **703** solche
Werte ueber 34 Eigenschaftsnamen fuer alle Labs, nicht nur die der Sweep. **Nicht behoben, nur
gemeldet:** `FC_PUBLISHED` (zwei Notizen zu RefinedWeb und DCLM) wird nirgends gelesen — tote Daten.

## 5. Verifikation

- Volle Suite gruen (siehe `activity.md`); neue Bloecke `card minhash error` (6.361 Pruefungen) und
  `data value i18n`.
- Mutationstest `card minhash error`: 62 Mutationen, 57 gefangen, 3 Kontrollen gruen,
  2 aequivalent (beide begruendet), 0 entkommen. `data value i18n`: 5 von 5 gefangen, Kontrolle
  gruen; ein Entkommer (eine Konstante aus dem Scan genommen) wurde vorher durch eine Pin-Pruefung
  geschlossen.
- **Kein Browsertest** (unbeaufsichtigt gesperrt). Ersatz: headless Render aller Zustaende in DE
  und EN.

## 6. Offen

- Push nach `origin/main` (steht auf v136, jetzt 35 Versionen zurueck) — Entscheidung des Menschen.
- Browsertest des neuen Modus (360 px, DE/EN): erster Punkt des naechsten beaufsichtigten Laufs.
- `FC_PUBLISHED` ist tote Daten — loeschen oder verdrahten ist eine Produktentscheidung.
- Naechster pruefbarer Hebel: die Assert-Achse ist erschoepft. Kandidat fuer den naechsten Lauf ist
  dieselbe Frage auf der Achse der **Inline-Rechnungen ohne Assert**: Trace-Zeilen mit
  `# @inspect`, deren Wert die PDF nicht druckt (z. B. Lecture 14s `prob_collision` fuer b = 5,
  r = 10 und die drei `probs`-Tabellen) — die App rechnet sie in `lsh-bands`, aber ob andere
  Lectures solche ungedruckten Inspektionswerte haben, ist nicht gemessen.
