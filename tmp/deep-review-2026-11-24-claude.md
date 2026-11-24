# Deep Review 2026-11-24 — v182: DeepSeeks 0,25-%-Band und was du für A3 hochrechnen musst

Geplanter Lauf. Gebaut im zugewiesenen Worktree `sweet-easley-8697d1`, nachdem er per
`git merge --ff-only` auf den Kettenkopf v181 (`41f31a1`, Branch `claude/optimistic-kalam-2e2159`)
gezogen war. Ahnenpruefung ueber alle `refs/heads` und `refs/remotes`: keine Spitze ausserhalb. Die
juengsten Worktrees (`optimistic-kalam`, `laughing-hertz`) sind sauber, es lag keine uncommittete
Arbeit herum.

## Die drei Kandidaten aus v181, nachgemessen

- **Lecture 9 S. 44 (LR-Schedules, Kaplans Fehler):** schon abgedeckt. Die Karte `decay-horizon`
  sagt ausdruecklich, dass der Zwischenstand eines langen Laufs „kein kurzer Lauf, sondern ein
  halbfertiger langer“ ist und dass man jede Lauflaenge einzeln fahren muss; `eval-overhead` und
  `seed-replication` sagen, was `val_losses`-Eintraege nicht kaufen. Ein Zahlenfall braeuchte ein
  Schedule-Modell, das die Folie (nur Kurven) nicht liefert. Nicht gebaut.
- **DeepSeeks „within 0.25% of min“ (L11 S. 29):** der Hebel. Dahinter lag eine ganze fehlende
  Lecture-Passage — siehe unten.
- **Glossar E = 1,69 „WebText“:** Quelle geholt (Hoffmann et al. 2022, arXiv 2203.15556, Anhang A:
  Table A1 ist „the training dataset makeup used for Chinchilla and all scaling runs“ = MassiveText;
  E = 1,69 in Gl. (10)). Der Begriff war falsch und ist korrigiert (DE/EN), mit Rueckfallschutz.

## Was fehlte

Lecture 11 hat zwei Rezepte fuer die Frage, die A3 §3.3 als letzte stellt — „what hyperparameters
would you use?“ fuer die 48-Stunden-Konfiguration:

- **S. 15 (MiniCPM):** log(BS) = −6,24·log(L) + 20,91, also BS = 1,2053·10⁹·L^(−6,24) Tokens.
- **S. 28–29 (DeepSeek):** zwei Hyperparametergitter (Batch × LR bei 10¹⁷ und 10²⁰ FLOPs, Loss in
  jeder Zelle, **als Bild**) und Gleichung (1): η_opt = 0,3118·C^(−0,1250), B_opt = 0,2920·C^(0,3271),
  gefittet durch die Laeufe „within 0.25% of min“, mit dem einzigen Kommentar „Learning rate fit looks
  a bit questionable“.

Gegen den Kopf: 0,3118, 0,2920, 0,3271, 6,24 und 20,91 standen **0-mal** in der App. Die App lehrte
μP als Weg, Hyperparameter zu uebertragen, aber DeepSeeks Alternative („don't use any muP, directly
estimate optimal batch / LR“) und die Batch-Gesetze fehlten ganz.

## Was die Folien selbst sagen, nachgerechnet

Beide Gitter bei 400 dpi abgelesen (die vom Stern verdeckte Zelle bei 800 dpi: 2,474).

