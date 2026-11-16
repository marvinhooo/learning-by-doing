# Deep Review 2026-11-16 — das Gruppenmittel zählt die eigene Antwort mit

Geplanter Lauf, Zähler 53 -> 54. Gebaut auf dem Kettenkopf v174 (`0ff8b89`) im zugewiesenen
Worktree `trusting-bun-47f796`, per `git merge --ff-only` von v136 aufgeholt. Ahnenprüfung über alle
`refs/heads` und `refs/remotes`: keine Spitze außerhalb des Kopfs (auch `origin/main` = `781cdad`
ist enthalten); keine uncommittete Arbeit in den Worktrees der jüngsten Läufe (die sechs Worktrees
mit Änderungen sind alle bekannt und älter als vier Wochen). Keine laufende Codex-Session.

## 1. Die notierten Hebel — nachgemessen

| v174-Kandidat | Befund |
|---|---|
| A5-Format-Teilpunkt unter MaxRL | hypothetisch: A5 §3.3 gibt ausdrücklich keine Teilpunkte; nicht gebaut |
| L17 `max_rewards` | 0 Treffer; **mit diesem Lauf geschlossen** (unter binärem Reward exakt `rewards` = RFT, auf [1, 2] nicht) |
| L17 Zeile 555 (Std-Normierung als Längenbias) | weiter offen |
| L14 Bloom „FPR“ | weiter offen |

Beim Nachmessen von Kandidat 2 fiel ein stärkerer Hebel auf, an dem alle vier hängen.

## 2. Der Befund

**A5 §4.1.5, Gleichungen (20) bis (24), S. 11:** Die Gruppenmittel-Baseline erhält den Erwartungswert
nur bis auf den Faktor (G−1)/G, weil μ die eigene Antwort mitzählt. **Die App nannte den Faktor
nirgends** (0 Treffer für „(G−1)/G“, „leave-one-out“, „RLOO“ im RL-Kontext). Lecture 16, Folie 35,
sagt, Dr. GRPO komme REINFORCE mit Leave-one-out-Baseline „pretty close“ — exakt gilt
r_j − μ = ((G−1)/G)·(r_j − μ₋ⱼ), Antwort für Antwort.

**Das Lab `advantage-normalizers` druckte das Gegenteil.** Seine Option „G = 8 mit Stichproben-Std ·
was dein Code rechnet“ setzte nur √(8/7) in die Grenzwertformeln ein. Der alte Guard zertifizierte
genau das („sample and population std may differ only by a constant factor“, MaxRL „exactly 1/eta“
bei beiden Konventionen). Was ein Lauf mit A5s group_size = 8 im Mittel optimiert:

| η | Normalisierer | Lab bisher („G = 8“) | exakt bei G = 8 | Grenzfall G → ∞ |
|---|---|---|---|---|
| alle | RFT | — | 1 | 1 |
| alle | Dr. GRPO | 1 | **0,875** | 1 |
| 0,125 | GRPO (torch.std) | 2,8284 | **2,1180** | 3,0237 |
| 0,5 | GRPO | 1,8708 | **1,7358** | 2 |
| 0,125 | MaxRL | 8 | **4,8584** | 8 |
| 0,875 | MaxRL | 1,1429 | 1,1429 | 1,1429 |

Die allgemeine Regel (binärer Reward, Z = G, advantage_eps → 0): Halte die m Treffer der anderen
G − 1 Antworten fest; dann ist das Gewicht w_G(η) = E_{m∼Bin(G−1,η)}[A(1, m+1) − A(0, m)].
Geschlossen: RFT 1, Dr. GRPO (G−1)/G, MaxRL **(1 − (1−η)^(G−1))/η = 1 + (1−η) + … + (1−η)^(G−2)** —
die geometrische Reihe von 1/η, nach G − 1 Gliedern abgebrochen, also nie über G − 1 = 7. GRPO bleibt
symmetrisch und unter (G−1)/√G = 2,4749. Bei G = 2 gewichtet kein Normalisierer nach Schwierigkeit.

Das trifft vier benotete A5-Probleme: think_about_rft (2 P., „derselbe Erwartungswert?“ — nein, um
genau 7/8), derive_difficulty_reweightings (6 P., die Antworten sind Grenzwerte),
think_about_advantage_normalization (2 P.) und grpo_experiments_variants_on_policy (der echte Lauf
sieht die komprimierten Gewichte). Lecture 17s vier `compute_deltas`-Modi sind dieselben Schätzer:
`centered_rewards` = Dr. GRPO, `normalized_rewards` = GRPO, `rewards` = `max_rewards` = RFT (binär).

