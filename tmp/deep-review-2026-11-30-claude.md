# v188 — Token Dropping ist eine Eigenschaft des Batches, nicht deiner Sequenz

Geplanter Lauf, 2026-11-30. Gebaut auf dem Kettenkopf v187 (`ae56d20`, Branch
`claude/deep-review-v187`) in einem neuen Worktree per `git worktree add -b`; der zugewiesene
Worktree `happy-lalande-d71ab1` stand auf v136 (`781cdad`). Ahnenprüfung über alle Spitzen in
`refs/heads`: keine außerhalb der Kette. Der Worktree des Kettenkopfs war sauber und seit dem
29. November unberührt, also keine laufende Session.

## Der Befund: die Folie war zitiert, ihr Satz war nicht gelesen

Lecture 4, Folie 34 ist die einzige Folie des Kurses, die sagt, was eine Routinggruppe beim
Serving **ist**. Sie sagt es in Worten, nicht in einer Formel, und der Satz ist echter Text im
PDF, keine Bildbeschriftung:

> Token dropping from routing happens at a batch level – this means that other people's queries
> can drop your token!

Die Plattform zitierte genau diese Folie bereits: `formulaRefs.moe_capacity` ist `"L4 S. 34"`.
Übernommen war davon aber nur das **Bild** — die Capacity-Formel. Der Satz, also die Hälfte, die
aus Capacity eine Eigenschaft des **Batches** statt der Sequenz macht, stand nirgends in der App.
Gesucht wurde nach `Batch-Ebene`, `batch level`, `Batchzusammensetzung`, `fremde Tokens`,
`anderer Nutzer`: null Treffer. Das bestehende Lab `moe-routing` rechnet Capacity und Overflow
durch — aber bei festem T = 8, also ausgerechnet in der Dimension, in der die Batchabhängigkeit
nicht existiert. Das ist derselbe Mechanismus, den v125 unter „Leerlauf-Parameter" gefunden hat.

Nebenbefund, nicht repariert: `pdftotext` findet im ganzen Lecture-4-PDF **kein einziges**
Vorkommen des Wortes „capacity". `expert_capacity` und `capacity_factor=1` stehen ausschließlich
in der eingebetteten Grafik. Die Karte `moe-capacity` zitiert also für ihre Gleichung eine Folie,
die diese Gleichung nie schreibt — die Grafik zeigt den Sachverhalt, der Text nicht. Das ist eine
bestehende Zitation und wurde nicht angefasst.

## Was gebaut wurde

**Formelkarte `moe-drop-ledger`** (DE/EN), in Lecture 4 direkt hinter `moe-capacity` und im Konzept
`moe-routing-capacity` an derselben Stelle. Die Gleichung ist das Drop-Ledger

    D = Σ_e max(0, L_e − C),   C = ⌈c_f · T · k / E⌉

und ihr Witz steckt im `max(0, ·)` je Expert: Die Summe sieht jeden Expert **einzeln**, also kann ein
freier Slot bei einem Expert einen Überhang bei einem anderen nicht aufnehmen. 133 → 134 Formeln.

**Lab `moe-batch-drop`** mit drei Ansichten, 70 → 71 Labs:

1. **Folie 34 als Ledger.** Die sechs Tokens der Folie, exakt wie gezeichnet: `the quick brown fox
   jumped over`, Router-Indizes 1 2 0 2 1 2, E = 3, k = 1. Bei c_f = 1 ist C = ⌈6/3⌉ = 2, die Lasten
   sind 1/2/3, D = 1 und „over" fällt heraus — **während bei Expert 0 ein Slot leer bleibt** und
   E · C = 6 genau so groß ist wie T · k = 6. Aggregiert hätte der Platz exakt gereicht.
2. **Dein Token unter Fremden.** Deine sechs Tokens (gleichmäßig verteilt, zwei auf Expert 2) plus
   eine fremde Anfrage, die ganz auf Expert 2 geht. Bei drei fremden Tokens und c_f = 1: Stehst du
   vorn im Batch, verlierst du **0** Tokens und die Fremden verlieren 2; stehst du hinten, verlierst
   du **2** und die Fremden **0**. Gleiche Gewichte, gleiche Eingabe, gleicher Capacity Factor.
