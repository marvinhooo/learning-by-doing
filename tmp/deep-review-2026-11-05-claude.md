# Deep Review 2026-11-05 — die Summe, die A1 selbst auflistet (v165)

Status: **umgesetzt**. Branch `claude/deep-review-v165` auf dem Kettenkopf v164 (`190895f`).
Der zugewiesene Worktree stand auf v136 (`781cdad` = `origin/main`), 28 Versionen zurück; weil
`git switch` dort gesperrt ist, wurde per `git worktree add -b` in den Scratchpad gearbeitet.
Ahnenprüfung über **alle** `refs/heads` und `refs/remotes`: keine Spitze außerhalb des Kopfs.
Haupt-Checkout seit dem 6. Oktober unberührt — keine laufende Codex-Session.

## Was dieser Lauf geschlossen hat

v164 hatte den Befund gemessen und endete am Usage-Limit ohne Inhalt und ohne Guard. Dieser Lauf
setzt ihn um. **Alle Zahlen wurden vor der Umsetzung unabhängig nachgerechnet**; eine Korrektur:
die Tabelle des v164-Reports nannte b als `24,4453` GiB, richtig ist `24,4447` (so auch die Prosa
desselben Reports). Der Befund selbst wurde gegen den neuen Kopf erneut geprüft und stand
unverändert: `16.373`, `15,2489`, `24,4447`, `26.247`, `4.093.347` und `83.099.648` kamen in
`index.html` und `i18n-en.js` null Mal vor.

## Die Karte `adamw-peak-memory`

DE/EN, Antwortschlüssel, Quellen `a1`/`l02`. Für GPT-2 XL (V = 50.257, T = 1.024, L = 48,
D = 1.600, H = 25, F = 4.288, FP32):

| Größe | Wert |
|---|---|
| b = 16·P | 26.247.244.800 Byte = 24,4447 GiB |
| a = 4·[L·(8TD + 4TF + 2HT²) + TD + 2TV] | 16.373.391.360 Byte = 15,2489 GiB |
| B_max in 80 GB | **3** (Quotient 3,2829 bzw. 3,6432) |
| a/b | 0,6238 |
| a/(4·P) | 2,4953 |

**Die Pointe ist ein Widerspruch, den die App selbst aufbaut.** `transformer-ledger` lehrt zu
Recht: „Der quadratische Term wird bei fester Kontextlänge also unwichtiger, je größer das Modell
ist — sein Verhältnis zu den Projektionen ist genau T/(2D) und hängt gar nicht an L." Über die
vier GPT-2-Größen ist dieses Verhältnis 0,6667 / 0,5000 / 0,4000 / 0,3200, es fällt also wirklich.
Im **Speicher** ist dasselbe Verhältnis 2HT²/(8TD) = **T/(4·d_head)** — d_model kommt darin nicht
vor, weil H und D gemeinsam wachsen — und bei T = 1.024 ist es **exakt 4 für alle vier Größen**,
denn jede hat d_head = 64. Derselbe Term trägt 61,4798 % der Aktivierungen gegen 9,1596 % der
Vorwärts-FLOPs (Faktor 6,7121), und (b) hängt an der Speicherseite. Umschlagpunkt T* = 641,5875;
A1s T = 1.024 liegt darüber.

**Die Robustheit ist eine Eigenschaft, kein Satz — und die Karte beweist das.** Alle acht Lesarten
von A1s mehrdeutiger Liste („RMSNorm(s)" als ein oder zwei Tensoren, die Cross-Entropy als zweiter
[B,T,V]-Tensor oder nicht) und von „80GB" (80·10⁹ gegen 80·2³⁰) geben B_max = 3; die Spanne von a
ist nur 3,2828 %. Nimmt man die zwei T×T-Tensoren heraus, fällt a auf 5,8739 GiB (Faktor 2,5960)
und **die Einheitenfrage allein kippt die Antwort: 8 gegen 9**. Im Selbstcheck zeigt GPT-2 small
dasselbe (33 gegen 35).

Der Posten der Breite V ist hier benannt und bleibt mit 2,5145 % klein — das Spiegelbild von
`activation-ledger` (v163), wo A2 ihn verschweigt und er bis 76 % wiegt.

## Der Guard — und zwei Lücken, die er selbst aufdeckte

