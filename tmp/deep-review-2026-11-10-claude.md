# Deep Review 2026-11-10 — die View, die nichts sagt

Geplanter Lauf, Zaehler 48 -> 49. Branch `claude/deep-review-v170`, gebaut auf dem Kettenkopf
v169 (`267a6e5`). Der zugewiesene Worktree stand auf v136 (`781cdad` = `origin/main`), also
**33 Versionen zurueck**; der Kettenkopf war in einem anderen Worktree ausgecheckt, deshalb wurde
ueber `git worktree add -b` im Scratchpad gearbeitet. Ahnenpruefung ueber **alle** `refs/heads`
und `refs/remotes`: keine Spitze ausserhalb des Kopfs, der zugewiesene Branch ist Vorfahre.
Haupt-Checkout seit dem 6. Oktober unberuehrt, keine laufende Codex-Session.

## 1. Die Achse, die v169 notiert hat — ausgemessen

v169 schloss mit einem Hebel: die **Assert-Achse** der neun Trace-PDFs, 95 `assert`-Zeilen, die
haerteste Form einer Lecture-Behauptung, und nannte zwei Kandidaten. Beide wurden geprueft.

- **`compression_ratio == 1` (Lecture 1) ist bereits vollstaendig abgedeckt.** Das Lab
  `compression-ratio` zitiert die Zeile wortwoertlich und rechnet sogar die Pointe aus, die man
  selbst herleitet: auf reinem ASCII sind Byte- und Zeichen-Tokenizer an dieser Zahl nicht zu
  unterscheiden. Der Hebel war bereits eingeloest — ein Beleg fuer
  `cs336-metric-is-a-suspicion`: die Kennzahl war Verdacht, nicht Befund.
- **`get_memory_usage(torch.empty(12288 * 4, 12288)) == 2304 * 1024 * 1024` ist offen**, aber
  didaktisch duenn: es ist `numel · element_size` an GPT-3s Form. Die Einheitenfrage dahinter
  (GB gegen GiB) ist in der App schon sauber gefuehrt — 62 `GiB` und 160 `MiB` gegen 100 `GB`,
  davon 29 als `GB/s`. Kein Loch.

Die eigentliche Luecke lag im **dritten** rechnenden Cluster derselben Achse, den v169 nicht
aufgefuehrt hatte: Lecture 2s **Stride- und View-Zusicherungen** (Zeilen 219 bis 272 des Traces).

| Token | `index.html` | `i18n-en.js` |
|---|---|---|
| `is_contiguous` | 0 | 0 |
| `same_storage` | 0 | 0 |
| `stride(0)` / `stride(1)` | 0 | 0 |
| `view size is not compatible` | 0 | 0 |
| berechneter Index | 0 | 0 |

Vorhanden war die **Prosa** — Storage, Strides, Views, sogar die Adressformel
`base + i·stride_i + j·stride_j` — und **keine einzige gerechnete Zahl dazu**. Die Signatur aus
`cs336-inverted-question-gaps`: eine qualitative Aussage ohne Zahl.

## 2. Der Befund: vier Quellen, ein Widerspruch — und die App stand auf der falschen Seite

- **Lecture 2** druckt eine 2×3-Matrix, transponiert sie und sichert drei Dinge:
  `assert not y.is_contiguous()`, dann `view(2, 3)` in einem `try` mit `assert False` dahinter,
  dann dass `"view size is not compatible with input tensor's size and stride"` in `str(e)` steht.
  Daraus liest man die Regel *„nach transpose geht view nicht mehr"*.
- **Die App hatte diese Regel als Antwortschluessel uebernommen.** `DIAGNOSTIC`s PyTorch-Eintrag
  bot als **richtige** Antwort: „view() schlaegt fehl, **weil die Strides nicht mehr
  zusammenhaengend sind**".
- **A1 widerlegt das im eigenen Handout.** `einstein_example3` transponiert zweimal und ruft
  danach `channels_last_flat_transformed.view(*channels_last.shape)` auf einem **nicht
  zusammenhaengenden** Tensor auf — und das **gelingt**, mit den Strides
  `(3.072, 32, 1, 1.024)`, bei denen die letzte Achse die groesste Schrittweite traegt.
  Verifiziert durch Ausfuehren von A1s gedrucktem Code in PyTorch 2.11.
- **A2 braucht die Eigenschaft wirklich** und sichert sie ausdruecklich:
  `assert x.is_contiguous(), "Our pointer arithmetic will assume contiguous x"`.

Die Regel, die `view` wirklich anwendet, ist **nicht** Zusammenhang, sondern: *laesst sich die
verlangte Form mit den vorhandenen Schrittweiten beschreiben?* Die beiden Fragen fallen an genau
einer Stelle auseinander — und es ist die gefaehrliche.

