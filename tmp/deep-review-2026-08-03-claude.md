# Deep Review 2026-08-03 — Der Score wird zerlegbar (v59)

## Auftrag

Geplanter Lauf des Standing Brief: „nimm mal das aktuelle Repo und schaue was kannst du nochmal deutlich
verbessern … wird sich wirklich an den Vorlesungen und den Assignments entlang gehangelt?" Unbeaufsichtigt.
Gestapelt auf `0d0a69f` (v58), wie in der Memory festgehalten; neuer Branch `claude/deep-review-v59`.
Keine parallele Codex-Session aktiv (letzte Änderung im Tip-Worktree: 2026-08-02 07:35, also der
vorherige geplante Lauf).

## Audit — wo klafft nach v58 die größte Lücke?

Nach v52/v54/v56/v57/v58 sind A1, A2 und der GRPO-Kern von A5 dicht belegt. Durchgezählt wurde deshalb
diesmal **Missionen nach Punktwert gegen die Labs, die sie zitieren**:

| Mission | Punkte | zitierte Labs |
|---|---|---|
| A3 `budget-design` / `fit-validate` / `target-decision` | 50 (dasselbe Problem) | `scaling`, `scaling-fit`, `scaling-transfer` |
| **A5 `supplement`** | **60** | **`dpo-loss`, `evaluation`** |
| **A5 `prompting`** | **5** | **`evaluation`** |
| A4 `safety-filters` | 18 | `filtering-mechanics`, `data-pipeline` |

`evaluation` ist mit **7 zitierenden Missionen das meistgenutzte Lab der Plattform** und zugleich das
kürzeste (8 min) und das einzige rein qualitative: es ordnet Behauptungen Metriken zu und rechnet nichts.
Es ist außerdem das **einzige Lab von Lecture 12**, die mit C2/F3 die dünnste Lecture überhaupt ist.

Gegenprobe im Repo, vor v59 jeweils **0 Treffer** in `index.html` und `i18n-en.js`: `winrate`, „Win-Rate",
„parsen", „Antwortextraktion", „answer extraction", „greedy", „Temperatur 0", „LLM-Judge", „Position Bias",
„length bias". Die Adapter-Hooks `run_parse_mmlu_response` und `run_parse_gsm8k_response` waren seit
`4ceaa57` als Handles registriert — aber **kein Objekt der Plattform parste irgendetwas**.

Das ist die teuerste Lücke im ganzen Repo, weil sie den Unterschied zwischen 0 % und 60 % im echten
Assignment ausmacht. `a5:prompting_baselines` verlangt wörtlich, Generierungen in drei Kategorien zu
zählen (Format 1/Answer 1, Format 1/Answer 0, Format 0) und dann nachzulesen, *wie viele davon eigentlich
richtig waren und nur nicht geparst wurden*. `a5:mmlu_baseline` und `a5:gsm8k_baseline` verlangen je eine
Parserfunktion mit eigenem pytest-Test und die Frage „How many generations fail parsing?". Zusammen
hängen daran **21 Punkte direkt** und über `compute_rollout_rewards` der ganze RL-Teil.

## Was gebaut wurde — Lab #34 `answer-parsing`

Bespoke, rechnet wirklich, Modul `evaluation`, registriert in Lecture 12 sowie in den A5-Missionen
`prompting` und `supplement`. Deutscher Titel „Vom Modelltext zum Score: Format, Parser & Reward".

Die Antworten sind konstruiert und im Lab ausdrücklich als solche ausgewiesen — jede zeigt genau einen im
Handout benannten Fall. **Die Grader und Regeln dagegen sind echte reguläre Ausdrücke**, die über den Text
laufen; es gibt keine Ergebnistabelle im Hintergrund.

### Modus A — sechs Rollouts, drei Prompts, drei Grader

