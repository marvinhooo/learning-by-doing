# Deep Review v195 — 2026-12-11

**Die kausale Maske, die doch nicht kausal war.** Zwei Teile: (1) die uncommittete Nutzerarbeit vom
10.12. (Shortcut, Umbenennung „Regulärer Pfad“) in die Kette geborgen, (2) ein inhaltlicher Fehler im
A1-Lab `causal-invariance` korrigiert, den der eigene Guard zertifiziert hatte.

Kettenkopf vorher: **v194** (`ca119ed`, `claude/infallible-kilby-9ee553`). Der zugewiesene Worktree
`eloquent-jennings-fb194b` stand auf v136 (`781cdad`, Vorfahre), per `git merge --ff-only` nachgezogen,
gebaut auf Branch `claude/deep-review-v195`. Ahnenprüfung über `refs/heads` und `refs/remotes` vor dem
Lauf: nichts außerhalb von v194.

---

## 1. Bergung: der Shortcut lag neben der Kette

`git status` über alle Worktrees fand im Worktree `learning-platform-80-20-cbec17` acht geänderte
Dateien (mtime 2026-12-10 16:28) — die interaktive Sitzung vom 10.12. hatte den Shortcut gebaut, zweimal
reviewt, die Suite grün gefahren und den eigenen `activity.md`-Eintrag mit „noch nicht committet“ und
der Anweisung „beim Zusammenführen mit v194 Cache auf ≥ v171“ geschlossen. Beide Linien gingen von v193
(`c52fd08`) aus.

- Übernommen per `git -C <worktree> diff c52fd08` und `git apply -3` auf v194. Der fremde Worktree bleibt
  unberührt (seine Änderungen stehen dort weiter uncommittet; ein späterer Commit dort würde mit der
  Kette identisch verschmelzen, bis auf die Cache-Zeilen).
- Vier Konflikte: Cache-Version in README, `index.html`, `sw.js` (v169 gegen v170 → **v171**) und die zwei
  ans Ende von `check-i18n.mjs` angehängten Guard-Blöcke (beide behalten, Klammer dazwischen).
- Volle Suite grün, **150 Blöcke, 9:20 min**; sofort committet (`8fc165f`).

Den Shortcut-Inhalt habe ich dabei gegengerechnet (Llama-3-70B-Konfiguration, alle Zahlen der vier
Lösungsskizzen von Hand nachgerechnet: 70,55 Mrd. Parameter, 320 KiB KV je Token, B ≈ 295 und ≈ 105,
273 Tage, 30,9 GB je GPU in Variante B, 16,9 ms TPOT, 0,30 s TTFT, 6,0 · 10¹⁵ FLOPs mit knapp einem
Viertel Attention bei 32k). Kein Fehler gefunden.

## 2. Befund: „nach Softmax maskiert“ ist nicht kausal

Das Lab `causal-invariance` (A1, regulärer Pfad Station `a1-blocks`, Shortcut-Etappe 1) war gebaut auf
dem Satz: Der Test, den A1s Mission nennt („eine Änderung an einem zukünftigen Token darf frühere Logits
nicht verändern“), finde zwei der vier Fehlerbilder nicht; „nach Softmax maskiert“ sei „vollkommen
kausal“, nur die Zeilensumme sehe es. Kurzcheck-Frage 1 verlangte diese Begründung, und der Guard
prüfte ausdrücklich `"masked after softmax" must pass invariance and fail only the row sum`.

Das gilt nur im Spielzeugmodell des Labs: **Q und K hingen allein an der Position**, die Values waren
One-Hot der Tokens. Die Sonde änderte also nur den Value. In jeder echten Attention hängt der Key am
Token, und unter „erst softmax über alle Spalten, dann die verbotenen auf null“ ist der Nenner jeder
Zeile i eine Summe über **alle** Spalten — auch über j = p. Ändert sich das Token an p, ändert sich
s_ip, der Nenner, und damit jede Ausgabe i < p. Nachgerechnet zuerst an einer unabhängigen
Ein-Kopf-Attention mit Q, K, V aus Token-Embeddings (|Δ| 9,6e-3 bis 6,7e-2 bei p = 1 … 5), dann am Lab
selbst: an jeder Länge, jeder Sondenposition und beiden Tiefen schlägt der Test an (2,284e-3 bis
6,92e-2). Die Zukunft sickert über **eine Zahl je Zeile** ein, den Nenner — klein, aber keine Null.

Warum es niemand sah: der Guard prüfte die Verdikte gegen eine Referenz, die dasselbe Spielzeugmodell
benutzte. Die Grenze des Modells stand nirgends, also wurde sie zur Aussage über den Test.

## 3. Korrektur

Nicht die Zahl ersetzt, sondern die Verwechslung sichtbar gemacht:

- **Regler „Was die Sonde ändert“**: *das Token* (Query, Key und Value an p; Standard, so wie die
  Mission den Test formuliert) oder *nur den Value* (die Abkürzung eines Unit-Tests, der
  `scaled_dot_product_attention` mit festen Q und K aufruft). Ein geändertes Token bekommt ein eigenes
  Q/K-Paar aus einem zweiten Generator; die Spielsequenz behält ihre Vektoren, also bleiben Modus B und
  alle Value-Sonden-Zahlen bitgenau gleich.
