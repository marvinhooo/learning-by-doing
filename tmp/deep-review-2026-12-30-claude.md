# Deep Review 2026-12-30 (v185, geplanter Lauf)

Branch `claude/infallible-taussig-1e0eef`, Fast-Forward vom Kettenkopf `claude/zealous-bhabha-c6167c` (v184). Nicht gepusht.

## Was fehlte

Im Assignment-Guide A1 (Lecture-Weg) verlangt das Thema „Textrepräsentation & Tokenizer“ als exakten Auftrag:

> Simuliere danach zwei BPE-Merges inklusive Tie-Break und Special-Token-Grenze von Hand.

Dort standen weder ein Korpus noch eine Lösung. Du hättest dir einen Text ausdenken müssen und hättest dein Papier
nicht prüfen können. Die Station a1-bpe des regulären Pfads hat seit v183 genau diese Aufgabe mit Korpus und
Schlüssel. Wer über die Lectures und den Assignment-Guide lernt, kam dort aber nie vorbei.

## Was jetzt da ist

Unter dem Auftrag des Themas steht jetzt dieselbe Handaufgabe wie auf der Station:

- Korpus `tea hat tea<|endoftext|>the that that` und fünf Arbeitsschritte.
- Eingeklappt der Lösungsschlüssel: Pre-Tokens, Zähltabelle vor Merge 1 (Bytes in Hex), Tabelle vor Merge 2,
  Ergebnis `merges = [(b't', b'h'), (b'a', b't')]`.
- Unter „Anderes Ergebnis? Daran liegt es.“ die fünf typischen Fehllesungen von A1 §2.5. Jede landet auf einem
  eigenen Paar, sodass ein falsches Ergebnis seine Ursache nennt.
- Ein Knopf zum Lab „BPE“, in dem du den Korpus selbst durchmergen kannst.

Der Auftragstext sagt jetzt „– am Mini-Korpus unten, mit Lösungsschlüssel“ (englisch „– on the tiny corpus below,
with a key“).

Der Block kommt aus derselben Funktion wie auf der Station. Der Schlüssel wird also nur einmal gerechnet und nur
einmal geprüft. Er kann an den beiden Orten nicht auseinanderlaufen.

## Wie geprüft

- Neuer Wächter `mission hand bpe` (83 Prüfungen):
  1. Auf der A1-Seite steht der Block in beiden Sprachen genau einmal, und zwar im Thema text-tokenizer.
  2. Er ist bytegleich mit dem Block der Station. Damit gilt alles, was der Wächter `hand bpe key` dort prüft, auch hier.
  3. Er steht unter dem Auftrag und über der Problemliste. Nur deshalb stimmt das Wort „unten“.
  4. Die Zuordnung ist aus dem Inhalt gelesen und nicht getippt. Über alle fünf Assignments zeigt jedes Thema den Block
     genau dann, wenn sein Auftrag BPE-Merges „von Hand“ verlangt.
  5. Fixtures, die gefangen werden müssen.
- Mutationstest mit schlanker Suite: 23 von 23 gefangen, 0 entkommen, 0 inert. Kontrolle vorher und nachher grün.
  Jede Prüfung des Blocks wird von mindestens einer eigenen Mutation ausgelöst. Im ersten Anlauf waren sechs
  „Abschaltungen“ einzelner Prüfungen dabei. Auf korrektem Inhalt kann keine davon auffallen, deshalb sind sie kein
  Maßstab. Ersetzt wurden sie durch Inhaltsmutationen, die je genau eine Prüfung auslösen (Block verschoben, Block auf
  A2, Lab-Knopf an der Quelle geändert).
- Browser (file://): Das Thema zeigt Korpus, Schritte und Schlüssel. Bei 375 px gibt es keine Überbreite (Block 325 px,
  Tabellen 257 px). Danach wurde der Teststand wiederhergestellt und nach dem Neuladen verglichen: bitgleich.
- Volle Suite: siehe `activity.md`.

## Offen

- Station 10 → regulärer Pfad A1·1 (deine Navigationsentscheidung).
- Drei Sätze des Explainers neu vertonen.
- Push der Kette (braucht dein Ja).
