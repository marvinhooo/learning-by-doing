# Deep Review 2026-11-25 — v183: μP auf dem Prüfstand – ein ✓ ist ein argmin, ein ✗ hat eine Größe

Geplanter Lauf. Gebaut im zugewiesenen Worktree `practical-kapitsa-f2a6e8`, nachdem er per
`git merge --ff-only` auf den Kettenkopf v182 (`44cb212`, Branch `claude/sweet-easley-8697d1`) gezogen
war. Ahnenprüfung über alle `refs/heads` und `refs/remotes`: keine Spitze außerhalb. Der Worktree des
Kettenkopfs war sauber, es lag keine uncommittete Arbeit herum.

## Die drei Kandidaten aus v182, nachgemessen

- **L11 S. 32 („Scaling predicts final model loss“) gegen A3s `predicted_final_loss`:** abgedeckt. Die
  Vorhersage samt Unsicherheit des Offsets E rechnet schon ein Lab (Ensemble mit „Spanne von E“ und
  „vorhergesagte Loss, von … bis“), das Rauschen des 2¹⁸-Validierungssets eine Karte. Nicht gebaut.
- **L11 S. 30 (DeepSeeks Mehrstufen-Schedule 80/10/10, 31,6 % und 10 %):** fehlt als Zahl, ist aber eine
  Referenzangabe ohne offene Rechnung; die Kostenfrage dahinter (WSD-Rumpf plus Abklingphasen gegen K
  Cosine-Läufe) rechnet `decay-horizon` Modus B schon. Nicht gebaut (v168-Kriterium).
- **L11 S. 16 (Cerebras: „Is it?“):** dieselbe Frage stellt die Lecture auf S. 46 noch einmal — und
  beantwortet sie dort mit Tabellen statt Kurven. **Das war der Hebel.**

## Was fehlte

Die Karte `mup-derivation` nennt die Folien 49, 51, 52 und 53 und schreibt: ob die Übertragung dort
hält, „beantworten erst die Experimente der Lecture“. Diese Experimente (L11 S. 46–54, Lingle, „An
Empirical Study of μP Learning Rate Transfer“) standen mit **keiner einzigen Zahl** in der App: 3,846,
2,953, 2,511, 7,247 — je 0 Treffer. Ein gedruckter Verweis auf eine Antwort, die die App nicht gibt, ist
die stärkste Art Lücke (vgl. v168). Dazu kommt, dass A3 §3.3 nach der Lernrate für das 48-Stunden-Modell
fragt und A3s API kein μP kennt.

## Was die Tabellen sagen, nachgerechnet

Alle 16 Tabellen von den Folienbildern abgelesen und Zelle für Zelle gegen die Arbeit (v6) geprüft
(Hilfsagent mit Web-Zugriff; die Arbeit nennt keine Vokabulargröße, nur den T5-Tokenizer).

