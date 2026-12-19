# Deep Review 2026-11-08 — v168: die Konstante, deren Exponent nirgends steht

Geplanter Lauf. Branch `claude/deep-review-v168`, gebaut auf dem Kettenkopf v167 (`e0ec86f`).
Der zugewiesene Worktree stand auf v136 (`781cdad` = `origin/main`), also **31 Versionen
zurück**; der Kettenkopf war in einem anderen Worktree ausgecheckt und dort sauber (letzte
Berührung 23 Stunden alt, keine laufende Codex-Session), deshalb wurde über
`git worktree add -b` im Scratchpad gearbeitet. Die Ahnenprüfung über **alle** `refs/heads`
und `refs/remotes` fand **keine** Spitze außerhalb des Kopfs; der zugewiesene Branch ist
Vorfahre von v167. Haupt-Checkout unberührt.

## 1. Der Hebel, den v167 hinterließ, wurde nachgemessen und verworfen

v167 nannte als nächsten Hebel Lecture 3s Konsens-Tabellen (Vokabulargrößen) und bezeichnete
sie selbst als schwach — „eine Referenztabelle und kein Rechenweg". Das ist nachgeprüft und
bestätigt, also **nicht** verfolgt. Stattdessen wurde v167s eigene Klassenaussage ernst
genommen: offen sind nur noch **Lecture-Aussagen ohne Zahl**.

Dafür wurde das Analogon zu v167s Zahlen-Sweep auf **Begriffe** gefahren: alle `snake_case`-
und `CamelCase`-Token ab sechs Zeichen aus den 23 Quell-PDFs gegen `index.html` + `i18n-en.js`.
**849 Token fehlen**, und das ist fast vollständig Rauschen — Bibliotheksnamen, Datensätze,
Paper-Slugs, `lecture_util`, `AutoTokenizer`. Vier Treffer stammen aus **Lecture 11**:
`init_std`, `init_base`, `model_size`, `scale_depth`.

Drei davon sind Zahlen, die man einsetzt. `scale_depth` ist es nicht.

## 2. Die Lücke: eine Konstante ohne ihren Exponenten

Lecture 11, MiniCPM-Folie:

> Scale_emb = 12, scale_depth = 1.4, init_std = 0.1, lr = 0.01

`scale_depth` kommt in **allen 17 Vorlesungs-PDFs genau einmal** vor — als dieses Literal.
Ein Faktor, der auf den Residual Stream wirkt, ist aber ohne seinen Exponenten bedeutungslos:
`scale_depth` allein sagt, **wo** der Stream landet, nicht **ob** er mit der Tiefe überhaupt
irgendwo landet. Der Exponent steht auf keiner Folie.

Gegen den Kettenkopf geprüft:

| Token | `index.html` | `i18n-en.js` |
|---|---|---|
| `scale_depth` | 0 | 0 |
| `MiniCPM` | 0 | 0 |
| `Cerebras` | 0 | 0 |
| „Tiefenskalierung" | **1** | 0 |

Die eine Fundstelle ist der stärkste Teil des Befunds. Sie steht im **Fallstrick der Karte
`mup-transfer`**:

> „Diese Rollentabelle gehört zum konkreten Lecture-11-μP-Protokoll und gilt nicht automatisch
> für andere Optimizer, **Tiefenskalierung** oder anders definierte Parameterrollen."

Die App nennt die Tiefenskalierung also genau einmal, und zwar um sie auszuschließen. Die
Breitenseite ist dagegen voll ausgebaut: `mup-derivation` leitet Initialisierung und Lernrate
aus zwei Forderungen her, `mup-transfer` trägt die Rollentabelle über r = M/M₀. Beide Karten
handeln ausschließlich von der Breite; das Lab `scaling-transfer` ist der IsoFLOPs-Offset-Fit
und hat keine Tiefenachse. **Ein gedruckter Ausschluss, der eine Lücke markiert statt sie zu
füllen** — das ist dieselbe Signatur wie in [[cs336-metric-is-a-suspicion]], nur umgekehrt.

## 3. Der Inhalt: welches Gesetz der Exponent schlagen muss

Die Karte ist nicht über die Konstante geschrieben, sondern über die Frage, die sie offenlässt.
Mit α = s·L^(−p) gibt es zwei Additionsgesetze und zwei verschiedene L-freie Exponenten:

