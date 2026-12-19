# v189 — Die zwei Achten: Best-of-8-Filter gegen Gruppe von 8

Gebaut im geplanten Lauf vom 2026-12-01 auf dem Kettenkopf v188 (`e2ba065`, Branch
`claude/deep-review-v188`) in einem Scratchpad-Worktree (`wt189`, Branch
`claude/deep-review-v189`). Der Lauf endete **mitten im Mutationstest** und ohne Commit: die
Branch-Spitze stand auf der v188-SHA, die Arbeit lag uncommittet im Worktree, daneben drei
`.mutbak`-Sicherungen (inhaltsgleich mit den Arbeitsdateien, also kein mutierter Stand), kein
Report, kein `activity.md`-Eintrag. Der geplante Lauf vom **2026-12-02** fuhr den Mutationstest nach
und schloss seine Lücken, endete aber ebenfalls ohne Commit (Report-Entwurf mit Platzhaltern im
Scratchpad). **Abgeschlossen im geplanten Lauf vom 2026-12-03**: Doku eingetragen, eine dabei
sichtbar gewordene Suite-Lücke geschlossen, volle Suite grün, an Ort und Stelle committet.

## Der Befund

Lecture 16 nennt Schwierigkeitsfilterung per Best-of-n **dreimal** und rechnet sie **nie**
(Seitenzahlen gegen `pdftotext` nachgeprüft):

- S. 52 führt „Dataset construction (difficulty filtering)“ als einen von drei „Key steps“ von
  Kimis Long-CoT-Strategie.
- S. 53 gibt die Regel wörtlich: „Select only examples that models fail on best-of-8“.
- S. 63 wiederholt sie für Qwen 3: „Filtering for difficulty (by best-of-n, like kimi)“, danach
  „RL with GRPO on only 3995 examples“.

A5 §6.4 fährt GRPO mit `group_size = 8` und rechnet selbst vor: „256 means 32 prompts with 8
rollouts each“. Die Metrikliste bietet an, „pass@k for k between 1 and group_size“ zu loggen —
ausdrücklich als Nice-to-have.

**Das sind zwei verschiedene Achten, und bei n = G benennen sie dasselbe Ereignis.** „Fällt bei
Best-of-n durch“ heißt: alle n Antworten falsch. Genau dann hat eine GRPO-Gruppe derselben Breite
lauter gleiche Rewards und jeder Advantage ist null.

1. **A5s optionales Log ist die Gradientendiagnose.** Bei k = G ist 1 − pass@G *exakt* der Anteil
   der Prompts, deren Gruppe von unten kein Signal trägt. Identität, keine Näherung.
2. **Es ist nur eine untere Schranke.** Die vollständig gelösten Prompts verstummen ebenfalls, und
   kein pass@k kann sie melden — jedes pass@k ist eins, sobald eine Antwort stimmt.
3. **Der Filter wählt nach genau dem Ereignis aus, das den Gradienten löscht.** Gleichverteilter
   Prior: eine Aufgabe von neun überlebt (11,1111 %), der Posterior ist Beta(1; 9), stille Gruppen
   steigen von 22,2222 % auf **52,9453 %** (Faktor 2,3825), das Signalband um p = 0,5 fällt von
   40 % auf **4,0334 %**. Die Richtung gilt in allen 60 erreichbaren Kombinationen aus Prior, n und
   G; die Höhe ist eine Aussage über den Prior.

**Und warum der Filter trotzdem richtig sein kann:** zwischen Filter und RL liegt bei Kimi und Qwen
eine SFT-Stufe. Mit p′ = p + s·(1 − p) dreht das Urteil bei **s\* = 0,137078**; bei s = 0,4 liegt
der gefilterte Satz mit 1,2162 % gegen 18,7003 % um Faktor 15,3761 vorn. Das Vorzeichen des Befunds
hängt an einer Zahl, die niemand loggt. Die Gruppengröße ist dagegen der teure Hebel: der Anteil
fällt harmonisch (9/(G + 9) von unten), und bei festen 256 Antworten bleiben bei G = 64 vier Prompts.

## Gebaut (am 2026-12-01)

- Formelkarte `bon-dead-group` (DE/EN), Lecture 16 direkt hinter `rollout-cost-split`, im Konzept
  `rlvr-systems`. 134 → 135 Formeln.
- Lab `bon-difficulty-filter` (Modul `rlvr`), drei Ansichten: A5s eigener Batch samt Identität,
  Kimis Filter, die Wette auf den Sprung. 71 → 72 Labs. Verweist auf `rlvr-system-transfer`, das
  p⁸ + (1−p)⁸ für ein eingestelltes p schon rechnete — neu ist, woher p kommt.
- Guard-Block `card bon dead group` (144 → 145 Blöcke), jeder Float jedes erreichbaren Zustands
  gegen exakte BigInt-Brüche.
