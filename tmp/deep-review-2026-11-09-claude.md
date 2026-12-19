# Deep Review 2026-11-09 — v169: der Gewinn, der zweimal gerechnet wird

## Ausgangslage

- Kettenkopf war **v168** (`ffe18db`, 2026-11-08). Der zugewiesene Worktree stand auf v136
  (`781cdad` = `origin/main`), also **32 Versionen zurueck**; `git switch -c claude/deep-review-v169
  ffe18db` war nicht gesperrt, der Kettenkopf wurde direkt ausgecheckt.
- **Ahnenpruefung** ueber alle `refs/heads` und `refs/remotes`: **keine** Spitze liegt ausserhalb
  des Kopfs. Haupt-Checkout unberuehrt (eigene uncommittete Aenderungen, mtimes 5./6. Oktober, also
  keine laufende Codex-Session). Der Antigravity-Worktree `write_concept_term_lists` ist `prunable`.
- Zaehler 47 -> 48 (geplanter Lauf).

## Was gemessen wurde, bevor gebaut wurde

v167 hat die **Zahlenachse** ueber alle 23 Quell-PDFs ausgemessen, v168 die **Begriffsachse**
(849 fehlende Token, genau einer war ein Hebel). Beide Achsen sind erschoepft, also wurden in
diesem Lauf vier andere gefahren:

1. **Problemabdeckung.** Alle `Problem (...)`-Header der sechs Assignment-PDFs: **122 eindeutige
   Probleme, davon 0 im Markup fehlend.** Die Mentionszahl hat einen strukturellen Boden bei 4 und
   unterscheidet deshalb nichts — die Kennzahl ist kein Befund.
2. **v166s notierter Hebel wurde nachgemessen und verworfen.** `memory.md` nannte A2 §8
   (Kommunikationsschranken) als offen. Nachgezaehlt: `data_parallel_calcs` 7, `tp_calcs` 13,
   `fsdp_calcs` 4, `fsdp_tp_calcs` 5, `alternate_ring_all_reduce` 8 Fundstellen, dazu
   `ring-allreduce`/`alternate-ring-allreduce` als Formeln und ein Lab-Modus, der die Gleichungen
   (24) bis (30) dreimal wiederverwendet. **§8 ist vollstaendig abgedeckt; der Memory-Eintrag war
   veraltet.**
3. **Die Assert-Achse (neu).** Die neun Trace-PDFs sind ausfuehrbarer Python-Code und enthalten
   **95 `assert`-Zeilen** — die haerteste Form, in der eine Lecture eine Behauptung aufschreibt.
   Geprueft wurde der ganze Cluster um die arithmetische Intensitaet (`intensity == B`,
   `round(accelerator_intensity) == 295`, `intensity == S*T/(S+T)`, `prefill_intensity == S/2`,
   `generate_intensity < 1`): **alles abgedeckt** (48 "Intensit", 35 "roofline", 38 "ridge",
   42 "Prefill").
4. **Quellenabdeckung je Lecture.** Die duennste Stelle ist **l06 mit 3 Formeln** (`speedup`,
   `triton-grid-mask`, `tile-group-order`) gegen 12 bei l02 und 11 bei l03. Dort wurde weitergesucht
   — und dort lag die Luecke.

## Der Befund

**Beide Quellen rechnen den Gewinn der Kernel-Fusion aus, in zwei verschiedenen Buechern, und
keines der beiden stand in der App.**

- **Lecture 6** zaehlt unter „Let's first start with the naive implementation and keep track of
  reads/writes" die fuenf Schritte eines naiven Softmax ab und schreibt die Summen selbst hin:
  `# Total: 5MN + M reads, 3MN + 2M writes` und `# In principle, should have MN reads, MN writes
  (speedup of 4x!)`.
- **A2 §3.1** antwortet auf dieselbe Frage mit einem anderen Objekt: der Liste der Tensoren, die
  Autograd fuer eine RMSNorm aufhebt — **sechs Eintraege, drei davon in voller Aktivierungsgroesse**
  — und **§3.1.1** druckt dieselbe Liste nach `torch.compile` mit **drei Eintraegen, einer in voller
  Groesse**.