### Drei Regime, und die Lecture zeigt nur eines

| Regime | zusammenhaengend | `view(m,n)` | `view(−1)` | Werte |
|---|---|---|---|---|
| m = 1 oder n = 1 | ja | gelingt | gelingt | unveraendert |
| **m = n ≠ 1** | **nein** | **gelingt, still** | wirft | **umgeordnet** |
| sonst | nein | wirft | wirft | — |

Bei **m = n** ist die vertauschte Form die unvertauschte: es muss nichts neu beschrieben werden,
`view` sagt ja, **kopiert nichts** und liefert die transponierten Werte. Keine Ausnahme, keine
Kopie, falsche Werte — und das Ergebnis teilt den Speicher mit dem Original, ein Schreibzugriff
trifft beide. Das ist kein Randfall: jede T×T-Scorematrix und jede D×D-Projektion dieses Kurses
liegt genau dort. Die Ausnahme der Lecture ist kein Schutz, sondern ein Gluecksfall ihres
Beispiels: **2 ≠ 3**.

### Die Zahl, die beide Haelften traegt

Wie viele Eintraege das Umordnen stehen laesst:

> **F = gcd(m−1, n−1) + 1**

Herleitung: Element *k* des transponiert-verdichteten Speichers ist das urspruengliche Element
`(k mod m)·n + (k div m)`. Fest heisst `r·(n−1) = q·(m−1)` mit `0 ≤ r < m`, `0 ≤ q < n`; davon gibt
es `gcd(m−1, n−1) + 1` Loesungen.

Die Zahl hat **zwei Lesarten**: `F = m·n` ist genau die Aussage „der transponierte Tensor ist
zusammenhaengend", und sonst sagt F, wie viele Werte eine Pruefung unveraendert sieht.

**Die praktische Pointe.** `r = q = 0` loest die Gleichung immer, und `r = m−1, q = n−1` ebenfalls
(beide Seiten sind dann `(m−1)(n−1)`). Position 0 und Position `m·n − 1` sind also fuer **jedes**
m und **jedes** n feste Punkte. Bei 768×1024 bleiben von 786.432 Eintraegen genau **2** stehen —
und es sind diese beiden. `y[0,0]` und `y[−1,−1]`, die zwei Stellen, die ein Mensch zur Kontrolle
ausdruckt, sind genau die zwei, die nie etwas melden koennen.

**Die Koinzidenz, die die zwei Behauptungen trennt.** 2×3 und 3×3 lassen beide exakt 33,3333 %
stehen, und nur bei einem von beiden knallt es. Ueberlebensrate und Ausnahme sind also zwei
unabhaengige Zahlen; im quadratischen Fall ist die Rate exakt 1/m. Der Guard zeigt zudem, dass
das eine gewoehnliche Kollision ist und keine Eigenschaft dieses Paars: **348** Formen teilen
ueber dem 40×40-Gitter eine Rate mit einer anders beurteilten Form.

**`reshape` ist keine andere Regel.** Es kopiert **genau dann**, wenn `view` abgelehnt haette —
ueber alle 36 Formen ohne Ausnahme gemessen. Es repariert also die Ausnahme und nie die
Reihenfolge, und bei m = n kopiert es nicht einmal. Der Debug-Fall der App empfahl „reshape oder
contiguous().view verwenden **und Werteordnung testen**" — richtig, aber ohne die Zahl, und ohne
zu sagen, dass es bei m = n gar keine Ausnahme zu reparieren gibt.

## 3. Externe Verifikation gegen echtes PyTorch

Alles rechnende wurde gegen **PyTorch 2.11.0** gehalten, nicht nur hergeleitet:

- Lecture 2s eigene Zusicherungen laufen durch (`stride(0) == 4`, `stride(1) == 1`,
  `index == 6`, `not is_contiguous()`, die Fehlermeldung, `not same_storage`).
- A1s `einstein_example3` wurde **verbatim ausgefuehrt**; die Strides `(3072, 32, 1, 1024)` und
  das Gelingen des letzten `view` sind gemessen, nicht behauptet.
- Die drei Regeln (`raised`, `copied`, Anzahl uebereinstimmender Eintraege) stimmen an **allen
  144 waehlbaren Zustaenden** mit PyTorch ueberein, und `F = gcd(m−1,n−1)+1` ueber ein
  40×40-Gitter (1.600 Formen) mit einer Brute-Force-Enumeration.
- Dabei hat PyTorch **einen eigenen Entwurf widerlegt**: der erste Ansatz behauptete, `view`
  gelinge genau dann, wenn der Tensor zusammenhaengend ist. Der quadratische Fall gelingt aber,
  ohne zusammenhaengend zu sein — und das ist seither der Kern der Karte.

