# Deep Review 2026-10-26 — v156

**Thema:** Optimizer-Annahmen-Sweep, Teil 3 — welche Lernrate zu der eingereichten Breite gehoert.
**Branch:** `claude/deep-review-v156`, gebaut auf dem Kettenkopf v155 (`b9d7695`).
**Lauf:** Scheduled Task, kein Nutzer anwesend. Iteration Counter 35 → 36.

## Ausgangslage

Der zugewiesene Worktree stand auf v136 (`781cdad`, identisch mit `origin/main`), nicht auf dem
Kettenkopf. Der Kettenkopf ist `claude/deep-review-v155` (`b9d7695`); kein Branch im Repo ist
dessen Nachkomme, und die Ahnenpruefung ueber alle Branch-Spitzen fand vor und nach dem Lauf
keinen verlorenen Zweig. Gearbeitet wurde in einem eigenen Worktree im Scratchpad
(`git worktree add -b claude/deep-review-v156 … b9d7695`).

Baseline: volle Suite gruen, 112 Guard-Bloecke, 93 s.

## Der Kandidat aus v155 und was er wirklich war

v155 nannte als naechsten Prueffling A3s Hinweis, die Lernrate je Modellgroesse zu waehlen, gegen
die μP-Karten und `scaling-transfer`. Die Suche im Handout ergab etwas Schaerferes.

A3 §3.3 nennt die Lernrate kein einziges Mal unter den Writeup-Fragen — aber die Problemstellung
endet mit:

> If you were to train a model with your predicted optimal number of parameters, what
> hyperparameters would you use?

und die Bibliographie fuehrt als Eintrag [3] Yang et al., *Tensor Programs V: Tuning Large Neural
Networks via Zero-Shot Hyperparameter Transfer* — die μP-Arbeit. Das Lab `target-config` zitiert
diese Frage woertlich in seinem eigenen Modus A und beantwortet sie zur Haelfte: n_layer, d_model,
head_dim und `total_train_tokens`, also genau die Felder von `architecture_config`. Die Lernrate
steht in `optimizer_config` und wurde nirgends in der App gerechnet. A3s gedrucktes `peak_value`
3e-4 bei hidden_size 448 (§3.2, die einzige vollstaendige Anfrage im Handout und die einzige
Stelle mit einer Lernrate) kam in `index.html` ueberhaupt nicht vor: das einzige 3e-4 der App war
A5s GSPO-Cliprange. `mup-transfer` und `mup-derivation` trugen die Rollentabelle in abstrakten
Faktoren von r und hoerten dort auf.

## Der Befund

Drei Dinge, alle drei exakte Arithmetik an A3s eigenen Zahlen (r = 2048/448 = 4,571429):

**1. Die Regel hat zwei Fassungen, und A3 stellt beide Optimizer bereit.** §3.1: „The API supports
AdamW and SGD". `mup-derivation` leitet aus Forderung A2 beides her — Adam gibt jeder Koordinate
etwa die Groesse η, eine Aktivierung aendert sich also um η·n_in und η muss wie 1/n_in fallen; SGD
skaliert mit der Gradientengroesse und bringt n_out/n_in. Die Folge an A3s Zahlen: unter AdamW
bleibt das Embedding bei 3,000000e-4 und alles andere faellt auf 6,562500e-5; unter SGD steigt
das Embedding auf 1,371429e-3, Attention und MLP bleiben stehen, der Readout faellt gleich.
Die beiden Regeln stimmen **genau in den Rollen ueberein, deren Fan-out sich nicht bewegt** — bei
festem `vocab_size` immer der Readout. Das ist `mup-derivation`s eigene Pruefrage (b), an A3s
Zahlen statt am r = 4 der Karte.

**2. Die Tabelle ist nicht einreichbar.** A3 §3.2 listet die Felder von `architecture_config`
vollstaendig auf — attention_bias, head_dim, hidden_size, intermediate_size,
num_attention_heads, num_hidden_layers, num_key_value_heads, rms_norm_eps, rope_theta,
tie_word_embeddings, dtype, vocab_size. Keine Initialisierungsvarianz. Und `optimizer_config`
traegt genau ein `peak_value`, nicht eines je Rolle. Die Spanne zwischen groesstem und kleinstem
Faktor ist deshalb keine Zahl, die man abschickt, sondern der Faktor, den die Einreichung nicht
ausdruecken kann — und er haengt am Optimizer, nicht an der Architektur: **r = 4,571429 unter
AdamW gegen r² = 20,897959 unter SGD**. `tie_word_embeddings` ist dasselbe Statement an zwei
benannten Rollen und steht als Architekturfeld direkt daneben.