- Cache v164 → **v165**.

## Abgeschlossen am 2026-12-02: was der Mutationstest fand

**Der Harness war kaputt, und zwar genau so, wie die Memory-Lehre es beschreibt.** Nach einer
Guard-Mutation stellte `restore()` die Guard-Datei wieder her, baute aber die Schlankfassung
`_slim.mjs` nicht neu. Die zwei HTML-Kontrollen direkt hinter den vier Guard-Mutationen liefen
deshalb gegen den mutierten Guard und meldeten „gefangen“ — mit der Fehlermeldung der
vorangegangenen Mutation (`9/(G + 9) is 0.75`, also 9/12 statt 9/13). Die dritte Kontrolle war
eine Guard-Mutation, baute neu und blieb grün. Repariert: nach **jedem** `restore()` neu bauen.

**Drei Muster waren mehrdeutig** und mutierten gar nichts: das Konzept-Muster traf auch die
Lecture-Liste (2 Treffer), der Kimi-Satz steht dreimal im HTML (Kommentar, Stage, Lab-Text) und das
englische Muster suchte gerade Anführungszeichen statt der typografischen. Die Zitat-Mutationen
ersetzen jetzt **alle** Vorkommen — „nicht mehr wörtlich zitiert“ heißt: nirgends.

**Acht Mutationen entkamen.** Fünf davon waren echte Lücken, drei waren inert:

| Mutation | Grund | Jetzt |
|---|---|---|
| Standardfehler mal statt durch Promptzahl | kein Anker auf `data-bon-se` | Anker aus exaktem Anteil und A5s Promptzahl, alle 15 (Prior, G) |
| Boden 2·0,5^G ohne Faktor 2 | kein Anker auf `data-bon-floor` | Anker = Formel der stillen Gruppen bei p = ½ ausgewertet, alle 20 (n, G) |
| Faktorspanne invertiert | kein Anker auf `data-bon-lo/hi` | Spanne exakt über die Prioren, plus „lo > 1“, weil der Kasten „hebt“ sagt |
| Hebel-Sprossen [8,16,32] statt [8,16,64] | Transferantwort zitiert G = 64, kein Abgleich | `BON_QUOTED_G` = [8, 16, 64] muss Sprosse sein; die Pins rechnen an denselben G |
| Mittellastiger Prior Beta(2; 3) unter dem Label Beta(2; 2) | Symmetrie-Prüfung fand den gleichverteilten Prior noch symmetrisch | Label muss `Beta(a; b)` der Parameter tragen, DE und EN |
| pass@k-Leiter ohne G (`k < G`) | inert: die Folgezeile hängte G wieder an | Folgezeile gelöscht (toter Code, jedes G teilt 256 und ist Zweierpotenz); Guard verlangt Leiter 1, 2, 4 … G und rendert jede Zeile gegen exakte Brüche |
| Leiter endet bei G − 1 | inert: dieselbe tote Zeile, sie feuerte nie | Code gelöscht, Mutation entfällt |
| `gap(0) <= 0` → `< 0` | **beweisbar inert**: der Guard verlangt gap(0) > 0 in allen 60 Zuständen; exakt nachgemessen ist das Minimum 0,0015547 (mittellastig, n = 2, G = 64) | bleibt inert, Grund gemessen |

Dazu kam eine ungeprüfte Richtungsaussage in der Transferantwort („der Standardfehler des Anteils
wächst dabei“): für den gefilterten Satz von G = 8 auf G = 64 stimmt sie (0,0882 → 0,1644), aber
unter dem mittellastigen Prior fällt der ungefilterte Standardfehler — der Guard misst sie jetzt.

**Ergebnis des zweiten Durchgangs:** 64 Mutationen, **60 gefangen, 0 echte Lücke entkommen**,
1 beweisbar inert (`gap(0) <= 0` gegen `< 0`, Grund gemessen: exaktes Minimum 0,0015547), 3 grüne
Kontrollen, Kontrolle vor und nach grün.

## Abgeschlossen am 2026-12-03: was die volle Suite noch fand

Lauf 2 hatte die volle Suite zwar gestartet, aber sie scheiterte an `cache version`: sw.js nannte
v165, und `activity.md` trug noch keinen „Cache-Bump auf v165“, weil der Eintrag nur als Entwurf im
Scratchpad lag. Diese Prüfung steht weit vorne — die Suite erreichte deshalb nie `accordion route`,
und dort stand der Quellkommentar über dem Akkordeon-Ausgang noch auf **134 Detailseiten, 415
Akkordeon-Instanzen (134/130/151) und 420** am formelreichsten Ankunftsort. Die Daten sagen jetzt
135, 418 (135 Tafelwerk, 131 über 17 Lectures, 152 auf Konzeptseiten) und 423: die neue Karte ist
eine Detailseite mehr, steht in einer Lecture mehr und auf einer Konzeptseite mehr. Kommentar
nachgezogen.

