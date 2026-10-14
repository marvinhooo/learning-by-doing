# Deep Review 2026-10-14 (v144) — welches Paar gewinnt

Geplanter Lauf. Branch `claude/deep-review-v144` auf dem Kettenkopf v143 (`791f1ee`).
Ahnenprüfung über `refs/heads` und `refs/remotes`: kein Zweig außerhalb. Haupt-Checkout unberührt.

## Der Hebel: Trace-Lecture 1

Lecture 1 ist vollständig gedruckt (748 Zeilen, 17 Seiten). Abgedeckt waren schon:
Kompressionsrate (Karte `compression-ratio` und Lab mit Lecture 1s eigenen Strings), die vier
Tokenizer-Entwürfe, das BPE-Lab und das Encode-Lab. Kursüberblick, Landschaft und Logistik
sind qualitativ und gehören in die bestehende Einordnung.

### Die Lücke: `train_bpe` (Trace S. 17) ist nicht A1s Vertrag

```python
counts = defaultdict(int)
for index1, index2 in zip(indices, indices[1:]): counts[(index1, index2)] += 1
pair = max(counts, key=counts.get)
```

Zwei Abweichungen von A1 §2.4 (S. 5–7):

1. **Keine Pretokenisierung.** Die Lecture zählt über den ganzen String, also auch über
   Leerzeichen hinweg. A1 zählt nur innerhalb der Pretokens des GPT-2-Regex.
2. **Tie-Break nach Einfügereihenfolge.** `max` gibt das erste Maximum zurück, und ein dict
   behält die Einfügereihenfolge. A1 verlangt das lexikographisch größere Paar (Tupelordnung).

**Der Befund:** Auf „the cat in the hat“ ist **jede der drei Runden ein Gleichstand**
(4, 3, 2 Paare bei Zählung 2), und trotzdem ist das Beispiel **blind für die Tie-Regel**: das
zuerst gezählte Maximum ist jedes Mal auch das größte ((t,h) am Stringanfang, t > h > e > a).
Sichtbar wird nur die Pretoken-Grenze, in Runde 3:

| Regel | Merges | „the quick brown fox“ (19 Bytes) |
|---|---|---|
| Lecture (ganzer String, erstes Maximum) | t+h, th+e, the+␣ | 16 Tokens |
| A1 (Pretokens, Tupel-Maximum) | t+h, th+e, a+t | 17 Tokens |

Auf **A1s eigenem `bpe_example`** trennen sich die Tie-Regeln sofort: (e,s) und (s,t) zählen
beide 9, (e,s) wird in „widest“ zuerst gezählt. Die Lecture-Regel lernt es, est, lo, low, ne, new
statt A1s st, est, ow, low, west, ne, und „newest“ wird [new, est] statt [ne, west]. Wer
`train_bpe` aus der Lecture übernimmt, besteht deren Beispiel und scheitert an A1s.

### Neue Formelkarte `bpe-merge-rule`

DE/EN, Antwortschlüssel, hinter `compression-ratio` im Tafelwerk, am Ende des Konzepts `bpe`,
von l01 kuratiert (jetzt `["compression-ratio","bpe-merge-rule"]`), neues l01-Lernziel,
Seitenverweis „L1 S. 16–17 · A1 S. 5–7“. Beispiel: die drei Runden ohne und mit
Pretokenisierung, dann `bpe_example` unter der Lecture-Regel. Fallstricke: (1) eine Probe, die
die Regel nicht sehen kann, (2) die Pretoken-Grenze vergessen, (3) Verkettung statt Tupel.

## Nebenbefund, behoben: der Trainer im Lab „Bytes pro Token“

`crTrainBpe` brach Gleichstände über `entry.first+entry.second > best.first+best.second`, also
über die **Verkettung**. A1s Ordnung ist die **Tupelordnung**; A1 illustriert sie genau mit dem
Fall, an dem beide auseinanderfallen: (B,ZZ) neben (BA,A) — verkettet „BZZ“ > „BAA“, als Tupel
gewinnt (BA,A), weil B ein Präfix von BA ist.

- Auf **allen 9 Lab-Korpora** wich die Merge-Reihenfolge ab (Demo-Korpus ab Runde 23:
  (l,i) statt (le,d); Geschichten ab Runde 31, Web ab Runde 35).
- Die **angezeigten Tokenzahlen blieben zufällig gleich** — deshalb sah es kein Guard.
- Die „unabhängige“ Referenz im Guard `compression-ratio` war **mit demselben Vergleich
  getippt**. Beide auf Tupelvergleich korrigiert; die Suite blieb grün, kein angezeigter Wert
  hat sich bewegt.
- Geprüft und korrekt: das BPE-Lab (`bpePairs`, Schlüssel mit `¦`, der höher als ASCII sortiert
  und damit die Präfixregel trifft) in beiden Modi, und die fünf gespeicherten Merges des
  Encode-Labs.

## Guard `card bpe merge rule` (101 → 102 Blöcke, 191 Prüfungen)

- Eigene BPE-Referenz mit Bytevergleich über Zeichencodes und wählbarer Tie-Regel
  (first / tuple / min / concat), verankert in zwei Dingen, die A1 selbst druckt: die
  Regex-Zerlegung von "some text that i'll pre-tokenize" und die zwölf Merges von `bpe_example`.
- Blindheit des Lecture-Beispiels je Runde belegt, und dass sie eine Eigenschaft des Beispiels
  ist (auf `bpe_example` trennen sich die Regeln in Runde 1).
- `crTrainBpe` gegen die Referenz auf allen Lab-Korpora, mit Sehnachweis: ein App-Trainer mit
  Verkettung wird gefangen. Die Regex des BPE-Labs muss A1s sein.
- Kartentexte DE/EN aus dem Modell erzeugt, Verdrahtung, eingebaute Fixtures plus Kontrolle.

**Mutationstest** (Schlankfassung, 0,25 s je Lauf): 38 Mutationen an Inhalt, Antwortschlüssel,
Verdrahtung und App-Code plus 7 am Guard-Modell — **0 entkommen, 0 inert** (zwei anfangs inerte
waren mehrdeutige Suchstrings des Tests). Kontrolle vor und nach grün. Eine Blindstelle notiert:
A1s Regex-Beispiel enthält keine Mehrfach-Leerzeichen und sieht den Lookahead `\s+(?!\S)` nicht;
gefangen wird dessen Wegfall nur über den Vergleich mit der Regex des BPE-Labs.

## Nicht gemacht

- **Kein Browsertest** (geplanter Lauf, `preview_start` unbeaufsichtigt gesperrt). Die volle
  Suite rendert die Karte in `accordion route` und prüft sie in den Notations-Sweeps; alle grün.
  Der Browsertest steht damit für v139–v144 aus.
- Nicht gepusht (alles ab v137 lokal; `origin/main` = `781cdad`).
- `crPretokens` im Lab „Bytes pro Token“ ist bewusst die vereinfachte Regex `/ ?[^\s]+|\s+/`, nicht
  GPT-2s; das Lab misst Kompression, nicht A1s Merge-Vertrag. Nicht angefasst.
- `compression-ratio` hat keinen Eintrag in `FORMULA_REFS` (Altbestand, nicht angefasst).

## Nächste Hebel

1. Trace-Körper von L12, L13, L14 (L01, L02, L06, L08, L10, L17 erledigt).
2. Browsertest v139–v144 in einer interaktiven Sitzung.
