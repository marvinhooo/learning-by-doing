# Deep Review 2026-11-22 — v180: MiniCPMs Formtabelle und wie weit „~5x“ reicht

Geplanter Lauf. Gebaut im zugewiesenen Worktree `laughing-hertz-a06c05`, nachdem er per
`git merge --ff-only` auf den Kettenkopf v179 (`8e7968f`, Branch `claude/ecstatic-murdock-307ba7`)
gezogen war. Ahnenpruefung ueber alle `refs/heads` und `refs/remotes`: keine Spitze ausserhalb.
Die juengsten Worktrees (`ecstatic-murdock`, `amazing-swirles`) sind sauber, es lag keine
uncommittete Arbeit herum. Keine laufende Codex-Session.

## Der Kandidat, den v179 notiert hatte

„Lecture 11, MiniCPM-Folie: *the gap between the largest model here and the actual model they train
is ~5x* — 0 Treffer in der App. Vor dem Bauen nachmessen, ob die Modellgroessen in der PDF stehen."

Nachgemessen: sie stehen drin, aber **als Bild**. `pdftotext` liefert von Folie 13 nur die beiden
Saetze; die Tabelle (Name, N (B), d_m, d_ff, d_h, n_h, L fuer sieben Suchmodelle von 9M bis 0.5B)
ist nur in der gerenderten Seite lesbar. Folie 11 nennt die Ziellaeufe: „High performance 1-2.5 B
parameter models". Gegen den Kopf stand weder die Tabelle noch eine daraus abgeleitete Zahl in der
App (`3360`, `0,0896`, `1,4454`, `2,0653`: je 0 Treffer). Der Hebel war echt.

## Was die Folie sagt und was die Tabelle selbst sagt

| Frage | Antwort |
|---|---|
| Woraus folgt die Spalte N? | **N = L·(4d² + 3·d·d_ff) = 11,5·L·d²** (d_ff = 2,5·d): trifft alle sieben gedruckten Zeilen auf drei Stellen (0,4985 → 0,499 usw.). **A3s 12·L·d² trifft keine** (+4,35 %), ein FFN mit zwei Matrizen (9·L·d², −21,74 %) auch keine. Die Tabelle beweist also selbst, dass das FFN gated ist. |
| Was haelt die Tabelle fest? | d_h = 64 (n_h = d/64) und d_ff/d = 2,5. **Nicht** das Seitenverhaeltnis: d/L wandert von 40 auf 56, um 40 % — „fix the aspect ratio" heisst „in einem schmalen Band". |
| Wie weit ist „~5x"? | 2,5/0,499 = **5,01** (0,6998 Dekaden) — gezaehlt in N und vom groessten Suchmodell aus. |
| Und fuer eine Gerade ueber die sieben Groessen? | Sie dreht sich um den Log-Schwerpunkt **N̄ = 0,0896 Mrd.**; von dort sind es **27,89× = 1,4454 Dekaden**, **2,0653-mal** so viele. Mit genau diesen Dekaden wird ein Steigungsfehler multipliziert. |
| In Compute? | Bei festem D/N ist C ∝ N²: **25,10×** (1,3997 Dekaden). |
| Was heisst das fuer A3? | A3 setzt die Suche auf 25 % der FLOPs des Ziellaufs (S. 1). Bei a = 1/2 entspricht MiniCPMs Luecke einem groessten Suchlauf mit 3,98 % des Ziellaufs = **15,94 % des Suchbudgets**; die Luecke zum 1-Mrd.-Lauf (2,00×) einem einzigen Lauf mit **99,60 %** des Suchbudgets. |

## Was gebaut ist

1. **Formelkarte `minicpm-shape-gap`** (DE/EN, Quellen L11 S. 11, 13–14 · A3 S. 1, 8) in der vollen
   Reihenfolge der Leitplanken: Problem, Namen (inkl. N_T, N_max, N̄, Λ), Zahlenfall (die groesste und
   die kleinste Zeile ausgezaehlt, Luecke, Schwerpunkt, Compute, A3-Uebertrag), allgemeine Formel,
   Intuition, drei Fallstricke, Selbstcheck, Antwortschluessel. Kuratiert in Lecture 11 direkt nach
   `depth-residual-scaling` (die andere MiniCPM-Folie) und im Concept `scaling-optima` nach
   `mup-transfer`. Lecture 11 erreicht jetzt auch das Lab `target-config`.
