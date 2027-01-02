# Activity

Iteration Counter: 87

## UX - 2027-01-02 - Shortcut einfacher: 3-Zeilen-Code, eingeklappte Referenzlisten & Zurueck-Button (v189)

- Status: lokal auf `main`, **noch nicht gepusht**.
- **Shortcut-Stationen (`01–10`, nur `inSprint` — langer Weg unveraendert):**
  - `foundationCodeMarkup(c)`: unter jeder Grafik 2–4 exakte Python-/PyTorch-Zeilen (`data-no-i18n`, DE/EN-Kommentare,
    flache `border-top`-Zeile ohne Extra-Box), passend zum Zahlenbeispiel der jeweiligen Station.
  - Verknuepfte **Formelkarten** und **Assignment-Probleme** klappen auf den Shortcut-Stationen jetzt standardmaessig
    zu (`<details class="shortcut-deep-dive">` samt Anzahl/Punkten) — deutlich kuerzerer Lesefluss auf dichten
    Stationen wie `10 · Ressourcenrechnung`.
  - `conceptSprintContinuation(c)`: zusaetzlicher **← Zurück**-Button ab Station 02 neben **Nächste Station →**.
- Cache-Bump auf **v189** (`sw.js` zweimal, `index.html`, `README.md`).

## UX - 2027-01-01 - Eine Linie je Uebergang, Luft zu jedem Text (v188)

- Status: lokal, **nicht committet und nicht gepusht**, wartet auf das Ja des Nutzers. Interaktiver Lauf, der Zaehler
  bleibt.
- Anlass: Die Suche aus v187 mass nur Knoepfe, Farbflaechen und Linienpaare unter 14 px. Beim Ansehen der Handybilder
  fielen Ueberschriften auf, die direkt unter einer Linie sassen. Alle Punkte unten waren schon vor v187 live.
- Text an einer Linie behoben: unter Rechenlisten und Shape-Zeilen (50 Labs und regulaerer Pfad), letzte Zeile der
  Begriffslisten (167 Seiten), Hinweis ueber der Blaettern-Leiste in Tablet-Breite (57 Seiten).
- Leere Doppellinien behoben: nach der Zeichenliste der Formeln (128 Seiten), zwischen Shape-Bloecken (11 Labs, in
  `scaling-fit` sogar drei Linien), nach dem Paper-Link (2 Seiten), am Handy vor der Seitenspalte (138 Seiten).
- Umfang: CSS und vier kleine Feinschliff-Punkte in `index.html`: `.detail-aside` auf Desktop innerhalb des Viewports
  scrollbar (`max-height: calc(100dvh - 104px); overflow-y: auto`), auf Stationen mit Grafik kein doppelter
  tuerkiser Callout vor `KURZ GESAGT` (`<p class="muted">` statt `.callout.accent`), direkter Link zum Abruftraining
  unter der Uebersichts-Zeile zu den Abrufkarten, englischer `<html lang="en">`-Fallback in `#sidebarContext`.
  Cache-Bump auf **v188** (`sw.js` zweimal, `index.html`, `README.md`).
- Neue Suche ohne Grenzwert fuer Linienpaare (zwei Linien, zwischen denen nichts steht), dazu Text und Flaechen naeher
  als 7,5 px. Gegenprobe v187: 16 Muster, alle echt. Jetzt 0 auf 336 Routen, zu- und aufgeklappt, in neun Breiten von
  390 bis 1440 px, in allen 1.687 Auswahl-Zustaenden der 77 Labs und in WebKit.
- Geprueft: volle Suite gruen (167 OK-Zeilen), 3.536 Aufrufe in vier Groessen ohne Kontrast-, Ueberlauf-, Tippflaechen-
  oder Konsolenbefund, WebKit 38 von 38, Update von v186 und offline 23 von 23. Nicht geprueft: ein echtes iPhone.

## Merge - 2027-01-01 - GRPO-Handaufgabe und neue Oberflaeche auf einer Linie (v187)

- Status: am 2027-01-01 mit dem Ja des Nutzers nach `origin/main` gepusht, mit der Vorgabe, dass Optik und
  Uebersichtlichkeit dabei nicht schlechter werden. Inhalt: der Branch `claude/dreamy-mcclintock-c9a71e` (GRPO-Handaufgabe),
  gemergt in `main` (v186, `cca37d3`), und die Abstaende unten. Interaktiver Lauf, der Zaehler wird nicht erhoeht; die 87
  stammt vom geplanten Lauf des Branches.
- Cache-Bump auf **v187** (`sw.js` zweimal, `index.html`, `README.md`). Beide Seiten hatten 185 auf 186 gesetzt; gleiche
  Aenderungen meldet git nicht als Konflikt. Gegenprobe im Browser: Ohne neue Nummer behaelt ein Geraet mit v186 den
  alten englischen Auftragstext neben der neuen Aufgabe.
- Drei Zeilen dazu: Unter den Tabellen der Handaufgaben sind 14 statt 6 px Platz; ihre Eingabe ist auf dem Handy etwas
  kleiner, damit keine Zeile umbricht; die Videoseite verlinkt dasselbe Icon wie die App (Chrome meldete dort auf der
  Live-Seite einen 404 fuer `favicon.ico`, schon in v185).
- Abstaende: Der neue Block haette im A5-Thema zwei Trennlinien uebereinander gebracht. Eine Suche ueber alle 336 Routen
  fand dazu 13 Muster, die schon v186 hatte: Knoepfe und farbige Hinweise ohne Abstand auf einer Trennlinie
  (Assignments, Konzept- und Etappenseiten, regulaerer Pfad, rund 30 Labs) und doppelte Linien in 8 Labs. Drei neue und
  eine erweiterte CSS-Regel beheben sie, danach 0 Befunde in DE/EN, hell/dunkel, vier Groessen und in WebKit. Gegen v186
  verglichen aendert sich sonst nichts: je Stelle 14 px mehr Luft oder eine Linie weniger. Die eingeklappte
  Loesungszeile der Handaufgaben sitzt jetzt mittig zwischen ihren Linien.
- Inhalt nachgeprueft: alle zwoelf Loss-Werte unabhaengig von der App nachgerechnet, die Regeln im A5-Handout nachgelesen.
- Volle Suite gruen: 167 OK-Zeilen (v186: 166). Mutationstest: 25 Fehler an GRPO-Block, Handaufgaben und Versionsnummer
  und die 38 aus v186 alle gefangen, Kontrollen gruen.
- Browser: 3.536 Seitenaufbauten (221 Routen) ohne Befund; der GRPO-Block an beiden Stellen in DE/EN, hell/dunkel und vier
  Groessen; Update von v186 und Offline 23, Farbschema 27, Login/Import 29, Video 204, Handymenue 48, WebKit 38 Pruefungen.
- Offen bleibt, was im GRPO-Eintrag unter „Offen“ steht; ein echtes iPhone ist nicht getestet.

## UX - 2027-01-01 - Hell als fester Standard, ruhige Struktur ohne Kaesten, Endabnahme (v186)

- Status: Endabnahme GO, mit dem Ja des Nutzers am 2027-01-01 auf `main` committet und nach `origin/main` gepusht
  (`cca37d3`, baut auf v185 auf); Deploy gruen, live geprueft. Interaktiver Lauf, der Iteration Counter bleibt bei 86.
- Farbschema:
  - Ein Schluessel `cs336-theme-v1`, gespeichert wird nur `"dark"`; kein Eintrag heisst hell. `theme` ist kein Teil des
    Lernstands mehr: Login, Logout, Import und ein voller oder gesperrter Speicher koennen das Schema nicht mehr aendern.
  - Dasselbe Vorab-Script im `<head>` von `index.html` und `attention-explainer.html` setzt es vor dem ersten Paint;
    `pageshow` (Zurueck/Vor aus dem Seitenspeicher) und `storage` (zweiter Tab) ziehen nach. `manifest.webmanifest` ist hell.
- Struktur der App: ein Listenmuster (Nummer in der Farbe des Wegs, Titel, eine Zeile, Trennlinie) fuer Uebersicht,
  Seitenleiste und Lecture-Liste; eine Titelgroesse (36 px, nur die Uebersicht 41; vorher auf rund 180 Seiten 58 px);
  Plaketten und Zahlenkaesten sind Text. Gerahmte Kaesten ueber alle 221 Seiten: 1.051 -> 7 (die GPU-Zeichnungen in den
  Labs `parallelism` und `triton-tile`), verschachtelt 188 -> 0.
- Seitenleiste: Weg 1 mit Video, 10 Stationen und `Weiteres: E1–E4 & Paper` (oeffnet sich auf diesen Seiten, merkt sich nur
  den eigenen Klick); gemeinsame Werkzeuge (Formeln, Glossar, Notizen, Abruf) lassen sie, wie sie war. Uebersicht und
  Stationen passen bis 1280x720 ohne Scrollen; Etappen (bis 116 px) und lange Lecture-Listen scrollen, die aktive Zeile
  bleibt sichtbar. Im Handymenue ist jede Zeile mindestens 44 px hoch (vorher 38 bis 42) und der Grund deckend.
- Video-Seite: dieselben Farben wie die App, Zeichenflaeche bleibt dunkel; Steuerung liegt in sechs Groessen ganz im Fenster;
  keine wiederholten DOM-Schreibzugriffe im Stillstand; Texte und Tooltips vollstaendig in beiden Sprachen; Cmd- und
  Strg-Kuerzel des Browsers steuern das Video nicht mehr mit (Cmd+F schaltete Vollbild, Cmd+M den Ton).
- Lesbarkeit: 13 zu schwache Textkontraste, zu blasse Feldraender und 37 gekuerzte Erklaerungen ohne Weg zum Rest behoben.
- Cache-Bump auf **v186** (`sw.js` zweimal, `index.html`, `README.md`).
- Waechter: neuer Block `color scheme` (88 Pruefungen); `shortcut navigation`, `paper bridge` und `attention explainer` an
  die neue Struktur angepasst. Die Zahl der Etappen auf der Uebersicht hatte der v186-Entwurf aus der Pruefung genommen,
  sie gilt wieder. Die Stillstand-Pruefung des Play-Symbols war schon in v185 blind (sie zaehlte ein Element, das niemand
  beschreibt); jetzt zaehlt jeder Schreibzugriff in allen acht Kapiteln und beiden Sprachen.
- Volle Suite gruen: 166 OK-Zeilen (v185: 165). Mutationstest mit schlanker Suite: 38 von 38 gefangen, Kontrolle gruen.
- Browser: Chrome mit 3.536 Seitenaufbauten (221 Routen, DE/EN, hell/dunkel, 1440x900, 1280x720, 390x844, 375x812) ohne
  Befund bei Kontrast, Ueberbreite, abgeschnittenem Text, Touch-Zielen und Konsole; Farbschema 27, Login/Import 29, Offline
  und Update von v185 20, Video 204 Pruefungen; kein falsch gefaerbtes Bild in 255 gezeichneten Frames (v185: 185 von
  267). Apples WebKit (privat, Speicher gesperrt, Speicher voll) 38 Pruefungen.
- Der zweite Stand mit derselben Nummer (GRPO-Handaufgabe) ist mit v187 zusammengefuehrt.

## Inhalt - 2026-12-31 - Station a5-pg und A5-Thema on-policy-grpo: ein GRPO-Loss von Hand, mit Schluessel, der den Fehler benennt (v186, geplanter Run)

- Status: gebaut auf Branch `claude/dreamy-mcclintock-c9a71e` (Fast-Forward von `claude/funny-lederberg-732f2e`, v185 +
  Docs), dort als v186; seit 2027-01-01 als **v187** auf `main` (Eintrag oben). Geplanter Lauf, Zaehler 86 -> 87.
- Luecke: Die Station `a5-pg` (acht Kernprobleme) verlangte „Verfolge einen Rollout als Tensor", das A5-Thema
  `on-policy-grpo` „Rechne eine Promptgruppe vollstaendig"; beide nannten keine Zahl. Die Labs decken
  je ein Glied ab (`policy-loss-tracer` nimmt die Advantages als ±1 gegeben, `grpo` die Std-Konvention,
  `microbatch-denominator` das Gewicht), keines die ganze Kette und keines die Gruppenachse.
- Neu: ein Mini-Batch aus zwei Prompts mit je zwei Antworten (Rewards 1, 0, 1, 1), fuenf Schritte und eingeklappt der
  Schluessel: Advantages 0,7071 / -0,7071 / 0 / 0, Masken, Mittel je Antwort, Loss -0,1591, derselbe Wert in zwei
  Mikrobatches, dazu was der Gradient bewirkt. Elf typische Fehler landen je auf einem eigenen Loss; fuenf davon sieht man
  schon an den Advantages (eps vergessen = nan, falsche Achse, ganzer Batch, np.std, ohne std), sechs erst am Loss.
  B = G = 2 ist Absicht: ein vertauschtes view meldet dann keinen Shape-Fehler, die Zahl schon.
- Der Block steht einmal im Code (`qpGrpoMarkup`, `hand:"grpo-step"`) und erscheint an beiden Stellen bytegleich.
  Alle Werte rechnet die Seite; mit PyTorch 2.8 nachgerechnet, auch die Gradienten (-0,0884 / +0,1768 je log p).
- Cache-Bump auf **v186** (sw.js zweimal, index.html, README).
- Waechter: neuer Block `grpo step key` (171 Pruefungen). Referenz aus A5 Gl. (32) plus die zwoelf mit PyTorch gemessenen
  Ergebnisse getippt; Eigenschaften (zwoelf verschiedene Losses, Stufe 1/2, gleicher Praefix = gleiche Logwahrscheinlichkeit,
  Gradient per Differenz); Seite in beiden Sprachen, jeder Fehler mit eigener Zahl und Ursache; Thema bytegleich mit der
  Station und sonst nirgends; vier Fixtures.
- Volle Suite gruen: 166 OK-Namen (v185: 165), einmal am Stueck (5:30 min) vor der letzten CSS- und Kommentaraenderung,
  auf dem committeten Stand nach Bloecken auf vier Prozesse verteilt (4:58 min, Vereinigung wieder alle 166 Namen).
- Mutationstest mit schlanker Suite in Kopien: 39 von 39 gefangen, 0 entkommen, 0 inert, Kontrolle vorher und nachher
  gruen; die Meldungen gelesen, jede Mutation faellt aus ihrem eigenen Grund auf.
- Browser (file://, 375 px, DE und EN): Tabelle zuerst 279 px in 257, dann nur passend, weil die Masken umbrachen; jetzt
  257/257 mit einzeiligen Zeilen (`.is-tight`). Keine Konsolenfehler, Speicher unveraendert (Schreiben gesperrt, Hash gleich).
- Offen: `a5s-core` (optional) verlangt „drei kurze Dokumente" und „vier Logwahrscheinlichkeiten", ohne sie zu nennen;
  Lab `policy-loss-tracer` gibt demselben Praefix [7] zwei Logwahrscheinlichkeiten fuer Label 8 (-0,1 und -0,3), maskiert,
  also ohne Folge fuer den Loss; Station 10 → A1·1 (Nutzerentscheidung); drei Explainer-Saetze; Push (braucht Nutzer-Ja).

## Veroeffentlichung - 2026-12-30 - Kette bis v185 auf `origin/main` (manuell)

- Auf das Ja des Nutzers („Ja, pushen“ auf die Frage nach der Kette bis v183) Fast-Forward `aba706d..683d057` nach
  `origin/main`. Geprueft vorher: `origin/main` Vorfahre von v183, 155 Commits, nur App-Dateien und Lauf-Reports
  (keine Secrets, keine PDFs). Manueller Lauf, Zaehler unveraendert (86).
- Eine Minute spaeter schob eine andere Sitzung v185 (`054415f`) nach, ebenfalls Fast-Forward. `origin/main` steht
  damit auf v185.
- Deploy (GitHub Pages, Guards laufen im Build): der v183-Lauf wurde wegen `cancel-in-progress` zugunsten des
  v185-Laufs abgebrochen (kein Code-Fehler); der v185-Lauf stand ueber 20 Minuten als „queued“ ohne Runner, ohne
  offene Umgebungsfreigabe. Ergebnis ungeprueft: `gh run list --repo marvinhooo/learning-by-doing --limit 3`.
- Der Haupt-Checkout (`main`, lokal `aba706d`) wurde nicht angefasst; dort zieht `git pull --ff-only` nach.

## Inhalt - 2026-12-30 - A1-Thema text-tokenizer zeigt Korpus und Schluessel der Station a1-bpe (v185, geplanter Run)

- Status: lokal auf Branch `claude/infallible-taussig-1e0eef` (Fast-Forward von `claude/zealous-bhabha-c6167c`, v184),
  **nicht gepusht**. Geplanter Lauf, Zaehler 85 -> 86.
- Luecke (offen seit v183): Das Thema `text-tokenizer` im Assignment-Guide A1 (Lecture-Weg) verlangte „Simuliere danach
  zwei BPE-Merges inklusive Tie-Break und Special-Token-Grenze von Hand" und nannte weder Korpus noch Loesung. Die Station
  a1-bpe des regulaeren Pfads hat beides seit v183; wer den Lecture-Weg ging, sah es nie.
- Neu: `ASSIGNMENT_MISSION_GUIDES["text-tokenizer"].hand = "bpe"`; `assignmentMissionMarkup` rendert darunter
  `qpHandMarkup({hand})`, also denselben Block aus derselben Funktion (Korpus `tea hat tea<|endoftext|>the that that`,
  fuenf Schritte, eingeklappt Zaehltabellen, `merges`-Liste, fuenf benannte Fehllesungen, Lab-Knopf). Er steht unter dem
  „Exakten technischen Auftrag" und vor der Problemliste; der Auftrag sagt jetzt „– am Mini-Korpus unten, mit
  Loesungsschluessel" / „– on the tiny corpus below, with a key".
- Cache-Bump auf **v185** (sw.js zweimal, index.html, README).
- Waechter: neuer Block `mission hand bpe` (83 Pruefungen). (1) Auf der A1-Seite steht der Block in beiden Sprachen genau
  einmal, im Thema text-tokenizer, auf keiner anderen Assignment-Seite; (2) bytegleich mit dem Block der Station, also
  gilt `hand bpe key` auch hier; (3) unter dem Auftrag (der „unten" sagt) und ueber der Problemliste; (4) die Zuordnung
  aus dem Inhalt gelesen: ueber alle fuenf Assignments zeigt jedes Thema den Block genau dann, wenn sein Auftrag
  BPE-Merges von Hand verlangt; (5) Fixtures.
- Volle Suite gruen: 165 OK-Zeilen am Stueck (v184: 164), 5:25 min.
- Mutationstest mit schlanker Suite in einer Kopie: 23 von 23 gefangen, 0 entkommen, 0 inert, Kontrolle vorher und
  nachher gruen; jede Pruefung des Blocks hat mindestens eine eigene ausloesende Mutation. Im ersten Anlauf standen sechs
  reine Abschaltungen (`if (false)`) in der Liste, die auf korrektem Inhalt nie auffallen koennen; ersetzt durch
  Inhaltsmutationen (Block verschoben, Block auf A2, Lab-Knopf an der Quelle) und zwei Totmann-Mutationen am Waechter.
- Browser (file://): Thema zeigt Korpus, Schritte, Schluessel; 375 px ohne Ueberbreite (Block 325 px, Tabellen 257 px).
  Die Seite schrieb beim Test eine Leseposition; Speicher auf den Stand davor gesetzt (readingPosition null) und nach
  Neuladen per Laenge und Hash verglichen: gleich.
- Offen: Station 10 → A1·1 (Nutzerentscheidung); drei Explainer-Saetze neu vertonen; Push der Kette (braucht Nutzer-Ja).

## Inhalt - 2026-12-29 - Station a1-train: die zwei Zahlen des ersten Schritts mit Schluessel, der den Init-Fehler benennt (v184, geplanter Run)

- Status: lokal auf Branch `claude/zealous-bhabha-c6167c` (Fast-Forward von `claude/funny-lederberg-732f2e`, v183),
  **nicht gepusht**. Geplanter Lauf, Zaehler 84 -> 85.
- Luecke: Die Station `a1-train` verlangte „Ueberfitte zuerst einen winzigen Batch“ und nannte keine Zahl, die man
  davor erwarten muss. A1s Adapter laden fertige Gewichte (Lab `init-scale`), also prueft kein Test die
  Initialisierung; der erste geloggte Loss ist die erste Stelle, an der ein Lauf sie zeigt.
- Neu: Unter der Aufgabe steht „Zuerst vorhersagen: die zwei Zahlen deines ersten Schritts“ (`loss.item()` und
  `logits.std().item()` vor dem ersten `optimizer.step()`), vier Schritte und eingeklappt ein Schluessel: nach der
  letzten RMSNorm hat jeder Vektor die Laenge √d_model, also s = √d_model · std(W_head) und Loss = ln V + s²/2.
  Fuer A1s TinyStories-Modell: ln 10.000 = 9,2103, σ = 0,013793, nach dem Abschneiden 0,013608, s = 0,3079,
  Loss 9,2577. Die Tabelle nimmt die fuenf Varianten des Labs `init-scale` plus RMSNorm-Gain mit Nullen (A1s dritte
  Regel): jeder sichtbare Fehler hat sein eigenes logits.std() (0,312 Grenzen ±3; 0,004 std=σ²; 0,000 Gain null;
  0,577 PyTorch-Standard), der Loss allein mischt zwei (beide 9,210), die Breitenregel aufs Embedding ist blind
  (dieselben Zahlen wie richtig, weil die letzte RMSNorm jede Laenge auf √d_model setzt) und verweist aufs Lab.
- Die Zahlen rechnet die Seite aus `isVariantRow` des Labs, nichts ist getippt. Mit PyTorch 2.11 auf einem echten
  Pre-Norm-Modell in A1s Breite nachgemessen: mittleres logsumexp 9,2579 (Formel 9,2577), PyTorch-Standard 9,3769
  (9,3770); einzelne Batches wackeln um das Ziel-Logit, deshalb entscheidet die Tabelle nach logits.std().
- Aufgabe der Station um einen Satz ergaenzt („Sage zuerst die zwei Zahlen deines ersten Schritts unten voraus“).
- Cache-Bump auf **v184** (sw.js zweimal, index.html, README).
- Waechter: neuer Block `start loss key` (102 Pruefungen). (1) Abschneidefaktor per Simpson statt erf-Reihe, die sechs
  Faelle aus A1 §3.3.1/§7.2.1 getippt; (2) ein gezogener LM-Head [10.000, 512] fuer drei Faelle landet auf s (Abweichung
  ≤ 0,12 %, Toleranz 0,4 %) und auf ln V + s²/2 (≤ 0,0011, Toleranz 0,005); (3) jede Behauptung als Eigenschaft: eigenes
  logits.std() je sichtbarem Fehler, genau ein blinder Fall, der Loss mischt genau std=σ² und Gain null; (4) die Seite in
  beiden Sprachen: Tabelle Zeile fuer Zeile, Rechenbuch als Paare, Ursachen in Reihenfolge, Lab-Knopf; (5) Fixtures.
  `hand bpe key` zaehlt jetzt nur `data-qp-hand="bpe"` (vorher jede Handaufgabe).
- Volle Suite gruen auf dem committeten Stand: 164 OK-Zeilen am Stueck (v183: 163), 5:23 min.
- Mutationstest mit schlanker Suite in einer Kopie: 31 von 31 gefangen, 0 entkommen, 0 inert, Kontrolle vorher und
  nachher gruen. Im ersten Anlauf 29/31: ein deutsches Label im Englischen (Labels gegen `QP_START_CASES` selbst
  geprueft) und ein falsches ln V im Rechenbuch (9,2103 stand auch in der Summe der naechsten Zeile). Labels jetzt im
  Waechter getippt, Rechenbuch als Zeilenpaare.
- Browser (file://, EN und DE): Aufgabe in drei Schritten, Rechnung, Tabelle, sechs Ursachen; 375 px ohne Ueberbreite
  (Tabelle 257 px). Ein Ursachensatz danach geschaerft („die letzte RMSNorm setzt jeden Vektor auf √d_model“ statt „die
  erste gibt dem Embedding seine Laenge zurueck“). Speicher auf den Stand vor dem Test gesetzt, nach Neuladen verglichen.
- Offen: A1-Mission `text-tokenizer` (BPE-Handrechnung ohne Korpus, seit v183); Station 10 → A1·1 (Nutzerentscheidung);
  drei Explainer-Saetze neu vertonen; Push der Kette (braucht Nutzer-Ja).

## Inhalt - 2026-12-28 - Handaufgabe der Station a1-bpe mit Korpus und Schluessel, der den Fehler benennt (v183, geplanter Run)

- Status: lokal auf Branch `claude/funny-lederberg-732f2e` (Fast-Forward von `claude/jolly-antonelli-ab7e23`, v182),
  **nicht gepusht**. Geplanter Lauf, Zaehler 83 -> 84.
- Luecke (offen seit v182): Die Aufgabe der Station `a1-bpe` verlangte zwei BPE-Merges „an einem Mini-Korpus von Hand,
  einschliesslich eines Gleichstands und einer Special-Token-Grenze“ und nannte weder Korpus noch Loesung. Wer sie
  abarbeitete, konnte sein Papier nicht pruefen. Die anderen Stationen mit Rechenaufgaben (a1-accounting, a2-calcs,
  a5-variants) haben Labs, die den Schluessel auf den Handout-Daten rechnen; a1-bpe war der Ausreisser.
- Neu: Unter der Aufgabe steht der Korpus `tea hat tea<|endoftext|>the that that`, fuenf Arbeitsschritte und
  eingeklappt ein Loesungsschluessel, den die Seite selbst rechnet: Pre-Tokens (`tea` und `␠tea` sind zwei
  verschiedene, `␠that` zaehlt doppelt), Zaehltabelle vor Merge 1 mit Bytes in Hex, Tabelle vor Merge 2 (vorher/jetzt,
  veraenderte Zeilen blau, Sieger tuerkis, mit Legende), `merges = [(b't', b'h'), (b'a', b't')]`.
  Der Korpus ist so gewaehlt, dass vier Paare bei Merge 1 gleichauf liegen (je 3) und jedes zu einer anderen Lesart
  von A1 §2.5 gehoert: (t, h) ist A1s Regel, (h, a) das zuerst gezaehlte Paar (`max(counts, key=counts.get)`),
  (a, t) das geloeschte statt abgetrennte Special Token (tea und the kleben zu ␠teathe, (a, t) zaehlt 4), (␠, t) das
  kleinere Paar. Bei Merge 2 kommen zwei hinzu: (t, e), wenn `<|endoftext|>` als Text mitzaehlt (sein endoftext
  liefert ein drittes (t, e)), und (h, a), wenn die Zaehlung nach Merge 1 nicht nachgefuehrt wird (sie faellt von 3
  auf 1). Ein falsches Ergebnis nennt damit seine Ursache. Die zwei Haelften von A1s Absatz „Removing special tokens
  before pre-tokenization“ (nicht ueber die Grenze mergen; selbst nichts zaehlen) sind je ein eigener Fehler.
- Erster Korpus `hat tea<|endoftext|>that the` hatte dieselben fuenf Diagnosen, aber kein Pre-Token kam zweimal vor:
  die Mutation „Gewicht ignoriert“ war inert, die Aufgabe pruefte A1s Gewichtung nie. Ersetzt.
- Waechter: neuer Block `hand bpe key` (105 Pruefungen) mit eigener Referenz auf echten UTF-8-Bytes und Pythons
  Tupelordnung, A1s Regex und Split aus dem Handout getippt: beide Merges, jede der fuenf Lesarten auf ihrem eigenen
  Paar, die vier gleichauf liegenden Paare sind genau Schluessel plus drei Fehler; jede Zahl der fuenf Begruendungen aus
  der Referenz gebaut statt getippt; das Lab `bpe`, auf das die Seite verweist, liefert auf dem Korpus dieselben zwei
  Merges; beide Tabellen Zeile fuer Zeile in beiden Sprachen; die Legendenfarben gegen das Stylesheet. Fixtures:
  Sieger auf falscher Zeile, Korpus mit é. Block `quick path` liest die Aufgabenschritte jetzt nur bis zur Handaufgabe
  (deren Listen fand er sonst als Schritte).
- Volle Suite gruen: 163 OK-Zeilen am Stueck (v182: 162), 5:22 min. Der erste volle Lauf fand den Konflikt mit
  `quick path` (siehe oben).
- Mutationstest mit schlanker Suite: 37 von 37 gefangen, 0 entkommen, 0 inert, Kontrolle vorher und nachher gruen.
  Eine Luecke fand erst er: der Lab-Button-Check las die ganze Station, deren Hilfe-Links dasselbe Lab anbieten.
- Browser (file://, EN und DE): Handaufgabe, Schluessel, Tabellen, Diagnosen; 375 px ohne Ueberbreite; der Button
  oeffnet das Lab, das auf dem Korpus 0x74 0x68 und 0x61 0x74 mergt (je Anzahl 3). Speicher danach auf den Stand vor
  dem Test gesetzt.
- Offen: Die A1-Mission `text-tokenizer` (Lecture-Weg) verlangt dieselbe Handrechnung ohne Korpus; sie koennte auf
  die Station verweisen.
- Cache-Bump auf **v183** (sw.js zweimal, index.html, README).

## Inhalt - 2026-12-27 - train_bpe schnell machen: welche Zaehlungen ein Merge aendert (v182, geplanter Run)

- Status: lokal auf Branch `claude/jolly-antonelli-ab7e23` (Fast-Forward von `claude/merge-lernkette`, v181),
  **nicht gepusht**. Geplanter Lauf, Zaehler 82 -> 83.
- Luecke: A1 §2.5 widmet dem schnellen Merge-Schritt („Optimizing the merging step“: Paarzaehlungen indexieren und
  nachfuehren statt neu zaehlen) und dem Abtrennen der Special Tokens (`re.split` mit `re.escape`) je einen eigenen
  Absatz. In der App stand dazu ein Halbsatz (`re.escape` 0 Treffer). Die Konzeptseite `bpe` uebte das Nachfuehren
  nur am Einzelfall L, A, B, R - genau dort stimmt die Nachbar-Regel, die bei zwei direkt benachbarten Fundstellen
  falsch zaehlt.
- Neues Lab `bpe-incremental` („train_bpe schnell machen“, 77. Lab): drei Texte (A1s bpe_example, eine kleine
  Geschichte mit 24 Woertern, „hahaha“), vier Varianten (Neuzaehlung, richtig nachfuehren, Nachbar-Regel aus dem
  alten Wort, Index nur am Anfang gebaut), zwoelf Merges. Befunde: Die Referenz liefert genau A1s zwoelf Merges.
  Die Nachbar-Regel bleibt auf A1s Beispiel und der Geschichte unsichtbar und zaehlt auf hahaha schon nach Merge 1
  falsch ((a, h) bei −6 statt 0), Merge 2 waehlt dann (a, ha). Der veraltete Index wiederholt auf jedem Text einen
  Merge, auf A1s Beispiel bei Merge 3. Kosten bei Merge 12: 88 gegen 16 + 70 = 86 auf A1s Beispiel (1,02),
  621 gegen 129 auf der Geschichte (4,81); A1s TinyStories-Lauf braucht 10.000 − 256 − 1 = 9.743 Merges.
  Drei Kurzcheck-Fragen, Wiederherstellung nach Neuladen.
- Eingebunden: Station `a1-bpe` des regulaeren Pfads (Lab und neue dritte Kurzcheck-Frage zum linken Nachbarn),
  Lecture 1, Modul Tokenisierung, A1-Mission `text-tokenizer` (DE/EN). Konzept `bpe`: Antwort zu L, A, B, R nennt
  den Fall h,a,h,a,h,a und das Lab; neuer Stolperstein zu `re.split` ohne `re.escape` (`<|endoftext|>` wird an <,
  endoftext und > getrennt, die beiden | bleiben stehen).
- Waechter: neuer Block `bpe incremental` (123 Pruefungen) mit eigenem Referenz-Trainer gegen A1s gedruckte
  Zaehlungen und Merges, dem Blindheitssatz in beiden Richtungen, einer zweiten Kostenzaehlung, Bildschirm, Prosa,
  Schluesseln und Verdrahtung in beiden Sprachen, dazu ein Eintrag im Render-Sweep (144 Zustaende) und Schluessel
  und Anker der neuen Kurzcheck-Frage in `quick path`. Mutationstest mit schlanker Suite: 40 von 40 gefangen,
  0 entkommen, 0 inert, Kontrolle vorher und nachher gruen. Zwei Luecken fand erst der Mutationstest: der
  Stolperstein war nur ueber das Wort `re.escape` verankert (jetzt drei Satzteile je Sprache und der Split selbst
  als Fixture), und zwei Mutanten zielten auf Text, der so nicht dastand.
- Gefixt unterwegs: „A1 §2.5“ im Konzepttext ohne Ausschreibung (Abkuerzungsvertrag), drei Konstanten in einer
  `const`-Zeile (die Suite liest nur eine je Deklaration).
- Browser (file://, Deutsch): Lab rendert, hahaha/Nachbar-Regel/Merge 1 zeigt die erwarteten Zeilen, Kurzcheck
  falsch und richtig, Neuladen behaelt Ergebnis und Antworten; Speicher danach auf den Stand vor dem Test gesetzt.
- Cache-Bump auf **v182** (sw.js zweimal, index.html, README).

## UI und Lerntexte - 2026-12-23 - Etappen und regulaerer Pfad einfach, mit Bild und Beispiel (v181)

- Status: lokal auf Branch `claude/merge-lernkette`, **nicht gepusht**. Manueller Lauf, Zaehler unveraendert (82).
  Baut als Fast-Forward auf dem geplanten Lauf v180 auf (`claude/amazing-stonebraker-bc011c`), der parallel entstand.
- Auftrag des Nutzers: „mach alles so clean und aufgeraeumt wie moeglich", Erklaerungen einfach halten, mit
  Beispielen belegen und verbildlichen, wo es das Verstehen erleichtert.
- Etappen: Die eine lange Seite `#shortcut` ist aufgeloest. Jede der vier Etappen ist jetzt eine eigene Seite
  (`#detail/stage/<id>`) nach dem Muster der Stationen: Bild, Ideen mit je einem Beispiel, Aufgabe in Schritten,
  Kurzcheck, Quellen. Die alten Fachsaetze stehen unveraendert hinter „Genauer ansehen". Die Bilder rechnen ihre
  Zahlen aus der Wertetabelle der Etappe 2. Eine falsche Antwort fuehrt zur passenden Idee auf derselben Seite,
  „Kann ich - weiter" zur naechsten Etappe. Seitenleiste, Uebersicht und Suche fuehren zu jeder Etappe einzeln;
  der Suchtitel beginnt wie bei den Lectures mit der Nummer, sonst stand bei „Etappe 2" ein Lab vorn.
- Aus v180 uebernommen: die vier CSS-Regeln fuer schmale Bildschirme samt Waechter `phone width`, das
  Roofline-Diagramm (jetzt in der Skizze der Etappe 2, deren Schritt (5) es zeichnen laesst) und das
  ReLU-Gegenbeispiel (Skizze der Etappe 3). Die uebrigen v180-Bilder ersetzen die neuen Seiten; ihr Waechter
  `stage visuals` ist in `shortcut stages` aufgegangen.
- Regulaerer Pfad: kurzer Kopf mit einem Bild (Punkte je Assignment), Tabelle und Problemliste eingeklappt,
  Aufgaben als Schritte. Kein Lerntext ist weggefallen.
- **Datenverlust behoben, bevor er live ging:** `readStoredUser` laeuft frueh im Skript, `GUIDE_PAGES` stand rund
  1.400 Zeilen darunter. Sobald eine Detailseite als Leseposition gespeichert war, warf die Pruefung einen Fehler,
  `catch` lieferte einen leeren Nutzer, und der naechste Klick ueberschrieb den ganzen Fortschritt. Entstanden mit
  v202 der Lernkette, nie veroeffentlicht (`main` hat den Zugriff nicht). Die Liste steht jetzt oben.
- Waechter: neuer Block `shortcut stages` (Beispiele, Bilder, Zeichnungen, Seiten, Knoepfe, deutsche Woerter auf
  englischen Seiten, Neuladen mit gespeichertem Stand); `shortcut path` und `precision-thresholds` lesen die
  Konfiguration aus der Tabelle statt aus dem Aufgabentext.
- Pruefung: volle Suite in sechs parallelen Teilen (2.311 von 2.311 Abschnitten) und einmal am Stueck (161 OK-Zeilen),
  beide 0 Fehler. `build-site.mjs` baut. `check-reading-sync.mjs`: alle 13 Faelle PASS (Playwright per `NODE_PATH` aus
  einem Nachbarprojekt, lokale Fake-Cloud, keine echten Konten).
  Gegentest mit 81 eingebauten Fehlern: 80 gefangen, 0 inert, beide Kontrollen gruen. Der eine nicht gefangene
  (200 statt 199 Token-Abstaende in der Summe) aendert keine gedruckte Zahl: 3,371 und 3,388 s runden beide auf 3,4.
- Handy (375 px, alle `<details>` offen): 0 von 348 Seiten zu breit, Deutsch und Englisch; Gegenprobe ohne die
  Regeln: 18. Im Browser geprueft: Uebersicht, alle vier Etappen, regulaerer Pfad, Suche, Grundlagencheck.
- Cache-Bump auf **v181** (sw.js zweimal, index.html, README).

## Inhalt & Layout - 2026-12-23 - Die vier Etappen beginnen mit einem Bild, keine Seite laeuft auf dem Handy mehr ueber (v180, geplanter Run)

- Status: abgeschlossen auf Branch `claude/amazing-stonebraker-bc011c`, **nicht gepusht**. Der Branch ist ein
  Fast-Forward von `claude/merge-lernkette` (20a7784, v179); `main` hat sich seit v121 nicht bewegt. Geplanter Lauf,
  Zaehler 81 -> 82.
- Pruefung des Merges v179 im Browser (`file://`, 332 Routen je Sprache): keine Abstuerze, keine Konsolenfehler;
  jedes „NaN" auf einer Seite ist Lerninhalt (Softmax-Ueberlauf u. a.).
- Befund Handy: Bei 375 px und offenen `<details>` scrollten **23 von 332 Routen** seitlich. Ursachen: zwei
  einspaltige Grids mit `1fr` (= minmax(auto, 1fr), die Spalte waechst auf das breiteste Token) und Fliesstext mit
  langen Token (Rechenketten in Callouts, `torch.nn.functional.scaled_dot_product_attention`, die Ueberschrift
  „Kandidatenwahrscheinlichkeit"). Behoben mit vier CSS-Regeln: `.formula-learning-sequence` und
  `.accordion-body-grid` (unter 1180 px) auf `minmax(0, 1fr)`, `main { overflow-wrap: break-word; }`, Silbentrennung
  fuer `h1, h2` unter 430 px. Gemessen: **0 von 332** in DE und EN; Gegenprobe mit abgeschalteten Regeln wieder 23.
- Lernhebel: Die vier Etappen (zweite Haelfte des Shortcut-Wegs) waren Textwaende, die zehn Stationen davor beginnen
  mit einem Bild. Jede Etappe hat jetzt den Schritt „2 · So kannst du dir das vorstellen" mit einer Grafik im Stil der
  Stationen, gerechnet mit den Zahlen ihrer eigenen Aufgabe:
  - Etappe 1: 8 Query-Heads auf 2 K/V-Heads (Gruppe 4, Farbe und Linie je Head), Cache `[B, 2, T, 8]`, Prefill 4 +
    Decode 2, erster Decode-Token mit RoPE-Position 4.
  - Etappe 2: Roofline der H100 (Knick 989 / 3,35 ≈ 295) mit Decode B = 1, Attention im Decode (I ≈ 8) und Prefill.
  - Etappe 3: Megatron-MLP auf 2 GPUs (W₁ nach Spalten, W₂ nach Zeilen, f und g), ReLU-Gegenbeispiel, TP = 8 am 70B.
  - Etappe 4: TPOT-Balken bei B = 64, 4k Kontext, TP = 4: 16,9 / 11,7 / 8,5 ms gegen 50 ms; FP8 nur fuer die
    Gewichte spart 31 %, nicht 50 %.
- Waechter:
  - `stage visuals`: liest d, H, H_kv, die 70B-Konfiguration, die H100, TP, B und das TPOT-Ziel aus den
    Etappentexten und rechnet jede Zahl der vier Grafiken in beiden Sprachen nach (258 Zahlen und Gleichungen),
    dazu Geometrie (Head -> K/V-Head, Punkte auf dem Dach und ihre Farbe je Seite des Knicks, Spalten vor Zeilen,
    Balkenlaengen, Ziellinie), die Platzierung zwischen Kurzcheck und Kernsaetzen und deutsche Woerter in der
    englischen Grafik ueber den Korpus-Detektor der Suite. 15 eingebaute Fixtures.
  - `phone width`: haelt die vier CSS-Regeln fest und schliesst ein nacktes `1fr` an beiden Grids aus.
- Mutationstest (Schlank-Harness, Kopie im Scratchpad): **49 Mutationen** an Grafiken, Beispielen, Platzierung und
  CSS, 49 vom neuen Block gefangen, 0 entkommen, 0 inert, Kontrolle vorher und nachher gruen. Der erste Durchgang
  fand zwei Luecken: Ein deutsches Wort im englischen Zweig blieb unsichtbar, weil der Sprachvergleich seine Referenz
  aus derselben (mutierten) Quelle nahm. Und ein fehlender Kasten liess den Waechter mit einem TypeError abbrechen
  statt mit einer Meldung. Beide geschlossen.
- Volle Suite gruen: 161 OK-Zeilen (Basis 159), 6:02 min.
- Offen (bewusst nicht umgesetzt, Navigationsentscheidung des Nutzers vom 22./23.12.): Nach Station 10 fuehrt kein
  direkter Weg zum Assignment-Einstieg (regulaerer Pfad A1·1 „Bytes und BPE-Tokenizer"); Station 10 bietet Etappe 1
  oder Lecture 1 an. Vorschlag: ein dritter Knopf „Direkt zu A1".
- Cache-Bump auf **v180** (`sw.js` zweimal, `index.html`, `README.md`).

## Integration - 2026-12-22/23 - Lernkette mit dem Nutzerstand zusammengefuehrt (v179)

- Status: lokal auf Branch `claude/merge-lernkette`, **nicht gepusht** (Nutzer: „lokal und noch ohne Push? - JA").
  Manueller Lauf, Zaehler unveraendert (81, der hoehere der beiden Linien).
- Auftrag des Nutzers: Die Lernkette (bis v202) soll dazukommen, ohne dass sein aufgeraeumter Stand v117-v121
  verloren geht („so dass es wie jetzt, aber fehlerfrei einfach ist").
- Regel des Merges: Bei Aussehen, Navigation, Stationsseiten und Video gilt immer die Fassung des Nutzers. Die
  Kette liefert Inhalte: 12 Labs, 49 Formelkarten, regulaerer Pfad mit Kurzchecks, vier Etappen und deren vier
  CSS-Regeln (`.quick-*`). Ein feldweiser Drei-Wege-Vergleich aller Datenkonstanten (1.622 gleich, 6 nur `main`,
  2.258 nur Kette, 2 auf beiden Seiten) ergab **0 falsch uebernommene Felder**.
- Navigation: Shortcut-Weg = Video, Bruecke, 10 Stationen, 4 Etappen; Langer Weg = Lectures, Labs, Assignments,
  regulaerer Pfad. Die letzte Station fuehrt zu Etappe 1 oder in Lecture 1. Den doppelten Sucheintrag der Bruecke
  hat der automatische Teil des Merges erzeugt; er ist entfernt.
- Waechter: `two-path navigation` der Kette ist in `shortcut navigation` aufgegangen, alle anderen Bloecke beider
  Linien laufen weiter (2.299 Abschnitte, 168 OK-Zeilen).
- Nur `4d2f324` (`claude/sharp-nash-659b5a`) wurde uebernommen. Die alten Branches v191-v201 bleiben lokal.
- Cache-Bump auf **v179** (sw.js zweimal, index.html, README).

## UI und Pruefregeln - 2026-12-22 - Uebersicht ohne Dopplung, kleiner Stationstitel, Waechter fuer die Grafiken (v124)

- Status: abgeschlossen auf Branch `claude/merge-lernkette`, nicht gepusht. Manueller Lauf, Zaehler unveraendert.
- Auftrag des Nutzers: Liste der zehn Stationen aus der Uebersicht nehmen (Phasenkarte und Seitenleiste
  zeigen sie schon), Stationstitel kleiner, Pruefregeln fuer v117-v120 **vor** dem Merge mit der Lernkette.
- UI: Die Uebersicht zeigt Phasenkarte, Video und Bruecke. Stationen tragen `.view-header.is-station`
  (einzeiliger Titel), damit das Bild sofort sichtbar ist; Lecture-Seiten behalten den grossen Titel.
  Die Lab-Zahl der Uebersicht kommt aus `LABS.length`.
- Neue Waechter:
  - `printed equations`: wertet gedruckte Gleichungen aus (Einheiten, Komma/Punkt je Sprache, halbe letzte Stelle).
  - `shortcut visuals`: rechnet je Station die ganze Zahlenfolge von Satz, Zeichnung, Sprachlabel und Beispiel
    nach; dazu Balkenlaengen, Kastenbreiten und hervorgehobene Zelle. 433 Zahlen in beiden Sprachen.
  - `shortcut navigation`: Reihenfolge, Nummern, Badge, Positionsleiste, Weiter-Knopf, keine zweite Liste.
- Mutationstest: 3.911 veraenderte Grafikzahlen, 0 entkommen; 12 Navigationsfehler, 0 entkommen, eine reine
  Wortlautaenderung bleibt wie gewollt gruen.
- Gefundene und behobene Textfehler: `nn.Linear(4,4)` und `[2,3]` ohne Leerzeichen; `perplexity-eval` nannte
  die Log-Wahrscheinlichkeits-Summe positiv (jetzt −200 bzw. −2000).
- Cache-Bump auf **v124** (`sw.js` zweimal, `index.html`, `README.md`).

## Integration & Inhalt - 2026-12-22 - Claude-Linie auf Nutzer-v121 gehoben, Fachkorrekturen der Kette live-faehig (v123, geplanter Run)

- Status: abgeschlossen auf Branch `claude/epic-knuth-8cd57a`, **Fast-Forward auf `main` moeglich**
  (`main` = `origin/main` = `aba706d` ist Vorfahre), nicht gepusht. Geplanter Lauf, Zaehler 18 -> 19.
- **Befund 1:** `main` war am 22.12. um 01:08 mit dem Nutzer-Fix v121 (Play/Pause, stabile SVG-Pfade,
  Viewport) weitergegangen, auf `ed9e043` statt auf der Claude-Linie v121/v122 (`claude/sad-bohr-94a119`).
  Damit war die Bruecke „Vom Paper 2017 zu deinem A1-Block" nicht mehr per Fast-Forward anwendbar.
- **Zusammenfuehrung (`4e75067`):** Konflikte nur in den Versionszeilen und zwei Stellen von `syncUI()` im
  Explainer. Behalten: der Nutzer-Code fuer Play/Pause und Voice (d-Attribute, Zustandsschluessel), der
  Kapitel-Pill per `lastChapterPillKey`; aus der Claude-Linie `setText` fuer Texte, Hinweis
  „Zahlen zur Veranschaulichung", Link zur Bruecke am Videoende, Leertaste auf fokussiertem Knopf,
  BLEU gegen das beste Ensemble, deutsche Dezimalkommas. `setHtml`/`lastHtml` entfallen (verwaist).
- **Befund 2:** Ein Probe-Merge der Lernkette (`claude/sharp-nash-659b5a`, v202) in `main` ergibt 40
  Konfliktstellen in `index.html`, **alle in CSS, Navigation und Renderern** (v117-Vorfassung der Kette
  gegen v117–v121 des Nutzers); die Lerninhalte (CONCEPTS, FORMULAS, LABS) verschmelzen konfliktfrei.
  Der volle Merge bleibt eine Nutzerentscheidung (Navigation, regulaerer Pfad, 4 Etappen).
- **Fachkorrekturen der Kette auf `main` (`886e45d`):** Per Drei-Wege-Vergleich gegen die Merge-Basis
  `5a95cf5` (v116) nur Felder, die allein die Kette geaendert hat und die keine dort fehlende Karte
  voraussetzen, **byte-gleich** uebernommen (ein spaeterer Merge sieht dieselbe Aenderung zweimal):
  30 Felder in 16 Konzepten und je ein Feld in 4 Formelkarten, DE und EN.
  - Korrekturen: Clipping argumentierte in SGD-Schritten, A1 trainiert mit AdamW (Spitzenschritt
    0,447214, v erholt sich erst nach 301 bzw. 11.508 Schritten); E = 1,69 stammt aus MassiveText, nicht
    WebText; SFT maskiert nicht in jedem Rezept den Prompt, A5s Supplement packt und trainiert auf jedem
    Token; Bloom 9,59 statt abgeschnittener 9,58 Mio. Bits; B_crit-Tausch nur weit unterhalb verlustfrei
    (an B_crit 62,5 % der Schritte, 2,5-fache Tokens); MaxRL-Normalisierer gewichtet Schwierigkeit, nicht
    Laenge.
  - Ergaenzungen mit Assignment-Bezug: A1 `unicode1`/`unicode2` (chr(0), ungueltige Zwei-Byte-Folgen,
    13 nie benutzte Bytewerte), A1-Maskenkonvention (True = sichtbar), A2-DDP (Broadcast vor dem ersten
    Schritt, Hook, `wait()` vor `optimizer.step()`), A3-Durchsatz mit `n_evals` (f = 1,333333), zwei
    IsoFLOPs-Proben, MLA (32.768 -> 576, Faktor 56,8889, 2,25 GQA-Gruppen), feingranulare und geteilte
    Experten (C(64,8) = 4.426.165.368; genau 1/8), Token Dropping zaehlt den Batch, Logit-Tensor [B, T, V],
    Softmax-Overflow ab 88, Flash-Backward als PyTorch-Funktion, zwei Kartentexte ohne Plattform-Historie.
  - **Bewusst nicht uebernommen:** IsoFLOPs-Frage 5 und GRPO-Varianten-Frage 3 (ihre Zahlen leitet nur eine
    Karte der Kette her), alle `formulas`-Felder (49 Karten fehlen auf `main`), `sources` von
    `model-parallelism` und `parameter-init`, die Fallstrick-Ergaenzung von `zero-stage-ceiling` (verweist
    auf das Lab `zero-stage-evidence`). DE-Zusammenfassung von `attention-variants` um MLA ergaenzt (die
    Kette hatte das nur auf Englisch).
- **Fakten gegen Quellen geprueft:** A1 S. 24 (Maske), A1 unicode1, A2 (broadcast,
  `register_post_accumulate_grad_hook`, `handle.wait()`), A3 S. 4/6 (2^18 Validierungstokens, `n_evals` 16,
  1.048.576 Trainingstokens), A5-Supplement (Packing), L9 („The smaller the loss target"), L10
  (N·H = 16384 -> 512, + 64 fuer RoPE).
- **Guard `ported corrections`** (neu, 97. Block): rechnet jede Zahl aus dem Modell nach (AdamW-Spitze und
  Erholung, MLA, Binomialkoeffizienten, A3-Auswertungsarbeit, UTF-8 ueber alle Skalarwerte kodiert,
  B_crit, Bloom, float32-Overflow) und verankert sie am Satz, der sie druckt, in beiden Sprachen; prueft die
  Richtung der Maskenkonvention und dass WebText und 9,58 nicht zurueckkommen. Mutationstest im
  Schlank-Harness: 46 Mutationen, 46 gefangen, 0 entkommen, 0 inert, Kontrolle vorher und nachher gruen
  (ein erster Lauf fand „2,5" als Teilstring von „62,5 %": Tokens tragen jetzt ihr Nachbarwort).
- Volle Suite gruen, 97 OK-Zeilen (~82 s); `check-term-examples.py`: 150 Begriffslisten, 0 falsche
  Gleichungen. Browser (`file://`): Clipping- und MLA-Seite zeigen die neuen Texte, kein Ueberlauf; der
  Explainer laedt in der Vorschau sein Manifest nicht (gleiche Einschraenkung wie `i18n-en.js`), dort
  zaehlt der Headless-Guard `attention explainer` (4.410 Pruefungen, inkl. Play-Icon und Link am Ende).
- **Offen:** (1) Push/Fast-Forward von `main`: Entscheidung beim Nutzer. (2) Voller Merge der Lernkette
  (40 UI-Konflikte). (3) Drei Saetze im Sprechertext (Kapitel 3, 5, 8) neu vertonen.
- Cache-Bump auf **v123** (`sw.js` zweimal, `index.html`, `README.md`).

## Inhalt - 2026-12-21 - Bruecke vom Paper 2017 zum A1-Block auf der Live-Linie (v122, geplanter Run)

- Status: abgeschlossen auf Branch `claude/sad-bohr-94a119` (ueber `claude/review-v121`, Fast-Forward
  auf `main` moeglich), nicht gepusht. Geplanter Lauf, Zaehler 17 -> 18.
- **Befund:** Seit v117 ist der Shortcut-Weg auf `main` der Hauptstart: zuerst das Video zum Paper von
  2017, dann zehn Stationen. Keine Seite sagte, welche acht Teile A1 anders baut. Wer Kapitel 7 nachbaut,
  schreibt Post-Norm; alle Shapes passen, aber der Test zu `transformer_block` schlaegt fehl. Die
  Lernkette hat dafuer seit v202 eine Seite, die auf `main` fehlte, und die Schlusszeile des Videos nannte
  den Aufbau von 2017 „Bauprinzip moderner LLMs (GPT, Llama, Claude, Gemini)".
- **Bruecke `#detail/guide/paper-2017` „Vom Paper 2017 zu deinem A1-Block" (`index.html`)**, Inhalt aus
  v202 uebernommen und gegen das A1-Handout nachgeprueft (kein Dropout und kein Label Smoothing im
  Handout, Weight Tying nur als Leaderboard-Idee in §7.5, Ablationen in §7.3, `d_ff` = 1.344 bei
  `d_model` = 512, Upcast nach float32 in RMSNorm, keine Biases): fuenf Teile bleiben, acht aendern sich,
  je mit Konzept, Videokapitel, Handout-Problem und Testbefehl; Blockgroessen 4.199.936 gegen 3.113.984
  Parameter (96,6 % der Differenz ist die Cross-Attention); vier Fragen mit Musterloesung.
  - **An v117–v121 angepasst:** Kopfzeile, Zwei-Spalten-Layout mit Gliederung rechts, Seitenleisten-
    Gruppe „Shortcut-Weg" mit Video und Station 1, Weiter-Knopf „Station 1 / 10" statt „Step".
  - **Neu gegenueber v202:** Die Seite beginnt wie die Stationen mit „So kannst du dir das vorstellen":
    Grafik 2017-Block (Post-Norm, Cross-Attention, ReLU-FFN mit Bias, geteilte Ausgabematrix) neben dem
    A1-Block (Pre-Norm, keine Cross-Attention, SwiGLU ohne Bias, letzte RMSNorm, eigener LM-Head) und
    Mini-Beispiel: bei einer Unterschicht ohne Beitrag (F = 0) gibt Post-Norm LayerNorm([3, 1]) = [1, −1]
    weiter, Pre-Norm x + 0 = [3, 1].
  - **Wege dorthin:** Seitenleiste (Schritt „Paper 2017 → A1" zwischen Video und Station 01, aktiv
    markiert, oeffnet die Shortcut-Gruppe), Shortcut-Panel der Uebersicht (zwischen Videokarte und
    Stationsliste), globale Suche, Konzeptseiten `transformer-block` und `pre-post-norm`, Ende des Videos.
    Lesestand und Adresse (`normalizeReadingPosition`, `routeHash`) kennen den Seitentyp `guide`.
- **Explainer (`attention-explainer.html`):** Stand von v202 uebernommen, die Datei ist jetzt
  byte-gleich mit der Kette (ein spaeterer Merge ist hier konfliktfrei): EN-FR-Karte nennt das beste
  Ensemble (41,29) statt einen Sieg nahezulegen, EN-DE +2,0 gegen 26,36; „nur ‚den' verraet, wer gejagt
  wird" statt „dieselbe Wortmenge"; handgesetzte Gewichte (Kapitel 2, 4, 6, Anfang 8) als
  Veranschaulichung markiert; Schlusszeile nennt Pre-Norm, RMSNorm, RoPE, SwiGLU; deutsche Dezimalkommas;
  Untertitel nur bei Aenderung neu geschrieben (Screenreader); Leertaste auf fokussiertem Knopf drueckt den
  Knopf; am Ende des Videos ein Link zur Bruecke.
- **Browsertest** (erstmals in einem geplanten Lauf: `navigate` auf die `file://`-Adresse funktioniert,
  `preview_start` bleibt gesperrt): Uebersicht, Bruecke in EN und DE, Seitenleiste, 375 px, Konsole
  ohne Fehler. **Gefunden und behoben:** unter „Das bleibt gleich" fiel die Knopfzeile in die
  1,25-rem-Pfeilspalte von `.check-list li` und stapelte jeden Knopf einwortbreit; dieselbe Regel und
  derselbe Fehler stehen in der Kette (v202). Einschraenkung der Vorschau: `i18n-en.js` laedt dort nicht,
  englische Konzepttitel erscheinen deutsch; geprueft ist Englisch deshalb headless.
- **Guards:** `paper bridge` (aus v202, angepasst: Grafik traegt die Tabellenzahlen in der richtigen
  Spalte, Beispiel nachgerechnet, Reihenfolge Video → Bruecke → Stationen in Seitenleiste und Uebersicht,
  Suche, Navigationszustand, Spaltenregel der Liste) und `attention explainer` (unveraendert aus v202),
  dazu der Vollskript-Realm der Kette. Mutationstest: 28 Mutationen, 28 vom neuen Block gefangen,
  0 inert, Kontrolle vorher und nachher gruen. Volle Suite gruen, 96 OK-Zeilen, 82 s.
- **Offen:** (1) Drei Saetze im Sprechertext bleiben ungenau, bis sie neu vertont sind (Kapitel 8
  „uebertraf bisherige Ensembles deutlich" gilt nur fuer EN-DE, Kapitel 5 „dieselbe Wortmenge",
  Kapitel 3 „grosse Vektoren"); die Bruecke stellt Kapitel 3 in ihrer dritten Frage richtig. (2) Beim
  Merge mit der Kette: die Bruecke steht dann zweimal (`GUIDE_PAGES`, `PAPER_BRIDGE` als doppelte `const`),
  die Fassung von `main` behalten, weil sie Grafik und Spaltenregel hat. (3) Push: Entscheidung beim Nutzer.
- Cache-Bump auf **v122** (`sw.js` zweimal, `index.html`, `README.md`).

## Review & Fix - 2026-12-21 - Durchsicht von v117 bis v120 (v121, manueller Run)

- Status: abgeschlossen auf Branch `claude/review-v121` (ueber `main` = `ed9e043`), nicht gepusht.
- Geprueft: Guard-Suite auf v120 (94 Bloecke gruen, 95 s), Browser DE/EN, 1440 px und 375 px:
  Uebersicht, alle 10 Stationen, Phasenkarte, Seitenleiste, Gliederung, Lecture-, Lab- und
  Assignment-Seiten, Video-Explainer. Keine Konsolenfehler, kein horizontales Ueberlaufen.
  Alle Zahlen der 10 neuen Grafiken nachgerechnet (UTF-8, Strides, Shapes, 2mkn, Softmax,
  Max-Shift, Kettenregel, 16 B/Parameter).
- **Fixes (`index.html`):**
  - Stationen 01-03 zeigten auf Deutsch die Kopfzeile `Shortcut-Weg · Prerequisite`; die Stufe der
    drei Konzepte heisst jetzt `Voraussetzung` (Englisch bleibt `Prerequisite`).
  - Grafik Station 07 und 08 schrieben auf Deutsch Dezimalpunkte (`66.5%`, `[0.135, 0.368, 1.0]`),
    waehrend das Mini-Beispiel darunter `66,5 %` schreibt; jetzt deutsche Kommas, Listen mit `;`.
  - Grafik Station 03 ordnete `register_buffer` unter „sichtbar in parameters()“ ein; Buffer stehen
    in `state_dict()` und folgen `.to()`, aber nicht in `parameters()`. Jetzt `nn.Parameter`.
  - Mini-Beispiel Station 05 rechnete mit innerer Achse 2, die Grafik daneben mit 3; jetzt
    `[2, −1, 0]·[1, 3, 5] = −1` ueber die innere Achse der Laenge 3.
  - Die Uebersicht verspricht, dass jede Station „mit Grafik und Zahlenbeispiel startet“, die
    Station begann aber mit drei Orientierungsabsaetzen. Im Shortcut kommt „So kannst du dir das
    vorstellen“ jetzt vor der Orientierung; im langen Weg bleibt die Reihenfolge. Guard
    `concept renderer` haelt beide Reihenfolgen fest.
  - Der Weiter-Knopf unten in der Seitenleiste war `inline-block`, sodass Abstand und Ausrichtung nicht
    griffen (`Weiter: PyTorch-Tensoren→`); jetzt `flex`, Pfeil rechtsbuendig.
- Befund ohne Fix: `main` enthaelt die Lernkette seit v137 nicht (136 Commits, Kopf `41c2e5c`):
  der 4-Etappen-Shortcut, der regulaere Pfad mit Kurzchecks, 12 Labs und rund 49 Formelkarten
  sind nicht live. Der Shortcut-Weg auf `main` endet nach Station 10 bei Lecture 1.
- Cache-Bump auf **v121** (`sw.js` zweimal, `index.html`, `README.md`).

## Fix - 2026-12-22 - Play/Pause-Button & Viewport-Passung im Attention-Video behoben (v121)

- Status: abgeschlossen, auf Nutzerwunsch.
- **`attention-explainer.html`:**
  - `.stage-frame` richtet sich jetzt zusaetzlich nach `100dvh` (inkl. kompakter `@media (max-height: 760px)`-
    Regel), sodass die untere Steuerleiste samt Play/Pause-Button auch auf `1280×720`, `1366×768`,
    `1440×780` und `920×700` vollstaendig im Viewport sichtbar bleibt statt unten abgeschnitten zu werden.
  - Stabile `<path id="playPausePath">` / `<path id="voicePath">` statt `innerHTML`-Neuerzeugung
    alle `90 ms` in `syncUI()` (inkl. `aria-hidden="true"`, `pointer-events: none` und Change-Guards
    fuer Play/Pause, Voice und Chapter-Pill).
  - Play/Pause-Button mit fester `min-width: 98px` (auch mobil, `min-height: 44px`), klarem
    Farbwechsel zwischen **Play** (gold) und **Pause** (cyan `.is-playing`), `aria-pressed`,
    `aria-label` und `title`.
- Cache-Bump auf **v121** (`sw.js` zweimal, `index.html`, `README.md`).

## UX - 2026-12-20 - Visuelle Veranschaulichungen, Kurzfassung & Progressive Disclosure im Shortcut (v120)

- Status: abgeschlossen, auf Nutzerwunsch.
- **10 massgeschneiderte Inline-SVG-Grafiken + Kurz-Erklaerung + Mini-Beispiel (`foundationVisualMarkup` in `index.html`, DE & EN, Dark & Light):**
  - Jede der 10 Shortcut-Stationen (`01`..`10`) erhaelt unter *So kannst du dir das vorstellen* eine
    knappe „Kurz gesagt“-Zeile, eine eigene themen-responsive SVG-Veranschaulichung mit konkreten
    Zahlen und ein einpraegsames Mini-Beispiel (UTF-8-Bytes `café` -> `195, 169`, Storage/Strides
    `x` vs `x.T`, Trainingsloop + `ModuleList`-Vertrag, `[B,T,D]` -> `[B,H,T,d_h]` -> `[B,H,T,T]`,
    Matmul-Kontraktion `[2,3]x[3,4]` + `2mkn`, farbcodiertes Einsum-Muster, Softmax `z=[2,1,0]` ->
    `66,5/24,5/9,0%`, Max-Shift `z=[1000,1001,1002]`, Autograd-Graph `L=(x*w+1)^2`, 16-Byte/Param-
    Speicherbalken).
- **Shortcut-Phasenkarte (`shortcutStageMapMarkup`):** 5 klickbare Lernphasen
  (`00 Video`, `01–03 Daten & PyTorch`, `04–06 Shapes & Matmul`, `07–08 Probs & Stabilitaet`,
  `09–10 Grads & Kosten`) direkt im Shortcut-Panel der Uebersicht.
- **Weniger Textwand im Shortcut:** Die langen Detail-Absaetze (`c.details`) sind im Shortcut-Modus
  als sauberes `<details class="shortcut-deep-dive">` mit Absatz-Zaehler und Lesezeit einklappbar
  (im langen Kursweg bleiben sie weiter direkt offen).
- Cache-Bump auf **v120** (`sw.js` zweimal, `index.html`, `README.md`).

## UX - 2026-12-19 - Aufgabenkarten (Adapter/Test) direkt im Kurs erklaert (v119)

- Status: abgeschlossen, auf Nutzerwunsch.
- **`conceptProblemMarkup`, `problemMapMarkup` und `problemVerifyMarkup` (`index.html`) klarer gestaltet:**
  - Kurze Leselegende (`.problem-legend`) direkt ueber den Aufgabenkarten (DE & EN), was Task,
    `Adapter` und `Test` bedeuten.
  - Saubere 2-Spalten-Ausrichtung der Label (`7.8rem` links, mobil gestapelt) plus knappe
    Inline-Hinweise direkt neben `adapters.*` (*deine Lösung hier einhängen* / *wire your code in here*)
    und `uv run pytest ...` (*im Terminal ausführen (grün = korrekt)* / *run in terminal (green = passes)*).
- Cache-Bump auf **v119** (`sw.js` zweimal, `index.html`, `README.md`).

## Fix & UX - 2026-12-19 - Audit-Fixes, kompakte Sidebar & verschachtelte 2-Course-Struktur (v118)

- Status: abgeschlossen, auf Nutzerwunsch nach Voll-Audit von v117.
- **`syncNavState()`-Bug behoben (`index.html`):** `inSprint` und `active` werden explizit mit
  `Boolean(...)` gecastet, damit `classList.toggle("is-active", undefined)` beim Wechsel auf
  Konzeptseiten ohne `/foundations` nicht mehr alle 10 Stationen gleichzeitig markiert.
- **Linke Navigation deutlich kompakter & mit echter Unterstruktur in `2 · Course` / `2 · Langer Weg`:**
  - `Lectures` (`01..17` ausklappbar inkl. automatisch geoeffneter Unterliste aller Lernseiten der
    aktiven Lecture mit `X/Y`-Zaehler und aktiver Seite), `Labs` (zeigt aktives Lab samt Lecture-Bezug
    direkt unter `Labs`) und `Assignments` (`A1..A5` ausklappbar mit aktiver Hervorhebung).
  - Kontexterkennung faltet `1 · Shortcut` beim Eintritt in `2 · Course`-Detailseiten auf eine Zeile,
    und `shortFoundationLabel()` nutzt kurze, nicht abgeschnittene Bezeichnungen in DE & EN.
  - Die redundante untere `#sidebarContext`-Box ist zu einer schlanken 1-Zeilen-Fussleiste verdichtet
    (ohne 5-fache Wiederholung von `Station X / 10`).
- **Weitere Audit-Fixes:**
  - `.compact-row`-CSS-Kollision behoben (A1 *Text, bytes, and files* sowie 4 weitere Renderer).
  - `appState.openConceptTermsIds` haelt die geoeffnete `Begriffe vor dem ersten Schritt`-Schublade
    ueber Bookmark- und Sprachwechsel hinweg offen.
  - `initPageOutline()` nutzt deterministisches rAF-Scroll-Tracking statt fragilem IntersectionObserver
    (letzter Abschnitt wird sauber aktiviert) und `<button>` statt `#detail-sec-N`-Hash-Links.
  - Doppeltes `Lecture 2 · Lecture 2 - ...`, doppelter Text unter `<h1>` auf Konzept- und
    Lecture-Seiten sowie mehrfache `Station X / 10`-Dopplungen entfernt.
  - Mobile Touch-Ziele (`.aside-link`, `.detail-topbar button`, `.concept-terms > summary`) auf
    mindestens `44 px` angehoben; Dashboard-Hero kompakter und symmetrisch ausgewogen.
- Cache-Bump auf **v118** (`sw.js` zweimal, `index.html`, `README.md`).

## UX - 2026-12-19 - 3-Zonen-Editorial-Layout & Zwei-Wege-Navigation mit Station X / 10 (v117)

- Status: abgeschlossen, auf Nutzerwunsch.
- **Linke Hauptnavigation neu strukturiert (`index.html`):**
  1. `Übersicht` oben als Startpunkt.
  2. **1 · Shortcut-Weg** (zuerst, standardmaessig offen): eigener Schritt-fuer-Schritt-Strang mit
     `▶ Attention & Transformer (Video)` und allen 10 geordneten Grundlagen-Stationen `01`..`10`.
     Die aktive Station wird live im Menue hervorgehoben (`aria-current="step"`,
     Badge `Station X / 10`), und die untere Orientierungsbox zeigt `Station X / 10` samt
     Direktknopf zur naechsten Station.
  3. **2 · Langer Weg**: gebuendelt mit `Lectures 1–17`, `Labs` und `Assignments` inkl. live
     `Lecture N`-Badge.
  4. **Allgemein · Beide Wege**: `Formeln & Symbole` prominent als genereller Hauptpunkt fuer beide
     Wege zusammen mit `Abruftraining`, `Glossar` und `Notizen`.
- **Detailseiten entruempelt (3-Zonen-Editorial-Docs-Architektur):**
  - **Kopfzeile (`.detail-topbar`):** Zurueck-Link links, kompakte Aktionen (`☆ Speichern`,
    `✎ Notizen` bzw. `LaTeX kopieren` / `Lecture ueben`) rechts ohne eigene Box.
  - **Orientierung (`conceptOrientationMarkup`):** Die 3 schmalen Nebeneinander-Karten
    (`Worum geht es?`, `Wo ordnet sich das ein?`, `Warum ist das wichtig?`) zu einem ruhigen,
    liniengegliederten 2-Spalten-Briefing vereint; `Begriffe vor dem ersten Schritt` als kompakte
    aufklappbare `<details>`-Schublade mit Begriffs-Chips und Zaehler statt langer Vorab-Wand.
  - **Voraussetzungen (`lecturePrerequisitesMarkup`):** Von 3 schmalen Karten auf ruhige,
    liniengegliederte Editorial-Zeilen umgestellt.
  - **Rechte Seitenleiste (`.detail-aside`):** Die gestapelten Panel-Boxen durch eine schmale,
    rahmenlose Sticky-Leiste mit feiner Trennlinie ersetzt — oben interaktive
    **Auf dieser Seite / On this page**-Gliederung mit Scroll-Spy (`initPageOutline`), darunter
    kompakte Kontext-, Verwendungs- und Quellen-Links.
- **Uebersicht (`renderDashboard`) neu gegliedert:** Hero mit direkter Zwei-Wege-Auswahl
  (Weg 1 Shortcut als Hauptkonzept links, Weg 2 Langer Weg rechts), direkt darunter der
  Shortcut-Pfad (Video + Stationen 01–10), danach gemeinsame Referenz (`Formeln & Symbole im Kontext`),
  gefolgt vom langen Weg (erste Lectures + 5-Schritte-Methode).
- Cache-Bump auf **v117** (`sw.js` zweimal, `index.html`, `README.md`).

## v202 - 2026-12-19 - Zwei Linien zusammengefuehrt, zwei Wege in der Navigation, Bruecke vom Paper zu A1

- Status: abgeschlossen. Geplanter Lauf, Zaehler 80 -> 81. Branch `claude/sharp-nash-659b5a`, nicht gepusht.
- **Ausgangslage:** `main` und `origin/main` standen auf `5a95cf5` (Cache v116). Diese Linie wurde am 19.12.
  auf `781cdad` (v114) gebaut und kennt die 131 Commits der Lernkette bis `1427e88` (v201) nicht: regulaerer
  Pfad, Shortcut mit vier Etappen, 12 Labs, alle Korrekturen seit Oktober. Umgekehrt fehlte der Kette der
  vertonte Attention-Explainer. Im Haupt-Checkout lag dazu uncommittet eine v117 mit neuer Navigation.
- **Merge** (`101b0dd`), drei Konflikte, alle drei nur die Cache-Nummer. `main` laesst sich danach per
  Fast-Forward auf diesen Branch setzen.
- **Navigation v117 uebernommen** (aus dem Haupt-Checkout gelesen, dort nichts geaendert) und an die Kette
  angepasst: „1 · Shortcut-Weg", „2 · Langer Weg", „Allgemein · Beide Wege". v117 kannte den regulaeren Pfad
  und die vier Etappen nicht; sie waeren nur noch per Adresse erreichbar gewesen.
- **Annahme des Laufs:** Der Shortcut-Weg ist Video -> Bruecke -> zehn Steps -> vier Etappen, der regulaere Pfad
  (80/20) gehoert zum langen Weg. Der letzte Step fuehrt zu Etappe 1, Lecture 1 bleibt als zweiter Knopf.
- **Inhaltliche Luecke, die erst durch die Zusammenfuehrung sichtbar wurde:** Das Video lehrt den Transformer
  von 2017, A1 baut acht Teile davon anders, und keine Seite sagte das. Wer Kapitel 7 nachbaut, schreibt
  Post-Norm, und der Test zu `transformer_block` schlaegt fehl. Neue Seite `#detail/guide/paper-2017`
  „Vom Paper 2017 zu deinem A1-Block": fuenf Teile bleiben, acht aendern sich, je mit Konzept, Videokapitel,
  Handout-Problem und Testbefehl; dazu die Blockgroesse (4.199.936 gegen 3.113.984 Parameter, 96,6 % der
  Differenz ist die Cross-Attention) und vier Fragen mit Musterloesung. Verlinkt vom Dashboard, von der
  Seitenleiste, vom Ende des Videos, aus der Suche und von `transformer-block` und `pre-post-norm`.
- **Explainer korrigiert:** Die EN-FR-Karte legte nahe, 41,0 BLEU schlage die Ensembles; das beste liegt bei
  41,29 (Tabelle 2). „Dieselbe Wortmenge" stimmte wegen der/den nicht. Von Hand gesetzte Gewichte (Kapitel 2, 4,
  6, Anfang von 8) sind jetzt als Veranschaulichung gekennzeichnet. Die Schlusszeile nennt, was seit 2017 neu ist,
  statt Modellnamen. Deutsche Dezimalkommas. Die Untertitel werden nur noch bei einer Aenderung neu geschrieben
  (vorher alle 90 ms, ein Screenreader begann jedes Mal von vorn), und die Leertaste drueckt einen fokussierten
  Knopf, statt das Video zu starten.
- **Guards:** `two-path navigation`, `paper bridge`, `attention explainer` (die Videoseite hatte keinen).
  45 Mutationen, 0 entkommen, 0 inert, Kontrolle vorher und nachher gruen.
- **Suite schneller:** `sliceDeclaration` und `declarationStart` durchsuchten je Lab-Render die ganze `index.html`
  neu. Ihre Antworten werden jetzt gemerkt. Voller Lauf auf dem committeten Stand: gruen, 157 OK-Zeilen (154 auf
  dem Merge-Stand plus die drei neuen), 5:48 statt 10:43 Minuten.
- **Offen:** (1) Kein Browsertest, der Vorschau-Server war in diesem Lauf nicht freigegeben; geprueft ist
  headless in DE und EN, nicht das Aussehen. (2) Drei Saetze im Sprechertext sind ungenau und brauchen eine neue
  Aufnahme: Kapitel 8 („uebertraf bisherige Ensembles deutlich" gilt nur fuer EN-DE), Kapitel 5 („dieselbe
  Wortmenge"), Kapitel 3 („grosse Vektoren" statt vieler Komponenten). Die Brueckenseite stellt Kapitel 3
  in ihrer dritten Frage richtig. (3) Push auf `main` und die Adresse im Autorfeld von `4f32f62`: Entscheidung beim Nutzer.
- Cache-Bump auf **v178** (sw.js zweimal, index.html, README).

## Review & Fix - 2026-12-19 - Vollstaendiger Repo- und Shortcut-Audit (v116)

- Status: abgeschlossen, auf Nutzerwunsch. Systematischer Audit von Shortcut-Pfad, Service Worker,
  Routing/Sync und fachlicher Korrektheit des Attention-Explainers gegen Vaswani et al. (2017).
- **Kritischer Service-Worker-Bug behoben (`sw.js`):** Navigationen auf `attention-explainer.html`
  ueberschrieben zuvor den Cache-Eintrag `./index.html`. `mode === "navigate"` trennt jetzt sauber
  zwischen `./attention-explainer.html` und `./index.html`.
- **Shortcut-Durchlauf durchgaengig gemacht (`index.html`):** Die 10 Grundlagenkarten unter
  *Optionale Abkuerzung* tragen jetzt einen expliziten Sprint-Kontext (`#detail/concept/<id>/foundations`,
  inkl. `normalizeReadingPosition`-Sync, 10-Schritte-Positionsstreifen, `← Uebersicht`-Rueckweg,
  vollstaendigen Konzeptformeln ohne fremde Lecture-Filterung und Weiter-Navigation
  `01 → … → 10 → Lecture 1`). Zusaetzlich ist der Video-Explainer ueber die globale Suche sowie
  als PWA-Shortcut in `manifest.webmanifest` erreichbar.
- **Fachliche & Interaktions-Fixes in `attention-explainer.html`:**
  - `clientToLogical()` invertiert jetzt den exakten Letterbox-Transform fuer pixelgenaue Klicks
    auf Mobilgeraeten (`<= 920px`).
  - Kapitel 1 nutzt in Englisch `u.focusSA` (`it` statt versehentlich `was`).
  - Kapitel 3 zeigt exakte 4-stellige Gewichte `0.7054·V₁ + 0.2595·V₂ + 0.0351·V₃ = 1.0000`
    (statt gerundeter Summe `1.01`) plus explizite `V₁`/`V₂`/`V₃`-Tags.
  - Kapitel 5 korrigiert die Sinus-/Kosinus-Paritaet (`d=0 sin`, `d=3 cos`, `d=6 sin`, `d=9 cos`
    mit echten `10000^(2*floor(d/2)/16)`-Frequenzen passend zur Heatmap) und den deutschen Satz-Hinweis.
  - Kapitel 6 trennt sauber Pre-Softmax-Scorematrix (`−∞` + Rohscores) von Post-Softmax-Gewichten
    (`0%` + Prozentwerte) statt beides in derselben Matrix zu mischen.
  - Kapitel 7 folgt jetzt exakt Figure 1 & §3.1: `Input + PE`, `Output (verschoben) + PE` und
    `Linear + Softmax` liegen ausserhalb der `× 6`-Bloecke; der fehlende dritte `Add & LayerNorm`-Block
    nach dem Decoder-FFN und Residual-Skip-Pfeile am Decoder wurden ergaenzt.
  - Kapitel 8 nutzt explizites Wort-Alignment (`didn't cross` ↔ `ging nicht ueber`) statt naiver
    linearer Zuordnung und zeigt den autoregressiven Rueckkopplungspfeil.
- Cache-Bump auf **v116** (`sw.js` zweimal, `index.html`, `README.md`).

## Feature - 2026-12-19 - Animierter Attention-Is-All-You-Need-Explainer im Shortcut-Bereich

- Status: abgeschlossen, auf Nutzerwunsch. Eigenstaendiger, zweisprachiger Video-Explainer
  (`attention-explainer.html`, `assets/attention-explainer/`) nach Vaswani et al. (NeurIPS 2017)
  mit neuronaler Sprachausgabe (DE `de-DE-ChristophNeural` / EN `en-US-AndrewMultilingualNeural`),
  8 Kapiteln und interaktiven Ansichten (Self-Attention, Multi-Head Attention, Causal Masking).
- Integration direkt in `foundationSprintMarkup()` (**Optionale Abkuerzung** / *Optional shortcut*)
  auf der Uebersicht in `index.html`; `scripts/build-site.mjs` kopiert Explainer und `assets/` nach
  `_site/`; `sw.js` cacht HTML und Manifest und reicht `.mp3` fuer zuverlaessiges Range-Seeking
  direkt durch.
- Gefundene Bugs vor dem Push behoben: `TF`/`RNN`-Werte in Tabelle 1 (Kapitel 1) enttauscht,
  `ch03`-Untertitel-Cues auf exakte VTT-Zeitstempel zusammengefuehrt, Kapitel-8-Ueberblendung
  entzerrt, `loadedmetadata`-Seek-Behandlung fuer Audio ergänzt, unbenutzte Variable entfernt,
  Fokus-Rueckgabe im Kapitel-Dialog ergänzt, Mobil-Layout (`390x844`) ohne horizontalen Ueberlauf.
- Cache-Bump auf **v115** (`sw.js` zweimal, `index.html`, `README.md`).

## v201 - 2026-12-16 - Deep Review des Shortcuts: Labs, die ihre korrigierte Etappe noch kritisierten

- Status: abgeschlossen. Manueller Lauf auf Nutzerwunsch ("deep review, bugs, UI improvements"), Zaehler
  unveraendert. Kettenkopf v200 (`de7ba26`), gebaut im Scratchpad-Worktree auf `claude/deep-review-v201`.
  Ahnenpruefung ueber alle Branches und `git status` aller Worktrees: nichts ueber v200 hinaus.
- **Browsertest nachgeholt** (offen seit v195): Shortcut-Ansicht, Stationsansicht des regulaeren Pfads und
  die Labs `causal-invariance`, `kv-equivalence`, `precision-thresholds`, `zero-stage-evidence` in DE und EN,
  Desktop und 360 px. Keine Konsolenfehler, kein `undefined`, kein horizontaler Ueberlauf; jeder sichtbare
  Regler bewegt die Anzeige, in `causal-invariance` sind die im jeweiligen Modus inerten Regler ausgeblendet.
  Kurzcheck -> "Kann ich" -> naechste Etappe klappt auf und wird angescrollt.
- **Befund 1, Labs widersprachen den Etappen, die sie korrigiert hatten.** v196/v197 haben Etappe 1, 2 und 4
  berichtigt, die Labs sagten aber weiter, was dort fehle: "Eine der drei fehlt in der Etappe ganz",
  "keine der beiden Stellen sagt", "Die vierte Zeile ist die, die in der Etappe fehlt", "Was die Zeile
  nicht sagt", "Die Etappe optimiert den Posten ...", "den die Etappe nicht ausspricht", "nirgends stand",
  "stand bis zu dieser Version in der Etappe selbst". Acht Saetze in `precision-thresholds` und
  `kv-equivalence` umformuliert, in DE und EN; die Sache bleibt, die Behauptung ueber die Etappe faellt weg.
- **Befund 2, Etappe 2 nummerierte (5), (7), (6),** und der eingeschobene Punkt begann mit einem Pruefbefund
  ("die einzige der vier, die keine nennt"). Jetzt "Gegenprobe zu (5):" an derselben Stelle.
- **Befund 3, Scheingenauigkeit in der Skizze.** Etappe 4 nannte "16,9 ms" und zwei Zeilen spaeter
  "16,9408 ms"; neun Zahlen mit vier Nachkommastellen in einer Whiteboard-Skizze. Etappe 2 und 4 runden
  jetzt auf eine Stelle wie der Rest ihrer Skizze; das Lab behaelt vier.
- **Befund 4, H/H_kv ohne Bedingung.** Kernsatz und Erklaerung zu Frage 2 in Etappe 2 nannten die
  Attention-Intensitaet allgemein H/H_kv; Punkt (5) sagt richtig, nur bei BF16-Cache. Angeglichen.
- **Befund 5, fuenf deutsche Labels auf englischen Seiten:** "KV-Heads H_kv · bei H = 4 Query-Heads",
  "Decode-Schritte k" (`kv-equivalence`), "A1 · kausale Maske" (`causal-invariance`), "Gewichtstabelle"
  (`init-scale`), "max_runtime_seconds je Lauf" (`run-budget-ledger`). Ursache: `panel i18n` fragte nur die
  getippte Wortliste `GERMAN_WORDS`, und ein kurzes Label traegt keines ihrer Funktionswoerter.
- **UI:** Die Fortschrittszeile des Shortcuts klebte ohne Abstand am Hinweiskasten; jetzt 0,8rem.
- **Guard:** `panel i18n` nimmt das korpusabgeleitete Vokabular als zweites Signal, beim Erkennen und beim
  Pruefen der Uebersetzung (197 Labels erkennt nur dieses), mit Mindestzahl und drei Fixtures.
  `learner prose` kennt die neuen Protokollphrasen (5 neue Fixtures alt, 2 neue legitim). `shortcut path`
  und `precision-thresholds` verlangen die gerundeten Zahlen, jede in ihrem Satzteil, weil 16,9 und 62,2
  in Etappe 4 auch anderswo stehen.
- **Mutationstest: 24 Mutanten (inkl. Kontrolle), 23 gefangen vom zustaendigen Block, Kontrolle gruen;**
  dazu 5 von 5 entfernte Label-Uebersetzungen von `panel i18n` gefangen.
- Cache-Bump auf **v177** (sw.js zweimal, index.html, README).
- Commit und Veroeffentlichung am 2026-12-18 vom Nutzer beauftragt: `origin/main` (`781cdad`, Cache v114) ist
  Vorfahr der Kette, also Fast-Forward ohne Merge.

## v200 - 2026-12-16 - der Kurzcheck zeigt, was er nicht fragt, und wohin eine falsche Antwort fuehrt

- Status: abgeschlossen. Geplanter Lauf, Zaehler 79 -> 80. Kettenkopf v199 (`f93b7ee`); der zugewiesene
  Worktree `blissful-germain-321838` stand diesmal genau darauf, gebaut direkt auf seinem Branch
  `claude/blissful-germain-321838`. Ahnenpruefung ueber alle Refs: nichts ausserhalb von v199.
- **Frage des Laufs:** Haelt der regulaere Pfad, was sein Kurzcheck verspricht - dass ein "Kann ich" etwas
  bedeutet und eine Luecke schnell geschlossen ist? Dafuer wurden alle Seiten in DE und EN gerendert und
  jede der 41 Fragen gegen die Handouts und gegen die verlinkten Seiten gelesen.
- **Befund 1, ein falscher Antwortschluessel.** Station `a5s-core` nannte "nur die Antworttokens" richtig
  und verlangte in ihrer Aufgabe eine Antwortmaske. Das A5-Supplement §4.2.1 verlangt das Gegenteil: ein
  verketteter Tokenstrom, Fenster fester Laenge, Loss auf jedem Token. Schluessel, Begruendung und
  Aufgabe korrigiert; dazu dieselbe Behauptung in `rlvr-systems` und im Supplement-Themenblock.
- **Befund 2, der Check schwieg ueber seine Luecken.** Grosse Probleme kamen kaum oder gar nicht vor
  (Budgetplan und Vorhersage aus A3 `scaling_laws` mit 50 von 55 Punkten, 13 von 17 Punkten in `a2-calcs`, `baseline_calcs` u. a.). Dreizehn neue
  Fragen; ueber dem Knopf "Kann ich" steht jetzt, wie viele Probleme und Punkte die Fragen beruehren und
  welche Probleme nicht abgefragt sind.
- **Befund 3, kein Weg aus der falschen Antwort.** Jede Frage nennt nun die eine Seite, die ihre Antwort
  lehrt; nach einer falschen Antwort steht dort ein Knopf. Schritt 3 zeigt zuerst diese Seiten und klappt
  den Rest ein. Gelesen mit 200 Woertern je Minute sind das ueber alle 17 Stationen 5,6 statt 19,2 Stunden.
- **Befund 4, mehrere Antworten standen auf keiner verlinkten Seite.** Ergaenzt: Broadcast der Startgewichte
  und Hooks mit wait() (`ddp-zero-fsdp`), Flash-Backward in PyTorch statt Triton (`flash-backward`), gleiche
  Textextraktion und Grenzfaelle (`filtering-mechanics`), A1s True = erlaubt (`causal-mask`), Ueberlauf
  ohne Maximum-Abzug (Karte `softmax`), das Rueckgabepaar der Masker (`mask-pii`).
- **Befund 5, Entwicklungsprotokoll auf Lernseiten.** 33 Formelkarten und 2 Labs erzaehlten im Feld
  "Welches Problem loest das?", was der App frueher fehlte (bis 215 statt 21 Woerter). Rund 2.050 Woerter
  ueber beide Sprachen entfernt; eine davon behauptete zudem faelschlich, die App trage noch einen
  falschen Antwortschluessel.
- **Guard:** `quick path` prueft Antwortschluessel gegen von Hand gelesene Phrasen, jede Zielseite gegen
  eine Ankerphrase in DE und EN, die Abdeckungszeile, die Linkaufteilung und alte Antwortstaende. Neuer
  Block `learner prose` haelt Protokolltext von den Seiten fern. Zwei alte Teilpruefungen, die nur den
  entfernten Protokolltext stuetzten, sind weg.
- **Mutationstest: 41 Mutanten, 41 gefangen**, zwei gruene Kontrollen. Grenze: Welche Probleme eine Frage
  "beruehrt", ist ein redaktionelles Urteil; der Guard prueft nur, dass sie zur Station gehoeren.
- **Kein Browsertest** (Serverstart braucht eine Freigabe); die Stationen sind headless in beiden Sprachen
  gerendert, mit leerem, richtigem, falschem und altem Antwortstand.
- Cache-Bump auf **v176** (sw.js zweimal, index.html, README).
- Der Iteration Counter wurde erhoeht, da der Run ueber einen Scheduled Task startete.

## v199 - 2026-12-15 - ZeRO-3 teilt keine Aktivierungen, und Etappe 3 nennt jetzt ihre Zahl

- Status: abgeschlossen. Zweiter Teil desselben geplanten Laufs wie die Bergung von v198 (`87cf342`),
  gebaut auf `claude/deep-review-v199`.
- **Befund 1, ein sachlicher Fehler.** Die Karte `activation-parallel-floor` schrieb in ihrer Grenze (3),
  die Schichtzahl L teile beim Aktivierungsspeicher "eine zweite Achse - Pipeline oder ZeRO-3". ZeRO-3
  shardet Gewichte, Gradienten und Optimizerzustand; jeder Rank rechnet weiter alle L Schichten auf seinem
  Teil des Batches. Lecture 7 Folie 27 sagt es woertlich ("does not reduce activation memory"), und zwei
  Labs der App (`shard-ledger`, seit v198 `zero-stage-evidence`) sagten es schon - Letzteres verwies dafuer
  sogar auf genau diese Karte. Grenze (3) und Fallstrick sind in DE und EN korrigiert, Folie 27 steht jetzt
  im Seitenverweis.
- **Befund 2, eine fehlende Zahl.** Shortcut-Etappe 3 verlangt "jede Zahl mit Speicher je GPU begruendet",
  nannte fuer die Aktivierungen aber keine; sie schrieb nur, dass sie die Microbatch-Groesse bestimmen. Neue
  Zeile der Loesungsskizze fuer genau das 70B-Modell der Etappe 2 (SwiGLU, 8 KV-Heads, FlashAttention,
  BF16, 4k, ohne Dropout): 20,25 Werte je Token und Einheit von d und Schicht, davon teilt TP 16,25 und
  erst Sequence-Parallelismus die uebrigen 4. Bei TP = 8 sind das je Sequenz und GPU 32,4 GB ohne und
  13,6 GB mit Sequence-Parallelismus, in Variante A also 1 gegen 4 Sequenzen je Microbatch.
- **Was dabei herausfaellt:** Pipeline-Parallelismus spart an dieser Stelle nichts. Eine Stage hat L/p
  Schichten, 1F1B haelt an der ersten aber bis zu p Microbatches, am Peak also wieder L. Variante B hat
  wegen ZeRO-1 ausserdem mehr Zustand (30,9 statt 17,6 GB) und fasst deshalb 3 statt 4 Sequenzen.
- **Etappe 3 damit durchgeprueft** (die letzte der vier): alle uebrigen Zahlen stimmen - 17,6 / 13,2 / 30,9
  GB, Bubble 1/17, Faktor 9 NVLink gegen InfiniBand, 8N statt 6N.
- **Guard:** der Block `shortcut path` rechnet die Zeile aus der Konfiguration der Etappe-2-Aufgabe nach
  (8 neue Anker je Sprache) und prueft die drei Sequenzzahlen bei 80 GB und bei 90 % davon. Die Zaehlung
  ist an die Karte gebunden: dieselbe Formel ergibt fuer eine GPT-3-Schicht ohne Dropout deren 24 und 8
  Byte. `card activation parallel floor` haelt die Korrektur in beide Richtungen fest.
- **Mutationstest: 35 Mutanten, 35 gefangen, 0 entkommen**, zwei gruene Kontrollen, Kontrolle vor und nach
  dem Lauf gruen (Schlankfassung mit beiden Bloecken).
- **Kein Browsertest** (geplanter Lauf); der Block `shortcut path` rendert die Etappe in beiden Sprachen
  durch die echte App.
- Cache-Bump auf **v175** (sw.js zweimal, index.html, README).
- **Grenze, die offen bleibt:** Erweitert ein Framework K und V vor der Attention auf alle 64 Heads
  (repeat_kv), haelt jede Schicht 22 statt 20,25 Werte, und bei 90 % nutzbarem Speicher passen in Variante A
  nur noch 3 statt 4 Sequenzen. Die Skizze rechnet mit nicht erweiterten K und V.

## v198 - 2026-12-15 - die Tabelle, die ihre eigene Behauptung nicht belegt

- Status: abgeschlossen. Geplanter Lauf, Zaehler 77 -> 78. Kettenkopf v197 (`57918dd`,
  `claude/deep-review-v197`); der zugewiesene Worktree `xenodochial-babbage-467452` stand auf v136
  (`781cdad`, Vorfahre), gebaut per `git worktree add -b claude/deep-review-v198` im Scratchpad.
  Ahnenpruefung ueber `refs/heads` und `refs/remotes` vor dem Lauf: **nichts ausserhalb von v197**.
  Haupt-Checkout seit dem 6. Oktober unberuehrt (keine aktive Codex-Session).
- **Geborgen, nicht neu gebaut (zweiter geplanter Lauf am selben Tag, 09:24, Zaehler 78 -> 79).** Der
  erste Lauf (07:14) hatte alles fertig und die volle Suite gruen, lief aber ins Wochenlimit, bevor er
  committete; sein Scratchpad-Worktree war danach geloescht und `claude/deep-review-v198` stand auf der
  v197-SHA. Die Arbeit lag nur noch im Sitzungstranskript. Alle Schreibbefehle wurden der Reihe nach in
  einem neuen Worktree auf demselben Branch nachgespielt; jeder Zwischenstand kam identisch heraus,
  auch die drei Fehler, die der Guard damals beim Schreiben fand, und der Mutationstest (53/53). Danach
  einmal die volle Suite auf dem geborgenen Stand: 153 Bloecke, exit 0.
- **Erledigt: einer der beiden offenen Lab-Kandidaten aus dem v197-Report.** Von den beiden
  Formelkarten ohne eigenes Lab, `eval-metric-floor` und `activation-parallel-floor`, fuehrte die
  Spur der zweiten auf ein Nachbarthema mit einem staerkeren Beleg: Die Karte
  **`zero-stage-ceiling` schreibt in ihrem eigenen Fallstrick, dass keine Flaeche dieser Plattform
  die Reihenfolge der ZeRO-Stufen 2 und 3 belegen kann.** Das ist ein von der App selbst
  gedrucktes Versprechen, und es war nachpruefbar wahr.
- **Gemessen, bevor gebaut wurde.** Folie 19 sagt, ZeRO-2 teile zusaetzlich die Gradienten, Folie
  21, erst ZeRO-3 teile auch die Parameter. Folie 25 druckt daneben vier Zahlen (6,66.. / 16 /
  24,62 / 53,33 Mrd. Parameter auf 8 A100 80G). In **jedem** Format, das Kurs oder App rechnen,
  wiegen Gewichte und Gradienten gleich viel: Folie 14 gibt beiden 2 Byte, Folie 25 ebenfalls, A2
  und `shard-ledger` beiden 4 Byte, und Shortcut-Etappe 3 rechnet mit "BF16-Gewichte und
  -Gradienten 4 Byte" zusammen. Vertauscht man die beiden Posten, liefert Folie 25s Tabelle Zeile
  fuer Zeile dieselben Zahlen. Die Behauptung der Folien 19 und 21 steht in der App als Zitat da,
  nicht als Rechnung.
- **Was die Karte offenliess, ist die Bedingung.** Der Abstand der beiden Lesarten steht allein an
  der Stufe-2-Zeile und betraegt dort exakt **(b_g − b_p)(1 − 1/G)**. Er verschwindet an genau zwei
  Stellen und an keiner dritten: bei gleich breiten Posten und bei G = 1. Die drei anderen Zeilen
  koennen ihn prinzipiell nicht tragen, weil Gewichte und Gradienten dort auf derselben Seite der
  Teilung liegen und eine Summe ihre Summanden nicht auseinanderhaelt - die Tabelle hat vier
  Zeilen und nur eine davon ist eine Pruefung. Keine Wahl, die Lecture 7 selbst anbietet, verletzt
  die erste Bedingung; auch das "4 (or 2)" der Folie 14 bewegt nur die Momente.
- **Die Gegenintuition, die dabei herausfaellt:** Der Unterschied zwischen den beiden Entwuerfen
  waescht sich mit mehr GPUs nicht aus, sondern wird schaerfer. Der geteilte Anteil faellt mit 1/G,
  also bleibt am Ende genau der ungeteilte stehen - und der ist der vertauschte. Das Verhaeltnis
  laeuft monoton gegen b_g/b_p (bei BF16-Gewichten mit FP32-Gradienten: 1,000000 bei G = 1,
  1,437500 bei G = 8, 1,982692 bei G = 512), und die beiden Obergrenzen M/b_p und M/b_g sind genau
  dieser Grenzwert: 40,0000 gegen 20,0000 Mrd. Parameter, ohne G und ohne den Optimizerzustand.
- **Neues Lab `zero-stage-evidence`** (DE/EN, Modul `distributed`, 14 min, Praefix `zev` vorher
  gegreppt): drei Regler (Format, World Size, Budget), 75 Zustaende, alles in geschlossener Form.
  Fuenf Formate - Folie 25, Folie 14, A2s FP32 und **zwei Messinstrumente in entgegengesetzter
  Richtung**, BF16-Gewichte mit FP32-Gradienten und FP32-Gewichte mit BF16-Gradienten. Die zweite
  Richtung ist kein Schmuck: Bei FP32-Gradienten sieht der vertauschte Entwurf schlechter aus, und
  wer nur diese Richtung prueft, hat eine Rangfolge bestaetigt, die er ohnehin erwartet haette.
  Verdrahtet in Lecture 7, Modul `distributed`, Aufgabe `a2-ddp` und der Derive-Station
  `sharding-fsdp`.
- **Die Karte bekommt ihre Bedingung.** Der Fallstrick von `zero-stage-ceiling` sagt jetzt in
  beiden Sprachen, wo der Abstand steht, wann er verschwindet und wohin er laeuft, statt der
  Plattform pauschal die Beweisfaehigkeit abzusprechen.
- **Guard `zero-stage-evidence` mit 12.175 Checks:** exakte Rationalarithmetik in BigInt (kein
  Float) auf einer **von Hand und anders geschriebenen Stufentabelle** - das Lab akkumuliert die
  fuenf Kopien einzeln, der Guard bildet b_fix und b_shard als Summen und teilt einmal, also kann
  keine Route die Buchfuehrung der anderen bestaetigen; Folie 25s vier Zahlen in der Schreibweise
  der Folie selbst (6,66.. abgeschnitten, die drei anderen gerundet - ein Unterschied innerhalb
  einer Tabelle); A2s Zeile aus `shard-ledger`s eigener gedruckter Bilanz gelesen statt zweitgetippt,
  und die Koinzidenz "Folie 14 und A2 teilen die 16 Byte verschieden auf" als solche bewiesen; der
  Satz in beiden Richtungen (sichtbar in 24 Zustaenden, unsichtbar in 51, beide Haelften also
  belegt); beide Richtungen jeder Invarianz; der Drift streng monoton und seinen Grenzwert nie
  erreichend; eine eigene, von Hand gebaute Zifferngruppierung statt der Rundung des Labs ein
  zweites Mal; der ganze Bildschirm in beiden Sprachen zurueckgelesen; Negativkontrollen.
- **Einen echten Anzeigefehler fand der Guard beim Schreiben:** Bei b_g < b_p und G = 1 ist die
  geschlossene Form das Produkt (−2)·0, in Gleitkomma die **negative Null**, und der Bildschirm
  schrieb "−0,0000" - ein Vorzeichen, das es nicht gibt. Behoben, und "-0.0000" steht jetzt neben
  NaN und undefined in der Gesundheitspruefung des Blocks.
- **Mutationstest: 53 Mutanten, 53 gefangen, 0 entkommen, 0 inert**, Kontrolle vor und nach dem
  Lauf gruen, dazu zwei gruene Kontrollmutationen. Zwei zunaechst entkommene waren echte Luecken:
  die Spalte "davon erreicht" wurde gedruckt und von keinem Needle gelesen, und A2s Format liess
  sich eine Masterkopie geben, ohne dass etwas widersprach - beides ist jetzt verankert.
- **Kein Browsertest** (geplanter Lauf). Ersatz: der Guard rendert alle 75 Zustaende in DE und EN
  durch den echten Uebersetzer und liest jede Zelle zurueck; die volle Suite (153 Bloecke, exit 0)
  prueft das Lab zusaetzlich in `lab prose anchors`, `panel i18n`, `english render` und
  `concept experiments`. `lab prose anchors` fand dabei zwei echte Luecken: eine Zahl der
  `observe`-Prosa (13,9130) stand auf keinem Schirm, weil die Zwillingszeile die vertauschte
  Parameterzahl nicht druckte, und die `misconception` zitierte Folie 25s gerundete 24,62 statt
  der 24,6154, die das Lab selbst rechnet.
- Cache-Bump auf **v174** (sw.js zweimal, index.html, README; README-Labzaehlung 75 -> 76).
- **Offen / naechster Kandidat (gemessen, nicht gebaut):** `eval-metric-floor` hat weiterhin kein
  eigenes Lab. Und die Gegenrichtung dieses Laufs ist ungeprueft: Verwechselt jemand nicht
  Gewichte mit Gradienten, sondern einen der drei Optimizer-Posten mit ihnen, ist der Abstand in
  FP32 nicht null (b_fix 12 gegen 8) - welche Verwechslungen A2s eigene Messstellung ueberhaupt
  sehen kann, ist eine eigene Tabelle und steht nirgends.
- Der Iteration Counter wurde erhoeht, da der Run ueber einen Scheduled Task startete.

## v197 - 2026-12-13 - zwei der drei Zahlen in Etappe 2 sind Konventionen

- Status: abgeschlossen. Geplanter Lauf, Zaehler 76 -> 77. Kettenkopf v196 (`844db8a`,
  `claude/competent-hawking-73bfb1`); der zugewiesene Worktree `nice-murdock-d2e220` stand auf v136
  (`781cdad`, Vorfahre), gebaut per `git worktree add -b claude/deep-review-v197` im Scratchpad.
  Ahnenpruefung ueber `refs/heads` und `refs/remotes` vor dem Lauf: **nichts ausserhalb von v196**,
  `main` (`1461c41`) und `dce0496` sind Vorfahren.
- **Erledigt: Punkt 3 aus dem v196-Report.** Shortcut-Etappen 2 bis 4 auf dieselbe Frage geprueft,
  die v196 fuer Etappe 1 gestellt hatte. Etappe 2 ist die einzige der vier, die ueberhaupt keine
  Pruefung nennt - ihr ganzer Nachweis ist der Selbstvergleich mit der Loesungsskizze, und der kann
  eine Formel von einer Koinzidenz grundsaetzlich nicht trennen, weil er nur eine Konfiguration
  kennt.
- **Befund: zwei der drei Schwellen in Punkt (5) sind BF16-Koinzidenzen.** Die Etappe druckt
  "compute-bound ab B ~ 295", "ab B ~ 105 liest der Cache mehr Byte als die Gewichte" und
  "Intensitaet 8 memory-bound". Die 295 ist die Maschinenintensitaet 989/3,35 und die 8 ist
  H/H_kv = 64/8 - beides nur, weil in BF16 ein Wert genau so viele Byte wiegt, wie ein
  Multiply-Accumulate FLOPs kostet. Allgemein sind es B_w = I * b_w/2 (FP8 147,6119, W4A16
  73,8060) und I_attn = 2H/(H_kv * b_kv) (FP8-Cache 16). Punkt (2) derselben Etappe fuehrt FP8 und
  W4A16 selbst ein und verbindet sie mit Punkt (5) nirgends.
- **Die Zeile, die ganz fehlte: die Reihenfolge.** B_c/B_w = 2N/(I * Cache je Token * S) kuerzt b_w
  vollstaendig heraus, also dreht keine Gewichtsquantisierung die Reihenfolge der beiden
  Batch-Schwellen. Bei 4k Kontext liegt der Wendepunkt bei 105,1332 und das Knie bei 295,2239 - das
  Knie ist dort in keinem Gewichtsformat erreichbar. Erst unter S* = 2N/(I * Cache je Token) =
  1.458,6 Tokens wird es die bindende Schwelle.
- **Befund an Etappe 4, an ihren eigenen Zahlen.** Sie empfiehlt FP8-Gewichte bei B = 64, 4k und
  TP = 4 und schreibt "halbiert den Gewichtsanteil am TPOT (10,5 -> 5,3 ms)". Beide Zahlen stimmen.
  Was fehlte: FP8 senkt den Wendepunkt auf 52,5666, und B = 64 liegt darueber - der Gewichtsanteil
  faellt von 62,1600 % auf 45,0958 %, der Cache wird also der groessere Strom, und der TPOT-Boden
  faellt nur um 31,0800 % statt um die Haelfte. Exakt 50 % gibt es erst mit quantisiertem Cache
  (8,4704 ms), und dann steht der Gewichtsanteil wieder bei 62,1600 %, weil nur b_w/b_kv zaehlt.
  Die Etappe optimiert den Posten in dem Moment, in dem er aufhoert, der groessere zu sein.
- **Befund an der eigenen Pruefung.** Der Guard `shortcut path` rechnete beide Zahlen durch genau
  die kuerzende Route nach (`Math.round(P / BW)` und `group = H / Hkv`) und **zertifizierte die
  Koinzidenz damit als Formel**. Beide Routen sind jetzt allgemein geschrieben (`kneeAt`, `attnAt`),
  und die Koinzidenz wird in beiden Richtungen zugesichert statt unterstellt.
- **Neues Lab `precision-thresholds`** (DE/EN, Modul `inference`, 15 min, Praefix `pth` vorher
  gegreppt): fuenf Regler (b_w, b_kv, B, S, t), 288 Zustaende, alles in geschlossener Form aus der
  Konfiguration der Etappe - kein simuliertes Modell, also keine Spielzeugmodell-Falle (Punkt 4 des
  v196-Reports). Kern ist eine **gemessene** Abhaengigkeitstabelle: jede Groesse wird bei
  verdoppelter Achse neu gerechnet, der Exponent ist der Zweierlogarithmus des Verhaeltnisses. Fuenf
  der sechs Zeilen sind reine Potenzen, der TPOT-Boden ist keine - und genau deshalb halbiert eine
  halbierte Haelfte keine Summe. Verdrahtet in Lecture 10, Modul `inference` und Etappe 2 selbst.
- **Etappe 2 bekommt die fehlende Pruefung** als siebte Zeile ihrer Loesungsskizze: jede Zahl aus
  (5) ein zweites Mal in FP8 rechnen. Bewegt sich eine nicht, fehlt ein kuerzender Faktor.
- **Guard `precision-thresholds` mit 27.515+ Checks:** exakte Rationalarithmetik in BigInt (kein
  Float) auf einer Konfiguration, die aus der Etappe-2-Aufgabe in beiden Sprachen zurueckgelesen
  wird; eine von Hand geschriebene Exponententabelle; beide Richtungen jeder Invarianz; die zwei
  Koinzidenzen in BF16 zugesichert und in jedem anderen Format als gebrochen; S* von den eigenen
  Kontextoptionen umschlossen; der Etappe-4-Befund Zahl fuer Zahl in der korrigierten Prosa beider
  Sprachen; der Bildschirm in beiden Sprachen zurueckgelesen; Negativkontrollen, die durch dieselben
  Vergleichsfunktionen laufen.
- **Mutationstest: 63 Mutanten, 61 gefangen, 0 entkommen, 2 inert** mit gemessenem Grund (die
  Reduktion in `F` ist gegen BigInt-Wachstum und nie gegen ein falsches Urteil, weil `cmp`
  kreuzmultipliziert; und `<` gegen `<=` an der 50-%-Grenze ist dasselbe Test, weil der
  Gewichtsanteil 4,9042 Punkte davon entfernt liegt). Drei Mutanten, die nur eine Zusicherung
  abschalten, sind per Konstruktion nicht fangbar und nicht gezaehlt. Kontrolle vor und nach dem
  Lauf gruen (Schlankfassung, 1,4 s statt 15 min).
- **Fuenf echte Verdrahtungs- und Inhaltsluecken fand die volle Suite:** README zaehlte 74 Labs
  statt 75; `sw.js` nennt die Cache-Version zweimal; der `aria-label` der Buehne war unuebersetzt
  (dieselbe Falle wie v196); `concept experiments` verlangte, dass Lab und Konzept in einem echten
  Container zusammen stehen; und `lab prose anchors` zeigte, dass die Buehne ihre eigene
  Reglerstellung nicht druckte und die Transferantwort eine Laenge nannte, die das Lab nicht
  erreichen konnte - daher die neue Option S = 8.192 und die Zeile mit B, S und t.
- **Cache-Bump auf v173** (sw.js zweimal, index.html, README).
- Der Iteration Counter wurde erhoeht, da der Run ueber einen Scheduled Task startete.

## v196 - 2026-12-12 - drei Pruefungen, drei verschiedene Fragen: das KV-Cache-Lab

- Status: abgeschlossen und committet (`35b7f20`). Geplanter Lauf,
  Zaehler 75 -> 76. Kettenkopf v195 (`c0ccdab`, `claude/deep-review-v195`); der zugewiesene Worktree
  `competent-hawking-73bfb1` stand auf v136 (`781cdad`, Vorfahre) und wurde per `git merge --ff-only`
  auf den Kopf gezogen. Ahnenpruefung ueber `refs/heads` und `refs/remotes` vor dem Lauf: nichts
  ausserhalb von v195. Der Worktree `learning-platform-80-20-cbec17` traegt weiter seine uncommittete
  Nutzerarbeit, deren Inhalt v195 bereits geborgen hat (mtime 2026-12-10 16:18, also vor der Bergung).
- **Erledigt: der offene Punkt 4 aus dem v195-Report.** Die drei anderen "welcher Test findet was"-Labs
  (`target-shift`, `init-scale`, `decode-sampling`) auf dieselbe Frage geprueft, die v195 bei
  `causal-invariance` gefunden hatte - hat das Spielzeugmodell die Abhaengigkeit, ueber die der Fehler
  leckt? Alle drei sind sauber, und zwar aus einem gemeinsamen Grund: ihre Modelle sind exakt statt
  simuliert. `decode-sampling` bekommt die Logits direkt vorgegeben, `target-shift` rechnet die
  empirische bedingte Entropie eines Zaehlmodells, `init-scale` die zentralen Momente der
  abgeschnittenen Normalverteilung in geschlossener Form. Keines hat eine verborgene Abhaengigkeit,
  ueber die ein Urteil lecken koennte.
- **Neues Lab `kv-equivalence`: "Der KV-Cache: welcher Test welchen Fehler findet".** Punkt 2 des
  v195-Reports, dort entworfen und nicht gebaut. Shortcut-Etappe 1 nennt drei Pruefungen - Shape-Asserts,
  den Aequivalenztest (Prefill gegen Prefill plus Decode) und seit v195 eine unabhaengige Referenz -
  und sagt nirgends, welche welchen Fehler findet. Das Lab rechnet fuenf Fehler, die alle schweigen,
  gegen sechs Lesarten der drei Pruefungen: RoPE-Position 0 im Decode, Maske nach dem Softmax, fehlende
  Skalierung mit der Wurzel aus d_head, GQA-Zuordnung `repeat` statt `repeat_interleave`, und Erweitern
  vor dem Cachen. Keine einzelne Lesart findet alle fuenf, und der Grund ist strukturell: Der
  Aequivalenztest vergleicht zwei Wege, ist also blind fuer alles, was beide teilen (Skalierung,
  Zuordnung, Erweiterung - drei von fuenf); die Referenz prueft den vollen Forward, ist also blind fuer
  den Fehler, der nur im Decode sitzt; der Shape-Assert sieht allein, was eine Achsenlaenge aendert.
- **Zwei Reglerstellungen machen einen Fehler fuer alle sechs Lesarten unsichtbar.** Bei H_kv = 1 und
  H_kv = H sind `h mod H_kv` und `h div (H/H_kv)` dieselbe Abbildung - der Zuordnungsfehler existiert
  dort nicht, statt nur unentdeckt zu bleiben. Und bei k = 1 besteht "Maske nach dem Softmax" die auf
  die Decode-Zeilen verkuerzte Aequivalenz, weil die einzige Decode-Zeile die letzte der Sequenz ist
  und fuer die letzte Zeile nichts zu maskieren bleibt (gemessen exakt 0,00e+0 bei jedem T, gegen
  1,36e-1 bei k = 2). Bei H_kv = H wird zusaetzlich das Erweitern vor dem Cachen gratis, der Faktor
  H/H_kv ist eins - zwei der fuenf Fehler sind in dieser Stellung von nichts mehr zu sehen.
- **Befund an der eigenen Etappe, eine Ebene tiefer als v195.** Die fuenfte Zeile der Loesungsskizze von
  Etappe 1 - von v195 selbst eingefuegt - schlug als unabhaengige Referenz
  `F.scaled_dot_product_attention mit is_causal=True auf den erweiterten K und V` vor. Sind das *deine*
  erweiterten K und V, erbt die Referenz die GQA-Zuordnung und schweigt zu genau dem Fehler, den sonst
  nichts findet (gemessen: `refShared` 0, `refOwn` 8,57e-1 bei H_kv = 2). Die Zeile ist korrigiert und
  nennt jetzt die Bedingung: die Referenz muss K und V selbst aus K_kv erweitern.
- **Verifiziert:** Guard `kv-equivalence` mit 1.987 Checks — jedes Verdikt gegen eine Regeltabelle,
  die aus der Frage jeder Pruefung abgeleitet ist statt aus der Messung, und jede Abweichung gegen
  eine zweite, andersherum geschriebene Attention (Softmax ohne Max-Verschiebung, Zuordnung als
  Tabelle, geteilter Weg mit eigenem Cache). Die Toleranz ist von beiden Seiten an die gemessene
  Distanz gebunden: die zwei Implementierungen stimmen auf 2,220446e-16 ueberein, die kleinste
  Abweichung, die die Tabelle "durchgefallen" nennt, ist 3,453708e-2.
- **Volle Suite auf dem Endstand gruen: 151 Bloecke, exit 0.** Zwei echte Verdrahtungsluecken fand
  sie: die README zaehlte 73 Labs statt 74, und der `bon kl ledger`-Guard prueft in
  `OBJECTIVE_LAB_IDS` die woertliche Adjazenz `'"bon-kl-ledger",...Object.keys(LAB_OBJECTIVES)'` —
  die neue ID steht jetzt davor. Dieser Anker ist eine vorbestehende Sproedigkeit und trifft jedes
  naechste Lab, das am Ende der Menge eingefuegt wird.
- **Mutationstest: 48 Mutanten, 48 gefangen, 0 entkommen, 0 inert**, Kontrolle vor und nach dem Lauf
  gruen, davon zehn Mutationen am Guard-Modell selbst. Zwei zunaechst entkommene Mutanten waren
  echte Luecken: `kveNumericKey` war wirkungslos (die Erweiterung trifft keinen Zweig in `kveAttend`,
  die Absicht war nirgends zugesichert) und die Toleranz war nur von unten gebunden.
- **Kein Browsertest** (geplanter Lauf). Ersatz: der Render-Sweep rendert alle 162 Zustaende des Labs
  in DE und EN durch den echten Uebersetzer; `panel i18n`, `attribute i18n` und `english render`
  deckten zwei fehlende Uebersetzungen auf (unter anderem den `aria-label` der Buehne).
- **Cache-Bump auf v172** (sw.js zweimal, index.html, README).
- Der Iteration Counter wurde erhoeht, da der Run ueber einen Scheduled Task startete.

## v195 - 2026-12-11 - Bergung des Shortcuts; die kausale Maske, die doch nicht kausal war

- Status: abgeschlossen. Geplanter Lauf, Zaehler 74 -> 75. Kettenkopf v194 (`ca119ed`,
  `claude/infallible-kilby-9ee553`); der zugewiesene Worktree `eloquent-jennings-fb194b` stand auf v136
  (`781cdad`, Vorfahre) und wurde per `git merge --ff-only` auf den Kopf gezogen, gebaut auf Branch
  `claude/deep-review-v195`. Ahnenpruefung ueber `refs/heads` und `refs/remotes` vor dem Lauf: nichts
  ausserhalb von v194.
- **Uncommittete Nutzerarbeit gefunden:** der Worktree `learning-platform-80-20-cbec17` trug den
  Shortcut und die Umbenennung "Regulaerer Pfad" (mtime 2026-12-10 16:28, eigener Eintrag weiter unten:
  "gebaut und geprueft, noch nicht committet", Suite gruen auf v193) - beide Arbeitslinien gingen von
  v193 (`c52fd08`) aus. Geborgen per `git diff c52fd08` aus jenem Worktree und `git apply -3` auf v194;
  der fremde Worktree bleibt unberuehrt. Vier Konflikte: Cache-Version in README, index.html, sw.js
  (v169 gegen v170) und die zwei ans Ende von `check-i18n.mjs` angehaengten Guard-Bloecke (beide
  behalten, schliessende Klammer zwischen ihnen eingefuegt).
- **Cache-Bump auf v171** (sw.js zweimal, index.html, README) - wie der Shortcut-Eintrag es fuer das
  Zusammenfuehren vorsah: v170 wurde nie ausgeliefert, v169 traegt anderen Inhalt. Volle Suite nach der
  Bergung gruen (150 Bloecke, 9:20 min), sofort committet (`8fc165f`).
- **Befund: das A1-Lab `causal-invariance` lehrte einen Satz, den ein echtes Modell widerlegt.** Beim
  Entwurf eines KV-Cache-Labs fuer Shortcut-Etappe 1 nachgerechnet: Die Variante "nach Softmax
  maskiert" sei "vollkommen kausal", der von A1s Mission genannte Invarianztest finde sie nicht, und
  Kurzcheck-Frage 1 verlangte genau diese Begruendung. Das galt nur im Spielzeugmodell des Labs: Q und K
  hingen dort allein an der Position, die Sonde bewegte also nur den Value. In echter Attention haengt
  der Key am Token, und der Softmax-Nenner jeder frueheren Zeile enthaelt den Score gegen den Key an p -
  mit Keys aus dem Token faellt "nach Softmax maskiert" an jeder Sondenposition durch (|Delta| 2,3e-3 bis
  6,9e-2). Der Guard zertifizierte den Irrtum woertlich ("must pass invariance and fail only the row sum").
- **Korrektur als Lehrinhalt statt als stille Zahl:** neuer Regler "Was die Sonde aendert" - das Token
  (Query, Key, Value an p; Standard, wie die Mission es formuliert) oder nur den Value (die Abkuerzung
  eines Unit-Tests auf `scaled_dot_product_attention`, reproduziert das alte Verhalten bitgenau). Neue
  Tabelle "Drei Lesarten desselben Tests": woertlich findet der Test alle drei Fehler, die ein Urteil
  zulassen; die Value-Sonde verliert "nach Softmax maskiert", die enge Tiefe p - 1 ab p = 2 die
  vergessene Diagonale mit -1e9 - jede Verkuerzung einen anderen. Dazu der Ausschlag des Nenner-Lecks
  gegen das umgedrehte Dreieck (1,58e-2 gegen 4,51e-1 bei T = 6, p = 5, Faktor 28,6): eine Toleranz
  muss am kleineren gemessen werden. Kurzcheck-Frage 1, Karte (desc, observe, transferAnswer,
  transferQuestion), Variantennotiz, Erfolgs- und Hinweistext in DE und EN neu; der Ehrlichkeitskasten
  nennt die fruehere Fassung und ihren Fehler. Nebenbefund dabei: "mehr als acht Groessenordnungen"
  zwischen Schwelle und kleinster Verletzung wurde zu "mehr als sechs" (kleinste jetzt 2,284e-3).
  Die Basissequenz behaelt alle Zahlen: Modus B (Loss) und alle Value-Sonden-Werte sind unveraendert.
- Shortcut-Etappe 1: fuenfte Zeile der Loesungsskizze - der Aequivalenztest prueft, dass Prefill und
  Decode dasselbe rechnen, nicht dass es stimmt; ein gemeinsamer Fehler (vergessene Skalierung) bleibt
  unsichtbar, also einmal gegen `F.scaled_dot_product_attention` halten.
- Guard `causal-invariance` umgebaut (9.925 Werte): Abdeckung je Sondenart; zweiter Rechenweg fuer beide
  Sonden (Scores als Skalarprodukte aus der Key-Tabelle, Softmax und Masse neu getippt, |Delta| auf
  1e-12); Strukturpruefung "die Token-Sonde bewegt Query und Key an p und sonst nichts"; die drei
  Lesarten Zelle fuer Zelle bei jeder Laenge und Position; Rueckleseprobe der Tabelle und der
  sondenabhaengigen Spalte vom Bildschirm; Antwortschluessel von Frage 1 aus der gemessenen Menge der
  Lesarten abgeleitet; die Groessenordnungs-Prosa an die gemessene Marge gebunden; Kartenzahlen an ihre
  Phrase statt ans nackte Wort ("drei" steht zweimal); der alte Satz verboten ausser im qualifizierten
  Geschichtssatz. Render-Sweep-Eintrag: neuer Regler, vier neue Anker, alle Zustaende mit `cmKind`.
- **Mutationstest** (Schlankfassung: Setup + Helfer + Block + Render-Sweep nur dieses Labs, in einer
  Kopie im Scratchpad, damit die parallele volle Suite unberuehrt bleibt): **32 Mutanten, 32 gefangen,
  0 entkommen, 0 inert**, Kontrolle vor und nach gruen. Die eine scheinbar inerte war ein Fehler der
  Mutationsliste (0 Treffer), korrigiert und dann gefangen.
- **Kein Browsertest** (geplanter Lauf). Ersatz: 1.680 headless Renders (840 Zustaende x 2 Sprachen),
  153.160 Datenzellen gelesen, 0 Probleme (keine fehlende Uebersetzung, kein Deutsch im englischen
  Render, kein NaN ausserhalb der -Infinity-Zellen, Tags balanciert); der Scanner schlaegt nachweislich
  an, sobald eine Uebersetzung entfernt wird.
- Kein Zaehlerwechsel: 138 Formeln, 73 Labs; 150 Guard-Bloecke.
- **Volle Suite auf dem Endstand gruen: 150 OK-Zeilen, exit 0, 9:14 min.** Ahnenpruefung nach dem Lauf
  ueber `refs/heads` und `refs/remotes`: siehe Report.
- Der Iteration Counter wurde erhoeht, da der Run ueber einen Scheduled Task startete.

## v194 - 2026-12-10 - der Boden, unter dem eine Accuracy nichts meldet

- Status: abgeschlossen. Geplanter Lauf, Zaehler 73 -> 74. Kettenkopf v193 (`c52fd08`); der zugewiesene
  Worktree `infallible-kilby-9ee553` stand auf v136 (`781cdad`, Vorfahre) und wurde per
  `git merge --ff-only` auf den Kopf gezogen. Branch `claude/deep-review-v194` stand leer auf der
  v193-SHA, sein Scratchpad-Worktree `wt194` ist geloescht - ein leerer Abbruch, nichts zu bergen.
- **Cache-Bump auf v169** (sw.js zweimal, index.html, README; README-Zaehlung 138 Formeln).
- **Gebaut: der von v193 vorbereitete Kandidat, nach Gegenlesen gegen die Quellen.** Lecture 12 ist die
  duennste Lecture der App, und ihre eine rechenbare Aussage - Z. 121 auf S. 6, Perplexity sei
  "Smoother than downstream task accuracy (for fitting scaling laws)" - stand ohne Zahl. Zwei Zahlen
  aus v193 hielten nicht: die **"exakt 30" bei Humanity's Last Exam** hing an p = 0,10, das fuer HLE
  nirgends steht (HLE mischt laut Z. 173 Multiple-Choice und Kurzantwort); die **GPQA-Gegenprobe**
  brauchte eine Optionszahl, die L12 nicht druckt, und rechnete den SE bei 0,39 statt am Boden. Beide
  raus.
- **Drei Anker, die v193 nicht hatte.** (1) **Lecture 1 S. 3** ist die Emergenz-Grafik von Wei et al.
  2022, gerendert und angesehen: Panel (G) "Multi-task NLU" (MMLU) auf der gestrichelten
  "Random"-Linie bei 25 %, (H) bei 50 %, und in (F) liegen Modelle **unter** der Linie - der Boden ist
  ein Niveau und keine untere Schranke. (2) **L12 Z. 123** nennt bedingte Perplexity auf der Aufgabe
  als Ausweg; die Karte rechnet ihn an einer Frage (q 0,20 -> 0,24, Accuracy bleibt 0, -ln q faellt um
  0,182322 Nats). (3) **A5 §4.3 (S. 24)** verlangt mindestens 1.024 Validierungsbeispiele, "as CoT/RL
  evaluations can be noisy"; GSM8K hat keinen Boden 1/C, und das Verhaeltnis von Rauschband zu Stufe ist
  dort hoechstens sqrt(n) = **32**, exakt bei p = 0,5 - die verankerte Zahl ersetzt die unverankerte 30.
- **Befund, der die Folie praezisiert:** Im Kopfraum 1 - 1/C gemessen ist das Band am Boden exakt
  **2/sqrt((C-1)*n)**. Daraus: MMLU-Pros Wechsel von 4 auf 10 Antworten (Z. 156) wirkt am Boden wie
  eine **Verdreifachung von n** (9/3 = 3), was Z. 158 (nur Saettigung) nicht sagt; und der naheliegende
  Nenner "relativ zum Rateniveau" rankt **jedes** Paar von Optionszahlen bei **jedem** n falsch herum
  (n = 100: 34,6410 % gegen 60,0000 %, im Kopfraum 0,115470 gegen 0,066667). Die Stufigkeit bindet nie
  (n* = 4/3 bzw. 25/9). Die Uebung hat eine exakte Grenze: 0,30 bei vier Optionen braucht n > 300, also
  301.
- Formelkarte **`eval-metric-floor`** (DE/EN), Kategorie Evaluation, in Lecture 12 **angehaengt** und im
  Konzept `perplexity-eval` als dritte Formel (dessen Detailtext behauptete schon "glatt", ohne Zahl).
  Seitenverweis "L12 S. 6-9 · L1 S. 3 · A5 S. 24 · A3 S. 1-2". **137 -> 138 Formeln.**
- Guard-Block `card eval metric floor` (**148 -> 149 Bloecke, 1.917 Pruefungen**): exakte Bruchrechnung
  (BigInt) ueber 9 Optionszahlen x 12 Aufgabenzahlen fuer die Identitaet der vierten Zeile, die
  Verdreifachung, die Rangumkehr der beiden Nenner, n* und die sqrt(n)-Schranke; die Uebung strikt und
  nicht strikt (301 gegen 300); jede gedruckte Zahl auf zwei Rechenwegen und in Reihenfolge in beiden
  Sprachen, mit festgeschriebener Fundstellenzahl und verbotener Schreibweise der anderen Sprache; Zeilen,
  Seiten, Panels und beide Zitate in beiden Sprachen; die Behauptung "null Mal im Markup" als Invariante
  (die Woerter des Bodens duerfen nur in der Karte stehen); vier eingebaute Fixtures.
- **Mutationstest:** 64 Mutationen an einer Kopie, Schlankfassung je Mutation neu gebaut, Fang nur bei
  `^Error: card eval metric floor:` - **62 gefangen, 0 entkommen, 0 inert, 2 gruene Kontrollen**,
  Kontrolle vor und nach gruen; darunter 13 Mutationen am Guard-Modell selbst. Ein erster Durchlauf
  meldete eine Mutation als inert: falscher Suchstring des Treibers, keine Luecke.
- **Kein Browsertest** (geplanter Lauf). Die volle Suite rendert die Karte in `accordion route` und prueft
  sie in `formula field fallthrough`, `card numerals` und `card comma lists`.
- Ein erster voller Suite-Lauf wurde durch eine Unterbrechung der Sitzung nach 31 gruenen Bloecken
  abgebrochen. Der zweite war **rot an Block 44, `formula sources`**: die Karte nennt `l01` als Quelle,
  Lecture 1 kuratiert sie aber nicht - derselbe Fall wie `activation-parallel-floor:l03` in v192. Die
  Karte gehoert zu Lecture 12 (dort steht Z. 121); Lecture 1 liefert nur das Bild. Deshalb nicht L1
  kuratieren lassen, sondern die Ausnahme `eval-metric-floor:l01` mit dem woertlichen Beleg (S. 3, Z. 86
  "emergence of behavior with scale [Wei+ 2022]", Panels G, H, F) in die gefuehrte Liste eingetragen.
  Der dritte war **rot an Block 71, `accordion route`**: der Quellkommentar ueber `formulaAccordion` muss
  die Zaehlungen der Daten nennen - jetzt 138 Detailseiten gegen 427 Akkordeon-Instanzen (138 Tafelwerk,
  134 in den 17 Lectures, 155 auf Konzeptseiten) und 432 im Maximum, mit der Logik des Blocks selbst
  nachgerechnet statt geschaetzt.
- **Volle Suite gruen: 149 OK-Zeilen, exit 0, 9:50 min** (der vierte Lauf; Block `card eval metric floor`
  1.917 Pruefungen, `formula sources` 146 Lecture-Zitate ueber 138 Karten, `accordion route` 2.290).
- Weiter offen: Lab zu `eval-metric-floor` (Praefix `emf` ist frei), Lab zu `activation-parallel-floor`,
  das `moe-capacity`-Zitat.
- Report: `tmp/deep-review-2026-12-10-claude.md`.
- Der Iteration Counter wurde erhoeht, da der Run ueber einen Scheduled Task startete.

## Shortcut - 2026-12-10 - ein dritter Weg: LLM-Systeme in vier Etappen

- Status: **gebaut und geprueft, noch nicht committet.** Manuelle Nutzeranfrage, Zaehler bleibt bei 73. Gebaut auf v193 (`c52fd08`) im
  zugewiesenen Worktree `learning-platform-80-20-cbec17` (stand auf v136, per `git merge --ff-only`
  nachgezogen). Parallel lief ein geplanter v194-Lauf in `infallible-kilby-9ee553` mit Cache-Bump auf
  v169 (uncommittet, mtime 09:58).
- **Cache-Bump auf v170** (sw.js zweimal, index.html, README) - bewusst nicht v169, damit zwei Staende mit
  verschiedenem Inhalt nie dieselbe Cache-Version tragen; beim Zusammenfuehren mit v194 kollidieren die
  Zeilen sichtbar, statt still identisch zu verschmelzen.
- Anlass: der Nutzer will einen noch schnelleren Weg und hat einen 4-Wochen-80/20-Plan (Interview- und
  Praxiswert, 6-8 h je Woche) zur Pruefung und Korrektur gegeben. Kursweg und Schnellpfad bleiben.
- Korrekturen am Plan: Quelle Woche 1 (A1 hat weder GQA noch KV-Cache, 0 Treffer im Handout) ->
  Lecture 3 + 10; Shape-Asserts allein fangen den RoPE-Offset im Decode nicht -> Aequivalenztest
  Prefill + Decode = voller Forward; MoE nur einmal (Etappe 3 statt Woche 1 und 3); fehlende
  Rechnung 6ND/MFU/Chinchilla in Etappe 2; FlashAttention spart HBM-Verkehr, nicht FLOPs; Megatron
  braucht zwei All-Reduces je Schicht im Forward, nicht eines; 1F1B hat dieselbe Bubble wie GPipe;
  Batching hilft beim Decode den Gewichts-GEMMs, nicht der Attention; Disaggregation und Goodput
  stammen aus dem DistServe-Blog (Hao AI Lab), nicht aus dem vLLM-Blog; Stas Bekman nur zum
  Nachschlagen; Loesungsskizzen mit Zahlen fuer jede Aufgabe; "Wochen" -> Etappen ohne Termin.
- Umsetzung: `SHORTCUT_PATH` (4 Etappen, Ids mit Praefix `sc-`, teilt `user.quickPath`), Nav-Eintrag
  `shortcut`, Knopf auf der Uebersicht; `bindQuick`/`quickRefresh` nehmen Liste und View als Parameter.
- Neuer Guard `shortcut path` (485 Pruefungen): liest die Llama-3-70B-Konfiguration, die H100-Zahlen und
  die SLA-Ziele aus den Aufgaben (DE und EN muessen dieselben nennen), rechnet jede Zahl der
  Loesungsskizzen selbst nach (102 Schreibweisen) und haelt die Urteile als Ungleichungen; Antwortschluessel
  gegen eine eigene Tabelle; Render ueber die echte App in DE und EN; 10 eingebaute Fixtures.
- Mutationstest in der schlanken Suite: 34 Mutanten, 32 vom neuen Block gefangen, 2 (Nav-Eintrag entfernt)
  vom Block `nav`, Kontrolle bleibt gruen; 0 escaped, 0 inert. Vorher entkommen und geschlossen: ein
  verschobener Antwortschluessel und ein geaendertes TPOT-Ziel.
- Browser (Port 8347): Kurzcheck, "kann ich", Zaehler, naechste Etappe offen, Schnellpfad unberuehrt,
  keine Konsolenfehler, 375 px ohne Querscroll. **Volle Suite gruen: 149 Bloecke, 9:35 min.**
- Beim Zusammenfuehren mit v194 (Cache v169): Cache auf die naechste freie Version (>= v171) heben.
- **Zweites Review (gleicher Tag, auf Nutzerwunsch) und Umbenennung.** Funde und Korrekturen:
  NVLink-Vergleich stellte NVIDIAs bidirektionale 900 GB/s gegen 50 GB/s InfiniBand je Richtung ->
  450 GB/s je Richtung, Abstand rund 9x statt 18x; 80 GiB ohne GQA sind *mehr* als eine H100
  (80 GB = 74,5 GiB); Pipeline-Bubble sinkt auch durch Zero-Bubble-Schedules, nicht "nur" durch
  Microbatches und Interleaving; "selektives Checkpointing, sonst sprengen die Aktivierungen 80 GB"
  ersetzt durch FlashAttention + SP + volles Checkpointing (8N statt 6N, +33 %); MoE kostet je
  Richtung zwei All-to-All; TPOT (Mittel je Anfrage) gegen ITL (jeder Abstand) getrennt; RoPE-Keys
  werden gedreht gecacht; KV-Budget "auf den vier GPUs zusammen"; neuer Kernsatz "Langsames
  Training" (MFU gegen die 40 % aus Etappe 2, Profiler, Abhilfen) mit Links `profiling` und `mfu`.
  Zweitmeinung per `localsub` brach mit `fetch failed` ab, nicht wiederholt.
- Umbenennung: Schnellpfad heisst in der Oberflaeche "Regulaerer Pfad" / "Regular path" (Nav,
  Uebersicht, Kopf, Tabelle, Texte, EN-Pack, README); Ids und Guard-Namen bleiben.
- Guard `shortcut path` erweitert (503 Pruefungen, 110 Schreibweisen); Mutationstest 40 Mutanten:
  38 vom neuen Block, 2 vom Block `nav`, Kontrolle gruen, 0 escaped, 0 inert. Browser DE/EN ohne
  Konsolenfehler (der alte v170-Cache der Vorschau musste geleert werden, ausgeliefert war v170 nie).
  **Volle Suite gruen: 149 Bloecke, 8:51 min.**

## v193 (Analyse) - 2026-12-05 - die Metrik, die unterhalb des Ratens nichts meldet

- Status: **Analyselauf ohne Build.** Geplanter Lauf, Zaehler 72 -> 73. `AGENTS.md` setzt fuer den
  05.12.2026 eine einmalige Ruhezeit von 03:00 bis 11:00 Uhr (Europe/Berlin), ausdruecklich auch fuer
  delegierte und automatische Aufgaben. Der Lauf startete um 07:15 CET, also im Fenster: **keine volle
  Suite (8:41 min), kein Mutationstest, kein Headless-Render, kein `localsub`**. Eine Version ohne
  diese Pruefungen zu committen haette die Disziplin der Kette gebrochen, deshalb liefert der Lauf die
  Analysehaelfte und einen verifizierten Kandidaten fuer den Lauf ab 11:00.
- Kettenkopf v192 (`70e1bdc`). Der zugewiesene Worktree `agitated-engelbart-03d473` stand auf v136
  (`781cdad`, Vorfahre). Analysiert in einem neuen Worktree per `git worktree add -b` im Scratchpad,
  Branch `claude/deep-review-v193`. Ahnenpruefung ueber alle Spitzen von `refs/heads`: **keine** Spitze
  ausserhalb der Kette. Keine aktive Codex-Session im CS336-Repo; Haupt-Checkout unberuehrt auf
  `1461c41`.
- **Abdeckung gemessen statt geschaetzt:** 17 Lectures, 75 Konzepte, 137 Formeln, 73 Labs (davon 57
  objektiv auswertbar), **124 Handout-Probleme mit 0 fehlenden Konzeptzuordnungen**, Schnellpfad mit 17
  Stationen, Diagnose 36 Fragen ueber 12 Gebiete. Der Prerequisite-Pfad existiert und ist lebendig
  verdrahtet: Modul `foundations` (`n: "00"`, `stage: "Prerequisite Sprint"`, 330 Minuten, 10 Konzepte,
  6 Labs), sechs Lesestellen im Code. Auf der Prerequisite-Achse ist keine Luecke zu finden.
- **Der neue Hebel: Lecture 12 ist mit 2 Konzepten / 3 Formeln / 4 Labs die duennste Lecture der App**,
  bei 22 Seiten Quellumfang. Anders als die uebrigen Trace-PDFs druckt sie **alle elf Abschnittskoerper**
  (die "nur ~3 Koerper"-Regel aus [[cs336-lecture-toc-from-traces]] greift hier nicht) und enthaelt
  **kein `assert` und keine Arithmetik**. Ihre eine rechenbare Stelle ist Zeile 121: "Smoother than
  downstream task accuracy (for fitting scaling laws)" - eine **qualitative Aussage ohne Zahl**, und
  zugleich die Begruendung fuer A3s Entscheidung, den Scaling-Law-Fit auf Loss statt auf Accuracy zu
  legen. Die App hat beide Haelften (`perplexity`, `accuracy-se`) und verbindet sie nicht. Gegen den
  Kettenkopf gegrept, alle **null** Treffer: `chance level`, `Zufallsniveau`, `Rateniveau`, `Ratestufe`,
  `emergen`, `smoother`, `discontinuous metric`.
- **Befund, der die Folie praezisiert statt sie zu wiederholen: die naheliegende Erklaerung ist falsch
  gewichtet.** Nicht die Stufigkeit von k/n bindet, sondern das Rauschen. Verhaeltnis von Rauschband zu
  Aufloesungsschritt ist 2*SE/(1/n) = **2*sqrt(n*p*(1-p))**; gleich waeren sie bei n* = 1/(4p(1-p)),
  also **1,3333** bei p = 0,25 und **2,7778** bei p = 0,10. Fuer jedes realistische n ist die Stufigkeit
  damit **nie** die bindende Schranke, und sie wird mit wachsendem n relativ unwichtiger. An L12s
  eigenen gedruckten Zahlen: MMLU 4 Antworten (Z. 156) bei n = 100 -> 8,660254; MMLU-Pro 10 Antworten
  bei n = 100 -> 6,000000; Humanity's Last Exam mit **2.500 Fragen** (Z. 173) bei p = 0,10 -> **exakt
  30**, denn 2*sqrt(2500*0,09) = 2*15.
- **Und die Umkehrung, die der Name "Emergenz" verdeckt:** Accuracy hat einen Boden, den kein Skalieren
  senkt. Unterhalb der Schwelle traegt sie null Information ueber Skalierung, waehrend der Loss
  weiterfaellt. Bei MMLU und n = 100 muss die wahre Accuracy erst ueber 0,25 + 2*0,043301 = **0,336603**
  steigen (**34,6410 %** relativ ueber dem Rateniveau), bevor ein Sweep-Punkt vom Raten unterscheidbar
  ist - der Sweep zeigt davor **Steigung exakt null** und danach einen scheinbaren Sprung. Dazu die
  Designentscheidung, die die Lecture nur halb begruendet: MMLU-Pros 4 -> 10 Antworten (Z. 156) wird mit
  Saettigung begruendet, senkt aber **auch** das Rauschen am Boden von 0,433013 auf 0,300000, Faktor
  **0,692820** (= 0,4*sqrt(3)). Gegenproben aus derselben Lecture: GPQA (Z. 166-168) gibt GPT-4 14
  Prozentpunkte ueber dem Raten, unterscheidbar erst ab **n >= 49**; die einzige Perplexity-Paarung
  (Z. 112, 1BW 51,3 -> 30,0) ist in Loss ein Schritt von **0,536493** Nats/Token.
- **`moe-capacity` zitiert L4 S. 34 - Verdacht aus v192 bestaetigt und belegt.** Das Wort "capacity"
  kommt im extrahierbaren Text **aller 48 Seiten** von Lecture 4 **null Mal** vor. Seite 34 gerendert und
  angesehen: Die Folie heisst "Fun side issue - stochasticity of MoE models"; `capacity_factor=1` und
  "Drop tokens that exceed expert capacity." stehen **ausschliesslich als Beschriftungen innerhalb der
  eingebetteten Grafik**. Die eigene Zeile der Folie ist der Batch-Level-Satz, also ist
  `moe_drop_ledger: "L4 S. 34"` **korrekt** und `moe_capacity: "L4 S. 34"` **ueberzogen**.
- **Status eines offenen Punkts korrigiert: der repo-weite `toFixed`-Sweep ist erledigt.** In
  `index.html` verbleiben genau **2** Vorkommen - ein Kommentar (Z. 6284) und `rcSame` (Z. 12961), ein
  Vergleich auf 12 Dezimalen, keine Anzeige; in `i18n-en.js` **0**. Der Punkt faellt aus der Liste.
- Weiter offen, Reihenfolge fuer den Lauf ab 11:00: (1) Formelkarte **`eval-metric-floor`** plus Lab mit
  Reglern fuer Antwortzahl, n und wahre Accuracy - groesster inhaltlicher Hebel und das einzige Lab, das
  die **Wahl** der Metrik statt ihrer Mechanik uebt; (2) das von v192 benannte **Lab zu
  `activation-parallel-floor`** (Karte liegt bereit, Lab fehlt - gegen alle 73 Labs geprueft); (3) das
  `moe-capacity`-Zitat. Die Zahlen aus diesem Lauf sind **gerechnet, aber nicht guard-geprueft** und
  muessen wie ueblich auf zwei Wegen nachgerechnet werden.
- Report: `tmp/deep-review-2026-12-05-claude.md`.
- Der Iteration Counter wurde erhoeht, da der Run ueber einen Scheduled Task startete.

## v192 - 2026-12-04 - der Boden, den kein Zukauf an GPUs senkt

- Status: abgeschlossen. Geplanter Lauf, Zaehler 71 -> 72. Der zugewiesene Worktree
  `exciting-khayyam-697f35` stand auf v136 (`781cdad`); gebaut auf dem Kettenkopf v191 (`4f32f62`,
  Branch `claude/deep-review-v191`) in einem neuen Worktree per `git worktree add -b` im Scratchpad,
  Branch `claude/deep-review-v192`. Ahnenpruefung ueber alle Spitzen von `refs/heads`: **keine**
  Spitze ausserhalb der Kette. Der v191-Worktree `wt191` ist clean, nichts Uncommittetes verloren.
- **Cache-Bump auf v168** (sw.js zweimal, index.html, README; README-Zaehlung 137 Formeln).
- **Zuerst die offene Stelle aus v191 geschlossen: der bestaetigende volle Lauf war rot, und zwar
  schon auf dem unveraenderten Kettenkopf.** Zur Sicherheit auf einer reinen Kopie von `4f32f62`
  nachgefahren (`git archive`): identische Meldung, exit 1. Zwei Ankerliterale des Render-Sweeps von
  `bon-kl-ledger` waren von der **Anzeige** abgeschrieben statt vom **Attribut**: `bklKey` schreibt
  `String(Math.round(v*1e6)/1e6)`, also sechs Dezimalen **ohne nachlaufende Null**, waehrend der Kasten
  `fixedNum(v,4)` anzeigt. `data-bkl-over="8.5587"` ist in Wahrheit `8.558714`, und
  `data-bkl-ratio="94.3010"` ist `94.300952` - letzteres war schon durch die nachlaufende Null
  unerreichbar, denn `String` druckt keine. Beide Literale korrigiert, der Grund im Code notiert. Die
  Fehlermeldung des Sweeps lautet „is missing from the render", was wie ein Zustand aussieht, den das
  Panel nicht erzeugen kann - der Zustand war in Ordnung, das Literal war vertippt.
- **Der neue Hebel: Lecture 7 Folien 40-45, der einzige Block des Decks, den die App zweimal
  versprach und nie rechnete.** `LECTURE_PAGES.l07` nennt „7-45", und das Concept
  `model-parallelism` heisst „Tensor-, Pipeline- & Sequenzparallelismus" und sagte ueber Sequence
  Parallelism nur, es shardet punktweise Operationen „um Aktivierungsspeicher zu sparen" - eine
  qualitative Aussage ohne Zahl, gestuetzt von genau **einer** Formel, und die war
  `pipeline-efficiency`. Gegen den Kettenkopf gegrept: `s·b·h` null Treffer, `Korthikanti` null,
  `sbh` null. Der erste Verdacht (L7 habe nur einen Seitenverweis) war falsch - `zero-stage-ceiling`
  deckt Folie 25 ab und zitiert sie als „Folie 25" statt „L7 S. 25"; die Treffermessung nach
  Lecture-Praefix ist kein Abdeckungsmass.
- **Befund, der die Folien praezisiert statt sie zu wiederholen: die absolute Ersparnis des Sequence
  Parallelism ist konfigurationsfrei, die der Rekomputation nicht - deshalb kreuzen sich die beiden
  Massnahmen.** A_TP(t) − A_TP+SP(t) = 10·s·b·h·(1 − 1/t) enthaelt **kein** a und **kein** s/d_head;
  was Folie 42 per Rekomputation spart, ist 5·a·s/(h·t) und waechst mit der Sequenz. Gleich sind sie
  bei s* = (10/5)·d_head·(t − 1) = 1.792 bei t = 8 und d_head = 128. **Ohne Dropout** heisst das
  Buch 32 + 2·a·s/h mit Boden 8 (die geteilten 24 bleiben 24), und s* wandert auf
  (8/2)·d_head·(t − 1) = 3.584. Die Sequenzlaenge des Kurses, A2s eigene 2.048, liegt **zwischen den
  beiden Schwellen** - also entscheidet eine Architekturentscheidung, die Folie 42 nicht nennt,
  welche der beiden Massnahmen der groessere Hebel ist. GPT-3 hat Dropout, A1s Modell nicht (das Wort
  kommt im Handout **null Mal** vor, und Lecture 3 Folie 50 fuehrt LLaMA, PaLM und T5 v1.1 mit 0).
- **Und die Umkehrung, die der Name verdeckt:** Sequence Parallelism hilft dort am wenigsten, wo die
  Sequenz am laengsten ist, weil der Posten, der mit der Sequenz waechst, derjenige ist, den Tensor
  Parallelism schon teilt. Das Verhaeltnis A_TP/A_TP+SP ist bei t = 8 gleich 1,6140 bei s = 2.048 und
  nur 1,1977 bei s = 8.192 - nach der Rekomputation dagegen 3,0588, und dort kommen s, h und a
  ueberhaupt nicht mehr vor. Drei Zahlen fuer eine Massnahme, weil sich der Nenner bewegt. Dazu der
  Boden als Rechnung statt als Faustregel: 43,4783 % des Postens bei t = 8, deshalb kauft eine
  Verdopplung auf t = 16 nur 28,2609 % statt 50,0000 %.
- Formelkarte `activation-parallel-floor` (DE/EN), Kategorie Parallelismus, kuratiert in Lecture 7
  (**angehaengt**, nicht vorangestellt - die Reihenfolge in `CONCEPTS[].formulas` ist tragend) und im
  Concept `model-parallelism`, dort als **zweite** Formel. **136 -> 137 Formeln.** Seitenverweis
  „L7 S. 40-45, 52 · L3 S. 43, 45, 50 · A2 S. 11-12"; `l03` als Quelle des Concepts nachgetragen.
  Die Konfiguration des Beispiels ist vollstaendig aus dem Kurs geholt: Lecture 3 Folie 43 gibt
  96 Koepfe, Kopfbreite 128 und d_model 12.288, Folie 45 das Verhaeltnis d_model/n_layer = 128 (also
  96 Schichten), A2 die Sequenzlaenge 2.048.
- **Die 34 steht auf keiner Folie, und die Karte sagt das.** Das Deck druckt nur die 10 und ihre
  Zerlegung 4 + 2 + 4 und nennt seine Quelle (Korthikanti et al. 2022, Folie 41). Der Guard leitet
  alle vier Koeffizienten aus einem **15-zeiligen Posten-Ledger** her, was eine Schicht aufhebt, und
  verankert das Ledger an genau den vier Zahlen, die die Folien drucken: 4 + 2 + 4 = 10 von Folie 43
  und die 5 von Folie 42. Erst daraus 34 = 4 (LayerNorms) + 11 (Attention) + 19 (MLP) und 24 = 8 + 16.
- Guard-Block `card activation parallel floor` (147 -> 148 Bloecke, **10.648 Pruefungen**): ueber 504
  Konfigurationen in **exakter Bruchrechnung** (BigInt-Zaehler und -Nenner, also **keine Toleranz zu
  begruenden**) - A_TP+SP ist exakt A_1/t, A_TP erreicht den Boden nie, die Ersparnis ist exakt
  10(1 − 1/t); das Verhaeltnis **faellt** mit s und **steigt** mit t; die Schwelle s* mit
  Vorzeichenprobe auf **beiden** Seiten an jeder Einstellung; beide Ledger ranken die zwei Massnahmen
  bei s = 2.048 **verschieden**. Dazu jede gedruckte Zahl in Reihenfolge in beiden Sprachen, mit
  festgeschriebener Fundstellenzahl, wo eine zweimal steht, und mit **Verbot der Schreibweise der
  anderen Sprache** - 25.165.824 steht auch in `adamw-peak-memory` und 8,75 in den muP-Exponenten,
  deshalb zaehlt die Pruefung nur innerhalb der Karte.
- **Mutationstest:** 79 Mutationen, **76 gefangen, 0 entkommen, 0 inert**, 3 gruene Kontrollen,
  Kontrolle vor und nach dem Lauf gruen; an einer Kopie gefahren, Schlankfassung nach jeder Mutation
  neu gebaut, Fang nur bei `^Error: card activation parallel floor:`. Darunter alle 15 Ledger-Zeilen
  einzeln (Koeffizient, Punktweise-Flagge, Blockzuordnung, Dropout-Flagge) und **acht Mutationen am
  Guard selbst** (die vier von den Folien abgeschriebenen Zahlen, beide Rechenwege, die
  Kreuzungsformel ohne ihr (t − 1), die invertierte Bruchvergleichsfunktion, beide Sprachen deutsch
  formatiert, das auf eine Sequenzlaenge geschrumpfte Gitter) - die Gegenprobe ist also selbst
  geprueft. Ein erster Anlauf meldete 17 Mutationen als mehrdeutig statt als gefangen: die
  Suchstrings waren im File nicht eindeutig, und eine mehrdeutige Mutation ist **keine** bestandene.
  Praezisiert und nachgefahren.
- **Drei weitere vorbestehende Suite-Defekte, alle von derselben Bauart, und alle erst sichtbar,
  nachdem der Anker-Fehler vorne weg war** (Lehre: ein Fehler in Block 32 verdeckt alles ab 33).
  (1) `card depth residual scaling` baute `new RegExp(\`s:\\s*${declared[0]}...\`)` mit
  **unmaskiertem Punkt**, also „beliebiges Zeichen": `s: 1.4` traf damit die drei Ziffern von
  „s: 114/8" in der neuen Karte und meldete eine zweite Deklaration von MiniCPMs 1,4. Punkt
  maskiert. (2) Vier Quelltext-Slices endeten an einem Marker, der **damals** der naechste war:
  `speculative-sampling` -> `lsh-bands` umspannte seit v185 fuenf spaeter gebaute Labs (410 statt 46
  `tr()`-Literale), ebenso `mla-cache`, `moe-batch-drop` und `bon-difficulty-filter`. Jeder Block
  beurteilte damit die Uebersetzungen fremder Labs nach **seiner eigenen** Regel - hier: gleiche
  Zahlen in gleicher **Reihenfolge** -, und genau daran fiel ein korrekter v191-Satz („schon bei
  n = 64 nicht mehr von 100 % zu unterscheiden" gegen „indistinguishable from 100 % at n = 64").
  Alle vier Slices enden jetzt am Marker des Labs, das wirklich folgt, und jeder Block prueft
  zusaetzlich, dass er nicht wieder darueber hinausreicht. (3) Dieselbe Bauart im Panel-Slice von
  `card bon dead group`: v191 schob seinen Panel-Zweig zwischen `bon-difficulty-filter` und
  `moe-batch-drop`, der Slice wuchs von 31 auf 62 `localizedUi`-Strings, und der Block meldete einen
  deutschen Textknoten des **anderen** Panels. **Lehre, die in die Memory gehoert: ein Slice von
  „meinem Marker" bis „dem naechsten Marker" ist eine Wette darauf, dass niemand dazwischen baut -
  und in diesem Repo baut jede Version dazwischen.**
- **Kein Browsertest** (geplanter Lauf); die Karte hat kein Lab. Ersatz: `accordion route` rendert
  jede Karte in beiden Sprachen (jetzt 424 Akkordeon-Instanzen, 137 Tafelwerk-Seiten), und
  `formula field fallthrough`, `card numerals`, `card comma lists` und `english numerals` pruefen
  die englische Karte und ihre Zahlformate. `card numerals` hat dabei selbst gefangen, dass „T5
  v1.1" in der deutschen Prosa als Dezimalpunkt gelesen wird - die Modellnamen stehen jetzt ohne
  Versionsnummer da, in beiden Sprachen.
- **Volle Suite gruen: 148 OK-Zeilen, exit 0, 8:41 min** - der erste gruene volle Lauf seit v188.
- Weiter offen: ein **Lab** zu dieser Karte (die drei Zeilen mit Reglern fuer t, s, Dropout und
  Rekomputation waeren der naechste Hebel); `moe-capacity` zitiert L4 S. 34 fuer eine Gleichung, die
  dort nur als Grafikbeschriftung steht; der repo-weite `toFixed`-Hebel aus
  [[cs336-german-decimal-sweep]].
- Der Iteration Counter wurde erhoeht, da der Run ueber einen Scheduled Task startete.

## v191 - 2026-12-03 - zwei Rewardstufen lassen Best-of-n nichts mehr zu verbessern

- Status: abgeschlossen. Geplanter Lauf, Zaehler 70 -> 71. Der zugewiesene Worktree
  `upbeat-swirles-e3a345` stand auf v136 (`781cdad`); gebaut auf dem Kettenkopf v190 (`601e08c`,
  Branch `claude/quirky-mclaren-77cc05`) in einem neuen Worktree per `git worktree add -b` im
  Scratchpad, Branch `claude/deep-review-v191`. Ahnenpruefung ueber `refs/heads` und
  `refs/remotes`: **keine** Spitze ausserhalb der Kette - `origin/main` (`dce0496`) ist seit dem
  v136-Merge Vorfahre. Haupt-Checkout seit dem 29. Juli auf `1461c41` mit uncommitteter
  Codex-Arbeit, nur per `git status` angesehen und nicht angefasst.
- **Der Hebel, den v190 selbst notiert hat, umgesetzt: das Lab zu `bon-kl-budget`.** Die Karte
  druckte drei Zahlen fuer n = 1024 und nannte die eigentliche Frage nur als Fallstrick. Vor dem
  Bauen nachgemessen statt geglaubt: die anderen notierten Hebel (L11 S. 48, Lingle Tab. 7) sind
  abgedeckt - `RMSNorm-Gain` hat 33 Treffer im Markup, Lingle Tab. 6 und 7 werden beide zitiert.
  Offen war allein das Lab.
- **Befund, der die Karte praezisiert statt sie zu wiederholen: wovon haengt die Ausnutzung ab?**
  Nicht von n, sondern von der **Form** des Rewards. Bei einem **binaeren Verifier** - dem Fall von
  Lecture 16 und A5 - ist Best-of-n nicht nahe an der Optimalpolicy von S. 56, sondern **exakt
  dieselbe Verteilung**: ein zweistufiger Reward hat nur eine Kennzahl zu verschieben, die
  Trefferrate, und der Tilt `pi_ref*exp(r/beta)` verschiebt genau die und laesst die Verhaeltnisse
  innerhalb beider Klassen unberuehrt. Zu jedem n gehoert ein beta mit e^(1/beta) =
  q(1-p)/((1-q)p); bei p = 0,5 ist das exakt 2^n - 1. Die Ausnutzung ist dort bei **jedem** p und
  **jedem** n genau 100 %, nicht fast. Die 5,6990 Prozentpunkte des stetigen Falls sind damit keine
  Aussage ueber Best-of-n.
- **Die Gegenrichtung gemessen, nicht behauptet:** auf einer gleichverteilten Leiter mit L Stufen
  (Rewards 0 .. L-1, Gewinn ueber dem Referenzmittel) ist die Ausnutzung bei L = 2 exakt 1 und bei
  jedem L > 2 echt darunter - bei L = 16 und n = 2 sind es 94,9672 %. Sie ist schon bei n = 64 nicht
  mehr von 100 % zu unterscheiden, weil die Leiter nach oben beschraenkt ist; der stetige
  normalverteilte Fall ist es nicht und liegt bei n = 4096 noch 5,2179 Prozentpunkte darunter
  (90,7749 % bei n = 2 bis 94,7821 % bei n = 4096). Die Zahl der Stufen ist der Regler, die
  Beschraenktheit der Flanke die Geschwindigkeit.
- **Zwei eigene Ueberclaims gefunden und korrigiert, beide in der Prosa der Kaesten.** (1) Die erste
  Fassung sagte, Best-of-n erreiche die Grenze „nie". Falsch: E[max von n] ~ sqrt(2 ln n) und
  sqrt(2 KL) = sqrt(2 ln n - 2 + 2/n) teilen ihren fuehrenden Term, die Ausnutzung laeuft gegen eins,
  nur sehr langsam. Der Satz wurde eine Aussage ueber die **Rate**: bei jeder angebotenen Breite
  unter eins, Vierfachschritt 1024 -> 4096 bringt 0,4811 Prozentpunkte, der naechste nur 0,4012.
  (2) Die erste Korrektur nannte „97,5371 % bei n ~ 10^12" - auch die musste raus, weil der Guard
  meldete, dass die beiden Integrationswege bei n = 2^40 um 2,5 Prozentpunkte auseinanderliegen
  (97,54 gegen 99,99); bis n = 10^6 stimmen sie auf acht Stellen, deshalb ist 16.384 belastbar und
  der Block prueft diese Uebereinstimmung jetzt statt sie zu unterstellen. **Eine Zahl, die zwei
  Wege verschieden ausrechnen, darf nicht gedruckt werden, auch wenn beide plausibel aussehen.**
- **Und der zweite Preis:** fuer denselben Gewinn braucht der Tilt bei n = 1024 nur Gewinn²/2 =
  5,275530 statt 5,932448 Nats, also **11,0733 % weniger Budget** - und eine Generierung statt
  1024. Im Verifier-Fall faellt die erste Haelfte weg und nur die zweite bleibt: GRPO kauft dort
  nicht Reward je Nat, sondern den Zeitpunkt der Zahlung.
- **Fund beim Bauen, in der Arithmetik statt im Modell.** Die erste Fassung rechnete die Odds als
  Verhaeltnis und meldete bei p = 0,5 und n >= 1024 einen **entarteten** Tilt. Das war ein
  Gleitkomma-Artefakt: die Fehlwahrscheinlichkeit 5,56e-309 ist darstellbar, ihr Kehrwert nicht, und
  das Verhaeltnis lief auf `Infinity`. In Logs gerechnet (ln((1-p)^n) = n*ln(1-p)) ist beta an
  **jeder** Einstellung endlich und positiv - bei p = 0,5 und n = 4096 ganz gewoehnliche 0,000352.
  Der entartete Zweig ist geloescht; wo e^(1/beta) den Double-Bereich verlaesst, druckt das Lab die
  Potenz von e statt des Wortes „unbeschraenkt". Der Guard verlangt jetzt die **staerkere** Aussage
  (endliches positives beta ueberall), die vorher falsch war, und verbietet den alten Zweig.
- Lab `bon-kl-ledger` (Modul `alignment`, drei Ansichten: Budget, was es kauft, die Grenze), DE/EN,
  mit Transfer-Kurzcheck und Antwortschluessel. **72 -> 73 Labs.** Kuratiert in Lecture 15 und im
  Alignment-Modul (Stage A5) - dieselbe Verdrahtung, die `bon-difficulty-filter` hat; die
  `missions`-Listen fuehren keine Labs. Der erste Entwurf des Guards verlangte einen Eintrag in
  `ASSIGNMENTS`, und das war die falsche Konstante: `alignment` ist eine **Modul**-ID, die
  Assignments heissen a1 bis a5.
- Guard-Block `lab bon kl ledger` (146 -> 147 Bloecke, **983 Pruefungen**): die Kartenformel gegen
  die Beta(n,1)-Erwartung, die sie abkuerzt; E[max] gegen die geschlossenen Formen n = 2..5 und
  gegen ein zweites (Tail-)Integral; der K-Atom-KL gegen eine **exakte BigInt-Zaehlung aller K^n
  Zugtupel**, deren Rangzaehlung selbst fuer K <= 4 brute-force geprueft ist; die Trefferrate gegen
  eine Aufzaehlung aller 2^n Zugfolgen (in BigInt, weil die Float-Summe bei p = 0,3 und n = 6 1,1e-15
  daneben lag - mehr als die geschlossene Form selbst); die Identitaet **vorwaerts** ueber den Tilt
  statt ueber die Umkehrung, sonst waere sie zirkulaer; die Leiter mit der Forderung, dass der
  bisektierte Tilt das gematchte Budget wirklich traegt und dass sein KL in theta monoton ist.
  Decken werden als **erreicht** verlangt, nicht nur als respektiert. Jede Toleranz mindestens
  50-fach ueber ihrem gemessenen Abstand - der Block misst das selbst und faellt sonst; eine erste
  Fassung war bei `routes` nur 9-fach.
- **Beide Zahl-Locales gerendert**, nach dem Muster von `dhDeApi`: `renderApi` verdrahtet `en-US`
  fest, also sieht ein darauf gebauter Guard den deutschen Render nie - und Deutsch schreibt
  0,040656, wo Englisch 0.040656 schreibt. Der Block baut einen zweiten Kontext mit getauschtem
  Locale-Stub und verlangt, dass die beiden Renders **verschieden** sind, sonst waere „beide
  Locales" ein zweimal gezaehlter Render. Nebenbefund dabei: `data-`Anker aus `fixedNum` sind
  locale-abhaengig (1024 -> „1.024" im Deutschen); die sieben ganzzahligen Anker des Labs sind
  jetzt locale-frei.
- Registriert in `renderLabs` mit `controls`, also haelt der Render-Sweep die Regel aus
  [[cs336-mutation-test-blind-spots]]: Das Rewardmodell gehoert nur zur Budget-Ansicht, K nur zum
  Atom-Modell, p nur dorthin, wo ein Verifier gerechnet wird - und was nichts bewegt, wird
  ausgeblendet. 416 statt 1.800 Zustaende, weil jeder abhaengige Regler ausserhalb seiner Ansicht
  zwei Werte anbietet.
- **Mutationstest:** 40 Mutationen, **40 gefangen, 0 entkommen, 0 inert**, drei gruene Kontrollen,
  Kontrolle vor und nach dem Lauf gruen; an einer Kopie gefahren, Schlankfassung nach jeder Mutation
  neu gebaut. Sechs der Mutationen treffen den Guard selbst (geschlossene Form, exakte Rangzaehlung,
  Nenner der Zugfolgen, vorwaerts gebauter Tilt, beide Render-Kontexte auf Englisch, die
  Toleranz-Selbstpruefung) - die Gegenprobe ist also selbst geprueft.
- **Volle Suite:** Der Lauf vor der Anker-Korrektur lief 4:19 min und meldete genau einen Fehler, den
  die Korrektur behebt (`JSON.stringify` ist einfuegereihenfolge-sensitiv, die Ankerliterale des
  Render-Sweeps muessen die Schluesselreihenfolge von `options` haben). Die Schlankfassung ist danach
  mit 983 Pruefungen gruen, `node --check` sauber. **Ein bestaetigender voller Lauf steht noch aus.**
- Cache-Bump auf **v167** (sw.js zweimal, index.html, README; README-Zaehlung 73 Labs).
- Der Iteration Counter wurde erhoeht, da der Run ueber einen Scheduled Task startete.

## v190 - 2026-12-03 - Best-of-1024 als Policy: was Lecture 15 S. 54 in KL kostet

- Status: abgeschlossen, im selben geplanten Lauf wie der Abschluss von v189 (Zaehler dort mitgezaehlt).
  Gebaut im zugewiesenen Worktree `quirky-mclaren-77cc05` nach `git merge --ff-only` auf v189; der
  Kettenkopf heisst danach `claude/quirky-mclaren-77cc05`.
- **Befund: Lecture 15 S. 54 nennt Best-of-n als Policy und rechnet sie nie.** Unter „Some reasonable stuff
  people thought about" steht „Train a reward model, get 1024 LM outputs, take the best one." S. 56 gibt die
  geschlossene Optimalpolicy von max E[r] − β·KL, S. 63–64 warnen vor Overoptimization. Die App hatte das
  Ziel (`rlhf-objective`), die KL-Karte und die DPO-Herleitung, nannte Overoptimization aber nur als
  Selbstcheck-Frage („Woran wuerdest du Reward Overoptimization … erkennen?") - qualitative Aussage ohne
  Zahl. `1024 LM`, `ln n − (n−1)/n`, KL eines Best-of-n: null Treffer.
- **Was die Karte rechnet.** KL(π_BoN ‖ π_ref) ≤ ln n − (n − 1)/n, bei n = 1024 also 5,932448 Nats; der
  Gewinn bei normalverteiltem Reward ist σ·E[max von n Standardnormalen] = 3,2482·σ; die beste Policy mit
  derselben KL - der Tilt π_ref·exp(r/β) von S. 56 - holt σ·√(2·KL) = 3,4445·σ. Best-of-1024 erreicht
  also **94,30 %** der Grenze (90,77 % bei n = 2, steigend). Jede Vervierfachung von n kostet nur
  ln 4 − 3/(4n) Nats (1,3856 bei n = 1024), aber viermal so viel Inferenz bei jeder Anfrage: Best-of-n ist
  die ehrliche Baseline eines RLHF-Laufs und selten das Produkt.
- **Fund beim Bauen der Gegenprobe: mein eigener erster Satz war falsch.** Der Entwurf sagte, die Formel sei
  „exakt, wenn verschiedene Antworten verschiedene Rewards haben". Fuer endlich viele Antworten stimmt das
  nicht: bei K gleich wahrscheinlichen Antworten mit verschiedenen Rewards liegt der KL bei jedem K
  darunter (n = K = 1024: 0,0407 Nats) und naehert sich der Formel erst im Grenzfall. Die Formel ist der
  stetige Grenzwert, keine Eigenschaft verschiedener Rewards. Bei einem binaeren Verifier ist sie eine
  schlechte Schranke: dort ist der KL hoechstens ln(1/p), bei p = 0,5 und n = 1024 also 0,6931 statt 5,9324.
  Karte (Zeile, Lesart, Beispiel, Fallstrick) und `expr` (jetzt ≤) entsprechend geaendert.
- Formelkarte `bon-kl-budget` (DE/EN), Lecture 15 direkt hinter `dpo`, im Konzept `rlhf`, Seitenverweis
  „L15 S. 54, 56, 63–64". 135 -> 136 Formeln. Der erste Platz - zwischen `rlhf-objective` und
  `dpo-derivation`, nach Folienreihenfolge 54 vor 56 - brach die Pruefung `card dpo derivation`, die die
  Kette Ziel -> Herleitung -> DPO-Loss geschlossen haelt. Das war die richtige Ablehnung: die Karte braucht
  den Tilt von S. 56, den erst `dpo-derivation` einfuehrt, und hinter `dpo` steht sie dort, wo die Lecture
  mit S. 63–64 (Overoptimization) weitergeht. Dazu fand die Suite eine deutsche Alias-Liste
  („ueberoptimierung") ohne englisches Gegenstueck - jetzt mit eigenem englischen `aliases`.
- Guard-Block `card bon kl budget` (145 -> 146 Bloecke, 275 Pruefungen): KL-Formel gegen den
  Erwartungswert, den sie abkuerzt; E[max] auf zwei Wegen, verankert an den geschlossenen Formen fuer
  n = 2 … 5; der Tilt numerisch integriert (Mittel 1/β, KL 1/(2β²)); der binaere KL gegen eine Aufzaehlung
  aller Ziehungsfolgen; die K-Atome als Grenzwertnachweis; jede Toleranz mindestens 50-fach ueber ihrem
  gemessenen Abstand; jede gedruckte Zahl in Reihenfolge in beiden Sprachen.
- **Mutationstest:** 41 Mutationen, **37 vom neuen Block gefangen, 0 entkommen**, 1 von einer vorhandenen
  Pruefung gefangen (abgeloester deutscher Antwortschluessel - `explanation is too shallow`), 3 gruene
  Kontrollen, Kontrolle vor und nach gruen; einmal an einer Kopie, dann unveraendert im echten Worktree.
  Darunter sechs Mutationen am Guard selbst (geschlossene Form, Tilt, KL-Formel, Toleranz ohne Messung,
  getippter Foliensatz, Knick der Tail-Route) - die Gegenprobe ist also selbst geprueft.
- **Kein Browsertest** (geplanter Lauf); die Karte hat kein Lab, der eingebaute Render-Sweep und
  `formula field fallthrough` pruefen die englische Karte.
- Cache-Bump auf **v166** (sw.js zweimal, index.html, README; README-Zaehlungen 136 Formeln, 72 Labs).
- Volle Suite gruen: **146 OK-Zeilen, exit 0**, 7:57 min. Commits: `283f531` (feat), danach der Bericht;
  Branch `claude/quirky-mclaren-77cc05` auf v189 (`8566b01`).
- Der Iteration Counter wurde nicht erneut erhoeht: v190 entstand im selben geplanten Lauf, der bei v189 gezaehlt ist.

## v189 - 2026-12-01/03 - Die zwei Achten: Best-of-8-Filter gegen Gruppe von 8

- Status: abgeschlossen in drei geplanten Laeufen, Zaehler 67 -> 68 (01.12.), 68 -> 69 (02.12.) und 69 -> 70
  (03.12.); ein vierter Lauf (02.12., 07:14, Worktree `festive-newton-76e4d4`) hinterliess weder Dateien noch
  Commits und ist nicht gezaehlt, weil nichts belegt, was er tat.
  **Lauf 1 (01.12.)** baute auf dem Kettenkopf v188 (`e2ba065`) in einem Scratchpad-Worktree (`wt189`,
  Branch `claude/deep-review-v189`; der zugewiesene Worktree `jolly-thompson-2a0912` stand auf v136) und
  endete mitten im Mutationstest ohne Commit. **Lauf 2 (02.12.)** fand ihn ueber das bekannte Signal - neue
  Versionsnummer auf alter SHA -, sah drei `.mutbak`-Sicherungen inhaltsgleich mit den Arbeitsdateien (also
  kein mutierter Stand), mtimes seit 24 h ruhend, und schloss ihn an Ort und Stelle ab. Ahnenpruefung ueber
  `refs/heads` und `refs/remotes`: keine Spitze ausserhalb von v188. Der Haupt-Checkout traegt weiter
  uncommittete Codex-Arbeit (mtimes Oktober) und wurde nicht angefasst. **Auch Lauf 2 committete nicht:** er
  endete nach dem zweiten Mutationstest mit einem Report-Entwurf voller Platzhalter (`MUTRESULT`, `SUITE`) in
  seinem Scratchpad, und ohne diesen `activity.md`-Eintrag schlug die volle Suite an `cache version` fehl
  (sw.js nannte v165, `activity.md` kein `Cache-Bump auf v165`) - die Suite konnte also nie gruen werden,
  solange die Doku fehlte. **Lauf 3 (03.12.)** uebernahm beide Entwuerfe, trug den Eintrag ein, fuhr die
  volle Suite im fremden Worktree und committete dort, wie bei v177.
- **Befund: Lecture 16 nennt Best-of-n-Schwierigkeitsfilterung dreimal und rechnet sie nie.** S. 52 fuehrt
  „Dataset construction (difficulty filtering)" als einen von drei „Key steps" von Kimis Long-CoT-Strategie,
  S. 53 gibt die Regel wortwoertlich („Select only examples that models fail on best-of-8"), S. 63 wiederholt
  sie fuer Qwen 3 („Filtering for difficulty (by best-of-n, like kimi)", danach „RL with GRPO on only 3995
  examples"); Seitenzahlen gegen `pdftotext` nachgeprueft. In der App: `best-of` null Treffer,
  `Schwierigkeitsfilter`/`difficulty filter` null Treffer. Das Konzept `rlvr-systems` nannte die Kimi- und
  Qwen-Rezepte nur als „konfundierte Fallstudien" - qualitative Aussage ohne Rechnung.
- **Die Bruecke, die der Kurs nicht schlaegt: A5s optionales Log ist die Gradientendiagnose.** A5 §6.4 faehrt
  GRPO mit `group_size = 8` und bietet „pass@k for k between 1 and group_size" als Nice-to-have an. Bei k = G
  ist 1 − pass@G **exakt** der Anteil der Prompts, deren Gruppe lauter gleiche Rewards hat und keinen
  Gradienten traegt - und nur eine **untere** Schranke, weil kein pass@k die vollstaendig geloesten Gruppen
  melden kann.
- **Zwei verschiedene Achten.** Filterbreite n und Gruppengroesse G sind unabhaengig; im Lab zwei Regler.
- **Was der Filter tut:** gleichverteilter Prior, Keep-Rate 1/9, Posterior Beta(1; 9), stille Gruppen
  22,2222 % -> 52,9453 % (Faktor 2,3825), Signalband um p = 0,5 von 40 % auf 4,0334 %. Richtung in allen 60
  Kombinationen, Hoehe eine Aussage ueber den Prior. **Warum er trotzdem richtig sein kann:** mit
  p′ = p + s·(1 − p) dreht das Urteil bei s* = 0,137078; bei s = 0,4 steht es 1,2162 % gegen 18,7003 %.
  Die Gruppengroesse ist der teure Hebel (harmonisch, 9/(G + 9) von unten; bei G = 64 vier Prompts).
- Formelkarte `bon-dead-group` (DE/EN), Lecture 16 hinter `rollout-cost-split`, im Konzept `rlvr-systems`.
  134 -> 135 Formeln. Lab `bon-difficulty-filter` (Modul `rlvr`, drei Ansichten). 71 -> 72 Labs.
  Angeschlossen statt wiederholt: `rlvr-system-transfer` rechnet p⁸ + (1−p)⁸ fuer ein eingestelltes p.
- Guard-Block `card bon dead group` (144 -> 145 Bloecke, 2.788 Pruefungen): jeder Float jedes erreichbaren
  Zustands gegen exakte BigInt-Brueche; der erste Entwurf des verschobenen Moments alternierte und lieferte
  4,66 als Wahrscheinlichkeit bei G = 64, deshalb zusaetzlich jede Groesse gegen ihr Bild [0,1].
- **Abschluss am 02.12.: der Harness war kaputt.** Nach einer Guard-Mutation stellte `restore()` die Datei
  wieder her, baute die Schlankfassung aber nicht neu; die zwei HTML-Kontrollen hinter den Guard-Mutationen
  liefen gegen den mutierten Guard und meldeten „gefangen" - mit der Meldung der Vormutation
  (`9/(G + 9) is 0.75`). Dazu drei mehrdeutige Muster (Konzept/Lecture-Liste, dreifaches Kimi-Zitat,
  typografische Anfuehrungszeichen im Englischen). Repariert: Neubau nach jedem `restore()`, Zitat-Mutationen
  ersetzen alle Vorkommen.
- **Acht entkommene Mutationen, fuenf echte Luecken:** Standardfehler, Boden 2·0,5^G und Faktorspanne hatten
  keinen Render-Anker (jetzt aus exakten Bruechen an allen 15 bzw. 20 erreichbaren Zustaenden, die Spanne
  zusaetzlich > 1, weil der Kasten „hebt" sagt); die Hebel-Sprossen waren nicht an die Transferantwort
  gebunden, die G = 8, 16 und 64 zitiert (`BON_QUOTED_G`); und ein Prior Beta(2; 3) unter dem Label
  Beta(2; 2) ging durch, weil die Symmetrie-Pruefung nur „es gibt einen symmetrischen Prior" verlangte
  (jetzt muss jedes Label DE/EN seine Parameter tragen). **Drei inert:** zwei durch toten Code in
  `bonPassKs` (die Rueckfallzeile war unerreichbar, weil jedes G 256 teilt und Zweierpotenz ist) - geloescht,
  der Guard verlangt jetzt die Leiter 1, 2, 4 … G und rendert jede pass@k-Zeile gegen exakte Brueche; eine
  beweisbar (`gap(0) <= 0` gegen `< 0`: der Guard verlangt gap(0) > 0 ueberall, exaktes Minimum 0,0015547
  bei mittellastig, n = 2, G = 64). Dazu gemessen statt behauptet: der Satz der Transferantwort, der
  Standardfehler wachse von G = 8 auf 64 (gefilterter Satz 0,0882 -> 0,1644).
- **Mutationstest (Lauf 2, zweiter Durchgang):** 64 Mutationen, **60 gefangen, 0 echte Luecke entkommen**,
  1 beweisbar inert (`gap(0) <= 0` gegen `< 0` - der Guard verlangt gap(0) > 0 in allen 60 Zustaenden, das
  exakte Minimum ist 0,0015547), 3 gruene Kontrollen, Kontrolle vor und nach gruen.
- **Kein Browsertest** (geplanter Lauf). Ersatz aus Lauf 1: headless Renders aller Zustaende in DE und EN.
- Cache-Bump auf **v165** (sw.js zweimal, index.html, README; README-Zaehlungen 135 Formeln, 72 Labs).
- **Was die volle Suite in Lauf 3 noch fand - zwei Luecken, die hinter dem Doku-Fehler lagen.** Lauf 2 sah
  die Suite nur bis `cache version` laufen. Dahinter standen zwei echte Fehler: (1) `accordion route` - der
  Quellkommentar ueber dem Akkordeon-Ausgang nannte noch 134 Detailseiten, 415 Instanzen (134/130/151) und
  420; die Daten sagen jetzt 135, 418 (135/131/152) und 423. (2) `formula field fallthrough` - die Karte
  `bon-dead-group` hatte **keine englische `expr`**, also stand auf der englischen Karte „P(alle G falsch)
  … P(Gruppe ohne Signal) … Filter behaelt mit"; dasselbe galt fuer `latex` („Copy LaTeX"). Beide
  englischen Felder nachgetragen. Lehre: ein Doku-Fehler vorne in der Suite verdeckt Inhaltsfehler
  hinten - „scheitert nur an der Doku" war eine Vermutung ueber alle folgenden Bloecke, und sie war falsch.
- Volle Suite gruen (Lauf 3): **145 OK-Zeilen, exit 0**, 7:58 min. Render-Sweep 1.798 Renders ueber 72 von 72
  Labs. Commits `a7e2106` (feat) und `8566b01` (Bericht) im Worktree `wt189`, Branch `claude/deep-review-v189`.
- Der Iteration Counter wurde erhoeht, da alle drei gezaehlten Laeufe ueber einen Scheduled Task starteten.

## v188 - 2026-11-30 - Token Dropping: der Batch entscheidet, nicht deine Sequenz

- Status: abgeschlossen, geplanter Lauf, Zaehler 66 -> 67. Der zugewiesene Worktree `happy-lalande-d71ab1`
  stand auf v136 (`781cdad`); gebaut auf dem Kettenkopf v187 (`ae56d20`, Branch `claude/deep-review-v187`)
  in einem neuen Worktree per `git worktree add -b` in den Scratchpad. Ahnenpruefung ueber alle Spitzen in
  `refs/heads`: keine ausserhalb der Kette. Der Worktree des Kettenkopfs war sauber und seit dem
  29. November unberuehrt, also keine laufende Session.
- **Befund: die Folie war zitiert, ihr Satz war nie gelesen.** L4 S. 34 ist die einzige Folie des Kurses,
  die sagt, was eine Routinggruppe beim Serving ist, und sie sagt es in echtem PDF-Text: „Token dropping
  from routing happens at a batch level - this means that other people's queries can drop your token!"
  Die Plattform zitierte genau diese Folie bereits (`formulaRefs.moe_capacity` = „L4 S. 34") und hatte nur
  ihr **Bild** uebernommen, die Capacity-Formel. Der Satz stand nirgends; Suche nach `Batch-Ebene`,
  `batch level`, `Batchzusammensetzung`, `fremde Tokens`: null Treffer. Das bestehende Lab `moe-routing`
  rechnet Capacity und Overflow durch, aber bei festem T = 8 - ausgerechnet in der Dimension, in der die
  Batchabhaengigkeit nicht existiert (dieselbe Falle wie v125s Leerlauf-Parameter).
- Nebenbefund, nicht repariert: `pdftotext` findet im ganzen L4-PDF **kein** Vorkommen von „capacity";
  `expert_capacity` und `capacity_factor=1` stehen nur in der eingebetteten Grafik. Die Karte
  `moe-capacity` zitiert also fuer ihre Gleichung eine Folie, die diese Gleichung nie schreibt.
- Formelkarte `moe-drop-ledger` (DE/EN), D = Σ_e max(0, L_e − C), in L4 direkt hinter `moe-capacity` und
  im Konzept `moe-routing-capacity` an derselben Stelle. 133 -> 134 Formeln.
- Neues Lab `moe-batch-drop` mit drei Ansichten: die sechs Tokens der Folie als Ledger (C = 2, Lasten
  1/2/3, „over" faellt heraus, waehrend bei Expert 0 ein Slot leer bleibt und E·C = 6 exakt T·k = 6 ist);
  dein Token unter Fremden (bei 3 fremden Tokens und c_f = 1 verlierst du 0 oder 2 deiner sechs, je nach
  Platz im Batch - gleiche Gewichte, gleiche Eingabe); und die Risiko-Leiter (σ/μ = √((E−1)/T) exakt, der
  Overflow-Erwartungswert in geschlossener Form, Drop-Rate faellt bei festem c_f von 18,2681 % auf
  1,6489 %, Faktor 11,0786, waehrend z exakt 0 bleibt). 70 -> 71 Labs.
- **Die Grenze des Modells steht so hart im Lab wie sein Ergebnis:** unter Unabhaengigkeit waeren Drops bei
  grossem Batch ausgeschlossen und die Folie haette kein Thema; echtes Routing ist korreliert, die Tabelle
  ist eine untere Schranke, und die Warnung der Folie ist eine Aussage ueber Korrelation statt ueber
  Schwankung. Der Guard verlangt alle drei Teile in beiden Sprachen.
- Guard-Block `card moe drop ledger` (143 -> 144 Bloecke, 303 Pruefungen): Drop-Zahl auf zwei Wegen ohne
  gemeinsame Zeile, der Antwortschluessel durch Enumeration aller 3⁶ = 729 Routings in beiden Richtungen
  bewiesen (90 balanciert), σ/μ gegen die aus der pmf summierten Momente statt gegen die geschlossene
  Form, und der Overflow zusaetzlich gegen die Identitaet E[max(0,L−μ)] = ½E|L−μ|.
- **Namenskollision, von der vollen Suite gefunden:** das Praefix `mbd` gehoerte schon
  `microbatch-denominator`, samt eigenem `mbdStageMarkup`. `sliceDeclaration` zog die fremde Funktion
  (`ReferenceError: mbdRead is not defined`), und dieselbe Kollision hatte vorher einen scheinbar fremden
  Fehler erzeugt, den ich fast fuer vorbestehend gehalten haette. Namensraum jetzt `bdr`.
- **Ein Regler, den der Sweep nicht sehen kann:** `lab prose anchors` probiert an einem `type="range"` nur
  `min`, `max` und `Math.round((min+max)/2)`; bei 0,5 bis 2 sind das 0,5, 1 und 2, denn Math.round(1,25)=1.
  Ausgerechnet c_f = 1,25, der von der Prosa zitierte Wert, war unerreichbar. Selects werden vollstaendig
  durchgezaehlt, also ist der Capacity Factor jetzt ein Select.
- **Die Tabelle widersprach ihrem eigenen Kasten** - gefunden erst beim Lesen des gerenderten Texts, von
  keinem Zahlen-Guard: Auf der ersten Leiter [8,16,64,256,1024,4096] *steigt* die Drop-Rate bei c_f = 1,25
  von T = 8 (7,9914 %) auf T = 16 (9,1540 %), weil ⌈1,25·8/8⌉ = 2 statt 1,25 den Abstand vervierfacht.
  Nachgemessen: bei 4 von 7 Capacity Factors nicht monoton. Neue Sprossen sind Vielfache von 32, damit ist
  c_f·T/E bei jedem angebotenen c_f ganzzahlig, das ⌈·⌉ rundet nie und die Rate faellt ueberall monoton.
  Der Guard prueft jetzt beide Haelften bei jedem c_f.
- Weitere Funde an eigener Arbeit: `max(0,1−2)` las sich auf Deutsch als max(0,1 − 2) (jetzt Semikolon);
  eine Toleranz enger als der gemessene Abstand (jetzt gemessen, mit 50-facher Schranke); eine Zusicherung
  `z(4096) > 8·z(64)`, die scheiterte, weil das Verhaeltnis *exakt* 8 ist - das √T-Gesetz selbst; zwei
  vertauschte Zahlenpaare DE/EN; und eine aus v187 uebernommene Textknoten-Pruefung, die an meinem Panel
  null Knoten fand und stumm durchgelaufen waere.
- **Mutationstest:** 45 Mutationen, **41 gefangen, 0 entkommen**, 1 beweisbar inert (der Term bei j = C ist
  null; der Grund ist gemessen, nicht vermutet), 3 gruene Kontrollen, Kontrolle vor und nach gruen.
  Alle acht zunaechst entkommenen wurden geschlossen statt gestrichen - darunter Ceiling und k, die in den
  Einstellungen des Labs selbst beide unsichtbar sind, und `BDR_FOREIGN_EXPERT`, dessen Verschiebung keine
  einzige Zahl aendert und nur die Prosa kaputtmacht, die „Expert 2" beim Namen nennt.
- **Kein Browsertest** (geplanter Lauf). Ersatz: 588 headless Renders (294 Zustaende x 2 Sprachen) mit
  Ruecklesepruefung von 1.960 Daten-Ankern, Sprachparitaet der Zahlen und Umlaut-/Wortsperre im englischen
  Render; dazu der eingebaute Render-Sweep mit 9 Ankern und 3 `forbid`-Ankern.
- Cache-Bump auf **v164** (sw.js zweimal, index.html, README; README-Zaehlungen 134 Formeln, 71 Labs).
- Volle Suite gruen: **144 OK-Zeilen, exit 0**. Commits: `87bc2e5` (feat) und `8675d2b` (Report),
  Branch `claude/deep-review-v188` auf v187 (`ae56d20`).
- Der Iteration Counter wurde erhoeht, da der Run ueber einen Scheduled Task startete.

## v187 - 2026-11-29 - MLA: ein Latentvektor statt Keys und Values

- Status: abgeschlossen, geplanter Lauf, Zaehler 65 -> 66. Der zugewiesene Worktree `musing-nobel-454b31`
  stand auf v136 (`781cdad`); gebaut auf dem Kettenkopf v186 (`0979d74`, Branch
  `claude/optimistic-hellman-2bfe93`) in einem neuen Worktree per `git worktree add -b` in den Scratchpad.
  Ahnenpruefung ueber `refs/heads` und `refs/remotes`: keine Spitze ausserhalb. Haupt-Checkout seit dem
  6. Oktober unberuehrt.
- **v186s Bauplan umgesetzt.** MLA stand in der App als ein Glossarsatz ohne eine einzige Zahl. Quellen
  diesmal lokal selbst gelesen: `2025 Lecture 4 - MoEs.pdf` S. 44–45 (die drei Gleichungen, „W^UK can be
  merged into the Q projection“, der RoPE-Konflikt) und `Trace - lecture_10.pdf` S. 9 (Z. 333–335 die Masse,
  Tabellen 8 und 9 im Bild).
- **Neuer Befund ueber v186 hinaus: der gemessene Faktor gehoert einem anderen Zwilling.** Alle vier
  gedruckten Cachezahlen von Table 9 entstehen exakt als 576 · L und 2 · Breite · L — Small 576 · 27 = 15.552
  / 2 · 2.048 · 27 = 110.592, Large 576 · 60 = 34.560 / 2 · 7.168 · 60 = 860.160. Die MLA-Seite traegt also
  DeepSeek-V2s 576, der MHA-Zwilling aber nicht dessen 128 × 128 = 16.384, sondern 7.168: gebaut auf dieselbe
  Parameterzahl, nicht auf dieselbe Kopfform. Darum misst Table 9 24,8889 statt der gerechneten 56,8889.
  Drei Faktoren gehoeren zu derselben Folie (32 die Lesart der Folie, 56,8889 vollstaendig, 24,8613 gedruckt
  gemessen), und nur einer ist gemessen.
- Formelkarte `mla-latent-cache` (DE/EN), Lecture 10 direkt nach `kv-cache` und Lecture 4 als letzte Formel
  (deren Bonusfolien 44–45 drucken die Gleichungen); Concept `attention-variants` von „MHA, MQA & GQA“ auf
  „MHA, MQA, GQA & MLA“ erweitert. 132 -> 133 Formeln. Die volle Suite hat die fehlende L4-Kuratierung
  gefunden; der Guard haelt jetzt fuer jede genannte Quelle, dass die Lecture die Karte auch fuehrt.
- Neues Lab `mla-cache` mit drei Ansichten: Cache-Ledger, Table 8/9 mit der Rekonstruktion, und eine
  Absorptionsprobe auf 2x2-Ganzzahlen bei RoPE-Winkel π/2 (Scores 12, −5, −12, 5 gegen stur 12; entkoppelt
  15, 13, 9, 11). Die zwei Regler sind in den Tabellenansichten wirkungslos und werden dort ausgeblendet.
  69 -> 70 Labs.
- Guard-Block `card mla latent cache` (142 -> 143 Bloecke, 1.374 Pruefungen) mit komplexer Arithmetik als
  zweitem Rechenweg, Render-Sweep-Registrierung samt `forbid`-Ankern fuer die Falle.
- **Mutationstest:** 37 Mutationen, **0 entkommen, 0 inert**, zwei gruene Kontrollmutationen, Kontrolle vor
  und nach gruen. Schlankfassung ~1 s je Lauf. Zwei Funde an eigener Arbeit: die Karte druckte 24,8611
  statt 24,8613, und 2.048 -> 2.049 entkam zunaechst, weil die auf 0,1K gerundete Tabellenzahl die Breite
  gar nicht eindeutig festlegt — die Eindeutigkeit kommt erst aus „eine Attention-Breite ist eine ganze
  Zahl von Koepfen der Breite 128“, und das verlangt der Guard jetzt, statt Eindeutigkeit zu behaupten.
- **Kein Browsertest** (geplanter Lauf). Ersatz: 72 headless Renders (36 Zustaende x 2 Sprachen) mit
  Ruecklesepruefung jeder gedruckten Zahl, dazu der eingebaute Render-Sweep samt DOM-Stub-Pfad.
- Cache-Bump auf **v163** (sw.js zweimal, index.html, README; README-Zaehlungen 133 Formeln, 70 Labs).
- Commits: `954c020` (feat) und `063d95f` (Report), Branch `claude/deep-review-v187` auf v186 (`0979d74`).
- Der Iteration Counter wurde erhoeht, da der Run ueber einen Scheduled Task startete.

## v186 - 2026-11-28 - MLA: nur Befund, durch Usage-Limit vor dem Bauen beendet

- Status: abgebrochen (Usage-Limit), geplanter Lauf, Zaehler 64 -> 65. Worktree `optimistic-hellman-2bfe93`
  per `git merge --ff-only` auf v185 (`45fc865`) gezogen; Ahnenpruefung ohne Spitze ausserhalb.
- Keine App-Datei geaendert. Befund und Bauplan in `tmp/deep-review-2026-11-28-claude.md`: MLA (L4 S. 44–45,
  L10 Z. 331–341) steht nur als Glossarsatz in der App; MHA 32.768 gegen MLA 576 Elemente je Token und Layer
  = 56,8889x (die Lesart „16.384 -> 512“ vergisst den Faktor 2), 2,25 GQA-Gruppen, RoPE-Matrix R_{j-t}
  zwischen W^Q und W^UK; die 93,3 % des Abstracts = 82,24 % Elemente mal 6/16 Bit (Rekonstruktion).
- Der Iteration Counter wurde erhoeht, da der Run ueber einen Scheduled Task startete.

## v185 - 2026-11-27 - Feine und geteilte Experten: gleiche FLOPs, andere Kombinationen

- Status: abgeschlossen, geplanter Lauf, Zaehler 63 -> 64. Gebaut auf dem Kettenkopf v184 (`d49f732`,
  Branch `claude/zealous-merkle-6be366`), der zugewiesene Worktree `youthful-lewin-e5926b` per
  `git merge --ff-only` darauf gezogen. Ahnenpruefung ueber `refs/heads` und `refs/remotes`: keine
  Spitze ausserhalb; der Worktree des Kettenkopfs sauber.
- **v184s Kandidat L4 (MoE, ein Lab) war der Hebel.** Lecture 4 Folie 20–23 — DeepSeeks feinere und
  geteilte Experten, DeepSeekMoEs Ablation (Abb. 3), OLMoEs Gegenbefund und die Routing-Tabelle von zwoelf
  Modellen — kam in der App gar nicht vor: „fine-grained“, „shared expert“, „DeepSeekMoE“ und „OlMoE“
  0 Treffer. Ebenso DeepSeek v1–v3 (S. 41–43) bis auf einen Satz zum Bias.
- **Quellen nachgeprueft** (Hilfsagent, HTML-Fassungen): DeepSeekMoE (arXiv 2401.06066) §3.1 C(16, 2) = 120
  gegen C(64, 8) = 4.426.165.368, §3.2 mN − K_s geroutet / mK − K_s aktiv, §4.4 1/2/4 geteilte bei 64 Experten
  und 8 aktiven: Pile-Loss 1,808 / 1,806 / 1,811, §4.5 geteilten Expert abschalten 1,808 → 2,414, 16B = 2
  geteilt + 6 von 64; OLMoE (arXiv 2409.02060) §4.1.2 8/1, 32/4, 64/8: rund 10 % dann 1–2 %, §4.1.3
  35.960 gegen 4.495, „almost 90%“; Databricks: DBRX „65x“. Folie 21 vergroessert gelesen (Balkenwerte nur
  qualitativ uebernommen).
- **Befunde:** Feinere Experten aendern bei gleichem N, K weder Gesamt- noch aktive Parameter, nur
  C(n, k). Ein geteilter Expert behaelt immer genau k/n der Kombinationen (C(n − 1, k − 1)/C(n, k) = k/n):
  OLMoEs „almost 90 %“ ist exakt 7/8, und DeepSeeks Schritt (a) → (b) kostet dasselbe Achtel (120 → 15) und
  gewinnt trotzdem. „1 shared expert“ traegt in Abb. 3 50 / 25 / 12,5 % der aktiven Rechnung. **OLMoEs
  Konfiguration mit geteiltem Expert ist exakt DeepSeeks Balken (c)** (32 Experten, 4 aktiv, 1 geteilt), den
  Abb. 3 nie ohne geteilten Expert misst — die Arbeiten widersprechen sich nicht an derselben Stelle. §4.4:
  1.134,6-mal weniger Kombinationen verschieben den Pile-Loss um 0,003. DBRX 65 = C(16, 4)/C(8, 2).
- **Formelkarte `moe-fine-grained-shared`** (DE/EN, Quelle L4 S. 20–23), Lecture 4 direkt nach `moe-output`,
  Concept `moe` (dazu zwei Begriffe: feingranulare und geteilte Experten). 131 -> **132 Formeln**.
- **Neues Lab `moe-granularity`**: 12 Konfigurationen aus vier Studien (Abb. 3, §4.4, OLMoE Feinheit, OLMoE
  geteilt) plus Folie 23 als Tabelle mit zwei gerechneten Spalten (Kombinationen, geteilter Anteil);
  Kurzcheck mit vier Fragen. Modul `architecture`. 68 -> **69 Labs**; Lecture 4 hat damit zwei Labs.
- **Guard-Block `card moe granularity`** (141 -> 142 Bloecke, 715 Pruefungen, 0,7 s in der Schlankfassung)
  plus Render-Coverage-Registrierung mit fuenf Ankern: zweiter Rechenweg ueber exakte BigInt-Fakultaeten,
  alle 13 Zustaende in DE und EN gerendert, Pins und Zwillingspruefung, sieben Fixtures und eine Kontrolle.
- **Mutationstest 61/0/0/0**, zwei Kontrollmutationen und Kontrolle vor/nach gruen (5 am Guard-Modell); fuenf
  deutsche Notiz-Mutanten fing der Deutsch-Scan des englischen Schirms statt des Pins, deshalb zusaetzlich
  **6 gepaarte Mutationen** (DE-Text, EN-Schluessel, EN-Wert zusammen): 6/6 von den Pins selbst gefangen.
- **Fremde Pruefung angepasst:** `card speculative sampling` (v184) schnitt sein Panel bis zum „Lab folgt“-Fallback
  und las das neue Panel als seines; der Ausschnitt endet jetzt an seiner eigenen Zeile.
- **Volle Suite gruen, 142 Bloecke, exit 0** (444 s), render coverage 119.811 Zustaende ueber 26 Labs,
  Lab-Render-Sweep 69 von 69, `review order` 302 Karten, `accordion route` 409/413. `check-term-examples.py`
  gruen; `check-reading-sync.mjs` braucht `playwright` (nicht installiert, vorbestehend).
- **Kein Browsertest** (geplanter Lauf); headless alle 13 Zustaende in DE und EN gerendert.
- Cache-Bump auf **v162** (sw.js zweimal, index.html, README).
- Der Iteration Counter wurde erhoeht, da der Run ueber einen Scheduled Task startete.

## v184 - 2026-11-26 - Speculative Sampling: warum die Stichprobe exakt ist und wann es schneller wird

- Status: abgeschlossen, geplanter Lauf, Zaehler 62 -> 63. Gebaut auf dem Kettenkopf v183 (`c018559`,
  Branch `claude/practical-kapitsa-f2a6e8`), der zugewiesene Worktree `zealous-merkle-6be366` per
  `git merge --ff-only` darauf gezogen. Ahnenpruefung ueber `refs/heads` und `refs/remotes`: keine
  Spitze ausserhalb; keine neue uncommittete Arbeit in fremden Worktrees.
- **v183s Kandidaten nicht gebaut** (L11 S. 48, Lingle Tab. 7 λ = 0: Feinheiten einer dicht abgedeckten
  Lecture). Die Zaehlung je Lecture zeigte L4, L10 und L15 mit je nur einem Lab; in **Lecture 10 fehlte
  Speculative Sampling** (S. 15–16) ganz: die App nannte die Abhaengigkeiten (Akzeptanzrate, Draft-Kosten,
  Blocklaenge, parallele Pruefung), aber weder die Regel noch eine Zahl.
- **Quellen nachgeprueft** (Hilfsagent, HTML-Fassungen): Leviathan et al. 2022 Gl. (1), Thm. 3.8, Kor. 3.9
  (Target = p, Draft = q, also vertauscht gegen die Lecture); Chen et al. 2023 Alg. 2 (Lecture-Notation,
  Extra-Token bei voller Annahme). L10 S. 3: 989e12/3,35e12 ≈ 295; S. 5: Intensitaet B·T.
- **Formelkarte `speculative-sampling`** (DE/EN, Quellen L10 S. 3, 5, 15–16), Lecture 10 nach
  `mlp-arithmetic-intensity`, Concept `serving-optimizations`. 130 -> **131 Formeln**.
- **Neues Lab `speculative-sampling`**: 4 Faelle × 5 Pruefregeln (korrekt + vier stille Fehler) exakt an
  einer Position, Durchsatz ueber γ = 1…8, c ∈ {8/70, 1/8, 0}, B ∈ {1, 64, 256} mit L10s Roofline,
  Speedup-Zeile je γ, Kurzcheck mit vier Fragen. Modul `inference`. 67 -> **68 Labs**.
- Befunde: „aus q nachziehen“ und „Residuum vertauscht“ behalten die Annahmerate 0,8 (TV 0,12 / 0,2;
  vertauscht = Draft-Verteilung), Schwelle q ≥ p TV 0,6, Rauchtest p = q blind fuer drei von vier Fehlern;
  E(γ = 4) = 3,3616, S = 2,3070 (B = 1), 2,1813 (B = 64), 0,7014 (B = 256, jedes γ verliert).
- **Guard-Block `card speculative sampling`** (140 -> 141 Bloecke, 45.581 Pruefungen) plus
  Render-Coverage-Registrierung mit fuenf Ankern. Fand selbst einen Fehler: EN „undefined – the residual
  is empty“ (das Wort ist ein Render-Gesundheitsmarker) -> „not defined“.
- **Fremde Pruefung angepasst:** `review order` hatte einen festen Horizont von 30 Sitzungen = 300 Karten;
  die neue Karte ist die 301. Jetzt ⌈Deck/10⌉.
- **Mutationstest 54/0/0/0**, zwei Kontrollmutationen und Kontrolle vor/nach gruen (5 am Guard-Modell).
- **Volle Suite gruen, 141 Bloecke, exit 0** (445 s), render coverage 119.798 Zustaende ueber 25 Labs,
  Lab-Render-Sweep 68 von 68, `review order` 301 Karten. Zwei Zwischenlaeufe fingen je eine Sache, die der
  eigene Block nicht sah: `review order` (301. Karte) und `card numerals` („Theorem 3.8“/„Korollar 3.9“ in
  der deutschen Karte; jetzt beim Namen genannt, das Lab behaelt die Nummern).
- **Kein Browsertest** (geplanter Lauf); headless alle 1.440 Zustaende in DE und EN gerendert.
- Cache-Bump auf **v161** (sw.js zweimal, index.html, README).
- Der Iteration Counter wurde erhoeht, da der Run ueber einen Scheduled Task startete.

## v183 - 2026-11-25 - μP auf dem Prüfstand: ein ✓ ist ein argmin, ein ✗ hat eine Größe

- Status: abgeschlossen, geplanter Lauf, Zaehler 61 -> 62. Gebaut auf dem Kettenkopf v182 (`44cb212`,
  Branch `claude/sweet-easley-8697d1`), der zugewiesene Worktree `practical-kapitsa-f2a6e8` per
  `git merge --ff-only` darauf gezogen. Ahnenpruefung ueber `refs/heads` und `refs/remotes`: keine
  Spitze ausserhalb; der Worktree des Kettenkopfs sauber, keine uncommittete Arbeit.
- **v182s drei Kandidaten nachgemessen.** L11 S. 32 (Loss-Vorhersage) ist durch das Ensemble-Lab mit
  „Spanne von E“ abgedeckt; S. 30 (DeepSeeks 80/10/10, 31,6 %) ist eine Referenzangabe ohne offene
  Rechnung, die Kostenfrage rechnet `decay-horizon` Modus B — beide nicht gebaut. **S. 16 („Is it?“)
  war der Hebel**, weil die Lecture dieselbe Frage auf S. 46–54 mit Lingles Ablationstabellen
  beantwortet: keine ihrer Zahlen stand in der App (3,846 / 2,953 / 2,511 / 7,247: 0 Treffer), obwohl
  `mup-derivation` die Folien 49–53 nennt und auf „die Experimente der Lecture“ verweist.
- **Nachgerechnet** (16 Tabellen von den Folienbildern, Zelle fuer Zelle gegen Lingle, arXiv
  2404.05728 v6, geprueft): alle zwoelf ✓/✗ der Folien folgen aus der argmin-Regel. Strafe beim
  Uebertragen 128 → 2048: RMSNorm-Vektor-Gain 0,052 (2,0368 %), Weight Decay λ = 0,1 0,033, Skalar-Gain
  0,017, Lion 0,008 Nats; SP 4,509 (164,6822 %). SPs 2048er-Minimum steht in der Randspalte 2^−10, das
  feine Gitter der Arbeit legt es auf 2^−12 (2,574): Optima 2^−6/2^−7/2^−12 keine Gerade, μPs
  Vorsprung 0,227 → 0,063 (×3,6032). Grosser Lauf mit fuenf Spalten: Optimum bei 600 Mio./10 Mrd. auf
  2^−5, Strafe 0,006 = 0,2776 %. ln 32.000 = 10,3735 markiert gleichverteilte (divergierte) Laeufe.
- **Formelkarte `mup-transfer-evidence`** (DE/EN, Quellen L11 S. 16, 46–54 · A3 S. 4–6, 8), Lecture 11
  nach `deepseek-hparam-band`, Concept `scaling-optima` nach `mup-transfer`, Schnellpfad `a3-scaling`.
  129 -> **130 Formeln**.
- **Neues Lab `mup-ablations`**: 16 Tabellen als Heatmap mit ★ je argmin, Urteil gegen Folien-Haekchen,
  Strafe, Randwarnung, Uebersicht aller Tabellen, Notiz je Tabelle, Kurzcheck mit vier Fragen.
  66 -> **67 Labs**.
- **Glossar-Korrektur:** „Stoerfaktoren beim Transfer“ behauptete, Gains „wachsen zu schnell an“ —
  ersetzt durch die gemessene Wanderung (DE/EN).
- **Guard-Block `card mup transfer evidence`** (139 -> 140 Bloecke, 1.391 Pruefungen) plus
  Render-Coverage-Registrierung mit vier Ankern. Mutationstest **65/0/0/0, Kontrolle vor und nach
  gruen** (5 Mutationen am Guard-Modell). Volle Suite **gruen, 140 Bloecke, exit 0** (429 s), render coverage 118.358 Zustaende ueber 24 Labs,
  Lab-Render-Sweep 67 von 67. Commits `1c455fa` (feat) und docs.
- **Kein Browsertest** (geplanter Lauf); headless alle 16 Zustaende in DE und EN gerendert.
- Cache-Bump auf **v160** (sw.js zweimal, index.html, README).
- Der Iteration Counter wurde erhoeht, da der Run ueber einen Scheduled Task startete.


## v182 - 2026-11-24 - DeepSeeks 0,25-%-Band: was du fuer A3 hochrechnen musst und was nicht

- Status: abgeschlossen, geplanter Lauf, Zaehler 60 -> 61. Gebaut auf dem Kettenkopf v181 (`41f31a1`,
  Branch `claude/optimistic-kalam-2e2159`), der zugewiesene Worktree `sweet-easley-8697d1` per
  `git merge --ff-only` darauf gezogen. Ahnenpruefung ueber `refs/heads` und `refs/remotes`: keine
  Spitze ausserhalb; die juengsten Worktrees sauber, keine uncommittete Arbeit.
- **v181s drei Kandidaten nachgemessen.** L9 S. 44 (Kaplans LR-Schedule-Fehler) ist durch
  `decay-horizon` abgedeckt („ein halbfertiger langer Lauf“), ein Zahlenfall braeuchte ein
  Schedule-Modell, das die Folie nicht liefert — nicht gebaut. Glossar E = 1,69 „WebText“: Quelle geholt
  (Hoffmann et al., Anhang A: Table A1 = Datensatz „used for Chinchilla and all scaling runs“ =
  MassiveText) und korrigiert. **DeepSeeks „within 0.25% of min“ war der Hebel** — dahinter fehlte
  Lecture 11s ganzer Batch-/LR-Block: S. 15 (MiniCPM, log BS = −6,24·log L + 20,91) und S. 28–29
  (DeepSeeks zwei Gitter als Bild, Gleichung (1) η_opt = 0,3118·C^−0,1250, B_opt = 0,2920·C^0,3271).
  0,3118 / 0,2920 / 0,3271 / 6,24 / 20,91 standen 0-mal in der App, obwohl A3 §3.3 als letzte Frage
  „what hyperparameters would you use?“ stellt.
- **Nachgerechnet** (Gitter bei 400 dpi transkribiert, die vom Stern verdeckte Zelle bei 800 dpi:
  2,474): bei 10²⁰ und 0,25 % liegen **20 von 120 Zellen** im Band, LR ×3,3636 (w = 1,75), Batch ×2
  (w = 1). Der Stern auf S. 28 ist Gleichung (1) bei 10²⁰ (2^−9,9861 / 2^19,9561). Ueber die drei
  Dekaden zwischen den Gittern wandert das LR-Optimum 1,2457 Zweierpotenzen = **0,7118 Bandbreiten**,
  das Batch-Optimum 3,2598 = **3,2598 Bandbreiten** — das ist „Learning rate fit looks a bit
  questionable“ in einer Zahl. Uebernehmen statt hochrechnen geht fuer die LR bis zum **128-Fachen**
  (7/8 Zweierpotenz bei 1/8 je Verdopplung), fuer den Batch nur bis zum 2,8850-Fachen. A3 (48 gegen 1 h,
  Δ = 1,6812): LR ÷1,6224 (0,6981 < 0,875, uebernehmen), Batch ×3,5476 (1,8268 > 0,5, hochrechnen).
  η_opt halbiert sich je 256×, B_opt verdoppelt sich je 8,3234×. Bei 10¹⁷ nur fuenf verstreute Zellen,
  die Zeile 2^17,5 leer — Rauschen statt Form.
- **Formelkarte `deepseek-hparam-band`** (DE/EN, Quellen L11 S. 14–16, 28–29 · A3 S. 3–4, 8),
  kuratiert in Lecture 11 nach `chinchilla-three-methods`, Concept `scaling-optima` nach
  `mup-transfer`, Schnellpfad `a3-scaling`. 128 -> **129 Formeln**.
- **Neues Lab `hparam-band`** (Modul scaling, Lecture 11, Schnellpfad a3-scaling, objektiver Kurzcheck
  mit vier Fragen): Gitter 10²⁰/10¹⁷ × Toleranz 0,1/0,25/0,5/1 % × Abstand 0,5/1/A3/2/3/4 Dekaden =
  48 Zustaende; Heatmap mit Band und ★, Gleichung (1), Signal gegen Band, Uebernehmen oder
  hochrechnen. 65 -> **66 Labs**.
- **Korrektur (Lernfehler):** Glossar-Begriff „Irreduzible Entropie (E)“ nannte Hoffmanns E = 1,69 einen
  WebText-Wert; jetzt MassiveText, „nicht A3s DCLM-Daten“ (DE/EN), mit Rueckfallschutz im Block.
- **Neuer Guard-Block `card deepseek hparam band`** (138 -> **139 Bloecke**, 2.820 Pruefungen): Gitter
  als externe Konstanten, Gleichung (1) gegen die Sterne von S. 29 (als Rundungsintervall — die
  7B-Mitte gibt 4,2500·10⁻⁴ gegen gedruckt 4,2·10⁻⁴) und S. 28, Bänder auf zweitem Weg (Sortieren),
  Strecken mit log10, alle 48 Zustaende in DE und EN zurueckgelesen (inkl. ★-Position und Urteilstext),
  Kurzcheck gegen seine Fakten und Distraktoren, alle Karten-/Notiz-/Label-/Transferzahlen abgeleitet,
  Ausschluss-Sweep, acht Fixtures und Kontrolle; dazu eine Render-Coverage-Registrierung (vier Anker).
- **Was der Block beim Bauen fand:** die 10¹⁷-Notiz nannte 3,708 fuer die Zelle unter Gleichung (1) —
  die Nachbarspalte; richtig 3,715. Und die volle Suite (`lab prose anchors`) fand, dass der Transfertext
  die Vorfaktoren 0,3118 / 0,2920 nennt, die das Lab nirgends zeigte — jetzt eine eigene Zeile.
- **Mutationstest: 61 Mutationen, 61 vom neuen Block gefangen, 0 anderswo, 0 entkommen, 0 inert,
  Kontrolle vor und nach gruen** (5 am Guard-Modell).
- Cache-Bump auf **v159** (sw.js zweimal, index.html, README); README 128 -> 129 Formeln, 65 -> 66 Labs.
- **Kein Browsertest** (unbeaufsichtigt gesperrt); Ersatz headless: alle 48 Zustaende in beiden
  Sprachen gerendert, Deutsch-Scan des englischen Bildschirms.
- **Volle Suite gruen: 139 Bloecke, exit 0** (393 s); render coverage 118.294 -> **118.342 Zustaende**
  ueber 23 Labs (genau +48), Lab-Render-Sweep 66 von 66 Labs, Akkordeon 129/400/124/147/404. Bis dahin
  fand die Suite drei Dinge, die der eigene Block nicht sah: `lab prose anchors` (Transfertext nannte die
  Vorfaktoren, das Lab zeigte sie nicht — jetzt eine Zeile „Gleichung (1)“), `formula field fallthrough`
  (ein Umlaut-Alias landet auf der englischen Karte) und `card numerals` (das deutsche Zitat „within
  0.25% of min“ druckte einen Dezimalpunkt — jetzt „innerhalb von 0,25 % des Minimums“).
- Commits: `4d082ad` (feat), danach der docs-Commit mit activity, memory und Report
  (`tmp/deep-review-2026-11-24-claude.md`).
- **Naechste Kandidaten (ungeprueft):** L11 S. 16 (Cerebras: LR-Optimum ueber 0,04b–2,1b stabil — wie viel
  Stabilitaet beweist ein flaches Tal?); L11 S. 30 (DeepSeeks Multi-Step 80/10/10 auf 31,6 % = 10^−0,5
  und 10 %, gegen `decay-horizon`s WSD); L11 S. 32 („Scaling predicts final model loss“) gegen A3s
  `predicted_final_loss`.

## v181 - 2026-11-23 - Chinchillas drei Methoden: dieselben Laeufe, verschiedene Tokens je Parameter

- Status: abgeschlossen, geplanter Lauf, Zaehler 59 -> 60. Gebaut auf dem Kettenkopf v180 (`f09bb77`,
  Branch `claude/laughing-hertz-a06c05`), der zugewiesene Worktree `optimistic-kalam-2e2159` per
  `git merge --ff-only` darauf gezogen. Ahnenpruefung ueber `refs/heads` und `refs/remotes`: keine
  Spitze ausserhalb; die juengsten Worktrees sauber, keine uncommittete Arbeit.
- **v180s Kandidat nachgemessen und umgelenkt.** L11s Token-je-Parameter-Liste (MiniCPM 192, LLaMA 3
  39, Hunyuan 96) waere allein eine Referenztabelle (v168-Kriterium). Der Hebel lag eine Lecture
  frueher: **Lecture 9 S. 45–49** stellt Chinchillas drei Methoden nebeneinander — als Bild (Exponenten
  a = 0,50 / 0,49 / 0,46, Kaplan 0,73; Projektionen fuer Gophers 5,76·10²³: 67 / 63 / 40 Mrd.) — und
  nennt Methode 3 „likely flawed“ (S. 49, Besiroglu et al.). Die App lehrte nur Methode 2 und nannte die
  drei nirgends; **die Wahrheit des Labs `run-plan` ist ausgerechnet Methode 3** (Hoffmanns gedruckte,
  gerundete Parameter). Alle Kennzahlen unten standen vorher 0-mal in der App.
- **Nachgerechnet (C = 6ND):** D/N bei C_G: Methode 1 **21,39**, Methode 2 **24,19**, Methode 3 laut
  Folie **60,00**, gedruckte Parameter **32,19 Mrd. → 92,65** (sie treffen die 40 Mrd. ihrer eigenen
  Folie nicht), Faustregel 20 → 69,28 Mrd. Streuung 2,1523× in N, **4,6324× in D/N = das Quadrat**.
  Drift je Dekade 10^(1−2a): 1 / 1,0471 / 1,2023 / 1,2496, Kaplan 0,3467. Hebel in Methode 3:
  **D*/N* = (βB/(αA))^(2/(α+β))·(C/6)^((α−β)/(α+β))** — 10 % in B/A sind 36 % in D/N. MiniCPM (L11
  S. 23, α = β = 0,30): (0,292/0,0754)^(1/0,30) = 91,21 gegen gedruckt 95,60; gemeinsamer Exponent in
  [0,295; 0,305] → 98,46 bis 84,70. Am A3-Ziel von `run-plan` liegt dessen Wahrheit bei **D/N = 42,26**,
  der Prior (20) um f = 1,4536 daneben (4,20 % Verschwendung auf ihrer Flaeche).
- **Formelkarte `chinchilla-three-methods`** (DE/EN, Quellen L9 S. 45–50 · L11 S. 23–24, 33 · A3 S. 2–3,
  8), kuratiert in Lecture 9 (ans Ende, nach der Methode-2-Kette), Lecture 11 direkt nach
  `minicpm-shape-gap`, Concept `isoflops` vor `wallclock-bridge` (muss letzte bleiben), Schnellpfad
  `a3-scaling`. Lecture 9 erreicht jetzt `run-plan`. 127 -> **128 Formeln**; Akkordeon-Kommentar
  128/397/123/146/401.
- **Lab `run-plan`: Modus C** „Lecture 9s drei Methoden und ihr D/N“ mit zwei Auswahlfeldern (Budget:
  Gopher / 10²¹ / A3-Ziel; Gerade: Methode 1, 2, 3 laut Folie, 3 gedruckt, Faustregel): Tabelle aller
  fuenf Geraden (a, N, D/N, Drift, Faktor gegen die Wahrheit, Verschwendung auf ihrer Flaeche), die
  gewaehlte Gerade ausgerechnet samt **D/N-Probe gegen Methode 2 (q, √q)** und Spreizung als Quadrat,
  der Hebel Zeile fuer Zeile, MiniCPM, drei Urteile.
- **Korrekturen (Lernfehler):** `target-config` sagte, Hoffmann lande „mit ihrem Fit nahe 20“ und ein
  Verhaeltnis **„ueber 30“** bedeute, dass Durchsatz oder Fit falsch sei — aber Hoffmanns Fit liegt am
  A3-Ziel bei 42,26 und LLaMA 3 findet mit derselben IsoFLOP-Methode 39 (L11 S. 33). Jetzt: Methoden
  1 und 2 nahe 20, der Fit nicht; Massstab ist das D/N der eigenen gemessenen Minima (Symbolglossar,
  Durchsatzabsatz, Code-Kommentar, DE/EN). Modus As Ehrlichkeitsnotiz nennt jetzt, dass ihre Wahrheit
  Methode 3 ist (D/N 42,26 statt 20).
- **Neuer Guard-Block `card chinchilla three methods`** (137 -> **138 Bloecke**, 1.777 Pruefungen):
  Folien als externe Konstanten; Optimum auf zweitem Weg (Bisektion auf dem Vorzeichen der
  IsoFLOP-Steigung statt geschlossener Form — echter Abstand 3,6·10⁻¹⁵, Toleranz 1e-10), Verschwendung
  auf zweitem Weg (Bisektion nach dem Compute gleichen Losses); geschlossene Form des Hebels gegen das
  Suchergebnis an drei Budgets; alle 15 Zustaende in DE und EN Zelle fuer Zelle zurueckgelesen;
  Options-Beschriftungen; Panel; Traegheit in beide Richtungen; die Korrekturen gegen Rueckfall;
  jede Karten- und Satzzahl abgeleitet; Ausschluss-Sweep; acht Fixtures und Kontrolle.
- **Render-Sweep:** `run-plan` nach dem `tcOld`/`tcNew`-Muster (`rpOld`/`rpNew`), 19 alte Anker um die
  neuen Startwerte ergaenzt, vier neue Anker (92.65, 60.00, 1.4536 ×, Spreizung als Quadrat).
- **Mutationstest: 57 Mutationen, 57 vom neuen Block gefangen, 0 anderswo, 0 entkommen, 0 inert,
  3 gruene Kontrollen** (Kontrolle vor und nach gruen; 7 davon am Modell des Guards). Zwei Befunde
  im ersten Durchgang: (1) eine Budget-Verschiebung um 1e-7 entkam, weil die Toleranz an der Praezision
  einer Goldener-Schnitt-Suche hing (flaches Tal: ~1e-7) — ersetzt durch Bisektion auf der Steigung;
  (2) ein mehrdeutiger Anker (der A3-Satz und die Kartenantwort teilen „A factor q there is √q in N“).
- Cache-Bump auf **v158** (sw.js zweimal, index.html, README); README 127 -> 128 Formeln.
- **Kein Browsertest** (unbeaufsichtigt gesperrt); Ersatz headless: alle 15 Zustaende in beiden
  Sprachen zurueckgelesen, Deutsch-Scan des englischen Bildschirms, gopher/m2 (DE) und a3/r20 (EN)
  zusaetzlich als Text gelesen.
- **Volle Suite zweimal gruen: 138 Bloecke, exit 0** (416 s vor, 414 s nach der Verschaerfung des
  Blocks); render coverage 118.279 -> **118.294 Zustaende** (genau +15), Akkordeon 128/397/123/146/401.
- Commits: `3fe5f70` (feat), danach der docs-Commit mit activity, memory und Report
  (`tmp/deep-review-2026-11-23-claude.md`).
- **Naechste Kandidaten (ungeprueft):** Glossar „Irreduzible Entropie (E)“ nennt E = 1,69 „fuer den
  WebText-Datensatz“ (Hoffmann trainierte auf MassiveText; nicht aus den Kurs-PDFs belegbar — Quelle
  holen); Lecture 9 S. 44 (LR-Schedules: A3s `val_losses`-Zwischenwerte als IsoFLOP-Punkte waeren
  Kaplans Fehler); DeepSeeks „within 0.25% of min“ (L11 S. 29).

## v180 - 2026-11-22 - MiniCPMs Formtabelle: was fest ist, was waechst und wie weit „~5x“ reicht

- Status: abgeschlossen, geplanter Lauf, Zaehler 58 -> 59. Gebaut auf dem Kettenkopf v179 (`8e7968f`,
  Branch `claude/ecstatic-murdock-307ba7`), der zugewiesene Worktree `laughing-hertz-a06c05` per
  `git merge --ff-only` darauf gezogen. Ahnenpruefung ueber `refs/heads` und `refs/remotes`: keine
  Spitze ausserhalb; die juengsten Worktrees sauber, keine uncommittete Arbeit, keine laufende
  Codex-Session.
- **v179s notierter Kandidat nachgemessen und gebaut.** Lecture 11 S. 13 schreibt „fix the aspect
  ratio“ und „the gap between the largest model here and the actual model they train is ~5x“; die
  Modellgroessen stehen in der PDF, aber **als Bild** — pdftotext liefert nur die Saetze, die Tabelle
  (N (B), d_m, d_ff, d_h, n_h, L fuer 9M … 0.5B) erst die gerenderte Seite. S. 11 nennt die
  Ziellaeufe „1-2.5 B“. Gegen den Kopf stand nichts davon in der App.
- **Nachgerechnet:** N = L·(4d² + 3·d·d_ff) = **11,5·L·d²** (d_ff = 2,5·d) trifft alle sieben gedruckten
  Zeilen auf drei Stellen; **A3s 12·L·d² (+4,35 %) und ein FFN mit zwei Matrizen (9·L·d², −21,74 %)
  treffen keine**, die Norm-Gains aendern keine Stelle. Fest sind d_h = 64 und d_ff/d = 2,5; d/L
  wandert von 40 auf 56 (+40 %). „~5x“ = 2,5/0,499 = **5,01** (0,6998 Dekaden) vom groessten Modell;
  vom Log-Schwerpunkt **N̄ = 0,0896 Mrd.** sind es **27,89× = 1,4454 Dekaden (2,0653-mal)**, in Compute
  bei festem D/N 25,10×; in A3 (Suche = 25 % der Ziel-FLOPs) ein groesster Suchlauf mit **15,94 %**
  des Suchbudgets, die 1-Mrd.-Luecke (2,00×) einer mit 99,60 %.
- **Formelkarte `minicpm-shape-gap`** (DE/EN, Quellen L11 S. 11, 13–14 · A3 S. 1, 8), kuratiert in
  Lecture 11 direkt nach `depth-residual-scaling` und im Concept `scaling-optima` nach `mup-transfer`.
  126 -> **127 Formeln**; Akkordeon-Kommentar 127/393/121/145/397. Lecture 11 erreicht jetzt auch das
  Lab `target-config`.
- **Lab `target-config`: Modus D** „Lecture 11s MiniCPM-Tabelle und ihre ~5x“ mit zwei Auswahlfeldern
  (Suchgitter bis 7 … 2 Zeilen, Ziellauf 2,5 oder 1 Mrd.): ganze Tabelle nachgezaehlt (gedruckt,
  eigene Zaehlung, A3s Zaehlung, d/L, im Gitter), die groesste Zeile Matrix fuer Matrix, Luecke vom Rand
  gegen Hebelarm vom Schwerpunkt, Compute-Luecke, Anteil am A3-Suchbudget, drei Urteile. Reine
  Funktionen `tcMiniRun`/`renderTargetMiniCpm`.
- **Render-Sweep erweitert, ohne das Produkt zu vervielfachen:** `target-config` ist ein volles
  Optionsprodukt; zwei neue Regler haetten die Zustaende verzwoelffacht. Stattdessen Funktions-Optionen
  `tcOld`/`tcNew` (in Modus D stehen die alten Regler auf ihren Startwerten, ausserhalb die neuen),
  alle 20 alten Anker tragen `tcMiniTop: "m500", tcMiniTarget: "t25"`, vier neue Anker; render coverage
  118.267 -> **118.279 Zustaende** (genau +12). Die gekreuzten Zustaende rendert der neue Block.
- **Neuer Guard-Block `card minicpm shape gap`** (136 -> **137 Bloecke**, 1.865 Pruefungen): Folie 13 als
  externe Konstante; die Tabelle prueft sich selbst (nur 11,5·L·d² rundet auf jede Zeile); Schwerpunkt
  auf zweitem Weg (k-te Wurzel des Produkts) gegen das Lab in allen 12 Zustaenden; alle 12 Zustaende in
  DE und EN gerendert und Zelle fuer Zelle zurueckgelesen; Options-Beschriftungen mit Zahl, Zeilenzahl
  und Richtung in beiden Sprachen; Panel; Traegheit in beide Richtungen; jede Karten- und Satzzahl
  abgeleitet und gezaehlt; Ausschluss-Sweep; acht Fixtures und Kontrolle.
- **Mutationstest: 66 Mutationen, 63 vom neuen Block gefangen, 0 anderswo, 0 entkommen, 0 inert,
  3 gruene Kontrollen** (Kontrolle vor und nach gruen; 6 davon am Modell des Guards). Zwei
  Werkzeug-Befunde: (1) eine „inerte“ Mutation war ein mehrdeutiger Anker (derselbe Satzteil steht im
  Urteil und im Fallstrick der Karte), keine Prueflücke; (2) die Fang-Erkennung muss auf
  `^Error: card minicpm shape gap:` pruefen, nicht auf den Blocknamen — Node druckt bei jedem Wurf die
  werfende Quellzeile, und die enthaelt den Namen immer, auch bei einem `ReferenceError`. Vorab eine
  Blindstelle geschlossen: die Options-Beschriftungen waren nur auf Existenz ihrer Uebersetzung geprueft.
- Erster Volllauf rot an `card numerals`: die deutschen `aliases` trugen „2.5“ und „11.5“; entfernt.
- Cache-Bump auf **v157** (sw.js zweimal, index.html, README); README 126 -> 127 Formeln.
- **Kein Browsertest** (unbeaufsichtigt gesperrt); Ersatz headless: alle 12 Zustaende in beiden
  Sprachen zurueckgelesen, Deutsch-Scan des englischen Bildschirms, m500/t25 (DE) und m30/t10 (EN)
  zusaetzlich als Text gelesen.
- **Volle Suite gruen: 137 Bloecke, exit 0** (394 s unter Parallellast).
- Commits: `22fcbc3` (feat), danach der docs-Commit mit activity, memory und Report
  (`tmp/deep-review-2026-11-22-claude.md`).
- **Naechste Kandidaten (ungeprueft, je 0 Treffer):** Lecture 11s Token-je-Parameter-Verhaeltnisse —
  MiniCPM 192 (S. 24), LLaMA 3 „39-1“ (S. 33), Hunyuan „96-1“ je aktivem Parameter (S. 34) gegen
  Chinchillas 20 — und was jedes fuer A3s 48-Stunden-Lauf bedeutet (N = √(C/6r)); vorher pruefen, ob
  das mehr ist als eine Referenztabelle (v168 hat Lecture 3s Vokabulargroessen genau daran verworfen).
  Daneben DeepSeeks „near optimal (within 0.25% of min)“ (S. 29) als Toleranzfrage.
- Push nach `origin/main` bleibt Entscheidung des Menschen.
- Der Iteration Counter wurde erhoeht, da der Run ueber einen Scheduled Task startete.

## v179 - 2026-11-21 - was Dolmas 1e-15 kostet: exponentiell in Bits je Element, nicht in Rechenzeit allein

- Status: abgeschlossen, geplanter Lauf, Zaehler 57 -> 58. Gebaut auf dem Kettenkopf v178
  (`79edea9`, Branch `claude/amazing-swirles-a036c3`), der zugewiesene Worktree per
  `git merge --ff-only` darauf gezogen. Ahnenpruefung ueber `refs/heads` und `refs/remotes`: keine
  Spitze ausserhalb; die juengsten Worktrees sauber, keine uncommittete Arbeit, keine laufende
  Codex-Session.
- **v178s notierter Kandidat nachgemessen und gebaut.** Lecture 14 (Trace S. 10–11) sagt in Zeile
  450, die Rate lasse sich „exponentially with more time/compute“ senken, in Zeile 466, mit mehr Bins
  falle sie nur „polynomially with memory“, und in Zeile 510 setzt sie fuer Dolma 1e-15 auf Absaetzen,
  ohne etwas daraus zu rechnen. Gegen den Kopf standen weder 71,8879 noch 4,7925 noch die Rueckrichtung
  in der App; die Bloom-Karte rechnet nur vorwaerts (m, n -> k*, f).
- **Nachgerechnet:** beim optimalen k ist die Haelfte der Bits gesetzt, also f* = 2^(−k*) =
  e^(−(ln 2)²·m/n). Jede Dekade kostet ln 10/(ln 2)² = **4,7925 Bits je Element** und log₂ 10 =
  **3,3219 Hashes je Anfrage**, beide additiv; Dolmas 1e-15 sind **71,8879 Bits (knapp 9 Bytes) je
  Absatz mit k = 50** (k* = 49,83, Rate bei k = 50: 1,0001e-15). Mit festem k ist der Speicher eine
  Potenz von 1/f: k = 1 braucht 10¹⁵ Bits je Absatz (125 TB), k = 2 6,32e7, k = 8 595,91, k = 32 77,06.
  Und Rechenzeit allein hat eine Untergrenze: in Lecture 14s eigener Analyse (m = 1000, n = 100,
  m/n = 10) ist k = 7 exakt optimal (0,0082), ihr k = 10 gibt 0,0102 und k = 20 0,0547; kein k
  unterschreitet e^(−(ln 2)²·10) = 0,0082. Die beiden Saetze halten also verschiedene Partner fest:
  466 haelt k = 1 fest, 450 laesst den Speicher stillschweigend mitwachsen.
- **Formelkarte `bloom-bits-per-element`** (DE/EN, Quelle L14 S. 10–11), kuratiert in Lecture 14 und
  im Concept `bloom-filters` hinter `bloom-measured-rate`. 125 -> **126 Formeln**; Akkordeon-Kommentar
  126/390/120/144/394.
- **Lab `bloom-filter`: Modus C** „Dolmas Ziel 1e-15: was eine Rate kostet“ mit einem Regler fuer die
  Zielrate 10^−d (d = 1 … 18, Start 15): Optimum (k*, Bits, Bytes, Rate bei ganzem k), Tabelle „dieselbe
  Rate mit festem k“ (k = 1, 2, 4, 8, 16, 32, k, 2k, je mit dem Faktor fuer eine Dekade mehr),
  Lecture 14s eigene Analyse bei m/n = 10 samt Untergrenze, ob m/n = 10 die Zielrate erreicht (nur
  d ≤ 2), und das Urteil zu den Zeilen 450/466. Reine Funktionen `bloomDolmaRun`/`bloomDolmaStage`,
  Render-Sweep um Modus C erweitert (alle alten Anker tragen `bloomTarget: "15"`, drei neue Anker).
- **Nebenbefund korrigiert:** das 1-%-Beispiel im Concept `bloom-filters` schrieb „9,58 Millionen Bits
  (ca. 1,14 MB)“; richtig sind 9.585.058 Bits = 9,59 Millionen und 1,198 MB = 1,20 MB (1,14 ist MiB).
  Es ist genau d = 2 der neuen Karte: 2 · 4,7925 = 9,5851 Bits je Element.
- **Neuer Guard-Block `card bloom bits per element`** (135 -> **136 Bloecke**): das Modell auf einem
  zweiten Weg (Bisektion auf der Naeherung mit `expm1` statt der geschlossenen Form mit `log1p`,
  Goldener-Schnitt-Suche ueber reelles k statt k* = r·ln 2), alle 18 Zielraten in DE und EN gerendert
  und Zelle fuer Zelle zurueckgelesen, die Erreichbarkeits-Verzweigung gegen das exakte Modell, das
  Panel, die Traegheit der alten Modi gegen den neuen Regler, das Concept-Beispiel, jede Kartenzahl
  abgeleitet und je Feld gezaehlt, gleiche Zahlenfolge in beiden Sprachen, Ausschluss-Sweep, acht
  Fixtures und Kontrolle; 1.761 Pruefungen, Schlankfassung 0,6 s.
- **Mutationstest: 58 Mutationen, 55 vom neuen Block gefangen, 0 anderswo, 0 entkommen, 0 inert,
  3 gruene Kontrollen** (Kontrolle vor und nach gruen; 48 am Inhalt, 7 am Modell des Guards). Vorab
  zwei Blindstellen geschlossen: die Beschriftungen der Analysezeilen und die Ja/Nein-Richtung der
  englischen Saetze waren nur auf Existenz geprueft. Der erste Durchgang zeigte, dass ein kaputtes
  Routing als nackter `ReferenceError` aus dem Modell-Modus kam (er greift ohne Bindung nach dem DOM);
  jetzt faengt der Block den Renderfehler und benennt ihn selbst.
- Cache-Bump auf **v156** (sw.js zweimal, index.html, README); README 125 -> 126 Formeln.
- **Kein Browsertest** (unbeaufsichtigt gesperrt); Ersatz headless: Render-Sweep, englischer Render,
  Zellrueckleseprobe und der Deutsch-Scan des englischen Bildschirms; Modus C bei d = 15 und d = 2
  zusaetzlich als Text in beiden Sprachen gelesen.
- **Volle Suite gruen: 136 Bloecke, exit 0** (368 s mit der Vorfassung des Blocks, 371 s mit der
  endgueltigen); render coverage 118.267 Zustaende ueber 22 Labs.
- Commits: `d6d5ae7` (feat), danach der docs-Commit mit activity, memory und Report
  (`tmp/deep-review-2026-11-21-claude.md`).
- **Naechster Kandidat (ungeprueft):** Lecture 11, MiniCPM-Folie, „the gap between the largest model
  here and the actual model they train is ~5x" — 0 Treffer in der App. Vor dem Bauen nachmessen, ob
  die Modellgroessen in der PDF stehen; Werkzeug ist der Hebelarm der Extrapolation.
- Push nach `origin/main` bleibt Entscheidung des Menschen.
- Der Iteration Counter wurde erhoeht, da der Run ueber einen Scheduled Task startete.

## v178 - 2026-11-20 - was Lecture 14 misst und was ihre eigene Tabelle vorhersagt (Bloom-„FPR")

- Status: abgeschlossen, geplanter Lauf, Zaehler 56 -> 57. Zuerst **v177 geborgen**: der Lauf vom
  2026-11-19 hatte alles gebaut und gruen getestet, aber nie committet (Branch
  `claude/deep-review-v177` stand auf der v176-SHA `1cbf0d6`, die Arbeit lag uncommittet im
  Scratchpad-Worktree `wt177`, mtimes seit 23 h ruhend). Volle Suite dort nachgefahren (134 Bloecke,
  exit 0, 360 s) und als `b86bca1` (feat) + `34d4a30` (docs) committet; der zugewiesene Worktree
  per `git merge --ff-only` darauf gezogen. Ahnenpruefung ueber `refs/heads` und `refs/remotes`:
  keine Spitze ausserhalb. Keine laufende Codex-Session.
- **v177s notierter Kandidat nachgemessen und gebaut.** Lecture 14 (Trace S. 10, Zeilen 452–476)
  misst ihren Bloom Filter auf sieben Fragewoertern und teilt durch `len(items) + num_mistakes`.
  Gegen den Kopf stand `num_mistakes` null Mal in beiden Dateien; die App hatte nur die generische
  Nenner-Warnung im Concept `bloom-filters`, und das Lab `bloom-filter` las das DOM selbst, war also
  fuer jeden Render-Guard unsichtbar.
- **Nachgerechnet** (eigene MurmurHash3 gegen veroeffentlichte Vektoren; der Trace druckt die
  `@inspect`-Werte nicht): k = 1 setzt die Bits 1, 2, 4, 7 (B = 4) und 4 der 7 Fragewoerter sind
  falsch positiv; k = 2 setzt 1, 2, 4, 5, 6, 7 (B = 6) bei 3 Fehlalarmen. Gedruckt werden 4/9 und
  3/8 = FP/(TP+FP), die FPR derselben Laeufe ist 4/7 und 3/7. **Die Tabelle mit zwei Hashes ist fuer
  eine neue Anfrage schlechter** ((B/m)^k = 1/2 gegen 9/16), das Modell stimmt zu (f(1) = 0,4138 <
  f(2) = 0,4308, k* = 1,3863), und „Reduced the false positive rate!" ist eine Anfrage von sieben,
  also die Aufloesung; die k = 2-Tabelle liefert hoechstens drei Fehlalarme in 36,54 % der Faelle.
  Allgemein: f(2) − f(1) = x(1 − x)(1 − x − x²) mit x = (1 − 1/m)^n, ein zweiter Hash hilft genau fuer
  **x > (√5 − 1)/2 = 0,6180** — bei m = 8 nur fuer n ≤ 3, die Lecture hat n = 4.
- **Formelkarte `bloom-measured-rate`** (DE/EN, Quelle L14 S. 10–11), kuratiert in Lecture 14 und
  im Concept `bloom-filters` hinter `bloom-filter`. 124 -> **125 Formeln**; Akkordeon-Kommentar
  125/387/119/143/391.
- **Lab `bloom-filter`: Modus B** „Lecture 14s eigene Messung bei m = 8" mit k = 1/2/3 und der Zahl
  positiver Anfragen im Nenner der Lecture (4/5/50; nur die gedruckte Spalte bewegt sich). Dafuer
  `updateBloomFilter` in reine Funktionen zerlegt (`bloomModelStage`, `bloomLectureStage`,
  `bloomStageMarkup`); Modus A ist in 64 Zustaenden byte-gleich zum alten DOM-Pfad. Die drei
  `<output>` tragen `for=` statt `id=`. Das Lab ist dem **Render-Sweep beigetreten** (180 Zustaende,
  5 Anker). 28 neue ui-Eintraege, `formulaRefs` in beiden Sprachen.
- **Neuer Guard-Block `card bloom measured rate`** (1.098 Pruefungen, 134 -> **135 Bloecke**):
  dritte MurmurHash3 in BigInt, Positionen als untere drei Bits (= Pythons `% 8`, weil 8 die 2³²
  teilt; gehalten), Tabellen und Asserts nachgebaut, jede Rate exakt, die Identitaet an 40
  rationalen Punkten bewiesen, die Goldener-Schnitt-Bedingung gegen das exakte Modell fuer n ≤ 40,
  neun Lecture-Zustaende in DE und EN zurueckgelesen, Kartenzahlen abgeleitet und je Feld gezaehlt,
  Ausschluss-Sweep, elf Fixtures und Kontrolle.
- **Mutationstest: 58 Mutationen, 58 gefangen, 0 entkommen, 0 inert, 3 gruene Kontrollen**
  (Kontrolle vor und nach dem Lauf gruen). Der erste Lauf zeigte eine Blindstelle: eine gekuerzte
  englische Uebersetzung eines Lab-Satzes lief gruen, weil nur ihre Existenz geprueft war. Jetzt
  tragen die englischen Lab-Saetze dieselben Zahlen in derselben Reihenfolge, und jede Richtung steht
  in beiden Sprachen als gegen die Rechnung gepruefter Anker.
- **Kein Browsertest** (unbeaufsichtigt gesperrt); Ersatz headless: Render-Sweep, Panel-i18n,
  englischer Render und die Zellrueckleseprobe.
- Cache-Bump auf **v155** (sw.js zweimal, index.html, README); README 124 -> 125 Formeln.
- **Volle Suite gruen: 135 Bloecke, exit 0, 368 s**; render coverage 117.927 Zustaende ueber 22 Labs.
  Unterwegs fingen aeltere Bloecke drei eigene Fehler: der fehlende englische `formulaRefs`-Eintrag,
  die letzte Akkordeon-Zahl (391, nicht 389: alle drei Summanden wachsen) und ein rohes `>` im `expr`
  der Karte (`expr markup safety`, jetzt `&gt;`, Fix-Commit `7862150`).
- Commits: `425e97f` (feat), `c2422cc` (docs), `7862150` (fix).
- **Naechster gemessener Kandidat:** Lecture 14s „polynomially" (Zeile 466) gegen „exponentially
  with more time/compute" (Zeile 450) und Dolmas Ziel 1e-15: mit optimalem k faellt die Rate
  exponentiell in **Bits je Element** (nicht in Rechenzeit allein), 1e-15 kostet 71,8879 Bits je
  Element und k* = 49,83, jede Dekade 4,7925 Bits und 3,3219 Hashes; k = 1 braeuchte rund 10¹⁵ Bits
  je Element. Nichts davon steht in der App.
- Push nach `origin/main` bleibt Entscheidung des Menschen.
- Der Iteration Counter wurde erhoeht, da der Run ueber einen Scheduled Task startete.

## v177 - 2026-11-19 - zwei Nenner, zwei Indizes (L17 Zeile 555, A5 Gl. (27))

- Status: abgeschlossen, geplanter Lauf, Zaehler 55 -> 56, gebaut auf dem Kettenkopf v176
  (`1cbf0d6`) per `git worktree add -b` im Scratchpad; der zugewiesene Worktree stand auf v136 plus
  Leseposition-Sync (`781cdad`), also 40 Commits hinter dem Kopf. Ahnenpruefung ueber alle
  `refs/heads` und `refs/remotes`: keine Spitze ausserhalb des Kopfs. Keine laufende Codex-Session
  (Haupt-Checkout seit dem 6. Oktober unberuehrt, seine uncommittete Arbeit unangetastet).
- **v176s notierter Kandidat nachgemessen und gebaut.** Lecture 17 Zeile 555 (Trace S. 11) steht
  unter dem Lauf mit `deltas_mode = "normalized_rewards"` und begruendet die Std-Normalisierung mit
  dem Laengenbias: „variants like Dr. GRPO do not perform this normalization to avoid length bias
  (not an issue here since all responses have the same length. [Liu+ 2025]".
- **Der Befund, an den Indizes ablesbar.** A5s Gleichung (27) (§4.1.7, S. 12) druckt beide Faktoren
  in einer Zeile: `std_i` traegt nur den Prompt-Index und ist fuer alle G Antworten einer Gruppe
  dieselbe Zahl, `len(y^(i,j))` traegt zusaetzlich den Antwort-Index und ist innerhalb der Gruppe
  verschieden. Zeile 555 begruendet also eine Aenderung am Faktor mit Index i mit dem Bias des
  Faktors mit Index j. Benotet wird beides getrennt: `think_about_length_normalization` (1 P.,
  S. 27) und `think_about_advantage_normalization` (2 P., S. 29), zusammen **3 Punkte reiner
  Diskussionsabgabe**, beide mit der ausdruecklichen Frage nach „specific settings or examples".
- **Was die App hatte.** Das Lab `advantage-normalizers` rechnete nur das **Gesamtgewicht**
  (`advSeqWeights`) und druckte darunter das Versprechen „Das ist der ganze Inhalt von
  think_about_length_normalization" - obwohl A5 §4.1.7 die andere Spalte selbst ausschreibt
  („tokens in longer sequences are downweighted relative to tokens in shorter sequences"). Ein Scan
  ueber alle Stringliterale von 40 bis 2600 Zeichen fand **18 Strings** mit einem
  Normalisierungs- *und* einem Vorzeichenwort, aber **keinen**, der die Antwortlaenge mit dem
  Vorzeichen des Advantage koppelt; die einzige Stelle, die die Laengengewichtung ueberhaupt nennt
  (`grpo`s misconception), tut es ohne Vorzeichen und ohne Zahl. Die
  MaxRL-Begriffserklaerung nannte „um Laengenverzerrungen zu minimieren" / „to prevent length skew"
  als Zweck eines Normalisierers, der die Schwierigkeit gewichtet, und widersprach damit ihrem
  eigenen Beispiel zwei Saetze spaeter. Null Treffer fuer `1,511858`, `4/√7`, `Schwierigkeitsbias`,
  `question-level`.
- **Die Rechnung, an A5s Defaults** (ein Prompt, G = 8, Dr. GRPO, L_max = 512, Z = 4096, Laengen
  128 und 512 im Wechsel, zwei richtige Antworten, mu = 0,25): „sequence" macht das Gesamtgewicht
  flach (3/32 = 0,09375 bzw. −1/32 = −0,03125 bei beiden Laengen) und laesst das Tokengewicht mit
  1/L fallen (3/4096 = 0,000732421875 gegen 3/16384 = 0,00018310546875); „constant" macht das
  Tokengewicht flach und laesst das Gesamtgewicht mit L steigen (3/128 = 0,0234375 gegen
  3/32 = 0,09375). **Das Verhaeltnis ist jedes Mal 4 = 512/128, und keine der beiden ist
  laengenfrei**, denn Gesamtgewicht ist Tokengewicht mal Laenge. Zwischen den beiden liegt in
  beiden Spalten derselbe Faktor L_max/L_ij, also sind sie auf einer Antwort mit L_ij = L_max Zahl
  fuer Zahl gleich - **„constant" ist „sequence", bei dem jede Antwort gezaehlt wird, als haette
  sie L_max Token**.
- **Pointe 1 - erst das Vorzeichen macht daraus einen Anreiz.** Eine falsche Antwort von 128 auf
  512 Token zu verlaengern laesst bei „sequence" die Gesamtstrafe unveraendert und teilt die Strafe
  je Token durch genau 4; bei „constant" bleibt die Strafe je Token dieselbe und die Gesamtstrafe
  vervierfacht sich. Also: „sequence" bevorzugt kurz-und-richtig sowie lang-und-falsch, „constant"
  lang-und-richtig sowie kurz-und-falsch. **Dr. GRPOs fester Nenner nimmt die Laengenpraeferenz
  nicht weg, er dreht ihr Vorzeichen** in die gewollte Richtung; A5s Default ist „sequence".
- **Pointe 2 - die Spannweiten stehen umgekehrt zur Begruendung.** Der Schwierigkeitsfaktor
  1/std_i ist bei binaerem Reward 1/√(K(G−K)/(G(G−1))), symmetrisch in K und G−K (also Unsicherheit
  statt Schwierigkeit) und bei G = 8 insgesamt nur **4/√7 = 1,511858** weit (1,870829 bei K = 4 bis
  2,828427 bei K = 1 oder 7). Der Laengenfaktor ist nur durch `sampling_max_tokens` = 512 gedeckelt.
  Die groessere Spanne gehoert dem Faktor, den Zeile 555 nennt, die kleinere dem, den sie aendert.
- **Pointe 3 - Lecture 17s eigener Lauf kann keinen der beiden Bias zeigen.**
  `prompt_length = response_length = 3` und `compute_loss(mode="naive")` teilt durch die Konstante
  3·10·3 = 90, also L_max/L_ij = 1 in allen 100·10 = 1000 Schritten - den Teil sagt der
  Klammerzusatz der Zeile selbst. Und `sort_inclusion_ordering_reward` liest den Prompt im
  Ordnungsterm gar nicht und im Inklusionsterm nur, wie viele seiner Token vorkommen, weshalb die
  drei Prompts [1; 0; 2]; [3; 2; 4] und [1; 2; 3] ueber ihre je 5³ = 125 Antworten **eine einzige
  Rewardverteilung** teilen: mu = 333/125 = 2,664 und Populations-Std √(9986/15625) = 0,799440
  (Gegenrichtung geprueft: ein Prompt mit zwei verschiedenen Token hat eine andere Verteilung).
  Was `normalized_rewards` dort umgewichtet, ist das Rauschen von std_i ueber zehn Rollouts - und
  ein je Schritt gleicher Faktor kuerzt sich unter Adam in m̂/√v̂ heraus.
- **Neue Formelkarte `length-vs-difficulty-bias`** (DE/EN, Antwortschluessel, Quellen A5 S. 12, 27,
  29 · L16 S. 35 · L17 S. 7, 9, 11), kuratiert in L16 (nach `group-mean-rescaling`), L17 (nach
  `group-mean-variance`), im Concept `grpo-variants` (nach `pruning-denominator`) und im
  Schnellpfad-Schritt `a5-variants`. 123 -> **124 Formeln**. Akkordeon-Kommentar jetzt
  124/384/118/142/388.
- **Lab `advantage-normalizers`: die zweite Spalte.** Neue Funktion `advTokenWeights`, eine
  Tabellenzeile „Gewicht je Token kurz/lang" je Variante, im Laengenabschnitt zusaetzlich das
  Verhaeltnis der Tokengewichte und der Faktor L_max/L beider Antworten; das Versprechen „der ganze
  Inhalt von …" ist korrigiert und nennt jetzt beide Spalten, das Vorzeichen und die Umkehrung.
- **Vier Prosastellen korrigiert** (je DE und EN): MaxRL-Begriff, `grpo-variants.pitfalls[0]` und
  `grpo.details[1]`; die letzten zwei ordnen jetzt jeden Knopf seinem Index zu.
- **Neuer Guard-Block `card length vs difficulty bias`** (415 Pruefungen, 133 -> **134 Bloecke**).
  Referenzweg anders als Karte und Lab: A5s zwei Aggregationsregeln als Summen ueber Token gebaut,
  das Gewicht eines einzelnen Tokens als **zentrale finite Differenz** der Summe in seiner
  Logwahrscheinlichkeit gemessen - nichts darin schreibt 1/L, L/Z oder L_max/L hin. Gehalten:
  welche Spalte jede Regel flach macht und dass die andere es nicht ist, der Faktor in beiden
  Spalten, die Identitaet am Deckel und ihr Ausbleiben daneben, alle vier Vorzeichen-Praeferenzen
  aus der Messung, die Std-Leiter durch `advSampleStd` des Labs, der Spannenvergleich der Pointe,
  Lecture 17s Verteilung per Enumeration mit Gegenbeispiel, jede Beispielzahl in beiden Sprachen in
  Reihenfolge mit in der anderen Sprache gelesener Fundstellenzahl, der Antwortschluessel separat,
  die neun Rechenschritte samt gedruckten Nummern, die neue Lab-Spalte gerechnet und gerendert,
  das alte Versprechen als abwesend, die Prosakorrekturen mit altem Wortlaut als abwesend, und
  sechs Fixtures mit Kontrolle.
- **Mutationstest: 50 Mutationen, 47 gefangen, 0 entkommen, 0 inert, 3 gruene Kontrollen**,
  Kontrolle vor und nach dem Lauf gruen (Schlankfassung ~0,9 s je Lauf). Vier Blindstellen zeigte
  erst der erste Lauf: gedruckte **Schrittnummern** standen nicht in der Reihenfolgepruefung;
  Lecture 17s Zahlen waren gerechnet und **nie in der Prosa nachgeschlagen**; die vier
  Vorzeichen-Paarungen wurden im **Feldverbund** gesucht, sodass eine im Beispiel verlorene noch im
  Antwortschluessel stand; und die Spanne als **Quotienten** zu schreiben druckt beide Randsprossen
  zweimal, also war eine einzelne Aenderung unsichtbar - derselbe Grund traf den
  Antwortschluessel, der zunaechst gar nicht gelesen wurde. Eine Mutation war **inert und ihr Grund
  ist gemessen**: `torch.std`s Nenner G−1 gegen G ist ein **gemeinsamer Faktor** und kuerzt sich in
  Symmetrie, Monotonie *und* Spanne heraus; die Konvention ist nur an den **absoluten** Sprossen
  pruefbar, und die externe Quelle dafuer ist die Karte selbst. Dass die `sources`-Pruefung dem
  neuen Block gehoert, ist mit einer Umsortierung bewiesen, die der Prefix durchlaesst.
- **Unterwegs fing ein aelterer Block eine echte Asymmetrie:** `worked steps` meldete 41 gerechnete
  Schritte im deutschen Beispiel gegen 40 im englischen - „bei K = 4 ist std = 0,534522" gegen
  „at K = 4 the std **is** 0.534522", also eine Gleichung, die nur der deutsche Leser sieht.
  Englisch auf „the std = 0.534522" gezogen. Ausserdem meldete der Renderer-Sweep im ersten Lauf
  sofort, dass `advTokenWeights` in den beiden Namenslisten der Render-Harness fehlte, und
  `card kimi length` verlangte wie vorgesehen, die Karten hinter `kimi-length-reward` in
  `grpo-variants` **namentlich** zu erweitern (ein Tripwire, kein gepinnter Index - sein eigener
  Kommentar sagt das). `card pruning denominator` pinnte dieselbe Liste dagegen auf ihren
  **letzten** Eintrag - genau der in der Audit-Notiz beschriebene Fall, in dem ein Index „es ist
  die neueste Karte" meint. Er wurde **nicht weitergeschoben, sondern auf die Abhaengigkeit
  umgeschrieben** (hinter dem Varianten-Tripel, nie Primer des Concepts).
- **Kein Browsertest** (unbeaufsichtigt gesperrt). Ersatz headless durch die Renderer der Seite
  selbst: die Karte in `formulaPrimerMarkup`, `formulaLearningSequence`, `formulaMarkup` und dem
  Selbstcheck-Pfad des Akkordeons in beiden Sprachen (10.463 und 10.359 Zeichen Lernsequenz), alle
  13 Prosazahlen im gerenderten Markup nachgewiesen, kein `undefined`, kein `NaN`, kein
  uninterpoliertes Template, acht deutsche Sondenwoerter im englischen Render abwesend; dazu je
  Sprache 20 Zustaende des Variantenmodus mit 148 Tokengewicht-Zellen, Zelle fuer Zelle aus dem
  Markup gelesen. Der Scanner ist als sehend belegt (zwei injizierte Defekte einzeln gemeldet).
- Volle Suite gruen: **134 Bloecke, exit 0**, 360 s (Kettenkopf 133, ebenfalls 360 s).
- Cache-Bump auf **v154**; README 123 -> 124 Formeln.
- **Naechster gemessener Kandidat:** L14 Bloom-Filter, `FP/(TP+FP)` statt FPR (seit v175 offen).
  Push nach `origin/main` bleibt Entscheidung des Menschen.
- Der Iteration Counter wurde erhoeht, da der Run ueber einen Scheduled Task startete.

## v176 - 2026-11-17 - die Baseline, die aus der Gruppe selbst kommt (think_about_rfts zweite Frage)

- Status: abgeschlossen, geplanter Lauf, Zaehler 54 -> 55, gebaut auf dem Kettenkopf v175 (`df8b19f`)
  per `git worktree add -b` im Scratchpad; der zugewiesene Worktree stand auf v136 plus
  Leseposition-Sync (`781cdad`). Ahnenpruefung ueber alle `refs/heads` und `refs/remotes`: keine
  Spitze ausserhalb des Kopfs. Keine laufende Codex-Session (Haupt-Checkout seit dem 6. Oktober
  unberuehrt, die uncommittete Arbeit dort unangetastet).
- **v175s notierter Kandidat nachgemessen und gebaut.** `think_about_rft` (A5 §5.2, S. 27, 2 Punkte)
  stellt drei Fragen an die Gleichungen (35) und (36); v175 beantwortete die erste mit (G-1)/G.
  Die zweite - welcher Schaetzer weniger streut - rechnete die App nur fuer eine **Konstante**:
  A5s Problem (baseline_calcs) (S. 9-10) vergleicht b = 0 gegen b = p und b = 1 - p, und Teil (c)
  findet die Schwelle p = 2/3. Das Handout fuehrt die Gruppenmittel-Baseline erst auf der
  **naechsten** Seite ein (Gl. (20)) und rechnet ihre Varianz nie - und die App hat die Einladung
  mitgenommen: die Transferantwort des Labs `baseline-variance` nannte die Konstante b = p
  „das Gruppenmittel" und ihr 64-Faches dessen Preis.
- **Der Befund, exakt loesbar.** Bei binaerem Reward und G Antworten auf denselben Prompt schrumpft
  jeder Schaetzer auf eine Zahl: RFT meldet K(1-p), Dr. GRPO meldet **K(G-K)/G** - die Zahl der
  geordneten Paare aus Treffer und Fehlschlag, **ohne jedes p**. Erwartungswerte G·p(1-p) gegen
  (G-1)·p(1-p), also v175s Faktor; vergleichbar ist deshalb die **relative Varianz** Var/E², die
  zugleich unabhaengig von der Parametrisierung ist. Geschlossen:
  Var/E²(RFT) = (1-p)/(G·p), monoton fallend; Var/E²(Dr. GRPO) = 1/(G·p(1-p)) - (4G-6)/(G(G-1)),
  **symmetrisch in p und 1-p**, weil sie von p nur ueber v = p(1-p) abhaengt. Gleichsetzen gibt
  (3G-5)u² - (4G-6)u + (G-1) = 0 in u = 1-p mit der einzigen Wurzel (G-1)/(3G-5), also
  **p* = 2(G-2)/(3G-5)**: 0 bei G = 2, **12/19 = 0,631579** bei A5s group_size = 8, Grenzwert 2/3.
  Teil (c)s 2/3 ist der Grenzwert fuer unendlich viele Antworten je Prompt, nicht die Antwort fuer
  acht Rollouts.
- **Und die Asymmetrie ist die Pointe.** Bei G = 8 ist der groesste Gewinn des Gruppenmittels
  49/13 = 3,769231 (bei p = 6/13), der Verlust bei p = 0,9 schon 466/7 = 66,571429 und bei p -> 1
  unbeschraenkt. Am schweren Rand verschwindet der Gewinn ebenfalls: das Verhaeltnis geht fuer
  p -> 0 gegen (1-p)² -> 1. Der Mechanismus: bei p = 0,875 sind 34,36 % der Gruppen einstimmig,
  dort ist jeder Advantage null und der Schaetzer meldet exakt nichts - das Signal kommt aus den
  seltenen gemischten Gruppen, und seltene grosse Werte sind Varianz. Bei G = 2 streut das
  Gruppenmittel an allen 99 Gitterpunkten mehr als RFT.
- **Neuer Lab-Modus D in `baseline-variance`** („Das Gruppenmittel ist keine Konstante ·
  think_about_rft"): Regler „Antworten je Prompt G" (2, 4, 8, 16, 64; Vorauswahl 8), die ganze
  p-Leiter in drei Spalten (RFT, Dr. GRPO, Orakel b = p) mit Anteil stiller Gruppen, Urteil und
  Faktor je Zeile, markierten Verlustzeilen und fuenf Kennzeilen (p*, Teil (c)s 2/3, Boden
  2/(G(G-1)), groesster Gewinn, Zahl der Verlustzeilen) plus Gegenrechnung ueber K ~ Bin(G, p).
  Der Regler n ist dort inert und wird ausgeblendet (neues `bvNField`). Fuenfte
  Kurzcheck-Frage (`bvCheckGroup`).
- **Zwei Prosastellen korrigiert, die die Verwechslung trugen:** die Transferantwort des Labs
  (jetzt „Die Konstante b = p kostet dort das 64-Fache" plus das eigene 66,57-Fache des
  Gruppenmittels) und die dritte Antwortoption der Kurzcheck-Frage 3; die Fehlannahme des Labs
  nennt jetzt 2(G-2)/(3G-5).
- **Neue Formelkarte `group-mean-variance`** (DE/EN, Antwortschluessel, Quellen A5 S. 9-10, 27 ·
  L17 S. 7-8), kuratiert in der Lecture-17-Station (nach `group-mean-rescaling`), im Concept
  `policy-gradient` (nach `baseline-two-states`) und im Schnellpfad-Schritt `a5-variants`.
  122 -> **123 Formeln**. Akkordeon-Kommentar jetzt 123/380/116/141/384.
- **Neuer Guard-Block `card group mean variance`** (24.038 Pruefungen): Referenz ueber **ganze
  Rewardvektoren** bis G = 12 (mu aus dem Vektor, jede Antwort mit dem Score einer Bernoulli(p)
  gewichtet) - ein anderer Rechenweg als die geschlossenen Formen des Labs. Gehalten werden: die
  Identitaet K(G-K)/G vektorweise und p-frei, Mittelwert und relative Varianz gegen die Referenz
  auf der Leiter und auf einem 199-Punkte-Gitter, die Invarianz unter Reparametrisierung (und dass
  die rohe Varianz sich dabei bewegt), Symmetrie und ihr Fehlen in beide Richtungen, die Schwelle
  per Bisektion fuer **jedes G von 2 bis 64** samt Monotonie und Grenzwert, die G-Freiheit von
  Teil (c)s 2/3, der Boden 2/(G(G-1)), der groesste Gewinn 49/13 bei 6/13, die stillen Gruppen,
  10 Renderzustaende zellweise in DE und EN samt Spaltenreihenfolge und markierten Zeilen, die
  Prosazahlen beider Sprachen mit **gegenseitig gelesener Fundstellenzahl**, die Richtung jedes
  Faktors, die beiden korrigierten Prosastellen, Frage 5 und fuenf Fixtures mit Kontrolle.
- **Mutationstest: 53 gefangen, 0 entkommen, 0 inert, 3 gruene Kontrollen**, Kontrolle vor und
  nach dem Lauf gruen (Schlankfassung ~0,25 s je Lauf). Der erste Lauf hatte **8 Entkommer**, und
  jeder nannte eine eigene Blindstelle: (1) ein Score, der am falschen Ausgang gelesen wird, ist
  ein **konstanter Faktor** und in der relativen Varianz unsichtbar - seitdem wird auch der
  Mittelwert gehalten; (2) die Klammer `Math.max(0, ...)` wird erst bei G = 64 gebraucht, bei
  G = 8 landet die Summe auf exakter Null; (3) die erwarteten **Spaltenbeschriftungen** standen im
  Guard als Lesung aus derselben Liste, die der Mutant vertauscht - jetzt stehen sie als eigene
  Konstante; (4) bis (8) waren alle dieselbe Luecke: **Anwesenheit einer Zahl genuegt nicht**, weil
  dieselbe Zahl im Beispiel mehrfach steht. Geschlossen ohne getippte Zahlen: die Fundstellenzahl
  jeder Figur wird in **der anderen Sprache** gelesen, also faengt sie eine Aenderung in einer
  Sprache, und die Forderung, dass die Schreibweise der Referenz ueberhaupt vorkommt, faengt eine
  in beiden.
- Die Toleranz des Zellenvergleichs ist gemessen statt angenommen: 1/128 bei G = 64 und p = 2/3
  liegt genau auf der Rundungsgrenze und verbraucht **99,8004 %** des halben Anzeigeschritts, den
  der Vergleich zulaesst; alles andere liegt weit darunter.
- Unterwegs fingen aeltere Bloecke vier Stellen: die Reihenfolge der `formulaRefs`-IDs beider
  Sprachen, eine Quelle (`l16`), die keine Lecture kuratiert, eine Prosazahl mit zu wenigen
  Stellen (0,6316 gegen die angezeigten 0,631579) und die Zaehlungen des Akkordeon-Kommentars.
- Kein Browsertest (unbeaufsichtigt gesperrt). Ersatz headless: alle 5 G-Zustaende des neuen Modus
  in DE und EN gerendert und zellweise gelesen, EN auf deutsche Woerter geprueft; die volle Suite
  rendert den Modus zusaetzlich durch `labMarkup`/`initLab` der Seite selbst in beiden Sprachen.
- Volle Suite gruen: **133 Bloecke, exit 0**, 386 s (Kettenkopf 132).
- Cache-Bump auf **v153**; README 122 -> 123 Formeln.
- Commits: `2525f82` (Inhalt), `c49784c` (Report), `HEAD` (dieser Nachtrag).
- **Naechster gemessener Kandidat:** L17 Zeile 555 (Std-Normalisierung als Laengenbias bezeichnet),
  danach L14 Bloom (FP/(TP+FP) statt FPR). Push nach `origin/main` bleibt Entscheidung des Menschen.
- Der Iteration Counter wurde erhoeht, da der Run ueber einen Scheduled Task startete.

## v175 - 2026-11-16 - das Gruppenmittel zaehlt die eigene Antwort mit (A5 Gl. (24), endliches G)

- Status: abgeschlossen, geplanter Lauf, Zaehler 53 -> 54, gebaut auf dem Kettenkopf v174 (`0ff8b89`)
  im zugewiesenen Worktree `trusting-bun-47f796` (Branch `claude/trusting-bun-47f796`, per
  `git merge --ff-only` von v136 aufgeholt). Ahnenpruefung ueber alle `refs/heads` und
  `refs/remotes`: keine Spitze ausserhalb des Kopfs; keine uncommittete Arbeit in den Worktrees der
  juengsten Laeufe. Keine laufende Codex-Session. Commits: `3d558e1` (Inhalt), Doku als Folgecommit.
- **v174s Kandidaten nachgemessen:** der A5-Format-Teilpunkt unter MaxRL ist hypothetisch (A5 §3.3
  gibt keine Teilpunkte); L17 `max_rewards` hatte 0 Treffer und ist mit diesem Lauf geschlossen
  (unter binaerem Reward exakt `rewards` = RFT); L17 Zeile 555 und L14 Bloom bleiben offen.
- **Der Befund:** A5 §4.1.5, Gl. (20)-(24), S. 11: die Gruppenmittel-Baseline erhaelt den
  Erwartungswert nur bis auf (G-1)/G. Die App nannte den Faktor nirgends (0 Treffer fuer (G-1)/G,
  leave-one-out, RLOO). Lecture 16, Folie 35 ("pretty close to reinforce w/ leave-one-out") ist
  exakt: r_j - mu = ((G-1)/G)(r_j - mu_-j). Das Lab `advantage-normalizers` druckte unter "G = 8 mit
  Stichproben-Std · was dein Code rechnet" die Grenzwerte mit getauschter Std-Konvention (Dr. GRPO 1
  statt 0,875; MaxRL 8 statt 4,8584 bei eta = 0,125; GRPO 2,8284 statt 2,1180), und der alte Guard
  zertifizierte genau das. Allgemein (binaer, Z = G, eps -> 0): w_G(eta) =
  E_{m~Bin(G-1,eta)}[A(1,m+1) - A(0,m)]; RFT 1, Dr. GRPO (G-1)/G, MaxRL (1 - (1-eta)^(G-1))/eta =
  abgebrochene Reihe von 1/eta, < G - 1; GRPO symmetrisch, <= (G-1)/sqrt(G) = 2,4749 bei G = 8;
  bei G = 2 sind alle Spalten flach.
- **Lab `advantage-normalizers`, Gewichtungsmodus:** Regler "Gruppengroesse G" (2, 4, 8, 16, 64, inf;
  Vorauswahl 8) statt der Std-Konvention; exaktes Gewicht bei endlichem G, Grenzfall bei inf;
  RFT-Spalte; Kasten "Der Gruppenmittelwert zaehlt die eigene Antwort mit"; G-abhaengige Saetze;
  MaxRL-Randverhaeltnis gerechnet (4,2511 bei G = 8 statt "genau das Siebenfache"); vierte
  Kurzcheck-Frage (think_about_rft); Symbol mu, Symbol G, Formelzeile und Dr_GRPO-Urteil korrigiert.
  Render coverage jetzt **21 Labs / 105.747 Zustaende**.
- **Neue Formelkarte `group-mean-rescaling`** (DE/EN, Antwortschluessel, Seiten A5 S. 11, 28-29 ·
  L16 S. 35 · L17 S. 7-8), kuratiert in L16 (nach `pruning-denominator`), L17 (nach
  `grpo-advantage`), Concept `grpo-variants` (nach seiner Primer-Karte) und im Schnellpfad-Schritt
  `a5-variants`. 121 -> **122 Formeln**. Akkordeon-Kommentar jetzt 122/377/115/140/381.
- **Neuer Guard-Block `card group mean rescaling`** (32.607 Pruefungen): Referenz ueber ganze Gruppen
  (jeder binaere Vektor bis G = 16, darueber K ~ Bin(G, eta)), anderer Rechenweg als das Lab;
  geschlossene Formen, Schranken auf einem 199-Punkte-Gitter, Annaeherung an den Grenzfall,
  Konventions-Kasten bei endlichem G, Identitaet je Antwort, Lecture 17s vier compute_deltas-Modi,
  120 Lab-Gewichte, 60 Renderzustaende zellweise in DE und EN samt Spaltenreihenfolge, Kartenzahlen
  in beiden Sprachen, Frage 4, fuenf Fixtures + Kontrolle. Der alte Block haelt nur noch den
  Grenzfall und Symmetrie/Monotonie bei jedem G.
- **Mutationstest: 54 gefangen, 0 entkommen, 0 inert, 2 Kontrollen gruen** (Schlankfassung, ~4 s je
  Lauf). Vertauschte Spaltenbeschriftungen waren als Blindstelle absehbar (Zellen werden nach
  Schluessel gelesen) und wurden vor dem Lauf mit einer Reihenfolgepruefung geschlossen.
- Unterwegs fingen aeltere Bloecke: die Reihenfolge der englischen Formelkarten, die README-Zahl der
  Formeln. Ein eigener Skriptfehler (der Ankerkommentar "Renderer guards" steht dreimal in der
  Suite) brach vor dem Schreiben ab.
- Volle Suite gruen: 132 Bloecke, exit 0, 331 s (Lauf vor der Reihenfolgepruefung) und
  326 s (finaler Lauf auf dem Commit-Stand, neuer Block 32.607 Pruefungen).
- Kein Browsertest (unbeaufsichtigt gesperrt). Ersatz headless: alle 60 Zustaende des
  Gewichtungsmodus in DE und EN gerendert, EN auf deutsche Woerter geprueft.
- Cache-Bump auf **v152**.
- **Naechster gemessener Kandidat:** think_about_rfts zweite Teilfrage - bei G = 8 hat Dr. GRPO nur
  fuer eta < 12/19 = 0,6316 die kleinere relative Varianz als RFT (bei eta = 0,875: 0,6786 gegen
  0,0179); `baseline-variance` rechnet nur mit dem Orakel b = p. Danach L17 Zeile 555, L14 Bloom.
- Der Iteration Counter wurde erhoeht, da der Run ueber einen Scheduled Task startete.

## v174 - 2026-11-15 - die Antwort, die mehr Credit bekommt (Lecture 17s Sortier-Rewards)

- Status: abgeschlossen, geplanter Lauf, Zaehler 52 -> 53, gebaut auf dem Kettenkopf v173
  (`87e7be2`) im zugewiesenen Worktree `suspicious-wilson-522915` (Branch
  `claude/suspicious-wilson-522915`, per `git merge --ff-only` von v136 aufgeholt). Ahnenpruefung
  ueber alle `refs/heads` und `refs/remotes`: keine Spitze ausserhalb des Kopfs; keine
  uncommittete Arbeit in den Worktrees der juengsten Laeufe. Keine laufende Codex-Session.
- **v173s erster notierter Hebel nachgemessen:** Lecture 17s `simple_task` (Trace-Zeilen 144-164)
  und seine zwei Rewards (`sort_distance_reward`, Zeilen 254-261; `sort_inclusion_ordering_reward`,
  Zeilen 264-276) kamen in der App null Mal vor, ebenso `simple_task` und `max_rewards`. A5 §3.3
  stand nur als "keine Teilpunkte" in der App, ohne Begruendung.
- **Der Befund:** Die Lecture inspiziert die sechs Werte nicht gedruckt (4, 1, 1 und 7, 3, 6) und
  lobt den zweiten Reward fuer die dritte Antwort [0, 3, 1, 2] - genau diese ist unter ihm eine
  Falle (keine Einzelaenderung verbessert, Ausweg-Ordnung 3), unter dem Distanz-Reward eine Stufe.
  Satz: eine Einzelaenderung kann nie beide Nachbarpaare reparieren (Ordnung +1 hoechstens, fuer
  jede Antwort), und auf einer Permutation kostet sie genau einen Inklusionspunkt - also ist jede
  der 23 unsortierten Permutationen unverbesserbar. Ziffern 0-7: R_dist 0 Fallen/0 Plateaus, R_io
  149 Fallen (2 strikt), R_bin 4.067 Plateaus. Aus [0, 3, 1, 2] ist eine bessere Ziehung unter R_io
  und R_bin exakt gleich wahrscheinlich ((1 - eps)(eps/7)^3 = 2,6239e-6 bei eps = 0,1), aber nur
  unter R_io sind 32,19 % schlechter. Trainingslauf (vocab 5, G = 10): Gruppen mit Signal 7,7181 %
  binaer gegen 99,8692 % / 99,9682 %.
- **Neue Formelkarte `partial-credit-landscape`** (DE/EN, Antwortschluessel, `l17`/`a5`), kuratiert
  in der Lecture-17-Station (nach `grpo-advantage`) und im Concept `rl-setup` (nach
  `expected-reward`). 120 -> **121 Formeln**.
- **Neues Lab `reward-landscape`** ("Teilpunkte im Reward: Signaldichte gegen Fallen", Modul rlvr,
  Lecture 17): Modus A (9 kuratierte Antworten x 3 eps, drei Reward-Spalten mit Reward, Anteil,
  Zerlegung, Klasse, beste Einzelaenderung, Ausweg-Ordnung, P(besser), P(schlechter), P(mind. eine
  bessere unter 10), dazu die Landschaftstabelle aller 4.096 Antworten), Modus B (G-Leiter 2-64:
  Verteilung, mittlerer Anteil, P(Optimum), P(Gruppe ohne/mit Signal), Klassen der 125 Antworten,
  die zwei anderen Trainingsprompts). Vier Kurzcheck-Fragen, LAB_CONCEPTS rl-setup/grpo,
  objektives Lab. 64 -> **65 Labs**.
- **Neuer Guard-Block `card partial credit landscape`** (18.897 Pruefungen): Prompt und drei
  Antworten einmal aus dem Trace, die Rewards aus dessen Python transkribiert; Antworten per
  Rekursion, Klassen per Nachbarschleife und globalem Maximum, Ziehungschancen ueber
  Hamming-Abstaende, Gruppenchance ueber die alternierende Binomialreihe, binaere Stille gegen
  p^G + (1 - p)^G; der Permutationssatz Aenderung fuer Aenderung; jede Prosa-Zahl aus der Referenz
  in DE und EN (Karte, Antwortschluessel, Transferantwort, Notizen, Beobachtungstext, Frage 3); 68
  Renderzustaende zellweise in beiden Sprachen, Klassen- und Zeilenwoerter gegen feste Woerter; fuenf
  Fixtures und eine Kontrolle. Dazu Eintrag im Render-Sweep: **21 Labs / 104.947 Zustaende**.
- **Mutationstest: 48 Mutationen gefangen, 0 entkommen, 0 inert, 2 Kontrollen gruen**
  (Schlankfassung, ~1 s je Lauf). Der erste Lauf hatte 1 Entkommer (vertauschte
  Zeilenbeschriftungen der Landschaftstabelle - die Zahlen stimmten, die Beschriftung las niemand)
  und 1 inerte Mutation (mehrdeutiger Anker im Test selbst); beide geschlossen.
- Unterwegs fingen aeltere Bloecke sechs Stellen: deutsche Woerter in den englischen Aliases, zwei
  fehlende EN-Eintraege (`nur`, zwei Funktionsnamen), ein Identitaetseintrag `Position`, der auf der
  Liste "in beiden Sprachen gleich" steht, die README-Versionszeile, der Akkordeon-Kommentar (jetzt
  121/373/113/139/377) und **ein echtes rohes `<` im Karten-expr**, das `formulaMarkup` ungeescaped
  einsetzt (jetzt `&lt;`). Der eigene Block fing eine eigene falsche Annahme (bei eps = 0,01 sind nur
  3,66 % schlechter; geprueft wird jetzt "schlechter ueberwiegt besser um Groessenordnungen").
- Kein Browsertest (unbeaufsichtigt gesperrt). Ersatz headless: beide Modi in DE und EN gerendert
  und gelesen; Render-Sweep und englischer Render ueber den echten Uebersetzer in der vollen Suite.
- Volle Suite gruen: **131 Bloecke, exit 0**, 319 s (Kettenkopf 130).
- Cache-Bump auf **v151**; README 120 -> 121 Formeln, 64 -> 65 Labs.
- Commits: `7092f2e` (Inhalt), `3c1f276` (Report).
- Offen / naechste Hebel (gemessen, nicht gebaut): L17 Zeile 555 (Std-Normalisierung als
  Laengenbias bezeichnet), L14 Bloom (FP/(TP+FP) statt FPR), L17 `max_rewards` (unter binaerem
  Reward gleich RFTs Indikator, unter Teilpunkten "das Gruppenbeste, wie schlecht es auch ist"),
  A5-Format-Teilpunkt c unter MaxRL (Gewicht 1/p -> (1 - c)/(c + (1 - c)p), gedeckelt bei
  (1 - c)/c). Push nach `origin/main` bleibt Entscheidung des Menschen.

## v173 - 2026-11-14 - der Nenner, der mitlernt (Lecture 17s freezing_parameters)

- Status: abgeschlossen, geplanter Lauf, Zaehler 51 -> 52, gebaut auf dem Kettenkopf v172
  (`0b0ce71`) im zugewiesenen Worktree `quizzical-hodgkin-0f8596` (Branch
  `claude/quizzical-hodgkin-0f8596`, per `git merge --ff-only` von v136 aufgeholt). Ahnenpruefung
  ueber alle `refs/heads` und `refs/remotes`: keine Spitze ausserhalb des Kopfs; die Worktrees der
  juengsten Laeufe (`modest-lamarr`, `dazzling-banach`) sauber. Keine laufende Codex-Session.
- **v172s erster notierter Hebel nachgemessen:** Lecture 17, `freezing_parameters` (Trace-Zeilen
  218-235) rechnet `ratio = p/p_old` mit p = p_old = sigma(w) bei w = 2 und inspiziert `w.grad`
  einmal ohne, einmal mit `torch.no_grad` - die PDF druckt die Werte nicht: **0 und
  1 - sigma(2) = 0,1192**. A5 schreibt dreimal, man muesse "a few lines to your training script"
  ergaenzen, um `old_log_probs` zu rechnen, und nirgends, dass sie keinen Graphen tragen duerfen.
  Die App meinte mit "eingefroren" ueberall nur den **Zeitpunkt** (Modus B, Vertrag "recompute");
  `no_grad` stand nur in zwei fremden Zusammenhaengen, und `rl-memory-copies` behauptete
  "an Speicher praktisch nichts" ohne die Bedingung, unter der das gilt.
- **Der Befund, per PyTorch 2.11 bestaetigt:** grad rho = rho * (grad log pi_theta - grad log pi_old).
  Eingefroren ist das am ersten inneren Schritt genau grad log pi_theta, also rechnen noclip, grpo
  und gspo dort exakt den Gradienten von none (Gradientennorm identisch). Mit Graph am selben theta
  ist rho als Funktion identisch eins: **Schritt 1 Gradient exakt 0 bei identischem Loss, Schritt 2
  RuntimeError "modified by an inplace operation"** (der Old-Graph der zweiten Gruppe haengt an
  Gewichten, die optimizer.step() veraendert hat). Vor jedem Schritt neu **und** mit Graph (oder
  on-policy mit Graph): Gradient 0 an jedem Schritt, nie ein Fehler, die Policy bewegt sich nie.
  Speicher: mit Graph haelt der Old-Forward mindestens M_logits(k = 1) = 262.144*V Byte fest -
  genau den Tensor, den gradient_accumulation_steps = 32 teilen soll.
- **Neue Formelkarte `ratio-freeze-gradient`** (DE/EN, Antwortschluessel, `l17`/`a5`), kuratiert in
  der Lecture-17-Station (nach `grpo-advantage`), im Concept `off-policy` (nach `importance-ratio`)
  und in `rlvr-systems` (nach `rl-memory-copies`). 119 -> **120 Formeln**. Lecture 17 bietet
  jetzt auch das Lab `rlvr-system-transfer` an.
- **Lab `rlvr-system-transfer` um Modus D erweitert** ("was eingefroren heisst - Zeitpunkt und
  Graph"): train_batch_size (256/64/32/8) x Zeitpunkt x Graph = 16 Zustaende, exakt statt Modell;
  Lecture 17s Beispiel (0 gegen 0,119203), die Schrittleiter des ersten Rollout-Batches, Schritte
  mit Lernsignal, davon korrigiert, Abbruch, Lernschritte ueber den Lauf (6.400 / 6.400 gegen 0),
  gleichzeitig lebende Old-Graphen; bei 256 sagt der Modus, dass der Zeitpunkt kein Regler ist.
  Vierte Kurzcheck-Frage, fuenfter Irrtum im Lab-Text.
- `rl-memory-copies` Beispiel (7) traegt jetzt die Bedingung "solange dieser Forward unter
  torch.no_grad laeuft" (DE/EN).
- **Neuer Guard-Block `card ratio freeze gradient`**: w einmal aus dem Trace, alles andere ueber
  eigene Wege - zentrale Differenzen auf 33 w-Werten, die Identitaet auf 120 Softmax-Faellen, die
  Schritt-1-Gleichheit von none/noclip/grpo/gspo auf 12 Sequenzen beider Vorzeichen (und ihr Ende,
  sobald die Policy sich bewegt), ein Replay der Trainingsschleife mit Versionszaehler je
  optimizer.step() gegen rsFreezePlan in allen 16 Zustaenden, 32 Renderzustaende zellweise
  zurueckgelesen, Kartenzahlen feldgebunden in beiden Sprachen, vier Fixtures und eine Kontrolle.
  Der Modus-C-Block zaehlt jetzt vier Modi, der Block `clip fraction` liest die
  Kurzcheck-Aufloesung mit optionalem viertem Feld; Accordion-Kommentar auf 120/371/112/139/374.
- **Mutationstest: 48 Mutationen gefangen, 0 entkommen, 0 inert, 2 Kontrollen gruen**
  (Schlankfassung, 1,7 s je Lauf). Der erste Lauf hatte 3 Entkommer und 1 inerte Mutation, alle
  echte Blindstellen: Erklaersatz der Speicherzeile ungeprueft; englische Statustexte ueber den
  Sprachpack verglichen und damit selbstbestaetigend (jetzt Schluesselwort je Status, fremde
  ausgeschlossen); `value="same"` steht auch in Frage 3 (jetzt im eigenen Select gelesen); eine
  doppelt stehende EN-Phrase. Zwei redundante Ausdruecke in `rsFreezePlan` vorher entfernt statt
  als aequivalent gezaehlt.
- Kein Browsertest (unbeaufsichtigt gesperrt). Ersatz headless: Modus D in DE und EN gerendert und
  gelesen; Render-Sweep und englischer Render ueber den echten Uebersetzer in der vollen Suite.
- Volle Suite gruen: **130 Bloecke, exit 0**, 311 s (Kettenkopf 129); render coverage unveraendert
  20 Labs / 104.569 Zustaende.
- Cache-Bump auf **v150**; README 119 -> 120 Formeln.
- **Gemessene naechste Hebel (nicht gebaut):** L17 Sortier-Rewards (dazu: konstante Antworten wie
  [2, 2, 2, 2] bekommen 4 von 7, mehr als [7, 2, 2, 5] mit 3 - ein lokales Optimum), L17 Zeile 555
  (Std-Normalisierung als Laengenbias bezeichnet), L14 Bloom (FP/(TP+FP) statt FPR).
- Report: `tmp/deep-review-2026-11-14-claude.md`. Commit: `c8466dd` (Inhalt, Lab, Guard, Doku).
  Kettenkopf ist der Branch `claude/quizzical-hodgkin-0f8596`.
- Der Iteration Counter wurde erhoeht, da der Run ueber einen Scheduled Task startete.

## v172 - 2026-11-13 - das Mass, das die Baseline nicht sehen kann (Lecture 17s zwei Zustaende)

- Status: abgeschlossen, geplanter Lauf, Zaehler 50 -> 51, gebaut auf dem Kettenkopf v171
  (`9215211`) im zugewiesenen Worktree `modest-lamarr-feb5ac` (Branch
  `claude/modest-lamarr-feb5ac`, per `git merge --ff-only` von v136 aufgeholt). Ahnenpruefung ueber
  alle `refs/heads` und `refs/remotes`: keine Spitze ausserhalb des Kopfs; die Worktrees der
  juengsten Laeufe (`dazzling-banach`, `wt171`) sauber. Keine laufende Codex-Session.
- **v171s notierter Hebel nachgemessen und ausgemessen:** die `@inspect`-Zeilen der neun Traces
  (312). L01, L02 (143,93 Tage; groesstes Modell auf 8 H100), L10 (Llama 2 13B komplett), L14
  (Bloom, DSIR, LSH) sind abgedeckt, L06 ist hardwareabhaengig, L08 trivial. Die Luecken liegen
  in Lecture 17.
- **Der Befund:** Lecture 17 (Zeilen 84-100) begruendet die Baseline mit `torch.std([11, 9, 0, 2])`
  = 5,323 gegen `torch.std([1, -1, -1, 1])` = 1,155. `torch.std` ist verschiebungsinvariant: fuer
  **jede** Konstante c druckt es 5,3229, die "naive" Zahl ist also schon die mit dem globalen
  Mittel 5,5 als Baseline. Der Schaetzer streut um die Null (Score je Zustand mit Mittelwert null),
  also zaehlt das zweite Moment: E[(R - c)^2] = innerhalb 1 + zwischen 20,25 + Versatz (5,5 - c)^2.
  Als Varianz: **51 ohne, 20,75 global, 0,5 je Zustand** (Faktoren 2,4578 und 102), Konstante 10:
  41, vertauscht: 81,5. Das Lecture-Verhaeltnis 85/3 : 4/3 = 21,25 ist genau global gegen
  zustandsweise. Policy: ein Logit je Zustand, pi(a1|s) = sigma(2 theta_s), Score +-1 (Autograd);
  Monte Carlo 200.000 je Baseline trifft. Zustandsmittel = varianzoptimal nur bei Gleichverteilung
  (bei q = 0,8: 9,4 statt 10,6).
- **Warum v141 es als abgedeckt fuehrte:** `baseline-variance` ist ein Ein-Zustands-Modell und dort
  tiefer als die Lecture (b* = 1 - p), traegt den Term zwischen den Zustaenden aber nicht - genau
  den Grund fuer ein Gruppenmittel je Prompt. Die Karte `advantage` sagte dazu nur "reduziert
  meist das Rauschen zwischen unterschiedlich schweren Prompts", ohne Zahl.
- **Neue Formelkarte `baseline-two-states`** (DE/EN, Antwortschluessel, `l17`/`a5`), kuratiert in
  der Lecture-17-Station und im Concept `policy-gradient` jeweils nach `advantage`. 118 -> **119
  Formeln**.
- **Lab `baseline-variance` um Modus C erweitert** ("Zwei Zustaende · Lecture 17s eigenes
  Beispiel"): fuenf Baselines x vier n = 20 Zustaende, je Stichprobe Beitrag und Richtung, die
  Zerlegung, Var_1, Var_n, Faktor gegen b = 0 und Lecture 17s `torch.std` daneben; vierte
  Kurzcheck-Frage. Render-Sweep: Modus C registriert, zehn neue Anker, die 18 alten Anker tragen
  den neuen (dort inerten) Regler - die volle Suite fing sie zuerst als "state not one the panel
  can produce".
- **Neuer Guard-Block `card baseline two states`**: Rewards einmal aus dem Trace, Score per finiter
  Differenz, `torch.std` mit Bessel gegen die zwei gedruckten Zahlen (Populationsform druckt sie
  nicht), Invarianz auf 161 Konstanten, Zerlegung und Unverzerrtheit auf 1.369 Baselines, Optimum
  per Rastersuche bei q = 0,5 und 0,8, Modus C zellweise zurueckgelesen, Lab-Funktionen auf 841
  Raster-Baselines, Kartenzahlen feldgebunden in beiden Sprachen.
- **Mutationstest: 59 Mutationen, 56 gefangen, 2 Kontrollen gruen, 1 aequivalent, 0 inert**
  (Schlankfassung 0,5 s je Lauf). Aequivalent: Versatz-Zeile mit b[1] statt b[0] - sie erscheint
  nur fuer Konstanten, und das beweist der Block. Zwei Entkommer des ersten Laufs haben den Block
  verschaerft (Raster fuer die Null-Beitraege; feldgebundene Phrasen statt Gesamttext).
- **Kein Browsertest** (unbeaufsichtigt gesperrt). Ersatz headless: Render-Sweep und englischer
  Render ueber den echten Uebersetzer, alle Modus-C-Zustaende.
- Volle Suite gruen: **129 Bloecke, exit 0**, 306 s (Kettenkopf 128). Unterwegs fingen drei
  aeltere Bloecke je einen echten Fehler: die Render-Sweep die 18 alten Anker ohne den neuen Regler,
  `card numerals` die Aliasse "5.323 1.155" in der deutschen Karte (deutsch gelesen
  Tausendergruppen, jetzt mit Komma), und `data value i18n` die Eigenschaft `title` der neuen
  Lab-Daten - `tr(x.title)` haette den Scan auf 82 anderswo uebersetzte Titel ausgeweitet; jetzt
  `heading`, der Scan haelt 723 Werte ueber 35 Eigenschaften. Accordion-Kommentar auf
  119/369/111/139/372. Render coverage 20 Labs / **104.569** Zustaende (vorher 98.329).
- Cache-Bump auf **v149**; README 118 -> 119 Formeln.
- **Gemessene naechste Hebel (nicht gebaut):** L17 `freezing_parameters` (Gradient exakt 0 ohne
  `no_grad`, sonst 1 - sigma(2) = 0,1192), L17 Sortier-Rewards (Teilpunkte: [0, 3, 1, 2] 1 gegen 6),
  L17 Zeile 555 (Std-Normalisierung als Laengenbias statt Schwierigkeitsgewicht bezeichnet), L14
  Bloom (`num_mistakes / (len(items) + num_mistakes)` ist FP/(TP+FP), keine FPR).
- Report: `tmp/deep-review-2026-11-13-claude.md`. Commit: `558e8f7` (Inhalt, Lab, Guard, Doku).
  Kettenkopf ist der Branch `claude/modest-lamarr-feb5ac`.
- Der Iteration Counter wurde erhoeht, da der Run ueber einen Scheduled Task startete.

## v171 - 2026-11-12 - die Zusicherung, die an ihren Seeds haengt (Lecture 14s MinHash-Toleranz)

- Status: abgeschlossen, geplanter Lauf, Zaehler 49 -> 50, gebaut auf dem Kettenkopf v170
  (`ce70024`) im zugewiesenen Worktree `dazzling-banach-a1b04c` (Branch
  `claude/dazzling-banach-a1b04c`, per `git merge --ff-only` von v136 aufgeholt, also **34
  Versionen zurueck**). Der Branch `claude/deep-review-v171` existierte schon auf derselben SHA wie
  v170, sein Scratchpad-Worktree war sauber und ohne Report: ein abgebrochener Lauf vom 11.11. ohne
  Arbeit, nichts zu bergen. Ahnenpruefung ueber alle `refs/heads` und `refs/remotes`: keine Spitze
  ausserhalb des Kopfs. Die uncommitteten Altstaende (Haupt-Checkout, `charming-mccarthy` 09.10.,
  `xenodochial-jones` 28.09., `frosty-swirles` 17.08.) sind bekannt und unberuehrt.
- **v170s notierter Hebel nachgemessen und bestaetigt.** Lecture 14 prueft ihr MinHash mit
  `assert abs(estimated_jaccard - jaccard) < 0.01` ueber n = 100 Seeds von `mmh3.hash`, an
  A = {1,2,3,4} und B = {1,2,3,5} mit J = 3/5. `estimated_jaccard` stand null Mal in der App, und
  **keine Stelle bezifferte den Fehler der Schaetzung**: die MinHash-Karte nennt eine Komponente
  „sehr verrauscht" und rechnet 80/100 = 0,8 ohne Streuung, `lsh-bands` sagt, nur MinHash sei eine
  Schaetzung, und rechnet nur die Bandkurve. A4 verlangt die Verification auf dem *wahren* Jaccard,
  und die App rechnete nie, warum.
- **Der Inhalt:** die Treffer sind Bin(100, 3/5), der Standardfehler ist 0,0490, die Toleranz also
  nur 0,2041 Standardfehler breit — und bei k = 100 ist 0,01 genau die Aufloesung 1/k, also laesst
  das strikte < von 101 Trefferzahlen nur **X = 60** zu. Bei zufaelligen Seeds haelt die Zeile mit
  **8,1219 %**. Sie haelt in der Lecture, weil die Seeds 0 bis 99 genau 60 Treffer geben; die
  naechsten neun Hunderterbloecke geben 57, 64, 64, 53, 62, 67, 58, 58 und 57, keiner besteht.
  Bei k = 1.000 haelt sie mit 46,0249 %, bei Lee+ 2021s k = 9.000 (derselbe Trace, Zeile 644) mit
  94,5869 %; die Normalnaeherung sagt 9.220 fuer 95 %, exakt pendelt die Wahrscheinlichkeit wegen
  des Gitters bis k = 9.300. **Die A4-Seite:** wer auf der Uebereinstimmungsrate statt auf dem
  wahren Jaccard entscheidet, laesst bei k = 100 und τ = 0,8 ein Paar mit J = 0,75 in 9,9530 % der
  Faelle durch und verpasst eines mit J = 0,85 in 10,6544 %.
- **Extern verifiziert, nicht nur hergeleitet.** MurmurHash3 x86_32 zweimal implementiert (Python
  und JS) und gegen **13 veroeffentlichte Vektoren** gehalten (SMHasher-Liste plus die beiden
  `mmh3.hash("foo")`-Beispiele der mmh3-Dokumentation); damit ist die Lecture-Zeile mit ihrer
  eigenen Hashfunktion nachgerechnet: Seeds 0 bis 99 geben **genau 60**. Ueber die erste Million
  Seeds halten **840 von 10.000** disjunkten Bloecken (8,40 % gegen exakt 8,12 %), die Gesamtrate
  ist 0,599171 — mmh3-Seeds verhalten sich wie unabhaengige Permutationen, die Praemisse der Lecture.
- **Ein Befund, den erst der Mutationstest zeigte:** `<` → `<=` in der Zusicherung ist in
  Gleitkomma **aequivalent**, weil 0,59 − 0,6 und 0,61 − 0,6 den Betrag 0,010000000000000009
  haben. Das strikte < ist also nicht der Grund, warum 59 und 61 durchfallen — exakt gerechnet
  liesse ≤ sie zu (dann 24,0345 %). Das steht jetzt in der Karte und ist vom Guard bewiesen.
- **Neue Formelkarte `minhash-error`** (DE/EN, Antwortschluessel, Quellen `l14`/`a4`, Kategorie
  Daten), kuratiert in der Lecture-14-Station und im Concept `dedup` jeweils nach `minhash`.
  117 -> **118 Formeln**. Der Kurzcheck fragt, was ein eigener gruener Test mit dieser Toleranz
  prueft und warum 0,02 kaum hilft (X = 59, 60, 61: 24,0345 %; drei Standardfehler: 99,7100 %).
- **Lab `lsh-bands` um Modus C erweitert:** „Wie genau die Schaetzung ist", Regler k (4, 12, 100,
  1.000, 9.000 — jede Stufe aus einer Quelle ausser 1.000), Seed-Block (0 bis 900) und τ;
  **150 Zustaende**. Die Lecture-Zeile laeuft live mit MurmurHash3 im Browser (eine Million Seeds,
  einmal je Sitzung, rund 40 ms), die Wahrscheinlichkeiten exakt aus der Binomialverteilung.
- **`lsh-bands` in die Render-Sweep aufgenommen: 19 -> 20 Labs**, 95.857 -> **98.329** Zustaende im
  englischen Render. Dafuer reichen die Stage-Funktionen jetzt ein Binding durch (`lshRead`), und
  das Ausblenden laeuft ueber `.hidden` statt `style.display`, damit die Sweep die Reglergruppen
  pruefen kann. Ausserhalb ihres Modus bieten Regler zwei Werte (2.472 statt 44.100 Zustaende).
  Der aeltere Block `lsh-bands` verlangte Stage-Aufrufe ohne Argument und ist auf drei Stages mit
  Binding nachgezogen.
- **Werkzeugbefund:** in `runInNewContext` kostet jede globale Namensaufloesung (`Math`,
  `Infinity`) ein Vielfaches — dieselbe Hashschleife lief dort in 3,2 s statt 41 ms. Ein lokaler
  Alias `LSH_IMUL = Math.imul` drueckt sie auf 0,5 s; im Browser ist es ohnehin schnell.
- **Neuer Guard-Block `card minhash error`** (6.361 Pruefungen): eigene MurmurHash3 in anderem Stil
  gegen die 13 Vektoren und gegen die des Labs ueber 896 Strings aller Restlaengen; die Million
  Flags byteweise gegen das Lab; jede Wahrscheinlichkeit **exakt in BigInt** (auch bei k = 9.000);
  die Toleranz in ganzen Zahlen (|100X − 60k| < k) und der Gleitkomma-Vergleich an jedem k bis 1.000
  und bei 9.000 als gleich bewiesen; die 95-%-Linie per Lanczos-lgamma bis k = 15.000 abgetastet;
  alle 150 Zustaende in beiden Locales gerendert und zwoelf Zellen je Zustand zurueckgelesen; die
  Kartenzahlen aus dem Modell abgeleitet und in beiden Sprachen in derselben Reihenfolge verankert.
- **Mutationstest: 62 Mutationen in zwei Laeufen, 57 gefangen, 3 Kontrollen gruen,
  2 aequivalent, 0 entkommen**, Kontrolllauf vor und nach jedem Lauf gruen, Schlankfassung rund
  7 s gegen gut 4 min. Aequivalent sind `<` → `<=` (der Gleitkomma-Befund oben, jetzt Inhalt und
  vom Guard ueber den ganzen Bereich bewiesen) und `length===1` → `<=1` im Verdikt (der Null-Zweig
  steht davor; ersetzt durch `length===0` → `<0`, gefangen). Ein Anker war doppelt — dieselbe
  Minimum-Zeile steht in einem anderen Lab — und wurde enger gefasst.
- **Kein Browsertest** (geplanter Lauf, `preview_start` unbeaufsichtigt gesperrt). Ersatz headless:
  Render-Sweep und englischer Render ueber 20 Labs, dazu die 150 Modus-C-Zustaende in DE und EN.
- Volle Suite gruen: **127 Bloecke, exit 0**, 297 s (Kettenkopf 126 Bloecke). Unterwegs fing der
  aeltere Block `card numerals` ein Python-Literal `< 0.01` in der deutschen Karte; die Stelle ist
  jetzt Prosa, das woertliche Zitat steht im Lab.
- Cache-Bump auf **v148**; README 117 -> 118 Formeln; Quellkommentar der Accordion-Route auf
  118/366/110/138/369.
- **v170s offene i18n-Frage gemessen und geschlossen (zweiter Commit).** Gemessen ueber alle
  Datenkonstanten, deren Eigenschaften ein Renderer als Wert an `tr()`/`localizedUi()` gibt, durch
  den echten Uebersetzer: **11 deutsche Strings erreichten einen englischen Bildschirm** — sechs
  `<option>`-Labels (`MBD_RULES`, `PS_BREAKS`, `SE_PROBES` ×2, `SE_TUNING` ×2) und fuenf Notizen
  von `DH_HORIZONS`. Keine Sweep konnte sie sehen. Alle 11 uebersetzt; neuer Block `data value
  i18n` haelt **703** Werte ueber 34 Eigenschaftsnamen fuer alle Labs, ein blinder Uebersetzer
  markiert alle 703. Mutationstest 5 von 5 gefangen, Kontrolle gruen; ein erster Entkommer (eine
  Konstante aus dem Scan genommen) ist durch die Forderung geschlossen, dass der Scan die 11
  Funde selbst erreicht. **Nur gemeldet:** `FC_PUBLISHED` wird nirgends gelesen (tote Daten).
  Volle Suite danach gruen: **128 Bloecke, exit 0**, 296 s.
- Report: `tmp/deep-review-2026-11-12-claude.md`. Commits: `9583ea1` (Inhalt, Lab, Guard),
  `1ff2257` (Datenwert-Uebersetzungen, Guard `data value i18n`, Doku). Kettenkopf ist der Branch
  `claude/dazzling-banach-a1b04c`.
- Der Iteration Counter wurde erhoeht, da der Run ueber einen Scheduled Task startete.

## v170 - 2026-11-10 - die View, die nichts sagt (Lecture 2s Stride-Zusicherungen)

- Status: abgeschlossen, geplanter Lauf, Zaehler 48 -> 49, Branch `claude/deep-review-v170`, gebaut
  auf dem Kettenkopf v169 (`267a6e5`). Der zugewiesene Worktree stand auf v136 (`781cdad` =
  `origin/main`), also **33 Versionen zurueck**; der Kettenkopf war in einem anderen Worktree
  ausgecheckt, deshalb `git worktree add -b` im Scratchpad. Ahnenpruefung ueber **alle**
  `refs/heads` und `refs/remotes`: **keine** Spitze ausserhalb des Kopfs, der zugewiesene Branch ist
  Vorfahre. Haupt-Checkout unberuehrt (6. Oktober), keine laufende Codex-Session.
- **v169s notierte Achse ausgemessen, und beide genannten Kandidaten verworfen.** Die Assert-Achse
  der neun Trace-PDFs hat 95 `assert`-Zeilen. `compression_ratio == 1` ist **bereits vollstaendig
  abgedeckt** — das Lab `compression-ratio` zitiert die Zeile und rechnet sogar die Pointe aus (auf
  reinem ASCII sind Byte- und Zeichen-Tokenizer an dieser Zahl nicht zu unterscheiden).
  `get_memory_usage(torch.empty(12288 * 4, 12288)) == 2304 * 1024 * 1024` ist offen, aber duenn:
  `numel · element_size` an GPT-3s Form, und die Einheitenfrage dahinter fuehrt die App schon
  sauber (62 `GiB`, 160 `MiB`). Wieder ein Beleg fuer [[cs336-metric-is-a-suspicion]].
- **Die Luecke lag im dritten rechnenden Cluster derselben Achse, den v169 nicht aufgefuehrt hatte:
  Lecture 2s Stride- und View-Zusicherungen.** Gegen den Kettenkopf standen `is_contiguous`,
  `same_storage`, `stride(0)`, `stride(1)`, die Fehlermeldung und der berechnete Index in beiden
  Dateien **je null Mal**. Vorhanden war die Prosa samt Adressformel `base + i·stride_i + j·stride_j`
  und **keine einzige gerechnete Zahl** — die Signatur aus [[cs336-inverted-question-gaps]].
- **Der staerkste Teil des Befunds ist, dass die App auf der falschen Seite eines Quellenwiderspruchs
  stand.** `DIAGNOSTIC` bot als **richtige** Antwort „view() schlaegt fehl, **weil die Strides nicht
  mehr zusammenhaengend sind**". Das ist bei m = n falsch, und **A1 widerlegt es im eigenen
  Handout**: `einstein_example3` ruft `view` auf einem nicht zusammenhaengenden Tensor auf und
  bekommt mit den Strides (3.072, 32, 1, 1.024) eine Sicht zurueck. A2 braucht die Eigenschaft
  dagegen wirklich und sichert sie: `assert x.is_contiguous()`. Vier Quellen, ein Widerspruch — und
  ein Antwortschluessel, der die falsche Lesart zertifizierte ([[cs336-mutation-test-blind-spots]]).
- **Der Inhalt ist, dass view nicht die Frage stellt, die man ihr unterstellt.** Nicht „ist dieser
  Tensor zusammenhaengend", sondern „laesst sich die verlangte Form mit den vorhandenen
  Schrittweiten beschreiben". Drei Regime: bei m = 1 oder n = 1 aendert sich nichts; **bei m = n
  gelingt view, kopiert nichts und liefert still die transponierten Werte** (das Ergebnis teilt
  sogar den Speicher mit dem Original); sonst wirft es. Die Ausnahme der Lecture ist kein Schutz,
  sondern ein Gluecksfall ihres Beispiels: **2 ≠ 3**. Und der stille Fall ist kein Randfall — jede
  T×T-Scorematrix und jede D×D-Projektion des Kurses liegt dort.
- **Eine Zahl traegt beide Haelften: F = gcd(m−1, n−1) + 1**, die Zahl der Eintraege, die stehen
  bleiben. `F = m·n` ist genau die Aussage „zusammenhaengend"; sonst sagt F, wie viele Werte eine
  Pruefung unveraendert sieht. **Die praktische Pointe:** Position 0 und Position m·n − 1 sind fuer
  **jedes** m und n feste Punkte, weil r = q = 0 und r = m−1, q = n−1 die Gleichung
  r·(n−1) = q·(m−1) immer loesen. Bei 768×1024 bleiben von 786.432 Eintraegen genau **2** stehen —
  und es sind `y[0,0]` und `y[−1,−1]`, die zwei Stellen, die ein Mensch zur Kontrolle ausdruckt.
- **Die Koinzidenz, die die zwei Behauptungen trennt:** 2×3 und 3×3 lassen beide exakt 33,3333 %
  stehen, und nur bei einem knallt es. Rate und Ausnahme sind also unabhaengig; im quadratischen
  Fall ist die Rate exakt 1/m. Der Guard zeigt, dass das eine gewoehnliche Kollision ist und keine
  Eigenschaft dieses Paars: **348** Formen des 40×40-Gitters teilen eine Rate mit einer anders
  beurteilten Form. **Und `reshape` ist keine andere Regel:** es kopiert genau dann, wenn `view`
  abgelehnt haette, repariert also die Ausnahme und nie die Reihenfolge — bei m = n kopiert es
  nicht einmal.
- **Extern verifiziert gegen PyTorch 2.11.0**, nicht nur hergeleitet: Lecture 2s Zusicherungen
  laufen durch, **A1s `einstein_example3` wurde verbatim ausgefuehrt** (die Strides und das
  Gelingen des letzten `view` sind gemessen), die drei Regeln stimmen an allen 144 waehlbaren
  Zustaenden mit PyTorch ueberein und F ueber 1.600 Formen mit einer Brute-Force-Enumeration.
  **PyTorch hat dabei einen eigenen Entwurf widerlegt:** der erste Ansatz behauptete, view gelinge
  genau bei Zusammenhang — der quadratische Fall gelingt ohne, und das ist seither der Kern.
- **Neue Formelkarte `view-order`** (DE/EN, Antwortschluessel, Quellen `l02`/`a1`/`a2`, Kategorie
  Systems), kuratiert in der Lecture-2-Station und als Beziehung im Concept `pytorch-tensors`.
  116 -> **117 Formeln**.
- **Eine falsche Antwort korrigiert.** `DIAGNOSTIC`s Option nennt jetzt in beiden Sprachen die
  Bedingung, die wirklich geprueft wird; die Erklaerung nennt den quadratischen Fall und verweist
  auf die Karte. Die zweite, aehnliche Frage („Warum **kann** view(-1) nach transpose
  **scheitern**?") ist korrekt und wurde nicht angefasst.
- **Lab `pytorch-debugger` um einen dritten Modus erweitert, nicht umgebaut.** „Modus C: welche View
  still danebengeht" mit drei Reglern (m, n, der Aufruf nach dem transpose), **144 Zustaende**; alle
  drei Regler bewegen etwas, Regel gegen inerte Regler eingehalten **und vom neuen Block selbst
  geprueft**.
- **`pytorch-debugger` in die Render-Sweep aufgenommen: 18 -> 19 Labs, 69.937 -> 95.857 Zustaende.**
  Das Lab war vorher von **keinem** Guard renderbar und in **keiner** Panel-Sweep — **deshalb
  erreichten 15 deutsche Strings seines eigenen Panels einen englischen Bildschirm**, und nichts
  sagte das. Alle 15 sind jetzt uebersetzt (PRD-Scope 11).
- **Zwei Werkzeugbefunde nebenbei.** (1) `ptVerdicts` ist rein (gemessen: byte-identisch bei
  Wiederholung und in umgekehrter Reihenfolge, `PT_FIXTURE` unveraendert), wurde aber bei jedem
  Reglerwechsel sechsmal neu gerechnet; memoisiert faellt die Sweep von 101 s auf **4,4 s**.
  (2) `declarationStart` kannte nur die weite `const NAME =`-Form — dieselbe Luecke, zu der
  `sliceDeclaration` schon einen Kommentar traegt; `PT_D`, `PT_N`, `PT_STEPS` und `PT_LR` sind eng
  geschrieben und sahen deshalb abwesend aus.
- **Neuer Guard-Block `card view order`** (18.265 Pruefungen, Suite 125 -> **126 gruene Bloecke**):
  jede Regel in beiden Richtungen ueber alle **1.600** Formen bis 40×40 statt nur der 36 des
  Panels; **F auf zwei Wegen erreicht** (gcd gegen einen unabhaengig geschriebenen Euklid, und
  Enumeration der Permutation), die beiden muessen an jeder Form uebereinstimmen; die beiden Ecken
  durch dieselbe Enumeration als fest **bewiesen**; alle vier Aufrufe hier aus der Regel abgeleitet
  und gegen das Lab an allen 144 Zustaenden gehalten; A1s Strides aus (64, 32, 32, 3) **hergeleitet**
  statt getippt; alle 144 Zustaende gerendert, acht Zellen je Zustand zurueckgelesen, der Anteil
  **aus den zwei Zahlen der Zelle selbst** nachgerechnet statt zweimal gerundet; 11 Tokens muessen
  ausserhalb der Karte null Mal stehen — **33,3333 bewusst nicht dabei**, weil das ein nacktes
  Drittel ist, das drei andere Karten zu Recht drucken.
- **Mutationstest: 45 Mutationen, 42 echte, 41 von diesem Block gefangen, 0 entkommen,
  0 unerklaert inert**, 3 Kontrollmutationen blieben gruen, Kontrolllauf vor und nach jeder
  Mutation gruen. Schlankfassung 3,7 s gegen 284 s. **Zwei Entkommer geschlossen:** (1) `view(−1)`
  gab `fixed` statt `total` zurueck und war **genuin inert** — die Funktion gelingt nur dort, wo der
  Tensor schon zusammenhaengend ist, und dort ist F = m·n nach der dritten Behauptung der Karte;
  die Gleichheit ist jetzt eine **gepruefte Invariante** des Regimes statt einer Koinzidenz zweier
  Schreibweisen, und die Mutation wurde ersetzt. (2) Die Verdikt-Prosa war nur per **Fragment**
  verankert: „Es knallt" ueberlebte eine geaenderte Interpunktion, die den englischen Zwilling
  kostet. Jetzt sind alle vier Verdikt-Saetze als ganze Saetze verankert und muessen einen
  ui-Eintrag haben. Eine Mutation (Lecture 2 verlaesst die Quellen) faengt der aeltere Block
  `lecture guides`, dem diese Invariante gehoert.
- **Kein Browsertest** (geplanter Lauf, `preview_start` unbeaufsichtigt gesperrt). Ersatz headless:
  die Render-Sweep faehrt **95.857 Zustaende ueber 19 Labs in beiden Sprachrichtungen**, dazu
  `panel i18n` und `renderer i18n`. DE/EN-Paritaet der Karte: gleiche Felder, 6 `vars` beidseitig,
  alle zehn Feld-Figurenfolgen identisch und in derselben Reihenfolge, **7 deutsche
  Komma-Dezimalstellen gegen 7 englische Punkt-Dezimalstellen** nach Abzug der Code-Formen.
- Volle Suite gruen: **126 Bloecke, exit 0**, 284 s (Kettenkopf 125 Bloecke, 237 s).
  Cache-Bump auf **v147**; README 116 -> 117 Formeln; Quellkommentar der Accordion-Route auf
  117/363/109/137/366.
- Report: `tmp/deep-review-2026-11-10-claude.md`. Commit: `c688b7c` (Inhalt und Report zusammen).
- Offener Rest fuer den Menschen: Push nach `origin/main` (steht weiter auf v136, inzwischen 34
  Versionen zurueck). Die Assert-Achse ist damit an ihrem dritten und letzten rechnenden Cluster
  abgearbeitet; was bleibt, sind Form- und Typzusicherungen ohne offene Frage. **Naechster
  pruefbarer Hebel derselben Art:** Lecture 14s `assert abs(estimated_jaccard - jaccard) < 0.01`
  ist die einzige `assert`-Zeile aller neun Traces mit einer **Toleranzkonstante**, also eine
  Aussage ueber einen Schaetzfehler statt ueber einen Wert; `estimated_jaccard` kommt null Mal vor,
  obwohl die App `minhash`, `jaccard` und `lsh-bands` fuehrt. **Notiert, nicht behoben:** ob
  weitere der 45 Labs ausserhalb der Render-Sweep dasselbe i18n-Problem haben wie
  `pytorch-debugger`, ist eine eigene, billig messbare Frage.
- Der Iteration Counter wurde erhoeht, da der Run ueber einen Scheduled Task startete.

## v169 - 2026-11-09 - der Gewinn, der zweimal gerechnet wird (Fusion hat zwei Buecher)

- Status: abgeschlossen, geplanter Lauf, Zaehler 47 -> 48, Branch `claude/deep-review-v169`, gebaut
  auf dem Kettenkopf v168 (`ffe18db`). Der zugewiesene Worktree stand auf v136 (`781cdad` =
  `origin/main`), also **32 Versionen zurueck**; `git switch` war nicht gesperrt, der Kettenkopf
  wurde direkt ausgecheckt. Die Ahnenpruefung ueber **alle** `refs/heads` und `refs/remotes` fand
  **keine** Spitze ausserhalb des Kopfs. Haupt-Checkout unberuehrt, keine laufende Codex-Session.
- **Vier Achsen gemessen, bevor gebaut wurde**, weil v167 die Zahlen- und v168 die Begriffsachse
  erschoepft haben. (1) **Problemabdeckung:** alle 122 eindeutigen `Problem (...)` der sechs
  Assignment-PDFs stehen im Markup, keines fehlt; die Mentionszahl hat einen strukturellen Boden
  bei 4 und unterscheidet deshalb nichts. (2) **v166s notierter Hebel A2 §8 wurde nachgemessen und
  verworfen** - die Kommunikationsschranken sind vollstaendig abgedeckt (Formeln `ring-allreduce`
  und `alternate-ring-allreduce`, ein Lab-Modus, der die Gleichungen (24) bis (30) dreimal
  wiederverwendet); der `memory.md`-Eintrag war veraltet und ist korrigiert. (3) **Neue
  Assert-Achse:** die neun Trace-PDFs sind ausfuehrbarer Python-Code mit **95 `assert`-Zeilen**, der
  haertesten Form einer Lecture-Behauptung; der ganze Intensitaets-Cluster (`intensity == B`,
  `round(accelerator_intensity) == 295`, `intensity == S*T/(S + T)`, `prefill_intensity == S/2`)
  ist abgedeckt. (4) **Quellenabdeckung je Lecture:** die duennste Stelle ist **l06 mit 3 Formeln**
  gegen 12 bei l02 - und dort lag die Luecke.
- **Die Luecke: beide Quellen rechnen den Gewinn der Kernel-Fusion aus, in zwei verschiedenen
  Buechern, und keines der beiden stand in der App.** Lecture 6 zaehlt unter „keep track of
  reads/writes" die fuenf Schritte eines naiven Softmax ab und summiert selbst zu
  `5MN + M reads, 3MN + 2M writes`, haelt das gegen `MN reads, MN writes` und notiert
  „speedup of 4x!". A2 §3.1 antwortet auf dieselbe Frage mit der Liste der Tensoren, die Autograd
  fuer eine RMSNorm aufhebt - sechs Eintraege, drei in voller Aktivierungsgroesse -, §3.1.1 mit
  derselben Liste nach `torch.compile`: drei Eintraege, einer in voller Groesse. Gegen den
  Kettenkopf standen `5MN`, `3MN`, `8MN`, `MKN`, `next_power_of_2`, `saved_tensors` und `pack_hook`
  in beiden Dateien **je null Mal**.
- **Der staerkste Teil des Befunds ist, was stattdessen dastand.** Die einzige bezifferte
  Fusionsaussage der App war ein **erfundenes Rundbeispiel** im Concept `fusion-tiling` (ein
  100-MB-Tensor, 600 MB gegen 200 MB), daneben die qualitative Zusammenfassung „Kernel Fusion
  reduziert Zwischenverkehr zum HBM" - eine Aussage ohne Zahl, die Signatur aus
  [[cs336-inverted-question-gaps]]. Und die App **kennt die beiden Sektionen**: der `purpose` von
  `activation-ledger` sagt „§3.1 schaut in eine RMSNorm, §3.1.1 fusioniert sie" - sie benutzt die
  beiden als Abgrenzung dafuer, was §3.2 zaehlt, und zaehlt sie selbst nie.
- **Der Inhalt sind nicht die Faktoren, sondern dass es zwei sind und sie an verschiedenen Groessen
  haengen.** Verkehr (8N + 3)/(2N) = 4 + 3/(2N): **M kuerzt sich exakt heraus**, Grenze 4 **von
  oben**. Speicher (3MN + 2M + N)/(MN + M + N): haengt sehr wohl an M, Grenze 3 **von unten**,
  Abstand (M + 2N)/(MN + M + N). b ist in beiden exakt frei und bewegt jede Bytezahl. Bei A2s Form
  (M = B·T = 2.048, N = D = 2.560, FP32): 167.796.736 gegen 41.943.040 Bytes = **4,0005859375**;
  62.941.184 gegen 20.989.952 Bytes = **30.733/10.249 = 2,9986340131**, Abstand zu 3 exakt
  **14/10.249**. Alles exakte Rationalzahlen, keine Toleranzkonstante, kein Seed.
- **Zwei Pointen.** Erstens ist die 4 der Lecture eine **Grenze und kein Wert**: der Faktor ist bei
  jedem endlichen N echt groesser als 4, bei N = 6 genau 4,25, und erreicht 4 nie. Zweitens stehen
  die beiden Buecher bei **M = 1 maximal auseinander** - Verkehr 4,0005859375, Speicher **exakt 2**,
  weil dann die Gewichtszeile so gross wie die Aktivierung ist und (4N + 2)/(2N + 1) = 2 fuer jedes
  N gilt. Dieselbe Fusion, Faktor 2 gegen Faktor 4. Dazu die Vorbedingung, an der das Ideal haengt,
  und die die Lecture selbst als `assert num_cols <= BLOCK_SIZE` hinschreibt: mit
  `next_power_of_2(2.560)` = 4.096 startet der Kernel 1.536 maskierte Lanes, **37,5 % Leerlauf, die
  in keinem der beiden Buecher vorkommen** (knapp ueber einer Zweierpotenz 49,975586 %).
- **Neue Formelkarte `fusion-ledger`** (DE/EN, Antwortschluessel, Quellen `l06` und `a2`,
  Kategorie GPU), kuratiert in der Lecture-6-Station und als Beziehung im Concept
  `fusion-tiling`. 115 -> **116 Formeln**.
- **Lab `kernel-contracts` um einen dritten Modus erweitert, nicht umgebaut.** „Modus C: was Fusion
  wirklich spart" mit drei Reglern (Zeilen M, Zeilenlaenge N, Bytes je Element), die **alle drei
  jede Bytezahl bewegen und keinen der beiden Faktoren** - der Leser dreht drei Knoepfe und sieht,
  dass M den einen Faktor nicht anfasst und den anderen sehr wohl. Regel gegen inerte Regler
  eingehalten und **vom neuen Block selbst geprueft**.
- **Eine Ordnungs-Assertion eines aelteren Blocks praezisiert.** `card tile group order` verlangte,
  dass `tile-group-order` **letztes** Element von l06s und von `fusion-tiling`s Formelliste ist;
  gemeint war „es ist die neueste Karte", und das hoerte auf zu stimmen, sobald eine neuere dazukam.
  Die Pruefung sagt jetzt, was sie meint: die Karte muss nach den Karten stehen, auf denen sie
  aufbaut. Die Lehre aus [[cs336-audit-status]] ist damit eingetreten statt nur gegriffen.
- **Neuer Guard-Block `card fusion ledger`** (3.634 Pruefungen, Suite 124 -> **125** gruene
  Bloecke): Lecture 6s fuenf Schritte in beide Richtungen (jedes Paar gegen seine Zeile *und* die
  fuenf gegen die Summen, zu denen die Lecture sie selbst addiert - nur die Summen zu pruefen haette
  eine Verschiebung zwischen zwei Schritten durchgelassen); beide Buecher hier neu geschrieben statt
  importiert und an allen 90 Zustaenden gegen die app-eigenen Funktionen gehalten; jede Freiheit in
  beiden Richtungen; beide Schranken mit Richtung *und* exakter Groesse; A2s gedruckte Zahlen aus der
  allgemeinen Formel reproduziert statt getippt; `next_power_of_2` als Eigenschaft geprueft; alle 90
  Zustaende gerendert und jede Zelle aus dem Markup zurueckgelesen; die zehn unterscheidenden Zahlen
  muessen ausserhalb der Karte in beiden Dateien null Mal stehen, und der Schnitt muss nachweislich
  etwas entfernt haben.
- **`kernel-contracts` in die Render-Sweep aufgenommen**: 17 -> **18 Labs**, 33.487 -> **69.937
  Zustaende** in beiden Sprachrichtungen. Das Lab war vorher **von keinem Guard der Datei
  renderbar**, obwohl es 25 Punkte von A2 beantwortet. Suite dadurch 163 s -> 237 s.
- **Mutationstest: 58 Mutationen, 55 echte, 55 gefangen, 0 entkommen, 0 unerklaert inert**, 3
  Kontrollmutationen blieben gruen, Kontrolllauf vor und nach gruen. Schlankfassung 0,5 s gegen
  237 s. **Zwei echte Entkommer des ersten Durchgangs geschlossen:** (1) zwei Bytebreiten genuegten
  dem Guard - an zwei Punkten ist „frei von b" nicht von „zufaellig gleich" zu unterscheiden, jetzt
  werden drei verlangt; (2) **die Verdikt-Prosa des Labs war unbewacht** - „lies strictly below 3"
  liess sich zu „lies around 3" abschwaechen, weil der Satz ein UI-String und kein Kartenfeld ist
  und die Kartenpins ihn nicht sehen. Neue Blindstelle fuer
  [[cs336-mutation-test-blind-spots]].
- **Kein Browsertest** (geplanter Lauf, `preview_start` unbeaufsichtigt gesperrt). Ersatz headless:
  alle 90 Zustaende in beiden Locales, 3.874 Zeichen je Render, kein `undefined`/`NaN`/Template,
  jede Zelle zurueckgelesen; dazu `english render` ueber 69.937 Zustaende und `panel i18n`.
  DE/EN-Paritaet der Karte: gleiche Felder, 6 `vars` beidseitig, **454 Ziffern in beiden**.
- Volle Suite gruen: **125 Bloecke, exit 0**, 237 s. Cache-Bump auf **v146**; README 115 -> 116
  Formeln; Quellkommentar der Accordion-Route auf 116/360/108/136/363.
- Report: `tmp/deep-review-2026-11-09-claude.md`. Commit: `c08ab4a` (Inhalt und Report zusammen).
- Offener Rest fuer den Menschen: Push nach `origin/main` (steht weiter auf v136). Die Assert-Achse
  ist mit diesem Lauf nur an ihrem Intensitaets-Cluster abgetastet, nicht ausgemessen. Naechster
  pruefbarer Hebel derselben Art: die uebrigen rechnenden Asserts der Traces, insbesondere
  `compression_ratio == 1` (Lecture 1, und die App fuehrt dafuer schon das Lab
  `compression-ratio`, was die Pruefung billig macht) und
  `get_memory_usage(torch.empty(12288 * 4, 12288)) == 2304 * 1024 * 1024`.
- Der Iteration Counter wurde erhoeht, da der Run ueber einen Scheduled Task startete.

## v168 - 2026-11-08 - die Konstante, deren Exponent nirgends steht (Lecture 11s scale_depth)

- Status: abgeschlossen, geplanter Lauf, Zaehler 46 -> 47, Branch `claude/deep-review-v168`, gebaut
  auf dem Kettenkopf v167 (`e0ec86f`). Der zugewiesene Worktree stand auf v136 (`781cdad` =
  `origin/main`), also **31 Versionen zurueck**; der Kettenkopf war in einem anderen Worktree
  ausgecheckt und dort sauber (letzte Beruehrung 23 h alt, keine laufende Codex-Session), deshalb
  wurde ueber `git worktree add -b` im Scratchpad gearbeitet. Die Ahnenpruefung ueber **alle**
  `refs/heads` und `refs/remotes` fand **keine** Spitze ausserhalb des Kopfs; der zugewiesene
  Branch ist Vorfahre von v167. Haupt-Checkout unberuehrt.
- **v167s notierter Hebel wurde nachgemessen und verworfen.** Lecture 3s Konsens-Tabellen
  (Vokabulargroessen) sind tatsaechlich eine Referenztabelle ohne Rechenweg - v167 hatte das selbst
  so eingeschaetzt, und die Pruefung bestaetigt es. Stattdessen wurde v167s Klassenaussage ernst
  genommen: offen sind nur noch Lecture-Aussagen **ohne** Zahl.
- **Das Analogon zum Zahlen-Sweep, auf Begriffe gefahren.** Alle `snake_case`- und
  `CamelCase`-Token ab sechs Zeichen aus den 23 Quell-PDFs gegen `index.html` + `i18n-en.js`:
  **849 Token fehlen**, fast alles Rauschen (Bibliotheksnamen, Datensaetze, Paper-Slugs). Vier
  Treffer stammen aus Lecture 11: `init_std`, `init_base`, `model_size`, `scale_depth`. Drei davon
  sind Einsetzzahlen. `scale_depth` ist es nicht.
- **Die Luecke.** Lecture 11s MiniCPM-Folie druckt „Scale_emb = 12, scale_depth = 1.4,
  init_std = 0.1, lr = 0.01". `scale_depth` kommt in **allen 17 Vorlesungs-PDFs genau einmal** vor,
  als dieses Literal, und der Exponent, den es multipliziert, steht auf keiner Folie - ohne ihn sagt
  die Konstante, *wo* der Stream landet, nicht *ob* er mit der Tiefe irgendwo landet. Gegen den
  Kettenkopf: `scale_depth`, `MiniCPM` und `Cerebras` je **null Mal** in beiden Dateien.
- **Der staerkste Teil des Befunds ist ein gedruckter Ausschluss.** Das Wort „Tiefenskalierung"
  stand in `index.html` **genau einmal**: im Fallstrick der Karte `mup-transfer` („gilt nicht
  automatisch fuer andere Optimizer, Tiefenskalierung oder anders definierte Parameterrollen").
  Die App nennt die Tiefenskalierung also einmal, um sie auszuschliessen. Die Breitenseite ist voll
  ausgebaut (`mup-derivation`, `mup-transfer` ueber r = M/M_0), `scaling-transfer` ist der
  IsoFLOPs-Offset-Fit und hat keine Tiefenachse. Umkehrung der Signatur aus
  [[cs336-metric-is-a-suspicion]]: nicht ein Versprechen, sondern ein Dementi markiert das Loch.
- **Neue Formelkarte `depth-residual-scaling`** (DE/EN, Antwortschluessel, Quellen `l11`/`a1`,
  Kategorie Scaling), kuratiert in der **Lecture-11-Station** (ihr Render-Zuhause) und als Beziehung
  im Concept `pre-post-norm`. **Beim Zaehlen aufgefallen und praezisiert:** eine Konzeptseite rendert
  nur die Formeln, die die Lecture kuratiert, *aus der der Leser kommt*. Lecture 3 kuratiert diese
  Karte nicht, also erscheint sie auf `pre-post-norm` nicht auf dem Standardpfad - deshalb blieb die
  Zahl „136 auf Konzeptseiten" unveraendert. Kein Defekt, sondern bestehende Praxis: 36
  Konzept-Formel-Eintraege verhalten sich schon so. Die naheliegende Reparatur (die Karte zusaetzlich
  in Lecture 3 kuratieren) ist geprueft und **verworfen**, weil alle 107 von Lectures kuratierten
  Formeln ihre Lecture selbst in `sources` nennen und Lecture 3 nicht in den Quellen dieser Karte
  steht. Beide Haelften sind im Guard gepinnt.
- **Der Inhalt ist nicht die Konstante, sondern welches Gesetz ihr Exponent schlagen muss.** Mit
  alpha = s*L^(-p): kohaerent (Laengen addieren) 1 + L*alpha*cos theta, L-frei bei **p = 1** mit
  1,7000000000; inkohaerent (Quadrate addieren) sqrt(1 + L*alpha^2), L-frei bei **p = 1/2** mit
  1,7204650534. Beide Fehlerbilder benannt: p = 1/2 kohaerent waechst weiter (3,4249 -> 7,8586,
  Faktor 2,294560), p = 1 inkohaerent **stirbt** (1,078579 / 1,010157 / 1,000638 bei 12 / 96 / 1536
  Bloecken), p = 0 laeuft unter beiden weg. Eindeutigkeit gemessen: ueber 12 -> 1536 Bloecke bewegt
  sich der inkohaerente Stream bei p = 0,45 um 1,202801, bei p = 0,55 um 0,876125, bei p = 0,5 um
  exakt 1,000000.
- **Die Pointe ist eine Koinzidenz, und sie wird ausgerechnet.** Die beiden L-freien Werte liegen
  **1,2038 %** auseinander, an einem Modell nicht zu trennen - aber das ist eine Eigenschaft dieser
  Konstante: sqrt(1 + s^2) = 1 + s*cos theta gilt genau bei s = 2*cos theta/(1 - cos^2 theta), bei
  60 Grad also bei **s = 4/3**, und beide Seiten stehen dort exakt auf **5/3**. MiniCPMs 1,4 ist
  genau das **1,05-fache** davon. Trennen kann sie nur die Tiefe.
- **Eine Korrektur am eigenen Entwurf, durch Messung erzwungen.** Der erste Entwurf begruendete die
  Breitenabhaengigkeit mit „unabhaengige Richtungen sind nur annaehernd orthogonal" und druckte zwei
  gezogene Zahlen. Beides war nicht haltbar: E|x|^2 = 1 + L*alpha^2 gilt **exakt in jeder Breite**,
  weil die gemischten Terme im Erwartungswert verschwinden (nachgemessen bei d = 16/64/512/4096).
  Die Breite kommt erst bei der **mittleren Laenge** ins Spiel - eine Jensen-Luecke, die von
  8,286542 % bei d = 2 auf 0,307008 % bei d = 64 faellt und sich je Verdopplung halbiert. Die
  gezogenen Ziffern sind durch eine **exakte Enumeration** ersetzt (Beitraege aus den 2d signierten
  Achsen, alle (2d)^L Zustaende), also ohne Toleranzkonstante und ohne Seed.
- **Lab `ablation-controls` um einen dritten Modus erweitert, nicht umgebaut.** „Was eine
  Tiefenkonstante skaliert" mit drei Reglern: s (1,4 / 4/3 / 0,7), p (0 / 1/2 / 1) und **das
  Additionsgesetz als eigener Regler**. Das ist der didaktische Kern: der zweite Modus desselben
  Labs rechnet ein *kohaerentes* Modell, aus dem der **falsche** Exponent folgt (p = 1). Das Lab
  zeigt korrekt ein Gesetz, aus dem die falsche Schlussfolgerung faellt - deshalb ist das Gesetz
  hier ein Regler. Eine Brueckenzeile sagt das ausdruecklich. Die Regel gegen inerte Regler ist
  eingehalten (`abDepthFields` versteckt ausserhalb seines Modus) **und vom neuen Block selbst
  geprueft**.
- **Neuer Guard-Block `card depth residual scaling`** (827 Pruefungen, Suite 123 -> 124 gruene
  Bloecke). Beide Gesetze unabhaengig neu geschrieben und gegen die app-eigenen Funktionen gehalten
  (3 Konstanten x 3 Exponenten x 6 Sprossen); L-Freiheit **in beiden Richtungen** (richtiger
  Exponent auf 1e-12 still, 9 Nachbarn bewegen ihn); die Koinzidenz als Gegenbeispiel gerechnet; das
  inkohaerente Gesetz durch exakte Enumeration ueber 6 Breiten und 2 Tiefen samt Jensen-Luecke mit
  beiden Enden; **alle 108 Zustaende** des neuen Modus in beiden Sprachen gerendert, jede Zelle aus
  dem Markup zurueckgelesen, das L-frei-Urteil muss der gerechneten Spannweite folgen.
  `ablation-controls` war vor diesem Block von **keinem** Guard der Datei renderbar.
- **Mutationstest: 65 Mutationen, 62 gefangen, 0 entkommen, 0 unerklaert inert**, 3
  Kontrollmutationen in bewusst ungebundenen Feldern (DE-Titel-Interpunktion, DE-Alias-Reihenfolge,
  EN-`read`-Formulierung) blieben gruen, Kontrolllauf vor und nach jedem Durchgang gruen.
  Schlankfassung 0,45 s gegen 103 bis 199 s. **Sieben echte Entkommer des ersten Durchgangs wurden durch
  Nachschaerfen geschlossen:** eine gelesene Konstanten-/Exponentenliste, von der nichts verlangt
  wurde; eine ungepinnte Leiter; eine invertierte Spannweite (am L-freien Exponenten beidseitig 1,
  also unsichtbar, bis die gedruckte Zahl zurueckgelesen wurde); ein umbenannter Modus-Wert, den
  Panel und Switch nie gegeneinander prueften; und `mup-derivation` -> `mup-derivations`, das eine
  **Fundstellenzaehlung als Suffix unterlaeuft** - jetzt muss jede genannte ID existieren.
- **Kein Browsertest** (geplanter Lauf, `preview_start` unbeaufsichtigt gesperrt). Ersatz headless
  in beiden Sprachen: Karte DE 12.825 / EN 12.302 Zeichen, **804 Ziffern in beiden**, 9 `vars`-Zeilen
  in beiden, 58 Komma- gegen genau 58 Punkt-Dezimalstellen, kein `undefined`/`NaN`/Template, kein
  leeres Feld, kein deutsches Wort im englischen Render; Lab 18 Zustaende je Sprache (88.082 bzw.
  84.704 Zeichen, laengster 4.928), Tagpaare ueberall balanciert, 46 gegen 46 Dezimaltrenner,
  0 Leckagen.
- Cache-Bump auf **v145** (sw.js zweimal, index.html einmal, README); README 114 -> 115 Formeln.
- Volle Suite gruen: **124 Bloecke**, exit 0. Laufzeit **103 bis 199 s** ueber drei vollstaendige
  Laeufe derselben Datei auf derselben Maschine - die Suite schwankt um Faktor 1,9, eine einzelne
  Zeitangabe ist fuer sie keine Kennzahl. Quellkommentar der Accordion-Route auf 115/358/107/136/361.
- Report: `tmp/deep-review-2026-11-08-claude.md`. Commits: `2afcfbc` (Inhalt), `0c270fa` (Report).
- Offener Rest fuer den Menschen: Push nach `origin/main` (steht weiter auf v136). Die Begriffsachse
  ist mit diesem Lauf so ausgemessen wie die Zahlenachse mit v167: von 849 fehlenden Token war genau
  einer ein Hebel. Die drei Nachbarkonstanten derselben Folie (`init_std` = 0,1, `scale_emb` = 12,
  `init_base` = 0,08) sind bewusst **nicht** aufgenommen - Einsetzzahlen ohne offene Frage. Naechster
  pruefbarer Hebel derselben Art: Lecture 11s eigene Aussage, dass MiniCPM die Luecke zwischen
  groesstem Suchmodell und Ziellauf mit **~5x** ueberbrueckt - eine Verhaeltniszahl ohne Rechnung in
  der App, fuer die [[cs336-extrapolation-lever-arm]] das Werkzeug schon hat.
- Der Iteration Counter wurde erhoeht, da der Run ueber einen Scheduled Task startete.

## v167 - 2026-11-07 - das Byte, das es in zwei Formen gibt (Lecture 2s FP8-Zeile)

- Status: abgeschlossen, geplanter Lauf, Zaehler 45 -> 46, Branch `claude/deep-review-v167`, gebaut
  auf dem Kettenkopf v166 (`3a40ede`). Der zugewiesene Worktree stand auf v136 (`781cdad` =
  `origin/main`), also **30 Versionen zurueck**; `git switch` war nicht gesperrt, der Kettenkopf
  wurde direkt ausgecheckt. Die Ahnenpruefung ueber **alle** `refs/heads` und `refs/remotes` fand
  **keine** Spitze ausserhalb des Kopfs. Haupt-Checkout unberuehrt, keine laufende Codex-Session.
- **Der Hebel aus v166 war schon geschlossen, und das war der erste Befund.** v166 nannte als
  naechsten Hebel A1s `transformer_accounting` (c)/(d). Nachgemessen: der Modus B des Labs
  `transformer-ledger` deckt (d) und (e) seit v106 vollstaendig ab, mit den Anteilszahlen
  (27,1037 % -> 4,6828 % fuer den Kopf) in beiden Sprachen. Ebenso schon geschlossen: A2 §8s
  Kommunikationsschranken, die das Lab `comm-crossover` samt 2D-Modus, Overlap-Schalter und dem
  Viertel-Faktor traegt. **Die Notiz in `memory.md` war veraltet** und ist korrigiert.
- **Danach vier mechanische Sweeps, die alle leer ausgingen** - und genau das ist der
  Zwischenbefund, der die Suche umgelenkt hat:
  1. **Alle 122 Problemnamen** der sechs Handouts gegen `index.html`: **keiner fehlt**.
  2. **Jede Handout-Konstante** mit drei oder mehr Stellen, je Problem extrahiert und gegen beide
     Dateien geprueft (mit Punkt- und Komma-Gruppierung): die 20 Treffer sind ausnahmslos
     Jahreszahlen, arXiv-IDs, Ports und zwei verlorene Hochstellungen (`1023` = 10²³,
     `10242` = 1024²).
  3. **Die Schnellpfad-Partition**: sie ist seit laengerem per `HANDOUT_PROBLEMS` und
     `QUICK_PATH.later` vollstaendig und wird vom Block `quick path` erzwungen - jedes Problem
     genau einmal Kern oder "spaeter" mit Grund, inklusive der 16 Supplement-Probleme.
  4. **Alle 17 Lecture-PDFs** nach Zahlen mit vier oder mehr Stellen durchgesiebt: 33 Fehlstellen,
     32 davon Rauschen (URLs, PTX-Konstanten, Code-Points, Portnummern, `ord(" ") == 127757`).
- **Die eine echte Luecke war die 33. Fehlstelle.** Trace Lecture 2, Zeile 155 des gedruckten
  Abschnitts `tensors_dtypes`: „H100s support two variants of FP8: E4M3 (range [-448, 448]) and
  E5M2 ([-57344, 57344])". `E4M3`, `E5M2` und `57344` kamen in `index.html` und `i18n-en.js`
  **null Mal** vor; das Einzige zu FP8 war der Glossareintrag „8-Bit-Gleitkommaformat mit sehr
  geringer Praezision und begrenztem Wertebereich" - ein Satz ohne eine einzige Zahl. Die Sprosse
  darueber war dagegen voll ausgebaut (Lab `mixed-precision` mit echter FP16-/BF16-Arithmetik,
  65.504, 6,103515625·10⁻⁵, zehn gegen sieben Mantissenbits).
- **Neue Formelkarte `float-format-range`** (DE/EN, Antwortschluessel, Quellen `l02`/`a2`,
  Kategorie Numerik), kuratiert in Lecture 2 und im Concept `pytorch-tensors` hinter
  `memory-state` - dort, wo die Bytes je Parameter schon gezaehlt sind und die Frage „was passt in
  ein Byte" als Naechstes kommt. `matmul` bleibt der Primer der Seite.
- **Die Regel:** x_max = 2^(e_top − bias)·m_top mit bias = 2^(E−1) − 1, dazu
  x_norm = 2^(1−bias), x_sub = 2^(1−bias−M) und ulp(1) = 2^(−M). Alle fuenf Formate des Kurses
  fallen daraus: FP32 3,4028·10³⁸, BF16 3,3895·10³⁸, FP16 65.504, E5M2 57.344 und E4M3 448 - die
  zwei Zahlen der Folie fallen aus der Rechnung statt aus einer Tabelle.
- **Die Pointe ist die Konvention, nicht die Ziffer.** Dieselbe IEEE-Regel
  x_max = 2^(2^E − 2 − bias)·(2 − 2^(−M)) trifft FP32, BF16, FP16 und E5M2 **exakt** und gibt fuer
  E4M3 2⁷·1,875 = **240** statt 448 - **Faktor 1,8667 = 28/15 zu klein**. Vier von fuenf Formaten
  bestaetigen die Regel; das fuenfte bricht sie, und nicht um eine Rundung, weil E4M3 keine
  Unendlichkeit hat und nur das Muster S.1111.111 an NaN opfert. Wer die Regel am 16-Bit-Teil
  dieser App prueft, bekommt dreimal recht.
- **Der Umtauschkurs eines Bits, in Zahlen.** Oben 57.344/448 = **128**, unten
  0,001953125/0,0000152587890625 = **128**, das Fenster x_max/x_sub also um **16.384** weiter (von
  229.376 auf 3.758.096.384) gegen genau **Faktor 2** groebere Aufloesung. Die Zweierpotenz ist
  dabei eine Koinzidenz: beide Varianten erreichen denselben Mantissenfaktor **1,75**, E5M2 weil es
  seine zwei Bits ausschoepft, E4M3 weil es von drei das oberste Muster verliert. Unter einer
  gemeinsamen Konvention waere das Verhaeltnis 57.344/240 = 238,9333 und keine Zweierpotenz - der
  Guard rechnet dieses Gegenbeispiel aus, statt die Erklaerung zu behaupten.
- **Das Unterlaufbeispiel der Lecture ist fuer diese Wahl blind.** Lecture 2 zeigt 10⁻⁸: in FP16
  null, in BF16 nicht. In **beiden** FP8-Varianten ebenfalls null. Unterscheiden kann nur ein Wert
  zwischen den beiden Unterlaufschwellen: **10⁻⁴** wird in E5M2 zu 7·2⁻¹⁶ = 0,0001068115234375 und
  in E4M3 zu exakt null.
- **Und E5M2 ist kein neuer Bereich.** E = 5 und bias 15 wie FP16, also dieselbe kleinste normale
  Zahl 0,0000610351562500; oben nur der Mantissenfaktor, 65.504 gegen 57.344 (Faktor 1,1423). Nur
  E4M3 verengt wirklich, und an **beiden** Enden - seine kleinste normale Zahl ist **256-fach**
  groesser als die von FP16.
- **Die Umkehrung im Antwortschluessel.** Bei Werten zwischen 10⁻⁴ und 300 entscheidet das
  **untere** Ende: oben halten beide (448 und 57.344), und dort ist E4M3 sogar die feinere - 300
  wird zu 288 gegen E5M2s 320, also 4 % gegen 6,6667 % relativer Fehler. Genau das Format mit dem
  feineren oberen Ende verliert das untere. Ein zu gross gerundeter Wert bleibt ein relativer
  Fehler, eine exakte Null ist ein lautloser Totalverlust.
- **Lab `mixed-precision` erweitert, nicht umgebaut.** `PREC_DTYPES` traegt jetzt fuenf Zeilen mit
  ihrer Bitaufteilung (`exponent`, `mantissa`, `topField`) und die zwei FP8-Varianten als
  `storageOnly`; die Tabelle heisst „Die fuenf Formate im Vergleich", zeigt Bitaufteilung,
  kleinste normale Zahl und den Marker „nur Speicherformat". Die neue Funktion `precRangeOf`
  rechnet die Raender aus der Aufteilung. **Der autocast-Regler bleibt bei FP16 und BF16**, weil
  torchs autocast-Listen fuer diese zwei geschrieben sind - und dass FP8 ihn nie erreicht und
  `precRound` nie erreicht, prueft der neue Block selbst (die Regel gegen inerte Regler darf nicht
  geliehen sein).
- **Neuer Guard-Block `card float format range`** (494 Pruefungen, Suite 122 -> 123 gruene
  Bloecke). Drei unabhaengige Wege auf dieselben Raender: die Gleichung der Karte hier neu
  geschrieben, die app-eigene `precRangeOf` und das Literal jeder `PREC_DTYPES`-Zeile - fuenf
  Formate mal vier Raender. Extern verankert auf 65.504, 3,4028·10³⁸, 3,3895·10³⁸ und FP16s
  kleinste normale Zahl. Jede Aussage ueber Werte wird **gerundet statt behauptet**: ein
  Round-to-Nearest-Even allein aus der Bitaufteilung, das zuerst die app-eigene FP16-/BF16-
  Arithmetik auf zehn Werten reproduzieren muss, ehe seine FP8-Urteile zaehlen. 38 Zahlen im
  Beispiel, 21 im Fallstrick, 10 in der Intuition und 18 im Antwortschluessel in Reihenfolge mit
  festgeschriebener Fundstellenzahl, Token fuer Token zwischen den Sprachen abgeglichen; 16
  eingebaute Fixtures plus Kontrolle.
- **Getippt sind nur die zwei Zahlen der Folie** (448 und 57.344). Das steht als Grenze im Block,
  und `57344` in ungruppierter Schreibweise darf ausserhalb der Karte genau einmal stehen: in der
  `PREC_DTYPES`-Zeile, die der Guard nachrechnet. Fuer `448` geht das nicht (es ist auch A3s
  d_model 448 und steht 25-mal in der Datei) - deshalb prueft der Block dort die Zahl der
  **Deklarationen** (`maxFinite:448`) statt die der Vorkommen. Das ist die Lehre aus
  [[cs336-mutation-test-blind-spots]], angewandt beim Schreiben statt im Nachhinein.
- **Mutationstest: 68 Mutationen, 65 gefangen, 0 entkommen, 0 unerklaert inert**, 3
  Kontrollmutationen in bewusst ungebundenen Feldern (DE-Titel-Interpunktion, erstes Alias-Wort,
  EN-`read`-Einstieg) blieben gruen, Kontrolllauf vor und nach jedem Durchgang gruen. Fuenf
  Suchstrings des ersten Durchgangs waren mehrdeutig (zwei Fundstellen) und wurden praezisiert,
  nicht gestrichen. Schlankfassung 0,3 s je Lauf.
- **Kein Browsertest** (geplanter Lauf, `preview_start` unbeaufsichtigt gesperrt). Ersatz: die
  volle Suite rendert die Karte in `accordion route`, `formula field fallthrough`, `card numerals`,
  `card comma lists`, `english numerals`, `content numerals` und `worked steps`, und das erweiterte
  Lab in `lab render sweep` (beide Sprachen), `panel decimal point`, `panel i18n`,
  `render coverage` und `lab prose anchors`.
- **Zwei Funde beim Schreiben, beide vor dem Guard behoben:** (1) Der englische Antwortschluessel
  rechnete einen Schritt weniger als der deutsche, weil „so e_top stays 2^E − 1" das Gleichheits-
  zeichen verlor, das das Deutsche setzt - `worked steps` hat es gefangen. (2) Zwei deutsche Saetze
  stellten eine Ziffer direkt hinter einen Formatnamen („bei E5M2 64", „FP16 10"), wodurch der
  Ziffernvergleich „264" und „1610" sah; beide umformuliert. Das ist derselbe Mechanismus wie in
  [[cs336-german-decimal-sweep]], nur an einer neuen Stelle.
- Cache-Bump auf **v144** (sw.js zweimal, index.html einmal, README); README 113 -> 114 Formeln,
  Quellkommentar der Accordion-Route auf 114/356/114/106/136/359.
- Volle Suite gruen: **123 Bloecke**, 194 s gemessen. Headless-Render der Karte: DE 17.767 und
  EN 17.269 Zeichen, alle Zahlen jedes Feldes erreichen den Leser, Tagpaare balanciert, kein
  `undefined`, kein uninterpoliertes Template, kein vom Rendern erzeugtes NaN, geschlossene Karte
  ohne Gleichung, Beispiel vor der allgemeinen Regel, kein deutsches Wort im englischen Render.
- Report: `tmp/deep-review-2026-11-07-claude.md`. Commits: `4c699f2` (Inhalt), `96089ce` (Report).
- Offener Rest fuer den Menschen: Push nach `origin/main` (steht weiter auf v136). Fachlich offen
  bleibt nach den vier leeren Sweeps keine Handout-Luecke mehr, die eine Zahl benennt; der
  naechste Hebel derselben Art sind die Lecture-Aussagen **ohne** Zahl - die Konsens-Tabellen aus
  Lecture 3 (Vokabulargroessen 100.276, 152.064, 250.000, 255.000, 256.000) sind die naechste
  pruefbare Stelle, und sie ist eine Referenztabelle und kein Rechenweg, also ein schwaecherer
  Hebel als alles bisher.
- Der Iteration Counter wurde erhoeht, da der Run ueber einen Scheduled Task startete.

## v166 - 2026-11-06 - der Posten, der die Batchgroesse nicht traegt (A1s Compute-Seite)

- Status: abgeschlossen, geplanter Lauf, Zaehler 44 -> 45, Branch `claude/deep-review-v166`, gebaut
  auf dem Kettenkopf v165 (`7138ba8`). Commit: `67c522f`. Der zugewiesene Worktree stand auf v136
  (`781cdad` = `origin/main`), also **29 Versionen zurueck**; `git switch` war diesmal nicht
  gesperrt, der Kettenkopf wurde direkt ausgecheckt. Die Ahnenpruefung ueber **alle** `refs/heads`
  und `refs/remotes` fand **keine** Spitze ausserhalb des Kopfs. Haupt-Checkout seit dem 6. Oktober
  unberuehrt, keine laufende Codex-Session.
- **Der offene Hebel aus v165 ist geschlossen.** v165 endete mit: „Fachlich offen bleibt die zweite
  Haelfte desselben Problems: (c) FLOPs je AdamW-Schritt und (d) 400.000 Schritte, Batch 1.024,
  H100 mit 495 TFLOP/s bei 50 % MFU - `495` kommt in der App weiter null Mal vor." Nachgemessen
  gegen `7138ba8`: `495` als eigenstaendige Zahl (nicht als Teil einer laengeren) stand in
  `index.html` und `i18n-en.js` **null Mal**, und ebenso keine der Antwortzahlen. Vorhanden war die
  Speicherseite (`adamw-peak-memory`), die FLOPs-Stueckliste einer Sequenz (`transformer-ledger`)
  und die MFU als Definition (`mfu`) - aber keine Karte verband eine FLOPs-Zahl mit einer
  Stundenzahl auf dieser Hardware. `wallclock-bridge` tut das fuer A4s **gemessenen** B200-Lauf;
  A1 verlangt die Gegenrichtung, die Vorhersage eines geplanten Laufs.
- **Neue Formelkarte `adamw-step-flops`** (DE/EN, Antwortschluessel, Quellen `a1`/`l02`), kuratiert
  im Concept `resource-accounting` hinter `adamw-peak-memory` und in Lecture 2 an derselben Stelle.
  Die Position ist wieder nicht frei: v165s Guard verlangt, dass die **erste** Formel von
  `resource-accounting`, die Lecture 2 ebenfalls kuratiert, `training-flops` bleibt, und aeltere
  Guards verriegeln den Schwanz (`eval-overhead` direkt nach `mfu`, `wallclock-bridge` zuletzt).
  Hinter `adamw-peak-memory` ist das einzige Fenster, das beides respektiert.
- **(c):** `F_step = c·P` mit c = 14, zeilenweise aus A1s Algorithm 1 gezaehlt (Zeile 8: 2, Zeile 9:
  3, Zeile 10: 4, Zeile 11: 5; Zeile 7 ist ein Skalar und O(1)). Fuer GPT-2 XL
  F_step = 22.966.339.200 FLOPs. **(d):** ein Schritt kostet 10.803.517.115.596.800 FLOPs,
  400.000 Schritte 4,3214·10²¹, geteilt durch 2,475·10¹⁴ FLOP/s sind das 17.460.229,6818 s =
  **4.850,0638 Stunden** = 202,0860 Tage.
- **Die Pointe ist die Form der Antwort, nicht ihre Ziffer.** In `14·P` steht **kein B und kein T**.
  Das ist der einzige Posten des ganzen Problems `adamw_accounting`, der die Batchgroesse nicht
  traegt - (a) und (b) sind `a·B + b`, die Gradientenrechnung ist proportional zu B, der
  AdamW-Schritt ist konstant. Der Guard beweist das durch **Variation** statt durch Behauptung:
  F_step bleibt ueber vier Batchgroessen und vier Kontextlaengen unveraendert, waehrend F_train
  sich bei jeder bewegt.
- **Die Groessenordnung, in der Waehrung des Modells.** Eine Sequenz kostet vorwaerts
  3.516.769.894.400 FLOPs, also 10.303.036.800 je Token vorwaerts plus rueckwaerts. Der ganze
  AdamW-Schritt ueber 1,64 Mrd. Parameter kostet damit so viel wie **2,2291 Token**; bei 1.048.576
  Token je Schritt ist sein Anteil 0,0002126 %, und seine **Gesamtarbeit ueber alle 400.000
  Schritte sind 37,1173 Sekunden** von 4.850 Stunden.
- **Die Konventionsfrage ist gemessen statt weggeredet.** c haengt an der Zaehlweise (fused
  multiply-add, Wurzel, vorab gebildete Skalare). Ueber die Spanne c = 8 bis 30 bleibt der Anteil
  zwischen 0,0001215 % und 0,0004555 % und die Gesamtarbeit zwischen 21,2099 und 79,5371 Sekunden.
  Man braeuchte c = 1.357,8568, damit der Optimizer eine Stunde kostet, und c = 66.522,1429, damit
  er 1 % eines Schritts erreicht - deshalb ist (c)s Deliverable ein Ausdruck und keine Ziffer, und
  die Robustheit steht als **gemessene Spanne** im Fallstrick.
- **Der Widerspruch, den A1 selbst aufmacht, und seine Aufloesung.** (b) sagt, in 80 GB passen
  **3** Sequenzen; (d) verlangt Batch **1.024** auf einer **einzigen** H100.
  M(1.024) = 16.792.599.997.440 Byte = 15.639,3275 GiB, also **210 Karten statt einer**. Die
  Teilfragen widersprechen sich trotzdem nicht: Gradient Accumulation zerlegt den Batch in 342
  Mikrobatches (341 mal 3 plus einmal 1 = 1.024) und aendert den **Speicher, nicht die FLOPs** -
  der Guard rechnet beide Wege und verlangt FLOPs-Gleichheit. Die 4.850,0638 Stunden stehen
  deshalb unveraendert, und der AdamW-Schritt bleibt **einer je Schritt** statt einer je
  Mikrobatch, weshalb (c) durch die Zerlegung noch kleiner wird.
- **6ND als Wall-Clock-Fehler, nicht als FLOPs-Fehler.** `transformer-ledger` lehrt drei Stufen der
  Abkuerzung in FLOPs; dreifach genommen und durch denselben Durchsatz geteilt sind sie
  **4.633,3722 / 4.406,2550 / 4.850,5022** Stunden gegen die exakten 4.850,0638. Die beliebteste
  liegt nur **4,4678 %** zu niedrig - und damit **216,6916 Stunden = 9,0288 Tage** zu kurz. Ein
  kleiner relativer Fehler auf einem grossen Hebel. Die Zerlegung ist als **Identitaet** gehalten,
  nicht am gedruckten Punkt: ueberzaehltes Eingabe-Embedding (164.682.137.600) plus ueberzaehlte
  Norm-Gains (317.849.600) minus fehlender Attention-Term (322.122.547.200) = −157.122.560.000 =
  2PT − F_fwd, exakt.
- **Die 50 % MFU sind eine Annahme, keine Messung - und die Karte sagt, was das wert ist.** Die
  Invariante `t·MFU = 2.425,0319 h` ist ueber sechs MFU-Werte bewiesen. Bei 100 % waeren es
  2.425,0319 Stunden (eine Moeglichkeits-, keine Plausibilitaetsgrenze); bei der **einzigen MFU,
  die der Kurs gemessen hat** - A4s 17,1003 % aus `wallclock-bridge`, aus jener Karte **gelesen**
  statt getippt - waeren es **14.181,2243 Stunden**, das 2,9239-Fache.
- **Die Selbstcheck-Antwort haengt an einer Schwelle, die die App schon druckt.** Die
  Token-Aequivalenz faellt streng ueber die vier Groessen (2,6568 → 2,3401 → 2,2524 → 2,2291) und
  laeuft gegen **14/6 = 2,3333**, den Wert bei F_fwd = 2PT. Auf welcher Seite eine Groesse liegt,
  entscheidet genau `tlThresholds().exact = (V + 2L + 1)/(2L)` (2.095,0833 / 1.048,0417 / 699,0278
  / 524,5208) gegen T = 1.024 - der Guard haelt die Aequivalenz `(T < Schwelle) ⟺ (Wert > 14/6)`
  fuer **alle vier** Groessen in beide Richtungen. Medium liegt nur knapp darueber (1.048,0417
  gegen 1.024).
- **Nebenbefund, mit umgesetzt:** die Schnellpfad-Station `a1-accounting` nennt
  `adamw_accounting` als Kern und versprach „Weggelassen: nichts", beschrieb in `task` aber nur
  (a) und (b) und fuehrte in `formulas` weder `adamw-peak-memory` (v165) noch die neue Karte. Beide
  ergaenzt und `task` zweisprachig um die zwei Compute-Teile erweitert.
- **Neuer Guard-Block `card adamw step flops`** (485 Pruefungen, Suite 121 -> 122 gruene Bloecke). V, L, D, H, F und T
  werden aus `TL_V` / `TL_MODELS` / `TL_ROUND64` / `TL_CTX` gelesen, P ueber die in
  `transformer-ledger.expr` deklarierte Formel, die vier FLOPs-Terme ueber die vom Lab selbst
  deklarierten `term`-Strings, A4s MFU aus `wallclock-bridge` und a/b aus dem Modell, das
  `adamw-peak-memory` druckt. Getippt sind nur A1s eigene Handout-Zahlen (495, 50 %, 400.000,
  1.024, 80 GB) - und das steht als Grenze im Block.
- Cache-Bump auf **v143** (sw.js zweimal, index.html einmal, README); README 112 -> 113 Formeln,
  Quellkommentar der Accordion-Route auf 113/353/105/17/135/356.
- **Mutationstest: 187 Mutationen, 182 von diesem Block gefangen, 0 entkommen, 0 unerklaert
  inert**, 5 Kontrollmutationen in bewusst ungebundenen Feldern (`title`, `aliases`, `read`-Einstieg,
  `intuition`-Einstieg) blieben gruen, Kontrolllauf vor und nach jedem Durchgang gruen.
  Schlankfassung 0,3 s je Lauf.
- **Zwei echte Guard-Luecken, die erst der Mutationstest zeigte, beide geschlossen:** (1) Die
  `intuition` druckte 2,2291 und 1.048.576, und nichts hielt sie - der Block prueft sie jetzt als
  gebundenes Feld. (2) „Liegt T darunter, wiegt das Embedding schwerer" nach „darueber" zu kippen
  liess **jede Zahl an ihrem Platz** und entkam; jetzt ist jede Richtungshaelfte an die Folge
  gebunden, die sie behauptet.
- **Ein echter Fehler in der Karte, vor dem Guard gefunden:** der Fallstrick schrieb 79,5370, wo der
  Wert 79,5371 ist. In beiden Sprachen korrigiert.
- **Kein Browsertest** (geplanter Lauf, `preview_start` unbeaufsichtigt gesperrt). Ersatz: die Karte
  durch die app-eigenen Renderer (`formulaSummaryPrimer`, `formulaPrimerMarkup`,
  `formulaLearningSequence`, `formulaNotationMarkup`, `formulaMarkup`, `formulaText`) headless
  gerendert - DE 10.786 und EN 10.508 Zeichen, **alle 58 bzw. 62 Zahlen erreichen den Leser**, zehn
  Tagpaare balanciert, kein `undefined`, kein uninterpoliertes Template, kein NaN, die geschlossene
  Karte zeigt keine Gleichung, das Beispiel steht vor der allgemeinen Regel, und im englischen
  Render steht kein deutsches Wort. Die volle Suite ist gruen (122 Bloecke) und prueft die Karte
  zusaetzlich in `accordion route`, `formula field fallthrough`, `card numerals`,
  `card comma lists` und `english numerals`.
- Report: `tmp/deep-review-2026-11-06-claude.md`.
- Offener Rest fuer den Menschen: Push nach `origin/main` (steht weiter auf v136). Fachlich ist
  `adamw_accounting` damit vollstaendig; der naechste Hebel derselben Art ist A1s
  `transformer_accounting` (c)/(d).
- Der Iteration Counter wurde erhoeht, da der Run ueber einen Scheduled Task startete.

## v165 - 2026-11-05 - die Summe, die A1 selbst auflistet (A1s Speicherseite)

- Status: abgeschlossen, geplanter Lauf, Zaehler 43 -> 44, Branch `claude/deep-review-v165`, gebaut
  auf dem Kettenkopf v164 (`190895f`). Commit: `acaaa24`. Der zugewiesene Worktree stand auf v136
  (`781cdad` = `origin/main`), also **28 Versionen zurueck**; weil `git switch` dort gesperrt ist,
  wurde per `git worktree add -b` in den Scratchpad gearbeitet. Die Ahnenpruefung ueber **alle**
  `refs/heads` und `refs/remotes` fand keine Spitze ausserhalb des Kopfs. Haupt-Checkout seit dem
  6. Oktober unberuehrt, keine laufende Codex-Session.
- **Der offene Hebel aus v164 ist geschlossen.** v164 hatte den Befund gemessen und endete am
  Usage-Limit, ohne Inhalt oder Guard. Alle Zahlen des Reports wurden vor der Umsetzung unabhaengig
  nachgerechnet und bestaetigt; **eine Korrektur**: die Tabelle des v164-Reports nannte b als
  `24,4453` GiB, richtig ist `24,4447` (so auch die Prosa desselben Reports).
- **Neue Formelkarte `adamw-peak-memory`** (DE/EN, Antwortschluessel, Quellen `a1`/`l02`), kuratiert
  im Concept `resource-accounting` zwischen `training-flops` und `mfu` und in Lecture 2 hinter
  `memory-state`. Die Position im Concept ist nicht frei: zwei aeltere Guards verriegeln den
  Schwanz (`eval-overhead` direkt nach `mfu`, `wallclock-bridge` zuletzt *und* direkt nach
  `eval-overhead`), und der erste Eintrag, den Lecture 2 ebenfalls kuratiert, ist deren Worked
  Example (`training-flops`) — es bleibt genau ein Fenster. Die Regel „eine neue Karte gehoert ans
  Ende" in `card wallclock bridge` widerspricht damit der seit v160 gueltigen Vorgaenger-Ankerung;
  nicht angefasst, weil sie einem fremden Block gehoert, aber vermerkt. Fuer GPT-2 XL: b = 16·P = 26.247.244.800 Byte (24,4447 GiB),
  a = 16.373.391.360 Byte (15,2489 GiB) je Sequenz, also M(B) = a·B + b und **B_max = 3**.
- **Die Pointe ist ein Widerspruch, den die App selbst aufbaut.** `transformer-ledger` lehrt zu
  Recht, das Verhaeltnis des quadratischen Terms zu den Projektionen sei T/(2D) und falle mit der
  Breite (0,6667 / 0,5000 / 0,4000 / 0,3200 ueber die vier GPT-2-Groessen). Im **Speicher** ist
  dasselbe Verhaeltnis 2HT²/(8TD) = **T/(4·d_head)**, enthaelt d_model gar nicht und ist bei
  T = 1.024 **exakt 4 fuer alle vier Groessen**, weil jede d_head = 64 hat. Derselbe Term traegt
  61,4798 % der Aktivierungen gegen 9,1596 % der Vorwaerts-FLOPs (Faktor 6,7121) — und (b) haengt
  an der Speicherseite. Umschlagpunkt T* = 641,5875, A1s T = 1.024 liegt darueber.
- **Die Robustheit ist eine Eigenschaft, kein Satz, und die Karte beweist das.** Alle acht Lesarten
  von A1s mehrdeutiger Liste („RMSNorm(s)", Cross-Entropy als zweiter [B,T,V]-Tensor) und von
  „80GB" (80·10⁹ gegen 80·2³⁰) geben B_max = 3; Quotienten 3,2829 bis 3,7628, die ganze Spanne von
  a nur 3,2828 %. Nimmt man die zwei T×T-Tensoren heraus (FlashAttention), fallt a auf 5,8739 GiB
  (Faktor 2,5960) und **die Einheitenfrage allein kippt die Antwort: 8 gegen 9**. Im Selbstcheck
  zeigt small dasselbe (33 gegen 35).
- Dazu: eine einzige Sequenz kostet a/(4·P) = 2,4953-mal die Gewichte allein; bei B = 3 stehen
  70,1914 GiB, davon 65,1743 % Aktivierungen. Der Posten der Breite V ist hier benannt und bleibt
  mit 2,5145 % klein — das Spiegelbild von `activation-ledger` (v163), wo A2 ihn verschweigt und er
  bis 76 % wiegt.
- **Neuer Guard-Block `card adamw peak memory`** (438 Pruefungen, Suite 119 -> 120 Bloecke). V, L,
  D, H, F, T und die 16 Byte je Parameter werden aus `TL_V` / `TL_MODELS` / `TL_ROUND64` /
  `TL_CTX` / `TL_PRECISIONS` gelesen, P ueber die in `transformer-ledger.expr` deklarierte Formel;
  die FLOPs-Seite ist **nicht getippt**, sondern gegen die Zahl gehalten, die `transformer-ledger`
  selbst fuer XL bei T = 1.024 druckt. Die Identitaet T/(4·d_head) wird in beiden Richtungen
  geprueft: die geschlossene Form gegen die Terme je Groesse, und das FLOPs-Verhaeltnis muss sich
  je Groesse **bewegen** (sonst gaebe es keinen Kontrast zu lehren). T* als Vorzeichenwechsel
  beidseitig statt als Ziffer; die acht Lesarten gegen *eine* Batchzahl; das Kippen nach
  FlashAttention als Beweis, dass die Robustheit kein Satz ist. Drei zitierte Saetze auf je ein
  Vorkommen gepinnt, mit dieser Karte aus beiden Dateien herausgeschnitten.
- **Blindstelle geschlossen, die der Mutationstest aufdeckte:** eine geordnete Tokenpruefung ist
  gegen eine Mehrfachzahl blind — `4.093.347.840` steht dreimal im Beispiel, und eine Mutation in
  einer der drei Stellen wird von den anderen beantwortet. Zuerst mit einer handgetippten
  Zaehlliste geflickt, dann strukturell ersetzt: eine **Vorkommenszaehlung** ueber alle gehaltenen
  Tokens, die (1) Token fuer Token zwischen DE und EN gleich sein muss und (2) je Feld eine
  gepinnte Gesamtzahl hat (expr 5, example 85, answer 57, pitfall 24). Holds, Zaehlung und
  Fixtures laufen jetzt durch **einen** Verifier — ein Fixture-Harness, der nur die Holds
  wiederholte, meldete die Mutation als gefangen, obwohl nichts hingesehen hatte.
- **Mutationstest:** 109 Mutationen, **0 entkommen, 0 inert**, drei Kontrollmutationen blieben
  gruen, Kontrolle vor und nach gruen. Die Schlankfassung (Setup bis `englishFormulas` plus nur
  der neue Block) laeuft in 0,3 s gegen 184 s der vollen Suite. Der Guard fand dabei auch einen
  echten Fehler im eigenen Code: `bmax` schloss ueber b von XL, sodass die Batchzahl von small im
  Antwortschluessel als 23 statt 33 herauskam.
- **Kein Browsertest** (geplanter Lauf, `preview_start` unbeaufsichtigt gesperrt). Ersatz: die
  volle Suite rendert die Karte in beiden Sprachen und prueft sie in `formula field fallthrough`,
  `card numerals`, `card comma lists` und `english numerals`; alle gruen.
- Cache-Bump auf **v142** (sw.js zweimal, index.html einmal, README); README 111 -> 112 Formeln.
- Offener Rest fuer den Menschen: Push nach `origin/main`. Fachlich offen bleibt die zweite Haelfte
  desselben Problems: (c) FLOPs je AdamW-Schritt und (d) 400.000 Schritte, Batch 1.024, H100 mit
  495 TFLOP/s bei 50 % MFU — `495` kommt in der App weiter null Mal vor.
- Der Iteration Counter wurde erhoeht, da der Run ueber einen Scheduled Task startete.

## Offener Hebel - 2026-11-04 - A1s `adamw_accounting` (b) hat keine Zahl in der App

- Status: **nur Analyse, nichts umgesetzt** (Usage-Limit des Laufs). Branch
  `claude/deep-review-v164` auf dem Kettenkopf v163 (`898cb74`), keine Spitze ausserhalb des
  Kopfs, kein Inhalt und kein Guard geaendert. Report:
  `tmp/deep-review-2026-11-04-claude.md`.
- **Befund:** A1 §4.3 `adamw_accounting` (b) verlangt `a·batch_size + b` und die maximale
  Batchgroesse in 80 GB. Gegen `898cb74` geprueft kommen `16.373`, `15,2490`, `24,4453`,
  `26.247`, `4.093.347` und `83.099.648` in `index.html` und `i18n-en.js` **null Mal** vor.
  Vorhanden ist die Parameterseite (`memory-state`) und die FLOPs-Seite
  (`transformer-ledger`, dessen Stufe `train` selbst sagt „noch immer ohne eine einzige
  Aktivierung"); `activation-ledger` ist A2s Grobmodell und schliesst Parameter, Gradienten
  und Optimizerzustand ausdruecklich aus. Die Schnellpfad-Station `a1-accounting` nennt beide
  Probleme als Kern und verspricht „Weggelassen: nichts".
- Gerechnet: a = 16.373.391.360 Byte (15,2489 GiB je Sequenz), b = 26.247.244.800 Byte
  (24,4447 GiB), a/b = 0,6238, **max. Batchgroesse 3** — und zwar unter allen acht Lesarten
  von A1s zweideutiger Liste und von „80GB" (Quotienten 3,2829 bis 3,7628). Grund: der Posten
  2HT² ist 61,4798 % aller Aktivierungen, waehrend derselbe Term in den Forward-FLOPs 9,1596 %
  traegt. Das Verhaeltnis Scores zu D-Termen ist im Speicher T/(4·d_head) = **exakt 4 fuer
  alle vier GPT-2-Groessen** (alle d_head = 64), waehrend T/(2D) mit 0,6667/0,5/0,4/0,32
  faellt — das Lab `transformer-ledger` lehrt heute die FLOPs-Richtung („wird unwichtiger"),
  und (b) haengt an der Speicherseite. Nach FlashAttention faellt a auf 5,8739 GiB und die
  Einheitenfrage kippt die Antwort (8 gegen 9).
- Naechster Schritt: Karte `adamw-peak-memory` (DE/EN, Antwortschluessel, `a1`/`l02`), kuratiert
  im Concept `resource-accounting` und in `l02` hinter `memory-state`, Konstanten aus
  `TL_V`/`TL_MODELS`/`TL_PRECISIONS` gelesen statt getippt. Zweite offene Haelfte desselben
  Problems: (c) und (d), fuer die `495` in der App null Mal vorkommt.
- Der Iteration Counter wurde **nicht** erhoeht: der Lauf hat keine Version abgeschlossen.
- **Erledigt in v165** (2026-11-05): Karte `adamw-peak-memory` samt Guard umgesetzt; die Zahl
  `24,4453` dieser Tabelle war ein Tippfehler, richtig ist `24,4447`.

## v163 - 2026-11-03 - der Aktivierungsposten, der am Vokabular hängt (A2s Speicherseite)

- Status: abgeschlossen, geplanter Lauf, Zähler 42 -> 43, Branch `claude/deep-review-v163`, gebaut
  auf dem Kettenkopf v162 (`1dadfe5`) per `git switch -c`. Commit: `e0b3401`. Der zugewiesene Worktree stand auf v136
  (`781cdad` = `origin/main`), also **26 Versionen zurück**; die Ahnenprüfung über **alle**
  `refs/heads` und `refs/remotes` fand keine einzige Spitze außerhalb des Kopfs, und `781cdad` ist
  Vorfahre von `1dadfe5`. Das Haupt-Checkout trägt unveränderte uncommittete Arbeit (letzter Touch
  an `index.html` 2026-10-05 21:09, an `activity.md` 2026-10-06 23:48), also keine laufende
  Parallelsession. Report: `tmp/deep-review-2026-11-03-claude.md`.
- **Hebel aus v162**: dieselbe Prüffrage an A2s Speicherseite. Nennt eine Aussage über den
  Speicher eines Trainingsschritts Aktivierungsposten, ohne den einen zu nennen, dessen Breite V
  ist und nicht d_model? **Antwort: ja, und zwar in beiden Richtungen - im Handout und in der App.**
- **Der Fundort ist A2s eigene Sektionsgrenze.** §3 heisst „Single-GPU Memory" und misst: §3.2
  druckt „Total size of saved tensors in single TransformerBlock: 3651.31 MiB" und rechnet daraus
  „114 GiB of activations, just saved for backward". Alles, was gezählt wird, liegt **in** einem
  TransformerBlock - §3.1 schaut in eine RMSNorm, §3.1.1 fusioniert sie, §3.2.1 rekonstruiert ganze
  Blöcke. Der Tensor am Kopf des Modells kommt in der ganzen Sektion nicht vor. A2 nennt ihn genau
  **einmal**, in der Ideenliste des Leaderboards in §9: „The base implementation is materializing
  the full logits ([batch, seq_len, vocab_size])" - ein Vorschlag für einen fusionierten Kernel,
  **ohne eine einzige Zahl**. Gegen den Kettenkopf geprüft stand es in der App genauso: `B·T·V`
  kam **null Mal** vor, das Concept `resource-accounting` versprach „Der Aktivierungsspeicher
  skaliert linear mit Batchgröße B, Sequenzlänge T, Schichten L und Breite D: B·T·L·D" - eine
  Formel **ohne V** -, und der Hinweis der Mission `compile-checkpoint` sagte sogar „suche den
  dominanten Tensor außerhalb der checkpointed Region", ohne ihn zu benennen.
- **Neue Formelkarte `activation-ledger`** (DE/EN, Antwortschlüssel, Quellen `a2`, `l05`),
  angehängt an das Concept `checkpointing` hinter `memory-state` und an Lecture 5 hinter
  `global-memory-traffic`. Modell: A_hidden = B·T·D·b, A_head = m·B·T·V·b, q = V/D,
  M_peak(k) = ⌈L/k⌉·A_hidden + k·r + A_head und V* = (⌈L/k⌉·A_hidden + k·r)/(m·B·T·b).
  - **Die Zahl, die keine Messung braucht.** q = V/D sagt, wie viele Hidden-Aktivierungen ein
    Logit-Tensor wert ist, und B, T und das Zahlenformat kürzen sich heraus. Bei A2s xl ist das
    **3,90625**, im Leaderboard **37,09375**. Über A2s fünf Tabellengrößen bei V = 10.000:
    13,0208 / 9,7656 / 7,8125 / 3,90625 / 2,1701 - **am größten beim kleinsten Modell**, weil nur
    D wächst und V stehen bleibt. Das ist die Gegenrichtung zu der Stelle, an der man suchen würde.
  - **Ein Faktor, drei Auftritte.** Die Messung: 3.651,3125 MiB je Block, 116.842,0000 MiB für alle
    32, also die 114,1035 GiB des Handouts; der Logit-Tensor bei denselben B, T, b ist 312,5000 MiB,
    **0,2675 %** davon - eine Zahl, bei der man weitergeht. Checkpointing mit dem Optimum des Labs
    (k = 1): 32·80,0000 + 3.651,3125 = **6.211,3125 MiB**, gespart der Faktor **f = 18,8112**.
    Derselbe Tensor ist jetzt **5,0311 %**, und die Schwelle V* fällt von **3.738.944** auf
    **198.762**. Beide Bewegungen sind **exakt f**, weil eine Ersparnis, die einen Summanden nicht
    anfasst, ihn relativ um genau den Faktor hebt, um den sie den Rest senkt. Der Guard hält beides
    als Identität an 10 Kombinationen von m und V, nicht an dem einen gedruckten Punkt.
  - **Und der Befund ist nicht der Verdacht.** Bei A2s eigenem V = 10.000 ist der Posten
    **5,0311 %** - nicht dominant. v162s Bild (V* zwischen zwei Vokabularen) überträgt sich
    **nicht**: hier liegt V*(m = 1) = 198.762 über jedem Vokabular, das jemand baut. Dominant wird
    der Posten erst am Vokabular: bei V = 32.000 sind es 16,0997 % des Peaks, bei V = 128.256
    schon 64,5274 % und bei V = 151.936 **76,4412 %**.
  - **Das Leaderboard ist die Stelle, wo der Speicher wirklich klemmt** („It is intentionally
    difficult to fit the model in memory."). Bei B = 2, T = 32.768, bfloat16, V = 151.936,
    D = 4.096, L = 34 ist eine Hidden-Aktivierung 512,0000 MiB, **alle 34 Grenztensoren zusammen
    17,0000 GiB** - und der Logit-Tensor allein **18,5469 GiB**, also **1,0910-mal so viel wie
    alles, was Checkpointing stehen lässt**, und 30,6351 % des dauerhaften Trainingszustands von
    65,0056 GB (N = 8,1257·10⁹ bei 8 Byte je Parameter, wie `rl-memory-copies` sie zählt). Mit
    m = 2 sind es 37,0938 GiB und Faktor 2,1820. Der Guard hält das als **strikte Ungleichungen,
    die kippen**, sobald das Vokabular auf A2s Tabellenwert fällt - also als Aussage über V und
    nicht über die Tiefe.
  - **Warum §4 trotzdem vor §3 steht.** Die Scorematrix ist bei T = 32.768 und 32 Heads
    **128,0000 GiB**, das **6,9014-fache** des Logit-Tensors; das ist der Posten, den FlashAttention
    herausnimmt. Danach ist der Logit-Tensor der größte verbliebene Einzeltensor.
  - **Und was ihn teilt: nicht der Mikrobatch.** B steht in **beiden** Posten, also ändert Gradient
    Accumulation das Verhältnis nicht - der scharfe Unterschied zu `rl-memory-copies`, wo k den
    Logit-Tensor gegen einen Zustand teilt, der nicht an B hängt. Es teilt ihn nur ein Kernel, der
    LM Head und Cross-Entropy verschmilzt: genau A2s eigener Leaderboard-Vorschlag ohne Zahl.
  - **Ein Handout-Widerspruch als Fallstrick.** Der Code in §3.2 setzt `num_heads = 16`, während
    Tabelle 1 für xl **32** Heads listet, und B·H·T² ist der **einzige** Aktivierungsposten, der
    an H hängt: eine Scorematrix dieser Form ist bei 16 Heads 1.024,0000 MiB (28,0447 % des
    gemessenen Blocks) und bei 32 Heads 2.048,0000 MiB. Wer mit Tabelle 1 nachmisst, bekommt eine
    andere Zahl, und zwar aus diesem Grund.
  - **Eine Koinzidenz, vom Beispiel selbst ausgeschrieben.** 2·A_head sind im Leaderboard
    37,0938 GiB und q ist 37,09375 - dieselbe Zahl, weil 2·B·T·b·D bei B = 2, T = 32.768, b = 2 und
    D = 4.096 **genau 2³⁰** ist, also die GiB-Umrechnung. Die beiden Zahlen messen Verschiedenes;
    der Guard hält die Gleichheit **und** ihren Grund, damit eine Änderung an einem der vier
    Faktoren sie bricht statt sie zu verdecken.
- **Die Lücke in `resource-accounting` geschlossen**, nicht nur umspielt: der Term
  `Aktivierungsspeicher` trägt in beiden Sprachen jetzt einen zweiten Satz, der den Posten der
  Form [B, T, V] benennt und sagt, dass er an der Vokabulargröße hängt und nicht mit L wächst.
- **Guard `card activation ledger` (neu, Suite 119 -> 120 Blöcke, 462 Prüfungen im neuen Block):**
  V, D, L, B und A2s Default-Kontext 512 aus den Konstanten des `distributed-runtime`-Labs gelesen,
  r und der Grenztensor aus denen des `checkpoint-segments`-Labs (inklusive der Prüfung, dass der
  Grenztensor mit demselben d_model und derselben Batchgröße gebaut ist); q als Identität an 24
  Kombinationen von Batch, Kontext und Zahlenformat, mit der Gegenrichtung als Abzählung der
  distinkten b·t·b-Produkte; die Monotonie von q über A2s fünf Breiten; Anteilsanstieg und
  V*-Abfall je als Identität gleich f; V* als Definition an 8 Blockanteilen und umgekehrt
  proportional zu m; die Segmentzahl **aus M_peak zurückgelesen** statt ein zweites Mal gerundet,
  an Segmentgrößen, die L nicht teilen; die Leaderboard-Ungleichungen strikt und kippend; die
  Parameterzahl gegen A2s eigenes Wort „8B" über `transformer-ledger`s Formel; die drei Sätze, auf
  die sich die Karte beruft, mit **ausgeschnittener eigener Karte** je auf genau eine Fundstelle
  gepinnt; Position per `indexOf` plus Vorgänger; neun Fixtures und eine Kontrolle.
- **Mutationstest:** 84 Mutationen, **0 entkommen, 0 inert**, 4 Kontrollmutationen grün, Kontrolle
  vor und nach grün (Schlankfassung, 0,3 s je Lauf). Vier Lehren aus den ersten zwei Durchgängen:
  (1) eine Rundung, die der Guard ein **zweites Mal** schreibt, prüft sich gegen sich selbst -
  `Math.ceil` in `peak` war unfangbar, bis die Segmentzahl aus `M_peak` zurückgelesen wurde;
  (2) ein `⌈·⌉` ist an jedem k, das L teilt, unsichtbar - erst k = 5 und k = 7 machen es fangbar;
  (3) eine Richtung, die in **zwei** Feldern steht („B steht in beiden Posten" in Fallstrick und
  Beispiel), braucht in beiden einen Anker; (4) eine Mutation, die nur eine Assertion abschaltet,
  ist per Konstruktion nicht fangbar und wurde ersetzt statt gezählt.
- **Kein Browsertest** (geplanter Lauf). Ersatz: headless Render der Karte in beiden Sprachen über
  eine Sandbox, die das ganze Seitenskript auswertet und `renderFormulaDetail`, `formulaAccordion`
  und `formulaLearningSequence` ruft, mit echtem Sprachwechsel (`currentLanguage` plus
  `activateCourseLanguage`, Karte nach jedem Wechsel neu aus `FORMULAS` geholt - die alte Referenz
  bleibt sonst englisch). Ergebnis: Detailseite 17.674 Zeichen DE und 17.283 EN, Akkordeon 17.800
  und 17.487, Lernsequenz 8.382 und 8.258; je 99/84/49 Tags, **jeder Tagname in beiden Sprachen
  ausbalanciert**; alle 42 Figuren je Sprache vorhanden, 0 aus der anderen Sprache, kein
  `undefined`, `NaN`, `[object Object]` oder uninterpoliertes Template.
- Cache-Bump auf **v141** (sw.js zweimal, index.html einmal, README); README 110 -> 111 Formeln, und
  die vier von `accordion route` nachgerechneten Kommentarzahlen mitgezogen (111 Detailseiten, 347
  Instanzen in der Aufteilung 111/103/133, 350 im Maximum).
- Offener Rest für den Menschen: unverändert der Push nach `origin/main`, das seit v100 keine
  Lectures-Arbeit trägt und jetzt 27 Versionen zurückliegt.
- Der Iteration Counter wurde erhöht, da der Run über einen Scheduled Task startete.

## v162 - 2026-11-02 - wie viele Kopien des Modells gleichzeitig im Speicher liegen (A5s Speicherseite)

- Status: abgeschlossen (`e6b9814`, Inhalt, Guard und Zustandsdateien in einem Commit), geplanter
  Lauf, Zähler 41 -> 42, Branch `claude/deep-review-v162`, gebaut
  auf dem Kettenkopf v161 (`5e5e307`) per `git worktree add -b` im Scratchpad, weil der Kopf schon
  im Worktree `blissful-leavitt-d7b883` ausgecheckt stand. Der zugewiesene Worktree stand auf v136
  (`781cdad` = `origin/main`); die Ahnenprüfung über **alle** `refs/heads` und `refs/remotes` fand
  keine einzige Spitze außerhalb des Kopfs. Das Haupt-Checkout trägt seit dem Leseposition-Merge
  unveränderte uncommittete Arbeit (letzter Touch an `index.html` 2026-10-05 21:09, an
  `activity.md` 2026-10-06 23:48), also keine laufende Parallelsession.
  Report: `tmp/deep-review-2026-11-02-claude.md`.
- **Hebel aus v161**: dieselbe Prüffrage an A5s Speicherseite. Nennt eine Aussage über einen
  RL-Lauf eine Modellgröße oder eine Batchbreite, ohne dass irgendwo stünde, wie viele Kopien des
  Modells dabei gleichzeitig im Speicher liegen? **Antwort: ja, durchgehend.** Gegen `5e5e307`
  geprüft: `gpu_memory_utilization` kam in der ganzen App **null Mal** vor, „Kopien des Modells"
  null Mal; `memory-state` rechnete den Trainingszustand je Parameter und `kv-cache` den Cache,
  aber keine Karte addierte sie für ein RLVR-System, und das Concept `rlvr-systems` listete
  Current Policy, Old Rollout Policy, Reference Policy, Verifier und Critic auf, ohne zu sagen,
  welche davon in A5s Lauf überhaupt Parameter hat.
- **Der Fundort ist A5s eigene Begründung.** §4.2.4 rechtfertigt den einzigen Speichereingriff des
  ganzen Assignments mit einem Satz ohne Zahl - „our GPU will not have enough memory to compute the
  gradient on the entire batch at once" - und setzt `gradient_accumulation_steps = 32`. §4.2.2 legt
  gleichzeitig fest, dass das Modell zweimal dasteht („the Hugging Face model and optimizer on one
  GPU for training, and vLLM (which includes the model and kv cache) on the other GPU"), und §6.4
  spricht von „our GPUs".
- **Neue Formelkarte `rl-memory-copies`** (DE/EN, Antwortschlüssel, Quellen `a5`, `l16`, `a4`),
  angehängt an das Concept `rlvr-systems` und an Lecture 16, jeweils hinter `rollout-cost-split`.
  Modell: M_train = (b_w + b_g + 2·b_opt)·N, M_infer = b_w·N + KV mit KV = u·M_HBM − b_w·N,
  M_logits = (B/k)·L·V·b_log und die Schwelle V* = (b_w + b_g + 2·b_opt)·N·k/(b_log·B·L).
  - **Die Inventur.** A5s Ladecode (`torch_dtype=torch.bfloat16`, dazu ein blankes
    `torch.optim.AdamW` über `policy.parameters()`) macht das Trainingsgerät zu **8 Byte je
    Parameter in vier Tensoren von Modellgröße** - Gewichte, Gradienten, zwei AdamW-Momente - und
    das Inferenzgerät zu 2 Byte in einem. **Fünf Kopien**, beim nominellen N = 1·10⁹ also
    8,0000 GB gegen 2,0000 GB, und **80,0000 % der parameterproportionalen Bytes liegen auf dem
    Trainingsgerät**. Kein fp32-Master: `memory-state` führt M_master als optionalen Term, A5
    setzt ihn auf null (ein Mixed-Precision-Wrapper machte 16 statt 8 Byte, Faktor 2).
  - **Der Eingriff des Handouts teilt keine dieser fünf Kopien.** Gradient Accumulation teilt
    `M_logits`, und der Logit-Tensor enthält **keinen einzigen Parameter**. Von den 8 Byte je
    Parameter teilt k nichts.
  - **Der Posten, der den Mikrobatch bestimmt, hängt am Vokabular.** Bei k = 1 wäre der Logit-
    Tensor 256·512·V·2 = 262.144·V Byte, und er übersteigt den ganzen dauerhaften
    Trainingszustand ab **V* = 8·10⁹/262.144 = 30.517,578125**. Diese Schwelle liegt **zwischen
    den zwei Vokabularen, mit denen A1 selbst trainiert**: bei V = 10.000 ist das Verhältnis
    0,3277, bei V = 32.000 schon 1,0486 (8,3886 GB gegen 8,0000 GB), bei V = 128.256 sind es
    4,2027 - 33,6215 GB für einen Tensor ohne Parameter. Mit k = 32 wandert die Schwelle auf
    **976.562,5**, eine Vokabulargröße, die niemand baut; der Tensor fällt auf 0,2621 GB,
    3,2768 % des Trainingszustands. **Die Mikrobatchgröße 8 ist am Vokabular bemessen, nicht an
    den Parametern**, und das Handout nennt keine dieser Zahlen.
  - **Off-Policy kostet keine Kopie - das Gegenstück zu v161.** `old_log_probs` sind B·L = 131.072
    Zahlen, in fp32 524.288 Byte: gegen eine Gewichtskopie von 2,0000 GB der Faktor **3.814,6973**,
    also 0,0262 %. Die alte Policy ist kein Tensor von Modellgröße, sondern eine eingefrorene
    Zahlenspalte; §6 kostet einen Forward (genau σ aus `rollout-cost-split`) und an Speicher
    praktisch nichts. Die zweite Modellkopie, die A5 wirklich hält, legt §4.2.2 an.
  - **Warum fünf und nicht elf.** Ein PPO-RLHF-Lauf hält Policy und Critic trainierbar (4 Kopien
    je) und Reward Model und Reference Policy eingefroren (1 je), mit der Servierkopie **11**
    Tensoren von Modellgröße. A5 hält genau einen trainierbar: der Verifier ist Code mit null
    Parametern, das Gruppenmittel ersetzt den Critic, und einen KL-Term gegen eine Reference
    Policy verlangt A5s Rollout-Loop nirgends. **5 gegen 11, Faktor 2,2000** - der Speicher eines
    RLVR-Laufs ist billig, weil drei von PPOs vier Modellen fehlen. Geprüft ist das an A5s eigener
    Problemliste: unter den 28 Problemen der RL-Sektion heißt keines Critic, Value Function oder
    KL, und die einzige feste Reference Policy in A5 gehört zum DPO-Pfad (`dpo_loss`,
    `dpo_training`), der kein Rollout hat.
  - **Die Gewichtssynchronisation ist umsonst, und zwar aus demselben Grund, aus dem der Schritt
    langsam ist.** `sync_policy_weights` kopiert je Rollout-Schritt 2,0000 GB von Gerät 0 nach
    Gerät 1, über 200 Schritte 400,0000 GB. Ein Dekodierschritt liest denselben Gewichtssatz
    einmal, 512 Schritte lesen ihn 512-mal, also 1,0240 TB: die Synchronisation ist davon **genau
    1/512 = 0,1953 %**. Dieselbe Dekodiertiefe L, die v161 als Preis der 9 Sekunden benannt hat,
    macht hier die Synchronisation vernachlässigbar - ohne einen einzigen Datenblattwert.
- **Eine Korrektur an v161s Karte, nicht an ihrer Rechnung.** `0,0025 B200-Stunden` sind
  **9,0000 Geräte-Sekunden**, und A5 belegt je Lauf **zwei** Geräte. Die Wall-Clock je
  Rollout-Schritt ist damit **4,5000 s**, und die lockerste Schranke für einen Dekodierschritt
  8,7891 ms statt 17,5781 ms. Die FLOPs-Decke von `rollout-cost-split` bleibt **richtig**, weil
  eine Decke in Geräte-Sekunden gerechnet wird; falsch war allein das Wort „s". `dims` jener Karte
  trägt jetzt einen eigenen Punkt (7), der die Einheit benennt und auf die neue Karte zeigt - und
  der neue Guard liest die Figur dort mit **gepinnter Fundstellenzahl** zurück, statt sie ein
  zweites Mal zu tippen.
- **Und keine Phase benutzt beide Geräte.** Synchronisieren, 256 Antworten generieren, 32
  Optimizer-Schritte: während der Generierung steht Gerät 0, während des Trainings Gerät 1.
  **Höchstens 50,0000 % der Geräte-Sekunden der Zuteilung arbeiten** - und auf einem einzigen
  Gerät bräuchte man 8 + 2 = 10 Byte je Parameter plus KV-Cache plus Logit-Tensor gleichzeitig.
  Die Trennung auf zwei Geräte ist in A5 keine Geschwindigkeits-, sondern eine Speicherentscheidung.
- **KV ist der einzige Posten ohne Betrag, und das ist der Befund.** `gpu_memory_utilization = 0.9`
  ist in der Schnittstelle festgelegt, die Gerätegröße M_HBM in keiner Zeile von A5. Die Karte
  schreibt diese Grenze aus statt sie zu überdecken.
- **Guard `card rl memory copies` (neu, Suite 118 -> 119 Blöcke, 133.493 Prüfungen, 376 davon im
  neuen Block):** B, Mikrobatch und Schrittzahl aus den Konstanten des `offpolicy-clip`-Labs
  gelesen, L aus `pruning-denominator`s Antwort in beiden Sprachen; die Schwelle V* als Definition
  an 25 Kombinationen von N und k gehalten und an 7 k-Werten als proportional zu k gemessen; die
  Kopienzahl und vier Verhältniszahlen über 5 Parameterzahlen bitgleich invariant, während alle
  drei N-abhängigen Beträge an jeder wandern (beide Richtungen); der Straddle von V* zwischen A1s
  zwei Vokabularen, mit allen drei Vokabularen als im Markup vorhanden geprüft; die
  Geräte-Sekunden-Figur aus `rollout-cost-split` mit gepinnter Fundstellenzahl 1 zurückgelesen;
  `memory-state`s optionaler M_master-Term und `kv-cache`s Existenz als Träger der Modellgrenzen
  geprüft; A5s Problemliste gegen Critic, Value Function, KL und Reference durchgesehen; Position
  per `indexOf` plus Vorgänger statt als Index vom Ende; alle Figuren beider Sprachen in
  Reihenfolge mit drei gepinnten Fundstellenzahlen; acht Fixtures und eine Kontrolle.
- **Ein Guard-Defekt im Block von v161, gefunden durch das Anhängen selbst.** `card rollout cost
  split` pinnte seine eigene Karte als **letzten** Eintrag von `rlvr-systems` **und** von Lecture
  16 - exakt das Muster, das v160 in vier Blöcken und v161 in `card kimi length` korrigiert hat,
  diesmal im Block, der die Lehre aufgeschrieben hat. Umgeschrieben statt gelockert: `indexOf`,
  die Vorgänger, auf die sich der Kommentar beruft (`gspo-ratio`/`dpo` bzw.
  `kimi-length-reward`/`ppo-clip`), und „nicht an Position null".
- **Mutationstest:** 87 Mutationen, **0 entkommen, 0 inert** (jeder Anker auf genau eine Fundstelle
  geprüft, bevor mutiert wurde), 4 Kontrollmutationen grün (`RS_GROUP`, ein Feld von
  `rollout-cost-split`, der Titel von `memory-state`, die eigenen `aliases`). Drei Lehren aus dem
  ersten Durchgang: (1) ein Formatter ohne Tausendertrennung vergleicht gegen einen String, den
  der Leser nie sieht - „3.814,6973" braucht gruppierende und lokalisierte Formatierung wie
  `fixedNum` der App selbst; (2) eine Zahl neben ihrer Zählung in Prosa („8,0000 GB in vier
  Tensoren") ist ohne eigenen Anker frei mutierbar; (3) die **Richtung** einer Kopie ist eine
  eigene Behauptung - „von Gerät 0 nach Gerät 1" war nicht gehalten, und eine umgekehrte
  Synchronisation wäre eine andere Aussage über dieselben Bytes.
- **Kein Browsertest** (geplanter Lauf). Ersatz: headless Render der Karte in beiden Sprachen über
  eine Sandbox, die das ganze Seitenskript auswertet und `renderFormulaDetail`, `formulaAccordion`
  und `formulaLearningSequence` ruft, mit `activateCourseLanguage` als echtem Sprachumschalter.
  Ergebnis: Detailseite 18.809 Zeichen DE und 18.455 EN, Akkordeon 18.900 und 18.644, Lernsequenz
  9.078 und 8.990, je 106/91/55 ausbalancierte Tagpaare, alle 25 geprüften Figuren je Sprache
  vorhanden, 0 aus der anderen Sprache, kein `undefined`, `NaN`, `[object Object]` oder
  uninterpoliertes Template.
- Cache-Bump auf **v140** (sw.js zweimal, index.html zweimal, README); README 109 -> 110 Formeln,
  und die vier von `accordion route` nachgerechneten Kommentarzahlen mitgezogen (110 Detailseiten,
  344 Instanzen in der Aufteilung 110/102/132, 347 im Maximum).
- Offener Rest für den Menschen: unverändert der Push nach `origin/main`, das seit v100 keine
  Lectures-Arbeit trägt.
- Der Iteration Counter wurde erhöht, da der Run über einen Scheduled Task startete.

## v161 - 2026-11-01 - welcher Teil eines RL-Schritts überhaupt lernt (die A5-Laufzeitaussagen)

- Status: abgeschlossen (`1bc074d`, Inhalt, Guard und Zustandsdateien in einem Commit), geplanter
  Lauf, Zähler 40 -> 41, Branch `claude/deep-review-v161`, gebaut
  auf dem Kettenkopf v160 (`250b60c`) per `git switch -c`. Der zugewiesene Worktree stand auf v136
  (`781cdad` = `origin/main`); die Ahnenprüfung über alle `refs/heads` fand **keine** Spitze
  außerhalb des Kopfs. Das Haupt-Checkout trägt seit dem Leseposition-Merge unveränderte
  uncommittete Arbeit (letzter Touch an `index.html` 2026-10-05 21:09, an `activity.md`
  2026-10-06 23:48), also keine laufende Parallelsession.
  Report: `tmp/deep-review-2026-11-01-claude.md`.
- **Hebel aus v160**: die A5-Laufzeitaussagen gegen dieselbe Brücke. Prüffrage: nennt eine Aussage
  über RL-Kosten eine Zeit, ein Budget oder eine Hardware, ohne dass irgendwo stünde, welcher
  Anteil davon Generierung ist und welcher Gradientenarbeit? **Antwort: ja, durchgehend.**
  Lecture 16 nennt den Grund auf Folie 57 - „Systems and utilization aspects of RL are very
  important. Why is RL hard to make efficient? On policy = rollouts, which means (slow) inference" -
  und A5 §6 macht daraus die Leitfrage der ganzen Off-Policy-Sektion: „Does making training
  off-policy actually make it faster, and to what extent do we lose stability?"
- **Die Lücke war die Geschwindigkeitshälfte.** Für die Stabilität hatte die App Zahlen (Clip
  Fraction, Staleness, leere Schritte), für die Geschwindigkeit keine. Gegen `250b60c` geprüft:
  `2ND` kommt in der ganzen App **genau einmal** vor, in einem Prosa-Primer, `6ND` **74-mal**;
  `0,0025`, `Rollout-Schritt`, `9 Sekunden` und `zero-advantage` null Mal. Das Concept
  `off-policy` schrieb „Mehr Minibatch-Epochen pro Rolloutbatch **sparen Inferenz**" und „Um
  **Inferenzzeit zu sparen**" - zwei qualitative Aussagen ohne eine einzige Zahl, genau das Signal
  aus [[cs336-inverted-question-gaps]].
- **Der eigentliche Defekt war ein Bezugspunkt.** Das `offpolicy-clip`-Lab (A5 §6.4) rechnet den
  Plan eines Rollout-Batches sehr genau - es zählt `oldPasses`, prüft `p⁸ + (1−p)⁸`, nennt die
  51.200 Antworten eines Laufs - und preist den zusätzlichen Forward für `old_log_probs` mit
  „+33,33 % Rechenzeit im Training bei Forward : Backward = 1 : 2" aus. Das ist ein Anteil **des
  Trainingsschritts**, und die Generierung derselben 256 Antworten hat in keiner Zeile des Labs
  einen Preis. Die ganze RL-Sektion bepreist also einen Teil und nennt sein Ganzes nicht.
- **Neue Formelkarte `rollout-cost-split`** (DE/EN, Antwortschlüssel, Quellen `a5`, `l16`, `a4`),
  angehängt an das Concept `rlvr-systems` und an Lecture 16. Modell: F_gen = 2·N·D_gen,
  F_grad = (6φ + 2r)·N·D_gen, σ = 1/(1 + 3φ + r), und als zweite, nicht-arithmetische Achse die
  Dekodiertiefe je Optimizer-Update L·tb/B.
  - **σ ist der scharfe Anker**, weil es allein an φ und r hängt: über 5 Parameterzahlen mal 4
    Tokenmengen bitgleich konstant, während beide FLOPs-Beträge an jeder Kombination wandern -
    beide Richtungen geprüft.
  - **Bei voller Beteiligung ist Generierung genau 25,0000 %** (2/(2+6)), und das ist ein
    **Grenzwert, kein Wert**: φ = 1 − p⁸ − (1−p)⁸ wird bei p = 0,5 maximal (0,9921875), also ist
    σ nie kleiner als 25,1473 % und der Gradientenanteil nie größer als 74,8527 %. Der Ort des
    Maximums ist über 999 Stützstellen gemessen, nicht behauptet.
  - **An A5s benoteten p = 0,25** ist φ = 29.487/32.768 = 0,8998718262 und σ = 32.768/121.229 =
    **27,0298 %**; mit `old_log_probs` 21,2783 %.
  - **RFT kippt das Verhältnis.** Bei `baseline = "none"` ist φ = p, also σ = **57,1429 %** - die
    Mehrheit der Arithmetik geht ins Erzeugen. Der Umschlagpunkt liegt exakt bei p = 1/3 und ist
    von beiden Seiten auf 1e-9 gemessen; A5s benotetes Ziel von 25 % liegt darunter.
  - **Der zusätzliche Forward kostet genau eine Generierung.** 2ND beide, als Identität über 9
    Kombinationen von N und D belegt - deshalb wird der Schritt um exakt σ teurer, und das „kein
    Zufall" der Karte ist gemessen statt behauptet.
  - **Das Lab-Drittel braucht zwei Korrekturen in entgegengesetzte Richtungen.** `rsPlan` zählt
    Mikrobatches (`oldPasses / (3 * micro)`), bezieht sich also auf den **ungeprunten**
    Trainingsterm 6ND. Gegen den Term, der bei p = 0,25 wirklich läuft, sind es
    32.768/88.461 = **37,0423 %** (mehr als ein Drittel), gegen den ganzen Schritt dagegen
    27,0298 % (weniger). Das Lab nennt keine der beiden.
- **A5s drei Experimentzeilen sind eine Identität**, und sie ist die Nutzlast: 2 B200-Stunden für
  4 Seeds mal 200 Schritte, 8 für 16 Läufe mal 200 und 8 für 16 mal 200 geben **dreimal exakt
  0,0025 B200-Stunden = 9,0000 s je Rollout-Schritt**. Drei Zeilen, drei Algorithmenfamilien, ein
  Preis - obwohl die Gradientenarbeit zwischen RFT und einer reweighteten Off-Policy-Variante um
  den Faktor **4,9328** auseinanderliegt. Die Budgets sind nicht getippt, sondern aus
  `HANDOUT_PROBLEMS` gelesen; die Identität bricht an vier abweichenden Laufzahlen, und die zwei
  Zeilen mit 4 B200-Stunden sind mit Grund ausgenommen (das Handout lässt ihre Seedzahl offen) und
  dieser Grund ist geprüft.
- **Gegen v160s Brücke gerechnet, ist der Preis nicht die Arithmetik.** 9 s kaufen am dichten
  BF16-Peak 2,0250·10¹⁶ FLOPs; der Schritt braucht beim nominellen N = 1·10⁹ davon **4,7893 %**,
  die Decke ist das 20,8799-fache. Selbst an A4s **gemessenen** 384,7575 TFLOP/s füllt er nur
  **28,0070 %**, in der teuersten Variante 35,5773 %. Peak und Rate sind aus `wallclock-bridge`
  **zurückgelesen** statt ein zweites Mal getippt, in beiden Sprachen - und die Rückleseprüfung
  musste gehärtet werden, weil die Karte ihre Rate zweimal druckt und ein `includes` deshalb
  blind war ([[cs336-mutation-test-blind-spots]]).
- **Was die 9 Sekunden stattdessen kaufen, ist Tiefe.** 512 Dekodierschritte laufen hintereinander,
  200-mal über den Lauf, also 102.400 sequenzielle Schritte - in jeder Variante dieselbe Zahl. Die
  Dekodiertiefe je Optimizer-Update ist L·tb/B: 512 im On-Policy-Lauf gegen 16 im 32-fachen
  Off-Policy-Lauf, **Faktor 32**. „Inferenz sparen" heißt hier nicht weniger Rechnen, sondern
  dasselbe Rechnen auf 32-mal so viele Updates verteilt.
- **Vierter Fallstrick mit eigener Zahl:** A5 verlangt alle 10 Rollout-Batches eine Evaluation über
  mindestens 1.024 Beispiele, über 200 Schritte also 20·1.024 = 20.480 Generierungen gegen 51.200
  Trainings-Rollouts. **28,5714 % aller erzeugten Antworten des Laufs tragen keinen Gradienten**,
  und sie legen 40,0000 % obendrauf; die Regel dahinter ist VAL/(every·B) und keine getippte Zahl.
- **Guard `card rollout cost split` (neu, Suite 117 -> 118 Blöcke, 1.471 Prüfungen):** B, k, Mikrobatch
  und Schrittzahl aus den Konstanten des Labs gelesen, D_gen aus `pruning-denominator`s Antwort in
  beiden Sprachen, die Budgets aus `HANDOUT_PROBLEMS`, Peak und Rate aus `wallclock-bridge`; die
  geschlossene Form gegen den Quotienten an 20 Betriebspunkten; σ über N und D invariant in beide
  Richtungen; der Umschlagpunkt und der Ort des φ-Maximums von beiden Seiten; die drei
  Lab-Ausdrücke (`uniform`, `extraCost`, `oldPasses`) im Markup verlangt; Position als letzte Karte
  in `rlvr-systems` **und** in Lecture 16; alle Figuren beider Sprachen in Reihenfolge mit
  gepinnten Fundstellenzahlen für die sieben doppelt gedruckten.
- **Acht Richtungen ohne Zahl eigens gehalten**, weil jede Figurenliste für sie blind ist: „hängt
  weder an N noch an D_gen", „obere Schranke für den Generierungsanteil", „nicht weniger
  Arithmetik, sondern weniger Wartezeit je Update", „die kleinste Zahl ist, die je herauskommt",
  „die Forward-Backward-Arbeit je Rollout-Batch ist identisch", „die Verhältniszahlen hängen nicht
  daran", „nicht von der Arithmetik bestimmt" und „kann einen Preis nicht senken, der nicht an
  Gradientenarbeit hängt".
- **Mutationstest:** 72 Mutationen, **0 entkommen, 0 inert**, 4 Kontrollmutationen grün (eine
  andere Zahl in derselben Karte, aus der dieser Block D_gen liest; eine Zahl in einem Feld von
  `wallclock-bridge`, das dieser Block nicht liest; ein nicht tokenisiertes Wort in der neuen
  Karte; eine fremde Lab-Konstante). Zwei Lehren aus dem ersten Durchgang: (1) die Rückleseprüfung
  auf A4s Rate lebte von `includes` und war blind, weil `wallclock-bridge` die Rate zweimal druckt -
  jetzt müssen **alle** TFLOP/s-Figuren jener Karte A4s Rate sein und der dichte Peak **genau
  einmal** dastehen; (2) eine Kontrolle war falsch gewählt, nicht zu groß: sie mutierte genau die
  Zahl, die der gehärtete Rückleseblock jetzt zu Recht sieht, und wurde ersetzt.
  Schlankfassung nach [[cs336-guard-suite-slim-harness]]: 0,31 s je Lauf statt 101 s.
- **Drei Funde der bestehenden Suite, jeder einer echt.** (1) `accordion route` rechnet vier
  Kommentarzahlen aus den Daten zurück und hält sie gegen den Quelltextkommentar, der sie erklärt -
  sie mussten mitgezogen werden. (2) `card comma lists` fing `0,0025` im `aliases`-Feld der neuen
  Karte: aliases hat keinen englischen Zwilling, also kann niemand entscheiden, ob das Komma ein
  Dezimal- oder ein Listentrenner ist ([[cs336-german-decimal-sweep]]). Ersetzt durch „9 sekunden je
  rollout-schritt". (3) `card kimi length` pinnte seine Karte als **letzten** Eintrag der
  Formelliste von Lecture 16 - genau das Muster, das v160 in vier anderen Blöcken korrigiert hat:
  es prüft zwei Dinge auf einmal und verbietet dabei die Regel „neue Karte ans Ende". Umgeschrieben,
  nicht gelockert: `indexOf` plus die beiden Vorgänger, auf die sich der Kommentar beruft
  (`grpo-variants`, `ppo-clip`), und zusätzlich, dass die Karte nicht an Position null steht.
- **Ein Sachfehler im eigenen Entwurf**, vor dem Guard gefunden: der erste Text schrieb, Off-Policy
  lasse „die Arithmetik je Update steigen". Falsch - je Update **sinkt** sie um Faktor 32; was
  steigt, ist die Arithmetik je Rollout-Batch, und nur durch `old_log_probs`. Korrigiert in beiden
  Sprachen.
- **Kein Browsertest** (geplanter Lauf). Ersatz: headless Render der Karte in beiden Sprachen über
  eine Sandbox, die das ganze Seitenskript auswertet und `renderFormulaDetail`, `formulaAccordion`
  und `formulaLearningSequence` ruft. Ergebnis: Detailseite 18.447 Zeichen DE und 17.931 EN,
  Akkordeon 18.511 und 17.961, Lernsequenz 8.575 und 8.326, je 101 ausbalancierte Tagpaare, alle 31
  geprüften Figuren je Sprache vorhanden, kein `undefined`, `NaN`, `[object Object]` oder
  uninterpoliertes Template, und je 5 eigene Kartensätze vorhanden gegen 0 aus der anderen Sprache.
  Grenze dieser Messung: die UI-Rahmung um die Karte (Primer-Überschriften, Begriffsliste) wird vom
  DOM-basierten Übersetzer der App gesetzt und bleibt headless in der Bootstrap-Sprache; dafür
  stehen `panel i18n` und `english render` der vollen Suite.
- Cache-Bump auf **v139** (sw.js zweimal, index.html, README); README 108 -> 109 Formeln, und die
  vier von `accordion route` nachgerechneten Kommentarzahlen mitgezogen (109 Detailseiten, 341
  Instanzen in der Aufteilung 109/101/131, 344 im Maximum).
- Der Iteration Counter wurde erhöht, da der Run über einen Scheduled Task startete.

## v160 - 2026-10-30 - was 48 B200-Stunden in FLOPs sind (die Hardware-Aussagen)

- Status: abgeschlossen (`7c94cc4`, Inhalt, Guard und Zustandsdateien in einem Commit), geplanter Lauf,
  Zähler 39 -> 40, Branch `claude/deep-review-v160`, gebaut auf dem Kettenkopf v159 (`e378f3b`).
  Der zugewiesene Worktree stand auf v136 (`781cdad` = `origin/main`); `git switch -c` in den
  Kettenkopf war hier erlaubt, ein eigener Scratchpad-Worktree also nicht nötig. Das
  Haupt-Checkout trägt seit dem Leseposition-Merge unveränderte uncommittete Arbeit (letzter
  Touch an `index.html` 2026-10-05 21:09, an `activity.md` 2026-10-06 23:48), also keine laufende
  Parallelsession. Report: `tmp/deep-review-2026-10-30-claude.md`.
- **Hebel aus v159**: die Hardware-Aussagen, konkret A4s zwei Stunden auf 8 B200 gegen 6ND/t.
  A3 nennt sein Ziel in Wall-Clock-Zeit (48 B200-Stunden), während jede Scaling Law in FLOPs
  rechnet, und `eval-overhead` (v157) benannte die Brücke schon: der gemessene Durchsatz.
  **Was fehlte, war eine Zahl.** Gegen `e378f3b` geprüft: `2,25` (der dichte BF16-Peak einer
  B200) kam null Mal vor, ebenso `2250`, `2.250`, `3.888` und `10²⁰`; keine MFU eines
  Assignment-Laufs war ausgerechnet, und keine Karte sagte, wo A3s 48 Stunden auf der
  FLOPs-Achse landen - während `10²³` und `10²⁴` 26 Mal dastehen, überall dort, wo die
  Extrapolation besprochen wird.
- **Der eigentliche Defekt war ein Lab.** Das `scaling`-Lab rechnet `C = h*3600*pf*1e15`, also
  genau A3s Brücke, und ließ „Effektive PFLOP/s pro GPU" zwischen 0,05 und 1,50 schieben -
  ohne ein Wort darüber, welcher Anteil einer B200 das ist, mit einem Standardwert von 0,40 und
  einem Stundendefault von 1000 statt A3s 48. Der Regler erlaubt damit 2,2222 % bis 66,6667 %
  MFU, ohne den Peak zu nennen, gegen den das gemessen wäre.
- **Neue Formelkarte `wallclock-bridge`** (DE/EN, Antwortschlüssel, Quellen `a4`, `a3`, `l02`),
  kuratiert auf Lecture 2 (deren Trace FLOP/s misst und die MFU definiert) sowie am Ende von
  `resource-accounting` und `isoflops`. Modell: R = 6ND/(G·t), MFU = R/P_peak,
  C(H) = H·3600·R ≤ H·3600·P_peak.
  - **A4 liefert die einzige vollständig angegebene Messung des Kurses**: 8 B200, 2:00 Stunden,
    rund 430 Mio. Parameter, 2³³ Tokens. Daraus 6ND = 2,2162·10¹⁹ FLOPs, 57.600 Gerätesekunden,
    **R = 384,7575 TFLOP/s je Gerät** und 3,0781 PFLOP/s aggregiert, also **MFU 17,1003 %** des
    dichten BF16-Peaks (2,25 PFLOP/s) - etwa ein Drittel der 0,5, die Lecture 2 „quite good"
    nennt. Mit dem Sparsity-Peak wären es exakt die Hälfte, 8,5502 %; Lecture 2 schreibt denselben
    Fallstrick für die H100 als „1979 teraFLOP/s with sparsity, 50% without" hin.
  - **Der Maßstab ist eine Zeile**: A4s Lauf kostet 8·2 = **16 B200-Stunden**, genau ein Drittel
    von A3s benoteten 48 und das 1,3333-fache von A3s *ganzem* Suchbudget von 12. A4s Lauf wäre
    in A3s Suchbudget nicht ein einziges Mal bezahlbar; A3s Ziellauf ist drei A4-Läufe.
  - **A3s eigene 25-%-Behauptung ist jetzt nachgerechnet.** Das Handout nennt das Suchbudget
    „25% of our big run FLOPs budget" und gibt beide Budgets in Stunden an. 12 B200-Stunden sind
    1,6622·10¹⁹ FLOPs, 48 sind 6,6486·10¹⁹, das Verhältnis 25,0000 % - die Behauptung gilt, weil
    *eine* Rate beide Zeilen trägt. Der Guard hält das als Identität über 200 Raten und bricht sie
    an vier Raten, die für die beiden Zeilen verschieden sind.
  - **Die Decke ist der scharfe Anker**, weil in H·3600·P_peak kein N vorkommt: 48 B200-Stunden
    kaufen höchstens 3,8880·10²⁰ FLOPs, egal wie effizient gerechnet wird. Im Guard über fünf
    Parameterzahlen als invariant bewiesen, während das gemessene Budget bei jeder einzelnen
    wandert - beide Richtungen.
  - **Die Decke falsifiziert den Aggregatfehler.** Wer 3,0781 PFLOP/s für die Rate je Gerät nimmt,
    erhält 5,3189·10²⁰ und damit das 1,3680-fache der Decke: unmöglich, allein daran erkennbar.
    Beide Übergangspunkte sind auf 1e-9 gemessen, die zwei Robustheitsklauseln der Karte sind also
    Grenzen und keine Dekoration: der Test trägt für **jeden Peak unter 3,0781 PFLOP/s** und für
    **jedes N über 314,3214 Mio.**
  - **Die Nutzlast: wo das benotete Ziel wirklich liegt.** 6,6486·10¹⁹ ist das 11,0810-fache von
    A3s kleinstem abgedrucktem Profilbudget 6·10¹⁸, also **1,0446 Dekaden** darüber -
    `isoflops-extrapolation` misst den Hebelarm bis 10²³ dagegen mit 4,2218 Dekaden. 10²³ ist das
    1.504,0739-fache des benoteten Ziels und selbst das 257,2016-fache der Decke, liegt also
    2,4103 Dekaden jenseits des physisch Möglichen; es bräuchte 72.195,5484 B200-Stunden bei A4s
    Rate und 12.345,6790 selbst am dichten Peak. Wer Suchbudget für mehr Fitspannweite ausgibt,
    um einen Arm von fünf Dekaden zu bändigen, bändigt einen Arm, den die benotete Zahl nicht hat.
    Das zitierte 4,2218 wird im Guard aus `isoflops-extrapolation` **zurückgelesen** statt ein
    zweites Mal getippt - in beiden Sprachen.
  - Bei r = D/N = 20 gibt das Zielbudget N = 744,3459 Mio. Parameter und an der Decke genau
    1.800,0000 Mio.: die Größenordnung von A4s eigenen 430 Mio., nicht die eines Frontier-Modells.
  - **Der Lab-Regler ist jetzt verankert** (DE und EN, ein UI-Schlüssel): A3s benotetes Budget sind
    48 GPU-Stunden, und die 0,40 PFLOP/s sind kein Hardware-Peak, sondern 17,7778 % des dichten
    BF16-Peaks und damit das 1,0396-fache von A4s gemessenen 384,7575 TFLOP/s. Der Guard liest
    `min`, `max` und `value` des Reglers **aus dem Markup** und `C=h*3600*pf*1e15` aus der
    Lab-Funktion, prüft, dass 48 im Reglerbereich liegt und nicht schon der Default ist, und hält
    die Notiz in beiden Sprachen und beiden Richtungen.
- **Guard `card wallclock bridge` (neu, Suite 116 -> 117 Blöcke, 546 Prüfungen):** alle Beträge aus
  A4s vier Zahlen und dem Datenblatt nachgerechnet; die Halbierung der MFU am Sparsity-Peak und die
  Verdopplung der Decke als Identitäten statt als zwei getippte Zahlen; die 25-%-Identität in beide
  Richtungen; die N-Unabhängigkeit der Decke in beide Richtungen; beide Übergangspunkte der
  Falsifikation; die Modellgrenze im Render verlangt (`total_budget_seconds` = 43.200 gegen „12
  B200-hours", die 96 B200-Stunden bei acht Geräten, Peak als Datenblattwert, t trägt die
  Evaluationen) - inklusive der Richtung, dass R und MFU **untere** Schranken sind, mit gepinnter
  Anzahl zwei, weil der Satz die Wendung zweimal trägt und eine dritte Nennung die fehlende
  decken würde.
- **Drei Richtungen, die keine Zahl tragen, sind eigens gehalten**, weil die Figurenlisten für sie
  blind sind: die Pointe von Antwort (b) („verletzt ist *keine* der beiden Schranken", „die Decke
  ist eine Möglichkeits- und keine Plausibilitätsgrenze", „nicht unplausibel, sondern unmöglich")
  und die Unmöglichkeitsaussagen in den Fallstricken.
- **Mutationstest:** 42 Mutationen, **0 entkommen, 0 inert**, zwei Kontrollmutationen grün
  (eine fremde Karte und ein nicht tokenisiertes Wort in der neuen Karte).
  - Der erste Durchgang ließ **eine** durch: „R is therefore a lower bound on the true compute
    rate" auf „a fair estimate of" geändert blieb ungesehen, weil derselbe Satz „lower bound"
    noch ein zweites Mal trägt (für die MFU) und die lose Regex davon lebte. Jetzt stehen beide
    Rollen als eigene Anker *und* die Anzahl ist auf zwei gepinnt.
  - Eine Mutation war **inert**: das Streichen von `l02` aus den `sources` fängt bereits der
    Setup-Guard `lecture formulas`. Ersetzt durch eine, die nur dieser Block sieht - dieselben
    drei Quellen in anderer Reihenfolge.
- **Drei bestehende Guards umgeschrieben, nicht gelockert.** `card isoflops extrapolation`,
  `card validation noise`, `card seed replication` und `card eval overhead` pinnten ihre Position
  als Index *vom Ende* der Formelliste ihres Konzepts. Das prüft zwei Dinge auf einmal: die
  Reihenfolge, die ihre Kommentare begründen, und zusätzlich, dass nichts angehängt werden darf -
  was die Regel „neue Karte ans Ende" direkt verbietet. Sie prüfen jetzt die Nachbarschaft
  (`indexOf` plus direkter Vorgänger beziehungsweise Nachfolger) und zusätzlich, dass die Karte
  nicht an Position null steht, was die Kommentare tatsächlich behaupten. Das zusammenhängende
  Tripel `isoflops-extrapolation` -> `validation-noise` -> `seed-replication` bleibt damit
  erzwungen.
- **Kein Browsertest** (geplanter Lauf). Ersatz: headless Render der Karte in beiden Sprachen über
  dieselbe Sandbox, die `render coverage` für Labs benutzt, erweitert um `renderFormulaDetail`,
  `formulaAccordion` und `activateCourseLanguage`. Ergebnis: Detail 16.986 Zeichen DE und 16.291 EN,
  Akkordeon 16.650 und 15.933, jede der 26 geprüften Figuren je Sprache vorhanden, kein
  `undefined`, `NaN` oder `[object Object]`, keine Sprachvermischung in beide Richtungen.
- Cache-Bump auf **v138** (sw.js zweimal, index.html, README); README 107 -> 108 Formeln, und die
  drei von `accordion route` nachgerechneten Kommentarzahlen mitgezogen (108 Detailseiten, 338
  Instanzen in der Aufteilung 108/100/130, 341 im Maximum).
- Der Iteration Counter wurde erhöht, da der Run über einen Scheduled Task startete.

## v159 - 2026-10-29 - was der Lauf von deinen Tokens überhaupt liest (Optimizer-Annahmen-Sweep, Teil 6)

- Status: abgeschlossen (`bce6c8e`, Inhalt, Guard und Zustandsdateien in einem Commit), geplanter Lauf,
  Zähler 38 -> 39, Branch `claude/deep-review-v159`, gebaut auf
  dem Kettenkopf v158 (`b5efafc`). Der zugewiesene Worktree stand auf v136 (`781cdad` = `origin/main`);
  gearbeitet wurde per `git worktree add -b ... claude/deep-review-v158` im Scratchpad. Die
  Ahnenprüfung über alle `refs/heads` und `refs/remotes` fand **keine** Spitze außerhalb des Kopfs,
  und das Kettenkopf-Worktree war seit 2026-10-28 07:50 unberührt, also keine laufende Parallelsession.
- **Hebel aus v158** (Teil 6, der Abschluss des Sweeps an A4): unterstellt eine Aussage über
  Tokenmengen oder Epochen stillschweigend einen Optimizer? Antwort an A4: **nein, und genau das ist
  der Punkt.** A4 nennt in der ganzen Aufgabe keinen Optimizer (geprüft: 0 Treffer für `adam`,
  `optimiz*` außer „optimization steps“ und „optimization procedure“, `learning rate`) und fixiert
  statt Epochen die **Schritte**: 8 B200-GPUs, Batch 128 je Gerät, Kontextlänge 512, 16.384
  Optimierungsschritte, also „about 2³³ = 8.6B training tokens sampled during training“. Wie oft ein
  Token gesehen wird, ist damit keine Einstellung, sondern der Quotient 2³³/S – entschieden allein
  vom Filter des Studenten.
- **Die Lücke.** Die App hatte beide Hälften und hat sie nie multipliziert: `cascade-yield` rechnet
  Dokumente hinein und Dokumente heraus, `batch-windows` zieht Fenster mit Zurücklegen nach A1s
  `data_loading` – aber „16.384 Optimierungsschritte“, 2³³, 8.589.934.592 und „C = W“ kamen in
  `index.html` **null Mal** vor (je gegen `b5efafc` geprüft). Damit gab es keine Zahl für die Frage,
  wie oft der Lauf die eigenen Tokens anfasst – obwohl die Schnellpfad-Station
  „Tokenisieren & Datenqualität messen“ (`tokenize_data · train_model`) genau verlangt, „das
  Tokenbudget vor dem Vergleich zu definieren“.
- **Neue Formelkarte `budget-coverage`** (DE/EN, Antwortschlüssel, Quellen `a4` und `a1`), kuratiert am
  Ende von `data-pipeline`. Modell: C = W·b·m·T = 2³³, E = C/S, nie gezogen ≈ e^(−E), und
  **ν = (1 − e^(−E))/E** als Anteil des Budgets, der auf ein noch nicht gesehenes Token fällt.
  - **ν ist der scharfe Anker**, weil es allein an E hängt: über acht E-Werte mal 17 Skalen
    (S von 2²⁰ bis 2³⁶, C mitgezogen) bitgleich konstant, während beide Beträge um Zehnerpotenzen
    laufen. Drei falsche Modelle desselben Handels reißen es.
  - Drei Filterstärken auf S_roh = 2³⁵: E = 0,250000 / 1,000000 / 4,000000, nie gezogen 77,8801 % /
    36,7879 % / 1,8316 %, distinkte Tokens 7.600.347.221 / 5.429.874.255 / 2.108.151.113. Die
    Sättigung ist in beide Richtungen geprüft: distinkt steigt streng mit S, bleibt über
    S = 2²⁸..2⁵⁰ stets unter C und erreicht bei 2⁵⁰ 99,9996 % davon.
  - **Der Drehpunkt ist bewiesen, nicht behauptet:** min(1, E) − (1 − e^(−E)), der Abstand der beiden
    Lesarten von „sampled“, hat sein Maximum exakt bei E = 1 und beträgt dort e^(−1) = 0,367879 –
    3.160.060.337 gefilterte und tokenisierte, aber nie trainierte Tokens.
  - **Die Chinchilla-Falle.** C/N = 8.589.934.592/430.000.000 = 19,9766, nur 0,1170 % neben Hoffmanns
    20, die das Glossar als Empfehlung führt – und unter AdamW gefittet sind. C ist dagegen ein
    Produkt aus vier Zeitplanzahlen: alle drei Filterstärken haben dieselbe C/N, und E ist darin
    unsichtbar. Beide Richtungen im Guard.
  - **Zwei Koinzidenzen machen den mittleren Fall blind**, und die Karte schreibt sie selbst aus:
    ν und der gesehene Anteil fallen bei E = 1 auf dieselbe 0,632121 zusammen (und nur dort), und
    E = 1 ist sein eigener Kehrwert – wer C/S und S/C vertauscht, vertauscht genau den lockeren mit
    dem strengen Filter. Deshalb rechnet die Karte drei Fälle statt einen.
- **Ein echter Textdefekt derselben Klasse**, beim Schreiben gefunden: die Station nannte als **erste
  Spur** für einen besseren Loss „mehr Tokens“ – eine Ursache, die A4s festes Budget ausschließt.
  Jetzt „mehr distinkten Tokens“ plus dem Satz, dass jede Datenvariante auf denselben 2³³ Tokens
  trainiert, in beiden Sprachen; der Guard verlangt beide Richtungen.
- **Guard `card budget coverage` (neu, Suite 115 -> 116 Blöcke, 826 Prüfungen):** A4s vier Zahlen
  nachgerechnet (1.024 Sequenzen, 524.288 Tokens je Schritt, 16.777.216 Fenster, C = 2³³), die
  Identität S·(1 − e^(−E)) = ν·C, beide Monotonien, die Decke in beide Richtungen, der Drehpunkt
  als Maximum über 200.000 Werte, beide Koinzidenzen samt Eindeutigkeit, die Modellgrenze im Render
  verlangt (gleichverteilt, mit Zurücklegen, Blockabhängigkeit, die m Randpositionen, Qualität
  außerhalb), die Verdrahtung und die Station in beiden Sprachen. `bcHold` prüft zusätzlich beide
  Zifferränder, damit eine angehängte Stelle nicht durchgeht.
- **Mutationstest:** 33 Mutationen, **0 entkommen, 0 inert** (keine von einem anderen Block gefangen),
  zwei Kontrollmutationen grün. Der erste Durchgang ließ eine durch – „Drehpunkt E = 1“ auf „E = 2“
  geändert –, weil der Block den Satz des Drehpunkts selbst nicht verankert hatte; die Prüfung steht
  jetzt darin. Gearbeitet mit der Schlankfassung (Setup bis `englishFormulas` plus nur dem neuen
  Block, 0,26 s statt 181 s).
- **Ein bestehender Block fand einen echten Defekt:** `card numerals` färbte die volle Suite rot, weil
  der deutsche `vars`-Eintrag A4s Satz wörtlich zitierte — „about 2³³ = 8.6B training tokens sampled
  during training“ — und „8.6“ für einen deutschen Leser ein Dezimalpunkt ist. Ein englisches
  Originalzitat ist also dieselbe Kollisionsquelle wie eine eigene Zahl. Beide Sprachen zitieren jetzt
  nur noch „training tokens sampled during training“.
- **Kein Browsertest** (geplanter Lauf). Ersatz: headless Render der Karte in beiden Sprachen.
- Cache-Bump auf **v137** (sw.js zweimal, index.html, README); README 106 -> 107 Formeln.
- Der Iteration Counter wurde erhöht, da der Run über einen Scheduled Task startete.

## v158 - 2026-10-28 - wie viele Zustandstensoren der gewrappte Optimizer fuehrt (Optimizer-Annahmen-Sweep, Teil 5)

- Status: abgeschlossen (`bb11bec`, Inhalt, Guard und Zustandsdateien in einem Commit), geplanter
  Lauf, Zaehler 37 -> 38, Branch `claude/deep-review-v158`, auf dem
  Kettenkopf v157 (`a1a9ed6`). Der zugewiesene Worktree stand auf v136 (`781cdad` = `origin/main`)
  und `git switch` war gesperrt; gearbeitet wurde in einem eigenen Worktree per
  `git worktree add -b ... a1a9ed6` im Scratchpad. Die Ahnenpruefung ueber alle Branch-Spitzen fand
  genau einen Kettenkopf (`a1a9ed6` liegt auf `claude/deep-review-v157` **und**
  `claude/affectionate-vaughan-3d2da2`, alles andere ist Vorfahr); das Haupt-Checkout ist seit dem
  Leseposition-Merge unveraendert (letzter Touch an `index.html` 2026-10-05 21:09), also keine
  laufende Parallelsession. Report: `tmp/deep-review-2026-10-28-claude.md`.
- **Hebel aus v157** (Teil 5, die Gegenrichtung der Teile 2 bis 4: nennt die App eine
  Zustandsgroesse oder Reduktionsmenge, die stillschweigend SGDs ein Moment oder Adams zwei
  unterstellt?). Antwort: ja, und **A2 sagt es selbst in einem Satz**. S. 37 (§6):
  „For example, the AdamW optimizer maintains two floats per parameter, meaning that it consumes
  twice as much memory as the model weights" - als Tatsache hingeschrieben. Die Klasse, die das
  unmittelbar folgende Problem verlangt, ist aber optimizerfrei: „The class should wrap an
  arbitrary input PyTorch `optim.Optimizer`", `optimizer_cls` „(e.g., `optim.AdamW`)", und „any
  remaining keyword arguments are forwarded to the constructor of the `optimizer_cls`". Die Zwei
  ist ein **Beispiel**, und `optimizer_state_sharding_accounting` (a), (b) und (c) werden alle drei
  dagegen gestellt.
- **Die App trug das Beispiel als Konstante.** `SHARD_O = 8*SHARD_PARAMS` fest verdrahtet, der
  `observe`-Text ueber „Faktor vier", der Transfer-Kurzcheck ueber „die Haelfte der Haelfte ist ein
  Viertel", der zweite `misconception`-Punkt ueber dasselbe Viertel - und `optimizer_cls`,
  `momentum_buffer`, `amsgrad`, `optim.SGD` sowie „arbitrary input PyTorch" kamen in `index.html`
  **gar nicht** vor (je 0 Treffer gegen `a1a9ed6` geprueft).
- **Lab `shard-ledger`, neuer Modus C** „Wechselkurs - welcher Optimizer gewrappt wird", zwei
  Regler (World Size wie in den Modi A und B, plus der gewrappte Optimizer). Vier Eintraege, alle
  durch A2s eigene Schnittstelle erreichbar: `optim.SGD` k = 0, mit `momentum = 0,9` k = 1,
  `optim.AdamW` k = 2 (A2s Beispiel), `optim.AdamW(amsgrad = True)` k = 3 - der letzte ist der
  schaerfste, weil `amsgrad` genau durch die `**kwargs` laeuft, die A2s eigene `__init__`-Signatur
  an `optimizer_cls` weiterreicht.
  - **Teil (a) ist nicht drei Zahlen, sondern 4N, 8N und (8+4k)N**, Faktor letzter zu erster exakt
    **2 + k**: 2 bei k = 0 (12.995,95 / 25.991,89 / **25.991,89** MiB - der dritte Zeitpunkt *ist*
    der zweite), 3 bei k = 1, **4 bei k = 2** (die Zahl, die das Lab bisher druckte), 5 bei k = 3.
  - **Der eigentliche Fund: der Wechselkurs ist k und sonst nichts.** Gespart wird O·(W−1)/W,
    zusaetzlich gesendet P·(W−1)/W - ein Ringdurchlauf mehr als DDPs All-Reduce. Der Ringfaktor
    steht in beiden Zaehlern und kuerzt sich weg: gespart je zusaetzlich gesendetem Byte ist
    O/P = k. Nicht N, nicht W, nicht die Praezision. Gemessen ueber alle fuenf World Sizes und
    beide Praezisionen: AdamW 2,000000, SGD mit Momentum 1,000000, amsgrad 3,000000, SGD ohne
    Momentum 0,000000. Das ist die Antwort auf (b): ob die Verlangsamung die Ersparnis wert ist,
    hat ohne k keine Antwort, und bei k = 0 lautet sie nein.
  - **ZeRO-1 ist bei jedem k umsonst**: kein zusaetzliches Byte (0,00 MiB bei jedem W und jedem k)
    bei derselben Ersparnis. Teil (c) als Zahl, und die einzige Aussage dieses Abschnitts, die
    nicht am gewrappten Optimizer haengt.
  - **Zwei Leerlaufachsen, beide vom Modus selbst benannt und beide zugleich moeglich:** bei k = 0
    faellt der dritte Zeitpunkt auf den zweiten, die Ersparnis ist null, und der Aufpreis bleibt
    stehen - bei W = 2 sind das 6.497,97 MiB, genau so viel wie bei AdamW, denn der Aufpreis kennt
    k nicht. Bei
    W = 1 ist nichts zu sharden und nichts zu senden.
  - **Was der Modus nicht behauptet** (im Render, nicht nur im Kommentar): gezaehlt werden
    Zustandstensoren in Parameterform und in FP32 - Adams Schrittzaehler faellt heraus, Adafactors
    faktorisierter zweiter Moment ist in diesem Modell nicht darstellbar, und dass A2s Tests mit
    allen vier Aufrufen durchlaufen, behauptet der Modus nicht. Die Praezision ist in Modus C
    **gar nicht einstellbar**, weil sie keine Zahl bewegen wuerde (Masterparameter und
    Optimizer-State bleiben in beiden Einstellungen FP32).
- Lab-Eintrag in beiden Sprachen nachgezogen: `desc`, `formula` (O = 4kN und der Wechselkurs), ein
  neues Symbol `k` (das A2s Schnittstelle beim Namen nennt), vier Saetze im `observe`, ein fuenfter
  `misconception`-Punkt. 31 neue `ui`-Eintraege.
- **Guard `optimizer state exchange` (neu, Suite 114 -> 115 Bloecke, 1.736 Pruefungen):** k wird
  **gemessen statt getippt** - die vier Optimizer stehen als Update-Regeln im Guard, legen ihre
  Puffer traege an, und die Puffer in Parameterform werden nach dem Konstruktor (0 bei allen vier),
  nach dem ersten Schritt (0, 1, 2, 3) und nach dem zweiten (unveraendert) gezaehlt; jede Regel
  muss die Parameter dabei auch bewegen. `SHARD_O` muss exakt die k = 2-Zeile sein, sonst reden der
  neue Modus und die beiden alten ueber denselben Optimizer verschieden. Der Wechselkurs als
  Identitaet gegen ein hier neu hergeleitetes Ringmodell, ueber alle Zustaende, und drei falsche
  Modelle desselben Handels muessen sie reissen. Praezisions-Leerlauf in beide Richtungen (Modus C
  darf sich nicht bewegen, FSDPs Zeile in Modus A muss), beide Leerlaufachsen in beide Richtungen,
  80 gerenderte Zustaende in beiden Sprachen Zelle fuer Zelle zurueckgelesen, die Modellgrenze im
  Render verlangt, die Verdrahtung samt DOM-gegen-Binding-Gleichheit, und vier eingebaute Fixtures
  plus eine Kontrolle, die gruen bleiben muss.
- **Struktureller Nebeneffekt: `shard-ledger` ist jetzt renderbar.** Die drei Stage-Funktionen
  lasen ihre Regler selbst aus dem DOM, deshalb hatte **kein** Guard dieses Lab je gerendert - nur
  die Arithmetik darunter war gehalten. Alle drei nehmen jetzt das optionale Binding (ueber
  `shardRead`, nach dem Muster der uebrigen 16 Labs), und das Lab ist in `renderLabs` aufgenommen:
  `render coverage` 16 -> **17 Labs**, 33.007 -> **33.487 Zustaende**, acht Anker ueber alle drei
  Modi. Dabei fiel sofort ein Defekt derselben Klasse auf, die `scientific notation` fuer dieses
  Lab schon einmal gepinnt hatte: die DDP-Zeile des neuen Modus druckte `0,00` als
  **Stringliteral**, im englischen Render also „saved 0,00". Jetzt durch `shardNumber(0)`.
- **Kein Browsertest** (geplanter Lauf). Ersatz: alle 40 Modus-C-Zustaende je Sprache headless
  gerendert, Tags ausbalanciert, kein NaN/undefined/uninterpoliertes Template/Infinity, kein
  Dezimalpunkt im deutschen und kein Dezimalkomma im englischen Render. Die volle Suite rendert
  `shard-ledger` zusaetzlich im Render-Coverage-Sweep in allen drei Modi; sie laeuft damit 181 s
  statt 172 s.
- Cache-Bump auf **v136** (sw.js zweimal, index.html, README).
- Der Iteration Counter wurde erhoeht, da der Run ueber einen Scheduled Task startete.

## v157 - 2026-10-27 - die Lernrate, die §6.4 festhaelt, waehrend es den Batch durch 32 teilt (Optimizer-Annahmen-Sweep, Teil 4)

- Status: abgeschlossen (`d052190` Inhalt, Guard und Zustandsdateien; Guard-Nachschaerfungen und
  Report als Folgecommit), geplanter Lauf, Zaehler 36 -> 37, Branch `claude/deep-review-v157`, auf
  dem Kettenkopf v156 (`0573619`). Der zugewiesene Worktree stand auf v136 (`781cdad`) und wurde
  per `git merge --ff-only` aufgeholt; die Ahnenpruefung ueber alle Branch-Spitzen **und
  Remote-Refs** fand vor dem Lauf keinen verlorenen Zweig, kein Deep-Review-Branch trug
  uncommittete Arbeit, und der Kettenkopf-Worktree `wt156` war sauber (letzter Touch 2026-10-26
  08:29). Report: `tmp/deep-review-2026-10-27-claude.md`.
- **Hebel aus v156** (Teil 4 des Sweeps: unterstellt A5 irgendwo eine Batch- oder
  Gruppenabhaengigkeit der Lernrate, und mit welchem Optimizer?). Antwort: **A5 unterstellt
  nichts - und genau das ist der Befund.** §4.3 druckt `learning_rate = 1e-5` mit AdamW,
  `betas = (0,9; 0,95)`, `weight_decay = 0,0` und `max_grad_norm = 1,0`. §6.4 teilt dann
  `train_batch_size` durch 32 (256 -> 8, `gradient_accumulation_steps = 1`, „32x off policy",
  also 32 Optimizer-Schritte je Inferenzbatch statt einem) und schreibt dazu „Please keep
  hyperparameters fixed with respect to your previous RL runs"; `grpo_experiments_off_policy`
  (10 Punkte) wiederholt es („for your choice of learning rate") und fragt im selben Problem
  „How does going off-policy affect training stability and variance between runs?".
- **Die App hatte beide Haelften und hat sie nie verbunden.** `rlvr-system-transfer` rechnete
  §6.4s Plan (32 Schritte zu je 8, 6.400 Optimizer-Schritte statt 200) und sagte zur Lernrate
  nichts; `stability-edge` fuhr McCandlishs Regel η_opt(B) ∝ (B/(B + B_crit))^α auf A1s
  Batchsweep und wusste von A5 nichts. A5s gedrucktes `learning_rate = 1e-5` kam in
  `index.html` als GRPO-Lernrate **gar nicht** vor: die einzigen 1e-5 waren ein
  RMSNorm-Epsilon und eine allgemeine SFT-Spanne.
- **Lab `rlvr-system-transfer`, neuer Modus C** „welche Lernrate zu diesem Plan gehoert", mit
  vier Reglern (`train_batch_size` aus derselben Liste wie Modus A, Optimizer samt α,
  B_crit, und ob die Lernrate festgehalten oder neu getunt wird).
  - Exakt und modellfrei: 51.200 Antworten ueber den ganzen Lauf, **bei jedem
    train_batch_size dieselbe Zahl** - Off-Policy kauft Schritte, keine Daten.
  - Mit B_crit = 256 (A5s eigener On-Policy-Batch): die weitergereichte Lernrate ist unter
    AdamW **4,062019-mal** zu heiss und unter SGD **16,500000-mal** - und der eine Faktor ist
    exakt das Quadrat des anderen, weil α nur 0,5 oder 1 ist. Dieselbe Gestalt wie r gegen r²
    in v156s `target-config`. Angewandt wird sie 32-mal je Rollout-Batch statt einmal.
  - **Der Leerlauf des Modus ist der Batch selbst:** bei `train_batch_size = 256` ist das
    Verhaeltnis exakt eins, und zwar unter **jedem** α. Wer den On-Policy-Lauf nicht verlaesst,
    sieht eine Tabelle, die die beiden Optimizer nicht unterscheiden kann; der Modus sagt das
    dort selbst.
  - Daneben: `max_grad_norm = 1,0` bleibt stehen, waehrend der Rauschanteil der gemessenen
    Norm mit √(256/B) waechst - bei §6.4s Vorgabe um 5,656854. Der eine Hyperparameter, den
    A5 festhaelt, und der eine, den es aendert, greifen ineinander.
  - **Was der Modus nicht behauptet:** dass B_crit fuer einen GRPO-Lauf auf GSM8K bekannt sei -
    A5 misst sie nirgends, deshalb ist sie ein Regler, und fuer kleines B_crit verschwindet der
    ganze Befund (1,392621 beim kleinsten gegen 5,079370 beim groessten Kandidaten, gemessen).
    McCandlish et al. messen fuer Adam 0,5 < α < 1; α = 0,5 ist die eine Grenze dieses Bandes.
    Und die Regel spricht ueber den rauschbegrenzten Teil, nicht ueber Staleness - die ist der
    andere Unterschied, den §6.4 einfuehrt, und sie steht in Modus B.
- Die beiden α werden aus `stability-edge`s `SE_OPTIMIZERS` **gelesen** statt neu getippt, damit
  die zwei Labs, die dieselbe Regel fahren, nicht auseinanderlaufen koennen. Lab-Eintrag in
  beiden Sprachen nachgezogen: `desc`, `mental`, `formula` (die Regel mit ihrem α), drei neue
  Symbole (B_crit, α, max_grad_norm), ein `observe`-Schritt fuer Modus C und ein vierter Punkt
  in `misconception`.
- **Guard `offpolicy lr` (neu, Suite 113 -> 114 Bloecke, 5.003 Pruefungen):** die Gestalt der
  Regel wird **gemessen statt getippt** - eine quadratische Zielfunktion mit bekannter Hesse-
  Matrix und bekanntem Gradientenrauschen hat eine exakt optimale Einzelschritt-Lernrate, und
  deren Minimierung liefert η_opt(B) = 0,390955 · B/(B + 201,8447), also die Regel mit α = 1,
  den Fall, den McCandlish herleitet. Bestaetigt auf einem zweiten Weg (Ternaersuche ueber η an
  sechs Batchgroessen) und von allen drei falschen Lesungen gerissen (B und B_crit getauscht,
  Anteil ohne Offset, Wurzel statt Linearitaet). Die Toleranz ist **eine** Konstante fuer
  Vergleich und Fixtures, und ihr Spielraum ist gemessen statt angenommen. Dazu: α gegen
  `SE_OPTIMIZERS` und gegen die α, die jedes Label selbst druckt; der Leerlauf in beide
  Richtungen; hotAdam² = hotSgd **und** hotAdam ≠ hotSgd ausserhalb von 256; Monotonie im Batch;
  die Dateninvarianz in beide Richtungen; 160 gerenderte Zustaende in beiden Sprachen Zelle fuer
  Zelle zurueckgelesen; die vier Regler je einzeln bewegt, damit kein Regler Dekoration ist; und
  die zwei Prosazahlen **in ihrem eigenen Satz** verlangt, weil 32 und 51.200 auch andere Labs
  drucken. Der englische Durchlauf rendert englische Prosa (`localizedUi` an den echten
  Sprachpack gebunden) und muss das beweisen; der Dezimaltrenner wird ueber die Zellen **und**
  ueber den ganzen Render geprueft.
- **Mutationstest:** 56 Mutationen (52 an `index.html`, 4 an `i18n-en.js`), **0 entkommen,
  0 inert**: alle 52 Defektmutationen von `offpolicy lr` selbst gefangen, alle 4 Kontrollen
  gruen, Kontrolle vor und nach dem Lauf gruen. Schlankfassung 11,5 s je Lauf statt 172 s.
  Drei echte Luecken, alle geschlossen: (1) der Anker `<option value="lr">` war **nicht
  eindeutig** - `target-config` traegt seit v156 eine Option mit demselben Wert, die Pruefung
  „Modus C ist waehlbar" war also von einem **anderen Lab** verbuergt; jetzt in
  `rlvrSystemMarkup`s eigenem `rsMode`-Select und mit genau drei Modi. (2) Der
  Trennzeichentest las nur die Zellen - ein englisches **Label** mit deutschem Komma kam
  durch, weil es im Untertitel steht; jetzt der ganze Render, mit strukturellem Abzug fuer
  `§6.4` und Tausendergruppen. (3) Drei Faenge gehoerten zunaechst anderen Bloecken (rohes
  `toFixed`, entferntes Symbol, deutsche Untertitelzahl); mit neutralisierten
  Vorgaengerpruefungen faengt der neue Block alle drei selbst, der Fang ist damit belegt und
  nicht geliehen.
- **Kein Browsertest** (geplanter Lauf). Ersatz: alle 80 Modus-C-Zustaende je Sprache headless
  gerendert (4.728 bis 5.159 Zeichen), Tags ausbalanciert, kein NaN/undefined/uninterpoliertes
  Template/Infinity, kein Dezimalpunkt im deutschen und kein Dezimalkomma im englischen Render.
  Die volle Suite rendert den Modus zusaetzlich im Render-Coverage-Sweep und im
  Lab-Render-Sweep in beiden Sprachen; sie laeuft damit 172 s statt 161 s.
- Cache-Bump auf **v135** (sw.js zweimal, index.html, README).
- **Naechster Kandidat:** Teil 5 waere die Gegenrichtung desselben Sweeps - A2. `offpolicy-clip`,
  `microbatch-denominator` und der neue Modus C sprechen jetzt alle ueber AdamW; A2s
  `optimizer_state_sharding` und `ddp_overlap_individual_parameters` rechnen dagegen mit
  Optimizer-**Speicher** und Kommunikation. Erster Prueffling: ob die App irgendwo eine
  Zustandsgroesse oder eine Reduktionsmenge nennt, die stillschweigend SGD (ein Moment) oder
  Adam (zwei) unterstellt, und ob A2s eigene Zahlen dieselbe Annahme tragen.
- Der Iteration Counter wurde erhoeht, da der Run ueber einen Scheduled Task startete.

## v156 - 2026-10-26 - welche Lernrate zu der eingereichten Breite gehoert (Optimizer-Annahmen-Sweep, Teil 3)

- Status: abgeschlossen (`fc379ac` Inhalt, Guard und Zustandsdateien in einem Commit), geplanter
  Lauf, Zaehler 35 -> 36, Branch `claude/deep-review-v156`, auf v155 `b9d7695`. Der zugewiesene Worktree stand auf v136 (`781cdad`); die Ahnenpruefung ueber
  alle Branch-Spitzen fand vor und nach dem Lauf keinen verlorenen Zweig, und kein Zweig ist
  Nachkomme des Kettenkopfs. Report: `tmp/deep-review-2026-10-26-claude.md`.
- **Hebel aus v155** (Teil 3 des Sweeps: steht in A3/A5 eine Skalierungsregel, deren Herleitung
  einen anderen Optimizer voraussetzt als das Handout?). Der Prueffling war A3s Hinweis, die
  Lernrate je Modellgroesse zu waehlen. Befund ist schaerfer als erwartet: **A3 §3.3 endet mit
  „If you were to train a model with your predicted optimal number of parameters, what
  hyperparameters would you use?“, und `target-config` zitierte diese Frage woertlich, beantwortete
  aber nur die Haelfte, die in `architecture_config` steht** - n_layer, d_model, head_dim,
  total_train_tokens. Die Lernrate, fuer die A3 den dritten Eintrag seiner eigenen Bibliographie
  mitbringt (Yang et al., Tensor Programs V), wurde nirgends in der App gerechnet, und A3s
  gedrucktes `peak_value` 3e-4 bei hidden_size 448 (§3.2) kam in `index.html` ueberhaupt nicht
  vor - das einzige 3e-4 war A5s GSPO-Cliprange. `mup-transfer` und `mup-derivation` trugen die
  Rollentabelle in abstrakten r-Faktoren und hoerten dort auf.
- **Lab `target-config`, neuer Modus C** „welche Lernrate zu dieser Breite gehoert“, mit vier
  Reglern (Einreichung aus denselben drei Ecken wie Modus B, `optimizer_config` AdamW oder SGD,
  `intermediate_size` mitgewachsen oder stehengelassen, `tie_word_embeddings`). Basis sind A3s
  eigene gedruckte Zahlen, und vier der fuenf werden aus `run-budget-ledger`s `RB_ARCHS[0]`
  gelesen statt neu getippt, damit die beiden Labs nicht auseinanderlaufen koennen.
  - r = 2048/448 = 4,571429. Die Tabelle gibt je Rolle den Faktor und die Lernrate daraus:
    Embedding bleibt bei 3,000000e-4, Attention, beide MLP-Matrizen und Readout fallen auf
    6,562500e-5. Unter SGD steigt das Embedding auf 1,371429e-3, Attention und MLP bleiben
    stehen, der Readout faellt genauso - **die beiden Regeln stimmen genau in den Rollen
    ueberein, deren Fan-out sich nicht bewegt**, und das ist bei festem `vocab_size` immer der
    Readout. Das ist die Antwort auf `mup-derivation`s eigene Pruefrage (b), an A3s Zahlen statt
    am r = 4 der Karte.
  - **Der eigentliche Fund:** A3 §3.2 listet die Felder von `architecture_config` vollstaendig
    auf, und keines davon ist eine Initialisierung; `optimizer_config` traegt genau ein
    `peak_value`. Die Rollentabelle ist also gar nicht einreichbar. Die Spanne zwischen
    groesstem und kleinstem Faktor ist damit keine Zahl, die man abschickt, sondern der Faktor,
    den die Einreichung nicht ausdruecken kann - und er haengt am Optimizer, nicht an der
    Architektur: **r = 4,571429 unter AdamW, r² = 20,897959 unter SGD**. `tie_word_embeddings`
    ist dasselbe Statement an zwei benannten Rollen und steht als Feld direkt daneben.
  - **Die Regel liest hidden_size, nicht N.** Zwei der drei einreichbaren Ecken haben dasselbe
    d_model und unterscheiden sich nur in n_layer: ihre Parameterzahlen liegen 5,882353 %
    auseinander und sie bekommen dieselbe Lernrate. Eine Skalierung ueber N liefert dort zwei
    verschiedene Werte und liegt an der naechstgelegenen Ecke um den Faktor 8,634921 daneben;
    eine Wurzel statt der Breite um 2,138090.
  - **Was der Modus nicht behauptet:** dass A3s Modell in μP parametrisiert sei. A3 §3.1 verweist
    auf Assignment 1, A1 §3.3.1 schreibt σ² = 2/(d_in+d_out) vor - Standardparametrisierung, und
    die API hat ohnehin kein Feld dafuer. Die Faktoren sind Richtung und Groessenordnung, nicht
    Garantie: dieselbe Rechnung sagt fuer die Standardparametrisierung, dass eine Aktivierung je
    Schritt um etwa η·n_in waechst, die an 448 getunte Lernrate an 2048 also um etwa r zu heiss
    ist. Dazu: die Batchachse bleibt auf A3s 128 und hat ihre eigene, ebenfalls
    optimizerabhaengige Regel (`stability-edge`, v155); die Herleitung kennt keine Tiefe; und ein
    proportional mitgewachsenes `intermediate_size` ist in der Regel keine ganze Zahl, waehrend
    das Feld eine sein muss.
- Lab-Eintrag in beiden Sprachen nachgezogen: `desc`, `mental`, `formula` (die beiden
  Lernratenregeln), drei neue Symbole (η₀, r, n_in/n_out), ein `observe`-Schritt fuer Modus C und
  ein dritter Punkt in `misconception`.
- **Guard `target-config/lr` (neu, Suite 112 -> 113 Bloecke, 541 Werte):** beide Lernratenregeln
  werden **gemessen statt getippt** - ein echtes Update der Form, die die Herleitung annimmt, auf
  eine echte Matrix angewandt und aus einem echten Forward Pass ausgelesen, reproduziert
  η = Θ(1/n_in) fuer Adam und Θ(n_out/n_in) fuer SGD ueber 30 Formpaare auf Maschinengenauigkeit.
  Drei falsche Regeln (Adam liest den Fan-out, SGD nur den Fan-in, Faktor auf dem Kopf) muessen
  denselben Vergleich bei jedem Lauf reissen. Jede Zeile wird gegen das Feldpaar gehalten, das sie
  selbst druckt (`hidden_size → intermediate_size`), weil Adam einen falschen Fan-out gar nicht
  sieht. Spanne, Tying-Abstand, Ober- und Untergrenze der Tabelle gegen die Regel; kein Faktor
  darf am Vokabular haengen, in beide Richtungen geprueft; Basis gegen `RB_ARCHS[0]` und gegen
  A3s eigene Kopfzahl-Bedingung; die beiden Zahlen, die der Modus in Prosa schreibt statt zu
  rechnen, werden **in genau diesem Absatz** in beiden Sprachen verlangt - der ganze Pack haette
  nichts geprueft, weil 21.676.032 auch andere Labs drucken.
- **Mutationstest:** 41 Mutationen, **38 gefangen, 0 entkommen**, 3 Kontrollen inert, 0 Kontrollen
  faelschlich gefangen, Kontrolle vor und nach gruen (Schlankfassung Setup + Block, 0,35 s je Lauf).
  Der erste Lauf liess drei durch, alle drei echte Luecken: ein falscher Fan-out des MLP-Eingangs
  (unsichtbar fuer die Adam-Spalte), eine englische Prosazahl (die Pruefung suchte im ganzen Pack
  statt im Absatz) und eine aufgeweichte Markierungstoleranz. Die erste wurde durch die
  Feldpaar-Pruefung geschlossen, die zweite durch Verankerung am Satz. Die dritte ist ein
  **aequivalenter Mutant**: der naechste Faktor unter der Spitze liegt gemessene 78,13 % weg, jede
  Toleranz unter ~0,78 markiert dieselben Zeilen. Der Guard misst diesen Abstand jetzt und faengt
  eine Toleranz jenseits davon (0,9) - die Schlaffheit ist damit gemessen statt stillschweigend.
- **Kein Browsertest** (geplanter Lauf). Ersatz: alle 24 Modus-C-Zustaende je Sprache headless
  gerendert (8054 und 7735 Zeichen im laengsten Zustand), Tags ausbalanciert, kein
  NaN/undefined/uninterpoliertes Template, kein Dezimalpunkt in den deutschen und kein
  Dezimalkomma in den englischen Zellen. Die volle Suite rendert den Modus zusaetzlich im
  Render-Coverage-Sweep (33.007 Zustaende, dreifacher Moduszaehler) und im Lab-Render-Sweep in
  beiden Sprachen. Die volle Suite laeuft damit 161 s statt 93 s; das Kreuzprodukt wurde bewusst
  nicht beschnitten, weil die Pruefung „der Render bewegt sich nicht mit einem versteckten Regler"
  die versteckten Regler variierend braucht.
- Zwei Prosakorrekturen aus dem eigenen Render: „das Embedding ist das einzige, dessen Fan-in
  nicht mitwaechst“ gilt nur bei mitgewachsenem `intermediate_size` (praezisiert), und die
  Markierung der Spitzenzeilen hing vorher an einem ulp, weil unter SGD mit stehengelassenem
  `intermediate_size` zwei Rollen mathematisch gleich liegen (Toleranz statt Gleichheit).
- Cache-Bump auf **v134** (sw.js zweimal, index.html, README).
- **Naechster Kandidat:** Teil 4 waere A5: `scaling-transfer`s μP-Rollen und die neue
  Modus-C-Tabelle treffen in A5 auf eine Lernrate, die gegen die Gruppengroesse skaliert wird
  (§4.2.4 normalisiert ueber B oder Z, v153). Steht dort eine Regel, die eine Batch- oder
  Gruppenabhaengigkeit der Lernrate unterstellt, und mit welchem Optimizer? Erster Prueffling:
  A5s eigene Lernraten in SFT und GRPO gegen `microbatch-denominator` und `seed-variance`.
- Der Iteration Counter wurde erhoeht, da der Run ueber einen Scheduled Task startete.

## v155 - 2026-10-24 - welcher Optimizer hinter der Lernratenregel steht (Optimizer-Annahmen-Sweep, Teil 2)

- Status: abgeschlossen (`72e435e` Inhalt, `1faa712` Guard), geplanter Lauf, Zaehler 34 -> 35,
  Branch `claude/deep-review-v155`, auf v154 `ac3f9a4`. Report: `tmp/deep-review-2026-10-24-claude.md`.
- **Quelle beschafft** (der v154-Kandidat verlangte sie, bevor etwas geaendert wird): McCandlish
  et al. 2018 (arXiv 1812.06162, die Arbeit, die L1 fuer die kritische Batchgroesse nennt). §2.2
  Gl. 2.6 leitet ε_opt = ε_max/(1 + B_noise/B) fuer reines SGD her; §3.1: „For Adam and RMSProp
  the optimal learning rate initially obeys a power law ε(B) ∝ B^α with α between 0.5 and 1.0“;
  Anhang A.2 Gl. A.3 (B/(B + B*))^α als Zentrum der Rastersuche, α = 1 fuer SGD/Momentum,
  0,5 < α < 1 fuer Adam; Anhang E.2 motiviert α = 0,5 aus Adams √v, ein grosses β₂ (0,999)
  schiebt α Richtung 1. L9 und A1 nennen keine Regel; A1 trainiert mit AdamW.
- **Lab `stability-edge` Modus B:** neuer Regler „Welcher Optimizer die Lernratenregel bestimmt“
  (SGD oder Momentum α = 1, Default; AdamW mit schnellem zweitem Moment α = 0,5). Spalten und
  Ledger folgen α: bei B = 1 liegt die fuer B = 128 getunte LR unter SGD 85,6667-fach, unter
  AdamW an der Wurzelgrenze 9,2556-fach ueber dem eigenen Optimum (B = 1024: 2,4 bzw. 1,5492
  darunter). Zwei neue Ledgerzeilen, unabhaengig vom Regler: das AdamW-Band gegenueber B = 128
  (bei B = 1 9,2556- bis 85,6667-mal kleiner) und seine Breite (3,2103 Verdopplungen, vier
  Rasterpunkte in Zweierschritten; bei B = 1024 0,6315, einer). Neuer Kasten „Warum Adam die
  Wurzel zieht“: derselbe erwartete Loss nach einem verrauschten Schritt wie bei McCandlish,
  Gewinn η·G², Preis ½η²(G² + σ²/B); SGD ergibt G²/(G² + σ²/B) = B/(B + B_crit), Adam teilt durch
  √v = √(G² + σ²/B), der Preis wird ½η² und es bleibt G²/√(G² + σ²/B) ∝ (B/(B + B_crit))^0,5.
- **Prosa korrigiert (DE/EN):** „Warum ein Batchsweep bei fester Lernrate keiner ist“ nennt SGD
  und die AdamW-Werte; „Was dieser Modus nicht behauptet“ trennt die Hyperbel (an SGD, Momentum,
  Adam, RMSProp gefittet) von der optimizerabhaengigen LR-Regel und nennt B* = B_crit als zweite
  Vereinfachung; Symboltabelle `(B/(B + B_crit))^α`, `formula`, `observe` (letzter Schritt:
  Optimizer auf AdamW) und Transferantwort („mindestens neunmal“ statt „fast zwei
  Groessenordnungen“, Raster ueber 3,2103 Verdopplungen). Nebenbefund im selben Modus: „Daraus
  folgen die beiden Beziehungen“ drehte die Herleitung um - McCandlish leiten die Hyperbel aus dem
  Rauschmodell her (§2.3) und definieren B_crit durch einen Fit an sie.
- **Nebenbefund Glossar `scaling-practice`:** „Kritische Schrittzahl-Skalierung“ versprach ohne
  Bedingung, ein 7B-Modell trainiere mit 4-facher Batchgroesse in einem Viertel der Schritte ohne
  Verlust. Auf der Hyperbel gilt das nur weit unterhalb von B_crit; an B_crit braucht die
  Vervierfachung 62,5 % der Schritte und das 2,5-Fache der Tokens. Neu geschrieben (DE/EN), mit
  L9s „The smaller the loss target, the bigger the batch“.
- Gleichungsnummern stehen als Abschnittsverweise (§2.2, §2.3, §3.1, Anhang E.2) im sichtbaren
  Text: der Panel-Dezimal-Guard liest „Gl. 2.6“ als deutschen Dezimalpunkt, und § ist die Klasse,
  die er als Quellverweis kennt. Den Guard aufzuweichen war nicht noetig.
- **Guard `stability-edge` erweitert (283 statt 191 Werte):** beide Exponenten als Minimierer
  derselben Formel fuer den erwarteten Loss (P = 1 gegen P = 1/√v, fuenf ungleiche Koordinaten, also
  braucht der Exponent nur σ²/G² = B_crit je Koordinate); Band und Breite gegen diesen zweiten
  Rechenweg; Spalten, Ledger und Prosa beider Reglerzustaende in DE und EN gerendert; Regler
  vorhanden, auf SGD vorgewaehlt, gebunden und bis `renderStabilityBatch` durchgereicht; Metadaten
  und Glossar mit gerechneten statt getippten Zahlen; die SGD-Saetze als verschwunden gehalten.
  **Mutationstest 62 / 62 gefangen / 2 Kontrollen gruen / 0 entkommen / 0 inert** (Schlankfassung
  Setup + Block). Der erste Lauf liess eine Mutation durch: der englische Satz zur umgekehrten
  Herleitung war ungeprueft - geschlossen. Volle Suite gruen (112 Bloecke, Lab-Render-Sweep 1374
  Renders). Headless-Render aller 24 Modus-B-Zustaende je Sprache mit echter de-DE-Locale: kein
  NaN/undefined, kein Dezimalpunkt in den deutschen, kein Komma in den englischen Bandzeilen, kein
  Deutsch im Englischen.
- **Naechster Kandidat:** Teil 3 des Sweeps waere A3/A5: steht irgendwo eine weitere
  Skalierungsregel (LR gegen Breite, LR gegen Batch in A3s Konfigurationsraum, A5s Lernrate gegen
  Gruppengroesse), deren Herleitung einen anderen Optimizer voraussetzt als das Handout? Erster
  Pruefling: A3s Hinweis, die Lernrate je Modellgroesse zu waehlen, gegen die μP-Karten (Adam-Tabelle,
  v137) und `scaling-transfer`.
- Cache-Bump auf **v133** (sw.js zweimal, index.html, README).
- Der Iteration Counter wurde erhoeht, da der Run ueber einen Scheduled Task startete.

## v154 - 2026-10-23 - was Clipping unter AdamW schuetzt (Optimizer-Annahmen-Sweep, Teil 1)

- Status: abgeschlossen (`a5c9c0d` Inhalt, `12c991e` + `0cfc222` Guard), geplanter Lauf, Zaehler
  33 -> 34, Branch `claude/deep-review-v154`, auf v153 `ea3dcd2`. Report:
  `tmp/deep-review-2026-10-23-claude.md`.
- **Sweep:** alle 417 Saetze der App mit Lernrate, Schrittweite, Divergenz, Gradientennorm oder
  Clipping nach Skalierungsaussagen gefiltert und gegen den Optimizer gehalten, den das jeweilige
  Assignment vorschreibt (A1 §4.3 AdamW, A1 S. 31: (0,9; 0,999) typisch, (0,9; 0,95) fuer LLMs).
  Geprueft und in Ordnung: `microbatch-denominator` und `pruning-denominator` (v153), μP-Tabelle
  (Adam-Tabelle, v137), Modus A von `stability-edge` (nennt AdamW selbst als Grenze), das
  Optimizer-Lab, `gradient-clip` (spricht schon von AdamW-Momenten), die λ^L-Optionen in
  `ablation-controls`.
- **Drei SGD-Aussagen in A1-Kontext, korrigiert (DE/EN):**
  - Konzept `clipping`, Begriff „Gradient Explosion“: „Norm 10.000 mal Lernrate 0,001 gibt einen
    Schritt von 10, Clipping begrenzt die Schrittgroesse auf 0,001“. Unter AdamW geht der Schritt in
    der Spitze gegen (1−β₁)/√(1−β₂) Normalschritte (0,447214 bei β₂ = 0,95); der Schaden sitzt in v.
    Dazu `mental` und ein dritter Check mit Antwort („Assignment 1 (A1) trainiert mit AdamW ...“).
  - Lab `loss-and-clip`, Variante „immer auf M skalieren“: „die effektive Lernrate haengt nicht mehr
    vom Gradienten ab“. Unter AdamW kuerzt sich ein ueber Adams Fenster fester Faktor; umgewichtet
    werden nur abweichende Schritte (Normen im Verhaeltnis 1 : 2 -> Schritte 5,41 % groesser).
  - Lab `loss-and-clip`, Variante „Summe statt Mittelwert“: „dieselbe Lernrate divergiert bei
    anderer Batchgroesse“. AdamW teilt den festen Faktor 32·256 = 8.192 heraus; falsch bleiben
    Test, geloggter Loss (keine Nats pro Token, exp keine Perplexity) und geloggte Norm, an der das
    Clipping dann praktisch in jedem Schritt greift.
- **Neue Formelkarte `adam-spike-clip`** (DE/EN, Antwortschluessel, Kategorie Optimierung, Quellen
  A1 und L2; Seiten A1 S. 28–29, 31–32, 34, 40 · L2 S. 15), im eingeschwungenen Zustand an A1s
  Zahlen: Spitze K = 10.000 (Norm 10.000 gegen sonst 1), α = 0,001. Unter SGD 10.000
  Normalschritte; unter AdamW u₀ = 0,447616 (β₂ = 0,95, weniger als ein normaler Schritt) bzw.
  3,165108 (β₂ = 0,999). v blaeht sich um 5.000.000,95 bzw. 100.000,999 auf und braucht
  k* = 301 bzw. 11.508 Schritte zurueck unter das Doppelte; Fehlbetrag 268,4 bzw. 10.096,6
  Normalschritte - mit β₂ = 0,999 dauert die Erholung laenger als A1s Low-Resource-Lauf
  (32 × 5.000 × 256 = 40.960.000 Tokens, 5.000 Schritte). Clipping ersetzt K vor Adam durch
  min(K, c/n): bei c = 1 und n = 1 nichts, bei n = 0,5 K = 2 (v 1,15- bzw. 1,003-fach, 0,47 bzw.
  0,50 Normalschritte). Verdrahtet: Konzept `clipping` (am Ende), Lecture 2 direkt hinter
  `sgd-lr-toy`, Station `a1-train`.
- **Guard `card adam spike clip` (311 Pruefungen):** faehrt A1s Algorithmus 1 (Bias-Korrektur in
  α_t, ε = 1e-8) durch die Spitze und haelt alle geschlossenen Formeln gegen den Lauf; Clipping mit
  der Regel des Labs (`CLIP_EPS` aus der App), die Variante „always“ ueber `clipResult` des Labs,
  der Summenfaktor aus `SE_BATCHES` (B = 32) mal 256; die drei SGD-Saetze als verschwunden gehalten,
  dort gelesen, wo die App sie rendert (Variantenarrays, Konzeptbegriff, EN-`ui`).
  **Mutationstest 70 / 68 gefangen / 2 Kontrollen gruen / 0 entkommen / 0 inert.** Der erste Lauf
  liess eine echte Luecke durch: die Alias-Pruefung fand „spitze“ in „gradientenspitze“ - jetzt
  ganze Woerter. Volle Suite gruen (112 Bloecke). Headless-Render DE/EN von Karte, Konzept,
  Lecture 2, Lab und `gradient-clip` ohne Befund (die vier „NaN“ sind Prosa: „NaN oder Unendlich“).
- **Naechster Kandidat (Teil 2 des Sweeps):** Modus B von `stability-edge` rechnet die optimale
  Lernrate als B/(B + B_crit) - McCandlishs Regel fuer SGD - und druckt daraus exakte Faktoren
  (85,6667 bei B = 1, 2,4 bei B = 1024), ohne den Optimizer zu nennen; A1s batch_size_experiment
  laeuft mit AdamW. Quelle fuer Adams Regel noetig, bevor etwas geaendert wird.
- Cache-Bump auf **v132** (sw.js zweimal, index.html, README), README 106 Formeln.
- Der Iteration Counter wurde erhoeht, da der Run ueber einen Scheduled Task startete.

## v153 - 2026-10-22 - was beim Pruning im Nenner bleibt (Handout-Abgleich A5 §5.4)

- Status: abgeschlossen (`cf378cc`), im selben geplanten Lauf wie die Bergung von v152 (Zaehler
  bleibt 33), Branch `claude/deep-review-v152-final`, auf v152 `01d80d6`. Report:
  `tmp/deep-review-2026-10-22-claude.md`.
- **Vorab geprueft und geschlossen gefunden:** die `a2-calcs`-Kerne (`data_parallel_calcs`,
  `fsdp_calcs`, `tp_calcs`, `fsdp_tp_calcs`) - das Lab `comm-crossover` rechnet alle vier vor,
  einschliesslich des nicht ueberlappten 2D-Falls (ein Viertel des ueberlappten Werts).
- **Die Luecke, quellseitig belegt:** A5 §5.4 empfiehlt, Antworten mit Advantage null nicht durch
  das Modell zu schicken und gradient_accumulation_steps um denselben Faktor zu senken, und
  verlangt, dass die geprunte Fassung denselben Gradienten liefert wie die ungeprunte;
  `grpo_train_step_variants_on_policy` macht das Pruning zur Pflicht. Die App druckte nur den
  geprunten Anteil ("RFT prunt 87,5 %"), nirgends, welche Zahl danach vom ungeprunten Batch stammen
  muss.
- **Nebenbefund, eine falsche Zusicherung:** `microbatch-denominator` begruendete in Transfer-
  Antwort und Stage-Urteil (DE/EN), eine Lernratensuche "absorbiere" einen gleichmaessigen Faktor
  ("findet der Sweep eine viermal kleinere Lernrate"). A5 trainiert mit AdamW (betas 0,9/0,95,
  weight_decay 0); Adam teilt m̂ durch √v̂, ein fester Faktor kuerzt sich dort schon vor jeder
  Suche. Simuliert mit torch: Faktor 4 aendert die Parameter nach 60 Schritten um 1,3·10⁻⁷
  (relativ), unter SGD um 300 %; ein je Schritt wechselnder Faktor (Pruning-Anteile 25-62,5 %)
  um 22,7 %. Korrigiert an vier Stellen je Sprache (inklusive Code-Kommentar).
- **Neue Formelkarte `pruning-denominator`** (DE/EN, Antwortschluessel, Kategorie RL, Quellen A5,
  L16, A1; Seiten A5 S. 21, 24, 27, 30–31 · L16 S. 35–36 · A1 S. 32), gerechnet an A5s Defaults
  (B = 256, 32 Microbatches a 8, Z = 131.072) und einem konstruierten Batch mit 68 von 256
  richtigen Antworten: Mittelwert-Baseline prunt 96 (p = 0,375, ganze Gruppen, 20 volle
  Microbatches), RFT prunt 188 (p = 0,734375, "um denselben Faktor" ergaebe 8,5 Microbatches, es
  laufen 9, der letzte mit 4). **Regel:** der Nenner bleibt B bzw. Z des ungeprunten Batches. Mit
  B′ waere jedes Gewicht um c = 1/(1 − p) zu gross (1,6 bzw. 3,764706); AdamW teilt ein festes c
  heraus, aber p wechselt je Rollout-Batch (c von 3,764706 auf 2 gewichtet den aelteren Schritt in
  m̂ mit 1,882353, in v̂ mit 3,543253), und max_grad_norm greift in wahren Einheiten bei 1/c. Mit k′
  als Teiler unter "sequence" bekommt RFTs Teil-Microbatch das 7,111111-Fache statt 3,555556.
  Verdrahtet: Konzept `grpo-variants` (am Ende, dritter Check mit Antwort DE/EN), Lecture 16 direkt
  hinter `grpo-variants`, Station `a5-variants`.
- **Guard `card pruning denominator` (314 Pruefungen):** A5-Defaults aus der App gelesen
  (`RS_ROLLOUT`, `RS_GROUP`, `RS_MICRO`, `ADV_MAX_LEN`), geprunte Antworten mit `advAdvantages`
  der App bestimmt, die Regel als Microbatch-Schleife auf Gradientenvektoren gefahren (ungeprunt =
  geprunt mit B exakt, mit B′ genau c, k′ mit Teil-Microbatch keine Skalierung), AdamW nach A1s
  Algorithmus 1 (fester Faktor: 4,8·10⁻⁶ relativ; wechselnder: 25 %), Korrektur in
  `microbatch-denominator` in beiden Sprachen gehalten, die 0,25 dort aus den k = 4-Gewichten des
  Labs. `card kimi length` laesst `pruning-denominator` als namentlichen Nachfolger zu.
  **Mutationstest 56 / 53 gefangen (alle mit dem Praefix des neuen Blocks) / 0 entkommen / 0 inert**,
  gruen blieben 2 Kontrollen und 1 Mutant, der nur eine Zusicherung abschaltet. Volle Suite gruen
  (111 Bloecke), Headless-Render DE/EN von Karte, Konzept, Lecture 16 und Lab ohne Befund (die
  zwei "undefined" sind Prosa der Kimi-Karte).
- Cache-Bump auf **v131** (sw.js zweimal, index.html, README), README 105 Formeln.

## v152 - 2026-10-20 - was ein zweiter Seed kauft (Handout-Abgleich A3 §3.1/§3.2)

- **Nachtrag 2026-10-22 (geplanter Lauf, Zaehler 32 -> 33): geborgen, nachgeprueft, committet
  (`01d80d6`).**
  Die Arbeit unten lag **zweimal uncommittet** auf v151: im Worktree `upbeat-bartik-bc0268`
  (Branch `claude/deep-review-v152`, Stand 20.10. 21:57) und, weiter verfeinert, in
  `gracious-booth-5724b3` (Branch `claude/deep-review-v152-geborgen`, Stand 21.10. 09:28). Beide
  Laeufe brachen ohne Commit, ohne Mutationstest und ohne Eintrag ab; der vom 21.10. hat den
  Zaehler nicht erhoeht. Beide Branch-Spitzen stehen auf `2628770`, deshalb meldete die
  Ahnenpruefung nichts - gefunden nur ueber `git status` der beiden Worktrees. Uebernommen wurde
  der juengere Stand per `git diff | git apply` auf den neuen Branch `claude/deep-review-v152-final`;
  beide Worktrees blieben unberuehrt. Der Lauf vom 21.10. hatte zwei Dinge korrigiert: die
  Reglernotiz versprach "unter einem Prozent bei jedem der vier Werte", beim Maximum 0,01 sind es
  aber 3,1693 % (eine einzige Wiederholung schon 1,5719 %), und die Seitenangabe lautet jetzt
  A3 S. 3–6 statt S. 4, 6.
- **Nachgeprueft:** alle 25 Zahlen der Karte unabhaengig in Python nachgerechnet, die drei
  A3-Zitate woertlich auf S. 3, 4 und 5 gefunden, `max_runtime_seconds` steht in der Beispiel-
  `training_config` auf S. 6. Die Formulierung "der Fehler, den beide stehen lassen, 241,9772-mal
  so gross" meint σ_set (gegen SE_2 waeren es 242,9791) - der Guard rechnet sie aus σ_set.
- **Mutationstest 65 / 63 gefangen / 2 gruene Kontrollen / 0 entkommen / 0 inert**, nach dem
  Schliessen zweier Luecken, die der erste Durchgang zeigte (56 gefangen, 7 entkommen):
  (1) Antwort (b) dreht sich um die Zahlen beim zehnfachen σ_seed (φ = 0,624529, SE_4 = 0,046130,
  27,0889 %), und keine davon war geprueft - fuenf Mutationen gingen durch. Jetzt aus dem Modell
  gerechnet. (2) Das `latex`-Feld, das "LaTeX kopieren" ausgibt, war gegen das Modell ungeprueft:
  `1/√k` statt `1/k` und ein fehlendes `/k` gingen durch. Jetzt zeilenweise gehalten, und eine
  englische `latex`-Ueberschreibung wird abgelehnt. Guard jetzt 349 statt 331 Pruefungen.
- **Headless-Render** (Browsertest bleibt in geplanten Laeufen gesperrt): Formelseite
  `seed-replication`, Konzept `isoflops`, Lecture 9, Lab `scaling-transfer` und zum Vergleich
  `validation-noise`, je DE und EN durch das echte Seitenskript, mit Sprachumschaltung der Inhalte
  und dem Uebersetzungsdurchgang, den im Browser der MutationObserver macht: 0 Funde (kein
  `undefined`/`NaN`/`${`, Tags balanciert, kein Deutsch im EN-Text). Der Scanner ist als sehend
  belegt - eine verstimmte Uebersetzung der Reglernotiz meldet er sofort, und in 5/5 deutschen
  Renders sieht er Deutsch. Volle Suite gruen (110 Bloecke).
- Status: abgeschlossen, geplanter Lauf (Zaehler 31 -> 32). Branch `claude/deep-review-v152`, gebaut
  auf dem Kettenkopf v151 (`2628770`) per `git switch -c`. Der zugewiesene Worktree stand auf
  `781cdad` (= `origin/main`, v136); die Ahnenpruefung ueber `refs/heads` und `refs/remotes` fand
  keinen Zweig ausserhalb der Kette. Keine aktive Codex-Session (Haupt-Checkout seit dem
  5./6. Oktober unberuehrt, nur uncommittete Fremdarbeit, nicht angefasst).
- **Der Kandidat aus v151 geprueft - und mit einer Zahl geschlossen.** v151 fragte, ob eine
  Wiederholung ihr Budget verdient, wenn der Fehler des Sets geteilt ist. Antwort: nein, und nicht
  knapp. A3 §3.2 verbietet den exakten Wiederholungslauf ("the API returns a 409 response"), A3 §3.1
  nennt das einzige Feld, das die Messung nicht veraendert ("The model_seed field controls only
  model initialization, not the data order") - und genau dieser Satz ist die Kostenaufstellung:
  Datenreihenfolge und Validierungsset liegen fest, variiert wird nur die Initialisierung.
- **Die Luecke war quellseitig belegt:** `model_seed` kam im ganzen Markup **null Mal** vor, 409 als
  Statuscode ebenfalls null Mal (alle 56 Treffer auf "409" sind Ziffern in `4096` und `262.144`).
  Gleichzeitig stellt `scaling-transfer` einen Regler **"Seed-Streuung je Lauf"** bis σ = 0,01 zur
  Wahl und nennt 0,005 "realistische Seed-Streuung", ohne irgendwo zu sagen, was ein zweiter Seed
  dagegen kauft. `run-budget-ledger` fuehrt den API-Vertrag (400, Reservierung, Timeout), aber nicht
  die Dublettenregel.
- **Gerechnet an den zwei Streuungen der Plattform selbst.** σ_set = 0,038769 Nats aus
  `validation-noise` (2,75/512 · 7,2180) ist in jedem Lauf derselbe; σ_seed = 0,005 aus `ST_NOISES`
  wird je Lauf gezogen. SE_1 = 0,039090, und der Seed traegt **φ = 0,016361 der Varianz**. Mitteln
  teilt nur φ: SE_2 = 0,038930 (0,4099 %), und die Schranke bei k -> ∞ ist σ_set selbst, also
  **0,8214 % - mehr kauft keine Zahl von Wiederholungen**, weil das Set fest ist. Ein 900-s-Lauf
  bindet dafuer 2,0833 % der 43.200 Sekunden.
- **Die Pointe ist eine Verwechslung zweier Anteile.** Derselbe Seed sieht im **Fehler** mit
  12,7911 % fast achtmal so wichtig aus wie in der **Varianz** mit 1,6361 % (Faktor 7,8180), und
  geteilt wird nur die Varianz. Die Wurzel aus k verspricht bei zwei Seeds 29,2893 % statt 0,4099 % -
  Faktor 71,46 - und ist genau das σ²/n von Lecture 9s Folie 17, das `estimation-rate` ausrechnet:
  Dort stehen n *unabhaengige* Ziehungen, und A3 bricht die Annahme, indem es das Set festlegt.
- **Die Koinzidenz, die die Antwort versteckt:** A3s Beispielanfrage zeigt `model_seed: 0`, also
  k = 1 - und bei k = 1 liefern alle drei Regeln dieselbe 1,0000 (Wurzel aus k, Schranke, und der
  Faktor 1 aus `eval-overhead`). Bei k = 2 trennen sie sich in 0,707107 / 0,995901 / 1,000000, und
  die beiden letzten trennen nur 0,000160 Nats, waehrend der verbleibende Fehler 241,9772-mal so
  gross ist: **eine ist ein Satz, die andere eine Messung.** Der Zwilling trennt sie - bei σ_seed = σ_set ist φ = 0,5 und der zweite
  Seed 13,3975 % wert, das 7,7537-Fache der realistischen und das 3,8769-Fache der groessten
  Streuung, die der Regler anbietet. **Die ganze Spanne des Reglers liegt im Bereich, in dem eine
  Wiederholung nichts kauft** (bei σ = 0,01 Schranke 3,1693 %).
- **Und die Gegenseite, damit die Karte nicht nur verbietet:** Beim *Ordnen* zweier Laeufe kuerzt
  sich σ_set heraus, dort traegt derselbe Seed 4,0753 % bei und Mitteln kauft 3,9157 %, das
  4,7669-Fache der gemeldeten Zahl. Wenn eine Wiederholung je ihr Budget verdient, dann fuer eine
  Ordnung - und selbst dort unter 4 %. Dazu die offene Lesart, die A3 nicht entscheidet:
  `max_runtime_seconds` wird als Teil der `training_config` geschickt, und ob es in den
  Dublettenvergleich eingeht, steht nicht da. Der Test kostet **hoechstens eine Sekunde**.
- **Neue Formelkarte `seed-replication`** (DE/EN, Antwortschluessel, Kategorie Scaling, Quellen A3
  und L9, Seiten A3 S. 4, 6 · L9 S. 17): neun Schritte, vier Fallstricke. Verdrahtet in Konzept
  `isoflops` (am Ende, hinter `validation-noise`, plus fuenfter Check mit Antwort in beiden
  Sprachen), in Lecture 9 hinter `validation-noise` und in der Schnellpfad-Station `a3-scaling`.
  In `scaling-transfer` steht jetzt neben dem σ-Regler ein Satz, was der Seed variiert und was ein
  zweiter kauft (DE/EN).
- Cache-Bump auf **v130** (sw.js zweimal, index.html, README), README 104 Formeln.
- Der Iteration Counter wurde erhoeht, da der Run ueber einen Scheduled Task startete.

## v151 - 2026-10-20 - was n_evals kostet (Handout-Abgleich A3 §3.1)

- Status: abgeschlossen, geplanter Lauf (Zaehler 30 -> 31). Branch `claude/deep-review-v151`, gebaut
  auf dem Kettenkopf v150 (`6c73504`) per `git switch -c`, Commit `1d12102`. Der zugewiesene Worktree stand auf
  `781cdad` (= `origin/main`, v136); die Ahnenpruefung ueber `refs/heads` und `refs/remotes` fand
  keinen Zweig ausserhalb der Kette, die Worktrees von v149/v150 waren sauber. Keine aktive
  Codex-Session (Haupt-Checkout seit 5. Oktober unberuehrt).
- **Der Kandidat aus v150 geprueft.** v150 fragte, ob `n_evals` ein Varianzhebel ist - ob sich der
  Endwert aus den letzten Chunks besser schaetzen laesst. Antwort: nein, und zwar exakt. Alle
  Eintraege von val_losses stammen vom **selben** 2^18-Set; der Stichprobenfehler aus
  `validation-noise` steckt in jedem gleich und faellt im Mittel um den Faktor 1, waehrend jeder
  fruehere Eintrag von einem kuerzer trainierten, nicht abgekuehlten Lauf stammt und das Mittel nach
  oben zieht. Dass ein Zwischenstand kein kurzer Lauf ist, trug `decay-horizon` schon.
- **Die eigentliche Luecke lag daneben: was n_evals kostet.** `target-config` baut die einzige
  Bruecke von A3s 48 B200-Stunden zu einem C in FLOPs aus einem Satz: "aus einem abgeschlossenen
  Lauf kennst du used_runtime_seconds, total_train_tokens und dein N, also 6ND/t FLOP je Sekunde".
  Aber t enthaelt jede Evaluation, und eine Evaluation ist ein Vorwaertslauf ueber alle 2^18 Tokens.
  Mit Lecture 2s Aufteilung (Vorwaerts 2N, Rueckwaerts 4N, zusammen 6N je Token) ist die
  Evaluationsarbeit als Vielfaches der Trainingsarbeit **f = n_evals · V / (3D)** - N kuerzt sich,
  f haengt weder an der Modellgroesse noch an der Zaehlweise, nur an D. Und der abgelesene
  Durchsatz ist **6ND/t = R/(1+f)**. Im Markup stand zu n_evals nur, wie viele Eintraege es erzeugt
  und dass der letzte zaehlt; Kosten, Verzerrung und Nicht-Genauigkeit kamen nicht vor.
- **A3s eigene Beispielanfrage ist der schlimmste Fall:** n_evals 16 und 1.048.576 Trainingstokens,
  also 4.194.304 Evaluationstokens - viermal so viele, wie trainiert werden. f = 1,333333, 6ND/t
  zeigt 0,428571 des wahren Werts, ein damit geplanter 48-Stunden-Lauf rechnet 20,5714 Stunden.
  Und sie ist der Lauf, der als Erster fertig ist. Beim mittleren Tier aus `run-budget-ledger`
  (33.554.432 Tokens) ist f = 0,041667 (46,08 statt 48 Stunden), mit n_evals = 1 nur 0,002604.
- **Das Beispiel ist blind fuer die verkehrte Regel:** Dort ist D/V = 4 und n_evals·V/D ebenfalls
  4, also liefert D/(3V) zufaellig dieselben 4/3 - weil n_evals = 16 = (D/V)^2. Die Karte schreibt
  das aus und trennt die Regeln am mittleren Tier (Faktor 1024).
- **Neue Formelkarte `eval-overhead`** (DE/EN, Antwortschluessel, Kategorie Ressourcen, Quellen A3
  und L2, Seiten A3 S. 4-6 · L2 S. 9, 12): Rechnung in acht Schritten, drei Fallstricke (Kalibrieren
  an der Beispielanfrage; f mit dem Zeitanteil f/(1+f) verwechseln, das laesst die Korrektur um
  1,484848 zu tief; Eintraege mitteln). Check (a): auf einem IsoFLOPs-Profil waechst f linear mit N
  - das groesste Modell zahlt am meisten Evaluation; (b): n_evals 16 -> 64 vervierfacht f und
  senkt den Stichprobenfehler um den Faktor 1. Verdrahtet in Konzept `resource-accounting` (am Ende,
  hinter mfu, plus dritter Check mit Antwort in beiden Sprachen), in Lecture 2 direkt hinter `mfu`
  (dort steht im Trace die Durchsatzmessung actual_num_flops / actual_time) und in der
  Schnellpfad-Station `a3-scaling`. In `target-config` folgt dem 6ND/t-Satz jetzt ein Satz, was t
  ausser dem Training enthaelt, mit Verweis auf die Karte (DE/EN).
- **Guard `card eval overhead`** (108 -> 109 Bloecke, 307 Pruefungen): Das Kuerzen von N wird an den
  **drei Parameterzaehlungen der App selbst** fuer A3s Beispielarchitektur (21.676.032 / 22.716.288
  / 51.388.736) und an `rbFlops` gelaufen, dazu unter einem Kostenmodell mit einem Term, der kein
  Parameter ist - und ein Rueckwaertslauf von nur einem Vorwaertslauf verschiebt f nachweislich,
  also ist die 3 in 3D die eine Annahme. Die Durchsatzverzerrung wird an allen drei Durchsaetzen
  von `target-config` **simuliert** und beide Korrekturen stellen R wieder her. Die Koinzidenz wird
  gemessen und auf n_evals = (D/V)^2 zurueckgefuehrt (bei 8 und 32 verschwindet sie). "Faktor 1"
  wird aus der vollen Kovarianzsumme hergeleitet, gegen das √k der Unabhaengigkeit, und die
  Richtung des Bias steht auf dem Loss-Modell der App (`rpLoss`). Tokenzahlen und 48 Stunden liest
  der Guard aus `RB_TOKEN_CHOICES` und `TC_TARGET_SECONDS`.
- **Mutationstest** (Schlankfassung, 0,3 s je Lauf): **63 Mutationen, 61 gefangen, 2 gruene
  Kontrollen, 0 entkommen, 0 inert**, Kontrolle vor und nach dem Lauf gruen, jeder Fang mit dem
  Praefix des neuen Blocks. Darunter 8 Mutationen am Guard-Modell und 7 an App-Konstanten, die der
  Block liest. Wie in v150 faengt eine *gekuerzte* Quellenliste ein aelterer Setup-Guard zuerst; die
  *vertauschte* Liste belegt, dass der neue Block sie selbst sieht.
- Folgeanpassungen: README 103 Formeln, Akkordeon-Kommentar (103 / 325 / 328, 96 in den Lectures,
  126 auf Konzeptseiten), Abkuerzungsregel: der neue Konzept-Check schreibt "Assignment 3" aus.
- Kein Browsertest (geplanter Lauf); Ersatz: volle Suite gruen, die Render-Sweeps rendern Karte
  und Lab in beiden Sprachen, und dass sie den neuen Bridge-Satz sehen, ist bewiesen - in einer
  Kopie ohne seine englische Uebersetzung schlaegt `renderer i18n` an. `check-term-examples.py`
  gruen. `check-reading-sync.mjs` laeuft hier weiter nicht (kein `playwright`).
- Report: `tmp/deep-review-2026-10-20-claude.md`.
- Naechster Kandidat: A3s `model_seed` und die 409-Regel. Dieselbe Konfiguration zweimal liefert
  409, eine Wiederholung braucht also einen anderen Seed - und weil die Datenreihenfolge fest ist,
  misst sie nur Init-Rauschen. Lohnt eine Wiederholung ihr Budget, wenn der Fehler des Sets geteilt
  ist und der Seed-Anteil vielleicht kleiner als der Abstand zweier Profilpunkte?
- Cache-Bump auf **v129** (sw.js zweimal, index.html, README).
- Der Iteration Counter wurde erhoeht, da der Run ueber einen Scheduled Task startete.

## v150 - 2026-10-19 - 262.144 Tokens sind keine 262.144 Messungen (Handout-Abgleich A3 scaling_laws)

- Status: abgeschlossen, geplanter Lauf (Zaehler 29 -> 30). Branch `claude/deep-review-v150`, gebaut
  auf dem Kettenkopf v149 (`12f7eb8`) per `git switch -c`, Commit `11dc7cb`. Der zugewiesene Worktree stand auf
  `781cdad` (= `origin/main`, v136); die Ahnenpruefung ueber `refs/heads` und `refs/remotes` fand
  keinen Zweig ausserhalb der Kette. Keine aktive Codex-Session (Kettenkopf-Worktree seit dem
  18. Oktober unberuehrt, Haupt-Checkout aelter).
- **Der Hebel aus v149 geprueft und geschlossen gefunden.** v149 fragte, ob eine Flaeche die
  *Unsicherheit der Loss-Vorhersage* traegt oder nur die der Modellgroesse. Sie traegt sie:
  `scaling-transfer` fittet log(L - E), rechnet dieselbe Schaetzung auf acht Rotationen derselben
  Ziehungsliste und druckt die Spanne der vorhergesagten Loss samt dem Verhaeltnis, um das E
  schlechter bestimmt ist als die Vorhersage, die aus ihm folgt. Damit war der Kandidat erledigt,
  bevor etwas geschrieben wurde.
- **Neue Luecke, eine Ebene tiefer: wie genau die gemessene Loss ueberhaupt ist.** A3 §3.1 (S. 4)
  sagt, worauf alle Verluste gemessen werden - **2^18 Validierungstokens**, Kontextlaenge 512,
  Loss als "mean next-token cross-entropy over 512-token sequences" - und setzt hinzu: "The final
  leaderboard validation loss will use more tokens." Quellseitig **null Treffer** im ganzen Markup
  fuer `2^18`, `262144`, `262.144` als Validierungsset, `Validierungstokens`, `validation tokens`,
  `design effect`, `intraclass`, `effective sample`. Den Stichprobenfehler rechnete die App nur
  fuer A5 (`seed-variance`, 1.024 Beispiele); der σ-Regler von `scaling-transfer` liess die
  Streuung einer gemessenen Loss frei waehlen, ohne eine Untergrenze zu nennen. Betroffen ist das
  **benotete** Ergebnis von A3s groesstem Problem (`scaling_laws`, 50 Punkte, "predict the
  validation loss that this model will obtain").
- **Neue Formelkarte `validation-noise`** (DE/EN, Antwortschluessel, Kategorie Scaling):
  SE(L̄) = σ_tok/√V · √(1+(m-1)ρ) mit V = K·m, plus die gepaarte Zeile
  SE(L̄_A - L̄_B) = SE·√(2(1-r)). Kern ist nicht die Formel, sondern dass **dieselbe Streuung zwei
  Fragen gegensaetzlich beantwortet**: Zwei Laeufe eines Profils werden auf **demselben festen**
  Set gemessen, der gemeinsame Anteil kuerzt sich im Abstand heraus (0,024519 statt 0,038769, ein
  Faktor 1,5811) - die gemeldete Zahl wird dagegen gegen ein **anderes, groesseres** Set
  verglichen, dort kuerzt sich nichts. Und weil alle Fitpunkte auf demselben einen 2^18-Set
  liegen, ist ihre gemeinsame Abweichung ein **Hoehenfehler** im Sinne von
  `isoflops-extrapolation`: Sie wird vom gefitteten Offset E vollstaendig aufgesogen, laesst die
  Steigung unberuehrt und taucht eins zu eins in der vorhergesagten Loss wieder auf - mehr
  Laeufe, mehr Budget und mehr Spannweite entfernen sie nicht.
- **A3s eigene Zahlen verstecken den Fehler.** √V = √262.144 = 512, m = 512 und K = V/m = 512
  fallen zusammen. Drei einander widersprechende Regeln - teile durch √V, durch m, durch K -
  liefern hier dieselbe Zahl, und die Arithmetik kann die falsche nicht von der richtigen trennen;
  nur der Design-Effekt tut es. Deshalb traegt die Karte einen **Zwilling**, der die drei
  auseinanderzieht (dasselbe Set in Sequenzen der Laenge 128: K = 2.048, √K = 45,2548,
  SE = 0,019880, Faktor 1,9501 besser bei exakt derselben Tokenzahl) - die Genauigkeit einer Loss
  haengt an der Sequenzlaenge, und genau die legt A3 auf 512 fest.
- **Die Zahl, die der Karte ihren Biss gibt**, ist an der App selbst gemessen und nicht getippt:
  Bei ρ = 0,1 ist SE = 0,038769 Nats, und der groesste σ, den `scaling-transfer` zur Wahl stellt,
  ist 0,01 - die **Untergrenze des Reglers liegt mit Faktor 3,8769 ueber seiner Obergrenze**. Der
  Guard liest diese Obergrenze aus `ST_NOISES`, nicht aus dem Kartentext.
- **Konzept `isoflops` um einen vierten Check mit Antwort erweitert** (beide Sprachen): genau die
  umgekehrte Frage - warum derselbe Stichprobenfehler beim *Ordnen* hilft und bei der *gemeldeten
  Zahl* nicht. Karte in l09 direkt hinter `isoflops-extrapolation`, in der Station `a3-scaling`
  und am Ende der Formelliste des Konzepts.
- **Guard `card validation noise`** (107 -> 108 Bloecke, 264 Pruefungen): Der Design-Effekt wird
  **hergeleitet**, indem die vollstaendige Kovarianzmatrix eines geclusterten Mittels fuer sechs
  (K, m, ρ) aufsummiert wird - ein zweiter Rechenweg, der den Design-Effekt nie nennt; bei ρ = 0
  kommt die naive Varianz heraus, bei ρ = 1 genau die von K Gruppen, also kuerzt sich V zu K. Die
  Trennung der beiden Enden ist bei zwei verschiedenen σ exakt √m. Die Koinzidenz der drei 512
  wird gemessen, und beide Auswege (Zwilling, verdoppeltes Set) trennen nachweislich alle drei
  Regeln. Die Paarungsidentitaet trifft eine explizite Kovarianzrechnung an sechs Korrelationen,
  ist an beiden Enden exakt und schneidet den Fehler einer einzelnen Zahl bei **genau r = 0,5**,
  mit Richtungspruefung zu beiden Seiten. Die Bruecke zu `isoflops-extrapolation` laeuft durch
  **`stFit`/`stFreeFit` der App selbst**: Ein von allen Fitpunkten geteilter Versatz laesst γ und A
  unberuehrt und uebertraegt sich eins zu eins (drei Deltas), waehrend derselbe Versatz am alten E
  die Steigung sehr wohl verbiegt - sonst waere die Absorptionsaussage leer -, und der freie Scan
  des Labs folgt ihm bis auf seine eigene Gitterweite, die mitgemessen wird.
- **Mutationstest** (Schlankfassung, 0,35 s je Lauf): **74 Mutationen, 72 gefangen, 2 gruene
  Kontrollen, 0 entkommen, 0 inert**, Kontrolle vor und nach dem Lauf gruen, und jeder Fang
  nachweislich vom neuen Block (die Fehlermeldung muss sein Praefix tragen). Erster Lauf sieben
  entkommen, die Lehren stehen in `memory.md`. Eine Mutation musste getauscht werden: Die
  *gekuerzte* Quellenliste faengt der vorbestehende Lecture-Zitat-Guard, bevor der neue Block
  laeuft - die *vertauschte* Liste behaelt beide Zitate und belegt, dass der neue Block sie
  ebenfalls sieht.
- Folgeanpassungen: README 102 Formeln, Akkordeon-Kommentar (102 / 322 / 325).
- Kein Browsertest (geplanter Lauf); Ersatz: die vorbestehenden Rendersweeps der vollen Suite
  rendern die Karte in `accordion route` in beiden Sprachen und pruefen sie in
  `formula field fallthrough`, `card numerals`, `card comma lists` und `english numerals`.
  Volle Suite gruen, `check-term-examples.py` gruen. `check-reading-sync.mjs` laeuft hier nicht
  (kein `playwright` installiert) - vorbestehend und unberuehrt.
- Report: `tmp/deep-review-2026-10-19-claude.md`.
- Naechster Kandidat: A3 §3.1s `n_evals` als Varianzhebel pruefen. Die API liefert je Lauf eine
  *Folge* von Validierungsverlusten auf demselben Set; die App liest ueberall nur den letzten
  Eintrag. Traegt eine Flaeche, dass der Endwert aus den letzten Chunks geschaetzt statt abgelesen
  werden kann - und was das gegen den gerade quantifizierten Stichprobenfehler ueberhaupt bringt,
  wenn der Fehler des Sets geteilt und damit nicht wegmittelbar ist?
- Cache-Bump auf **v128** (sw.js zweimal, index.html, README).
- Der Iteration Counter wurde erhoeht, da der Run ueber einen Scheduled Task startete.

## v149 - 2026-10-18 - der Hebelarm der Extrapolation (Handout-Abgleich A3 chinchilla_isoflops)

- Status: abgeschlossen, geplanter Lauf (Zaehler 28 -> 29). Branch `claude/deep-review-v149`, gebaut
  auf dem Kettenkopf v148 (`97568cb`) per `git switch -c`. Der zugewiesene Worktree stand auf
  `781cdad` (= `origin/main`, v136); die Ahnenpruefung ueber `refs/heads` und `refs/remotes` fand
  keinen Zweig ausserhalb der Kette. Keine aktive Codex-Session (Haupt-Checkout seit 6. Oktober
  unberuehrt).
- **Vier Kandidaten vorab geprueft und geschlossen gefunden**, bevor der Hebel gewechselt wurde:
  v148 hatte A1 `transformer_accounting` als naechsten Kandidaten genannt - das Lab
  `transformer-ledger` traegt (a) bis (e) vollstaendig, inklusive der Anteilsverschiebung ueber vier
  Modellgroessen und fuenf Kontextlaengen. Ebenso geschlossen: A2 `gradient_checkpointing`
  (`checkpoint-segments` rechnet beide Teile samt rho = c/r), A5 `derive_difficulty_reweightings`
  (`advantage-normalizers` Modus B rechnet alle drei Umgewichtungen samt der Symmetrie von 1/std),
  A5 `baseline_calcs` (`baseline-variance` traegt sogar b* = 1-p mit Varianz null). Die grossen
  Schreibprobleme der Schnellpfad-Stationen sind damit durch.
- **Neuer Hebel: mechanischer Zahlenabgleich.** Alle fuenf Handouts nach PDF-Text extrahiert, jede
  auffaellige Zahl (Dezimalzahlen, Exponentialschreibweise, Ganzzahlen ab vier Stellen) gegen das
  Markup in beiden deutschen und englischen Schreibweisen geprueft. Die Treffer waren fast
  ausschliesslich arXiv-IDs und Jahreszahlen - mit einer Ausnahme: **A3s `chinchilla_isoflops`
  (5 Punkte, eines von zwei Kernproblemen der Station `a3-scaling`) verlangt in (a) und (b)
  ausdruecklich die Vorhersage bei 10^23 und bei 10^24 FLOPs, und beide Budgets kamen im ganzen
  Markup null Mal vor.**
- **Neue Formelkarte `isoflops-extrapolation`** (DE/EN, Antwortschluessel, Kategorie Scaling): Der
  Fit wird als Verhaeltnis zu einem Bezugsbudget geschrieben, dann steht im Exponenten nur die
  Steigung a mal den Hebelarm Lambda in Dekaden. Kern ist die Trennung zweier Fehlerarten, die die
  Extrapolation voellig verschieden behandelt: Ein Hoehenfehler des Fits wird eins zu eins
  weitergetragen, ein Steigungsfehler mit Lambda multipliziert. Genau den zweiten Typ erzeugt die
  Abkuerzung, die das Handout selbst empfiehlt ("simply take the run with the lowest training loss"
  statt Hoffmanns quadratischem Fit je Profil): Der Parabelscheitel wandert mit a Dekaden je Dekade
  C durch ein festes Gitter von Modellgroessen, seine Lage in der Zelle wandert also mit. Verankert
  an den zwei Laeufen, die A3 selbst abdruckt (49.999.999 und 78.730.505 bei 6*10^18): Zellbreite
  h = 0,1972 Dekaden, halber Schritt in N ein Faktor 1,2548 - aber bei 10^24 bis zu 10,7055.
  Dritte Haelfte der Karte ist eine Gegenprobe, die nichts kostet: Die beiden gefragten Budgets
  liegen genau eine Dekade auseinander, also muss das Verhaeltnis der beiden Antworten exakt 10^a
  sein, bei a = 0,5 also 3,1623.
- **Konzept `isoflops` um einen dritten Check mit Antwort erweitert** (beide Sprachen): genau diese
  Gegenprobe, formuliert ohne die Abkuerzung A3, weil der Abkuerzungs-Guard sie sonst zu Recht
  zurueckweist. Neues l09-Lernziel, das `chinchilla_isoflops` namentlich nennt.
- **Guard `card isoflops extrapolation`** (106 -> 107 Bloecke, 309 Pruefungen): Die Methode des
  Handouts wird **gelaufen** statt zitiert. Je Budget ein parabolisches IsoFLOPs-Profil, abgetastet
  auf einem festen Log-Gitter, dessen Verhaeltnis aus A3s zwei gedruckten Laeufen kommt; der Lauf
  mit dem niedrigsten Loss wird als N_opt genommen und eine Kleinste-Quadrate-Gerade durchgelegt.
  Bewiesen statt behauptet: der argmin ist der naechste Gitterpunkt (97 Lagen, also Quantisierung
  und nicht Rauschen); der Fehler bei 10^23 und 10^24 zerfaellt bis auf Maschinengenauigkeit in
  Hoehen- und Steigungsanteil, und ein Hoehenversatz von 0,37 Dekaden verschiebt die Vorhersage um
  genau 0,37 bei beiden Budgets und die Steigung um null. **Hoffmanns eigenes Verfahren als
  Kontrolle** - der Scheitel der Parabel durch die drei niedrigsten Laeufe - holt den Exponenten in
  jeder Gitterlage exakt zurueck, waehrend der argmin es nicht tut; genau das fixiert das Gitter als
  Ursache. Die Gegenprobe wird in beiden Richtungen belegt: exakt 10^(gefittete Steigung) und exakt
  blind gegen einen Hoehenfehler. Ueber 2.000 Gitterlagen gesweept, mit der Spannweite in beide
  Richtungen erweitert.
- **Mutationstest** (Schlankfassung, 0,3 s): **93 Mutationen, 0 entkommen, 0 inert**, zwei
  Kontrollmutationen gruen. Erster Lauf zwei entkommen, zweiter fuenf; die Lehren stehen in
  `memory.md`. Eine Mutation wird vom vorbestehenden Lecture-Zitat-Guard gefangen, bevor der neue
  Block laeuft - die vertauschte Quellenliste belegt, dass der neue Block sie ebenfalls sieht.
- Folgeanpassungen: README 101 Formeln, Akkordeon-Kommentar (101 / 319 / 322).
- Kein Browsertest (geplanter Lauf); Ersatz: die Detailseite der Karte headless in beiden Sprachen
  gerendert und alle Kennzahlen zurueckgelesen. Volle Suite gruen (107 Bloecke, 86 s),
  `check-term-examples.py` gruen. `check-reading-sync.mjs` laeuft hier nicht (kein `playwright`
  installiert) - vorbestehend und unberuehrt.
- Report: `tmp/deep-review-2026-10-18-claude.md`.
- Naechster Kandidat: A3 `scaling_laws` (b) gegen `run-budget-ledger` pruefen - das Handout
  verlangt die Vorhersage des Loss fuer die gewaehlte Konfiguration und benotet sie; traegt eine
  Flaeche die Unsicherheit dieser Loss-Vorhersage, oder nur die der Modellgroesse?
- Cache-Bump auf **v127** (sw.js zweimal, index.html, README).
- Der Iteration Counter wurde erhoeht, da der Run ueber einen Scheduled Task startete.

## v148 - 2026-10-17 - wie viele Bytes ein Zeichen kostet (Handout-Abgleich A1 unicode1 + unicode2)

- Status: abgeschlossen, geplanter Lauf (Zaehler 27 -> 28). Branch `claude/deep-review-v148`,
  gebaut auf dem Kettenkopf v147 (`ad949db`) per `git worktree add -b` im Scratchpad. Der
  zugewiesene Worktree stand auf `781cdad` (= `origin/main`, v136); die Ahnenpruefung ueber
  `refs/heads` und `refs/remotes` fand keinen Zweig ausserhalb. Keine aktive Codex-Session.
- **Handout-Abgleich fortgesetzt: A1 `unicode1` und `unicode2`** - zwei der vier Kernprobleme der
  Station `a1-bpe`, zusammen 4 Punkte. Quellseitig null Treffer im ganzen Markup fuer `UTF-16`,
  `UTF-32`, `chr(0)`, `NUL`, `\x00`, `__repr__`, das UTF-8-Bitmuster, `selbstsynchron`, `BOM`.
  unicode2 (a) fragt ausdruecklich nach dem Vergleich der drei Kodierungen; die Station trug nur
  `compression-ratio`, die UTF-8-Bytes bereits voraussetzt.
- **Neue Formelkarte `utf8-byte-width`** (DE/EN, Antwortschluessel, Kategorie Tokenisierung):
  len_8 = n1 + 2n2 + 3n3 + 4n4, len_16 = 2(n1+n2+n3) + 4n4, len_32 = 4*Summe. Kern ist, dass sich
  die Differenzen kuerzen: **len_16 - len_8 = n1 - n3** (die 2- und die 4-Byte-Gruppe kosten in
  beiden Kodierungen dasselbe und fallen exakt weg) und len_32 - len_8 = 3n1 + 2n2 + n3. UTF-8 ist
  also genau dann kuerzer, wenn n3 <= n1, und auf reinem Kana gewinnt **UTF-16** (15 gegen 10
  Bytes) - die Groesse ist das schwaechste der drei Argumente. Verankert an A1s eigenem Teststring
  (13 Codepunkte, 23 Bytes gedruckt; 26 und 52 gerechnet). Der Antwortschluessel traegt die drei
  Gruende, die in jedem Mischungsverhaeltnis gleich entscheiden: dichtes Bytealphabet (0 statt
  50 % / 75 % Nullbytes), Selbstsynchronisation (179 Leads gegen 64 Fortsetzungsbytes, disjunkt,
  hoechstens 3 Bytes zurueck - genau was A1s Chunk-Schnitt braucht), keine BOM.
- **Konzept `unicode` vervollstaendigt**: zwei neue Checks mit Antworten fuer unicode1 (chr(0):
  Laenge 21 statt 20, repr `'\x00'` gegen unsichtbares Druckbild, das einzige Zeichen mit
  UTF-8-Byte 0) und unicode2 (b)/(c) (`b"\x80\x80"`, die Ueberlangform `b"\xc0\x80"`, die 13
  Bytewerte C0, C1, F5-FF, und das Kriterium fuer byteweises Dekodieren).
- **Guard `card utf8 byte width`** (105 -> 106 Bloecke, 3010 Pruefungen): Encoder und Decoder aus
  dem Bitmuster, gegen Nodes eigene Encoder gekreuzt; beide Identitaeten ueber 400 Zufallsstrings
  aller vier Breitenklassen mit Untergrenze fuer das gleichzeitige Auftreten; Sieger und Kante
  gesucht statt behauptet; die 13 unmoeglichen Bytewerte und die 64 Fortsetzungswerte abgeleitet,
  je mit Sehnachweis (Ueberlangform frei genau C0/C1; 5-Bit-Nutzfeld gibt 32); Partition
  179 + 64 + 13 = 256; Kartentexte DE/EN inklusive dims, vars und intuition aus dem Modell; acht
  Fixtures und eine Kontrolle.
- **Mutationstest** (Schlankfassung, 0,25 s): **92 Mutationen, 0 entkommen, 0 inert.** Erster Lauf
  22 entkommen; die Lehren stehen in `memory.md`. Zwei Mutanten als aequivalent ausgesondert
  (totes `& 0xff`, nachgemessen 0 Unterschiede - entfernt; Vertauschen von ASCII und CJK in der
  Mischungsfunktion, symmetrisch ueber die gesweepte Menge), drei verworfen, weil sie nur eine
  Assertion abschalten, ohne einen Defekt einzufuehren.
- Folgeanpassungen: der Guard `card bpe merge rule` pinnte l01s kuratierte Liste auf genau zwei
  Karten - wie in v147 gelockert auf die Aussage, die sie wirklich trifft (jede Karte des Konzepts
  `bpe` muss dort stehen, in der Konzeptordnung; Karten anderer Konzepte duerfen dazukommen, aber
  namentlich). README 100 Formeln, Akkordeon-Kommentar (100 / 316 / 319).
- **Abweichung von der Konvention, mit Grund:** `utf8-byte-width` steht im Konzept `unicode` und in
  l01 **vorn** statt am Ende, vor `compression-ratio` - so ordnet es das Handout (A1 §2.1-2.2 vor
  §2.4) und so ist es sachlich, weil `compression-ratio` schon in UTF-8-Bytes zaehlt. Die Karte
  wird damit auch der Primer des Konzepts. Der Guard prueft genau diese Position.
- Kein Browsertest (geplanter Lauf); Ersatz: der Akkordeon-Block rendert jede Karte in beiden
  Sprachen, zusaetzlich die Detailseite einmalig headless gerendert (4495 Zeichen DE, 4586 EN,
  alle 9 Kennzahlen zurueckgelesen). Volle Suite gruen (106 Bloecke, 88 s),
  `check-term-examples.py` gruen. `check-reading-sync.mjs` laeuft hier nicht (kein `playwright`
  installiert) - vorbestehend und unberuehrt.
- Report: `tmp/deep-review-2026-10-17b-claude.md`.
- Naechster Kandidat: A1 `transformer_accounting` gegen `transformer-ledger` pruefen - traegt die
  Karte die vom Handout verlangte Aufschluesselung je Komponente oder nur die Summe?
- Cache-Bump auf **v126** (sw.js zweimal, index.html, README).
- Der Iteration Counter wurde erhoeht, da der Run ueber einen Scheduled Task startete.

## v147 - 2026-10-17 - der alternative Ring als Zaehlung (Handout-Abgleich A2 alternate_ring_all_reduce)

- Status: abgeschlossen, geplanter Lauf (Zaehler 26 -> 27). Branch `claude/deep-review-v147`,
  gebaut auf dem Kettenkopf v146 (`797332c`) per `git worktree add -b` im Scratchpad. Die
  Ahnenpruefung ueber `refs/heads` und `refs/remotes` fand keinen Zweig ausserhalb.
- **Handout-Abgleich fortgesetzt: A2 `alternate_ring_all_reduce`** (Kern der Station `a2-calcs`).
  A2 §8.1 (S. 40-41) rechnet nur den Ring aus Reduce-Scatter und All-Gather, 2·(N−1)/N · S/W;
  das Problem fragt nach einem Ring, der in jedem Schritt einen ganzen Tensor x weiterreicht.
  Keine Flaeche rechnete ihn, und die einzige Ring-Karte `ring-allreduce` nennt die Rankzahl W -
  im Handout ist W die Bandbreite.
- **Neue Formelkarte `alternate-ring-allreduce`** (DE/EN, Antwortschluessel; hinter
  `collective-busbw` im Tafelwerk, hinter `ring-allreduce` in l07, ans Ende des Konzepts
  `collectives`, Schnellpfad `a2-calcs`, neues l07-Lernziel, Seitenverweis A2 S. 40-41). Inhalt:
  (N−1)·S/W gegen 2·(N−1)/N · S/W, also **N/2-mal langsamer, gleich nur bei N = 2**; Schritte und
  Bytes je Schritt getrennt zaehlen; das Volumen je Geraet waechst linear mit N statt unter 2S zu
  bleiben. Mit Startlatenz τ gewinnt der alternative Ring nur fuer S < τ·W·N/(N−2) (N = 8,
  τ = 10 µs, W = 100 GB/s: 1,33 MB), weil er halb so viele Schritte zahlt. Die Notationsfalle
  (W = Rankzahl in `ring-allreduce`) steht in dims und pitfall.
- **Guard `card alternate ring allreduce`** (104 -> 105 Bloecke, 202 Pruefungen): beide Ringe
  als Message Passing auf N = 2..9 Geraeten, Summe auf jedem Geraet, Sende-/Empfangsindizes des
  Handouts; Zeit aus gezaehlten Bytes je Schritt; Verhaeltnis N/2, Gleichstand per Filter,
  Latenzgrenze per Bisektion; Sehnachweis: wer die Teilsumme statt x weiterreicht, zaehlt doppelt.
  Kartentexte DE/EN aus dem Modell, Notationswarnung, Verdrahtung, sechs Fixtures, Kontrolle.
- **Mutationstest** (Schlankfassung): 41 Mutationen (32 Inhalt/Verdrahtung, 9 am Guard-Modell),
  **0 entkommen, 0 inert** im ersten Lauf.
- Folgeanpassungen: README 99 Formeln, Akkordeon-Kommentar (99 / 313 / 316); der Guard
  `card collective busbw` verlangte, dass `collective-busbw` die letzte Karte von `collectives`
  bleibt - gelockert auf "nur spaetere Karten duerfen folgen" (namentlich `alternate-ring-allreduce`).
- Kein Browsertest (geplanter Lauf); volle Suite gruen (105 Bloecke), `check-term-examples.py`
  gruen. Report: `tmp/deep-review-2026-10-17-claude.md`.
- Naechster Kandidat: A1 `unicode1` (`chr(0)`, `repr` gegen `print`; „NUL"/`\x00` null Treffer).
- Cache-Bump auf **v125** (sw.js zweimal, index.html, README).
- Der Iteration Counter wurde erhoeht, da der Run ueber einen Scheduled Task startete.

## v146 - 2026-10-16 - das SGD-Spielzeug als Vorhersage (Handout-Abgleich A1 learning_rate_tuning)

- Status: abgeschlossen, geplanter Lauf (Zaehler 25 -> 26). Branch `claude/deep-review-v146`,
  gebaut auf dem Kettenkopf v145 (`366676b`) per `git switch -c`. Der zugewiesene Worktree stand
  auf `781cdad` (= `origin/main`, v136); die Ahnenpruefung ueber `refs/heads` und `refs/remotes`
  fand keinen Zweig ausserhalb. Uncommittete Staende in alten Worktrees (frosty-swirles 17.08.,
  xenodochial-jones 28.09., Haupt-Checkout nur Doku) sind bekannt und unberuehrt.
- **Neuer Hebel angefangen: Handout-Probleme gegen die Schnellpfad-Stationen.** Je Kernproblem
  gefragt, welche Rechnung das Handout verlangt, die keine Karte und kein Lab vorrechnet.
  Erster Fund: **A1 `learning_rate_tuning`** (Kern der Station `a1-train`). A1 §4.2 (S. 30-31)
  gibt eine SGD-Klasse mit α/√(t+1) und die Schleife `weights = 5*randn(10,10)`,
  `loss = (weights**2).mean()`; das Problem verlangt das Verhalten bei 1e1, 1e2, 1e3 ueber 10
  Iterationen. `√(t+1)` kam null Mal vor; das Lab `stability-edge` rechnet 2/λ_max, aber fuer
  `learning_rate` (b), ohne Schedule und nicht auf dem Schnellpfad.
- **Neue Formelkarte `sgd-lr-toy`** (DE/EN, Antwortschluessel, hinter `adamw` im Tafelwerk und in
  l02, ans Ende des Konzepts `adamw`, Schnellpfad `a1-train`, neues l02-Lernziel, Seitenverweis
  A1 S. 30-31 · L2 S. 15). Inhalt: der Loss ist isotrop, jeder Schritt multipliziert alle Gewichte
  mit f_t = 1 − α/(50·√(t+1)), der Loss mit f_t² - die Initialisierung kuerzt sich, der Lauf ist
  vorhersagbar. lr = 1: L_9/L_0 ≈ 0,8275; 1e1: 0,1344; **1e2: f_0 = −1 (Loss exakt gleich, ein
  Spiegelschritt), dann f_3 = 0 und L_4 = 0** - die schnellste trotz scheinbarem Stillstand;
  1e3: f_0 = −19, ×361, L_9/L_0 ≈ 9,27·10¹⁶, stabil erst ab t = 99. Die Kante liegt bei 100,
  nicht bei 1, weil der Mittelwert durch n = 100 teilt (Krümmung 1/50).
- **Guard `card sgd lr toy`** (103 -> 104 Bloecke, 170 Pruefungen): echte Schleife auf zufaelligen
  10×10-Gewichten mit Finite-Differenzen-Gradient gegen die geschlossene Form, zwei Seeds, vier
  Lernraten; Isotropie mit Sehnachweis (gewichteter Loss ist seedabhaengig); Kruemmung per zweiter
  Differenz (Mittel 1/50 -> Kante 100, Summe -> 1); Kanten per Suche; float32 mit `Math.fround`
  in torch-Reihenfolge, Sehnachweis lr = 99. Kartentexte DE/EN aus dem Modell, Verdrahtung,
  sieben Fixtures, Kontrolle.
- **Mutationstest** (Schlankfassung): 42 Mutationen (29 Inhalt/Verdrahtung, 13 am Guard-Modell),
  **0 entkommen, 0 inert**. Erster Lauf 3 entkommen, 1 inert: der float32-Sehnachweis fiel ueber
  die Spiegel-Klausel statt die Rausch-Klausel (getrennt), eine redundante Schleife (gestrichen,
  folgt aus der Suche), zwei Tokens ohne Fixture; zwei aequivalente Mutanten (Suche durch ihren
  Wert ersetzt, `<=` gegen `<` genau an |f| = 1) ausgesondert und benannt.
- Folgeanpassungen: README 98 Formeln, Akkordeon-Kommentar (98 / 310 / 313).
- Kein Browsertest (geplanter Lauf); volle Suite gruen. Report: `tmp/deep-review-2026-10-16-claude.md`.
- Kandidaten fuer die naechsten Laeufe aus derselben Vorpruefung: A2 `alternate_ring_all_reduce`
  (Kern in `a2-calcs`, die Zeit (N−1)·S/W gegen 2(N−1)S/(NW) rechnet keine Flaeche) und A1
  `unicode1` (`chr(0)`: „NUL"/`\x00` null Treffer).
- Cache-Bump auf **v124** (sw.js zweimal, index.html, README).
- Der Iteration Counter wurde erhoeht, da der Run ueber einen Scheduled Task startete.

## v145 - 2026-10-15 - wann der fastText-Engpass spart (Trace-Abgleich Lecture 12, 13, 14)

- Status: abgeschlossen, geplanter Lauf (Zaehler 24 -> 25). Branch `claude/deep-review-v145`,
  gebaut auf dem Kettenkopf v144 (`f31446b`) per `git switch -c`. Der zugewiesene Worktree stand
  auf `781cdad` (= `origin/main`, v136); die Ahnenpruefung ueber `refs/heads` und `refs/remotes`
  fand keinen Zweig ausserhalb (lokales `main` = `1461c41` ist Vorfahre). v144-Worktree sauber.
- **Hebel aus v144 abgeschlossen: die letzten drei Trace-Lectures.** Alle drei sind vollstaendig
  gedruckt (L12 379, L13 591, L14 656 Zeilen).
  - **L12 (Evaluation):** qualitativ bis auf Perplexity und Elo/pass@k; alles abgedeckt
    (Perplexity-Karte, Benchmark-Landschaft, Standardfehler, Konstruktvaliditaet).
  - **L13 (Daten):** Datensatz-Chronik ohne Rechnung; Ausbeutezahlen (DCLM 240T -> 3,8T, Pile,
    Nemotron-CC) und Lizenz/Fair Use stehen schon in der App.
  - **L14 (Filterung, Dedup):** abgedeckt waren KenLM (inklusive der log10-Falle der Python-API),
    fastText-Form, DSIR, Bloom-Filter mit k* = (m/n) ln 2, Jaccard, MinHash, LSH samt Schwelle
    (1/b)^(1/r), GPT-3s Pareto-Keep im Lab. **Die Luecke war die Parameterrechnung von
    `fasttext_main()` (S. 3-4):** V·K gegen H·(V+K) und der unbegruendete Satz, fuer
    Qualitaetsfilter (K = 2) sei fastText „nur ein linearer Klassifikator". `H·(V+K)` kam null Mal vor.
- **Neue Formelkarte `fasttext-bottleneck`** (DE/EN, Antwortschluessel, hinter `fasttext-filter`
  im Tafelwerk und in l14, ans Ende des Konzepts `filtering-mechanics`, auf dem Schnellpfad-Schritt
  `a4-quality` neben `fasttext-filter`, neues l14-Lernziel, Seitenverweis L14 S. 3-4 · A4 S. 9).
  Inhalt: der Engpass ist eine Rangschranke und spart nur fuer H < H* = VK/(V+K) < K. Lecture-Zahlen:
  524.288 gegen 132.096 (3,969x), Gleichstand H* ≈ 63,504 (ab H = 64 teurer); Spracherkennung mit
  176 Klassen und 10 Mio. Faechern spart 11x; der Qualitaetsfilter mit K = 2 kostet 8,002x mehr,
  und die Lecture-Wahl H = K = 2 genau vier Parameter mehr. Bei K = 2 ist jeder fastText fuer jedes
  H ≥ 1 eine logistische Regression mit w = E·(u_gut − u_schlecht), einer Zahl je Fach: ein
  breiteres H in A4 macht den Klassifikator nicht ausdrucksstaerker. Das Beispiel rechnet die
  0,731 der fastText-Karte ueber w = (−2, 4) ein zweites Mal.
- **Guard `card fasttext bottleneck`** (102 -> 103 Bloecke, 245 Pruefungen): Zaehlung aus
  Matrixformen, Gleichstand per Suche statt getippt (auch fuer ganzzahliges H*, [8, 8]), Kollaps
  numerisch gegen den echten Vorwaertspass bei H = 1, 2, 16, 64 und als exakter Nachbau bei H = 1;
  Sehnachweise: σ(Summe statt Mittel) muss durch dasselbe Praedikat fallen, und bei K = 3 ist ein
  H = 16-Modell nicht Rang 1. Kartentexte DE/EN aus dem Modell, Verdrahtung, vier Fixtures, Kontrolle.
- **Mutationstest** (Schlankfassung): 42 Mutationen (30 Inhalt/Verdrahtung, 12 am Guard-Modell),
  **0 entkommen, 0 inert**. Erster Lauf: eine inerte (Suchstring ohne Leerzeichen der
  Quellenliste) und eine entkommene (Toleranz aufgeweicht) - die Kollaps-Pruefung hatte keinen
  Sehnachweis; jetzt laufen Pruefung und Fixture durch dieselbe Funktion.
- Kein Browsertest (geplanter Lauf); volle Suite gruen. Report: `tmp/deep-review-2026-10-15-claude.md`.
- Folgeanpassungen: README 97 Formeln, Akkordeon-Kommentar (97 / 307 / 310).
- Cache-Bump auf **v123** (sw.js zweimal, index.html, README).
- Der Iteration Counter wurde erhoeht, da der Run ueber einen Scheduled Task startete.

## v144 - 2026-10-14 - welches Paar gewinnt, und warum Lecture 1s Beispiel es nicht sieht (Trace-Abgleich Lecture 1)

- Status: abgeschlossen, geplanter Lauf (Zaehler 23 -> 24). Branch `claude/deep-review-v144`,
  gebaut auf dem Kettenkopf v143 (`791f1ee`) per `git switch -c`. Der zugewiesene Worktree stand
  auf `781cdad` (= `origin/main`, v136); die Ahnenpruefung ueber `refs/heads` und `refs/remotes`
  fand keinen Zweig ausserhalb. Haupt-Checkout dirty mit mtimes vom 5. Oktober - unberuehrt.
- **Hebel aus v143 fortgesetzt: Trace-Lecture 1.** Sie ist vollstaendig gedruckt (748 Zeilen).
  Abgedeckt waren Kompressionsrate (Karte und Lab mit Lecture 1s eigenen Strings), die vier
  Tokenizer-Entwuerfe, das BPE-Lab und das Encode-Lab.
- **Die Luecke stand in `train_bpe` (Trace S. 17).** Die Lecture zaehlt Paare ueber den ganzen
  String und waehlt `max(counts, key=counts.get)` - bei Gleichstand das zuerst gezaehlte Paar. A1
  §2.4 zaehlt nur innerhalb der GPT-2-Pretokens und bricht zum lexikographisch groesseren Paar.
  Auf „the cat in the hat" ist **jede der drei Runden ein Gleichstand** (4, 3, 2 Paare bei 2), und
  trotzdem ist das Beispiel **blind fuer die Tie-Regel**: das zuerst gezaehlte Maximum ist jedes
  Mal zugleich das groesste. Sichtbar wird nur die Pretoken-Grenze (Runde 3: the+␣ gegen a+t). Auf
  A1s eigenem `bpe_example` trennen sich die Regeln schon in Runde 1 (e+s gegen s+t; newest wird
  [new, est] statt [ne, west]).
- **Neue Formelkarte `bpe-merge-rule`** (DE/EN, Antwortschluessel, hinter `compression-ratio` im
  Tafelwerk, ans Ende des Konzepts `bpe`, von l01 hinter `compression-ratio` kuratiert, neues
  l01-Lernziel, Seitenverweis L1 S. 16-17 · A1 S. 5-7). Es ist die zweite Tokenisierungskarte.
- **Nebenbefund, behoben: der Trainer des Labs „Bytes pro Token" (`crTrainBpe`) brach Gleichstaende
  ueber die Verkettung `first+second` statt ueber das Tupel.** Das ist nicht A1s Ordnung - A1s
  eigene Illustration stellt (B,ZZ) neben (BA,A) genau dafuer. Auf allen 9 Lab-Korpora wich die
  Merge-Reihenfolge ab (Demo-Korpus ab Runde 23: (l,i) statt (le,d)). Die angezeigten Tokenzahlen
  blieben zufaellig gleich, deshalb sah es kein Guard - und die „unabhaengige" Referenz im Guard
  `compression-ratio` war mit demselben Vergleich getippt. Beide auf Tupelvergleich korrigiert.
  Das BPE-Lab (`bpePairs`, Schluessel mit `¦`) und die gespeicherten Merges des Encode-Labs sind
  korrekt und jetzt festgehalten.
- **Guard `card bpe merge rule`** (101 -> 102 Bloecke, 191 Pruefungen): eigene BPE-Referenz mit
  Bytevergleich und waehlbarer Tie-Regel (first/tuple/min/concat), verankert in zwei Dingen, die
  A1 selbst druckt (Regex-Zerlegung von "some text that i'll pre-tokenize" und die zwoelf Merges
  von `bpe_example`); Blindheit des Lecture-Beispiels je Runde belegt; `crTrainBpe` gegen die
  Referenz auf allen Lab-Korpora, mit Sehnachweis (ein Trainer mit Verkettung wird gefangen);
  `bpePairs` rankt A1s (BA,A) in beiden Modi zuerst; Kartentexte DE/EN aus dem Modell.
- **Mutationstest** (Schlankfassung): 38 Inhalts-/Verdrahtungs-/App-Mutationen und 7 am
  Guard-Modell, 0 entkommen, 0 inert (zwei zunaechst inerte waren mehrdeutige Suchstrings des
  Tests). Kontrolle vor und nach gruen.
- Kein Browsertest (geplanter Lauf); volle Suite 102 Bloecke gruen. Report:
  `tmp/deep-review-2026-10-14-claude.md`.
- Folgeanpassungen: README 96 Formeln, Akkordeon-Kommentar (96 / 304 / 307).
- Cache-Bump auf **v122** (sw.js zweimal, index.html, README).
- Der Iteration Counter wurde erhoeht, da der Run ueber einen Scheduled Task startete.

## v143 - 2026-10-13 - welche Bytes eine Bandbreitenzeile zaehlt (Trace-Abgleich Lecture 8)

- Status: abgeschlossen, geplanter Lauf (Zaehler 22 -> 23). Branch `claude/deep-review-v143`,
  gebaut auf dem Kettenkopf v142 (`c892318`) per `git switch -c`. Der zugewiesene Worktree stand
  auf `781cdad` (= `origin/main`, v136); die Ahnenpruefung ueber `refs/heads` und `refs/remotes`
  fand keinen Zweig ausserhalb. `git status` der Worktrees: nur bekannte Altstaende
  (`frosty-swirles-966e50` = v76, `xenodochial-jones-725f8d` = v126, `charming-mccarthy-525697`
  = v139, alle laengst in der Kette). Haupt-Checkout dirty, mtimes vom 5./6. Oktober - unberuehrt.
- **Hebel aus v142 fortgesetzt: Trace-Lecture 8.** Sie ist vollstaendig gedruckt (419 Zeilen,
  jeder Abschnittskoerper). Abgedeckt waren Ring-Volumen (`ring-allreduce`), algbw/busbw und die
  A2-Tabelle (Lab `distributed-runtime`), DP/TP/PP-Konzepte.
- **Die Luecke stand im Messcode `benchmarking()`, Zeilen 178-244.** Die All-Reduce-Zeile zaehlt
  sent_bytes = size_bytes·2·(world_size−1) und teilt durch world_size·duration - das ist genau die
  Busbandbreite. Die Reduce-Scatter-Zeile schreibt „no 2x here" und zaehlt data_bytes aus der
  **Ausgabe** (ein Shard, S_in/d). Durch A2 §8.1s eigenes Ringmodell gerechnet liefert die erste
  Zeile β, die zweite **β/d**: bei β = 450 GB/s und d = 4 gedruckt 419 gegen 105, auf derselben
  Leitung; bei d = 2/4/6 stuenden 225/112,5/75 GB/s da - eine Tabelle, die „Reduce-Scatter
  skaliert schlecht" sagt. `reduce_scatter` kam im Markup null Mal vor.
- **Neue Formelkarte `collective-busbw`** (DE/EN, Antwortschluessel, hinter `ring-allreduce` im
  Tafelwerk, ans Ende des Konzepts `collectives`, von l08 hinter `ring-allreduce` kuratiert, neues
  l08-Lernziel). Beispiel ist Lecture 8s eigener Aufbau (d = 4, num_elements = 100·1024²).
- **Folgefund: die l08-Einordnung beschrieb eine andere Lecture.** Sie versprach DDP-Buckets,
  Overlap, ZeRO und FSDP; die Trace enthaelt davon nichts (Overlap nennt sie ausdruecklich als
  fehlend, FSDP als „not used in this course"). Neu geschrieben nach dem, was die Lecture tut:
  Collectives samt Rechenbeispiel, Hardware-Hierarchie, NCCL-Messung, DP/TP/PP als nackter Code.
- **Guard `card collective busbw`** (100 -> 101 Bloecke, 161 Pruefungen): A2 §8.1s Ring Chunk fuer
  Chunk simuliert (Lecture 8s Beispiel [0,1,2,3]+rank -> 6, 10, 14, 18 und 4r+6 je Rank), Volumina
  aus der Simulation gezaehlt, β aus dem Lab gelesen, beide Lecture-Zeilen transkribiert (Fehler
  genau d bei d = 2, 4, 6), Koinzidenz d = 2 sehend belegt, Kartenzahlen DE/EN aus dem Modell.
- **Mutationstest** (Schlankfassung): 40 Mutationen (25 Inhalt, 15 Guard-Modell), 0 entkommen,
  0 inert. Eine redundante Negativpruefung (`D === 2`) ueberlebte ihre Mutation und flog raus; die
  verbleibende Koinzidenzpruefung erst, nachdem sie bei d = 2 sehend gezeigt war.
- Kein Browsertest (geplanter Lauf); volle Suite 101 Bloecke gruen. Report:
  `tmp/deep-review-2026-10-13-claude.md`.
- Folgeanpassungen: README 95 Formeln, Akkordeon-Kommentar (95 / 301 / 304).
- Cache-Bump auf **v121** (sw.js zweimal, index.html, README).
- Der Iteration Counter wurde erhoeht, da der Run ueber einen Scheduled Task startete.

## v142 - 2026-10-12 - die Herleitung, die A1 auf A3 verschiebt (Trace-Abgleich Lecture 2)

- Status: abgeschlossen, geplanter Lauf (Zaehler 21 -> 22). Branch `claude/deep-review-v142`, gebaut
  auf dem Kettenkopf v141 (`ee553c7`) per `git switch -c`. Der zugewiesene Worktree stand auf
  `781cdad` (= `origin/main`, v136); der Kettenkopf lag auf `claude/deep-review-v141`, gefunden
  ueber die Ahnenpruefung aller Branch-Spitzen - kein Zweig liegt ausserhalb. Haupt-Checkout dirty,
  aber mtimes vom 5./6. Oktober: keine aktive Codex-Session, unberuehrt gelassen.
- **Hebel aus v141 fortgesetzt: die Trace-Lectures, Suche in den gedruckten Abschnittskoerpern.**
  Lecture 2 ist die eine Trace-Lecture, deren Ausdruck praktisch vollstaendig ist (988 Zeilen,
  19 Seiten), und sie ist die zahlendichteste. Abgeglichen und abgedeckt befunden: das
  Speicher-Accounting (16 Byte je Parameter steht in `memory-state`), 6ND (`training-flops`),
  MFU, die Linear-Zaehlung (`linear-params`), das Ledger. **Die Luecke stand im Abschnitt
  `module_parameters()`, Zeilen 579-605.**
- **Die Quelle verschiebt die Begruendung und liefert sie nie.** A1 §3.3.1 schreibt
  σ² = 2/(d_in+d_out) vor, nennt als Grund „vanishing or exploding gradients" und sagt
  ausdruecklich: „we will save the details for assignment 3". A3 enthaelt dazu nichts - das
  Handout ist die Scaling-Laws-API. Lecture 2 rechnet die eine Haelfte vor (16384 Eingaenge,
  std = 1, Ausgabe „scales as sqrt(input_dim)", Korrektur 1/√input_dim) und nennt sie selbst
  „up to a constant, this is Xavier initialization". **Im Markup kam „Xavier" null Mal vor**, und
  der Rueckweg (d_out·σ²) gar nicht - obwohl das Lab `init-scale` den Vorwaertsfaktor d_in·σ² fuer
  alle fuenf A1-Tabellen schon rechnet. Das Lab liess damit den Satz stehen, die Regel erhalte die
  Varianz nur auf der quadratischen Tabelle, ohne zu sagen, warum jemand sie trotzdem waehlt.
- **Neue Formelkarte `init-variance`** (DE/EN, Antwortschluessel, hinter `parameter-init` im
  Tafelwerk, ans Ende des Konzepts `parameter-initialization`, neu von l02 kuratiert, neues
  l02-Lernziel): f = d_in·σ² vorwaerts, b = d_out·σ² rueckwaerts, f/b = d_in/d_out, und
  σ² = 2/(d_in+d_out) ⟺ f + b = 2. **Eine Schraube, zwei Enden:** σ verschiebt f und b immer
  gemeinsam, ihr Verhaeltnis steht schon durch die Form der Tabelle fest. A1s Regel ist genau das
  σ, bei dem die beiden Faktoren im Mittel eins sind - kein Varianzerhalt, sondern eine Mittelung.
- **Das Beispiel ist Lecture 2s eigener Layer 16384 → 32.** std = 1 gibt f = 16384, Streuung
  √16384 = 128 (die Zahl der Folie); 1/√d_in gibt f = 1, bezahlt mit b = 1/512 und einem
  Gradientenfaktor 0,04419417 je Layer - genau das vanishing gradient, das A1 nennt. A1s Regel
  landet auf f = 1,9961014 und b = 0,0038986, Summe exakt 2, Streuungsfaktoren 1,4128345 und
  0,0624391: **sie gibt vorwaerts genau den Faktor her, den sie rueckwaerts gewinnt**
  (0,0624391/0,04419417 = 1,4128345 = √(2·16384/16416)).
- **Die Koinzidenz, die eine Fehllesung zertifiziert haette** (Prueffrage aus v141): auf einer
  **quadratischen** Tabelle gibt A1s Regel f = b = 1, und dort sind „erhaelt die Varianz" und
  „f + b = 2" derselbe Satz. Ein Beispiel mit d_in = d_out haette also das Gegenteil seiner
  eigenen Pointe gelehrt. Darum das Verhaeltnis 512 im Beispiel - und der Guard verlangt
  d_in ≠ d_out, f ≠ 1, b ≠ 1 und f ≠ b, bevor er die Karte ueberhaupt liest.
- **Folgefund, der v123s Lehre umdreht.** `init-variance` auf l02 zu kuratieren liess
  `lecture formulas` sofort rot laufen - und zwar fuer die *alte* Karte: solange l02 **keine**
  Formel des Konzepts kuratierte, erreichte der Primer-Fallback `c.formulas[0]` noch
  `parameter-init`; mit der ersten kuratierten Karte faellt der Fallback weg und die Regel
  verliess den Lernpfad. Darum kuratiert l02 jetzt beide, Regel vor Herleitung, und
  `parameter-init` nennt l02 in `sources` und im Quellenverweis (L2 S. 12) - Lecture 2 hat einen
  Abschnitt „Parameter initialization" und schreibt `trunc_normal_` mit a = -3, b = 3 selbst hin.
- **Guard `card init variance`** (99 -> 100 Bloecke, 251 Pruefungen, 8 Fixtures plus Kontrolle).
  Das Modell laeuft **zweiwegig**: die Summen, die f und b sind, werden Term fuer Term aufaddiert
  (nicht in geschlossener Form getippt), und zusaetzlich **gemessen** - ein gesaeter Zug von
  2097152 echten Gewichten durch eine echte Matmul, vorwaerts und rueckwaerts, inklusive Nachweis,
  dass ein um 20 % falsches σ dabei auffliegt. Die Aequivalenz wird in **beiden Richtungen** ueber
  neun Formen geprueft, samt Eindeutigkeit (f + b ist streng monoton in σ²), und f/b = d_in/d_out
  ueber sechs Dekaden von σ. Die Symmetrie des Modells (W1 und W2 teilen σ) wird bewiesen *und*
  die Asymmetrie verlangt, die sie nicht verdecken darf (f und b tauschen). A1s fuenf Tabellen
  kommen **aus den Konstanten des Labs** (`IS_VOCAB`/`IS_DMODEL`/`IS_DFF`) statt aus der Tastatur
  und reproduzieren alle drei Aussagen, die das Lab in Prosa druckt: genau eine quadratische und
  genau eine varianzerhaltende Tabelle, LM-Head unter einem Zehntel (0,0974125), W1 gegen W2 um
  F/D = 2,625 getrennt. Die Abschneide-Zahl des Labs (1,342161 %) wird aus dem zweiten Moment der
  abgeschnittenen Normalverteilung per Simpson nachgerechnet und muss im Lab noch stehen.
- **Lehre fuer die Guards: ein Tokenliste aus Literalen prueft den Text, nicht das Modell.** Die
  erste Fassung tippte die 17 Zahlen der Karte in die Pruefliste - der Mutationstest zeigte, dass
  drei Mutationen *am Modell des Guards selbst* dadurch durchgingen. Alle Zahlen werden jetzt aus
  dem gerechneten Modell gelesen (`+f.toFixed(7)` usw.); die einzigen Literale sind die zwei, die
  die Lecture selbst druckt (16384 und 128). Und das σ² des Guards haengt an der Aussage der App:
  `parameter-init` muss „2/(d_in+d_out)" in `expr` fuehren.
- **Mutationstest** (Schlankfassung, 0,25 s je Lauf): **50 Mutationen, 0 entkommen, 0 inert**,
  zwei gruene Kontrollen, Kontrolle vor und nach dem Lauf gruen. Eine Mutation
  (`parameter-init` verliert l02 in `sources`) fing ein **aelterer** Guard zuerst; das eigene
  Praedikat ist darum separat als sehend belegt. Zweiter Methodenfund: die erste Runde mutierte
  `scripts/check-i18n.mjs`, waehrend die Schlankfassung lief - **drei Mutationen galten als
  entkommen, weil sie in einer Datei standen, die niemand ausfuehrte**. Eine Mutation gehoert in
  die Datei, die der Lauf liest.
- **Kein Browsertest** (geplanter Lauf, `preview_start` unbeaufsichtigt gesperrt). Ersatz: die
  Karte in beiden Sprachen headless durch die Renderer der App, dazu `accordion route`,
  `formula field fallthrough`, `card numerals`, `card comma lists`, `card arithmetic`,
  `copy latex` und `expr markup safety` der vollen Suite.
- Folgeanpassungen: README 94 Formeln, Akkordeon-Kommentar fortgeschrieben.
- Cache-Bump auf **v120** (sw.js zweimal, index.html, README).
- Der Iteration Counter wurde erhoeht, da der Run ueber einen Scheduled Task startete.

## v141 - 2026-10-11 - die Reihenfolge der Tiles, nicht ihre Zahl (Trace-Abgleich Lecture 6)

- Status: abgeschlossen, geplanter Lauf (Zaehler 20 -> 21). Branch `claude/deep-review-v141`,
  gebaut auf dem Kettenkopf v140 (`aa13170`) per `git switch -c`. Der zugewiesene Worktree stand
  auf `781cdad` (= `origin/main`, v136); der Kettenkopf lag auf `claude/nice-bhaskara-0cc517`,
  gefunden ueber die Ahnenpruefung aller Branch-Spitzen. Haupt-Checkout dirty, aber mtimes vom
  5./6. Oktober - keine aktive Codex-Session, unberuehrt gelassen.
- **Neuer Hebel (Hebel 0 aus v140): Trace-Lectures ueber den `main()`-Index.** Die neun
  Trace-PDFs per `pdftotext -layout` eingelesen, Zeilennummern am Dreierabstand getrennt,
  dedupliziert und ab `def main():` gesammelt: **86 Abschnitte**, genau die Zahl, die
  [[cs336-lecture-toc-from-traces]] unabhaengig festhaelt. **Befund zur Methode:** die Ausdrucke
  enthalten nur die ersten ~3 Abschnittskoerper je Lecture (maximale Zeilennummer 419-988), das
  `main()` aber vollstaendig. Der Index taugt also zur Abdeckungspruefung, die Lueckensuche mit
  Rechnung geht nur in den gedruckten Koerpern - und genau dort lag der Fund.
- **Geprueft und abgedeckt** (keine Luecke): L17s Baseline-Beispiel (Rewards 11/9/0/2, Streuung
  5,323 -> 1,155) ist in `baseline-variance` bereits tiefer behandelt als in der Lecture - die App
  kennt den varianzoptimalen Baseline b = 1−p und die Score-Quadrat-Gewichtung, die Lecture nennt
  ihn nur als "schwer zu berechnen". L10s Accelerator Intensity (989e12/3,35e12 = 295) steht in
  `roofline`. Qualitativ offen gelassen: L17s k3-Schaetzer fuer die KL
  (E_p[q/p − log(q/p) − 1]); A5 verlangt nirgends eine KL, also Lecture-Stoff ohne Assignment-Bezug.
- **Die Luecke: Lecture 6, "Leveraging L2 cache" (Zeilen 806-813).** Die Folie zeigt zwei Wege,
  dieselben 9 Ausgabe-Tiles zu berechnen, und druckt nur die Ergebnisse - "Loads 9 + 81 = 90
  blocks" gegen "Loads 27 + 27 = 54 blocks" - plus "Process the blocks in an order that minimizes
  the reads". Keine Herleitung, keine Begruendung, welche Reihenfolge die richtige ist. Die App
  trug die Tile-*Zahl* (`tile-wave-quantization`) und den DRAM-Verkehr je Lesezugriff
  (`global-memory-traffic`), aber nichts zur *Reihenfolge*: `9 + 81`, `27 + 27` und
  `GROUP_SIZE_M` kamen im Markup **null** Mal vor.
- **Neue Formelkarte `tile-group-order`** (DE/EN, Antwortschluessel, letzte Karte von l06 und von
  Konzept `fusion-tiling`): g = G_M · G_N, L = (G_M + G_N) · K_t, L/g. Bei K_t = 9 liefert
  zeilenweise (1 × 9) 9 + 81 = 90 und gruppiert (3 × 3) 27 + 27 = 54 - die Zahlen der Folie,
  jetzt hergeleitet. Je Ausgabe-Tile 10 gegen 6, Faktor 1,667 = (1 + g)/(2·√g), bei identischer
  Arithmetik (81 Tile-Matmuls auf beiden Wegen).
- **Lehre fuers Fach: Ladungen sind ein Umfang, Ergebnisse eine Flaeche.** L haengt an
  G_M + G_N, g an G_M · G_N - bei fester Flaeche minimiert das Quadrat den Umfang, und zeilenweise
  ist das duennste Rechteck, das es gibt (1 × g). Der Vorteil waechst deshalb mit der Gruppe: bei
  g = 64 stehen 585 gegen 144, Faktor 4,063 - der gerechnete Grund fuer Tritons
  `GROUP_SIZE_M = 8`.
- **Die Folie versteckt eine Koinzidenz.** Ihr Gitter ist quadratisch, also ist K_t = g = 9 - wer
  K_t fuer die Gruppengroesse haelt, rechnet (3+3)·9 = 54 und landet auf derselben Zahl. Die Karte
  traegt daher eine zweite Konfiguration bei K_t = 4 (40 gegen 24, gleiches Verhaeltnis), und der
  Guard verlangt, dass die Fehllesung die Folienzahl noch reproduziert - sonst waecht die
  Verteidigung ueber einer leeren Menge.
- **Und das Quadrat ist nicht immer die Antwort.** Deckelt das Gitter eine Seite - eine
  Ausgabematrix, die nur 2 Tiles breit ist -, waechst stattdessen die andere: 1 × 2 zahlt 1,5 · K_t,
  2 × 2 zahlt 1 · K_t, 32 × 2 zahlt 34/64 = 0,53125 · K_t, Untergrenze K_t/2. Das ist der
  Selbstcheck, und der Guard rechnet die Monotonie ueber alle 32 Schritte nach.
- **Guard `card tile group order`** (98 -> 99 Bloecke, 198 Pruefungen, 7 Fixtures). Das Modell wird
  **zweiwegig** geprueft: geschlossene Form gegen eine Aufzaehlung der tatsaechlich beruehrten
  Tiles in Mengen - keine zweite Eintipperei. Dazu: Leerlaufpruefung (K_t ≠ 1, g ≠ 1, die beiden
  Summanden der Zeile ungleich), das Quadrat als *eindeutiges* Minimum ueber alle drei
  Faktorisierungen, die Richtung der Ungleichung, die Gleichheit der Tile-Matmuls, und die
  **Grenze des Modells in beide Richtungen**: L ist symmetrisch in G_M und G_N (2 × 4 = 4 × 2) -
  die Karte sagt das, der Guard beweist es und faellt aus, wenn jemand sie in eine Asymmetrie
  umschreibt, waehrend die Aufteilung je Matrix sich sehr wohl bewegen muss. Die L2-Schranke ist
  **gemessen statt behauptet**: 32 KiB je Tile, 1280 Streifen in 40 MiB, Quadrat bis 640 × 640 -
  und beide Seiten des Vergleichs "das Gitter bindet vor dem Cache" werden gerechnet.
- **Mutationstest** (Schlankfassung, 0,65 s je Lauf): **42 Mutationen, 0 entkommen, 0 inert**,
  zwei gruene Kontrollen, Kontrolle vor und nach gruen. Eine Mutation (`sources` auf `l05`) fing
  ein **aelterer** Guard zuerst; die eigene Pruefung wurde darum separat an `["l06","l05"]`
  belegt, das jener Guard durchlaesst - 43. gefangene Mutation.
- Folgeanpassungen: README 93 Formeln, Akkordeon-Kommentar fortgeschrieben.
- **Kein Browsertest** (geplanter Lauf, `preview_start` unbeaufsichtigt gesperrt). Ersatz: die
  Karte in beiden Sprachen headless durch die Renderer der App selbst, dazu `accordion route`,
  `formula field fallthrough`, `card numerals`, `card comma lists`, `copy latex` und
  `expr markup safety` der vollen Suite.
- Cache-Bump auf **v119** (sw.js zweimal, index.html, README).
- Der Iteration Counter wurde erhoeht, da der Run ueber einen Scheduled Task startete.

## v140 - 2026-10-10 - Kimis Laengenreward (Folienabgleich Lecture 16)

- Status: abgeschlossen, geplanter Lauf (Zaehler 19 -> 20). Der zugewiesene Worktree stand auf
  `781cdad`; Kettenkopf war v138 `29bf018` (ff). Im Worktree `charming-mccarthy-525697` lag die
  fertige, aber **uncommittete** v139 (Schnellpfad, interaktive Session vom 09.10.) - per Diff
  geborgen, volle Suite gruen, als `6ee9e8c` committet. Der Worktree selbst ist unberuehrt.
- **Folienabgleich Lecture 16 (67 Folien):** abgedeckt waren DPO-Rest (v138), GRPO, Varianten,
  Importance Ratio, Clipping, Overoptimization und Mode Collapse. Ohne jede Spur in der App:
  Kimis Laengenreward (Folie 55, "How should I interpret this?"), Kimis Curriculum und
  Schwierigkeitsfilter (Folien 53, 56), R1-Distillation 800k, gescheiterte PRM/MCTS (Folie 50),
  Expert-Iteration-Vergleich (Folie 60), Qwen 3 mit 3995 Beispielen und Thinking-Mode-Fusion
  (Folien 63-64). Die einzige davon mit einer Rechnung ist Folie 55.
- **Neue Formelkarte `kimi-length-reward`** (DE/EN, Antwortschluessel, letzte Karte von l16 und
  von Konzept `grpo-variants`, neues l16-Lernziel): Gruppe 200/500/700/1000 Tokens, y1 und y4
  richtig; lambda = (0,5; 0,125; -0,125; -0,5), len_reward = (0,5; 0; -0,125; -0,5). Das min ist
  fuer y2 aktiv und fuer y3 Leerlauf; keine Laenge liegt auf der Mitte 600. Falle: fuer sich
  genommen steht die lange richtige y4 unter der falschen y3. Selbstcheck: kurze falsche Antwort
  bekommt 0 trotz lambda 0,375; ohne y4 fallen y2 und y3, obwohl sie sich nicht aendern.
- **Guard `card kimi length`** (97 -> 98 Bloecke, 122 Pruefungen, 6 Fixtures). Zwei Fixtures waren
  zuerst blind ("= 0" ist Praefix von "= 0.125") - Zahlgrenze im Token-Matcher ergaenzt.
- **`card numerals`:** neue Klasse `productName` fuer "Kimi K1.5" (Grossbuchstabe direkt vor der
  Version, englischer Zwilling muss denselben Namen tragen); als sehend belegt mit "K-1.5".
- Folgeanpassungen: README 92 Formeln, Akkordeon-Kommentar 92/292/295.
- **Mutationstest** (Schlankfassung): 30 Mutationen, 0 entkommen, 0 inert, drei Kontrollen gruen.
- Kein Browsertest (geplanter Lauf, preview gesperrt); Karte durch `copy latex`, `expr markup
  safety`, `card numerals` und `content numerals` mitgeprueft. Cache-Bump auf **v118**.

## v139 - 2026-10-09 - Schnellpfad 80/20 durch die Assignments

- Status: abgeschlossen, interaktiv auf Nutzerwunsch (kein Zaehler-Inkrement). Gebaut auf v138.
- **Ausgangsfrage des Nutzers:** ein Quick Path wie ein eingefuegter 4-Wochen-Plan (Systems/Interview),
  der deutlich schneller ist und immer wieder auf Lectures und Labs verlinkt. Entscheidungen des
  Nutzers: **Assignment-Pfad nach Pareto 80/20** (langwierige Details fallen weg) und **Kurzcheck vor
  jeder Station, das Urteil "kann ich" trifft der Nutzer selbst**. Nicht uebernommen: Wochen-Takt
  (keine Termin-Mechanik), nanoGPT vor A1 (Doppelarbeit), Interview-Drill (anderes Ziel).
- **Neue Ansicht `#quick` "Schnellpfad"** (Nav-Eintrag, Knopf auf der Uebersicht): 17 Stationen
  entlang A1-A5 plus eine optionale Supplement-Station; je Station 2-3 Kurzcheck-Fragen mit
  Erklaerung (41 Fragen, DE/EN, gegen die Handouts geprueft), Entscheidung "Kann ich - weiter" /
  "Lerne ich jetzt", Aufgabe, Links (Lecture, Konzepte, Formeln, Labs) und die Kernprobleme ueber
  `problemMapMarkup` mit Adapter und Testbefehl; darunter je Assignment die bewusst weggelassenen
  Probleme mit Grund (GPU-Lauf, Leaderboard, Messung, grosser Korpus, Erkundung, Supplement).
- **Pareto-Bilanz (von der Seite aus HANDOUT_PROBLEMS gerechnet):** ohne Supplement 325 von 462
  Punkten (70 %) bei 2 von 43 GPU-Stunden; A1 74 %, A2 64 %, A3 100 %, A4 66 %, A5 60 %.
- **Lernstand:** neues Feld `quickPath` (je Station Antworten, Status, lastAt) in defaultUser,
  normalizeUser, SYNC_FIELDS, meaningfulLearningState und mergeConcurrentLearning (neuerer
  Eintrag gewinnt, dieselbe Regel wie die Abrufkarten). Keine Datenbankmigration.
- **Guard `quick path`** (96 -> 97 Bloecke, 806 Pruefungen, 6 Fixtures): Partition aller 124
  Probleme, Supplement getrennt, Links existieren, Antwortschluessel in drei Positionen,
  Pareto-Versprechen (je Assignment mindestens die Haelfte der Punkte, hoechstens ein Zehntel der
  GPU-Stunden), Rendern ueber die echte App in DE und EN inklusive Tabelle, Dezimalkomma,
  gespeichertem Versuch und naechster offener Station.
- **Mutationstest** (Schlankfassung): 23 Mutationen, 0 entkommen, 0 inert, zwei Kontrollen gruen.
- **Browsertest** (lokaler Server, Preview): DE und EN, Kurzcheck auswerten und speichern,
  "kann ich" oeffnet die naechste Station, Handy-Breite 375 px ohne horizontalen Seitenscroll,
  keine Konsolenfehler. Test-Lernstand danach zurueckgesetzt.
- Cache-Bump auf **v117**; README-Abschnitt "Schnellpfad (80/20)".

## v138 - 2026-10-09 - woher DPO kommt

- Status: abgeschlossen. Der zugewiesene Worktree stand auf `781cdad` (v136 plus Merge), der
  Kettenkopf war `claude/deep-review-v137` (`8e048f0`); per `git merge --ff-only` aufgeholt.
  Ahnenpruefung ueber `refs/heads` und `refs/remotes`: kein Zweig ausserhalb des Kopfs; der
  v137-Worktree ist sauber.
- **Folienabgleich Lecture 15 (66 Folien, RLHF/Alignment).** Abgedeckt waren SFT-Loss,
  Bradley-Terry, KL, das RLHF-Ziel, der DPO-Loss mit Lab `dpo-loss`, Laengeneffekte und
  Overoptimization als Prosa. **Die Luecke lag auf den Folien 56-58: die Herleitung von DPO aus
  dem RLHF-Ziel.** Die Konzeptseite `dpo` erwaehnte sie in einem Satz, gerechnet wurde sie
  nirgends; `Z(x)` kam im Markup null Mal vor, und die Gewichtung des Gradienten mit dem
  Vorhersagefehler (Folie 58) fehlte ganz.
- Neue Formelkarte `dpo-derivation` (DE/EN, Antwortschluessel, l15 zwischen `rlhf-objective` und
  `dpo`, ans Ende des Konzepts `dpo`, neues l15-Lernziel): π* = π_ref·exp(r/β)/Z(x),
  r = β·log(π*/π_ref) + β·log Z(x), ∇L = −β·σ(r̂⁻ − r̂⁺)·[...]. Beispiel: π_ref = (0,5; 0,3; 0,2),
  r = (0,5; 1; 0,25), β = 0,5 -> Z = 3,9056, π* = (0,3480; 0,5676; 0,0844), β·log Z = 0,6812;
  das Paar y₂ ≻ y₃ liest aus den Logratios allein die echte Differenz 0,75 (σ = 0,6792).
  Gradientgewicht 0,8176 gegen 0,1824 bei h = ∓1,5 (Faktor e^1,5).
- **Pointen.** (1) Der implizite Reward ist nur bis auf β·log Z(x) je Prompt bestimmt: derselbe
  Reward 1 liest sich bei zwei Prompts als 0,3188 und 0,3617 - Paare ueber Prompts hinweg messen
  den Offset. (2) Selbstcheck: bei β = 1 ist nicht mehr y₂ (hoechster Reward) die wahrscheinlichste
  Antwort, sondern y₁ (0,4346 gegen 0,4300), weil exp(0,5) = 1,6487 den Referenzvorsprung 5/3 nicht
  mehr deckt. π* maximiert nicht den Reward. (3) Ein gelerntes Paar (h = 3) zieht 10,5-mal
  schwaecher als beim Start - der Unterschied zu SFT auf y⁺.
- **Guard `card dpo derivation`** (Suite 95 -> 96, 157 Pruefungen, 6 Fixtures). Vor dem Lesen
  beweist das Modell, dass das Beispiel sehen kann: β ≠ 1, Referenz nicht uniform, Paardifferenz
  ≠ β (σ(Δr) gegen σ(Δr/β)), Z ≠ 1, Offset ≠ jedem Reward, zwei Prompts mit verschiedenem Offset,
  ohne π_ref ein anderes π*, Moduswechsel bei β = 1.
- **Mutationstest** (Schlankfassung, 0,25 s je Lauf): 36 Mutationen, **0 entkommen, 0 inert**,
  zwei Kontrollen und die Kontrolle vor und nach gruen. Im ersten Durchgang entkam
  „10,5-mal kleiner -> groesser“: das Token pruefte die Zahl ohne ihre Richtung; behoben.
  Zwei Reihenfolgefehler der englischen Fassung fand der Guard selbst (Satzstellung angeglichen).
- **Kein Browsertest** (geplanter Lauf). Die volle Suite rendert die Karte in `accordion route`;
  Zaehler im Quellkommentar jetzt 91/289/83/115/292. Alle 96 Bloecke gruen.
- Cache-Bump auf **v116** (sw.js zweimal, index.html, README; README-Zaehler 91 Formeln).
- Offen: Folienabgleich Lecture 16 (67 Folien, RLVR) - danach sind alle Folien-PDFs abgeglichen.
- Der Iteration Counter wurde erhoeht, da der Run ueber einen Scheduled Task startete.

## v137 - 2026-10-08 - woher die μP-Tabelle kommt

- Status: abgeschlossen. Branch `claude/deep-review-v137`, direkt auf dem Kettenkopf `781cdad`
  (= `origin/main`, v136 plus Leseposition-Sync); der zugewiesene Worktree stand diesmal schon
  dort. Ahnenpruefung ueber `refs/heads` und `refs/remotes`: kein Zweig ausserhalb des Kopfs.
  Haupt-Checkout seit dem 5. Oktober unberuehrt (keine aktive Codex-Session).
- **Folienabgleich Lecture 11 (55 Folien, Scaling Details).** Abgedeckt waren die Compute-Optima,
  der Offset-Fit, WSD, die μP-Rollentabelle der Folie 44 (Karte `mup-transfer`) und die
  Robustheitsbefunde der Folien 47-53 als Prosa. **Die Luecke lag auf den Folien 38-42: die
  Herleitung von μP aus zwei Forderungen** (A1: Aktivierungen bei der Initialisierung Θ(1),
  A2: ihre Aenderung nach einem Schritt Θ(1)). `Θ(1)` und Fan-in kamen im Markup null Mal vor;
  die Tabelle stand da, ohne dass die App sagte, woher sie kommt - oder dass sie nur fuer Adam gilt.
- Neue Formelkarte `mup-derivation` (DE/EN, Antwortschluessel, l11 direkt vor `mup-transfer`,
  ans Ende von `scaling-practice`, neues l11-Lernziel): σ² = Θ(min(1, n_out/n_in)/n_in),
  Adam η = Θ(1/n_in), SGD η = Θ(n_out/n_in). Bei r = 4 erzeugt sie alle drei Rollen (1, 1/4, 1/16
  bzw. 1, 1/4, 1/4) und die Sonderzeilen 1/(HD) und 1/F der Folie 44. Die SGD-Regel erzeugt sie
  nicht: Embedding und Hidden braeuchten das 4-Fache, nur der Readout faellt zusammen.
  Falle der Karte: stures Einsetzen von V = 50257, M = 512 in das min kippt genau die beiden
  Rollen mit fester Dimension (Readout 1/4 statt 1/16, Embedding 4 statt 1) - Θ ist eine
  Wachstumsaussage. SP-Gegenprobe: Aktivierungsaenderung je Schritt waechst um r.
- **Guard `card mup derivation`** (Suite 94 -> 95, 214 Pruefungen, 6 Fixtures): Modell in
  Exponenten von M reproduziert alle 8 Θ-Zeilen der Folie 44, die SGD-Regel darf es nicht; die
  Falle, die SP-Rechnung und die Selbsttest-Antworten werden nachgerechnet; Karte beider Sprachen
  in Reihenfolge; Kuratierung (Herleitung vor Tabelle, Konzeptliste am Ende).
- **Mutationstest** (Schlankfassung, 0,3 s je Lauf): 38 Mutationen, **0 entkommen, 0 inert**
  (eine zunaechst inerte war ein falscher Suchstring des Tests), zwei Kontrollen und die
  Kontrolle vor und nach gruen.
- **Kein Browsertest** (geplanter Lauf). Die volle Suite rendert die Karte in `accordion route`
  und prueft sie in `formula field fallthrough`, `card numerals`, `card comma lists`; alle gruen.
- Cache-Bump auf **v115** (sw.js zweimal, index.html, README; README-Zaehler 90 Formeln).
- Der Iteration Counter wurde erhoeht, da der Run ueber einen Scheduled Task startete.

## Merge - 2026-10-07 - Leseposition-Sync in die Lernkette uebernommen

- Status: abgeschlossen, auf Nutzerwunsch. `dce0496` (*Sync reading position across signed-in
  devices*, Stand von `origin/main`) per Merge auf v136 (`e4ec0e5`) gezogen; Merge-Base v99.
  Damit enthaelt ein Branch erstmals seit v99 beide Arbeitslinien.
- Inhaltlich konfliktfrei; kollidiert haben nur die Versionsnummern (README, sw.js, index.html).
  Aufgeloest auf einen neuen Cache-Bump auf **v114**, weil der Stand beide Seiten traegt.
- Verifikation: `scripts/check-i18n.mjs` (alle Bloecke gruen) und der Browsertest
  `scripts/check-reading-sync.mjs` (alle Faelle PASS, lokale Fake-Cloud, keine echten Zugaenge;
  Playwright aus einem Nachbarprojekt geliehen, `CHROME_EXECUTABLE` = installiertes Chrome).
- Offen fuer den Menschen: Push nach `origin/main`.

## v136 - 2026-10-07 - warum die Gerade gerade ist

- Status: abgeschlossen. Branch `claude/deep-review-v136`, gebaut auf dem Kettenkopf `d2f950a`
  (v135-Report) per `git worktree add -b` im Scratchpad; der zugewiesene Worktree stand wieder auf
  `dce0496` (v99 plus Leseposition-Sync). Ahnenpruefung ueber `refs/heads` und `refs/remotes`:
  ausserhalb des Kopfs liegen nur `dce0496` (= `origin/main`, offene Merge-Entscheidung fuer den
  Menschen, unveraendert seit v135) und die eigene v135-Spitze, die jetzt Vorfahre ist.
- **Folienabgleich Lecture 9 (53 Folien, Scaling Laws Basics).** Abgedeckt waren C = 6ND,
  das Chinchilla-Loss-Modell, IsoFLOPs, der Power-Law-Fit, Critical Batch und muP. **Die Luecke
  lag in Teil 1 (Folien 16 bis 20): warum Scaling Laws ueberhaupt Potenzgesetze sind.** Die
  Lecture antwortet mit zwei Rechnungen - Mittelwertschaetzung `E[(mu_hat - mu)^2] = sigma^2/n`
  (Steigung -1) und nichtparametrisches Lernen `n^(-1/d)` - und stellt auf Folie 18 den
  gemessenen Sprachmodell-Exponenten 0,095 (Folie 15) dagegen. `intrinsisch`, `Bahri` und
  `n^(-1/d)` kamen im Markup null Mal vor; der Exponent war eine Fitzahl ohne Bedeutung.
- **Neue Formelkarte `estimation-rate`** (DE/EN, Antwortschluessel, Quelle l09), kuratiert in
  Lecture 9 vor `scaling-law`, am Ende von `power-laws`; neues Lernziel in `l09`. Beispiel:
  sigma = 2 -> 0,04 / 0,01 bei n = 100 / 400 (Steigung -1, k_1/2 = 2); d = 8 -> 4^(1/8) = 1,189,
  k_1/2 = 256; alpha = 0,095 -> 10x Daten = Loss x 0,804, k_1/2 = 2^(1/0,095) = 1475,
  1/alpha = 10,53.
- **Pointe - das Beispiel der Folie ist blind.** Bei d = 2 fallen die informelle Rate 1/d und der
  Bias-Varianz-Exponent 2/(d+2) exakt zusammen (0,5); der Guard beweist, dass das fuer d in 1..64
  nur bei d = 2 passiert. Die Karte rechnet deshalb bei d = 8 (256- gegen 32-fache Daten) und
  zeigt, dass eine Steigung zwei Dimensionen liefert (alpha = 0,2 -> 5 oder 8; im
  Antwortschluessel alpha = 1/3 -> 3 oder 4) - die gerechnete Form der Folie-20-Warnung.
- **Guard `card estimation rate`** (93 -> 94 Bloecke, 143 Pruefungen): 14 Modellzusicherungen vor
  dem Lesen, expr/Beispiel/Fallstrick/Antwort/Selbstcheck/Zweck in Reihenfolge in beiden
  Sprachen, Kuration und Ordnung, sechs eingebaute Fixtures.
- **Mutationstest:** 32 Mutationen, **0 entkommen, 0 inert**, zwei Kontrollmutationen gruen,
  Kontrolle vor und nach gruen (Schlankfassung).
- **Kein Browsertest** (geplanter Lauf). Die volle Suite rendert die Karte in `accordion route`
  und prueft sie in `formula field fallthrough`, `card numerals`, `expr markup safety`,
  `copy latex`; alle 94 Bloecke gruen.
- Zaehler: README 89 Formeln, Accordion-Route 89/283/89/81/113/287. Cache-Bump auf **v113**.
- localsub-Zweitpruefung nicht moeglich: `~/.claude/localsub-model` nennt `qwen3.8:27b`, Ollama
  kennt nur `qwen3.8:27b-mlx` (Nutzerentscheidung, nicht angefasst).
- Der Iteration Counter wurde erhoeht, da der Run ueber einen Scheduled Task startete.

## v135 - 2026-10-07 - der Loss ist symmetrisch, der Gradient ist es nicht

- Status: abgeschlossen. Branch `claude/deep-review-v135`, gebaut auf dem Kettenkopf v134
  (`b0cab63`). Der zugewiesene Worktree stand auf v99 plus einem fremden Commit
  (`dce0496`, `Sync reading position across signed-in devices`) und hatte damit **47 Commits
  verloren** - die ganze Kette v100 bis v134. `git switch` war nicht gesperrt, der Kettenkopf
  wurde direkt ausgecheckt. Die Ahnenpruefung ueber alle Branch-Spitzen zeigt: `dce0496` ist
  *nicht* Nachfahre von `b0cab63`, und `origin/main` steht ebenfalls auf diesem Seitenzweig.
  Das ist kein verlorener Zweig dieses Laufs, sondern ein offener Rest fuer den Menschen:
  **`main` enthaelt die Lectures-Arbeit seit v100 nicht.** Haupt-Checkout unberuehrt (er hat
  eigene uncommittete Aenderungen); der Codex-Worktree `reading-position-release` war zuletzt am
  5. Oktober angefasst, also kein aktiver Codex.
- **Fortsetzung des Folienabgleichs, jetzt Lecture 4 (47 Folien, MoEs):** Abgeglichen sind damit
  die Lectures 3, 4, 5 und 7; offen bleiben 9, 11, 15 und 16. Abgedeckt waren in der App die
  MoE-Ausgabe (Folien 13 bis 19), Expert Capacity, der Balance-Loss als Formel (28), Router
  z-loss (36), die Per-Expert-Biases von DeepSeek v3 (30) und Upcycling (38 bis 40) - `moe-output`,
  `moe-capacity`, `moe-balance`, `z-loss` und das Lab `moe-routing` fuehren das.
  **Die Luecke lag auf Folie 28, und zwar nicht in der Formel, sondern in ihrer Ableitung.**
- **Der Befund:** Folie 28 ist die einzige Stelle der ganzen Lecture, die ableitet. Sie schreibt
  `(alpha*N/T^2) * Summe 1[argmax p(x) = i]` hin, mit dem Kommentar `more frequent use = stronger
  downweighting`. Die App kannte den Loss, aber keine Ableitung: `0,0128`, `alpha*E*c_i/T^2` und
  `Folie 28` kamen im Markup kein einziges Mal vor. Das Lab `moe-routing` sagte dazu nur
  qualitativ, der Balance-Loss verwende `harte Dispatchhaeufigkeit plus differenzierbare
  Routerwahrscheinlichkeit` - eine Aussage ohne Zahl, und genau die Sorte Luecke, die v134 schon
  gezeigt hat.
- **Warum das keine Kosmetik ist:** Der Loss ist `Summe f_i*P_i`, also ein Skalarprodukt - und
  damit **strukturell symmetrisch in f und P**. Vertauscht man die beiden Vektoren, kommt derselbe
  Wert heraus; das Beispiel der Karte `moe-balance` liefert vertauscht wieder 0,55. Die Behauptung
  `f ist hart, P ist differenzierbar` ist am Loss also **prinzipiell nicht pruefbar**, und zwar
  nicht wegen schlecht gewaehlter Zahlen, sondern weil kein Beispiel dieses Losses sie je
  unterscheiden kann. Erst der Gradient trennt die Haelften.
- **Neue Formelkarte `moe-balance-gradient`** (DE/EN, Antwortschluessel, Quelle l04):
  `g_i = alpha*E*c_i/T^2` und `dL/dz_j = p_j*(g_j - g_mittel)`, dazu `alpha <= L_bal <= alpha*E`.
  Bei T = 10, E = 4, alpha = 0,01, c = [5; 3; 1; 1] und P = [0,40; 0,35; 0,20; 0,05]:
  L_bal = 0,0132, g = [0,002; 0,0012; 0,0004; 0,0004], g_mittel = 0,00132 und
  dL/dz = [+0,000272; -0,000042; -0,000184; -0,000046].
- **Pointe 1 - der Gradient haengt gar nicht von p ab.** L_bal ist in p linear, also ist
  `dL/dp_i(x)` eine Konstante: Jeder Token drueckt Expert i gleich stark, unabhaengig davon, wie
  sicher der Router gerade ist. Und diese Konstante ist genau die Tokenzahl: g_1/g_3 = 5 wie 5 zu
  1 Tokens. Das ist `more frequent use = stronger downweighting` als Zahl.
- **Pointe 2 - die Blindstelle wird konstruktiv aufgehoben.** Ueber P_i stehen die Verhaeltnisse
  wie die Tokenzahlen (5), ueber f_i stuenden sie wie die Wahrscheinlichkeiten (2). Das Beispiel
  ist so gewaehlt, dass f_i und P_i in **keinem** Slot zusammenfallen - sonst waere der
  Gegenvergleich in diesem Slot textgleich mit dem Original und der Tausch unsichtbar.
- **Pointe 3 - der Massstab ist nicht der Schnitt.** Auf den Logits zaehlt `p_j*(g_j - g_mittel)`,
  und g_mittel ist das wahrscheinlichkeitsgewichtete Mittel, nicht T/E. Expert 2 liegt mit 3
  Tokens ueber dem Schnitt 2,5 und wird **trotzdem hochgezogen**, weil 0,0012 unter 0,00132 liegt.
  `ueber dem Schnitt, also wird heruntergedrueckt` ist falsch. Nebenbei faellt die Identitaet
  `g_mittel = L_bal/T` ab, allgemein geprueft und nicht nur an diesem Beispiel.
- **Pointe 4 - der Boden ist ein stationaerer Punkt.** Das Lab sagte bisher, der Loss sei bei
  gleichmaessigem Routing nicht null, sein Gradient koenne trotzdem Balance foerdern. Gerechnet
  ist es scharfer: Bei perfekter Balance ist L_bal = alpha **exakt** (der Boden, nach
  Cauchy-Schwarz im gekoppelten Fall f = P), und der Logit-Gradient ist **exakt null** in allen
  Koordinaten. Der Wert ueber null ist kein Mangel, sondern das Minimum.
- **Pointe 5 - der Loss kann einen kollabierten Experten nicht zurueckholen.** Fuer c_i = 0 ist
  g_i = 0: direkt belohnt der Balance-Loss einen ungenutzten Experten **nie**, er drueckt nur die
  anderen. Gehoben wird er allein ueber die Softmax-Kopplung mit `-p_j*g_mittel`, also proportional
  zu der Wahrscheinlichkeit, die er schon hat - und fuer p_j gegen null verschwindet die Hebung.
  Im Beispiel haben die Experten 3 und 4 **dieselbe** Tokenzahl und damit dasselbe g, werden aber
  um den Faktor 4 verschieden stark gehoben, genau im Verhaeltnis 0,20/0,05 ihrer heutigen
  Wahrscheinlichkeiten. Das ist die gerechnete Begruendung dafuer, warum DeepSeek v3 auf Folie 30
  zusaetzlich einen gelernten Bias je Expert braucht - der Bogen von Folie 28 ueber 30 zu 31.
- **Der Selbstcheck erzeugt Zahlen, die im Beispiel nicht stehen:** (a) T = 20 mit vier mal 5
  Tokens gibt L_bal = 0,01 = alpha und g_i = 0,0005 fuer alle vier, also Logit-Gradient null;
  (b) T = 10 mit c = [6; 4; 0; 0] gibt L_bal = 0,0168, g_mittel = 0,00168 und die Hebungen
  -0,000252 gegen -0,000084, Verhaeltnis 3 wie 0,15 zu 0,05.
- Verknuepft: Lecture 4 kuratiert die Karte (4. Formel, ans Ende), das Concept
  `moe-routing-capacity` fuehrt sie am Ende seiner geordneten Liste.
- **Guard `card balance gradient`** (90 -> 92 Bloecke in der Suite, 252 Pruefungen): 44
  Modellzusicherungen vor dem ersten gelesenen Zeichen der Karte. Darunter die Unabhaengigkeit des
  Gradienten von p (durch Variieren von P bewiesen, nicht behauptet), die Identitaet
  `g_mittel = L_bal/T` und die Nullsumme der Logit-Gradienten ueber vier zusaetzliche Faelle statt
  nur am Beispiel, die Decke ueber einen deterministischen 4.000-Faelle-Sweep, der Boden als
  stationaerer Punkt **in beiden Richtungen** (exakt null bei perfekter Balance, messbar nicht null
  am Beispiel) und die Notwendigkeit der Einschraenkung `nur fuer f = P` - ein Hedge, der falsch
  waere, wenn der Boden universell gaelte, wird also selbst geprueft. Die Blindstelle ist
  **konstruktiv** bewiesen: der Guard vertauscht f und P und zeigt, dass der Loss sich nicht
  bewegt, der Gradient aber von 5 auf 2 springt; zusaetzlich verlangt er, dass f_i und P_i in
  keinem Slot zusammenfallen, weil die Mutation dort textgleich mit dem Original waere.
  Das `0,55` wird aus `moe-balance` **gelesen**, nicht abgeschrieben.
- **Mutationstest: 331 Mutationen, 0 entkommen, 0 unerklaert inert.** 323 Faenge nachweislich aus
  dem neuen Block (Schlankfassung 0,25 s statt 80 s), eine Mutation (l04 aus `sources` entfernen)
  faengt ein aelterer Block - deshalb wurde die eigene Klausel auf die *andere* Richtung
  geschaerft (eine zusaetzliche, nicht belegte Quelle) und dadurch beweisbar scharf gestellt.
  7 Kontrollmutationen in den bewusst nicht gebundenen Feldern (`read`, `intuition`, `dims`,
  `aliases`, `title`) blieben gruen, Kontrolle vor und nach jedem Durchgang gruen.
- **Was der erste Mutationsdurchgang aufdeckte (42 Entkommene, alle geschlossen):** (1) Ein Token,
  das auf einer nackten Ziffer endet, passt auch auf eine **laengere** Zahl, die damit anfaengt -
  `= 0` passte auf `= 0,0005`, und damit entkam die Mutation, die den stationaeren Punkt aufhob.
  Jedes solche Token traegt jetzt die folgenden Woerter, und eine eigene Fixture beweist die
  Reparatur. (2) Eine Teilstring-Pruefung auf `symmetrisch` passt auf **`unsymmetrisch`**, also auf
  die exakte Negation der tragenden Aussage; jetzt mit Wortgrenze plus namentlicher Abweisung der
  Negationen. (3) `0,55` steht in `moe-balance` **zweimal**, eine blosse `includes`-Pruefung laesst
  also jede der beiden Mutationen durch - beide Fundstellen sind mit eigenem Traegersatz verankert
  und ihre Anzahl ist festgenagelt. (4) Prosa benennt Rollen per **Index** (`Nur Expert 1`,
  `auch Expert 2`, `die Experten 3 und 4`); diese Indizes werden jetzt aus dem Modell abgeleitet,
  und der Guard verlangt, dass die vier Rollen auf vier verschiedene Experten fallen. (5) Der
  Fallstrick ist von einer Menge auf eine **geordnete** Liste umgestellt, weil eine Menge weder
  einen umbenannten Experten noch zwei zwischen ihren Haelften vertauschte Verhaeltnisse sieht.
  (6) `expr` war ungebunden - das Feld, das der Leser als *die* Formel sieht.
- Kein Browsertest (geplanter Lauf, `preview_start` gesperrt). Ersatz: die Karte durch die
  app-eigenen Renderer (`formulaAccordion` ueber `activateCourseLanguage`) headless gerendert,
  beide Sprachen - alle 29 gerechneten Zahlen erreichen den Leser, Markup in zehn Tagpaaren
  balanciert, die vier Schritte der Lernsequenz in Reihenfolge, die geschlossene Karte zeigt keine
  Gleichung, und das Beispiel steht vor der allgemeinen Regel.
- Zaehler nachgezogen: README 88 Formeln, Quellkommentar der Accordion-Route (88/280/88/80/112/284).
- Cache-Bump auf **v112** (sw.js zweimal, index.html, README).
- Der Iteration Counter wurde erhoeht, da der Run ueber einen Scheduled Task startete.
- **Nebenbefund, als eigener Commit nachgezogen:** `Copy LaTeX` ist das einzige Kartenfeld, das die
  App als Text verlaesst - `copyText(f.latex)` legt es unveraendert in die Zwischenablage. Zwei
  Karten (`decode-intensity-heads` aus v133 und `zero-stage-ceiling` aus v134) schrieben im
  Dateiquelltext `\\\\frac` statt `\\frac`, die Zwischenablage bekam also `\\frac` - und in LaTeX
  ist `\\` ein Zeilenumbruch und kein Escape, der Einfuegevorgang erzeugte somit einen Umbruch und
  danach das nackte Wort `frac`. 86 Karten folgten der Konvention, zwei nicht, und nichts erzwang
  sie: dieselbe Klasse wie das ungeschuetzte `expr` aus v133. Beide Felder korrigiert, neuer Guard
  `copy latex` (93 Bloecke, 97 Pruefungen). Die Regel ist dabei **nicht** `kein \\\\ vor einem
  Buchstaben`, denn in einer Matrix ist `\\\\` genau der Zeilenumbruch - `rope` traegt ihn zu Recht.
  Der Guard erlaubt einen Umbruch nur innerhalb einer `\\begin`-Umgebung und haelt `rope` damit
  ohne namentliche Ausnahme. Vier Fixtures beweisen ihn sehend, darunter die Gegenprobe, dass der
  legitime Matrixumbruch **nicht** gemeldet wird. Eine erste Zusatzklausel (`eine Karte ohne
  LaTeX-Befehl ist kein LaTeX`) scheiterte an `advantage` mit `A(x,y)=R(x,y)-b(x)` - gueltiges
  LaTeX ohne Befehl; dort war die Zusicherung falsch und nicht die Karte, also wird der Fall
  gezaehlt und namentlich gefuehrt statt gemeldet.

## v134 - 2026-10-06 - die Stufe, die am meisten bringt, und die Grenze, an der zwei von drei enden

- Status: abgeschlossen. Branch `claude/deep-review-v134`, gebaut auf dem Kettenkopf v133
  (`69ad5bb`). Der zugewiesene Worktree stand auf v99 (`2ed21e7`); `git switch` war nicht gesperrt,
  der Kettenkopf wurde direkt ausgecheckt. Die Ahnenpruefung ueber alle Branch-Spitzen fand keinen
  verlorenen Zweig - `69ad5bb` enthaelt jede Spitze. Haupt-Checkout unberuehrt; der Codex-Worktree
  `reading-position-release` war zuletzt am 5. Oktober 21:19 angefasst, also kein aktiver Codex.
- **Fortsetzung des Folienabgleichs, jetzt Lecture 7 (60 Folien):** Der Abgleich der Lectures 3 und
  5 ist seit v131 bis v133 erledigt; offen waren 4, 7, 9, 11, 15 und 16, mit Lecture 7 voran.
  Collectives (Folien 7 bis 9), naives Data Parallel (12), die 16 Bytes je Parameter (14), die
  ZeRO-Stufen als Mechanik (16 bis 23), Pipeline-Bubble (30 bis 34), Tensor Parallel (36 bis 39)
  und die Vergleichstabelle (47) sind in der App abgedeckt - `memory-state` fuehrt die 16 Bytes,
  `pipeline-efficiency` die Bubble, `ring-allreduce` das Volumen, das Lab `shard-ledger` den
  Speicher je Rank fuer A2. **Die Luecke lag auf den Folien 25 und 27.**
- **Der Befund:** Folie 25 stellt die Frage umgekehrt zu allem, was die App rechnet. Nicht wie
  viele Bytes ein Modell braucht, sondern **wie viele Parameter in ein festes Budget passen** - vier
  Zeilen fuer 8 A100 mit je 80 GB. Sie rechnet dabei in einem Format, das die App nirgends kannte:
  reines BF16 mit Kahan-Summation, nur die Masterkopie FP32, also **12 statt 16 Bytes je
  Parameter**. `Kahan` kam im ganzen Markup kein einziges Mal vor, `12 Bytes` ebenso nicht, und
  keine der vier Zahlen der Tabelle (6,66 / 16 / 24,62 / 53,33 Milliarden) stand irgendwo. Zwei
  Folien weiter behauptet die Lecture, die Stufen 1 und 2 erlaubten keine Speicherskalierung - eine
  qualitative Aussage, deren Zahl nirgends stand.
- **Neue Formelkarte `zero-stage-ceiling`** (DE/EN, Antwortschluessel, Quellen l07 + a2):
  B_rank = b_fix + b_shard/G und N_max = M_GPU/B_rank. Bei 12 Bytes je Parameter (Gewichte 2,
  Gradienten 2, Masterkopie 4, zwei Adam-Momente je 2; Optimizerzustand also 8) und G = 8:
  ohne Sharding 12 -> 6,6667 Mrd; ZeRO-1 4 + 8/8 = 5 -> 16 Mrd; ZeRO-2 2 + 10/8 = 3,25 ->
  24,6154 Mrd; ZeRO-3 12/8 = 1,5 -> 53,3333 Mrd. Alle vier Zahlen der Folie reproduzieren exakt.
- **Pointe 1 - der Gewinn ist ungleich verteilt, und zwar gegen die Intuition der Folien 18 und
  24.** Von der ersten zur letzten Zeile ist es genau der Faktor 8, also G. Aufgeteilt: 2,4 fuer
  Stufe 1, dann nur 1,5385, dann wieder 2,1667. Die Folien nennen Stufe 1 und 2 *gratis* (beide
  2·#params) und Stufe 3 teurer (3·#params, also das Anderthalbfache) - aber die **zweite gratis
  Stufe bringt den kleinsten Gewinn, und die einzige Stufe, die Bandbreite kostet, bringt mehr als
  sie.** Die Reihenfolge der Kosten sagt die Reihenfolge des Nutzens nicht voraus.
- **Pointe 2 - gleiche Ersparnis, verschiedener Gewinn.** Stufe 1 nimmt 7 Bytes je Parameter weg;
  die Stufen 2 und 3 nehmen **beide genau 1,75** weg, weil beide einen 2-Byte-Posten ueber 8 GPUs
  verteilen und 2·7/8 = 1,75 ist. Dass daraus 1,5385 und 2,1667 werden, liegt allein daran, dass
  die Basis dazwischen kleiner wurde - der Unterschied zwischen absoluter und relativer Ersparnis,
  an exakt gleichen Zahlen.
- **Pointe 3 - Folie 27 als Rechnung statt als Faustregel.** b_fix verschwindet nicht: N_max ist in
  G monoton steigend, aber durch M_GPU/b_fix beschraenkt. ZeRO-1 laeuft gegen **20 Mrd Parameter,
  fuer immer**, ZeRO-2 gegen 40; ZeRO-3 hat keine Schranke und waechst proportional zu G. Bei G = 8
  hat ZeRO-1 davon schon 80,0 % erreicht und ZeRO-2 61,5 % - deshalb muss man weiter.
- **Der Selbstcheck erzeugt Zahlen, die im Beispiel nicht stehen:** G = 16 statt 8. Die erste Zeile
  bewegt sich **gar nicht** (ohne Sharding kommt G nicht vor, 6,6667 bleibt), ZeRO-1 geht auf
  17,7778 Mrd (nur das 1,1111-Fache), ZeRO-2 auf 30,4762 (1,2381), ZeRO-3 auf 106,6667 - genau das
  Doppelte. Doppelte Hardware verdoppelt allein ZeRO-3; das ist die Schranke, sichtbar gemacht.
- **Die Modellgrenze steht als Pruefung, nicht als Behauptung** - und sie ist diesmal eine
  Blindstelle des Beispiels selbst, in zwei Schichten. Erstens ist der Optimizerzustand 8 Bytes
  gross und G ist 8, also ist b_shard/G in der ZeRO-1-Zeile genau 1: An dieser Zeile ist nicht zu
  erkennen, welche der beiden Achten der Teiler war. Zweitens sind Gewichte und Gradienten in
  diesem Format **beide 2 Bytes** breit - vertauscht man sie, kommt fuer ZeRO-2 wieder 3,25 heraus.
  Die Behauptung, Stufe 2 shardet die Gradienten und Stufe 3 zusaetzlich die Parameter, ist an
  diesem Beispiel also **nicht pruefbar**; und das Lab `shard-ledger` rechnet in FP32, wo P = G = 4N
  ebenfalls gleich sind. Keine der beiden Flaechen kann die Reihenfolge belegen. Der Fallstrick
  schreibt das aus, und der Guard fuehrt beide Koinzidenzen als Pruefung.
- Verknuepft: Lecture 7 kuratiert die Karte (4. Formel), das Concept `ddp-zero-fsdp` fuehrt sie am
  Ende seiner Formelliste.
- Zaehler nachgezogen: README 87 Formeln, Quellkommentar der Accordion-Route (87/277/87/79/111/281).
- Cache-Bump auf **v111** (sw.js zweimal, index.html, README).
- Der Iteration Counter wurde erhoeht, da der Run ueber einen Scheduled Task startete.

## v133 - 2026-10-05 - der Faktor, den die Kopfzahl verspricht und der Batch behaelt

- Status: abgeschlossen. Branch `claude/deep-review-v133`, gebaut auf dem Kettenkopf v132
  (`6bc305b`). Der zugewiesene Worktree stand auf v99 (`2ed21e7`); `git switch` war diesmal
  nicht gesperrt, der Kettenkopf wurde direkt ausgecheckt. Die Ahnenpruefung ueber alle
  Branch-Spitzen fand keinen verlorenen Zweig - `6bc305b` enthaelt jede Spitze. Haupt-Checkout
  seit 29. Juli unberuehrt, kein Codex aktiv.
- **Fortsetzung des Folienabgleichs aus v131/v132, jetzt Lecture 3 (68 Folien):** Pre-/Post-Norm,
  RMSNorm, Bias-Terme, Aktivierungen und GLU, serielle gegen parallele Bloecke, Positions-
  Embeddings und RoPE, die Hyperparameter-Konsense (d_ff/d_model, Kopfverhaeltnis, Aspect Ratio,
  Vokabular, Dropout/Weight Decay) und die Stabilitaetstricks (z-loss, QK-Norm, Soft-Capping)
  sind abgedeckt - teils bis auf die Zahl, etwa die Parametergleichheit 3 x 768 x 2048 =
  2 x 768 x 3072 fuer SwiGLU gegen dichtes MLP. **Die Luecke lag am Ende der Lecture, Folien 59
  bis 62.**
- **Der Befund:** Lecture 3 begruendet MQA und GQA nicht mit der Cachegroesse, sondern mit der
  Arithmetic Intensity des Decodings, und schreibt sie als **zwei Summanden** - den mit der
  Sequenz wachsenden KV-Cache und die bei jedem Schritt erneut gelesenen, aber ueber den Batch
  geteilten Gewichte. Weniger KV-Heads teilen nur den ersten. Die App argumentierte die Varianten
  ausschliesslich in Bytes: `attention-variants` bezifferte den Cache in Megabyte (128 MB gegen
  32 MB) und nannte den Rest `Speicherbandbreite`. `n/d` kam im ganzen Markup nicht vor.
- **Neue Formelkarte `decode-intensity-heads`** (DE/EN, Antwortschluessel, Quellen l03 + l10):
  AI(H_kv) = (n·H_kv/(d·h) + 1/b)^-1 < b. Beispiel bei d = 2.048, h = 32 (d_head = 64),
  n = 4.096, b = 5: Grundbaustein n/(d·h) = 0,0625, Gewichtsterm 1/b = 0,2. MHA (H_kv = 32)
  2 + 0,2 = 2,2 -> AI = 0,4545 (die 2 ist genau das n/d der Folie 61); GQA (H_kv = 4, Gruppen
  von 8) 0,25 + 0,2 = 0,45 -> AI = 2,2222; MQA 0,0625 + 0,2 = 0,2625 -> AI = 3,8095.
- **Pointe:** Der versprochene Faktor kommt nicht an, und zwar nicht knapp. MHA -> GQA liefert
  4,8889 statt der Gruppengroesse 8, GQA -> MQA nur noch 1,7143 statt 4, insgesamt **8,381 statt
  32**. Der Grund ist, dass MQA den ersten Summanden durch h teilt, nicht die Summe: Der
  Gewichtsterm deckelt den gesamten Gewinn auf b·n/d + 1 = **11**. Die 32 war nie zu haben, die
  11 schon, und MQA holt davon 76,19 %. Gleich gross sind die beiden Kosten bei
  H_kv = d·h/(n·b) = 3,2 - zwischen den erreichbaren Teilern 2 und 4, weshalb GQA mit H_kv = 4
  schon knapp hinter dem Knick liegt und der letzte Schritt so wenig bringt.
- **Der Selbstcheck erzeugt Zahlen, die im Beispiel nicht stehen:** Batch auf b = 10 verdoppelt,
  MHA bewegt sich um 4,76 % (0,4545 -> 0,4762), MQA springt von 3,8095 auf 6,1538 und der Faktor
  von 8,381 auf 12,923, der Deckel von 11 auf 21. Batching und MQA sind also Ergaenzungen und
  keine Alternativen - der Batch verkleinert genau den Summanden, der MQAs Gewinn deckelt.
- Verknuepft: Lecture 3 kuratiert die Karte (10. Formel), `attention-variants` fuehrt sie am Ende
  seiner Formelliste (erste Karte bleibt `kv-cache`).
- Zaehler nachgezogen: README 86 Formeln, Quellkommentar der Accordion-Route (86/274/86/78/110/278).
- **Guard `card decode intensity`** (88 -> 89, 186 Pruefungen): 22 Modellzusicherungen vor dem
  ersten gelesenen Zeichen - bei H_kv = h ist der Cache-Term genau n/d; der Cache-Term ist ein
  reiner Faktor in H_kv und der Gewichtsterm von H_kv unabhaengig, beides paarweise in beide
  Richtungen; jeder gelieferte Faktor liegt echt unter dem versprochenen und echt ueber 1; der
  Deckel b·n/d + 1 liegt echt unter h (das ist die Pointe und wird als Ungleichung gefuehrt, nicht
  als Satz); der Umschlagpunkt 3,2 ist nachweislich keine ganze Zahl und faellt zwischen zwei
  Teiler von h; und keine zwei Groessen tragen denselben Wert ausser den drei Koinzidenzen, die
  die Karte selbst ausschreibt. Dazu Beispiel, Antwortschluessel, Fallstrick und Selbstcheck
  tokenweise in Reihenfolge in beiden Sprachen, die gruppierten Tausender als gezaehlte Folge,
  vier eingebaute Fixtures und zwei Kontrollen.
- **Die Modellgrenze steht als Pruefung, nicht als Behauptung:** Der Fallstrick sagt, dass die
  Lecture-10-Karte `attention-arithmetic-intensity` (AI_attn = S·T_q/(S+T_q)) H_kv gar nicht
  enthaelt und MQA deshalb prinzipiell nicht sehen kann. Der Guard liest das aus *jener* Karte
  (expr, latex, read, dims, vars, beide Sprachen) statt es hier abzuschreiben; eine Mutation, die
  H_kv in ihr englisches `read` schreibt, wird gefangen.
- **Mutationstest:** 68 Mutationen, **0 entkommen, 0 inert**, jeder Fang nachweislich aus dem
  neuen Block (Schlankfassung Setup + neuer Block, 0,26 s statt 92 s), 4 Kontrollmutationen in
  den bewusst nicht gebundenen Feldern (read, dims, intuition, aliases) blieben gruen, Kontrolle
  vor und nach jedem Durchgang gruen. Zwei eigene Mutationen waren zunaechst falsch gebaut (ein
  Anker traf das `check`-Feld statt `sources`, ein zweiter existierte nicht) - beide praezisiert
  und danach gefangen, keine Guard-Luecke.
- Zwei eigene Messinstrumente waren zuerst falsch, nicht der Code: Die Modellzusicherungen
  verglichen `2 + 0,2` exakt und scheiterten an der eigenen Binaerrundung (jetzt 1e-12 relativ,
  acht Groessenordnungen enger als der kleinste Unterschied der Karte, 0,25 gegen 0,2). Und die
  Tausender-Folge von v132 ist separator-blind: Ihr Muster liest das deutsche `0,0625` als
  gruppierte Zahl `0,062` mit einer uebrigen 5. Die Pruefung ist jetzt lokalebewusst - je Sprache
  nur deren Gruppentrenner, und eine Fundstelle am Dezimaltrenner wird abgewiesen.
- **Kein Browsertest** (geplanter Lauf). Ersatz: die Karte durch `formulaLearningSequence`,
  `formulaPrimerMarkup`, `formulaNotationMarkup`, `answerDisclosure` und `selfCheckMarkup` der App
  selbst headless gerendert, in beiden Sprachen, 7.792 und 7.380 Zeichen, alle 13 Tagarten
  ausbalanciert, 4 Primer-Begriffe, aufklappbare Musterloesung vorhanden, alle fuenf gerechneten
  Zahlen erreichen den Leser, kein `undefined`, kein NaN, kein uninterpoliertes Template. Die
  volle Suite rendert die Karte zusaetzlich in `accordion route` (274 Instanzen) und prueft sie in
  `formula field fallthrough`, `card numerals`, `card comma lists`.
- Cache-Bump auf **v110** (sw.js zweimal, index.html, README).
- **Nebenbefund, beim Pruefen der eigenen Schreibweise gefunden: `cascade-yield` rendert seit
  immer verstuemmelt.** `formulaMarkup` ist `String(f.expr).replace(/\u00a0/g," ")` - ohne
  Escaping - und wird in `<div class="formula-display">` interpoliert. Vier Karten schreiben
  deshalb `&lt;` in `expr` (autoregressive, perplexity, triton-grid-mask, sft-loss); diese
  Konvention ist tragend, aber nichts erzwang sie. `cascade-yield` trug im Index seines dritten
  Teils ein nacktes `<i`, und `<` vor einem Buchstaben oeffnet ein Tag: Ein echter HTML-Parser
  (Pythons `html.parser` gegen den tatsaechlichen Wrapper) nimmt `<i} y_j) · (1 − yᵢ)</div` als
  ein einziges Bogus-Element - der Leser sah die Gleichung bei `(∏_{j` abbrechen, und das
  `</div>` wurde mitgeschluckt, sodass das Element nie schloss. Ein Zeichen geaendert.
- **Neuer Guard `expr markup safety`** (89 -> 90, 90 Pruefungen): kein `expr` darf in einer der
  beiden Sprachen ein nacktes `<` oder `>` tragen - die Klasse, nicht der Einzelfall. Damit die
  Regel nicht ueber einer leeren Menge wacht, verlangt sie zusaetzlich, dass die fuenf Karten mit
  echtem Vergleich ihn weiter als Entity schreiben, und sie traegt eine eingebaute Fixture, die
  `cascade-yield`s nacktes `<` zuruecksetzt und gefangen werden muss. Mutationstest: 5 Mutationen
  (nacktes `<` in cascade-yield, perplexity und triton-grid-mask, ein nacktes `>` in der neuen
  Karte, Entity in sft-loss entfernt), alle 5 gefangen, 0 entkommen, Kontrolle gruen.
- Der Iteration Counter wurde erhoeht, da der Run ueber einen Scheduled Task startete.

## v132 - 2026-10-05 - der zweite Faktor, den Folie 37 nennt und Folie 38 nicht zaehlt

- Status: abgeschlossen. Branch `claude/deep-review-v132`, gebaut auf dem Kettenkopf v131
  (`69a9f94`). Der zugewiesene Worktree stand auf v99 (`2ed21e7`); die Ahnenpruefung ueber alle
  Branch-Spitzen fand keinen verlorenen Zweig. Haupt-Checkout seit 29. Juli unberuehrt, kein
  Codex aktiv. Weil `git switch`/`git reset` in diesem Worktree gesperrt waren, wurde der
  Kettenkopf additiv per `git worktree add` ausgecheckt - der zugewiesene Worktree blieb unberuehrt.
- **Hebel 1 aus v131 geschlossen:** Lecture 5s Folien 33-38 (Memory Coalescing, DRAM-Bursts,
  Tiling-Rechnung) waren in der App rein qualitativ. "Burst" kam im ganzen Markup kein einziges
  Mal vor, "koalesziert" zweimal und nie mit einer Zahl, und die Tiling-Rechnung der Folie 38
  (ohne Tiling wird jedes Eingabeelement N-mal gelesen, mit Tiling N/T-mal, also Faktor T) stand
  nirgends. Folie 37 nennt beide Vorteile des Tilings in einem Atemzug, Folie 38 beziffert nur
  den ersten - die App hatte dieselbe Asymmetrie.
- **Neue Formelkarte `global-memory-traffic`** (DE/EN, Antwortschluessel, Quelle l05):
  q = N/T, α = n_burst · B/(32 · b), Q = 2 · N³/T · b · α. Beispiel bei N = 1024, T = 64, FP32
  (b = 4 Bytes) und 32-Byte-Bursts: Tiling senkt die Lesungen von 2.147.483.648 (8 GiB) auf
  33.554.432 (128 MiB), Faktor 64; Coalescing senkt die gelieferten Bytes je Warp-Zugriff um
  α = 8 (32 Bursts a 32 Bytes fuer 128 nuetzliche, Effizienz 12,5 %). **Pointe:** Die Faktoren
  sind unabhaengig und multiplizieren sich. Der gekachelte, aber quer lesende Kernel holt 1 GiB,
  der naive, aber koaleszierte 8 GiB - nur Faktor 8 Unterschied, von 64 uebrig. Schlechtester zu
  bestem Fall 64 GiB zu 128 MiB = 512 = 64 · 8.
- **Die Koinzidenz, um die das Beispiel herumgebaut ist:** α ist bei Schrittweiten ab einer
  Burstlaenge nicht die Warpbreite, sondern B/b - die Zahl der Elemente je Burst. Bei den
  ueblichen 128-Byte-Bursts und FP32 ist B/b = 32 und faellt mit den 32 Lanes zusammen, woher die
  Faustregel "ein unkoaleszierter Zugriff kostet das 32-Fache" stammt. Das Beispiel rechnet
  deshalb bei 32-Byte-Bursts (α = 8), und der Selbstcheck erzeugt die 32 erst und benennt ihren
  anderen Grund. Die verbleibende Zahlenkollision (32 Lanes, 32 Bytes je Burst) schreibt das
  Beispiel im ersten Satz selbst aus, weil kein Guard sie sehen kann: "32 Bursts liefern 32 · 32"
  ist die eigene Vertauschung.
- Verknuepft: Lecture 5 kuratiert die Karte (5. Formel), `fusion-tiling` fuehrt sie am Ende seiner
  Formelliste (erste Karte bleibt `arithmetic-intensity`).
- Zaehler nachgezogen: README 85 Formeln, Quellkommentar der Accordion-Route (85/271/77/109/276).
- **Guard `card memory traffic`** (87 -> 88, 131 Pruefungen): 16 Modellzusicherungen vor dem
  ersten gelesenen Zeichen - Tiling bewegt genau die Lesezahl, α genau die Bytes je Lesung, beide
  als reine Faktoren in beide Richtungen; α = B/b statt Warpbreite, in beide Richtungen geprueft
  (beim Beispielburst verschieden, bei 128 Byte gleich); und eine paarweise Pruefung, dass keine
  zwei der Groessen T, α, W, b, N denselben Wert tragen - ausser der einen Koinzidenz, die das
  Beispiel ausschreibt und die der Guard deshalb ausdruecklich verlangt. Dazu Beispiel,
  Antwortschluessel und Selbstcheck tokenweise in Reihenfolge in beiden Sprachen, die
  gruppierten Tausender als gezaehlte Folge, und die Fallstrick-Zahlen. Drei eingebaute Fixtures
  (α als Warpbreite, fehlende Verstaerkung, vertauschte Byte-Summen) und zwei Kontrollen.
- **Mutationstest:** 41 Mutationen, **0 entkommen, 0 inert**, jeder Fang mit gemessenem Grund und
  nachweislich aus dem neuen Block (Schlankfassung Setup + neuer Block, 0,25 s statt 86 s).
  5 Kontrollmutationen blieben gruen, Kontrolle vor und nach jedem Durchgang gruen. Ein erster
  Durchgang liess eine Mutation entkommen (der englische Selbstcheck durfte "obwohl ein Warp
  32 Lanes hat" verlieren, weil die Pruefung nur auf die nackte "32" sah, die der Fragesatz
  selbst noch traegt); die Pruefung wurde auf eine geordnete Tokenliste beider Haelften
  verschaerft, danach gefangen.
- **Kein Browsertest** (geplanter Lauf); die volle Suite rendert die Karte in `accordion route`,
  `formula field fallthrough`, `card numerals`, `card comma lists` - alle gruen, 88 Bloecke,
  Exitcode 0.
- Cache-Bump auf **v109** (sw.js zweimal, index.html, README).
- PRD: Die P1-Luecke "Coalescing" ist geschlossen; offen bleiben dort Tensor Cores.
- **Nebenbefund, beim Nachpruefen der eigenen Aenderung gefunden: der Guard `cache version` war
  seit v90 halb blind.** Seine Monotonie-Schranke liest die hoechste je in `activity.md` genannte
  Cacheversion, mit einem Muster, das auf ein nacktes `v` ankert. Seit v90 setzt jeder Eintrag die
  Version fett, also fand das Muster seit zwanzig Versionen nur noch v89 - und der Guard meldete
  das sogar in seiner eigenen Erfolgszeile ("never below the v89"), ohne dass jemand hinsah.
  Gegenprobe gegen den unveraenderten Guard: ein Ruecksetzen von v109 auf **v90** (sw.js zweimal,
  index.html, README konsistent) lief **gruen** durch. Muster um optionale Sternchen erweitert;
  zusaetzlich faellt der Guard jetzt aus, wenn die Schranke nicht bis zur aktuellen sw.js-Version
  reicht - ein Muster, das seine eigene Quelle nicht mehr liest, soll laut scheitern statt ein
  kleineres Maximum zurueckzugeben. Mutationstest: beide Faelle gefangen, zwei Kontrollen gruen.
- Der Iteration Counter wurde erhoeht, da der Run ueber einen Scheduled Task startete.

## v131 - 2026-10-04 - das Matrix-Raetsel, in dem zwei Verluste zusammenfallen

- Status: abgeschlossen. Branch `claude/deep-review-v131`, gebaut auf dem Kettenkopf v130
  (`f92f60e`) per `git switch -c`. Der zugewiesene Worktree stand auf v99 (`2ed21e7`); die
  Ahnenpruefung ueber alle Branch-Spitzen fand keinen verlorenen Zweig, `git status` der
  juengsten Deep-Review-Worktrees nichts Neues zu bergen. Haupt-Checkout seit 29. Juli unberuehrt.
- **Statt Hebel 1 (weiterer Guard-Ausbau) ein Inhaltsabgleich gegen die PRD-Luecke "GPU ...
  Coalescing und Wave Quantization":** Lecture 5 (52 Folien) seitenweise gegen den l05-Guide
  gehalten. Low Precision, Fusion, Recomputation, Tiling und FlashAttention sind abgedeckt; das
  "Matrix-Raetsel" (Folien 41-44), mit dem die Lecture ihren Teil 2 abschliesst, stand nur als
  Begriff in einer Termliste - keine Karte rechnete es.
- **Neue Formelkarte `tile-wave-quantization`** (DE/EN, Antwortschluessel, Quelle l05): n_tile =
  ⌈M/T_M⌉·⌈N/T_N⌉, n_wave = ⌈n_tile/S⌉, U = Tile-Fuellgrad · Wellen-Fuellgrad. Beispiel mit den
  Zahlen der Lecture (A100, 108 SMs, Tiles 256×128): 1792 -> 98 Tiles, eine Welle, U = 0,9074;
  1793 -> 120 Tiles, zwei Wellen, U = 0,4542 bei nur 0,17 % mehr Arbeit. Weil im 1793-Fall
  Rand-Tiles und leere zweite Welle zusammenfallen, zerlegt das Beispiel U in beide Faktoren
  (0,8176 · 0,5556): der groessere Verlust ist die Welle. Selbstcheck: Auffuellen auf 2048 heilt
  die Tile-, nicht die Wave-Quantization (U = 0,5926), und 1792 ist die groesste quadratische
  Groesse mit einer Welle - die Kante der Lecture ist die Wellenkante selbst.
- Verknuepft: Lecture 5 kuratiert die Karte (4. Formel), `fusion-tiling` fuehrt sie am Ende
  seiner Formelliste (erste Karte bleibt `arithmetic-intensity`).
- Zaehler nachgezogen: README 84 Formeln, Quellkommentar der Accordion-Route (84/268/76/108/273).
- **Guard `card wave quantization`** (86 -> 87, 82 Pruefungen): alle Zahlen aus dem Tile-Modell
  nachgerechnet, in Reihenfolge, beide Sprachen, jede vierstellige Dezimalzahl gezaehlt; die
  Behauptungen "groesste Ein-Wellen-Groesse = 1792", "Welle ist der groessere Verlust", "rund
  halb so viel" am Modell bewiesen; Verknuepfung und Reihenfolge gehalten; zwei eingebaute
  Fixtures (floor statt ceil, Wellen-Fuellgrad mit falscher Tilezahl) und eine Kontrolle.
- **Mutationstest:** 26 Mutationen, **0 entkommen, 0 inert**, jeder Fang nachweislich vom neuen
  Block; zwei gruene Kontrollmutationen, Kontrolle vor und nach gruen. Eine erste Kontrolle
  (Groessenlabel "M = N = 1794" bei gerechneten 1793) blieb gruen und wurde zur Pruefung gemacht.
- **Kein Browsertest** (geplanter Lauf); die volle Suite rendert die Karte in `accordion route`,
  `formula field fallthrough`, `card numerals`, `card comma lists` - alle gruen.
- Cache-Bump auf **v108** (sw.js zweimal, index.html, README).
- Der Iteration Counter wurde erhoeht, da der Run ueber einen Scheduled Task startete.

## v130 - 2026-10-03 - der Startwert, an dem p und 1−p gleich sind

- Status: abgeschlossen. Branch `claude/deep-review-v130`, gebaut auf dem Kettenkopf v129
  (`77524a2`) per `git switch -c`. Der zugewiesene Worktree stand auf v99 (`2ed21e7`); die
  Ahnenpruefung ueber alle Branch-Spitzen fand keinen verlorenen Zweig, `git status` der
  juengsten Deep-Review-Worktrees nichts zu bergen. Haupt-Checkout seit 29. Juli unberuehrt.
- **Hebel 1 aus v129 (Leerlauf- und Gleiche-Faktoren-Sweep auf die Lab-Startwerte):** alle 64 Labs
  headless gerendert und die Startwerte jedes Reglers inventarisiert. Ein echter Fund:
  `baseline-variance` (A5 `baseline_calcs`, 5 Punkte) startete bei p = 0,5. Das Handout legt kein
  p fest, und p = 0,5 ist der Symmetriepunkt: wegen Var₁ = p(1−p)(1−p−b)² fielen die fuenf
  Baselines auf zwei Varianzen (b = p, 1−p, 0,5 auf null; b = 0 und b = 1 gleich), die Kernaussage
  "das Minimum liegt bei 1−p, nicht beim Mittel" war im ersten Bild unsichtbar, und Teil (a)
  p(1−p)³ war von seinem Tausch p³(1−p) nicht zu unterscheiden. Neu: Start bei p = 0,1, dem
  einzigen Leiterwert, an dem alle fuenf Baselines verschieden sind und b = p noch hilft
  (Fallback in `bvSelection` mitgezogen).
- **Falscher Satz im `observe`-Text (DE und EN):** "bei p = 0,9 ist das Populationsmittel die
  schlechteste der fuenf Wahlen" - b = 1 ist schlechter (0,018225 gegen 0,0144 bei n = 4).
  Neu formuliert, dazu der p = 0,5-Vergleich als ausdruecklicher Schritt.
- Geprueft und bewusst belassen: die Testfall-Labs, die absichtlich im blinden Fall starten
  (rope-rotation, norm-and-ffn, microbatch-denominator, offpolicy-clip); natuerliche Bezugszustaende
  (attention τ = 1, moe-routing c = 1); `lsh-bands` b = r = 10 (Lecture-14-Einstellung, der Tausch
  b = 2/r = 50 gegen b = 50/r = 2 steht im Kurzcheck); `distributed-runtime` d = 2 (bei d = 2 sind
  algbw und busbw gleich, aber Modus B und `desc` zitieren die 2-GPU-Konfiguration des Handouts,
  und die Rankzahl-Tabelle zeigt den Ringfaktor auf demselben Bildschirm).
- **Guard `lab start values`** (85 -> 86, 34 Pruefungen): Startindex aus dem Markup gelesen, alle
  fuenf Varianzen paarweise verschieden, Tausch sichtbar, b = p hilft, Fallback gleich Markup;
  die Behauptungen des `observe`-Textes aus den Lab-Funktionen gerechnet und in Reihenfolge in
  beiden Sprachen verlangt. Fixtures: p = 0,5 und der alte Satz muessen gefangen werden,
  Kontrollen p = 0,25 und p = 0,9 ebenso.
- **Mutationstest:** 25 Mutationen, **0 entkommen, 0 inert**, jeder Fang aus dem neuen Block,
  Kontrolle gruen (Schlankfassung 0,36 s). Volle Suite gruen.
- **Kein Browsertest** (geplanter Lauf); der `lab render sweep` rendert den neuen Startzustand in
  beiden Sprachen.
- Cache-Bump auf **v107** (sw.js zweimal, index.html, README).
- Der Iteration Counter wurde erhoeht, da der Run ueber einen Scheduled Task startete.

## v129 - 2026-10-02 - Exponenten und Fehler, die sich nicht unterscheiden liessen

- Status: abgeschlossen. Branch `claude/deep-review-v129`, gebaut auf dem Kettenkopf v128
  (`f25b99e`) per `git switch -c`. Der zugewiesene Worktree stand auf v99 (`2ed21e7`); die
  Ahnenpruefung ueber alle Branch-Spitzen fand keinen verlorenen Zweig, `git status` der
  juengsten Deep-Review-Worktrees nichts Neues zu bergen.
- **Hebel 1 aus v128:** `mup-transfer` gegen Lecture 11 geprueft - die Rollentabelle (Readout
  var 1/M², lr 1/M) stimmt mit der Folie "SP Unembedding 1/M (SP) vs 1/M^2 (muP)" ueberein; die
  Vorlesung rechnet kein Zahlenbeispiel vor, die Karte bleibt unveraendert.
  `compute-optimal-predictions` rechnete auf normiertem C=4 mit a=b=γ=0,5 - jeder Exponent gab
  dasselbe √4, und die Pitfall-Probe a+b≈1 (braucht C≈6ND) war auf normiertem C nicht anwendbar.
  Neu: erfundener Fit auf echten FLOPs, verankert an A3s kleinstem Budget 6·10¹⁸ mit D₀ aus
  C=6ND, a=0,6, b=0,4, γ=0,2, Ziel C=6·10²² (N_opt≈2,51·10¹⁰, D_opt≈3,98·10¹¹, L_opt≈1,890).
  Neu im Text: vertauschte Exponenten bestehen dieselbe Probe a+b=1 und sagen ein 6,31-mal
  kleineres Modell voraus.
- **Hebel 2 aus v128 (Sweep "gleich grosse Faktoren" ueber alle Karten):** vier echte Funde:
  `precision-recall` (FP=FN=2, also Precision=Recall - die Karte konnte ihre eigene Pruefrage
  "welcher Fehler ist riskanter?" nicht zeigen; neu FP=4: 0,667 gegen 0,8), `logit-soft-cap`
  (c=z=2; neu z=3: 1,810, vertauscht 1,748, dazu z=0,2 fuer |z|≪c), `grpo-variants` (b=c=0,5,
  dadurch auch A=1 als Leerlauf; neu b=0,2, c=0,4: A=2, vertauscht 3), `accuracy-se` (Acc=0,5,
  wo Acc·Acc=Acc·(1−Acc); neu Acc=0,8: SE=0,04 gegen falsch 0,08). Die uebrigen Treffer des
  Sweeps sind Ergebnis=Eingabe-Zufaelle oder Lecture-Konfigurationen (Llama 2 13B: L=H_q=40).
- **Zwei Guard-Bloecke** (83 -> 85): `card distinct exponents` und `card equal factors`, jeweils
  alle Schritte nachgerechnet und in Reihenfolge in beiden Sprachen verlangt, Ungleichheit der
  Eingaben und Sichtbarkeit des Tauschs als berechnete Zusicherung, Fixtures der alten Beispiele
  muessen gefangen werden.
- **Mutationstest:** 19 + 24 Mutationen, **0 entkommen, 0 inert**, Kontrolle vor und nach gruen
  (Schlankfassung). Volle Suite gruen.
- **Kein Browsertest** (geplanter Lauf).
- Cache-Bump auf **v106** (sw.js zweimal, index.html, README).
- Der Iteration Counter wurde erhoeht, da der Run ueber einen Scheduled Task startete.

## v128 - 2026-10-01 - fuenf Zweien, die das Beispiel nicht unterscheiden konnte

- Status: abgeschlossen. Branch `claude/deep-review-v128`, gebaut auf dem Kettenkopf v127
  (`47302e6`) per `git switch -c`. Der zugewiesene Worktree stand auf v99 (`2ed21e7`); die
  Ahnenpruefung ueber alle Branch-Spitzen fand keinen verlorenen Zweig, `git status` der
  juengsten Deep-Review-Worktrees nichts Neues zu bergen.
- **Hebel 1 aus v127 (Karten gegen Rechnungen der Vorlesung), zwei Karten:**
  - `kv-cache` rechnete ein Toy, in dem fuenf der sieben Faktoren 2 waren (K/V-Faktor, L, H_kv,
    d_head, b_KV): kein Faktor war vom anderen zu unterscheiden, und H_q - genau die Groesse, vor
    der die Pitfall warnt - kam nicht vor. Neu nach Lecture 10 (`compute_transformer_stats`,
    Llama 2 13B): 838.860.800 Bytes≈0,839 GB je Sequenz ohne GQA, 53,69 GB bei B=64 (mehr als die
    26,03 GB Gewichte), mit H_kv=8 0,168 GB bzw. 10,74 GB, Faktor H_q/H_kv=5. Die beiden Zweien
    der Formel werden ausdruecklich auseinandergehalten (K+V gegen Bytes; in fp32 wird nur die
    zweite zu 4).
  - `inference-params-gqa` rechnete ebenfalls ein Toy. Neu Lecture 10s `num_params` fuer
    Llama 2 13B: Vokabularteil 327.680.000 (c_tie=2, kein Tying), pro Layer 317.194.240,
    P=13.015.449.600; mit GQA H_kv=8 nur der KV-Term kleiner, P=11.337.728.000. Dazu die Pitfall
    am Beispiel: 12LD² liegt ohne GQA nur 0,8 % unter den Layerparametern (F≈8/3·D), mit GQA 14 %
    zu hoch.
- **Guard `card lecture kv`** (Suite 82 -> 83): Konfiguration aus dem Trace (Zeilen 238, 245,
  262-263), jede Zahl nachgerechnet und in Reihenfolge in beiden Sprachen verlangt, die
  Vergleiche (Cache ueber Gewichten, Faktor 5, KV-Term = Q+O ohne GQA, 12LD²-Abweichungen)
  gerechnet statt gelesen, Fixtures mit beiden alten Toys muessen gefangen werden.
- **Mutationstest:** 32 Mutationen (Schlankfassung), **0 entkommen, 0 inert**, Kontrolle vor und
  nach gruen. Volle Suite gruen.
- **Kein Browsertest** (geplanter Lauf); die volle Suite rendert beide Karten.
- Cache-Bump auf **v105** (sw.js zweimal, index.html, README).
- Der Iteration Counter wurde erhoeht, da der Run ueber einen Scheduled Task startete.

## v127 - 2026-09-30 - die Stufe, die zugleich die mildeste und die letzte war

- Status: abgeschlossen. Branch `claude/deep-review-v127`, gebaut auf dem Kettenkopf v126
  (`aa77e25`) per `git switch -c`. Der zugewiesene Worktree stand auf v99 (`2ed21e7`); die
  Ahnenpruefung ueber alle Branch-Spitzen fand keinen verlorenen Zweig. `git status` der
  Worktrees: `xenodochial-jones-725f8d` (in v126 geborgen) und `frosty-swirles-966e50`
  (uncommittetes `stability-edge` vom 17.08., laengst als v76 in der Kette) - nichts zu bergen.
- **Hebel 1 (Beispiele an Handout-/Vorlesungstabellen), zwei Karten:**
  - **`cascade-yield` (A4 `filter_data`):** der Schlusssatz behauptete, die 0,90-Stufe trage
    "keineswegs die mildeste Regel" - sie ist die mildeste, und der Guard `corpus arithmetic`
    pruefte seit v118 genau das Gegenteil der Prosa, ohne die Prosa zu lesen. Tiefer: in der
    Beispielreihenfolge ist die mildeste Regel zugleich die letzte, also kann das Beispiel nicht
    zeigen, ob ihre 3,06 % von Milde oder von Position kommen - obwohl Pitfall, Check und
    Antwort genau die Reihenfolgeabhaengigkeit lehren. Neu Schritt (4): dieselben Quoten, die
    mildeste zuerst - 12,76 %, 45,92 %, 34,44 %, 6,89 %; die mildeste Regel steigt mehr als
    vierfach und rechnet sich fast doppelt so viel zu wie die strengere 0,80-Regel.
  - **`decode-bandwidth` (Lecture 10):** rechnete ein erfundenes Modell (P=2,5 Mrd., M_KV fest
    0,38 GB, B=16), waehrend Lecture 10 (`throughput_and_latency`, `reduce_kv_cache_size`) dieselbe
    Grenze fuer Llama 2 13B auf einer H100 rechnet - davon stand nichts in der App. Neu: die
    Vorlesungskonfiguration, P=13.015.449.600 (26,03 GB), 0,839 GB Cache je Sequenz; B=1: 8,02 ms,
    125 Tok/s; B=64: 79,72 GB, 2.689 Tok/s (21,6x Durchsatz fuer knapp 3x Latenz); B=256: 240,78 GB,
    passt nicht in 80 GB; mit GQA H_kv=8: 65,63 GB, passt, 13.068 Tok/s. Der fixe M_KV hatte genau
    das versteckt, was die Vorlesung zeigt: der Cache waechst mit B, die Gewichte nicht.
- **Guards:** `corpus arithmetic` erweitert (Schritt 4 nachgerechnet, Positionsbehauptung muss an
  der alten Reihenfolge scheitern und an der neuen halten, Anteile als Liste, der Mildeste-und-
  Letzte-Satz mit dem v126-Satz als Fixture); neuer Block **`card lecture decode`** (Suite 81 -> 82):
  Konfiguration aus dem Trace (Z. 262-263), alle Zahlen nachgerechnet und in Reihenfolge mit
  Fundstellenzahl 1 in beiden Sprachen, drei Speicherurteile gegen 80 GB gerechnet, Fixture: das
  v126-Beispiel muss gefangen werden.
- **Mutationstest:** Kaskade 11 Mutationen (5 Zahlen symmetrisch, 4 Prosa EN, 2 Prosa nur DE),
  decode 10 Mutationen - **21/21 vom jeweils neuen Code gefangen, 0 inert**, drei Kontrollen gruen.
  Erste Runde einsprachig: alle fing `content numerals` zuerst, das belegt den neuen Block nicht -
  deshalb symmetrisch wiederholt.
- **Kein Browsertest** (geplanter Lauf). Volle Suite gruen, rendert beide Karten in
  `accordion route`, `card numerals`, `card comma lists`.
- Cache-Bump auf **v104** (sw.js zweimal, index.html, README).
- Der Iteration Counter wurde erhoeht, da der Run ueber einen Scheduled Task startete.

## v126 - 2026-09-29 - der Normierer, der ueber Dokumente summiert, nicht ueber Typen

- Status: abgeschlossen. Branch `claude/deep-review-v126b`, gebaut auf dem Kettenkopf v125
  (`440b23b`) per `git switch -c`. Der zugewiesene Worktree stand auf v99 (`2ed21e7`); die
  Ahnenpruefung ueber alle Branch-Spitzen fand keinen verlorenen Zweig.
- **Geborgene Arbeit:** Der geplante Lauf vom 28.09. (Worktree `xenodochial-jones-725f8d`, Branch
  `claude/deep-review-v126`) hatte die Korrektur der DSIR-Karte geschrieben, aber nie committet -
  kein Guard, kein Eintrag hier. Seit dem 28.09. 11:16 unveraendert, also keine aktive Session;
  der Diff wurde hierher uebernommen, geprueft und abgesichert. Der dortige Worktree bleibt
  unangetastet (uncommitted, jetzt redundant).
- **Hebel aus v125 geschlossen:** `importance-resampling` (Lecture 14, DSIR) rechnete nur w_A=0,5
  und w_B=2 und schloss "B hat vierfaches Ratio". Die zweite Haelfte der eigenen Gleichung, der
  Normierer w̃ᵢ=w(xᵢ)/Σⱼw(xⱼ), lief leer - und genau sie entscheidet, was die Auswahl enthaelt.
  Ueber einen nach p_R gezogenen Pool bekommt jeder Typ den Anteil p_R·w=p_T: ein einzelnes
  B-Dokument wird viermal so oft gezogen wie ein A-Dokument, die Auswahl enthaelt aber **mehr A
  als B**. Die l14-Quizantwort sagte "B wird deshalb haeufiger resampled" - richtig je Dokument,
  falsch fuer die Auswahl. Neu: Pool aus 10 Dokumenten (6×A, 1×B, 3×C), Σ=3+2+5=10, w̃ je
  Dokument 0,05/0,2/≈0,167, Typanteile 0,30/0,20/0,50 = p_T. Check, Antwort und l14-Antwort
  tragen beide Haelften; ".30/.60" ohne fuehrende Null ist weg.
- **Guard `card importance resampling`** (Suite 80 -> 81): p_T, p_R und Poolgroesse aus beiden
  Sprachen gelesen, Pool, Gewichte, Normierer und Typanteile nachgerechnet und als Schritte in
  Reihenfolge mit Fundstellenzahl 1 verlangt; die Lektion am Beispiel bewiesen (w_B>w_A bei
  p_T(A)>p_T(B), Typanteil = p_T, mehr A als B); Antworten und l14-Antwort verankert. Eingebaute
  Fixture: das v125-Beispiel muss in beiden Sprachen gefangen werden.
- **Mutationstest** (Schlankfassung): 16 Mutationen, **0 entkommen, 0 inert**, Kontrolle vor und
  nach gruen. Volle Suite gruen.
- **Kein Browsertest** (geplanter Lauf).
- Cache-Bump auf **v103** (sw.js zweimal, index.html, README).
- Der Iteration Counter wurde erhoeht, da der Run ueber einen Scheduled Task startete.

## 2026-10-05 - Geraeteuebergreifender Lesestand (manueller Run)

- Status: lokal implementiert und verifiziert; Veroeffentlichung am 2026-10-06 vom Benutzer autorisiert. Fuer den Release wurde die Aenderung auf den neueren GitHub-Stand `2ed21e7` uebertragen; bestehende neuere Inhalte bleiben erhalten. Supabase bleibt fuer Anmeldung, private PDFs und Synchronisation erhalten.
- Bisher speicherte `lastView` nur eine lokale Uebersichtsansicht; konkrete Detailseiten und Lecture-Kontext wurden nicht synchronisiert. Das neue Feld `readingPosition` liegt im bestehenden benutzerspezifischen Zustandsobjekt und benoetigt keine Datenbankmigration.
- Gespeichert werden Ansicht, Detail-ID, Lecture-Kontext, relative Scrollposition und eigener Zeitstempel. Login, Rueckkehr zum Tab und Wiederverbindung uebernehmen den juengeren Lesestand. Direktlinks und neue Interaktionen waehrend des Ladens bleiben erhalten; automatisches Wiederherstellen erzeugt keinen Besuch. Vorhandene Browser-History-Eintraege werden beim Neuladen von frisch geoeffneten Direktlinks unterschieden, damit ein altes Geraet den neueren Cloud-Lesestand nicht ueberschreibt. Sprache/Farbschema bleiben lokal.
- Asynchrone Cloud-Antworten sind an die jeweilige Anmeldung gebunden. Noch nicht gespeicherte Scrollbewegungen werden vor eingehenden Antworten gesichert; aeltere parallele Antworten werden verworfen. Revision-Konflikte werden erneut zusammengefuehrt. Ein reproduzierter Fehler beim Abmelden waehrend einer laufenden Uebertragung ist behoben: Abmelden wartet auf diese Uebertragung und danach entstandene Aenderungen.
- Verifiziert: dreizehn Browser-Regressionsfaelle mit getrennten Desktop-/Handy-Profilen und lokalem Cloud-Ersatz, darunter Start/Login, Lecture-Kontext, relative Scrollposition, Direktlinks, Offlinebetrieb, verzoegerte Lese-/Schreibantworten, Kontowechsel, Abmeldung und Browser-History. Keine Browser-JavaScript-Fehler; mobile Ansicht ohne horizontalen Ueberlauf. Sprach-/Semantikcheck, JavaScript-Syntax, Build und Diff-Pruefung erfolgreich.
- Konto-Erklaerung in beiden Sprachen aktualisiert; Service-Worker-Cache und Sprachbundle fuer die Veroeffentlichung auf Version 100 angehoben. Offen: Live-Auslieferung verifizieren und Pruefung mit echtem Konto auf zwei Geraeten. Der Iteration Counter bleibt 1, da der Run interaktiv gestartet wurde.

## 2026-07-14 - Interaktiver CS336-Lernbegleiter (manueller Run)

- Status: abgeschlossen
- Quelleninventur abgeschlossen: 15 Lecture-PDFs sowie 6 Assignment-PDFs.
- Acht zunaechst fehlerhafte Lecture-Dateien wurden durch den Nutzer als echte PDFs ersetzt und anschliessend verifiziert.
- `/Users/martin/tafelwerk.html` als UX-Referenz geprueft.
- Scope um einen vollstaendigen Symbol- und Formelkatalog erweitert.
- Ergebnis: `cs336-lernwerk.html` als offline-faehige interaktive Einzeldatei erstellt.
- Umfang: 12 Lernmodule, 43 Konzepte, 52 Formeln, 47 Symboleintraege, 54 Glossarbegriffe, 11 Labs, Diagnose und Quiz sowie Assignment-Coaches fuer A1 bis A5.
- Verifiziert: JavaScript-Parsing, globale und lokale Suche, Formeldetails, kontextsensitive Symbolsuche, BPE- und GRPO-Labs, Diagnose-Dialog, gestufte Hinweisfreigabe, Theme-Wechsel sowie mobile Navigation bei 390 x 844 Pixeln.
- Browserkonsole: keine Fehler oder Warnungen. PDF-Stichproben fuer Attention und RMSNorm visuell mit den hinterlegten Quellen abgeglichen.
- Der Iteration Counter wurde nicht erhoeht, da der Run manuell/interaktiv gestartet wurde.

## 2026-07-14 - Supabase, GitHub Pages und mobile PWA (manueller Run)

- Status: technisch vorbereitet; externe Projektkonfiguration offen.
- Produktentscheidung: bestehender Supabase-Account beziehungsweise dieselbe Organisation, aber ein separates Projekt `CS336-Lernwerk` statt Wiederverwendung des Immo-Checker-Projekts.
- `index.html` als kanonischen Einstieg eingerichtet; der bisherige Dateiname leitet kompatibel weiter.
- E-Mail-/Passwort-Login ohne oeffentliche Registrierung, benutzerspezifische lokale Speicherung und Offline-first-Synchronisation mit Konfliktzusammenfuehrung implementiert.
- Privaten Bucket `cs336-pdfs`, Row Level Security (RLS; zeilenbasierte Zugriffskontrolle) und minimale Datenbankrechte in `supabase/setup.sql` vorbereitet.
- PDFs durch `.gitignore` vom GitHub-Deployment ausgeschlossen; lokales Upload-Skript mit Service-Role-Umgebungsvariable angelegt.
- PWA-Manifest, Service Worker, App-Icons, Safe-Area-Unterstuetzung und mobile Touch-/Eingabeanpassungen fuer iPhone und iPad ergaenzt.
- GitHub-Actions-Workflow und reproduzierbaren `_site`-Build angelegt; Publishable Key wird erst im Deployment aus Repository-Variablen erzeugt.
- Verifiziert: HTML-JavaScript, Service Worker und Manifest parsen; lokaler Modus, Login-Oberflaeche, Quellenbuttons und Notiz-Autosave wurden ohne Browser-Konsolenfehler geprueft. Der Build enthaelt weder PDFs noch Service-Role-Key.
- Offen: Supabase-Projekt, Auth-Benutzer, GitHub-Repository und Repository-Variablen extern anlegen; danach PDF-Upload, Live-Login, RLS- und Geraete-Ende-zu-Ende-Test.
- Der Iteration Counter blieb unveraendert, da der Run manuell/interaktiv gestartet wurde.

## 2026-07-14 - Secret-Key-Kompatibilitaet beim PDF-Upload (manueller Run)

- Root Cause: Der neue opaque Supabase-Secret-Key `sb_secret_...` wurde zusaetzlich als Bearer-JWT gesendet; Storage antwortete deshalb mit `Invalid Compact JWS`.
- Fix: Neue Secret Keys werden nur noch im `apikey`-Header gesendet; nur der alte JWT-basierte `service_role`-Key erhaelt weiterhin einen `Authorization: Bearer`-Header.
- Der Upload bleibt durch `x-upsert` wiederholbar und ueberschreibt gleichnamige Dateien kontrolliert.
- Der Iteration Counter blieb unveraendert, da der Run manuell/interaktiv gestartet wurde.

## 2026-07-14 - GitHub-Pages-Produktivsetzung (manueller Run)

- Status: erfolgreich veroeffentlicht.
- Leeres Repository `marvinhooo/learning-by-doing` als `origin` eingetragen und `main` ohne PDFs gepusht.
- GitHub-Actions-Run 29343090502 inklusive Build, Artifact-Upload und Pages-Deployment erfolgreich abgeschlossen.
- Produktions-URL: `https://marvinhooo.github.io/learning-by-doing/`.
- Verifiziert: Startseite HTTP 200, Manifest HTTP 200, bekannte PDF auf GitHub Pages HTTP 404 und derselbe Pfad ueber den oeffentlichen Supabase-Storage-Endpunkt HTTP 400; der Bucket ist damit nicht oeffentlich auslieferbar.
- Der produktive Build enthaelt die konfigurierte Supabase Project URL und ausschliesslich den oeffentlichen Publishable Key.
- Offen bleibt der authentifizierte Ende-zu-Ende-Test mit dem echten Benutzer; Passwort oder Secret Key werden dafuer nicht an Codex uebermittelt.
- Der Iteration Counter blieb unveraendert, da der Run manuell/interaktiv gestartet wurde.

## 2026-07-14 - UX-Verdichtung mit Akkordeons (manueller Run)

- Status: abgeschlossen und erfolgreich veroeffentlicht.
- Formeln, Symbole und Glossar von Kachelrastern auf kompakte native Akkordeons umgestellt; mehrere Eintraege koennen gleichzeitig offen bleiben und ihr Zustand ueberlebt Filter- und Lesezeichen-Renderings.
- Formeln bleiben geschlossen vollstaendig sichtbar, brechen auf schmalen Displays um und zeigen aufgeklappt Zweck, Lesart, Dimensionen, Intuition, Beispiel, Fehlerbild, Selbstcheck, Variablen und Quellen.
- Dashboard, Lernpfad, Konzepte, Labs und Assignments in scanbare Listen beziehungsweise Timeline-Akkordeons verdichtet; redundante Karten und tote Chevron-Aktionsflaechen entfernt.
- Mobile Navigation bis 900 Pixel als Offcanvas-Menue mit `inert`, `aria-hidden`, Escape-Schliessen, Fokusuebergabe und Fokuswiederherstellung umgesetzt.
- Verifiziert: Inline-JavaScript und Hilfsskripte parsen, `git diff --check` ist sauber, Formel-Entities werden korrekt angezeigt, Lesezeichen behalten Fokus und Offen-Zustand, und die Ansichten laufen bei 390 x 844, 768 x 1024 sowie 1280 x 720 Pixeln ohne horizontales Ueberlaufen. Zentrale Touch-Ziele sind mindestens 44 Pixel hoch.
- Zwei unabhaengige Read-only-Code-Reviews fanden nach den Korrekturen keine verbleibenden High- oder Medium-Blocker.
- Commit `49a261b` wurde gepusht; GitHub-Actions-Run 29349877544 schloss erfolgreich ab. Die Produktionsseite antwortete mit HTTP 200 und enthielt die neuen Akkordeon- und Mobile-Navigationsmarker.
- Der Iteration Counter blieb unveraendert, da der Run manuell/interaktiv gestartet wurde.

## 2026-07-14 - UX- und Accessibility-Audit nach aktuellen Standards (manueller Run)

- Status: Umsetzung und statische Verifikation abgeschlossen; Produktionspruefung nach Deployment ausstehend.
- Abgleich mit WCAG 2.2, WAI-ARIA Authoring Practices und aktuellen Apple-Vorgaben fuer iPhone/iPad durchgefuehrt.
- Light-Theme-Kontraste, Fokusindikatoren und Form-Control-Grenzen auf AA-taugliche Werte angehoben; Skip-Link und dynamische Seitentitel ergaenzt.
- Hauptnavigation auf semantische Links umgestellt; Browser-Zurueck/-Vorwaerts, iOS-Swipe und Scrollpositionswiederherstellung implementiert.
- Dialog und mobiler Drawer mit Hintergrund-Inertheit, Fokusbegrenzung, Escape, Scrim und Fokuswiederherstellung vervollstaendigt; Offcanvas-Breakpoint auf 1180 Pixel angehoben.
- Globale Suche als zugängliche Combobox mit Listbox, Ergebnismeldung und Pfeiltastensteuerung umgesetzt.
- Dateiimport, Kompetenzwahl, Filter, Assignment-Hinweise und relevante Statusmeldungen tastatur- und screenreaderfreundlich nachgebessert.
- Detailseiten von wiederholten Panel-Kacheln zu einem ruhigeren Lesefluss verdichtet; Attention-Matrix als echte Tabelle und Lab-Diagramme ohne winzige SVG-Beschriftungen umgesetzt.
- Service-Worker-Cleanup auf eigene `cs336-shell-*`-Caches begrenzt, damit andere GitHub-Pages-Projekte auf demselben Origin unberuehrt bleiben.
- Verifiziert: Inline-JavaScript, Service Worker, Build- und Upload-Skripte parsen; `git diff --check` ist sauber; der reproduzierbare Site-Build enthaelt weder PDFs noch Notebooks.
- Der Iteration Counter blieb unveraendert, da der Run manuell/interaktiv gestartet wurde.

## 2026-07-15 - Glossar-Akkordeons mit echtem Zusatznutzen (manueller Run)

- Geschlossene Glossareintraege zeigen Begriff, Kategorie und vollstaendige Kurzdefinition; beim Oeffnen erscheint eine deutlich ausfuehrlichere, beginner-freundliche Erklaerung.
- Das Glossar umfasst nun 55 Eintraege einschliesslich `Linear Layer / Projection`, das den in LLM-Texten gebraeuchlichen Begriff Projection als gelernte lineare Abbildung erklaert.
- Verifiziert: Alle Glossarbegriffe besitzen Kurz- und Langdefinition; Inline-JavaScript, `git diff --check` und der reproduzierbare Site-Build sind sauber.
- Der Iteration Counter blieb unveraendert, da der Run manuell/interaktiv gestartet wurde.

## 2026-07-15 - Beginner-first Erklaerungen und aufklappbare Lernantworten (manueller Run)

- Status: Umsetzung und Verifikation abgeschlossen.
- Alle 52 Konzeptseiten auf weniger vorausgesetztes Vorwissen umgeschrieben und vertieft: jeweils mentales Modell, drei schrittweise Erklaerabschnitte, typische Fehlannahmen sowie zwei begruendete Selbstcheck-Antworten; insgesamt 156 Vertiefungsabschnitte und 104 Musterloesungen.
- Standardbegriffe wie `Linear Layer`, `Attention Head`, `Forward Pass` und `Backward Pass` repo-weit beibehalten beziehungsweise vereinheitlicht; missverstaendliche Woertlich-Uebersetzungen entfernt. `Projection` bleibt nur im erklaerenden Glossareintrag erhalten.
- Fuer alle 52 Formel-Abrufchecks, 20 Readiness-Fragen der Assignments und 11 Lab-Transferfragen standardmaessig geschlossene Antworten beziehungsweise Loesungsideen ergaenzt. Assignment-Antworten bleiben konzeptuell und enthalten keinen Abgabecode.
- Jede Konzeptseite endet mit einer klaren Weiter-Aktion; nach dem letzten der 52 Konzepte fuehrt sie zur Konzeptuebersicht. Vertiefte Texte und Antworten sind in lokaler und globaler Suche enthalten.
- Quellenabgleich gegen die jeweils verknuepften Lecture- und Assignment-PDFs durchgefuehrt; Formelantworten und Lab-Loesungsideen wurden zusaetzlich unabhaengig fachlich geprueft.
- Verifiziert: JavaScript-Parsing und Dateninvarianten, 52/52 Konzepte und Formeln, 55/55 Glossareintraege, 20/20 Assignment-Antworten und 11/11 Lab-Antworten, `git diff --check`, Hilfsskripte sowie reproduzierbarer `_site`-Build ohne PDFs, Notebooks oder Temporaerdateien.
- Browserpruefung ohne Konsolenfehler: Selbstcheck-, Formel-, Assignment-, Lab- und Glossar-Akkordeons sowie erste und letzte Konzeptnavigation funktionieren. Bei 390 x 844, 768 x 1024 und 1280 x 800 Pixeln trat kein horizontales Ueberlaufen auf; zentrale Touch-Ziele blieben mindestens 44 Pixel hoch.
- Der Iteration Counter blieb unveraendert, da der Run manuell/interaktiv gestartet wurde.

## 2026-07-15 - Vollstaendige Englisch-/Deutsch-Umschaltung und ehrliche Diagnoseoption (manueller Run)

- Status: abgeschlossen und fuer das Deployment vorbereitet.
- Englisch als Standardsprache eingerichtet; ein 44 Pixel grosser Umschalter wechselt vollstaendig zu Deutsch und speichert die Praeferenz geraetelokal, getrennt vom synchronisierten Lernstand.
- Vollstaendige ID-basierte englische Sprachschicht fuer 12 Module, 52 Konzepte, 52 Formeln mit 167 Variablenerklaerungen, 5 Assignment-Coaches, 11 Labs, 12 Diagnosefragen, 12 Quizfragen, 55 Glossarbegriffe und 48 Symbole ergaenzt. Ein automatischer Paritaetscheck prueft diese Abdeckung und 465 statische beziehungsweise dynamische Oberflaechentexte bei jedem Build.
- Jede der 12 Diagnosefragen besitzt nun zusaetzlich `I don't know` beziehungsweise `Ich weiss es nicht`. Die Option zaehlt bewusst nicht als richtige Antwort und bleibt Teil des Nenners, damit die Lernreihenfolge echte Wissensluecken priorisiert; das regulaere Quiz bleibt unveraendert.
- Der Sprachwechsel behaelt aktuelle Ansicht, Filter, Formulare, Akkordeons, Scrollposition und den laufenden BPE-Merge-Zustand. Der Service-Worker-Cache wurde auf `cs336-shell-v5` angehoben, damit installierte iPhone-/iPad-Apps die neue Sprachdatei sicher erhalten.
- Verifiziert: Locale-Paritaet, JavaScript-Syntax, reproduzierbarer `_site`-Build ohne PDFs oder Notebooks und bytegleiche Quell-/Build-Dateien. Browserpruefungen deckten Diagnose, Account-Dialog, dynamisches BPE-Lab, Sprachwechsel und 24 Routen ab; die Konsole blieb ohne Fehler oder Warnungen.
- Bei 390 x 844, 768 x 1024 und 1280 x 800 Pixeln trat kein horizontales Ueberlaufen auf; zentrale Touch-Ziele einschliesslich Sprachumschalter und Diagnoseoptionen sind mindestens 44 Pixel hoch.
- Der Iteration Counter blieb unveraendert, da der Run manuell/interaktiv gestartet wurde.

## 2026-07-15 - Lernpfad und Konzepte zu einer Kursstruktur zusammengefuehrt (manueller Run)

- Status: abgeschlossen und lokal verifiziert.
- Redundanten Top-Level-Menuepunkt `Konzepte` sowie die zweite Konzeptuebersicht entfernt. Der Lernpfad ist nun die einzige Kursuebersicht; jedes Modul zeigt aufgeklappt direkt seine geordneten Konzepte und zugehoerigen Labs.
- Konzeptsuche in den Lernpfad integriert. Suchtreffer reduzieren die sichtbaren Module und Konzeptzeilen, oeffnen passende Module automatisch und blenden fuer einen fokussierten Scan die Lablisten aus.
- Optionale Moduldetailseite auf Voraussetzungen, Quellen, Lernziel und Fortschritt begrenzt. Dashboard-Karten oeffnen das zugehoerige Modul im Lernpfad; `Lernen fortsetzen` fuehrt direkt zum naechsten offenen Konzept.
- Konzeptfortsetzung folgt explizit `MODULES[].concepts`: innerhalb eines Moduls zum naechsten Konzept, an der Grenze zum ersten Konzept des naechsten Moduls und am Kursende zur Lernpfaduebersicht.
- Alte `#concepts`-Hashes und gespeicherte `lastView: "concepts"` werden nach `#path` migriert. Modul- und Konzeptdetails markieren den Lernpfad als aktiven Navigationskontext; Zurueck/Vorwaerts erhaelt das geoeffnete Modul.
- Verifiziert: Inline-JavaScript, Locale-Paritaet mit 469 Oberflaechentexten, reproduzierbarer Site-Build und Service-Worker-Cache `cs336-shell-v6`. Browsertests fuer beide Sprachen, Legacy-Route, Suche, Modulgrenzen, Kursabschluss und History liefen ohne Konsolenfehler.
- Bei 320 x 700, 390 x 844 und 768 x 1024 Pixeln trat kein horizontales Ueberlaufen auf; Menue- und Sprachbutton blieben 44 x 44 Pixel gross.
- Der Iteration Counter blieb unveraendert, da der Run manuell/interaktiv gestartet wurde.

## 2026-07-15 - Beginner-first Labs und erklaerender Shape Ledger (manueller Run)

- Status: Umsetzung und lokale Verifikation abgeschlossen.
- Alle elf Labs um einen bereits geschlossen sichtbaren Formel-Refresher erweitert. Jedes Lab nennt Mental Model, Kernformel oder Entscheidungsregel, verwendete Symbole, konkrete Beobachtungsaufgabe und typische Fehlannahme; alle Felder sind ID-basiert auf Englisch und Deutsch gepflegt und werden vom Locale-Paritaetscheck erzwungen.
- Tensor Shape Tracer von vier unbeschrifteten Ergebniswerten zu einer sechsstufigen Rechenkette umgebaut: Token-IDs, Embedding-Lookup und `X`, drei Linear Layers fuer `Q/K/V`, Head-Aufteilung mit `d_head=D/H`, rohe `QK^T`-Compatibility-Scores, Maske und Softmax sowie Value-Mischung, Head-Concat und `W_O`. Jede Shape benennt alle Achsen; auch das Sofortergebnis zeigt `[B,H,T,d_head]` beziehungsweise `[B,H,T_query,T_key]`. Regleraenderungen erklaeren die betroffene Achse und ihre Invarianten.
- BPE als Unicode-Zeichen-Toy-Modell gegenueber echtem Byte-level BPE abgegrenzt; Attention zeigt Score-, Masken-, Temperatur-, Softmax- und Value-Schritt; Optimizer, Ressourcen, Roofline, Scaling, Datenpipeline und GRPO zeigen Formeln mit aktuell eingesetzten Werten.
- Roofline-Plot auf eine konsistente logarithmische Arithmetic-Intensity-Achse korrigiert. DDP unterscheidet nun Speicher pro Rank und replizierten Clusterzustand; Scaling bezeichnet den berechneten Punkt korrekt als compute-kompatible Aufteilung statt als gemessenes Optimum; `D_model` und `D_tokens` sind getrennt.
- Verifiziert: Inline-JavaScript, Locale-Paritaet mit 594 Oberflaechentexten, `git diff --check` und reproduzierbarer Site-Build. Alle elf Labs wurden auf 390 Pixel Breite ohne horizontales Ueberlaufen gerendert; ab 760 Pixel bleiben Regler und Ergebnis auf dem iPad zweispaltig. Shape-Regler, BPE-Merge, Attention-Maske, Roofline-Klassifikation und GRPO-Nullsignal reagierten korrekt. Formel-Akkordeon und Sprachwechsel behalten Regler- und Offen-Zustand; dynamische Attention-, Parallelism- und Datenpipeline-Ausgaben wurden in beiden Sprachen geprueft.
- Service-Worker-Cache auf `cs336-shell-v7` und die Sprachdatei auf eine versionierte URL angehoben, damit bestehende Installationen die neuen englischen Labtexte ohne Zwischenzustand laden.
- Der Iteration Counter blieb unveraendert, da der Run manuell/interaktiv gestartet wurde.

## 2026-07-15 - Lecture-Abdeckung, Assignment-Readiness und objektive Lernkontrolle (manueller Run)

- Status: inhaltliche und technische Ueberarbeitung lokal abgeschlossen; noch nicht committed oder deployed.
- Alle 16 vorhandenen Lecture-PDFs und sechs Assignment-Handouts erneut gegen die Plattformstruktur auditiert. Eine abgeleitete Lecture Coverage Map zeigt je Vorlesung die verknuepften Concepts, Formeln, Labs und Assignments; 29 Missions enthalten alle 124 Problem-IDs der Handouts.
- Bestand auf 13 Module, 62 Concepts, 65 Formeln, 67 Symbole, 55 Glossarbegriffe und 18 Labs erweitert. Lecture 10, moderne Architekturentscheidungen und Mixture of Experts (MoE; Expertenmischung) sind nun in Lernpfad, Quellen und Formeln integriert.
- Prerequisite Sprint fuer Python-, PyTorch-, Tensor-, Wahrscheinlichkeits-, Logarithmus-, Gradienten- und Ressourcenvertraege geschaerft. Die Diagnose umfasst weiterhin 12 Auswahlfragen und jetzt vier angewandte Kurzherleitungen; das Kursquiz umfasst 17 Fragen.
- Terminiertes Retrieval-Training ergaenzt: `Again`, `Hard` und `Good` planen Wiederholungen; der hoechste Concept-Level verlangt einen zeitversetzten erfolgreichen Abruf und wird durch ein spaeteres `Again` wieder entzogen.
- Drei besonders assignmentnahe Lernkontrollen neu beziehungsweise objektiv gemacht: Tensor Shape Tracer mit festem Shape-Transfer, PyTorch Contract Debugger mit fuenf isomorphen Failure Traces sowie Policy Loss Tracer fuer Shift, Response Mask, Gather, Vorzeichen und Reduction. Zusammen mit Triton, Online Softmax, Scaling Fit, Dedup und GRPO sind acht Labs fachlich gegated.
- Assignment-Missions koennen nicht mehr durch einen einzelnen Haken abgeschlossen werden: Alle verknuepften Concepts muessen mindestens erklaert, alle verknuepften Labs angewandt und mindestens 30 Zeichen eigener Nachweis gespeichert sein. Semantische Checks erzwingen Scope, Evidence, Failure Spur sowie Concept- und Lab-Verknuepfungen in beiden Sprachen.
- Wiederaufnahme bestandener Labs korrigiert: Erfolgsstatus und sichtbare korrekte Antwortspur bleiben konsistent. Lange BPE-Tokens und Code umbrechen; die Jaccard-Tabelle besitzt Caption und Header-Semantik; grosse slidergetriebene Bereiche verursachen keine Screenreader-Meldungsflut.
- Verifiziert: Locale- und Semantikcheck fuer 62 Concepts, 65 Formeln, 67 Symbole, 55 Glossareintraege, 18 Labs, 29 Missions und 1052 UI-Texte; Inline-JavaScript, Sprachbundle und Service Worker parsen; reproduzierbarer `_site`-Build ist quellgleich und enthaelt weder PDFs noch Notebooks.
- Browsertests in Englisch und Deutsch: Lecture Coverage Map, Mission-Gates, Objective Checks, Sprachwechsel und persistierte Lab-Erfolge. Bei 390 x 844, 768 x 1024 und 1024 x 768 Pixeln trat kein horizontales Ueberlaufen auf; alle sichtbaren Controls waren mindestens 44 Pixel hoch. Labs stapeln bis 899 Pixel Breite und bleiben im iPad-Landscape zweispaltig. Die Browserkonsole blieb leer.
- Service-Worker-Cache und Sprachbundle auf Version 18 angehoben. Der Iteration Counter blieb unveraendert, da der Run manuell/interaktiv gestartet wurde.

## 2026-07-15 - Erklaerungstiefe am Beispiel Linear Layer / Projection (manueller Run)

- Status: lokal abgeschlossen; noch nicht committed oder deployed.
- `Linear Layer / Projection` wird nun konsistent als gelernter Feature-Mixer erklaert: Bedeutung eines Features, einzelne gewichtete Summe, Bias, Lernen durch Backpropagation, Shape-Vertrag, Abgrenzung zwischen positionsweise und kontextfrei sowie die konkreten Rollen in Q/K/V, `W_O`, MLP und LM Head.
- Das Tafelwerk enthaelt eine neue, vollstaendige Formelkarte mit Zahlenbeispiel, Variablen, Shape-Folgen, PyTorch-Gewichtskonvention, Affinitaet bei Bias und Abgrenzung zur geometrischen Projection. Concept, Glossar, Symboltabelle und Tensor Shape Tracer verweisen auf dasselbe mentale Modell.
- Die Inhaltspruefung erzwingt in Deutsch und Englisch eine Mindesttiefe: mindestens drei Concept-Details, zwei Fehlerbilder, zwei beantwortete Selbstchecks, erklaerte Formelvariablen, substanzielle Formelantworten und Glossarvertiefungen. Diese Strukturpruefung ergaenzt den manuellen fachlichen Audit, ersetzt ihn aber nicht.
- Verifiziert: 62 Concepts, 65 Formeln, 67 Symbole, 55 Glossareintraege, 18 Labs, 29 Assignment-Missions und 1052 UI-Texte sind sprachlich und semantisch konsistent; Inline-JavaScript, Sprachbundle und Service Worker parsen; `_site` ist reproduzierbar und enthaelt weder PDFs/Notebooks noch administrative Secret-Marker.
- Browserpruefung in Deutsch und Englisch: Concept, Formel-Akkordeon, aufklappbare Musterloesung, Glossarvertiefung und dynamischer Shape-Tracer zeigen die neue Erklaerung. Bei 390 x 844 und 768 x 1024 Pixeln gab es kein horizontales Ueberlaufen; sichtbare Controls blieben mindestens 44 Pixel hoch und die Browserkonsole leer.
- Service-Worker-Cache und Sprachbundle auf Version 20 angehoben, damit bestehende Installationen die vertiefte englische Fassung sicher neu laden. Der Iteration Counter blieb unveraendert, da der Run manuell/interaktiv gestartet wurde.

## 2026-07-15 - Erklaerungsstandard auf weitere Kernbegriffe ausgeweitet (manueller Run)

- Status: lokal abgeschlossen und verifiziert; noch nicht committed oder deployed.
- Den bei `Linear Layer / Projection` eingefuehrten Erklaerungsstandard auf weitere haeufige Black Boxes ausgeweitet: Embedding Lookup, Kettenregel und Backpropagation, Softmax und Cross-Entropy, Q/K/V und Attention, RMSNorm, Residual Stream, SwiGLU, RoPE, KV-Cache, AdamW, Gradient Clipping, GQA/MQA, Mixture of Experts sowie DPO, GRPO, PPO und zentrale Distributed Collectives. Die Texte verbinden nun Input und Output, Mechanismus, gelernte beziehungsweise feste Teile, Shapes, Zweck, Einsatzort, Beispiel und Fehlannahme.
- Das Tafelwerk umfasst jetzt 66 Formeln; die neue `Token Embedding Lookup`-Karte und vertiefte Kernkarten besitzen vollstaendige Variablen-, Shape-, Beispiel- und Abruferklaerungen in Englisch und Deutsch. Die Notation wurde vereinheitlicht: `H` beziehungsweise `H_q` bezeichnet die Head-Anzahl, `d_head` die Featurebreite eines Heads.
- Das Glossar umfasst jetzt 66 Begriffe. Neu hinzugekommen sind eigenstaendige Eintraege fuer Embedding, Softmax, Cross-Entropy, Backpropagation, Query/Key/Value, Attention, Causal Mask, Broadcasting, AdamW, Parameter/Buffer sowie Stride/Contiguous; weitere zentrale bestehende Eintraege wurden substanziell vertieft.
- Optimizer-, Ressourcen-, Parallelismus- und Inference-Labs erklaeren nun die Zwischenschritte ihrer Rechnungen: Adam-Momente und Bias Correction, Herkunft der Faktoren 12 und 16, Datenbewegung bei All-Reduce/Reduce-Scatter/All-Gather sowie alle KV-Cache-Achsen, Faktor 2 und das Wachstum von `S`. Ein doppelter dynamischer Sprachersatz von `Bytes` zu `bytess` wurde dabei gefunden und an der Regex-Grenze behoben.
- Der Inhaltscheck erzwingt fuer 13 Kernformeln feldweise Mindesttiefe und fuer 33 grundlegende Glossarbegriffe substanzielle Langfassungen in beiden Sprachen. Verifiziert: 62 Concepts, 66 Formeln, 67 Symbole, 66 Glossareintraege, 18 Labs, 29 Missions und 1083 UI-Texte; Inline-JavaScript, Sprachbundle und Service Worker parsen; der reproduzierbare `_site`-Build ist quellgleich und enthaelt weder PDFs/Notebooks noch administrative Secret-Marker.
- Browserpruefung in Englisch und Deutsch: Glossarvorschau und -vertiefung, Embedding-Formel und Musterloesung, Embedding-Concept mit drittem Selbstcheck sowie Optimizer-, Ressourcen-, KV-Cache- und Parallelismus-Labs funktionieren. Bei 390 x 844, 768 x 1024 und 1024 x 768 Pixeln gab es kein horizontales Ueberlaufen; sichtbare Controls blieben mindestens 44 Pixel gross, iPad-Portrait stapelt die Labspalten und iPad-Landscape zeigt sie zweispaltig. Die Browserkonsole blieb leer.
- Service-Worker-Cache und Sprachbundle wurden auf Version 24 angehoben. Der Iteration Counter blieb unveraendert, da der Run manuell/interaktiv gestartet wurde.

## 2026-07-15 - Seitengenauer Deep Audit auf Lecture-Paritaet (manueller Run)

- Status: Review abgeschlossen; Lecture-Paritaet und vollstaendige Assignment-Readiness sind noch nicht erreicht. Es wurden in diesem Review keine Produktinhalte als abgeschlossen markiert.
- Quellenbasis: alle 16 vorhandenen Lecture-PDFs mit zusammen 617 Seiten und alle sechs Assignment-Handouts mit zusammen 176 Seiten. Relevante Formel-, Algorithmus-, System- und Pipeline-Seiten wurden zusaetzlich visuell geprueft. Eine Lecture-14-PDF ist im Ordner nicht vorhanden.
- Bewertungsstandard verschaerft: Eine Lecture-Quelle an einem Concept, einer Formel oder einer Mission ist nur Rueckverfolgbarkeit. Inhaltliche Abdeckung verlangt drei getrennte Nachweise: beginner-verstaendliche Erklaerung, nachvollziehbare Mechanik beziehungsweise Herleitung und Transfer auf einen neuen Fall.
- Staerken: Dense-Transformer-Datenfluss, Attention und Shapes, BPE-Kern, Cross-Entropy/AdamW, Roofline/Online Softmax, KV-Cache/Serving, MinHash/LSH, SFT/RLHF/DPO sowie Policy Gradient/GRPO-Grundmechanik sind bereits substanziell aufbereitet. Lecture 10 ist der derzeit am vollstaendigsten abgebildete Lecture-Block.
- Groesste Lecture-Luecken: Lecture 4 (MoE-Varianten, Routertraining, Capacity/Overflow und Systeme), Lecture 8 (Process Groups, NCCL/Gloo, DDP-Buckets, Async/Deadlocks und Codepfade), Lecture 11 (muP-Herleitung, parameterrollenspezifische Skalierung und WSD) sowie Lecture 16 (PPO/RLVR-Systeme, R1/Kimi/Qwen und Rollout-Infrastruktur).
- Assignment-Urteil: A1 ist wegen Initialisierung, exaktem RoPE, komponentengenauem Accounting und Streaming noch nicht vollstaendig vorbereitet; A2 wegen zweidimensionalem Triton, FlashAttention-Backward und exaktem Distributed Accounting nicht; A3 wegen `D_opt(C)`, Loss-Prognose und muP-Transfer nicht; A4 ist stark bei Dedup/Filtering, aber besitzt eine falsche Validation-Nuance; A5/A5-Supplement fehlen insbesondere Dr. GRPO/RFT/MaxRL/GSPO und ein objektiver SFT-zu-DPO-Systemtransfer.
- Klarer Korrektheitsbefund: A4 erlaubt die Nutzung der Paloma-Validation zur Filterentwicklung. Dadurch wird sie zur Development-Metrik; Kontamination ist insbesondere die woertliche Uebernahme in den Trainingskorpus. Die aktuelle Plattform vermischt diese Faelle und darf vor der Korrektur keine A4-Readiness behaupten.
- Der Deep Audit bestaetigt keine weiteren schwerwiegenden fachlichen Falschaussagen in den zentralen deutsch- oder englischsprachigen Erklaerungen. Die bestehenden Struktur- und Wortzaehlchecks messen Erklaerungstiefe, nicht Lecture-Vollstaendigkeit.
- Der Iteration Counter blieb unveraendert, da der Run manuell/interaktiv gestartet wurde.

## 2026-07-15 - Lecture 14 vollstaendig integriert (manueller Run)

- Status: fachliche Integration und lokale Verifikation abgeschlossen; noch nicht committed oder deployed.
- Die neue 14-seitige PDF `Trace - lecture_14.pdf` wurde seitenweise per Text- und visueller PDF-Pruefung auditiert. Der Quellenbestand umfasst nun 17 Lectures mit zusammen 631 Seiten sowie sechs Assignment-Handouts mit 176 Seiten.
- Lecture 14 ist nicht nur verlinkt: KenLM und n-Gram-Perplexity, Kneser-Ney Smoothing, fastText, Data Selection via Importance Resampling (DSIR), Language Identification, Quality- und Toxicity-Filtering, exakte und approximative Deduplizierung, Bloom Filter sowie Jaccard, MinHash und Locality-Sensitive Hashing (LSH) wurden in Lernpfad, Concepts, Formeln, Symbolen, Glossar, Quiz, Coverage Map und Assignment-4-Bruecken integriert.
- Zwei objektiv gegatete Labs ergaenzt: `KenLM vs fastText vs DSIR` trennt Target-Likelihood, Class Probability und Density Ratio an denselben Toy-Dokumenten; der `Bloom Filter Simulator` leitet Bitbelegung, False-Positive-Wahrscheinlichkeit und die optimale Hashzahl her. Beide wiederholen Formel und Symbolbedeutung direkt im Anwendungskontext.
- Fachliche Fallstricke explizit korrigiert: KenLM liefert Logarithmen zur Basis 10; die Standard-False-Positive-Rate eines Bloom Filters wird ueber negative Queries definiert; ein Hash-Fingerprint beweist wegen moeglicher Kollisionen keine Identitaet; Assignment 4 unterscheidet exakte Line-Deduplication von repraesentativer Dokument-Deduplication; Validation darf fuer Filterentwicklung genutzt werden und ist dann eine Development-Metrik, waehrend ein unangetasteter Test fuer eine unabhaengige Schlussaussage erforderlich bleibt.
- Aktueller Bestand: 13 Module, 64 Concepts, 70 Formeln, 71 Symbole, 70 Glossarbegriffe, 20 Labs, 19 Quizfragen und 29 Assignment-Missions mit allen 124 Problem-IDs. Deutsch und Englisch besitzen stabile IDs, damit bestehender Lernfortschritt durch die Erweiterung nicht verschoben wird.
- Verifiziert: Locale- und Semantikcheck fuer 64 Concepts, 70 Formeln, 71 Symbole, 70 Glossareintraege, 20 Labs, 29 Missions und 1142 UI-Texte; JavaScript-Syntax, `git diff --check`, reproduzierbarer `_site`-Build und bytegleiche zentrale Build-Dateien. Der Build enthaelt weder PDFs/Notebooks noch administrative Secret-Marker.
- Browserpruefung in Deutsch und Englisch: beide neuen Labs, Methodenwechsel, Bloom-FPR jenseits des Optimums und Lecture-14-Quelle funktionieren. Bei 390 x 844, 768 x 1024 und 1024 x 768 Pixeln trat kein horizontales Ueberlaufen auf; alle sichtbaren Controls waren mindestens 44 Pixel hoch. iPhone und iPad-Portrait stapeln die Labspalten, iPad-Landscape zeigt sie zweispaltig; die Browserkonsole blieb ohne Fehler oder Warnungen.
- Service-Worker-Cache und Sprachbundle wurden auf Version 25 angehoben. Der lokale PDF-Link funktioniert; der Upload in den privaten Supabase-Bucket wurde nicht ausgefuehrt, weil `SUPABASE_URL` und `SUPABASE_SECRET_KEY` im Codex-Prozess nicht gesetzt waren.
- Der Iteration Counter blieb unveraendert, da der Run manuell/interaktiv gestartet wurde.

## 2026-07-16 - Geplanter Deep Review des lokalen Version-12-Stands

- Status: Review abgeschlossen; keine App-Dateien geaendert. Vollstaendiger Report: `tmp/deep-review-2026-07-16.md`.
- Verifiziert: JavaScript-Syntax, Locale- und Semantikcheck fuer 64 Concepts, 70 Formeln, 71 Symbole, 70 Glossareintraege, 20 Labs, 29 Missions und 1142 UI-Texte sowie Browser-Smoke-Test ohne Konsolenfehler.
- Lecture 14 ist mit 17 von 17 Lectures integriert. Das Bloom-Filter-Lab liefert fuer `m=100`, `n=10`, `k=7` eine exakte False-Positive-Rate von 0,839 Prozent; das objektive Transfer-Gate schaltet erst nach drei richtigen Antworten frei.
- Drei Empfehlungen des Vortags sind umgesetzt: Modul-00-Fragen im Quiz, lesbare Diagnose-Labels und sichtbarer Original-Handout-Scope pro Mission.
- P0-Befund: Das neue Abruftraining widerspricht der dokumentierten Kein-Termindruck-Entscheidung. Faelligkeits-Gate, Tagesanzeigen und Intervallversprechen werden durch jederzeit startbare, nach Lernbedarf priorisierte Sitzungen ersetzt. Zeitabstand bleibt ausschliesslich Evidenzkriterium fuer den hoechsten Concept-Level; ein spaeteres `Noch nicht` entzieht diesen Nachweis weiterhin.
- P1-Befund: Die Lecture Coverage Map zeigt weiterhin nur Zaehler und Links statt der drei getrennten Nachweise `erklaert`, `hergeleitet beziehungsweise mechanisch nachvollzogen` und `transfergeprueft`.
- Inhaltliche Reihenfolge des offenen Rests: zuerst A1-Initialisierung, exaktes RoPE, komponentengenaues Accounting und Streaming; danach Lecture 8/A2, Lecture 11/A3, Lecture 4/MoE und Lecture 16/A5.
- Der lokale Stand bleibt mit 4048 Insertions und 798 Deletions gegen `5c99f36` uncommitted und nicht deployed. Weitere App-Edits sollen deshalb eng abgegrenzt und vor einem Commit vollstaendig verifiziert werden.
- Der Iteration Counter wurde auf 1 erhoeht, weil dieser Review ueber einen geplanten Task gestartet wurde.

## 2026-07-16 - Pull-basiertes Abruftraining umgesetzt

- Status: P0 lokal umgesetzt und verifiziert; kein Commit und kein Deployment ausgefuehrt.
- Das Faelligkeits-Gate ist entfernt. Sobald mindestens ein Concept erklaert ist, kann jederzeit eine Sitzung mit bis zu zehn Karten gestartet werden. Die Reihenfolge ist jetzt fest: nie abgerufen, zuletzt `Noch nicht`, danach am laengsten ohne erfolgreichen Abruf. Alte `dueAt`-Werte bleiben wirkungslos.
- Dashboard und Abrufansicht zeigen neutralen Kartenbestand und Retention-Fortschritt. Deutsche und englische Bewertungsbuttons enthalten keine Minuten- oder Tagesversprechen mehr. Ohne erklaertes Concept fuehrt ein Inline-Hinweis direkt zum naechsten offenen Concept.
- Der Stufe-4-Nachweis bleibt erhalten: Der erste erfolgreiche Abruf setzt einen Evidenzanker; erst ein weiterer erfolgreicher Abruf nach mindestens 24 Stunden qualifiziert. Fruehes Ueben verschiebt den Anker nicht, `Schwer` erzeugt keine neue Evidenz und `Noch nicht` entzieht vorhandene Evidenz.
- Verifiziert: Locale- und Semantikcheck fuer 64 Concepts, 70 Formeln, 71 Symbole, 70 Glossareintraege, 20 Labs, 29 Missions und 1139 UI-Texte; feste Regressionstests fuer Priorisierung, 24-Stunden-Grenze, Legacy-Daten und Evidenzentzug; JavaScript-Syntax, sauberer Diff und reproduzierbarer `_site`-Build.
- Browserpruefung in Englisch und Deutsch: Erstnutzer-Link, aktivierter Sitzungsstart, qualitative Bewertungsbuttons und sofortiger erneuter Sitzungsstart nach zwei `Gewusst`-Antworten funktionieren. Beide Browserzustaende blieben ohne Fehler oder Warnungen.
- Service-Worker-Cache und Sprachbundle wurden auf Version 27 angehoben. Der Iteration Counter bleibt 1, da diese Umsetzung manuell/interaktiv gestartet wurde.

## 2026-07-16 - Stufe 4 auf Sitzungen statt Uhr umgestellt

- Status: Nutzerentscheidung lokal umgesetzt und verifiziert. Der zuvor dokumentierte 24-Stunden-Anker ist vollstaendig supersediert; es gibt keine Mindestwartezeit mehr.
- Jede Abrufsitzung erhaelt eine eigene Sitzungs-ID. Eine Concept-Frage kann pro Sitzung hoechstens einmal mit `Gewusst` gutgeschrieben werden; zwei verschiedene selbst gestartete Sitzungen reichen auch dann, wenn sie unmittelbar nacheinander stattfinden. Zeitstempel dienen nur Sortierung und Verlauf.
- `Schwer` erhoeht den Abrufnachweis nicht und erhaelt den vorhandenen Stand. `Noch nicht` setzt den Nachweis der Karte zurueck und stuft ein zuvor bestaetigtes Concept effektiv wieder auf Stufe 3 herab. Legacy-Zustaende mit `streak` oder `retainedAt` bleiben kompatibel; alte `dueAt`- und `retentionAnchorAt`-Felder werden beim naechsten Bewerten entfernt.
- Die sichtbare Stufe 4 heisst jetzt `Abruf bestaetigt` beziehungsweise `Retrieval confirmed`. Dashboard, Concept-Seite, Abruftraining und Abschlussdialog erklaeren in Deutsch und Englisch: Sitzungen koennen direkt nacheinander stattfinden und haben keine Mindestwartezeit.
- Verifiziert: erstes `Gewusst` in Sitzung A bleibt bei einem Nachweis; ein doppelter Aufruf derselben Sitzung zaehlt nicht; Sitzung B schaltet auch bei identischem Zeitstempel frei; `Schwer`, `Noch nicht`, Legacy-Daten und Priorisierung besitzen feste Regressionstests.
- Browserpruefung auf frischem Profil: Sitzung 1 liess Stufe 4 gesperrt, die unmittelbar gestartete Sitzung 2 schaltete `Retrieval confirmed` frei, und ein anschliessendes `Again` entzog den Nachweis wieder. Deutsche und englische Texte waren korrekt; die Browserkonsole blieb ohne Fehler oder Warnungen.
- Service-Worker-Cache und Sprachbundle wurden auf Version 28 angehoben. Kein Commit und kein Deployment ausgefuehrt. Der Iteration Counter bleibt 1, da diese Korrektur manuell/interaktiv gestartet wurde.

## 2026-07-16 - Reale Sitzungsabstaende als reine Verlaufsinformation ergaenzt

- Status: Die nachgereichte Transparenzanforderung ist lokal umgesetzt und statisch vollstaendig verifiziert; kein Commit und kein Deployment ausgefuehrt.
- Pro Concept-Selbstcheck werden Zeitpunkt und Sitzungs-ID des ersten `Gewusst`-Nachweises eingefroren. Das zweite `Gewusst` aus einer anderen selbst gestarteten Sitzung setzt den Bestaetigungszeitpunkt; spaetere erfolgreiche Uebung verschiebt keinen der beiden Evidenzzeitpunkte.
- Ein bestaetigtes Concept zeigt auf seiner Detailseite einen neutralen `Lernverlauf` beziehungsweise `Learning history` mit dem tatsaechlich beobachteten Abstand je Selbstcheck in Minuten, Stunden oder Tagen. Der Abstand ist nur Information und weder Mindestwert noch Gate; direkt aufeinanderfolgende Sitzungen erscheinen ehrlich als `unter 1 Minute` beziehungsweise `under 1 minute`.
- Legacy-Zustaende uebernehmen einen gueltigen `retentionAnchorAt` als ersten Erfolgszeitpunkt. Fehlt bei einem aelteren bestaetigten Nachweis einer der beiden Zeitpunkte, zeigt die Oberflaeche `Abstand nicht gespeichert`, statt einen Wert aus `firstAt` oder `lastGoodAt` zu schaetzen. `Noch nicht` loescht Nachweis und Verlauf weiterhin vollstaendig.
- Die Session-Grenze ist fail-closed: Ohne echte Sitzungs-ID erzeugt auch ein beliebig grosser Zeitabstand keinen Nachweis. Regressionen decken dieselbe Sitzung nach zwei Tagen, eine andere Sitzung bei identischem Zeitpunkt, eingefrorene Anker, `Schwer`, `Noch nicht`, Legacy-Migration, unbekannte oder rueckwaerts laufende Zeitpunkte sowie deutsche und englische Formatierung ab.
- Verifiziert: Locale- und Semantikcheck fuer 64 Concepts, 70 Formeln, 71 Symbole, 70 Glossareintraege, 20 Labs, 29 Missions und 1139 UI-Texte; Inline-JavaScript, Sprachbundle, Testskript und Service Worker parsen; `git diff --check` ist sauber; der reproduzierbare `_site`-Build ist bei allen kopierten Kernassets bytegleich und enthaelt keine PDFs oder Notebooks.
- Ein erneuter interaktiver Browserlauf fuer die neue Abstandsanzeige war in diesem Run extern blockiert: Der lokale Server durfte wegen des erreichten Freigabe-Limits keinen Port oeffnen, und die direkte `file://`-Vorschau wurde von der Browser-URL-Richtlinie abgelehnt. Der zuvor erfolgreich gepruefte v28-Sitzungsflow bleibt unveraendert; die neue v29-Darstellung ist deshalb in diesem Run statisch, nicht erneut visuell, verifiziert.
- Service-Worker-Cache und Sprachbundle wurden auf Version 29 angehoben. Der Iteration Counter bleibt 1, da diese Umsetzung manuell/interaktiv gestartet wurde.

## 2026-07-16 - A1-Initialisierung, exaktes RoPE und Memory-Mapped Tokenbatches

- Status: Die drei spezifizierten A1-Inhaltsluecken sind lokal umgesetzt und im Browser verifiziert; kein Commit und kein Deployment ausgefuehrt.
- Der vom Nutzer auf frischem Profil nachgeholte v29-Browsernachweis schliesst den vorherigen statischen Rest: zwei unmittelbar aufeinanderfolgende Sitzungen schalten `Retrieval confirmed` ohne Wartezeit frei, `observed gap under 1 minute` bleibt reine Information und `Again` entzieht den Nachweis. Das Termindruck-Thema ist damit fachlich und interaktiv abgeschlossen.
- Ein neues Concept `Parameterinitialisierung fuer A1` und die Formelkarte `A1-Parameterinitialisierung` erklaeren die Handout-Regeln aus Abschnitt 3.3.1: Linear-Varianz `2/(d_in+d_out)` wird vor `trunc_normal_` zur Standardabweichung gewurzelt und auf `[-3sigma,3sigma]` begrenzt; Embeddings verwenden `std=1` und `[-3,3]`; der RMSNorm-Gain startet bei eins. Die Texte warnen davor, nach Truncation eine exakt empirische Varianz zu erwarten.
- RoPE ist jetzt A1-exakt: `theta_(i,k)=i/Theta^((2k-2)/d)`, benachbarte Paare `(2k-1,2k)` beziehungsweise `[0,1],[2,3],...`, Q/K vor `QK^T`, V unveraendert. Half-Split wird als testbrechende andere Konvention benannt; ein einziges geteiltes Modul haelt Sinus/Kosinus als `register_buffer(..., persistent=False)` und besitzt dafuer keine lernbaren Parameter.
- Das bestehende Python-Concept und die neue Formelkarte fuer Next-Token-Batches decken flache Token-Arrays, B zufaellige Starts aus `{0,...,n-m-1}`, die Slices `X=x[s:s+m]` und `Y=x[s+1:s+m+1]`, `np.memmap` beziehungsweise `np.load(..., mmap_mode='r')`, exakten gespeicherten dtype, Vokabular-Sanity-Checks und den exklusiven Off-by-one-Rand `n-m` ab. Die A1-Missions `tensor-primitives` und `training-state` verknuepfen diese Nachweise explizit.
- Regressionen in `scripts/check-i18n.mjs` schuetzen beide Sprachen gegen semantischen Drift bei Standardabweichung/Varianz, Initialisierungsgrenzen, RoPE-Division, Adjacent- statt Half-Split-Pairing, Shared-Buffer-Lifecycle, Memory Mapping, dtype, Startindex und Targetverschiebung. Der Bestand umfasst nun 65 Concepts und 72 Formeln; 71 Symbole, 70 Glossareintraege, 20 Labs und 29 Missions bleiben unveraendert.
- Verifiziert: `node scripts/check-i18n.mjs`, JavaScript-Syntax, `git diff --check` und reproduzierbarer `_site`-Build sind gruen. Browserpruefungen zeigen alle drei Inhalte auf Deutsch und Englisch, erhalten die geoeffnete Seite beim Sprachwechsel und erzeugen bei mobiler Breite weder Seiten- noch Formelueberlauf; die Konsole blieb ohne Fehler oder Warnungen.
- Service-Worker-Cache und Sprachbundle wurden auf Version 30 angehoben. Der Iteration Counter bleibt 1, da diese Umsetzung manuell/interaktiv gestartet wurde.

## 2026-07-16 - Coverage-Nachweise und restliche Assignment-Cluster geschlossen

- Status: Die konkret offenen Luecken fuer Coverage Map, A1, A2, A3, MoE und A5 sind lokal umgesetzt und verifiziert; kein Commit und kein Deployment ausgefuehrt.
- Die Coverage Map zeigt fuer jede der 17 Lectures genau drei explizite, direkt oeffnende Nachweise: beginner-freundliche Erklaerung, Formel beziehungsweise Mechanik und objektiven Transfer. Jeder Eintrag nennt den seitengenauen Lecture-Anker; die alten Concept-, Formel- und Lab-Zaehler sind entfernt und regressionsgeschuetzt.
- A1 ergaenzt das vollstaendige Parameter- und Forward-FLOP-Ledger. Das feste Gate prueft fuer `V=1000`, `D=64`, `F=192`, `L=3`, `T=32` exakt `288192` Parameter, `3670016` FLOPs pro Block und `15106048` Gesamt-FLOPs.
- A2 ergaenzt zweidimensionale Triton-Grid-, Masken- und Partial-Buffer-Vertraege, FlashAttention-Backward mit `Drow`, `P`, `dS`, `dQ`, `dK`, `dV` und Zeilensummen-Invariante sowie Distributed Runtime mit Process Groups, World Size, Global Batch, Async-Lifetime, Collective-Reihenfolge, Ring-Volumen und overlap-bewusstem Critical Path.
- A3 ergaenzt `N_opt(C)`, `D_opt(C)` und `L_opt(C)` mit Offset-Fit und Sensitivitaet, die Lecture-11-Rollenregeln der Maximum Update Parametrization (muP) sowie die Finalitaetsgrenze von Warmup-Stable-Decay (WSD). MoE trennt Top-k-Normalisierung, Expert Capacity, Overflow, Auxiliary Loss und Device-Auslastung.
- A5 unterscheidet Standard-, Constant-, Dr.-GRPO-, Reinforce-Like Fine-Tuning- und MaxRL-Varianten, exakte Sequenzgewichte und den stabileren Group-Sequence-Policy-Optimization-Surrogate (GSPO), erklaert den RLVR-Systemzyklus und prueft Response-Masken sowie die vier Policy-/Reference-Log-Probabilities von Direct Preference Optimization (DPO).
- Verifiziert: `scripts/check-i18n.mjs` schuetzt 17 Lecture-Einheiten, sechs neue objektive Gates, feste Antwortschluessel und numerische Invarianten in beiden Sprachen. Der Browser belegte Lecture 2 und Lecture 16 mit den drei Nachweisarten, bestand die A1- und A5-Gates, erhielt Antworten und Ergebnis beim Sprachwechsel, zeigte bei 390 x 844 Pixeln keinen horizontalen Ueberlauf und meldete keine Fehler oder Warnungen.
- Der Bestand umfasst 71 Concepts, 79 Formeln, 71 Symbole, 70 Glossareintraege, 26 Labs, 29 Missions und 1139 UI-Texte. Service-Worker-Cache und Sprachbundle stehen auf Version 31. Der Iteration Counter bleibt 1, da dieser Run manuell/interaktiv gestartet wurde.

## 2026-07-16 - Deep Review und Coverage-Quellenfehler korrigiert

- Status: Review, Korrektur und lokale Verifikation abgeschlossen; fuer Commit und Push freigegeben.
- Der Review fand fuenf konkrete Traceability-Verletzungen in drei Lecture-Zeilen: Das Lecture-2-Accounting-Lab zeigte seine Lecture-2-Quelle nicht; Lecture 13 verwendete faelschlich die erst in Lecture 14 behandelte DSIR-Formel; und die drei DPO-Nachweise fuer Lecture 15 nannten Lecture 15 nicht beziehungsweise oeffneten ein allgemeines Evaluation-Lab.
- PDF-Abgleich: Lecture 13, Seiten 5 bis 7 behandeln Crawl-, CCNet-, C4- und GPT-3-Filterpipelines, nicht DSIR. Lecture 15, Seiten 54 bis 56 fuehren von Alternativen zu PPO direkt in DPO und dessen RLHF-Herleitung.
- Korrektur: Lecture 13 zeigt nun Webdaten-Pipeline, Quality-Filtering-Mechanik und Datenpipeline-Transfer auf Seiten 1 bis 7. Lecture 15 verknuepft DPO-Concept, DPO-Formel und den vorhandenen DPO-Systemtransfer. Die betroffenen Module, das DPO-Concept und die DPO-Formel nennen die jeweiligen Lectures sichtbar als Quellen.
- `scripts/check-i18n.mjs` prueft jetzt fail-closed, dass jeder der 51 Coverage-Nachweise seine behauptete Lecture als Quelle fuehrt. Objektive Labs pruefen zusaetzlich eindeutige und zwischen Deutsch und Englisch identische Option-IDs.
- Verifiziert: Locale-/Semantikcheck, JavaScript-Syntax, sauberer Diff und Browser-Smoke fuer alle sechs neuen Gates. Die Coverage Map besitzt 17 Zeilen und 51 aufloesbare Nachweisbuttons; die korrigierten Lecture-2-, Lecture-13- und Lecture-15-Ziele zeigen ihre Quelle im Browser. Desktop und 390-Pixel-Ansicht laufen ohne horizontalen Ueberlauf, die Browserkonsole bleibt ohne Fehler oder Warnungen.
- Service-Worker-Cache und Sprachbundle stehen auf Version 32. Der Iteration Counter bleibt 1, da dieser Run manuell/interaktiv gestartet wurde.

## 2026-07-16 - Beginner-first Orientierung und aufgeteilte Datenpipeline

- Status: Die beanstandete fehlende Einordnung der Concept-Texte ist lokal systemisch korrigiert und statisch sowie im Browser verifiziert; Commit, Push und Deployment stehen noch aus.
- Alle 72 Concepts beginnen nun vor Mental Model und Schrittfolge mit drei direkt sichtbaren Antworten: Worum geht es, wo liegt das Thema in der gesamten Lern- oder Ausfuehrungskette, und welche konkrete Fehlfolge verhindert das Wissen. Direkte Deep Links setzen keinen vorherigen Seitenbesuch voraus.
- Der ueberladene Python-Block wurde getrennt: `Python-Datenvertraege` fuehrt von Rohdokumenten ueber `str`, UTF-8-Bytes und Streaming bis zur verlaesslichen Tokenizer-Eingabe; das neue Concept `token-array-loading` beginnt erst bei den gespeicherten Token-IDs und endet bei den um eins verschobenen PyTorch-Batches. Counter und reguläre Ausdruecke nennen jetzt ihre konkrete Rolle beim Paarzaehlen und bei der Pretokenisierung.
- Explizite Primer erklaeren auf der Beispielseite unter anderem Byte-Pair Encoding (BPE), Unicode, UTF-8, Iterator/Generator, Counter, regulaere Ausdruecke und Input/Output (I/O). Das Batch-Concept definiert Token-ID, Batch, Kontextlaenge, Input/Target, Memory Mapping, NPY, dtype und `torch.long`, bevor Formeln oder Slices erscheinen.
- Die vorherige automatische Glossarsuche ueber beliebige Teilwoerter ist entfernt. Eine kontrollierte zweisprachige Abkuerzungsliste und lokale Concept-Begriffe speisen die sichtbaren maximal acht Primer; das Matching ist bei Akronymen gross-/kleinschreibungssensitiv. Dadurch kann `Zero-shot` nicht mehr den unpassenden `ZeRO`-Eintrag ausloesen.
- Der Token-Dateivertrag ist fachlich nachgeschaerft: dtype und Byte-Reihenfolge gehoeren zum Rohformat, `V-1<=np.iinfo(dtype).max` wird vor dem Cast geprueft, und ein bereits als `uint16` ueberlaufener Wert wird nicht faelschlich durch einen spaeteren Range-Check als sicher bewertet. Ein noetiger Vollscan erfolgt bewusst stueckweise; `min(x)` und `max(x)` werden nicht im normalen Batchpfad ausgefuehrt. Die Slice-Invariante ist eindeutig pro Beispiel als `Y_b[:-1]=X_b[1:]` notiert.
- Vier vorhandene Lernpfad-Reihenfolgen folgen nun ihren Voraussetzungen: Kernel-Vertraege vor FlashAttention, Distributed Runtime vor Collectives, Skalierungsoptima vor praktischer Skalierung sowie Off-Policy-Grundlagen vor GRPO-Varianten.
- Verifiziert: Locale-/Semantikcheck fuer 72 Concepts, 79 Formeln, 71 Symbole, 70 Glossareintraege, 26 Labs, 29 Missions und 1144 UI-Texte; JavaScript-Syntax, sauberer Diff und reproduzierbarer `_site`-Build. Browserchecks belegen Deutsch und Englisch, direkte Concept-Routen, Sprachwechsel ohne Routenverlust, korrekte Primer, 390-Pixel-Layout ohne horizontalen Ueberlauf und keine unpassende `ZeRO`-Erklaerung bei `Zero-shot`.
- Service-Worker-Cache und Sprachbundle stehen auf Version 35. Der Iteration Counter bleibt 1, da dieser Run manuell/interaktiv gestartet wurde.

## 2026-07-17 - Lecture-first-Neukonzeption ohne Schein-Evidence (manueller Run)

- Status: Die Neukonzeption und lokale Verifikation sind abgeschlossen.
- Der kanonische Lernweg folgt jetzt Lectures 1 bis 17 statt 13 internen Modulen. Jede Lecture besitzt eine eigene zweisprachige Seite mit einfacher Einordnung, konkreter Relevanz, Lernzielen, lokal erklaerten Voraussetzungen, kuratierten Kernkonzepten, Formeln samt Symbolen und Beispielen, passenden Experimenten sowie dem Original-PDF mit korrigiertem Seitenanker.
- Freitext-Evidence, Mission- und Modul-Gates, manuelle Concept-Level, pauschale Lab-Haken, Hypothesen-Freischaltungen und der sichtbare `Learn -> Recall -> Apply`-Vertrag sind entfernt. Alte Zustandsfelder bleiben ausschliesslich zur verlustfreien Synchronisations- und Downgrade-Kompatibilitaet erhalten und werden nicht mehr als Kompetenz ausgewertet oder angezeigt.
- Assignment 1 bis 5 zeigen die 29 Handout-Zuordnungen als erklaerende Themenbloecke mit Original-Scope, benoetigter Idee, Pruefstrategie, Fehlerspur, Meilensteinen und direkt zugaenglichen Hinweisen. Es gibt keine Zeichenlaengen- oder Checkbox-Readiness mehr.
- Der optionale Grundlagencheck verwendet nur feste Multiple-Choice-Antworten, schaltet nichts frei und empfiehlt lediglich Auffrischungen. Abrufbewertungen sortieren nur weitere Uebungskarten. Labs ohne festen Antwortschluessel behaupten keinen Abschluss; objektive Kurzchecks bleiben lokales Feedback fuer genau die gepruefte Aufgabe.
- Der fachliche Quellenabgleich korrigiert insbesondere die Lecture-Anker fuer Lectures 1, 5, 7, 9, 13, 14, 15 und 16, entfernt FlashAttention-Backward aus Lecture 5 und ergaenzt das Alignment-Symbol `beta`. Lecture 16 erklaert Policy Gradient lokal als Voraussetzung, statt dieses Vorwissen stillschweigend anzunehmen.
- Verifiziert: `scripts/check-i18n.mjs` prueft 17 vollstaendige zweisprachige Lecture-Guides, 72 Concepts, 79 Formeln, 72 Symbole, 70 Glossareintraege, 26 Labs, 29 Handout-Zuordnungen und 1047 aktive UI-Texte. Inline-JavaScript, reproduzierbarer `_site`-Build und `git diff --check` sind sauber. Der Browser oeffnet alle 17 Lecture-Seiten mit Kontext, Relevanz, Lernzielen und erklaerten Voraussetzungen; direkte Voraussetzung- und Concept-Links behalten den jeweiligen Lecture-Kontext. Deutsch und Englisch, Lecture 5 ohne FlashAttention-Backward, der reine Multiple-Choice-Grundlagencheck, optionale Notizen ohne Wertung sowie 390 x 844 Pixel ohne horizontalen Ueberlauf sind geprueft. Die Konsole blieb ohne Fehler oder Warnungen.
- Service-Worker-Cache und Sprachbundle stehen auf Version 38. Der Iteration Counter bleibt 1, da dieser Run manuell/interaktiv gestartet wurde.

## 2026-07-17 - Beispiel-vor-Formel-Redesign (manueller Run)

- Status: Der didaktische Darstellungsvertrag und die vollstaendige lokale Abschlussverifikation sind abgeschlossen; Commit, Push und Produktionspruefung erfolgen unmittelbar in diesem Run.
- Formelerklaerungen folgen verbindlich der Reihenfolge `konkretes Problem und praktischer Zweck -> Namen und Symbole in Alltagssprache -> kleines vollstaendig gerechnetes Zahlenbeispiel -> allgemeine Formel -> Intuition und Fallstrick`. Damit kann die Kursnotation nicht mehr vor ihrer Bedeutung und einem nachvollziehbaren Fall erscheinen.
- Geschlossene Formelkarten zeigen Titel, sofortige Abkuerzungserklaerungen und den praktischen Zweck, aber keine Gleichung. Geoeffnete Formelvertiefungen und Lab-Primer stellen Erklaerung und Zahlenbeispiel vor die allgemeine Formel.
- Conceptseiten ohne kuratierte Formel beginnen vor den technischen Details mit einer konkreten Frage und ihrer nachvollziehbaren Erklaerung; damit faellt der Beispielschritt auch in prozesslastigen Lectures nicht leer aus.
- Conceptseiten im Kontext einer Lecture zeigen nur die fuer diese Lecture kuratierten Formeln. Verknuepfte Concepts koennen dadurch keine weiteren, fuer die Lecture nicht ausgewaehlten Gleichungen einschleusen.
- Assignment 1 bis 5 erklaeren ihre Voraussetzungen vor den Themenbloecken in einfachen Worten und mit Beispielen. Konzept- und Formelwege stehen vor der technischen Aufgabenreferenz; der rohe Handout-Scope erscheint zuletzt.
- Die in der Lecture-first-Neukonzeption entfernte Freitext-Evidence bleibt entfernt. Freie Eingaben, Seitenaufrufe, Klicks und manuelle Haken erzeugen weiterhin weder Kompetenznachweis noch Readiness.
- Verifiziert: Alle 79 Formelkarten besitzen in beiden Sprachen einen Zahlenfall mit sichtbarer Rechnung und Ergebnis; der Regressionstest deckt Reihenfolge, Symbolerklaerungen, geschlossene Karten, Lecture-Kuratierung und alle 29 Assignment-Themen ab. Im Browser folgen Parameterinitialisierung und Assignment 1 dem neuen Erklaerpfad, enthalten keine Schein-Evidence und laufen bei 390 x 844 Pixeln ohne horizontalen Ueberlauf; die Konsole blieb ohne Fehler oder Warnungen.
- Ein abschliessender Sprachreview fand noch stillschweigend vorausgesetzte Operatoren sowie vier zu knapp gerechnete Beispiele. Die zentrale Notationshilfe erklaert nun unter anderem `~`, `N(...)`, `∈` und `√` vor der Regel; Parameterinitialisierung zeigt die vollstaendige Einsetzung `2/(d_in+d_out)=2/(2+6)=2/8`, und Linear Layer, Residualupdate sowie MFU rechnen jeden Schritt sichtbar aus. Geschlossene Karten schreiben alle im Zweck verwendeten erkannten Abkuerzungen aus.
- Service-Worker-Cache und Sprachbundle werden auf Version 41 angehoben. Der Iteration Counter bleibt 1, da dieser Run manuell/interaktiv gestartet wurde.

## 2026-07-29 - Vollstaendige Seitenposition innerhalb einer Lecture (manueller Run)

- Status: lokal umgesetzt und verifiziert; kein Commit, Push oder Deployment ausgefuehrt.
- Produktionsdiagnose: Commit `be6b6c7` und Service-Worker-Version 51 waren bereits live, zaehlten aber nur die drei Kernkonzepte von Lecture 1. Vorgeschaltete Lernseiten konnten deshalb weiterhin ohne Seitenzahl erscheinen.
- Die Seitenfolge umfasst nun alle navigierbaren Konzeptseiten einer Lecture: zuerst Voraussetzungskonzepte, die nicht ohnehin Kernkonzept sind, danach die kuratierten Kernkonzepte ohne Duplikate. Jede Seite zeigt direkt in der Kopfzeile `Lecture N · Seite X / Y · Level`.
- Ein kompakter segmentierter Streifen wiederholt die Seitenzahl und markiert genau die aktuelle Seite, ohne vorherige Seiten als abgeschlossen darzustellen. Der Weiter-Button nennt die kommende Seitenzahl, beispielsweise `Naechste Seite · 3 / 4`.
- Deutsch und Englisch sind vollstaendig abgedeckt. Ein Regressionstest sichert die deduplizierte Lecture-Seitenfolge, Kopfzeile, Positionsstreifen, aktuelle Segmentmarkierung und Seitenzahl im Weiter-Button.
- Verifiziert: Locale- und Semantikcheck fuer 75 Concepts, 79 Formeln, 72 Symbole, 70 Glossareintraege, 27 Labs, 29 Missions und 1102 UI-Texte; Inline-JavaScript und Service Worker parsen; reproduzierbarer `_site`-Build und `git diff --check` sind sauber.
- Browserpruefung: Lecture 1 zeigt im vollstaendigen Ablauf korrekt `1 / 4`, `2 / 4`, `3 / 4` und `4 / 4`; der Weiter-Button wechselt von der vorgeschalteten Seite 1 auf Seite 2. Deutsch und Englisch, 390 x 844 Pixel ohne horizontalen Ueberlauf und eine leere Fehler-/Warnungskonsole wurden geprueft.
- Service-Worker-Cache und Sprachbundle stehen auf Version 52. Der Iteration Counter bleibt 1, da dieser Run manuell/interaktiv gestartet wurde.

## 2026-08-27 - Der Test, den A1 nennt, hat nie jemand laufen lassen (geplanter Deep Review, v85)

- Gegenprobe zum vermuteten Hebel aus v84: alle 375 numerischen Strings deutsch gegen englisch geprueft, genau eine echte Abweichung gefunden. Der Hebel war praeventiv, nicht kurativ.
- Befund stattdessen ueber die eigenen Guards: 11 der 124 Probleme werden ueber den Lecture-Pfad nie erreichbar, 9 davon in A1. `causal-mask` entscheidet zwei der groessten A1-Probleme, wird von keiner Lecture gelehrt und war das einzige Selbststudium-Konzept ohne Lab.
- Neues Lab `causal-invariance`: fuenf Maskenvarianten gegen drei Tests. Der Test, den A1s Mission selbst nennt, findet eine von vier; "nach Softmax maskiert" ist vollkommen kausal, und die vergessene Diagonale mit endlichem Platzhalter ist nur bei voller Testtiefe zu sehen (12 von 15 Sondenpositionen sind fuer die enge Lesart blind). Grund hergeleitet: softmax(x+c) = softmax(x), also gibt eine voll maskierte Zeile die unmaskierte Verteilung zurueck.
- Modus B rechnet die bisher nur behauptete Leakage-Folge: die korrekte Maske hat bei jeder Sequenzlaenge den hoechsten Loss aller fuenf Varianten. Der Loss ordnet frische Implementierungen falsch.
- Selbststudium-Abschnitt bietet jetzt zu fuenf von sechs Konzepten das Lab an, das sie durchrechnet.
- Repo-weiter Guard `english numerals` ueber Ziffernfolgen: 372 Strings, 1.293 Folgen beidseitig identisch.
- Pruefung: alle Guards gruen (41 s), render coverage 6.757 auf 7.657 Zustaende ueber 12 Labs, beide Sprachen headless ueber 420 Zustaende, 612 DOM-IDs ohne Duplikat. Mutationstest 19 Mutationen; der erste Lauf war durch gleichzeitige Edits ungueltig und wurde wiederholt, die eine Entkommene (Invarianzschwelle) als inert nachgewiesen und ihre Marge direkt geguardet.

## 2026-08-31 - Die Formelkarte, zu der der Weg nicht fuehrt (geplanter Deep Review, v89)

- Kettenkopf war nicht der zugewiesene Worktree: dieser stand auf `4067294`, der Kopf auf `01764fe` (v88). Fast-Forward statt Merge, keine fremde Session aktiv.
- Zwei Gegenproben ohne Befund: die Guard-Zeile "50 of 124 with adapter/test handles" ist kein Loch (48 der 58 Code-Probleme tragen sie, die zehn uebrigen sind Skript-/Experimentprobleme ohne Adapter im Handout), und `lm-objective` entscheidet laut `PROBLEM_CONCEPTS` 0 der 124 Probleme, bleibt also zu Recht hinten einsortiert.
- Befund: Wer Lecture 1 bis 17 durchgeht, erreicht nur 68 der 79 Formelkarten. Elf liegen ausserhalb beider Renderflaechen (Lecture-Seite und gefilterte Konzeptseite) und sind nur ueber Tafelwerk oder Assignment-Seite zu finden - also am Problem statt davor. Darunter `mfu`, an dem 14 Handout-Probleme mit 56 Punkten haengen, und die gesamte Filter-Haelfte von Lecture 14.
- Ursache: `conceptFormulaIds` filtert die Formeln eines Konzepts auf die kuratierte Liste der Lecture; vier Lectures fuehrten eine unvollstaendige Liste. Die Karten selbst waren vollstaendig und zweisprachig vorhanden.
- Alle 17 Quell-PDFs im Volltext geprueft: neun der elf Karten werden von der Lecture, die ihr Konzept fuehrt, woertlich hergeleitet (L02 hat fuer MFU eine eigene Abschnittsueberschrift, L10 rechnet `intensity == S*T / (S + T)`, L14 hat die Abschnitte `fasttext_main()` und `dsir_main()`). Die restlichen zwei gehoeren nicht auf den Pfad: "gradient clip" hat in allen siebzehn PDFs null Treffer.
- Unabhaengige Bestaetigung aus den Daten der App: alle zwoelf Karten nannten in ihrem eigenen `sources`-Feld bereits genau die Lecture, auf die die PDFs sie legen; die beiden off-path-Karten nennen `a1` und keine Lecture.
- Geaendert: die kuratierten Formellisten von L02 (4 auf 8), L03 (8 auf 9), L10 (3 auf 7) und L14 (4 auf 7). Erreichbar auf dem Pfad jetzt 77 von 79, ohne dass eine Karte ihre Erreichbarkeit verliert.
- Drei Arbeitsbeispiele wechseln dadurch auf die Gleichung, die ihre Lecture wirklich herleitet: L02 `resource-accounting` von 12*L*d^2 (A3s Formel, in keiner Lecture) auf 6ND, L02 `training-loop` auf `mfu`, L03 `probability` auf `softmax`.
- Neuer Guard-Block `lecture formulas`: rechnet die Erreichbarkeit mit `lectureLearningPages` und `conceptFormulaIds` der App selbst (per `sliceDeclaration` geschnitten, nicht nachgetippt), haelt beide Renderflaechen und den Primer-Fallback im Quelltext fest, bindet die zwei Ausnahmen daran, dass `causal-mask` und `clipping` Konzepte ohne Lecture bleiben, und nagelt sechs Arbeitsbeispiele fest.
- Der Mutationstest zeigte, dass das Repo die eine Richtung laengst prueft ("wer kuratiert, muss zitieren"); die fehlende Gegenrichtung - "wer eine Lecture zitiert, muss auf dem Pfad erscheinen" - schliesst dieser Block.
- Pruefung: Guard-Suite 36 auf 37 Bloecke, gruen. Mutationstest 13 echte Mutationen, 0 entkommen, Kontrolle gruen. Alle zwoelf neu kuratierten Karten inhaltlich vollstaendig und zweisprachig. Zwei abgeschossene Vordergrund-Mutationslaeufe liessen je eine Mutation im Arbeitsbaum stehen; beide wurden per `git diff` sofort bemerkt und zurueckgesetzt.
- Kein Cache-Bump noetig: `index.html` wird network-first ausgeliefert, `i18n-en.js` ist unveraendert.

## 2026-09-02 - Die Voraussetzung, die auf einen Link zeigte, den es nicht gab (geplanter Deep Review, v91)

- Kettenkopf war wieder nicht der zugewiesene Worktree: dieser stand auf `4067294`, der Kopf auf `276dcb9` (v90). Fast-Forward statt Merge, keine fremde Session aktiv, Baseline 38 Guard-Bloecke gruen.
- Gegenprobe ohne Befund: die vier reinen Rechenaufgaben aus A2 §8 (`data_parallel_calcs`, `fsdp_calcs`, `tp_calcs`, `fsdp_tp_calcs`, zusammen 16 Punkte bei null GPU-Stunden) rechnet `comm-crossover` vollstaendig durch, inklusive 2D-Schranke als Produkt der Einzelschranken und dem Viertel davon bei geteilter Leitung.
- Befund, schaerfer als die Kennzahl aus v90: die Assignment-Seite verspricht im eigenen Fliesstext „Oeffne ein verknuepftes Konzept nur, wenn du mehr Details brauchst" - und `assignmentPrerequisitesMarkup` rendert kein einziges `data-open-concept`. 18 von 18 Karten ohne Link, waehrend 45 von 45 Lecture-Voraussetzungen ihn tragen.
- Gebaut: 39 Konzeptlinks auf 33 Konzeptseiten, in der Reihenfolge, in der die Karte ihre Ideen nennt. Jeder Link traegt ein Wort, das Karte und Konzeptseite woertlich teilen (`state_dict`, `All-Reduce`, `Speicherhierarchie`, `MinHash`, `Lograum`, `Kettenregel`, `Residu`, `Unsicherheit`). Wo kein Anker existierte, wurde nicht verlinkt: „Holdout", „Confounder" und „Multiprocessing" haben in keinem der 75 Konzepte einen Treffer und bleiben in der Kartenprosa erklaert.
- Jeder Knopf sagt zusaetzlich, wo die Idee zu Hause ist: `Lecture N`, `Modul 00` oder `Selbststudium` - 31 / 7 / 1. Das ist die Zeitersparnis: wer den Pfad gegangen ist, geht an 31 der 39 vorbei. Die Dreiteilung ist genau die, die der Selbststudium-Abschnitt derselben Seite schon benutzt.
- Neuer Guard-Block `assignment prerequisites` (298 Checks): beide Richtungen der Zuordnung, alle 78 Knoepfe als vollstaendiges Markup-Fragment aus dem echten Render zurueckgelesen (beide Sprachen), Reihenfolge, `accordion-actions`-Zeile als Kasten, Ortsschild fuer alle 75 Konzepte zweitens hergeleitet, alle drei Zweige muessen vorkommen, Ziffern und geschriebene Shapes beidseitig.
- Die Deutscherkennung laeuft hier ohne Umlautklasse, weil die a1-Karte „ä" absichtlich als Beispiel fuer ein Zeichen mit zwei UTF-8-Bytes zitiert; der Guard prueft vorher, dass die Klasse in der geteilten Regex noch am Anfang steht, und beweist per deutschem Kontrollrender, dass der Rest noch Deutsch sieht.
- Mutationstest: 24 echte Mutationen, 0 entkommen, Kontrolle in allen fuenf Laeufen gruen. Drei Entkommene aus fruehen Runden wurden behandelt: Knoepfe ausserhalb der Aktionszeile (Guard verschaerft), geaenderte Ziffer im englischen Kartentext (v84s Ziffernregel jetzt auch hier, erweitert um Shapes wie `[B,T,D]`), und ein Synonymtausch im englischen `explain` als bewusste Grenze dokumentiert - Uebersetzungstreue hat im Repo keinen Pruefer, ausgeschriebene Zahlen braeuchten ein Woerterbuch.
- Pruefung: Guard-Suite 38 auf 39 Bloecke, gruen (46 s), `node scripts/build-site.mjs` gruen. Kein Cache-Bump noetig, `i18n-en.js` unveraendert.
- Neuer groesster offener Hebel, dabei gemessen: eine Konzeptseite bietet kein einziges Experiment an. `data-open-lab` kommt im ganzen Markup viermal vor, `renderConceptDetail` ist keine dieser Stellen. Genau deshalb baut sich der Selbststudium-Abschnitt seinen eigenen Uebungsknopf ueber `SELF_STUDY_LABS`. `LABS` traegt kein `concepts`-Feld; das ist die Datenluecke, die zuerst zu schliessen ist.

## 2026-09-03 - Der Absturz, den kein Guard sehen konnte (v94)

- Letzter offener Hebel aus v90: `render coverage` erreichte 13 von 58 Labs. Die uebrigen 45 lesen ihre Regler selbst per `document.getElementById`, waren also headless nicht aufrufbar - und "der Guard ist gruen" sagte ueber sie nichts.
- Statt 45 Labs umzubauen bekommt der Guard einen DOM: das gesamte Seitenskript wird mit einem kleinen Stub ausgewertet (getElementById, value, innerHTML, hidden, options), danach laufen `labMarkup()` und `initLab()` genau wie im Browser. Null Aenderung an der App noetig.
- **Sofortiger Fund: `fmtNum` im Lab `resources` stand als `returnfixedNum(...)` - `return` und der Helfername ohne Leerzeichen dazwischen.** Der Bezeichner existiert nicht, das Lab wirft eine ReferenceError fuer jeden Wert ab einer Million. Jedes realistische Modell ist darueber. Der Fehler stand auch auf `origin/main`, war also live. Behoben.
- Zweiter Fund, kein Fehler: `decode-sampling` druckt im Englischen "undefined", weil die App "nicht definiert" korrekt so uebersetzt. Die Regel vergleicht deshalb beide Sprachen gegeneinander - Englisch darf das Wort nur so oft tragen, wie Deutsch "nicht definiert" sagt, und Deutsch nie.
- Neuer Guard-Block `lab render sweep`: 1.006 Renders ueber 50 der 58 Labs in beiden Sprachen. Jeder Zustand tag-balanciert (19 Tagpaare), ohne uninterpoliertes `${`, ohne Deutsch im englischen Render; 133 von 175 Bedienelementen bewegen ihr Lab nachweislich. Die acht Labs ohne berechnete Buehne stehen namentlich im Guard.
- Die Reglerliste kommt aus dem `initLab`-Zweig des Labs selbst, nicht aus der Markup-Form: die `<select>` eines Kurzchecks sind Bedienelemente, sollen die Buehne aber nicht bewegen (alle fuenf von `scaling-fit` sind Antwortfelder). Und wo nichts sich bewegt, faehrt der Sweep das Lab ueber seine eigenen Weiter-Knoepfe durch die Schritte - `dedup-pipeline`s Schwelle wirkt erst ab Schritt fuenf.
- Begriffsliste `unicode`/hexadezimal neu formuliert: die alte Fassung sagte nur "jede Stelle zaehlt das Sechzehnfache der Stelle rechts daneben" und zeigte ein einziges zweistelliges Beispiel, sodass die Potenzen von 16 nie sichtbar wurden. Jetzt stehen 16^0/16^1/16^2 ausgeschrieben und ein dreistelliges Beispiel daneben (963 hex = 9*256 + 6*16 + 3 = 2.403). `check-term-examples.py`: 150 Begriffslisten, 0 falsche Gleichungen.
- Pruefung: Guard-Suite 43 auf 44 Bloecke gruen, Build gruen, sw-Cache auf v76. Mutationstest 6 Mutationen, 0 entkommen, Kontrolle in zwei Laeufen gruen; zwei erste Anlaeufe waren untaugliche Mutationen (Anker zweimal vorhanden, kaputte Komma-Kette) und wurden ersetzt statt als bestanden gezaehlt.
## 2026-09-03 - Zwei Loader in einem Assignment, und die Konzeptseite beschrieb den falschen (geplanter Deep Review, v94)

- Kettenkopf war wieder nicht der zugewiesene Worktree: dieser stand auf `4067294`, der Kopf auf `b056c10` (v93) in `lucid-turing-e88a7f`. Fast-Forward statt Merge; die fremde Session war zuletzt am 02.09. aktiv, ihr Arbeitsbaum traegt eine ungebundene Aenderung, die nicht angefasst wurde. Baseline 43 Guard-Bloecke gruen (50 s).
- Gegenprobe zuerst: alle 124 Handout-Probleme gegen `PROBLEM_CONCEPTS` und `LAB_CONCEPTS`. Nur drei Probleme haben ueberhaupt kein Lab (`a4:mask_pii`, `a5:look_at_sft`, `a5:sft`), zusammen 13 Punkte - davon 10 auf dem Konzept `sft`, an dem ausserdem `a5:data_loading` und alles Nachgelagerte bis DPO haengt.
- Befund im Handout selbst (A5-Supplement §4.2.1, per `pdftotext` gelesen): der SFT-Loader verkettet alle Dokumente zu einem Tokenstrom, trennt mit dem Endetoken, schneidet Bloecke der Laenge m und wirft den unvollstaendigen Rest weg. `__getitem__` gibt genau `input_ids` und `labels` zurueck - kein Maskenfeld -, und der Trainingscode ist `F.cross_entropy` ueber alles. Die Konzeptseite `sft` beschrieb daneben das Lehrbuchrezept: Antwortmaske und blockdiagonale Aufmerksamkeit, woertlich "ohne dass sich die Gespraeche gegenseitig beeinflussen". Beides stand nebeneinander, keine Zahl dazu.
- Die response_mask der App gehoert nachweislich zum anderen Loader: `tokenize_prompt_and_output` aus A5 §5 (RLVR) verlangt sie ausdruecklich. Zwei Loader, dasselbe Assignment.
- Neues Lab `sft-packing` (Modul `alignment`, 17 min, zwei Modi). Modus A rechnet die Lossmasse: im Beispiel der Konzeptseite selbst (500 Prompt-, 100 Antworttokens) entfallen 84,0442 % der Zielpositionen auf Template und Prompt, Verhaeltnis 5,2673 zu 1, waehrend ein maskierter Loss ueber 101 Positionen liefe. Der Anteil ist eine Eigenschaft des Korpus, nicht des Verfahrens (41,1207 % bei UltraChat-Laengen) und haengt mit hoechstens 4,0582 Punkten an der Templategroesse.
- Der strukturelle Teil von Modus A: es gibt kein Maskenfeld in der vorgeschriebenen Rueckgabe, und die Prompt-Antwort-Grenze traegt im Tokenstrom kein eigenes Zeichen - das Endetoken trennt Dokumente, nicht Prompt von Antwort. Eine Antwortmaske ist in dieser Schnittstelle also nicht implementierbar, ohne genau das zu aendern, was `test_packed_sft_dataset` prueft.
- Modus B rechnet das Packen. `__len__` ist `⌊(n − 1)/m⌋` und nicht `⌊n/m⌋`, weil die Labels eines Blocks ein Token weiter reichen; die beiden Regeln unterscheiden sich genau dann, wenn m die Zahl n teilt. Das Beispiel des Handouts (token_ids [0 … 10], seq_length 4) gibt unter beiden Regeln zwei Bloecke zurueck und kann die Frage deshalb nicht klaeren - ebenso wenig wie eine der neun Einstellungen, die das Lab anbietet. Ein Schalter kuerzt den Strom auf ein Vielfaches von m: dann trennen alle neun.
- Jede Zielposition faellt in genau eine von drei disjunkten Klassen: fremdes Dokument im Kontext, ohne den eigenen Anfang, oder das eigene Dokument von vorn und allein. Bei m = 512 und UltraChat-Laengen sind das 48,1771 % / 40,7118 % / 11,1111 %. Kurze Bloecke tauschen die erste Klasse gegen die zweite (bei m = 64: 4,9167 % / 92,4167 %), und die dritte bleibt in jedem Fall klein, weil ein Block nur dann sauber beginnt, wenn seine Grenze auf einen Dokumentanfang faellt.
- Die Konzeptseite `sft` sagt jetzt, was die Maske entscheidet und dass A5 §4.2.1 keine verlangt; die alte Behauptung ist raus, und ein Guard haelt beide Richtungen in beiden Sprachen fest.
- Neuer Guard-Block `sft packing` (16.177 Checks): Dokumentmodell, beide Laengenregeln und die drei Kontextklassen sind aus den Definitionen neu getippt statt aus der App gelesen; die Teilbarkeitsaussage ist ueber 15.561 Paare brute-force bewiesen; das Zitat der Korpusnote muss woertlich auf der Konzeptseite stehen; 54 Einstellungen pruefen die Partition; die 12,5000-%-Schranke wird nach oben und nach unten gehalten, damit sie nicht ueberzeichnet.
- Zweiter, repo-weiter Guard `content numerals`: `english numerals` (v85) sieht nur Strings, die durch `tr()` laufen - die Inhaltspakete (Labkarten, Konzeptbegriffe, Formelantworten) pruefte auf Zahlen nichts. Der neue Block vergleicht die Ziffernfolgen aller 840 numerischen uebersetzten Felder, nachdem Gruppierungs- und Dezimaltrenner zwischen Ziffern entfernt sind, und vergleicht die **Mengen** statt der Multimengen, damit eine Wiederholung in der Uebersetzung kein Fehlalarm ist.
- Er fand acht bestehende Stellen, an denen der englische Leser - und Englisch ist die Standardsprache - andere Zahlen sieht als der deutsche: `data-pipeline` zeigte ein anderes Unicode-Beispiel (U+0065/U+0301 statt U+0061/U+0308), `bloom-filters`, `dedup` und `benchmark-validity` liessen die Zwischenschritte der vorgerechneten Beispiele weg (darunter genau die, die `1e71662` auf der deutschen Seite ergaenzt hatte), `kv-serving` und `rlvr-systems` liessen je eine Zahl fallen, `roofline` nannte einen Datentyp nur englisch, und `formulas.importance-resampling` liess im Englischen den ganzen Schlusssatz mit den normalisierten Gewichten weg. Alle acht sind repariert.
- Mutationstest: 24 echte Mutationen in drei Laeufen, 0 entkommen, Kontrolle jedes Mal gruen, Arbeitsbaum nach jedem Lauf per `git status` geprueft. Drei Entkommene aus Runde eins wurden behandelt statt weggeschrieben: die Konzeptseiten-Pruefung suchte ein Wort statt der Aussage (jetzt drei Aussagen plus eine verbotene), eine geaenderte englische Zahl in einer Labkarte fand niemand (jetzt `content numerals`), und die dritte Mutation war nachweislich inert - sie las eine Steuerung, ohne ihren Wert je auszugeben; die nicht-inerte Fassung derselben Mutation wird gefangen.
- Pruefung: Guard-Suite 43 auf 45 Bloecke, gruen. `render coverage` 8.617 auf 9.589 Zustaende ueber 14 Labs, `english render` dieselben 9.589 ohne deutschen Rest, `panel i18n` 49 auf 50 Panels, `renderer i18n` 1.831 auf 1.901 Strings. Cache-Bump auf v76, weil `i18n-en.js` sich geaendert hat; README auf 59 Labs und Version 76 nachgezogen.

## 2026-09-04 - Der englische Leser bekam das Ergebnis, der deutsche den Rechenweg (geplanter Deep Review, v96)

- Kettenkopf war erneut nicht der zugewiesene Worktree: dieser stand auf `4067294`, der Kopf auf `649c409` in `recursing-tesla-8fd256`. Sauberer Fast-Forward. Die fremde Session war zuletzt am 03.09. um 22:24 aktiv, ihr Arbeitsbaum ist sauber; nichts dort wurde angefasst. Baseline 45 Guard-Bloecke gruen (47 s).
- Gegenprobe zuerst, und sie fiel negativ aus: das Versprechen der Startseite, jede Formelkarte setze einen kleinen Zahlenfall vollstaendig ein und rechne ihn vor, halten alle 79 Karten - jede hat ein `example`, jedes mit Ziffern, 78 davon mit mindestens einem Gleichheitszeichen. Der vermutete Hebel war keiner.
- Der echte Hebel stand im v94-Report als offener Punkt eins: `content numerals` prueft, dass keine Zahl fehlt, aber nicht, dass ein vorgerechnetes Beispiel in beiden Sprachen **gleich viele Schritte** zeigt. Zwei Luecken, beide im Bestand offen.
- Erstens die Maskierung: `content numerals` vergleicht Ziffernmengen **je Feld**, und `concepts.X.terms` ist ein Feld mit acht Begriffspaaren. Der Ring-All-Reduce-Begriff druckte deutsch `2·(4-1)·100 / 4 = 2 · 3 · 25 = 150 MB` und englisch nur `= 150 MB`; die 25 blieb in der Feldmenge, weil ein Nachbarbegriff 25-MB-Buckets nennt. Dasselbe verdeckte in `perplexity-eval` eine verlorene 10.
- Zweitens die einstellige Arithmetik: `A = 1 - 0,125 = +0,875` und `A = +0.875` haben dieselben Ziffernfolgen ab zwei Stellen. Der englische Leser sah das Ergebnis einer Subtraktion, die die App ihm nie zeigte.
- Das Schrittmodell musste zweimal gebaut werden. Der erste Entwurf zaehlte Gleichheitszeichen mit einer Ziffer im Zeichenfenster und meldete 17 Treffer - 10 davon nur, weil deutsche Woerter laenger sind (`C = Durchsatz · 172800` gegen `C = throughput · 172800`). Das zweite Modell schneidet den Text in maximale Laeufe rein mathematischer Zeichen und zaehlt einen Lauf je Relationszeichen, wenn er eine Ziffer traegt; ein Buchstabe beendet den Lauf. Null Fehlalarme.
- Neuer Guard-Block `worked steps`: 6.845 Blattstrings paarweise, 597 davon mit zusammen 1.714 Rechenschritten, dazu 2.340 Ziffernfolgen **je Eintrag** statt je Feld.
- Elf reparierte Stellen, zehn auf der englischen Standardseite: Ring-All-Reduce-Zwischenschritt, GRPO-Subtraktion `1 - 0.125`, `σ_G = 0` (englisch stand dort „reward variance", also die Varianz statt der Standardabweichung), `rms(x) =` mit dem „statt 0", die Symbolbindungen `L = 12`/`L = 96` und `τ = 0.8` und `R = 1`, `p(w|h)=0` in `formulas.ngram-filter.answer`, `J=2/6` in `labs.dedup-pipeline.transferAnswer` und die 10-malige Kontamination in `perplexity-eval`. Die elfte lief andersherum: die deutsche RoPE-Erklaerung schrieb „vom ersten Paar (1,0)", was auf Deutsch wie eine Dezimalzahl liest und `k = 1` nie nennt - dort war das Englische vollstaendiger, und die deutsche Seite wurde nachgezogen.
- Mutationstest: 11 Inhaltsmutationen, alle gefangen, Kontrolle (nur ein Kommentar) gruen. Zwei Guard-schwaechende Mutationen entkamen und wurden gepaart aufgeloest statt weggeschrieben: mit abgeschaltetem Schrittvergleich faengt die Ziffernhaelfte den Ring-All-Reduce-Fall noch, die GRPO-Subtraktion aber nicht mehr - die Loeschung der eigenen Zusicherung kann ein Guard grundsaetzlich nicht selbst fangen, und die Paarung misst genau, was sie kostet. Die Untergrenze `wsWorked < 300` ist tragend: ein auf `[]` geleerter Feldwalk laeuft ohne sie gruen durch, mit ihr faellt er.
- Pruefung: Guard-Suite 45 auf 47 Bloecke gruen (der zweite kam ueber den Merge unten), `node scripts/build-site.mjs` gruen, Cache-Bump auf v79 (README nachgezogen), kein Browsertest (in geplanten Laeufen gesperrt).
- Zweiter Befund: **eine ganze Kette war verloren**. `8303fab` war die Vereinigung der beiden parallelen v94-Ketten; `649c409` wurde daneben auf nur einer von beiden gebaut und ist **kein Nachfahre des Merges**. Der juengste Commit war also nicht der Kettenkopf. Damit fehlten der Guard-Block `lab render sweep` (1.032 Renders ueber 51 der 59 Labs in beiden Sprachen), die neu gefasste Hexadezimal-Erklaerung und der Absturz, den dieser Guard gefunden hatte: `fmtNum` im Lab `resources` stand als `returnfixedNum(...)`, ein Bezeichner, den es nicht gibt - eine ReferenceError fuer jeden Wert ab einer Million, und jedes realistische Modell ist darueber. Der Fehler steht bis heute auf `origin/main`. `8303fab` ist gemergt; der einzige Konflikt lag in derselben Begriffsliste und wurde als Vereinigung aufgeloest, weil beide Seiten *verschiedene* Begriffe darin verbessert hatten.
- Dritter Befund, teils repariert: sieben Kurzcheck-Auswahlfelder in drei Labs boten ihre Antworten als feste Literale an (`0.25 / 0.50 / 0.75`), waehrend die Ledgerzeile daneben dieselbe Zahl durch `fixedNum` rechnet und dem deutschen Leser `0,500` druckt. Die Beschriftung laeuft jetzt durch `fixedNum`, der verglichene Wert steht unveraendert im `value`-Attribut - keine Antwortpruefung und kein gespeicherter Schluessel aendert sich. `lab render sweep` haelt das in beiden Sprachen fest.
- Der Rest desselben Befundes ist gemessen, aber bewusst **nicht** gefixt: 70 englische Dezimalpunkte in deutscher Prosa an 19 Stellen. Vier mechanische Anlaeufe wurden verworfen, jeder aus gemessenem Grund - naiv ersetzen macht aus `b=[0.5,1,−2]` das unlesbare `[0,5,1,−2]`; Klammerspannen ausnehmen liefert halb konvertierte Zeilen wie `0.5·2.924+(−1)·(−0,538)`; Alles-oder-nichts je String scheitert an einer Klammerheuristik, die `P(keep) = 0.001953125` fuer eine Liste haelt; und ein Veto auf jeden uebrigen Punkt scheitert an `≈1.503.` am Satzende, das die Regex gar nicht erst sieht. Der Kern ist die Sache selbst: das Komma ist im Deutschen Dezimal- und Listentrenner zugleich, und welche Rolle es spielt, entscheidet der Satz. Ein halber Sweep haette neue Widersprueche zwischen Formelkarte und Lab geschrieben.

## 2026-09-04 - Die letzten offenen Hebel, bis auf einen (Fortsetzung, v97/v98)

- Auftrag des Nutzers nach dem v96-Bericht: die englischen Dezimalpunkte in deutscher Prosa bleiben stehen, alles andere aus der Hebelliste schliessen. Drei von vier sind geschlossen, der vierte gemessen und begruendet offen.
- **v97, `target-shift`** schliesst `lm-objective` (offen seit v85). Modus A rechnet den kleinstmoeglichen Trainingsloss der vier Paarungsregeln: ohne Verschiebung ist das Target eine Kopie des Kontexts, die Abbildung also eine Funktion, und der Loss **exakt 0,000000** - der beste der vier, waehrend greedy dasselbe Token endlos erzeugt. Modus B rechnet A1s Indexgrenze: `i + m <= n - 1`, und die naive Grenze laesst genau einen Startindex mehr durch, immer genau einen, ueber 44.730 (n, m) beidseitig brute-force belegt. Deshalb verfehlen 1.000 gezogene Batches den Fehler bei n = 10.000 mit 90,2468 % und bei n = 100.000 mit 99,0024 %.
- Eine Behauptung des ersten Entwurfs hat die Messung nicht ueberlebt: „die Rueckwaertsverschiebung versteckt sich am besten" gilt in zwei von drei Texten, im Text mit Doppelungen liegt die um zwei verschobene mit 0,001330 dichter. Die Frage steht jetzt auf der Aussage, die haelt, und der Guard haelt die Zuordnung je Korpus fest.
- **v98, `mask-pii`** schliesst `a4:mask_pii` (offen seit v94). A4 prueft gegen den maskierten String, also ist die Spanne die Groesse und nicht der Fund: `\S+@\S+` findet alle drei Adressen und besteht keinen Test (33,3333 % gegen 100,0000 %), und dieselbe Adresse steht gleichzeitig unter „falsch maskiert" und „uebersehen". Die Bereichspruefung 0-255 hebt die IP-Precision von 66,6667 % auf 80,0000 % und kann `1.2.3.4` grundsaetzlich nicht entfernen, weil das eine gueltige IP ist. Modus B: der Korpus waechst beim Schwaerzen (+41 Zeichen), die Einstellung mit den wenigsten Instanzen zerstoert den meisten legitimen Text (10 Instanzen / 34 Zeichen gegen 12 / 19), und wer die Anzahl im Ergebnis zaehlt, bekommt 0 statt 12.
- Gegenprobe ohne Befund: die Reihenfolge der drei Masker aendert ueber alle sechs Reihenfolgen und drei Einstellungen nichts. Der geplante Modus darueber waere eine Behauptung ohne Inhalt gewesen; die Idempotenz steht jetzt trotzdem im Guard.
- **Neuer Block `cache version`**: Shell-Cachename, zwei `?v=`-Querys und der README-Satz muessen dieselbe Zahl tragen und duerfen nicht unter die hoechste in activity.md protokollierte fallen.
- Zwei Guard-Reparaturen, beide vom Mutationstest erzwungen: `chain-carry` und `causal-invariance` schnitten ihren Codeblock bis zu einem fest verdrahteten `ablation-controls` und deckten damit still drei fremde Labs ab (jetzt bis zum naechsten Lab-Header); und die Antwortschluessel wurden nur beim Checker geprueft, nicht beim Panel - ein umbenanntes `value` machte die Frage unbeantwortbar, ohne etwas zu brechen.
- Befund ueber den eigenen Sweep: der erste Grenzen-Sweep lief n in Siebenerschritten und besuchte nur die Restklasse 6 mod 7; eine Mutation, die die Grenze bei n % 7 === 3 brach, lief gruen durch. Ein Sweep, dessen Schrittweite einen Faktor mit der geprueften Eigenschaft teilt, deckt eine Restklasse ab und nennt es einen Bereich.
- Pruefung: Guard-Suite 47 auf **50 Bloecke** gruen, Build gruen, Cache-Bump auf v79, README auf 61 Labs. `render coverage` 14 auf 16 Labs (10.327 Zustaende), `lab render sweep` 51 auf 53 von 61. Alle sechs Selbststudium-Konzepte und **alle 124 Handout-Probleme** haben jetzt fuer ihr entscheidendes Konzept ein rechnendes Lab. Mutationstests: v97 15 Mutationen / 13 gefangen (beide Entkommenen behandelt), v98 11 / 11.
- Offen und begruendet: `render coverage` erreicht 16 von 61. Die uebrigen 45 sind durch `lab render sweep` strukturell abgedeckt (53 von 61, die restlichen 8 namentlich als Labs ohne rechnende Buehne ausgenommen); es fehlt ihnen allein der Anker, die tragende Zahl aus dem echten Markup zurueckzulesen. Der lohnendere Zuschnitt waere, Anker nachtraeglich dort zu setzen, wo eine Behauptung an einer einzelnen Zahl haengt, statt alle 45 Buehnenfunktionen umzustellen.

## 2026-09-04 - Anker dort, wo eine Behauptung an einer Zahl haengt (v99)

- Auftrag: statt alle 45 Buehnenfunktionen umzustellen, gezielt Anker setzen. Umgesetzt als **ein** Guard statt einer Handvoll Einzelanker: `lab prose anchors` prueft je Lab jede Ziffernfolge ab drei Stellen aus `desc`, `mental`, `observe`, `misconception` und `transferAnswer` gegen die Vereinigung aller Zustaende, die das Lab erreichen kann - 319 Zahlen auf 53 Labkarten.
- Guenstig gebaut: zuerst zaehlen die Renders, die `lab render sweep` ohnehin macht; nur ein Lab mit noch offener Zahl bezahlt eine breitere Suche (Regler an drei Positionen, dann das Produkt seiner Selects, Abbruch sobald die letzte Zahl auftaucht). Gemessen: 14 von 53 Labs, 5.211 zusaetzliche Renders, Laufzeit 59 s auf 67 s.
- **Drei echte Funde**, alle derselben Klasse: die Prosa zitiert eine gerundete Fassung dessen, was die Buehne mit voller Stellenzahl druckt, also findet der Leser die zitierte Zeichenfolge nicht. `advantage-normalizers` sagte „bei MaxRL 6,999944 an derselben Stelle", der Ledger druckt 6,9999. `run-plan` sagte „der Fit landet bei 0,4519", die Zeile druckt 0,451874. Und das eigene v97-Lab `target-shift` zitierte den Abstand 0,001330, den keine Zeile zeigte - dort war die richtige Reparatur, die Zahl auf den Schirm zu bringen: die Tabelle „Alle vier Regeln nebeneinander" hat jetzt eine Abstandsspalte, und ein Anker liest sie im Text mit Doppelungen zurueck.
- **Acht Zahlen sind namentlich als Referenz statt Schirmwert eingetragen**, jede mit Grund (eine Wurzel, auf die ein Plateau zeigt; eine Differenz zweier im selben Satz zitierter Werte; eine im Argument gebildete Summe; zwei Extrema ueber alle 378 Kombinationen; ein Fakt ueber Bytes; eine im Antworttext eingesetzte Rechnung; ein ausdrueckliches Gegenteil-Beispiel). Die Liste wird in beide Richtungen geprueft.
- Mutationstest: 8 Mutationen, 7 gefangen, Kontrolle gruen. Die eine Entkommene ist die abgeschaltete Zusicherung selbst; gepaart gemessen: eine Zahlendrift in **beiden** Sprachen - die Form, die eine echte Regression hat und gegen die `content numerals` blind ist - wird vom Anker gefangen und laeuft ohne ihn gruen durch.
- Pruefung: Guard-Suite 50 auf **51 Bloecke** gruen, Build gruen.

## 2026-09-05 - Die eine Station des Grundlagenpfads, die im Lesen endete (geplanter Deep Review, v100)

- Auftrag: die Plattform gegen ihr eigenes Ziel pruefen - denselben Wissensstand wie die Vorlesung, in deutlich weniger Zeit, und die Assignments am Ende loesen koennen. Zusaetzlich ausdruecklich gefragt: wie sich die noetigen Voraussetzungen extrem schnell aufbauen lassen.
- Zuerst die naheliegenden Verdachtsmomente **widerlegt**, statt sie zu berichten: alle 75 Konzepte sind erreichbar, alle 124 Handout-Probleme haben ein Lab fuer ihr entscheidendes Konzept, die 126 Scope-Eintraege loesen sich als 124 Probleme auf (`a3:scaling_laws` steht in drei Themenbloecken), und die Zeitangaben sind aus dem tatsaechlichen Textvolumen gerechnet statt getippt. `MODULES[].minutes` ist dagegen totes Feld - wird nirgends gerendert; nicht angefasst, nur vermerkt.
- **Der Befund liegt genau auf der gestellten Frage.** Der Grundlagenpfad (Modul 00, „Grundlagen am Stueck aufbauen") ist die einzige geordnete Antwort der App auf „wie baue ich die Voraussetzungen auf". Neun seiner zehn Stationen boten ein Experiment - `logs` (Log-Sum-Exp und numerische Stabilitaet) nicht. Damit endete genau die Station im Lesen, an der Schritt 2 der eigenen Fuenf-Schritte-Methode („das Lab der Lecture machen") haette greifen muessen. Und sie ist keine Randstation: die App selbst nennt `logs` als entscheidendes Konzept von `a1:softmax`, `a1:cross_entropy` und `a5:get_response_log_probs`.
- **Das Lab existierte bereits, nur eine Modulgrenze entfernt.** `loss-and-clip` rechnet in simulierter float32-Arithmetik genau die zwei Fehlerarten durch, die die Konzeptseite lehrt: `exp` laeuft oberhalb von x ~ 88,7 nach unendlich ueber (Zaehler und Nenner beide unendlich, Quotient NaN), und ohne das Kuerzen von log und exp wird die Zielwahrscheinlichkeit exakt null, ihr Logarithmus minus unendlich. Seine Formelzeile *ist* Log-Sum-Exp mit Maximum-Abzug. Es lag im Modul `training`, `logs` im Modul `foundations` - also sahen sich die beiden nie.
- Repariert wurde deshalb **nicht mit einem neuen Lab, sondern mit der Zuordnung**: `logs` steht jetzt bei den Konzepten des Themenblocks `a1:optimization` - was keine Erfindung ist, sondern die Angleichung des Blocks an seine eigenen Probleme, denn dessen `cross_entropy` haengt laut der App an `logs`, und `loss-and-clip` ist eines seiner Labs. Damit traegt die Paarung die Ko-Lokations-Pruefung von `concept experiments`, und die Konzeptseite bietet das Experiment an. Nebenwirkung geprueft: kein neuer Formeleintrag, genau ein zusaetzlicher Konzeptbutton.
- Neuer Guard `prerequisite sprint`: jede Station des geordneten Modul-00-Pfads muss das Experiment anbieten, das sie durchrechnet - gerendert gelesen, in beiden Sprachen, plus die Zusicherung, dass die Guard-Liste dieselbe ist, die die Seite laeuft (`foundationSprintConcepts` muss weiter das foundations-Modul lesen), und dass eine schrumpfende Liste die Aussage nicht billig wahr macht.
- **Eine geschriebene Pruefung wieder entfernt, weil sie nicht ausloesbar war.** Die Gegenrichtung „`logs` muss auch auf dem Pfad bleiben" liess sich in keiner Konstruktion zum Feuern bringen: die Station zu streichen bricht zuerst `problem concepts`, sie stattdessen auf eine Lecture zu verschieben bricht zuerst den Modul-Guard, weil das `module`-Feld eines Konzepts seine Heimat festnagelt. Der Grund ist gemessen und steht im Kommentar, statt als Dekoration stehenzubleiben.
- Mutationstest: 6 Mutationen, 6 gefangen, Kontrolle gruen. Drei davon faengt der neue Guard selbst (Paarung entfernt, `a1:softmax` nennt `logs` nicht mehr, Sprint-Liste zeigt woandershin), drei fangen bestehende Guards frueher ab - ehrlich vermerkt, weil sie damit nichts ueber den neuen aussagen.
- Pruefung: Guard-Suite 51 auf **52 Bloecke** gruen, `concept experiments` 70 auf **71 von 75** Konzeptseiten mit Experiment, Cache-Bump auf v80. Kein Browsertest - in geplanten Laeufen gesperrt.
- Offen und bewusst nicht angefasst: 30 von 119 Themenblock/Konzept-Paaren nennen ein entscheidendes Konzept ihrer eigenen Probleme nicht in der Blockliste. Geprueft, ob das den Leser trifft: nein - jedes Problem druckt seine entscheidenden Konzepte direkt neben sich. Es ist eine Redundanzluecke, kein Loch im Lernweg, und eine Sammelaenderung daran waere gross und ohne belegten Nutzen. `parameter-initialization` ist das naechste Konzept, das ein Problem entscheidet (`a1:linear`, `a1:embedding`) und kein rechnendes Lab hat - anders als `logs` existiert dafuer keines, das waere also ein neues Lab.

## 2026-09-05 - Die Initialisierung, die kein Test sieht (geplanter Deep Review, v101)

- Kettenkopf war **v100** (`57ce035`) auf `claude/intelligent-vaughan-5896db`, der zugewiesene Worktree stand auf v99 (`2ed21e7`) - Fast-Forward, kein Merge. Kein Codex aktiv (Haupt-Checkout mtimes Juli). v100 hatte den naechsten Hebel namentlich hinterlassen: `parameter-initialization` entscheidet `a1:linear` und `a1:embedding` und hatte als einziges solches Konzept kein rechnendes Lab.
- Vorpruefung nach der Regel „eine Kennzahl ist nur ein Verdacht": Trefferzaehlung **nach den Bezeichnern der Rechnung**, nicht nach den Themenwoertern. `trunc_normal` 7, „Initialisierung" 32, `3σ` 10 - aber `erf(`, `normalCdf`, `truncNormal`, `Math.sqrt(2 /` und `dIn + dOut` je **null**. Prosa reichlich, Rechnung keine. Zusaetzlich die v100-Frage geprueft, ob eine **Modulgrenze** die Ursache ist: nein, kein bestehendes Lab bildet eine Streuung aus Layerbreiten.
- **Und die Vorpruefung ging in die schaerfere Richtung aus** (das v91-Muster). Die Konzeptseite behauptet ueber A1s Test woertlich „Ein Test prueft die verwendeten Argumente, die Grenzen und den Modultyp". A1 §3.3.2 schreibt fuer denselben Test aber: *der Adapter laedt die vorgegebenen Gewichte in dein Modul*. Ein Test, der die Gewichte laedt, prueft den Forward-Pass und kann die Initialisierung **grundsaetzlich nicht sehen**. Die Seite versprach eine Absicherung, die das Assignment nicht leistet.
- Neues Lab **`init-scale`** (Modul `transformer`), beide Modi in geschlossener Form und ohne eine einzige Zufallszahl. **Modus A** rechnet die drei Regeln ueber A1s eigenes Modell (V = 10.000, d_model = 512, d_ff = 1.344 aus §7.2.1) und **trennt die zwei Gruende**, die die Konzeptseite bisher in einem Atemzug nannte: das Abschneiden bei ±3σ senkt die realisierte Streuung um **1,342161 %**, systematisch und bei jeder Tabellengroesse gleich; die Stichprobenstreuung faellt mit 1/√n und ist bei zehn Millionen Gewichten **62,77-mal** kleiner. Daraus die Zahl, die gefehlt hat: eine Toleranz unter 1,342161 % wird nie zuverlaessig, egal wie gross die Tabelle ist.
- Nebenbefund derselben Tabelle: die Regel ist symmetrisch in d_in und d_out, ihre **Wirkung nicht**. Der Vorwaertsfaktor d_in·σ² ist exakt 1 bei der Q/K/V/O-Projektion, 0,5517 bei SwiGLU W1, 1,4483 bei W2 (gleiches σ, gleiche Grenzen, gleich viele Gewichte) und 0,0974 beim LM-Head.
- **Modus B ist der Fund.** Fuenf Implementierungen - die korrekte und die vier Fallstricke, die A1 und die Konzeptseite selbst fuehren. Die Variante mit den Grenzen **±3 statt ±3σ** besteht einen Vergleich mit der vorgeschriebenen Streuung **besser als die korrekte Implementierung**: exakt 0,0000 % gegen −1,3422 %, weil sie genau das Abschneiden weglaesst, das σ senkt. Der Varianztest faengt sie auf keiner der fuenf Tabellen und bei keiner der vier angebotenen Toleranzen (Sweep ueber 80 Kombinationen aus Tabelle, Variante und Toleranz). Sichtbar ist sie allein am Grenzentest - bei der Q/K/V/O-Projektion liegen 707,7 von 262.144 Gewichten ausserhalb von ±3σ.
- Damit die Lehre, die A1 nicht ausspricht: **eine Initialisierungsregel besteht aus zwei Angaben, und jeder der beiden billigen Tests sieht nur eine.** Zusammen fangen sie alle vier Fehler, einzeln keiner - in beide Richtungen geprueft.
- Dritte Zahl: das brauchbare **Toleranzfenster 1,7384 % bis 22,0273 %**. Darunter faellt die korrekte Implementierung an ihrer eigenen Abschneidewirkung durch, bei vier der fuenf Tabellen sogar zuverlaessig statt nur zufaellig. Darueber beginnt der erste Fehler durchzurutschen - derselbe PyTorch-Standard, der auf einer anderen Tabelle 84,9831 % danebenliegt: **welche Tabelle man prueft, entscheidet mit, ob eine Toleranz den Fehler faengt.**
- Prosa in beiden Sprachen an drei Stellen korrigiert (Konzeptseite `details[3]`, ihre Antwort auf die eigene zweite Kontrollfrage, und die Antwort der Formelkarte `parameter-init`): sie sagen jetzt, was A1s Adapter wirklich tut, und nennen die Zahl, die die beiden Fehlerquellen trennt. Die Kontrollfrage der Seite hat damit erstmals eine Antwort mit Zahlen - und ein Lab, das sie durchrechnet.
- Neuer Guard `init scale` (277 Checks) auf einem **anderen Rechenweg als die App**: die Momente der abgeschnittenen Normalverteilung per **Simpson ueber 200.000 Intervalle** integriert, wo die App sie geschlossen loest (Uebereinstimmung auf 1e-9); jede Variante aus ihrer eigenen Definition zweitens hergeleitet; die Fenstergrenzen ueber **5.000 Toleranzen gescannt** statt zurueckgelesen; die Symmetrie von σ und die Quadratbedingung des Vorwaertsfaktors ueber **65.536 Rasterpaare in beide Richtungen**.
- Eine Zusicherung waehrend des Baus **korrigiert statt weggeschrieben**: „der Varianztest verwirft nie eine Variante, die hier mit der korrekten identisch ist" feuerte - bei Toleranz 1 % verwirft er auch die korrekte. Ein Treffer zaehlt jetzt nur, wenn dieselbe Toleranz die korrekte Implementierung durchlaesst. Ebenso wurde die obere Fenstergrenze neu definiert, nachdem der Guard die erste Fassung widerlegte: sie ist die Stelle, an der **der erste** Fehler zu rutschen beginnt, nicht der letzte.
- Mutationstest: **14 Mutationen, 14 gefangen, 0 entkommen**, Kontrolle gruen. Neun davon faengt `lab prose anchors` zuerst - die Karte zitiert die gerechneten Zahlen, also schlaegt jede Zahlendrift dort frueher an. Um zu messen, was der **neue** Block allein leistet, wurde er in einer Kopie der Suite ohne den Anker-Block noch einmal gegen dieselben Mutationen gefahren: er faengt **alle vierzehn selbst**, jede mit der Meldung, die die Ursache benennt.
- Pruefung: Guard-Suite 52 auf **53 Bloecke** gruen, `concept experiments` 71 auf **72 von 75** Konzeptseiten, `lab render sweep` 53 auf **54 von 62 Labs**, `lab prose anchors` 319 auf **330** Zahlen, Cache-Bump auf v81, README 61 auf 62 Labs. Kein Browsertest - in geplanten Laeufen gesperrt.
- Offen: die drei restlichen Konzepte ohne Lab (`dataset-lineage`, `copyright-licensing`, `alternative-sequence-models`) entscheiden **null** Probleme. `origin/main` steht unveraendert auf `4067294`.

## 2026-09-06 - Die zwei Streuungen, von denen die Konzeptseite nur eine kannte (geplanter Deep Review, v102)

- Kettenkopf war **v101** (`3d234bb`) auf `claude/confident-knuth-2b11ab`, der zugewiesene Worktree stand auf v99 (`2ed21e7`) - Fast-Forward, kein Merge. Kein Codex aktiv (Haupt-Checkout mtimes Juli). Neu: **`origin/main` steht jetzt auf `2ed21e7`**, die Kette ist nur noch ab v100 ungepusht.
- v101 liess nur noch Konzepte offen, die null Probleme entscheiden. **Vier neue Verdachtsmomente zuerst geprueft und verworfen:** Probleme ohne Adapter/Testbefehl (die 10 ohne sind Skripte, fuer die A1-A5 keinen vorsehen), Lecture-Abschnitte ohne Abdeckung (Abschnittsindex aus `main()` der acht Trace-PDFs; L10s zwoelf Abschnitte sind alle da), die Diagnose (12 Bereiche, jeder mit Konzept und seit v93/v100 mit Lab), und Formelkarten als Sackgasse (echt, aber als schwacher Hebel gemessen und nicht verfolgt).
- **Der Befund liegt auf 20 Punkten.** A5 verlangt an drei benoteten Stellen ein Urteil ueber Streuung - `grpo_experiments_standard_on_policy` (10 P., „how much variance there is between runs", Zielwert „averaged across random seeds"), `grpo_learning_rate` (3 P., „Based on the amount of variance you observed … decide how many random seeds you want to use") und `grpo_prompt_ablation` (3 P., „Based on the variance between runs, how confident are you in your findings?"). Entscheidendes Konzept ist fuer alle drei plus A1s vier Ablationen `benchmark-validity` - und diese Seite kannte **genau eine** Streuung: `SE = √(p(1−p)/n)` ueber die Testfaelle. Trefferzaehlung nach den Bezeichnern der anderen Rechnung: `Standardfehler` 16, `1,96` 3, **Stellen, die eine Streuung ueber Laeufe bilden: null**.
- Gegenprobe nach der v100-Regel: **negativ**, kein bestehendes Lab bildet eine Streuung ueber Laeufe. `baseline-variance` rechnet die Varianz des *Schaetzers* in einem Schritt (eine dritte, gut verwechselbare Groesse), `evaluation`/`answer-parsing`/`winrate-lc` rechnen alle drei den Stichprobenfehler.
- Neues Lab **`seed-variance`** (Modul `evaluation`, auf l12 und im A5-Block `on-policy-grpo`). Modus A bei A5s eigenen Werten: Stichprobenfehler **1,353165** gegen Seedfehler **1,500000** Prozentpunkte - fast gleich gross, keine ist die Nebensache der anderen -, gemeinsam **2,020162**, womit das Intervall der Konzeptseite **49,2917 %** zu eng ist. Beide schrumpfen an verschiedenen Hebeln (ueber 120 Rasterpunkte geprueft). **Punchline:** weil A5 alle Seeds auf derselben Validierungsmenge auswertet, mittelt sich der Eval-Anteil nicht weg - der Gesamtfehler faellt streng, erreicht die Bodenplatte 1,353165 aber nie (bei 256 Seeds noch 1,366093).
- Modus B uebersetzt das in Budget: der Preis eines Laufs wird aus A5s eigener Budgetzeile **abgeleitet und nie geraten** (zwei B200-Stunden fuer vier Seeds, also hoechstens **0,500000** je Lauf). Die vier Stunden des Sweeps kaufen **acht Laeufe**, bei drei Lernraten **zwei Seeds je Arm**, kleinster belegbarer Abstand `1,96·σ·√(2/n)` = **5,880000 Prozentpunkte** bei einem Zielwert von 25 %. Zwei Punkte aufzuloesen kostet 18 Seeds je Arm, 54 Laeufe, 27 Stunden - das **6,7500-Fache** des Budgets; jede Halbierung des Abstands vervierfacht die GPU-Stunden.
- Prosa in beiden Sprachen an zwei Stellen korrigiert: der Begriff `Stichproben-Standardfehler` und `details[1]` von `benchmark-validity` nannten `√(p(1−p)/n)` unqualifiziert „die" Unsicherheit einer gemessenen Accuracy.
- Pruefung: **Guard-Suite 53 → 54 Bloecke gruen**, Build gruen, Cache v82, README 62 → 63 Labs. Neuer Block **`seed variance`** (2.536 Checks) auf einem anderen Rechenweg als die App: Stichprobenfehler durch **termweise Aufzaehlung der Binomialverteilung** (5.379 Terme) statt geschlossen, Seedzahlen **von eins aufwaerts gezaehlt** mit der Zahl darunter als Gegenprobe, Bodenplatte ueber einen Sweep bis 4.096 Seeds, Kreuzungspunkt ueber **200.000 σ-Werte gescannt** mit beiden Seiten. `concept experiments` 87 → 88 Paare, `lab render sweep` 54 → 55 von 63, `lab prose anchors` 330 → **343** Zahlen.
- **Mutationstest: 18 Mutationen, 18 gefangen, 0 entkommen**, Kontrolle vor und nach allen Laeufen gruen. Acht faengt `lab prose anchors` zuerst; in einer Suite-Kopie ohne den Anker-Block faengt der neue Block **alle acht selbst**, jede mit der Meldung, die die Ursache benennt.
- Kein Browsertest (in geplanten Laeufen gesperrt).
- Offen: die drei Konzepte ohne Lab entscheiden null Probleme; `renderFormulaDetail` bleibt eine Sackgasse (79 Formelkarten ohne Konzept- oder Labknopf) als naechster naheliegender Zuschnitt; `origin/main` auf `2ed21e7`, v100-v102 ungepusht.

## v103 — 2026-09-07 — das Gate, das keins war
- Kettenkopf war **v102** (`6060aee`), zugewiesener Worktree **v99** — Fast-Forward. Kein Codex aktiv.
- Vier Deckungsfragen neu gerechnet und **ohne Befund** geschlossen: 124 von 124 Problemen haben auf jedem entscheidenden Konzept ein Lab; die drei Konzepte ohne Lab entscheiden null Probleme; A2 §8s 31 testlose Punkte deckt `comm-crossover` ausdruecklich ab; jede Voraussetzungskarte traegt einen Konzeptlink.
- Der Befund kam aus einer Zeile, die der Guard selbst schreibt: `LR_NO_STAGE` fuehrt **sieben Labs ohne rechnende Flaeche** namentlich. Davon traegt **`kernel-contracts` 20 Punkte** (a2:flash_forward 15, a2:flash_backward 5) und ist das **einzige Lab seines Konzepts** — Gegenprobe negativ, kein anderes Lab rechnet es.
- Das Lab hiess **„Flash-Backward Gate"** und lehrte `rowsum(dS) ≈ 0` als die Backward-Pruefung. Die Invariante ist wahr und **kein Gate**: sie folgt allein aus softmax(x+c)=softmax(x), in ihrer Herleitung kommt kein Skalenfaktor vor. Ein vergessener oder verdoppelter Faktor **1/√d** in dQ und dK laesst dS **bitgenau unveraendert** — Residuum 6,2e−17 wie bei der korrekten Implementierung, ueber sechs Toleranzen von 1e−14 bis 1e−4 gehalten. Auch eine **Richtungspruefung ist blind** (Kosinus exakt 1,000000000000), weil der Fehler ein einheitlicher Faktor ist; das Laengenverhaeltnis ist exakt **√d bzw. 1/√d**, bei A2s Head-Dimension 64 also **Faktor 8**. **dV = Pᵀ·dO** benutzt dS gar nicht und ist bei allen fuenf Varianten exakt null.
- `kernel-contracts` bekam eine rechnende Flaeche in zwei Modi (kein neues Lab): **Modus A** Grid, Randtiles, Partial-Buffer ueber 3 Formen × 3 Tilegroessen (A2s Fall: 3×3 Programs, Buffer [3,70], 4.608 Lanes fuer 2.590 gueltige Elemente, 43,7934 % maskiert); **Modus B** 3 Faelle × 5 Varianten gegen 3 Pruefungen mit Uebersichtstabelle. Die dritte Kurzcheck-Frage fragt jetzt, **welchen Fehler die Invariante grundsaetzlich nicht sehen kann**. Prosa in beiden Sprachen korrigiert (Konzeptseite: viertes `details`, zusaetzlicher Pitfall, `answers[1]`; Lab: `mental`, `misconception`, `formula`, `observe`, Symbolliste).
- Pruefung: **Guard-Suite 54 → 55 Bloecke gruen**, Build gruen, Cache v83, `LR_NO_STAGE` 8 → 7, **`lab render sweep` 55 → 56 von 63 Labs**, `panel i18n` 54 → 55 Panels, Laborzahl unveraendert 63. Neuer Block **`flash backward gate`** (292 Checks) auf einem anderen Rechenweg: jeder Gradient durch **zentrale finite Differenzen** von L=Σ(O⊙dO) neu gebildet (besser als 1e−7 auf dQ, dK, dV in allen drei Faellen), Gridachsen Tile fuer Tile hochgezaehlt statt aus `ceil()` gelesen.
- **Mutationstest: 18 Mutationen, 17 gefangen, 1 inert.** Der erste Lauf liess **sechs** entkommen; fuenf waren echte Guard-Luecken: **vier Render-Escapes derselben Art** (der Block prueste das Gerechnete, nie die gedruckte Zelle — vertauschte Ledger-Zellen und ein nach der falschen Achse indizierter Partial-Buffer blieben unsichtbar) und **eine Definitionsluecke** (Residuum als Summe statt Maximum der Betraege; zwei Zeilen +a/−a haetten sich zu null gekuerzt). Dabei war **die Zusicherung falsch statt der Code**: die erste Fassung behauptete, die Summe koenne das Maximum nicht ueberschreiten — mehrere gleichsinnige Zeilen tun genau das. Die abgeschaltete kausale Maske blieb unbemerkt, weil jede andere Aussage auch unmaskiert gilt; der Block verlangt jetzt einen maskierten Fall und zaehlt die genullten Gewichte ab.
- Die inerte Mutation ist **gemessen**: der MINSTD-Multiplikator verschiebt 12 von 15 angezeigten dQ-Fehlern und laesst jedes Verdikt unveraendert (Skalenverhaeltnisse bleiben exakt {2; 0,5}, jede falsche Variante bleibt falsch). Der Fall ist absichtlich beliebig.
- Kein Browsertest (in geplanten Laeufen gesperrt).
- Offen: **sechs Labs ohne rechnende Flaeche** (~38 Punkte), naechster `pytorch-debugger` (16,5, einziges Lab von `pytorch-state`), dann `distributed-runtime` (10) und `transformer-ledger` (8); die drei Konzepte ohne Lab entscheiden null Probleme; `renderFormulaDetail` bleibt eine Sackgasse; `origin/main` steht auf `2ed21e7`, **v100 bis v103 ungepusht**.


## 2026-09-11 - Zwei Skalen unter einem Argumentnamen (geplanter Deep Review, v107)

- Ausgangslage: zugewiesener Worktree auf v99, Kettenkopf auf v106 (`76da558`,
  `claude/gracious-spence-d2e4d4`) - Fast-Forward, kein Merge. Kein Codex aktiv.
  `origin/main` steht weiter auf `2ed21e7`; v100 bis v107 sind ungepusht.
- Gewaehlter Hebel: `rlvr-system-transfer` (2,5 Punkte, einziges Lab von `rlvr-systems`,
  das `a5:grpo_train_step_off_policy` entscheidet). Beleg aus dem Handout, nach den Zahlen
  gegreppt: `cliprange = 3e-4` fuer GSPO kam in der App nicht vor (die eine Fundstelle war
  eine SFT-Lernrate), die Clip Fraction, die §6.4 zu loggen und zu vergleichen verlangt,
  wurde nirgends gerechnet, und der 32-fache Plan (256 gegen 8) auch nicht.
- Befunde: bei train_batch_size = group_size = 8 ist jeder der 32 Schritte genau eine
  Promptgruppe - bei p = 0,9 tragen 13,7750 von 32 Schritten keinen Gradienten, und AdamW
  zieht trotzdem weiter. Und cliprange traegt zwei Skalen: GSPO mit 3·10⁻⁴ clippt im Modell
  138-mal mehr Token als grpo mit 0,2 (28,60 % gegen 0,2071 %), weil sein Ratio ein
  Mittelwert ueber die Antwort ist und es ganze Antworten clippt; derselbe Wert 0,2 an GSPO
  haelt dessen Clip Fraction bei jedem Schritt auf null. Richtung gegen das GSPO-Paper
  (arXiv 2507.18071, §5.2) geprueft: zwei Groessenordnungen mehr geclippte Token.
- Das Lab bekommt eine rechnende Flaeche in zwei Modi (Plan exakt, Clip Fraction als
  ausgewiesenes Driftmodell), drei neue Kurzcheckfragen; Konzeptseite `rlvr-systems` um ein
  Detail, einen Pitfall und eine Check-Frage erweitert; im Lab `offpolicy-clip` nennt das
  Symbol ε jetzt die GSPO-Vorgabe.
- Guard-Suite 58 -> 59 Bloecke gruen, neuer Block `clip fraction` auf einem anderen
  Rechenweg (Plan durch Ablaufen der Liste, leere Schritte durch alle 256 Reward-Ausgaenge,
  Clipping durch beide Terme des min, s als Produkt, Rauschen aus dem Seed neu gezogen).
  `lab render sweep` 59 -> 60 von 63 Labs, `lab prose anchors` 400 -> 407, `LR_NO_STAGE`
  4 -> 3. Cache-Bump auf v87 (4 Stellen).
- Mutationstest: 48 Mutationen, 48 gefangen gegen die volle Suite; gegen den neuen Block
  allein 47 von 48 - die fehlende (gelöschte englische Übersetzung) ist Sache von
  `renderer i18n`, das sie fängt. Kontrolle vor und nach beiden Läufen grün.
- Kein Browsertest - in geplanten Laeufen gesperrt.

## 2026-09-10 - Die Abgabe war nie eine Zahl (geplanter Deep Review, v106)

- Ausgangslage: zugewiesener Worktree auf v99, Kettenkopf auf v105 (`a9d63be`,
  `claude/eloquent-shirley-4d30c2`) - Fast-Forward, kein Merge. Kein Codex aktiv.
  `origin/main` steht weiter auf `2ed21e7`; v100 bis v106 sind ungepusht.
- Gewaehlter Hebel: `transformer-ledger`. **Die Zahl des Vorgaengerreports wurde dabei
  korrigiert**: v105 nannte 8 Punkte, aber das sind `a1:transformer_lm` (3) plus
  `a1:transformer_accounting` (5), und beim ersten entscheidet `transformer-block`, das
  sein eigenes Lab hat. Der ehrliche Wert ist **5** - und bleibt der groesste offene
  Posten, weil `transformer_accounting` das groesste schriftliche Problem in ganz A1 ist.
- Der Beleg kam aus dem Handout, nicht aus der Kennzahl: A1 §3.4 verlangt **fuenf** Abgaben
  ((a) Parameter und FP32-Speicher eines GPT-2-XL-foermigen Modells, (b) die Liste der
  Matmuls samt Summe, (c) der teuerste Teil, (d) dieselbe Rechnung fuer small/medium/large
  ausdruecklich *als Anteil am Gesamtwert* plus die Richtung ihrer Verschiebung, (e) XL bei
  Kontextlaenge 16.384). Das Lab stellte drei Auswahlfragen zu einem Spielzeugfall und
  rechnete nichts; **keine der vier GPT-2-Groessen kam irgendwo in der App vor**, die Zahl
  16.384 als Kontextlaenge nirgends. Von fuenf Abgaben war keine bedient.
- Befund A: der quadratische Term wird mit der Modellgroesse **unwichtiger**, nicht
  wichtiger. Bei T = 1024 faellt der Anteil der Attention-Scores von 13,2539 % (small) auf
  9,1596 % (XL), weil ihr Verhaeltnis zu den Projektionen exakt 4LT²D / 8LTD² = T/(2D) ist -
  L kuerzt sich vollstaendig heraus. „Quadratisch" heisst quadratisch in der Sequenzlaenge,
  nicht in der Modellgroesse; wer das verwechselt, beantwortet (d) genau falsch herum. Der
  LM Head faellt daneben von 27,1037 % auf 4,6828 %. Erst die Kontextlaenge dreht es um, und
  die Schwellen stehen in Einheiten der Breite: T = 2D gegen die Projektionen, T = 1,5·F ≈ 4D
  gegen SwiGLU. Bei T = 16.384 tragen die Scores in XL 61,7344 %, und die Summe waechst um
  Faktor 37,9831 bei nur sechzehnfachem T.
- Befund B: die Abkuerzung „Forward-FLOPs = 2 · Parameter · Token" macht **drei** Fehler auf
  einmal - das Eingabe-Embedding als Matmul gezaehlt (2TVD), die RMSNorm-Gains als Matmul
  gezaehlt (2TD(2L+1)), und 4LT²D fehlt ganz. Zwei zu viel, einer zu wenig, Nullstelle bei
  **T\* = (V + 2L + 1)/(2L)** - einer Kontextlaenge, in der keine Modellbreite vorkommt. Fuer
  GPT-2 medium sind das 1.048,0417 und damit 2,3468 % neben der Kontextlaenge, die das
  Handout selbst vorgibt: dort liest die Abkuerzung auf 0,2915 % genau, also ausgerechnet in
  der Zelle, in der man sie am ehesten gegenprueft. Bei XL und 16.384 liest sie 0,4024 des
  wahren Werts. Selbst repariert bleibt sie inexakt - uebrig bleiben genau die Norm-Gains.
- Nebenbefund: `num_heads` steht in allen vier Konfigurationen des Handouts und kommt in
  keiner der beiden Formeln vor (H Heads · 2T²·(D/H) = 2T²D); d_head ist bei allen vier
  GPT-2-Groessen exakt 64. d_ff nennt A1 nur fuer XL, und genau eine der vier Breiten geht
  ohne Rundung auf. Unter A1s Architektur hat GPT-2 XL 1.640.452.800 Parameter, nicht die
  ueblich zitierten 1,5 Milliarden.
- Das Lab bekommt eine rechnende Flaeche in zwei Modi ueber fuenf Modelle × fuenf
  Kontextlaengen. Modus A ist die Stueckliste fuer (a), (b) und (c) samt drei
  Speicher-Lesarten und der Abkuerzung in drei Stufen mit ihrer Fehlerzerlegung; Modus B sind
  die Anteile fuer (d) und (e) samt der drei Schwellen. Drei neue Kurzcheckfragen auf den
  Befund. Konzeptseite `transformer-ledger` in beiden Sprachen um ein `details`-Element,
  einen Pitfall und eine Check-Frage erweitert - sie beschrieb den Ledger vorher richtig und
  nannte keine einzige Zahl ueber die Anteile.
- Guard-Suite 57 -> 58 Bloecke gruen, neuer Block `ledger shares` (773 Checks) auf einem
  anderen Rechenweg als die App: der Forward Pass Matmul fuer Matmul und Head fuer Head
  durchlaufen, das Parametertotal aus einer benannten Stueckliste, jede Schwelle durch
  Abtasten von T mit beiden Seiten gehalten, die Nullstelle gesucht statt ausgewertet. Jede
  Behauptung in beiden Richtungen: der Score-Anteil muss ueber die Groessen fallen und ueber
  die Kontextlaengen steigen; H kuerzt sich heraus, nachgewiesen durch erneutes Durchlaufen
  mit jedem Teiler von d_model. `lab render sweep` 58 -> 59 von 63 Labs, `lab prose anchors`
  58 -> 59 Karten, `panel i18n` 57 -> 58 Panels, `LR_NO_STAGE` 5 -> 4. Cache-Bump auf v86
  (4 Stellen). Laborzahl unveraendert 63 - es kam kein Lab dazu, eines wurde rechnend.
- Mutationstest: **42 Mutationen, 42 gefangen, 0 entkommen, 0 inert.** Der erste Lauf
  (30 Mutationen) liess **vier** entkommen, und alle vier waren echte Luecken: (1) die vier
  GPT-2-Konfigurationen waren an nichts gebunden - GPT-2 large liess sich auf 32 Layer
  umschreiben, weil jede Zahl darunter aus L gerechnet wird und in sich stimmig bleibt;
  (2) **der Kurzcheck konnte genau den Irrtum zertifizieren, den das Lab aufbricht** - der
  Antwortschluessel fuer Frage 2 liess sich von „faellt" auf „steigt" drehen, ohne dass ein
  Guard es bemerkte; (3) der Spielzeugfall liess sich in die Vier-Groessen-Tabelle
  einschleusen, weil der Guard jede erwartete Zeile prueft und blind fuer eine ueberzaehlige
  war; (4) `tlShortcutFor` gab T* als `exactAt` zurueck, obwohl nur `tlThresholds.exact`
  gerendert wird - dieselbe Konstante an zwei Stellen, eine davon tot. Die ersten drei sind
  jetzt abgesichert (Konfigurationen und ihre Beschriftungen gegen die Handout-Tabelle
  gepinnt; der akzeptierte Antwort-Dreier aus der Seite gelesen und gegen die Rechnung
  gehalten, die groesste Anteilsdifferenz *gesucht* statt benannt, samt Auflösungspfad; alle
  sechs Ankertypen gezaehlt), die vierte **entfernt statt abgesichert** und die verbliebene
  Konstante danach mit zwei eigenen Mutationen gegengeprueft. Zehn weitere Mutationen gegen
  genau die neuen Pruefungen: alle gefangen. Kontrolle vor und nach jedem Lauf gruen.
- Kein Browsertest (in geplanten Laeufen gesperrt).
- Offen: **vier Labs ohne rechnende Flaeche**, naechster `rlvr-system-transfer` (2,5),
  danach `policy-loss-tracer` (1); `scaling-transfer` und `moe-routing` entscheiden null
  Punkte nach der v100-Regel. Die drei Konzepte ohne Lab entscheiden weiterhin null
  Probleme; `renderFormulaDetail` bleibt eine Sackgasse (79 Formelkarten ohne Konzept- oder
  Labknopf); `origin/main` steht auf `2ed21e7`, **v100 bis v106 ungepusht**.


## 2026-09-09 - Dieselbe Messung, zwei entgegengesetzte Saetze (geplanter Deep Review, v105)

- Ausgangslage: zugewiesener Worktree auf v99, Kettenkopf auf v104 (`f328637`,
  `claude/mystifying-cannon-664e47`) - Fast-Forward, kein Merge. Kein Codex aktiv.
  `origin/main` steht weiter auf `2ed21e7`; v100 bis v105 sind ungepusht.
- Gewaehlter Hebel: `distributed-runtime`, das einzige Lab seines Konzepts und damit
  entscheidend fuer 10 Punkte (a2:distributed_communication_single_node 5,
  a2:naive_ddp 5). Die Zahl wurde aus HANDOUT_PROBLEMS, PROBLEM_CONCEPTS und
  LAB_CONCEPTS neu gerechnet statt aus dem Vorgaengerreport uebernommen; dieselbe
  Messung reproduziert v104s 16,5 fuer `pytorch-state` als Kontrolle. Das Lab war ein
  Quiz aus drei Auswahlfragen ohne eine gerechnete Zeile.
- Befund A: eine gemessene All-Reduce-Zeit traegt zwei Bandbreiten, und sie stuetzen
  entgegengesetzte Saetze. Bei 1024 MiB im Node faellt S/T von d=2 auf d=6 um 40,4967 %,
  die Busbandbreite um 0,8278 % - die Leitung ist gleich ausgelastet, der Ring bewegt nur
  mehr. Bei 1 MiB faellt auch die Busbandbreite (61,8617 %), weil 81,1019 % der Zeit reine
  Latenz sind; die flache Lesart gilt also nicht immer. Die Grenze liegt bei S* = a*d*b,
  aus der sich der Ringfaktor 2(d-1) vollstaendig herauskuerzt. Dazu die Messfalle:
  ohne torch.cuda.synchronize() misst der Timer die Enqueue-Zeit, also in jeder Zelle
  dieselbe Konstante - die kleinste Zeile liest dabei 209,7152 statt 85,0415 GB/s und
  bleibt unter der Bandbreite der Verbindung, besteht also jede Plausibilitaetspruefung.
- Befund B: A2 verbessert naive_ddp zweimal, und die beiden sind sehr verschieden viel
  wert. Auf der Konfiguration des Handouts (xl, 1 Node x 2 GPUs) liegen bei naive_ddp
  32,2372 % des Schritts frei; Zusammenfassen zu einem flachen All-Reduce nimmt davon
  8,7368 % (und ist exakt die Latenz der 290 entfernten Aufrufe), Vorziehen ins Backward
  nimmt 99,2843 % - ohne ein Byte weniger zu bewegen. Uebrig bleiben 0,2376 ms, und das
  ist bitgenau das All-Reduce des Embedding-Gradienten, der vor dem Ende des Backward Pass
  gar nicht existiert. Zwischen Nodes bringt derselbe Overlap nur 12,3095 %, weil dort die
  Kapazitaetsgrenze bindet; dort gewinnen erst Buckets zu 250 MiB.
- Gebaut: `distributed-runtime` behaelt seinen Kurzcheck und bekommt eine rechnende
  Flaeche in zwei Modi - Modus A die 4x3-Tabelle aus A2 5.1.1 mit Zeit, algbw, busbw,
  Latenzanteil, Regimemarkierung, Crossover und einem Schalter fuer den unsynchronisierten
  Timer; Modus B das xl-Modell (291 Gradiententensoren, 226 Matrizen, 65 RMSNorm-Gains,
  3.406.809.600 Parameter) gegen sechs Zeitplaene mit Collectives, Kommunikationszeit,
  freiliegender Zeit und beiden Untergrenzen. Zwei neue Kurzcheckfragen auf den Befund.
- Konzeptseite `distributed-runtime` in beiden Sprachen um ein viertes `details`-Element,
  zwei Pitfalls und eine Check-Frage samt Antwort erweitert.
- Guard-Suite 56 -> 57 Bloecke gruen, neuer Block `ddp schedule` (975 Checks) auf einem
  anderen Rechenweg als die App: die Ringkosten Runde fuer Runde statt geschlossen, der
  Zeitplan als explizite Belegungsliste der Leitung statt als laufendes max(), das
  Parametertotal aus einer Stueckliste, der Crossover durch Bisektion. `lab render sweep`
  57 -> 58 von 63 Labs, `lab prose anchors` 57 -> 58 Karten, `LR_NO_STAGE` 6 -> 5.
  Cache-Bump auf v85 (4 Stellen). Laborzahl unveraendert 63.
- `panel i18n` erweitert: der Guard sah nur inline gebaute Panels und damit zwei Labs gar
  nicht (pytorch-debugger, distributed-runtime). Jetzt 55 -> 57 Panels, 995 -> 1017
  Textknoten - und er fand sofort einen untersetzten String.
- Mutationstest: 22 Mutationen, 22 gefangen, 0 entkommen. Der erste Lauf liess drei
  entkommen, zwei davon echte Luecken: `lastCost`/`lastBytes` lasen sich auf den *ersten*
  Bucket umschreiben, ohne dass etwas anschlug, weil lm_head und Embedding beide V*D gross
  sind; und die deklarierte Bucketgroesse eines Zeitplans war an nichts gebunden, sodass
  "25 MiB (PyTorchs Default)" 250 MiB rechnen konnte. Beide Felder werden jetzt gegen die
  Zeitleiste gehalten, und jedes Label wird gegen seinen eigenen Wert geprueft. Die dritte
  (`idle` verworfen) war inert, weil das Feld nirgends gelesen wurde - es wird jetzt gegen
  die Zeitleiste geprueft und ist damit gefangen. Kontrolle vor und nach allen Laeufen gruen.
- Kein Browsertest - in geplanten Laeufen gesperrt. Ersatz: alle Zustaende beider Modi in
  beiden Sprachen headless gerendert und gelesen.

## 2026-09-08 - Der Test, den PyTorch selbst nicht bestehen laesst (geplanter Deep Review, v104)

- Ausgangslage: zugewiesener Worktree auf v99, Kettenkopf auf v103 (`90c76c2`,
  `claude/nostalgic-rubin-6ddab0`) - Fast-Forward, kein Merge. Kein Codex aktiv.
  `origin/main` steht weiter auf `2ed21e7`; v100 bis v104 sind ungepusht.
- Gewaehlter Hebel: `pytorch-debugger`, das einzige Lab von `pytorch-state` und damit
  entscheidend fuer 16,5 Punkte (a1:linear 1, a1:embedding 1, a1:checkpointing 1,
  a1:training_together 4, a5:aggregate_loss_across_microbatch_sequence 0,5,
  a5:grpo_train_step_standard_on_policy 5, a5:sft_script 4). Bis v103 fuenf Auswahlfragen
  ohne eine einzige gerechnete Zeile. Gegenprobe nach der v100-Regel: kein anderes Lab
  fuehrt das Konzept.
- Befund: ein Untermodul in einer Python-Liste statt in einer nn.ModuleList ist im Forward
  Pass wertgleich - es fehlt allein in der Inventur. Fuenf wertfoermige Pruefungen bestehen
  deshalb bei allen vier Fehlern, darunter `load_state_dict(strict=True)`, das genau deshalb
  blind ist, weil es zwei Schluesselmengen vergleicht, denen dieselben Eintraege fehlen.
  Alle vier fangen nur `.to(device)` und der Werte-Rundlauf ueber Speichern und Laden; ohne
  zweites Geraet laeuft davon nur der Rundlauf. Die Parameterzahl gegen die Formel P faengt
  drei der vier und ist blind genau beim Buffer.
- Das Lab bekommt eine rechnende Flaeche in zwei Modi. Modus A stellt fuenf
  Speichervarianten denselben acht Pruefungen gegenueber; Modus B teilt die
  A1-Parameterformel P=2VD+L(4D²+3DF+2D)+D in registrierte und stillgelegte Gruppen auf.
  Bei A1 §7.2.1 (V=10000, D=512, F=1344, L=4) frieren 12.455.936 von 22.696.448 Parametern
  ein - 54,8806 Prozent, und der Loss sinkt trotzdem.
- Die Zahlen des Labs wurden gegen echtes PyTorch 2.11 gehalten: dieselben fuenf Varianten,
  dieselben Gewichte, Uebereinstimmung auf sechs Nachkommastellen bei jeder Variante.
- Konzeptseite `pytorch-state` in beiden Sprachen um ein viertes `details`-Element und einen
  vierten Pitfall erweitert; beide nennen die Blindheit von strict=True ausdruecklich.
- Guard-Suite 55 -> 56 Bloecke gruen, neuer Block `state contract` (286 Checks) auf einem
  anderen Rechenweg als die App: Gradienten durch zentrale finite Differenzen, Parametertotal
  aus einer Stueckliste Matrix fuer Matrix. `lab render sweep` 56 -> 57 von 63 Labs,
  `lab prose anchors` 56 -> 57 Karten, `LR_NO_STAGE` 7 -> 6. Cache-Bump auf v84 (4 Stellen).
  Laborzahl unveraendert 63 - es kam kein Lab dazu, eines wurde rechnend.
- Mutationstest: 20 Mutationen, 18 gefangen, 2 inert mit gemessenem Grund. Zwei echte
  Luecken gefunden und geschlossen (der Guard leitete seine Erwartung aus `variant.registered`
  ab und verglich sie gegen eine App, die dasselbe Feld liest; und die Schluesselmengen-
  Vergleichung liess sich auf einen Laengenvergleich abschwaechen, ohne dass eine Variante
  das gezeigt haette). Kontrolle vor und nach allen Laeufen gruen.
- Kein Browsertest - in geplanten Laeufen gesperrt.

## 2026-09-12 - Die Einbahnstrasse im Tafelwerk (geplanter Deep Review, v108)

- Ausgangslage: zugewiesener Worktree auf v99, Kettenkopf auf v107 (`cccf802`,
  `claude/wonderful-poincare-a87812`) - Fast-Forward, kein Merge. Kein Codex aktiv.
  `origin/main` steht weiter auf `2ed21e7`; v100 bis v108 sind ungepusht.
- Gewaehlter Hebel: `renderFormulaDetail`, von v107 als groesster struktureller Posten
  benannt - 79 Formelkarten ohne Konzept- oder Labknopf.
- Vorpruefung, drei Fragen. (1) Fehlen Inhalte? Nein: alle 79 Karten tragen Zweck, gerechnetes
  Beispiel, Pitfall, Selbstcheck und ueber FORMULA_ANSWERS eine Musterloesung. (Der erste
  Zaehlversuch meldete 79 Karten ohne Antwort, weil er die Zuweisung aus Zeile 4347 nicht
  mitausgefuehrt hatte - Muster 4: erst belegen, dass die Pruefung reale Daten sieht.)
  (2) Ist es eine Sackgasse? Ja, und schlimmer als gedacht: renderFormulaDetail rief
  `bindOpeners` gar nicht auf. (3) Braucht der Rueckweg eine neue Tabelle? Nein:
  CONCEPTS[].formulas ist die vom Autor gesetzte Beziehung, die conceptFormulaIds auf der
  Konzeptseite schon in der Gegenrichtung rendert.
- Gemessen: 79 von 79 Formelkarten erreichen mindestens ein Konzept, 77 davon mindestens ein
  Lab. Die zwei ohne Lab (`ssm-recurrence`, `diffusion-generation`) haengen an
  `alternative-sequence-models`, das `concept experiments` bereits als eines der drei Konzepte
  ohne Experiment fuehrt - das Repo hatte den Fall also schon entschieden.
- Gebaut: `formulaConcepts` (die Inversion) und `formulaRouteMarkup` (je Konzept eine Zeile mit
  Titel, Heimat-Badge aus `prerequisiteConceptHome` und Summary, darunter die Experimente als
  "Ueben: ..."-Knoepfe), aufgerufen nach dem Selbstcheck, plus `bindOpeners(el)`. 29 Zeilen in
  index.html. Wirkung: 133 Konzeptzeilen und 157 Uebungsknoepfe auf 79 Karten; 59 von 63 Labs
  und 69 von 75 Konzepten sind jetzt von einer Formelkarte aus erreichbar.
- Guard-Suite 59 -> 60 Bloecke gruen, neuer Block `formula route` (790 Checks): die Inversion in
  beiden Richtungen je Karte, die Labs pro Zeile aus LAB_CONCEPTS im Pruefer selbst statt ueber
  die App-Funktion, das vollstaendige Markup-Fragment statt des Vorkommens, alle 75
  Heimat-Etiketten unabhaengig nachgerechnet, die Ausnahmemenge abgeleitet statt gelistet (mit
  Abbruch, wenn sie leer ist), und Aufrufstelle samt `bindOpeners`. Cache-Bump auf v88
  (4 Stellen). Laborzahl, Konzeptzahl und Formelzahl unveraendert.
- Mutationstest: 19 Mutationen, 19 gefangen, 0 entkommen, 0 inert - alle 19 vom neuen Block
  allein (Suite-Kopie mit den aelteren Bloecken auf `void` statt `throw`). Drei waren im ersten
  Lauf inert, weil ihr Anker auch in `conceptCard` steht; mit dem laengeren, eindeutigen
  Fragment neu gefahren und gefangen. Kontrolle vor und nach jedem Lauf gruen.
- Kein Browsertest - in geplanten Laeufen gesperrt. Ersatz: alle 79 Karten in beiden Sprachen
  headless gerendert und auf Tag-Balance, undefined, Platzhalter und deutsche Rueckstaende im
  englischen Render geprueft.

## 2026-09-12 - Das Tafelwerk schwieg ueber den Anfang des Kurses (geplanter Deep Review, v109)

- Status: abgeschlossen. Kettenkopf war nicht der zugewiesene Worktree: dieser stand auf
  `2ed21e7` (v99), der Kopf auf `b2aa46a` (v108). Neuer Branch `claude/deep-review-v109` von
  dort, kein Merge, keine fremde Session aktiv.
- Hebel 3 aus v108 geprueft und als Inhalts- statt Wegeluecke bestaetigt: die Module
  `tokenization` (Lecture 1) und `data` fuehrten `formulas:[]`, obwohl A1s
  `tokenizer_experiments` (4 Punkte), A4s `filter_data` (6) und `tokenize_data` (2) genau an
  diesen Groessen haengen - zusammen 12 Aufgabenpunkte ohne eine einzige Formelkarte. Lecture 1
  definiert `get_compression_ratio` im eigenen Trace und haelt `assert compression_ratio == 1`
  fest. Nach den Zahlen der Handouts gegriffen, nicht nach ihren Woertern.
- Gebaut: drei Karten. `compression-ratio` (neue Kategorie Tokenisierung, Quellen l01/a1) mit
  `r = num_bytes / num_tokens`, der Umkehrung und der Plattenfolge `2/r`; `corpus-throughput`
  (Daten, l13/a1/a4), das mit derselben Rechnung A1s Pile-Frage (825 GB, 9,549 Tage bei 1 MB/s)
  und A4s CC-Dump-Frage beantwortet; `cascade-yield` (Daten, l13/a4) mit Ausbeute und der
  Zurechnung, die A4 als Deliverable verlangt (51,02 / 38,27 / 7,65 / 3,06 %). Verdrahtet ueber
  `CONCEPTS[].formulas` und die kuratierten Listen von l01 und l13.
- Wirkung: 79 -> 82 Karten, 21 -> 22 Kategorien, und alle **63 von 63 Labs** sind jetzt von
  einer Formelkarte aus erreichbar (vorher 59) - die vier Waisen `bpe`, `bpe-encode`,
  `data-pipeline` und `pipeline-yield` haben ihren Weg.
- Drei Korrekturen, die die Pruefung erzwungen hat: (1) `embedding-params` waere still vom Pfad
  gefallen, weil es nur als Fallback-Primer erreichbar war; statt es auf l01 zu kuratieren
  (Lecture 1 leitet `V*D` nirgends her, und die Karte steht schon auf der Liste reparierter
  Falschzitate) wurde die vierte geplante Karte `token-storage` fallen gelassen und ihr
  uint16-Inhalt in `compression-ratio` gefaltet. (2) Die eigene Musterloesung behauptete
  "Faktor 625 in den Paaren"; exakt sind es 631,0606, also steht jetzt "rund" da und der Guard
  misst die Rundungsguete. (3) Zwei Mutationen entkamen dem ersten Entwurf, weil das Vorkommen
  statt des Orts geprueft war ("1.0000" steht zweimal im selben pitfall, "60000" ist Teilstring
  von "600000"); beide Pruefungen sind jetzt an ihre Umgebung gebunden, und die Ankunftsmengen
  je Stufe werden zusaetzlich gelesen.
- Guard-Suite 60 -> 61 Bloecke gruen, neuer Block `corpus arithmetic` (4084 Checks): Lecture 1s
  String wird im Pruefer aus `CR_TEXTS` neu kodiert statt abgeschrieben, die uint16-Schwelle
  ueber 4000 Werte von r in beide Richtungen gescannt (1999 wachsen, 2000 schrumpfen, 1 trifft
  sie exakt), die Kaskade Stufe fuer Stufe gelaufen statt geschlossen, die Reihenfolge-Behauptung
  ueber alle 24 Permutationen bewiesen (eine Menge, 8 Zurechnungen) mit Abbruch ohne
  Mehrfachueberdeckung, und die Eingaben der Karte selbst verankert. Cache-Bump auf v89
  (4 Stellen), README auf 82 Formeln.
- Mutationstest: 32 Mutationen, 32 gefangen, 0 entkommen, 0 inert. Gefahren gegen eine
  Schlankfassung der Suite aus Setup + neuem Block allein (0,25 s je Lauf) statt gegen die
  `void`-Kopie - ein Fang kann damit keinem aelteren Block gehoeren. Kontrolle vor und nach
  jedem Lauf gruen.
- Kein Browsertest - in geplanten Laeufen gesperrt. Ersatz: die drei Karten in beiden Sprachen
  auf alle 11 Felder, deutsche Rueckstaende, undefined, Platzhalter und gleiche vars-Laenge
  geprueft; `formula route` (820 Checks), `content numerals` und `worked steps` tragen sie mit.

## 2026-09-13 - Der verlorene Zweig: der Backward Pass, den die Kette abgeworfen hatte (geplanter Deep Review, v110)

- **Der Befund kam aus der Ahnenpruefung, nicht aus dem Inhalt.** `git merge-base --is-ancestor`
  ueber alle Branch-Spitzen gegen den Kettenkopf `4b9fcce` (v109) liess **genau eine** Spitze
  uebrig: `454630e`, ein **zweites v72** ("der Backward Pass hoert auf, ein Satz Prosa zu sein"),
  parallel zu dem v72, das die Kette aufgenommen hat (`6d043f3`, der Schrittzaehler). Sein Inhalt
  war seit dem 14. August **lautlos verloren**: `grep -c ffn-backward` gab auf dem Kettenkopf 0.
- **Was fehlte, entscheidet drei Probleme.** A2 §8.2 druckt den FFN-Backward als Gleichungen
  (24)-(30) und laesst sie dreimal wiederverwenden: `data_parallel_calcs` (a) verlangt die
  Backward-FLOPs mit Begruendung, `tp_calcs` (a) verlangt **dieselben Gleichungen mit
  geshardeten Gewichten** ("Feel free to reference the non-sharded backward pass in Section 8.2
  and modify it"), `gradient_checkpointing` die Frage, welche von ihnen eine gespeicherte
  Aktivierung liest. Auf dem Kettenkopf hatte die Plattform fuer "dx₁", "dx₂", "W₃ᵀ" und
  "f'(" **je 0 Treffer**. Das Lab `comm-crossover` rechnet mit `(pass==="fwd"?6:12)` - die 12 ist
  fest eingetippt, also genau die Zahl, die das Handout herleiten laesst. Und der Faktor 2 hinter
  jeder der **38** Stellen, an denen die Plattform 6ND benutzt, stand in einem einzigen
  Nebensatz: "etwa 2ND_tokens fuer den Forward Pass und etwa doppelt so viel zusaetzlich fuer den
  Backward Pass". Lecture 2 rechnet ihn dagegen Term fuer Term vor (2x `2*B*D*K`, dann
  `(2 + 2) * B * D * D`, Schluss "Forward: 2, Backward: 4, Total: 6").
- **Geborgen statt neu gebaut.** Merge von `454630e` in den Kettenkopf: 11 Konflikte, alle an den
  bekannten Stellen. README/sw.js/`?v=` waren reine Versionskollisionen (HEAD gewinnt, danach
  Bump auf v90); `i18n-en.js` und die Guard-Suite waren **Anhaenge an dasselbe Dateiende**, also
  Vereinigung - und anders als 2026-09-04 endete die HEAD-Seite hier **mit** ihrer schliessenden
  Klammer, der Zweig der Gegenseite ist ein Block auf oberster Ebene, es fehlte keine. In
  `index.html` war HEAD in **allen sechs** Huenken die Obermenge; die Gegenseite steuerte nur
  `ffn-backward` in zwei Listen bei (`a3:synthetic-isoflops`, `OBJECTIVE_LAB_IDS`).
- **Drei Integrationsluecken, die erst die juengeren Guards sahen.** Das Lab ist 37 Commits
  aelter als der Kopf und verletzte drei Zusicherungen, die es zu seiner Zeit nicht gab:
  (1) `fbNumber` formatierte mit `toFixed` statt `fixedNum` - der deutsche Render haette Punkte
  gedruckt (Guard `decimal separator`); (2) `LAB_CONCEPTS` hatte keinen Eintrag, das Lab waere
  von keiner Konzeptseite aus angeboten worden; (3) ein `aria-label` blieb fuer den englischen
  Leser deutsch (Guard `attribute i18n`, seit v92). Dazu **eine, die kein Guard sah**: `fbExp`
  druckte die Abweichung mit `toExponential`, dessen Punkt der deutsche Sweep nie erreicht hat -
  jetzt locale-bewusst wie die beiden einzigen Stellen, die es schon waren.
- **Was das Lab nun rechnet.** Modus A laeuft die sieben Gleichungen an einem 2x3x4-Fall und
  prueft **jeden der vier Gradienten gegen eine zentrale Differenz auf dem Forward Pass allein**
  (2,71e-11). Die Falle: der Regelsatz `noBranch` - der zweite Pfad in Gleichung (27) vergessen -
  laesst dW₁, dW₂ und dW₃ **exakt richtig** (1e-11) und bricht nur dx (3,4e-1). Wer nur
  `W.grad` testet, sieht gruen. Modus B listet die Matmuls einzeln, 2 vorwaerts und 4 rueckwaerts,
  und liefert auf allen fuenf Rechenfaellen 2,0000 / 4,0000 / 6,0000 je Parameter je Token - C
  ≈ 6ND ist damit **gerechnet statt zitiert** -, dazu der Aktivierungssatz (x, h₁) mit
  `checkpoint` gegen +33,33 % Compute und Lecture 2s 70B-Frage: 47,98 / 95,95 / 143,93 Tage.
- Guard-Suite **61 -> 62 Bloecke gruen**, Labs 63 -> 64, Cache-Bump auf **v90** (4 Stellen),
  README auf 64 Labs. Der `lab render sweep` deckt jetzt **61 von 64** statt 60 von 63 Labs ab,
  die `corpus arithmetic`-Zusicherung "alle Labs von einer Formelkarte erreichbar" haelt bei 64.
- **Mutationstest gegen die Schlankfassung** (Setup bis `englishFormulas` plus nur der geborgene
  Block, 0,29 s je Lauf): **10 Mutationen, 10 gefangen, 0 entkommen, 0 inert**, Kontrolle vor und
  nach dem Lauf gruen. Mutiert wurden die Gleichungen selbst (fehlendes Transponat in (24),
  f statt f' in (26), fehlender x₂-Faktor, fehlender zweiter Pfad in (27), f(x₁) -> x₁ in (25),
  dW₂ aus dx₁ in (29), SiLU -> Sigmoid) sowie die FLOP-Zaehlung (2mkn -> mkn, dx-Matmul aus dem
  Ledger) und die Bytebreite.
- **Kein Browsertest** - in geplanten Laeufen gesperrt. Ersatz: alle **26 Zustaende** (4 Regelsaetze
  x 4 Gradienten, 5 Rechenfaelle x 2 Regeln) in **beiden Sprachen** headless gerendert, auf
  `undefined`/`NaN`, uninterpolierte Platzhalter, Tag-Balance und deutsche Rueckstaende geprueft.
  Der Scanner wurde vorher als **sehend belegt** - und die erste Fassung fiel dabei durch: ihre
  Wortliste kannte "Zuerst Lecture 2s eigenes Beispiel" nicht. Die Rueckstandspruefung liest
  seitdem **die Uebersetzungsmap selbst** statt einer Wortliste, damit sie nicht ueber jede
  Schreibweise schweigt, die sie nicht kennt.

## 2026-09-16 - Das Lab, das rechnen liess, ohne zu rechnen (geplanter Deep Review, v113)

- Status: abgeschlossen. Worktree stand auf v99, Kettenkopf auf v112 (`371338a`); Ahnenpruefung
  ueber alle 74 Branch-Spitzen: **kein verlorener Zweig**. Kein Codex auf diesem Repo.
- **Befund:** `moe-routing` forderte in seiner `observe`-Zeile "Berechne Capacity, Overflow bei
  sechs Assignments zu Expert 0 und den Aux-Loss" - und keine Flaeche der App zeigte eine dieser
  drei Zahlen. Die einzige Rueckmeldung war ein Ratefeld mit drei Dropdowns. Weil das Lab keine
  rechnende Buehne hatte, stand es zugleich auf `LR_NO_STAGE` und wurde vom Render-Sweep nie
  gerendert - dieselbe Doppelluecke wie bei `policy-loss-tracer` in v112.
- **Gebaut:** vier Regler (Routing ausgeglichen/schief/kollabiert, k = 2/1, Capacity Factor
  1/0,5/1,25/1,5/2, Expert-zu-Geraet blockweise/reihum) ueber einem festen Mini-Batch aus 8 Token
  und 4 Experts. Jede Router-Zeile ist dieselbe Permutation von [0,40 0,30 0,15 0,15], also
  summiert jede auf 1 und keine Top-k-Wahl haengt an einer Tie-Break-Regel. Die Buehne rechnet
  Router-Tabelle, Expert-Ledger (Assignments, verarbeitet, Overflow, f_e, P_e), Balance-Loss,
  Capacity-Bilanz, Geraeteauslastung und Top-k-Normalisierung.
- Die drei Zahlen der Aufgabe sind jetzt Ablesungen: Capacity **4**, Overflow **2** bei 6
  Assignments, L_balance **1,000000·α** statt null. Der Antwortschluessel wird aus genau diesen
  Zustaenden gerechnet statt eingetippt.
- Sichtbar gemacht: α ist der Boden des Balance-Loss (schief 1,046875·α, kollabiert 1,278125·α);
  bei c = 0,5 verwirft **auch perfekte Balance** 8 von 16 Assignments; der Puffer kostet, was er
  rettet (bei c = 2 werden 16 von 32 Plaetzen leer mitbewegt); und dieselben Expertlasten geben
  blockweise `max 10`, reihum `max 9` - die Antwort auf die Transferfrage, gerechnet.
- **Die Invariante hat drei Faelle, nicht zwei.** Ueber 60 Zustaende: 10 ausgeglichene, in denen
  die Zuordnung den Straggler nicht bewegen *kann*; 15 unausgeglichene, in denen sie ihn bewegt;
  und **5, in denen sie es nicht tut**. Die fuenf sind genau die Zustaende, in denen ein einziger
  Expert alle 16 Assignments haelt. Der Guard fordert diese Charakterisierung, statt die Ausnahmen
  zu dulden.
- **Zwei Fehler, die erst Mutationstest und Probelauf zeigten:** (1) `ceil -> floor` war inert,
  weil `c·T·k/E` bei T=8/E=4 gleich `2ck` ist und jeder angebotene Faktor ein Vielfaches von 0,5
  war - alle acht Capacities ganzzahlig, das `ceil` der Karte rundete nirgends. Behoben durch
  c = 1,25 (Switch Transformers eigener Default), der bei k=1 auf `ceil(2,5) = 3` fuehrt. (2) `P_2`
  und `P_3` sind beide exakt 7/32, entstehen aber aus verschieden geordneten Summen - untereinander
  in derselben Spalte las der Leser 0,2187 und 0,2188. `moeNumber` schnappt auf 1e-12; der Guard
  ist auf das Paar gerichtet, das wirklich auseinanderlaeuft, und fordert, dass es existiert.
- **Nebenbefund behoben:** `labHasObjectiveCheck` las nur `OBJECTIVE_LAB_IDS`, waehrend
  `moe-routing` und `scaling-transfer` ihren Kurzcheck ueber `LAB_OBJECTIVES` beziehen. Beide
  konnten bestanden werden, ohne je "✓ objektiver Kurzcheck bestanden" zu zeigen. Das Praedikat
  liest jetzt beide Listen; das repariert `scaling-transfer` mit.
- Guard-Suite **64 -> 65 Bloecke gruen**, neuer Block `moe-routing` mit **1444 Checks**.
  Render-Sweep **62 -> 63 von 64 Labs**, 1314 -> **1350 Renders**, `LR_NO_STAGE` 2 -> **1**.
  Cache-Bump auf **v93** (4 Stellen).
- **Mutationstest gegen die Schlankfassung** (0,24 s je Lauf): **20 Mutationen, 20 gefangen,
  0 entkommen, 0 inert**, Kontrolle vor und nach dem Lauf gruen.
- **Lehre aus dem Lauf:** der moeNumber-Guard landete zuerst im `policy-loss-tracer`-Block, weil
  beide denselben Ankerkommentar tragen und `String.replace` das erste Vorkommen nimmt. Die
  Schlankfassung enthaelt `policy-loss-tracer` nicht und meldete trotzdem gruen. Sie ist schnell,
  aber kein Beleg dafuer, dass eine Aenderung dort gelandet ist, wo sie hingehoert.
- **Kein Browsertest** - in geplanten Laeufen gesperrt. Ersatz: alle **60 Zustaende in beiden
  Sprachen** headless gerendert (120 Renders), auf Platzhalter, `undefined`, negative Nullen,
  falsche Dezimaltrennzeichen und deutsche Rueckstaende geprueft.

## 2026-09-17 - Die Konzeptseite wusste nicht, wofuer man sie liest (geplanter Deep Review, v114)

- **Der Befund.** `PROBLEM_CONCEPTS` ist eine Behauptung in einer Richtung - "dieses Problem haengt
  an diesen Ideen" - und die Assignment-Seite hat sie immer so gerendert: 211 Verknuepfungen ueber
  alle 124 Handout-Probleme. **Rueckwaerts hat sie nie jemand gelesen.** Eine Konzeptseite endete
  deshalb im Lesen: Orientierung, mentales Modell, Beispiel, Regeln, Fehlannahmen, Labs,
  Selbstcheck, Formelkarten - und dann nichts. Die eine Frage, die aus Lesen Fortschritt macht
  ("was genau kann ich damit abgeben?"), konnte die Seite nicht beantworten. Dieselbe Einbahnstrasse
  wie im Tafelwerk vor v108, nur auf der Flaeche, die der Lernpfad staendig benutzt.
- **Gebaut.** `conceptProblemMarkup` rendert auf **allen 75 Konzeptseiten** die Probleme, die genau
  dieses Konzept entscheiden - nach Assignment gruppiert, mit Punktzahl, Art der Arbeit, GPU-Budget,
  dem Adapter-Hook und dem `uv run pytest`-Befehl aus dem Handout, und mit **den uebrigen Konzepten
  desselben Problems** ("Braucht ausserdem"), damit sichtbar ist, was noch fehlt. 215 Problemzeilen,
  76 Assignment-Knoepfe, 62 Konzepte mit Abgabe.
- **Die Umkehrung war selbst der Pruefstand.** Drei Konzepte, deren Gegenstand ein Handout in seinem
  eigenen Problemtitel nennt, waren von **keinem Themenblock** gelistet und konnten deshalb von
  keinem Problem genannt werden: `pre-post-norm` (A1: *"Modify your pre-norm Transformer
  implementation into a post-norm one"*), `embeddings` (A1: *"the dimensionality of the token
  embedding matrix"*) und `perplexity-eval` (A1: *"submit your attained perplexities to a
  leaderboard"*; A4: *"minimizes validation perplexity on ... Paloma"*). Vier neue Verknuepfungen,
  drei Themenblock-Eintraege - und **gemessen null Verzoegerung**: kein einziges der 124 Probleme
  oeffnet dadurch spaeter.
- **Der Fehler, den die Umkehrung nebenbei fand.** Der Lecture-Ausblick seedet "abgedeckt" mit dem
  Foundations-Modul und den Lectures. Sechs Konzepte stehen in keinem von beiden - `lm-objective`,
  `causal-mask`, `cross-entropy`, `adamw`, `clipping`, `sampling` -, und die App **sagt das selbst**
  auf der Assignment-Seite ("Was dieses Assignment braucht, aber keine Lecture liefert"). Der
  Ausblick behandelte sie als fuer immer fehlend: **11 der 124 Probleme** tauchten im Ausblick
  keiner einzigen Lecture auf - darunter `a1:adamw`, `a1:cross_entropy`, `a1:decoding` -, und A1
  stand auch nach Lecture 17 noch bei **29 von 38**. Jetzt **124 von 124**; kein bereits offenes
  Problem bewegt sich, und ein Problem, das gar keine Lecture braucht, wird gezaehlt, ohne dass
  Lecture 1 behauptet, es geoeffnet zu haben.
- Guard-Suite **65 -> 67 Bloecke gruen**: `concept deliverables` (**657 Checks**) und
  `lecture outlook coverage` (**151 Checks**). Cache-Bump auf **v94** (4 Stellen).
- **Mutationstest gegen die Schlankfassung:** **24 Mutationen, 24 gefangen, 0 entkommen, 0 inert**,
  Kontrolle vor und nach dem Lauf gruen. Zwei Mutationen entkamen im ersten Durchgang und schlossen
  je eine echte Luecke: die **Punktsumme je Assignment-Block** war ungeprueft (nur die Gesamtzeile),
  und eine **spaeter gelehrte Verknuepfung, die ein Problem verzoegert**, war unsichtbar, weil der
  Vergleich "mit/ohne die vier neuen Links" eine fuenfte auf beiden Seiten stehen laesst. Jetzt ist
  die **Form des Ausblicks** festgeschrieben (wie viele der 124 Probleme jede Lecture oeffnet).
- **Lehre aus dem Lauf:** ein **Apostroph in einem Kommentar** innerhalb einer Funktion, die ein
  Guard per `sliceDeclaration` schneidet, liest sich fuer dessen Scanner als String-Anfang - der
  Schnitt lief bis zum Dateiende (1,3 MB statt 1,3 kB) und meldete sich als *"Identifier
  'LAB_CONCEPTS' has already been declared"*, was ueber die Ursache nichts sagt. Der Guard benennt
  das jetzt selbst, bevor der Code stirbt, der daran stirbt.
- **Kein Browsertest** - in geplanten Laeufen gesperrt. Ersatz: alle **75 Konzeptseiten in beiden
  Sprachen** headless gerendert (150 Renders), geprueft auf Platzhalter, Tag-Balance und deutsche
  Rueckstaende im englischen Render; der Scanner vorher als sehend belegt (er war es zuerst nicht -
  seine Regex kannte `</h2>` nicht, weil sie Ziffern im Tagnamen ausschloss).

## v115 - 2026-09-18 - der Rueckweg stand dort, wo der Leser selten steht

- **Hebel 1 aus v108-v114 geschlossen.** `formulaAccordion` enthielt alles, was
  `renderFormulaDetail` enthaelt - Primer, Lernsequenz, Intuition, Dimensionen, Fehlerbild,
  Selbstcheck - **ausser `formulaRouteMarkup`**, also ausgerechnet den Weg vom Lesen zum Rechnen.
  Der Rueckweg war damit auf der Flaeche gebaut, auf der der Leser **selten** steht (82
  Detailseiten), und fehlte auf der, auf der er staendig steht (**262** Akkordeon-Instanzen: 82
  Tafelwerk, 74 auf 17 Lecture-Seiten, 106 auf Konzeptseiten).
- **Die Kennzahl aus v114 war falsch.** Dort standen **294** Instanzen; das summierte `c.formulas`
  direkt, waehrend eine Konzeptseite `conceptFormulaIds(c, lectureId)` rendert - aus einer Lecture
  heraus **nur die von ihr kuratierten** Formeln - und die `sources`-Rueckfallebene in
  `lectureForConcept` uebersehen wurde. Gerechnet sind es **262** (267 bei der formelreichsten
  Ankunft). Richtung unveraendert: die Akkordeon-Flaeche ist **3,2-mal** so gross.
- `formulaAccordionRoute(f, omitConceptId)` rendert jetzt in jedem Akkordeon nach dem Selbstcheck
  „Hergeleitet in: &lt;Konzept&gt; · &lt;Heimat&gt;" und „Üben: &lt;Lab&gt;" - dieselbe Umkehrung von
  `CONCEPTS[].formulas`, die die Detailseite rendert, in der Form, die eine Karte tragen kann
  (`<div>` statt `<section>`/`<h2>`). **Die Seite, auf der der Leser steht, wird nicht angeboten**:
  64 Akkordeons behalten ein Geschwisterkonzept, **42 schweigen ganz**, weil die Seite selbst der
  einzige Herleiter ist.
- **Das Label war eine Luege.** „Vollstaendig oeffnen" / „Open full explanation" verspricht mehr
  Erklaerung und liefert Navigation zu demselben Text - ein Leser mit offener Karte hat damit einen
  aktiven Grund, ihn *nicht* zu druecken. Jetzt „Als eigene Seite oeffnen" / „Open as its own page".
  Im `ui`-Paket lag dazu eine **zweite, abweichende** englische Uebersetzung („Open full page"), die
  nie feuern konnte, weil die Ternaerform schon englisch antwortet; sie ist entfernt.
- **Drei Aufrufstellen haetten den Array-Index uebergeben.** `.map(formulaAccordion)` reicht
  `(element, index, array)` durch - der Index waere als `omitConceptId` angekommen. Alle drei sagen
  jetzt, was sie auslassen; ein Guard verbietet die nackte Form.
- **Der Render-Sweep fand einen Fehler, den kein Guard sehen konnte.** `compression-ratio.expr` -
  die **angezeigte Gleichung** - hatte keine englische Fassung und fiel auf den deutschen Wert
  zurueck: jeder englische Leser sah `Dateigroesse(uint16) / num_bytes = 2 / r` im Anzeigekasten.
  Unsichtbar, weil die Rueckstandspruefungen ueber die Pakete und ueber Renderer laufen, die `expr`
  nie zeichnen. Von 82 Karten x 13 Feldern haben **145 Felder keine englische Fassung**, und genau
  **eines** trug Deutsch. Nur `expr` (70) und `aliases` (75) koennen ueberhaupt durchfallen.
- Guard-Suite **67 -> 69 Bloecke gruen**: `accordion route` (**1422 Checks**) und
  `formula field fallthrough` (**150 Checks**). Cache-Bump auf **v95** (4 Stellen).
- **Mutationstest gegen die Schlankfassung:** `accordion route` **32/32 gefangen, 0 entkommen,
  0 inert**; `formula field fallthrough` **8 von 9 gefangen, 0 entkommen, 1 inert mit gemessenem
  Grund** (eine deutsche `cat` erreicht keinen Leser, weil `cat` auf jeder Karte uebersetzt ist).
- **Kein Browsertest** - in geplanten Laeufen gesperrt. Ersatz: **440 Renders des vollstaendigen
  Akkordeons** in DE und EN (82 Karten x beide Sprachen x jede Auslassung), geprueft auf Tag-Balance
  ueber neun Tags, Platzhalter, `<details>`-Gestalt und die Position des Rueckwegs vor den
  Aktionen - **0 Probleme**, mit dem Scanner vorher als sehend belegt.

## v116-v120 - 2026-09-19 bis 2026-09-23 (geplante Deep Reviews, nachgetragen)

Diese fuenf Laeufe haben ihren Bericht nur nach `tmp/` geschrieben. Hier der Stand in
einer Zeile je Lauf; die Einzelheiten stehen in `tmp/deep-review-2026-09-<tag>-claude.md`.

- **v116** (09-19): Die Assignment-Seite versprach „keine versteckten Voraussetzungen" und
  verschwieg die 3 Konzepte mit der laengsten Wartezeit. Guard-Suite 69 -> 70.
- **v117** (09-20): Der Totalenstreifen druckte „A1 28/38" und stand dann ueber neun
  Lecture-Seiten still. Guard-Suite 70 -> 71.
- **v118** (09-21): Der Offset-Fit, den kein Bildschirm rechnete - `scaling-transfer` war
  das letzte Lab ohne berechnete Buehne. Guard-Suite 71 -> 72.
- **v119** (09-22): Der Deutsch-Detektor kennt jetzt das Korpus statt einer getippten
  Wortliste. Guard-Suite 72 grün.
- **v120** (09-23): Das Bedienfeld - 23 Zahlen druckten dem deutschen Leser einen Punkt,
  wo das Panel daneben ein Komma rechnet. Guard-Suite 72 -> 73, Cache v97.

## v121 - 2026-09-23 - die Karte war halb uebersetzt, und das ist schlimmer als gar nicht

- **Die Flaeche.** Die drei Lab-Sweeps (Dezimal v92, Exponential v110, Bedienfeld v120)
  sehen alle auf ein Lab. Keiner hat je auf eine **Karte** gesehen: das gerechnete Beispiel
  einer Formel, die `details` eines Konzepts, die Beispielzeile eines Begriffs, das mentale
  Modell oder die Transferantwort eines Labs. Dort entscheidet **kein Helfer** ein
  Trennzeichen. Gemessen: **2296 Kartenstrings mit Ziffern, 452 Zahlen mit Punkt.**
- **Der Befund war die Kollision, nicht die Schreibweise.** Auf Deutsch ist das Komma
  Dezimal- *und* Listentrenner. Eine frueher halb gelaufene Konvertierung hatte die
  Dezimalen umgestellt und die Listentrenner nicht: `logsumexp` druckte
  `exp(z−m)≈[1,0,368]` fuer den zweielementigen Vektor `[1; 0,368]` - auf der Karte, deren
  Thema der Verlust von Genauigkeit ist. `temperature` `[1,0,5]` fuer `[1; 0,5]`, `softmax`
  `[1,0,368,0,135]`, `causal-attention` `[0,018,0,982,0]`, dazu `cross-entropy`,
  `gradient-clip`, `fasttext-filter`, `kl`. **`adamw`** schrieb, Weight Decay lasse θ „auf
  9.999" stehen, wo 9,999 gemeint ist - Faktor tausend, neben drei korrekt deutschen Zahlen.
- **Repariert:** 35 deutsche Strings ueber 27 Karten. Komma als Dezimaltrenner, Semikolon
  als Listentrenner, Klammern mit den Skalaren bewegt. Jede Rechnung nachgerechnet.
- **Die englische Seite trug dieselbe Kollision, ungesehen.** `content numerals` laesst
  jedes Trennzeichen zwischen zwei Ziffern fallen, also kollabierten beide Sprachen
  `b=[0.5,1,−2]` zur Phantomzahl `051` und stimmten ueberein. Deutsch allein zu reparieren
  legte 26 Felder mit Laeufen wie `102040` und `025075` frei. **30 englische Listen** tragen
  jetzt ein Leerzeichen hinter dem Trenner.
- **Die Zusicherung war der Grund.** `requireTextFragments` schrieb fuer `linear-map` und
  `residual` **ein** Fragment fuer beide Sprachen fest, waehrend `parameter-init` und `mfu`
  zwei Zeilen darueber laengst nach Locale unterscheiden. Genau diese beiden Karten hatten
  ihre englische Notation behalten.
- **Der englische Zwilling ist der einzige Ausweg aus der Mehrdeutigkeit.** `3.536`, `1.368`
  und `1.048` sehen exakt wie deutsche Tausendergruppen aus; strukturell ist das nicht
  entscheidbar. Alle 452 Stellen haben einen eigenen englischen Wert am selben Pfad, und
  Englisch ist eindeutig. **405 Gruppierungen, 405 gegen den Zwilling bestaetigt** statt
  angenommen - das fand `compression-ratio`s `1.353×` und `1.658×`, Verhaeltnisse in
  Gruppenschreibweise.
- **Kein Notationsfehler, sondern eine falsche Zahl:** `compression-ratio`s Transferantwort
  lehrt `Wachstum = 2/r` und nannte fuer den **passenden** Tokenizer bei `r = 1,3605` den
  Wert `1,658×` - das ist die **gekreuzte** Zelle (`r = 1,2062`); die passende liest
  `1,470×`. Wer die eben erklaerte Division nachrechnete, bekam eine dritte Antwort.
- Guard-Suite **73 -> 75 Bloecke gruen**: `card numerals` und `compression growth`.
  Cache-Bump auf **v98** (4 Stellen).
- **Mutationstest:** 16 Mutationen, 15 tragend oder gefangen, **1 inert mit gemessenem
  Grund**, 3 gruene Kontrollen. Drei Klauseln sind als Paar tragend bewiesen
  (Kollisionstest, Zwillingsbestaetigung, Zitatklausel). Die fuehrende-Null-Klausel aus
  v120 ist auf dieser Flaeche **redundant**, weil der Zwilling `0.731` ohnehin zurueckweist
  - sie bleibt tragend dort, wo es keinen Zwilling gibt, und die Grenze steht im Guard.
- **Kein Browsertest** - in geplanten Laeufen gesperrt. Ersatz: **164 Renders** aller 82
  Formelkarten als vollstaendiges Akkordeon in beiden Sprachen, 0 Probleme, der Scanner
  vorher mit zwei injizierten Defekten als sehend belegt.
- Der Iteration Counter wurde erhoeht, da der Run ueber einen Scheduled Task startete.

## v122 - 2026-09-24 - zwei Kommas hatte der Test verlangt, die Listen haben eins

- Status: abgeschlossen. Branch `claude/dreamy-cray-97d7fd`, gebaut auf dem Kettenkopf v121
  (`c230c69`). Der zugewiesene Worktree stand auf v99 (`2ed21e7`), **22 Commits hinter dem
  Kopf**; die Ahnenpruefung ueber alle Spitzen fand keinen verlorenen Zweig, auch der
  Haupt-Checkout (`1461c41`) ist im Kopf enthalten. Codex-Pruefung: Haupt-Checkout seit dem
  29. Juli unberuehrt.
- **Zuerst der Hebel, den v121 als groessten offenen genannt hatte:** die gerechneten
  Beispiele aller 82 Formelkarten gegen **ihre eigene Arithmetik** gehalten, nicht nur gegen
  ihre Schreibweise. Alle 82 nachgerechnet - Mittelwert bis PPO-Clip, inklusive der
  Byte-Zaehlung von Lecture 1s Emoji-String, der Kaskadenausbeute mit ihren vier
  Verwerfungsanteilen und des Flash-Backward-Falls. **Kein einziger Rechenfehler.** Die
  Kennzahl war Verdacht, der Befund liegt woanders.
- **Der Befund: `{2,}` heisst zwei Kommas.** `card numerals` (v121) prueft die Kollision mit
  `/\d+(?:,\d+){2,}/` - zwei Kommas, also drei Zahlen und mehr. Der Defekt, aus dem der Test
  entstand (`[1,0,368]`), trug genau zwei; das Muster wurde daran angepasst, und **eine Liste
  mit genau ZWEI Elementen wurde nie angesehen**. Das ist die Form, die die meisten Listen der
  App haben. Der Test lief ausserdem leer: 5 Komma-Laeufe, alle 5 als Tensor-Shape entschuldigt.
- **16 Kollisionen in 5 Feldern**, jede in einem String, der das Komma auch als Dezimaltrenner
  benutzt: `mean-var` „Zahlen [1,3]" neben eigenem `1,414`; `z-loss` `z_t=[0,0]` neben `0,693`
  - und ohne die zwei Nullen ist nicht nachvollziehbar, warum die Summe `log 2` ist;
  `logistic` `x=[2,1]` neben `0,368`, wo `wᵀx` zwei Komponenten braucht; **acht Listen in
  `flash-backward`** neben `dQ≈0,462`, in der Karte, die man Index fuer Index liest.
- **Der schaerfste Fall:** `concepts.rope.answers[1]` druckte die Dezimalzahl `0,2` und das
  Koordinatenpaar `[0,2]` **dreissig Zeichen auseinander in einem Satz** - als Antwort auf den
  Check, der genau fragt, welche *Winkel* und welche *Koordinatenpaare* A1 verlangt. Die zwei
  Dinge, die der Leser unterscheiden soll, waren gleich geschrieben.
- **Die Zusicherung war wieder der Grund.** `requireTextFragments` schrieb `"[0,1]"` und
  `"[2,3]"` fuer **beide** Sprachen fest - derselbe Fehler, den v121 zwei Zeilen unter
  `parameter-init`s korrekt getrennter Fassung bei `linear-map` gefunden hatte. Der Vertrag
  zertifizierte die Kollision.
- **Repariert:** 11 deutsche Strings (Semikolon als Listentrenner) und ihre 11 englischen
  Zwillinge (Leerzeichen hinter dem Trenner, damit `content numerals` nicht auf eine
  Phantomzahl laeuft). Dazu die drei rope-Geschwister (`details`, `mental`, `pitfall`), weil
  sonst die Antwort `[0; 1]` und die Erklaerung `[0,1]` schreibt.
- **Der Einzelfall, dessen Fehllesung eine gueltige Rechnung ist:**
  `distributed-critical-path` schrieb `max(0,40−25)`. Deutsch gelesen ist das `0,40−25 =
  −24,6` - ein vollstaendiger Ausdruck, der eine Zahl ergibt, an der Stelle, an der die Prosa
  eine Zahl verlangt. Ein fehlgelesener Shape ergibt nichts. Genau eine Fundstelle, und sie
  wird jetzt auch ohne Dezimalzahl in der Naehe gemeldet.
- **Neuer Guard `card comma lists`** (Suite **75 -> 76 Bloecke gruen**): 1743 Einkomma-Paare
  ueber 2296 Strings in 9 Paketen. **Der Zwilling wird an den eigenen Trennzeichen verankert**
  - 1446 so bestaetigt, 249 ueber den unverankerten Rueckfall. Ohne die Verankerung ist
  `rope.answers` **nicht** entscheidbar: eine Suche ueber den ganzen String findet dessen
  eigene legitime `0.2` im Englischen und buergt damit fuer das Paar `[0,2]` daneben - der
  Defekt zertifiziert sich selbst aus dem Bericht heraus.
- Entschuldigt und gezaehlt: 34 Strings ohne jeden Dezimalkomma-Gebrauch (PyTorch-Shapes,
  Python-Quelltext, Matrixadressen, Einheitsintervall, aus dem Handout zitierte Zahlen),
  10 Regex-Quantoren `\d{1,3}`, 2 tiefgestellte Indexpaare `θ_(2,1)`. Die erste Klasse ist
  **string-lokal und damit wissentlich blind**, denn die Gewohnheit eines Lesers ist es nicht;
  das steht im Guard.
- **Der Guard ist bei jedem Lauf als sehend belegt, nicht nur unter Mutation:** eine
  eingebaute Fixture-Kollision muss gefangen werden und ein Kontroll-Shape gruen bleiben,
  beide durch denselben Codepfad.
- **Mutationstest:** 19 Mutationen, **0 inert**. 12 gefangen (jeder reparierte String
  einzeln zurueck, plus die beiden Ausnahmen, deren Streichung Falschmeldungen erzeugt),
  3 als Paar tragend bewiesen (Verankerung, Arithmetik-Klausel, Fixture als letzte Instanz),
  4 gruene Kontrollen. Drei erste Ergebnisse waren Lehrgeld: zwei Mutationen wurden von einer
  **Leerlauf-Schranke** gefangen statt von der geprueften Klausel, und eine Kontrolle war
  falsch gebaut - ein Shape neben eine Dezimalzahl gesetzt **ist** die Kollision.
- **Kein Browsertest** - in geplanten Laeufen gesperrt. Ersatz: **778 Renders** aller
  Formelkarten-`example`/`pitfall` und aller Konzept-`mental`/`details`/`answers` in beiden
  Sprachen durch `formulaText`, `esc` und `selfCheckMarkup` der App selbst. 0 Probleme, 9/9
  geaenderte Felder im gerenderten Deutsch nachgewiesen, der Scanner vorher mit zwei
  injizierten Defekten als sehend belegt (0 -> genau 2 -> 0). Zusaetzlich geprueft: **kein
  `split(";")` existiert in der App**; die zwei `split(",")` treffen `adapters`/`tests` von
  Problemen, keine Kartenprosa.
- Cache-Bump auf **v99** (4 Stellen).
- Der Iteration Counter wurde erhoeht, da der Run ueber einen Scheduled Task startete.

## v123 - 2026-09-25 - die Regel, die das Handout ausschreibt, stand im Tafelwerk nicht

- Status: abgeschlossen. Branch `claude/deep-review-v123`, gebaut auf dem Kettenkopf v122
  (`29e0540`). Der zugewiesene Worktree stand auf v99 (`2ed21e7`), **24 Commits hinter dem
  Kopf**; die Ahnenpruefung ueber alle Branch-Spitzen fand keinen verlorenen Zweig.
  Codex-Pruefung: Haupt-Checkout seit dem 29. Juli unberuehrt.
- **Der Hebel, den v121 und v122 beide als groessten offenen *inhaltlichen* genannt hatten.**
  Lecture 13 kuratierte zwei Formelkarten (`corpus-throughput`, `cascade-yield`) und keine fuer
  den regelbasierten Qualitaetsfilter - obwohl A4 §2.6 alle vier Schwellen wortwoertlich
  ausschreibt (50 bis 100000 Woerter, mittlere Wortlaenge 3 bis 10 Zeichen, hoechstens 30 %
  Zeilen auf drei Punkten, mindestens 80 % Woerter mit Buchstaben), Problem
  (gopher_quality_filters) 3 Punkte traegt und L13 die vierte Regel selbst nennt: „Quality
  filtering using manual rules (not classifier) - e.g., 80% words contain at least one
  alphabetic character". Das Lab rechnete die Regeln; die Flaeche, auf der ein Leser eine Regel
  **nachschlaegt**, nannte sie nicht. Und die einzige Formelkarte des Konzepts
  `quality-filtering` war `logistic` - der **Klassifikator**.
- **Neue Karte `gopher-rules`** (Tafelwerk 82 -> 83), deutsch und englisch, mit Gleichung als
  Konjunktion der vier Bedingungen, sieben Symbolerklaerungen, Intuition, Fallstrick, gerechnetem
  Beispiel und Selbstcheck mit Musterloesung. Verknuepft in `quality-filtering` und in L13s
  kuratierter Liste.
- **Das gerechnete Beispiel ist der Fallstrick selbst.** Drei der vier Regeln zaehlen Woerter,
  und A4 legt nicht fest, was ein Wort ist. Die Linkliste aus dem Lab: an Leerraum getrennt
  N = 6 und L̄ = 417/6 = 69,5 - zwei Regeln greifen; satzzeichenweise N = 102 und
  L̄ = 417/102 = 4,0882 - beide Wortregeln erfuellt, verworfen nur noch vom alphabetischen
  Anteil 54/102 = 0,5294. Der Forumsbeitrag (menschliches Urteil: behalten) **dreht das Urteil**:
  an Leerraum besteht er alle vier, satzzeichenweise faellt er durch zwei. Dasselbe Dokument,
  zwei zulaessige Tokenisierungen, zwei Urteile - genau der Vergleich, den A4 (b) an 20
  Beispielen verlangt.
- **Die Reihenfolge in `CONCEPTS[].formulas` ist tragend, nicht kosmetisch.** Die Karte zuerst
  einzutragen liess `lecture formulas` sofort rot laufen: auf einer Lecture, die **keine** Karte
  des Konzepts kuratiert, druckt die App nur die **erste** - `logistic` fiel damit vollstaendig
  vom Lernpfad. Anhaengen ist richtig, Voranstellen still falsch; der neue Guard haelt genau das
  mit Namen fest.
- **Guard 1: `gopher rules`** (Suite 76 -> 77). Alle sechs Schwellen werden aus den Praedikaten
  des Labs **herausgemessen** statt getippt, jede Zahl des Beispiels zweimal nachgerechnet (durch
  `qtMeasure` der App und durch die Handout-Referenz am Dateikopf) und dann in **dem** Abschnitt
  des Beispiels verlangt, der zu ihrer eigenen Tokenisierung gehoert - der Wert der anderen ist
  dort **verboten**. Die gerichtete Behauptung (Satzzeichen abtrennen hebt N und senkt L̄ und
  f_α) ist auf allen 8 Dokumenten in beide Richtungen bewiesen, als nicht-leer belegt und mit
  ihrem Mechanismus (beide Tokenisierungen behalten exakt dieselben Zeichen) und ihrer Grenze
  (eine Messung an acht konstruierten Dokumenten, kein Satz) im Guard notiert.
- **Guard 2: `card arithmetic`** (Suite 77 -> 78) - der zweite Hebel aus v122: „Die Arithmetik
  ist einmal von Hand geprueft, aber von keinem Guard gehalten." Die sechs Karten, deren Beispiel
  reine Arithmetik ist (`mean-var`, `softmax`, `logsumexp`, `rmsnorm`, `swiglu`, `bloom-filter`),
  werden jetzt aus ihrer eigenen Gleichung nachgerechnet: 25 Zahlen plus 11 ausgeschriebene
  Divisionen und Summen, in beiden Sprachen, **in der Reihenfolge**, in der die Rechnung sie
  erzeugt. Die drei bestehenden Kartensweeps fragen nur, wie eine Zahl *geschrieben* ist; ein
  Beispiel, dessen Zahlen in beiden Sprachen gleich falsch sind, kommt durch alle drei.
- **Zwei Blindstellen, die erst der Mutationstest zeigte.** (1) **Anwesenheit genuegt nicht:**
  `softmax` druckt seine Summe `1,503` viermal - einmal als Ergebnis und dreimal als Nenner. Eine
  davon zu verfaelschen laesst die Zahl im Text stehen; erst die **festgeschriebene
  Fundstellenzahl** faengt es. (2) **Die Reihenfolge braucht beide Haelften:** `rmsnorm`s zwei
  Zaehler zu tauschen laesst `3/3,536` und `4/3,536` je einmal stehen - erst die
  Reihenfolgepruefung **der Schritte** faengt es. Beide Luecken standen in der ersten Fassung
  des Blocks offen und wurden geschlossen, nicht wegdefiniert.
- **Eine dritte Lehre, ueber die Messung statt ueber den Code:** die erste Fassung der
  Schwellenmessung lief `value += 0.01` und meldete die Ellipsen-Schwelle bei 0,295, weil die
  Akkumulation 0,30000000000000004 ergibt. Der Code war richtig, das Messinstrument falsch;
  seitdem laeuft die Messung ueber exakt darstellbare Kandidaten `i/100`. Und die erste
  Wortzahl-Messung wurde von der **Randschranke** des Lineals gefangen statt von der geprueften
  Klausel - der Scan wurde geweitet, bis die gemeinte Klausel spricht.
- **Mutationstest:** 58 Mutationen ueber beide Bloecke, **0 entkommen, 0 inert**, 6 gruene
  Kontrollen, Kontrolle vor und nach dem Lauf gruen. `gopher rules`: 30 gefangen (jede Zahl des
  Beispiels einzeln, die gekreuzte Paarung bei stehengebliebenem eigenen Wert, die vertauschte
  Reihenfolge, beide Sprachen, die vier Lab-Praedikate, die Tokenizer-Regex, das menschliche
  Urteil des Forumsbeitrags und ein neuntes Dokument). `card arithmetic`: 28 gefangen.
  Schlankfassung nach [[cs336-guard-suite-slim-harness]]: 0,25 s je Lauf statt 85 s.
- **Kein Browsertest** - in geplanten Laeufen gesperrt. Ersatz: die neue Karte durch
  `formulaLearningSequence`, `formulaPrimerMarkup`, `formulaNotationMarkup` und
  `selfCheckMarkup` der App selbst headless gerendert, in beiden Sprachen, 5471 und 5301 Zeichen,
  neun Tagpaare ausbalanciert, kein `undefined`, kein uninterpoliertes Template, kein NaN. Die
  volle Suite rendert die Karte zusaetzlich in `accordion route` (265 Akkordeon-Instanzen) und
  prueft sie in `formula field fallthrough` gegen deutsche Reste.
- Cache-Bump auf **v100** (4 Stellen), README auf 83 Formeln.
- Der Iteration Counter wurde erhoeht, da der Run ueber einen Scheduled Task startete.

## v124 - 2026-09-26 - das Beispiel lebte in der einen Dimension, in der sein Fehler nicht existiert

- Status: abgeschlossen. Branch `claude/deep-review-v124`, gebaut auf dem Kettenkopf v123
  (`7ab1ac0`) per `git switch -c`. Der zugewiesene Worktree stand auf v99 (`2ed21e7`); die
  Ahnenpruefung ueber alle Branch-Spitzen fand keinen verlorenen Zweig. Codex-Pruefung:
  Haupt-Checkout seit dem 29. Juli unberuehrt.
- **Hebel aus v123:** die gerechneten Beispiele, die an Lab-Code haengen, nachrechnen
  (`flash-backward`, `grpo-advantage`, `moe-capacity`). Ergebnis: **keine falsche Zahl**, aber zwei
  Beispiele, die richtig waren und ihre eigene Gleichung nicht lehren konnten.
- **`flash-backward` (A2, `flash_backward` 5 P.) rechnete bei d=1.** Dort ist √d=1, und der
  Faktor 1/√d in dQ und dK existiert nicht - genau der Faktor, fuer den das Lab
  `flash-backward-kernel` die uebliche Selbstpruefung rowsum(dS)=0 als blind vorfuehrt. Das
  Beispiel endete ausgerechnet mit dieser Selbstpruefung ("Als Kontrolle summiert sich dS zu 0"),
  und der **Antwortschluessel** nannte "Skalierung" unter den Fehlern, die eine Zeilensumme
  aufdeckt. Das stimmt fuer die Skala **in P** und ist falsch fuer die Skala **in dQ/dK** - die
  Karte widersprach dem Lab. Neu: d=4 (√d=2), nur die erste Koordinate belegt (q=2, k₂=ln2), damit
  Scores, P, O, D_row und dS unveraendert bleiben; dQ=ln2/3≈0,231, und der Satz "fehlt /√d, ist dS
  dasselbe Array und dQ≈0,462 doppelt so gross". Antwortschluessel in beiden Sprachen auf beide
  Haelften praezisiert (falsche Scoreskalierung beim Rekonstruieren von P: gefangen, Zeilensumme
  +2/3 am Beispiel; 1/√d in dQ und dK: blind, nur Betragsvergleich mit Referenz).
- **`moe-capacity` rechnete bei c_f=1 mit T·k/E=6 ganz** - das ⌈·⌉ der eigenen Gleichung rundete
  nie, dieselbe Luecke, die v113 im Lab schloss. Neu: der Schritt c_f=1,25 -> 7,5 -> ⌈7,5⌉=8 mit
  dem Grund (ein halber Slot nimmt kein Token auf).
- `grpo-advantage` nachgerechnet und korrekt (ueber `advAdvantages` des Labs).
- **Guard `card lab arithmetic`** (Suite 78 -> 79, 108 Pruefungen): `flash-backward` auf zwei
  Wegen nachgerechnet (geschlossene Form und zentrale finite Differenzen von L=O·dO), d aus dem
  Beispiel gelesen und d>1 verlangt, beide Behauptungen der Karte am Beispiel bewiesen (dS bei
  vergessenem Faktor identisch, Faktor genau √d=2; falsch skaliertes P verschiebt die Zeilensumme
  auf 0,667), der Antwortschluessel auf beide Haelften gehalten; `grpo-advantage` durch die
  Lab-Funktionen; `moe-capacity` mit der Forderung, dass mindestens ein c_f zwischen ganzen Zahlen
  landet, und gegen `Math.ceil` im Lab. Zaehlung an Zahlgrenzen, weil `0,5` in `0,577` steckt.
  Eingebaute Fixture: das d=1-dQ zurueckgesetzt muss gefangen werden, die Kontrolle gruen bleiben.
- **Mutationstest:** 30 Mutationen, **0 entkommen, 0 inert** (drei zunaechst inerte waren
  mehrdeutige Suchstrings des Tests, nicht Luecken des Guards; praezisiert und gefangen),
  Kontrolle vor und nach gruen. Schlankfassung plus `advApi`: 0,25 s je Lauf.
- **Kein Browsertest** (geplanter Lauf). Die volle Suite rendert beide Karten in `accordion route`
  und prueft sie in `formula field fallthrough`, `card numerals`, `card comma lists`; alle gruen.
- Cache-Bump auf **v101** (sw.js zweimal, index.html, README).
- Der Iteration Counter wurde erhoeht, da der Run ueber einen Scheduled Task startete.

## v125 - 2026-09-27 - der Parameter, der den eigenen Operator abschaltete

- Status: abgeschlossen. Branch `claude/deep-review-v125`, gebaut auf dem Kettenkopf v124
  (`d5fd4c3`) per `git switch -c`. Der zugewiesene Worktree stand auf v99 (`2ed21e7`); die
  Ahnenpruefung ueber alle Branch-Spitzen fand keinen verlorenen Zweig. Haupt-Checkout seit dem
  29. Juli unberuehrt (keine aktive Codex-Session).
- **Hebel aus v124, auf alle Karten ausgeweitet:** jedes der 83 Beispiele gefragt, welcher
  Operator seiner Gleichung dort Leerlauf ist. Vier Funde, keine falsche Zahl:
  - `attention` (A1 `scaled_dot_product_attention`) und `causal-attention` rechneten bei dₖ=1 -
    ein vergessenes /√dₖ ergab dasselbe Beispiel. Neu dₖ=4 mit nur einer belegten Koordinate
    (alle Zwischenwerte bleiben), und `attention` zeigt den Zwilling ohne Division: Gewichte
    [0,1; 0,9] statt [0,25; 0,75], Output [0,2; 3,6] statt [0,5; 3].
  - `dpo` (A5 `dpo_loss`) rechnete bei β=1. Neu β=0,1, der Startwert aus A5s DPO-Training:
    Logit 0,07, L≈0,659 (kaum unter log2≈0,693); der Zwilling bei β=1 (0,403) zaehlt dieselbe
    Marge zehnmal so stark.
  - `scaling-law` (A3) rechnete bei α=β=1. Neu α=1/2, β=1/3: N verdoppeln senkt den Term nur um
    √2≈1,414, erst 4N halbiert ihn.
- **Guard `card idle operators`** (Suite 79 -> 80): jeder Leerlauf-Parameter wird aus dem
  Beispiel beider Sprachen gelesen und muss lebendig sein, das Beispiel wird am gelesenen Wert
  nachgerechnet, alle Zahlen in Reihenfolge mit festgeschriebener Fundstellenzahl, die Eingaben
  (q, Keys, Log-Wahrscheinlichkeiten, E/A/B) als Schritte verlangt, die Zwillinge nachgerechnet.
  Eingebaute Fixture: attention bei dₖ=1 und dpo bei β=1 muessen gefangen werden.
- **Mutationstest:** 37 Mutationen, **0 entkommen, 0 inert**, zwei gruene Kontrollmutationen,
  Kontrolle vor und nach gruen. Der erste Lauf liess die vertauschten Gewichte [0,75; 0,25]
  durch: beide Zahlen stehen zweimal, und die Reihenfolgepruefung "erstes Vorkommen nach dem
  Cursor" findet jede nach der vorigen. Jetzt werden die Listen als Ganzes verlangt.
- **Kein Browsertest** (geplanter Lauf). Die volle Suite rendert die vier Karten in
  `accordion route` und prueft sie in `formula field fallthrough`, `card numerals`,
  `card comma lists`; alle gruen.
- Cache-Bump auf **v102** (sw.js zweimal, index.html, README).
- Der Iteration Counter wurde erhoeht, da der Run ueber einen Scheduled Task startete.
