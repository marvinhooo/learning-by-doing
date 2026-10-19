# Deep Review v150 — 2026-10-19

**262.144 Tokens sind keine 262.144 Messungen** (Handout-Abgleich A3 `scaling_laws`)

Branch `claude/deep-review-v150`, gebaut auf dem Kettenkopf v149 (`12f7eb8`).
Geplanter Lauf, Iteration Counter 29 → 30.

## 1. Der Hebel aus v149 — geprüft und geschlossen

v149 fragte: „Trägt eine Fläche die Unsicherheit der **Loss**-Vorhersage, oder nur die der
Modellgröße?" Antwort: sie trägt sie. `scaling-transfer` fittet log(L − E), rechnet dieselbe
Offset-Schätzung auf acht Rotationen derselben Ziehungsliste und druckt die Spanne der
vorhergesagten Loss samt dem Verhältnis, um das E schlechter bestimmt ist als die Vorhersage,
die aus ihm folgt. Der Kandidat war erledigt, bevor eine Zeile geschrieben wurde.

## 2. Die neue Lücke — eine Ebene tiefer

A3 §3.1 (S. 4) sagt, **worauf** alle Verluste gemessen werden:

> „The validation set is also using 2¹⁸ validation tokens. The final leaderboard validation
> loss will use more tokens."

dazu Kontextlänge 512 und „mean next-token cross-entropy over 512-token sequences". Und §3.3
(S. 7–8) **benotet** eine Zahl, die daraus entsteht: „predict the validation loss that this
model will obtain" (50 Punkte, das größte Problem des Kurses).

Quellseitiger Abgleich: **null Treffer** im ganzen Markup für `2^18`, `262144`, das
Validierungsset `262.144`, `Validierungstokens`, `validation tokens`, `design effect`,
`intraclass`, `effective sample`. Den Stichprobenfehler rechnete die App ausschließlich für
A5 (`seed-variance`, 1.024 Beispiele). Der σ-Regler von `scaling-transfer` — die einzige
Stelle, an der die Streuung einer gemessenen Loss alles entscheidet — ließ sie frei wählen,
**ohne eine Untergrenze zu nennen**.

## 3. Neue Formelkarte `validation-noise`

    SE(L̄) = σ_tok/√V · √(1+(m−1)·ρ) ,  V = K·m ,  SE(L̄_A − L̄_B) = SE·√(2(1−r))

Kern ist nicht die Formel, sondern dass **dieselbe Streuung zwei Fragen gegensätzlich
beantwortet**:

* **Zwei Läufe ordnen.** Beide auf **demselben festen** Set gemessen; der gemeinsame Anteil
  kürzt sich im Abstand heraus — 0,024519 statt 0,038769 Nats, ein Faktor 1,5811. Wer den
  absoluten SE anlegt, verwirft eine Ordnung, die seine Daten tragen.
* **Die Zahl melden.** Das Leaderboard misst auf einem **anderen, größeren** Set; dort kürzt
  sich nichts. Und weil alle Fitpunkte auf demselben einen 2¹⁸-Set liegen, ist ihre gemeinsame
  Abweichung ein **Höhenfehler** im Sinne von `isoflops-extrapolation`: Sie wird vom
  gefitteten Offset E vollständig aufgesogen, lässt die Steigung unberührt und taucht eins zu
  eins in der vorhergesagten Loss wieder auf. Mehr Läufe, mehr Budget, mehr Spannweite
  entfernen sie nicht.

Entschieden wird das also **nicht von der Größe der Streuung**, sondern davon, **ob die
Messung geteilt wird**.

### A3s eigene Zahlen verstecken den Fehler

√V = √262.144 = **512**, m = **512** und K = V/m = **512** fallen zusammen. Drei einander
widersprechende Regeln — teile durch √V, durch m, durch K — liefern hier dieselbe Zahl; die
Arithmetik kann die falsche nicht von der richtigen trennen, nur der Design-Effekt tut es.
Deshalb trägt die Karte einen **Zwilling**: dasselbe Set in Sequenzen der Länge 128 geschnitten
ergibt K = 2.048, √K = 45,2548, SE = 0,019880 — bei exakt derselben Tokenzahl ein Faktor
1,9501 besser. Die Genauigkeit einer Loss hängt an der **Sequenzlänge**, und genau die legt A3
auf 512 fest.

### Die Zahl mit dem Biss

Bei ρ = 0,1 ist SE = **0,038769** Nats. Der größte σ, den `scaling-transfer` zur Wahl stellt,
ist **0,01** — die **Untergrenze des Reglers liegt mit Faktor 3,8769 über seiner Obergrenze**.
Der Guard liest diese Obergrenze aus `ST_NOISES`, nicht aus dem Kartentext; ein breiterer
Regler lässt ihn sprechen.

## 4. Konzept und Verdrahtung

`isoflops` erhielt einen vierten Check mit Antwort (beide Sprachen): genau die **umgekehrte
Frage** — warum derselbe Stichprobenfehler beim *Ordnen* hilft und bei der *gemeldeten Zahl*
nicht. Karte in l09 direkt hinter `isoflops-extrapolation`, in der Station `a3-scaling`, am
Ende der Formelliste des Konzepts, Seitenanker `A3 S. 4, 7–8`.

## 5. Guard `card validation noise` — 264 Prüfungen (Suite 107 → 108 Blöcke)