| Frage | Antwort |
|---|---|
| Woraus folgt ein ✓? | Aus der argmin-Regel: dieselbe Spalte bei jeder Breite. **Alle zwölf Häkchen der Folien (8 ✓, 4 ✗) folgen exakt daraus.** Das Raster hat zwei Zweierpotenzen je Spalte, ein ✓ löst die beste LR also nur auf Faktor 4 auf. |
| Wie groß ist ein ✗? | Strafe = Loss bei 2048 mit der besten LR von 128, minus bester Loss bei 2048: **RMSNorm-Gains (Vektor) 0,052 (2,0368 %), Weight Decay λ = 0,1 0,033 (1,3189 %), Gains (Skalar) 0,017 (0,6733 %), Lion 0,008 (0,3186 %)**. SP ohne μP: **4,509 Nats (164,6822 %)** — 2^−6 divergiert bei 2048. |
| Wie knapp sind die Urteile? | Bei 512 entscheidet in der Vektor-Gain-Zeile **0,001**, beim Skalar 0,002; das ✗ hängt trotzdem nicht daran (bei 128 und 2048 Abstände 0,011 und 0,052). Beim großen Lauf trennen bei 10 Mrd. **0,002** das ✓ von 2^−4. |
| „Maybe the only significant muP failure“ (S. 53)? | Gemessen an der Strafe liegt der Vektor-Gain vor Weight Decay. Die Folie 51 sagt selbst, warum er nicht zählt: Gains lassen sich „with little loss of perf“ weglassen, λ = 0,1 ist Standard. |
| SP auf der Folie | argmins 2^−6, 2^−8, 2^−10: eine Spalte je vierfacher Breite, genau das 1/r von μPs Hidden-LR. **Aber 2^−10 ist die Randspalte.** |
| SP auf dem feinen Gitter (Arbeit, Anhang A.3, Tab. 6) | Optima **2^−6, 2^−7, 2^−12** — keine Gerade in log-log („does not appear to be linear“). Bester SP-Loss bei 2048 **2,574 statt 2,738**; μPs Vorsprung schrumpft von 0,227 auf 0,063, **Faktor 3,6032**. |
| Großer Lauf mit fünf Spalten (Anhang A.4, Tab. 7) | Optimum bei 600 Mio. und 10 Mrd. auf **2^−5** statt 2^−6, Strafe beim Übertragen 0,006 = **0,2776 %** — knapp über DeepSeeks 0,25 %. Transfer heißt: kleine Strafe, nicht stillstehendes Optimum. |
| Was ist ein Loss von 10,37? | ln 32.000 = **10,3735**, Gleichverteilung über das Vokabular. Die 10,380 / 10,373 (großer Batch) und 10,377 (Lion) sind Läufe, die nichts mehr vorhersagen — A3s `vocab_size` ist ebenfalls 32.000. |
| Batch-Ablationen | Das ✓ gilt mit Lingles Lernraten-Anpassung ×2 / ×0,5 für 4× größeren / kleineren Batch (§4.4) — die Spalten sind das Basis-α davor. |

## Was gebaut ist

1. **Formelkarte `mup-transfer-evidence`** (DE/EN, Quellen L11 S. 16, 46–54 · A3 S. 4–6, 8) in der vollen
   Reihenfolge (Frage, Namen, Zahlenfall in sieben Schritten, Formel, Intuition, vier Fallstricke,
   Selbstcheck, Antwortschlüssel). Kuratiert in Lecture 11 (nach `deepseek-hparam-band`), Concept
   `scaling-optima` (nach `mup-transfer`, dessen Transfer sie misst), Schnellpfad `a3-scaling`.
   129 → **130 Formeln**.
2. **Neues Lab `mup-ablations`** „μP-Ablationen: das ✓ selbst nachrechnen und das ✗ messen“: ein
   Auswahlfeld mit 16 Tabellen (12 Ablationen, SP, großer Lauf, zwei feinere Tabellen aus der Arbeit,
   ausdrücklich als „nicht auf der Folie“ markiert). Heatmap mit ★ je argmin, darunter argmins,
   Abstände, Urteil gegen Folien-Häkchen, Wanderung, Strafe und Randwarnung; eine Übersicht aller 16
   Tabellen mit Urteil, Häkchen, Strafe und knappstem Abstand; je Tabelle eine Notiz. Objektiver
   Kurzcheck mit vier Fragen. In Lecture 11, Modul `scaling`, Schnellpfad `a3-scaling`. 66 → **67 Labs**.
3. **Glossar-Korrektur:** „Störfaktoren beim Transfer“ behauptete, RMSNorm-Gains „wachsen in breiten
   Modellen zu schnell an“ — weder Folie noch Arbeit tragen diesen Mechanismus. Jetzt die gemessene
   Wanderung (2^−4 bei 128 → 2^−8 bei 2048, Strafe 0,052; Weight Decay 0,033), DE/EN.

## Prüfung

