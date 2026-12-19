# Deep Review 2026-10-30 — v160: was 48 B200-Stunden in FLOPs sind

Geplanter Lauf (Scheduled Task), Branch `claude/deep-review-v160`, gebaut auf dem Kettenkopf
v159 (`e378f3b`). Iteration Counter 39 -> 40.

## Woran ich angesetzt habe

Der in `memory.md` notierte nächste Hebel: **die Hardware-Aussagen**, konkret A4s zwei Stunden
auf 8 B200 gegen 6ND/t.

A3 nennt sein Ziel in Wall-Clock-Zeit — 48 B200-Stunden —, während jede Scaling Law in FLOPs
rechnet. `eval-overhead` (v157) hatte die Brücke schon benannt (der gemessene Durchsatz) und
erklärt, warum ein kurzer Lauf sie zu klein ablesen lässt. **Was fehlte, war eine Zahl.**

Gegen `e378f3b` geprüft:

| gesucht | Treffer in `index.html` |
|---|---|
| `2,25` / `2250` / `2.250` (dichter BF16-Peak einer B200) | 0 |
| `3.888` (die Decke von 48 B200-Stunden) | 0 |
| `10²⁰` | 0 |
| `10²³` und `10²⁴` | 26 |

Es gab also die zwei Budgets, die A3s Deliverable nennt, überall — und keine Angabe, wo A3s
*benotetes* Budget auf derselben Achse liegt, keinen Peak, gegen den eine MFU messbar wäre, und
keine ausgerechnete MFU eines einzigen Assignment-Laufs.

## Der Defekt, den ich dabei gefunden habe

Das `scaling`-Lab rechnet `C = h*3600*pf*1e15` — genau A3s Brücke — und ließ den Regler
„Effektive PFLOP/s pro GPU" zwischen 0,05 und 1,50 schieben, ohne ein Wort darüber, welcher
Anteil einer B200 das ist. Der Regler spannt damit **2,2222 % bis 66,6667 % MFU** auf, und sein
Standardwert 0,40 trifft A4s gemessene Rate auf 3,9616 % genau, ohne dass irgendwo stand, dass es
diese Rate ist. Der Stundendefault war 1000 statt A3s 48.

## Was die Zahl ist

A4 liefert die einzige vollständig angegebene Messung des ganzen Kursmaterials: 8 B200-GPUs,
Batch 128 je Gerät, Kontextlänge 512, 16.384 Schritte, rund 430 Mio. Parameter, und ein Lauf, der
„in around 2:00 hours" fertig war.

- 6ND = 2,2162·10¹⁹ FLOPs auf 57.600 Gerätesekunden
- **R = 384,7575 TFLOP/s je Gerät**, 3,0781 PFLOP/s aggregiert
- **MFU 17,1003 %** des dichten BF16-Peaks (2,25 PFLOP/s), mit dem Sparsity-Peak exakt die Hälfte
  (8,5502 %) — Lecture 2 schreibt denselben Fallstrick für die H100 als „1979 teraFLOP/s with
  sparsity, 50% without" hin und nennt MFU ≥ 0,5 „quite good". A4s Lauf liegt bei einem Drittel
  davon; bei 50 % wäre er nach 41,0408 Minuten fertig, bei 100 % nach 20,5204.
- Der Lauf kostet **16 B200-Stunden**: genau ein Drittel von A3s benoteten 48 und das
  1,3333-fache von A3s *ganzem* Suchbudget von 12. A4s Lauf wäre darin nicht ein einziges Mal
  bezahlbar; A3s Ziellauf ist drei A4-Läufe.

## Die zwei Schranken

