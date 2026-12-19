# Deep Review 2026-11-27 — v185: Feine und geteilte Experten – gleiche FLOPs, andere Kombinationen

Geplanter Lauf. Gebaut im zugewiesenen Worktree `youthful-lewin-e5926b`, nachdem er per `git merge --ff-only`
auf den Kettenkopf v184 (`d49f732`, Branch `claude/zealous-merkle-6be366`) gezogen war. Ahnenprüfung über alle
`refs/heads` und `refs/remotes`: keine Spitze außerhalb; der Worktree des Kettenkopfs ist sauber, keine neue
uncommittete Arbeit.

## Warum dieser Kandidat

v184 hatte notiert: Lecture 4 (MoE) und Lecture 15 (RLHF) haben je nur ein Lab. Lecture 4 zuerst gezählt:
4 Formeln, 1 Lab, und die Lecture-Seite deckt laut `LECTURE_PAGES` die Folien 13–36 ab. In genau diesem Bereich
fehlte ein ganzer Block: **Folie 20–23** — DeepSeeks „Smaller, larger number of experts + a few shared experts
that are always on“, DeepSeekMoEs Ablation (Folie 21: „More experts, shared experts all seem to generally
help“), OLMoEs Gegenbefund (Folie 22: „Gains from fine-grained experts, none from shared experts“) und die
Routing-Tabelle von zwölf Modellen (Folie 23). In der App: „fine-grained“, „shared expert“, „DeepSeekMoE“,
„OlMoE“, „Mixtral“ — je 0 Treffer. Das ist keine falsche Zahl, sondern ein ganzer Lecture-Abschnitt, den ein
Leser der Plattform nie zu sehen bekam, und er enthält eine echte Lernfrage: Was ändert sich überhaupt, wenn
alle Vergleiche Gesamt- und aktive Parameter festhalten, und wie können sich zwei Ablationen widersprechen?

## Quellen, nachgeprüft

Hilfsagent mit Web-Zugriff, HTML-Fassungen gelesen; dazu Folie 21 bei 200 dpi selbst gelesen.

- **DeepSeekMoE** (Dai et al. 2024, arXiv 2401.06066): §3.1 C(16, 2) = 120 gegen C(64, 8) = 4.426.165.368,
  Segmentierungsfaktor m; §3.2 K_s geteilte, mN − K_s geroutete, mK − K_s aktive geroutete; Abb. 3 „All compared
  models have the same number of parameters and activated parameters“; §4.4 1, 2 oder 4 geteilte bei 64 Experten
  und 8 aktiven: Pile-Loss 1,808 / 1,806 / 1,811, „do not significantly impact the performance“, 1:3 behalten;
  §4.5 geteilten Expert abschalten und einen gerouteten mehr aktivieren: 1,808 → 2,414; 16B: 2 geteilt + 6 von 64.
- **OLMoE** (Muennighoff et al. 2024, arXiv 2409.02060): §4.1.2 8/1, 32/4 (FFN 2.048), 64/8 (FFN 1.024) bei
  gleichen Parametern, rund 10 % bei HellaSwag/MMLU nach rund 130 Mrd. Tokens, dann 1–2 %, „diminishing
  returns“; §4.1.3 (Abb. 6) 4 von 32 gegen 1 geteilt + 3 von 31, „similar … sharing an expert performs slightly
  worse“, Begründung 35.960 gegen 4.495 Kombinationen, „almost 90%“. (Der Fließtext der Arbeit beschreibt den
  Vergleich anders als die Bildunterschrift; die Bildunterschrift passt zu den Kombinationszahlen.)
- **Databricks** (DBRX-Ankündigung): 16 wählt 4 gegen Mixtral/Grok 8 wählt 2, „65x more possible combinations“.

## Was die Rechnung sagt

