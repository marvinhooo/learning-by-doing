# Deep Review 2026-11-26 — v184: Speculative Sampling – warum die Stichprobe exakt ist und wann es schneller wird

Geplanter Lauf. Gebaut im zugewiesenen Worktree `zealous-merkle-6be366`, nachdem er per
`git merge --ff-only` auf den Kettenkopf v183 (`c018559`, Branch `claude/practical-kapitsa-f2a6e8`) gezogen
war. Ahnenprüfung über alle `refs/heads` und `refs/remotes`: keine Spitze außerhalb. Die schmutzigen
Worktrees (`upbeat-bartik`, `gracious-booth`, `xenodochial-jones`, `charming-mccarthy`, `frosty-swirles`,
Haupt-Checkout) sind alle Wochen bis Monate alt und bekannt; keine neue uncommittete Arbeit.

## Warum nicht die notierten Kandidaten

v183 nannte L11 S. 48 („minor gains“ von SwiGLU/Squared ReLU gegen das Rauschen eines Einzellaufs) und
Lingles Tab. 7 mit λ = 0. Beide sind Feinheiten einer Lecture, die mit 10 Formeln und 4 Labs schon dicht
abgedeckt ist. Die Zählung je Lecture zeigte die dünnsten Stellen: **Lecture 4, 10 und 15 haben je nur ein
Lab.** In Lecture 10 fehlte ein ganzer Abschnitt.

## Was fehlte

Lecture 10 (`speculative_sampling`, Trace-Zeilen 452–496, PDF S. 15–16) führt Speculative Sampling als
„modified rejection sampling with proposal p and target q“ ein, verspricht „guaranteed to be an exact
sample from the target model!“, beweist es mit Buchstaben für zwei Tokens und fasst zusammen: „exploits
asymmetry between checking and generation“. Die App hatte dazu genau einen Absatz im Concept
`serving-optimizations`: „Mit einer korrekten Accept/Reject- und Resampling-Regel bleibt die Verteilung
exakt … Der Nutzen hängt von Akzeptanzrate, Draft-Kosten, vorgeschlagener Blocklänge und effizienter
paralleler Prüfung ab.“ **Die Regel stand nirgends, und keine der vier genannten Größen war beziffert.**
Das ist keine falsche Zahl, sondern eine Aussage, die ihre Abhängigkeiten nennt und nicht ausrechnet.

## Quellen, nachgeprüft

Hilfsagent mit Web-Zugriff, beide Arbeiten (HTML-Fassungen) gelesen:

