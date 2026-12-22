# Deep Review v196 — 2026-12-12

**Drei Prüfungen, drei verschiedene Fragen.** Shortcut-Etappe 1 verlangt Shape-Asserts, einen
Äquivalenztest und — seit v195 — eine unabhängige Referenz, und sagt nirgends, welche welchen
Fehler findet. Dieses Lab rechnet es aus. Dabei fiel ein Fehler in der Etappe selbst auf, und zwar
in der Zeile, die v195 gerade eingefügt hatte.

Kettenkopf vorher: **v195** (`c0ccdab`, `claude/deep-review-v195`). Der zugewiesene Worktree
`competent-hawking-73bfb1` stand auf v136 (`781cdad`, Vorfahre), per `git merge --ff-only`
nachgezogen. Ahnenprüfung über `refs/heads` und `refs/remotes` vor dem Lauf: nichts außerhalb von
v195. Der Worktree `learning-platform-80-20-cbec17` trägt weiter seine uncommittete Nutzerarbeit;
ihr Inhalt ist in v195 geborgen (mtime 2026-12-10 16:18, vor der Bergung am 11.12.).

---

## 1. Erledigt: Punkt 4 des v195-Reports

v195 hatte gefragt, ob die anderen „welcher Test findet was"-Labs denselben Defekt tragen: ein
Spielzeugmodell, dem die Abhängigkeit fehlt, über die der Fehler leckt. Geprüft wurden
`target-shift`, `init-scale` und `decode-sampling`. **Alle drei sind sauber**, und zwar aus einem
gemeinsamen Grund, der die Frage auch für künftige Labs beantwortet: ihre Modelle sind *exakt*,
nicht simuliert.

- `decode-sampling` bekommt die acht Logits direkt vorgegeben — es gibt keine Attention, über die
  etwas lecken könnte. Seine beiden heiklen Aussagen sind algebraisch: „Temperatur nach dem
  Softmax" ist die Identität, weil sich 1/τ im Nenner kürzt, und „Renormalisierung vergessen" hat
  Abstand null, weil `torch.multinomial` intern normalisiert.
- `target-shift` rechnet die empirische bedingte Entropie eines Zählmodells über genau ein
  Kontexttoken und sagt das auch: ein größeres Modell kann sie nicht unterbieten. Der Loss null
  der nicht verschobenen Regel folgt aus `row.size === 1`, nicht aus einer Näherung.
- `init-scale` benutzt die zentralen Momente der bei ±3 abgeschnittenen Normalverteilung in
  geschlossener Form (kein Zufallszahlengenerator im Lab) und trennt den systematischen Anteil
  (1,342161 %) vom Stichprobenanteil, der mit 1/√n fällt.

## 2. Das neue Lab `kv-equivalence`

Punkt 2 des v195-Reports, dort entworfen und nicht gebaut. Fünf Fehler, von denen keiner einen
Fehler wirft, gegen sechs Lesarten der drei Prüfungen:

| Fehler | findet ihn |
|---|---|
| RoPE-Position 0 im Decode | nur der Äquivalenztest (beide Lesarten) |
| Maske nach dem Softmax | Äquivalenz (alle Zeilen) und beide Referenzen |
| Skalierung mit √d_head vergessen | nur die Referenz |
| GQA-Zuordnung `repeat` statt `repeat_interleave` | nur eine Referenz mit eigener Erweiterung |
| Erst erweitern, dann cachen | nur ein Assert auf die Cache-Achse |

Der Grund ist strukturell und steht so im Lab: Der Äquivalenztest vergleicht zwei Wege, ist also
blind für alles, was beide teilen — und das sind drei der fünf. Die Referenz prüft den vollen
Forward, ist also blind für den Fehler, der nur im Decode sitzt. Der Shape-Assert sieht allein,
was eine Achsenlänge ändert.

**Zwei Reglerstellungen machen einen Fehler für alle sechs Lesarten unsichtbar.**

