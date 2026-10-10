# Deep Review 2026-10-10 (geplanter Lauf) — v140

## Ausgangslage

- Zugewiesener Worktree auf `781cdad` (`origin/main`). Kettenkopf war v138 `29bf018`
  (Branch `claude/deep-review-v138`), per `--ff-only` übernommen. Ahnenprüfung über
  `refs/heads` und `refs/remotes`: vorher und nachher liegt nichts außerhalb.
- **Fund:** Im Worktree `charming-mccarthy-525697` lag eine fertige, aber **nicht committete
  v139** (Schnellpfad 80/20, interaktive Session vom 09.10., letzte Änderung 14:37). Ich habe den
  Diff übernommen, die volle Suite war grün (97 Blöcke), und als `6ee9e8c` committet. Der fremde
  Worktree selbst ist **unberührt**, seine Änderungen stehen dort weiterhin uncommittet. Wer ihn
  später selbst committet, bekommt beim Merge identische Hunks, und die verschmelzen
  konfliktfrei.

## Folienabgleich Lecture 16 (RLVR, 67 Folien)

| Folien | Inhalt | In der App |
|---|---|---|
| 1–8 | Rest DPO, Varianten, SimPO | ja (v138 `dpo-derivation`) |
| 9–12 | Overoptimization, Mode Collapse, Kalibrierung | ja, qualitativ |
| 13–27 | PPO, Reward Shaping, GAE, Loss | ja (`ppo-clip`, `importance-ratio`, Labs) |
| 28–35 | GRPO, Baseline-Validität, Längenbias, Dr. GRPO | ja (`grpo-variants`, `advantage-normalizers`) |
| 36–50 | DeepSeek R1 / R1-Zero | teilweise: R1-Zero, SFT und Sprachkonsistenz da; **800k Distillation und gescheiterte PRM/MCTS fehlen** |
| 51–60 | Kimi K1.5 | **fehlte bis auf einen Satz**: Längenreward (55), Curriculum ∝ 1 − Erfolgsquote (56), Schwierigkeitsfilter Best-of-8 (53), Expert-Iteration-Vergleich (60) |
| 61–66 | Qwen 3 | **fehlte**: 3995 RL-Beispiele, Thinking-Mode-Fusion |

Die einzige fehlende Stelle mit einer echten Rechnung ist **Folie 55**. Sie stellt
ausdrücklich die Frage „How should I interpret this?“. Daraus wurde die neue Karte.

## v140: Formelkarte `kimi-length-reward`

- λ = 0,5 − (len − min_len)/(max_len − min_len) innerhalb einer Gruppe. Eine richtige Antwort
  behält λ, eine falsche bekommt min(0, λ).
- Beispiel: Rollouts mit 200, 500, 700 und 1000 Tokens, richtig sind y₁ und y₄.
  - λ = (0,5; 0,125; −0,125; −0,5), len_reward = (0,5; 0; −0,125; −0,5).
  - Das min ist bei y₂ aktiv und bei y₃ Leerlauf. Keine Länge liegt auf der Mitte 600.
- Falle: Für sich genommen stellt der Term die lange richtige Antwort unter die falsche. Deshalb
  schaltet Kimi ihn erst spät im Training ein (laut Folie). Außerdem ist λ undefiniert, wenn alle
  Antworten gleich lang sind.
- Selbstcheck:
  - (a) Eine kurze falsche Antwort hat λ = 0,375 und bekommt trotzdem len_reward = 0.
  - (b) Ohne y₄ fallen y₂ auf −0,1 und y₃ auf −0,5, obwohl sich beide Antworten nicht ändern.
- Guard `card kimi length`: 122 Prüfungen, 6 Fixtures.
  - Zwei Fixtures waren zunächst blind, weil „= 0“ ein Präfix von „= 0.125“ ist. Der Token-Matcher
    verlangt jetzt eine Zahlgrenze.
- `card numerals`: neue Klasse `productName` für „Kimi K1.5“. Sie greift nur, wenn der
  englische Zwilling denselben Namen trägt. Mit „K-1.5“ ist belegt, dass der Guard anschlägt.
- Mutationstest (Schlankfassung): 30 Mutationen, 0 entkommen, 0 inert, 3 Kontrollen grün.
- **Nicht durchgeführt:** Browsertest, weil `preview_start` im geplanten Lauf gesperrt ist. Die
  Karte ist über `copy latex`, `expr markup safety` und beide Zahlen-Guards mitgeprüft.

## Nächste Hebel

0. **Push-Entscheidung (Nutzer):** v137, v138, v139 und v140 sind lokal und ungepusht;
   `origin/main` steht auf `781cdad`. v139 stammt aus einer interaktiven Session und ist hier nur
   geborgen. Bitte vor dem Push kurz durchsehen.
1. Browsertest für v139 (Schnellpfad) und v140 (Karte) in DE/EN, 375 px.
2. Die qualitativen Fallstudien-Fakten aus Lecture 16 (Distillation mit 800k Traces, PRM/MCTS
   gescheitert, Kimis Filter und Curriculum, Expert Iteration, Qwen 3) auf der Konzeptseite
   `rlvr-systems` ergänzen. Das sind reine Fakten, keine Rechnung, und sie kosten wenig.
3. Die acht Folien-PDF-Lectures sind abgeglichen. Für die neun Trace-Lectures liefert `main()`
   der Trace-PDFs den Abschnittsindex; der Abgleich Abschnitt gegen Guide steht noch aus.
