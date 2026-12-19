# Deep Review 2026-10-23 (geplanter Lauf) - v154

Branch `claude/deep-review-v154`, Kettenkopf jetzt v154 auf v153 `ea3dcd2`. Alles ab v137 ist
weiterhin ungepusht; `origin/main` = `781cdad`. Vor dem Lauf: alle Branch-Spitzen (lokal und
remote) liegen in `ea3dcd2`; die uncommitteten Worktrees sind die bekannten alten
(`upbeat-bartik-bc0268`, `gracious-booth-5724b3`, beide durch v152 ueberholt, und drei aeltere).

## 1. Der Hebel: Optimizer-Annahmen-Sweep, Teil 1

Aus v153 folgte die Pruefung, ob die App irgendwo mit SGD argumentiert, wo das Assignment AdamW
vorschreibt. Gefiltert wurden alle 417 Saetze mit Lernrate, Schrittweite, Divergenz,
Gradientennorm oder Clipping auf Skalierungsaussagen.

**In Ordnung:** `microbatch-denominator` und `pruning-denominator` (v153), die μP-Tabelle, Modus A
von `stability-edge` (nennt AdamW selbst als Grenze seines Modells), das Optimizer-Lab, die Karte
`gradient-clip`, die λ^L-Optionen in `ablation-controls`.

**Drei Stellen in A1-Kontext argumentierten mit SGD:**

| Stelle | Alte Aussage | Unter AdamW |
|---|---|---|
| Konzept `clipping`, Begriff „Gradient Explosion“ | Norm 10.000 mal Lernrate 0,001 gibt einen Schritt von 10, Clipping begrenzt ihn auf 0,001 | Der Schritt in der Spitze geht gegen (1−β₁)/√(1−β₂) Normalschritte, 0,447 bei β₂ = 0,95 |
| Lab `loss-and-clip`, Variante „immer auf M skalieren“ | die effektive Lernrate haengt nicht mehr vom Gradienten ab | Ein ueber Adams Fenster fester Faktor kuerzt sich; Normen im Verhaeltnis 1 : 2 geben 5,41 % groessere Schritte |
| Lab `loss-and-clip`, Variante „Summe statt Mittelwert“ | dieselbe Lernrate divergiert bei anderer Batchgroesse | AdamW teilt den festen Faktor 8.192 heraus; falsch bleiben Test, geloggter Loss und Norm |

Alle drei sind in beiden Sprachen korrigiert. Das Konzept hat einen dritten Check mit Antwort.

## 2. Neue Formelkarte `adam-spike-clip`

Sie beantwortet die Frage, die die alte Erklaerung verdeckte: **Warum clippen, wenn Adam ohnehin
normiert?** Gerechnet im eingeschwungenen Zustand an A1s Zahlen, Spitze K = 10.000:

| | β₂ = 0,95 | β₂ = 0,999 |
|---|---|---|
| Schritt in der Spitze (Normalschritte; SGD: 10.000) | 0,447616 | 3,165108 |
| Grenzwert fuer grosse K | 0,447214 | 3,162278 |
| Aufblaehung von v | 5.000.000,95 | 100.000,999 |
| Schritte, bis v wieder unter dem Doppelten liegt | 301 | 11.508 |
| verlorene Normalschritte ueber die Erholung | 268,4 | 10.096,6 |
| mit Clipping c = 1 bei ueblicher Norm 0,5 (K = 2) | 0,47 | 0,50 |

Kernaussage: Unter AdamW schuetzt Clipping weniger den einen Schritt als die vielen danach, und β₂
setzt, wie lange eine Spitze das Training lahmlegt. Mit β₂ = 0,999 dauert die Erholung laenger als
A1s ganzer Low-Resource-Lauf (5.000 Schritte). Die Karte haelt das Modell offen: eine Spitze mit
demselben K in jeder Koordinate, konstanter Gradient davor und danach, ε vernachlaessigt.

Verdrahtet: Konzept `clipping` (am Ende), Lecture 2 direkt hinter `sgd-lr-toy`, Station `a1-train`.

## 3. Pruefung

- Alle Zahlen in Python unabhaengig gerechnet und gegen A1s Algorithmus 1 simuliert (Bias-Korrektur,
  ε = 1e-8): Abweichungen unter 1e-6 relativ, Fehlbetrag unter 0,01 Normalschritten.
- Guard `card adam spike clip`, 311 Pruefungen: Algorithmus 1 laeuft im Guard, Clipping mit der
  Regel des Labs, die Variante „always“ ueber `clipResult` des Labs, Summenfaktor aus dem
  Batch-Regler von `stability-edge`. Die drei SGD-Saetze sind dort als verschwunden gehalten, wo
  die App sie rendert.
- Mutationstest: **70 Mutationen, 68 gefangen, 2 Kontrollen gruen, 0 entkommen, 0 inert.** Der
  erste Lauf fand eine echte Luecke im Guard (Alias „spitze“ galt durch „gradientenspitze“ als
  vorhanden), geschlossen.
- Volle Suite gruen (112 Bloecke). Headless-Render DE/EN von Karte, Konzept, Lecture 2, Lab und
  `gradient-clip` ohne Befund; die vier „NaN“-Treffer sind Prosa („NaN oder Unendlich“).

## 4. Offen

1. **Browsertest v139–v154** steht aus (in geplanten Laeufen gesperrt; Ersatz war Headless-Render).
2. **Push**: Kette v137–v154 liegt nur lokal.
3. **Naechster Kandidat (Teil 2 des Sweeps):** Modus B von `stability-edge` rechnet die optimale
   Lernrate als B/(B + B_crit) - die Regel von McCandlish et al. fuer SGD - und druckt daraus
   exakte Faktoren (85,6667 bei B = 1, 2,4 bei B = 1024), ohne den Optimizer zu nennen. A1s
   `batch_size_experiment` laeuft mit AdamW. Weder L9 noch A1 nennen eine Regel fuer Adam; bevor
   etwas geaendert wird, braucht es eine Quelle (mindestens: die Grenze des Modells in den
   „Was dieser Modus nicht behauptet“-Kasten schreiben).
