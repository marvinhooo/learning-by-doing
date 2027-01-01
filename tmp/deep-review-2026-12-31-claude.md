# Deep Review 2026-12-31 (v186, geplanter Lauf)

Branch `claude/dreamy-mcclintock-c9a71e`, Fast-Forward vom Kettenkopf `claude/funny-lederberg-732f2e`. Nicht gepusht.

## Was fehlte

Die Station a5-pg trägt acht Kernprobleme von Assignment 5, das Herz von GRPO (Group Relative Policy Optimization,
gruppenrelative Policy-Optimierung). Ihre Aufgabe lautete „Verfolge einen Rollout als Tensor“, das A5-Thema im Lecture-Weg
verlangte „Rechne eine Promptgruppe vollständig“. Beide nannten keine Zahl. Die Labs zeigen je ein Glied der Kette, keines
die ganze, und keines die Frage, über welche Achse gruppiert wird.

## Was jetzt da ist

Beide Stellen zeigen denselben Mini-Batch: zwei Prompts mit je zwei Antworten. Du rechnest ihn in fünf Schritten von den
Rewards bis zu einer Loss-Zahl (−0,1591) und gibst danach deinem Code dieselben Tensoren. Kommt etwas anderes heraus, nennt
der Schlüssel die Ursache: Elf typische Fehler haben je einen eigenen Loss.

| Fehler | Loss |
|---|---|
| richtig | −0,1591 |
| advantage_eps vergessen | nan |
| falsche Gruppenachse | −0,0884 |
| über den ganzen Batch normalisiert | −0,3000 |
| Standardabweichung mit G statt G−1 | −0,2250 |
| ohne Standardabweichung | −0,1125 |
| Maske auf den Eingaben | −0,9192 |
| Prompt zählt mit | −0,1208 |
| Vorzeichen | +0,1591 |
| Mittel über alle Tokens | −0,0303 |
| durch die volle Länge geteilt | −0,0177 |
| Mikrobatches ungewichtet addiert | −0,3182 |

## Wie geprüft

- Alle zwölf Zahlen und die Gradienten mit PyTorch 2.8 nachgerechnet.
- Neuer Wächter `grpo step key` (171 Prüfungen), Mutationstest 39 von 39 gefangen, 0 inert.
- Volle Suite grün, alle 166 Blöcke.
- Browser bei 375 px, Deutsch und Englisch: Tabelle ohne Überbreite, jede Maske auf einer Zeile, keine Konsolenfehler.
  Englische Texte aus dem Sprachpaket sind nur über den Wächter geprüft, weil die Dateivorschau das Paket nicht lädt.

## Offen

- Die optionale Station a5s-core verlangt drei Dokumente und vier Logwahrscheinlichkeiten, ohne sie zu nennen.
- Lab policy-loss-tracer: zwei verschiedene Logwahrscheinlichkeiten für dasselbe Label nach demselben Präfix. Beide sind
  maskiert, der Loss stimmt.
- Station 10 → regulärer Pfad A1·1 (deine Navigationsentscheidung), drei Sätze des Explainers, Push (braucht dein Ja).
