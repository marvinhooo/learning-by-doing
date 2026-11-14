# Deep Review 2026-11-14 — der Nenner, der mitlernt

Geplanter Lauf, Zähler 51 -> 52. Gebaut auf dem Kettenkopf v172 (`0b0ce71`) im zugewiesenen
Worktree `quizzical-hodgkin-0f8596`, per `git merge --ff-only` von v136 aufgeholt. Ahnenprüfung
über alle `refs/heads` und `refs/remotes`: keine Spitze außerhalb des Kopfs. Die Worktrees der
jüngsten Läufe (`modest-lamarr`, `dazzling-banach`) sind sauber, nichts zu bergen. Keine laufende
Codex-Session (Haupt-Checkout-mtimes unverändert vom 05.10.).

## 1. Der notierte Hebel — nachgemessen

v172 nannte vier gemessene Kandidaten aus Lecture 17 und 14. Gebaut wurde der erste:
`freezing_parameters` (Trace-Zeilen 218–235). Gegen den Kopf:

| Stelle | Stand vor v173 |
|---|---|
| `no_grad` in der App | 2 Treffer, beide fremd (Evaluationsschleife, Trainingsschleifen-Regel) |
| „eingefroren“ bei `old_log_probs` | immer der **Zeitpunkt** (einmal je Rollout-Batch), Modus B „recompute“ |
| „ohne Gradient“ | nur als Antwortoption im Quiz „Woher kommen old_log_probs?“ |
| Gradient eines Ratios, ∇ρ = ρ·∇log π | nirgends |
| `rl-memory-copies` | „an Speicher praktisch nichts“ — ohne die Bedingung `no_grad` |

A5 schreibt dreimal, man müsse „a few lines to your training script“ ergänzen, um `old_log_probs`
zu rechnen (Probleme `compute_policy_gradient_loss_off_policy`, `…_gspo` und §6.4), und sagt
nirgends, dass diese Zeilen keinen Graphen tragen dürfen. Die Unit-Tests bekommen `old_log_probs`
als fertigen Tensor und können den Fehler nicht sehen.

## 2. Der Befund

Lecture 17: `w = 2`, `p = σ(w)`, `p_old = σ(w)`, `ratio = p/p_old`, `ratio.backward()`. Die PDF
druckt die beiden `w.grad` nicht: **0 ohne `no_grad`, 1 − σ(2) = 0,1192 mit**.

Allgemein: ∇ρ = ρ·(∇log π_θ − ∇log π_old). Eingefroren ist das am ersten inneren Schritt genau
∇log π_θ — noclip, grpo und gspo rechnen dort exakt den Gradienten von none. Mit Graph am selben θ
ist ρ als *Funktion* identisch eins, der Gradient exakt null, der Loss-*Wert* derselbe.

Per PyTorch 2.11 an einer Mini-Policy bestätigt (Embedding + Linear, AdamW, `weight_decay = 0`):

| old_log_probs | ohne Graph (`no_grad`) | mit Graph |
|---|---|---|
| einmal je Rollout-Batch (§6.4) | Schritt 1 = none, Schritte 2–32 echte Korrektur | Schritt 1 Gradientennorm **0,0**, Schritt 2 **RuntimeError** „modified by an inplace operation“ |
| vor jedem Schritt neu | jeder Schritt = none, Clip Fraction 0 | jeder Schritt Gradient 0, **nie ein Fehler**, Policy bewegt sich nie |
| on-policy (train_batch_size = 256) | = none (bekannt) | Gradient 0 über alle 200 Schritte, nie ein Fehler |

Speicher: mit Graph hält der Old-Forward mindestens die log_softmax-Ausgabe aller 256 Antworten,
M_logits(k = 1) = 262.144·V Byte — den Tensor, den `gradient_accumulation_steps = 32` teilen soll
(bei V = 32.000 schon 8,3886 GB, mehr als der Trainingszustand von 8,0000 GB in `rl-memory-copies`).

## 3. Umsetzung

- **Formelkarte `ratio-freeze-gradient`** (DE/EN, Antwortschlüssel, `l17`/`a5`): Lecture 17s
  Zahlen, die Identität, die zwei Achsen von „eingefroren“, die A5-Folgen, Kurzcheck (a) on-policy
  mit Gradientennorm 0, (b) „am ersten Schritt ist es egal“. Kuratiert in der Lecture-17-Station,
  im Concept `off-policy` (nach `importance-ratio`) und `rlvr-systems` (nach `rl-memory-copies`).
  119 -> 120 Formeln. Lecture 17 bietet jetzt auch das Lab `rlvr-system-transfer` an.
