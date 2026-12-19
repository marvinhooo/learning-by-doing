# Deep Review 2026-12-19 (v202)

Branch `claude/sharp-nash-659b5a`, nichts gepusht.

## Was vorlag

Es gab drei Staende, die nichts voneinander wussten:

| Stand | Inhalt | Was fehlte |
|---|---|---|
| `main` / `origin/main` (v116) | vertontes Video, zehn Grundlagen-Steps am Stueck | 131 Commits der Lernkette seit Oktober |
| `claude/deep-review-v201` | regulaerer Pfad, vier Etappen, 12 Labs, alle Korrekturen | das Video |
| Haupt-Checkout, uncommittet (v117) | neue Navigation mit zwei Wegen | regulaerer Pfad und vier Etappen im Menue |

Auf diesem Branch sind alle drei zusammen. `main` laesst sich per Fast-Forward darauf setzen.

## Was neu ist

1. **Zwei Wege in der Seitenleiste.** „1 · Shortcut-Weg": Video, Brueckenseite, zehn Steps, vier Etappen.
   „2 · Langer Weg": Lectures, regulaerer Pfad (80/20), Labs, Assignments. Darunter, was beide brauchen.
   Die Reihenfolge im Shortcut-Weg ist eine Annahme dieses Laufs.
2. **Seite „Vom Paper 2017 zu deinem A1-Block"** (`#detail/guide/paper-2017`). Das Video lehrt den Transformer
   von 2017, A1 baut acht Teile davon anders, und bisher stand das nirgends. Die Seite nennt fuenf Teile, die
   bleiben, und acht, die sich aendern, je mit Videokapitel, Konzept, Handout-Problem und Testbefehl. Dazu die
   Blockgroesse (4.199.936 gegen 3.113.984 Parameter) und vier Fragen mit Musterloesung.
3. **Video-Seite korrigiert.** 41,0 BLEU auf Englisch-Franzoesisch liegt unter dem besten Ensemble (41,29), nicht
   darueber. Erfundene Gewichte sind als Veranschaulichung gekennzeichnet. Das Wortreihenfolge-Beispiel
   behauptet nicht mehr, beide Saetze haetten dieselben Woerter. Die Leertaste und Screenreader funktionieren.

## Wie geprueft

- Volle Guard-Suite gruen auf dem Merge-Stand und auf dem Endstand (157 OK-Zeilen, davon drei neu). Ein Lauf dauert jetzt knapp sechs statt knapp elf Minuten.
- Drei neue Guard-Bloecke, 45 eingebaute Fehler, alle gefunden.
- Site-Build in einer Kopie erfolgreich (Guard-Suite dort ausgelassen, sie lief getrennt).
- **Nicht geprueft:** das Aussehen im Browser. Der Vorschau-Server war in diesem Lauf nicht freigegeben.

## Offen

1. **Browserblick** auf Seitenleiste, Brueckenseite und Video, auch bei 360 px.
2. **Drei Sprechersaetze neu aufnehmen** (Deutsch):
   - Kapitel 8: „uebertraf bisherige Ensembles deutlich" gilt nur fuer Englisch-Deutsch.
   - Kapitel 5: „dieselbe Wortmenge" stimmt wegen der/den nicht. Besser: „Die Katze jagt die Maus / Die Maus
     jagt die Katze".
   - Kapitel 3: nicht „grosse Vektoren", sondern viele Komponenten (d_k) saettigen den Softmax.
3. **Push auf `main`** veroeffentlicht die Seite. Vorher klaeren: Im Autorfeld von `4f32f62` steht eine
   Dienstadresse, die dann oeffentlich sichtbar ist.
4. **Haupt-Checkout:** Die uncommittete v117 ist hier enthalten und sollte dort nicht zusaetzlich committet werden.
