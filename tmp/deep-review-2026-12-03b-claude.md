# Deep Review 2026-12-03 (b) — v191

**Das Lab zu `bon-kl-budget`: was 1024 Samples kosten, und wo sie unschlagbar sind**

Kettenkopf vorher: v190 (`601e08c`, Branch `claude/quirky-mclaren-77cc05`). Gebaut in einem neuen
Worktree per `git worktree add -b` im Scratchpad, Branch `claude/deep-review-v191`. Der zugewiesene
Worktree stand auf v136 (`781cdad`). Ahnenprüfung über `refs/heads` und `refs/remotes`: **keine**
Spitze außerhalb der Kette — `origin/main` (`dce0496`) ist seit dem v136-Merge Vorfahre. Der
Haupt-Checkout steht seit dem 29. Juli auf `1461c41` und trägt uncommittete Codex-Arbeit; nur per
`git status` angesehen, nicht angefasst.

## Den notierten Hebel erst nachgemessen

v190 hat drei Hebel notiert. Bevor einer gebaut wurde, sind alle drei geprüft — die Lehre aus
[[cs336-metric-is-a-suspicion]], dass eine Kennzahl ein Verdacht und kein Befund ist:

| notierter Hebel | gemessen | Ergebnis |
|---|---|---|
| L11 S. 48 | `RMSNorm-Gain` 33 Treffer in `index.html`, 13 in `i18n-en.js`; `Lion`, `Squared ReLU`, `Zero-Query` alle vorhanden | abgedeckt (v183) |
| Lingle Tab. 7 | „Lingle Tab. 7" und „Lingles Anhang A.4 (Tab. 7)" werden zitiert | abgedeckt |
| Lab zu `bon-kl-budget` | `bon-kl-budget` kommt viermal vor, alle als Karte; kein Lab | **offen** |

Der dritte war der einzige offene, und er ist derjenige, den v190 ausdrücklich so benannt hat:
„Kein Lab: die Karte trägt Beispiel, Selbstcheck und Antwortschlüssel; ein Lab wäre der nächste
Hebel."

## Der Befund: die Karte nennt die Frage, ohne sie zu beantworten

Die Karte druckt für n = 1024 drei Zahlen — KL 5,932448 Nats, Gewinn 3,248240·σ, Grenze 3,444546·σ —
und nennt im Fallstrick, dass die 94,30 % „für einen normalverteilten Reward" gelten. Was sie nicht
beantwortet: **wovon hängt diese Ausnutzung ab?** Die naheliegende Lesart ist „von n" — die Zahlen
der Karte stehen alle bei n = 1024, und die Ausnutzung steigt mit n. Das ist falsch, und zwar auf
eine Weise, die für A5 unmittelbar zählt.

Sie hängt an der **Form des Rewards**. Gerechnet, nicht behauptet:

**Bei einem binären Verifier — dem Fall von Lecture 16 und A5 — ist Best-of-n nicht nahe an der
Optimalpolicy von S. 56, sondern exakt dieselbe Verteilung.** Ein zweistufiger Reward hat genau eine
Kennzahl, die eine Policy verschieben kann: die Trefferrate. Der Tilt π_ref·exp(r/β) legt auf jede
richtige Antwort das Gewicht e^(1/β) und lässt die Verhältnisse innerhalb beider Klassen unberührt.
Best-of-n tut dasselbe. Also gibt es zu jedem n ein β mit

    e^(1/β) = q(1 − p) / ((1 − q)p),   q = 1 − (1 − p)^n

bei dem beide Policies identisch sind; bei p = 0,5 ist das exakt 2^n − 1. Die Ausnutzung ist dort
bei **jedem** p und **jedem** n genau 100 %, nicht fast — geprüft an allen 40 angebotenen
Einstellungen, und zwar **vorwärts** über den Tilt statt über die Umkehrung der KL, weil der
Vergleich sonst zirkulär wäre.

