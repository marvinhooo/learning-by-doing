# v190 — Best-of-1024 als Policy: was Lecture 15 S. 54 in KL kostet

Geplanter Lauf vom 2026-12-03. Derselbe Lauf hat zuerst v189 abgeschlossen (Bericht
`tmp/deep-review-2026-12-01-claude.md`), danach den zugewiesenen Worktree `quirky-mclaren-77cc05`
per `git merge --ff-only` auf v189 geholt und v190 dort gebaut.

## Der Befund

Lecture 15 S. 54 listet unter „Some reasonable stuff people thought about“ — den Wegen, die man vor
DPO ausprobiert hat — wörtlich „Train a reward model, get 1024 LM outputs, take the best one.“ Die
Folie rechnet nichts daran. S. 56 gibt die geschlossene Optimalpolicy des KL-regularisierten Ziels,
S. 63–64 warnen vor Overoptimization.

In der App standen das Ziel (`rlhf-objective`), die KL-Karte und die DPO-Herleitung. Overoptimization
kam nur als Selbstcheck-Frage vor („Woran würdest du Reward Overoptimization in einem Trainingslauf
erkennen?“) — eine qualitative Aussage ohne Zahl. Suche nach `1024 LM`, `ln n − (n−1)/n`, KL eines
Best-of-n: null Treffer.

Dabei ist Best-of-n die eine Policy, deren Abstand zur Referenz man ohne Training ausrechnen kann —
und damit der natürliche Maßstab dafür, was eine Nat KL im Ziel von S. 56 wert ist.

## Was die Karte rechnet

| n | KL (Nats) | Gewinn (σ) | Grenze σ√(2·KL) | Anteil |
|---|---|---|---|---|
| 2 | 0,193147 | 0,564190 | 0,621526 | 90,77 % |
| 1024 | 5,932448 | 3,248240 | 3,444546 | **94,30 %** |
| 4096 | 7,318010 | 3,626082 | 3,825705 | 94,78 % |

- **KL(π_BoN ‖ π_ref) ≤ ln n − (n − 1)/n.** Bei stetigem Reward ändert Best-of-n die
  Wahrscheinlichkeit einer Antwort im Quantil u um den Faktor n·u^(n−1); der KL ist der Erwartungswert
  seines Logarithmus unter Beta(n; 1).
- **Die Grenze ist S. 56.** Der Tilt π_ref·exp(r/β) verschiebt einen normalverteilten Reward um σ²/β und
  kostet σ²/(2β²) Nats, also Gewinn = σ·√(2·KL). Keine Policy mit derselben KL holt mehr.
- **Best-of-n liegt fast auf der Grenze und zahlt bei jeder Anfrage.** Jede Vervierfachung von n kostet
  ln 4 − 3/(4n) Nats (1,3856 bei n = 1024), aber viermal so viel Inferenz. Eine trainierte Policy zahlt
  einmal. Best-of-n ist deshalb die ehrliche Baseline eines RLHF-Laufs, selten das Produkt.

## Fund an eigener Arbeit: der erste Satz des Fallstricks war falsch

Der Entwurf sagte, ln n − (n − 1)/n sei „exakt, wenn verschiedene Antworten verschiedene Rewards
haben“. Erst die zweite Rechnung im Guard zeigte, dass das für endlich viele Antworten nicht gilt:

| n | K = 2 | K = 64 | K = 1024 | K = 32.768 | Formel |
|---|---|---|---|---|---|
| 8 | 0,667588 | 1,203777 | — | 1,204442 | 1,204442 |
| 1024 | — | — | 5,891793 | 5,932408 | 5,932448 |

Mit K gleich wahrscheinlichen Antworten, alle mit verschiedenem Reward, liegt der KL **bei jedem K
darunter** und nähert sich der Formel erst im Grenzfall. Die Formel ist der stetige Grenzwert, keine
Eigenschaft verschiedener Rewards. Bei langen Sprachmodell-Antworten und einem stetigen Reward-Modell
ist der Grenzfall fast erfüllt; bei einem **binären Verifier** (A5, Lecture 16) dagegen nicht: dort ist
der KL höchstens ln(1/p), bei p = 0,5 und n = 1024 also 0,6931 statt 5,9324 — die Formel überschätzt um
Faktor 8,56. K = 2 ist genau der binäre Verifier bei p = ½; das ist die dritte Rechnung, an der der
Guard den binären KL festmacht.