3. **Wie groß ist das Risiko?** Bei unabhängigem gleichverteiltem Routing ist L_e randweise
   Bin(T, k/E), also σ/μ = √((E−1)/T) **exakt**. Der Erwartungswert des Overflows wird in
   geschlossener Form gerechnet, nicht simuliert. Bei festem c_f = 1 fällt die erwartete Drop-Rate
   von 18,2681 % (T = 32) auf 1,6489 % (T = 4.096), Faktor 11,0786 — und z bleibt dabei **exakt 0**,
   weil C = μ ist. Der Abfall gehört also der relativen Streuung, nicht dem standardisierten Abstand.

Der Kern, den die Folie nicht ausspricht: **ein Capacity Factor allein ist keine Sicherheitsangabe.**
c_f = 1,25 ist bei T = 64 ein Abstand von 0,7559 Standardabweichungen (4,5313 % erwartete Drops) und
bei T = 4.096 einer von 6,0474 — exakt das 8-fache, weil z mit √T wächst.

**Und die Grenze des Modells steht so hart im Lab wie sein Ergebnis.** Unter Unabhängigkeit wären
Drops bei großem Batch praktisch ausgeschlossen, und Folie 34 hätte kein Thema. Echtes Routing ist
gelernt und damit korreliert; ein Batch aus ähnlichen Anfragen konzentriert Last auf dieselben
Experten, und die mittelt sich nicht heraus. Die Tabelle ist eine **untere Schranke**, und die
Warnung der Folie ist eine Aussage über Korrelation, nicht über Schwankung. Der Guard verlangt
genau diese drei Teile in beiden Sprachen.

## Der Guard-Block `card moe drop ledger`

143 → 144 Blöcke, 303 Prüfungen. Drei Behauptungen, jede belegt statt behauptet:

1. **Das Beispiel der Folie, auf zwei Wegen.** Die Drop-Zahl entsteht einmal als Ledger-Summe
   Σ max(0, L_e − C) und einmal, indem der Batch der Reihe nach abgelaufen wird und gezählt wird,
   was keinen Slot findet. Die beiden Wege teilen keine Zeile.
2. **Der Antwortschlüssel bewiesen, nicht behauptet.** Die Karte sagt: Bei c_f = 1 ist nur die
   perfekt ausbalancierte Gruppe verlustfrei. Ein Antwortschlüssel ist eine Behauptung wie jede
   andere, deshalb zählt der Guard **alle 3⁶ = 729** Routings der sechs Tokens durch: D = 0 für
   genau die 90 balancierten, D > 0 für alle übrigen — in beiden Richtungen.
3. **σ/μ gegen einen zweiten Rechenweg.** Die Identität σ/μ = √((E−1)/T) wird nicht aus der
   geschlossenen Form wiederholt, sondern gegen die aus der pmf summierten Momente
   (Σ j²p − μ²) gehalten. Der Erwartungswert des Overflows wird zusätzlich gegen die exakt
   äquivalente Identität E[max(0, L−μ)] = ½·E|L−μ| geprüft — eine andere Formel für dieselbe Zahl,
   über den ganzen Träger statt über den Schwanz.

## Funde an eigener Arbeit

Der wertvollste Teil des Laufs. Acht Stück, alle von Maschinen gefunden, nicht von mir:

- **Namenskollision.** Das Präfix `mbd` gehörte bereits `microbatch-denominator` — samt eigenem
  `mbdStageMarkup`. `sliceDeclaration` zog daraufhin die fremde Funktion, und die volle Suite starb
  an `ReferenceError: mbdRead is not defined`. Dieselbe Kollision hatte vorher einen scheinbar
  fremden Fehler erzeugt (`microbatch-denominator.transferAnswer 025`), den ich fast für
  vorbestehend gehalten hätte. Mein ganzer Namensraum heißt jetzt `bdr`.
