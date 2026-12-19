# Deep Review 2026-12-16 — der Kurzcheck zeigt, was er nicht fragt

Geplanter Lauf, Version 200. Kettenkopf v199 (`f93b7ee`), gebaut auf `claude/blissful-germain-321838`.
Ahnenprüfung über alle Refs vor dem Lauf: nichts außerhalb von v199.

## 1. Die Frage

Der reguläre Pfad verspricht: Kurzcheck beantworten, selbst urteilen, nur bei einer Lücke nachlesen.
Das spart nur dann Zeit, wenn drei Dinge stimmen: Der Antwortschlüssel ist richtig, der Check fragt nach
dem, was die Aufgabe verlangt, und eine falsche Antwort führt ohne Suche auf die richtige Seite. Geprüft
habe ich das an allen 17 Stationen, gegen die Handouts und gegen alle 289 gerenderten Seiten in Deutsch
und Englisch.

## 2. Befunde

1. **Ein Schlüssel war falsch.** Die Station zum A5-Supplement nannte „nur die Antworttokens“ als richtige
   Antwort und verlangte eine Antwortmaske. Supplement §4.2.1 verlangt einen verketteten Tokenstrom in
   Fenstern fester Länge, mit Loss auf jedem Token. Wer der Station gefolgt wäre, hätte einen anderen Loader
   gebaut als den geprüften. Dieselbe Behauptung stand auf zwei weiteren Seiten.
2. **Der Check schwieg über seine Lücken.** In A3 fragte er nur nach der IsoFLOPs-Methode, nicht nach dem
   Budgetplan und der Vorhersage, für die `scaling_laws` 50 von 55 Punkten trägt. In `a2-calcs` fehlten 13 von 17 Punkten.
3. **Nach einer falschen Antwort gab es keinen Weg.** Darunter lagen bis zu 19 Links ohne Reihenfolge.
4. **Mehrere Antworten standen auf keiner der verlinkten Seiten**, zum Beispiel der Broadcast der
   Startgewichte in DDP (Distributed Data Parallel) oder warum der Flash-Backward kein Triton braucht.
5. **33 Formelkarten und 2 Labs begannen mit einem Entwicklungsprotokoll** („fehlte im Markup“, „gegen den
   Kettenkopf geprüft“) statt mit dem Problem, das die Formel löst.

## 3. Was sich für dich ändert

- 13 neue Fragen, jetzt zwei bis fünf je Station. Sie prüfen Verständnis und geben keine Abgabe vor.
- Unter einer falschen Antwort steht ein Knopf „Genau das nachlesen“ mit der einen passenden Seite.
- Über „Kann ich – weiter“ steht, wie viele Probleme und Punkte der Check berührt und welche nicht.
- Schritt 3 zeigt zuerst die Seiten hinter den Fragen, der Rest liegt eingeklappt unter „Vertiefung“.
- Lesezeit bei 200 Wörtern je Minute, über alle 17 Stationen:

| | Seiten hinter den Fragen | alle verlinkten Seiten |
|---|---|---|
| ganzer Pfad | 5,6 h | 19,2 h |
| A3 | 22 min | 165 min |
| A5-Varianten | 7 min | 99 min |

Das ist reine Lesezeit, gemessen an der Wortzahl; Rechnen, Ausprobieren und Implementieren kommen dazu.

## 4. Wie es geprüft ist

- Guard `quick path`: Schlüssel gegen von Hand gelesene Phrasen, jede Zielseite gegen eine Ankerphrase in
  beiden Sprachen, Abdeckungszeile unabhängig nachgerechnet, kein Link verloren.
- Guard `learner prose`: kein Protokolltext mehr auf Lernseiten.
- Mutationstest: 41 Mutanten, 41 gefangen, zwei grüne Kontrollen.
- Volle Suite `node scripts/check-i18n.mjs`: 154 Blöcke, exit 0. Zehn ältere Blöcke verlangten noch den entfernten
  Protokolltext; nur diese Erwartungen sind gestrichen, keine Prüfung einer Rechnung.

## 5. Grenzen und offen

- **Kein Browsertest.** Der Serverstart braucht eine Freigabe. Ungetestet im echten Browser sind damit die
  neue Stationsansicht und weiterhin die Labs `causal-invariance`, `kv-equivalence`,
  `precision-thresholds`, `zero-stage-evidence` sowie Shortcut-Etappe 3.
- **Die Kette liegt nicht auf `main`.** Auf der veröffentlichten Seite erscheint das erst nach einem Merge.
- „Berührt“ heißt nicht „beherrscht“. Reine Schreibarbeit wie `training_together` (4 Punkte) fragt
  kein Kurzcheck ab; die Zeile über dem Knopf nennt sie deshalb offen.
- Der Shortcut blieb unverändert: Seine Kernsätze stehen direkt unter dem Check.