* **Der Design-Effekt wird hergeleitet, nicht zitiert:** die vollständige Kovarianzmatrix eines
  geclusterten Mittels wird für sechs (K, m, ρ) aufsummiert — ein zweiter Rechenweg, der den
  Design-Effekt nie nennt. Bei ρ = 0 kommt die naive Varianz heraus, bei ρ = 1 genau die von
  K Gruppen, also kürzt sich V zu K. Die Trennung der beiden Enden ist bei **zwei
  verschiedenen σ** exakt √m — die Karte behauptet die Unabhängigkeit von σ, also wird sie
  zweimal gemessen.
* **Die Koinzidenz wird gemessen:** drei verschiedene Funktionen von (V, m) liefern bei A3s
  Setgröße dieselbe 512, und **beide Auswege** (Zwilling m = 128, verdoppeltes Set) trennen
  nachweislich alle drei.
* **Die Paarungsidentität** trifft eine explizite Kovarianzrechnung an sechs Korrelationen, ist
  an beiden Enden exakt (r = 1 → null, r = 0 → √2·SE) und schneidet den Fehler einer einzelnen
  Zahl bei **genau r = 0,5**, mit Richtungsprüfung zu beiden Seiten.
* **Die Brücke zu `isoflops-extrapolation` läuft durch `stFit`/`stFreeFit` der App selbst:** ein
  von allen Fitpunkten geteilter Versatz lässt γ und A unberührt und überträgt sich eins zu eins
  (drei Deltas) — und, als Gegenstück, **derselbe Versatz am alten E verbiegt die Steigung sehr
  wohl**, sonst wäre die Absorptionsaussage leer. Der freie Scan des Labs folgt ihm bis auf
  seine eigene Gitterweite, die mitgemessen statt angenommen wird.
* Texte in beiden Sprachen mit Reihenfolge **und** festgeschriebener Fundstellenzahl, die
  Richtungswörter hinter ihren Zahlen, die Alias-Begriffe (der einzige Weg zur Karte aus der
  Suche, und er trägt keine Zahl), die Variablen mit Mindesttiefe, `K` zwingend als `V/m`.

## 6. Mutationstest

**74 Mutationen, 72 gefangen, 2 grüne Kontrollen, 0 entkommen, 0 inert.** Schlankfassung
0,35 s je Lauf; Kontrolle vor und nach dem Lauf grün; jeder Fang **nachweislich vom neuen
Block** (die Fehlermeldung muss sein Präfix tragen).

Erster Lauf: sieben entkommen. Die fünf echten Lücken:

1. **Eine zweite Fundstelle derselben Zahl.** `σ_tok = 2,85` blieb unentdeckt, weil das Beispiel
   `2,75` schon vorher nennt und ein Token nach dem Cursor gesucht wird. Geschlossen durch
   `σ_tok = 2,75` als ganze Phrase.
2.–3. **Zwei Prüfungen standen auf dem falschen Feld.** Die beiden Richtungswörter und das
   entscheidende Kriterium wurden nur in `pitfall` beziehungsweise `intuition` verlangt — die
   Mutationen trafen aber den **Antwortschlüssel**, der dieselben Sätze trägt. Jetzt stehen sie
   auch dort in der Reihenfolge, in der der Schlüssel sie zuweist.
4. **Die Suchaliase waren ungehalten.** Sie tragen keine Zahl, also hätte nichts sonst im Block
   ihr Kürzen bemerkt, obwohl sie der einzige Weg aus der Formelsuche zur Karte sind.
5. Eine Mutation musste **getauscht** werden: Die *gekürzte* Quellenliste fängt der vorbestehende
   Lecture-Zitat-Guard, bevor der neue Block läuft. Die *vertauschte* Liste behält beide Zitate
   und belegt, dass der neue Block sie ebenfalls sieht.

## 7. Zwei vorbestehende Zusicherungen gelockert

Beide stammen aus v149 und hielten eine Bequemlichkeit statt ihrer Aussage:

* `isoflops-extrapolation` musste **letzte** Karte der Konzeptliste sein. Was zählt, ist, dass
  sie **nicht die erste** ist (die erste ist der Primer einer Lecture ohne eigene Kuration) und
  hinter der Bedingung steht. Nachfolgende Karten sind erlaubt — aber **namentlich**, damit eine
  stille dritte weiter auffällt.
* Der Check mit beiden Zielbudgets war als „der letzte" gepinnt. Er wird jetzt **an seinem
  Inhalt** gefunden und auf Index 2 festgenagelt.

## 8. Folgearbeiten und Status

* README 102 Formeln, Akkordeon-Kommentar 102 / 322 / 325, Cache-Bump **v128**.
* Volle Suite grün (**108 Blöcke**, ~97 s), `check-term-examples.py` grün.
* `check-reading-sync.mjs` läuft hier nicht (kein `playwright`) — vorbestehend, unberührt.
* **Kein Browsertest** (geplanter Lauf gesperrt). Ersatz: die vorbestehenden Rendersweeps der
  vollen Suite rendern die Karte in `accordion route` (322 Akkordeon-Instanzen) in beiden
  Sprachen und prüfen sie in `formula field fallthrough`, `card numerals`, `card comma lists`
  und `english numerals`.

## 9. Nächster Kandidat

A3 §3.1s **`n_evals` als Varianzhebel**. Die API liefert je Lauf eine *Folge* von
Validierungsverlusten auf demselben Set; die App liest überall nur den letzten Eintrag. Trägt
eine Fläche, dass der Endwert aus den letzten Chunks **geschätzt** statt abgelesen werden kann
— und was das gegen den jetzt quantifizierten Stichprobenfehler überhaupt bringt, wenn der
Fehler des Sets geteilt und damit **nicht** wegmittelbar ist?