Gegen den Kettenkopf gemessen: `5MN`, `3MN`, `8MN`, `MKN`, `MK + KN`, `fused softmax`,
`next_power_of_2`, `triton_softmax`, `saved_tensors` und `pack_hook` standen in `index.html` und
`i18n-en.js` **je null Mal**.

**Der staerkste Teil des Befunds ist, was stattdessen dastand.** Die einzige bezifferte
Fusionsaussage der ganzen App war ein **erfundenes Rundbeispiel** im Concept `fusion-tiling`: „Ein
nicht-fusionierter Schritt liest und schreibt 3-mal denselben 100-MB-Tensor in den HBM (600 MB I/O),
während der fusionierte Kernel nur 200 MB I/O benötigt." Daneben steht die qualitative
Zusammenfassung „Kernel Fusion reduziert Zwischenverkehr zum HBM" — eine Aussage ohne Zahl, genau
die Signatur aus [[cs336-inverted-question-gaps]]. Und die App **kennt die beiden Sektionen**: der
`purpose` der Karte `activation-ledger` sagt woertlich „§3.1 schaut in eine RMSNorm, §3.1.1
fusioniert sie" — sie benutzt die beiden also als Abgrenzung dafuer, was §3.2 zaehlt, und zaehlt
sie selbst nie.

## Der Inhalt: zwei Buecher, zwei Faktoren, aus verschiedenen Richtungen

- **Verkehrsbuch:** R = 5MN + M gelesen, W = 3MN + 2M geschrieben, zusammen 8MN + 3M, gegen das
  Ideal 2MN. Faktor **(8N + 3)/(2N) = 4 + 3/(2N)**.
- **Speicherbuch:** mit F = MNb, r = Mb, w = Nb steht 3F + 2r + w gegen F + r + w. Faktor
  **(3MN + 2M + N)/(MN + M + N)**.

Die Pointe ist nicht der eine oder der andere Faktor, sondern dass es zwei sind und dass sie nicht
einmal an denselben Groessen haengen:

| | Verkehr | Speicher |
|---|---|---|
| haengt an M | **nein, M kuerzt sich exakt heraus** | ja |
| haengt an N | ja, fallend | ja |
| haengt an b | nein | nein |
| Grenze | **4, von oben**, Abstand 3/(2N) | **3, von unten**, Abstand (M + 2N)/(MN + M + N) |

- Bei A2s eigener Form (M = B·T = 2.048, N = D = 2.560, FP32): Verkehr 167.796.736 gegen
  41.943.040 Bytes, Faktor **4,0005859375**; Speicher 62.941.184 gegen 20.989.952 Bytes, Faktor
  **30.733/10.249 = 2,9986340131**, Abstand zu 3 exakt **14/10.249**.
- **Die Lecture-4 ist eine Grenze, kein Wert.** Der Faktor ist bei jedem endlichen N echt groesser
  als 4, bei N = 6 genau **4,25**, und er erreicht 4 bei keinem endlichen N.
- **Bei M = 1 stehen die beiden Buecher maximal auseinander:** Verkehr 4,0005859375, Speicher
  **exakt 2** — denn dann ist die Gewichtszeile so gross wie die Aktivierung, und
  (4N + 2)/(2N + 1) = 2 fuer jedes N. Dieselbe Fusion, Faktor 2 gegen Faktor 4.
- **Die Vorbedingung, an der das Ideal haengt**, ist die Assert-Zeile der Lecture selbst:
  `assert num_cols <= BLOCK_SIZE` mit `BLOCK_SIZE = triton.next_power_of_2(N)`. Darueber ist ein
  einziger Durchlauf unmoeglich und man braucht Online Softmax; darunter zahlt man, was **kein
  Buch zaehlt**: bei N = 2.560 startet `next_power_of_2` 4.096 Lanes, also 1.536 maskierte =
  **37,5 %** Leerlauf, und knapp ueber einer Zweierpotenz (N = 2.049) **49,975586 %**.

Alle Zahlen sind exakte Rationalzahlen; keine Toleranzkonstante, kein Seed.

## Was gebaut wurde

