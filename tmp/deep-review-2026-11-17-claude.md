# Deep Review v176 - 2026-11-17

## Auftrag

Geplanter Deep Review der Lernplattform: den Kettenkopf nehmen, eine echte Luecke gegen die
Vorlesungen und Assignments messen, sie schliessen, mit einem Guard festnageln und den Guard
mutationstesten.

## Ausgangslage

Kettenkopf war **v175** (`df8b19f`, Branch `claude/trusting-bun-47f796`). Der zugewiesene Worktree
stand auf v136 plus Leseposition-Sync (`781cdad`); gearbeitet wurde deshalb in einem eigenen
Worktree auf dem Kopf (`git worktree add -b claude/deep-review-v176`). Die Ahnenpruefung ueber alle
`refs/heads` und `refs/remotes` fand keine Spitze ausserhalb des Kopfs. Der Haupt-Checkout traegt
seit Anfang Oktober uncommittete Arbeit mit unbewegten mtimes - keine laufende Codex-Session,
nicht angefasst.

v175 hatte den Kandidaten selbst notiert: die **zweite** Teilfrage von `think_about_rft`.

## Der Befund

`think_about_rft` (A5 §5.2, S. 27, 2 Punkte) stellt drei Fragen an die Gleichungen (35) und (36):
gleicher Erwartungswert, welcher Schaetzer weniger streut, und wann man welchen vorzieht. v175 hat
die erste mit (G-1)/G beantwortet. Die zweite rechnete die App nur fuer eine **Konstante**.

Das Handout legt die Verwechslung selbst aus: Problem (baseline_calcs) steht auf S. 9-10 und
rechnet mit b = 0, b = p und b = 1 - p; Teil (c) findet die Schwelle p = 2/3. Die
**Gruppenmittel**-Baseline fuehrt A5 erst auf der naechsten Seite ein (Gl. (20)) und rechnet ihre
Varianz nie. Die App hat die Einladung mitgenommen: die Transferantwort des Labs
`baseline-variance` nannte die Konstante b = p „das Gruppenmittel" und ihr 64-Faches dessen Preis,
und die dritte Kurzcheck-Antwort gab der Gruppenmittel-Wahl die Schwelle 2/3.

Das Gruppenmittel ist aber keine Konstante: es stammt aus denselben G Antworten, ist also zufaellig
und mit jedem Reward der Gruppe korreliert. Exakt gerechnet (binaerer Reward, G unabhaengige
Antworten, Trefferzahl K):

- RFT meldet K(1-p), Dr. GRPO meldet **K(G-K)/G** - die Zahl der geordneten Paare aus Treffer und
  Fehlschlag, **ohne jedes p**.
- Erwartungswerte: G·p(1-p) gegen (G-1)·p(1-p) - v175s Faktor. Ein fester Faktor verschwindet in
  der Lernrate, also ist die vergleichbare Groesse die **relative Varianz** Var/E²; sie ist
  zugleich unabhaengig davon, wie die Policy parametrisiert ist.
- Var/E²(RFT) = (1-p)/(G·p), monoton fallend.
- Var/E²(Dr. GRPO) = 1/(G·p(1-p)) - (4G-6)/(G(G-1)) - **symmetrisch in p und 1-p**, weil sie p nur
  ueber v = p(1-p) sieht.
- Eine symmetrische und eine monotone Kurve schneiden sich genau einmal. Gleichsetzen gibt in
  u = 1-p die Gleichung (3G-5)u² - (4G-6)u + (G-1) = 0 mit der einzigen Wurzel (G-1)/(3G-5), also
  **p\* = 2(G-2)/(3G-5)**: 0 bei G = 2, **12/19 = 0,631579** bei A5s group_size = 8, Grenzwert 2/3.

Teil (c)s 2/3 ist also der **G -> unendlich-Grenzwert**, nicht die Antwort fuer acht Rollouts.

Die Asymmetrie ist die eigentliche Antwort auf die Aufgabe: bei G = 8 ist der groesste Gewinn des
Gruppenmittels 49/13 = 3,769231 (bei p = 6/13), der Verlust bei p = 0,9 schon 466/7 = 66,571429 und
bei p -> 1 unbeschraenkt. Am schweren Rand verschwindet der Gewinn ebenfalls, denn das Verhaeltnis
geht fuer p -> 0 gegen (1-p)² -> 1. Der Mechanismus: bei p = 0,875 sind **34,36 %** der Gruppen
einstimmig, dort ist jeder Advantage null und der Schaetzer meldet exakt nichts - das ganze Signal
kommt aus den seltenen gemischten Gruppen. Bei G = 2 streut das Gruppenmittel an allen 99
Gitterpunkten mehr als RFT.

## Gebaut

- **Lab-Modus D in `baseline-variance`**: Regler „Antworten je Prompt G" (2, 4, 8, 16, 64;
  Vorauswahl 8), die ganze p-Leiter in drei Spalten (RFT, Dr. GRPO, Orakel b = p) mit Anteil
  stiller Gruppen, Urteil und Faktor je Zeile, markierten Verlustzeilen und fuenf Kennzeilen
  (p\*, Teil (c)s 2/3, Boden 2/(G(G-1)), groesster Gewinn, Zahl der Verlustzeilen), dazu eine
  Gegenrechnung ueber K ~ Bin(G, p). Der Regler n ist in diesem Modus inert und wird ausgeblendet.