**3. Die Regel liest hidden_size, nicht N.** Zwei der drei einreichbaren Ecken aus Modus B haben
dasselbe d_model (2048) und unterscheiden sich nur in n_layer (17 gegen 16). Ihre Parameterzahlen
liegen 5,882353 % auseinander, und die Regel gibt beiden dieselbe Lernrate, weil in ihr n_in steht.
Eine Skalierung ueber die Parameterzahl liefert dort zwei verschiedene Werte und liegt an der
naechstgelegenen Ecke um den Faktor 8,634921 daneben; eine Wurzel statt der Breite um 2,138090.

## Was gebaut wurde

`target-config` bekommt einen **Modus C** („welche Lernrate zu dieser Breite gehoert") mit vier
Reglern: Einreichung (dieselben drei Ecken wie Modus B), `optimizer_config` (AdamW wie die
Beispielanfrage, oder SGD), `intermediate_size` (mitgewachsen oder bei A3s 1280 stehengelassen)
und `tie_word_embeddings`. Vier der fuenf Basiszahlen werden aus `run-budget-ledger`s
`RB_ARCHS[0]` gelesen statt neu getippt, damit die beiden Labs nicht auseinanderlaufen koennen;
nur das `peak_value` ist neu, weil A3 §3.2 seine einzige Quelle ist.

Der Modus zeigt die Fuenf-Rollen-Tabelle (Embedding, Attention, MLP-Eingang, MLP-Ausgang,
Readout) mit Fan-in, Fan-out, Faktor und resultierender Lernrate; die Spanne, die ein einzelnes
`peak_value` ueberbruecken muss, samt dem Wert unter dem anderen Optimizer; die
Embedding-gegen-Readout-Zeile mit dem Tying-Urteil; und die beiden falschen Regeln (nach N, nach
der Wurzel) mit ihren Abweichungsfaktoren.

Der Kasten „Was dieser Modus nicht behauptet" nennt vier Grenzen: A3s Modell ist nicht in μP
parametrisiert (A1 §3.3.1s σ² = 2/(d_in+d_out), und die API hat kein Feld dafuer), die Faktoren
sind deshalb Richtung und Groessenordnung statt Garantie; die Batchachse bleibt auf A3s 128 und
hat ihre eigene, ebenfalls optimizerabhaengige Regel (`stability-edge`, v155); die Herleitung
kennt keine Tiefe; und ein proportional mitgewachsenes `intermediate_size` ist in der Regel keine
ganze Zahl, waehrend das Feld eine sein muss.

Der Lab-Eintrag ist in beiden Sprachen nachgezogen: `desc`, `mental`, `formula` (beide
Lernratenregeln), drei neue Symbole (η₀, r, n_in/n_out), ein `observe`-Schritt und ein dritter
Punkt in `misconception`.

## Guard `target-config/lr` (neu, Suite 112 → 113 Bloecke, 541 Werte)

Beide Regeln werden **gemessen statt getippt**: ein echtes Update der Form, die die Herleitung
annimmt (Adam gibt jeder Koordinate die Groesse η, SGD skaliert mit dem Gradienten), angewandt
auf eine echte Matrix und ausgelesen aus einem echten Forward Pass, reproduziert η = Θ(1/n_in)
und Θ(n_out/n_in) ueber 30 Formpaare auf Maschinengenauigkeit. Drei falsche Regeln — Adam liest
den Fan-out, SGD nur den Fan-in, Faktor auf dem Kopf — muessen denselben Vergleich bei jedem Lauf
reissen.

Jede Zeile wird gegen das Feldpaar gehalten, das sie selbst anzeigt (`hidden_size →
intermediate_size`), weil Adam einen falschen Fan-out gar nicht sieht. Ober- und Untergrenze der
Tabelle, Spanne und Tying-Abstand gegen die Regel statt gegen Literale; kein Faktor darf am
Vokabular haengen, in beide Richtungen geprueft; die Basis gegen `RB_ARCHS[0]` und gegen A3s
eigene Kopfzahl-Bedingung; und die beiden Zahlen, die der Modus in Prosa schreibt statt zu
rechnen, werden **in genau diesem Absatz** in beiden Sprachen verlangt.

## Mutationstest

41 Mutationen, Schlankfassung (Setup bis `englishFormulas` plus `fixedNumber` plus nur der neue
Block), 0,35 s je Lauf.

**38 gefangen, 0 entkommen, 3 Kontrollen inert, 0 Kontrollen faelschlich gefangen**, Kontrolle vor
und nach gruen.

Der erste Lauf liess drei durch, und alle drei waren echte Luecken:

- **Ein falscher Fan-out des MLP-Eingangs** war fuer die Adam-Spalte vollstaendig unsichtbar und
  fuer die SGD-Spalte nur in einem Reglerzustand sichtbar. Geschlossen durch die Pruefung gegen
  das Feldpaar, das die Zeile selbst druckt — die Beschriftung ist damit die Erwartung, und
  Mutationen an der Beschriftung werden ebenfalls gefangen (drei neue Mutationen, alle gefangen).
- **Eine englische Prosazahl** (21.676.032 → 21.676.132) entkam, weil die Pruefung den ganzen
  `ui`-Pack durchsuchte und die Zahl dort auch von anderen Labs gedruckt wird. Geschlossen durch
  Verankerung am Satz: der Absatz wird ueber seinen eigenen ersten Teilsatz nachgeschlagen und als
  ein String in beiden Sprachen gehalten.
- **Eine aufgeweichte Markierungstoleranz** (1e-12 → 1e-3) blieb gruen und ist ein **aequivalenter
  Mutant**: der naechste Faktor unter der Spitze liegt gemessene 78,13 % weg, jede Toleranz unter
  etwa 0,78 markiert dieselben Zeilen. Der Guard misst diesen Abstand jetzt und faengt eine
  Toleranz jenseits davon (0,9 → gefangen). Die Schlaffheit ist damit gemessen statt
  stillschweigend; der Mutant ist als Kontrolle umklassifiziert.

Die drei inerten Kontrollen: ein Wort in einem Codekommentar, die Reihenfolge zweier Tabellenzeilen
(der Block macht keine Aussage ueber die Leseordnung) und der aequivalente Toleranz-Mutant.

## Zwei Prosakorrekturen aus dem eigenen Render

- „das Embedding ist die einzige Rolle mit Faktor 1" gilt nur bei mitgewachsenem
  `intermediate_size`; mit stehengelassenem tritt der MLP-Ausgang aus demselben Grund daneben.
  Praezisiert, und der Guard verlangt jetzt genau diese Bedingung.
- Die Markierung der Spitzenzeilen hing an einem ulp: unter SGD mit stehengelassenem
  `intermediate_size` liegen Embedding und MLP-Ausgang mathematisch gleich. Jetzt eine Toleranz,
  und der Guard prueft die Menge der markierten Zeilen statt einer einzelnen.

## Kein Browsertest

Geplanter Lauf, `preview_start` ist unbeaufsichtigt gesperrt. Ersatz: alle 24 Modus-C-Zustaende je
Sprache headless gerendert, durch `labMarkup`/`initLab` der Seite selbst gegen ein gestubbtes DOM
und mit echter Locale — 8054 Zeichen im laengsten deutschen, 7735 im laengsten englischen
Zustand, Tags ausbalanciert, kein NaN/undefined/uninterpoliertes Template, kein Dezimalpunkt in
den deutschen und kein Dezimalkomma in den englischen Zellen. Die volle Suite rendert den Modus
zusaetzlich im Render-Coverage-Sweep (33.007 Zustaende, vorher 9.700 — der Moduszaehler
verdreifacht das Kreuzprodukt des Labs) und im Lab-Render-Sweep in beiden Sprachen.

Laufzeit der vollen Suite: 93 s → 161 s (gemessen am Endstand), ueberwiegend durch das
vollstaendige Kreuzprodukt des Render-Coverage-Sweeps. Das Kreuzprodukt wurde bewusst nicht
beschnitten: die Pruefung „der Render
bewegt sich nicht mit einem Regler, den dieser Modus nicht zeigt" braucht die versteckten Regler
variierend, und eine Beschneidung haette genau diese Zusicherung geschwaecht.

## Zustandsdateien

- `activity.md`: Zaehler 35 → 36, v156-Eintrag mit Befund, Guard, Mutationstest und naechstem
  Kandidaten.
- `memory.md`: sechs dauerhafte Punkte (zitierte gegen beantwortete Frage; die Feldliste des
  Handouts als Befund; die eine Stelle, an der sich die beiden Regeln unterscheiden, und was das
  fuer Guards heisst; Fan-in gegen Parameterzahl; eine Regel messen statt tippen; A3s Modell ist
  nicht μP).
- `PRD.md`: **unveraendert.** Der Abschnitt „Umsetzungsstatus" endet bei Version 146; v147 bis
  v155 haben ihre Eintraege in `activity.md` gefuehrt, und der „Offene Rest" beansprucht diese
  Luecke nicht. Ein einzelner v156-Eintrag haette eine Konvention wiederaufgenommen, die neun
  Versionen lang nicht gefuehrt wurde — bewusst nicht getan und hier festgehalten.
- Cache-Bump auf **v134** (`sw.js` zweimal, `index.html`, `README.md`).

## Naechster Kandidat

Teil 4 des Sweeps waere A5. `scaling-transfer`s μP-Rollen und die neue Modus-C-Tabelle treffen in
A5 auf eine Lernrate, die gegen die Gruppengroesse skaliert wird — §4.2.4 normalisiert ueber B
oder Z, was v153 schon im Nenner geprueft hat. Steht dort eine Regel, die eine Batch- oder
Gruppenabhaengigkeit der Lernrate unterstellt, und mit welchem Optimizer? Erster Prueffling: A5s
eigene Lernraten in SFT und GRPO gegen `microbatch-denominator` und `seed-variance`.