Dieselbe GSM8K-Frage, sechs Stichproben bei Temperatur 1,0 (also genau der A5-Aufbau und zugleich eine
GRPO-Gruppe), unter `question_only`, `r1_zero` und `r1_zero_three_shot`. Bewertet wird mit
`r1_zero_reward_fn`, `question_only_reward_fn` oder einem naiven „letzte Zahl"-Grader.

|  | r1_zero_reward_fn | question_only_reward_fn | naiv | beim Lesen richtig |
|---|---|---|---|---|
| question_only | **0,0 %** | 16,7 % | 66,7 % | 4/6 |
| r1_zero | 33,3 % | **0,0 %** | 33,3 % | 4/6 |
| r1_zero_three_shot | 66,7 % | **0,0 %** | 83,3 % | 5/6 |

Drei Ergebnisse, die aus derselben Rechnung fallen und alle auf die Ziffer nachprüfbar sind:

1. **Die Diagonale.** Der falsche Grader stürzt nicht ab, er liefert für *jedes* Beispiel null. Zwei der
   neun Felder sind glatte Nullen, und sie sagen nichts über das Modell aus. Das ist der häufigste
   Anfängerfehler in A5 und in keiner Fehlermeldung sichtbar.
2. **Few-Shot kauft überwiegend Format, nicht Rechnen.** Der Score verdoppelt sich von 33 % auf 67 %,
   die Zeile „beim Lesen richtig" steigt aber nur von 4 auf 5. Genau einer der beiden zusätzlich
   gewerteten Rollouts ist inhaltlich neu; der andere war vorher schon richtig und fiel in Kategorie 3,
   weil das Modell nach `</think>` weiterredet und die Answer-Tags nie öffnet.
3. **Der naive Grader ist beim `question_only`-Prompt am nächsten an der Wahrheit** (66,7 % gegen 4/6
   beim Lesen) und beim `r1_zero`-Prompt schlechter als der passende. Kein Parser ist für sich besser —
   er passt zu dem, was der Prompt verlangt hat, oder nicht.

Das Ledger zeigt pro Rollout Format-Reward, Answer-Reward, den geparsten String und die Lesart eines
Menschen, darunter die drei Handout-Kategorien, Format-Rate, gewerteten Score und die Zeile
„richtig, aber nicht gewertet". Ein vierter Fall (Format 0, Answer 1) kann nicht entstehen — ohne Format
gibt es keinen geparsten Text; das ist als Guard festgehalten.

### Modus B — acht Antworten, vier Regeln, zwei Benchmarks

MMLU (Buchstabe A–D) und GSM8K (Zahl aus dem Fließtext), je acht Antworten gegen je vier Regeln — die
Regeln, die man beim Schreiben dieser einen Zeile tatsächlich tippt.

| MMLU-Regel | geparst | über alle | nur geparst |
|---|---|---|---|
| Satzmuster „The correct answer is X" | 5/8 | 50,0 % | 80,0 % |
| erster allein stehender Buchstabe | 6/8 | 62,5 % | 83,3 % |
| letzter allein stehender Buchstabe | 6/8 | 37,5 % | 50,0 % |
| Satzmuster, sonst Optionstext | 6/8 | 62,5 % | 83,3 % |

| GSM8K-Regel | geparst | über alle | nur geparst |
|---|---|---|---|
| letzte Zahl (Handout-Regel) | 7/8 | 75,0 % | 85,7 % |
| erste Zahl | 7/8 | 50,0 % | 57,1 % |
| letzter Ziffernblock `/\d+/` | 7/8 | 37,5 % | 42,9 % |
| erste Zahl nach „answer is" | 2/8 | **12,5 %** | **50,0 %** |