Der nächste Durchlauf kam weiter und scheiterte an `formula field fallthrough`: die Karte
`bon-dead-group` hatte **keine englische `expr`**. Auf der englischen Karte stand also die deutsche
Formelzeile — „P(alle G falsch) … P(Gruppe ohne Signal) … Filter behält mit“ —, und „Copy LaTeX“
lieferte dieselben deutschen `\text{}`-Stücke. Beide Felder sind jetzt übersetzt; danach lief die
Suite bis zum Ende grün. Keiner der beiden Fehler war in Lauf 1 oder 2 sichtbar, weil die Suite dort
nie über `cache version` hinauskam.

## Lehren

- **Eine Schlankfassung ist ein Artefakt des Guards und veraltet mit ihm.** Wer den Guard mutiert,
  muss die Schlankfassung nach dem Zurücksetzen neu bauen — sonst prüft die nächste Mutation gegen
  den kaputten Guard, und eine Kontrolle wird „gefangen“. Die Kontrollen haben das hier sofort
  gezeigt, und zwar mit einer *fremden* Fehlermeldung: das ist das Erkennungszeichen.
- **Toter Code macht Mutationen inert, und die richtige Antwort ist Löschen, nicht Dokumentieren.**
  Die Rückfallzeile in `bonPassKs` war durch eine andere Guard-Regel (G teilt 256) unerreichbar; mit
  ihr waren zwei Mutationen unfangbar. Ohne sie ist die eine gefangen und die andere existiert nicht.
- **Ein Label ist eine zweite Angabe derselben Parameter.** Eine Symmetrie-Prüfung, die „es gibt
  einen symmetrischen Prior“ verlangt, ist blind, sobald es zwei gibt und einer kippt. Der Leser
  liest die Parameter aus dem Label; dort gehört der Anker hin.
- **Ein Zitat-Mutant muss alle Vorkommen ersetzen.** Ein Satz, der dreimal dasteht, ist gegen eine
  Einzelmutation blind — „nicht mehr zitiert“ ist eine Aussage über alle Stellen.
- **Ein Doku-Fehler vorne in der Suite verdeckt einen Inhaltsfehler hinten.** „Scheitert nur an der
  fehlenden Doku“ war eine Vermutung über alle Blöcke dahinter, und sie war falsch. Wer einen Lauf
  birgt, muss die Suite bis zum letzten Block grün sehen.

## Kein Browsertest

Alle drei Läufe waren geplant, `preview_start` ist unbeaufsichtigt gesperrt. Ersatz: in Lauf 1
headless Renders aller Zustände des Labs in DE und EN, in jedem Lauf zusätzlich der eingebaute
Render-Sweep der Suite (`lab render sweep`: 1.798 Renders über 72 von 72 Labs in beiden Sprachen,
balanciert, frei von `undefined` und uninterpolierten Platzhaltern, kein deutsches Wort im
englischen Render). Der echte Browsertest (DE/EN, 360 px, Konsole) bleibt offen.

## Cache

**v164 → v165** (sw.js zweimal, index.html, README; README-Zählungen 134 → 135 Formeln und
71 → 72 Labs).

## Was das für den Lernpfad bedeutet

Wer A5 §6.4 löst, loggt pass@k als Nice-to-have und hält es für eine Leistungskennzahl. Nach diesem
Lauf steht in der App, dass dieselbe Zahl bei k = G die **Gradientendiagnose** ist: der Anteil des
Batches, der nichts lernt — und dass die Folien von Lecture 16, die Kimis und Qwens Filter nur
nennen, genau dieses Ereignis zur Auswahlregel machen. Das beantwortet eine Frage, die man beim
Debuggen eines flachen GRPO-Laufs wirklich stellt („warum bewegt sich nichts?“), mit einer Zahl, die
man ohnehin schon loggen kann.

## Weiter offen

L15 (RLHF, noch kein Lab), L11 S. 48, Lingle Tab. 7 λ = 0; `moe-capacity` zitiert L4 S. 34 für eine
Gleichung, die dort nur als Grafikbeschriftung steht. Zum Veröffentlichungsstand: `origin/main`
steht auf `781cdad` (der Merge des Leseposition-Syncs in v136, 07.10.) und ist **Vorfahre** der
Kette — kein Seitenast mehr, aber die Kette liegt 109 Commits davor und ist ungepusht. Der
Haupt-Checkout trägt weiter uncommittete Codex-Arbeit (mtimes 05./06.10.). Pushen und die
Codex-Reste sind Entscheidungen für den Menschen, nicht für einen geplanten Lauf.