- **Tabelle „Drei Lesarten desselben Tests“**: wörtlich findet der Test alle drei Fehler, die ein Urteil
  zulassen (das vierte liefert NaN, das meldet die Endlichkeitsprüfung). Jede Verkürzung verliert einen
  anderen: die Value-Sonde „nach Softmax maskiert“, die enge Tiefe p − 1 ab p = 2 die vergessene
  Diagonale mit −1e9. Daneben der Ausschlag: 1,58e-2 gegen 4,51e-1 beim umgedrehten Dreieck (T = 6,
  p = 5, Faktor 28,6) — eine Toleranz muss am kleineren gemessen werden.
- Kurzcheck-Frage 1 neu („Bei welcher Sonde besteht …?“, richtig: nur bei der Value-Sonde), Karte,
  Variantennotiz, Erfolgs- und Hinweistext in DE und EN. Der Ehrlichkeitskasten nennt die frühere
  Fassung und ihren Fehler — wer das Lab schon gemacht hat, soll die alte Regel nicht behalten.
- Nebenbefund: „Zwischen 0 und der kleinsten echten Verletzung liegen mehr als acht Größenordnungen“
  wurde falsch, sobald das Nenner-Leck mitzählt (2,284e-3 gegen 1e-9: sechs Dekaden). Jetzt „zwischen der
  Schwelle und …“ und „mehr als sechs“, an die Messung gebunden.
- **Shortcut-Etappe 1**, fünfte Zeile der Lösungsskizze: Der Äquivalenztest (Prefill + Decode = voller
  Forward) prüft, dass zwei Wege dasselbe rechnen, nicht, dass es stimmt. Ein gemeinsamer Fehler — die
  vergessene Skalierung mit √d_head — bleibt unsichtbar; also einmal gegen
  `F.scaled_dot_product_attention` mit `is_causal=True` halten. Dieselbe Lehre wie oben, andere Stelle.

## 4. Prüfung

- Guard `causal-invariance` (9.925 Werte): Verdikte je Sondenart; zweiter Rechenweg für beide Sonden
  (Scores als Skalarprodukte aus der Key-Tabelle, Softmax und Masse neu getippt, |Δ| bis 1e-12);
  Strukturprüfung „die Token-Sonde bewegt Query und Key an p und sonst nichts“; die drei Lesarten Zelle
  für Zelle; Rücklesen der Tabelle und der sondenabhängigen Spalte vom Bildschirm; Antwortschlüssel aus
  der gemessenen Menge der Lesarten; Dekaden-Prosa an die Marge gebunden; Kartenzahlen an ihre Phrase
  gebunden statt ans Wort (das alte `includes("drei")` war blind, „drei“ steht zweimal); der alte Satz
  verboten außer im qualifizierten Geschichtssatz. Render-Sweep: neuer Regler, vier neue Anker.
- **Mutationstest: 32 Mutanten, 32 gefangen, 0 entkommen, 0 inert**, Kontrolle vor und nach grün.
  Schlankfassung = Setup + Helfer + Block + Render-Sweep nur dieses Labs, in einer Kopie im Scratchpad
  (so lief die volle Suite parallel im Worktree). Darunter sechs Mutationen am Guard-Modell selbst.
- **Kein Browsertest** (geplanter Lauf, `preview_start` gesperrt). Ersatz: 1.680 headless Renders
  (840 Zustände × DE/EN), 153.160 Datenzellen gelesen, 0 Probleme; der Scanner schlägt nachweislich an,
  wenn eine Übersetzung fehlt.
- **Volle Suite auf dem Endstand grün: 150 Blöcke, exit 0, 9:14 min.**

## 5. Nächste Hebel

1. **Browsertest nachholen** (DE/EN, 360 px, Lab `causal-invariance` mit beiden Sonden; Shortcut-Seite).
2. **Lab „KV-Cache: welcher Test welchen Fehler findet“** für Shortcut-Etappe 1 — entworfen, nicht
   gebaut: fünf Fehler (RoPE-Position 0 im Decode, Maske nach Softmax, fehlende Skalierung,
   GQA-Zuordnung `repeat` statt `repeat_interleave`, Erweitern vor dem Cachen) gegen Shape-Assert,
   Äquivalenztest und Referenztest. Jede Prüfung ist für einen anderen Fehler blind; die GQA-Zuordnung
   ist bei H_kv = 1 und H_kv = H unsichtbar (h mod H_kv = h div (H/H_kv)), und „Maske nach Softmax“
   besteht den Äquivalenztest, wenn nur die Decode-Zeilen verglichen werden und k = 1 ist. Präfix `kve`
   noch frei prüfen.
3. Aus v194 offen: Lab zu `eval-metric-floor`, Lab zu `activation-parallel-floor`, `moe-capacity`
   zitiert L4 S. 34, wo „capacity“ nur Grafikbeschriftung ist.
4. Die anderen „welcher Test findet was“-Labs auf dieselbe Frage prüfen: Hat das Spielzeugmodell die
   Abhängigkeit, über die der Fehler leckt? (`target-shift`, `init-scale`, `decode-sampling`).