| Frage | Antwort |
|---|---|
| Was ändert feinere Segmentierung? | n = m·N Experten zu je 1/m, k = m·K aktiv: gesamt n/m = N, aktiv k/m = K — **unverändert**. Es wächst nur C(n, k): 120 → 4.426.165.368. |
| Was kostet ein geteilter Expert? | Genau k/n der Kombinationen bleiben, weil C(n − 1, k − 1)/C(n, k) = k/n. OLMoEs „almost 90 %“ ist **exakt 7/8**; DeepSeeks (a) → (b) (120 → 15) kostet dasselbe Achtel — und gewinnt in vier von sechs Benchmarks. |
| Wie groß ist „1 shared expert“? | In Abb. 3 (b) ein ganzes Standard-FFN, 50 % der aktiven Rechnung; (c) ein halbes, 25 %; (d) ein Viertel, 12,5 %. Die Legende nennt alle gleich. |
| Widersprechen sich DeepSeek und OLMoE? | Nicht an derselben Stelle. **OLMoEs Konfiguration mit geteiltem Expert (32 Experten, 4 aktiv, 1 geteilt) ist exakt DeepSeeks Balken (c)**, den Abb. 3 nie ohne geteilten Expert misst; Abb. 3s einziger „mit gegen ohne“-Vergleich ist (a) gegen (b) bei m = 1. |
| Sind Kombinationen ein Qualitätsmaß? | Nein. §4.4: 1.134,6-mal weniger Kombinationen, Pile-Loss um 0,003 verschoben (Spanne 0,005). OLMoE: 35.960 → 4.426.165.368 (×123.085,8) bringt nur noch 1–2 %. |
| Folie 23 gerechnet | DBRX 1.820 gegen Mixtral/Grok 28 = genau 65; Llama 4 (maverick) 128 Kombinationen < ST-MOE 2.016 bei halb so vielen Experten; GShard (2.048 Experten) 2.096.128 < DeepSeek v1 (64) 74.974.368; geteilter Anteil 0 % bis 50 %. Die „Fine-grained ratio“ steht wie gedruckt — die Folie nennt ihre Bezugsgröße nicht, deshalb nicht verrechnet. |

## Was gebaut ist

1. **Formelkarte `moe-fine-grained-shared`** (DE/EN, Quelle L4 S. 20–23) in der vollen Reihenfolge (Frage,
   Namen, Zahlenfall in fünf Schritten, Formel, Intuition, drei Fallstricke, Selbstcheck, Antwortschlüssel).
   Lecture 4 direkt nach `moe-output`, Concept `moe` nach `moe-output`; das Concept bekommt dazu zwei Begriffe
   (feingranulare und geteilte Experten). 131 → **132 Formeln**.
2. **Neues Lab `moe-granularity`** „Feine und geteilte Experten: was bei gleichen FLOPs übrig bleibt“: 12
   Konfigurationen aus vier Studien (DeepSeekMoE Abb. 3, §4.4, OLMoE Feinheit, OLMoE geteilt) mit Ledger
   (Experten, Größe, gesamt/aktiv, geteilter Anteil, Kombinationen, Rest gegenüber ohne geteilten Expert, Faktor
   zur ersten Zeile, Pile-Loss), Studientabelle mit Messung je Zeile und einer Notiz je Studie, dazu Folie 23 als
   Tabelle mit zwei gerechneten Spalten. Objektiver Kurzcheck mit vier Fragen. Modul `architecture`, Lecture 4.
   68 → **69 Labs**; Lecture 4 hat damit zwei Labs.

## Prüfung

- **Neuer Guard-Block `card moe granularity`** (141 → 142 Blöcke, 715 Prüfungen, 0,7 s in der Schlankfassung):
  Folien- und Arbeitszahlen als externe Konstanten; jede Kombination auf zweitem Weg über exakte
  BigInt-Fakultäten statt der Multiplikationsschleife des Labs; k/n-Identität als exakte Ganzzahlgleichung,
  Parameterinvarianz je Konfiguration, die Aufbau-Behauptungen ((c) = OLMoEs geteilte Konfiguration; Abb. 3 misst
  „mit gegen ohne“ nur bei m = 1); alle 13 Zustände in DE und EN gerendert und zurückgelesen (Datenattribute,
  gedruckte Zahlen, Callout, Studientabelle, Deutsch-Scan des englischen Schirms); Kurzcheck gegen die Fakten und
  jede Ablenkung gegen den Grund, warum sie falsch ist; jede Zahl von Karte, Lab, Notizen, Begriffen und
  Transferantwort abgeleitet gepinnt; beide Sprachen müssen in jedem Feld dieselben Zahlen in derselben
  Reihenfolge drucken; sieben Fixtures und eine Kontrolle. Dazu eine Render-Coverage-Registrierung mit fünf
  Ankern.
