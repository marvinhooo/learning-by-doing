# Deep Review 2026-12-28 (v183, geplanter Lauf)

Branch `claude/funny-lederberg-732f2e` (Fast-Forward von `claude/jolly-antonelli-ab7e23`, v182), nichts gepusht.

## Die Lücke

Die Station „Bytes und BPE-Tokenizer“ des regulären Pfads verlangte: „Rechne zwei BPE-Merges an einem Mini-Korpus
von Hand, einschließlich eines Gleichstands und einer Special-Token-Grenze.“ Sie nannte keinen Korpus und keine
Lösung. Wer die Aufgabe ernst nahm, musste sich selbst einen Text ausdenken, der zufällig einen Gleichstand und eine
relevante Dokumentgrenze enthält, und konnte das eigene Papier nicht prüfen.

Die anderen Stationen mit Rechenaufgaben (Ressourcen von GPT-2 XL, Parallelität auf Papier, GRPO-Normierer) haben
Labs, die den Schlüssel auf den Handout-Daten rechnen. Die BPE-Station war der Ausreißer.

## Was neu ist

Unter der Aufgabe steht jetzt:

- der Korpus `tea hat tea<|endoftext|>the that that`,
- fünf Arbeitsschritte (an `<|endoftext|>` trennen, mit A1s Regex zerlegen, Paare zählen, Merge 1 mit Gleichstandsregel,
  ersetzen und neu zählen),
- eingeklappt „Fertig? Mit dem Lösungsschlüssel vergleichen“: Pre-Tokens, Zähltabelle vor Merge 1 mit Bytes in Hex,
  Tabelle vor Merge 2 (vorher/jetzt; geänderte Zeilen blau, Sieger türkis), das Ergebnis
  `merges = [(b't', b'h'), (b'a', b't')]` und ein Button ins BPE-Lab zum Nachprüfen.

Der Kern ist die Wahl des Korpus. Bei Merge 1 liegen vier Paare gleichauf, je 3, und **jedes gehört zu einer anderen
Lesart von A1 §2.5**:

| Dein Merge 1 | Ursache |
|---|---|
| (t, h) | richtig: bei Gleichstand das lexikografisch größere Paar |
| (h, a) | das zuerst gezählte Paar genommen (`max(counts, key=counts.get)`) |
| (a, t) | `<|endoftext|>` gelöscht statt daran getrennt: tea und the kleben zu ␠teathe, (a, t) zählt 4 |
| (␠, t) | das kleinere Paar genommen (Leerzeichen ist Byte 0x20) |

| Dein Merge 2 (nach richtigem Merge 1) | Ursache |
|---|---|
| (a, t) | richtig |
| (t, e) | `<|endoftext|>` als Text mitgezählt: sein „endoftext“ liefert ein drittes (t, e) |
| (h, a) | Zählung nach Merge 1 nicht nachgeführt: (h, a) fällt eigentlich von 3 auf 1 |

Ein falsches Ergebnis nennt damit seine Ursache. Die beiden Hälften von A1s Absatz „Removing special tokens before
pre-tokenization“ (nicht über die Grenze mergen; selbst nichts zur Zählung beitragen) sind zwei verschiedene Fehler
mit zwei verschiedenen Ergebnissen. Nebenbei zeigt der Korpus, dass `tea` und `␠tea` zwei verschiedene Pre-Tokens
sind und dass `␠that` doppelt zählt.

Alle Zahlen, Paare und Bytes rechnet die Seite aus dem Text; nichts davon ist getippt.

## Wie geprüft

- Neuer Wächter `hand bpe key` (105 Prüfungen): eigene Referenz auf echten UTF-8-Bytes und Pythons Tupelordnung,
  A1s Regex und Split aus dem Handout; jede der fünf Lesarten auf ihrem eigenen Paar; die vier gleichauf liegenden
  Paare sind genau Schlüssel plus drei Fehler; jede Zahl der Begründungen aus der Referenz gebaut; das BPE-Lab liefert
  auf dem Korpus dieselben zwei Merges; beide Tabellen Zeile für Zeile in beiden Sprachen; die Legendenfarben gegen
  das Stylesheet.
- Mutationstest mit schlanker Suite: 37 von 37 Mutationen gefangen, 0 entkommen, 0 inert.
  Zwei Befunde kamen erst aus ihm: Der erste Korpus (`hat tea<|endoftext|>that the`) hatte kein doppeltes Pre-Token,
  also war „Gewichtung ignoriert“ inert und die Aufgabe prüfte A1s Gewichtung nie (deshalb der jetzige Korpus).
  Und der Lab-Button-Check las die ganze Station, deren Hilfe-Links dasselbe Lab anbieten.
- Volle Suite grün: 163 OK-Zeilen am Stück (v182: 162), 5:22 min.
- Browser (file://): Englisch und Deutsch, 375 px ohne Überbreite, der Button öffnet das Lab, das auf dem Korpus
  0x74 0x68 und dann 0x61 0x74 mergt. Testspeicher danach zurückgesetzt.

## Offen

- Die A1-Mission `text-tokenizer` im Lecture-Weg verlangt dieselbe Handrechnung ohne Korpus und könnte auf diese
  Station verweisen.
- Weiter offen aus früheren Läufen: Station 10 → regulärer Pfad A1·1 (deine Navigationsentscheidung), drei Sätze des
  Explainers neu vertonen, Push der Kette (braucht dein Ja).
