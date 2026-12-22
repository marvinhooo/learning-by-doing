# Deep Review 2026-10-28 — v158: wie viele Zustandstensoren der gewrappte Optimizer führt

Optimizer-Annahmen-Sweep, Teil 5 — und die Gegenrichtung der Teile 2 bis 4. Geplanter Lauf, Zähler 37 → 38.
Branch `claude/deep-review-v158`, auf dem Kettenkopf v157 (`a1a9ed6`).

## Vorlauf

Der zugewiesene Worktree stand auf v136 (`781cdad`, identisch mit `origin/main`). Weil `git switch`
in diesem Worktree gesperrt ist, wurde per `git worktree add -b claude/deep-review-v158 … a1a9ed6`
ein eigener Worktree im Scratchpad auf dem Kettenkopf angelegt. Die Ahnenprüfung über alle
Branch-Spitzen fand genau einen Kettenkopf: `a1a9ed6` liegt auf `claude/deep-review-v157` **und**
`claude/affectionate-vaughan-3d2da2`, alle anderen Spitzen sind Vorfahren. Das Haupt-Checkout ist
seit dem Leseposition-Merge unverändert (letzter Touch an `index.html`: 2026-10-05 21:09), also
keine laufende Parallelsession.

## Der Befund

**Die Frage von Teil 5 war: nennt die App irgendwo eine Zustandsgröße oder eine Reduktionsmenge,
die stillschweigend SGD (ein Moment) oder Adam (zwei) unterstellt — und tragen A2s eigene Zahlen
dieselbe Annahme? Beide Antworten sind ja, und die Quelle sagt es in einem Satz selbst.**

A2 S. 37 (§6), der Absatz, der den ganzen Abschnitt motiviert:

> „For example, the AdamW optimizer maintains two floats per parameter, meaning that it consumes
> twice as much memory as the model weights."

Das steht als Tatsache da. Die Klasse, die das unmittelbar folgende Problem verlangt, ist aber
**optimizerfrei**:

> „The class should wrap an arbitrary input PyTorch `optim.Optimizer` … The `optimizer_cls`
> parameter specifies the type of optimizer to be wrapped (e.g., `optim.AdamW`) … any remaining
> keyword arguments are forwarded to the constructor of the `optimizer_cls`."