2. **Lab `target-config`, Modus D „Lecture 11s MiniCPM-Tabelle und ihre ~5x"** mit zwei Auswahlfeldern:
   wie weit das Suchgitter reicht (alle sieben Zeilen bis hinunter zu den kleinsten zwei) und welcher
   Ziellauf (2,5 oder 1 Mrd.). Gezeigt werden die ganze Tabelle nachgezaehlt (gedruckt, eigene
   Zaehlung, A3s Zaehlung, d/L, im Gitter ja/nein), die groesste Zeile im Gitter Matrix fuer Matrix,
   die Luecke vom Rand gegen den Hebelarm vom Schwerpunkt, die Compute-Luecke, der Anteil am
   A3-Suchbudget, und drei Urteile (was die Tabelle festhaelt, wie weit ~5x ist, was der Modus nicht
   behauptet).

## Pruefung

- **Neuer Guard-Block `card minicpm shape gap`** (136 → 137 Bloecke): Folie 13 als externe Konstante
  getippt; die Tabelle prueft sich selbst (nur 11,5·L·d² rundet auf jede gedruckte Zeile, 12·L·d² und
  9·L·d² auf keine, die Norm-Gains aendern keine Stelle); der Schwerpunkt auf einem zweiten Weg (k-te
  Wurzel des Produkts statt Mittel der Logarithmen) gegen das Lab fuer alle 12 Zustaende; alle 12
  Zustaende in DE und EN gerendert und Zelle fuer Zelle zurueckgelesen; die Options-Beschriftungen
  mit Zahl, Zeilenzahl und Richtung in beiden Sprachen; das Panel; die Traegheit in beide Richtungen
  (alte Modi gegen die neuen Felder, Modus D gegen jedes alte Feld); jede Karten- und Satzzahl
  abgeleitet und gezaehlt; Ausschluss-Sweep; acht Fixtures und Kontrolle.
- Render-Sweep: `target-config` um Modus D erweitert, ohne das Produkt zu vervielfachen
  (`tcOld`/`tcNew`: in Modus D stehen die alten Regler auf ihren Startwerten, ausserhalb die neuen),
  vier neue Anker.
- **Mutationstest: 66 Mutationen, 63 vom neuen Block gefangen, 0 anderswo, 0 entkommen, 0 inert,
  3 gruene Kontrollen** (vor und nach gruen), jede mit der echten Meldung des Blocks belegt. Zwei
  Werkzeug-Lehren: eine scheinbar inerte Mutation war ein mehrdeutiger Anker (derselbe Satzteil steht
  im Urteil und im Fallstrick), und die Fang-Erkennung muss auf `^Error: card minicpm shape gap:`
  pruefen — Node druckt bei jedem Wurf die werfende Quellzeile mit, und die enthaelt den Blocknamen
  immer, auch bei einem `ReferenceError`.
- Erster Volllauf rot an `card numerals` (deutsche `aliases` mit „2.5“ und „11.5“), behoben.
- **Volle Suite gruen: 137 Bloecke, exit 0**; render coverage 118.279 Zustaende (genau +12).
- Commits: `22fcbc3` (feat), danach dieser docs-Commit.

## Was das fuer dich als Lernenden heisst

- Wenn du Lecture 11 liest: rechne die Spalte N der MiniCPM-Tabelle einmal selbst nach (Modus D zeigt
  jeden Schritt). Das ist genau die Fertigkeit, die A3 §3.3 am Ende verlangt — eine Form aus einer
  Parameterzahl machen und zurueck —, und du siehst nebenbei, dass A3s 12·n_layer·d_model² eine
  Konvention fuer d_ff = 8/3·d ist, kein Naturgesetz.
- Fuer deinen eigenen A3-Versuchsplan: die Frage „wie weit extrapoliere ich?“ misst man vom
  Schwerpunkt deiner Suchlaeufe, nicht von deinem groessten Lauf. Modus D zeigt, wie stark der
  Unterschied ist, und `run-plan` rechnet dieselbe Logik fuer A3s Budget durch.

## Naechste Kandidaten (ungeprueft, je 0 Treffer in der App)

- Lecture 11s Token-je-Parameter-Verhaeltnisse: MiniCPM 192 (S. 24), LLaMA 3 „39-1“ (S. 33), Hunyuan
  „96-1“ je aktivem Parameter (S. 34), gegen Chinchillas 20 — und was jedes fuer A3s 48-Stunden-Lauf
  bedeutet (N = √(C/6r)). Vorher pruefen, ob das mehr ist als eine Referenztabelle; v168 hat Lecture 3s
  Vokabulargroessen genau daran verworfen.
- DeepSeeks „near optimal (within 0.25% of min)“ (S. 29) als Toleranzfrage.

## Offen

- **Kein Browsertest** (unbeaufsichtigt gesperrt); Ersatz headless: alle 12 Zustaende in beiden
  Sprachen gerendert und zurueckgelesen, Deutsch-Scan des englischen Bildschirms, Modus D bei
  m500/t25 (DE) und m30/t10 (EN) zusaetzlich als Text gelesen.
- Push nach `origin/main` bleibt Entscheidung des Menschen.