## 4. Was gebaut wurde

- **Neue Formelkarte `view-order`** („Welche View still danebengeht"), DE/EN, Antwortschluessel,
  Quellen `l02`/`a1`/`a2`, Kategorie Systems. Kuratiert in der **Lecture-2-Station** (ihr
  Render-Zuhause) und als Beziehung im Concept `pytorch-tensors`. 116 -> **117 Formeln**.
- **Eine falsche Antwort korrigiert.** `DIAGNOSTIC`s Option sagt jetzt in beiden Sprachen die
  Bedingung, die wirklich geprueft wird („sobald die gewuenschte Form eine Umordnung braeuchte"),
  die Erklaerung nennt den quadratischen Fall und verweist auf die Karte. Die alte Formulierung
  darf nicht zurueckkehren — der Guard verlangt beides in beiden Sprachen.
  Die zweite, aehnliche Frage („Warum kann `view(-1)` nach transpose **scheitern**?") ist
  **korrekt** und wurde nicht angefasst.
- **Lab `pytorch-debugger` um einen dritten Modus erweitert, nicht umgebaut.** „Modus C: welche
  View still danebengeht" mit drei Reglern (Zeilen m, Spalten n, der Aufruf nach dem transpose),
  **144 Zustaende**. Alle drei Regler bewegen etwas, und die Regel gegen inerte Regler ist
  eingehalten **und vom neuen Block selbst geprueft**.
- **`pytorch-debugger` in die Render-Sweep aufgenommen**: 18 -> **19 Labs**, 69.937 ->
  **95.857 Zustaende**. Das Lab war vorher **von keinem Guard der Datei renderbar** und in keiner
  Panel-Sweep — **deshalb erreichten 15 deutsche Strings seines eigenen Panels einen englischen
  Bildschirm**, und nichts sagte das. Alle 15 sind jetzt uebersetzt (PRD-Scope 11).
- **`ptVerdicts` memoisiert.** Die Funktion ist rein (gemessen: byte-identisch bei Wiederholung
  und in umgekehrter Reihenfolge, `PT_FIXTURE` unveraendert), wurde aber bei jedem Reglerwechsel
  sechsmal neu gerechnet. Die Sweep fiel damit von 101 s auf **4,4 s**.
- **`declarationStart` akzeptiert die enge `const NAME=`-Form.** Dieselbe Luecke, zu der
  `sliceDeclaration` schon einen Kommentar traegt; `PT_D`, `PT_N`, `PT_STEPS` und `PT_LR` sind so
  geschrieben und sahen fuer die Sortierung deshalb abwesend aus.

## 5. Guard und Mutationstest

**Neuer Guard-Block `card view order`**, 18.265 Pruefungen, Suite 125 -> **126 gruene Bloecke**:

- Jede Regel **in beiden Richtungen** ueber alle 1.600 Formen bis 40×40, nicht nur die 36, die
  das Panel anbietet.
- **F wird auf zwei Wegen erreicht** — als `gcd(m−1,n−1)+1` gegen einen unabhaengig geschriebenen
  Euklid, und durch Enumeration der Permutation —, und die beiden stimmen an jeder Form ueberein.
  Kein Weg kann sich selbst bestaetigen.
- Die beiden Ecken werden durch dieselbe Enumeration an jeder Form als fest **bewiesen**.
- Alle vier Aufrufe hier aus der Regel abgeleitet und gegen das Lab an allen 144 Zustaenden
  gehalten; `reshape` kopiert nachweislich genau dann, wenn `view` abgelehnt haette.
- A1s Strides werden aus `(64, 32, 32, 3)` **hergeleitet** statt getippt.
- Alle 144 Zustaende gerendert, acht Zellen je Zustand aus dem Markup zurueckgelesen, der Anteil
  **aus den zwei Zahlen der Zelle selbst** nachgerechnet statt ein zweites Mal gerundet, alle vier
  Verdikt-Saetze muessen der Rechnung folgen, die Aliasing-Warnung dem Kopierverhalten.
- 11 Tokens muessen ausserhalb der Karte null Mal stehen. **33,3333 ist bewusst nicht dabei**: das
  ist ein nacktes Drittel, das drei andere Karten zu Recht drucken — die Lehre aus
  `cs336-mutation-test-blind-spots`. Es ist stattdessen im Kontext gepinnt.
- Der deutsche Dezimaltrenner wird von seiner Listenverwendung unterschieden, indem vier
  Code-Formen ausgeschlossen werden, die auf **beiden** Seiten gleich oft vorkommen muessen —
  symmetrisch, wie `cs336-german-decimal-sweep` verlangt.

**Mutationstest: 45 Mutationen, 42 echte, 41 von diesem Block gefangen, 0 entkommen,
0 unerklaert inert**, 3 Kontrollmutationen blieben gruen, Kontrolllauf vor und nach jeder
Mutation gruen. Schlankfassung 3,7 s gegen 284 s.

**Zwei Entkommer des ersten Durchgangs, beide geschlossen:**

1. **`view(−1)` gab `fixed` statt `total` zurueck — und das ist genuin inert.** `view(−1)` gelingt
   nur dort, wo der transponierte Tensor schon zusammenhaengend ist, und dort ist `F = m·n` nach
   der dritten Behauptung der Karte. Die beiden Ausdruecke sind in **jedem erreichbaren Zustand**
   dieselbe Zahl (11 von 36 Zustaenden, alle geprueft). Nach `cs336-mutation-test-blind-spots` ist
   eine inerte Mutation erst geklaert, wenn ihr Grund gemessen ist — die Gleichheit ist jetzt eine
   **gepruefte Invariante** des Regimes und keine Koinzidenz zweier Schreibweisen. Die Mutation
   wurde durch eine ersetzt, die dort nicht inert ist.
2. **Die Verdikt-Prosa war nur per Fragment verankert.** „Es knallt" liess sich zu „Es knallt …
   Fall**!**" abwandeln, ohne den Fang auszuloesen — ein Fragmentvergleich ist blind fuer den
   Kasten darum. Die volle Suite haette es gefangen (`renderer i18n`: der Satz verliert seinen
   englischen Zwilling), der neue Block aber nicht. Jetzt sind alle vier Verdikt-Saetze als ganze
   Saetze verankert, **und** es wird verlangt, dass jeder einen Eintrag im ui-Pack hat.

Eine Mutation (**„Lecture 2 verlaesst die Quellen der Karte"**) wird vom aelteren Block
`lecture guides` gefangen, der genau diese Invariante besitzt und vor dem neuen laeuft. Der neue
Block prueft sie ebenfalls; der Fang gehoert dem rechtmaessigen Eigentuemer.

## 6. Kein Browsertest

Geplanter Lauf, `preview_start` unbeaufsichtigt gesperrt (`cs336-unattended-no-preview`). Ersatz
headless: die Render-Sweep faehrt **95.857 Zustaende ueber 19 Labs in beiden Sprachrichtungen**,
dazu `panel i18n` ueber das Markup des Panels und `renderer i18n` ueber jeden `tr()`-String.
Der neue Block rendert seine 144 Zustaende einzeln und liest jede Zelle zurueck.

## 7. Zahlen

- Volle Suite **gruen: 126 Bloecke, exit 0**, 284 s (Kettenkopf: 125 Bloecke, 237 s).
- 116 -> **117 Formeln**; Cache-Bump auf **v147**; Quellkommentar der Accordion-Route auf
  117/363/109/137/366.
- DE/EN-Paritaet der Karte: dieselben Felder, 6 `vars` beidseitig, alle zehn Feld-Figurenfolgen
  identisch und in derselben Reihenfolge, 7 deutsche Komma-Dezimalstellen gegen 7 englische
  Punkt-Dezimalstellen nach Abzug der Code-Formen.

## 8. Offener Rest

- **Fuer den Menschen:** Push nach `origin/main` (steht weiter auf v136, inzwischen 34 Versionen
  zurueck).
- Die Assert-Achse ist mit diesem Lauf an ihrem dritten und letzten rechnenden Cluster
  abgearbeitet (Intensitaet in v169, Kompression geprueft und abgedeckt, Strides und Views hier).
  Was bleibt, sind Form- und Typzusicherungen (`x.size() == torch.Size([...])`,
  `x.dtype == torch.float32`) — abgedeckt vom Shape-Tracer und ohne offene Frage.
- **Naechster pruefbarer Hebel derselben Art:** Lecture 14s
  `assert abs(estimated_jaccard - jaccard) < 0.01` ist die einzige `assert`-Zeile aller neun
  Traces mit einer **Toleranzkonstante** — also eine Aussage ueber einen Schaetzfehler und nicht
  ueber einen Wert. Die App fuehrt `minhash`, `jaccard` und `lsh-bands`; `estimated_jaccard` und
  die Zeile selbst kommen null Mal vor. `cs336-mutation-test-blind-spots` haelt dafuer die
  passende Frage bereit: eine Toleranzkonstante ist ungeprueft, solange der echte Abstand nicht
  gemessen ist.
- **Notiert, nicht behoben:** `pytorch-debugger` war das erste Lab, dessen Panel nie in einer
  i18n-Sweep stand. Ob weitere der 45 Labs ausserhalb der Render-Sweep dasselbe Problem haben,
  ist eine eigene, billig messbare Frage — 19 von 64 Labs sind jetzt in der Sweep.