| | kohärent (Längen addieren) | inkohärent (Quadrate addieren) |
|---|---|---|
| Formel | 1 + L·α·cos θ | √(1 + L·α²) |
| L-frei bei | p = 1 | p = 1/2 |
| Wert dort | 1,7000000000 | 1,7204650534 |

Und die beiden Fehlerbilder sind benannt, nicht nur die Beträge:

- **p = 1/2 im kohärenten Gesetz** wächst weiter: 3,4249 bei 12 Blöcken, 7,8586 bei 96,
  Faktor 2,294560.
- **p = 1 im inkohärenten Gesetz** stirbt: 1,078579 bei 12 Blöcken, 1,010157 bei 96,
  1,000638 bei 1536. Ein Modell mit 1536 Blöcken wäre fast genau seine Einbettung.
  Zu stark gedämpft ist nicht stabil, sondern ein anderer Fehler.
- **p = 0** läuft unter beiden Gesetzen weg (9,4000 bzw. 4,951767 bei 12 Blöcken).

Die Eindeutigkeit ist gemessen statt behauptet: über die Leiter von 12 auf 1536 Blöcke bewegt
sich der inkohärente Stream bei p = 0,45 noch um 1,202801, bei p = 0,55 um 0,876125 und nur
bei p = 0,5 um exakt 1,000000.

## 4. Die Pointe ist eine Koinzidenz, und sie wird ausgerechnet

Die beiden L-freien Werte liegen **1,2038 % auseinander** — an einem einzigen Modell nicht zu
trennen. Das ist aber eine Eigenschaft *dieser Konstante* und keine der Gesetze:

√(1 + s²) = 1 + s·cos θ gilt genau bei s = 2·cos θ/(1 − cos²θ), bei θ = 60° also bei
**s = 4/3**, und beide Seiten stehen dort exakt auf **5/3**. MiniCPMs 1,4 ist genau das
**1,05-fache** von 4/3, liegt also 5,0000 % über dem Punkt, an dem die Unterscheidung ganz
verschwindet. Trennen kann sie nur die Tiefe. Der Guard rechnet dieses Gegenbeispiel aus,
statt die Erklärung zu behaupten.

## 5. Eine Korrektur am eigenen Entwurf, erzwungen durch Messung

Der erste Entwurf der Karte begründete die Breitenabhängigkeit mit „unabhängige Richtungen
sind nur annähernd orthogonal" und druckte dazu zwei gezogene Zahlen (0,4001 % bei d = 64,
0,0084 % bei d = 4096). **Beides war falsch bzw. nicht haltbar:**

- E|x|² = 1 + L·α² gilt **exakt in jeder Breite**, weil die gemischten Terme im Erwartungswert
  verschwinden. Nachgemessen: √(E|x|²) trifft die geschlossene Form bei d = 16, 64, 512 und
  4096 gleich gut; der Rest ist Stichprobenfehler.
- Die Breite kommt erst ins Spiel, wenn man nach der **mittleren Länge** fragt statt nach der
  Wurzel des mittleren Quadrats — eine Jensen-Lücke. Die fällt wirklich mit der Breite:
  8,286542 % bei d = 2 bis 0,307008 % bei d = 64, und sie halbiert sich bei jeder Verdopplung.
- Die gezogenen Ziffern sind durch eine **exakte Enumeration** ersetzt: Beiträge aus den 2d
  signierten Achsen, alle (2d)^L Zustände aufsummiert. Damit gibt es keine Toleranzkonstante
  und keinen Seed, mit dem man Glück haben kann — die Lehre aus
  [[cs336-mutation-test-blind-spots]], angewandt beim Schreiben.

Die Karte sagt jetzt das Richtige, und der Guard belegt es.

## 6. Das Lab bekommt einen dritten Modus, keinen Umbau