- **Neuer Guard-Block `card mup transfer evidence`** (139 → 140 Blöcke, 1.391 Prüfungen): alle 16
  Tabellen als externe Konstanten gegen das Lab; die feinen Tabellen der Arbeit müssen die Spalten der
  Folie wortgleich enthalten (zwei Quellen, eine Zahl); jedes argmin, jeder Abstand und jede Strafe auf
  zweitem Weg (Sortieren statt Reduzieren); alle zwölf Häkchen gegen die argmin-Regel; die Fakten des
  Kurzchecks **und die Gründe, warum die Distraktoren falsch sind** (z. B. „der Loss fällt mit der
  Breite“ gilt auch in einer ✗-Tabelle); alle 16 Zustände in DE und EN gerendert und zurückgelesen
  (Sterne, jede Zelle, Ledger, Übersichtszeilen, Notiz, Deutsch-Scan des englischen Schirms); jede
  Karten-, Notiz-, Transfer- und Glossarzahl abgeleitet und in beiden Sprachen in gleicher Reihenfolge;
  Ausschluss-Sweep; acht Fixtures und Kontrolle. Dazu eine Render-Coverage-Registrierung mit vier Ankern.
- Der Block fand beim ersten Lauf drei Fehler der eigenen Karte: zweimal stand im Englischen eine
  Zahlenfolge anders als im Deutschen (Purpose und Fallstrick 1), und eine Zusicherung verglich
  Spalten, die das feine Gitter gar nicht hat.
- **Mutationstest: 65 Mutationen, 65 vom neuen Block gefangen, 0 anderswo, 0 entkommen, 0 inert,
  Kontrolle vor und nach grün** (5 davon am Modell des Guards). Ehrliche Einschränkung: fünf Mutationen
  an deutschen Notiztexten fing der Deutsch-Scan des englischen Schirms (der geänderte Text hat keinen
  englischen Eintrag mehr) und nicht die Zahl-Pins der Notizen — die Pins sind vorhanden, werden aber
  in diesem Fall nie erreicht.
- **Volle Suite grün: 140 Blöcke, exit 0** (429 s); render coverage 118.358 Zustände über 24 Labs (+16),
  Lab-Render-Sweep 67 von 67 Labs, Akkordeon 403 Instanzen (130 Tafelwerk, 125 Lecture, 148 Concept).
  Schon der Lauf ohne den neuen Block war grün — Prosa-Anker, Zahlenschreibweise und Akkordeon-Zahlen
  waren vorab gegengeprüft (die v182-Lehre: arXiv-Nummer und Szenario-Zahlen 256/1024 aus dem Fließtext
  genommen, bevor sie einen 7-Minuten-Lauf kosten).
- Commits: `1c455fa` (feat), danach dieser docs-Commit.
- **Kein Browsertest** (unbeaufsichtigt gesperrt); Ersatz headless: alle 16 Zustände in beiden Sprachen
  gerendert, kein fehlender englischer Eintrag.

## Was das für dich als Lernenden heißt

- Lecture 11 S. 46–54 in fünf Minuten: Öffne `mup-ablations`, klick Baseline → RMSNorm-Gains (Vektor) →
  SP → SP feines Gitter → großer Lauf fünf Spalten, und lies jeweils die Zeile „Strafe“.
- **Für A3 §3.3:** Du stehst in der SP-Zeile, nicht in der Baseline. Such die Lernrate an deiner größten
  Sonde, nicht an der kleinsten, und erweitere das Gitter, bis der Loss auf beiden Seiten wieder steigt —
  ein Bestwert am Rand ist eine Schranke. Ein `val_loss` um 10,37 heißt Divergenz (ln 32.000).
- Merksatz: Ein ✓ ist ein gleiches argmin auf einem Faktor-4-Raster, ein ✗ hat eine Größe — unter μP
  höchstens 0,052 Nats, ohne μP 4,509.

## Nächste Kandidaten (ungeprüft)

- **L11 S. 48:** „both provide minor gains“ — SwiGLU 2,505 und Squared ReLU 2,482 gegen 2,511; ob die
  App die Größe eines Architektur-Gewinns irgendwo gegen das Rauschen eines einzelnen Laufs hält
  (`seed-replication`?).
- **L11 S. 54 rechts, λ = 0,0 (Arbeit, Tab. 7):** dieselbe 2M-Zeile ohne Weight Decay (3,803 gegen 3,766)
  — eine Zahl dafür, was Weight Decay bei kleinem Modell kauft; vorher prüfen, ob A3-relevant.
- **L11 S. 30 bleibt als Referenz offen** (siehe oben), falls eine Rechenfrage dazukommt.

## Offen

- Push nach `origin/main` bleibt Entscheidung des Menschen (ab v137 ungepusht).
