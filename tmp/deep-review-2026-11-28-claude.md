# Deep Review 2026-11-28 — v186 (nur Befund, nicht gebaut): MLA, ein Latentvektor statt K und V

Geplanter Lauf, durch das Usage-Limit vor dem Bauen beendet. Worktree `optimistic-hellman-2bfe93` per
`git merge --ff-only` auf den Kettenkopf v185 (`45fc865`, Branch `claude/youthful-lewin-e5926b`) gezogen.
Ahnenprüfung über `refs/heads` und `refs/remotes`: keine Spitze außerhalb; die Worktrees von v184/v185 sind sauber.
**Keine App-Datei geändert.** Dieser Report ist der einzige Ertrag; der nächste Lauf kann direkt bauen.

## Lücke (gemessen)

v185s Kandidat „L4 S. 41–46“ nachgemessen. MLA (Multi-Head Latent Attention, komprimierter KV-Cache) steht in
der App nur als **ein Glossarsatz** (Begriffsliste `kv-serving`, index.html ~Z. 3542). Es fehlen:
- Lecture 4 S. 44–45: die Absorption von W^UK in die Q-Projektion und warum RoPE sie verhindert.
- Lecture 10 Trace Z. 331–341: „project down each key and value vector from N*H dimensions to C dimensions“,
  „DeepSeek v2: reduce N*H = 16384 to C = 512“, „512 + 64 = 576 total dimensions“, Table 8/9.
- Lecture 1 Trace Z. 272 nennt MLA neben GQA. In der App weder 16.384→512 noch 576 noch 2,25.
- Die Formel `kv-cache` (M_KV = 2·L·B·S·H_kv·d_head·b_KV) und das Concept `attention-variants` (MHA/MQA/GQA)
  hören bei GQA auf.

## Quellen, nachgeprüft (Hilfsagent, HTML-Fassungen, wörtlich)

- DeepSeek-V2 (arXiv 2405.04434v5): Gl. 9–11 c_t^KV = W^DKV h_t, k^C = W^UK c, v^C = W^UV c (**ein** Latent für K
  **und** V); „MHA needs to cache 2n_h d_h l elements“; Cache (d_c + d_h^R)·l; Table 1: MHA 2n_h d_h l, GQA
  2n_g d_h l, MQA 2d_h l, MLA (d_c + d_h^R) l ≈ (9/2) d_h l, „equal to GQA with only 2.25 groups“; §2.1.3:
  „a RoPE matrix related to the currently generating token will lie between W^Q and W^UK“, sonst „recompute the
  keys for all the prefix tokens“; k_t^R ∈ R^{d_h^R} **über alle Heads geteilt**; Gl. 18 Skala 1/√(d_h + d_h^R).
  §3.1.2: 60 Layer, d = 5120, n_h = 128, d_h = 128, d_c = 512, d_c' = 1536, d_h^R = 64. §3.2.3: KV-Cache
  „6 bits on average“, Parameter FP8. Abstract: „reduces the KV cache by 93.3%“ gegen DeepSeek 67B.
  Table 9: KV-Cache/Token 110,6K/15,6K (klein, MHA/MLA), 860,2K/34,6K (groß); MLA besser auf BBH/MMLU/CMMLU.
- DeepSeek LLM (arXiv 2401.02954) Tab. 2: 67B = 95 Layer, d_model 8192, 64 Heads, **8 KV-Heads (GQA)**.

## Was die Rechnung sagt (selbst gerechnet)

| Frage | Antwort |
|---|---|
| Faktor je Token und Layer | MHA 2·128·128 = 32.768 Elemente, MLA 512 + 64 = 576 → **56,8889×**. Die Lesart der Lecture („16.384 → 512“) gibt 32× bzw. 28,4444× mit 576 — der vergessene Faktor 2 ist genau, dass **ein** Latent K und V ersetzt. |
| GQA-Äquivalent | 576/(2·128) = **2,25 Gruppen** (Table 1). |
| Warum RoPE stört | Score = (R_t W^Q h)ᵀ(R_j W^UK c) = hᵀ W^Qᵀ R_{j−t} W^UK c. R_{j−t} hängt vom Positionspaar ab und sitzt *zwischen* den Matrizen; ein einmal vorberechnetes W^Qᵀ W^UK stimmt nur bei j = t (R_0 = I). Lösung: 64 zusätzliche, nicht komprimierte Dimensionen mit RoPE, ein geteilter Key k^R je Token → 512 + 64. |
| Was die 93,3 % enthalten (Rekonstruktion, nicht im Paper hergeleitet) | 67B: 2·8·128·95 = 194.560 Elemente/Token, V2: 576·60 = 34.560 → Verhältnis 0,177632, **82,24 %** weniger Elemente. Mal 6/16 Bit: 1 − 0,177632·0,375 = **0,93339** → 93,3 %. Die Schlagzeile vergleicht zwei verschiedene Modelle (95 gegen 60 Layer) und enthält die Quantisierung. |
| Table 9 | 15,6K/110,6K = 14,1 %, 34,6K/860,2K = 4,02 % (Paper: „14%“, „4%“); 34,6K = 576·60. |

## Bauplan für den nächsten Lauf

1. Formelkarte `mla-latent-cache` (DE/EN), Quelle „L4 S. 44–45 · L10 Z. 331–341“, Lecture 4 und 10, Concept
   `attention-variants` (nach `kv-cache`/`decode-intensity-heads` — vorher Ordnungs-Assertions greppen).
2. Lab `mla-cache` mit Ansichtsauswahl: (A) Cache-Ledger MHA/GQA/MQA/MLA in DeepSeek-V2-Maßen plus 93,3-%-Zerlegung;
   (B) Absorptionsprobe mit kleinen Zahlen: Versatz Δ = j − t und Variante (ohne RoPE / RoPE auf allen Dimensionen /
   entkoppelt), expliziter gegen absorbierten Score. Regler, die in (A) inert sind, ausblenden.
3. Registrierungen wie v185 (LABS, LAB_TRANSFER_ANSWERS, OBJECTIVE_LAB_IDS, LAB_CONCEPTS, Markup, Binder,
   `restorePassedLab`, EN `labs`/`ui`, `formulaRefs` in beiden Sprachen in derselben Reihenfolge, Akkordeon-Kommentar
   vorausrechnen, Cache-Bump v163 in sw.js/index.html/README/activity.md).
4. Guard-Block `card mla latent cache` mit externen Konstanten (128, 128, 512, 64, 60, 95, 8, 6 Bit), zweitem Rechenweg,
   Render in DE und EN, Mutationstest per Schlankfassung, danach volle Suite.

## Weiter offen

L4 S. 34 (Token Dropping batchabhängig), L15 (RLHF, ein Lab), L11 S. 48, Lingle Tab. 7 λ = 0.