`card adamw peak memory`, **438 Prüfungen**, Suite 119 → 120 Blöcke. V, L, D, H, F, T und die
16 Byte je Parameter werden aus `TL_V` / `TL_MODELS` / `TL_ROUND64` / `TL_CTX` / `TL_PRECISIONS`
gelesen, P über die in `transformer-ledger.expr` deklarierte Formel. Die FLOPs-Seite ist **nicht
getippt**, sondern gegen die Zahl gehalten, die `transformer-ledger` selbst für XL bei T = 1.024
druckt. Die Identität T/(4·d_head) wird in **beiden Richtungen** geprüft: die geschlossene Form
gegen die Terme je Größe, und das FLOPs-Verhältnis muss sich je Größe **bewegen** — sonst gäbe es
keinen Kontrast zu lehren. T* als Vorzeichenwechsel beidseitig statt als Ziffer.

**Lücke 1 — der Guard fand einen echten Fehler im eigenen Code.** `bmax` schloss über b von XL,
sodass die Batchzahl von small im Antwortschlüssel als 23 statt 33 herauskam. Die geordnete
Tokenprüfung fing das beim ersten Lauf.

**Lücke 2 — eine geordnete Tokenprüfung ist gegen eine Mehrfachzahl blind.** `4.093.347.840` steht
dreimal im Beispiel; eine Mutation in einer der drei Stellen wird von den anderen beantwortet, und
der Hold meldet grün. Erster Flick war eine handgetippte Zählliste je Zahl — falsch, weil sie
genau die Zahlen abdeckt, an die man gedacht hat. Strukturell ersetzt durch eine
**Vorkommenszählung** über *alle* gehaltenen Tokens, die (1) Token für Token zwischen DE und EN
gleich sein muss und (2) je Feld eine gepinnte Gesamtzahl hat (expr 5, example 85, answer 57,
pitfall 24). Jede geänderte Fundstelle bewegt damit entweder die Symmetrie oder die Summe.
Zusätzlich laufen Holds, Zählung und Fixtures jetzt durch **einen** Verifier: ein Fixture-Harness,
der nur die Holds wiederholte, meldete die Mutation als gefangen, obwohl nichts hingesehen hatte.

**Mutationstest: 109 Mutationen, 0 entkommen, 0 inert**, drei Kontrollmutationen blieben grün,
Kontrolle vor und nach grün. Die Schlankfassung (Setup bis `englishFormulas` plus nur der neue
Block) läuft in 0,3 s gegen 184 s der vollen Suite.

## Ein Nebenbefund, nicht angefasst

Die Position im Concept `resource-accounting` ist nicht frei. Zwei ältere Guards verriegeln den
Schwanz: `card eval overhead` verlangt `eval-overhead` direkt nach `mfu`, `card wallclock bridge`
verlangt `wallclock-bridge` **zuletzt** *und* direkt nach `eval-overhead`. Zugleich ist der erste
Eintrag, den Lecture 2 ebenfalls kuratiert, deren Worked Example (`training-flops`). Es bleibt
genau ein Fenster, zwischen `training-flops` und `mfu`, und dort sitzt die Karte.

Die Regel „a new card belongs at the end" in `card wallclock bridge` widerspricht damit der seit
v160 gültigen Vorgänger-Ankerung („indexOf und der Vorgänger, niemals 'last': pinning the tail
forbids the very rule that puts the next card there"). **Nicht geändert**, weil sie einem fremden
Block gehört und ihre Absicht — `wallclock-bridge` als Schlusskarte — intakt ist; aber sie wird
die nächste Karte in diesem Concept genauso blockieren.

## Prüfungen

- Volle Suite `node scripts/check-i18n.mjs`: **grün**, Exit 0, 121 OK-Zeilen, 184 s.
- CI-Build `node scripts/build-site.mjs`: **grün**, Exit 0 (die Guards laufen darin mit).
- `check-reading-sync.mjs` schlägt mit `Cannot find module 'playwright'` fehl — **auf dem
  Basis-Commit `190895f` identisch**, also vorbestehend und nicht Teil der CI.
- **Kein Browsertest** (geplanter Lauf, `preview_start` unbeaufsichtigt gesperrt). Ersatz: die
  volle Suite rendert die Karte in beiden Sprachen und prüft sie in `formula field fallthrough`,
  `card numerals`, `card comma lists`, `english numerals` und `accordion route`.
- Cache-Bump auf **v142** (sw.js zweimal, index.html einmal, README-Satz); README 111 → 112
  Formeln; der Quellkommentar der Akkordeon-Zählung von 347/111/103/133/350 auf 350/112/104/134/353.

## Offener Rest

- Für den Menschen: **Push nach `origin/main`** (dieser Lauf pusht nicht).
- Fachlich: die zweite Hälfte desselben Problems, (c) FLOPs je AdamW-Schritt und (d) 400.000
  Schritte bei Batch 1.024 auf einer H100 mit 495 TFLOP/s bei 50 % MFU. `495` kommt in der App
  weiterhin null Mal vor.