- **Fuenfte Kurzcheck-Frage** zur Unterscheidung der beiden Schwellen.
- **Zwei Prosakorrekturen**: die Transferantwort des Labs und die dritte Kurzcheck-Antwort nennen
  die Konstante jetzt Konstante, und das Gruppenmittel bekommt seine eigene Zahl.
- **Formelkarte `group-mean-variance`** (DE/EN, Antwortschluessel), kuratiert in der
  Lecture-17-Station, im Concept `policy-gradient` und im Schnellpfad-Schritt `a5-variants`.
  122 -> 123 Formeln.
- **Guard-Block `card group mean variance`**, 24.038 Pruefungen.

## Der Guard

Die Referenz nimmt einen anderen Weg als das Lab: sie enumeriert **ganze Rewardvektoren** bis
G = 12, bildet mu aus dem Vektor und gewichtet jede Antwort mit dem Score einer Bernoulli(p) -
sie schreibt also nie K(G-K)/G, nie Var[K(G-K)] und nie die Schwellenformel. Darauf gehalten
werden die Identitaet K(G-K)/G vektorweise und p-frei, Mittelwert und relative Varianz auf der
Leiter und auf einem 199-Punkte-Gitter, die Invarianz unter Reparametrisierung (und dass die rohe
Varianz sich dabei bewegt), Symmetrie und ihr Fehlen in beide Richtungen, die Schwelle per
Bisektion fuer **jedes G von 2 bis 64** samt Monotonie und Grenzwert, die G-Freiheit von Teil (c)s
2/3, der Boden, der groesste Gewinn, die stillen Gruppen, 10 Renderzustaende zellweise in DE und
EN samt Spaltenreihenfolge und markierten Zeilen, die Prosazahlen beider Sprachen, die Richtung
jedes Faktors, die beiden korrigierten Prosastellen, Frage 5 und fuenf Fixtures mit Kontrolle.

## Mutationstest

**53 Mutationen gefangen, 0 entkommen, 0 inert, 3 gruene Kontrollen**, Kontrolle vor und nach dem
Lauf gruen. Der erste Lauf hatte **8 Entkommer**, und jeder nannte eine eigene Blindstelle:

1. Ein Score, der am falschen Ausgang gelesen wird, ist ein **konstanter Faktor** und in der
   relativen Varianz unsichtbar. Seitdem wird auch der Mittelwert gegen die Referenz gehalten.
2. Die Klammer `Math.max(0, ...)` wird erst bei G = 64 gebraucht; bei G = 8 landet die Summation
   auf exakter Null, und eine Pruefung dort belegt nichts.
3. Die erwarteten **Spaltenbeschriftungen** standen im Guard als Lesung aus derselben Liste, die
   der Mutant vertauscht - der Guard verglich den Mutanten mit sich selbst. Jetzt stehen sie als
   eigene Konstante.
4. bis 8. waren alle dieselbe Luecke: **Anwesenheit einer Zahl genuegt nicht**, weil dieselbe Zahl
   im Beispiel mehrfach steht. Geschlossen ohne getippte Zahlen: die Fundstellenzahl jeder Figur
   wird in **der anderen Sprache** gelesen. Das faengt eine Aenderung in einer Sprache, und die
   Forderung, dass die Schreibweise der Referenz ueberhaupt vorkommt, faengt eine in beiden.

Die Toleranz des Zellenvergleichs ist gemessen statt angenommen: 1/128 bei G = 64 und p = 2/3 liegt
genau auf der Rundungsgrenze und verbraucht **99,8004 %** des halben Anzeigeschritts.

## Nebenfunde aelterer Bloecke

Vier Stellen: die Reihenfolge der `formulaRefs`-IDs muss in beiden Sprachen uebereinstimmen; eine
`sources`-Angabe (`l16`), die keine Lecture kuratiert und kein Concept verlinkt, laesst
`formula sources` rot laufen; eine Prosazahl muss so viele Stellen tragen wie die Anzeige
(0,6316 gegen 0,631579); und die Zaehlungen des Akkordeon-Kommentars (jetzt 123/380/116/141/384).

## Verifikation

- Volle Suite gruen: **133 Bloecke, exit 0**, 386 s (Kettenkopf 132).
- Kein Browsertest - in unbeaufsichtigten Laeufen gesperrt. Ersatz headless: alle 5 G-Zustaende
  des neuen Modus in DE und EN gerendert und zellweise gelesen, EN auf deutsche Woerter geprueft;
  die volle Suite rendert den Modus zusaetzlich durch `labMarkup`/`initLab` der Seite selbst.
- Cache-Bump auf v153, README 122 -> 123 Formeln.

## Offen

- **Naechster gemessener Kandidat:** L17 Zeile 555 (Std-Normalisierung als Laengenbias bezeichnet),
  danach L14 Bloom (FP/(TP+FP) statt FPR).
- Push nach `origin/main` bleibt Entscheidung des Menschen; die Lernkette ist ab v137 ungepusht.