## 3. Umsetzung

- **Lab `advantage-normalizers`, Gewichtungsmodus umgebaut:** der Konventions-Regler wird zum
  Regler „Gruppengröße G“ (2, 4, **8**, 16, 64, ∞; Vorauswahl A5s 8). Bei endlichem G steht das exakte
  Gewicht, bei ∞ die Antwort der Herleitung. Neue RFT-Spalte. Neuer Kasten „Der Gruppenmittelwert
  zählt die eigene Antwort mit“, G-abhängige Sätze (G = 2 flach, endlich vs. Grenzfall), MaxRLs
  Randverhältnis gerechnet statt „genau das Siebenfache“ (4,2511 bei G = 8). Vierte Kurzcheck-Frage
  (think_about_rft). Symbol μ korrigiert („zugleich die Trefferquote“ → Schätzer, der die eigene
  Antwort mitzählt), Symbol G neu, Dr_GRPO-Urteil korrigiert („kein zusätzlicher Faktor“ →
  (G−1)/G, 0,875).
- **Formelkarte `group-mean-rescaling`** (DE/EN, Antwortschlüssel, Seitenangaben A5 S. 11, 28–29 ·
  L16 S. 35 · L17 S. 7–8), kuratiert in Lecture 16 (nach `pruning-denominator`), Lecture 17 (nach
  `grpo-advantage`), Concept `grpo-variants` (nach seiner Primer-Karte) und im Schnellpfad-Schritt
  `a5-variants`. 121 -> **122 Formeln**.

## 4. Verifikation

- Neuer Guard-Block `card group mean rescaling` (32.607 Prüfungen): eigene Referenz über **ganze
  Gruppen** (jeder binäre Rewardvektor bis G = 16, darüber die eigene Trefferzahl K ∼ Bin(G, η)),
  Advantages wie torch aus dem Vektor, Score einer Bernoulli(η) — ein anderer Rechenweg als das Lab
  (das auf die anderen G − 1 bedingt). Geschlossene Formen, Schranken auf einem 199-Punkte-Gitter,
  Annäherung an den Grenzfall, Konventions-Kasten bei endlichem G, Identität je Antwort, Lecture 17s
  vier Modi, 120 Lab-Gewichte, 60 Renderzustände zellweise in DE und EN samt Spaltenreihenfolge,
  Kartenzahlen in beiden Sprachen, Frage 4, fünf Fixtures + Kontrolle.
- Der alte `advantage-normalizers`-Block zertifizierte die Mischformel; er hält jetzt nur noch den
  Grenzfall und die Symmetrie-/Monotonie-Aussagen bei jedem G.
- **Mutationstest: 54 gefangen, 0 entkommen, 0 inert, 2 Kontrollen grün** (13 Modell-, 13 Bühnen-,
  3 Kurzcheck-, 4 Lab-Text-, 13 Karten-/Übersetzungs-/Kuratierungs-, 8 Guard-Modell-Mutationen). Eine absehbare
  Blindstelle — vertauschte Spaltenbeschriftungen bei schlüsselweise gelesenen Zellen — wurde vor dem
  Lauf mit einer Reihenfolgeprüfung geschlossen.
- **Volle Suite grün: 132 Blöcke, exit 0** — 331 s vor der Reihenfolgeprüfung, 326 s im finalen Lauf
  auf dem Commit-Stand. Render coverage jetzt 21 Labs / 105.747 Zustände.
- **Kein Browsertest** (unbeaufsichtigt gesperrt). Ersatz: headless Render aller 60 Zustände des
  Gewichtungsmodus in DE und EN, EN auf deutsche Wörter geprüft.

## 5. Offen / nächste Hebel

1. **think_about_rft, zweite Teilfrage (gemessen, nicht gebaut):** Bei G = 8 hat Dr. GRPO nur für
   η < 12/19 ≈ 0,6316 die kleinere *relative* Varianz (Var/Mittel²) als RFT; bei η = 0,875 sind es
   0,6786 gegen 0,0179. Das ist das Gruppenmittel-Gegenstück zu `baseline-variance`s Schwelle 2/3 für
   b = p — und das Lab rechnet bisher nur mit dem Orakel b = p, nicht mit dem Gruppenmittel.
2. L17 Zeile 555 (Std-Normierung als Längenbias bezeichnet).
3. L14 Bloom: `num_mistakes/(len(items)+num_mistakes)` ist FP/(TP+FP), keine FPR.
4. Push nach `origin/main` (Entscheidung des Menschen), Browsertest des umgebauten Gewichtungsmodus
   bei 360 px.