- Bei H_kv = 1 und H_kv = H sind `h mod H_kv` und `h div (H/H_kv)` dieselbe Abbildung (0,0,0,0
  beziehungsweise 0,1,2,3). Der Zuordnungsfehler *existiert* dort nicht, statt nur unentdeckt zu
  bleiben — das Lab zeigt beide Zuordnungszeilen nebeneinander, damit der Leser das selbst sieht.
  Nur bei H_kv = 2 sind sie verschieden (0,0,1,1 gegen 0,1,0,1), und erst dort schlägt die
  Referenz mit eigener Erweiterung an (8,57e-1 gegen 0 bei der geteilten).
- Bei k = 1 besteht „Maske nach dem Softmax" die auf die Decode-Zeilen verkürzte Äquivalenz, weil
  die einzige Decode-Zeile die letzte der Sequenz ist und für die letzte Zeile nichts zu maskieren
  bleibt. Gemessen: exakt 0,00e+0 bei T = 4, 6 und 8, gegen 1,36e-1 bei k = 2.
- Bei H_kv = H wird zusätzlich das Erweitern vor dem Cachen gratis (Faktor eins). In dieser
  Stellung sind zwei der fünf Fehler von nichts mehr zu sehen.

## 3. Befund an der eigenen Etappe

Die fünfte Zeile der Lösungsskizze von Etappe 1 — von v195 selbst eingefügt — schlug als
unabhängige Referenz `F.scaled_dot_product_attention mit is_causal=True auf den erweiterten K und V`
vor. Sind das *deine* erweiterten K und V, erbt die Referenz die GQA-Zuordnung und schweigt zu
genau dem Fehler, den sonst nichts findet. Gemessen bei H_kv = 2: `refShared` 0, `refOwn` 8,57e-1.
Die Zeile nennt jetzt die Bedingung — die Referenz muss K und V selbst aus K_kv erweitern — und
verweist auf das Lab. Dieselbe Lehre wie in v195 (eine Prüfung ist nur so unabhängig wie ihre
Eingaben), eine Ebene tiefer.

## 4. Prüfung

- Guard `kv-equivalence`, **1.987 Checks**. Zwei unabhängige Wege, nicht ein zweites Eintippen:
  (1) eine **Regeltabelle**, abgeleitet aus der Frage, die jede der sechs Lesarten stellt — nicht
  aus der Messung. Jede der 27 Reglerstellungen muss ihr Zelle für Zelle zustimmen, also brechen
  beide Richtungen jeder Koinzidenz. (2) eine **zweite Attention, andersherum geschrieben**:
  Softmax ohne Max-Verschiebung, die Zuordnung als vorab gebaute Tabelle, der geteilte Weg mit
  eigenem Cache-Array. Dazu die Kontrollzeile, die in jeder Spalte exakt null lesen muss, die
  Zuordnungszeilen Ziffer für Ziffer, das Rücklesen vom Bildschirm in beiden Sprachen und die drei
  Antwortschlüssel aus den gemessenen Mengen statt aus getippten Namen.
- **Die Toleranz ist von beiden Seiten gebunden.** Der Mutationstest hat sie zweimal entlarvt: Eine
  Toleranz, die nur „unter der kleinsten echten Abweichung" liegen muss, überlebt jede Lockerung bis
  1e-9, und eine abgeschaltete Messung überlebt sie ganz. Gemessen stimmen die beiden
  Implementierungen auf **2,220446e-16** überein (ein ulp bei Skala 1), und die kleinste Abweichung,
  die die Tabelle „durchgefallen" nennt, ist **3,453708e-2** — zehn Dekaden Fenster. Der Guard
  verlangt jetzt, dass die Toleranz darin sitzt: höchstens 1e5-fach über der gemessenen
  Übereinstimmung und mindestens 1e6-fach unter der kleinsten echten Abweichung.