- **Ein Regler, den der Sweep nicht sehen kann.** Der Guard `lab prose anchors` probiert an einem
  `type="range"` nur `min`, `max` und `Math.round((min+max)/2)`. Bei min = 0,5 und max = 2 sind das
  0,5, 1 und 2 — denn `Math.round(1,25) = 1`. Ausgerechnet c_f = 1,25, der Wert, den die Prosa
  zitiert, war damit unerreichbar. Selects werden dagegen vollständig durchgezählt, also ist der
  Capacity Factor jetzt ein Select. Ein Range-Regler mit nicht-ganzzahligen Schritten versteckt
  seine interessanten Werte vor dem Sweep.
- **Die deutsche Dezimalkollision.** Das Kartenbeispiel schrieb `max(0,1−2)` — auf Deutsch liest
  sich das als max(0,1 − 2). Jetzt Semikolon im Deutschen, Komma plus Leerzeichen im Englischen;
  beide Zahlenströme bleiben identisch, also prüft die Sprachparität weiter dieselbe Folge.
- **Eine Toleranz, die enger war als die Messung.** Der zweite Rechenweg summiert bei T = 4.096
  eine pmf über 4.097 Terme; der größte relative Abstand liegt bei 5,629·10⁻⁹ auf σ. Die
  Toleranzen sind jetzt gemessen, und der Guard verlangt zusätzlich, dass jede mindestens 50-mal
  weiter ist als der real gemessene Abstand — sonst wäre sie eine verkleidete Gleichheit oder ein
  verkleideter Freifahrtschein.
- **Ein Verhältnis, das exakt 8 war.** Meine Zusicherung `z(4096) > 8 · z(64)` schlug fehl, weil
  das Verhältnis *exakt* 8 ist — und genau das ist das √T-Gesetz. Statt einer Ungleichung steht
  dort jetzt das Gesetz.