- **Gemessen:** 48 B200-Stunden kaufen 6,6486·10¹⁹ FLOPs, 12 B200-Stunden 1,6622·10¹⁹. Das
  Verhältnis ist 25,0000 % — genau die Zahl, die A3 selbst behauptet („25% of our big run FLOPs
  budget"), obwohl es beide Budgets in Stunden angibt. Die Behauptung gilt, weil *eine* Rate beide
  Zeilen trägt.
- **Decke:** H·3600·P_peak kennt kein N, also kaufen 48 B200-Stunden höchstens 3,8880·10²⁰ FLOPs,
  egal wie effizient gerechnet wird.

Die Decke falsifiziert die häufigste Verwechslung ohne Zusatzwissen: wer das Aggregat
3,0781 PFLOP/s für die Rate je Gerät nimmt, erhält 5,3189·10²⁰ und damit das **1,3680-fache der
Decke** — unmöglich. Der Test trägt für jeden Peak unter 3,0781 PFLOP/s und jedes N über
314,3214 Mio.; beide Übergangspunkte sind auf 1e-9 gemessen.

## Die Nutzlast

A3s `chinchilla_isoflops` verlangt die Vorhersage bei 10²³ und 10²⁴ FLOPs. Das benotete Ziel liegt
bei 6,6486·10¹⁹, also **1,0446 Dekaden** über A3s kleinstem abgedrucktem Profilbudget 6·10¹⁸ —
`isoflops-extrapolation` misst den Hebelarm bis 10²³ dagegen mit 4,2218 Dekaden. 10²³ ist das
1.504,0739-fache des Ziels und das 257,2016-fache selbst der Decke, liegt also 2,4103 Dekaden
jenseits des physisch Möglichen; es bräuchte 72.195,5484 B200-Stunden bei A4s Rate und
12.345,6790 selbst am dichten Peak.

Praktische Folge für den Lernpfad: wer Suchbudget für mehr Fitspannweite ausgibt, um einen Arm von
fünf Dekaden zu bändigen, bändigt einen Arm, den die benotete Zahl nicht hat. Bei r = D/N = 20
gibt das Zielbudget N = 744,3459 Mio. Parameter und an der Decke genau 1.800,0000 Mio.: die
Größenordnung von A4s eigenen 430 Mio., nicht die eines Frontier-Modells.

## Was geändert wurde

- Neue Formelkarte `wallclock-bridge` (DE/EN, Antwortschlüssel, Quellen `a4`, `a3`, `l02`),
  kuratiert auf Lecture 2 und am Ende von `resource-accounting` und `isoflops`.
- Die Notiz des `scaling`-Labs verankert den Regler in beiden Sprachen: 48 GPU-Stunden sind A3s
  benotetes Budget, und die 0,40 PFLOP/s sind kein Hardware-Peak, sondern 17,7778 % des dichten
  BF16-Peaks und das 1,0396-fache von A4s gemessenen 384,7575 TFLOP/s.
- Guard `card wallclock bridge` (Suite 116 -> 117 Blöcke, 546 Prüfungen).
- Cache v137 -> v138, README 107 -> 108 Formeln, PRD-Breitenbefund ergänzt.

## Prüfung

- Volle Suite grün (117 Blöcke, 2:42).
- **Mutationstest: 42 Mutationen, 0 entkommen, 0 inert**, zwei Kontrollmutationen grün.
  - Eine entkam im ersten Durchgang: „R is therefore a lower bound on the true compute rate" auf
    „a fair estimate of" geändert blieb ungesehen, weil derselbe Satz „lower bound" ein zweites Mal
    trägt (für die MFU) und die lose Regex davon lebte. Jetzt stehen beide Rollen als eigene Anker
    und die Anzahl der Wendung ist auf zwei gepinnt.
  - Eine war inert: `l02` aus den `sources` zu streichen fängt bereits der Setup-Guard
    `lecture formulas`. Ersetzt durch eine, die nur dieser Block sieht — dieselben drei Quellen in
    anderer Reihenfolge.
  - Eigens geprüft sind drei Richtungen ohne Zahl, für die jede Figurenliste blind ist: „verletzt
    ist *keine* der beiden Schranken", „die Decke ist eine Möglichkeits- und keine
    Plausibilitätsgrenze", „nicht unplausibel, sondern unmöglich".
- Kein Browsertest (geplanter Lauf). Ersatz: headless Render der Karte in beiden Sprachen über
  dieselbe Sandbox, die `render coverage` für Labs benutzt, erweitert um `renderFormulaDetail`,
  `formulaAccordion` und `activateCourseLanguage`. Detail 16.986 Zeichen DE und 16.291 EN,
  Akkordeon 16.650 und 15.933, alle 26 geprüften Figuren je Sprache vorhanden, kein `undefined`,
  `NaN` oder `[object Object]`, keine Sprachvermischung in beide Richtungen.

## Vier bestehende Guards umgeschrieben (nicht gelockert)

`card isoflops extrapolation`, `card validation noise`, `card seed replication` und
`card eval overhead` pinnten ihre Position als Index *vom Ende* der Formelliste ihres Konzepts.
Das prüft zwei Dinge auf einmal: die Nachbarschaft, die ihre Kommentare begründen, und zusätzlich,
dass nichts angehängt werden darf — was die Regel „neue Karte ans Ende" direkt verbietet. Sie
prüfen jetzt `indexOf` plus direkten Vorgänger beziehungsweise Nachfolger und zusätzlich, dass die
Karte nicht an Position null steht, was die Kommentare tatsächlich behaupten. Das zusammenhängende
Tripel `isoflops-extrapolation` -> `validation-noise` -> `seed-replication` bleibt erzwungen.

## Externe Konstante

Der dichte BF16-Peak der B200 (2,25 PFLOP/s, mit Sparsity 4,5) steht in keinem Lecture-PDF und in
keinem Handout; er ist als Datenblattwert gekennzeichnet und mit einer Websuche gegen
Herstellerangaben geprüft. Die Karte schreibt diese Grenze in `dims` aus. Die beiden Aussagen, die
davon wirklich abhängen, sind gegen den genauen Wert robust: die Falsifikation des Aggregatfehlers
trägt für jeden Peak unter 3,0781 PFLOP/s — auch für die 2,5 PFLOP/s, die für GB200 je GPU
genannt werden.

## Nächster Hebel

Die A5-Laufzeitaussagen gegen dieselbe Brücke: A5 §6.4 beschreibt einen RL-Lauf mit festen
Rollout- und Trainingsschritten, und die Plattform rechnet dort Schritte und Gruppen, aber nirgends
die Rechenarbeit eines Rollouts gegen die eines Trainingsschritts. Prüffrage: nennt eine Aussage
über RL-Kosten eine Zeit, ein Budget oder eine Hardware, ohne dass irgendwo stünde, welcher Anteil
davon Generierung (Vorwärtsläufe mit KV-Cache) und welcher Gradientenarbeit ist?
