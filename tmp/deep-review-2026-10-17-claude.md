# Deep Review 2026-10-17 (Claude, geplanter Lauf) — v147

## Kurzfassung

Der Handout-Abgleich geht weiter. Diesmal ist das Kernproblem A2 `alternate_ring_all_reduce` dran,
aus der Station `a2-calcs`. Das Handout fragt nach der Laufzeit eines Rings, der ganze Tensoren
statt Chunks weiterreicht, und keine Fläche der App rechnete das vor. Dazu kommt eine
Notationsfalle: Die einzige Ring-Karte nennt die Rankzahl W, im Handout ist W die Bandbreite.
Neu sind die Formelkarte `alternate-ring-allreduce` und der Guard `card alternate ring allreduce`.

## Kettenstand

- Gebaut auf v146 (`797332c`), Branch `claude/deep-review-v147`. Die Ahnenprüfung über
  `refs/heads` und `refs/remotes` findet keinen Zweig außerhalb.
- **Alles ab v137 ist weiter ungepusht**; `origin/main` = `781cdad` (v136). Ob die Kette gepusht
  oder gemergt wird, entscheidest du.

## Die Lücke

A2 §8.1 (S. 40–41) rechnet Ring-All-Gather und Ring-Reduce-Scatter mit je (N−1)/N · S/W und den
All-Reduce mit 2·(N−1)/N · S/W. Das Problem beschreibt dann einen anderen Ring: In Schritt t
reicht Gerät i den Tensor x((i−t+1) mod N) weiter und addiert den empfangenen x((i−t) mod N).
Gefragt ist die Laufzeit in S, N und W mit einer Satz-Begründung.

Was es in der App gab: die Karte `ring-allreduce` (nur Bytes des Standardrings, mit **W als
Rankzahl** und M als Bytes) und das Lab `comm-crossover`, das diesen Ring nicht rechnet.

## Was die Karte jetzt rechnet

- (N−1)·S/W gegen 2·(N−1)/N · S/W. Das Verhältnis ist **genau N/2**. Bei N = 2 sind beide
  gleich, und das ist der blinde Fall. Bei N = 4 braucht der alternative Ring das Doppelte, bei
  N = 8 das Vierfache.
- Hauptfalle: Schritte statt Bytes zählen. Der alternative Ring braucht nur halb so viele
  Schritte, sendet aber in jedem den ganzen Tensor S statt eines Chunks S/N.
- Das Volumen je Gerät wächst linear mit N, nämlich (N−1)·S. Beim Standardring bleibt es unter 2S.
- Ergänzung über das Handout-Modell hinaus: Mit einer Startlatenz τ je Schritt gewinnt der
  alternative Ring genau für S < τ·W·N/(N−2). Bei N = 8, τ = 10 µs und W = 100 GB/s ist das
  1,33 MB. Das zeigt, warum der Algorithmus nicht absurd ist: Er ist latenz-, nicht
  bandbreitenoptimiert.
- Durchgerechnet ist N = 4 Schritt für Schritt (x0 → x3 → x2 → x1), damit die Indizes des
  Handouts lesbar werden.

Die Karte steht im Tafelwerk hinter `collective-busbw`, in Lecture 7 hinter `ring-allreduce`, am
Ende des Konzepts `collectives` und auf dem Schnellpfad-Schritt `a2-calcs`. Dazu kommen ein neues
l07-Lernziel und der Seitenverweis A2 S. 40–41.

## Guard und Verifikation

- `card alternate ring allreduce` (Block 105, 202 Prüfungen): Beide Ringe laufen als echtes
  Message Passing auf N = 2..9 Geräten. Geprüft werden die Summe auf jedem Gerät und die Sende-
  und Empfangsindizes des Handouts. Die Zeit kommt aus den gezählten Bytes je Schritt, nicht aus
  der Karte. Gleichstand und Latenzgrenze werden gesucht (Filter und Bisektion). Als Sehnachweis
  dient eine Variante, die die Teilsumme statt x weiterreicht und deshalb doppelt zählt. Dazu
  kommen alle Kartentexte DE/EN aus dem Modell, die Notationswarnung, die Verdrahtung, sechs
  Fixtures und eine Kontrolle.
- Mutationstest (Schlankfassung): 41 Mutationen, **0 entkommen, 0 inert**, schon im ersten Lauf.
- Der ältere Guard `card collective busbw` verlangte, dass seine Karte die letzte im Konzept
  `collectives` bleibt. Er ist jetzt gelockert: Nur später hinzugekommene, namentlich genannte
  Karten dürfen folgen.
- Volle Suite: 105 Blöcke grün. `check-term-examples.py` ist grün. **Kein Browsertest**
  (geplanter Lauf).

## Nächste Hebel

1. Browsertest v139–v147 (DE/EN, 360 px) in einer beaufsichtigten Sitzung.
2. Push oder Merge der Kette v137–v147 nach `main` (deine Entscheidung).
3. Den Handout-Abgleich fortsetzen. Nächster Kandidat ist A1 `unicode1` (`chr(0)`, `repr` gegen
   `print`). Danach die übrigen Kernprobleme von `a2-calcs` (`data_parallel_calcs`, `fsdp_calcs`,
   `tp_calcs`, `fsdp_tp_calcs`) gegen das Lab `comm-crossover` halten.
4. Offene Nutzerentscheidung: Soll `ring-allreduce` auf die Handout-Notation (N Geräte, W
   Bandbreite) umgestellt werden? Das wäre konsistenter, ändert aber eine Karte, die auch L7/L8
   und Konzepttexte (`collectives`: „W Ranks“) nutzen.
