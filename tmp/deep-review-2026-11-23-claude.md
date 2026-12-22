# Deep Review 2026-11-23 — v181: Chinchillas drei Methoden und ihr D/N

Geplanter Lauf. Gebaut im zugewiesenen Worktree `optimistic-kalam-2e2159`, nachdem er per
`git merge --ff-only` auf den Kettenkopf v180 (`f09bb77`, Branch `claude/laughing-hertz-a06c05`)
gezogen war. Ahnenpruefung ueber alle `refs/heads` und `refs/remotes`: keine Spitze ausserhalb.
Die juengsten Worktrees (`laughing-hertz`, `ecstatic-murdock`) sind sauber, es lag keine
uncommittete Arbeit herum.

## Der Kandidat, den v180 notiert hatte — und wohin er fuehrte

v180 nannte Lecture 11s Token-je-Parameter-Verhaeltnisse (MiniCPM 192, LLaMA 3 39, Hunyuan 96) mit
dem Vorbehalt, erst zu pruefen, ob das mehr als eine Referenztabelle ist. Allein waere es das nicht.
Die Frage dahinter — **warum springen veroeffentlichte Verhaeltnisse zwischen 20 und 192?** — fuehrte
eine Lecture zurueck:

- **Lecture 9 S. 45** (als Bild, pdftotext liest die Tabelle nicht): Chinchillas drei Methoden mit
  a = 0,50 (Minimum ueber Trainingskurven), 0,49 (IsoFLOP-Profile), 0,46 (parametrischer Fit), Kaplan
  0,73. **S. 46–48** projizieren jede fuer Gophers 5,76·10²³ FLOPs: 67, 63 und 40 Mrd. Parameter.
  **S. 49**: Methode 3 „likely flawed“, die Nachrechnung mit den Rohdaten (Besiroglu et al.) landet bei
  den Methoden 1 und 2; die gruene Linie dort steigt, die Nachrechnung bleibt flach bei ~20.
- **Lecture 11 S. 23**: MiniCPM benutzt genau diesen Joint Fit und findet „very high data-model ratios“
  (Gleichung auf der Folie, D/N = 95,60 bei 10²¹; S. 24: im Mittel 192).
- **A3 §3.3** fragt nach der „method or methods“ des Fits und nach einem vorhergesagten Loss.

Gegen den Kopf: die App lehrte nur Methode 2, nannte die drei Methoden nirgends — und **die Wahrheit
des Labs `run-plan` ist Hoffmanns gedruckter parametrischer Fit, also Methode 3**. Jede Kennzahl
unten stand vorher 0-mal in der App.

## Was die Folien selbst sagen, nachgerechnet

| Frage | Antwort |
|---|---|
| D/N je Methode bei Gophers Budget (C = 6ND) | Methode 1 **21,39**, Methode 2 **24,19**, Methode 3 laut Folie **60,00**; Hoffmanns gedruckte Parameter **32,19 Mrd. → 92,65** (sie treffen die 40 Mrd. ihrer eigenen Folie nicht). Faustregel 20 → 69,28 Mrd. |
| Warum streuen Verhaeltnisse staerker als Groessen? | D/N = C/(6N²): ein Faktor f in N ist f² in D/N. Ueber alle fuenf Geraden 2,1523× in N, **4,6324× in D/N** — exakt das Quadrat. 192 gegen 20 sind in N nur √9,6 = 3,0984×. |
| Wann ist D/N konstant? | Nur bei a = 1/2. Sonst Drift 10^(1−2a) je Dekade: 1 / 1,0471 / 1,2023 / 1,2496 (gedruckte Parameter); Kaplan 0,3467. |
| Warum ist Methode 3 so empfindlich? | Am Minimum gilt **D*/N* = (βB/(αA))^(2/(α+β))·(C/6)^((α−β)/(α+β))**: das Verhaeltnis der Vorfaktoren geht mit Potenz 3,2258 ein — 10 % in B/A sind 36 % in D/N. |
| MiniCPM | α = β = 0,30 ⇒ a = 1/2, keine Drift; (0,292/0,0754)^(1/0,30) = 91,21 gegen gedruckt 95,60 — ein gemeinsamer Exponent irgendwo in seinem Rundungsintervall [0,295; 0,305] gibt 98,46 bis 84,70. |
| Was heisst das fuer `run-plan`? | Seine Wahrheit hat am eigenen A3-Ziel **D/N = 42,26**; der Prior r = 20 liegt um f = 1,4536 daneben (4,20 % Verschwendung auf ihrer Flaeche). |
| Llama 3 70B mit 215 (L9 S. 50) | Kein Fit-Ergebnis: LLaMA 3s eigene IsoFLOP-Analyse (L11 S. 33) gibt 39; √(215/39) = 2,3479 in N ist eine Entscheidung fuer billigere Inferenz („train-optimal may not be what you want“). |