| Frage | Antwort |
|---|---|
| Wie breit ist „near optimal“ bei 10²⁰? | L_min = 2,474 (zweimal), Schwelle 2,480185: **20 von 120 Zellen**, in der Lernrate 2^−10,5 bis 2^−8,75 (**Faktor 3,3636**), in der Batchgroesse 2^19,5 bis 2^20,5 (Faktor 2). |
| Ist der Stern auf S. 28 Gleichung (1)? | Ja: bei 10²⁰ gibt sie η = 9,8600·10⁻⁴ = 2^−9,9861 und B = 1,0171·10⁶ = 2^19,9561, weniger als 0,05 Zweierpotenzen von der Sternzelle (2^20, 2^−10). Die beiden Sterne auf S. 29 (7B: 9,2M / 4,2e-4; 67B: 19,7M / 3,2e-4) liegen innerhalb der Rundung auf der Gleichung. |
| Warum ist der LR-Fit „questionable“? | Ueber die drei Dekaden zwischen den Gittern wandert das LR-Optimum **1,2457** Zweierpotenzen, das Band ist **1,75** breit: **0,7118 Bandbreiten**. Die Batchgroesse wandert 3,2598 bei einem Band von 1: **3,2598 Bandbreiten**. Ueber das Tausendfache an Compute bewegt sich die beste Lernrate weniger weit, als das Band bei einem Budget breit ist. |
| Und was heisst das fuer A3? | Wer den Bestwert der Sonde aus der Bandmitte uebernimmt, bleibt drin, solange die Wanderung < w/2. **Lernrate: bis zum 128-Fachen an Compute** (exakt: 7/8 Zweierpotenz bei 1/8 je Verdopplung), **Batchgroesse: nur bis zum 2,8850-Fachen**. A3 (48 gegen eine 1-Stunden-Sonde, Δ = 1,6812 Dekaden): Lernrate ÷1,6224 (0,6981 < 0,875, **uebernehmen**), Batchgroesse ×3,5476 (1,8268 > 0,5, **hochrechnen**). |
| Merkzahlen | η_opt ∝ C^(−1/8) halbiert sich bei jedem **256-Fachen** an Compute; B_opt verdoppelt sich bei jedem **8,3234-Fachen**. |
| Was zeigt das kleine Gitter? | Bei 10¹⁷ (L_min 3,685) bleiben fuenf Zellen, und die Zeile 2^17,5 zwischen zwei Bandzeilen ist leer. 0,25 % sind 0,0092 Nats; Nachbarzellen springen um mehr (3,910 zwischen 3,786 und 3,852). Gleichung (1) zeigt dort auf (2^16,5, 2^−8,75) mit 3,715 — ausserhalb des Bands. Rauschen statt Form. |
| MiniCPM gegen DeepSeek | Eine Loss-Regel ist erst mit L(C) eine Compute-Regel. Zwischen DeepSeeks Gitterminima faellt der Loss mit Elastizitaet 0,05768; MiniCPMs 6,24 macht daraus C^0,3599 gegen DeepSeeks 0,3271 — dieselbe Groessenordnung, aber zwei Labore. |

## Was gebaut ist

1. **Formelkarte `deepseek-hparam-band`** (DE/EN, Quellen L11 S. 14–16, 28–29 · A3 S. 3–4, 8) in der
   vollen Reihenfolge (Frage, Namen, Zahlenfall in acht Schritten, Formel, Intuition, vier
   Fallstricke, Selbstcheck, Antwortschluessel). Kuratiert in Lecture 11 (nach den Chinchilla-Folien),
   Concept `scaling-optima` (nach `mup-transfer`, dem Transfer, den DeepSeek ersetzt), Schnellpfad
   `a3-scaling`. 128 -> **129 Formeln**.
2. **Neues Lab `hparam-band`** „DeepSeeks Gitter: das 0,25-%-Band und was du hochrechnen musst“:
   drei Auswahlfelder (Gitter 10²⁰/10¹⁷, Toleranz 0,1/0,25/0,5/1 %, Abstand 0,5/1/A3/2/3/4 Dekaden).
   Die ganze Tabelle der Folie als Heatmap mit markiertem Band und ★ fuer Gleichung (1), darunter
   Schwelle, Bandbreiten, Gleichung (1) am Budget, die Tabelle **Signal gegen Band** und die Tabelle
   **Uebernehmen oder hochrechnen** mit Urteil und Grenzabstand je Hyperparameter. Objektiver
   Kurzcheck mit vier Fragen. In Lecture 11, Modul `scaling`, Schnellpfad `a3-scaling`. 65 -> **66 Labs**.
3. **Glossar-Korrektur:** „Irreduzible Entropie (E)“ nannte Hoffmanns E = 1,69 einen WebText-Wert;
   jetzt MassiveText, mit dem Hinweis, dass der Wert nicht zu A3s DCLM-Daten gehoert.

## Pruefung