Die Pointe: **Accuracy nur über Geparstes ist die unehrlichere Zahl.** Ein Parse-Fehler ist kein fehlendes
Beispiel, sondern eine leere Vorhersage, und eine leere Vorhersage ist falsch. Wer den Nenner auf die
geparsten Fälle beschränkt, entfernt genau die Antworten, an denen die Regel gescheitert ist. Die
„answer is"-Regel meldet dadurch respektable 50 % auf zwei Antworten und 12,5 % über alle acht. Dazu
Standardfehler und 95-%-Intervall — mit der ausdrücklichen Warnung, dass der SE nur die Stichprobe misst:
ein Parserfehler ist kein Rauschen und verschwindet nicht mit größerem n.

Und ein Fund, den ich nicht geplant hatte und der stehen bleiben durfte: **„erster Buchstabe" und
„Satzmuster, sonst Optionstext" melden identische vier Kennzahlen und behandeln trotzdem genau zwei
Beispiele umgekehrt.** Die eine rettet die Antwort, die nur den Optionstext nennt, und verliert das
nackte „B"; die andere umgekehrt. Das ist die Lecture-12-Regel „always look at the individual instances"
als nachrechenbarer Fall statt als Merksatz — und es steht jetzt als Guard drin (`mmluDiff === 2`).

## Verifikation

- **Unabhängige Referenz.** Grader und Parserregeln wurden zweimal getrennt aus den A5-Handouts getippt:
  einmal im Browser-Prüfskript, einmal in `scripts/check-i18n.mjs`. Beide teilen keinen Code mit der App;
  die App-Funktionen werden per `sliceDeclaration` aus `index.html` gezogen und gegen die Nachrechnung
  gestellt.
- **Echtes DOM, beide Modi, beide Sprachen.** Alle 17 Zustände (9 in Modus A, 8 in Modus B) durchgeschaltet
  und jede angezeigte Zahl **zeichengenau** gegen die Referenz verglichen — inklusive jeder einzelnen
  Rollout- und Item-Zeile, jeder Kategorie, jeder Vergleichszeile und der vollständigen 3×3-Matrix in
  jedem der neun Modus-A-Zustände. **0 Abweichungen in DE, 0 in EN.**
- **Transfer-Kurzcheck vollständig.** Alle 27 Kombinationen der drei Fragen durchgespielt: die 26 falschen
  liefern „Noch nicht." und persistieren nichts, die richtige setzt `labChecks["answer-parsing"]`. Nach
  Reload stellt `restorePassedLab` alle drei Selects und das Erfolgsmarkup wieder her (geprüft).
- **Layout.** 17 Zustände bei 375 px in beiden Sprachen: `scrollWidth === clientWidth === 375`, kein
  Element über die Kante, alle Selects und Buttons ≥ 44 px. Ebenso bei 360 px und 1280 px. Der H1 misst
  343 px bei 375 px Viewport. Konsole leer.
- **Sprachrückstände.** EN-Modus über alle Zustände gescannt: 0 deutsche Rückstände. DE-Modus gegengeprüft;
  die Treffer waren ausschließlich die Modellgenerierungen, die per `<code>` bewusst englisch bleiben, und
  das Label „erste Zahl nach ‚answer is'", in dem der englische Cue-String korrekt zitiert wird.
  84 neue `ui`-Paare, vollständiger EN-Lab-Eintrag.
- **13 neue Drift-Guards, alle 13 negativ getestet** — jede Mutation wurde einzeln in `index.html`
  eingespielt und `check-i18n.mjs` musste sie fangen: gelockerte Grader-Regexes, entfernte
  Tausendertrennzeichen-Normalisierung, umgedrehte `human`-Annotation, aufgehobene Few-Shot-Formattreue,
  Modulwechsel des Labs, Verlust der Registrierung in l12 und in der `prompting`-Mission, entfernter
  Optionstext-Fallback, still zur Letzte-Zahl-Regel gewordene Ziffernblock-Regel, Renderer, die die
  Menschen-Annotation oder das Konfidenzintervall nicht mehr lesen.

## Ein Fund am Rand

Der erste Durchlauf der Guards ließ **zwei von dreizehn Mutationen durch**, und beide Lücken waren
lehrreich:

1. Die Normalisierung (`1,200` → `1200`, `$18.00` → `18`) wurde nirgends geprüft, weil Modus A keinen Fall
   mit Trennzeichen enthält und der Modus-B-Guard nur den **rohen** Extraktionsstring verglich, die
   Korrektheit aber selbst nachrechnete. Behoben, indem jetzt zusätzlich `parseRuleReport` der App
   ausgeführt und dessen `correct`-Flag pro Zeile gegen die Referenz gestellt wird.
2. Die zweite war ein Testartefakt: `String.replace` ersetzt nur das erste Vorkommen, und `1.96*se` steht
   zweimal im Renderer. Auf `replaceAll` umgestellt — die Mutation feuerte dann sofort.

Merke für künftige Läufe, in derselben Linie wie der 2026-08-02-Fund: **ein Guard, der nur Zwischenwerte
vergleicht, prüft die Kette nicht.** Verglichen werden muss, was auf dem Bildschirm steht.

## Getroffene Entscheidungen (unbeaufsichtigt)

- **Eigenes Lab statt Ausbau von `evaluation`.** Die Design Clinic beantwortet „welche Metrik zu welcher
  Behauptung"; das neue Lab beantwortet „was diese Zahl durchgelassen hat". Beides in eine Karte zu legen
  hätte die Auswahlfrage mit der Auswertungsfrage vermischt. `evaluation` bleibt unverändert.
- **Konstruierte Antworten, ausdrücklich deklariert.** Es gibt keine echten OLMo-2-Läufe im Repo, und
  erfundene Messwerte als gemessen auszugeben wäre genau die Art Beleg, die dieses Projekt seit `9101038`
  ausgebaut hat. Die Antworten sind deshalb im Lab, im Report und im `misconception`-Text als konstruiert
  benannt; die Grader sind echt, und nur ihre Ergebnisse werden als Zahlen ausgewiesen.
- **Menschliche Lesart als Autorenannotation.** Das Feld `human` ist genau das, was das Handout in
  `prompting_baselines` von Hand verlangt („how many model outputs are actually correct but just not parsed
  properly?"). Es ist als Lesart ausgewiesen, nicht als Messung.
- **Strikte Antwortnormalisierung statt Mathegrader.** „72 clips" ≠ „72" ist im Lab ein sichtbarer Fall
  und im Symbolteil als die Stelle benannt, an der der echte Dr.-GRPO-Grader mehr täte. Ein nachgebauter
  Mathegrader hätte die Lücke versteckt, um die es geht.
- **Keine AlpacaEval-Win-Rate.** Sie wäre der nächste offene Punkt (8 A5-Punkte, im Repo weiterhin
  0 Treffer für „winrate"), verlangt aber ein Judge-Modell mit Positions- und Längenbias und damit ein
  eigenes Objekt. Bewusst für einen nächsten Lauf zurückgestellt, statt es hier anzuhängen.
- **Keine Zeit-, Termin- oder Streak-Mechanik.** Wie festgehalten.

## Nächster offener Hebel

`evaluation` ist weiterhin das einzige Lab von A4 `quality-classifier` und `tokenize-train`, und die
AlpacaEval-Win-Rate samt Judge-Bias ist der größte verbliebene Begriff, den die Plattform gar nicht führt.
Beides ist einen eigenen Lauf wert, keinen Anhang.

## Stand

- Commit `8fb9736` „feat: v59 …", gestapelt auf `0d0a69f` (v58), Branch `claude/deep-review-v59`.
- Geändert: `index.html`, `i18n-en.js`, `scripts/check-i18n.mjs`, `sw.js` (Cache `cs336-shell-v59`),
  `README.md` (34 Labs, Version 59).
- **Achtung beim Testen:** nach dem Versionssprung `getRegistrations().unregister()` + `caches.delete()`,
  sonst zeigt der Browser den alten Stand.
