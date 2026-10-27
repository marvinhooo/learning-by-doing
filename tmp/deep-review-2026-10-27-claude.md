# Deep Review 2026-10-27 — v157: die Lernrate, die §6.4 festhält, während es den Batch durch 32 teilt

Optimizer-Annahmen-Sweep, Teil 4. Geplanter Lauf, Zähler 36 → 37.
Branch `claude/deep-review-v157`, auf dem Kettenkopf v156 (`0573619`).

## Vorlauf

Der zugewiesene Worktree stand auf v136 (`781cdad`, identisch mit `origin/main`) und wurde per
`git merge --ff-only claude/deep-review-v156` aufgeholt. Die Ahnenprüfung lief über **alle**
Branch-Spitzen *und* Remote-Refs: kein Zweig außerhalb des Kettenkopfs, keine zwei
Deep-Review-Branches mit neuer Versionsnummer auf alter SHA, und `git status` in den Worktrees
der jüngsten Deep-Review-Branches (`…-v155`, `…-v154`, `…-v152-final`) sowie im Kettenkopf-
Worktree `wt156` war leer. Letzter Touch an `index.html` im Kettenkopf: 2026-10-26 08:29, also
keine laufende Parallelsession. Haupt-Checkout unverändert seit dem Leseposition-Merge.

## Der Befund

**Die Frage von Teil 4 war: unterstellt A5 irgendwo eine Batch- oder Gruppenabhängigkeit der
Lernrate, und mit welchem Optimizer? A5 unterstellt nichts — und genau das ist der Befund.**

A5 §4.3 druckt die Hyperparameter des GRPO-Laufs aus:

```
learning_rate = 1e-5
rollout_batch_size = train_batch_size = 256
group_size = 8
gradient_accumulation_steps = 32
max_grad_norm = 1.0
optimizer = torch.optim.AdamW(policy.parameters(), lr=learning_rate,
                              betas=(0.9, 0.95), weight_decay=0.0)
```

`grpo_learning_rate` (3 Punkte) lässt genau diese Lernrate sweepen, bei
`train_batch_size = 256`. §6.4 ändert dann die Batchachse:

```
rollout_batch_size = 256
train_batch_size = 8
gradient_accumulation_steps = 1
```

mit dem Satz davor: *„Please keep hyperparameters fixed with respect to your previous RL runs,
except the runs should now be 32x off policy (so we take 32 training steps for each inference
batch)"*. `grpo_experiments_off_policy` (10 Punkte) wiederholt es — *„Keeping hyperparameters
fixed with respect to your standard GRPO training runs (for your choice of learning rate)"* —
und fragt im **selben** Problem: *„How does going off-policy affect training stability and
variance between runs?"*

Das ist eine Verkleinerung des Trainingsbatches um den Faktor 32 bei festgehaltener Lernrate,
und die Aufgabe, die direkt danach gestellt wird, ist die nach der Stabilität.

### Was die App hatte, und was nicht

Die App hatte **beide Hälften und hat sie nie verbunden**:

- `rlvr-system-transfer` („A5 §6.4 · der 32-fache Plan und die Clip Fraction", v107) rechnete
  den Plan exakt aus: 32 Schritte zu je 8, 6.400 Optimizer-Schritte über den ganzen Lauf statt
  200, jeder Schritt genau eine Promptgruppe. Zur Lernrate sagte es **nichts**.
- `stability-edge` (v155) fuhr McCandlishs Regel η_opt(B) ∝ (B/(B + B_crit))^α mit α = 1 für
  SGD und α = 0,5 für AdamW — aber auf **A1s** `batch_size_experiment`, getunt bei B = 128.
  Von A5 wusste es nichts.
- A5s gedrucktes `learning_rate = 1e-5` kam in `index.html` als GRPO-Lernrate **gar nicht**
  vor. Die einzigen `1e-5` waren ein RMSNorm-Epsilon und eine allgemeine SFT-Spanne
  („typischerweise 1/10 bis 1/50 der Pretraining-Lernrate, z. B. 1e-5 bis 2e-5").
- Was *schon* dastand und deshalb nicht wiederholt wurde: dass AdamW einen **festen**
  Gradientenfaktor über m̂/√v̂ heraushebt (`microbatch-denominator`, `pruning-denominator`,
  v153). Das ist die Skaleninvarianz des *Nenners*. Die Batchgröße ist etwas anderes: sie
  ändert nicht die Skala des Gradienten, sondern sein **Rauschen**.

## Was neu ist: `rlvr-system-transfer`, Modus C

„Welche Lernrate zu diesem Plan gehört", vier Regler: `train_batch_size` (dieselbe Liste wie
Modus A, 256 / 64 / 32 / 8 / 4), Optimizer samt α, B_crit, und ob die Lernrate festgehalten
oder je Batch neu getunt wird.

**Exakt und modellfrei** (reine Zählung): 51.200 Antworten über den ganzen Lauf, **bei jedem
`train_batch_size` dieselbe Zahl**, während die Schrittzahl von 200 auf 6.400 geht. Off-Policy
kauft Schritte, keine Daten — das ist die Prämisse, ohne die die Frage nach der Lernrate keine
ist.

**Die Regel, auf A5s eigenen Faktor 32** (B_crit = 256, A5s eigener On-Policy-Batch):

| | AdamW (α = 0,5) | SGD (α = 1) |
|---|---|---|
| B/(B + B_crit) bei B = 8 | 0,030303 | 0,030303 |
| B/(B + B_crit) bei B = 256 | 0,500000 | 0,500000 |
| η_opt(8) / η_opt(256) | 0,246183 | 0,060606 |
| Lernrate, die die Regel verlangt | 2,461830·10⁻⁶ | 6,060606·10⁻⁷ |
| **Faktor, um den 1e-5 zu heiß ist** | **4,062019** | **16,500000** |

Und 4,062019² = 16,500000 **exakt** — weil α nur 0,5 oder 1 ist, ist der eine Faktor das
Quadrat des anderen. Dieselbe Gestalt wie r gegen r² in v156s `target-config`: *wie viel* die
Vorgabe daneben liegt, ist eine Aussage über den Optimizer, nicht über den Batch. Angewandt
wird diese Lernrate 32-mal je Rollout-Batch statt einmal.

**Der Leerlauf des Modus ist der Batch selbst.** Bei `train_batch_size = 256` ist das
Verhältnis exakt eins, und zwar unter **jedem** α. Wer den On-Policy-Lauf nicht verlässt, sieht
eine Tabelle, die die beiden Optimizer gar nicht unterscheiden kann — der Modus sagt das dort
selbst und schickt den Leser auf die 8 aus §6.4.

**Der Nebenbefund:** `max_grad_norm = 1,0` bleibt stehen, während der Rauschanteil der
gemessenen Gradientennorm mit √(256/B) wächst — bei §6.4s Vorgabe um 5,656854. Der eine
Hyperparameter, den A5 ausdrücklich festhält, und der eine, den es ändert, greifen ineinander;
und was Clipping unter AdamW schützt, steht seit v154 in `adam-spike-clip`.

**Was der Modus nicht behauptet.** B_crit für einen GRPO-Lauf auf GSM8K misst A5 nirgends,
deshalb ist es ein Regler und keine Konstante: beim kleinsten angebotenen Kandidaten ist der
Faktor 1,392621, beim größten 5,079370, und für B_crit → 0 geht er gegen 1 — der ganze Befund
verschwindet mit kleinem B_crit. McCandlish et al. messen für Adam 0,5 < α < 1; α = 0,5 ist die
eine Grenze dieses Bandes. Die Regel spricht über den rauschbegrenzten Teil und sagt nichts
über Staleness — das ist der andere Unterschied, den §6.4 einführt, und der steht in Modus B.
Und sie spricht über die beste Lernrate, nicht über die Divergenzschwelle; die rechnet
`stability-edge`.

Die beiden α werden aus `stability-edge`s `SE_OPTIMIZERS` **gelesen** statt neu getippt, damit
die zwei Labs, die dieselbe Regel fahren, nicht auseinanderlaufen können.

Lab-Eintrag in beiden Sprachen nachgezogen: `desc`, `mental`, `formula` (die Regel mit ihrem α,
je mit dem eigenen Dezimaltrenner), drei neue Symbole (B_crit, α, max_grad_norm), ein
`observe`-Schritt für Modus C, der ausdrücklich erst bei 256 anfängt, und ein vierter Punkt in
`misconception`: „keep hyperparameters fixed" für die neutrale Wahl zu halten.

## Guard `offpolicy lr` (Suite 113 → 114 Blöcke, 5.003 Prüfungen)

**Die Gestalt der Regel wird gemessen statt getippt.** Eine quadratische Zielfunktion mit
bekannter Hesse-Matrix H und bekanntem Gradientenrauschen Σ hat eine exakt optimale
Einzelschritt-Lernrate; Minimieren des erwarteten Einzelschritt-Verlusts liefert

```
η_opt(B) = (θ'H²θ) / (θ'H³θ + tr(HΣ)/B)   =   η_max · B/(B + B_crit),
B_crit = tr(HΣ)/(θ'H³θ)
```

also **die Regel, mit α = 1** — der Fall, den McCandlish herleitet. Gemessen: η_opt(B) =
0,390955 · B/(B + 201,8447), bestätigt auf einem zweiten Weg (Ternärsuche über η an sechs
Batchgrößen, die die geschlossene Form nie benutzt) und von allen drei falschen Lesungen
gerissen: B und B_crit getauscht, Anteil ohne Offset, Wurzel statt Linearität. Die Toleranz ist
**eine** Konstante für Vergleich *und* Fixtures, und ihr Spielraum ist gemessen statt
angenommen: der schlechteste echte Rest liegt mehr als zwei Größenordnungen unter der
nächstgelegenen falschen Lesung, und der Block verlangt, dass die Toleranz zwischen beiden
liegt.

Dazu:

- α gegen `SE_OPTIMIZERS` **und** gegen das α, das jedes Label selbst druckt; die Quelle
  (McCandlish) muss in `stability-edge` weiter dastehen, sonst hat der Exponent keinen Beleg
  außerhalb der App.
- Jedes B_crit-Label gegen seinen eigenen Wert; der 256er muss A5s Rollout-Batch sein.
- Der Leerlauf in **beide** Richtungen: bei 256 Verhältnis exakt eins unter jedem α und
  `idle` wahr, überall sonst `idle` falsch und Verhältnis strikt kleiner eins.
- hotAdam² = hotSgd **und** hotAdam ≠ hotSgd außerhalb von 256 — sonst wäre die
  Quadratidentität von einer Koinzidenz erfüllt statt von den Exponenten.
- Monotonie des Verhältnisses im Batch, unter beiden Exponenten.
- Die Dateninvarianz in beide Richtungen: die Antwortzahl darf sich mit dem Batch **nicht**
  bewegen, die Schrittzahl **muss**.
- 160 gerenderte Zustände (80 Reglerkombinationen × 2 Sprachen) Zelle für Zelle
  zurückgelesen, jede Zelle gegen den Wert in der Notation ihrer Sprache, exakt die 16
  erwarteten Zellen und keine doppelt. Der englische Durchlauf rendert **englische Prosa**
  (`localizedUi` an den echten Sprachpack gebunden) und muss das beweisen, sonst prüfte der
  Trennzeichentest Sätze, die niemand sieht.
- Der Dezimaltrenner über die Zellen **und** über den ganzen Render — Paragraphenzeichen und
  Tausendergruppen strukturell abgezogen. Diese Erweiterung kam aus dem Mutationstest.
- Die zwei Prosazahlen **in ihrem eigenen Satz** verlangt: 32 und 51.200 drucken auch andere
  Labs, der ganze Pack wäre kein Anker.
- Die vier Regler je einzeln bewegt — ein Regler, der den Render nicht ändert, ist Dekoration;
  dazu, dass Modus C in **diesem** Lab wählbar ist und die Auswahl genau drei Modi hat.
- Lab-Copy in beiden Sprachen: Regel und α in der Formelzeile, die drei neuen Symbole, der
  vierte Irrtum genau einmal, und das α mit dem Trenner der jeweiligen Sprache.
- Vier eingebaute Fixtures plus eine Kontrolle, die bei jedem Lauf grün bleiben muss.

## Mutationstest

**52 Mutationen an `index.html`, 4 an `i18n-en.js`.** Ergebnis: **0 entkommen, 0 inert**;
alle 52 Defektmutationen von `offpolicy lr` selbst gefangen (46 direkt, 3 nach Neutralisieren
der Vorgängerprüfungen, 3 im englischen Pack), alle 4 Kontrollmutationen grün, Kontrolle vor
und nach dem Lauf grün. Schlankfassung (Setup bis `englishFormulas` plus
nur der neue Block): 11,5 s je Lauf statt 172 s.

Drei Mutationen deckten echte Lücken auf, alle drei geschlossen statt wegdefiniert:

1. **Der Anker `<option value="lr">` war nicht eindeutig.** `target-config` trägt seit v156
   eine Option mit demselben Wert — die Prüfung „Modus C ist wählbar" war also von einem
   **anderen Lab** verbürgt. Jetzt wird die Option in `rlvrSystemMarkup`s eigenem `rsMode`-
   Select verlangt, und die Auswahl muss genau drei Modi haben.
2. **Der Trennzeichentest las nur die Zellen.** Ein englisches *Label* mit deutschem Komma
   („α = 0,5") kam durch, weil es im Untertitel steht und nicht in einer `data-rslr`-Zelle.
   Jetzt wird der ganze Render geprüft, mit strukturellem Abzug für `§6.4` und
   Tausendergruppen.
3. **Drei Fänge gehörten zunächst anderen Blöcken.** Ein rohes `toFixed`, ein entferntes Symbol
   und eine deutsche Untertitelzahl mit Punkt wurden vom Dezimaltrenner-Block und von der
   i18n-Längenprüfung gefangen, bevor `offpolicy lr` dran war. Mit neutralisierten
   Vorgängerprüfungen fängt der neue Block alle drei selbst — der Fang ist damit belegt und
   nicht geliehen.

Eine Beobachtung über den eigenen Code: `tooHot = used/tuned` und `1/quotient^α` sind zwei Wege
zur selben Zahl und liegen ein ulp auseinander. Der Vergleich ist deshalb eine Nähe und keine
Gleichheit — und die zugehörigen Fixtures laufen gegen **dieselbe** Toleranz, damit eine zu
schlaffe Toleranz einen Fixture inert machen und den Block zum Reden bringen würde.

## Kein Browsertest

In geplanten Läufen gesperrt. Ersatz: alle 80 Modus-C-Zustände je Sprache headless gerendert
(4.728 bis 5.159 Zeichen), Tags ausbalanciert, kein NaN / undefined / uninterpoliertes
Template / Infinity, kein Dezimalpunkt im deutschen und kein Dezimalkomma im englischen
Render. Die volle Suite rendert den Modus zusätzlich im Render-Coverage-Sweep und im
Lab-Render-Sweep in beiden Sprachen; sie läuft damit 172 s statt 161 s.

## Nächster Kandidat

Teil 5 wäre die Gegenrichtung desselben Sweeps: **A2**. `offpolicy-clip`,
`microbatch-denominator`, `adam-spike-clip` und der neue Modus C sprechen jetzt alle über
AdamW als *Rechenvorschrift*; A2s `optimizer_state_sharding` und
`ddp_overlap_individual_parameters` rechnen dagegen mit Optimizer-**Speicher** und
Kommunikationsmenge. Erster Prüffling: ob die App irgendwo eine Zustandsgröße oder eine
Reduktionsmenge nennt, die stillschweigend SGD (ein Moment) oder Adam (zwei) unterstellt, und
ob A2s eigene Zahlen dieselbe Annahme tragen.