Die 5,6990 Prozentpunkte des stetigen Falls sind damit keine Aussage über Best-of-n.

## Die Gegenrichtung, gemessen statt behauptet

Dass „zwei Stufen" die entscheidende Grenze ist, braucht die andere Richtung: bei mehr als zwei
Stufen muss echter Spielraum da sein, sonst unterscheidet die Aussage nichts. Auf einer
gleichverteilten Leiter mit L Stufen (Rewards 0 … L − 1, Gewinn über dem Referenzmittel (L−1)/2):

| L | n = 2 | n = 4 | n = 8 | n = 64 |
|---|---|---|---|---|
| 2 (= Verifier bei p = ½) | 100,0000 % | 100,0000 % | 100,0000 % | 100,0000 % |
| 3 | 97,7299 % | 99,3152 % | 99,9692 % | 100,0000 % |
| 4 | 96,7097 % | 99,0535 % | 99,9185 % | 100,0000 % |
| 8 | 95,4256 % | 98,7823 % | 99,8353 % | 100,0000 % |
| 16 | 94,9672 % | 98,7102 % | 99,8080 % | 100,0000 % |
| stetig (normal) | 90,7749 % | 91,2493 % | 91,7234 % | 93,0154 % |

Zwei Dinge daran sind der eigentliche Inhalt der dritten Ansicht. **Erstens:** die L = 2-Zeile ist
exakt eins, jede Zeile darüber echt darunter — die Zahl der Stufen ist der Regler. **Zweitens:** die
Leiter ist schon bei n = 64 nicht mehr von 100 % zu unterscheiden, der stetige Fall bei n = 4096 noch
5,2179 Prozentpunkte davon entfernt. Der Grund ist die **Beschränktheit nach oben**: Best-of-n zieht
auf einer Leiter irgendwann fast sicher die beste Antwort, während der Tilt bei einem normalverteilten
Reward immer noch weiter in die obere Flanke greifen kann. Die Zahl der Stufen ist der Regler, die
Beschränktheit der Flanke die **Geschwindigkeit** — und das steht so im Grenzen-Kasten des Labs, in
beide Richtungen.

### Dabei einen eigenen Überclaim gefunden und korrigiert

Die erste Fassung der Kästen behauptete, Best-of-n erreiche die Grenze „nie". Das ist falsch: E[max
von n] ~ √(2·ln n) und √(2·KL) = √(2·ln n − 2 + 2/n) teilen ihren führenden Term, die Ausnutzung läuft
also gegen eins — nur extrem langsam. Der Satz wurde zu einer Aussage über die **Rate**, mit Zahlen,
die der Guard halten kann: bei jeder angebotenen Breite unter eins; der Vierfachschritt von 1024 auf
4096 bringt 0,4811 Prozentpunkte, der nächste nur noch 0,4012.

Eine erste Korrektur nannte dafür „97,5371 % bei n ≈ 10¹²". Auch die musste raus, und zwar aus einem
Grund, den der Guard selbst gemeldet hat: bei n = 2⁴⁰ liegen die beiden Integrationswege 2,5
Prozentpunkte auseinander (97,54 gegen 99,99), weil Φ^(n−1) dort an der Gleitkommaauflösung von Φ
nahe eins hängt. Bis n = 10⁶ stimmen beide Wege auf acht Stellen überein, deshalb ist 16.384 eine
Zahl, für die ein Guard geradestehen kann — und der Block prüft diese Übereinstimmung jetzt, statt
sie zu unterstellen. **Eine Zahl, die zwei Wege verschieden ausrechnen, darf nicht gedruckt werden,
auch wenn beide Wege plausibel aussehen.**

## Der zweite Preis, den die Karte nicht nennt