`ablation-controls` hatte zwei Modi (Parameterledger, Normplatzierung). Der neue dritte Modus
„Was eine Tiefenkonstante skaliert" trägt drei Regler: die Konstante s (1,4 / 4/3 / 0,7), den
Exponenten p (0 / 1/2 / 1) und **das Additionsgesetz als eigenen Regler**. Letzteres ist der
didaktische Kern: der zweite Modus desselben Labs rechnet ein *kohärentes* Modell (feste
Drehung, fester Unterblock), aus dem der **falsche** Exponent folgt. Wer dort abliest, bekommt
p = 1. Das Lab zeigt also korrekt ein Gesetz, aus dem die falsche Schlussfolgerung folgt — und
genau deshalb ist das Gesetz hier ein Regler und keine Nebenbemerkung. Eine Brückenzeile im
Stage sagt das ausdrücklich.

Die Regel „ein in einem Modus inerter Regler gehört ausgeblendet" ist eingehalten
(`abDepthFields` ist versteckt, solange der Modus nicht `depth` ist) **und vom neuen Block
selbst geprüft** — der Fang ist nicht geliehen.

## 7. Guard-Block `card depth residual scaling`

**827 Prüfungen**, Suite 123 → 124 grüne Blöcke. Was er hält:

- Beide Gesetze unabhängig hier neu geschrieben und gegen die app-eigenen Funktionen gehalten,
  über 3 Konstanten × 3 Exponenten × 6 Leitersprossen.
- Die L-Freiheit **in beiden Richtungen**: der richtige Exponent hält den Stream auf 1e-12
  still, und 9 Nachbarexponenten bewegen ihn alle.
- Die Koinzidenz s = 4/3 → 5/3 als Gegenbeispiel ausgerechnet.
- Das inkohärente Gesetz durch **exakte Enumeration** über 6 Breiten und 2 Tiefen, plus die
  Jensen-Lücke mit beiden Enden benannt und der Halbierung je Verdopplung.
- **Alle 108 Zustände** des neuen Modus gerendert, jede Zelle aus dem Markup zurückgelesen,
  das L-frei-Urteil muss der gerechneten Spannweite folgen statt einem festen String.
  `ablation-controls` war vor diesem Block von **keinem** Guard der Datei renderbar.
- Die Modi-Werte des Panels müssen die sein, auf die der Update-Switch verzweigt.
- Jede Zahl der Karte mit **festgeschriebener Fundstellenzahl**, Token für Token zwischen den
  Sprachen abgeglichen, dazu die Richtungswörter je Feld einzeln.
- Jede in Backticks genannte Karten- oder Lab-ID muss existieren.
- 15 eingebaute Fixtures plus Kontrolle.

## 8. Mutationstest: 65 Mutationen, 62 gefangen, 0 entkommen, 0 unerklärt inert

Drei Kontrollmutationen in bewusst ungebundenen Feldern (DE-Titel-Interpunktion, DE-Alias-
Reihenfolge, EN-`read`-Formulierung) blieben grün; Kontrolllauf vor und nach jedem Durchgang
grün. Schlankfassung 0,45 s je Lauf (Setup bis `englishFormulas` plus die Render-Helfer plus
nur der neue Block) gegen 103 bis 199 s für die volle Suite.

**Sieben echte Entkommer des ersten Durchgangs wurden durch Nachschärfen geschlossen, nicht
durch Streichen der Mutation:**

| Entkommen | Ursache | Schluss |
|---|---|---|
| `s: 4/3` → `5/3` | die Konstantenliste wurde gelesen, aber nichts von ihr verlangt | ein wählbarer Wert muss `abDepthCoincidence()` treffen |
| `p: 0,5` → `0,55`, `p: 1` → `1,1` | dasselbe für die Exponenten | beide L-freien Exponenten und p = 0 müssen wählbar sein |
| Leiter `1536` → `1535` | die Leiter war ungepinnt | 12, 96 und 1536 müssen drin sein, weil die Prosa sie nennt |
| Spannweite invertiert; gewähltes Gesetz liest die andere Spalte | am L-freien Exponenten ist das Verhältnis beidseitig 1 | die gedruckte Spannweite wird jetzt zurückgelesen |
| `value="depth"` → `"depths"` | Panel und Switch waren nie gegeneinander geprüft | die Modi-Werte müssen übereinstimmen |
| `mup-derivation` → `mup-derivations` | eine Fundstellenzählung ist für ein **Suffix** blind | jede genannte ID muss existieren |

