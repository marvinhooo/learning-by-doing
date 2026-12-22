# Deep Review v151 — 2026-10-20

**Was n_evals kostet** (Handout-Abgleich A3 §3.1, Brücke in `target-config`)

Branch `claude/deep-review-v151`, gebaut auf dem Kettenkopf v150 (`6c73504`).
Geplanter Lauf, Iteration Counter 30 → 31.

## 1. Der Hebel aus v150 — geprüft, die Antwort ist „nein, exakt"

v150 fragte, ob `n_evals` ein Varianzhebel ist: Die API liefert je Lauf eine *Folge* von
Validierungsverlusten — lässt sich der Endwert aus den letzten Einträgen besser schätzen?

Nein. Alle Einträge stammen vom **selben** 2¹⁸-Set. Der Stichprobenfehler aus
`validation-noise` steckt in jedem Eintrag als dieselbe Ziehung; das Mittel der letzten k
Einträge behält ihn mit Faktor 1 (volle Kovarianzsumme: alle Einträge der Matrix sind gleich).
Dazu stammt jeder frühere Eintrag von einem kürzer trainierten, noch nicht abgekühlten Lauf und
zieht das Mittel nach oben. Dass ein Zwischenstand kein kurzer Lauf ist, trug `decay-horizon`
bereits. Der Endwert ist der letzte Eintrag, wie A3 es vorschreibt.

## 2. Die Lücke daneben — die Kosten, und wo sie sich verstecken

`target-config` baut die einzige Brücke von A3s Wall-Clock-Budget (48 B200-Stunden) zu einem C
in FLOPs, und zwar aus einem Satz der App selbst:

> „aus einem abgeschlossenen Lauf kennst du used_runtime_seconds, total_train_tokens und dein N,
> also 6ND/t FLOP je Sekunde."

Aber A3 §3.1 (S. 4) lässt jeden Lauf nach jedem seiner n_evals Abschnitte das ganze
Validierungsset auswerten, und S. 5 fixiert es auf 2¹⁸ Tokens. Diese Zeit steckt in t. Im
Markup stand zu `n_evals` nur, wie viele Einträge es in `val_losses` erzeugt und dass der
letzte zählt — weder die Kosten noch die Verzerrung des abgelesenen Durchsatzes.

Mit Lecture 2s Aufteilung (Trace S. 12: Forward 2, Backward 4, Total 6 je Datenpunkt und
Parameter; S. 9: `actual_flop_per_sec = actual_num_flops / actual_time`):

    f = n_evals · V / (3D)        6ND/t = R / (1 + f)

**N kürzt sich.** f hängt weder an der Modellgröße noch an der Zählweise (der Faktor 2,37
zwischen A3s 12·L·d² und der Gesamtzahl fällt heraus) — nur an D.

| Lauf | D | n_evals | f | 6ND/t | 48 h werden |
|---|---|---|---|---|---|
| A3s Beispielanfrage (S. 6) | 1.048.576 | 16 | 1,333333 | 0,428571 · R | 20,5714 h |
| mittleres Tier (`run-budget-ledger`) | 33.554.432 | 16 | 0,041667 | 0,960000 · R | 46,0800 h |
| mittleres Tier | 33.554.432 | 1 | 0,002604 | 0,997403 · R | 47,8753 h |

Die Beispielanfrage durchläuft in ihren Evaluationen 4.194.304 Tokens — viermal so viele, wie
sie trainiert. Und sie ist der Lauf, der als Erster fertig ist, also der, an dem man den
Durchsatz zuerst abliest.

**Eine Koinzidenz macht das Handout-Beispiel blind:** dort ist D/V = 4 und n_evals·V/D = 4, weil
n_evals = 16 = (D/V)². Die verkehrte Regel D/(3V) liefert exakt dieselben 4/3. Erst das mittlere
Tier trennt die beiden (0,041667 gegen 42,666667, Faktor 1024). Das ist nach v150 (√V = m = K =
512) das zweite Mal in Folge, dass A3s eigene Zahlen genau die Verwechslung verstecken, gegen die
eine Karte geschrieben wird.

## 3. Was geändert wurde