Für **denselben** Gewinn braucht der Tilt weniger Budget, nicht gleich viel. Bei n = 1024 ist
Gewinn²/2 = 5,275530 statt 5,932448 Nats, also **11,0733 % weniger** — und dazu eine Generierung
statt 1024. Best-of-n zahlt zweimal. Im Verifier-Fall fällt die erste Hälfte weg und nur die zweite
bleibt: GRPO kauft dort nicht Reward je Nat, sondern den Zeitpunkt der Zahlung.

Und die Formel der Karte ist im Verifier-Fall die falsche Schätzung. Bei p = 0,5 und n = 1024 nennt
sie 5,932448 Nats, der wirkliche KL ist 0,693147 — Faktor **8,5587** zu groß; bei p = 0,8 sind es
26,5858. Wer sein KL-Budget nach der Formel bemisst, hält für teuer, was fast nichts kostet.

## Fund beim Bauen — in der Arithmetik, nicht im Modell

Die erste Fassung rechnete die Odds als Verhältnis `(1−w)(1−p)/(w·p)` und meldete bei p = 0,5 und
n ≥ 1024 einen **entarteten** Tilt („β = 0, q ist schon eins"). Das war ein Gleitkomma-Artefakt: die
Fehlwahrscheinlichkeit 0,5^1024 = 5,56·10⁻³⁰⁹ ist darstellbar, ihr Kehrwert 1,8·10³⁰⁸ liegt knapp
über `Number.MAX_VALUE`, und das Verhältnis lief auf `Infinity`. Mathematisch ist dort nichts
entartet: in Logs gerechnet — ln((1−p)^n) = n·ln(1−p), ohne Unterlauf — ist

    1/β = ln1p(−w) − (n − 1)·ln(1 − p) − ln p

an **jeder** Einstellung endlich und positiv; bei p = 0,5 und n = 4096 sind es ganz gewöhnliche
β = 0,000352. Der entartete Zweig ist gelöscht. Wo e^(1/β) den Double-Bereich verlässt, druckt das
Lab die Potenz von e statt des Wortes „unbeschränkt".

Der Guard verlangt jetzt die **stärkere** Aussage — endliches positives β überall —, die vorher
falsch war, und verbietet den alten Zweig ausdrücklich. Bemerkenswert daran: der erste Guard-Entwurf
verzweigte auf `q >= 1` und meldete deshalb einen Defekt bei p = 0,1, n = 1024, wo gar keiner war
(dort ist die Fehlwahrscheinlichkeit 1,5·10⁻⁴⁷, q in einem Double exakt eins, und β = 0,009084 völlig
normal). Die falsche Verzweigung hätte **genau den einen** Fall verdeckt, der wirklich kaputt war.

## Gebaut

- Lab **`bon-kl-ledger`** (Modul `alignment`, 18 min, DE/EN), drei Ansichten:
  1. **Das Budget** — Rewardmodell × n: die Formel der Karte gegen den wirklichen KL, die Lücke, und
     was 4n kostet. Mit den Decken: ln K bei endlich vielen Antworten, ln(1/p) beim Verifier.
  2. **Was es kauft** — stetiger Reward: KL, Gewinn in σ, Grenze, Ausnutzung; und der Kasten
     „Best-of-n zahlt zweimal".
  3. **Die Grenze** — binärer Verifier: q, KL, Decke, beste Trefferrate bei genau diesem Budget,
     Ausnutzung (100 %), das äquivalente β und sein Gewicht; darunter die Stufentabelle oben.
- Vier-Fragen-Transfer-Kurzcheck mit Antwortschlüssel; Transferfrage über zwei Läufe (RLHF mit
  gelerntem Reward-Modell gegen A5s RLVR mit Verifier), in der genau die Verwechslung steckt, die
  der Befund auflöst.
- Verdrahtet in Lecture 15 und im Alignment-Modul (Stage A5) — dieselbe Verdrahtung, die
  `bon-difficulty-filter` hat. **72 → 73 Labs.**
- Der erste Guard-Entwurf verlangte einen Eintrag in `ASSIGNMENTS`, und das war die falsche
  Konstante: `alignment` ist eine **Modul**-ID, die Assignments heißen a1 bis a5, und ihre
  `missions`-Listen führen gar keine Labs. Verwandt mit
  [[cs336-lab-namespace-collision]] — ein Name, der in zwei Konstanten vorkommt.

## Der Guard-Block `lab bon kl ledger` (963 Prüfungen)

- Die Kartenformel gegen die **Beta(n,1)-Erwartung, die sie abkürzt**, an allen acht Breiten.
- E[max von n Normalen] gegen die **geschlossenen Formen** für n = 2 … 5 und überall gegen ein
  zweites (Tail-)Integral.
- Der K-Atom-KL gegen eine **exakte BigInt-Zählung aller K^n Zugtupel**; die Rangzählung
  j^n − (j−1)^n selbst für K ≤ 4, n ≤ 5 brute-force gegen alle Tupel geprüft.
- Die Trefferrate gegen eine **Aufzählung aller 2^n Zugfolgen** — in BigInt, weil die Float-Summe
  bei p = 0,3 und n = 6 um 1,1·10⁻¹⁵ daneben lag, also mehr als die geschlossene Form selbst: die
  „zweite Route" hätte ihre eigene Akkumulation gemessen.
- Die Identität **vorwärts** über den Tilt, nicht über die Umkehrung der KL.
- Die drei Zahlen, die nur in Prosa stehen und von keiner gedruckten Zelle getragen werden (0,4811,
  0,4012, 5,2179), eigens gepinnt — samt der Forderung, dass der zweite Schritt kleiner ist als der
  erste und dass beide Integrationswege an diesen n übereinstimmen.
- Die Leiter mit der Forderung, dass der bisektierte Tilt das gematchte Budget **wirklich trägt**
  und dass sein KL in θ monoton ist — ohne das vergleicht die Quotientenspalte gegen nichts.
- Decken werden als **erreicht** verlangt, nicht nur als respektiert (ln 4 bei K = 4, ln 2 bei
  p = 0,5), und die Flachheit zwischen n = 1024 und 4096 ist eigens geprüft.
- Jede Toleranz mindestens **50-fach** über ihrem gemessenen Abstand; der Block misst das selbst
  und fällt sonst. Eine erste Fassung war bei `routes` nur 9-fach (5,53·10⁻¹⁰ gegen 5·10⁻⁹), weil
  das Lab ein 40.000-Schritt-Gitter benutzt und der Guard 240.000 mit einem Knick bei null.
- **Beide Zahl-Locales gerendert**, nach dem Muster von `dhDeApi`: `renderApi` verdrahtet `en-US`
  fest, also sieht ein darauf gebauter Guard den deutschen Render nie — und Deutsch schreibt
  0,040656, wo Englisch 0.040656 schreibt, mit dem Punkt als Tausendertrenner. Der Block baut einen
  zweiten Kontext mit getauschtem Locale-Stub und verlangt, dass die beiden Renders **verschieden**
  sind, sonst wäre „beide Locales" ein zweimal gezählter Render.
- Nebenbefund daraus: `data-`Anker aus `fixedNum` sind locale-abhängig (1024 → „1.024" im
  Deutschen). Die sieben ganzzahligen Anker des Labs sind jetzt locale-frei.
- Registriert in `renderLabs` mit `controls`, also hält der Render-Sweep die Regel aus
  [[cs336-mutation-test-blind-spots]]: das Rewardmodell gehört nur zur Budget-Ansicht, K nur zum
  Atom-Modell, p nur dorthin, wo ein Verifier gerechnet wird — und was nichts bewegt, wird
  ausgeblendet. 416 statt 1.800 Zustände, weil jeder abhängige Regler außerhalb seiner Ansicht zwei
  Werte anbietet.

## Mutationstest

**40 Mutationen, 40 gefangen, 0 entkommen, 0 inert**, drei grüne Kontrollen, Kontrolle vor und nach
dem Lauf grün. Gefahren an einer Kopie des Worktrees; nach jeder Mutation wird die Schlankfassung neu
gebaut, sonst liefe die nächste Kontrolle gegen den vorigen Mutanten und meldete einen Phantomfang
([[cs336-mutation-test-blind-spots]]). Ein Fang zählt nur, wenn die Fehlerzeile mit dem Namen des
neuen Blocks beginnt.

34 Mutationen treffen das Lab: jede Konstante und jeder Operator der sieben Modellfunktionen, beide
Richtungen der Rechenwege (`bklBound`, `bklAtomWeights`, `bklLadderKl`, `bklBinaryQ`, `bklDiv`,
`bklCap`, `bklQAtKl`, `bklLogOdds`, `bklBeta`, `bklTilt`, `bklLadder`, `bklEmax`, `bklFrontier`,
`bklGaussRatio`, `bklModelKl`, das Simpson-Gewicht der CDF-Tabelle), vier gedruckte Zellen
(vertauschte Lücke, fehlender Faktor 2 im Budget, Decke bei ln(K+1), Ausnutzung statt Abstand), die
Verdrahtung (Lecture 15, Modul, Antwortschlüssel), zwei Reglerlisten, der wieder eingesetzte
entartete Zweig und der englische Kasten ohne 2^n − 1.

**Sechs treffen den Guard selbst**, damit die Gegenprobe nicht ungeprüft bleibt: die geschlossene
Form für n = 2 verdoppelt, die exakte Rangzählung ohne Exponent, der Nenner der Zugfolgen-Aufzählung
um eins verschoben, der vorwärts gebaute Tilt mit falschem Vorzeichen, **beide Render-Kontexte auf
Englisch** (die „beide Locales"-Prüfung muss das melden) und die Toleranz-Selbstprüfung auf einen
Faktor gesetzt, den keine Toleranz erfüllt. Alle sechs schlagen an.

## Kein Browsertest

Geplanter Lauf, `preview_start` gesperrt ([[cs336-unattended-no-preview]]). Ersatz: alle drei
Ansichten headless in **beiden Zahl-Locales** gerendert, jede gedruckte Zahl in Reihenfolge
zurückgelesen; dazu der Render-Sweep der Suite über alle 416 Zustände und `english render` /
`formula field fallthrough` für die englische Seite.

## Cache

**v166 → v167** (sw.js zweimal, index.html, README; README-Zählung 73 Labs).

## Was das für den Lernpfad bedeutet

Wer A5 fährt, hat zwei Hälften vor sich, die dieselbe Vokabel benutzen und verschiedene Dinge
bedeuten. In der DPO-Hälfte ist der Reward ein gelerntes Modell mit einer Flanke: dort ist
Best-of-n eine Baseline, die 94,3010 % des Möglichen holt und 11,0733 % zu viel Budget dafür
bezahlt, und Overoptimization ist ein echtes Risiko. In der RLVR-Hälfte ist der Reward ein
Verifier: dort holt Best-of-n 100 % und es gibt nichts zu verbessern — das Argument für GRPO ist
dort allein, dass es einmal im Training zahlt statt n-mal je Anfrage. Diese Unterscheidung steht auf
keiner Folie des Kurses, und sie ist genau die, an der die Transferfrage des Labs hängt.

## Weiter offen

`moe-capacity` zitiert L4 S. 34 für eine Gleichung, die dort nur als Grafikbeschriftung steht (seit
v190 notiert). Der repo-weite Hebel aus [[cs336-german-decimal-sweep]]: die übrigen Labs benutzen
`toFixed` mit Dezimalpunkt neben Prosa mit Dezimalkomma; `decay-horizon` ist die Vorlage.
`origin/main` ist Vorfahre der Kette, die Kette aber ungepusht — **Pushen bleibt beim Menschen.**