Die letzte Zeile ist die interessanteste und ergänzt
[[cs336-mutation-test-blind-spots]]: eine *gepinnte Fundstellenzahl* fängt keine Umbenennung,
die das alte Token als Präfix enthält. Außerdem bestätigt: zwei Entkommer kamen allein daher,
dass `includes` statt einer Zählung geprüft wurde, und ein Richtungstest mit `||` über zwei
Felder macht beide Felder mutierbar.

## 9. Kein Browsertest, und was stattdessen gemessen wurde

Geplanter Lauf, `preview_start` unbeaufsichtigt gesperrt ([[cs336-unattended-no-preview]]).
Ersatz, headless in beiden Sprachen:

- **Die Karte:** DE 12.825 und EN 12.302 Zeichen, **804 Ziffern in beiden**, 9 `vars`-Zeilen in
  beiden, kein `undefined`, kein `NaN`, kein uninterpoliertes Template, kein leeres Feld,
  58 Komma-Dezimalstellen DE gegen genau 58 Punkt-Dezimalstellen EN, kein deutsches Wort im
  englischen Render, beide Antwortschlüssel vorhanden.
- **Das Lab:** 18 Zustände je Sprache, 88.082 bzw. 84.704 Zeichen, längster Zustand 4.928,
  Tagpaare in jedem Zustand balanciert, 46 Komma- gegen 46 Punkt-Dezimalstellen, 0 deutsche
  Leckagen.
- Zusätzlich rendert die volle Suite die Karte in `accordion route`, `card numerals`,
  `card comma lists`, `english numerals`, `content numerals` und `worked steps`.

## 10. Stand und offener Rest

- Cache-Bump auf **v145** (sw.js zweimal, index.html einmal, README), README 114 → 115 Formeln.
- Volle Suite grün: **124 Blöcke**, exit 0. Laufzeit **103 bis 199 s** über drei vollständige Läufe
  derselben Datei auf derselben Maschine — die Suite schwankt um Faktor 1,9, eine einzelne
  Zeitangabe ist für sie keine Kennzahl. Quellkommentar der Accordion-Route auf 115/358/107/136/361.
- Karte kuratiert in der **Lecture-11-Station** (ihr Render-Zuhause) und als Beziehung im Concept
  `pre-post-norm`, Quellen `l11`/`a1`.
  **Präzise, weil beim Zählen aufgefallen:** eine Konzeptseite rendert nur die Formeln, die *die
  Lecture kuratiert, aus der der Leser kommt*. Lecture 3 kuratiert diese Karte nicht, also erscheint
  sie auf `pre-post-norm` **nicht auf dem Standardpfad** — deshalb hat sich die Zahl „136 auf
  Konzeptseiten" im Quellkommentar nicht bewegt. Das ist kein Defekt, sondern bestehende Praxis:
  **36** Konzept-Formel-Einträge verhalten sich schon so. Die naheliegende „Reparatur", die Karte
  zusätzlich in Lecture 3 zu kuratieren, ist geprüft und **verworfen**: **alle 107** von Lectures
  kuratierten Formeln nennen ihre Lecture selbst in `sources`, und Lecture 3 steht nicht in den
  Quellen dieser Karte. Beide Hälften sind jetzt im Guard gepinnt, damit niemand den
  Concept-Eintrag später als Render-Ort liest.
- **Offener Rest für den Menschen:** Push nach `origin/main` (steht weiter auf v136).
- **Nächster Hebel.** Die Begriffsachse ist mit diesem Lauf genauso ausgemessen wie die
  Zahlenachse mit v167: von 849 fehlenden Token war genau einer ein Hebel. Die drei
  Nachbarkonstanten derselben Folie (`init_std` = 0,1, `scale_emb` = 12, CerebrasGPTs
  `init_base` = 0,08) sind bewusst **nicht** aufgenommen — sie sind Einsetzzahlen ohne
  offene Frage, und eine Karte darüber wäre eine Referenztabelle. Der nächste prüfbare
  Hebel derselben Art wäre Lecture 11s eigene Aussage, dass MiniCPM die Lücke zwischen
  größtem Suchmodell und Ziellauf mit **~5×** überbrückt: das ist eine Verhältniszahl ohne
  Rechnung in der App, und [[cs336-extrapolation-lever-arm]] hat das Werkzeug dafür schon.
- Der Iteration Counter wurde erhöht, da der Run über einen Scheduled Task startete.