- **Zwei vertauschte Zahlenpaare** zwischen Deutsch und Englisch („Lecture 4 … Folie 34" gegen
  „slide 34 … lecture 4", und „bei T = 64 … 0,7559" gegen „0.7559 … at T = 64"). Die
  Reihenfolgeprüfung der Sprachparität hat beide gefangen.
- **Ein Panel ohne rohe Textknoten.** Mein Markup schickt jede Zeichenkette durch `localizedUi`,
  also fand die aus v187 übernommene Textknoten-Prüfung **null** Knoten und wäre stumm
  durchgelaufen. Sie liest jetzt, was das Panel wirklich benutzt — seine `localizedUi`-Argumente —
  und verlangt zusätzlich, dass außerhalb davon kein deutsches Wort im Markup steht.
- **Die Tabelle widersprach ihrem eigenen Kasten.** Erst der Blick auf den tatsächlich gerenderten
  Text zeigte es: Auf der ursprünglichen Leiter [8, 16, 64, 256, 1024, 4.096] **steigt** die Drop-Rate
  bei c_f = 1,25 von T = 8 (7,9914 %) auf T = 16 (9,1540 %) — während der Kasten darunter erklärt,
  warum sie fällt. Ursache ist die Aufrundung: bei T = 8 ist ⌈1,25 · 8/8⌉ = 2 statt 1,25, also ein
  vierfach überhöhter Abstand. Nachgemessen war die Leiter bei **4 von 7** Capacity Factors nicht
  monoton. Die neuen Sprossen sind Vielfache von 32, und weil jeder angebotene c_f ein Vielfaches von
  ¼ ist, ist c_f·T/E auf jeder Sprosse ganzzahlig: Das ⌈·⌉ rundet nie, und bei allen sieben
  Einstellungen fällt die Rate monoton. Der Guard prüft seither **beide** Hälften bei **jedem** c_f.
  Kein Zahlen-Guard hätte das gefunden — es stand nur im gerenderten Text.
- **Zwei Operatoren im Leerlauf, aus dem Mutationstest.** `Math.ceil` → `Math.floor` und ein
  fallengelassenes `k` überlebten beide: In allen Einstellungen des Labs ist T·k/E eine ganze Zahl
  und k = 1, also sind beide dort unsichtbar — dieselbe Falle wie in v125. Sie werden jetzt direkt
  gegen die Gleichung der Karte geprüft, auf einem Gitter mit gebrochenem Quotienten und k ≠ 1.
  Und das Verschieben von `BDR_FOREIGN_EXPERT` ändert **keine einzige Zahl** (deine sechs Tokens
  liegen gleichmäßig auf allen drei Experten) — kaputt geht nur die Prosa, die „Expert 2" beim
  Namen nennt. Die beiden Stellen, die ihn nennen, sind jetzt an die Konstante gebunden.

## Mutationstest

45 Mutationen über den neuen Block, gefahren auf der Schlankfassung nach
[[cs336-guard-suite-slim-harness]] (0,6 s je Lauf statt rund 15 Minuten):

- **41 gefangen**, **0 entkommen**, **1 beweisbar inert**, **3 grüne Kontrollen**,
  Kontrolle vor und nach dem Lauf grün.
- Die inerte: den Schwanz bei `j = C` statt `j = C+1` beginnen zu lassen. Der Term bei j = C ist
  (C − C)·P = 0, die Summe also arithmetisch dieselbe. Der Grund ist **gemessen** (der Guard
  verlangt, dass dieser Term null ist) und nicht bloß vermutet — das ist der Unterschied zwischen
  „inert" und „Lücke".
- Die drei Kontrollen: ein Kommentar im Lab-Code, eine Konstante eines **fremden** Labs
  (`MLA_SHAPE`), ein doppeltes Leerzeichen in einem Kommentar. Alle drei blieben grün, der Block
  greift also nicht über seinen Gegenstand hinaus.
- Die acht zunächst entkommenen Mutationen wurden **geschlossen**, nicht gestrichen, und für die neu
  gefundene Monotonie-Lücke kam eine eigene Mutation dazu (eine Sprosse, die durch E teilbar ist und
  auf der das ⌈·⌉ trotzdem rundet): sechs echte
  Lücken (Ceiling, k, die beiden Konstanten der Fremd-Ansicht, die vom Text zitierte Batchgröße und
  der vom Text zitierte Capacity Factor), eine falsch gebaute Mutation (sie entfernte die Hälfte
  nicht, die ihr Name behauptete) und die eine beweisbar inerte.

## Kein Browsertest

Geplanter Lauf, `preview_start` ist unbeaufsichtigt gesperrt. Ersatz: **588 headless Renders**
(294 Zustände × 2 Sprachen, also jede Kombination aus 3 Ansichten, 7 Capacity Factors, 7 fremden
Lasten und 2 Reihenfolgen). Geprüft wird je Zustand: kein `NaN`, kein `undefined`, kein
uninterpoliertes Template, kein `[object`, 1.960 zurückgelesene Daten-Anker, beide Sprachen drucken
dieselben Zahlen in derselben Reihenfolge, und kein Umlaut und kein deutsches Wort überlebt in den
englischen Render. Dazu der eingebaute Render-Sweep der Suite mit 9 Ankern und 3 `forbid`-Ankern.

## Cache

**v163 → v164** (sw.js zweimal, index.html, README; README-Zählungen 133 → 134 Formeln und
70 → 71 Labs).

## Was das für den Lernpfad bedeutet

Die Plattform konnte Expert Capacity vorher ausrechnen und hat sie als Eigenschaft einer Sequenz
gelehrt. Nach diesem Lauf steht daneben, was sie wirklich ist: ein Budget je Expert **je
Routinggruppe**, und die Routinggruppe ist beim Serving ein Batch, in dem fremde Anfragen stehen.
Das ist genau die Art Wissen, die in einer Prüfung oder im Assignment nicht als Formel abgefragt
wird, sondern als Erklärung — „warum liefert dasselbe Modell bei Temperatur 0 zwei Antworten?" —
und die vorher nirgends in der App beantwortbar war.

## Weiter offen

L15 (RLHF, noch kein Lab), L11 S. 48, Lingle Tab. 7 λ = 0. Dazu neu aufgefallen und bewusst
liegengelassen: `moe-capacity` zitiert L4 S. 34 für eine Gleichung, die auf dieser Folie nur als
Grafikbeschriftung steht — eine saubere Quelle dafür wäre nachzutragen.