- **Neue Formelkarte `fusion-ledger`** (DE/EN, Antwortschluessel in beiden Sprachen, Quellen
  `l06`/`a2`, Kategorie GPU), kuratiert in der **Lecture-6-Station** (ihr Render-Zuhause) und als
  Beziehung im Concept `fusion-tiling`. 116 Formeln (von 115).
- **Lab `kernel-contracts` um einen dritten Modus erweitert, nicht umgebaut.** „Modus C: was Fusion
  wirklich spart" mit drei Reglern — Zeilen M, Zeilenlaenge N, Bytes je Element — die **alle drei
  jede Bytezahl bewegen und keinen der beiden Faktoren**. Das ist der didaktische Kern: der Leser
  dreht drei Knoepfe und sieht, dass M den einen Faktor nicht anfasst und den anderen sehr wohl.
  Die Regel gegen inerte Regler ist eingehalten (`kcFusionFields` ausserhalb seines Modus versteckt)
  **und vom neuen Block selbst geprueft**.
- **Eine Ordnungs-Assertion eines aelteren Blocks praezisiert.** `card tile group order` verlangte,
  dass `tile-group-order` **letztes** Element von l06s Formelliste und von `fusion-tiling`s Liste
  ist — gemeint war „es ist die neueste Karte", und das hoerte in dem Moment auf zu stimmen, in dem
  eine neuere dazukam. Die Pruefung sagt jetzt, was sie eigentlich meint: die Karte muss **nach den
  Karten stehen, auf denen sie aufbaut** (`triton-grid-mask`, `global-memory-traffic`). Das ist die
  Lehre aus [[cs336-audit-status]], diesmal eingetreten statt nur gegriffen.

## Guard

- **Neuer Block `card fusion ledger`** (3.634 Pruefungen, Suite **124 -> 125** gruene Bloecke):
  - Lecture 6s fuenf Schritte **in beide Richtungen** gehalten — jedes Paar gegen seine eigene Zeile
    *und* die fuenf gegen die 5MN + M und 3MN + 2M, zu denen die Lecture sie selbst summiert. Nur
    die Summen zu pruefen haette eine Verschiebung zwischen zwei Schritten durchgelassen.
  - Beide Buecher hier neu geschrieben statt importiert und gegen die app-eigenen Funktionen
    gehalten, an **allen 90 waehlbaren Zustaenden** (5 M x 6 N x 3 b).
  - Jede Freiheit **in beiden Richtungen**: M kuerzt sich exakt heraus (an 6 Zeilenlaengen) *und*
    N bewegt den Faktor streng monoton (an 5 Zeilenzahlen); b ist in beiden Faktoren exakt frei
    *und* bewegt jede Bytezahl; der Speicherfaktor spannt ueber die Zeilenleiter mehr als 0,5.
  - Beide Schranken **mit Richtung und exakter Groesse**, nicht nur als Vorzeichen.
  - A2s gedruckte Zahlen aus der allgemeinen Formel reproduziert statt getippt.
  - `next_power_of_2` als Eigenschaft geprueft (Zweierpotenz, nie unter N, nie ueber 2N, gratis an
    allen fuenf Zweierpotenzen der Leiter).
  - Alle 90 Zustaende des neuen Modus gerendert, **jede Zelle aus dem Markup zurueckgelesen**, beide
    Faktoren auf der Verdikt-Zeile verlangt. **`kernel-contracts` war vor diesem Lauf von keinem
    Guard der Datei renderbar** — obwohl es 25 Punkte von A2 beantwortet.
  - Die zehn unterscheidenden Zahlen muessen **ausserhalb der Karte in beiden Dateien null Mal**
    stehen, mit einem Schnitt per Klammerabgleich; und der Schnitt muss nachweislich etwas
    entfernt haben, sonst waeren die Nullen leer.
  - Jede Zahl in purpose/intuition/pitfall/example/check/answer nach Fundstellenzahl gepinnt und
    zwischen deutschem Dezimalkomma und englischem Punkt **transponiert statt zweimal geschrieben**.
- **`kernel-contracts` in die Render-Sweep aufgenommen**: 17 -> **18 Labs**, 33.487 -> **69.937
  Zustaende** in beiden Sprachrichtungen. Laufzeit der Suite dadurch 163 s -> 237 s.