Karte entsprechend geändert: `expr` mit ≤ statt =, Lesart „höchstens … Gleichheit, wenn keine einzelne
Antwort nennenswerte Wahrscheinlichkeit hat“, Beispiel „bei stetigem Reward gilt Gleichheit“, und der
Fallstrick nennt die 0,0407 Nats bei n = K = 1024.

## Gebaut

- Formelkarte `bon-kl-budget` (DE/EN mit eigener `expr`, `latex` und `aliases`), Lecture 15 direkt
  hinter `dpo`, im Konzept `rlhf`, Seitenverweis „L15 S. 54, 56, 63–64“. 135 → 136 Formeln.
- Der erste Platz — zwischen `rlhf-objective` und `dpo-derivation`, nach Folienreihenfolge 54 vor 56 —
  brach die vorhandene Prüfung `card dpo derivation`, die die Kette Ziel → Herleitung → DPO-Loss
  geschlossen hält. Die Ablehnung war richtig: die Karte braucht den Tilt von S. 56, den erst die
  Herleitung einführt. Hinter `dpo` steht sie dort, wo die Lecture mit S. 63–64 weitergeht.
- Kein Lab: die Karte trägt Beispiel, Selbstcheck und Antwortschlüssel; ein Lab wäre der nächste Hebel.

## Der Guard-Block `card bon kl budget` (275 Prüfungen)

- KL-Formel gegen den Erwartungswert, den sie abkürzt (Simpson unter Beta(n; 1)), an 8 Breiten.
- E[max von n Standardnormalen] auf zwei Wegen (Dichte- und Tail-Integral), beide verankert an den
  geschlossenen Formen für n = 2 … 5; JavaScript hat kein `erf`, also baut der Guard Φ selbst.
- Der Tilt von S. 56 numerisch integriert bei vier β: Mittel 1/β, KL 1/(2β²), Gewinn = √(2·KL).
- Best-of-n unter der Grenze überall und zu ihr hin steigend.
- Binärer KL gegen eine **Aufzählung aller Ziehungsfolgen** auf einer Vier-Antworten-Stütze bei drei
  Verifiern und n = 1 … 6; dazu die K-Atome als Grenzwertnachweis.
- Jede Toleranz mindestens 50-fach über ihrem **gemessenen** Abstand; der Guard misst und prüft das
  selbst (der Tail-Weg hat einen Knick bei 0 und liegt 3,77·10⁻¹⁰ neben dem Dichte-Weg — eine erste
  Toleranz von 10⁻⁹ wäre nur 2,65-fach gewesen).
- Jede gedruckte Zahl in Beispiel, Antwort, Fallstrick, Check und Variablen in Reihenfolge, in beiden
  Sprachen.

## Mutationstest

41 Mutationen: **37 vom neuen Block gefangen, 0 entkommen**, 1 von einer vorhandenen Prüfung gefangen
(abgelöster deutscher Antwortschlüssel), 3 grüne Kontrollen, Kontrolle vor und nach grün. Sechs der
Mutationen treffen den Guard selbst (geschlossene Form, Tilt, KL-Formel, ungemessene Toleranz,
gekürzter Foliensatz, doppelt gezählter Knick) — die Gegenprobe ist also ihrerseits geprüft. Einmal an
einer Kopie gefahren, dann unverändert im echten Worktree.

## Kein Browsertest

Geplanter Lauf. Die Karte hat kein Lab; der Render-Sweep der Suite und `formula field fallthrough`
prüfen die englische Karte, und v189 hat gezeigt, dass letzterer eine fehlende englische `expr` findet.

## Cache

**v165 → v166** (sw.js zweimal, index.html, README; README-Zählung 136 Formeln).

## Was das für den Lernpfad bedeutet

Wer A5s DPO-Teil mit β = 0,1 fährt, hat für β kein Gefühl, solange KL nur als Strafterm dasteht. Die
Karte gibt ihm eine Einheit: Best-of-1024 kostet 5,93 Nats und holt 3,25σ — und jede Policy, die ein
RLHF- oder DPO-Lauf erzeugt, muss sich an dieser Kurve messen lassen. Gleichzeitig steht dort, warum
derselbe Rechenweg im binären RLVR-Fall aus Lecture 16 und A5 fast nichts sagt.

## Weiter offen

Ein Lab zur Karte (Regler n, Reward-Verteilung, binärer Verifier mit p); L11 S. 48; Lingle Tab. 7
λ = 0; `moe-capacity` zitiert L4 S. 34 für eine Gleichung, die dort nur als Grafikbeschriftung steht.
`origin/main` ist Vorfahre der Kette, die Kette aber ungepusht — Pushen bleibt beim Menschen.