- **Leviathan, Kalman, Matias 2022** (arXiv 2211.17192): Target heißt dort **M_p**, Draft **M_q** —
  umgekehrt wie in der Lecture. Gl. (1): E(#Tokens) = (1 − α^(γ+1))/(1 − α) unter i.i.d.-Annahme;
  Theorem 3.8: Speedup (1 − α^(γ+1))/((1 − α)(γc + 1)), c = Zeit Draft-Lauf / Zeit Target-Lauf;
  Korollar 3.9: ein γ hilft, wenn α > c, bei γ = 1 mit (1 + α)/(1 + c); Theorem 3.5: β = 1 − D_LK = Σ min.
  Das Theorem setzt voraus, dass γ + 1 parallele Target-Läufe keine Extrazeit kosten.
- **Chen et al. 2023** (arXiv 2302.01318): Target q, Draft p (wie die Lecture), Annahme min(1, q/p),
  Residuum (q − p)₊, Algorithmus 2 zieht ein Extra-Token, wenn alle K Entwürfe angenommen sind.
- Lecture 10 selbst, S. 3: 989e12 / 3,35e12, `round(accelerator_intensity) == 295`, „compute-limited iff
  B > 295“; S. 5: `intensity == B*T` für B·T ≪ D, F.

## Was die Rechnung sagt

| Frage | Antwort |
|---|---|
| Warum exakt? | Angenommen wird min(p, q). Abgelehnt wird Σ max(p − q, 0), und das ist dieselbe Zahl wie Σ max(q − p, 0) = 1 − α: genau so viel fehlt, wo der Draft untersampelt. Das Residuum gibt sie dorthin zurück. min(p, q) + max(q − p, 0) = q **für jeden Draft**. |
| Lecture-Fall in Zahlen | p = (0,8; 0,2), q = (0,6; 0,4): A mit 0,75 angenommen, 0,2 abgelehnt, Residuum (0; 1), Ausgabe exakt q. α = 0,8 = 1 − TV(p, q). Klassisches Rejection Sampling bräuchte M = max q/p = 2 Target-Auswertungen je Token; die Modifikation der Lecture („always generate at least one candidate“) genau eine. |
| „Accept if it looks good“ wörtlich (q ≥ p) | A verschwindet ganz (0 statt 0,6), TV 0,6. |
| Nach Ablehnung aus q ziehen | Annahmerate bleibt 0,8, A erscheint zu 72 %, TV 0,12. **Kein Annahmeraten-Monitor sieht das.** |
| Residuum vertauscht (Leviathans Buchstaben mit denen der Lecture) | min(p, q) + max(p − q, 0) = p: **exakt die Draft-Verteilung**, Annahmerate unverändert, TV 0,2. |
| Rauchtest p = q | Drei der vier Fehler liefern exakt q; nur „Division vergessen“ stürzt ab (Residuum leer, abgelehnt 0,635). |
| Tokens je Target-Pass, γ = 4 | E = 3,3616 (zwischen 1 und 5). |
| Speedup, 8B-Draft für 70B-Target (c = 8/70) | B = 1: 2,3070, bestes γ = 5 mit 2,3477. |
| Wann gar nicht? | α > c ist nötig und hinreichend (Kor. 3.9). Ein Draft mit α = 0,1 verliert bei c = 8/70 ≈ 0,1143 bei jedem γ (γ = 1: 0,9872). |
| Und der Batch? | Der Prüfpass liest die Gewichte einmal für B·(γ + 1) Tokens. B = 64, γ = 4: 320 > 295,2239, Kosten 1,0839 Decode-Schritte, S = 2,1813, bestes γ wandert auf 3 (2,1983). B = 256: 1.280 Tokens, 4,3357 Schritte, S = 0,7014 — **jedes γ ist langsamer als normales Decoding** (bestes 0,9737). Das ist die Bedingung, die Leviathans Theorem voraussetzt und die Lecture mit „checking is faster than generation“ nur behauptet. |

## Was gebaut ist

1. **Formelkarte `speculative-sampling`** (DE/EN, Quellen L10 S. 3, 5, 15–16) in der vollen Reihenfolge
   (Frage, Namen inkl. TV = Total-Variation-Abstand, Zahlenfall in sieben Schritten, Formel, Intuition, vier
   Fallstricke, Selbstcheck, Antwortschlüssel). Kuratiert in Lecture 10 nach `mlp-arithmetic-intensity`
   (deren B·T-Intensität den Prüfpass bepreist) und im Concept `serving-optimizations`, das die vier Größen
   bisher nur nannte. 130 → **131 Formeln**.
2. **Neues Lab `speculative-sampling`** „Speculative Sampling: exakt prüfen, schnell genug sein“: vier Fälle
   (Lecture-Beweis, kleiner Draft, perfekt destilliert, Draft aus anderer Domäne) × fünf Prüfregeln (korrekt
   und vier stille Fehler) an einer Position exakt gerechnet, dazu der Durchsatz der korrekten Regel über
   γ = 1…8, drei Kosten c und B ∈ {1, 64, 256}, eine Speedup-Zeile je γ mit ★ und Notiz je Fall. Objektiver
   Kurzcheck mit vier Fragen. Modul `inference`, Lecture 10. 67 → **68 Labs**. Lecture 10 hat damit zwei Labs.

## Prüfung

- **Neuer Guard-Block `card speculative sampling`** (140 → 141 Blöcke, 45.581 Prüfungen): Lecture-Konstanten
  und die vier Fälle als externe Konstanten; jede Ausgabeverteilung auf zweitem Weg (eine geschlossene
  Form je Regel statt des generischen Codes des Labs), jeder Durchsatzwert auf zweitem Weg (geometrische
  Summe statt geschlossener Form, bestes γ durch Sortieren); Korollar 3.9 für alle Fälle; alle 1.440
  Zustände in DE und EN gerendert und zurückgelesen (Annahmerate, α, TV, E, Prüfpass, Speedup, bestes γ,
  jede Ausgabezelle, Kurve mit Stern, Callout, Deutsch-Scan des englischen Schirms); Kurzcheck gegen die
  Fakten und jede Ablenkung gegen den Grund, warum sie falsch ist; jede Zahl von Karte, Lab, Notizen und
  Transferantwort abgeleitet gepinnt, und **beide Sprachen müssen in jedem Feld, jeder Notiz, jedem
  Paneltext und jedem Bühnentext dieselben Zahlen in derselben Reihenfolge drucken**; sieben Fixtures und
  eine Kontrolle. Dazu eine Render-Coverage-Registrierung mit fünf Ankern.
- Der Block fand beim ersten Lauf einen echten Fehler: die englische Übersetzung „undefined – the residual
  is empty“ enthielt das Wort, das die Suite als Render-Defekt liest (jetzt „not defined“).
- **Mutationstest: 54 Mutationen, 54 vom neuen Block gefangen, 0 anderswo, 0 entkommen, 0 inert; zwei
  Kontrollmutationen (Kommentar, Wortlaut ohne Zahl) grün, Kontrolle vor und nach grün** (5 Mutationen am
  Modell des Guards). Ehrliche Einschränkung: die Mutation an der deutschen Garden-Notiz („M = 3“ → „M = 2“)
  fing der Deutsch-Scan des englischen Schirms (der geänderte Text hat keinen englischen Eintrag mehr), nicht
  der Zahl-Pin dieser Notiz — der Pin ist vorhanden, wird in diesem Fall aber nicht erreicht.
- **Eine fremde Prüfung angepasst:** `review order` behauptete, ein Leser, der alles weiß, sehe „in 30
  Sitzungen“ jede Karte. Bei zehn Karten je Sitzung hielt das genau 300 Karten; die neue Karte ist die 301.
  Der Horizont ist jetzt ⌈Deck/10⌉, die kleinste Sitzungszahl, die das Deck fassen kann — die schärfere
  Aussage, und sie bricht bei der nächsten Karte nicht wieder.
- **Volle Suite grün: 141 Blöcke, exit 0** (445 s), render coverage 119.798 Zustände über 25 Labs, Lab-Render-Sweep
  68 von 68, `review order` 301 Karten. Zwei Zwischenläufe fingen je eine Sache, die der eigene Block nicht sah:
  `review order` (siehe oben) und `card numerals` — „Theorem 3.8“ und „Korollar 3.9“ in der deutschen Karte lesen
  sich als Dezimalpunkt (erlaubt sind nur §/Abschnitt/Kapitel davor). Die Karte nennt die beiden Sätze jetzt beim
  Namen, das Lab behält die Nummern.
- **Kein Browsertest** (geplanter Lauf, `preview_start` gesperrt); headless alle 1.440 Zustände in DE und EN
  gerendert. Ein Blick im Browser auf die Lab-Breite (Ledger-Zeilen mit fünf Werten je Token) steht aus.

## Nächste Kandidaten (ungeprüft)

- **Lecture 4 (MoE) und Lecture 15 (RLHF) haben je nur ein Lab.** In L15 vor dem Bauen prüfen, ob das
  Bradley-Terry-Reward-Modell (Karte `bradley-terry` vorhanden) eine offene Rechnung hat, die das Lab
  `dpo-loss` nicht schon trägt; in L4 die Lecture-Folien auf Zahlen ohne Gegenstück greppen.
- Lecture 10 S. 14 (Pruning/Distillation, „Results:“ als Bild) und S. 17–18 (Continuous Batching,
  PagedAttention): prüfen, ob dort eine Rechnung steht, die die App nur benennt.
- Weiterhin offen aus v183: L11 S. 48 „minor gains“ gegen Einzellauf-Rauschen, Lingle Tab. 7 λ = 0.