## Was gebaut ist

1. **Formelkarte `chinchilla-three-methods`** (DE/EN, Quellen L9 S. 45–50 · L11 S. 23–24, 33 · A3
   S. 2–3, 8) in der vollen Reihenfolge der Leitplanken (Frage, Namen, Zahlenfall in sechs Schritten,
   allgemeine Formel, Intuition, drei Fallstricke, Selbstcheck, Antwortschluessel). Kuratiert in
   Lecture 9 (nach der Methode-2-Kette), Lecture 11 direkt nach `minicpm-shape-gap`, Concept
   `isoflops` und im Schnellpfad-Schritt `a3-scaling`. Lecture 9 erreicht jetzt `run-plan`.
2. **Lab `run-plan`, Modus C „Lecture 9s drei Methoden und ihr D/N“** mit zwei Auswahlfeldern
   (Budget: Gopher / 10²¹ / A3-Ziel; Gerade: Methode 1, 2, 3 laut Folie, 3 gedruckt, Faustregel 20).
   Tabelle aller fuenf Geraden (a, N, D/N, Drift je Dekade, Faktor gegen die Wahrheit, Verschwendung
   auf der Flaeche von Methode 3), die gewaehlte Gerade ausgerechnet samt **D/N-Probe gegen Methode 2
   (q und √q)** und der Spreizung als Quadrat, der Hebel Zeile fuer Zeile, MiniCPM, drei Urteile.
3. **Korrekturen an Lernaussagen.** `target-config` sagte, Hoffmann et al. landeten „mit ihrem Fit nahe
   20“, und ein Verhaeltnis **„ueber 30“** heisse, dass Durchsatz oder Fit falsch sei. Beides stimmt
   nicht: der Fit (Methode 3) liegt am A3-Ziel bei 42,26, und LLaMA 3 findet mit derselben
   IsoFLOP-Methode 39. Jetzt: Methoden 1 und 2 nahe 20, der Fit nicht; Massstab der Probe ist das D/N
   der **eigenen** gemessenen Minima (Symbolglossar, Durchsatzabsatz, Code-Kommentar, DE/EN). Und Modus
   As Ehrlichkeitsnotiz in `run-plan` sagt jetzt, dass seine Wahrheit Methode 3 ist.

## Pruefung

- **Neuer Guard-Block `card chinchilla three methods`** (137 → 138 Bloecke, 1.777 Pruefungen): Folien
  als externe Konstanten; Optimum auf zweitem Weg (Bisektion auf dem Vorzeichen der IsoFLOP-Steigung —
  echter Abstand zur geschlossenen Form 3,6·10⁻¹⁵, Toleranz 1e-10) und Verschwendung auf zweitem Weg
  (Bisektion nach dem Compute gleichen Losses); die geschlossene Hebel-Formel gegen das Suchergebnis
  an drei Budgets; alle 15 Zustaende in DE und EN Zelle fuer Zelle zurueckgelesen; Beschriftungen;
  Panel; Traegheit in beide Richtungen; die Korrekturen gegen Rueckfall; jede Karten- und Satzzahl
  abgeleitet; Ausschluss-Sweep; acht Fixtures und Kontrolle.