„Zwei" ist also ein **Beispiel** und keine Eigenschaft des Mechanismus — und `optimizer_state_sharding_accounting`
(a) (Speicheraufteilung), (b) (Laufzeit) und (c) (der Vergleich mit ZeRO-1 „especially those related
to memory and communication volume") werden alle drei gegen dieses Beispiel gestellt. A2s eigenes
Benchmark-Skript (S. 46) setzt `optimizer = AdamW(model.parameters())`; nichts im Handout prüft
jemals einen anderen.

### Was die App hatte, und was nicht

`shard-ledger` („Sharding-Ledger: drei Zeitpunkte, vier Strategien, ein Peak") rechnet beide
Aufgaben aus — und trug das Beispiel als **Konstante**:

- `const SHARD_O = 8*SHARD_PARAMS;` mit dem Kommentar „AdamW in FP32: Parameter, Gradienten,
  exp_avg und exp_avg_sq".
- Der `observe`-Text schickte den Leser über „Faktor vier bei unverändertem Code"; der
  Transfer-Kurzcheck zertifizierte „die Hälfte der Hälfte ist ein Viertel"; der zweite
  `misconception`-Punkt erklärte dasselbe Viertel.
- `optimizer_cls`, `momentum_buffer`, `amsgrad`, `optim.SGD` und „arbitrary input PyTorch" kamen
  in `index.html` **gar nicht** vor (vor dem Lauf je 0 Treffer, gegen `a1a9ed6` geprüft).

Damit konnte die Plattform nicht sagen, was §6 unter einem Optimizer mit **einem** Zustandstensor
oder mit **keinem** wert ist — und das ist nicht eine Randfrage, sondern der Preis des ganzen
Abschnitts.

## Was neu ist: `shard-ledger`, Modus C

„Wechselkurs · welcher Optimizer gewrappt wird", zwei Regler: die World Size (dieselbe Liste wie
in den Modi A und B) und der gewrappte Optimizer. Vier Einträge, alle durch A2s eigene
Schnittstelle erreichbar:

| Aufruf | k | Zustand je Parameter |
|---|---|---|
| `optim.SGD · momentum = 0` | 0 | kein Zustandstensor |
| `optim.SGD · momentum = 0,9` | 1 | `momentum_buffer` |
| `optim.AdamW` (A2s Beispiel) | 2 | `exp_avg + exp_avg_sq` |
| `optim.AdamW · amsgrad = True` | 3 | dazu `max_exp_avg_sq` |

Der vierte ist der schärfste: `amsgrad = True` ist ein Schlüsselwortargument, und A2s eigene
`__init__`-Signatur reicht „any remaining keyword arguments" an `optimizer_cls` weiter. Der Satz von §6 gilt damit nicht einmal
für `optim.AdamW` als Klasse, sondern nur für deren Vorgabe — und der Gegenfall kommt nicht von
einem anderen Optimizer, sondern durch dieselbe Schnittstelle.

**Teil (a), mit diesem Optimizer.** Die drei Zeitpunkte des Handouts sind nicht drei Zahlen,
sondern 4N, 8N und (8+4k)N. Der Faktor zwischen dem ersten und dem letzten ist exakt **2 + k**:

- k = 0: 12.995,95 → 25.991,89 → **25.991,89** MiB (Faktor 2 — der dritte Zeitpunkt *ist* der zweite)
- k = 1: 12.995,95 → 25.991,89 → 38.987,84 MiB (Faktor 3)
- k = 2: 12.995,95 → 25.991,89 → 51.983,79 MiB (Faktor 4 — die Zahl, die das Lab bisher druckte)
- k = 3: 12.995,95 → 25.991,89 → 64.979,74 MiB (Faktor 5)

A2 (a) fragt „Do the results align with your expectations?". Bei `optim.SGD` lautet die Antwort
anders als bei AdamW, und zwar qualitativ: es gibt keinen dritten Sprung.

**Der eigentliche Fund: der Wechselkurs ist k und sonst nichts.** Das eigene Sharding spart
O·(W−1)/W Byte Speicher und sendet dafür P·(W−1)/W Byte zusätzlich — einen Ringdurchlauf mehr als
den All-Reduce, den DDP ohnehin fährt. Der Ringfaktor steht in **beiden** Zählern und kürzt sich
weg:

```
gespart je zusätzlich gesendetem Byte  =  O/P  =  4kN / 4N  =  k
```

Nicht N, nicht W, nicht die Präzision. Gemessen über alle fünf World Sizes und beide Präzisionen:
AdamW 2,000000 — SGD mit Momentum 1,000000 — amsgrad 3,000000 — SGD ohne Momentum 0,000000. Das
ist die Antwort auf A2 (b): ob die Verlangsamung aus (b) die Ersparnis aus (a) wert ist, hat ohne k
keine Antwort, und bei k = 0 lautet sie nein.

**ZeRO-1 ist bei jedem k umsonst.** Es ersetzt den All-Reduce durch den Reduce-Scatter, den es
ohnehin braucht, sendet also **kein** zusätzliches Byte (0,00 MiB bei jedem W und jedem k) und
spart denselben Speicher. Das ist Teil (c) als Zahl statt als Prosa, und es gilt unabhängig vom
gewrappten Optimizer — im Gegensatz zu allem anderen in diesem Abschnitt.

**Zwei Leerlaufachsen, und der Modus sagt beide selbst.** Bei k = 0 fällt der dritte Zeitpunkt auf
den zweiten, die Ersparnis ist null, und der Aufpreis bleibt stehen — bei W = 2 sind das
6.497,97 MiB, genau so viel wie bei AdamW, denn der Aufpreis kennt k nicht. Bei W = 1 ist nichts zu sharden und
nichts zu senden; der Wechselkurs ist dort nicht definiert. Beide Kästen können zugleich stehen.

**Was der Modus nicht behauptet** (im Render, nicht nur im Kommentar): gezählt werden
Zustandstensoren **in Parameterform und in FP32**. Ein Skalar je Parametergruppe (Adams
Schrittzähler) fällt heraus, und ein faktorisierter zweiter Moment wie in Adafactor — zwei
Vektoren der Längen d_in und d_out statt einer Matrix — ist in diesem Modell gar nicht
darstellbar. Dass A2s Tests mit allen vier Aufrufen durchlaufen, behauptet der Modus ebenfalls
nicht. Und die Präzision ist in diesem Modus **gar nicht einstellbar**, weil sie keine einzige
Zahl bewegen würde: Masterparameter und Optimizer-State bleiben in beiden Einstellungen FP32.

Lab-Eintrag in beiden Sprachen nachgezogen: `desc`, `formula` (O = 4kN und der Wechselkurs), ein
neues Symbol `k` (das A2s Schnittstelle beim Namen nennt: `optim.Optimizer`, `optimizer_cls`,
`amsgrad`), vier Sätze im `observe` und ein fünfter `misconception`-Punkt — der stillste, weil er
in keiner Zahl steckt, sondern unter allen.

## Guard `optimizer state exchange` (Suite 114 → 115 Blöcke, 1.736 Prüfungen)

**k wird gemessen, nicht getippt.** Die vier Optimizer stehen im Guard als **Update-Regeln** —
SGD, SGD mit Momentum, A1 §4.3 Algorithmus 1 (AdamW) und amsgrad —, jede legt ihre Puffer träge an,
so wie PyTorch es tut. Gezählt werden die Puffer **in Parameterform** nach dem Konstruktor (bei
allen vier: null), nach dem ersten Schritt (0, 1, 2, 3) und nach dem zweiten (unverändert — genau
deshalb fallen `firstPost` und `steadyPre` zusammen). Jede Regel muss dabei die Parameter auch
wirklich bewegen, sonst wäre der Pufferzähler der einer toten Regel. Die gemessenen Zahlen werden
gegen `SHARD_OPTIMIZERS` gehalten, und `SHARD_O` muss exakt die k = 2-Zeile sein — sonst würden
der neue Modus und die beiden alten über denselben Optimizer verschieden reden.

**Der Wechselkurs als Identität.** Beide Seiten gegen ein hier neu hergeleitetes Ringmodell, über
alle fünf World Sizes × beide Präzisionen × vier Optimizer; dann `saved/extra === k` auf
Maschinengenauigkeit. **Drei falsche Modelle desselben Handels** müssen die Identität bei jedem
Lauf reißen: die zusätzlichen Bytes ohne Ringfaktor, der zusätzliche All-Gather als All-Reduce
gezählt, und das ganze O als Ersparnis genommen.

**Die Präzisions-Leerlaufaussage in beide Richtungen:** Modus C darf sich mit ihr nicht bewegen,
**und** FSDPs Zeile in Modus A muss sich mit ihr bewegen — sonst wäre die Leerlaufaussage eine
Eigenschaft des Reglers und nicht dieses Modus. Dazu: der Regler muss in Modus C ausgeblendet sein,
weil ein toter Knopf lehrt, die Präzision sei überall ohne Wirkung.

**Beide Leerlaufachsen in beide Richtungen:** der dritte Zeitpunkt fällt genau dann auf den zweiten,
wenn k = 0, und der jeweilige Kasten steht genau dort und nirgends sonst.

**80 gerenderte Zustände** in beiden Sprachen, Zelle für Zelle zurückgelesen (längster Zustand
4.012 Zeichen): acht Zellen je Zustand gegen den in dieser Locale neu gerechneten Wert, Tags
ausbalanciert, kein NaN/undefined/uninterpoliertes Template/Infinity, der Dezimaltrenner über die
Zellen **und** über den ganzen Render, und der englische Durchlauf muss beweisen, dass er englische
Prosa rendert (`localizedUi` an den echten Sprachpack gebunden). Die Modellgrenze (Adafactor,
`optimizer_cls`) wird im **Render** verlangt, nicht nur im Kommentar.

**Die Verdrahtung:** die Modus-C-Option muss in `shard-ledger`s **eigenem** `shardMode`-Select
stehen (mit genau drei Modi), der Optimizer-Select muss aus der Tabelle generiert statt getippt
sein und sein k drucken, beide Regler müssen den Render bewegen, alle fünf müssen an
`updateShardLedger` hängen, und der DOM-Pfad und der Binding-Pfad müssen dasselbe Markup drucken.

**Eingebaute Fixtures:** vier Defekte, die gefangen werden *müssen* (Optimizer-State vor dem ersten
Schritt, Wechselkurs als k/W, ZeRO-1 mit Aufpreis belastet, der zustandslose Fall mit AdamWs
Ersparnis) und eine Kontrolle, die grün bleiben *muss* — der Block belegt sich damit bei jedem Lauf
als sehend und nicht nur unter Mutation.

### Struktureller Nebeneffekt: `shard-ledger` ist jetzt renderbar

Die drei Stage-Funktionen lasen ihre Regler selbst aus dem DOM, deshalb hatte **kein** Guard dieses
Labs es je gerendert — nur die Arithmetik darunter war gehalten. Alle drei nehmen jetzt das
optionale Binding (über `shardRead`, nach dem Muster der übrigen 16 Labs), und `shard-ledger` ist
in `renderLabs` aufgenommen: `render coverage` 16 → **17 Labs**, 33.007 → **33.487 Zustände**.
Damit gelten für alle drei Modi die vier Eigenschaften dieses Sweeps — jeder Zustand rendert ohne
DOM, der Render hängt genau an den Reglern, die der Modus zeigt, NaN erscheint nirgends, und acht
Anker lesen die tragenden Zahlen aller drei Modi aus dem Markup zurück.

Dabei fiel sofort ein Defekt derselben Klasse auf, die `scientific notation` für dieses Lab schon
einmal gepinnt hatte: die DDP-Zeile des neuen Modus druckte `0,00` als **Stringliteral**, also im
englischen Render „saved 0,00" mit deutschem Komma. Jetzt durch `shardNumber(0)`.

## Mutationstest

41 Mutationen (34 an `index.html`, 5 an `i18n-en.js`, 2 Kontrollen), gegen die Schlankfassung
(Setup bis `englishFormulas` plus nur den neuen Block, in derselben Zeile neu gebaut wie der
Treiber läuft). **39 gefangen, 0 entkommen, 0 inert**; beide Kontrollen grün, Kontrolllauf vor
**und** nach dem Durchgang grün. Jede Mutation wurde gegen den unveränderten Text angewandt und
die Trefferzahl auf genau eins geprüft.

Abgedeckt: die vier k-Werte einzeln, der Default, O = 4kN, der durchgereichte `stateBytes`-Parameter
(eine Mutation, die ihn ignoriert und wieder AdamW fest einsetzt), Ersparnis und zusätzliche Bytes
je falsch gebildet, der Wechselkurs durch W geteilt und invertiert, die ZeRO-1-Zeile mit fremder
Bandbreite, der dritte Zeitpunkt, Faktor und Anteil, beide Leerlaufkästen auf die falsche
Bedingung gesetzt, beide Regler einzeln abgeklemmt, alle drei Ausblendregeln, die Bindung an
`updateShardLedger`, das gedruckte k der Optionen, getippte statt generierte Optionen, die
entfernte Modus-C-Option, die Labels (`amsgrad`-Schlüsselwort, `torch.optim`-Klasse), die
Adafactor-Grenze im Render, das Symbol `k` samt `optimizer_cls`, die Formelzeile, `observe` und
`misconception` in beiden Sprachen, und eine englische `ui`-Übersetzung mit deutschem Komma.

**Der erste Durchgang ließ eine durch, und es war eine echte Lücke.** „Präzisionsfeld in Modus C
nicht ausgeblendet" entkam: der Block prüfte die Ausblendregeln von `shardMomentFields` und
`shardOptimizerFields`, aber nicht die von `shardPrecisionFields`. Gefangen hätte sie der
`render coverage`-Block („a control that goes inert in some mode has to be one the panel hides
there") — den die Schlankfassung nicht enthält, der Fang wäre also **geliehen** gewesen. Die
Prüfung steht jetzt im neuen Block selbst; der zweite Durchgang fängt sie dort.

Zwei Befunde kamen beim Schreiben des Guards statt beim Mutationstest, beide aus dem eigenen
Render:

1. **`undefined` ist in englischer Prosa eine Falle.** „the exchange rate is undefined" ließ die
   Markup-Gesundheitsprüfung (`NaN|undefined|${|Infinity`) sofort rot laufen. Die englische Prosa
   schreibt jetzt „not defined".
2. **Die `0,00` der DDP-Zeile war ein Stringliteral** und erschien im englischen Render als
   „saved 0,00". Jetzt durch `shardNumber(0)`.

## Prüfungen

- **Guard-Suite 114 → 115 Blöcke, grün** (181 s statt 172 s). Neuer Block
  `optimizer state exchange`, **1.736 Prüfungen**.
- **`render coverage` 16 → 17 Labs**, 33.007 → **33.487 Zustände**, 33.962 Prüfungen.
- `node scripts/build-site.mjs` grün.
- Cache-Bump auf **v136** (sw.js zweimal, index.html, README).
- **Kein Browsertest** (in geplanten Läufen gesperrt). Ersatz: alle 40 Modus-C-Zustände je Sprache
  headless gerendert (3.113 bis 4.012 Zeichen), Tags ausbalanciert, keine Gesundheitsmarker, kein
  Dezimalpunkt im deutschen und kein Dezimalkomma im englischen Render — 0 Probleme.

## Nächster Kandidat

Teil 6 wäre der Abschluss des Sweeps an der einen Stelle, die er noch nicht berührt hat: **A4**.
Die Teile 2 bis 4 fragten nach Lernratenregeln, Teil 5 nach Zustandsgrößen. A4 rechnet dagegen mit
**Datenmengen** — `filtering-mechanics`, `gopher-rules`, die Deduplizierung. Erster Prüffling: ob
irgendeine Aussage der App über „wie viele Tokens man braucht" oder „wie viele Epochen man fahren
darf" stillschweigend einen Optimizer unterstellt — Chinchillas D/N = 20 ist an Adam gemessen, und
die Wiederholbarkeit von Daten (Muennighoff et al.) hängt daran, wie stark der Optimizer ein
zweites Mal gesehene Beispiele noch bewegt. Zweiter Prüffling: ob `run-budget-ledger` oder
`target-config` eine Tokenzahl nennen, deren Quelle einen anderen Optimizer fuhr als A3s eigene
API zulässt.
