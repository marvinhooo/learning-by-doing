# Deep Review 2026-11-19 — v177: zwei Nenner, zwei Indizes

Branch `claude/deep-review-v177`, gebaut auf dem Kettenkopf v176 (`1cbf0d6`) per
`git worktree add -b` im Scratchpad. Der zugewiesene Worktree stand auf v136 plus
Leseposition-Sync (`781cdad`), also 40 Commits hinter dem Kopf. Ahnenpruefung ueber alle
`refs/heads` und `refs/remotes`: **keine Spitze ausserhalb von `1cbf0d6`**. Keine laufende
Codex-Session (Haupt-Checkout seit dem 6. Oktober unberuehrt, seine uncommittete Arbeit
unangetastet).

## Der Kandidat, den v176 notiert hatte

v176 nannte als naechsten gemessenen Kandidaten „L17 Zeile 555 (Std-Normalisierung als
Laengenbias bezeichnet)". Die Zeile lautet im Trace von Lecture 17, Seite 11, direkt unter dem
Lauf mit `deltas_mode = "normalized_rewards"`:

> There is not much difference here, and indeed, variants like Dr. GRPO do not perform this
> normalization to avoid length bias (not an issue here since all responses have the same length.
> [Liu+ 2025]

A5s Gleichung (27) (§4.1.7, S. 12) druckt beide Faktoren in einer Zeile, und **ihre Indizes
entscheiden die Sache**: `std_i` traegt nur den Prompt-Index und ist fuer alle G Antworten einer
Gruppe dieselbe Zahl; `len(y^(i,j))` traegt zusaetzlich den Antwort-Index und ist *innerhalb* einer
Gruppe verschieden. Zeile 555 begruendet also eine Aenderung am Faktor mit Index i mit dem Bias
des Faktors mit Index j.

Benotet wird beides getrennt: `think_about_length_normalization` (1 Punkt, S. 27) und
`think_about_advantage_normalization` (2 Punkte, S. 29), zusammen **3 Punkte reiner
Diskussionsabgabe**, und beide fragen ausdruecklich nach „specific settings or examples where one
approach seems better".

## Der gemessene Befund in der App

- **Das Lab `advantage-normalizers` rechnete nur eine der beiden Spalten.** `advSeqWeights`
  liefert das **Gesamtgewicht** einer Antwort (`A·L/Z` bei „constant", `A/G` bei „sequence");
  das Gewicht **je Token** existierte nicht. Darunter druckte das Lab das Versprechen
  „Mit dem festen Z bleibt die Tokenzahl im Gesamtgewicht stehen, mit dem Sequenzmittel kuerzt sie
  sich exakt weg. **Das ist der ganze Inhalt von think_about_length_normalization.**" — obwohl
  A5 §4.1.7 die andere Spalte selbst ausschreibt: „tokens in longer sequences are downweighted
  relative to tokens in shorter sequences".
- **Kein Satz der App brachte die Laenge mit dem Vorzeichen des Advantage zusammen.** Ein Scan
  ueber alle Stringliterale von 40 bis 2600 Zeichen in beiden Dateien fand **18 Strings**, die
  zugleich ein Normalisierungswort (`loss_normalization`, Sequenzmittel, Gesamtgewicht,
  Tokengewicht) und ein Vorzeichenwort tragen; **keiner von ihnen koppelt die Antwortlaenge mit dem
  Vorzeichen des Advantage** — sie handeln von Pruning, Gradient Accumulation, FLOPs oder
  Perplexity. Die einzige Stelle, die die Laengengewichtung ueberhaupt nennt
  (`grpo`s misconception), tut es ohne Vorzeichen und ohne Zahl. Ohne das Vorzeichen ist aber
  „ein Token in einer langen Antwort wiegt weniger" symmetrisch und harmlos.
- **Die MaxRL-Begriffserklaerung trug denselben Irrtum wie Zeile 555, und widersprach sich selbst
  zwei Saetze spaeter.** Deutsch: „kombiniert, **um Laengenverzerrungen zu minimieren**. Beispiel:
  MaxRL gewichtet schwierige Aufgaben staerker …"; englisch „**to prevent length skew**". Der
  mittlere Normalisierer ist die Schwierigkeitsachse — das Lab selbst sagt „Nur die Division durch
  mu gewichtet wirklich nach Schwierigkeit".
- **Zwei weitere Prosastellen lumpten die beiden Bias zusammen:** `grpo-variants.pitfalls[0]`
  („aendern gezielt die Gewichtung von Schwierigkeit und Antwortlaenge") und `grpo.details[1]`
  („koennen Prompt- und Laengenbias veraendern"), beide ohne Zuordnung Knopf → Index.
- **Null Treffer** fuer jede Zahl der Sache: `1,511858`, `3,023716`, `4/√7`, `Schwierigkeitsbias`,
  `question-level`, `zwei Bias`.

## Die Rechnung

**Die Laengenspalte, an A5s eigenen Defaults** (ein Prompt, G = 8, binaerer Reward, Dr. GRPO ohne
Std-Division, `sampling_max_tokens` = 512, Z = 1·8·512 = 4096, Laengen 128 und 512 im Wechsel,
zwei richtige Antworten, also mu = 0,25 und A = 3/4 beziehungsweise −1/4):

| | Tokengewicht 128 | Tokengewicht 512 | Gesamt 128 | Gesamt 512 |
|---|---|---|---|---|
| „sequence", richtig | 3/4096 = 0,000732421875 | 3/16384 = 0,00018310546875 | 3/32 = 0,09375 | 3/32 = 0,09375 |
| „sequence", falsch | −1/4096 = −0,000244140625 | −1/16384 = −0,00006103515625 | −1/32 = −0,03125 | −1/32 = −0,03125 |
| „constant", richtig | 3/16384 = 0,00018310546875 | 3/16384 = 0,00018310546875 | 3/128 = 0,0234375 | 3/32 = 0,09375 |
| „constant", falsch | −1/16384 = −0,00006103515625 | −1/16384 = −0,00006103515625 | −1/128 = −0,0078125 | −1/32 = −0,03125 |

- **Keine der beiden Normalisierungen ist laengenfrei.** Jede macht genau *eine* Spalte flach, und
  das Verhaeltnis in der jeweils anderen ist immer 4 = 512/128. Gesamtgewicht ist Tokengewicht mal
  Laenge; eine Normalisierung, die beide Spalten flach macht, kann es nicht geben.
- **Die Identitaet am Deckel.** Auf einer Antwort mit L = L_max liefern beide Zahl fuer Zahl
  dasselbe. Deshalb steht `3/16384` im Beispiel zweimal — und das Beispiel schreibt die Koinzidenz
  selbst aus: „**constant" ist „sequence", bei dem jede Antwort gezaehlt wird, als haette sie
  L_max Token**.
- **Erst das Vorzeichen macht daraus einen Anreiz.** Eine falsche Antwort von 128 auf 512 Token zu
  verlaengern laesst bei „sequence" die Gesamtstrafe unveraendert und teilt die Strafe je Token
  durch genau 4; bei „constant" bleibt die Strafe je Token dieselbe und die Gesamtstrafe
  vervierfacht sich. Gespiegelt fuer richtige Antworten. Also: **„sequence" bevorzugt
  kurz-und-richtig sowie lang-und-falsch, „constant" lang-und-richtig sowie kurz-und-falsch.**
  Dr. GRPOs fester Nenner **nimmt die Laengenpraeferenz nicht weg, er dreht ihr Vorzeichen** in die
  gewollte Richtung — der Preis sind lange Antworten, die einen Schritt dominieren koennen, und
  eine von Schritt zu Schritt wechselnde Zahl beitragender Token. A5s Default ist uebrigens
  „sequence".

**Die Schwierigkeitsspalte, zum Vergleich.** Mit `torch.std` (Nenner G−1) und binaerem Reward ist
der Faktor je Prompt 1/√(K(G−K)/(G(G−1))): bei K = 4 ist std = 0,534522 und der Faktor 1,870829;
bei K = 3 oder 5 1,932184; bei K = 2 oder 6 2,160247; bei K = 1 oder 7 2,828427; bei K = 0 oder 8
schweigt die Gruppe. Symmetrisch in K und G−K, also eine Gewichtung nach **Unsicherheit** und nicht
nach Schwierigkeit, und die ganze Spanne ist 2,828427/1,870829 = **4/√7 = 1,511858**.

**Die Pointe in Zahlen: die groessere Spanne gehoert dem Faktor, den Zeile 555 nennt, die kleinere
dem, den sie aendert.** Der Laengenfaktor L_max/L_ij ist nur durch `sampling_max_tokens` = 512
gedeckelt; der Schwierigkeitsfaktor spannt bei G = 8 insgesamt 1,511858.

## Und Lecture 17s eigener Lauf kann keinen der beiden Bias zeigen

- **Die Laengenspalte ist im Leerlauf, strukturell.** `run_policy_gradient` setzt
  `prompt_length = response_length = prompts.shape[1]` = 3, und `compute_loss(mode = "naive")` ist
  `−einsum(...).mean()`, also eine Division durch die Konstante `batch·trial·pos` = 3·10·3 = 90.
  „sequence" und „constant" sind dort dieselbe Zahl: L_max/L_ij = 3/3 = **1 in allen
  100·10 = 1000 Schritten**. Der Klammerzusatz der Zeile sagt genau diese Haelfte selbst.
- **Die Schwierigkeitsspalte hat nichts zu gewichten.** `sort_inclusion_ordering_reward` liest den
  Prompt im Ordnungsterm **gar nicht** und im Inklusionsterm nur, wie viele seiner Token in der
  Antwort vorkommen. Enumeriert ueber alle 5³ = 125 Antworten teilen die drei Prompts
  `[1; 0; 2]`, `[3; 2; 4]` und `[1; 2; 3]` deshalb **eine einzige Rewardverteilung**:
  mu = 333/125 = 2,664 und Populations-Std √(9986/15625) = 0,799440. (Gegenrichtung geprueft: ein
  Prompt mit nur zwei verschiedenen Token hat eine andere Verteilung, die Aussage ist also nicht
  leer.) Was `normalized_rewards` dort zwischen den drei Prompts umgewichtet, ist das **Rauschen
  von std_i ueber zehn Rollouts** — und ein in jedem Schritt gleicher Faktor kuerzt sich unter
  Adam in m̂/√v̂ ganz heraus. „There is not much difference here" ist damit erklaert, ohne dass
  Laenge darin vorkommt.

## Was gebaut wurde

- **Neue Formelkarte `length-vs-difficulty-bias`** (DE/EN, Antwortschluessel, Quellen
  A5 S. 12, 27, 29 · L16 S. 35 · L17 S. 7, 9, 11). Kuratiert in der Lecture-16-Station (nach
  `group-mean-rescaling`), der Lecture-17-Station (nach `group-mean-variance`), im Concept
  `grpo-variants` (nach `pruning-denominator`) und im Schnellpfad-Schritt `a5-variants`.
  123 → **124 Formeln**. Akkordeon-Kommentar jetzt 124/384/118/142/388.
- **Lab `advantage-normalizers`: die zweite Spalte.** Neue Funktion `advTokenWeights`, eine neue
  Tabellenzeile „Gewicht je Token kurz/lang" je Variante, und im Laengenabschnitt zusaetzlich das
  Verhaeltnis der Tokengewichte sowie der Faktor L_max/L beider Antworten. Das Versprechen
  „der ganze Inhalt von think_about_length_normalization" ist korrigiert und nennt jetzt beide
  Spalten, das Vorzeichen und die Umkehrung.
- **Vier Prosastellen korrigiert** (je DE und EN): die MaxRL-Begriffserklaerung,
  `grpo-variants.pitfalls[0]`, `grpo.details[1]` — die letzten zwei ordnen jetzt jeden Knopf seinem
  Index zu.
- **Neuer Guard-Block `card length vs difficulty bias`** (133 → **134 Bloecke**). Der Referenzweg
  ist ein anderer als Karte und Lab: A5s zwei Aggregationsregeln werden als Summen ueber Token
  gebaut und das Gewicht eines einzelnen Tokens als **zentrale finite Differenz** dieser Summe in
  seiner Logwahrscheinlichkeit gemessen. Nichts darin schreibt 1/L, L/Z oder L_max/L hin.
  Gehalten werden: welche Spalte jede Regel flach macht **und dass die andere es nicht ist**, der
  Faktor L_max/L_ij in beiden Spalten, die Identitaet am Deckel **und ihr Ausbleiben daneben**
  (je Antwort in beide Richtungen), alle vier Vorzeichen-Praeferenzen aus der Messung statt aus der
  Prosa, die Std-Leiter durch `advSampleStd` des Labs mit Symmetrie, Monotonie und Spanne, die
  Spannenvergleich-Richtung der Pointe, Lecture 17s Verteilung per Enumeration mit Gegenbeispiel,
  jede Beispielzahl in beiden Sprachen in Reihenfolge mit **in der anderen Sprache gelesener
  Fundstellenzahl**, die bewusste Doppelnennung am Deckel samt ihrer Begruendung, der
  Antwortschluessel separat, die neun Rechenschritte samt ihrer gedruckten Nummern, die vier
  Paarungen und beide Indexnamen in der Prosa, die neue Lab-Spalte gerechnet und gerendert, das
  alte Versprechen als abwesend in beiden Dateien, die vier Prosakorrekturen mit ihrem alten
  Wortlaut als abwesend, und sechs Fixtures mit Kontrolle.
- **Mutationstest: 50 Mutationen, 47 gefangen, 0 entkommen, 0 inert, 3 gruene Kontrollen**,
  Kontrolle vor und nach dem Lauf gruen (Schlankfassung ~0,9 s je Lauf). Eine Mutation
  (`l16` aus `sources` gestrichen) wird zusaetzlich schon vom Prefix gefangen; dass die Pruefung
  dem neuen Block gehoert, ist mit einer **Umsortierung** von `sources` bewiesen, die der Prefix
  durchlaesst und der neue Block fangt.

### Die vier Blindstellen, die der erste Mutationslauf zeigte

1. **Die Schrittnummern waren keine Pruefung.** Die Reihenfolgepruefung las die
   Abschnittsueberschriften ohne ihre gedruckten Nummern `(1)` bis `(9)`; eine Umnummerierung war
   damit unsichtbar, obwohl der Leser die Nummern sieht. Jetzt stehen sie in der Liste.
2. **Lecture 17s Zahlen waren gerechnet und nie gelesen.** `0,799440` in einer Sprache zu aendern
   kam durch, weil der Block die Verteilung berechnete, aber nie in der Prosa nachschlug. Jetzt
   werden sie wie die Beispielzahlen gehalten, mit gegenseitig gelesener Fundstellenzahl.
3. **Ein Feldverbund macht eine Pruefung lax.** Die vier Vorzeichen-Paarungen wurden im
   *zusammengefuegten* Text aus Beispiel, Intuition und Antwort gesucht; eine im Beispiel
   verlorene Paarung stand noch im Antwortschluessel. Jetzt wird jedes Feld einzeln gehalten.
4. **Eine zweimal dastehende Konstante ist gegen Mutation blind — hier aus einem schaerferen
   Grund.** Das Beispiel schreibt die Spanne als Quotienten `2,828427/1,870829`, also stehen die
   zwei Randsprossen der Leiter **je zweimal**; eine davon zu aendern liess die andere stehen.
   Jetzt werden die Sprossen gezaehlt (Zahl aus der anderen Sprache) und der Quotient als Ganzes
   verlangt. Dieselbe Luecke traf den Antwortschluessel, der die vier Zellen der falschen Antworten
   wiederholt und zunaechst gar nicht gelesen wurde.

### Eine Mutation war inert, und ihr Grund ist gemessen

`advSampleStd` auf den Populationsnenner umzustellen kam durch Symmetrie, Monotonie **und**
Spanne — weil √(G/(G−1)) ein **gemeinsamer Faktor** ist und sich in jedem Verhaeltnis kuerzt. Die
Konvention ist nur an den **absoluten** Sprossen sichtbar, und die externe Quelle dafuer ist die
Karte selbst, die vier von ihnen druckt. Die Probe liest sie jetzt dort nach; die Mutation wird
gefangen.

## Verifikation

- **Volle Suite gruen: 134 Bloecke, exit 0**, 360 s (Kettenkopf 133, 360 s im Vergleichslauf auf derselben Maschine).
- **Unterwegs fing ein aelterer Block eine echte Asymmetrie.** `worked steps` zaehlt gerechnete
  Schritte als Relationszeichen in maximalen Mathe-Zeichenlaeufen und meldete **41 im deutschen
  Beispiel gegen 40 im englischen**: „bei K = 4 ist std = 0,534522" gegen „at K = 4 the std **is**
  0.534522" — eine Gleichung, die nur der deutsche Leser sieht. Englisch auf „the std = 0.534522"
  gezogen. Und der Renderer-Sweep meldete im ersten Lauf sofort, dass `advTokenWeights` in den
  **beiden** Namenslisten der Render-Harness fehlte.
- **Zwei weitere aeltere Bloecke sprachen an derselben Liste, und sie meinten Verschiedenes.**
  `card kimi length` haelt die Karten hinter `kimi-length-reward` in `grpo-variants`
  **namentlich** — ein Tripwire, kein gepinnter Index, und sein eigener Kommentar sagt das; die
  Liste wurde um `length-vs-difficulty-bias` erweitert. `card pruning denominator` dagegen pinnte
  `pruning-denominator` als **letzten** Eintrag derselben Liste — genau der Fall, den die
  Audit-Notiz beschreibt: der Index meinte „es ist die neueste Karte" und bricht bei der naechsten.
  Er ist deshalb **nicht weitergeschoben, sondern auf die Abhaengigkeit umgeschrieben**: die Karte
  steht hinter dem Varianten-Tripel, dessen Nenner sie bepreist, und ist nie der Primer des
  Concepts (Index nicht null). Der Block zaehlt dafuer zwei Pruefungen mehr.
- **Kein Browsertest** — in unbeaufsichtigten Laeufen gesperrt. Ersatz headless durch die
  Renderer der Seite selbst: die Karte in `formulaPrimerMarkup`, `formulaLearningSequence`,
  `formulaMarkup` und dem Selbstcheck-Pfad des Akkordeons, in beiden Sprachen (10.463 und
  10.359 Zeichen Lernsequenz), alle 13 Prosazahlen im gerenderten Markup nachgewiesen, kein
  `undefined`, kein `NaN`, kein uninterpoliertes Template, acht deutsche Sondenwoerter im
  englischen Render abwesend; dazu **je Sprache 20 Zustaende des Variantenmodus** mit **148
  Tokengewicht-Zellen**, Zelle fuer Zelle aus dem Markup gelesen. Der Scanner ist als sehend
  belegt: zwei injizierte Defekte (eine Beispielzahl, die weggelassene Render-Zelle) werden
  einzeln gemeldet, danach ist er wieder gruen.
- Zaehler: README 124 Formeln, Akkordeon-Kommentar 124/384/118/142/388. Cache-Bump auf **v154**
  (sw.js zweimal, index.html, README).

## Offener Rest

- Push nach `origin/main` bleibt Entscheidung des Menschen. `origin/main` steht weiter auf
  `dce0496` und traegt die Lectures-Arbeit seit v100 nicht.
- **Naechster gemessener Kandidat:** L14 Bloom-Filter, `FP/(TP+FP)` statt FPR — seit v175 offen.