- Render-Sweep: `run-plan` um Modus C erweitert, ohne das Produkt zu vervielfachen (`rpOld`/`rpNew`
  nach dem `tcOld`/`tcNew`-Muster aus v180), vier neue Anker.
- **Mutationstest: 57 Mutationen, 57 vom neuen Block gefangen, 0 anderswo, 0 entkommen, 0 inert,
  3 gruene Kontrollen** (vor und nach gruen). Der erste Durchgang fand zwei Dinge: eine
  Budget-Verschiebung um 1e-7 entkam, weil die Toleranz an der Aufloesung einer Goldener-Schnitt-Suche
  hing (das Tal ist flach, ~1e-7) — der zweite Weg ist jetzt eine Bisektion auf der Steigung; und ein
  Anker war mehrdeutig (A3-Satz und Kartenantwort teilen einen Satzteil).
- **Volle Suite zweimal gruen: 138 Bloecke, exit 0** (416 s vor und 414 s nach der Verschaerfung des
  Blocks); render coverage 118.294 Zustaende (genau +15), Akkordeon-Kommentar 128/397/123/146/401.
- Commits: `3fe5f70` (feat), danach dieser docs-Commit.

## Was das fuer dich als Lernenden heisst

- Wenn du Lecture 9 S. 45–49 liest: rechne mit Modus C einmal nach, warum dieselben Laeufe 67 und
  40 Mrd. ergeben. Die Kurzform: Methoden 1 und 2 lesen nur, **wo** das Minimum liegt; Methode 3
  setzt es aus zwei Vorfaktoren zusammen, und deren Verhaeltnis geht hoch 3,2 ein.
- Fuer A3 §3.3: nimm fuer N* die IsoFLOP-Minima (das empfiehlt A3 auf S. 3). Wenn du fuer den
  vorhergesagten Loss eine Flaeche L(N, D) fittest, pruefe sie an jedem Tier: ihr D/N am Minimum,
  C/(6N²), gegen das D/N deines gemessenen Minimums. Ein Faktor q dort ist √q in N. Das ist eine
  Zeile in deinem Writeup, die die Frage nach der „method or methods“ direkt beantwortet.
- Und: ein veroeffentlichtes Tokens-je-Parameter-Verhaeltnis (215, 192) ist nicht automatisch ein
  Compute-Optimum.

## Naechste Kandidaten (ungeprueft)

- **Glossar „Irreduzible Entropie (E)“**: das Beispiel nennt E = 1,69 nats „fuer den
  WebText-Datensatz“. Hoffmann et al. haben auf MassiveText trainiert, WebText2 ist Kaplans Datensatz.
  Nicht aus den Kurs-PDFs belegbar (die Werte E, A, B, α, β stehen in keiner Folie als Text) — vor dem
  Aendern die Quelle holen.
- Lecture 9 S. 44 „Main difference – accounting for LR schedules“: A3s API liefert `val_losses` nach
  jedem der n_evals Abschnitte eines Cosinus-Laufs. Wer die Zwischenwerte als zusaetzliche
  IsoFLOP-Punkte nimmt, wiederholt Kaplans Fehler (a = 0,73). Die App erwaehnt das nur im Nebensatz
  von `eval-overhead`; ein Zahlenfall braucht ein Schedule-Modell, das die Lecture nicht liefert —
  vorher pruefen, ob die Folie (Bild) Zahlen traegt.
- DeepSeeks „near optimal (within 0.25% of min)“ (L11 S. 29) als Toleranzfrage, aus v180 offen.

## Offen

- **Kein Browsertest** (unbeaufsichtigt gesperrt); Ersatz headless: alle 15 Zustaende in beiden
  Sprachen gerendert und zurueckgelesen, Deutsch-Scan des englischen Bildschirms, gopher/m2 (DE) und
  a3/r20 (EN) zusaetzlich als Text gelesen.
- Push nach `origin/main` bleibt Entscheidung des Menschen.
