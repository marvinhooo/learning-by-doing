# Deep Review 2026-10-15 (Claude, geplanter Lauf) — v145

## Kurzfassung

Der Trace-Hebel (seit v141) ist abgeschlossen: Lecture 12, 13 und 14 sind vollständig gedruckt und
jetzt gegen die App abgeglichen. L12 und L13 waren abgedeckt. In L14 fehlte die eine Rechnung, mit
der die Lecture die Bauart von fastText begründet — und sie liegt direkt auf A4s
`quality_classifier`. Neue Formelkarte `fasttext-bottleneck`, Guard `card fasttext bottleneck`.

## Kettenstand

- Gebaut auf v144 (`f31446b`), Branch `claude/deep-review-v145`. Ahnenprüfung über `refs/heads`
  und `refs/remotes`: nichts außerhalb. Lokales `main` (`1461c41`) ist Vorfahre der Kette.
- **Alles ab v137 ist weiter ungepusht**; `origin/main` = `781cdad` (v136). Push/Merge nach `main`
  bleibt eine Entscheidung für dich.

## Abgleich

| Lecture | gedruckt | Rechnungen in der Lecture | Stand in der App |
|---|---|---|---|
| L12 Evaluation | vollständig (379 Z.) | Perplexity (1/p(D))^(1/\|D\|), Elo, pass@k | abgedeckt (Perplexity-Karte, Benchmark-Landschaft, Standardfehler) |
| L13 Daten | vollständig (591 Z.) | keine; Ausbeutezahlen der Datensätze | abgedeckt (DCLM 240T → 3,8T, Pile, Nemotron-CC, Lizenz/Fair Use) |
| L14 Filterung/Dedup | vollständig (656 Z.) | KenLM-PPL, **fastText V·K vs. H·(V+K)**, DSIR, Pareto-Keep, Bloom f/k*, MinHash, LSH-S-Kurve und Schwelle | alles abgedeckt **außer der fastText-Parameterrechnung** |

## Die Lücke

Lecture 14, `fasttext_main()` (S. 3–4): Die Bag-of-Words-Baseline braucht V·K Parameter,
fastText nur H·(V+K) (L = 32, V = 8192, K = 64, H = 16). Dann, ohne Rechnung: für Qualitätsfilter
(K = 2) sei fastText „just a linear classifier (H = K = 2)". `H·(V+K)` kam im Markup null Mal vor.

Was die Karte jetzt rechnet:
- Der Engpass ist eine **Rangschranke**: E·U ist wieder eine V×K-Tabelle mit Rang ≤ H. Er spart nur
  für H < H* = VK/(V+K), und H* < K immer.
- Lecture-Zahlen: 524.288 gegen 132.096 (3,969×); Gleichstand H* ≈ 63,504, ab H = 64 teurer.
  Spracherkennung (176 Klassen, 10 Mio. Fächer): 11× weniger. Qualitätsfilter (K = 2): 8,002× mehr;
  die Lecture-Wahl H = K = 2 kostet genau vier Parameter mehr als die direkte Tabelle.
- **Bei K = 2 ist jeder fastText, für jedes H ≥ 1, dieselbe logistische Regression** mit
  w = E·(u_gut − u_schlecht), einer Zahl je Fach. Für A4 heißt das: die Dimension ist nicht der
  Regler; Merkmale, Fächerzahl und Daten sind es.
- Das Beispiel rechnet die 0,731 der bestehenden fastText-Karte über w = (−2, 4) ein zweites Mal.

Platzierung: Tafelwerk hinter `fasttext-filter`, l14 direkt hinter `fasttext-filter`, Ende des
Konzepts `filtering-mechanics`, Schnellpfad-Schritt `a4-quality`, neues l14-Lernziel,
Seitenverweis L14 S. 3–4 · A4 S. 9.

## Guard und Verifikation

- `card fasttext bottleneck` (Block 103, 245 Prüfungen): Zählung aus Matrixformen, Gleichstand per
  Suche (auch bei ganzzahligem H*), Kollaps gegen den echten Vorwärtspass bei H = 1, 2, 16, 64 und
  als exakter Nachbau bei H = 1. Sehnachweise: σ(Summe statt Mittel) fällt durch dasselbe Prädikat;
  bei K = 3 ist ein H = 16-Modell nicht Rang 1 (der Kollaps ist eine Zwei-Klassen-Eigenschaft).
- Mutationstest: 42 Mutationen, 0 entkommen, 0 inert, Kontrolle vor und nach grün. Der erste Lauf
  ließ eine aufgeweichte Toleranz durch — die Kollaps-Prüfung sah nie ein falsches Modell; jetzt
  laufen Prüfung und Fixture durch dieselbe Funktion.
- Ein bestehender Guard (`expr markup safety`) fing ein rohes `<` im `expr` — als `&lt;` korrigiert.
- Volle Suite: 103 Blöcke grün. **Kein Browsertest** (geplanter Lauf); offen bleibt der Browsertest
  v139–v145.

## Nächste Hebel

1. Browsertest v139–v145 (DE/EN, 360 px) in einer beaufsichtigten Sitzung.
2. Push/Merge der Kette v137–v145 nach `main` (Nutzerentscheidung).
3. Mit dem Trace-Hebel sind alle 17 Lectures quellseitig abgeglichen. Nächster inhaltlicher Hebel:
   die Assignment-Handouts selbst Problem für Problem gegen die Schnellpfad-Schritte halten (welche
   Rechnung verlangt ein Problem, die keine Karte und kein Lab vorrechnet?).