- **Mutationstest: 58 Mutationen, 55 echte, 55 gefangen, 0 entkommen, 0 unerklaert inert**, 3
  Kontrollmutationen in bewusst ungebundenen Feldern (DE-Titel-Interpunktion, DE-Alias-Reihenfolge,
  EN-`read`-Formulierung) blieben gruen, Kontrolllauf vor und nach jedem Durchgang gruen.
  Schlankfassung 0,5 s gegen 237 s.
- **Zwei echte Entkommer des ersten Durchgangs wurden durch Nachschaerfen geschlossen:**
  1. **Zwei Bytebreiten genuegten.** `KC_PRECISIONS` auf zwei Eintraege zu kuerzen blieb gruen —
     an zwei Punkten ist „frei von b" nicht von „an diesen zwei Punkten zufaellig gleich" zu
     unterscheiden. Der Guard verlangt jetzt drei, mit der Begruendung im Code.
  2. **Die Verdikt-Prosa des Labs war unbewacht.** „lies strictly below 3" liess sich zu „lies
     around 3" abschwaechen, ohne dass etwas ansprang: der Satz ist ein **UI-String**, keine
     Kartenfeld, und die Kartenpins sehen ihn nicht. Der Block liest jetzt den Callout aus dem
     Markup, holt seine englische Uebersetzung aus dem Pack und verlangt in beiden Sprachen beide
     Richtungen, die exakte 2 und die eine freie Groesse — je genau einmal. Das ist eine neue
     Blindstelle fuer [[cs336-mutation-test-blind-spots]]: **ein Lab-Callout ist Prosa, die kein
     Kartenpin erreicht.**

## Verifikation

- Volle Suite **gruen: 125 Bloecke, exit 0**, Laufzeit 237 s.
- **Kein Browsertest** (geplanter Lauf, `preview_start` unbeaufsichtigt gesperrt). Ersatz headless:
  alle 90 Zustaende des neuen Modus in beiden Locales gerendert, 3.874 Zeichen je Render, kein
  `undefined`/`NaN`/Template, jede Zelle zurueckgelesen; dazu die beiden sprachweiten Sweeps der
  Suite (`english render` ueber 69.937 Zustaende: kein deutsches Wort im englischen Render;
  `panel i18n`: jeder deutsche Textknoten uebersetzt).
- DE/EN-Paritaet der Karte: gleiche Felder, 6 `vars` auf beiden Seiten, **454 Ziffern in beiden**,
  keine fremde Dezimaltrennung ausser den acht Sektionsnummern `§3.1`/`§3.1.1`, die in beiden
  Sprachen so geschrieben werden.
- Cache-Bump auf **v146** (sw.js zweimal, index.html einmal); README 115 -> 116 Formeln;
  Quellkommentar der Accordion-Route auf 116/360/108/136/363.

## Offener Rest

- **Push nach `origin/main`** (steht weiter auf v136) — die Entscheidung liegt beim Menschen.
- Die drei Nachbarzahlen derselben Lecture-6-Stelle (`MKN reads`, `MK + KN reads`, die 90 gegen 54
  Bloecke) sind bewusst **nicht** aufgenommen: die Tile-Reihenfolge fuehrt `tile-group-order` schon
  vollstaendig, und `MKN`/`MK + KN` sind die Vorstufe derselben Rechnung.
- **Naechster pruefbarer Hebel derselben Art:** die Assert-Achse ist mit diesem Lauf nur an ihrem
  Intensitaets-Cluster abgetastet, nicht ausgemessen. Offen sind die uebrigen rechnenden Asserts der
  Traces, insbesondere `compression_ratio == 1` (Lecture 1) und
  `get_memory_usage(torch.empty(12288 * 4, 12288)) == 2304 * 1024 * 1024` (die 2,3-GB-Zeile) — beide
  sind gedruckte Gleichungen mit exaktem Wert, und fuer die erste fuehrt die App schon ein Lab
  (`compression-ratio`), was die Pruefung billig macht.
- `memory.md`s Eintrag zu A2 §8 war veraltet und ist korrigiert; die Lehre daraus steht jetzt als
  Pruefreihenfolge in [[cs336-audit-status]].