- **Formelkarte `eval-overhead`** (DE/EN, Antwortschlüssel, Kategorie Ressourcen, Quellen A3 und
  L2, Seitenverweis „A3 S. 4–6 · L2 S. 9, 12"): acht Rechenschritte, drei Fallstricke
  (Kalibrieren an der Beispielanfrage; f mit dem Zeitanteil f/(1+f) = 0,571429 verwechseln — die
  Korrektur bleibt dann um 1,484848 zu tief; Einträge mitteln). Check (a): bei festem C ist
  f = 2N·n_evals·V/C, wächst linear mit N, das größte Modell eines Profils zahlt am meisten;
  (b): n_evals 16 → 64 vervierfacht f und senkt den Stichprobenfehler um den Faktor 1.
- **Verdrahtung:** Konzept `resource-accounting` (am Ende hinter `mfu`, Primer bleibt
  `training-flops`) plus dritter Check mit Antwort in beiden Sprachen; Lecture 2 direkt hinter
  `mfu`; Schnellpfad-Station `a3-scaling` (trägt `scaling_laws` als Kern und `target-config` als
  Lab).
- **`target-config`:** Dem 6ND/t-Satz der Brücke folgt jetzt ein Satz, was t außer dem Training
  enthält, mit Verweis auf die Karte (DE/EN).
- README 103 Formeln, Akkordeon-Kommentar 103 / 325 / 328, Cache v129.

## 4. Guard `card eval overhead` (109. Block, 307 Prüfungen)

- Das Kürzen von N läuft auf den **drei Parameterzählungen der App selbst** für A3s
  Beispielarchitektur (21.676.032 / 22.716.288 / 51.388.736) und auf `rbFlops`, dazu unter einem
  Kostenmodell mit einem Nicht-Parameter-Term. Gegenprobe: ein Backward von nur einem Forward
  verschiebt f — die 3 in 3D ist die eine Annahme.
- Die Verzerrung wird an allen drei Durchsätzen von `target-config` **simuliert**: Laufzeit aus
  FLOPs bauen, wie die Brücke zurücklesen, mit beiden Korrekturen R wiederherstellen.
- Die Koinzidenz wird gemessen und auf n_evals = (D/V)² zurückgeführt (bei 8 und 32 verschwindet
  sie).
- „Faktor 1" aus der Kovarianzsumme hergeleitet, gegen das √k der Unabhängigkeit; die Richtung
  des Bias steht auf `rpLoss`.
- Tokenzahlen und 48 Stunden werden aus `RB_TOKEN_CHOICES` und `TC_TARGET_SECONDS` gelesen.
- **Mutationstest:** 63 Mutationen, 61 gefangen, 2 grüne Kontrollen, 0 entkommen, 0 inert,
  jeder Fang mit dem Präfix des neuen Blocks; 8 Mutationen am Guard-Modell, 7 an App-Konstanten.

## 5. Verifikation

- Volle Suite grün (109 Blöcke), `check-term-examples.py` grün.
- Kein Browsertest (geplanter Lauf, `preview_start` gesperrt). Ersatz: die Render-Sweeps der
  Suite rendern Karte und Lab in beiden Sprachen; dass sie den neuen Brücken-Satz sehen, ist
  bewiesen — in einer Kopie ohne seine englische Übersetzung schlägt `renderer i18n` an.
- `check-reading-sync.mjs` läuft hier weiter nicht (kein `playwright`).
- **Browsertest v139–v151 steht aus.**

## 6. Für den Nutzer

- Wenn du A3 rechnest: Lies den Durchsatz **nicht** an der Testanfrage ab, sondern am längsten
  Leiterlauf, oder rechne `R = 6ND/t · (1 + n_evals·2¹⁸/(3D))`. Für Leiterläufe genügt ein
  kleines `n_evals`; der Endwert ist der letzte Eintrag.
- Alles ab v137 ist weiter **ungepusht**; `origin/main` steht auf `781cdad`.

## 7. Nächster Kandidat

A3s `model_seed` und die 409-Regel: dieselbe Konfiguration zweimal liefert 409, eine
Wiederholung braucht also einen anderen Seed — und weil die Datenreihenfolge fest ist, misst sie
nur Init-Rauschen. Lohnt eine Wiederholung ihr Budget, wenn der Fehler des Sets geteilt ist?