- **Neuer Guard-Block `card deepseek hparam band`** (138 -> 139 Bloecke, 2.820 Pruefungen): beide
  Gitter als externe Konstanten gegen das Lab; Gleichung (1) gegen die Sterne von S. 29 (als
  Intervall, weil beide Zahlen auf zwei Stellen gedruckt sind — die 7B-Mitte gibt 4,2500·10⁻⁴) und
  gegen den Stern von S. 28; jedes Band auf zweitem Weg (Sortieren statt Filtern) an allen acht
  Gitter-Toleranz-Paaren, alle Strecken mit log10 statt log2; alle **48 Zustaende in DE und EN**
  zurueckgelesen (markierte Zellen, ★-Position, Schwelle, Breiten, Verhaeltnisse, Urteil als Attribut
  und als Text, Grenzabstaende, Gleichung (1)); Kurzcheck gegen die Fakten, nach denen er fragt (auch:
  die Distraktoren muessen falsch bleiben); jede Karten-, Notiz-, Label- und Transferzahl abgeleitet;
  Ausschluss-Sweep; acht Fixtures und Kontrolle. Dazu eine Render-Coverage-Registrierung mit vier
  Ankern.
- Der Block hat beim ersten Lauf **einen eigenen Lesefehler gefunden**: die 10¹⁷-Notiz nannte fuer die
  Zelle unter Gleichung (1) 3,708 — die Nachbarspalte; richtig ist 3,715.
- **Mutationstest: 61 Mutationen, 61 vom neuen Block gefangen, 0 anderswo, 0 entkommen, 0 inert,
  Kontrolle vor und nach gruen** (5 davon am Modell des Guards), auf dem committeten Stand nachgefahren.
- **Volle Suite gruen: 139 Bloecke, exit 0** (393 s); render coverage 118.342 Zustaende ueber 23 Labs
  (+48), Lab-Render-Sweep 66 von 66 Labs. Auf dem Weg dorthin fand die Suite drei Dinge, die der eigene
  Block nicht sah: der Transfertext nannte die Vorfaktoren 0,3118 / 0,2920, die das Lab nirgends zeigte
  (`lab prose anchors` — jetzt eine Zeile „Gleichung (1)“ auf dem Schirm); ein Alias mit Umlaut landete
  auf der englischen Karte (`formula field fallthrough`); und das deutsche Zitat „within 0.25% of min“
  druckte einem deutschen Leser einen Dezimalpunkt (`card numerals` — jetzt „innerhalb von 0,25 % des
  Minimums“).
- Commits: `4d082ad` (feat), danach dieser docs-Commit.
- **Kein Browsertest** (unbeaufsichtigt gesperrt); Ersatz headless: alle 48 Zustaende in beiden
  Sprachen gerendert, Deutsch-Scan des englischen Bildschirms, der Standardzustand zusaetzlich als Text
  gelesen.

## Was das fuer dich als Lernenden heisst

- Lecture 11 S. 28–29 in drei Minuten: oeffne `hparam-band` bei 10²⁰ und 0,25 % und lies die Tabelle
  „Signal gegen Band“. Das ist der ganze Grund fuer „questionable“.
- **Fuer A3 §3.3 (letzte Frage):** such die Lernrate an deiner groessten Sonde und nimm sie aus der
  Mitte des flachen Bands — die musst du bei 48 gegen ~1 Stunde nicht hochrechnen. Die Batchgroesse
  dagegen schon (DeepSeeks Exponent als Prior: Faktor ~3,5 bei 48×; vergiss nicht, dass
  `total_train_tokens` durch 512·`train_batch_size` teilbar sein muss). Schreib im Writeup dazu, welche
  Exponenten du als Prior nimmst und dass ihre Vorfaktoren nicht uebertragbar sind.
- Merksatz: η_opt halbiert sich je 256× Compute, B_opt verdoppelt sich je ~8×.

## Naechste Kandidaten (ungeprueft)

- **Lecture 11 S. 16 (Optimal LR unter μP, Cerebras):** die Kurven zeigen, dass das LR-Optimum ueber
  0,04b bis 2,1b stabil ist. Mit DeepSeeks Band-Masstab liesse sich fragen, wie viel Stabilitaet ein
  so flaches Tal ueberhaupt beweisen kann — vorher pruefen, ob die Folie (Bild) Zahlen traegt.
- **Lecture 11 S. 30 (DeepSeeks WSD 80/10/10):** 31,6 % = 10^(−0,5) und 10 % — ob die App den
  Multi-Step-Schedule als WSD-Sonderfall rechnet (`decay-horizon` hat WSD, aber nicht diese Stufen).
- **L11 S. 32 („Scaling predicts final model loss“)** gegen A3s `predicted_final_loss`.

## Offen

- Push nach `origin/main` bleibt Entscheidung des Menschen (ab v137 ungepusht).