- **Mutationstest: 61 Mutationen, 61 vom neuen Block gefangen, 0 anderswo, 0 entkommen, 0 inert; zwei
  Kontrollmutationen grün, Kontrolle vor und nach grün** (5 Mutationen am Modell des Guards). Ehrliche
  Einschränkung wie in v184: fünf Mutationen an deutschen Notiztexten fing der Deutsch-Scan des englischen
  Schirms (der geänderte Text hat keinen englischen Eintrag mehr), nicht der Zahl-Pin. Deshalb zusätzlich
  **sechs gepaarte Mutationen** (deutscher Text, englischer Schlüssel und englischer Wert gemeinsam geändert,
  sodass die Übersetzung greift und nur die Zahl abweicht): **6 von 6 von den Pins selbst gefangen**.
- **Volle Suite grün: 142 Blöcke, exit 0** (444 s), render coverage 119.811 Zustände über 26 Labs, Lab-Render-Sweep
  69 von 69, `review order` 302 Karten, `accordion route` 409 Instanzen (413 maximal) wie im Kommentar vorausgerechnet.
  Zwei Zwischenläufe fingen je eine Sache, die der eigene Block nicht sah: `cache version` (der v162-Bump musste
  erst in `activity.md` stehen) und **`card speculative sampling`**: v184s Block schnitt sein Panel vom eigenen
  `if(id===…)` bis zum „Lab folgt“-Fallback und las damit jedes später angehängte Panel als seines. Das Panel ist
  eine Zeile; der Ausschnitt endet jetzt am Zeilenende (der neue Block macht es von Anfang an so). v184s
  Code-Ausschnitt reicht weiter bis `lsh-bands` und liest die Literale des neuen Labs mit (45.626 statt 45.581
  Prüfungen) — harmlos, alle haben englische Einträge.
- `check-term-examples.py`: alle Gleichungen in Begriffsbeispielen halten (exit 0), auch die zwei neuen.
  `check-reading-sync.mjs` bricht mit „Cannot find module 'playwright'“ ab — vorbestehend, hier nicht installiert,
  vom Lauf unberührt.
- **Kein Browsertest** (geplanter Lauf, `preview_start` gesperrt); headless alle 13 Zustände in DE und EN
  gerendert. Ein Blick im Browser auf die Breite der Studientabelle (sieben Spalten) und der Folie-23-Tabelle
  steht aus.

## Nächste Kandidaten (ungeprüft)

- **Lecture 4 S. 41–46** (DeepSeek v1–v3, MLA, MTP) liegt außerhalb der in `LECTURE_PAGES` geführten Spanne
  13–36. MLA hat eine echte Rechnung: Cache je Token d_c + d_h^R statt 2·n_h·d_h, und „RoPE conflicts with
  MLA-style caching“ — W^UK lässt sich nur ohne die positionsabhängige Rotation in die Q-Projektion ziehen.
  Vor dem Bauen prüfen, ob `attention-variants`/`kv-cache` das schon tragen.
- **Lecture 4 S. 34** (Token Dropping: „other people’s queries can drop your token“): die App hat Capacity und
  Overflow, aber nicht die Batchabhängigkeit eines einzelnen Tokens als Zahl.
- **Lecture 15** (RLHF, ein Lab) bleibt offen.
- Weiterhin offen aus v183: L11 S. 48 „minor gains“ gegen Einzellauf-Rauschen, Lingle Tab. 7 λ = 0.
