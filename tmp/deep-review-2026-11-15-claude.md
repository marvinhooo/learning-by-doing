# Deep Review 2026-11-15 — die Antwort, die mehr Credit bekommt

Geplanter Lauf, Zähler 52 -> 53. Gebaut auf dem Kettenkopf v173 (`87e7be2`) im zugewiesenen
Worktree `suspicious-wilson-522915`, per `git merge --ff-only` von v136 aufgeholt. Ahnenprüfung
über alle `refs/heads` und `refs/remotes`: keine Spitze außerhalb des Kopfs; keine uncommittete
Arbeit in den Worktrees der jüngsten Läufe. Keine laufende Codex-Session.

## 1. Der notierte Hebel — nachgemessen

v173 nannte als ersten Kandidaten Lecture 17s Sortier-Rewards. Gegen den Kopf:

| Stelle | Stand vor v174 |
|---|---|
| `sort_distance_reward`, `sort_inclusion_ordering_reward`, `simple_task` | 0 Treffer in DE und EN |
| `max_rewards` (vierter Delta-Modus der Lecture) | 0 Treffer |
| A5 §3.3 „keine Teilpunkte“ | als Tatsache im Glossar/Quiz, nirgends begründet |
| „lokale Optima“ (Lecture 17, Zeile 550) | 0 Treffer im RL-Kontext |

Das ist das erste, durchgehende Beispiel der Lecture (Reward → Deltas → Loss → Experimente), und
wer die App statt der Lecture benutzt, hätte es nie gesehen.

## 2. Der Befund

Die Lecture inspiziert die sechs Werte, druckt sie aber nicht: `sort_distance_reward` gibt
[0, 1, 2, 3], [7, 2, 2, 5] und [0, 3, 1, 2] die Werte **4, 1, 1**, `sort_inclusion_ordering_reward`
**7, 3, 6**. Sie begründet den zweiten Reward damit, dass er der dritten Antwort mehr Credit gibt.

**Genau diese Antwort ist unter ihm eine Falle.** Lecture 17s Modell zieht jede Position
unabhängig; entscheidend ist, ob eine Einzeländerung verbessern kann.

- Eine Einzeländerung berührt zwei Nachbarpaare und kann nie beide reparieren (dafür bräuchte es
  r[i−1] ≤ v ≤ r[i+1] < r[i−1]) — die Ordnung steigt höchstens um eins, für jede Antwort.
- Auf einer Permutation des Prompts kostet sie genau einen Inklusionspunkt.
- Also ist **jede der 23 unsortierten Permutationen unverbesserbar** — die vernünftigen
  Zwischenstände (richtige Zahlen, falsche Reihenfolge) sind die Fallen.

| Ziffern 0–7, 4.096 Antworten | Stufen | Plateaus | Fallen | strikt |
|---|---|---|---|---|
| `sort_distance_reward` | 4.095 | 0 | 0 | 0 |
| `sort_inclusion_ordering_reward` | 3.946 | 0 | 147 | 2 |
| binär wie A5 | 28 | 4.067 | 0 | 0 |

**Falle ist nicht Plateau:** Aus [0, 3, 1, 2] ist eine bessere Ziehung unter Inklusion + Ordnung
und unter dem binären Reward *exakt gleich* wahrscheinlich — (1 − ε)·(ε/7)³ = 2,6239·10⁻⁶ bei
ε = 0,1, weil in beiden nur die sortierte Antwort besser ist. Aber nur unter dem Teilpunkte-Reward
sind 32,19 % der Ziehungen schlechter und ziehen mit negativem Advantage zurück.

**Dichte:** Im Trainingslauf der Lecture (vocab_size 5, drei Positionen, num_responses = 10,
gleichverteilte Policy) trägt eine Gruppe mit 7,7181 % (binär, etwa eine von 13) gegen 99,8692 %
(Distanz) und 99,9682 % (Inklusion + Ordnung) Signal. Der separable Distanz-Reward kauft die
Dichte ohne eine einzige Falle.

## 3. Umsetzung

- **Formelkarte `partial-credit-landscape`** (DE/EN, Antwortschlüssel, `l17`/`a5`), kuratiert in
  der Lecture-17-Station und im Concept `rl-setup`. 120 -> 121 Formeln.
- **Lab `reward-landscape`**, Modus A „eine Antwort, drei Rewards“ (9 kuratierte Antworten, ε-Regler)
  und Modus B „wie oft eine Gruppe Signal trägt“ (G-Leiter mit A5s 8 und der Lecture 10). Vier
  Kurzcheck-Fragen, objektiv gewertet. 64 -> 65 Labs.

## 4. Verifikation

- Neuer Guard-Block `card partial credit landscape` (18.897 Prüfungen): eigene Referenz aus dem
  Trace-Python, Brute-Force-Klassifikation, Permutationssatz Änderung für Änderung, jede Prosa-Zahl
  aus der Referenz in DE und EN, 68 Renderzustände zellweise in beiden Sprachen, 5 Fixtures +
  Kontrolle. Render-Sweep-Eintrag: 21 Labs / 104.947 Zustände.
- **Mutationstest: 48 gefangen, 0 entkommen, 0 inert, 2 Kontrollen grün.** Erster Lauf: 1 Entkommer
  (vertauschte Zeilenbeschriftungen der Landschaftstabelle) und 1 inerter Anker — beide geschlossen.
- Volle Suite grün: 131 Blöcke, exit 0, 319 s. Ältere Blöcke fingen unterwegs u. a. ein echtes rohes
  `<` im Karten-`expr`, das `formulaMarkup` ungeescaped einsetzt.
- **Kein Browsertest** (unbeaufsichtigt gesperrt). Ersatz: headless in DE und EN.

## 5. Offen / nächste Hebel (gemessen, nicht gebaut)

1. **A5-Format-Teilpunkt unter MaxRL:** sind alle Antworten formatiert, ist r′ = c + (1 − c)·r
   affin — std-GRPO bleibt invariant, Dr. GRPO skaliert mit (1 − c), MaxRLs Gewicht 1/p wird zu
   (1 − c)/(c + (1 − c)p), gedeckelt bei (1 − c)/c. Trifft `derive_difficulty_reweightings` und
   `try_your_own` direkt.
2. **L17 `max_rewards`:** unter binärem Reward identisch mit RFTs Indikator, unter Teilpunkten „das
   Gruppenbeste, wie schlecht es auch ist“.
3. **L17 Zeile 555:** Std-Normalisierung als Längenbias bezeichnet; der Längenbias kommt vom
   1/|o|-Nenner.
4. **L14 Bloom:** `num_mistakes/(len(items)+num_mistakes)` ist FP/(TP+FP), keine FPR.
5. Push nach `origin/main` (Entscheidung des Menschen), Browsertest des neuen Labs bei 360 px.