- **Mutationstest: 48 Mutanten, 48 gefangen, 0 entkommen, 0 inert**, Kontrolle vor und nach dem Lauf
  grün. Darunter zehn Mutationen am **Guard-Modell selbst** (Regeltabelle, zweite Implementierung,
  Toleranz) — ohne sie hätte die Tabelle nur den Text geprüft und nicht das Modell. Schlankfassung
  nach jeder Guard-Änderung neu gebaut, Fang an `^Error: kv-equivalence: ` erkannt statt am
  Blocknamen, jede Mutation gegen den unveränderten Text auf Trefferzahl 1 geprüft.
- **Zwei zunächst entkommene Mutanten waren beide echte Lücken, keine Streichkandidaten.**
  (1) `kveNumericKey` war wirkungslos: „expandBeforeCache" trifft in `kveAttend` und `kveSplit` keinen
  Zweig, also rechnet die Funktion ohnehin das korrekte Modell — die Absicht war nirgends zugesichert.
  Jetzt steht sie da: die Erweiterung muss auf „correct" zeigen, jede andere Variante auf sich selbst.
  (2) die Toleranz, siehe oben.
- **Volle Suite auf dem Endstand grün: 151 Blöcke, exit 0.** Zwei echte Verdrahtungslücken fand sie
  dabei: die README zählte 73 Labs statt 74, und `OBJECTIVE_LAB_IDS` trug meine neue ID zwischen
  `"bon-kl-ledger"` und dem Spread — der `bon kl ledger`-Guard prüft dort die wörtliche Adjazenz
  `'"bon-kl-ledger",...Object.keys(LAB_OBJECTIVES)'`. Meine ID steht jetzt davor; der fremde Guard
  bleibt unberührt, aber **dieser Anker ist eine vorbestehende Sprödheit** und wird jedem nächsten
  Lab, das am Ende der Menge eingefügt wird, dasselbe tun.
- **Kein Browsertest** (geplanter Lauf, `preview_start` gesperrt). Ersatz: der Render-Sweep der Suite
  rendert alle 162 Zustände des Labs (3 × 3 × 3 × 6) in DE und EN durch den echten Übersetzer, prüft
  jeden gegen `undefined` und unaufgelöste Platzhalter, hält zehn Anker und drei Verbote, und
  vergleicht den DOM-Pfad gegen den Binder-Pfad. Die Sprachprüfungen `panel i18n`, `attribute i18n`
  und `english render` deckten zwei fehlende Übersetzungen auf (der `aria-label` der Bühne) und sind
  jetzt grün.
- Nachgerechnet und von Hand gegengeprüft: Llama-3-70B-Cache 2 · 80 · 8 · 128 · 2 Byte = 320 KiB je
  Token, nach dem Erweitern 2.560 KiB, Faktor 8 — dieselben Zahlen, mit denen Etappe 2 rechnet.

## 5. Nächste Hebel

1. **Browsertest nachholen** (DE/EN, 360 px) — offen seit v195, für `causal-invariance` und jetzt
   auch für `kv-equivalence` und die Shortcut-Seite.
2. Aus v194 offen: Lab zu `eval-metric-floor`, Lab zu `activation-parallel-floor`,
   `moe-capacity` zitiert L4 S. 34, wo „capacity" nur Grafikbeschriftung ist.
3. **Shortcut-Etappen 2 bis 4 auf dieselbe Frage prüfen,** die dieses Lab für Etappe 1 gestellt
   hat: Welche Prüfung, die eine Etappe vorschlägt, ist für welchen ihrer eigenen Fehler blind?
   Etappe 2 rechnet, prüft aber nichts; Etappen 3 und 4 nennen Tests, die noch nicht nachgerechnet
   sind.
4. Die drei exakten Modelle aus Abschnitt 1 sind ein Muster, nicht ein Zufall: Ein Lab, dessen
   Modell *exakt* ist (gegebene Logits, geschlossene Momente, Zählmodell), kann die
   Spielzeugmodell-Falle nicht haben. Bei neuen Labs zuerst fragen, ob das Modell exakt sein kann.
