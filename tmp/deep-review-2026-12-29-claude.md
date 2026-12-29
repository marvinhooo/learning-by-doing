# Deep Review 2026-12-29 (v184, geplanter Lauf)

Branch `claude/zealous-bhabha-c6167c` (Fast-Forward von `claude/funny-lederberg-732f2e`, v183), nichts gepusht.
Vor dem Lauf: kein Branch und kein Scratchpad mit liegengebliebener Arbeit seit v183; außerhalb des Kopfes nur die
bekannten Altbranches (v191–v201, `sicherung-lernkette-v202-alt`, die Vor-Merge-Worktrees).

## Die Lücke

Die Station „Training-Loop, Checkpoint und Decoding“ des regulären Pfads sagte: „Überfitte zuerst einen winzigen Batch
und lade einen Checkpoint neu, bevor du einen echten Lauf startest.“ Sie nannte keine Zahl, die man vorher erwarten
muss.

Das ist die eine Stelle, an der A1 dich allein lässt: A1s Testadapter laden fertige Gewichte in deine Module (das Lab
„Die Initialisierung, die kein Test sieht“ zeigt das). Deine Initialisierung prüft also kein Test. Die erste Stelle, an
der dein Lauf sie zeigt, ist der erste geloggte Loss. Dieses Lab hängt aber an keiner Station des regulären Pfads.

## Was neu ist

Unter der Aufgabe steht jetzt „Zuerst vorhersagen: die zwei Zahlen deines ersten Schritts“:

1. Vor dem ersten `optimizer.step()` `loss.item()` und `logits.std().item()` ausgeben.
2. Vorhersagen: Die letzte RMSNorm bringt jeden Vektor auf die Länge √d_model, also streut jedes Logit mit
   s = √d_model · std(W_head).
3. Der Loss ist dann ln V + s²/2.
4. Erst wenn beide passen, überfitten (A1 §7.2.3: der Loss muss schnell nahe null fallen).

Eingeklappt der Schlüssel für A1s TinyStories-Modell (V = 10.000, d_model = 512):

| Rechnung | Wert |
|---|---|
| ln V = ln 10.000 | 9,2103 |
| σ des LM-Heads = √(2/(512 + 10.000)) | 0,013793 |
| nach dem Abschneiden bei ±3σ: × 0,98658 | 0,013608 |
| s = √512 · 0,013608 | 0,3079 |
| Loss = ln V + s²/2 = 9,2103 + 0,0474 | 9,2577 |

Und die Tabelle „Andere Werte? Daran liegt es.“ mit den fünf Varianten des Labs `init-scale` plus einem RMSNorm-Gain
mit Nullen (A1s dritte Startregel):

| Implementierung | logits.std() | Loss bei Schritt 0 |
|---|---|---|
| A1s drei Regeln | 0,308 | 9,258 |
| Breitenregel auch fürs Embedding | 0,308 | 9,258 (blind) |
| Grenzen ±3 statt ±3σ | 0,312 | 9,259 |
| Wurzel vergessen · std=σ² | 0,004 | 9,210 |
| RMSNorm-Gain mit Nullen | 0,000 | 9,210 |
| PyTorch-Standard stehen gelassen | 0,577 | 9,377 |

Jeder sichtbare Fehler hat sein eigenes logits.std(). Der Loss allein trennt zwei Fehler nicht (beide genau ln V), und er
wackelt von Batch zu Batch, weil jedes Ziel-Logit selbst mit s streut. Die Breitenregel auf dem Embedding ist blind,
weil die letzte RMSNorm jede Länge auf √d_model setzt. Dafür verweist der Schlüssel auf das Lab.

Alle Zahlen rechnet die Seite aus dem Modell des Labs (`isVariantRow`). Getippt ist keine.

## Wie geprüft

- PyTorch 2.11, echtes Pre-Norm-Modell in A1s Breite (4 Layer, 16 Heads, d_ff = 1344, SwiGLU), drei Seeds je Fall:
  Die gemessenen Werte stimmen mit der Tabelle überein. Mittleres logsumexp 9,2579 gegen 9,2577 (richtig) und 9,3769
  gegen 9,3770 (PyTorch-Standard). Die Breitenregel aufs Embedding gibt dieselben Zahlen wie richtig.
- Neuer Wächter `start loss key` (102 Prüfungen), Teil (1): Der Abschneidefaktor wird per Simpson-Integration
  nachgerechnet, nicht über die erf-Reihe der App. Teil (2): Ein gezogener LM-Head [10.000, 512] für drei Fälle muss
  auf s und auf ln V + s²/2 landen. Teil (3): Die Behauptungen werden als Eigenschaften geprüft (eigene logits.std() je
  Fehler, genau ein blinder Fall, der Loss mischt genau zwei). Teil (4): Die Seite wird in beiden Sprachen gerendert und
  Zeile für Zeile verglichen. Teil (5): Fixtures müssen gefangen werden. Der BPE-Wächter zählt jetzt nur noch seine
  eigene Handaufgabe.
- Mutationstest mit schlanker Suite: 31 von 31 gefangen, 0 entkommen, 0 inert, Kontrolle vorher und nachher grün. Im
  ersten Anlauf entkamen zwei Mutationen, beide nach bekannten Blindstellen: Ein deutsches Label im Englischen blieb
  unbemerkt, weil die Labels gegen sich selbst geprüft wurden. Und ein falscher ln-V-Wert fiel nicht auf, weil die
  gesuchte 9,2103 auch in der Summe der nächsten Zeile steht. Beides ist behoben.
- Volle Suite grün auf dem committeten Stand: 164 OK-Zeilen am Stück (v183: 163), 5:23 min.
- Browser (file://): Englisch und Deutsch, Aufgabe in drei Schritten, Rechnung, Tabelle, sechs Ursachen; bei 375 px
  keine Überbreite (Tabelle 257 px). Testspeicher danach zurückgesetzt und nach dem Neuladen verglichen.

## Offen

- Die A1-Mission `text-tokenizer` im Lecture-Weg verlangt weiter die BPE-Handrechnung ohne Korpus (offen seit v183).
- Weiter offen aus früheren Läufen:
  - Station 10 → regulärer Pfad A1·1 (deine Navigationsentscheidung).
  - Drei Sätze des Explainers neu vertonen.
  - Push der Kette (braucht dein Ja).