- **Lab `rlvr-system-transfer`, Modus D „was eingefroren heißt · Zeitpunkt und Graph“**:
  train_batch_size × Zeitpunkt × Graph = 16 Zustände, exakt. Lecture 17s Beispiel, Schrittleiter
  des ersten Rollout-Batches, Lernsignal/Korrektur/Null/Abbruch, Lernschritte über den Lauf,
  gleichzeitig lebende Old-Graphen; bei 256 der Hinweis, dass der Zeitpunkt kein Regler ist.
  Vierte Kurzcheck-Frage, fünfter Irrtum, Formel- und Symbolzeile ergänzt.
- `rl-memory-copies` Beispiel (7): „solange dieser Forward unter torch.no_grad läuft“ (DE/EN).

## 4. Verifikation

- Neuer Guard-Block `card ratio freeze gradient` (1.214 Prüfungen in der Schlankfassung): w einmal
  aus dem Trace, sonst eigene Wege — zentrale Differenzen auf 33 w, die Identität auf 120
  Softmax-Fällen, Schritt-1-Gleichheit der vier Methoden auf 12 Sequenzen beider Vorzeichen (und
  ihr Ende nach einer Bewegung), ein **Replay der Trainingsschleife mit Versionszähler** je
  `optimizer.step()` gegen `rsFreezePlan` in allen 16 Zuständen, 32 Render-Zustände zellweise in
  DE und EN, Kartenzahlen feldgebunden, Verdrahtung und Kurzcheck, vier Fixtures + Kontrolle.
- **Mutationstest: 48 Mutationen gefangen, 0 entkommen, 0 inert, 2 Kontrollen grün** (vor und nach
  dem Lauf grün). Der erste Lauf hatte 3 Entkommer und 1 inerte Mutation, alle vier echte
  Blindstellen des Blocks: (1) der Erklärsatz der Speicherzeile war ungeprüft; (2) die englischen
  Statustexte wurden über den Sprachpack verglichen und bestätigten sich deshalb selbst — jetzt mit
  Schlüsselwort je Status und Ausschluss der fremden; (3) `value="same"` gibt es auch in Frage 3 —
  jetzt im eigenen Select gelesen; (4) die EN-Phrase „262,144·V bytes“ stand zweimal, die Mutation
  wurde präzisiert. Zwei äquivalente Ausdrücke in `rsFreezePlan` (`|| steps === 1`, der Sonderfall
  für `runSignal`) wurden vorher als redundant entfernt statt als „äquivalent“ gezählt.
- Volle Suite grün: 130 Blöcke, exit 0, 311 s (Kopf 129). Unterwegs fingen ältere Blöcke drei erwartete Stellen:
  Locale-ID-Reihenfolge der Formeln, README-Zählung 119 -> 120, Cache-Eintrag in activity.md, und
  den Akkordeon-Kommentar (jetzt 120/371/112/139/374). Der Modus-C-Block zählt vier Modi, und der
  Block `clip fraction` las die Auflösung des Kurzchecks mit genau drei Feldern — er liest jetzt die
  ersten drei und lässt ein viertes zu, das `card ratio freeze gradient` selbst hält.
- **Kein Browsertest** (unbeaufsichtigt gesperrt). Ersatz: Modus D headless in DE und EN gerendert
  und gelesen; Render-Sweep und englischer Render der vollen Suite.

## 5. Offen / nächste Hebel (gemessen, nicht gebaut)

1. **L17 Sortier-Task** (Zeilen 154–164): `sort_distance_reward` gibt [0, 3, 1, 2] und [7, 2, 2, 5]
   beide 1, `sort_inclusion_ordering_reward` 6 und 3. Zusatz aus dieser Messung: konstante
   Antworten wie [2, 2, 2, 2] bekommen 4 von 7 (Ordnung 3 + Inklusion 1) — mehr als [7, 2, 2, 5] —,
   ein lokales Optimum, das Lecture 17s „stuck in local optima“ (Zeile 550) konkret macht.
2. **L17 Zeile 555**: Std-Normalisierung als Längenbias bezeichnet; der Längenbias kommt vom
   1/|o|-Nenner, der Std-Nenner gewichtet nach Schwierigkeit (A5 `derive_difficulty_reweightings`).
3. **L14 Bloom**: `num_mistakes / (len(items) + num_mistakes)` ist FP/(TP+FP), keine FPR.
4. Außerdem: Push nach `origin/main` (Entscheidung des Menschen), Browsertest der Modi C/D bei
   360 px in DE/EN, `FC_PUBLISHED` (tote Daten).
