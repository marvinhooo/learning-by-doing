# Deep Review 2026-10-22 (geplanter Lauf) - v152 geborgen, v153

Branch `claude/deep-review-v152-final`, Kettenkopf jetzt `cf378cc` (v153) auf `01d80d6` (v152)
auf `2628770` (v151). Alles ab v137 ist weiterhin ungepusht; `origin/main` = `781cdad`.

## 1. v152 lag zweimal uncommittet

Die Karte `seed-replication` (A3 `model_seed` + 409) war fertig gerechnet, aber zwei geplante
Laeufe brachen vor dem Commit ab:

| Worktree | Branch | Stand | Zustand |
|---|---|---|---|
| `upbeat-bartik-bc0268` | `claude/deep-review-v152` | 20.10. 21:57 | uncommittet, erste Fassung |
| `gracious-booth-5724b3` | `claude/deep-review-v152-geborgen` | 21.10. 09:28 | uncommittet, verfeinert (Reglernotiz korrigiert, Seiten A3 S. 3–6) |

Beide Branch-Spitzen stehen auf `2628770`, deshalb sah die Ahnenpruefung nichts; gefunden ueber
`git status` der Worktrees. Uebernommen wurde der juengere Stand per `git diff | git apply`; die
beiden Worktrees sind **nicht angefasst** und jetzt ueberholt. Aufraeumen (Worktree entfernen,
Branch loeschen) ist eine Entscheidung fuer dich.

Nachgeprueft: alle 25 Zahlen unabhaengig in Python, die drei A3-Zitate woertlich (S. 3, 4, 5).
Der Mutationstest zeigte zwei Luecken im Guard (Antwort (b) beim zehnfachen σ_seed und das
`latex`-Feld waren ungeprueft, 7 Mutationen entkamen) - geschlossen, danach 65 / 63 / 0 / 0.

## 2. v153 - was beim Pruning im Nenner bleibt (A5 §5.4)

**Luecke:** A5 §5.4 empfiehlt, Antworten mit Advantage null nicht durch das Modell zu schicken,
und verlangt, dass die geprunte Fassung denselben Gradienten liefert. Die App druckte nur den
geprunten Anteil, nicht welche Zahl danach noch vom ungeprunten Batch stammen muss.

**Antwort (Karte `pruning-denominator`):** Der Nenner bleibt B bzw. Z = B·L_max = 131.072. Wer die
Schleife aus §4.2.4 mit der geprunten Liste fuettert, multipliziert jedes Gewicht mit 1/(1 − p),
im Beispiel 1,6 (Mittelwert-Baseline) bzw. 3,764706 (RFT). Bei RFT laesst sich "um denselben
Faktor" nicht wortlich umsetzen (8,5 Microbatches).

**Nebenbefund - eine falsche Erklaerung im Lab `microbatch-denominator`:** Es begruendete, eine
Lernratensuche "absorbiere" einen gleichmaessigen Gradientenfaktor und finde bei vierfachem
Gradienten eine viermal kleinere Lernrate. A5 trainiert mit AdamW; Adam teilt den Faktor ueber
m̂/√v̂ selbst heraus. Mit torch nachgerechnet (A5s Einstellungen):

| Faktor | relative Parameteraenderung nach 60 Schritten |
|---|---|
| fest 4, AdamW | 1,3·10⁻⁷ |
| fest 4, SGD | 300 % |
| je Schritt wechselnd (Pruning-Anteile 25–62,5 %), AdamW | 22,7 % |

Korrigiert an vier Stellen je Sprache. Die Kernaussage des Labs (weder Test noch Lauf belegen die
Accumulation) bleibt und wird staerker: Unter AdamW ist ein fester Faktor fast unsichtbar.

Guard `card pruning denominator` (314 Pruefungen), Mutationstest 56 / 53 / 0 entkommen / 0 inert.

## 3. Vorab geprueft und geschlossen

- A2 `data_parallel_calcs`, `fsdp_calcs`, `tp_calcs`, `fsdp_tp_calcs`: `comm-crossover` rechnet
  alle vier vor, inklusive des nicht ueberlappten 2D-Falls.

## 4. Offen

1. **Browsertest v139–v153** steht aus (in geplanten Laeufen gesperrt; Ersatz war Headless-Render).
2. **Push**: Kette v137–v153 liegt nur lokal.
3. Naechster Kandidat (aus v153 abgeleitet): **Optimizer-Annahmen-Sweep** - jede Aussage der App
   ueber Gradientenskala, Lernrate oder Clipping gegen den Optimizer halten, den das jeweilige
   Assignment vorschreibt (A1 §4.3 und A5 §4.3: AdamW). Erster Treffer zum Pruefen: das
   Clipping-Lab sagt ohne min(1, ·) "haengt die effektive Lernrate nicht mehr vom Gradienten ab" -
   unter AdamW ist zu pruefen, was davon bleibt (Adam normiert selbst; uebrig bleibt vermutlich nur
   die relative Gewichtung der Schritte).
