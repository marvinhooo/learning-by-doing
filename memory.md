# Memory

## Stabile Produktentscheidungen
- Konzepte, die keine Lecture lehrt (`lm-objective`, `causal-mask`, `cross-entropy`, `adamw`, `clipping`, `sampling`), erscheinen ausschliesslich auf der Assignment-Seite. Wo ein Lab ein solches Konzept wirklich durchrechnet, wird es dort neben der Konzeptseite angeboten; die Zuordnung Konzept zu Lab steht ausdruecklich als Tabelle im Code, weil Labs keine Konzeptliste tragen. Ein solches Lab bleibt von jeder Lecture-Seite fern, solange kein Lecture-PDF sein Konzept lehrt.
- Zahlen in einem englischen Eintrag werden repo-weit gegen die deutsche Quelle gehalten, indem Ziffernfolgen ohne Trennzeichen verglichen werden. Ein Vergleich, der Dezimaltrennzeichen deutet, erzeugt Fehlalarme, weil ein Komma in `[2,3,5,4]` ein Listentrenner ist.

- Eine Wertpruefung kann einen Registrierungsfehler grundsaetzlich nicht sehen. Ein Untermodul in einer Python-Liste rechnet im Forward Pass wertgleich mit und fehlt allein in der Inventur; deshalb bestehen Ausgabevergleich, Optimizerbau, Gradientenpruefung, sinkender Loss und `load_state_dict(strict=True)` alle. strict ist blind, weil es zwei Schluesselmengen vergleicht, denen dieselben Eintraege fehlen - ein Schluessel, den niemand schreibt, fehlt niemandem. Es fangen nur `.to(device)` und der Werte-Rundlauf ueber Speichern und Laden; ohne zweites Geraet bleibt allein der Rundlauf, und die Parameterzahl gegen die selbst hergeleitete Formel faengt drei von vier Faellen.

- Die CS336-Lernhilfe ist zweisprachig und offline-first: Englisch ist die Standardsprache, Deutsch ist per Umschalter verfuegbar. Sie bleibt lokal ohne Build-Schritt nutzbar und kann als Progressive Web App (PWA; installierbare Web-App) ueber GitHub Pages bereitgestellt werden.
- Sie folgt der Assignment-KI-Richtlinie: Konzepterklaerungen und gestufte Hinweise sind erlaubt; Assignment-Implementierungen und abgabefertige Antworten sind ausgeschlossen.
- Lectures 1 bis 17 sind der kanonische Lernweg. Jede Lecture beginnt mit Kontext und Relevanz, nennt konkrete Lernziele, erklaert benoetigte Voraussetzungen einfach und fuehrt erst danach zu kuratierten Kernkonzepten, Formeln samt Symbolen und Beispielen sowie passenden Experimenten.
- Die Grundlagen-Diagnose ist ein optionaler Multiple-Choice-Check. Sie empfiehlt hoechstens Auffrischungen, schaltet nichts frei, ueberspringt keine Inhalte und erzeugt keine Kompetenzwertung; `I don't know` beziehungsweise `Ich weiss es nicht` bleibt immer zulaessig.
- Abruftraining ist freiwillige Uebung. `Again`, `Hard` und `Good` sortieren nur kuenftige Karten; Sitzungs- und Zeitdaten bleiben reine Uebungshistorie und duerfen nie als Faelligkeit, Kursfortschritt, Kompetenzlevel oder Readiness-Nachweis erscheinen.
- Das Abruftraining besitzt einen optionalen Uebungsfokus (alle Karten, eine Lecture 1-17 oder ein Assignment A1-A5). Der Fokus filtert nur, aus welchen Karten eine Sitzung zieht: Lecture-Scope = Kernkonzepte plus erklaerte Voraussetzungen plus kuratierte Formeln dieser Lecture; Assignment-Scope = Vereinigung seiner Quell-Lectures plus Assignment- und Mission-Konzepte samt deren Formeln. Priorisierung, Bewertungen, Historie und das Pull-Prinzip bleiben unveraendert; der Fokus ist fluechtiger Sitzungszustand und wird nicht gespeichert oder synchronisiert.
- Lecture-Seiten nennen in der Seitenleiste unter `Was das vorbereitet` die Assignments, deren `sources` diese Lecture enthalten, mit Direktlink zum Assignment Coach. Das ist reine Orientierung in beide Richtungen und nie ein Gate; Lectures ohne Assignment-Zuordnung (z. B. Lecture 4 und 10) zeigen kein solches Panel.
- Jede Lecture-Seite zeigt zwischen den erklaerten Voraussetzungen und den Kernkonzepten einen kuratierten Abschnitt `Symbole dieser Lecture - kurz erklaert` aus dem Tafelwerk (`LECTURE_GUIDES[..].symbols` mit `s<i>`-IDs, von `check-i18n` validiert). Die Auswahl ist handkuratiert auf Symbole, die in Folien, Konzepten oder Formeln dieser Lecture wirklich vorkommen; automatisches Symbol-Matching ueber Buchstaben ist verboten. Kollisionen desselben Buchstabens (etwa `D` als Trainingstokens neben `D, d_model`) werden bewusst nebeneinander gezeigt, weil die Kontextzeile die Lesart klaert. Lecture 13 hat bewusst keine Symbolliste.
- Lecture 3 kuratiert den kompletten Stabilitaets- und Hyperparameterstoff des 2025-Architecture-PDFs lokal: Konzept `architecture-stability-shapes` (nach `pre-post-norm`), Formeln `z-loss` und `logit-soft-cap` sowie Symbole `s69`/`s70`. Vorher waren beide Formeln von keiner Lecture kuratiert und nur ueber das Tafelwerk erreichbar; das Konzept bleibt zusaetzlich in Lecture 4, weil Router-z-loss dort wiederverwendet wird.
- Lecture 9 deckt den Kaplan-Batchgroessenteil ab: Das Konzept `power-laws` erklaert Critical Batch Size samt Gradient Noise Scale und Lernraten-Kopplung, und ein Lecture-9-Lernziel benennt faire Vergleiche nur mit mitentschiedener Batchgroesse und Lernrate.
- Erklaerungen sind dauerhaft beginner-first und auch ueber direkte Deep Links selbsterklaerend: Jede Conceptseite beginnt vor Mental Model und Schrittfolge mit Thema, Einordnung in die groessere Daten-, Modell- oder Trainingskette, konkreter Relevanz und den benoetigten Begriffen. Abkuerzungen werden dort lokal oder ueber eine kontrollierte zweisprachige Primer-Liste ausgeschrieben; automatisches Glossar-Matching ueber beliebige Teilwoerter ist verboten. Formeln folgen ausnahmslos der Reihenfolge `konkretes Problem und praktischer Zweck -> Namen, Symbole und ungewohnte Operatoren in Alltagssprache -> kleines vollstaendig eingesetztes und gerechnetes Zahlenbeispiel -> allgemeine Formel -> Intuition und Fallstrick`. Auch Zeichen wie `~`, `N(...)`, `∈` oder `√` werden vor der Gleichung gelesen und erklaert. Eine Formel oder ein Synonym allein reicht nicht: Input und Output, Mechanismus, gelernte Teile, Zweck, konkrete Einsatzorte sowie Shape- oder Einheitenfolgen werden logisch verbunden und an einem kleinen Fall pruefbar gemacht. Im deutschen Modus bleiben etablierte Fachbegriffe wie `Linear Layer`, `Attention Head`, `Forward Pass` und `Backward Pass` auf Englisch.
- Die zweisprachige Inhaltspruefung erzwingt dauerhaft eine Mindesttiefe fuer Concepts, Formeln, Antworten und Glossarvertiefungen. Wort- und Strukturgrenzen verhindern versehentliche Kurzfassungen, ersetzen aber keinen manuellen fachlichen Audit gegen Lectures und Assignments.
- Die Sprachpraeferenz bleibt geraetelokal und wird nicht ueber Supabase synchronisiert; ein Sprachwechsel darf Ansicht, Eingaben, Akkordeons, Scrollposition oder Lab-Zustand nicht verlieren.
- Lernfragen in Konzepten, Formeln, Labs und Assignments besitzen standardmaessig geschlossene, aufklappbare Musterantworten. Es muss nichts eingetippt werden; Assignment-Antworten bleiben konzeptuell und enthalten weder Implementierung noch Abgabecode.
- Der Lernpfad ist die einzige kanonische Kurs- und Konzeptuebersicht und folgt der Reihenfolge Lectures 1 bis 17. Alte `#concepts`-Links werden auf `#path`, alte Modul-Links nur zur Rueckwaertskompatibilitaet auf passende Erklaerungen gefuehrt.
- Konzeptseiten ordnen sich sichtbar in eine Lecture ein; ihre Fortsetzung folgt den kuratierten Kernkonzepten dieser Lecture und fuehrt danach zur Lecture-Uebersicht.
- Alle navigierbaren Konzeptseiten im Kontext einer Lecture zeigen direkt im Kopf eine echte Seitenposition (`Lecture N · Seite X / Y`) und einen segmentierten Positionsstreifen, in dem ausschliesslich die aktuelle Seite markiert ist. Die Seitenfolge besteht aus den vorgeschalteten Voraussetzungskonzepten, die nicht ohnehin Kernkonzept sind, gefolgt von den kuratierten Kernkonzepten; doppelte Concepts werden nur einmal gezaehlt. Der Weiter-Button nennt die folgende Seitenzahl. Diese Ordinalanzeige beschreibt nur den Ort im Lecture-Guide und ist weder Abschluss-, Kompetenz- noch Fortschrittswertung.
- Symbole und Formeln erhalten einen eigenstaendigen, durchsuchbaren Tafelwerk-Bereich mit Dimensionen, Intuition, Fehlerbildern und Quellen. Geschlossene Formelkarten zeigen keine Gleichung und schreiben benoetigte Abkuerzungen direkt aus; nach dem Oeffnen stehen konkrete Frage, Symbolerklaerung und Zahlenbeispiel vor der allgemeinen Formel.
- In Attention- und Inference-Erklaerungen bezeichnet `H` beziehungsweise `H_q` die Anzahl Heads; die Featurebreite eines einzelnen Heads heisst durchgaengig `d_head`. Derselbe Buchstabe darf nicht lokal beide Rollen tragen.
- Der A1-Vertrag bleibt handout-exakt: Linear verwendet `sigma=sqrt(2/(d_in+d_out))` in `trunc_normal_` mit Grenzen `[-3sigma,3sigma]`, Embedding verwendet `std=1` und Grenzen `[-3,3]`, RMSNorm startet mit Gain eins. RoPE verwendet `theta_(i,k)=i/Theta^((2k-2)/d)` auf benachbarten Koordinatenpaaren; Half-Split ist fuer die A1-Tests nicht austauschbar. Die feste Sinus-/Kosinus-Tabelle wird von allen Layern geteilt und als `register_buffer(..., persistent=False)` statt als Parameter gehalten. Bei A1-Tokenbatches ist `n-m` der exklusive Startindexrand; rohe Memory Maps werden mit dokumentiertem dtype und Byte-Reihenfolge geoeffnet. Vor dem Speichern muessen `0<=Token-ID<V` und `V-1<=np.iinfo(dtype).max` gelten, weil ein bereits umgebrochener Integer spaeter unauffaellig innerhalb der Vokabulargrenze liegen kann. Integritaets-Vollscans erfolgen bewusst stueckweise und nicht im normalen Batchpfad.
- Das A1-Architektur-Ledger bleibt komponentengenau: `P=2VD+L(4D^2+3DF+2D)+D`, `F_block=8TD^2+4T^2D+6TDF` und `F_fwd=L*F_block+2TDV`. Fuer `V=1000`, `D=64`, `F=192`, `L=3`, `T=32` sind die festen Referenzwerte des objektiven Kurzchecks `288192`, `3670016` und `15106048`.
- Der A2-Systemvertrag verbindet zweidimensionale Triton-Programme und FlashAttention-Backward mit Distributed Runtime: Randmasken gelten pro Zeile und Spalte, Gewichtungsgradienten werden programmuebergreifend ueber Partial Buffers reduziert, `rowsum(dS)` ist ungefaehr null, asynchrone Collectives sind erst nach dem Handle-Wait abgeschlossen und alle Ranks muessen Collectives in gleicher Reihenfolge mit kompatiblen Shapes aufrufen.
- Lecture 11 bleibt als zusammenhaengender Skalierungsvertrag dokumentiert: Compute-Optima werden mit einem Loss-Offset und Sensitivitaetspruefung gefittet; Maximum Update Parametrization (muP) skaliert Embedding, Hidden und Readout nach ihrer Rolle; ein Warmup-Stable-Decay-Checkpoint (WSD) gilt erst nach der definierten finalen Decay-Phase als abgeschlossen.
- Der A5-Vertrag unterscheidet die GRPO-Varianten nach Baseline, Advantage-Normalisierung und Loss-Denominator, trennt exakte Sequenzgewichte vom stabileren GSPO-Surrogate und behandelt RLVR als Versionen-/Rollen-/Datenzyklus. SFT-Losses verwenden Response-Masken; DPO vergleicht vier response-only Log-Probabilities aus Policy und fester Reference fuer chosen und rejected.
- Wiederholte Referenzsammlungen werden dauerhaft als kompakte Listen mit nativen Akkordeons dargestellt; Karten bleiben auf klar begrenzte Arbeits- und Fokusflaechen beschraenkt. Geschlossene Formelkarten enthalten keine Gleichung; geoeffnete Gleichungen umbrechen ohne internes horizontales Scrollen.
- Labs sind dauerhaft beginner-first aufgebaut: Vor jedem Experiment bleibt das Mental Model sichtbar. Das geoeffnete Formel-Akkordeon fuehrt von konkreter Frage und Symbolerklaerung ueber ein kleines Beispiel erst zur Kernformel und einer typischen Fehlannahme. Dynamische Rechnungen wiederholen Beziehung, eingesetzte Werte und Ergebnis direkt am Output. Tensor-Shapes werden nie als unbeschriftete Zahlenfolgen gezeigt, sondern mit allen Achsennamen, Herkunft und einer kausalen Erklaerung der letzten Regleraenderung.
- Labs mit festem Antwortschluessel duerfen einen bestandenen Kurzcheck anzeigen; dieser Status ist Feedback fuer genau den Check und keine Kompetenz- oder Assignment-Readiness. Labs ohne festen Check behaupten keinen Abschluss. Beim erneuten Oeffnen muss eine gespeicherte richtige Antwortspur konsistent wiederhergestellt werden.
- Die 29 Assignment-Missions bleiben intern als zweisprachige Handout-Zuordnung fuer alle 124 Problem-IDs erhalten, erscheinen aber nur als erklaerende Themenbloecke. Jeder Assignment-Bereich erklaert Voraussetzungen zuerst einfach und mit Beispiel; Konzept- und Formelwege stehen vor dem rohen Handout-Scope, der zuletzt als Referenz erscheint. Es gibt keine Mission-Checkbox, Freitext-Evidence, Hypothesen-Freischaltung oder Readiness-Wertung.
- Freitext, Zeichenlaenge, Selbsteinstufung, manuelle Haken, Seitenaufrufe und Klicks duerfen nirgends Kompetenz oder Fortschritt behaupten. Reflexionstext existiert nur als deutlich optionale persoenliche Notiz; funktionale Texteingaben duerfen ein Experiment wie das BPE-Mini-Korpus steuern, erzeugen aber keinen Abschlussstatus.
- Alle 17 Lecture-Guides besitzen zweisprachig Kontext, Relevanz, Lernziele, erklaerte Voraussetzungen, kuratierte Kernkonzepte, passende Formeln mit Symbolen und Beispielen, Experimente und einen seitengenauen Quellenanker. Im Lecture-Kontext werden ausschliesslich die fuer diese Lecture kuratierten Formeln gezeigt; Concept-Verknuepfungen duerfen keine zusaetzlichen Gleichungen einschleusen. Quellenverknuepfung bleibt Rueckverfolgbarkeit und wird nicht als Beherrschung dargestellt.
- Lecture 13 verwendet fuer Seiten 1 bis 12 Webdaten-Pipeline und Quality Filtering, waehrend Data Selection via Importance Resampling (DSIR) zu Lecture 14 gehoert. Lecture 15 ist die direkte Quelle fuer Direct Preference Optimization (DPO), und Lecture 16 erklaert Policy-Gradient-Grundlagen lokal als Voraussetzung fuer verifizierbare Reinforcement-Learning-Verfahren.
- Der aktuelle Quellenbestand umfasst 17 Lecture-PDFs mit den Nummern 1 bis 17 und zusammen 631 Seiten sowie sechs Assignment-Handouts mit 176 Seiten. Die sichtbare Lernreihenfolge folgt dem Kurs; Voraussetzungen werden innerhalb der jeweiligen Lecture genau dort aufgefrischt, wo sie gebraucht werden.
- Lecture 14 wird bewusst mit zwei Korrektheitsnotizen aufbereitet: KenLM `Model.score` liefert eine Log10-Summe, weshalb die zugehoerige Perplexity mit `10^(-score/N)` statt `exp(-score/N)` rekonstruiert wird; eine empirische Bloom-Filter-False-Positive Rate verwendet ausschliesslich tatsaechlich negative Queries im Nenner. Bei A4 bleibt Exact-Line-Dedup (`frequency == 1`) klar von representative exact-item dedup und transitivem Near-Document-Dedup getrennt.
- Lecture- und Assignment-Detailseiten besitzen in der Seitenleiste einen Uebungsfokus-Schnellzugriff (`data-practice-scope`): Ein Klick oeffnet das Abruftraining mit vorbelegtem Fokus auf diese Lecture beziehungsweise dieses Assignment. Das ist reine Navigation; Priorisierung, Pull-Prinzip und der fluechtige, nicht gespeicherte Fokus-Zustand bleiben unveraendert. Lectures ohne Assignment-Zuordnung (Lecture 4 und 10) zeigen statt des leeren `Was das vorbereitet`-Panels eine erklaerende Zeile, dass kein Assignment direkt auf sie zugreift.
- Lecture 5 kuratiert Tensor Cores als viertes Detail von `gpu-model` (spezialisierte Matmul-Schaltkreise, Groessenordnungsvorsprung, Spitzenleistung nur fuer Matmuls im passenden Datentyp) sowie Wave Quantization und Leistungsspruenge bei knapp nicht teilbaren Matrixdimensionen im Tile-Detail von `fusion-tiling` (Quelle: 2025-GPUs-PDF S. 16/25 und 41-44). Lecture 7 erklaert Zero-Bubble-Pipelining im Pipeline-Detail von `model-parallelism` (Backward in Aktivierungs- und Gewichtsgradienten aufteilen; Parallelism-PDF S. 35).
- Im iPad-Hochformat nutzt die Hauptnavigation ein Offcanvas-Menue mit Fokusmanagement; zentrale Touch-Ziele bleiben auf iPhone und iPad mindestens 44 Pixel gross.
- Lab-Steuerung und Ergebnis werden auf iPad-Portrait untereinander gestapelt, damit lange fachliche Auswahloptionen lesbar bleiben; die Zweispaltenansicht beginnt erst ab 900 Pixel Breite.
- Die responsive Hauptnavigation nutzt bis 1180 Pixel einen beschrifteten modalen Drawer; Browser-History, interne Zurueck-Aktionen und Scrollpositionswiederherstellung bleiben Teil des Navigationsvertrags.
- Dialoge, Drawer und die globale Combobox folgen dauerhaft den WAI-ARIA-Interaktionsmustern mit Fokusbegrenzung, Escape, Fokuswiederherstellung und stabilen Statusmeldungen.
- Service Worker duerfen beim Aktivieren ausschliesslich eigene Caches mit dem Praefix `cs336-shell-` bereinigen, weil mehrere GitHub-Pages-Repositories denselben Origin teilen.
- Browser-Fortschritt, Notizen, Lesezeichen und der Lesestand werden sofort benutzerspezifisch lokal gespeichert und nach Login ueber Supabase synchronisiert. `readingPosition` enthaelt die genaue Ansicht inklusive Detail-ID und Lecture-Kontext, eine relative Scrollposition sowie einen eigenen Aenderungszeitstempel. Der juengere Lesestand gilt; Login, Rueckkehr zum Tab und Wiederverbindung stellen ihn wieder her. Explizite Direktlinks und neue Navigation waehrend des Ladens haben Vorrang. Initialisierung und Wiederherstellung erzeugen keinen neuen Besuchszeitstempel; der Lesestand ist keine Fortschritts- oder Kompetenzwertung. Sprache und Farbschema bleiben geraetespezifisch.
- Fuer Cloud-Funktionen wird derselbe Supabase-Account beziehungsweise dieselbe Organisation wie beim Immo-Checker genutzt, aber dauerhaft ein separates Projekt `CS336-Lernwerk`.
- Die Anmeldung nutzt E-Mail und Passwort ohne oeffentliche Registrierung; aktive Benutzer werden per Membership-Tabelle freigeschaltet.
- Kurs-PDFs bleiben aus GitHub ausgeschlossen und liegen in einem privaten, nur lesbaren Supabase-Bucket; der administrative Secret Key beziehungsweise alte Service-Role-Key darf nie im Browser oder Repository stehen.
- Beim direkten Storage-Upload wird ein neuer `sb_secret_...`-Key nur als `apikey` gesendet; lediglich der alte JWT-basierte `service_role`-Key darf zusaetzlich als Bearer-Token verwendet werden.
- GitHub Pages liefert nur statische Dateien und einen Publishable Key aus; Row Level Security (RLS; zeilenbasierte Zugriffskontrolle) schützt Lernstand und PDFs.
- `index.html` ist ab Version 2 der kanonische Einstieg; `cs336-lernwerk.html` bleibt als Weiterleitung erhalten. Der Quellenbestand umfasst insgesamt 17 Lecture-PDFs und die sechs Assignment-PDFs zu A1 bis A5 inklusive A5-Supplement.
- Das Produktions-Repository ist `https://github.com/marvinhooo/learning-by-doing`; GitHub Pages ist unter `https://marvinhooo.github.io/learning-by-doing/` erreichbar.
- Das Supabase-Projekt wird produktiv ueber die Project URL `https://uvivqobunkdeuosgxhvn.supabase.co` angesprochen; im GitHub-Build wird nur der oeffentliche Publishable Key verwendet.
- Lecture 13 kuratiert neben der Pipeline auch die zwei Trace-Schwerpunkte Korpus-Genealogie und Recht: `dataset-lineage` erzaehlt die Datensatz-Ahnenreihe (BooksCorpus/WebText -> Common Crawl/CCNet/C4 -> GPT-3-Mischung/The Pile/MassiveText/LLaMA -> RefinedWeb/Dolma/DCLM/Nemotron-CC plus Long-Context-, Task-Instruktions- und Instruktions-Chat-Daten) mit je einer Design-Lektion pro Korpus; `copyright-licensing` erklaert Schutzumfang, Lizenzen, die vier Fair-Use-Faktoren und die Foundation-Model-Abwaegung ausdruecklich als Einordnung ohne Rechtsberatung. Beide sind Kernkonzepte der Lecture-13-Seite und Teil des Data-Moduls.
- `benchmark-validity` enthaelt als viertes Detail die Lecture-12-Benchmark-Landschaft mit konkreten Namen je Kategorie (MMLU/MMLU-Pro/GPQA/Humanity's Last Exam; IFEval/AlpacaEval/WildBench/Chatbot Arena; SWE-Bench/CyBench/MLEBench; ARC-AGI; HarmBench/AIR-Bench) inklusive Saettigungs- und Kontaminationshinweis. Ein Score gehoert immer zu Kategorie und Protokoll.
- Jede Lecture zeigt einen neutralen Zeitrahmen (`lectureTimeEstimate`): Lesezeit wird aus dem tatsaechlichen Textvolumen der kuratierten Inhalte berechnet (Guide-Text ueber `stable()`-Zugriff auf die deutsche Quelle plus Kernkonzepte aus `GERMAN_I18N_DATA.concepts`, ~140 Woerter/Min, auf 5-Min-Schritte gerundet, Minimum 5), Experimentzeit aus den `time`-Feldern der zugehoerigen Labs summiert. Der Wert ist bewusst sprachstabil (immer die deutsche Quelle, damit er beim Sprachwechsel nicht wackelt) und self-updating (waechst mit dem Inhalt, statt zu veralten). Er erscheint als `≈ x min Lesen · y min Experimente` auf der Lecture-Pfadkarte und im Lecture-Detail (`Auf einen Blick`), als Kurzsumme `≈ z min` auf den Dashboard-Karten und als Gesamtsumme im Kursweg-Kopf (mitfilternd zur Suche). Er ist reine Orientierung fuer die Sessionplanung und nie Soll, Termin, Faelligkeit, Fortschritt oder Abschluss-Gate; das Framing sagt das explizit ("typischer Fokus, kein Soll"). Praezedenz: Labs zeigen ihre `time` bereits als neutrale Info.
- Der Cosine-Schedule wird in der App ueberall mit A1 4.4s fuenf Parametern und drei Zweigen gefuehrt: `t < T_w` linear, `T_w <= t <= T_c` halbe Kosinuswelle von `alpha_max` auf `alpha_min`, `t > T_c` konstant `alpha_min`. `T_c` ist ein eigener Parameter und nie die Breite der Zeichenflaeche oder die Lauflaenge; das Lab `optimizer` besitzt dafuer einen eigenen Regler, und beide Aufrufstellen von `schedule()` bekommen den gewaehlten Horizont. `alpha_min` ist dort didaktisch auf `0,1*alpha_max` festgelegt, wird aber im Bedienfeld genannt und in der Formelzeile exponentiell ausgeschrieben, weil vier Nachkommastellen sie auf der kleinen Reglerhaelfte zu null runden.
- Das Lab `decay-horizon` haelt A1s Lauf fest (`N = 5000` aus A1 §5, `T_w = 200`, `alpha_max = 1e-3`, `alpha_min = 1e-4`, identisch mit `resume-contract`) und variiert nur `T_c`. Zwei Groessen entscheiden gegeneinander: der Lauf endet genau dann exakt auf `alpha_min`, wenn `T_c <= N`, und das Schrittweitenbudget `Sigma alpha_t` waechst streng mit `T_c`. Daraus folgt A1s §5-Tipp als Optimum unter Nebenbedingung statt als Konvention. Modus B uebersetzt dieselbe Eigenschaft in L11s Kostensatz: `K` getrennte Laeufe kosten exakt `(K+1)/2` mal einen einzigen Lauf, und der WSD-Vorteil bleibt fuer jedes `K` unter `1/d` und naehert sich diesem Wert nur an. Der Satz „WSD macht aus n^2 ein n" wird ausdruecklich als zu grosszuegig zurueckgewiesen: WSD teilt den quadratischen Term durch `d`, es entfernt ihn nicht.
- Zahlen in der Prosa und Zahlen in derselben Tabelle muessen im deutschen Modus dieselbe Zeichenkette sein. `decay-horizon` setzt das zuerst um, indem sein Zahlenformatierer `toLocaleString` mit fester Nachkommastellenzahl und ohne Tausendertrennung benutzt statt `toFixed`; Guards pruefen beide Sprachen. Die uebrigen Labs benutzen weiterhin `toFixed` mit Dezimalpunkt neben Prosa mit Dezimalkomma - das bleibt der offene repo-weite Hebel, und dieses Lab ist die Vorlage dafuer.
- Jede angezeigte Zahl geht durch den gemeinsamen Helfer `fixedNum(value, digits)`, dessen Dezimaltrennzeichen `localeCode()` folgt (`toLocaleString` mit fester Nachkommastellenzahl, Gruppierung aus). Damit sind die Zahl in der Prosa und die Zahl in der Tabelle daneben im deutschen Modus dieselbe Zeichenkette. `toFixed` bleibt ausschliesslich fuer Vergleiche und Schluessel zulaessig - im ganzen Repo nur noch in `rcSame`, das zwei Lernraten auf zwoelf Stellen vergleicht; ein Guard erzwingt beides. Die Gruppierung bleibt in `fixedNum` aus, damit der englische Render byteweise das bleibt, was `toFixed` gedruckt hat; die sieben aelteren sprachbewussten Helfer (`batchDecimal`, `parsePercent`, `decodeNumber`, `decodePercent`, `winrateNumber`, `winratePercent`, `winrateSigned`) gruppieren dagegen, was nur bei Werten mit Tausenderteil sichtbar wird.
- Ein Lab, dessen Thema ein Self-Study-Konzept ist (`lm-objective`, `causal-mask`, `cross-entropy`, `adamw`, `clipping`, `sampling`), gehoert auf keine Lecture-Seite: keine Lecture-PDF lehrt diese Konzepte, und die Assignment-Seite fuehrt sie stattdessen als Voraussetzung. Das betrifft `optimizer`, `loss-and-clip`, `decode-sampling` und - mit eigenem aelteren Guard - `microbatch-denominator`. Umgekehrt gilt: eine Lecture, die ein Konzept kuratiert, muss auch das Lab anbieten, das es uebt; daher `shapes` in l02 und `scaling` in l09. Guards halten beide Richtungen fest und schlagen an, sobald ein Konzept die Self-Study-Liste verlaesst. `resources` bleibt ohne Lecture-Seite, weil sein Konzept `resource-accounting` in l02 kuratiert ist, sein Modul `gpu` l02 aber nicht zitiert.
- Die sieben Labs `offpolicy-clip`, `advantage-normalizers`, `microbatch-denominator`, `checkpoint-segments`, `mixed-precision`, `winrate-lc` und `batch-windows` lesen ihre Regler ueber je einen Helfer `xRead(values)`: ohne Argument aus dem DOM wie bisher, mit uebergebener Belegung headless aufrufbar. Jede Stage-Funktion nimmt den optionalen Parameter und reicht ihn an ihre Geschwister weiter; die `updateX()`-Aufrufstellen rufen weiterhin ohne Argument auf. Der Guard `render coverage` faehrt darauf alle Reglerkombinationen und haelt vier Eigenschaften: jeder Zustand rendert (die Sandbox hat gar kein `document`, deshalb faellt eine vergessene Durchreichung sofort auf), der Render ist eine Funktion des Modus und genau der Regler, die dieser Modus zeigt (Leck in einen versteckten Regler und toter eigener Regler fallen beide auf, und die Aufteilung wird gegen die Panel-Gruppen geprueft, die `updateX()` ein- und ausblendet), NaN erreicht den Schirm genau dort, wo der Nenner null ist, und die Zahl, auf der die Behauptung des Labs ruht, wird aus dem Markup zurueckgelesen. Der NaN-Test braucht einen zweiten Render mit `localizedUi = () => ""`, weil sonst Prosa, die ueber NaN spricht, mit NaN als Wert kollidiert.
- Eine Zeile von `advantage-normalizers`, deren Advantages NaN sind, zeigt `Gradient undefiniert · 0/0` statt einer Quote. Grund: `advPrunedShare` zaehlt `value === 0`, und `NaN === 0` ist falsch, also stand dort vorher `ohne Gradient: 0,0 %` — waehrend dieselbe Gruppe mit Schutzterm korrekt `100,0 %` druckt. Die Zahl kehrte die Lektion genau in den 40 Zustaenden um, in denen das Lab zeigen soll, wofuer `advantage_eps` existiert. `advPrunedShare` behaelt bewusst seine Bedeutung (Anteil mit Advantage exakt null); die Entscheidung liegt im Renderer.
- Der A3-Vertrag steht seit v81 handout-exakt in der App und ist damit der vierte neben A1, A2 und A5. Die Trainings-API aus A3 §3.2 prueft mindestens vier Konsistenzbedingungen (`hidden_size = num_attention_heads · head_dim`, `num_attention_heads` teilbar durch `num_key_value_heads`, `total_train_tokens` teilbar durch `512 · train_batch_size`, `1 s <= max_runtime_seconds <= 12 h`); das Handout schreibt „For example", die Liste ist also nicht vollstaendig, aber was daran scheitert, scheitert auch an der echten API. Das Budget von 43.200 s (12 B200-Stunden, ein Viertel des 48-B200-Stunden-Laufs) ist eine Reservierungsliste, keine Kasse: wartende und laufende Experimente binden ihre volle `max_runtime_seconds`, abgerechnet wird beim Abschluss die tatsaechliche Laufzeit auf [1 s, max] geklemmt, ein Timeout dagegen die volle Reservierung. Daraus folgt die Asymmetrie, auf der das Lab `run-budget-ledger` steht: nach oben kostet ein Puffer nur Parallelitaet (⌊43.200 / max_runtime_seconds⌋ gleichzeitige Reservierungen, darunter antwortet die API mit 400), nach unten kostet er das Ergebnis (voll abgerechnet, nur `partial_val_losses`, kein abgeschlossener Lauf). Duplikate antworten mit 409 und reservieren nichts.
- A3 §3.3s `N = 12 · n_layer · d_model^2` ist eine Herleitung, keine Konvention: es ist exakt der Matrixanteil eines Blocks bei `d_ff = 8/3 · d_model` (4d² aus den vier Attention-Matrizen plus 3d·d_ff = 8d² aus dem SwiGLU-Netz) und laesst zusaetzlich die 2·d RMSNorm-Gains je Block weg. Die Embeddings fehlen mit Absicht, weil sie mit `V · d` statt mit `L · d²` wachsen: ihr Anteil faellt mit der Modellbreite (Faktor 2,370763 bei d_model 448 gegen 1,325770 bei 1024), und ein N, das sie mitzaehlt, mischt in den gefitteten Exponenten ein zweites Gesetz. Die Anzeige jeder Zaehlweise muss bis in die Ledger-Zeile durchschlagen, nicht nur die gewaehlte Tabellenzeile markieren.
- Der Guard `panel i18n` haelt die zweite Haelfte der Uebersetzungspruefung: Panel-Markup eines Labs geht ohne `tr()` in den DOM und wird erst vom Sprachwalker uebersetzt, also braucht jeder deutsche Textknoten einen Eintrag im `ui`-Pack. Der Guard baut den statischen Text jedes Panels nach, dekodiert HTML-Entities und jagt ihn durch den echten `translateUiValue` der App (samt `CORE_UI_TRANSLATIONS` und `__patterns`); uebrig bleibendes Deutsch schlaegt fehl. Gefunden wurden damit 20 von 20 Panel-Strings von `stability-edge` — Legende, drei Fragen und neun Antwortoptionen des Kurzchecks —, die in HEAD komplett deutsch blieben. Die Deutscherkennung muss konservativ sein: `die`, `was`, `war`, `hat`, `man` und `all` sind auch englische Woerter und melden sonst jeden uebersetzten Satz als unuebersetzt.
- Ein Mutationstest gilt erst nach der Pruefung, ob die Mutation ueberhaupt etwas bewegt. In v81 waren drei von zwoelf wirkungslos statt entkommen: zwei mathematisch identisch zum Original, eine ohne Effekt auf das Markup. Die zweite deckte dabei eine echte Guard-Luecke auf — alle fuenf angebotenen Reservierungen teilen 43.200 exakt, also waren `Math.floor` und `Math.ceil` auf den echten Daten ununterscheidbar. Ein Guard, der nur die angebotenen Werte durchfaehrt, prueft die Rundungsrichtung nicht; er braucht einen Wert, der nicht teilt.
- Der Guard `renderer i18n` erzwingt, dass jeder String, den ein Renderer durch `tr()` oder `localizedUi()` schickt, einen englischen Eintrag hat. Vorher pruefte der i18n-Guard nur den deklarativen Inhalt, nie die Renderer-Strings — und eine fehlende Uebersetzung ist still, weil `translateUiValue` auf die deutsche Quelle zurueckfaellt. Gefunden wurden so drei komplett deutsche `Noch nicht.`-Hinweise der Kurzchecks von `stability-edge`, `pipeline-yield` und `decay-horizon`. Eine gepruefte Ausnahmeliste haelt die vier Begriffe, die im Englischen dasselbe Wort sind (`in FP32`, `Position`, `Gain`, `Connected Components`); sie wird in beide Richtungen geprueft.
- A3 §3.3s Schlussfrage („what hyperparameters would you use?") ist der Schritt von der stetigen Fitzahl zur diskreten Anfrage, und das Lab `target-config` rechnet ihn. `N = 12 · L · d²` ist eine Gleichung mit zwei Unbekannten: erst eine gewaehlte Form `rho = d/L` macht sie loesbar (`d = (rho·N/12)^(1/3)`, `L = d/rho`), danach sind beide Zahlen diskret und es entstehen vier Rundungsecken. Keine trifft N_pred — ueber die 18 Kombinationen liegt die naechstgelegene 0,16 % bis 2,93 % daneben, die schlechteste 24,90 %. Eine Rundungsregel gibt es nicht: sicher ist nur, dass beide-ab immer zu tief und beide-auf immer zu hoch liegt, aber in 11 von 18 gewinnt eine gemischte Ecke und in 7 eine reine. `head_dim` kommt in A3s Formel nicht vor, setzt aber die Schrittweite der Breitenachse und veraendert die erreichbare Menge in 9 von 9 Ziel/Form-Paaren; die dabei herausfallende Kopfzahl entscheidet ueber Grouped-Query-Attention, weil `num_key_value_heads` sie teilen muss — in 4 von 18 Kombinationen ist sie prim und GQA damit unmoeglich.
- Die zwei Rundungen von A3 sind voellig ungleich, und die gepruefte ist die harmlose. `total_train_tokens` muss durch `512 · train_batch_size` teilbar sein — dafuer lehnt die API ab, und es kostet unter 3,24 Millionstel des Laufs. N prueft die API nie, und diese Zahl kostet bis zu 7,05 %. Daraus folgt die Regel des Labs: `D = C/(6N)` ist mit dem eingereichten N zu rechnen, nicht mit dem vorhergesagten. Ein stehengelassenes D traegt die N-Abweichung eins zu eins in die Laufzeit (51,3853 h statt 48 bei der oberen Ecke), und ein Wall-Clock-Budget antwortet darauf mit einem abgeschnittenen Lauf ohne finalen Validation Loss statt mit einer hoeheren Rechnung. Der Fehler ist durchsatzunabhaengig — dieselbe Zeile steht bei allen drei Durchsaetzen auf 48,318x —, ein besser gemessener Durchsatz repariert ihn also nicht. Die Umrechnung von Wall-Clock-Stunden in FLOPs liefert A3 nicht mit; sie wird aus einem eigenen abgeschlossenen Lauf gemessen.
- Quelltext zu lesen reicht fuer Uebersetzungspruefung prinzipiell nicht, und der Guard `english render` zieht daraus die Konsequenz: er rendert alle 4.261 Zustaende der 9 DOM-freien Labs durch den echten Uebersetzer und laesst kein Deutsch und kein uninterpoliertes `${...}` durch. Grund: `renderer i18n` fand nur `tr("…")` als ganzes Argument, also lief `tr(cond?"…":"…")` daran vorbei, und ein `tr(entry.note)` traegt ueberhaupt kein Literal. Gefunden wurden damit fuenf Stellen, drei davon aus v81 — beide Zweige von run-budget-ledgers Annahme-Callout, ein Tabellenkopf und zwei der vier Constraint-Regeln, die als `esc(check.rule)` ganz ohne `tr()` in den DOM gingen. `renderer i18n` liest jetzt zusaetzlich das ganze Argument, aber nur Literale in Wertposition (Argument selbst oder Zweig hinter `?`/`:`), nicht Vergleichsoperanden und nicht Literale verschachtelter Aufrufe; Template-Literal-Argumente bleiben ausgenommen, weil deren `${…}` einen Parser braeuchten.
- Ein `${...}` in einem doppelt gequoteten `tr("…")`-Argument wird nie interpoliert, weil nur Backticks interpolieren — es erscheint woertlich auf dem Schirm. Uebersetzte Prosa bleibt deshalb statisch, und zustandsabhaengige Zahlen gehoeren in eine Tabelle oder Ledgerzeile daneben, auf die die Prosa zeigt. Der Guard `english render` prueft genau das mit.
- A3 §3.3s *erster* Writeup-Punkt („Given your fixed scaling laws budget of 12 B200-hours, how did you decide which runs to query?") wird vom Lab `run-plan` gerechnet, und er ist keine Formalie: der Plan *ist* die Messung. Alle 108 einstellbaren Plaene kosten exakt 43.200 s (die geometrische Leiter wird darauf skaliert, Kosten = k · Sigma C_j / Durchsatz), und ihre Vorhersagen fuer den 48-Stunden-Lauf liegen 0,22 % bis 52,17 % daneben — 0,0002 % bis 15,60 % weggeworfener Compute fuer dasselbe Geld. Wahrheit ist der parametrische Fit aus Hoffmann et al. [2], A3s eigener Referenz: `L = E + A/N^alpha + B/D^beta`, woraus unter `D = C/(6N)` geschlossen `N_opt = [alpha·A/(beta·B·6^beta)]^(1/(alpha+beta)) · C^(beta/(alpha+beta))` folgt — der Exponent 0,451613 ist Hoffmanns berichtetes a = 0,46, also eine Herleitung und kein gefitteter Wert.
- Der zentrale Fehler eines Versuchsplans ist unsichtbar: Zentriert man das Groessenraster jedes Tiers auf einen Prior (hier Hoffmanns 20 Tokens je Parameter, `N = sqrt(C/120)`, Exponent exakt 0,5) und ist das Raster zu grob, gewinnt in jedem Tier derselbe Rasterindex. Jedes gemessene Minimum ist dann derselbe feste Faktor mal einen Prior proportional zu sqrt(C), und der Kleinste-Quadrate-Fit gibt zwangslaeufig 0,5 zurueck — mit perfekter Passgenauigkeit, ohne Streuung, ohne Residuenauffaelligkeit. `distinct === 1` und `|a − 0,5| < 1e-12` sind in allen 108 Zustaenden dieselbe Menge (63 Plaene; 41 davon bitgleich 0,5, der Rest innerhalb 3e-15, waehrend der naechste wirklich messende Plan 0,0164 entfernt liegt). Nach Rasterschritt: 27/27 bei 2,00, 24/27 bei 1,60, je 6/27 bei 1,25 und 1,10.
- Der Preis einer falschen Modellgroesse ist skalenfrei und deshalb die einzige Waehrung, in der A3 sinnvoll diskutiert werden kann: Am Optimum gilt `alpha·A·N^-alpha = beta·B·D^-beta`, also ist der reduzierbare Loss bei `N = f·N_opt` genau `(beta·f^-alpha + alpha·f^beta)/(alpha+beta)` mal so gross wie am Optimum, und weil er entlang der Frontier ein reines Potenzgesetz in C ist, kuerzt sich C vollstaendig heraus: `Verschwendung(f) = 1 − [(beta·f^-alpha + alpha·f^beta)/(alpha+beta)]^(−(alpha+beta)/(alpha·beta))`, unabhaengig von Budget, Ziel und Durchsatz. Daraus die Toleranz, die A3 wirklich verlangt: unter 1 % Verschwendung bleibt 0,8355× bis 1,1977×, unter 5 % 0,6665× bis 1,5053×. Die Faustregel „im Zweifel groesser" stimmt und bringt fast nichts (13,9178 % bei halb gegen 13,5679 % bei doppelt).
- Ein Randminimum gehoert in diesen Fit, und das ist gemessen statt geglaubt: `scaling-fit` schliesst Randminima aus, A3 §2.1 empfiehlt woertlich den niedrigsten Loss je Tier. Wirft man die markierten Tiers heraus, aendert sich in 11 der 108 Plaene ueberhaupt etwas und in 10 davon wird es schlechter; 18 weitere behalten weniger als zwei Tiers und lassen sich gar nicht mehr fitten. Grund: ein Randpunkt ist hier immer noch der dem wahren Optimum naechstgelegene Rasterpunkt — zu eng ist das Fenster, nicht falsch der Punkt. Die richtige Antwort auf ein Randminimum ist Fenster verbreitern, nicht Zeile loeschen.
- Der Prior ueberschaetzt das Optimum in 460 der 468 Tier-Zeilen und unterschaetzt es in den 8 kleinsten um hoechstens 1,59 % (die Kurven kreuzen bei C = 5,5e16). Deshalb faellt ein Minimum nur nach unten heraus: 87 Zeilen liegen am unteren Rand, null am oberen. Die Folge ist eine bewusst untestbare Verzweigung — die Obergrenze des Randtests ist auf diesen Daten inert, dieselbe Form von blindem Fleck wie v81s `Math.floor`/`Math.ceil` in `run-budget-ledger`. Der Guard zaehlt beide Seiten, damit die Verzweigung wissentlich ungetestet bleibt statt still.
- Die vier A3-Schritte sind eine Kette, und die Zahl, die A3 benotet, entsteht erst am Ende: `N_final` gegen das wahre Optimum. `run-plan` misst `N_pred` gegen die Wahrheit, `target-config` misst seine Ecken gegen `N_pred` — beide Fehler trafen sich in keiner Zeile. Das Lab `chain-carry` rechnet die Verkettung, und zwar durch Aufruf von `rpPlan` und `tcCandidates` selbst statt durch Nachbau. Die beiden Fehler sind Faktoren und multiplizieren sich (`f = f1 · f2`), waehrend die Verschwendung eine nichtlineare Funktion von `f` ist — die beiden gemeldeten Verschwendungen zu addieren ist deshalb die falsche Arithmetik und hat nicht einmal ein festes Vorzeichen: in 319 von 648 Kombinationen zieht das Raster das Ergebnis **unter** den Planfehler allein. Beim schlechtesten Plan faellt die Verschwendung von 15,6024 % (nur Plan) auf 15,2279 % (nach der naechstgelegenen Ecke), waehrend die Summe 15,6054 % behaupten wuerde.
- Welcher der beiden Schritte dominiert, kehrt sich um und ist deshalb keine Faustregel: beim besten Plan (Planfehler 0,0002 %) macht das Raster den ganzen Fehler (0,0191 % bis 0,2927 % je Ecke, also das 95- bis 1.460-Fache), beim schlechtesten (15,60 %) ist es ein Nebenposten — dort aber die Gelegenheit, knapp drei Prozentpunkte zurueckzuholen (naechstgelegene Ecke 15,2279 %, am weitesten entfernte 12,2680 %).
- Die einzige Rundungsregel, die in **keiner** der 648 Kombinationen schlechter ist als die naechstgelegene Ecke, liest vorher `run-plan`s eigene Diagnose: ist der Fit rasterfest (Exponent exakt 0,5, also Prior statt Messung), runde ab, sonst nimm die naechstgelegene Ecke. Sie gewinnt in 309 und verliert in 0; mittlere Verschwendung 2,2232 % gegen 2,7342 %. Beide pauschalen Regeln koennen das nicht: „immer abrunden" ist in 196 schlechter und haelt mit 25,8705 % den schlechtesten Einzelfall, „immer aufrunden" ist in 449 schlechter. Der Grund ist keine Statistik, sondern eine Herleitung: ein rasterfester Fit gibt den Prior zurueck, der Prior waechst mit Exponent 0,5 gegen die Wahrheit mit 0,451613, und oberhalb des Kreuzungspunkts ueberschaetzt er — in 378 von 378 rasterfesten Kombinationen liegt `N_pred` zu hoch (Faktoren 1,1629 bis 1,4536), waehrend die messenden Fits mit 78 von 270 beide Vorzeichen zeigen. Ehrlich dazu: die 378 fallen auf nur 3 verschiedene Vorhersagen zusammen, weil ein rasterfester Fit nicht mehr von den Daten abhaengt; das Lab druckt diese Zahl selbst.
- Zwei neue Guard-Klassen, beide vom Mutationstest erzwungen. Erstens: die **Karte** eines Labs hat keinen Uebersetzungsanker — ihre Felder werden ueber die Lab-ID gefunden, also darf eine Zahl in `observe` oder `transferAnswer` von der Rechnung wegdriften, ohne dass ein Guard anspringt (`renderer i18n` haelt nur Renderer-Strings). Zahlen beider Sprachkarten werden jetzt gegen die berechneten Werte gebunden. Zweitens: `renderer i18n` beweist nur, dass ein englischer Eintrag **existiert**, und `english render` nur, dass kein Deutsch uebrig ist — die **Zahlen im englischen Wert** pruefte nichts, also konnte ein uebersetzter Satz eine Zahl nennen, die die App nie rechnet. Jede Zahl eines deutschen Strings dieses Labs muss jetzt in seinem englischen Eintrag wieder auftauchen und umgekehrt (Dezimalkomma zu Dezimalpunkt; Tausendergruppierung waere nicht modelliert und wird deshalb ausdruecklich zurueckgewiesen). Beides ist ein repo-weiter offener Hebel: bisher gilt es nur fuer `chain-carry`.
- Die Voraussetzungskarten eines Assignments (`ASSIGNMENT_PREREQUISITE_GUIDES`, 18 Stueck) tragen seit v91 ein `concepts`-Feld und rendern die zugehoerigen Konzeptknoepfe in der Reihenfolge, in der die Karte ihre Ideen nennt. Ein Link wird nur gesetzt, wenn Karte und Konzeptseite ein Wort woertlich teilen - dieser Anker ist der Guard, nicht die blosse Existenz der ID. Begriffe ohne Anker in irgendeinem der 75 Konzepte (`Holdout`, `Confounder`, `Multiprocessing`) bleiben absichtlich unverlinkt und allein in der Kartenprosa erklaert. Jeder Knopf traegt ein Ortsschild aus `prerequisiteConceptHome`: `Lecture N`, wenn eine Lecture das Konzept als Kernkonzept fuehrt, sonst `Modul 00`, wenn der Prerequisite-Sprint es fuehrt, sonst `Selbststudium`. Das ist dieselbe Dreiteilung, die `assignmentSelfStudyConcepts` benutzt, damit keine Karte behaupten kann, eine Lecture lehre etwas, das der Pfad nie zeigt.
- Inline zweisprachige Felder (`{de:…,en:…}` direkt in der Datenstruktur statt im `ui`-Pack) haben ausser einer Wortzahlpruefung keinen Inhaltspruefer. Fuer die Voraussetzungskarten gilt deshalb ab v91 v84s Ziffernregel: jede Ziffernfolge **und** jede geschriebene Shape (`[B,T,D]`) der deutschen Fassung muss in der englischen wieder auftauchen. Ausgeschriebene Zahlen („zwei Bytes" gegen „two bytes") und Synonymtausch bleiben ausdruecklich ausserhalb des Modells - dafuer braeuchte es ein Woerterbuch, keinen Guard; das ist dieselbe bewusste Grenze wie bei der Tausendergruppierung.
- Eine Deutscherkennung mit Umlautklasse ist auf Texten, die deutsche Zeichen als Beispiel zitieren, unbrauchbar: die a1-Voraussetzungskarte fuehrt „ä" korrekt auch im Englischen, weil sie zeigt, dass ein Zeichen zwei UTF-8-Bytes kostet. Der Guard `assignment prerequisites` schneidet die Umlautklasse aus der geteilten `GERMAN_WORDS`-Regex heraus, prueft vorher, dass sie noch am Anfang steht, und belegt mit einem deutschen Kontrollrender, dass die verbleibenden Funktionswoerter ueberhaupt noch anschlagen.
- Eine Konzeptseite bietet kein Experiment an: `renderConceptDetail` enthaelt kein `data-open-lab` (im ganzen Markup gibt es nur vier Stellen: `labCard`, der Missionsblock, der Binder und der Selbststudium-Abschnitt). Der Selbststudium-Abschnitt musste sich seinen Uebungsknopf deshalb ueber die handgepflegte Tabelle `SELF_STUDY_LABS` selbst bauen. `LABS` traegt kein `concepts`-Feld - das ist die Datenluecke, die eine allgemeine Konzept-zu-Lab-Verknuepfung zuerst schliessen muss.
- Der Guard kann die ganze Seite headless ausfuehren: `index.html`s Skript ohne den abschliessenden `init()`-Aufruf in einer VM mit einem kleinen DOM-Stub (`getElementById` mit `value`, `innerHTML`, `hidden`, `checked` und einem aus `innerHTML` abgeleiteten `options`-Getter, dazu `localStorage`, `matchMedia`, `MutationObserver`, `TextEncoder`). Danach sind `labMarkup(id)` und `initLab(id)` genau die Funktionen, die der Browser aufruft, und 50 der 58 Labs lassen sich ohne jede Aenderung an der App durchfahren. Das ist die Alternative zum `xRead(values)`-Umbau aus v80: dieser bleibt fuer die 13 Labs mit den scharfen Kopplungseigenschaften, der Stub liefert die Breite. Die acht Labs ohne berechnete Buehne (sieben reine Kurzcheck-Labs plus `policy-loss-tracer`, dessen Buehnen-div bewusst keine id traegt) stehen als benannte Ausnahmeliste im Guard.
- Welche Bedienelemente ein Lab hat, steht in seinem eigenen `initLab`-Zweig, nicht in der Form seines Markups. Die `<select>` eines objektiven Kurzchecks sind ebenfalls Bedienelemente, duerfen die Buehne aber nicht bewegen - alle fuenf von `scaling-fit` sind Antwortfelder. Und ein Lab kann Zustand ausserhalb seiner Regler halten: `dedup-pipeline` laeuft ueber sieben Schritte per Weiter-Knopf, und seine Schwelle veraendert das Bild erst ab Schritt fuenf. Ein Sweep, der nur die Regler durchfaehrt, haelt sie faelschlich fuer tot.
- "undefined" ist im englischen Render kein verbotenes Wort: die App uebersetzt "nicht definiert" genau so, und `decode-sampling` druckt es korrekt, wenn Top-p kein Token uebrig laesst. Der Defekt ist ein *zusaetzliches* - die englische Ausgabe darf das Wort hoechstens so oft tragen, wie die deutsche "nicht definiert" sagt, und die deutsche nie. Dieselbe Form wie v80s NaN-Trennung.
- Eine Begriffserklaerung braucht ein Beispiel, das das Muster zeigt, nicht nur den Sonderfall. Die Hexadezimal-Erklaerung nannte den Stellenwert abstrakt ("das Sechzehnfache der Stelle rechts daneben") und zeigte ein zweistelliges Beispiel; die Potenzen von 16 wurden dadurch nie sichtbar, und ein Leser musste nachfragen, ob 963 hex wirklich 9*16^2 + 6*16 + 3 ist. Jetzt stehen 16^0 = 1, 16^1 = 16 und 16^2 = 256 ausgeschrieben und ein dreistelliges Beispiel daneben.
- A5 enthaelt **zwei** Loader, und sie sind nicht dasselbe. Der RLVR-Teil (§5, `tokenize_prompt_and_output`) verlangt ausdruecklich eine `response_mask`. Der SFT-Teil im Supplement (§4.2.1, `get_packed_sft_dataset`) verlangt das Gegenteil: alle Dokumente zu einem Tokenstrom verketten, mit dem Endetoken trennen, aufeinanderfolgende Bloecke der Laenge m schneiden, den unvollstaendigen Rest wegwerfen - `__getitem__` gibt genau `input_ids` und `labels` zurueck, ein Maskenfeld ist nicht vorgesehen, und der Trainingscode ist `F.cross_entropy` ueber alles. Eine Antwortmaske ist in dieser Schnittstelle nicht implementierbar, ohne genau das zu aendern, was `test_packed_sft_dataset` prueft; die Prompt-Antwort-Grenze traegt im Strom auch kein eigenes Zeichen, weil "### Response:" gewoehnlicher Text ist und das Endetoken Dokumente trennt statt Prompt von Antwort.
- Was das kostet, ist eine Eigenschaft des Korpus und nicht des Verfahrens: im Beispiel der Konzeptseite (500 Prompt-, 100 Antworttokens) entfallen 84,0442 % der Zielpositionen auf Template und Prompt (Verhaeltnis 5,2673 zu 1), bei UltraChat-Laengen 41,1207 %. Die Templategroesse bewegt den Anteil um hoechstens 4,0582 Punkte - man muss also nicht wissen, wie viele Tokens der eigene Tokenizer fuer das Alpaca-Template ausgibt, um die Groessenordnung zu kennen.
- `__len__` eines gepackten Datasets ist `⌊(n − 1)/m⌋`, nicht `⌊n/m⌋`, weil die Labels eines Blocks ein Token weiter reichen als seine Eingaben. Die beiden Regeln unterscheiden sich **genau dann, wenn m die Zahl n teilt** - und das ist der Grund, warum dieser Fehler nicht auffaellt: das Beispiel des Handouts selbst (token_ids [0 … 10], seq_length 4) gibt unter beiden Regeln zwei Bloecke zurueck, ebenso alle neun Korpus-/Sequenzlaengen-Kombinationen des Labs. Erst ein auf ein Vielfaches von m gekuerzter Strom trennt sie, dann alle neun. Ein gruener Test auf beliebigen Daten sagt darueber nichts.
- Beim Packen ohne blockdiagonale Maske faellt jede Zielposition in genau eine von drei disjunkten Klassen: fremdes Dokument im Kontext, ohne den eigenen Dokumentanfang, oder das eigene Dokument von vorn und allein. Die dritte existiert nur in Bloecken, deren Grenze auf einen Dokumentanfang faellt, und bleibt deshalb klein (hoechstens 12,5000 % im Acht-Dokumente-Korpus). Die ersten beiden tauschen gegeneinander: bei m = 64 sind es 4,9167 % / 92,4167 %, bei m = 512 dann 48,1771 % / 40,7118 %. Es gibt keine Sequenzlaenge, die beide klein macht - das entscheidet die Summe der vorangehenden Dokumentlaengen, nicht m.
- `english numerals` (v85) sieht nur Strings, die durch `tr()` laufen. Die **Inhaltspakete** - Labkarten, Konzeptbegriffe, Formelantworten, Assignmentfelder - pruefte auf Zahlen nichts, obwohl genau dort die Zahlen stehen, auf denen eine Behauptung ruht. `content numerals` (v94) schliesst das: Ziffernfolgen aller uebersetzten Inhaltsfelder, nachdem Trenner **zwischen Ziffern** entfernt sind (3.000 gegen 3,000, 0,5 gegen 0.5), verglichen als **Mengen** statt Multimengen, weil eine Wiederholung in der Uebersetzung kein Fehler ist, und nur Folgen ab zwei Ziffern, weil eine einzelne Ziffer routinemaessig in einer Sprache ausgeschrieben wird ("auf 0" gegen "zero out") und ein Woerterbuch kein Guard ist. So gemessen fand er acht echte Divergenzen im Bestand.
- `content numerals` (v94) vergleicht Ziffernfolgen **je Feld als Menge**, und ein Feld ist gross: `concepts.X.terms` haelt acht Begriffspaare. Eine im fuenften Paar geloeschte Zahl bleibt deshalb in der Menge, solange irgendein anderes Paar dieselben Ziffern nennt - genau so blieb im Ring-All-Reduce-Begriff der Zwischenschritt `2 · 3 · 25` nur deutsch stehen, weil ein Nachbarbegriff 25-MB-Buckets erwaehnt. Ein Guard, der Uebersetzungen vergleicht, muss die **Blaetter parallel** laufen, nicht die Felder.
- Die zweite Luecke derselben Familie ist Arithmetik ohne zweistellige Zahl. `english numerals` und `content numerals` lassen einstellige Folgen bewusst weg (ein einzelnes „0" wird in einer Sprache ausgeschrieben), also sind `A = 1 - 0,125 = +0,875` und `A = +0.875` fuer beide identisch - der englische Leser bekommt das Ergebnis einer Subtraktion, die die App ihm nie zeigt. Deshalb zaehlt `worked steps` (v96) **Schritte statt Zahlen**.
- Das Modell dafuer muss sprachunabhaengig sein, und ein Zeichenfenster um das Gleichheitszeichen ist es nicht: der erste Entwurf meldete 17 Treffer, von denen 10 nur daran lagen, dass deutsche Woerter laenger sind als englische (`C = Durchsatz · 172800` gegen `C = throughput · 172800`). Die Regel, die haelt: den Text in maximale Laeufe **rein mathematischer Zeichen** schneiden und einen Lauf je Relationszeichen zaehlen, wenn er auch eine Ziffer traegt. Ein Buchstabe beendet den Lauf - damit sind beide Saetze null Schritte und `= 1 - 0.125 = +0.875` sind zwei, in jeder Sprache. Null Fehlalarme ueber 6.845 Blattpaare.
- So gemessen fanden sich elf Stellen im Bestand, zehn davon auf der **englischen** Standardseite: der Ring-All-Reduce-Zwischenschritt, die GRPO-Subtraktion, `σ_G = 0` zu „reward variance is zero" verkuerzt (und dabei Standardabweichung zu Varianz verschoben), `rms(x) =` weggelassen, die Symbolbindungen `L = 12`/`L = 96`, `τ = 0,8`, `R = 1`, `p(w|h)=0` in einer Formelantwort, `J=2/6` in einer Labantwort, und eine kontaminationsbezogene 10. Die elfte lief andersherum: die **deutsche** RoPE-Erklaerung schrieb „vom ersten Paar (1,0)", was auf Deutsch wie eine Dezimalzahl aussieht und `k = 1` gar nicht nannte - dort ist das Englische das vollstaendigere.
- Ein Guard kann die Loeschung seiner eigenen Zusicherung nicht fangen; das gehoert gemessen statt behauptet. Mit abgeschaltetem Schrittvergleich faengt die Ziffernhaelfte den Ring-All-Reduce-Fall weiterhin (die beiden Haelften ueberlappen dort), die GRPO-Subtraktion dagegen nicht mehr - einstellige Arithmetik ist genau der Teil, den nur der Schrittvergleich sieht. Die Untergrenze `wsWorked < 300` ist ebenso nachweislich tragend: ein auf `[]` geleerter Feldwalk laeuft ohne sie gruen durch.
- Der juengste Commit einer Kette ist nicht zwangslaeufig ihr Kopf. `8303fab` war die Vereinigung der beiden parallelen v94-Ketten, `649c409` wurde daneben auf nur einem der beiden Elternteile gebaut und ist **kein Nachfahre des Merges**. Wer nur nach dem neuesten Datum greift, verliert alles aus dem anderen Zweig - hier den Guard `lab render sweep` und den von ihm gefundenen Absturz `returnfixedNum` im Lab `resources`, der bis heute auf `origin/main` steht. Die Pruefung ist `git merge-base --is-ancestor <merge> <kandidat>`, nicht das Commitdatum; die billige Gegenprobe ist, einen Guard-Block zu greppen, den [[cs336-audit-status]] als vorhanden fuehrt.
- Deutsche Dezimalzahlen lassen sich nicht mechanisch aus englischen Punkten herstellen, und das ist keine Implementierungsschwaeche: das Komma ist im Deutschen Dezimaltrenner **und** Listentrenner. `b=[0.5,1,−2]` wird naiv zu `[0,5,1,−2]` und ist damit unlesbar; nimmt man Klammerspannen aus, entstehen halb konvertierte Zeilen (`0.5·2.924+(−1)·(−0,538)`); ein Alles-oder-nichts je String scheitert an einer Klammerheuristik, die `P(keep) = 0.001953125` fuer eine Liste haelt; ein Veto auf jeden uebrigen Punkt scheitert an `≈1.503.` am Satzende, das die Regex nicht sieht. Vier Anlaeufe, vier gemessene Gruende, alle verworfen - ein halber Sweep schreibt neue Widersprueche zwischen einer Formelkarte und dem Lab, das dieselben Zahlen zitiert.
- Die Schaerfe dieses Befundes bleibt trotzdem: `1.368` und `1.920` stehen in derselben Formelansicht und sehen gleich aus - das erste ist e⁻¹+1, das zweite 1920 Parameter. Sicher konvertierbar ist nur, was gar keine Liste enthaelt; die 21 Kurzcheck-Auswahlbeschriftungen waren so ein Fall und laufen jetzt durch `fixedNum`, mit dem verglichenen Wert unveraendert im `value`-Attribut.
- Der kleinstmoegliche Trainingsloss einer Paarungsregel ist die empirische bedingte Entropie des Targets bei gegebenem Kontext; ein groesseres Modell kann sie nicht unterbieten. Daraus folgt die Aussage, auf der das Lab `target-shift` steht: **ohne Verschiebung ist das Target eine Kopie des Kontexts, die Abbildung also eine Funktion, und der Loss exakt null** - in jedem Text und bei jeder Modellgroesse. Ein Trainingsverlauf, der sauber gegen null faellt, ist deshalb kein Beleg fuer ein Sprachmodell, sondern der Fingerabdruck genau dieses Fehlers; greedy erzeugt dieselbe Regel dasselbe Token endlos (Wiederholungsquote 100 %).
- Welche der falschen Paarungsregeln sich am Loss am besten versteckt, ist **keine Eigenschaft der Regel, sondern des Textes**. Im Text mit Doppelungen liegt die um zwei verschobene 0,001330 neben der korrekten, in den beiden anderen die Rueckwaertsverschiebung (0,026138 und 0,101429). Nur eines gilt ueberall: die nicht verschobene Regel ist die entfernteste von der korrekten und trotzdem die mit dem besten Loss. Der erste Entwurf des Kurzchecks behauptete das Gegenteil und wurde von der Messung widerlegt.
- A1s `get_batch` gibt `x[i:i+m]` und `x[i+1:i+m+1]` zurueck, das Target reicht also bis `x[i+m]` und es gilt `i + m <= n - 1`. Die naive Grenze `i <= n - m` laesst **genau einen** Startindex mehr durch, immer genau einen - deshalb sinkt die Trefferwahrscheinlichkeit mit 1/(n - m + 1) und der Fehler wird **seltener, je groesser der Datensatz ist**: bei m = 256 verfehlen 1.000 gezogene Batches ihn mit 26,1013 % (n = 1.000), 90,2468 % (n = 10.000) und 99,0024 % (n = 100.000).
- A4 prueft die drei PII-Masker gegen den **maskierten String**, nicht gegen ein Urteil „gefunden ja/nein". Daraus folgt, dass die **Spanne** die Groesse ist und nicht der Fund: `\S+@\S+` findet alle drei Adressen des Korpus und besteht keinen einzigen Test, weil es das folgende Satzzeichen mitnimmt - Precision und Recall 33,3333 % gegen 100,0000 %, und dieselbe Adresse steht gleichzeitig unter „falsch maskiert" und unter „uebersehen".
- Die Bereichspruefung 0-255 hebt die IP-Precision von 66,6667 % auf 80,0000 % bei unveraendertem Recall und kann den zweiten Fehlalarm **grundsaetzlich nicht** entfernen: `1.2.3.4` ist eine syntaktisch voellig gueltige IP-Adresse, dass sie eine Versionsnummer bezeichnet, entscheidet der Kontext und kein Muster. Nur `999.999.999.999` ist als Zeichenfolge ueberhaupt ausschliessbar.
- Maskieren laesst den Korpus **wachsen** (+41 Zeichen, 7,7505 % bei der engen Einstellung), weil der Platzhalter laenger ist als fast jeder Treffer. Und weniger maskieren heisst nicht schonender maskieren: die lockere Einstellung maskiert 10 statt 12 Instanzen und zerstoert dabei 34 statt 19 Zeichen legitimen Text. Die Anzahl gehoert vor das Ersetzen - im maskierten Text findet dasselbe Muster 0 statt 12 Treffer. Die Reihenfolge der drei Masker aendert dagegen nichts (gemessen ueber alle sechs Reihenfolgen), weil kein Platzhalter von einem anderen Muster getroffen wird.
- Die Prosa einer Labkarte zitiert Zahlen **gerundet**, die Buehne druckt sie mit voller Stellenzahl - und wer nach der zitierten Zeichenfolge sucht, findet sie nicht. Genau diese Klasse fand `lab prose anchors` (v99) im Bestand dreimal: `advantage-normalizers` sagte „bei MaxRL 6,999944 an derselben Stelle", der Ledger druckt 6,9999; `run-plan` sagte „der Fit landet bei 0,4519", die Zeile druckt 0,451874; und das eigene v97-Lab zitierte den Abstand 0,001330, den keine Zeile zeigte - dort war die Reparatur, die Zahl **auf den Schirm zu bringen** (eine Abstandsspalte), nicht sie aus der Prosa zu streichen.
- Der Guard prueft je Lab jede Ziffernfolge ab drei Stellen aus `desc`, `mental`, `observe`, `misconception` und `transferAnswer` gegen die Vereinigung aller Zustaende, die das Lab erreichen kann. Zweistellige Folgen bleiben bewusst draussen („12 Schichten" ist Prosa und keine Behauptung, die an einer gerechneten Zahl haengt), sonst ertraenken Fehlalarme den Guard. Guenstig wird das dadurch, dass zuerst die Zustaende des Sweeps zaehlen und nur ein Lab mit offener Zahl eine breitere Suche bezahlt - gemessen 14 von 53 Labs, 5.211 zusaetzliche Renders, +8 s.
- Acht Zahlen sind namentlich als **Referenz statt Schirmwert** eingetragen, jede mit Grund: eine Wurzel, auf die ein Plateau zeigt (`checkpoint-segments` √32 ≈ 5,66), eine Differenz zweier im selben Satz zitierter Werte (`winrate-lc` 279 − 61 = 218), eine im Argument gebildete Summe (`run-budget-ledger` 24.000 s), zwei Extrema ueber alle 378 Kombinationen, die kein einzelner Zustand zeigt (`chain-carry`), ein Fakt ueber Bytes (`bpe` 256), eine im Antworttext selbst eingesetzte Rechnung (`decay-horizon` 58,3333 %) und ein ausdrueckliches Gegenteil-Beispiel (`position-signal` 8192). Die Liste wird in **beide Richtungen** geprueft: ein Eintrag, dessen Zahl doch auf dem Schirm auftaucht, und ein Eintrag, dessen Zahl die Karte gar nicht mehr druckt, lassen den Guard fallen.
- Der **Grundlagenpfad (Modul 00)** ist die einzige geordnete Antwort der App auf „wie baue ich die Voraussetzungen schnell auf", und damit die Stelle, an der eine fehlende Uebung am teuersten ist. Bis v100 boten neun seiner zehn Stationen ein Experiment und `logs` (Log-Sum-Exp, numerische Stabilitaet) nicht - obwohl die App `logs` selbst als entscheidendes Konzept von `a1:softmax`, `a1:cross_entropy` und `a5:get_response_log_probs` fuehrt. Genau dort endete Schritt 2 der eigenen Fuenf-Schritte-Methode im Lesen.
- Ein fehlendes Experiment heisst nicht zwingend fehlendes Lab. `loss-and-clip` rechnete die zwei Fehlerarten der `logs`-Seite laengst durch (exp laeuft ueber x ~ 88,7 nach unendlich, Zaehler und Nenner unendlich, Quotient NaN; ohne Kuerzen von log und exp wird die Zielwahrscheinlichkeit exakt null) - es lag nur im Modul `training` und `logs` im Modul `foundations`, also sahen sich beide nie. **Vor einem neuen Lab lohnt die Frage, ob eine Modulgrenze die Ursache ist.** Repariert wird das nicht per Ausnahme, sondern indem der Themenblock seine eigenen Probleme vollstaendig nennt (`logs` zu `a1:optimization`), denn dann traegt die Ko-Lokations-Pruefung von `concept experiments` die Paarung von selbst.
- Eine Gegenrichtung gehoert nur in den Guard, wenn sie sich zum Feuern bringen laesst. „`logs` muss auf dem Pfad bleiben" war in keiner Konstruktion ausloesbar: Station streichen bricht zuerst `problem concepts`, sie auf eine Lecture verschieben bricht zuerst den Modul-Guard, weil das `module`-Feld eines Konzepts seine Heimat festnagelt. Die Pruefung wurde entfernt und **der gemessene Grund in den Kommentar geschrieben**, statt als Dekoration stehenzubleiben.
- 30 von 119 Themenblock/Konzept-Paaren nennen ein entscheidendes Konzept ihrer eigenen Probleme nicht in der Blockliste. Das ist **kein Loch im Lernweg**: `problemVerifyMarkup` druckt die entscheidenden Konzepte direkt neben jedem Problem. Geprueft, bevor es als Befund berichtet wurde - eine Kennzahl allein haette hier eine Sammelaenderung ohne belegten Nutzen ausgeloest. `MODULES[].minutes` ist aus demselben Grund unangetastet geblieben: totes Feld, wird nirgends gerendert.

- A1 §3.3.1 schreibt fuer Linear `σ² = 2/(d_in+d_out)` mit Grenzen ±3σ, fuer das Embedding `std=1` mit Grenzen ±3 und fuer RMSNorm den Gain eins. **A1 §3.3.2 laesst den Testadapter die vorgegebenen Gewichte in dein Modul laden** - `pytest -k test_linear` prueft damit den Forward-Pass und ist gegen jede Initialisierung blind. Die Konzeptseite behauptete bis v101 das Gegenteil („Ein Test prueft die verwendeten Argumente, die Grenzen und den Modultyp").
- Das **Abschneiden bei ±3σ senkt die realisierte Streuung um exakt 1,342161 %** (Faktor √μ₂ mit μ₂ = 1 − 2kφ(k)/(2Φ(k)−1)), und zwar systematisch und unabhaengig von der Tabellengroesse. Die Stichprobenstreuung faellt dagegen mit 1/√n (0,132067 % bei 262.144 Gewichten, 62,77-mal kleiner als der Bias bei zehn Millionen). „Abschneiden" und „endliche Stichprobe" sind deshalb **zwei verschiedene Effekte**, und eine Toleranz unter der ersten Zahl wird nie zuverlaessig.
- **Die Variante mit den Grenzen ±3 statt ±3σ besteht einen Varianztest besser als die korrekte Implementierung** - exakt 0,0000 % gegen −1,3422 % -, weil sie genau das vorgeschriebene Abschneiden weglaesst. Kein Varianztest faengt sie bei irgendeiner Toleranz; sichtbar ist sie allein am Grenzentest (707,7 von 262.144 Gewichten ausserhalb bei der Q/K/V/O-Projektion). Daraus die Lehre: **eine Initialisierungsregel besteht aus zwei Angaben, und jeder der beiden billigen Tests sieht nur eine.**
- Brauchbares Toleranzfenster fuer einen selbstgeschriebenen Varianztest: **1,7384 % bis 22,0273 %**. Darunter faellt die korrekte Implementierung durch (bei vier von fuenf Tabellen zuverlaessig), darueber beginnt der erste Fehler zu rutschen - derselbe PyTorch-Standard, der auf einer anderen Tabelle 84,9831 % danebenliegt. **Welche Tabelle man prueft, entscheidet mit, ob eine Toleranz den Fehler faengt.**
- Die A1-Regel ist **symmetrisch in d_in und d_out, ihre Wirkung nicht**: derselbe Ausdruck gibt SwiGLU W1 und W2 dasselbe σ, aber der Vorwaertsfaktor d_in·σ² ist 0,5517 gegen 1,4483. Er ist **genau dann eins, wenn die Tabelle quadratisch ist** (ueber 65.536 Rasterpaare in beide Richtungen belegt) - die Regel erhaelt Varianz also nur bei den Q/K/V/O-Projektionen, nicht beim LM-Head (0,0974).
- Die vergessene Wurzel (`std=σ²` statt `σ`) ist um **exakt σ** daneben, der Fehler waechst also mit der Tabellenbreite (22,6-fach bei 512×512, 72,5-fach beim LM-Head) - und ist **auf dem Embedding unsichtbar**, weil 1²=1. Umgekehrt aendert die Breitenregel-fuer-alles auf allen vier Linear-Tabellen nichts. Ein Test, der nur einen Linear Layer prueft, kann den zweiten Fehler grundsaetzlich nicht finden.
- Eine Guard-Zusicherung kann **falsch sein, statt der Code**: „der Varianztest verwirft nie eine Variante, die hier mit der korrekten identisch ist" feuerte, weil er bei Toleranz 1 % auch die korrekte verwirft. Die Reparatur war die Definition, nicht das Wegschreiben: ein Treffer zaehlt nur, wenn dieselbe Toleranz die korrekte Implementierung durchlaesst. Ebenso war die erste Fassung der oberen Fenstergrenze widerlegbar - sie ist die Stelle, an der **der erste** Fehler zu rutschen beginnt, nicht der letzte.
- Der A5-Streuungsvertrag trennt dauerhaft **zwei Unsicherheiten**, weil A5 an drei benoteten Stellen (grpo_experiments_standard_on_policy 10 P., grpo_learning_rate 3 P., grpo_prompt_ablation 3 P.) ein Urteil ueber Streuung verlangt und alle drei `benchmark-validity` als entscheidendes Konzept fuehren. Der **Stichprobenfehler** `SE_eval = √(p(1−p)/n_val)` gilt dem Score *eines* Laufs und faellt nur mit der Zahl der Testfaelle; der **Standardfehler ueber Seeds** `SE_seed = σ/√n` gilt dem *Verfahren* und faellt nur mit der Zahl der Laeufe. Bei A5s eigenen Werten (n_val = 1.024, Zielwert 25 %, vier Seeds, σ = 3 Prozentpunkte) sind sie mit **1,353165 gegen 1,500000 Prozentpunkten** fast gleich gross - keine ist die Nebensache der anderen -, und die berichtete Zahl traegt **2,020162**, womit ein Intervall aus `SE_eval` allein **49,2917 % zu eng** ist.
- Weil A5 §4.3 alle Seeds auf **derselben** Validierungsmenge auswertet, ist ihr Stichprobenfehler in jedem Lauf derselbe und **mittelt sich beim Mitteln ueber Seeds nicht weg**: der Gesamtfehler `√(σ²/n + SE_eval²)` faellt streng, erreicht aber **nie** die Bodenplatte 1,353165 Prozentpunkte, egal wie viele Seeds gekauft werden. Nur eine je Seed frisch gezogene Menge (die A5 nicht freigibt) nimmt diesen Boden weg. Beide Quellen sind gleich gross bei **σ = SE_eval·√n**, an A5s vier Seeds also bei **2,706329 Prozentpunkten**.
- Die Seedzahl ist bei A5 eine **Budgetentscheidung und keine Vorschrift**: grpo_learning_rate sagt woertlich „Based on the amount of variance you observed in the previous part, you should decide how many random seeds you want to use". Der Preis eines Laufs wird aus A5s eigener Budgetzeile **abgeleitet und nie geraten** - zwei B200-Stunden fuer vier Seeds, also hoechstens **0,500000 Stunden je Lauf**. Die vier B200-Stunden des Sweeps kaufen damit **acht Laeufe**, bei drei Lernraten **zwei Seeds je Arm**, und der kleinste belegbare Abstand ist `δ_min = 1,96·σ·√(2/n)` = **5,880000 Prozentpunkte**. Zwei Prozentpunkte aufzuloesen verlangt **18 Seeds je Arm, 54 Laeufe, 27 B200-Stunden - das 6,7500-Fache des Budgets**. Weil `n` mit 1/δ² waechst, vervierfacht jede Halbierung des gewuenschten Abstands die GPU-Stunden. Die belegbare Antwort ist deshalb oft keine Rangfolge, sondern der Satz, ab welchem Abstand eine Rangfolge belegt waere.

- Ein Lab kann als **Quiz ohne rechnende Flaeche** existieren, und der Guard schreibt das selbst hin: `LR_NO_STAGE` in `check-i18n.mjs` fuehrt sie namentlich. Die Liste ist deshalb ein Suchraum, keine Ausnahme — die Frage ist nur, **welches** dieser Labs Punkte traegt und ob ein *anderes* Lab dasselbe Konzept schon rechnet. Bei `scaling-transfer` (50 Punkte) tun `target-config` und `run-budget-ledger` das; bei `kernel-contracts` (20 Punkte, a2:flash_forward und a2:flash_backward) tat es niemand. Nach v103 stehen noch sechs auf der Liste, zusammen rund 38 Punkte: `pytorch-debugger` (16,5), `distributed-runtime` (10), `transformer-ledger` (8), `rlvr-system-transfer` (2,5), `policy-loss-tracer` (1), `moe-routing` (0).
- **`rowsum(dS) = 0` ist die Standard-Selbstpruefung fuer FlashAttention-Backward und faengt genau die Haelfte der Fehler.** Sie folgt allein aus softmax(x+c)=softmax(x), die Jacobi-Matrix der Softmax hat also Zeilensumme null: Σ_j dS_ij = dO_i·O_i − D_row_i = 0. In dieser Herleitung kommt **kein Skalenfaktor** vor. Ein Backward, das 1/√d in dQ=dS·K/√d und dK=dSᵀ·Q/√d vergisst oder zweimal anwendet, laesst dS **bitgenau unveraendert** und besteht die Invariante bei jeder Toleranz — gehalten ueber sechs Toleranzen von 1e−14 bis 1e−4 in beide Richtungen. Gefangen werden nur Fehler, die die *Form* von dS aendern (D-Term vergessen; rowsum(dO⊙dO) statt rowsum(O⊙dO)).
- Weil ein vergessener Skalenfaktor ein **einheitlicher** Faktor ist, ist auch eine **Richtungspruefung blind**: der Kosinus zu dQ_ref ist exakt 1,000000000000. Das Laengenverhaeltnis ist exakt **√d beziehungsweise 1/√d** (quadratisch, nichtquadratisch und kausal maskiert gleichermassen) — bei A2s Head-Dimension 64 also **Faktor 8**. Und **dV = Pᵀ·dO benutzt dS gar nicht**: der dV-Fehler ist bei allen fuenf Varianten exakt null, eine Pruefung ab dV findet keinen einzigen dS-Fehler. Nur ein **Betragsvergleich mit einer Referenz** faengt die Skalenfamilie. Merksatz: eine notwendige Bedingung als Gate zu verkaufen ist teurer als gar keine Pruefung, weil sie Vertrauen erzeugt.
- **Zentrale finite Differenzen von L = Σ(O⊙dO) sind der unabhaengige Rechenweg fuer jeden Attention-Backward** (Uebereinstimmung besser als 1e−7 auf dQ, dK und dV bei Schrittweite 1e−6). Das ist der Gegenweg zur geschlossenen Form, so wie Simpson zu v101 und die Binomialaufzaehlung zu v102.
- `sliceDeclaration` in `check-i18n.mjs` **kann keine Markup-Funktion schneiden**: verschachtelte Template-Literale bringen die Anfuehrungszeichen-Logik aus dem Tritt, das Ergebnis ist ein `SyntaxError: Unexpected token '<'`. Reine Rechenfunktionen lassen sich schneiden und ausfuehren; eine Stage-Funktion wird stattdessen **statisch** geprueft — jede Zelle an den Ausdruck gebunden, den sie interpoliert. Das faengt vertauschte Ledger-Zellen, ohne die Funktion auszufuehren.
- Eine Formliste, an der eine Achsenverwechslung geprueft werden soll, braucht ein Paar mit **verschieden vielen Tiles je Achse**. Auf einem quadratischen Grid lesen sich `[rowTiles,D]` und `[colTiles,D]` gleich, und die Mutation entkommt — das war in v103 einer von vier Render-Escapes derselben Art.

- **Eine gemessene Collective-Zeit traegt zwei Bandbreiten, und sie stuetzen entgegengesetzte Saetze.** `algbw = S/T` sagt, wie schnell der eigene Tensor fertig wird; `busbw = algbw · 2(d−1)/d` rechnet das Volumen zurueck, das ein Rank im Ring wirklich sendet, und ist die einzige der beiden, die zwei Rankzahlen vergleichbar macht (es ist genau die Konvention von nccl-tests). Bei 1 GiB und 450 GB/s Egress faellt algbw von d=2 auf d=6 um 40,4967 %, busbw um 0,8278 % — wer algbw ueber d plottet, schreibt einen Satz ueber die Verbindung hin, der in Wahrheit ueber den Algorithmus spricht. **Aber die flache Lesart gilt nur bandbreitengebunden:** bei 1 MiB sind 81,1019 % der Zeit Latenz, und dann faellt busbw ebenfalls (61,8617 %). Die Grenze ist **S\* = α·d·β**, und der Ringfaktor 2(d−1) kuerzt sich darin vollstaendig heraus — wo die Grenze liegt, haengt also gar nicht am Ringalgorithmus. A2s eigene Groessenleiter 1/10/100/1024 MiB klammert diese Grenze.
- **`torch.cuda.synchronize()` fehlt auch bei `async_op=False`, und der Fehler ist genau dort unsichtbar, wo man ihn suchen wuerde.** Ohne ihn misst der Timer die Enqueue-Zeit, also in jeder Zelle dieselbe Konstante; die abgeleitete Bandbreite waechst dann exakt linear mit S. Die **kleinste** Zeile liest dabei 209,7152 statt 85,0415 GB/s — Faktor 2,4660, und immer noch unter der Bandbreite der Verbindung, besteht also jede Plausibilitaetspruefung. Erst die groesste Zeile liest das 477,2186-fache der Verbindung. Wer nur eine kleine Groesse misst, sieht nichts. Nicht die Zelle verraet den Fehler, sondern die **Form** der Tabelle.
- **Die beiden DDP-Verbesserungen des A2-Handouts sind sehr verschieden viel wert, und die wirksame aendert kein einziges Byte.** Auf xl, 1 Node x 2 GPUs (291 Gradiententensoren, 3.406.809.600 Parameter, 13.627.238.400 Byte FP32-Gradienten, Backward 69,7715 ms bei 4·10^14 FLOP/s): naive_ddp legt 32,2372 % des Schritts frei. Das flache All-Reduce (§5.3.1) nimmt davon **8,7368 %** und ist exakt die Latenz der 290 entfernten Aufrufe. Der Overlap (§5.3.2) nimmt **99,2843 %**. Was uebrig bleibt, ist **kein Rest, sondern ein Collective**: 0,2376 ms, bitgenau das All-Reduce des Embedding-Gradienten, den der Backward Pass zuletzt fertigstellt.
- **Ein DDP-Zeitplan hat zwei Untergrenzen, und welche bindet, sagt, welche Reparatur ueberhaupt etwas bringt.** `freiliegend = max(0, T_comm + Leerlauf − T_bwd)` exakt; daraus die Kapazitaetsgrenze `T_comm − T_bwd` (die Leitung kann hoechstens die Dauer des Backward Pass verdecken) und die Schwanzgrenze (das letzte Collective kann nicht vor seinem Gradienten starten). Im Node bindet die zweite (0,2376 ms), und keine kleinere Bucketgroesse aendert daran noch etwas. Zwischen Nodes bindet die erste (492,7781 von 493,3024 ms), der Overlap bringt dort nur 12,3095 %, und erst dort existiert das Bucket-Optimum ueberhaupt — bei 250 MiB, und es ist einstellig Prozent wert. PyTorchs `bucket_cap_mb=25` gruppiert im xl-Modell **nichts ausser den 65 RMSNorm-Gains**, weil schon die kleinste Gewichtsmatrix 25 MiB gross ist; die Bucketzahl ist ueber den ganzen Bereich von einem Gain bis zur kleinsten Matrix konstant 226.
- Ein Guard, der ein *Feld* der App nie liest, prueft es nicht — auch wenn er dieselbe Groesse selbst nachrechnet. In v105 liessen sich `lastCost` und `lastBytes` auf den **ersten** Bucket umschreiben, ohne dass etwas anschlug: im Zeitplan je Tensor sind lm_head und Embedding beide V·D gross und damit gleich teuer. Erst der Vergleich **jedes zurueckgegebenen Feldes** gegen die eigene Zeitleiste, ueber **alle** Zeitplaene, faengt das. Dieselbe Familie: ein deklarierter Parameter, der an nichts gebunden ist — „25 MiB (PyTorchs Default)" konnte 250 MiB rechnen, bis das **Label gegen seinen eigenen Wert** geprueft wurde.
- Der Guard `panel i18n` in `check-i18n.mjs` fand Panels nur ueber `if(id==="x") return \``, also **nur inline gebaute**. Zwei Labs bauen ihr Panel in einer benannten Funktion (`pytorch-debugger`, `distributed-runtime`) und waren damit gar nicht geprueft — ihre statischen deutschen Beschriftungen erreichten einen englischen Leser ungeprueft. Seit v105 werden auch `return xMarkup();` aufgeloest (55 -> 57 Panels, 995 -> 1017 Textknoten), und die Erweiterung fand sofort einen untersetzten String. Die Kehrseite der Notiz unten: `sliceDeclaration` **kann** manche Markup-Funktionen schneiden und ausfuehren (drStageMarkup laesst sich so rendern); ob es geht, entscheidet man am schnellsten durch einen Versuch, nicht durch die Regel.

- **Eine Relation, die nur in einer Richtung gerendert wird, ist nur zur Haelfte geprueft - und die andere Haelfte ist oft die, die der Leser braucht.** `PROBLEM_CONCEPTS` (211 Links ueber 124 Probleme) stand seit jeher auf der Assignment-Seite; rueckwaerts gelesen beantwortet dieselbe Tabelle die Frage, die eine Konzeptseite nie beantworten konnte. Die Umkehrung ist zugleich ein Audit: sie zeigte drei Konzepte, die **kein** Problem nennt, obwohl ein Handout ihren Gegenstand im Problemtitel fuehrt (`pre-post-norm`, `embeddings`, `perplexity-eval`) - sichtbar nur, weil "59 von 75 Konzepten entscheiden nichts" als Satz unglaubwuerdig ist.
- **Ein Guard, der "meine Aenderung veraendert X nicht" prueft, ist blind fuer die naechste Aenderung derselben Art.** Der Vergleich "Ausblick mit den vier neuen Links gegen Ausblick ohne sie" fing keine **fuenfte** Verknuepfung, die ein Problem verzoegert - die stuende auf beiden Seiten. Erst die festgeschriebene **Form** der Ableitung (wie viele der 124 Probleme jede der 17 Lectures oeffnet) macht jede spaetere Verzoegerung zu einer Entscheidung, die jemand hinschreiben muss.
- **Eine Gesamtsumme kann stimmen, waehrend jeder ihrer Teile falsch ist.** Der Mutationstest schrieb die Punktsumme je Assignment-Block auf 1 Punkt je Problem um; die Gesamtzeile wurde separat gerechnet und blieb richtig, also entkam die Mutation. Jede gedruckte Teilsumme braucht ihre eigene Rueckleseprobe.
- **Ein Apostroph in einem Kommentar zerstoert `sliceDeclaration`.** Dessen Scanner liest `'` als String-Anfang und schneidet bis zum Dateiende; das kommt als `SyntaxError: Identifier 'X' has already been declared` an und sagt ueber die Ursache nichts. In Funktionen, die ein Guard schneidet, gehoert kein Apostroph in einen Kommentar - und der Guard sollte den ueberlangen Schnitt selbst benennen.
- **Einen Scanner erst als sehend belegen, dann ihm glauben.** Die Tag-Balance-Pruefung des Render-Sweeps meldete 75 von 75 Seiten kaputt; die Ursache war ihre eigene Regex (`[a-z]+` kennt `</h2>` nicht). Eine Pruefung, die auf *allen* Faellen anschlaegt, ist genauso verdaechtig wie eine, die auf keinem anschlaegt.

- **Ein Renderer kann alles enthalten ausser dem einen Baustein, der den Leser weiterbringt - und
  genau der fehlt auf der haeufigsten Flaeche.** `formulaAccordion` trug Primer, Lernsequenz,
  Intuition, Dimensionen, Fehlerbild und Selbstcheck, also **alles** aus `renderFormulaDetail`
  ausser `formulaRouteMarkup`. Der Diff zweier Renderer derselben Sache ist deshalb ein eigenes
  Suchwerkzeug: was die seltenere Flaeche hat und die haeufigere nicht, ist fast immer der Befund.
  Hier 82 Detailseiten gegen 262 Akkordeon-Instanzen.
- **Ein Knopf, dessen Beschriftung mehr verspricht als er liefert, wird bewusst nicht gedrueckt.**
  „Vollstaendig oeffnen" versprach Erklaerung und lieferte Navigation zu demselben Text; wer die
  Karte offen hat, hat damit einen *aktiven* Grund, ihn zu meiden. Ein Ausgang muss sagen, wohin er
  fuehrt, nicht was dahinter Schoenes liegt.
- **Einen zweiten Parameter an eine Funktion haengen, die per `.map(fn)` aufgerufen wird, uebergibt
  den Array-Index.** `.map(formulaAccordion)` reicht `(element, index, array)` durch. Das faellt
  nicht auf, solange der neue Parameter mit Strings verglichen wird - es ist eine stille Bombe.
  Beim Erweitern einer Signatur **alle** Aufrufstellen auf explizite Pfeilfunktionen umstellen und
  die nackte Form per Guard verbieten.
- **Eine geerbte Kennzahl gehoert nachgerechnet, bevor man auf ihr baut.** v114 nannte 294
  Akkordeon-Instanzen; gerechnet sind es 262, weil eine Konzeptseite `conceptFormulaIds(c,
  lectureId)` rendert (aus einer Lecture heraus nur deren kuratierte Formeln) und die
  `sources`-Rueckfallebene in `lectureForConcept` uebersehen worden war. Die Richtung des Befunds
  hielt, die Zahl nicht. Siehe [[cs336-metric-is-a-suspicion]].
- **Ein Feld ohne Uebersetzung faellt auf die Ausgangssprache durch, und kein Paket-Guard sieht
  das.** `compression-ratio.expr` - die angezeigte Gleichung - zeigte jedem englischen Leser
  „Dateigroesse(uint16)", weil die deutschen Rueckstandspruefungen ueber die Pakete und ueber
  Renderer laufen, die `expr` nie zeichnen. Die Pruefung gehoert an die **Durchfallstelle**: welche
  Felder haben keine Uebersetzung (hier 145 von 1066, und nur `expr` und `aliases` koennen es
  ueberhaupt), und ist das Durchfallende frei von der Ausgangssprache.
- **Zwei Mutationswerkzeug-Fehler, die wie Guard-Luecken aussehen.** (1) Ein Anker, den der neue
  Code mit einer aelteren Funktion teilt, trifft die falsche Stelle - Trefferzahl `!== 1` heisst
  abbrechen, nicht ersetzen. (2) Ein eingefuegter **doppelter Objektschluessel** (`aliases` zweimal
  in derselben Formel) ist wirkungslos, weil der letzte gewinnt - die Mutation meldet „entkommen",
  obwohl sie nie stattfand. Eine entkommene Mutation zuerst daraufhin pruefen, ob sie ueberhaupt
  etwas veraendert hat.

## Zwei Byte je Wert ist der Kurs, bei dem beide Buecher gleich aussehen (v197)

- **Produktentscheidung.** Wo die App eine Intensitaet, eine Schwelle oder ein Verhaeltnis als
  nackte Zahl druckt, muss die Praezision dabeistehen. In BF16 wiegt ein Wert genau so viele Byte,
  wie ein Multiply-Accumulate FLOPs kostet; deshalb lesen sich die Intensitaeten eines Decodes als
  reine Stueckzahlen und sehen wie Hardware- oder Architekturkonstanten aus.
- **Gemessene Befunde** (exakt, Llama-3-70B-Konfiguration, H100, N = 70.553.706.496):
  - Gewichts-Knie `B_w = I * b_w/2`, I = 989/3,35 = 295,2239 FLOP/Byte. BF16 295,2239,
    FP8 147,6119, W4A16 73,8060. Nur bei b_w = 2 ist es die Maschinenintensitaet.
  - Attention-Intensitaet `I_attn = 2H/(H_kv * b_kv)`. BF16-Cache 8 (= H/H_kv), FP8-Cache 16.
    Nur bei b_kv = 2 ist es das GQA-Verhaeltnis.
  - Cache-Wendepunkt `B_c = N * b_w / (Cache je Token * S)`; haengt nur an **b_w/b_kv** und 1/S.
    4k BF16/BF16: 105,1332. FP8-Gewichte: 52,5666. FP8/FP8: **wieder 105,1332.**
  - `B_c/B_w = 2N/(I * Cache je Token * S)` ist **von b_w frei**: keine Gewichtsquantisierung dreht
    die Reihenfolge. Das Knie ist erst unter `S* = 2N/(I * Cache je Token)` = 1.458,6 Tokens
    (BF16-Cache) die bindende Schwelle, also bei 4k Kontext unerreichbar.
  - Shortcut-Etappe 4 (B = 64, 4k, TP = 4): BF16 16,9408 ms / 62,1600 % Gewichtsanteil;
    FP8-Gewichte 11,6756 ms / 45,0958 % (**der Cache ist jetzt der groessere Strom**, Boden nur
    −31,0800 %); FP8/FP8 8,4704 ms / 62,1600 % (exakt −50 %).
- **Wiederkehrende Lehre, allgemeiner als dieser Fall.** Ein Selbstvergleich gegen *eine*
  Konfiguration kann eine Formel nicht von einer Koinzidenz trennen. Der Test, der es kann, ist eine
  zweite Konfiguration — nicht eine strengere Toleranz. Und ein Guard, der eine Zahl durch dieselbe
  kuerzende Route nachrechnet, **zertifiziert die Koinzidenz als Formel** (`shortcut path` tat das
  mit `Math.round(P / BW)` und `H / Hkv`, bis v197).
- **Bewaehrte Guard-Bauart aus diesem Lauf** (ergaenzt die Mutationstest-Regeln):
  - Eine Toleranz am Vergleichsort plus eine Bindung woanders sind **zwei Kopien** einer Konstante.
    Die Kontrolle muss durch dieselbe Vergleichsfunktion laufen und eine Abweichung vom Zehnfachen
    der Toleranz gemeldet bekommen.
  - Der Byte- oder Zahlwert einer Regleroption ist eine stille zweite Kopie ihres Labels. Die Zahl
    aus dem Label lesen und gegen das Feld pruefen.
  - Eine Straddle-Pruefung muss gegen die **eigenen** Optionen des Labs laufen, nicht gegen getippte
    Grenzen.
  - Eine Invarianz, die nur Uebereinstimmungen zusichert, wird von einer Konstante erfuellt: beide
    Zweige zaehlen und eine Konstante sowie eine falsche Funktion ablehnen lassen.

## Rauschen bindet vor Aufloesung (v193 gerechnet, v194 als Karte `eval-metric-floor` guard-geprueft)

- Bei einer Accuracy aus n Aufgaben sind Stufigkeit und Rauschen zwei verschiedene Schranken, und die
  Stufigkeit ist **nie** die bindende. Verhaeltnis Rauschband zu Aufloesungsschritt ist
  `2*SE/(1/n) = 2*sqrt(n*p*(1-p))`; gleich waeren beide erst bei `n* = 1/(4p(1-p))`, also 1,3333 bei
  p = 0,25 und 2,7778 bei p = 0,10. Das Verhaeltnis waechst wie sqrt(n), die Stufigkeit wird also mit
  mehr Aufgaben relativ unwichtiger. Die richtige Diagnose lautet nicht "Accuracy ist grob", sondern
  "Accuracy mittelt ueber **Items**, Loss ueber **Tokens**". Gegenstueck mit umgekehrtem Vorzeichen zu
  [[cs336-tolerance-is-resolution]].
- Accuracy hat zusaetzlich einen Boden, den kein Skalieren senkt (das Rateniveau 1/C). Unterhalb der
  Unterscheidbarkeitsschwelle traegt sie null Information ueber Skalierung, waehrend der Loss
  weiterfaellt - ein IsoFLOPs-Sweep auf Accuracy zeigt dort Steigung exakt null und danach einen
  scheinbaren Sprung. Teil dessen, was "Emergenz" heisst, ist deshalb eine Eigenschaft der Metrik.
  Zusammen mit [[cs336-extrapolation-lever-arm]] ist das kein kosmetischer Schaden: Ein Steigungsfehler
  geht mal Dekaden in die Extrapolation ein.
- **v194, der staerkere Befund:** Im Kopfraum 1 - 1/C gemessen ist das Band am Boden exakt
  `2/sqrt((C-1)*n)` - C und n stehen nur als Produkt darin. Deshalb wirkt MMLU-Pros Wechsel von 4 auf 10
  Antworten (L12 Z. 156) am Boden wie eine **Verdreifachung von n** (9/3 = 3), was Z. 158 (nur
  Saettigung) nicht sagt. Und der naheliegende Nenner "relativ zum Rateniveau" (`2*sqrt((C-1)/n)`, steigt
  in C) rankt **jedes** Paar von Optionszahlen bei **jedem** n falsch herum: bei n = 100 34,6410 % gegen
  60,0000 %, im Kopfraum richtig 0,115470 gegen 0,066667. Ein binaerer Test braucht 900 Aufgaben, um so
  genau zu sein wie MMLU-Pro mit 100.
- **v194, Korrekturen an v193:** Die "exakt 30" bei HLE hing an p = 0,10, das fuer HLE nirgends steht (HLE
  mischt laut Z. 173 Multiple-Choice und Kurzantwort) - ersetzt durch die verankerte **32** aus A5 §4.3
  (S. 24, "at least 1024 validation examples"): Verhaeltnis hoechstens sqrt(n), exakt bei p = 0,5. Die
  GPQA-Gegenprobe fiel weg (vier Optionen nicht in L12, und v193 nahm den SE bei 0,39 statt beim Boden).
  "Steigung exakt null" gilt nur bei wahrer Accuracy genau 1/C; die Karte sagt "von null nicht zu
  unterscheiden".
- **Anker, die v193 nicht hatte:** Lecture 1 S. 3 ist die Emergenz-Grafik von Wei et al. 2022 - Panel (G)
  Multi-task NLU (MMLU) auf der Random-Linie bei 25 %, (H) bei 50 %, und in (F) liegen Modelle **unter**
  der Linie: der Boden ist ein Niveau, keine untere Schranke. L12 Z. 123 nennt bedingte Perplexity auf der
  Aufgabe als Ausweg.

## Lecture 4 druckt "capacity" nirgends (v193, am Rendering belegt)

- Das Wort "capacity" kommt im extrahierbaren Text **aller 48 Seiten** von `2025 Lecture 4 - MoEs.pdf`
  **null Mal** vor. Auf Seite 34 ("Fun side issue - stochasticity of MoE models") stehen
  `capacity_factor=1` und "Drop tokens that exceed expert capacity." ausschliesslich als Beschriftungen
  **innerhalb der eingebetteten Grafik**; die eigene Zeile der Folie ist der Batch-Level-Satz aus
  [[cs336-batch-drop-routing-group]]. Ein Seitenverweis auf S. 34 ist damit fuer das Drop-Ledger
  korrekt und fuer die Kapazitaetsgleichung ueberzogen. **Lehre: eine Volltextsuche im Foliendeck
  findet keine Grafikbeschriftung - wer eine Gleichung zitiert, muss die Seite ansehen, nicht greppen.**

## Die Kartenflaeche und die Komma-Kollision (v121)

- **Halb konvertiert ist schlimmer als gar nicht.** Auf Deutsch ist das Komma Dezimal- *und*
  Listentrenner. Wer die Dezimalen umstellt und die Listentrenner stehen laesst, erzeugt eine
  Zeichenfolge, die niemand parsen kann: `[1,0,368]` fuer `[1; 0,368]`, `[1,0,5]` fuer `[1; 0,5]`.
  Das ist schaedlicher als die unveraenderte englische Schreibweise, weil es aussieht wie eine
  Liste mit mehr Elementen. **Die Klammern muessen sich mit den Skalaren bewegen**, sonst
  widerspricht der Satz sich selbst. Entscheidung fuer dieses Repo: Komma dezimal, **Semikolon
  als Listentrenner**. Siehe [[cs336-german-decimal-sweep]].
- **Ein Punkt-Sweep ist blind fuer die Kollision, die er selbst erzeugt hat.** Der wiederhergestellte
  Defekt `[1,0,368]` traegt gar keinen Punkt. Ein Guard gegen Dezimalpunkte faengt ihn nie; der
  Kollisionstest ist ein eigener Test und war im ersten Entwurf nicht da.
- **Die Kollision ist eine Eigenschaft des Strings, nicht des Klammerinhalts.** Ein Komma-Lauf ist
  nur dann ein Fehler, wenn derselbe String das Komma **auch** als Dezimaltrenner benutzt.
  `einsum-notation`s Tensor-Shapes `[2,3,4]` sind so geschrieben, wie PyTorch sie druckt, und die
  Karte schreibt nirgends eine Dezimale - dort gibt es nichts zu verwechseln.
- **Wo Struktur nicht entscheiden kann, entscheidet der englische Zwilling.** `3.536`, `1.368`,
  `1.048` sehen exakt wie deutsche Tausendergruppen aus; kein Muster trennt sie von Dezimalen.
  Englisch ist in dieser Frage eindeutig (Gruppe = Komma, Dezimale = Punkt). Jede deutsche
  Gruppierung gegen ihren Zwilling **bestaetigen** statt annehmen. Das fand Kompressions-
  verhaeltnisse, die als Tausendergruppen geschrieben waren. Voraussetzung pruefen: hier hatten
  alle 452 Stellen einen eigenen englischen Wert, keine einzige Rueckfallebene.
- **Eine Invarianz-Ausnahme („beide Sprachen schreiben es gleich, also ist es ein Bezeichner")
  verschluckt genau den Leckfall**, denn ein Leck *ist* die unveraendert uebernommene englische
  Schreibweise. Die Ausnahme braucht einen zweiten, unabhaengigen Marker - hier die
  **Anfuehrungszeichen**, in denen die Prosa das Literal zitiert.
- **Die Reihenfolge der Klassen im Klassifizierer ist tragend.** Die dotted-quad-Regel
  (`\d{1,3}(\.\d{1,3}){3}`) trifft auch `1.073.741.824` und nahm 21 der groessten Zahlen der App
  aus der Zwillingspruefung heraus. Sichtbar wurde das **nur**, weil jede Klasse gezaehlt wird:
  gemeldet waren 23 dotted quads, existiert haben 2. Siehe [[cs336-mutation-test-blind-spots]].
- **Eine Klausel kann auf einer Flaeche tragend und auf der naechsten redundant sein.** Die
  fuehrende-Null-Klausel ist auf den Bedienfeldern tragend (v120) und auf den Karten redundant,
  weil es dort einen englischen Zwilling gibt. Das ist ein gemessener Grund fuer eine inerte
  Mutation, kein Versagen - und die Grenze gehoert in den Guard geschrieben.
- **Ein locale-blind festgeschriebenes Textfragment zertifiziert den Defekt.** `requireTextFragments`
  hielt fuer `linear-map` und `residual` **ein** Fragment fuer beide Sprachen fest, waehrend die
  Nachbarzeilen (`parameter-init`, `mfu`) laengst nach Locale unterscheiden. Genau diese zwei
  Karten hatten ihre englische Notation behalten. Siehe [[cs336-guard-verification-lessons]].
- **Englisch ist in Listen ebenfalls mehrdeutig, und `content numerals` verdeckt das.** Der Guard
  laesst jedes Trennzeichen zwischen zwei Ziffern fallen; `b=[0.5,1,−2]` kollabiert zur
  Phantomzahl `051`. Solange beide Sprachen dieselbe Zeichenfolge tragen, stimmen sie ueberein und
  der Guard schweigt. **Ein Leerzeichen hinter dem englischen Listentrenner** beseitigt die
  Mehrdeutigkeit und macht den Guard wieder aussagekraeftig.
- **Ein Notations-Sweep fragt, wie eine Zahl geschrieben ist, nie ob sie stimmt.**
  `compression-ratio`s Transferantwort lehrt `Wachstum = 2/r` und nannte fuer den passenden
  Tokenizer die Zahl der **gekreuzten** Zelle. Gefunden beim Nachrechnen der Identitaet, die der
  Satz selbst erklaert - nicht vom Sweep. Wo eine Antwort den Leser zu einer Zahl schickt, gehoert
  die **Paarung** geprueft: folgt die Zahl ihrem eigenen Bezug. Siehe [[cs336-metric-is-a-suspicion]].
- **Eine Deklaration mit `const esc = value =>` schneidet man nicht mit dem generischen
  Slicer** - der lief bis zum Dateiende (1,5 MB) und der Kontext starb an `</script>`. Die
  Guard-Suite umgeht das mit einem Zeilen-Slice bis zum naechsten `\n`. Beim Aufbau einer
  Render-Umgebung zuerst die Groesse jedes Slices pruefen.
- **Ein Wiederholungsquantor im Guard ist eine stillschweigende Mengenangabe.** `card numerals`
  pruefte die Komma-Kollision mit `/\d+(?:,\d+){2,}/` - `{2,}` heisst **zwei** Kommas, also drei
  Zahlen und mehr. Der Defekt, aus dem der Test entstand, trug zufaellig zwei; das Muster wurde
  daran angepasst, und die **zweielementige** Liste - die haeufigste Form der App - wurde nie
  angesehen. Beim Schreiben eines musterbasierten Guards gehoert gefragt, welche *Groessen* des
  Defekts das Muster ausschliesst, nicht nur welche Schreibweisen. Siehe
  [[cs336-mutation-test-blind-spots]].
- **Ein Zwillingsvergleich ueber den ganzen String kann vom Defekt selbst gebuergt werden.**
  `rope.answers` enthaelt die legitime Dezimalzahl `0,2` **und** das Koordinatenpaar `[0,2]` in
  einem Satz. Eine Suche nach `0.2` irgendwo im englischen Zwilling findet die Dezimalzahl und
  erklaert damit das Paar fuer unbedenklich - der Defekt zertifiziert sich selbst heraus. Der
  Ausweg ist **Verankerung an den eigenen Trennzeichen**: die umschliessende Klammer ist in
  beiden Sprachen dasselbe Zeichen und damit das einzige ueber eine Uebersetzung hinweg
  vergleichbare Stueck Kontext. Siehe [[cs336-german-decimal-sweep]].
- **Eine Fehllesung, die unter Arithmetik geschlossen ist, ist schaerfer als eine, die es nicht
  ist.** `max(0,40−25)` deutsch gelesen ergibt `0,40−25 = −24,6`: ein vollstaendiger Ausdruck,
  der eine Zahl liefert, dort wo die Prosa eine Zahl verlangt. Ein fehlgelesener Shape
  `(B,T,8,64)` ergibt nichts. Das trennt die Faelle, die auch ohne Dezimalzahl im selben String
  gemeldet werden muessen, von denen, die der string-lokale Ausweis entschuldigen darf.
- **Eine Leerlauf-Schranke kann eine Mutation fangen, die die geprueften Klausel nicht faengt.**
  Zwei Mutationen wurden von `pairs < 1500` bzw. `anchoredList < 20` gefangen, nicht von der
  Klausel, die sie pruefen sollten. Das Ergebnis sieht wie ein Erfolg aus und beweist nichts
  ueber die Klausel. Zum Isolieren einer Klausel gehoeren die Schranken mit abgeschaltet.
- **Eine Kontrolle kann falsch gebaut sein statt zu gross.** Ein Tensor-Shape neben eine
  Dezimalzahl gesetzt **ist** die Kollision - der Guard hatte recht, die Kontrolle war falsch.
  Und eine Kontrolle, die nur eine Sprache aendert, prueft die Uebersetzungslueche, nicht das,
  was sie pruefen sollte: sie muss **symmetrisch in beiden Sprachen** eingreifen.
- **Ein Guard kann bei jedem Lauf als sehend belegt werden, nicht nur unter Mutation.** Eine
  eingebaute Fixture - ein Defekt, der gefangen werden *muss*, und eine Kontrolle, die gruen
  bleiben *muss*, beide durch denselben Codepfad wie das Korpus - macht das Leerlaufen des
  Blocks selbst zum Fehler. Siehe [[cs336-guard-suite-slim-harness]].
- **Die 82 gerechneten Beispiele sind arithmetisch korrekt** (Stand v122, alle einzeln
  nachgerechnet, inklusive Bytezaehlung, Kaskadenanteile und Flash-Backward). Wer dort erneut
  sucht, sucht am falschen Ort; der naechste Inhaltsfehler liegt nicht in ihrer Arithmetik.

## Die nachgeschlagene Regel und die gehaltene Rechnung (v123)

- **Produktentscheidung: A4s regelbasierter Qualitaetsfilter hat eine eigene Formelkarte**
  (`gopher-rules`, Kategorie Daten, Quellen `l13` und `a4`). Die vier Schwellen des Handouts
  stehen als Konjunktion auf der Karte, das gerechnete Beispiel ist die Tokenisierungsabhaengigkeit
  selbst (dieselbe Linkliste faellt je nach Tokenisierung durch andere Regeln; derselbe
  Forumsbeitrag dreht sein Urteil). Damit endet das Konzept `quality-filtering` nicht mehr beim
  Klassifikator.
- **`CONCEPTS[].formulas` ist eine geordnete Liste, und die Ordnung ist tragend.** Auf einer
  Lecture, die **keine** Karte des Konzepts kuratiert, druckt die App nur die **erste**. Eine
  neue Karte gehoert deshalb ans **Ende** der Liste; sie voranzustellen schiebt die bisherige
  erste lautlos vom Lernpfad. Erkennbar an `lecture formulas`, gemeint ist aber die Regel:
  anhaengen, nicht voranstellen.
- **Anwesenheit einer Zahl ist kein Beleg; die Fundstellenzahl ist es.** `softmax` druckt seine
  Summe `1,503` viermal (einmal Ergebnis, dreimal Nenner). Ein Guard, der nur `includes` fragt,
  laesst die Verfaelschung einer der vier Stellen durch. Jede gehaltene Zahl braucht ihre
  **erwartete Fundstellenzahl**. Siehe [[cs336-mutation-test-blind-spots]].
- **Reihenfolge hat zwei Ebenen: die der Zahlen und die der Schritte.** `rmsnorm`s zwei Zaehler
  zu tauschen laesst beide Divisionen `3/3,536` und `4/3,536` je einmal stehen und beide Quotienten
  in richtiger Reihenfolge - gefangen wird es erst, wenn auch die **ausgeschriebenen Schritte**
  in ihrer Reihenfolge geprueft werden. Ein Reihenfolge-Check auf dem ersten Vorkommen ist
  ausserdem falsch, sobald eine Zahl zweimal legitim vorkommt: vorwaerts ab dem Cursor suchen.
- **Eine Schwellenmessung per `value += 0.01` misst sich selbst falsch.** Die Akkumulation
  ergibt 0,30000000000000004 und meldet die Ellipsen-Schwelle bei 0,295. Ueber exakt
  darstellbare Kandidaten `i/100` scannen. Und eine Schranke, die den **Rand des Lineals**
  meldet, ist wieder eine Leerlauf-Schranke: den Scan weiten, bis die gemeinte Klausel spricht.
- **Die Arithmetik der Karten ist jetzt teilweise gehalten**, nicht mehr nur einmal von Hand
  geprueft: `card arithmetic` rechnet die sechs rein arithmetischen Beispiele (`mean-var`,
  `softmax`, `logsumexp`, `rmsnorm`, `swiglu`, `bloom-filter`) aus ihrer eigenen Gleichung nach.
  Die uebrigen gerechneten Beispiele haengen an Lab-Code oder an Handout-Tabellen und sind der
  naechste Schritt desselben Musters.

## Das Beispiel muss den Fall enthalten, an dem seine Gleichung haengt (v124)

- **Ein richtiges Beispiel kann seine Gleichung trotzdem verschweigen.** `flash-backward` rechnete
  bei d=1 (√d=1, der Faktor 1/√d existiert nicht), `moe-capacity` bei ganzzahligem T·k/E (das ⌈·⌉
  rundet nie). Beim Nachrechnen eines Beispiels deshalb auch fragen: **welcher Operator der
  Gleichung ist hier ein Leerlauf?** Ein Beispiel, in dem ein Faktor 1 ist oder eine Rundung nichts
  rundet, kann gerade den Fehler nicht zeigen, den ein Lab daneben lehrt.
- **FlashAttention-Backward: "Skalierung" hat zwei Haelften.** Eine falsche Scoreskalierung beim
  Rekonstruieren von P faengt rowsum(dS)=0 (am Kartenbeispiel +2/3); ein vergessener oder doppelter
  Faktor 1/√d in dQ und dK laesst dS bitgleich und ist fuer die Zeilensumme unsichtbar. Karte,
  Antwortschluessel und Lab sagen das jetzt gleich.
- Der Hebel "Beispiele an Lab-Code nachrechnen" ist fuer `flash-backward`, `grpo-advantage` und
  `moe-capacity` geschlossen (`card lab arithmetic`). Offen: die Kaskadenanteile und die
  uebrigen Beispiele, die an Handout-Tabellen haengen.

## Der Leerlauf-Sweep ueber alle 83 Beispiele (v125)

- **Alle 83 gerechneten Beispiele auf Leerlauf-Operatoren gelesen.** Vier weitere gefunden und
  behoben: `attention` und `causal-attention` bei dₖ=1 (/√dₖ teilt durch eins), `dpo` bei β=1
  (β·Marge ist die Marge), `scaling-law` bei α=β=1 (das Potenzgesetz wird zur Division, und
  "N verdoppeln halbiert den Term" sah aus wie das Gesetz statt wie der Sonderfall). Neue Werte:
  dₖ=4, β=0,1 (Startwert aus A5-Supplement §6.4), α=1/2 und β=1/3.
- Bewusst belassen: `rmsnorm` mit g=[1; 1] (das Beispiel sagt selbst, dass der Gain nichts
  aendert) und ε≈0 in `adamw`, `gradient-clip`, `grpo-variants` (Numerikschutz, nicht Lerninhalt).
- Offen und nicht Leerlauf, sondern Luecke: `importance-resampling` rechnet die Normierung w̃ᵢ
  seiner eigenen Gleichung nicht vor und schreibt ".30/.60" ohne fuehrende Null.

## Der DSIR-Normierer (v126)

- **Ein Normierer ueber zwei Kandidaten ist nicht der Normierer ueber einen Pool.** w̃ über A und
  B je einmal (0,2 und 0,8) liest sich als "DSIR waehlt B viermal so oft"; ueber einen nach p_R
  gezogenen Pool ist der Anteil jedes Typs p_R·w=p_T. Je Dokument gewinnt B, in der Auswahl
  steht mehr A. Karte, Check, Antwort und l14-Quizantwort tragen jetzt beide Haelften; Guard
  `card importance resampling`.
- Das Lab `filtering-mechanics` normiert ueber drei Einzeldokumente (je einmal im Pool) und
  bleibt damit korrekt; es zeigt nur die Dokument-, nicht die Typ-Sicht.
- Ein geplanter Lauf kann seine Arbeit uncommitted liegen lassen (v126 am 28.09.): vor dem Start
  auch `git status` der juengsten Deep-Review-Worktrees pruefen, nicht nur die Branch-Spitzen.

## Zwei Eigenschaften, die im Beispiel zusammenfallen (v127)

- **Ein Beispiel, in dem zwei Ursachen zusammenfallen, kann keine davon lehren.** `cascade-yield`
  stellte die mildeste Regel ans Ende; ihr kleiner Anteil war damit Milde und Position zugleich,
  und der Schlusssatz verwechselte beides ("keineswegs die mildeste"). Beim Nachrechnen neben dem
  Leerlauf-Operator (v124) deshalb auch fragen: **faellt der Effekt, den der Satz erklaert, hier mit
  einem zweiten zusammen?** Dann die Variante rechnen, die sie trennt (hier: dieselben Quoten,
  andere Reihenfolge).
- **Ein Guard kann die Zahl pruefen und die Prosa dazu das Gegenteil sagen.** `corpus arithmetic`
  verlangte seit v118, dass die mildeste Regel am wenigsten entfernt; der Satz daneben bestritt,
  dass sie die mildeste sei. Die tragende Behauptung eines Satzes gehoert als Satz in den Guard,
  mit dem falschen Satz als Fixture.
- **Produktentscheidung: Karten rechnen mit den Zahlen der Vorlesung, wo die Vorlesung selbst
  rechnet.** `decode-bandwidth` nutzt jetzt Lecture 10s Llama 2 13B auf H100 (B=1/64/256, GQA
  H_kv=8) statt eines erfundenen Modells; die Konfiguration steht mit Trace-Zeile im Guard
  `card lecture decode`. Ein erfundenes Beispiel kann den Punkt der Vorlesung verstecken (hier:
  fixer M_KV statt mit B wachsendem Cache).
- **Einsprachige Mutationen belegen den neuen Block nicht** - `content numerals` faengt jeden
  Zifferndrift zwischen den Sprachen zuerst. Zahl-Mutationen symmetrisch in beiden Sprachen setzen.

## Ein Toy aus lauter gleichen Zahlen (v128)

- **Gleich grosse Faktoren sind ein Leerlauf der Zuordnung.** `kv-cache` rechnete mit fuenf
  Faktoren gleich 2: jede Verwechslung (H_q statt H_kv, b_KV vergessen, K/V-Faktor doppelt) gab
  dieselbe Zahl. Beim Nachrechnen neben Leerlauf-Operator (v124) und zusammenfallendem Effekt
  (v127) auch fragen: **haben zwei Faktoren denselben Wert, sodass ein Tausch unsichtbar bleibt?**
  Die Vorlesung selbst hat zwei solche Zweien (K+V und bf16) - dann gehoert die Unterscheidung
  in den Text.

## Eine symmetrische Probe sieht keinen Tausch (v129)

- **Eine Konsistenzprobe, die symmetrisch in den vertauschbaren Groessen ist, kann den Tausch
  nicht fangen.** a+b=1 (aus C=6ND) bestehen a=0,6/b=0,4 und a=0,4/b=0,6 gleichermassen - das
  vertauschte Paar sagt ein 6,31-mal kleineres Modell voraus. Gleiches Muster: Precision und
  Recall bei FP=FN, c·tanh(z/c) bei c=z, Acc(1−Acc) bei Acc=0,5. Beim Beispielbau den Tausch
  ausrechnen und daneben drucken; ist er gleich, sind die Eingaben falsch gewaehlt.


## Ein Lab-Startwert auf dem Symmetriepunkt (v130)

- **Die Startwerte der 64 Labs sind dieselbe Art Beispiel wie die Formelkarten.** Inventar per
  headless Render (Sandbox des `lab render sweep`, erste `selected`-Option bzw. `value=` je Regler).
  Ein echter Fund: `baseline-variance` startete bei p = 0,5, wo p = 1−p - fuenf Baselines gaben
  zwei Varianzen, und der Tausch p(1−p)³ ↔ p³(1−p) war unsichtbar. Var₁ = p(1−p)(1−p−b)²; auf der
  Leiter sind nur p = 0,1 und 0,9 voll unterscheidbar. Dabei fiel ein **falscher Satz** im
  `observe`-Text auf (bei p = 0,9 sei b = p die schlechteste Wahl - b = 1 ist schlechter).
- **Nicht jeder entartete Startwert ist ein Fehler.** Die Testfall-Labs (`rope-rotation` Position 0,
  `norm-and-ffn` Gain 1 und x = [1, 1], `microbatch-denominator` k = 1, `offpolicy-clip` ein Schritt)
  starten absichtlich im blinden Fall und fragen, wie viele Fehler er sieht. Natuerliche Bezugs-
  zustaende (τ = 1, c = 1) und Handout-Konfigurationen, die ein anderer Modus zitiert
  (`distributed-runtime` d = 2), bleiben ebenfalls.

## Eine Lecture-Lücke findet nur der Folienabgleich (v131)

- Die Guard-Sweeps v122-v130 prüften, was die App enthält; das Matrix-Rätsel aus Lecture 5
  (Folien 41-44, Tile- und Wave-Quantization) fehlte, und kein Guard konnte das sehen. Gefunden
  durch `pdftotext` + Folientitel je Seite gegen `LECTURE_GUIDES.l05`. Ein Begriff in einer
  Termliste ist keine Abdeckung, wenn die Lecture mit Zahlen rechnet.
- Neue Formelkarte `tile-wave-quantization`; Guard `card wave quantization`. Bei einer neuen
  Formelkarte ziehen mit: Reihenfolge im EN-Pack wie in `FORMULAS` (sonst "locale IDs do not
  match"), README-Zähler, Quellkommentar der Accordion-Route (fünf Zahlen).

## Was eine Stufe stehen laesst, ist ihre Obergrenze (v134)

- **Ein geshardeter Posten schrumpft, ein stehengelassener nicht - und nur der zweite entscheidet,
  wie weit man kommt (v134).** Lecture 7 Folie 25 fragt umgekehrt zu allem, was die Plattform
  sonst rechnet: nicht wie viele Bytes ein Modell braucht, sondern wie viele Parameter in ein
  festes Budget passen. B_rank = b_fix + b_shard/G und N_max = M_GPU/B_rank. Weil b_fix nicht
  verschwindet, ist N_max in G monoton steigend **und** durch M_GPU/b_fix beschraenkt: ZeRO-1
  laeuft gegen 20 Mrd Parameter, ZeRO-2 gegen 40, fuer immer; ZeRO-3 hat b_fix = 0 und keine
  Schranke. Das ist Folie 27 (`Stufen 1 und 2 skalieren Speicher nicht`) als Rechnung statt als
  Faustregel. Karte `zero-stage-ceiling`, Guard `card zero ceiling`.
- **Folie 25 rechnet in einem Format, das die App nicht kannte:** reines BF16 mit
  Kahan-Summation, nur die Masterkopie FP32, also **12 Bytes je Parameter** gegen die 16 der
  Folie 14, die `memory-state` fuehrt. Bei G = 8 ergibt das 6,6667 / 16 / 24,6154 / 53,3333 Mrd.
  Beide Formate bleiben nebeneinander stehen - das ist kein Widerspruch, sondern die
  Praezisionsentscheidung, und wer eine Speicherzahl zitiert, muss das Format mitnennen.
- **Die Reihenfolge der Kosten sagt die Reihenfolge des Nutzens nicht voraus.** Die Folien 18 und
  24 nennen ZeRO-1 und ZeRO-2 gratis (je 2·#params) und ZeRO-3 teurer (3·#params). Die Gewinne
  sind 2,4 / 1,5385 / 2,1667: Die **zweite gratis Stufe bringt den kleinsten Gewinn, und die
  einzige Stufe, die Bandbreite kostet, bringt mehr als sie.** Beim Bauen einer Karte ueber eine
  Stufenleiter gehoert deshalb die Gewinnreihenfolge als Ungleichung in den Guard
  (`g1 > g3 > g2`), nicht nur das Produkt.
- **Gleiche absolute Ersparnis, verschiedener relativer Gewinn - an exakt gleichen Zahlen.** Die
  Stufen 2 und 3 nehmen beide genau 1,75 Bytes je Parameter weg (beide verteilen einen
  2-Byte-Posten ueber 8 GPUs, 2·7/8). Dass daraus 1,5385 und 2,1667 werden, liegt allein an der
  dazwischen geschrumpften Basis. Ein Guard, der nur die Ersparnis prueft, laesst zwei
  vertauschte Gewinne durch.
- **Eine Koinzidenz kann die tragende Behauptung der Karte unpruefbar machen, nicht nur eine
  Zahl.** In diesem Format sind Gewichte und Gradienten **beide 2 Bytes** breit, also liefert
  ZeRO-2 mit vertauschten Posten wieder 3,25: Die Aussage `Stufe 2 shardet die Gradienten,
  Stufe 3 die Parameter` ist am Beispiel **nicht** pruefbar - und das Lab `shard-ledger` rechnet
  in FP32, wo P = G = 4N ebenfalls gleich sind. Keine Flaeche der Plattform belegt die
  Reihenfolge; sie steht als Zitat der Folien 19 und 21. Der Guard beweist die Blindheit
  **konstruktiv** (er tauscht und vergleicht) statt dem Fallstrick zu glauben, und liest das
  `P = G = 4N` aus dem Lab. Zweite Koinzidenz derselben Karte: Optimizerzustand 8 Bytes und
  G = 8, also b_shard/G = 1 - die ZeRO-1-Zeile kann nicht sagen, welche Acht geteilt hat.
  Siehe [[cs336-mutation-test-blind-spots]].
- **Eine Schranke hat zwei Richtungen, und geprueft ist meist nur die erste.** `N_max < Deckel`
  allein laesst einen Deckel durch, der viel zu hoch liegt; der Guard verlangt zusaetzlich, dass
  N_max den Deckel bei grossem G auch **erreicht** (Verhaeltnis > 1 − 1e-6 bei G = 1e9). Und die
  Gegenseite gehoert dazu: ZeRO-3 darf **keinen** endlichen Deckel haben und muss mit G exakt
  verdoppeln.

## Der Loss ist symmetrisch, der Gradient ist es nicht (v135)

- **Eine Behauptung ueber zwei Faktoren eines Produkts ist am Produkt nie pruefbar.** Der
  MoE-Balance-Loss ist `alpha*E*Summe f_i*P_i`, also ein Skalarprodukt und damit symmetrisch in
  f und P. Die Aussage `f ist die harte Haeufigkeit, P die differenzierbare Wahrscheinlichkeit`
  kann deshalb **kein** Beispiel dieses Losses belegen - vertauscht kommt immer derselbe Wert
  heraus, auch bei `moe-balance` wieder 0,55. Das ist keine schlechte Zahlenwahl, sondern eine
  Eigenschaft der Form. Wo eine Karte eine Rolle behauptet, die ihre eigene Gleichung nicht
  unterscheiden kann, ist die Ableitung die fehlende Flaeche: ueber P_i folgen die Verhaeltnisse
  den Tokenzahlen (5), ueber f_i wuerden sie den Wahrscheinlichkeiten folgen (2).
  Karte `moe-balance-gradient`, Guard `card balance gradient`.
- **Lecture 4 Folie 28 ist die einzige Stelle der Lecture, die ableitet** - und `(alpha*N/T^2) *
  Summe 1[argmax p(x)=i]` stand nirgends. Der Gradient haengt **gar nicht von p ab** (der Loss ist
  in p linear), ist also fuer jeden Token derselbe und genau proportional zur Tokenzahl. Beim
  Bauen einer Karte ueber eine Ableitung gehoert diese Unabhaengigkeit als Pruefung hinein: P
  variieren und verlangen, dass g sich nicht bewegt.
- **Der Massstab eines Softmax ist das wahrscheinlichkeitsgewichtete Mittel, nicht der
  gleichmaessige Schnitt.** `dL/dz_j = p_j*(g_j - g_mittel)`. Ein Expert kann mit 3 von 10 Tokens
  **ueber** dem Schnitt 2,5 liegen und trotzdem hochgezogen werden, weil 0,0012 unter
  g_mittel = 0,00132 liegt. `ueber dem Schnitt, also wird heruntergedrueckt` ist falsch, und ein
  Guard, der das Vorzeichen gegen den Schnitt prueft, zertifiziert den Irrtum.
- **Ein nicht verschwindender Loss kann genau das Minimum sein.** Bei perfekter Balance ist
  L_bal = alpha **exakt** (Cauchy-Schwarz im gekoppelten Fall f = P) und der Logit-Gradient
  **exakt null** in allen Koordinaten. Die qualitative Fassung (`nicht null, foerdert aber
  trotzdem Balance`) verdeckte, dass es ein stationaerer Punkt ist. Eine Schranke gehoert in
  beiden Richtungen in den Guard: null bei Balance **und** messbar nicht null daneben - sonst sagt
  `stationaer am Boden` nichts. Und die Einschraenkung `nur fuer f = P` ist selbst eine Behauptung:
  Der Guard verlangt, dass der Boden ohne Kopplung tatsaechlich unterschritten wird, sonst waere
  der Hedge unnoetig.
- **Ein Aux-Loss kann einen kollabierten Experten nicht zurueckholen.** Fuer c_i = 0 ist g_i = 0:
  belohnt wird ein ungenutzter Expert direkt **nie**, gehoben nur ueber die Softmax-Kopplung mit
  `-p_j*g_mittel`, also proportional zu der Wahrscheinlichkeit, die er schon hat - und fuer
  p_j gegen null verschwindet die Hebung. Zwei Experten mit **derselben** Tokenzahl werden um den
  Faktor ihrer Wahrscheinlichkeiten verschieden stark gehoben (im Beispiel 4). Das ist die
  gerechnete Begruendung fuer die Per-Expert-Biases von DeepSeek v3 (Folie 30) und fuer Folie 31.
- **Ein Token, das auf einer nackten Ziffer endet, passt auch auf eine laengere Zahl.** `= 0`
  passte auf `= 0,0005`, und damit entkam die Mutation, die den stationaeren Punkt aufhob. Jedes
  Token, das auf einer Zahl endet, muss die folgenden Woerter mittragen. Siehe
  [[cs336-mutation-test-blind-spots]].
- **Eine Teilstring-Pruefung auf ein Wort passt auf seine eigene Negation.** `symmetrisch` ist in
  `unsymmetrisch` enthalten, also liess die Pruefung die exakte Umkehrung der tragenden Aussage
  durch. Wortgrenze verlangen **und** die Negationen namentlich abweisen.
- **Prosa benennt Rollen per Index, und Indizes sind Behauptungen.** `Nur Expert 1`,
  `auch Expert 2`, `die Experten 3 und 4` - alle drei entkamen zuerst. Die Indizes gehoeren aus dem
  Modell abgeleitet, und der Guard muss verlangen, dass die benannten Rollen auf **verschiedene**
  Experten fallen; fallen zwei zusammen, beweist das Benennen nichts.
- **Ein Fallstrick mit mehreren Punkten gehoert als geordnete Liste geprueft, nicht als Menge.**
  Eine Menge sieht weder einen umbenannten Experten noch zwei zwischen ihren Haelften vertauschte
  Verhaeltnisse. Und `expr` - das Feld, das der Leser als *die* Formel sieht - war ungebunden.

## Der Faktor, den die Faustregel verdeckt (v132)

- Die Strafe für einen unkoaleszierten Warp-Zugriff ist **nicht** die Warpbreite 32, sondern
  α = B/b, die Zahl der Elemente je Burst. Bei den üblichen 128-Byte-Bursts und FP32 ist
  B/b = 32 und fällt mit den 32 Lanes zusammen - daher die zählebige Faustregel "kostet das
  32-Fache". Bei 32-Byte-Bursts sind es 8, bei BF16 und 128 Byte 64. Ein Beispiel, das auf
  dieser Koinzidenz steht, kann seine eigene Regel nicht lehren.
- Tiling und Coalescing sind zwei unabhängige Faktoren auf demselben Verkehr
  (Q = 2·N³/T · b · α): Folie 37 nennt beide, Folie 38 beziffert nur T. Gemessen bei N = 1024,
  T = 64, FP32, 32-Byte-Bursts: Tiling 64x, Coalescing 8x; der gekachelte, aber quer lesende
  Kernel holt 1 GiB gegen 8 GiB des naiven, aber koaleszierten - von 64 bleibt 8. Karte
  `global-memory-traffic`, Guard `card memory traffic`.
- **Blindstelle, im Mutationstest gefunden:** Eine Pruefung auf eine nackte Zahl (`includes("32")`)
  ist blind, wenn derselbe String die Zahl noch an anderer Stelle traegt - hier trug der
  Fragesatz des Selbstchecks sie selbst. Eine Zahl, deren Rolle zaehlt, gehoert mit ihrem
  Traegersatz in eine geordnete Tokenliste, nicht als Ziffernfolge geprueft. Siehe
  [[cs336-mutation-test-blind-spots]].
- Wo zwei Groessen desselben Beispiels denselben Wert tragen muessen (hier 32 Lanes und
  32 Bytes je Burst in "32 Bursts liefern 32 · 32"), kann **kein** Guard den Tausch sehen: Die
  Mutation ist der Originalstring. Dann schreibt das Beispiel die Koinzidenz selbst aus, und der
  Guard verlangt diesen Satz.
- **Eine Schranke, die ihre Quelle per Muster liest, verfaellt still (v132).** `cache version`
  nahm die hoechste in `activity.md` genannte Version als Monotonie-Schranke, mit einem Muster
  auf nacktem `v`. Seit v90 schreibt jeder Eintrag sie fett - die Schranke stand zwanzig
  Versionen lang auf v89, und ein Ruecksetzen auf v90 lief gruen durch. Wer eine Schranke aus
  einer Textdatei liest, muss verlangen, dass sie den aktuellen Stand auch wirklich erreicht;
  sonst macht jede Formatierungsaenderung die Pruefung schwaecher, ohne es zu sagen.
- **Ein Vorteil, der nur einen von zwei Summanden trifft, liefert nie seinen eigenen Faktor
  (v133).** Lecture 3 schreibt die Decode-Intensitaet als AI = (n·H_kv/(d·h) + 1/b)^-1. MQA teilt
  den ersten Summanden durch die Kopfzahl, nicht die Summe, also ist der Deckel b·n/d + 1 - bei
  d = 2.048, h = 32, n = 4.096, b = 5 sind das 11 gegen eine Kopfzahl von 32. Geliefert werden
  8,381. Die Lehre fuer jede weitere Karte dieser Art: Wenn ein Mechanismus an genau einem Term
  einer Summe zieht, ist die interessante Zahl nicht sein Faktor, sondern der Punkt, an dem der
  andere Term uebernimmt (hier H_kv = d·h/(n·b) = 3,2, zwischen zwei Teilern von h). Und der
  Deckel gehoert als Ungleichung in den Guard: `ceilFactor < h` ist die Pointe und muss
  scheitern, wenn jemand die Zahlen so waehlt, dass sie verschwindet.
- **Die Grenze eines Modells gehoert aus dem anderen Modell gelesen, nicht abgeschrieben.** Der
  Fallstrick der neuen Karte behauptet, dass die aeltere Lecture-10-Karte
  `attention-arithmetic-intensity` (AI_attn = S·T_q/(S+T_q)) H_kv nicht enthaelt und MQA deshalb
  prinzipiell nicht unterscheiden kann. Der Guard liest expr, latex, read, dims und vars *jener*
  Karte in beiden Sprachen; schreibt jemand dort H_kv hinein, faellt er aus. Eine Grenze, die nur
  in der Prosa der einen Karte steht, veraltet still, wenn die andere sich aendert.
  Siehe [[cs336-mutation-test-blind-spots]].
- **`expr` ist das einzige Formelfeld, das ohne Escaping ins Markup fliesst (v133).**
  `formulaMarkup` ist `String(f.expr).replace(/ /g," ")` und landet in
  `<div class="formula-display">`. Ein nacktes `<` vor einem Buchstaben oeffnet ein Tag: Ein
  Parser nimmt alles bis zum naechsten `>` als Bogus-Element und schluckt dabei auch das
  `</div>`. `cascade-yield` brach dadurch sichtbar bei `(∏_{j` ab. Konvention ist `&lt;`
  (autoregressive, perplexity, triton-grid-mask, sft-loss) - sie war tragend und unerzwungen.
  Guard `expr markup safety` prueft die Klasse und verlangt zusaetzlich, dass die Karten mit
  echtem Vergleich die Entity behalten, sonst wacht die Regel ueber einer leeren Menge.
- **Eine separator-blinde Zahlenpruefung wird falsch, sobald eine Karte mehr Nachkommastellen
  bekommt.** Die Tausender-Folge aus v132 (`\d{1,3}(?:[.,]\d{3})+`) las das deutsche `0,0625`
  als gruppierte Zahl `0,062` mit uebriger 5 und meldete Zahlen, die die Karte nie druckte. Eine
  solche Pruefung muss je Sprache nur deren Gruppentrenner kennen und eine Fundstelle am
  Dezimaltrenner abweisen. Umgekehrt gilt: exakte Gleichheit ist das falsche Instrument fuer
  Summen wie `2 + 0,2`; eine korrekte Modellzusicherung scheitert sonst an ihrer eigenen
  Binaerrundung. Toleranz 1e-12 relativ, aber belegen, dass sie enger ist als der kleinste
  Unterschied, den die Karte behauptet. Siehe [[cs336-guard-verification-lessons]].

## Warum die Gerade gerade ist (v136)

- Lecture 9 folienweise abgeglichen. Die Luecke war die Begruendung des Potenzgesetzes
  (Folien 16-20), nicht ein Fit: Karte `estimation-rate`, Guard `card estimation rate`.
- Lehre: eine Folie, die zwei Formeln am selben Beispiel zeigt, kann blind fuer ihren Unterschied
  sein - 1/d und 2/(d+2) fallen genau bei d = 2 zusammen. Beispielwert so waehlen, dass die
  Lesarten sich trennen, und die Koinzidenz im Guard als einzig beweisen.
- Abgeglichen: Lectures 3, 4, 5, 7, 9. Offen: 11, 15, 16.

## Woher die μP-Tabelle kommt (v137)

- Lecture 11 folienweise abgeglichen. Die Luecke war die Herleitung von μP (Folien 38-42), nicht
  die Tabelle der Folie 44: Karte `mup-derivation`, Guard `card mup derivation`.
- Lehre: Θ-Regeln mit min(·) sind Wachstumsaussagen. Wer feste Dimensionen (Vokabular) als Zahl
  einsetzt, kippt genau die Rollen, an denen sie haengen. Im Guard in Exponenten der Breite rechnen.
- Eine Tabelle, die zu einer bestimmten Annahme gehoert (hier Adam), belegt man, indem die
  Alternativregel sie *nicht* reproduzieren darf.
- Abgeglichen: Lectures 3, 4, 5, 7, 9, 11. Offen: 15, 16.

## Woher DPO kommt (v138)

- Lecture 15 folienweise abgeglichen. Die Luecke war die Herleitung von DPO aus dem RLHF-Ziel
  (Folien 56-58: geschlossene Optimalpolicy, impliziter Reward, Z(x) faellt im Paar heraus,
  Gradient gewichtet mit dem Vorhersagefehler): Karte `dpo-derivation`, Guard `card dpo derivation`.
- Lehre: wenn eine Konzeptseite eine Herleitung nur in einem Satz erwaehnt, ist das dasselbe
  Signal wie eine fehlende Zahl - qualitative Aussage ohne Rechnung.
- Lehre fuer Guards: ein Token wie „10,5-mal“ ohne „kleiner/groesser“ prueft den Betrag, nicht die
  Richtung; die Mutation „kleiner -> groesser“ entkam.
- Abgeglichen: Lectures 3, 4, 5, 7, 9, 11, 15. Offen: 16 (seit v140 erledigt).

## Schnellpfad 80/20 (v139)

- Produktentscheidung des Nutzers: neben dem Kursweg ein Assignment-Pfad nach Pareto 80/20.
  Langwierige Details (GPU-Laeufe, Leaderboards, Messreihen, Laeufe ueber grosse Korpora,
  Erkundung) fallen weg, stehen aber offen mit Grund da. Kurzcheck vor jeder Station; ob eine
  Station "kann ich" ist, entscheidet der Nutzer selbst - kein Score, keine Freischaltung.
- Bewusst nicht: Kalenderwochen, nanoGPT vor A1, Interview-Drill.
- Invariante, die der Guard `quick path` haelt: jedes der 124 Handout-Probleme ist genau einmal
  Kern oder in `QUICK_PATH.later`; Abdeckungszahlen werden gerechnet, nie getippt.

## Shortcut: dritter Weg fuer Systems und Interview (2026-12-10)

- Produktentscheidung des Nutzers: neben Kursweg und Schnellpfad ein noch schnellerer Weg nach einem
  eigenen 4-Wochen-80/20-Plan (Interview- und Praxiswert, 6-8 h je Woche). Die Entscheidung von v139
  "bewusst kein Interview-Drill" gilt damit nur noch fuer den Schnellpfad; beide alten Wege bleiben.
- Umsetzung: `SHORTCUT_PATH` mit vier Etappen statt Kalenderwochen (Stunden nur als Orientierung),
  Kurzcheck und "kann ich" wiederverwendet; Fortschritt teilt `user.quickPath`, daher Praefix `sc-`.
- Am Plan korrigiert: A1 hat weder GQA noch KV-Cache; ohne Aequivalenztest Prefill+Decode = voller
  Forward bleibt der RoPE-Offset im Decode unsichtbar; 6ND/MFU/Chinchilla fehlten; Disaggregation und
  Goodput stammen aus dem DistServe-Blog (Hao AI Lab), nicht vom vLLM-Blog.
- Referenzrechnung Llama 3 70B auf H100: 70,55 Mrd. Parameter, 320 KiB KV je Token, Decode-Knick
  bei B = 295, der Cache ueberholt die Gewichte bei 4k schon ab B = 105, Chinchilla-Pretraining auf
  64 GPUs bei 40 % MFU 273 Tage. Guard `shortcut path` rechnet alle Zahlen nach (Mutationstest 40/40).
- Benennung (Nutzerentscheidung 2026-12-10): der Schnellpfad heisst in der Oberflaeche jetzt
  "Regulaerer Pfad" / "Regular path", nur der Shortcut heisst Shortcut. Interne Ids bleiben
  (`quick`, `QUICK_PATH`, `user.quickPath`), damit gespeicherter Fortschritt gueltig bleibt.
- NVLink-Falle: NVIDIAs 900 GB/s fuer H100 zaehlen beide Richtungen (18 Links x 25 GB/s je
  Richtung = 450 GB/s); gegen 400-Gbit/s-InfiniBand (50 GB/s je Richtung) ist der Abstand 9x, nicht
  18x. Der Guard rechnet deshalb mit 18 * 25e9.

## Eine Sonde sieht nur, was sie bewegt (v195)

- Das Lab `causal-invariance` behauptete bis v194, „nach Softmax maskiert“ sei vollkommen kausal und der
  Invarianztest finde es nicht; der Guard zertifizierte das. Ursache: Q und K hingen im Spielzeugmodell
  allein an der Position, also bewegte die Sonde nur den Value. Mit Keys aus dem Token faellt die
  Variante bei jeder Sondenposition durch, weil der Nenner jeder frueheren Zeile den Score gegen den Key
  an p enthaelt (kleinster Ausschlag 2,284e-3, groesster 6,92e-2).
- Stabile Regel fuer Test-Labs: bevor ein Lab sagt "Test X findet Fehler Y nicht", pruefen, ob das
  Spielzeugmodell die Abhaengigkeit ueberhaupt besitzt, ueber die Y leckt. Eine fehlende Abhaengigkeit im
  Modell sieht aus wie eine Blindheit des Tests.
- Seit v195 zeigt das Lab drei Lesarten (woertlich: Token und alle frueheren Positionen; nur Value; nur
  p - 1): woertlich findet der Test jeden Fehler mit Urteil, jede Verkuerzung verliert einen anderen.
- Verwandt: ein Aequivalenztest (Prefill + Decode gegen vollen Forward) prueft Konsistenz zweier Wege,
  nicht Korrektheit - ein gemeinsamer Fehler wie die vergessene Skalierung bleibt unsichtbar
  (Shortcut-Etappe 1, Loesungsskizze Zeile 5).

## Kimis Laengenreward (v140)

- Lecture 16 folienweise abgeglichen; damit sind alle acht Folien-PDF-Lectures durch. Die Luecke
  mit Rechnung war Folie 55 (Kimi K1.5, Laengenreward relativ zur Gruppe, falsche Antworten
  min(0, lambda)): Karte `kimi-length-reward`, Guard `card kimi length`.
- Ein Token, das auf eine Ziffer endet, muss auch die Zahl beenden: "= 0" ist Praefix von
  "= 0.125". Zwei Fixtures waren ohne diese Grenze blind.
- `card numerals` kennt jetzt eine Produktnamen-Klasse (Version direkt an einem Grossbuchstaben,
  z. B. "K1.5"), bestaetigt nur, wenn der englische Zwilling denselben Namen schreibt.

## Die Reihenfolge der Tiles, nicht ihre Zahl (v141)

- **Trace-Lectures als Abgleichsquelle: der `main()`-Index traegt, die Koerper nicht.** Die neun
  Trace-PDFs liefern vollstaendig ihre 86 Abschnittsnamen, aber nur die ersten rund drei
  Abschnittskoerper je Lecture sind ausgedruckt (hoechste Zeilennummer 419-988). Der Index taugt
  darum zur Abdeckungspruefung, die Suche nach einer fehlenden *Rechnung* nur in den gedruckten
  Koerpern. Dort ist die Trefferquote hoch, weil die gedruckten Abschnitte die zahlendichten sind.
- **Lecture 6, "Leveraging L2 cache": Ladungen sind ein Umfang, Ergebnisse eine Flaeche.** Eine
  Gruppe von G_M × G_N Ausgabe-Tiles laedt (G_M + G_N) · K_t Tiles und stellt G_M · G_N her. Bei
  fester Flaeche minimiert das Quadrat den Umfang, und zeilenweise ist das duennste Rechteck (1 × g)
  — daher 9 + 81 = 90 gegen 27 + 27 = 54 bei K_t = 9, Faktor (1 + g)/(2·√g). Karte
  `tile-group-order`, Guard `card tile group order`. **Das ist eine dritte, unabhaengige Achse**
  neben `tile-wave-quantization` (wie viele Tiles) und `global-memory-traffic` (wie viele Bytes je
  Lesezugriff): *in welcher Reihenfolge* dieselben Tiles laufen. Die Arithmetik aendert sich nicht.
- **Lehre fuers Fach: das Optimum einer Formel ist nur so frei wie ihre Variablen.** Das Quadrat
  gewinnt nur, solange beide Seiten frei sind. Deckelt das Gitter eine Seite — eine Ausgabematrix,
  die 2 Tiles breit ist —, dann *verliert* das Quadrat 2 × 2 gegen die hohe Gruppe 32 × 2
  (1 · K_t gegen 0,53125 · K_t, Untergrenze K_t/2). Wer bei einer Extremalaussage den
  Zulaessigkeitsbereich nicht mitschreibt, lehrt die Regel und nicht ihre Grenze.
- **Blindstelle der Quelle, neue Prueffrage: traegt das Beispiel der Folie eine Koinzidenz, die
  eine Fehllesung bestaetigt?** Lecture 6s Gitter ist quadratisch, also K_t = g = 9. Wer K_t fuer
  die Gruppengroesse haelt, rechnet (3+3)·9 = 54 — die Zahl der Folie. Eine Karte, die nur dieses
  Beispiel rechnet, zertifiziert den Irrtum. Abhilfe ist eine zweite Konfiguration, die die beiden
  Groessen trennt (K_t = 4: 40 gegen 24), **und** ein Guard, der verlangt, dass die Fehllesung die
  Folienzahl noch reproduziert — sonst wacht die Verteidigung ueber einer leeren Menge.
  Siehe [[cs336-mutation-test-blind-spots]].
- **Eine Symmetrie des Modells gehoert in beide Richtungen in den Guard.** L ist symmetrisch in
  G_M und G_N, kann also 2 × 4 nicht von 4 × 2 unterscheiden. Das ist korrekt und steht als Grenze
  in der Karte; der Guard beweist die Gleichheit von L *und* verlangt, dass die Aufteilung je
  Matrix sich beim Transponieren sehr wohl bewegt — sonst waere die Grenze breiter als behauptet.
- **Abgeglichen und abgedeckt befunden** (kein Handlungsbedarf): L17s Baseline-Beispiel
  (11/9/0/2, Streuung 5,323 → 1,155) ist in `baseline-variance` tiefer behandelt als in der
  Lecture; L10s Accelerator Intensity 989e12/3,35e12 = 295 steht in `roofline`. Bewusst
  qualitativ gelassen: L17s k3-Schaetzer E_p[q/p − log(q/p) − 1] fuer die KL — A5 verlangt
  nirgends eine KL, also Lecture-Stoff ohne Assignment-Bezug.

## Die Herleitung, die A1 auf A3 verschiebt (v142)

- **Eine Quelle kann eine Begruendung ankuendigen und nie liefern.** A1 §3.3.1 schreibt
  σ² = 2/(d_in+d_out) vor, nennt „vanishing or exploding gradients" als Grund und sagt: „we will
  save the details for assignment 3" - A3 enthaelt dazu nichts. Lecture 2 rechnet die eine Haelfte
  (std = 1 bei 16384 Eingaengen, Ausgabe „scales as sqrt(input_dim)") und nennt die Korrektur
  selbst „Xavier initialization"; „Xavier" kam im Markup null Mal vor. **Neue Prueffrage fuer den
  Abgleich: verschiebt das Handout eine Begruendung auf ein spaeteres Assignment?** Dort steht sie
  dann meist nicht, und die Luecke ist belegt, nicht vermutet.
- **Eine Schraube, zwei Enden.** f = d_in·σ² vorwaerts, b = d_out·σ² rueckwaerts; σ verschiebt
  beide immer gemeinsam, denn f/b = d_in/d_out steht durch die Form der Tabelle fest. A1s Regel ist
  genau das σ mit f + b = 2 - **kein Varianzerhalt, sondern eine Mittelung**, und sie gibt vorwaerts
  genau den Faktor her, den sie rueckwaerts gewinnt (bei 16384 → 32: 1,4128345 in beide Richtungen).
  Karte `init-variance`, Guard `card init variance`. Das Lab `init-scale` rechnete den
  Vorwaertsfaktor schon; der **Rueckweg** fehlte, und damit die Antwort auf die Frage, die das Lab
  selbst aufwirft.
- **Die Koinzidenz saß in der naheliegenden Beispielwahl:** auf einer quadratischen Tabelle gibt die
  Regel f = b = 1, und dort sind „erhaelt die Varianz" und „f + b = 2" derselbe Satz. Ein Beispiel
  mit d_in = d_out haette das Gegenteil seiner eigenen Pointe gelehrt. Siehe
  [[cs336-mutation-test-blind-spots]].
- **Ein Guard-Token aus einem Literal prueft den Text, nicht das Modell.** Die erste Fassung tippte
  die Zahlen der Karte in die Pruefliste; drei Mutationen *am Modell des Guards* gingen dadurch
  durch. Alle Zahlen kommen jetzt aus dem gerechneten Modell (`+f.toFixed(7)`), die einzigen
  Literale sind die zwei, die die Lecture selbst druckt.
- **Eine Mutation gehoert in die Datei, die der Lauf liest.** Drei Mutationen galten als entkommen,
  weil sie in `scripts/check-i18n.mjs` standen, waehrend die Schlankfassung `scripts/_slim.mjs`
  lief. Vgl. [[cs336-guard-suite-slim-harness]].
- **Der Primer-Fallback ist eine Schwelle, nicht eine Konstante.** Solange eine Lecture **keine**
  Formel eines Konzepts kuratiert, erreicht `c.formulas[0]` die erste Karte; mit der **ersten**
  kuratierten Karte faellt der Fallback weg und alle uebrigen Karten des Konzepts verlassen den
  Lernpfad. Eine neue Karte auf einer Lecture zu kuratieren heisst darum, die vorhandenen
  mitzukuratieren - die Umkehrung der v123-Lehre.

## Welche Bytes eine Bandbreitenzeile zaehlt (v143)

- **Eine Lecture kann sich in zwei Nachbarzeilen selbst widersprechen.** Lecture 8s
  `benchmarking()` zaehlt beim All-Reduce sent_bytes = size·2·(d−1) und teilt durch d·duration -
  das ist exakt die Busbandbreite. Die Reduce-Scatter-Zeile („no 2x here") zaehlt dagegen die
  **Ausgabe** (ein Shard, S_in/d) und druckt damit β/d: bei d = 4 und β = 450 GB/s 105 statt 419.
  **Prueffrage fuer Messcode: zaehlen zwei Zeilen, die dieselbe Groesse drucken, dieselbe Art von
  Bytes?** Die eine korrekte Zeile ist dann der Massstab fuer die andere. Karte `collective-busbw`,
  Guard `card collective busbw` mit einem echten Ring-Simulator nach A2 §8.1.
- **Bei d = 2 faellt der Fehler mit seiner Fehldeutung zusammen:** β/d = β/2 ist genau das
  „fehlende 2x", von dem der Kommentar spricht. Das Beispiel muss darum bei d ≥ 3 sitzen; der Guard
  zeigt das Koinzidenz-Praedikat bei d = 2 sehend, statt es nur bei d = 4 schweigen zu lassen (eine
  Negativpruefung ohne Sehnachweis ueberlebte ihre eigene Mutation).
- **Eine Lecture-Einordnung kann aus dem Assignment statt aus der Lecture geschrieben sein.** Die
  l08-`plain` versprach DDP-Buckets, Overlap, ZeRO und FSDP; die vollstaendig gedruckte Trace
  enthaelt nichts davon (Overlap nennt sie als fehlend, FSDP „not used in this course"). Beim
  Trace-Abgleich daher auch die Einordnung gegen die Abschnittsliste halten, nicht nur die Formeln.

## Welches Paar gewinnt (v144)

- **Ein Beispiel kann in jeder Runde einen Gleichstand haben und trotzdem blind fuer die
  Tie-Regel sein.** Lecture 1s „the cat in the hat" hat drei Gleichstaende (4, 3, 2 Paare), aber
  das zuerst gezaehlte Maximum ist jedes Mal auch das groesste. **Prueffrage: waehlt die falsche
  Regel hier zufaellig dasselbe?** Erst A1s `bpe_example` trennt sie (e+s gegen s+t in Runde 1).
- **Tupelordnung ist nicht die Ordnung der Verkettung.** `first+second` vergleicht „li" gegen
  „led" und laesst (l,i) vor (le,d) gewinnen; als Tupel entscheidet le gegen l, und das Praefix ist
  kleiner. A1s Illustration (B,ZZ)/(BA,A) existiert genau dafuer. Der App-Trainer `crTrainBpe` und
  die Guard-Referenz trugen denselben Fehler - eine zweite Eintipperei ist keine Referenz. Die
  Referenz in `card bpe merge rule` vergleicht Bytecodes selbst und ist an zwei von A1 gedruckten
  Ausgaben verankert (Regex-Zerlegung, zwoelf Merges).
- **Ein Fehler, der keine angezeigte Zahl bewegt, faellt keinem Wert-Guard auf.** Die Tokenzahlen
  des Labs blieben bei falscher Merge-Reihenfolge gleich; gesehen hat es erst der Vergleich der
  Merge-*Listen* gegen eine unabhaengige Referenz.

## Wann der Engpass spart (v145)

- **Ein Engpass ist eine Rangschranke, keine Sparmassnahme an sich.** fastText faktorisiert die
  V×K-Tabelle in E [V,H] und U [K,H]; das spart nur fuer H < VK/(V+K), und diese Grenze liegt immer
  unter K. Bei vielen Klassen (Spracherkennung, 176) lohnt es, beim Qualitaetsfilter (K = 2) nie.
- **Bei zwei Klassen zaehlt nur die Logit-Differenz.** Weil der Mittelwert linear ist, faellt sie
  auf w = E·(u_gut − u_schlecht), eine Zahl je Fach: jeder zweiklassige fastText ist fuer jedes
  H ≥ 1 dieselbe logistische Regression. Fuer A4 `quality_classifier` ist die Dimension nicht der
  Regler; Merkmale, Faecherzahl und Daten sind es. Lecture 14 sagt das als „just a linear
  classifier (H = K = 2)" ohne Rechnung - und H = K = 2 kostet genau vier Parameter mehr.
- **Eine Toleranzpruefung braucht ihren Sehnachweis durch dasselbe Praedikat.** Die
  Kollaps-Pruefung in `card fasttext bottleneck` ueberlebte zuerst eine aufgeweichte Toleranz,
  weil sie nie ein falsches Modell sah. Erst als die Fixture (Summe statt Mittelwert) durch
  *dieselbe* Funktion lief, wurde jede Aenderung am Praedikat gefangen.
- **Trace-Hebel abgeschlossen:** L12, L13, L14 sind vollstaendig gedruckt und jetzt abgeglichen;
  mit L01, L02, L06, L08, L10, L17 sind alle neun Trace-Lectures durch.


## Das SGD-Spielzeug als Vorhersage (v146)

- **Ein Experiment mit isotropem Loss ist eine Rechnung.** A1s `learning_rate_tuning` laeuft auf
  `(weights**2).mean()`: jeder SGD-Schritt multipliziert alle Gewichte mit derselben Zahl
  f_t = 1 − α/(50·√(t+1)), der Loss mit f_t², und die zufaellige Initialisierung kuerzt sich.
  Karte `sgd-lr-toy`. Die Kante liegt bei 100, nicht bei 1 - der Mittelwert teilt die Kruemmung
  durch n = 100. Bei 1e2 bleibt der zweite Wert exakt gleich (f_0 = −1, Spiegelschritt) und L_4 = 0;
  wer nur die ersten Werte sieht, liest Stillstand statt der schnellsten Rate.
- **Handout-Hebel begonnen:** Kernprobleme der Schnellpfad-Stationen gegen Karten und Labs.
  Bewaehrt: nach den Bezeichnern der Rechnung greppen (`√(t+1)` null Treffer), nicht nach dem
  Themenwort (die Divergenzschwelle stand schon in `stability-edge`, fuer ein anderes Problem).
  Offene Kandidaten: A2 `alternate_ring_all_reduce`, A1 `unicode1`.
- **Mutationstest: ein Mutant, der eine Rechnung durch ihr Ergebnis ersetzt, ist aequivalent.**
  `tStable = 99` statt der Suche, oder `<=` gegen `<` genau am Gleichstand |f| = 1, kann kein Guard
  fangen; solche Mutanten aussondern und benennen, nicht als Luecke zaehlen. Eine Assertion, die
  nur bestaetigt, was ein aus dem Modell abgeleitetes Token schon verlangt, ist redundant - ihr
  Mutant entkommt zu Recht; streichen statt Fixture bauen.


## Der alternative Ring als Zaehlung (v147)

- **Schritte und Bytes je Schritt sind zwei Zaehlungen.** A2s `alternate_ring_all_reduce` braucht
  nur N−1 Schritte statt 2·(N−1), sendet aber je Schritt S statt S/N: (N−1)·S/W, N/2-mal langsamer
  als Reduce-Scatter plus All-Gather. Bei N = 2 fallen beide zusammen - der blinde Fall. Karte
  `alternate-ring-allreduce`; gewinnen kann er nur latenzgebunden, fuer S < τ·W·N/(N−2).
- **Notationskollision zwischen Karte und Handout ist eine eigene Lueckenart.** `ring-allreduce`
  nennt die Rankzahl W, A2 §8.1 die Bandbreite W. Wer eine Antwort aus der Karte uebernimmt,
  rechnet in falschen Einheiten; die neue Karte warnt in dims und pitfall, der Guard prueft es.
- **Eine "letzte Karte"-Zusicherung eines aelteren Guards bricht mit jeder neuen Karte im selben
  Konzept.** Statt sie zu loeschen: auf "nur spaetere, namentlich genannte Karten duerfen folgen"
  lockern - dann bleibt die Reihenfolgeaussage pruefbar.


## Wie viele Bytes ein Zeichen kostet (v148)

- **Eine Differenz kann sich kuerzen, wo die Summen unvergleichbar aussehen.** Gegen UTF-16 kosten
  die 2-Byte- und die 4-Byte-Gruppe in UTF-8 dasselbe und fallen exakt weg:
  **len_16 - len_8 = n1 - n3**, len_32 - len_8 = 3n1 + 2n2 + n3. UTF-8 ist darum genau dann
  kuerzer, wenn ein Text nicht mehr 3-Byte-Zeichen als ASCII-Zeichen hat - auf reinem Kana gewinnt
  UTF-16 (15 gegen 10). Karte `utf8-byte-width`. **Die Groesse ist das schwaechste Argument fuer
  UTF-8, weil es das einzige ist, das vom Text abhaengt**; es traegt dichtes Bytealphabet
  (0 statt 50 % / 75 % Nullbytes), Selbstsynchronisation und das Fehlen einer BOM.
- **Eine Antwort auf „warum X und nicht Y" ist erst geprueft, wenn der Fall gerechnet ist, in dem
  X verliert.** A1s unicode2 (a) empfiehlt den Vergleich selbst; wer nur die Dateigroesse anfuehrt,
  hat die Frage fuer CJK-Text falsch beantwortet.
- **Null Treffer fuer die Gegenstuecke einer Vergleichsfrage sind der haerteste Lueckenbeleg.**
  `UTF-16` und `UTF-32` kamen im ganzen Markup null Mal vor, obwohl ein 3-Punkte-Problem genau
  diesen Vergleich verlangt. Prueffrage fuer den Handout-Abgleich: **nennt das Problem Alternativen,
  und kommen die ueberhaupt vor?**
- **Eine Konstante, die zweimal dasteht, ist gegen Mutation blind.** Die Obergrenze U+10FFFF stand
  in der Klassentabelle und in jeder Sweep-Schranke; eine falsche Tabelle rutschte durch, weil die
  Sweeps ihre eigene Zahl trugen. Eine Schranke gehoert aus der Tabelle gelesen, mit einer externen
  Quelle als Zeugen (hier: `String.fromCodePoint` muss fuer das Maximum gehen und fuer Maximum + 1
  werfen). Vgl. [[cs336-corpus-derived-checks]].
- **Eine zweite Tabelle, die dasselbe sagt, ist auch dann ein Fehler, wenn sie stimmt.** Die
  Bytebreite stand im Decoder als eigene Hex-Kette neben der Klassentabelle. Der Mutant entkam, und
  **sein Grund war messbar**: beide Decoder weichen auf 155.904 von 327.680 Folgen ab, aber nur im
  *Fehlergrund*, nie im Urteil - ueber ein Urteil, das keine App-Aussage betrifft. Richtig ist, die
  Breite aus der Prefixregel der einen Tabelle abzuleiten, nicht einen Guard um den Fehlergrund zu
  bauen. Vgl. [[cs336-mutation-test-blind-spots]].
- **Ein Guard, der `includes` je Token prueft, ist blind fuer Vertauschungen.** „21" und „20"
  einzeln vorhanden heisst nicht „21 statt 20"; eine Reihenfolgeaussage braucht ein geordnetes
  Praedikat oder die ganze Phrase im Token. Ebenso: **eine nackte Zahl prueft nichts, wenn der Satz
  sie noch anderswo traegt** - „Zusammen 13 Codepunkte" ueberlebte, weil spaeter „13·2 = 26" steht,
  und „genau 50 % zu 50 %" ueberlebte die Mutation seiner ersten Haelfte.
- **`dims`, `vars` und `intuition` sind leicht ungeprueft.** Drei Inhaltsmutationen gingen durch,
  weil der Guard nur expr, example, pitfall und Antwortschluessel las. Beim Tokenisieren einer neuen
  Karte alle Felder durchgehen, die eine Zahl oder eine Mengenangabe tragen - und die Gelegenheit
  nutzen: aus „welche Klassen kuerzen" und „welche muessen leer sein" wurden zwei neue Ableitungen,
  die die Karte vorher nur behauptete.
- **Ein Mutant, der nur eine Assertion abschaltet, ohne einen Defekt einzufuehren, ist bei
  korrekten Daten per Konstruktion nicht fangbar** - solche verwerfen, nicht als Luecke zaehlen.
  Mutiert wird das *Modell* des Guards, nicht seine Zusicherungen. Ein toter Ausdruck faellt dabei
  auf (`& 0xff` auf Werten unter 256, nachgemessen 0 Unterschiede): streichen statt pruefen.
- **Eine neue Karte gehoert nicht immer ans Ende.** `utf8-byte-width` steht im Konzept `unicode`
  und in l01 vorn, weil das Handout so ordnet (A1 §2.1-2.2 vor §2.4) und weil `compression-ratio`
  schon in UTF-8-Bytes zaehlt; damit wird sie auch der Primer des Konzepts. Die Konvention aus
  [[cs336-audit-status]] ist eine Voreinstellung, keine Regel - aber die Abweichung gehoert in den
  Guard geschrieben, sonst liest der naechste Lauf sie als Fehler.

## v149 - Hebelarm der Extrapolation, und der Zahlen-Sweep als Hebel

- **Der Handout-Hebel auf Stationsebene ist durch.** Vier Kandidaten vorab geprueft und geschlossen
  gefunden: A1 `transformer_accounting` (das Lab `transformer-ledger` traegt (a) bis (e)),
  A2 `gradient_checkpointing` (`checkpoint-segments` rechnet beide Teile samt rho = c/r),
  A5 `derive_difficulty_reweightings` (`advantage-normalizers` Modus B) und A5 `baseline_calcs`
  (`baseline-variance`, bis b* = 1-p mit Varianz null). Wer den naechsten Kandidaten aus der
  Vorgaengernotiz nimmt, sollte ihn zuerst gegen die Flaechen pruefen, bevor er baut.
- **Der neue Hebel ist der mechanische Zahlen-Sweep:** jede auffaellige Zahl aller fuenf Handouts
  (Dezimalzahlen, Exponentialschreibweise, Ganzzahlen ab vier Stellen) gegen das Markup halten, in
  beiden Schreibweisen. Ertrag: fast nur arXiv-IDs und Jahreszahlen - und ein echter Fund, naemlich
  dass A3s `chinchilla_isoflops` die Vorhersage bei 10^23 und 10^24 FLOPs verlangt und beide Budgets
  null Mal vorkamen. Vgl. [[cs336-metric-is-a-suspicion]].
- **Bei einer Extrapolation ist nicht die Groesse eines Fehlers die Frage, sondern ob er bei jedem
  Messpunkt derselbe ist.** Ein Hoehenfehler des Fits wird eins zu eins weitergetragen, ein
  Steigungsfehler mit dem Hebelarm in Dekaden multipliziert. Dieselbe Quantisierung ist deshalb als
  Hoehenfehler 25 % und als Steigungsfehler bei 10^24 ein Faktor 10,7 wert.
- **Ein stabiler argmin ist kein genauer.** Stabilitaet und Quantisierung sind zwei Eigenschaften
  derselben Auswahl: A3s eigene Profile trennt ein Lossabstand von 0,4426, der argmin ist also
  unverrueckbar - und traegt den Gitterfehler trotzdem. Wer Stabilitaet prueft, bekommt ein
  beruhigendes Ja.
- **Der Drehpunkt gehoert zur Fehlerrechnung.** Eine Kleinste-Quadrate-Gerade dreht um den
  Log-Schwerpunkt ihrer x-Werte; ein Hebelarm, der vom kleinsten Messpunkt aus gezaehlt wird,
  ueberschaetzt den Fehler. Und mehr Spannweite senkt **nicht** den schlechtesten Steigungsfehler
  (der haengt an Zellbreite und Gitterlage), sondern den typischen - und den Arm nur, wenn nach oben
  erweitert wird. Beide Richtungen gehoeren in den Guard, vgl. [[cs336-corpus-derived-checks]].
- **Eine hergeleitete geschlossene Form fuer einen Quantisierungsdrift kann falsch sein, wo ein
  Sweep recht hat.** Die Zweipunkt-Algebra gab 0,1057, der gemessene schlechteste Fall ueber sechs
  Budgets 0,1197. Das Verfahren simulieren statt seinen Fehler ableiten - und die Kontrolle ist
  dabei das konkurrierende Verfahren selbst (Hoffmanns Parabelscheitel holt den Exponenten exakt
  zurueck und fixiert damit das Gitter als Ursache).
- **Die Schlankfassung muss nach jeder Guard-Aenderung neu gebaut werden**, sonst meldet der
  Mutationstest jede neu eingefuegte Pruefung als entkommen. Ein ganzer Durchlauf ging dafuer
  verloren. Vgl. [[cs336-guard-suite-slim-harness]].
- **Ein Phrasen-Token, das ein frueheres Token enthaelt, bricht die Reihenfolgepruefung.** Steht
  „3,1623" als eigenes Token vor „Verhaeltnis ist 1 statt 3,1623", findet der Cursor die Zahl zuerst
  und die umschliessende Phrase danach nie. Die Phrase **ersetzt** die nackte Zahl, sie folgt ihr
  nicht.
- **Ein `nth`-Treffer im Mutationstreiber kann eine andere Fundstelle erwischen als gemeint.**
  „mal 10^a sein" stand in der Konzept-Antwort *und* im Kartenbeispiel; die scheinbar entkommene
  Mutation pruefte die erste Stelle. Eine entkommene Mutation zuerst danach befragen, wo sie
  wirklich zugeschlagen hat. Vgl. [[cs336-mutation-test-blind-spots]].
- **Ein Prosa-Regex scheitert, wenn dasselbe Wort im selben Feld zu anderem Zweck wiederkehrt.**
  `Parabelscheitel` stand in Schritt (1) als Bezugspunkt und in Schritt (5) als Kontrollverfahren,
  `Versatz` und `Winkel` kehren im selben Absatz als `mitwandernder Versatz` und `Winkelfehler`
  wieder. Auf die tragende Phrase verankern, nicht auf das Wort.

## v150 - Dieselbe Streuung, zwei entgegengesetzte Antworten

- **Ein geteiltes Messinstrument ist zweimal etwas vollkommen Verschiedenes.** A3 misst alle
  Validierungsverluste auf **demselben festen** Set von 2^18 Tokens. Beim *Ordnen* zweier Laeufe
  ist das ein Vorteil: Der gemeinsame Anteil kuerzt sich im Abstand heraus (bei r = 0,8 ein Faktor
  1,5811 gegenueber dem absoluten SE). Bei der *gemeldeten* Zahl, die gegen ein anderes, groesseres
  Set verglichen wird, ist genau dieser gemeinsame Anteil der Fehler, der bleibt. Entschieden wird
  das **nicht von der Groesse der Streuung**, sondern davon, ob die Messung geteilt wird - und die
  Paarung kauft erst oberhalb von r = 0,5 ueberhaupt etwas, weil dort √(2(1−r)) = 1 ist.
- **Ein freier additiver Offset im Fit absorbiert einen geteilten Messfehler vollstaendig.** Weil
  alle Fitpunkte dieselbe Abweichung tragen, wandert sie restlos in das gefittete E, laesst γ und A
  bitgenau unberuehrt und taucht eins zu eins in der vorhergesagten Loss wieder auf. Das ist ein
  Hoehenfehler im Sinne von [[cs336-extrapolation-lever-arm]], und deshalb entfernen ihn weder mehr
  Laeufe noch mehr Budget noch mehr Spannweite. Die Gegenprobe gehoert dazu: Derselbe Versatz am
  *alten* E verbiegt die Steigung sehr wohl - ohne sie waere die Absorptionsaussage leer.
- **Eine Tokenzahl ist keine Stichprobengroesse.** Fuer ein Mittel ueber K Sequenzen von je m
  Tokens ist Var = σ²/(Km)·(1+(m−1)ρ). Die beiden Enden trennt exakt √m, bei A3 also 22,6274, und
  der naive Nenner ist nur bei ρ = 0 richtig - dem Fall, den Text sicher nicht erfuellt. Die
  Genauigkeit haengt damit an der **Sequenzlaenge**, nicht an der Tokenzahl.
- **A3s eigene Zahlen koennen die Verwechslung verstecken, gegen die die Karte geschrieben ist:**
  √262.144 = 512 = m = K. Drei einander widersprechende Regeln liefern dieselbe Zahl. Wo das
  passiert, braucht die Karte einen **Zwilling mit anderen Zahlen** (hier m = 128), und der Guard
  muss die Koinzidenz **messen** statt sie zu erwaehnen - vgl. [[cs336-mutation-test-blind-spots]].
- **Eine Prosapruefung muss auf dem Feld stehen, das die Mutation trifft.** Zwei Mutationen
  entkamen, weil die Richtungswoerter und das entscheidende Kriterium nur in `pitfall` und
  `intuition` verlangt waren - getroffen wurde aber der **Antwortschluessel**, der dieselben Saetze
  traegt. Ein Satz, der in zwei Feldern steht, braucht in beiden einen Anker.
- **Suchaliase sind ungehalten, wenn sie keine Zahl tragen.** Sie sind der einzige Weg aus der
  Formelsuche zur Karte, und kein zahlengetriebener Guard bemerkt ihr Kuerzen. Ein paar Begriffe
  namentlich verlangen.
- **Eine Zusicherung „die letzte / das letzte Element" ist eine Bequemlichkeit, keine Aussage.**
  Zwei v149-Pruefungen brachen, als v150 hinten anfuegte. Richtig gehalten wird, dass die Karte
  **nicht die erste** ist (die erste ist der Primer) und hinter ihrer Bedingung steht; Nachfolger
  sind erlaubt, aber **namentlich**, damit eine stille dritte weiter auffaellt. Ein Check wird an
  seinem Inhalt gefunden, nicht an seiner Position.
- **Beim Mutationstest nachweisen, dass der Fang dem neuen Block gehoert:** die Fehlermeldung muss
  sein Praefix tragen. Sonst zaehlt man Faenge vorbestehender Guards mit - die *gekuerzte*
  Quellenliste faengt der Lecture-Zitat-Guard, bevor der neue Block laeuft; die *vertauschte*
  behaelt beide Zitate und belegt, dass der neue Block sie ebenfalls sieht.

## v151 - Was im Nenner einer Messung mitlaeuft

- **Ein Durchsatz, den man als Arbeit durch Zeit abliest, ist nur so gut wie die Zeit, die nichts
  anderes enthaelt.** A3s Laufzeit t enthaelt jede der n_evals Evaluationen, und eine Evaluation ist
  ein Vorwaertslauf ueber alle 2^18 Validierungstokens. Mit Vorwaerts 2N und Training 6N je Token ist
  die Evaluationsarbeit f = n_evals · V / (3D) Trainingsarbeiten, und 6ND/t = R/(1+f). **N kuerzt
  sich** - f haengt weder an der Modellgroesse noch an der Zaehlweise, nur an D. Bei A3s eigener
  Beispielanfrage (16 Evaluationen, 1.048.576 Tokens) ist f = 4/3: der abgelesene Wert ist 3/7 des
  wahren, und genau dieser Lauf ist als Erster fertig. Korrektur: R = 6ND/t · (1+f), oder am
  laengsten Lauf kalibrieren. f ist kein Zeitanteil (der ist f/(1+f)); mit dem Zeitanteil zu
  korrigieren laesst den Wert um 49/33 zu tief.
- **Bei festem C waechst f linear mit N** (f = 2N·n_evals·V/C): auf einem IsoFLOPs-Profil zahlt
  das groesste Modell die meiste Evaluation. "N kuerzt sich" gilt bei festem D, nicht bei festem C.
- **Mehr Eintraege auf demselben Set kaufen keine Genauigkeit.** Der Stichprobenfehler des Sets ist
  in jedem Eintrag derselbe, das Mittel behaelt ihn mit Faktor 1; fruehere Eintraege stammen von
  einem kuerzer trainierten, nicht abgekuehlten Lauf und ziehen das Mittel nach oben. Der Endwert
  ist der letzte Eintrag.
- **Zweites Mal in Folge verstecken A3s eigene Zahlen die Verwechslung:** bei der Beispielanfrage ist
  D/V = n_evals·V/D = 4, weil n_evals = 16 = (D/V)^2 - die verkehrte Regel D/(3V) liefert exakt f.
  Die Pruefung "liefert die falsche Regel hier zufaellig dasselbe?" gehoert vor jedes Beispiel, das
  aus einem Handout uebernommen wird; die Trennung liefert ein zweiter Lauf mit anderem D.

## v152 - Was ein zweiter Seed kauft

- **Mitteln teilt nur, was neu gezogen wird.** A3 legt Datenreihenfolge und Validierungsset fest;
  `model_seed` steuert "only model initialization, not the data order", und die exakte Wiederholung
  beantwortet die API mit 409 ohne Reservierung. Mit σ_set = 0,038769 (aus `validation-noise`) und
  σ_seed = 0,005 (Reglerwert "realistisch") traegt der Seed φ = 1,6361 % der **Varianz**; zwei Seeds
  senken den Fehler um 0,4099 %, beliebig viele um hoechstens 0,8214 % (Schranke √(1 − φ)). Die
  Wurzel aus k verspricht 29,2893 % - Faktor 71,46 daneben.
- **Anteil am Fehler ist nicht Anteil an der Varianz:** derselbe Seed sieht im Fehler mit 12,7911 %
  achtmal so wichtig aus, geteilt wird aber die Varianz. Beim *Ordnen* zweier Laeufe auf demselben
  Set kuerzt sich σ_set, dort kauft Mitteln 3,9157 % - das Maximum, und immer noch unter 4 %.
- **Ein Lauf, der mitten in der Arbeit abbricht, hinterlaesst uncommittete Arbeit, die keine
  Ahnenpruefung sieht** - zweimal in Folge (20. und 21.10.). Fruehzeitig committen, Mutationstest
  danach als eigener Commit, statt alles an einen Abschluss zu haengen.
- **Mutationstest-Befund:** ein Antwortschluessel, der in seiner zweiten Haelfte ein *anderes*
  Szenario durchrechnet (σ_seed zehnfach), braucht dafuer eigene Modell-Tokens, und das `latex`-Feld
  gehoert gegen dasselbe Modell gehalten wie `expr` - beide waren ungeprueft.

## v153 - Was beim Pruning im Nenner bleibt, und was AdamW herausteilt

- **Pruning aendert, wie viele Microbatches laufen, nie, wodurch geteilt wird.** A5 §5.4 laesst
  Antworten mit Advantage null weg; der Nenner bleibt B (sequence) bzw. Z = B·L_max = 131.072
  (constant) des ungeprunten Batches. Wer die Schleife aus §4.2.4 mit der geprunten Liste fuettert
  (`len(inputs_microbatch) / len(inputs)`) oder Z aus ihr bildet, multipliziert jedes Gewicht mit
  1/(1 − p). Bei Mittelwert-Baseline fallen ganze Gruppen weg (microbatch_size = group_size = 8,
  Microbatches bleiben voll), bei RFT nicht.
- **AdamW teilt einen festen Gradientenfaktor heraus** (m̂ und √v̂ tragen ihn beide; bis auf ε und
  die Clipping-Schwelle). Ein falscher Nenner ist deshalb unter AdamW kein Lernraten-Problem -
  sichtbar wird er an der geloggten Gradientennorm, an max_grad_norm (greift bei 1/c) und am
  .grad-Vergleich. Ein je Schritt **wechselnder** Faktor (p ist eine Eigenschaft jedes
  Rollout-Batches) kuerzt sich nicht, sondern gewichtet die Schritte in m̂ und v̂ um.
- **Zusicherungen gegen den Optimizer des Handouts pruefen:** `microbatch-denominator` sagte seit
  seiner Entstehung, eine Lernratensuche finde bei vierfachem Gradienten eine viermal kleinere
  Lernrate - richtig fuer SGD, falsch fuer A5s AdamW. Eine Erklaerung, die einen Optimizer
  voraussetzt, muss den nennen, den die Aufgabe vorschreibt.

## v154 - Was Clipping unter AdamW schuetzt

- **Unter AdamW schuetzt Clipping das zweite Moment, nicht den Schritt.** Der Schritt in einer
  Spitze K geht fuer grosse K gegen (1−β₁)/√(1−β₂) Normalschritte (0,447214 bei β₂ = 0,95,
  3,162278 bei 0,999); der Schaden ist v, das um 1 + (1−β₂)(K²−1) aufgeblaeht wird und erst nach
  k* = ln((1−β₂)(K²−1))/ln(1/β₂) Schritten wieder unter dem Doppelten liegt (K = 10.000: 301 bzw.
  11.508). Clipping ersetzt K vor Adam durch min(K, c/n). β₂ setzt die Erholungszeit.
- **Zwei Implementierungsfehler sind fuer einen AdamW-Lauf fast unsichtbar:** Summe statt
  Mittelwert im Loss (fester Faktor B·T) und Clipping ohne min(1, ·) (Faktor M/‖g‖, der sich bei
  gleichbleibender Norm kuerzt). Sichtbar sind sie nur im Test, im geloggten Loss und in der
  geloggten bzw. geclippten Gradientennorm. Ein gesunder Lauf ist deshalb kein Beleg.
- **SGD-Rechnungen ("Norm mal Lernrate gibt die Schrittlaenge", "effektive Lernrate",
  "dieselbe Lernrate divergiert bei anderer Batchgroesse") gehoeren nur dorthin, wo SGD laeuft** -
  in A1 nur `learning_rate_tuning`. Offen fuer Teil 2: die LR-Regel B/(B + B_crit) in Modus B von
  `stability-edge`.


## v155 - Welcher Optimizer hinter der Lernratenregel steht

- **Die Lernratenregel der kritischen Batchgroesse ist optimizerabhaengig, die Hyperbel nicht.**
  McCandlish et al. 2018 (L1s Quelle fuer B_crit): ε_opt = ε_max/(1 + B_noise/B) ist §2.2 fuer
  reines SGD; fuer Adam/RMSProp messen sie (B/(B + B*))^α mit 0,5 < α < 1 (§3.1, Anhang A.2), die
  Saettigung liegt etwas unter dem Rauschmass. Die Hyperbel (S/S_min − 1)(E/E_min − 1) = 1 haben sie
  dagegen an SGD-, Momentum-, Adam- und RMSProp-Laeufen gefittet; B_crit ist durch den Fit an sie
  definiert (§2.3), nicht umgekehrt.
- **α = 0,5 ist herleitbar:** derselbe erwartete Loss nach einem verrauschten Schritt (Kruemmung 1,
  σ²/G² = B_crit je Koordinate) mit Adams Nenner √v = √(G² + σ²/B) macht den Preis B-unabhaengig und
  laesst G²/√(G² + σ²/B) ∝ (B/(B + B_crit))^0,5. Ein grosses β₂ (0,999, Fenster ~1000 Schritte)
  schiebt α Richtung 1. Fuer A1s batch_size_experiment heisst das: das Nachtunen bei B = 1 sucht in
  einem Band (bei Tuning an B = 128 und B_crit = 256: 9,2556- bis 85,6667-mal kleiner,
  3,2103 Verdopplungen), nicht an einem Punkt.
- **Gleichungsnummern im deutschen Text als Abschnittsverweis (§2.2) schreiben:** der
  Panel-Dezimal-Guard und der Inhalts-Dezimal-Guard lesen „Gl. 2.6“ als deutschen Dezimalpunkt;
  § ist die strukturelle Referenzklasse, die beide kennen.

## v156 - Welche Lernrate zu der eingereichten Breite gehoert

- **Eine zitierte Frage ist noch keine beantwortete.** `target-config` druckte A3 §3.3s
  Schlussfrage „what hyperparameters would you use?" woertlich und rechnete nur die Haelfte, die
  in `architecture_config` steht. Die Lernrate, fuer die A3 den dritten Eintrag seiner eigenen
  Bibliographie mitbringt (Yang et al., Tensor Programs V), kam in der ganzen App nicht vor, und
  A3s gedrucktes `peak_value` 3e-4 bei hidden_size 448 (§3.2) stand nirgends - das einzige 3e-4
  war A5s GSPO-Cliprange. Wer prueft, ob eine Frage beantwortet ist, liest ihre Felder, nicht
  ihren Wortlaut.
- **Die Feldliste des Handouts ist ein Befund, nicht nur eine Schnittstelle.** A3 §3.2 zaehlt die
  Felder von `architecture_config` vollstaendig auf, und keines ist eine Initialisierung;
  `optimizer_config` traegt genau ein `peak_value`. Die μP-Rollentabelle ist damit grundsaetzlich
  nicht einreichbar. Die Spanne ihrer Faktoren ist deshalb keine Zahl, die man abschickt, sondern
  der Faktor, den die Einreichung nicht ausdruecken kann - und er haengt am Optimizer, nicht an der
  Architektur: r unter AdamW, r² unter SGD (bei r = 2048/448 also 4,571429 gegen 20,897959).
  `tie_word_embeddings` ist dasselbe Statement an zwei benannten Rollen und steht als Feld daneben.
- **Zwei Regeln, die sich genau an einer Stelle unterscheiden.** Adam liest den Fan-in allein, SGD
  das Verhaeltnis von Fan-out zu Fan-in. Sie stimmen deshalb exakt in den Rollen ueberein, deren
  Fan-out stillsteht - bei festem `vocab_size` immer der Readout. Die Folge fuer Guards: ein
  falscher Fan-out ist fuer die Adam-Spalte vollstaendig unsichtbar, also muss jede Rolle gegen
  das Feldpaar gehalten werden, das sie selbst anzeigt, nicht gegen die Faktoren, die sie liefert.
- **Eine Lernratenregel liest einen Fan-in, nicht eine Parameterzahl.** Zwei einreichbare Ecken mit
  demselben d_model und verschiedenem n_layer liegen 5,882353 % in N auseinander und bekommen
  dieselbe Lernrate. Eine Skalierung ueber N liefert dort zwei Werte, wo die Regel einen liefert,
  und liegt an der naechstgelegenen Ecke um 8,634921 daneben; eine Wurzel statt der Breite um
  2,138090. „Groesseres Modell, kleinere Lernrate" ist deshalb keine Regel, sondern eine Richtung.
- **Eine Regel kann man messen statt sie zu tippen.** η = Θ(1/n_in) und Θ(n_out/n_in) wurden im
  Guard nicht als Tabelle hinterlegt, sondern aus einem echten Update der Form, die die Herleitung
  annimmt, an einer echten Matrix und einem echten Forward Pass gewonnen - 30 Formpaare auf
  Maschinengenauigkeit, und drei falsche Regeln muessen denselben Vergleich reissen. Das ist der
  zweite Rechenweg fuer eine Aussage, die vorher nur eine Folie war.
- **A3s Modell ist nicht in μP parametrisiert**, und die Faktoren sind deshalb Richtung und
  Groessenordnung statt Garantie: §3.1 verweist auf Assignment 1, A1 §3.3.1 schreibt
  σ² = 2/(d_in+d_out) vor, und die API hat kein Feld fuer eine Initialisierung. Dieselbe Rechnung
  sagt fuer die Standardparametrisierung, dass eine Aktivierung je Schritt um etwa η·n_in waechst -
  die an 448 getunte Lernrate ist an 2048 also um etwa r zu heiss.

- **Ein Handout kann eine Regel durch Schweigen unterstellen.** A5 nennt nirgends eine Batch- oder
  Gruppenabhaengigkeit der Lernrate - und genau das ist der Befund: §6.4 teilt `train_batch_size`
  durch 32 (256 -> 8, 32 Optimizer-Schritte je Inferenzbatch statt einem), schreibt „Please keep
  hyperparameters fixed", und `grpo_experiments_off_policy` fragt im selben Problem nach Stabilitaet
  und Varianz zwischen Laeufen. Nach McCandlishs Regel ist die bei 256 getunte Lernrate 1e-5 bei
  B_crit = 256 unter AdamW 4,062019-mal und unter SGD 16,500000-mal zu heiss - **der eine Faktor ist
  exakt das Quadrat des anderen**, weil α nur 0,5 oder 1 ist, dieselbe Gestalt wie r gegen r² bei
  μP. Ein Teil dessen, was als Instabilitaet der Off-Policy-Methode gemessen wird, ist damit ein
  Hyperparameter, der nicht mitgewandert ist. Die untere Schranke, die A5 fuer eine schlechter
  getunte neue Methode reklamiert, gilt fuer die Rangfolge, nicht fuer die Stabilitaetsfrage.
- **Batchgroesse ist nicht Gradientenskala.** Ein fester Faktor im Nenner wird von AdamW ueber m̂/√v̂
  herausgeteilt (`microbatch-denominator`, `pruning-denominator`); ein kleinerer Batch aendert
  dagegen das **Rauschen**, und das teilt kein Optimizer heraus. Deshalb gilt hier eine andere
  Regel als bei der Normalisierung, und `max_grad_norm = 1,0`, das A5 ausdruecklich festhaelt,
  trifft bei §6.4s Vorgabe auf einen um √(256/8) = 5,656854 groesseren Rauschanteil der Norm.
- **Eine Regel aus der Literatur kann man an einer eigenen Zielfunktion messen.** Statt
  B/(B + B_crit) als Tabelle zu hinterlegen, folgt sie aus der Minimierung des erwarteten
  Einzelschritt-Verlusts einer Quadratik mit bekannter Hesse-Matrix und bekanntem
  Gradientenrauschen: η_opt(B) = (θ'H²θ)/(θ'H³θ + tr(HΣ)/B), also die Regel mit α = 1 und
  B_crit = tr(HΣ)/(θ'H³θ). Zweiter Weg: Ternaersuche ueber η, die die geschlossene Form nie
  benutzt. Beim Eichen der Konstanten darauf achten, dass das gemessene B_crit **in der Spanne
  liegt, die das Lab anbietet** - sonst beweist die Messung nichts ueber diese Einstellungen.
- **Konstanten, die zwei Labs teilen, werden gelesen statt getippt.** Modus C von
  `rlvr-system-transfer` liest beide α aus `stability-edge`s `SE_OPTIMIZERS`, wo sie ihre Quelle
  (McCandlish §2.2 bzw. Anhang E.2) tragen. Der Guard haelt zusaetzlich jedes gedruckte α des
  Labels gegen den gelesenen Wert - ein Label, das ueber seinen eigenen Exponenten luegt, ist
  sonst unsichtbar.

## A4s festes Tokenbudget und die Decke der distinkten Tokens (v159)

- **Produktentscheidung: neue Formelkarte `budget-coverage`** (Quellen `a4` und `a1`), am Ende von
  `data-pipeline` kuratiert. C = W·b·m·T = 8·128·512·16.384 = 2³³ = 8.589.934.592,
  E = C/S, nie gezogen ≈ e^(−E), ν = (1 − e^(−E))/E.
- **Eine Aussage über Tokenmengen, die in Schritten statt in Epochen steht, hat keinen Optimizer
  darin – und genau deshalb ist sie ein Budget und keine Empfehlung.** A4 nennt in der ganzen
  Aufgabe keinen Optimizer und fixiert 16.384 Optimierungsschritte; wie oft ein Token gesehen wird,
  ist damit kein Hyperparameter, sondern der Quotient 2³³/S. Chinchillas D/N = 20 ist die andere
  Art von Aussage: ein unter AdamW gefitteter Optimalwert. Vgl. [[cs336-optimizer-assumption]].
- **Die Koinzidenz ist die Falle:** C/N = 19,9766 liegt 0,1170 % neben 20. Wer A4s Budget deshalb
  für eine Chinchilla-Wahl liest, glaubt, Filtern verschiebe D/N. Tut es nicht – C kennt den
  Korpus nicht, alle Filterstärken haben dieselbe C/N, und E ist darin unsichtbar. Vgl.
  [[cs336-metric-is-a-suspicion]].
- **Filterstärke und Wiederholungszahl sind ein und derselbe Regler**, und seine Kennzahl ist ν,
  der Anteil des Budgets, der auf ein noch nicht gesehenes Token fällt. ν hängt allein an E –
  nicht an S, nicht an C, nicht an N –, deshalb ist es ein viel schärferer Anker als die beiden
  Beträge (über 8 E-Werte mal 17 Skalen bitgleich). Die distinkten Tokens steigen streng mit S,
  bleiben aber stets unter C: **dieser Lauf kann dem Modell nie mehr als 2³³ verschiedene Tokens
  zeigen**, wie locker man auch filtert (2³³ → 2³⁵ kauft Faktor 1,3997 für den vierfachen Korpus).
  Vgl. [[cs336-tile-order-perimeter-area]] fuer dieselbe Form von Argument.
- **Ein Drehpunkt gehoert als Maximum bewiesen, nicht behauptet.** Der Abstand der beiden Lesarten
  von A4s Wort „sampled“ – Epoche min(1, E) gegen Ziehen mit Zurücklegen 1 − e^(−E) – hat sein
  Maximum exakt bei E = 1 und ist dort e^(−1) = 0,367879. Ein Sweep über 200.000 Werte belegt den
  Argmax; eine bloße Behauptung „genau hier am weitesten“ wäre ungeprüft gewesen.
- **Zwei Koinzidenzen am selben Beispielfall, und beide am Pivot:** ν und der gesehene Anteil sind
  bei E = 1 dieselbe Zahl (0,632121) und nur dort, und E = 1 ist sein eigener Kehrwert, sodass das
  Vertauschen von C/S und S/C genau die beiden äußeren Fälle tauscht. Ein Beispiel mit nur dem
  mittleren Fall wäre gegen zwei verschiedene Verwechslungen blind; die Karte schreibt beide aus.
  Vgl. [[cs336-mutation-test-blind-spots]].
- **Eine Ursachenliste kann eine Ursache nennen, die das Handout ausschließt.** Die Station
  „Tokenisieren & Datenqualität messen“ führte „mehr Tokens“ als **erste Spur** für einen besseren
  Loss – unter A4s festem Budget unmöglich, da jede Datenvariante auf denselben 2³³ Tokens
  trainiert. Richtig ist „mehr **distinkte** Tokens“. Prüffrage für künftige Blöcke: nennt eine
  Fehlersuchliste eine Ursache, die der vorgeschriebene Lauf gar nicht zulässt?
- **Ein wörtliches englisches Zitat in deutscher Prosa ist dieselbe Kollisionsquelle wie eine eigene
  Zahl.** A4s Satz „about 2³³ = 8.6B training tokens sampled during training“ in einem deutschen
  `vars`-Eintrag ließ `card numerals` rot laufen, weil „8.6“ für einen deutschen Leser ein
  Dezimalpunkt ist. Zitiere die Wörter, auf die es ankommt, und setze die Zahl in der eigenen
  Schreibweise daneben. Vgl. [[cs336-german-decimal-sweep]].
- **Ein Guard-Token, das auf eine Ziffer endet, muss beide Zifferränder prüfen.** Die erste Fassung
  ließ „7.600.347.2210“ als „7.600.347.221“ durch. `bcHold` verlangt jetzt, dass das Zeichen vor
  und nach dem Treffer keine Ziffer ist, statt die Nachbarwörter von Hand anzuhängen.

## Der gewrappte Optimizer als Regler (v158)

- **Produktentscheidung: `shard-ledger` hat einen dritten Modus** „Wechselkurs - welcher Optimizer
  gewrappt wird" (zwei Regler: World Size und gewrappter Optimizer; vier Eintraege mit
  k = 0, 1, 2, 3). Standard bleibt `optim.AdamW` (k = 2), damit alle drei Modi auf demselben
  Optimizer aufgehen. Die Praezision ist in diesem Modus **ausgeblendet**, weil sie keine Zahl
  bewegt.
- **Eine Schnittstelle, die den Optimizer offen laesst, macht jede Zahl darueber zu einem
  Beispiel.** A2 §6 schreibt „the AdamW optimizer maintains two floats per parameter" als Tatsache
  hin und verlangt im selben Abschnitt eine Klasse, die „an arbitrary input PyTorch
  `optim.Optimizer`" wrappt und ihre `**kwargs` an `optimizer_cls` weiterreicht. Der schaerfste
  Gegenfall kommt deshalb nicht von einem anderen Optimizer, sondern **durch dieselbe
  Schnittstelle**: `optim.AdamW(amsgrad = True)` ist derselbe `optimizer_cls` mit k = 3. Vgl.
  [[cs336-optimizer-assumption]].
- **Ein Wechselkurs ist pruefbarer als zwei Betraege.** Speicherersparnis und zusaetzliche Bytes
  haengen beide am Ringfaktor (W−1)/W; ihr **Quotient** kuerzt ihn weg und ist exakt k - nicht N,
  nicht W, nicht die Praezision. Eine Groesse, die ueber das ganze Kreuzprodukt konstant bleibt,
  ist ein viel schaerferer Anker als die beiden Betraege, aus denen sie entsteht, weil jede falsche
  Modellierung einer Seite sie sofort bewegt.
- **Eine Leerlaufaussage ueber einen Regler verlangt, dass der Regler verschwindet.** Die
  Praezision bewegt in Modus C keine Zahl. Der Render-Coverage-Sweep besteht darauf, dass ein in
  einem Modus inerter Regler dort auch ausgeblendet wird („a control that goes inert in some mode
  has to be one the panel hides there") - und das ist die bessere Regel: ein toter Knopf lehrt, die
  Praezision sei **ueberall** ohne Wirkung, was in den beiden anderen Modi falsch ist. Zur Pruefung
  gehoeren beide Richtungen: Modus C darf sich nicht bewegen, FSDPs Zeile in Modus A muss.
- **Ein Lab ohne Binding-Parameter ist fuer jeden Guard unsichtbar.** `shard-ledger` las seine
  Regler in allen drei Stage-Funktionen selbst aus dem DOM; deshalb hatte kein Guard es je
  gerendert, obwohl seine Arithmetik seit v57 gehalten war. Die Umstellung auf das
  `shardRead(id,binding)`-Muster der uebrigen Labs und die Aufnahme in `renderLabs` fand sofort
  einen echten Defekt: eine `0,00` als **Stringliteral** in der DDP-Zeile, die im englischen Render
  als „saved 0,00" erschien - dieselbe Klasse, die `scientific notation` fuer dieses Lab schon
  einmal gepinnt hatte. Vgl. [[cs336-mutation-test-blind-spots]].
- **Das Wort `undefined` ist in englischer Prosa eine Falle.** Die Markup-Gesundheitspruefung sucht
  `NaN|undefined|${|Infinity` im Render; „the exchange rate is undefined" liess den Block sofort
  rot laufen. Englische Prosa in gerenderten Zustaenden schreibt „not defined".

- **Wall-Clock ist eine Waehrung, die FLOPs sind eine andere, und der Kurs gibt genau einen
  Wechselkurs her.** A3 nennt sein Ziel in B200-Stunden, jede Scaling Law rechnet in FLOPs, und die
  einzige vollstaendig angegebene Messung des ganzen Kursmaterials ist A4s Lauf: 8 B200, 2:00
  Stunden, rund 430 Mio. Parameter, 2³³ Tokens. Daraus R = 6ND/(G·t) = 384,7575 TFLOP/s je Gerät,
  MFU 17,1003 % des dichten BF16-Peaks von 2,25 PFLOP/s - ein Drittel der 0,5, die Lecture 2
  „quite good" nennt. Der Lauf kostet 16 B200-Stunden, also genau ein Drittel von A3s benoteten 48
  und mehr als A3s ganzes Suchbudget von 12.
- **Eine Schranke ohne N schlaegt jede Schaetzung mit N.** H·3600·P_peak haengt nur an Stunden und
  Datenblatt, also kauft 48 B200-Stunden hoechstens 3,8880·10²⁰ FLOPs, egal wie effizient gerechnet
  wird. Diese Decke widerlegt die haeufigste Verwechslung - Aggregat statt Rate je Gerät - ohne
  Zusatzwissen: 5,3189·10²⁰ ist das 1,3680-fache der Decke. Eine Decke ist eine
  Moeglichkeits- und keine Plausibilitaetsgrenze; die Gegenrichtung (66,6667 % MFU am
  Reglermaximum) verletzt sie nicht und ist trotzdem das 3,8986-fache des einzigen gemessenen
  Werts. Vgl. [[cs336-metric-is-a-suspicion]].
- **Ein Deliverable-Budget ist nicht das benotete Budget.** A3s `chinchilla_isoflops` verlangt die
  Vorhersage bei 10²³ und 10²⁴ FLOPs, benotet aber den Lauf ueber 48 B200-Stunden - und der liegt
  bei 6,6486·10¹⁹, nur 1,0446 Dekaden ueber dem kleinsten abgedruckten Profil 6·10¹⁸ statt der
  4,2218 Dekaden bis 10²³. 10²³ ist das 257,2016-fache selbst der Decke, also 2,4103 Dekaden
  jenseits des Moeglichen. Wer vor einer Aussage ueber Extrapolation nicht nachrechnet, wo das
  benotete Ziel auf der Achse liegt, optimiert einen Hebelarm, den die Note nicht hat. Vgl.
  [[cs336-extrapolation-lever-arm]].
- **Ein Lab, das eine Groesse frei einstellen laesst, muss sagen, gegen welchen festen Wert sie
  gemessen waere.** Das `scaling`-Lab rechnet genau A3s Bruecke (`C = h*3600*pf*1e15`) und liess
  „Effektive PFLOP/s pro GPU" von 0,05 bis 1,50 schieben, ohne je den Peak zu nennen - der Regler
  spannt damit 2,2222 % bis 66,6667 % MFU auf, und der Standardwert 0,40 traf A4s gemessene Rate
  auf 3,9616 % genau, ohne dass irgendwo stand, dass es diese Rate ist. Ein Guard muss `min`, `max`
  und `value` aus dem Markup lesen und die Formel aus der Lab-Funktion, nicht beides tippen. Vgl.
  [[cs336-guard-verification-lessons]].
- **Eine Wendung, die ein Satz zweimal traegt, ist ein Anker fuer nichts.** „R is therefore a lower
  bound ... and the MFU a lower bound ..." - eine Regex auf „lower bound" liess die Mutation der
  ersten Rolle durch, weil die zweite fuer sie buergte. Beide Rollen als eigene Anker *und* die
  Anzahl der Wendung pinnen. Und: Richtungen ohne Zahl („verletzt ist *keine* der beiden
  Schranken", „nicht unplausibel, sondern unmoeglich") sind fuer jede Figurenliste unsichtbar und
  brauchen eigene Anker. Vgl. [[cs336-mutation-test-blind-spots]].
- **Ein Guard, der seine Position als Index vom Ende pinnt, verbietet die Regel „neue Karte ans
  Ende".** Vier Blöcke (`card isoflops extrapolation`, `card validation noise`,
  `card seed replication`, `card eval overhead`) prueften `formulas.length - 1` beziehungsweise
  `- 2`, obwohl ihre Kommentare nur Nachbarschaft und „nicht an Position null" begruenden. Die
  richtige Form ist `indexOf` plus direkter Vorgaenger/Nachfolger; das erzwingt dasselbe Tripel und
  laesst Anhaengen zu.

## Welcher Teil eines RL-Schritts überhaupt lernt (v161)

- **Ein RL-Schritt macht zwei Arten Arbeit, und nur eine lernt.** Generieren ist ein Vorwärtslauf
  (2ND, mit KV-Cache), Lernen ist Vorwärts plus Rückwärts (6ND). Daraus folgt
  σ = 1/(1 + 3φ + r) als Anteil der Arithmetik, der aufs Erzeugen fällt - unabhängig von N, von
  der Tokenmenge und von der Antwortlänge, weil dieselbe Tokenmenge in beiden Termen steht. φ ist
  der Anteil der Antworten, die das Pruning übrig lässt, r ist 1, wenn die Variante
  `old_log_probs` braucht.
- **Die 25 % sind ein Grenzwert, kein Wert.** Bei A5s group_size 8 und Mittelwert-Baseline ist
  φ = 1 − p⁸ − (1−p)⁸ und bei p = 0,5 maximal 0,9921875, also ist σ nie kleiner als 25,1473 % und
  der Gradientenanteil nie größer als 74,8527 %. Bei A5s benoteten p = 0,25 ist σ = 27,0298 %.
- **RFT kippt die Mehrheit.** Bei `baseline = "none"` ist φ = p, der Umschlagpunkt liegt exakt bei
  p = 1/3, und A5s benotetes Ziel von 25 % liegt darunter: dort gehen 57,1429 % der Arithmetik ins
  Erzeugen. Eine Variante, deren Pruning 52,6978 % der Schrittarithmetik entfernt, kann trotzdem
  dasselbe Budget haben - weil das Budget nicht an Arithmetik hängt.
- **Der zusätzliche Forward für `old_log_probs` kostet genau eine Generierung** (2ND beide), also
  wird der Schritt um exakt σ teurer. Deshalb braucht das „+33,33 %" des `offpolicy-clip`-Labs zwei
  Korrekturen in entgegengesetzte Richtungen: es bezieht sich auf den *ungeprunten* Trainingsterm,
  gegen den wirklich laufenden sind es 37,0423 % und gegen den ganzen Schritt 27,0298 %.
- **Off-Policy kauft keine Arithmetik, sondern Tiefe.** Dieselben 256 Antworten, in beiden Fällen
  Mikrobatches von 8: die Forward-Backward-Arbeit je Rollout-Batch ist identisch, nur die Zahl der
  Optimizer-Updates geht von 1 auf 32. Was sinkt, ist die Dekodiertiefe je Update (L·tb/B: 512
  gegen 16, Faktor 32). „Inferenz sparen" heißt dasselbe Rechnen auf 32-mal so viele Updates.
- **Ein Budget, das drei Algorithmenfamilien gleich bepreist, sagt etwas.** A5s drei
  Experimentzeilen geben 2/(4·200) = 8/(16·200) = 8/(16·200) = 0,0025 B200-Stunden = 9,0000 s je
  Rollout-Schritt, während die Gradientenarbeit dazwischen um 4,9328 auseinanderliegt. Gegen v160s
  Brücke füllt der Schritt nur 4,7893 % der Decke am dichten Peak und 28,0070 % dessen, was A4s
  gemessene Rate in 9 s leistet. Vgl. [[cs336-wallclock-bridge]].
- **Eine qualitative Kostenaussage ist ein Fundort.** „Mehr Minibatch-Epochen pro Rolloutbatch
  sparen Inferenz" und Lecture 16s „On policy = rollouts, which means (slow) inference" standen
  ohne jede Zahl da, und `2ND` kam in der ganzen App genau einmal vor gegen 74-mal `6ND`. Vgl.
  [[cs336-inverted-question-gaps]].
- **Eine Rücklese-Prüfung mit `includes` ist blind, wenn die Quellkarte ihre Zahl zweimal druckt.**
  `wallclock-bridge` nennt A4s Rate zweimal; die Mutation der einen Fundstelle versteckte sich
  hinter der anderen. Richtig ist: *alle* Figuren derselben Einheit in jener Karte müssen den Wert
  tragen, und die einmalige (der dichte Peak) muss auf Anzahl eins gepinnt sein. Vgl.
  [[cs336-mutation-test-blind-spots]].
- **Eine Kontrollmutation kann falsch gewählt sein, statt zu groß.** Eine der drei Kontrollen
  mutierte genau die Zahl, die der gehärtete Rücklese-Block danach zu Recht sah; sie wurde durch
  eine Zahl in einem Feld ersetzt, das dieser Block nicht liest.
- **Ein Guard, der eine Position als Index vom Ende pinnt, verbietet die Regel „neue Karte ans
  Ende" - und das Muster war nach v160 nicht erschoepft.** `card kimi length` pinnte
  `kimi-length-reward` als letzten Eintrag der Formelliste von **Lecture 16** (nicht eines
  Concepts), was v160s Korrektur der vier Concept-Faelle uebersehen hatte. Vor dem Anhaengen einer
  Karte an eine Lecture- oder Concept-Liste also auch nach `lectureGuides.<id>.formulas` greppen,
  nicht nur nach `concepts`. Richtig ist `indexOf` plus die Vorgaenger, die der Kommentar
  tatsaechlich begruendet.
- **Das `aliases`-Feld hat keinen englischen Zwilling**, also kann im deutschen Dezimalsweep nichts
  entscheiden, ob ein Komma darin ein Dezimal- oder ein Listentrenner ist. Zahlen mit Komma gehoeren
  dort nicht hinein; `card comma lists` faengt es. Vgl. [[cs336-german-decimal-sweep]].
- **Vier Kommentarzahlen in `index.html` haengen an der Formelzahl** und werden von
  `accordion route` aus den Daten zurueckgerechnet: Detailseiten, Akkordeon-Instanzen, deren
  Aufteilung Tafelwerk/Lectures/Konzeptseiten und das Maximum. Jede neue Formelkarte zieht sie mit.

## Wie viele Kopien des Modells ein RL-Lauf hält (v162)

- **Ein trainiertes Modell kostet vier Kopien, ein serviertes eine.** Gewichte, Gradienten und die
  zwei AdamW-Momente liegen nebeneinander, solange der Optimizer existiert. A5s Ladecode
  (`torch_dtype=torch.bfloat16` plus ein blankes `torch.optim.AdamW`) macht daraus 8 Byte je
  Parameter auf dem Trainingsgerät und 2 auf dem Inferenzgerät: **fünf Kopien, 80,0000 % der
  parameterproportionalen Bytes auf Gerät 0.** Kein fp32-Master - `memory-state` führt M_master als
  optionalen Term, und A5 setzt ihn auf null; ein Mixed-Precision-Wrapper machte 16 statt 8 Byte.
- **Der Posten, der eine Mikrobatchgröße erzwingt, muss nicht am Modell hängen.** A5 begründet
  `gradient_accumulation_steps = 32` mit „our GPU will not have enough memory to compute the
  gradient on the entire batch at once" - und teilt damit **keine** der fünf Kopien, sondern den
  Logit-Tensor, der keinen Parameter enthält. Seine Größe ist (B/k)·L·V·b_log, also am
  **Vokabular** bemessen. Die Schwelle, ab der er bei k = 1 den ganzen dauerhaften
  Trainingszustand übersteigt, ist V* = 8N/(b_log·B·L) = 30.517,578125 und liegt **zwischen den
  zwei Vokabularen, mit denen A1 selbst trainiert** (10.000 -> 0,3277; 32.000 -> 1,0486). V*
  wandert proportional zu k: bei k = 32 auf 976.562,5, also unerreichbar. **Prüffrage für
  Speicheraussagen: welcher Posten wächst mit dem Vokabular statt mit N?**
- **Off-Policy kostet eine Generierung, keine Kopie.** `old_log_probs` sind B·L = 131.072 Zahlen,
  in fp32 524.288 Byte - gegen eine 2-GB-Gewichtskopie Faktor 3.814,6973, also 0,0262 %. Die alte
  Policy ist eine eingefrorene Zahlenspalte, und die zweite Modellkopie legt A5 §4.2.2 an, lange
  vor jedem Off-Policy-Schritt - der Speicherpreis von §6 ist praktisch null, der Rechenpreis genau σ aus v161.
- **RLVRs Speicher ist billig, weil drei von PPOs vier Modellen fehlen.** PPO-RLHF: Policy und
  Critic trainierbar, Reward Model und Reference eingefroren, dazu die Servierkopie = 11 Tensoren
  von Modellgröße. A5: Verifier mit null Parametern, Gruppenmittel statt Critic, kein KL-Term - 5,
  Faktor 2,2000. Belegbar an der eigenen Problemliste: in A5s 28 RL-Problemen heißt keines Critic,
  Value Function oder KL, und die einzige feste Reference Policy gehört zum DPO-Pfad.
- **„B200-Stunden" ist eine Geräte-Einheit, und A5 belegt zwei Geräte.** 0,0025 B200-Stunden sind
  9,0000 **Geräte**-Sekunden; bei zwei Geräten also 4,5000 s Wall-Clock je Rollout-Schritt und
  höchstens 8,7891 ms je Dekodierschritt. Eine **FLOPs-Decke** aus so einem Budget bleibt richtig,
  weil sie in Geräte-Sekunden gerechnet wird - falsch wird nur jede **Zeitaussage**. Dasselbe
  Muster wie A3s „12 B200-hours" neben `total_budget_seconds = 43.200`; vgl.
  [[cs336-wallclock-bridge]].
- **Dieselbe Größe kann Preis und Entlastung sein.** Die Dekodiertiefe L = 512 ist der Grund, dass
  ein Rollout-Schritt langsam ist (v161), und gleichzeitig der Grund, dass die
  Gewichtssynchronisation nichts kostet: ein Dekodierschritt liest den Gewichtssatz einmal, 512
  Schritte lesen ihn 512-mal, die Synchronisation ist genau 1/512 = 0,1953 % davon. Dieses
  Verhältnis braucht **keinen Datenblattwert** und ist deshalb schärfer als jede
  Bandbreitenrechnung.
- **Keine Phase eines A5-Laufs benutzt beide Geräte**, also arbeiten höchstens 50,0000 % der
  Geräte-Sekunden der Zuteilung. Die Trennung auf zwei Geräte ist eine Speicher-, nicht eine
  Geschwindigkeitsentscheidung: auf einem Gerät lägen 8 + 2 = 10 Byte je Parameter plus KV-Cache
  plus Logit-Tensor gleichzeitig.
- **Ein Guard-Formatter ohne Tausendertrennung prüft einen String, den der Leser nie sieht.**
  „3.814,6973" braucht gruppierende *und* lokalisierte Formatierung, genau wie `fixedNum` der App;
  ein `toFixed`-Nachbau findet die Figur nicht und hätte ohne den ersten Fehlschlag jede Mutation
  der Stelle durchgelassen. Vgl. [[cs336-mutation-test-blind-spots]].
- **Eine Zahl neben ihrer Zählung in Prosa ist zweimal mutierbar.** „8,0000 GB in vier Tensoren":
  der Betrag war gehalten, das Wort „vier" nicht, und „Fünf Kopien" zwei Sätze weiter deckte die
  Lücke. Ebenso ist die **Richtung** einer Kopie eine eigene Behauptung - „von Gerät 0 nach Gerät
  1" musste eigens gehalten werden, weil eine umgekehrte Synchronisation eine andere Aussage über
  dieselben Bytes wäre.
- **Das Muster „Position als Index vom Ende" war auch nach v161 nicht erschöpft** - diesmal im
  Block, der die Lehre aufgeschrieben hat: `card rollout cost split` pinnte seine eigene Karte als
  letzten Eintrag von Concept **und** Lecture. Wer eine Karte anhängt, greppt also auch den
  jüngsten Block.

## Aktivierungsspeicher hat zwei Posten, und nur einer wird angegriffen (v163)

- **Der Aktivierungsspeicher zerfällt in einen Blockstapel ∝ B·T·D·L und einen Kopf ∝ B·T·V.**
  Alles, was A2 §3 und §4 dagegen tun - Fusion (§3.1.1), Rekomputation (§3.2.1), FlashAttention
  (§4) -, trifft nur den Blockstapel. Der Logit-Tensor am Kopf steht als Summand ohne k daneben.
  **Prüffrage: nennt eine Speicheraussage Aktivierungsposten, ohne den einen zu nennen, dessen
  Breite V ist und nicht d_model?** A2 beantwortet sie mit Schweigen: §3 heißt „Single-GPU Memory"
  und zählt ausschließlich, was *in* einem TransformerBlock liegt; der Tensor
  `[batch, seq_len, vocab_size]` steht nur in der Ideenliste des Leaderboards in §9 - ohne Zahl.
- **q = V/D ist die Kennzahl, und sie braucht keine Messung.** Ein Logit-Tensor ist q
  Hidden-Aktivierungen wert; B, T und das Zahlenformat kürzen sich heraus. Bei A2s xl 3,90625, im
  Leaderboard (V = 151.936, D = 4.096) 37,09375. Über A2s fünf Tabellenbreiten bei V = 10.000 fällt
  q monoton: 13,0208 / 9,7656 / 7,8125 / 3,90625 / 2,1701 - **am größten beim kleinsten Modell**,
  weil nur D wächst und V stehen bleibt.
- **Eine Ersparnis, die einen Summanden nicht anfasst, hebt ihn relativ um genau ihren eigenen
  Faktor.** Bei A2s gemessenem xl-Block (3.651,3125 MiB, 32 Blöcke = 114,1035 GiB) ist der
  Logit-Tensor 312,5000 MiB, also 0,2675 %. Checkpointing (k = 1: 32·80,0000 + 3.651,3125 =
  6.211,3125 MiB) spart f = 18,8112 - und derselbe Tensor ist danach 5,0311 %, während die Schwelle
  V* von 3.738.944 auf 198.762 fällt. **Beide Bewegungen sind exakt f.** Deshalb ist der Anteil
  eines unberührten Postens *vor* der Maßnahme kein Argument.
- **Der Verdacht aus [[cs336-rl-memory-copies]] überträgt sich nicht - der Befund ist schärfer.**
  Bei A2s eigenem V = 10.000 bleibt der Posten bei 5,0311 %, und V*(m = 1) = 198.762 liegt über
  jedem gebauten Vokabular. Dominant wird er erst am Vokabular: 16,0997 % bei V = 32.000,
  64,5274 % bei 128.256, 76,4412 % bei 151.936. **In A2s eigener Leaderboard-Konfiguration ist der
  Logit-Tensor (18,5469 GiB) größer als alle 34 Grenztensoren zusammen (17,0000 GiB), Faktor
  1,0910** - und 30,6351 % des 65,0056-GB-Trainingszustands (N = 8,1257·10⁹ bei 8 Byte je
  Parameter). Genau dort schreibt das Handout „It is intentionally difficult to fit the model in
  memory."
- **Und der Mikrobatch ist nicht die Gegenmaßnahme.** B steht in *beiden* Posten, also ändert
  Gradient Accumulation das Verhältnis nicht - der Unterschied zu v162, wo k den Logit-Tensor gegen
  einen Zustand teilt, der nicht an B hängt. Es teilt ihn nur ein Kernel, der LM Head und
  Cross-Entropy verschmilzt (A2s eigener §9-Vorschlag) oder eine Schleife über Vokabularstücke.
- **A2s §3.2 misst eine Konfiguration, die Tabelle 1 nicht listet:** der Code setzt
  `num_heads = 16`, Tabelle 1 nennt für xl 32. B·H·T² ist der einzige Aktivierungsposten, der an H
  hängt (1.024,0000 MiB bei 16 Heads, 28,0447 % des gemessenen Blocks; 2.048,0000 MiB bei 32).
  Wer die 3.651,31 MiB mit Tabelle 1 nachmisst, bekommt aus diesem Grund eine andere Zahl.
- **Zwei Guard-Lehren.** (1) Eine Rundung, die der Guard ein zweites Mal schreibt, prüft sich gegen
  sich selbst: `Math.ceil` in M_peak war unfangbar, bis die Segmentzahl **aus M_peak
  zurückgelesen** wurde - und ein ⌈·⌉ ist an jedem k, das L teilt, ohnehin unsichtbar, also gehören
  k = 5 und k = 7 in die Prüfung. (2) Eine Richtung, die in zwei Feldern steht, braucht in beiden
  einen Anker. Siehe [[cs336-mutation-test-blind-spots]].

## Derselbe Term, zwei Bücher (v165)

- **A1 §4.3 `adamw_accounting` (b) zählt die Aktivierungen selbst auf** - RMSNorm(s), QKV, QKᵀ,
  Softmax, gewichtete Summe, Output-Projektion, SwiGLUs W1/W2/SiLU/Produkt/W3, finale RMSNorm,
  Output-Embedding, Cross-Entropy. Die Liste ist vollständig; es fehlt nur ihre Summe. Für GPT-2 XL
  (V = 50.257, T = 1.024, L = 48, D = 1.600, H = 25, F = 4.288, FP32):
  a = 4·[L·(8TD + 4TF + 2HT²) + TD + 2TV] = 16.373.391.360 Byte (15,2489 GiB),
  b = 16·P = 26.247.244.800 Byte (24,4447 GiB), **B_max = 3**.
- **Die Kernlehre: dasselbe 2HT² wiegt in den zwei Büchern verschieden, und die App lehrte nur das
  eine.** In den Vorwärts-FLOPs ist sein Verhältnis zu den Projektionen T/(2D) und fällt mit der
  Breite (0,6667 / 0,5000 / 0,4000 / 0,3200 über die vier GPT-2-Größen) - das lehrt
  `transformer-ledger` zu Recht. Im **Speicher** ist dasselbe Verhältnis 2HT²/(8TD) =
  **T/(4·d_head)**, enthält d_model gar nicht (H und D wachsen gemeinsam) und ist bei T = 1.024
  **exakt 4 für alle vier Größen**, weil jede d_head = 64 hat. Anteil: 61,4798 % der Aktivierungen
  gegen 9,1596 % der FLOPs, Faktor 6,7121. Umschlagpunkt T* = 641,5875. Wer die FLOPs-Intuition in
  die Speicherfrage mitnimmt, hält den dominanten Posten für eine Nebensache.
- **Eine robuste Antwort ist kein Beleg für eine robuste Frage.** Alle acht Lesarten von A1s
  mehrdeutiger Liste und von „80GB" (80·10⁹ gegen 80·2³⁰) geben B_max = 3, Spanne von a nur
  3,2828 %. Das ist eine Eigenschaft *dieser* Konfiguration: ohne die zwei T×T-Tensoren
  (FlashAttention) fällt a auf 5,8739 GiB und die Einheitenfrage allein kippt die Antwort (8 gegen
  9); bei GPT-2 small kippt sie ebenfalls (33 gegen 35). Ein Posten, der eine Mehrdeutigkeit
  folgenlos macht, macht sie beim Wegfallen folgenreich.
- **Der Posten der Breite V ist hier benannt und trotzdem klein** (2,5145 %), weil er einmal am Kopf
  steht und die Blockposten 48-mal - das Spiegelbild von [[cs336-activation-two-posts]], wo A2 ihn
  verschweigt und er bis 76 % wiegt. Ein Posten ist nicht groß, weil er breit ist, sondern weil er
  oft dasteht.
- **Guard-Lehre: eine geordnete Tokenprüfung ist gegen eine Mehrfachzahl blind.** `4.093.347.840`
  steht dreimal im Beispiel; eine Mutation in einer der drei Stellen wird von den anderen
  beantwortet, und der Hold meldet grün. Eine handgetippte Zählliste je Zahl ist der falsche Flick.
  Strukturell: eine **Vorkommenszählung** über alle gehaltenen Tokens, die (1) Token für Token
  zwischen DE und EN gleich sein muss und (2) je Feld eine gepinnte Gesamtzahl hat - dann bewegt
  jede geänderte Fundstelle entweder die Symmetrie oder die Summe. Und: Holds, Zählung und Fixtures
  müssen durch **einen** Verifier laufen; ein Fixture-Harness, der nur die Holds wiederholt, meldet
  die Mutation als gefangen, obwohl nichts hingesehen hat. Siehe
  [[cs336-mutation-test-blind-spots]].
- **Die Reihenfolge einer Concept-Formelliste ist Programm, nicht Dekoration.** In
  `resource-accounting` ist der Schwanz von zwei älteren Guards verriegelt (eval-overhead direkt
  nach mfu, wallclock-bridge zuletzt *und* direkt nach eval-overhead), und der *erste* Eintrag, den
  die Lecture ebenfalls kuratiert, ist deren Worked Example. Eine neue Karte hat daher genau ein
  Fenster - hier zwischen `training-flops` und `mfu`. Die alte Regel „eine neue Karte gehört ans
  Ende" steht noch in `card wallclock bridge` und widerspricht der seit v160 gültigen
  Vorgänger-Ankerung.

## Das Byte, das es in zwei Formen gibt (v167)

- **Zuerst der Befund ueber die Suche, nicht ueber den Stoff: die Handout-Achse ist ausgemessen.**
  Vier mechanische Sweeps gingen leer aus - alle 122 Problemnamen der sechs Handouts stehen in der
  App; jede Handout-Konstante mit drei oder mehr Stellen ist vorhanden (die 20 Fehlstellen sind
  Jahreszahlen, arXiv-IDs, Ports und zwei verlorene Hochstellungen, `1023` = 10²³ und
  `10242` = 1024²); die Schnellpfad-Partition ist vollstaendig und per `HANDOUT_PROBLEMS` erzwungen;
  und von 33 Zahl-Fehlstellen in allen 17 Lecture-PDFs waren 32 Rauschen. **Lehre fuer kuenftige
  Laeufe: der naechste Hebel liegt nicht mehr in fehlenden Zahlen, sondern in Lecture-Aussagen ohne
  Zahl.** Vgl. [[cs336-metric-is-a-suspicion]].
- **Und ein notierter Hebel kann schon geschlossen sein, ohne dass es jemand eintraegt.** v166 nannte
  A1s `transformer_accounting` (c)/(d) als Naechstes - der Modus B des Labs `transformer-ledger`
  deckt das seit v106 ab. Ebenso A2 §8s Kommunikationsschranken, die `comm-crossover` samt 2D-Modus
  traegt. **Vor dem Bauen den notierten Hebel nachmessen, nicht glauben.**
- **Die eine echte Luecke: Lecture 2s FP8-Zeile** (Karte `float-format-range`, Guard
  `card float format range`). `E4M3`, `E5M2` und `57344` kamen null Mal vor, waehrend die
  16-Bit-Sprosse voll ausgebaut war. Eine Leiter, deren oberste Sprossen fertig sind, ist kein
  Beleg, dass die unterste existiert.
- **Die Regel:** x_max = 2^(e_top − bias)·m_top, bias = 2^(E−1) − 1, x_norm = 2^(1−bias),
  x_sub = 2^(1−bias−M), ulp(1) = 2^(−M). Daraus fallen alle fuenf Formate des Kurses: FP32
  3,4028·10³⁸, BF16 3,3895·10³⁸, FP16 65.504, E5M2 57.344, E4M3 448.
- **Eine Regel, die vier von fuenf Faellen exakt trifft, ist dadurch nicht bestaetigt, sondern
  getarnt.** Die IEEE-Form x_max = 2^(2^E − 2 − bias)·(2 − 2^(−M)) ist fuer FP32, BF16, FP16 und
  E5M2 bitgenau und gibt fuer E4M3 **240 statt 448**, Faktor 1,8667 = 28/15. Der Unterschied ist
  eine Konvention und keine Rechnung: E4M3 hat keine Unendlichkeit und opfert nur S.1111.111 an NaN.
  **Guard-Lehre: eine Regel mit zwei Konventionen muss gegen ihr eigenes Gegenbeispiel geprueft
  werden** - der Block rechnet die IEEE-Lesart von E4M3 aus und verlangt, dass sie 240 ergibt.
- **Der Umtauschkurs eines Bits ist 16.384 gegen 2.** Oben 57.344/448 = 128, unten
  0,001953125/0,0000152587890625 = 128, Fenster also um 128² = 16.384 weiter gegen genau Faktor 2
  groebere Aufloesung. Das ist der Grund fuer zwei FP8-Varianten statt einer.
- **Eine Zweierpotenz kann eine Koinzidenz zweier verschiedener Opfer sein.** 57.344/448 = 128 gilt
  nur, weil beide Varianten denselben Mantissenfaktor 1,75 erreichen - E5M2 schoepft seine zwei Bits
  aus, E4M3 verliert von drei das oberste Muster. Unter einer gemeinsamen Konvention waere es
  57.344/240 = 238,9333. Vgl. [[cs336-aufgeschobene-herleitungen]] und
  [[cs336-tile-order-perimeter-area]]: wo zwei Groessen zusammenfallen, lehrt das Beispiel nichts.
- **Das Gegenbeispiel einer Lecture kann fuer die naechste Frage inert sein.** Lecture 2s 10⁻⁸
  trennt FP16 von BF16 und ist in **beiden** FP8-Varianten null, sagt also ueber E4M3 gegen E5M2
  nichts. Trennen kann nur ein Wert zwischen den Unterlaufschwellen: 10⁻⁴ wird in E5M2 zu
  7·2⁻¹⁶ = 0,0001068115234375 und in E4M3 zu exakt null. Dieselbe Lehre wie
  [[cs336-optimizer-assumption]]s Leerlauf-Parameter, nur in der Gegenrichtung.
- **Ein neues Format ist nicht automatisch ein neuer Bereich.** E5M2 hat E = 5 und bias 15 wie FP16,
  also dieselbe kleinste normale Zahl 0,0000610351562500; oben unterscheidet sie nur der
  Mantissenfaktor (65.504 gegen 57.344, Faktor 1,1423). Nur E4M3 verengt wirklich, und an **beiden**
  Enden: seine kleinste normale Zahl ist 256-fach groesser als FP16s.
- **Welches Ende entscheidet, ist selten das, an das man denkt.** Bei Werten zwischen 10⁻⁴ und 300
  halten beide Varianten das obere Ende, und dort ist E4M3 die **feinere** (300 -> 288 gegen 320,
  4 % gegen 6,6667 %). Entschieden wird am unteren Ende, wo E4M3 auf null rundet. Ein zu gross
  gerundeter Wert bleibt ein relativer Fehler; eine exakte Null ist ein lautloser Totalverlust.
- **Guard-Lehre: eine Aussage ueber Werte gehoert gerundet, nicht behauptet.** Der Block schreibt
  ein Round-to-Nearest-Even allein aus der Bitaufteilung und muss damit zuerst die app-eigene
  FP16-/BF16-Arithmetik auf zehn Werten reproduzieren, ehe seine FP8-Urteile zaehlen. Ohne diese
  Vorpruefung wuerde ein kaputter Runder jede FP8-Behauptung bestaetigen.
- **Guard-Lehre: eine Zahl, die anderswo ein Modellmass ist, laesst sich nicht per Vorkommen
  pinnen.** `57344` ist eindeutig und darf ausserhalb der Karte genau einmal stehen; `448` ist auch
  A3s d_model und steht 25-mal in der Datei - dort prueft der Block die Zahl der **Deklarationen**
  (`maxFinite:448`) statt die der Vorkommen. Vgl. [[cs336-mutation-test-blind-spots]].
- **Ein Regler, der in einem Modus inert waere, wird nicht eingebaut - und die neue Zeile prueft das
  selbst.** FP8 steht in der Vergleichstabelle als `storageOnly` und erreicht weder den
  autocast-Regler noch `precRound`; der neue Block verlangt beides, damit der Fang nicht geliehen
  ist.

## Der Posten, der die Batchgroesse nicht traegt (v166)

- **A1 §4.3 (c)/(d) geschlossen** (Karte `adamw-step-flops`, Guard `card adamw step flops`). Damit
  ist `adamw_accounting` vollstaendig: (a)/(b) in v165, (c)/(d) hier. Die Luecke war
  mit `495` (als eigenstaendige Zahl, null Vorkommen) messbar.
- **Die Antwort auf (c) ist eine Form, keine Ziffer: `F_step = c·P` traegt kein B und kein T.** Das
  ist der einzige Posten des ganzen Problems ohne Batchgroesse - (a)/(b) sind `a·B + b`, die
  Gradientenrechnung ist proportional zu B. Entsprechend ist der *Anteil* des Optimizers keine
  Eigenschaft von AdamW, sondern eine des Batches. Guard-Lehre: so eine Aussage gehoert **durch
  Variation** bewiesen (F_step ueber vier Batchgroessen und fuenf Kontextlaengen unveraendert,
  waehrend die Gradientenseite sich bei jeder bewegt), sonst ist sie unfalsifizierbar.
- **Eine konventionsabhaengige Konstante ist kein Grund, auf eine Zahl zu verzichten - sie ist ein
  Grund, die Spanne zu messen.** c = 14 haengt an der Zaehlweise (FMA, Wurzel, vorab gebildete
  Skalare). Ueber c = 8 bis 30 bleibt der Anteil zwischen 0,0001215 % und 0,0004555 % und die
  Gesamtarbeit zwischen 21,2099 und 79,5371 Sekunden; man braeuchte c = 1.357,8568 fuer eine Stunde
  und c = 66.522,1429 fuer 1 % eines Schritts. Damit ist die Robustheit **gemessen** statt behauptet.
- **Ein kleiner relativer Fehler auf einem grossen Hebel ist ein grosser absoluter.** 6ND liegt
  4,4678 % zu niedrig und damit 216,6916 Stunden = 9,0288 Tage zu kurz (4.633,3722 gegen
  4.850,0638 h). Die Einheit, in der ein Fehler klein aussieht, ist selten die, in der er zaehlt -
  vgl. [[cs336-wallclock-bridge]]. Und die Zerlegung gehoert als **Identitaet** geprueft:
  ueberzaehltes Embedding + ueberzaehlte Norm-Gains − fehlender Attention-Term = 2PT − F_fwd, hier
  an 20 Groesse/Kontext-Kombinationen statt am gedruckten Punkt.
- **Zwei Teile einer Handout-Aufgabe koennen sich widersprechen, und die Aufloesung ist der Stoff.**
  (b) sagt B_max = 3 in 80 GB; (d) verlangt Batch 1.024 auf **einer** H100 (M(1.024) = 15.639,3275
  GiB, 210 Karten). Gradient Accumulation loest es: 342 Mikrobatches aendern den **Speicher, nicht
  die FLOPs**, also steht (d)s Antwort unveraendert und der AdamW-Schritt bleibt einer je Schritt.
  Beim Bauen einer Karte ueber einen Aufgabenteil lohnt deshalb die Frage, ob ein anderer Teil
  derselben Aufgabe ihn verbietet.
- **Eine Annahme, die als Zahl auftritt, braucht ihre Invariante.** Die 50 % MFU sind A1s Setzung,
  keine Messung; `t·MFU = 2.425,0319 h` ist ueber sechs MFU-Werte bewiesen und liefert damit jede
  andere Annahme sofort - bei A4s **gemessenen** 17,1003 % (aus `wallclock-bridge` gelesen statt
  getippt) sind es 14.181,2243 h, das 2,9239-Fache.
- **Guard-Lehre 1: ein Feld, das der Block nur auf Laenge prueft, kann Zahlen tragen.** Die
  `intuition` druckte 2,2291 und 1.048.576, und nichts hielt sie - erst der Mutationstest zeigte es
  (die Mutationsanker kollidierten, weil die Zahl zweimal in der Datei stand). `intuition` ist jetzt
  gebundenes Feld. Siehe [[cs336-mutation-test-blind-spots]].
- **Guard-Lehre 2: eine Richtung und ihre Folge stehen in *einem* Satz und brauchen beide Haelften
  als Anker.** „Liegt T darunter, wiegt das Embedding schwerer" nach „darueber" zu kippen liess
  **jede Zahl an ihrem Platz** und entkam. Jetzt ist jede Haelfte an die Folge gebunden, die sie
  behauptet.
- **Eine Schwelle, die die App schon druckt, ist der bessere Anker als eine neue.** Ob eine
  Modellgroesse ueber oder unter 14/6 = 2,3333 liegt, entscheidet genau `tlThresholds().exact =
  (V + 2L + 1)/(2L)` - geprueft als Aequivalenz `(T < Schwelle) ⟺ (Wert > 14/6)` an allen vier
  Groessen, zusammen mit dem Vorzeichen von 2PT − F_fwd, damit die Schwelle als **Mechanismus** und
  nicht als Korrelation belegt ist.

## Die Konstante ohne ihren Exponenten (v168)

- **Produktentscheidung.** Die Karte `depth-residual-scaling` (Quellen `l11`/`a1`, kuratiert in der
  Lecture-11-Station und im Concept `pre-post-norm`) deckt Lecture 11s `scale_depth` ab. Die drei
  Nachbarkonstanten derselben Folie (`init_std` = 0,1, `scale_emb` = 12, CerebrasGPTs
  `init_base` = 0,08) bleiben bewusst draussen: sie sind Einsetzzahlen ohne offene Frage, eine Karte
  darueber waere eine Referenztabelle. `scale_depth` ist die einzige der vier, die ohne ihren
  Exponenten bedeutungslos ist.
- **Ein Dementi markiert eine Luecke so gut wie ein Versprechen.** Das Wort „Tiefenskalierung" stand
  in `index.html` genau einmal, im Fallstrick von `mup-transfer`, und zwar um die Tiefenskalierung
  **auszuschliessen**. Das ist die Umkehrung von [[cs336-metric-is-a-suspicion]]: nicht nur ein von
  der App gedrucktes Versprechen ist ein starker Beleg, sondern auch ein von ihr gedruckter
  Geltungsausschluss. Prueffrage fuer kuenftige Laeufe: **welche Themen nennt die App nur, um sie
  wegzudefinieren?**
- **Ein Exponent ist nicht ohne sein Additionsgesetz richtig.** Mit alpha = s*L^(-p) wird der
  Residual Stream L-frei bei **p = 1**, wenn die Beitraege kohaerent addieren (1 + L*alpha*cos theta,
  Wert 1,7000000000 bei s = 1,4 und 60 Grad), und bei **p = 1/2**, wenn sie inkohaerent addieren
  (sqrt(1 + L*alpha^2), Wert 1,7204650534). Beide Fehlrichtungen sind benannt: p = 1/2 kohaerent
  waechst wie die Wurzel der Tiefe weiter (Faktor 2,294560 von 12 auf 96 Bloecke), p = 1 inkohaerent
  **stirbt** (1,000638 bei 1536 Bloecken). Zu stark gedaempft ist nicht stabil.
- **Die Nahe zweier Lesarten kann eine Koinzidenz der Konstante sein.** Die beiden L-freien Werte
  liegen bei s = 1,4 nur 1,2038 % auseinander. Der Grund: sqrt(1 + s^2) = 1 + s*cos theta gilt genau
  bei s = 2*cos theta/(1 - cos^2 theta), bei 60 Grad also bei s = 4/3, wo beide Seiten exakt 5/3
  geben - und 1,4 ist genau das 1,05-fache davon. Ein Guard, der eine solche Nahe erklaert, muss den
  Koinzidenzpunkt **ausrechnen**, nicht die Erklaerung behaupten.
- **E|x|^2 = 1 + L*alpha^2 gilt exakt in jeder Breite**, weil die gemischten Terme im Erwartungswert
  verschwinden. Die Breite betrifft nur die **mittlere Laenge** gegen die Wurzel des mittleren
  Quadrats - eine Jensen-Luecke (8,286542 % bei d = 2, 0,307008 % bei d = 64, Halbierung je
  Verdopplung). Ein erster Kartenentwurf schrieb stattdessen „unabhaengige Richtungen sind nur
  annaehernd orthogonal" und druckte zwei gezogene Zahlen; die Messung hat das widerlegt. Lehre:
  **eine gezogene Ziffer in einer Karte ist ein Verdacht, eine exakte Enumeration ist ein Befund** -
  Beitraege aus den 2d signierten Achsen ueber alle (2d)^L Zustaende brauchen weder Toleranzkonstante
  noch Seed.
- **Mutationstest-Lehren, Ergaenzung zu [[cs336-mutation-test-blind-spots]]:** (1) Eine gepinnte
  **Fundstellenzahl** faengt keine Umbenennung, die das alte Token als Praefix enthaelt
  (`mup-derivation` -> `mup-derivations` liess den Zaehler bei 1); dagegen hilft nur, jede genannte
  ID gegen die echten Karten und Labs zu pruefen. (2) Eine **invertierte Spannweite** ist am L-freien
  Exponenten unsichtbar, weil das Verhaeltnis dort beidseitig 1 ist - die gedruckte Zahl muss
  zurueckgelesen werden. (3) Eine gelesene Konstanten- oder Reglerliste, von der der Guard **nichts
  verlangt**, ist gegen jede Verschiebung ihrer Werte blind. (4) Panel und Update-Switch muessen
  **gegeneinander** geprueft werden: ein umbenannter `<option value>` laesst beide Seiten intakt und
  den Modus unerreichbar.
- **Bewaehrter Command.** Schlankfassung fuer den Mutationstest: Suite-Setup bis `englishFormulas`
  plus die Render-Helfer (`declarationStart`, `renderApi`, `panelGroupControls`) plus nur der neue
  Block - 0,45 s je Lauf gegen 103 s fuer die volle Suite. Die Helfer-Scheibe muss an einer
  Funktionsgrenze enden; endet sie auf `const renderLabs = [`, ist die Datei unbalanciert und der
  Fehler zeigt auf den neuen Block statt auf den Schnitt.

## Fusion hat zwei Buecher, und sie haengen an verschiedenen Groessen (v169)

- **Der Kurs rechnet den Gewinn der Kernel-Fusion zweimal aus, in zwei verschiedenen Einheiten.**
  Lecture 6 zaehlt Speicherverkehr: die fuenf Schritte eines naiven Softmax ergeben
  `5MN + M` Lesezugriffe und `3MN + 2M` Schreibzugriffe gegen die `2MN` eines einzigen Durchlaufs,
  und die Lecture notiert „speedup of 4x!". A2 §3.1 zaehlt aufgehobene Tensoren: sechs Residuen
  einer RMSNorm, drei davon in voller Aktivierungsgroesse, und §3.1.1 nach `torch.compile` drei,
  davon einer in voller Groesse.
- **Die beiden Faktoren sind verschieden und haengen nicht an denselben Variablen.** Verkehr
  `(8N + 3)/(2N) = 4 + 3/(2N)`: **M kuerzt sich exakt heraus**, Grenze 4 **von oben**. Speicher
  `(3MN + 2M + N)/(MN + M + N)` mit F = MNb, r = Mb, w = Nb: haengt sehr wohl an M, Grenze 3 **von
  unten**, Abstand genau `(M + 2N)/(MN + M + N)`. Die Bytebreite b ist in beiden Faktoren exakt
  frei und bewegt jede einzelne Bytezahl - die einzige Groesse, die in beiden Buechern frei ist.
- Bei A2s eigener Form (M = B·T = 2.048, N = D = 2.560, FP32): 167.796.736 gegen 41.943.040 Bytes
  = **4,0005859375**; 62.941.184 gegen 20.989.952 Bytes = **30.733/10.249 = 2,9986340131**, Abstand
  zu 3 exakt **14/10.249**.
- **Die 4 der Lecture ist eine Grenze, kein Wert:** bei jedem endlichen N echt groesser als 4, bei
  N = 6 genau 4,25, erreicht 4 nie. Und bei **M = 1 stehen die Buecher maximal auseinander** -
  Verkehr 4,0005859375, Speicher **exakt 2**, weil die Gewichtszeile dann so gross wie die
  Aktivierung ist und `(4N + 2)/(2N + 1) = 2` fuer jedes N gilt.
- **Die Vorbedingung, an der das Verkehrs-Ideal haengt, schreibt die Lecture selbst als Assert hin:**
  `assert num_cols <= BLOCK_SIZE` mit `BLOCK_SIZE = next_power_of_2(N)`. Darueber ist ein einziger
  Durchlauf unmoeglich (dann braucht man Online Softmax), darunter zahlt man, was **kein Buch
  zaehlt**: `next_power_of_2(2.560)` = 4.096 startet 1.536 maskierte Lanes = **37,5 %** Leerlauf,
  knapp ueber einer Zweierpotenz (N = 2.049) **49,975586 %**.
- **Vgl. [[cs336-two-ledgers-same-term]]:** dort war es derselbe Term in zwei Buechern, hier ist es
  derselbe *Eingriff*. Die Lehre ist dieselbe und schaerfer: wer nach „dem" Faktor einer Optimierung
  fragt, hat die Frage noch nicht gestellt - erst die Einheit macht sie beantwortbar.

### Zwei methodische Lehren dieses Laufs

- **Eine Ordnungs-Assertion, die „letztes Element" pinnt, meint meist „neueste Karte" - und bricht
  bei der naechsten.** `card tile group order` verlangte `tile-group-order` als letzten Eintrag von
  l06s und von `fusion-tiling`s Formelliste. Richtig ist die Abhaengigkeitsordnung: die Karte muss
  *nach* den Karten stehen, auf denen sie aufbaut. Beim Anhaengen einer Karte also nicht nur die
  Ordnungs-Assertions greppen, sondern pruefen, ob sie Position oder Reihenfolge meinen.
- **Ein Lab-Callout ist Prosa, die kein Kartenpin erreicht.** Die Verdikt-Zeile unter einem
  Lab-Ergebnis ist ein UI-String, kein Kartenfeld; „lies strictly below 3" liess sich im
  Mutationstest zu „lies around 3" abschwaechen, waehrend jede Kartenpruefung gruen blieb. Wo ein
  Lab die inhaltliche Aussage selbst ausspricht, muss der Guard den Callout aus dem Markup lesen
  und seine englische Uebersetzung aus dem Pack holen. Neu in
  [[cs336-mutation-test-blind-spots]].
- **Die Assert-Achse ist neu und noch nicht ausgemessen.** Die neun Trace-PDFs sind ausfuehrbarer
  Python-Code mit **95 `assert`-Zeilen** - die haerteste Form, in der eine Lecture eine Behauptung
  aufschreibt, und ein Format, fuer das ein Prosa-Zahlensweep blind ist. Abgetastet ist bisher nur
  der Intensitaets-Cluster (alles abgedeckt). Offen: `compression_ratio == 1` und
  `get_memory_usage(torch.empty(12288 * 4, 12288)) == 2304 * 1024 * 1024`.

## Die Frage, die view wirklich stellt (v170)

- **`view` fragt nicht nach Zusammenhang.** Es fragt, ob die *verlangte* Form sich mit den
  vorhandenen Schrittweiten beschreiben laesst. Die beiden Fragen fallen auseinander, und dort
  liegt der ganze Fall. Fuer einen transponierten m×n-Tensor:
  - **m = 1 oder n = 1:** die Transposition ist zusammenhaengend, nichts bewegt sich.
  - **m = n ≠ 1:** `view(m, n)` **gelingt, wirft nicht, kopiert nicht** und liefert die
    transponierten Werte; das Ergebnis teilt den Speicher mit dem Original. Der Fall ohne Spur.
  - **sonst:** `view(m, n)` wirft; `view(−1)` wirft in beiden nichtzusammenhaengenden Regimen.
  - `reshape` kopiert **genau dann, wenn `view` abgelehnt haette** — es repariert die Ausnahme und
    nie die Reihenfolge, und bei m = n kopiert es nicht einmal.
- **Lecture 2s Zusicherungen zeigen nur das raisende Regime** (ihr Beispiel ist 2×3, und es knallt
  nur, weil 2 ≠ 3). Die Regel „nach transpose geht view nicht mehr" ist deshalb falsch, und **A1
  widerlegt sie im eigenen Handout**: `einstein_example3` ruft `view` auf einem nicht
  zusammenhaengenden Tensor auf und bekommt mit den Strides (3.072, 32, 1, 1.024) eine Sicht.
  A2 braucht die Eigenschaft wirklich und sichert sie mit `assert x.is_contiguous()`.
  **Jede T×T-Scorematrix und jede D×D-Projektion des Kurses liegt im stillen Regime.**
- **Die Zahl: F = gcd(m−1, n−1) + 1** Eintraege bleiben stehen, denn die festen Stellen sind die
  Loesungen von r·(n−1) = q·(m−1). Zwei Lesarten: `F = m·n` **ist** die Aussage
  „zusammenhaengend"; sonst sagt F, wie viele Werte eine Pruefung unveraendert sieht. Im
  quadratischen Fall exakt 1/m.
- **Position 0 und Position m·n − 1 sind fuer jedes m und n feste Punkte.** `y[0,0]` und
  `y[−1,−1]` — die zwei Stellen, die ein Mensch zur Kontrolle ausdruckt — koennen den Fehler
  deshalb nie melden. Bei 768×1024 bleiben von 786.432 Eintraegen genau diese 2 stehen.
- **Ueberlebensrate und Ausnahme sind unabhaengig:** 2×3 und 3×3 lassen beide exakt 33,3333 %
  stehen, und nur eines wirft. Eine Behauptung ueber das eine ist also nie eine ueber das andere.

## Die Zusicherung, die an ihren Seeds haengt (v171)

- **MinHash ist eine Muenze.** k Signaturpositionen treffen je mit Wahrscheinlichkeit J, also
  X ~ Bin(k, J), Ĵ = X/k erwartungstreu, **SE = √(J(1−J)/k)**, und Ĵ liegt auf dem Gitter 1/k.
  Zwei Grenzen der Genauigkeit, verschieden: Zufall (∝ 1/√k) und Arithmetik (∝ 1/k).
- **Lecture 14s `assert abs(estimated_jaccard - jaccard) < 0.01` bei n = 100 ist eine verkleidete
  Gleichheit:** Toleranz = Aufloesung, nur X = 60 besteht, bei zufaelligen Seeds 8,1219 %. Die
  Lecture besteht, weil mmh3-Seeds 0..99 genau 60 geben (mit MurmurHash3 x86_32 gegen 13 Vektoren
  nachgerechnet); die Bloecke 100..999 geben 57, 64, 64, 53, 62, 67, 58, 58, 57.
- **In Gleitkomma ist `<` dort gleich `<=`**: 0,59 − 0,6 und 0,61 − 0,6 ergeben
  0,010000000000000009. Die Grenze entscheidet die Rundung, nicht der Vergleichsoperator.
- **A4s „true Jaccard" hat jetzt eine Zahl:** auf Ĵ statt J entschieden, k = 100, τ = 0,8:
  J = 0,75 rutscht in 9,9530 % durch, J = 0,85 faellt in 10,6544 % heraus.
- **i18n-Fehlerklasse „Datenwert":** ein deutscher String in einer Datenkonstante, den ein Renderer
  als Wert druckt (`<option>` aus `X.map(...)`, `tr(chosen.note)`), ist fuer Panel- und
  Renderer-Sweep unsichtbar und fuer die Render-Sweep nur, wenn sein Lab darin steht. Der Block
  `data value i18n` haelt sie fuer alle Labs; `FC_PUBLISHED` ist tote Daten.
- **Werkzeug:** in `runInNewContext` sind globale Namensaufloesungen (`Math`, `Infinity`) teuer —
  eine Hashschleife 3,2 s statt 41 ms; ein Skript-lokaler Alias (`const LSH_IMUL = Math.imul`)
  drueckt sie auf 0,5 s.

## Das Mass, das die Baseline nicht sehen kann (v172)

- **`torch.std` ist verschiebungsinvariant und deshalb kein Mass fuer eine Baseline.** Lecture 17s
  "Variance reduced from 5.323 to 1.155" vergleicht in Wahrheit die globale mit der zustandsweisen
  Baseline: fuer jede Konstante c ist `torch.std(R - c)` = 5,3229. Der Schaetzer
  ∇log π·(R - b(s)) streut um die Null, weil der Score je Zustand Mittelwert null hat - also zaehlt
  das zweite Moment, nicht die Varianz von R - b.
- **Zerlegung:** E[(R - c)^2] = E[(R - μ(s))^2] + Var(μ(s)) + (μ̄ - c)^2, im Beispiel
  1 + 20,25 + 30,25. Eine Konstante nimmt nur den Versatz, nur eine Baseline je Zustand (je Prompt,
  das GRPO-Gruppenmittel) nimmt den Zwischenteil. Varianzen 51 / 20,75 / 0,5.
- **Das Zustandsmittel ist nur bei Gleichverteilung varianzoptimal** (gleiche Score-Betraege);
  sonst b* = (1 - q)R₁ + qR₂ - dieselbe Koinzidenz wie p = 0,5 in `baseline-variance`.
- **Prueffrage fuer Abgleich-Urteile: "abgedeckt" auf welcher Achse?** v141 fuehrte das Beispiel
  als abgedeckt, weil ein Lab die Frage innerhalb eines Zustands tiefer behandelt; den Term
  zwischen den Zustaenden trug kein Lab. Ein tieferes Modell in einer Dimension deckt die andere
  nicht ab.
- **Werkzeug:** ein neuer Regler in einem Lab der Render-Sweep macht jeden alten Anker dieses Labs
  unerzeugbar ("not one the panel can produce"), bis der Anker den Regler mit seinem Startwert
  traegt.

## Der Nenner, der mitlernt (v173)

- **"Eingefroren" hat zwei Achsen.** Zeitpunkt: `old_log_probs` einmal je Rollout-Batch statt vor
  jedem Schritt. Graph: unter `torch.no_grad` statt mit Graph. Die App kannte bis v172 nur die
  erste; Lecture 17s `freezing_parameters` lehrt die zweite (w.grad 0 statt 1 - sigma(2) =
  0,1192), A5 verlangt die "few lines" dreimal und warnt nirgends.
- **grad rho = rho * (grad log pi_theta - grad log pi_old).** Eingefroren am ersten Schritt genau
  der Score, also rechnen noclip/grpo/gspo dort exakt den Gradienten von none. Mit Graph am selben
  theta ist rho als *Funktion* identisch eins: Gradient 0, bei *demselben* Loss-Wert.
- **Folgen in A5 (PyTorch 2.11 bestaetigt):** einmal + Graph bei 32 Schritten: Schritt 1 Gradient
  0, Schritt 2 RuntimeError "modified by an inplace operation" (Versionszaehler der Gewichte).
  Vor jedem Schritt neu + Graph, oder on-policy + Graph: nie ein Fehler, nie ein Gradient - der
  leiseste Fall. Speicher mit Graph: mindestens M_logits(k = 1) = 262.144*V Byte.
- **Prueffrage: unterscheidet die geprueft Groesse ueberhaupt die Faelle?** Werte, Ratios und Loss
  sind in allen Graph-Varianten gleich; nur die Gradientennorm trennt sie. Eine Aussage "kostet
  praktisch nichts" (`rl-memory-copies`) kann eine stille Bedingung tragen - hier `no_grad`.
- **Werkzeug:** ein Replay der Schleife mit Versionszaehler je `optimizer.step()` ist ein
  unabhaengiger Rechenweg fuer jede "wann bricht es ab"-Aussage; der Mutationstest fand zwei
  Selbstbuergen (eine EN-Statusuebersetzung, die sich selbst bestaetigt, und eine Option
  `value="same"`, die Frage 3 schon traegt).

## Die Antwort, die mehr Credit bekommt (v174)

- **Lecture 17s Sortier-Rewards waren nicht in der App.** `simple_task` (Trace-Zeilen 144-164)
  definiert `sort_distance_reward` und `sort_inclusion_ordering_reward` und inspiziert sie auf drei
  Antworten zu [3, 1, 0, 2], ohne Werte zu drucken: 4, 1, 1 und 7, 3, 6. A5 §3.3 sagt nur, *dass*
  es keine Teilpunkte gibt, nie warum. Jetzt: Karte `partial-credit-landscape`, Lab
  `reward-landscape` (Modus A eine Antwort / drei Rewards, Modus B Signaldichte im Trainingslauf).
- **Credit und Form sind zwei Fragen.** Lecture 17 begruendet den zweiten Reward mit der dritten
  Antwort [0, 3, 1, 2] (6 von 7 statt 1 von 4) - und genau sie ist unter ihm eine Falle: keine
  Einzelaenderung verbessert, Ausweg-Ordnung 3. Unter dem Distanz-Reward ist sie eine Stufe.
- **Der Satz dahinter (erschoepfend geprueft):** auf einer Permutation des Prompts kostet jede
  Einzelaenderung genau einen Inklusionspunkt und gewinnt hoechstens einen Ordnungspunkt (sie
  beruehrt zwei Nachbarpaare und kann nie beide reparieren - das gilt fuer jede Antwort). Also ist
  *jede* unsortierte Permutation unverbesserbar; die vernuenftigen Zwischenstaende sind die Fallen.
  Ziffern 0-7: R_dist 0 Fallen/0 Plateaus, R_io 149 Fallen (2 strikt), R_bin 4.067 Plateaus.
- **Falle ist nicht Plateau.** Aus [0, 3, 1, 2] ist eine bessere Ziehung unter R_io und R_bin
  *exakt gleich* wahrscheinlich ((1 - eps)(eps/7)^3 = 2,6239e-6 bei eps = 0,1), aber nur unter
  R_io sind 32,19 % schlechter und ziehen mit negativem Advantage zurueck.
- **Dichte:** im Trainingslauf (vocab 5, 3 Positionen, G = 10, gleichverteilte Policy) traegt
  eine Gruppe mit 7,7181 % (binaer) gegen 99,8692 % (R_dist) und 99,9682 % (R_io) Signal. Der
  separable Distanz-Reward kauft die Dichte ohne Fallen.
- **Werkzeug-Lehre:** ein Guard darf Klassen- und Zeilenwoerter nicht aus der App-Tabelle lesen,
  sonst bestaetigt ein Label-Tausch sich selbst (Mutationstest fand die Zeilenbeschriftung der
  Landschaftstabelle); und eine "grosse Anteil"-Annahme im Guard war bei eps = 0,01 falsch (3,66 %)
  - die tragende Aussage ist "schlechter ueberwiegt besser um Groessenordnungen".

## Das Gruppenmittel zaehlt die eigene Antwort mit (v175)

- **A5 Gl. (24) stand nirgends in der App.** A5 §4.1.5 (S. 11) sagt, die Gruppenmittel-Baseline
  erhaelt den Erwartungswert nur bis auf (G-1)/G. Exakt und je Antwort:
  r_j - mu = ((G-1)/G)(r_j - mu_-j); mu_-j (Leave-one-out) ist eine echte Baseline, mu nicht. Damit
  ist Lecture 16s "pretty close to reinforce w/ leave-one-out" (Folie 35) ein exakter Faktor, und
  think_about_rfts "derselbe Erwartungswert?" hat die Antwort: dieselbe Richtung, 7/8 der Laenge.
- **Die Antworten von derive_difficulty_reweightings sind Grenzwerte.** Bei binaerem Reward,
  Z = G und eps -> 0 gilt fuer jede Variante aus §5.4
  w_G(eta) = E_{m~Bin(G-1,eta)}[A(1, m+1) - A(0, m)]. RFT 1, Dr. GRPO (G-1)/G, MaxRL
  (1 - (1-eta)^(G-1))/eta = 1 + (1-eta) + ... + (1-eta)^(G-2) (abgebrochene Reihe von 1/eta, < G - 1),
  GRPO symmetrisch und <= (G-1)/sqrt(G). Bei A5s G = 8: MaxRL 4,8584 statt 8 bei eta = 0,125,
  Randverhaeltnis 4,2511 statt 7; GRPO 2,1180/1,7358 statt 3,0237/2. Bei G = 2 gewichtet kein
  Normalisierer nach Schwierigkeit.
- **Das Lab hatte das Gegenteil behauptet** ("G = 8 mit Stichproben-Std · was dein Code rechnet" =
  Grenzwert mal sqrt(7/8)), und der alte Guard zertifizierte es. Ein Antwortschluessel, der eine
  Konvention prueft, prueft nicht, ob die Groesse ueberhaupt die richtige ist.
- **Lecture 17s compute_deltas = A5s Varianten:** centered_rewards = Dr. GRPO, normalized_rewards =
  GRPO, rewards = max_rewards = RFT unter binaerem Reward (auf [1, 2] nicht).
- **Werkzeug-Lehre:** ein Ankerkommentar kann in der 2,6-MB-Suite mehrfach stehen; `s.index(b)`
  ohne Startposition liefert dann einen leeren Ausschnitt, und `replace("", x)` haette die Datei
  zerstoert - Ausschnitte immer ab der Startmarke suchen und auf plausible Laenge pruefen. Und:
  wer Zellen nach Schluessel liest, muss Reihenfolge und Kopfzeile separat pruefen.

## Die Baseline, die aus der Gruppe selbst kommt (v176)

- `think_about_rft` fragt drei Dinge; die Varianzfrage hat **keine Seite, sondern eine Schwelle**.
  Bei binaerem Reward meldet RFT K(1-p) und Dr. GRPO **K(G-K)/G** - die geordneten Treffer/Fehlschlag-
  Paare, **ohne jedes p**. Vergleichbar ist nur Var/E² (die Erwartungswerte sind G und G-1), und
  diese Groesse ist zugleich **parametrisierungsinvariant**.
- Var/E²(RFT) = (1-p)/(G·p) faellt monoton; Var/E²(Dr. GRPO) = 1/(G·p(1-p)) - (4G-6)/(G(G-1)) ist
  **symmetrisch**, weil sie p nur ueber v = p(1-p) sieht. Deshalb kreuzen sie sich genau einmal:
  **p\* = 2(G-2)/(3G-5)**, 0 bei G = 2, 12/19 bei G = 8, Grenzwert 2/3. Die Schwelle 2/3, die
  A5s (baseline_calcs) fuer die **Konstante** b = p findet, ist der **G -> unendlich-Grenzwert** -
  ein Handout kann eine Rechnung direkt vor die Baseline stellen, fuer die sie nicht gilt.
- Die Asymmetrie ist die eigentliche Antwort: bei G = 8 hoechstens 49/13 = 3,769231 Gewinn,
  aber 466/7 = 66,571429 Verlust bei p = 0,9 und unbeschraenkt bei p -> 1; am schweren Rand
  verschwindet der Gewinn ebenfalls ((1-p)² -> 1). Der Mechanismus sind die **stillen Gruppen**:
  bei p = 0,875 sind 34,36 % einstimmig und melden exakt null.
- **Vier Guard-Lehren aus dem Mutationstest** (8 Entkommer im ersten Lauf): ein Score am falschen
  Ausgang ist ein **konstanter Faktor** und in Var/E² unsichtbar - eine relative Groesse braucht
  den Mittelwert daneben; eine Klammer wie `Math.max(0, ...)` ist nur dort gebraucht, wo die
  Summation wirklich unter null laeuft (hier G = 64, nicht G = 8); erwartete **Beschriftungen**
  gehoeren als eigene Konstante in den Guard, sonst vergleicht er den Mutanten mit sich selbst;
  und gegen „Anwesenheit genuegt nicht" hilft, die **Fundstellenzahl in der anderen Sprache** zu
  lesen statt sie zu tippen - das faengt eine Aenderung in einer Sprache, und die Forderung nach
  der Schreibweise der Referenz faengt eine in beiden.
- Siehe [[cs336-group-mean-own-reward]] (der Erwartungswert derselben Baseline),
  [[cs336-symmetric-loss-asymmetric-gradient]], [[cs336-mutation-test-blind-spots]],
  [[cs336-tolerance-is-resolution]].

## Zwei Nenner, zwei Indizes (v177)

- A5s Gleichung (27) traegt die beiden Faktoren, um die `think_about_length_normalization` (1 P.)
  und `think_about_advantage_normalization` (2 P.) fragen, und **ihre Indexmengen entscheiden**:
  `std_i` haengt nur am Prompt und ist fuer alle G Antworten einer Gruppe dieselbe Zahl,
  `len(y^(i,j))` haengt zusaetzlich an der Antwort und ist innerhalb der Gruppe verschieden. Eine
  Aenderung am einen kann einen Effekt des anderen weder erzeugen noch beseitigen. Lecture 17
  Zeile 555 tut genau das („Dr. GRPO … do not perform this normalization to avoid length bias")
  und ist damit falsch.
- **Keine der beiden Loss-Normalisierungen ist laengenfrei**, denn Gesamtgewicht = Tokengewicht mal
  Laenge. „sequence" macht das Gesamtgewicht flach (A/(B·G)) und laesst das Tokengewicht mit
  1/L_ij fallen; „constant" macht das Tokengewicht flach (A/Z) und laesst das Gesamtgewicht mit
  L_ij steigen. Zwischen den beiden liegt in **beiden** Spalten derselbe Faktor L_max/L_ij, also
  sind sie auf einer Antwort mit L_ij = L_max Zahl fuer Zahl gleich: **„constant" ist „sequence",
  bei dem jede Antwort gezaehlt wird, als haette sie L_max Token.**
- **Erst das Vorzeichen des Advantage macht aus der nicht flachen Spalte einen Anreiz** (eine
  Antwort kann ihre Laenge waehlen, ihr Vorzeichen nicht): „sequence" bevorzugt kurz-und-richtig
  sowie lang-und-falsch, „constant" lang-und-richtig sowie kurz-und-falsch. Dr. GRPOs fester
  Nenner **nimmt die Laengenpraeferenz nicht weg, er dreht ihr Vorzeichen** in die gewollte
  Richtung; der Preis sind dominierende lange Antworten und eine je Schritt wechselnde Zahl
  beitragender Token. A5s Default ist „sequence".
- Die Schwierigkeitsspalte 1/std_i ist bei binaerem Reward 1/√(K(G−K)/(G(G−1))), also **symmetrisch
  in K und G−K** (Unsicherheit, nicht Schwierigkeit) und bei G = 8 insgesamt nur
  **4/√7 = 1,511858** weit (1,870829 bei K = 4 bis 2,828427 bei K = 1 oder 7). Der Laengenfaktor
  ist dagegen nur durch `sampling_max_tokens` = 512 gedeckelt: **die groessere Spanne gehoert dem
  Faktor, den Zeile 555 nennt, die kleinere dem, den sie aendert.**
- **Lecture 17s Lauf kann keinen der beiden Bias zeigen** - der Grund, warum „there is not much
  difference here" nichts belegt. `prompt_length = response_length = 3` und
  `compute_loss(mode="naive")` teilt durch die Konstante 3·10·3 = 90, also L_max/L_ij = 1 in allen
  1000 Schritten. Und `sort_inclusion_ordering_reward` liest den Prompt im Ordnungsterm **gar
  nicht** und im Inklusionsterm nur, wie viele seiner Token vorkommen, weshalb die drei Prompts
  `[1; 0; 2]`, `[3; 2; 4]` und `[1; 2; 3]` ueber ihre je 125 Antworten **eine einzige
  Rewardverteilung** teilen (mu = 333/125 = 2,664; Populations-Std 0,799440). Was dort umgewichtet
  wird, ist das Rauschen von std_i ueber zehn Rollouts - und ein je Schritt gleicher Faktor kuerzt
  sich unter Adam in m̂/√v̂ heraus.
- **Guard-Lehren aus dem Mutationstest** (4 Entkommer plus 1 inerte Mutation im ersten Lauf):
  gedruckte **Schrittnummern** gehoeren in die Reihenfolgepruefung, sonst ist eine Umnummerierung
  unsichtbar; eine Zahl, die der Guard **rechnet und nie in der Prosa nachschlaegt**, ist
  ungeprueft; ein **Feldverbund** (Beispiel + Intuition + Antwort zusammengefuegt) macht eine
  Pruefung lax, weil ein verlorener Satz im Nachbarfeld noch steht - jedes Feld einzeln halten;
  und die Regel „eine zweimal dastehende Konstante ist gegen Mutation blind" hat hier einen
  schaerferen Grund: wer eine **Spanne als Quotienten** ihrer Randwerte schreibt, druckt beide
  Randwerte zweimal. Die inerte Mutation: **ein gemeinsamer Faktor ist in jedem Verhaeltnis
  unsichtbar** - `torch.std`s Nenner G−1 gegen G kuerzt sich in Symmetrie, Monotonie *und* Spanne
  heraus und ist nur an den **absoluten** Sprossen pruefbar; die externe Quelle dafuer ist die
  Karte, die vier von ihnen druckt.
- Siehe [[cs336-fusion-two-ledgers]] und [[cs336-two-ledgers-same-term]] (derselbe Eingriff, zwei
  Buecher), [[cs336-symmetric-loss-asymmetric-gradient]] (die Behauptung lebt im Gradienten, nicht
  im Produkt), [[cs336-optimizer-assumption]] (ein gleicher Faktor je Schritt kuerzt sich unter
  Adam), [[cs336-mutation-test-blind-spots]], [[cs336-inverted-question-gaps]].

## Was Lecture 14 misst und was ihre eigene Tabelle vorhersagt (v178)

- Lecture 14s `false_positive_rate = num_mistakes / (len(items) + num_mistakes)` ist **FP/(TP+FP)**,
  die False Discovery Rate (1 − Precision), keine FPR. Sie haengt an der Abfragemischung (dieselben
  Tabellen drucken mit 50 statt 5 positiven Anfragen 4/54 statt 4/9) und ist mit der Modellformel
  der naechsten Trace-Funktion nicht vergleichbar; das ist allein FP/N₋.
- Nachgerechnet (mmh3, Tabelle leer gestartet, `% 8` nach Python): k = 1 setzt die Bits 1, 2, 4, 7,
  k = 2 die Bits 1, 2, 4, 5, 6, 7. Gedruckt 4/9 und 3/8, FPR 4/7 und 3/7, **Tabellenrate
  (B/m)^k = 1/2 gegen 9/16**: die Tabelle mit zwei Hashes ist fuer eine neue Anfrage schlechter,
  und das Modell stimmt zu (f(1) = 0,4138 < f(2) = 0,4308). „Reduced the false positive rate!" ist
  eine Anfrage von sieben, also die Aufloesung 1/7; die k = 2-Tabelle liefert das in 36,54 % der
  Faelle.
- **Wann ein zweiter Hash hilft, ist geschlossen loesbar:** mit x = (1 − 1/m)^n gilt exakt
  f(2) − f(1) = x(1 − x)(1 − x − x²), also hilft er genau fuer **x > (√5 − 1)/2 = 0,6180** (Kehrwert
  des Goldenen Schnitts); bei m = 8 nur fuer n ≤ 3, fuer grosses m ab m/n > 1/ln φ = 2,0781 Bits je
  Element. Die Lecture steht mit n = 4 verschiedenen Elementen („the" zweimal) knapp darunter.
- Fuer m eine Zweierpotenz ist Pythons `h % m` auf dem vorzeichenbehafteten mmh3-Hash dasselbe wie
  die unteren Bits des vorzeichenlosen (m teilt 2³²) — ein unabhaengiger Rechenweg fuer Guards.
- **Guard-Lehre:** eine Uebersetzung, deren Existenz geprueft ist, ist nicht geprueft. Ein englischer
  Lab-Satz braucht dieselben Zahlen in derselben Reihenfolge wie der deutsche und jede Richtung als
  eigenen Anker — der Mutationstest fand sonst eine auf ein Fragment gekuerzte Uebersetzung gruen.
- Siehe [[cs336-tolerance-is-resolution]] (dieselbe Lecture, dieselbe Aufloesungsfrage bei MinHash),
  [[cs336-metric-is-a-suspicion]], [[cs336-mutation-test-blind-spots]].

## Was Dolmas 1e-15 kostet: exponentiell in Bits je Element (v179)

- Beim optimalen k ist die Haelfte der Bits gesetzt, also **f* = 2^(−k*) = e^(−(ln 2)²·m/n)**: ln f*
  ist linear in den Bits je Element. Jede Dekade kostet **ln 10/(ln 2)² = 4,7925 Bits je Element** und
  **log₂ 10 = 3,3219 Hashes je Anfrage**, beide additiv. Lecture 14s Dolma-Ziel 1e-15 (Trace Z. 510)
  sind **71,8879 Bits (knapp 9 Bytes) je Absatz bei k = 50** (k* = 49,83; Rate bei k = 50
  1,0001e-15).
- Die zwei Lecture-Saetze halten verschiedene Partner fest: Zeile 466 („polynomially with memory")
  ist **festes k = 1** (f ≈ n/m; bei festem k allgemein f ≈ (kn/m)^k, m/n = −k/ln(1 − f^(1/k))), Zeile
  450 („exponentially with more time/compute") gilt nur, wenn **der Speicher mitwaechst**. Rechenzeit
  allein hat bei festem m/n die Untergrenze f*; in Lecture 14s eigener Analyse (m = 1000, n = 100) ist
  k = 7 exakt optimal (0,0082), ihr k = 10 gibt 0,0102, k = 20 0,0547. Mit festem k braucht 1e-15:
  k = 1 10¹⁵ Bits (125 TB) je Absatz, k = 2 6,32e7, k = 8 595,91, k = 32 77,06.
- e^(−(ln 2)²) = 0,6185 liegt neben (√5 − 1)/2 = 0,6180 aus v178 — zwei verschiedene Groessen, keine
  Identitaet.
- Das 1-%-Beispiel des Concepts ist d = 2 derselben Formel: 9,5851 Bits je Element; vorher stand dort
  9,58 Mio. Bits und „1,14 MB" (das ist MiB; richtig 1,20 MB).
- Siehe [[cs336-bloom-measured-rate]], [[cs336-inverted-question-gaps]].

## MiniCPMs Formtabelle und wie weit „~5x“ reicht (v180)

- Lecture 11 S. 13 druckt MiniCPMs sieben Suchmodelle **als Bild** (pdftotext liest die Tabelle
  nicht; erst die gerenderte Seite). **N = L·(4d² + 3·d·d_ff) = 11,5·L·d²** (d_ff = 2,5·d) trifft
  jede gedruckte Zeile auf drei Stellen; **A3s 12·L·d² (+4,35 %) und ein FFN mit zwei Matrizen
  (9·L·d², −21,74 %) treffen keine** — die Tabelle beweist selbst, dass das FFN gated ist. Fest sind
  d_h = 64 und d_ff/d = 2,5; das Seitenverhaeltnis d/L wandert von 40 auf 56 (+40 %), „fix the aspect
  ratio“ heisst „in einem schmalen Band“.
- „~5x“ = 2,5/0,499 = **5,01** (0,6998 Dekaden), gezaehlt in N und vom groessten Suchmodell aus. Eine
  Gerade ueber die sieben Groessen dreht sich um den Log-Schwerpunkt **N̄ = 0,0896 Mrd.**; von dort
  **27,89× = 1,4454 Dekaden**, 2,0653-mal so viele — das ist der Hebelarm fuer einen Steigungsfehler.
  In Compute bei festem D/N 25,10×. Fuer A3 (Suche = 25 % der Ziel-FLOPs, S. 1): bei a = 1/2 ist das
  ein groesster Suchlauf mit 15,94 % des Suchbudgets; die 1-Mrd.-Luecke (2,00×) braucht 99,60 %.
- Gebaut als Karte `minicpm-shape-gap` und Modus D des Labs `target-config`; Lecture 11 erreicht das
  Lab jetzt. Render-Sweep-Kniff: ein neuer Modus mit eigenen Reglern in einem Lab mit grossem
  Zustandsprodukt bekommt Funktions-Optionen (`tcOld`/`tcNew`), damit nur +12 Zustaende entstehen;
  die gekreuzten Zustaende (alte Modi mit bewegten neuen Reglern, Modus D mit jedem alten Regler
  umgelegt) rendert der eigene Block.
- Siehe [[cs336-extrapolation-lever-arm]].

## Chinchillas drei Methoden und ihr D/N (v181)

- Lecture 9 S. 45 druckt die drei Methoden **als Bild**: a = 0,50 (Minimum ueber Trainingskurven),
  0,49 (IsoFLOP-Profile), 0,46 (parametrischer Fit), Kaplan 0,73; S. 46–48 projizieren fuer Gophers
  5,76·10²³ auf 67 / 63 / 40 Mrd.; S. 49 nennt Methode 3 „likely flawed“. Unter C = 6ND: D/N **21,39 /
  24,19 / 60,00**; Hoffmanns gedruckte Parameter geben **32,19 Mrd. und 92,65** (sie treffen ihre eigene
  40-Mrd.-Projektion nicht).
- **D/N = C/(6N²)**: ein Groessenfaktor f ist f² im Verhaeltnis (192 gegen 20 sind in N nur 3,0984×);
  Drift **10^(1−2a) je Dekade**, konstant nur bei a = 1/2; im Joint Fit **D*/N* =
  (βB/(αA))^(2/(α+β))·(C/6)^((α−β)/(α+β))** — 10 % in B/A sind 36 % in D/N. MiniCPM (L11 S. 23) hat
  α = β, also keine Drift: 91,21 gegen gedruckt 95,60.
- Produktentscheidung: die Wahrheit von `run-plan` ist Methode 3 (D/N 42,26 am eigenen Ziel) und sagt
  das jetzt; `target-config`s Probe „ueber 30 heisst falsch“ war ein Lernfehler (LLaMA 3 IsoFLOP = 39)
  und ist durch die D/N-Probe gegen die eigenen gemessenen Minima ersetzt.
- Werkzeug: eine Suche auf Loss-*Werten* loest ein flaches Tal nur auf ~1e-7 auf, eine Bisektion auf
  dem *Vorzeichen der Steigung* auf Maschinenpraezision (gemessen 3,6·10⁻¹⁵). Eine Toleranz, die an
  der Suche haengt, liess im Mutationstest eine Verschiebung um 1e-7 durch.
- Siehe [[cs336-extrapolation-lever-arm]], [[cs336-tolerance-is-resolution]].

## DeepSeeks 0,25-%-Band und was A3 hochrechnen muss (v182)

- Lecture 11 S. 28 druckt DeepSeeks zwei Batch-×-LR-Gitter **als Bild** (10¹⁷ und 10²⁰ FLOPs, Loss je
  Zelle; bei 400 dpi lesbar), S. 29 Gleichung (1): η_opt = 0,3118·C^−0,1250, B_opt = 0,2920·C^0,3271,
  gefittet durch alle Laeufe „within 0.25% of min“. Bei 10²⁰ sind das 20 von 120 Zellen, LR-Band 1,75
  Zweierpotenzen, Batch-Band 1.
- **Messbarkeit eines Hyperparameter-Gesetzes = Wanderung des Optimums / Bandbreite.** Ueber drei
  Dekaden: LR 0,7118, Batch 3,2598 — deshalb „questionable“ nur beim LR-Fit. Dieselbe Flachheit macht
  die LR-Wahl gutmuetig: uebernehmen bis zum 128-Fachen (7/8 Zweierpotenz, 1/8 je Verdopplung), den
  Batch nur bis zum 2,8850-Fachen. Fuer A3 (48 gegen 1 h): Batch hochrechnen (×3,5476), LR uebernehmen.
- Ein argmin aus einem kleinen Gitter ist Rauschen: bei 10¹⁷ fuenf verstreute Bandzellen, eine leere Zeile
  dazwischen, Nachbarsprünge > 0,25 %.
- Produktentscheidung: Glossar-E = 1,69 gehoert zu MassiveText (Hoffmann, Anhang A), nicht WebText.
- Siehe [[cs336-extrapolation-lever-arm]], [[cs336-tolerance-is-resolution]].

## μP auf dem Pruefstand: ein ✓ ist ein argmin, ein ✗ hat eine Groesse (v183)

- Lecture 11 S. 46–54 druckt Lingles μP-Ablationstabellen **als Bild** (Loss je Breite 128/512/2048,
  Basis-LR 2^−10…2^−2, Tiefe 24; S. 54 SP-Tabelle und Lauf bis 10 Mrd. bei Tiefe 12). Gegen Lingle
  (arXiv 2404.05728 v6) Zelle fuer Zelle geprueft; die Arbeit nennt keine Vokabulargroesse (T5-Tokenizer).
- **Alle zwoelf ✓/✗ der Folien folgen aus der argmin-Regel** (gleiche Spalte bei jeder Breite). Ein ✓
  loest die beste LR nur auf Faktor 4 auf; ein ✗ braucht eine zweite Zahl, die **Strafe** beim
  Uebertragen von der kleinsten auf die groesste Breite: RMSNorm-Vektor-Gain 0,052, Weight Decay
  (λ = 0,1, AdamW-Form) 0,033, Skalar-Gain 0,017, Lion 0,008 Nats — SP dagegen 4,509 (Divergenz).
- **Ein argmin am Rand ist eine Schranke:** SPs 2048er-Minimum steht in der Randspalte 2^−10; Lingles
  feines Gitter (Anhang A.3, Tab. 6) legt es auf 2^−12 (2,574), die Optima 2^−6/2^−7/2^−12 sind keine
  Gerade, und μPs Vorsprung bei 2048 schrumpft von 0,227 auf 0,063 (×3,6032). Der grosse Lauf mit fuenf
  Spalten (Tab. 7) wandert bei 600 Mio./10 Mrd. auf 2^−5, Strafe 0,006 = 0,2776 %.
- Produktentscheidung: Fuer A3 gilt die **SP-Zeile** (eine peak_value fuer alle Parameter, kein μP-Feld,
  A1s lernbarer RMSNorm-Gain je Dimension) — LR an der groessten Sonde suchen, Gitter bis zum
  beidseitigen Anstieg erweitern. Glossar „Stoerfaktoren beim Transfer“ behauptete einen Mechanismus
  (Gains „wachsen zu schnell“), den weder Folie noch Arbeit tragen; jetzt die gemessene Wanderung.
- Siehe [[cs336-band-vs-drift]], [[cs336-extrapolation-lever-arm]].

## Speculative Sampling: warum die Stichprobe exakt ist und wann es schneller wird (v184)

- Lecture 10 (S. 15–16, Trace-Zeilen 452–496) beweist die Exaktheit nur mit Buchstaben fuer zwei Tokens
  und nennt die Annahmeregel nur „accept if it looks good“; die App fuehrte Speculative Decoding bis v183
  nur als Satz (Nutzen „haengt von Akzeptanzrate, Draft-Kosten, Blocklaenge … ab“), ohne Regel und Zahl.
- **Die Regel:** annehmen mit min(1, q/p), sonst aus norm(max(q − p, 0)) ziehen (p = Draft, q = Target wie
  Lecture und Chen et al. 2023 Alg. 2; **Leviathan et al. 2022 vertauschen die Buchstaben**). Abgelehnt
  wird Σ max(p − q, 0) = Σ max(q − p, 0) = 1 − α, also min(p, q) + max(q − p, 0) = q fuer jeden Draft.
- **Stille Fehler:** „aus q nachziehen“ und „Residuum vertauscht“ behalten die Annahmerate α (Lecture-Fall
  0,8) und liegen um TV 0,12 bzw. 0,2 daneben (vertauscht = exakt die Draft-Verteilung); die Schwelle
  q ≥ p laesst uebersampelte Tokens ganz verschwinden (TV 0,6). Ein Rauchtest mit p = q sieht drei der
  vier Fehler nicht; nur „Division vergessen“ stuerzt dort ab (Residuum leer). **Eine Annahmerate belegt
  keine Korrektheit.**
- **Tempo:** E = (1 − α^(γ+1))/(1 − α) (Leviathan Gl. 1), S = E/(1 + γc) (Thm. 3.8), ein γ hilft genau dann,
  wenn α > c (Kor. 3.9). Erweitert um Lecture 10s eigene Roofline (989/3,35 = 295,2239, Intensitaet B·T):
  der Pruefpass kostet max(1, B(γ+1)/295,2239) Decode-Schritte. Lecture-Fall, c = 8/70: S = 2,3070 bei B = 1
  (bestes γ 5), 2,1813 bei B = 64 (bestes γ 3), 0,7014 bei B = 256 — dort verliert jedes γ.
- Neue Karte `speculative-sampling` (L10, Concept `serving-optimizations`), neues Lab gleichen Namens
  (Modul `inference`). Kein Assignment fragt danach (Concept steht auf der „lecture-only“-Liste).
- Werkzeug: `review order` hatte einen festen Horizont von 30 Sitzungen × 10 Karten = 300; die 301. Karte
  brach ihn. Jetzt ⌈Deck/10⌉ — die Aussage war nie die Zahl 30.

## Feine und geteilte Experten: gleiche FLOPs, andere Kombinationen (v185)

- Lecture 4 Folie 20–23 (DeepSeeks feinere und geteilte Experten, DeepSeekMoE Abb. 3, OLMoEs Gegenbefund,
  Routing-Tabelle von zwoelf Modellen) stand bis v184 nirgends in der App; MoE ist reiner Lecture-Stoff
  (kein Assignment fragt danach, beide Concepts stehen auf der „lecture-only“-Liste).
- **Was sich bei gleichen Parametern aendert:** n = m·N Experten zu je 1/m, k = m·K aktiv, also gesamt N und
  aktiv K unveraendert; es waechst nur C(n − K_s, k − K_s) (DeepSeekMoE §3.1/§3.2). **Ein geteilter Expert
  behaelt genau k/n der Kombinationen**, weil C(n − 1, k − 1)/C(n, k) = k/n — OLMoEs „almost 90 %“ (35.960 →
  4.495) ist exakt 7/8, DeepSeeks (a) → (b) (120 → 15) dasselbe Achtel. „1 shared expert“ traegt in Abb. 3
  50 / 25 / 12,5 % der aktiven Rechnung, weil er mit m schrumpft.
- **OLMoEs Konfiguration mit geteiltem Expert ist DeepSeeks Balken (c)** (32 Experten, 4 aktiv, 1 geteilt);
  Abb. 3 misst „mit gegen ohne“ nur bei m = 1 ((a) gegen (b)). Die beiden Ablationen beantworten die Frage
  fuer verschiedene Aufbauten, kein Widerspruch an derselben Stelle.
- **Kombinationen sind kein Qualitaetsmass:** DeepSeekMoE §4.4 (1/2/4 geteilt bei 64/8) 1.134,6-mal weniger
  Kombinationen, Pile-Loss 1,808 / 1,806 / 1,811; OLMoE 8 → 35.960 → 4.426.165.368 Kombinationen bringt
  rund 10 % und dann 1–2 %. DBRX „65x“ = C(16, 4)/C(8, 2).
- Neue Karte `moe-fine-grained-shared` (L4 direkt nach `moe-output`, Concept `moe` mit zwei neuen Begriffen),
  neues Lab `moe-granularity` (Modul `architecture`). Folie 23s „Fine-grained ratio“ bewusst nicht
  verrechnet: die Folie sagt nicht, auf welches dichte FFN sie sich bezieht (eine Bezugsgroesse fuer alle
  Zeilen ist nicht belegt; die Model-Configs wurden in v185 nicht geholt).

## MLA: derselbe Eingriff, drei Faktoren und ein anderer Zwilling (v187)

- **Ein Latentvektor ersetzt Key und Value zugleich.** c_t = W^DKV h_t, k = W^UK c, v = W^UV c (L4 S. 45).
  Damit entfallen gegenueber M_KV beide Faktoren, die MHA/GQA/MQA teilen: der Faktor 2 (Keys und Values)
  und die Head-Achse H_kv · d_head. DeepSeek-V2: 2 · 128 · 128 = 32.768 Elemente je Token und Layer gegen
  d_c + d_h^R = 512 + 64 = **576**, also **56,8889x**. Als GQA ausgedrueckt **2,25 Gruppen** — ein Wert,
  den GQA nicht annehmen kann (2 Gruppen = 512, 3 = 768).
- **Lecture 10s „16.384 -> 512“ ist die halbe Ersparnis.** N*H ist die Breite von Keys *oder* Values;
  gespeichert werden beide. Die Folie legt 32 nahe, vollstaendig sind es 56,8889. Wer den Faktor 2 vergisst,
  verschenkt genau den Punkt, der MLA von GQA unterscheidet.
- **Der gemessene Faktor gehoert einem anderen Zwilling.** Alle vier gedruckten Cachezahlen von Table 9
  entstehen exakt als 576 · L und 2 · Breite · L: Small 576 · 27 = 15.552 / 2 · 2.048 · 27 = 110.592,
  Large 576 · 60 = 34.560 / 2 · 7.168 · 60 = 860.160. Die MLA-Seite traegt DeepSeek-V2s 576, der
  MHA-Zwilling aber **7.168 statt 16.384** — gebaut auf dieselbe Parameterzahl, nicht auf dieselbe
  Kopfform. Darum misst Table 9 **24,8889** und nicht 56,8889. Drei Faktoren, eine Folie, nur einer
  gemessen; beide Zahlen richtig, verschiedene Fragen.
- **Table 8 ist die Leiter, Table 9 der Sprung.** MQA < GQA < MHA auf allen vier Benchmarks (weniger
  KV-Heads kosten Qualitaet) — MLA ist dagegen in **sieben von acht** Spalten besser als MHA. Eine
  Kompression, die gewinnt statt zu kosten, ist keine weitere Stufe derselben Leiter.
- **RoPE verhindert die Absorption, und zwar unsichtbar bei Abstand null.** Ohne RoPE darf W^UK in die
  Q-Projektion: ⟨h W^Q, W^UK c⟩ = ⟨h W^Q W^UK, c⟩. Mit RoPE steht R_{j−t} *zwischen* den Matrizen, also
  gibt es ein Produkt je Abstand. **Bei Δ = 0 ist R_0 die Einheitsmatrix, dort stimmt die unzulaessige
  Verschmelzung** — ein Test, der nur den aktuellen Token gegen sich selbst prueft, wird gruen. Deshalb
  bleiben 64 Dimensionen unkomprimiert und geteilt: 512 + 64 ist die Summe aus Absorbierbarem und dem,
  was dafuer draussen bleiben muss.
- **Eine gerundete Tabellenzahl legt ihren Summanden nicht fest.** 110,6K (auf 0,1K gerundet) wird von
  Breite 2.048 *und* 2.049 getroffen; die Eindeutigkeit kommt erst aus einer sachlichen Zusatzannahme
  (eine Attention-Breite ist eine ganze Zahl von Koepfen der Breite d_head). Ein Guard, der aus einer
  gerundeten Zahl Eindeutigkeit behauptet, behauptet mehr als die Quelle hergibt — die Annahme gehoert
  in den Guard geschrieben. (Im grossen Paar ist 7.168 auch ohne sie eindeutig.)
- **Ein Figurenvergleich ueber Ziffernfolgen ist blind fuer Vorzeichen und fuer Umstellungen gleicher
  Ziffern.** „12 auf −5, −12 und 5“ und „12 auf 5, −12 und −5“ haben dieselben Ziffernfolgen; eine
  Vertauschung in der englischen Fassung ist daher nur zu fangen, wenn die Folge auch *englisch* verankert
  ist, nicht nur deutsch.
- Neue Karte `mla-latent-cache` (L10 direkt nach `kv-cache`, Concept `attention-variants` von
  „MHA, MQA & GQA“ auf „MHA, MQA, GQA & MLA“ erweitert), neues Lab `mla-cache` (Modul `inference`).
  Die 93,3 % des DeepSeek-V2-Abstracts bewusst **nicht** verbaut: sie vergleichen zwei verschiedene Modelle
  (95 gegen 60 Layer) und enthalten die 6-Bit-Quantisierung, also keine Aussage ueber MLA allein.

## Token Dropping: der Batch entscheidet, nicht deine Sequenz (v188)

- **Die Routinggruppe ist beim Serving der Batch.** L4 S. 34, echter PDF-Text: „Token dropping from
  routing happens at a batch level - this means that other people's queries can drop your token!"
  In C = ⌈c_f · T · k / E⌉ ist T die Routinggruppe, also beim Serving der ganze Batch samt fremder
  Anfragen. Damit ist die Funktion, die ein MoE beim Serving berechnet, **keine Funktion der eigenen
  Eingabe allein**. Der Effekt ueberlebt Temperatur 0, weil sich die Verteilung selbst aendert und
  nicht die Ziehung daraus: ein verworfenes Token bekommt nur den Residual-Pfad.
- **Das Drop-Ledger sieht jeden Expert einzeln.** D = Σ_e max(0, L_e − C). Die Lasten summieren sich
  immer zu T·k und die Capacities zu E·C ≥ T·k, aggregiert reicht der Platz also stets — und trotzdem
  faellt etwas heraus, weil ein freier Slot bei einem Expert den Ueberhang bei einem anderen nicht
  aufnimmt. Das Beispiel der Folie zeigt beides gleichzeitig: T = 6, E = 3, k = 1, c_f = 1 gibt C = 2,
  Lasten 1/2/3, „over" faellt heraus, **waehrend bei Expert 0 ein Slot leer bleibt** und E·C = 6 exakt
  T·k = 6 ist. Bei c_f = 1 und durch E teilbarem T·k ist perfekte Balance deshalb nicht eine
  Optimierung, sondern die **einzige** verlustfreie Konfiguration (bewiesen ueber alle 3⁶ = 729
  Routings, in beiden Richtungen).
- **Ein Capacity Factor allein ist keine Sicherheitsangabe.** Bei unabhaengigem gleichverteiltem
  Routing ist L_e randweise Bin(T, k/E), also **σ/μ = √((E−1)/T) exakt**: Die mittlere Last waechst
  mit T, ihre Streuung nur mit √T. Derselbe c_f ist deshalb bei verschiedenen Batchgroessen ein
  voellig anderer Sicherheitsabstand — c_f = 1,25 bei E = 8 ist bei T = 64 ein z von 0,7559
  (4,5313 % erwartete Drops) und bei T = 4.096 eines von 6,0474, exakt das 8-fache, weil z mit √T
  waechst. Bei c_f = 1 ist z dagegen **identisch 0** fuer jedes T (C = μ), und die Drop-Rate faellt
  trotzdem von 34,3609 % auf 1,6489 % — der Abfall gehoert also σ/μ und nicht z.
- **Und genau deshalb ist die Rechnung eine untere Schranke.** Unter Unabhaengigkeit waeren Drops bei
  grossem Batch praktisch ausgeschlossen, und die Folie haette kein Thema. Echtes Routing ist gelernt
  und damit korreliert; ein Batch aus aehnlichen Anfragen konzentriert Last auf dieselben Experten,
  und die mittelt sich nicht heraus. Die Warnung der Folie ist eine Aussage ueber **Korrelation**,
  nicht ueber Schwankung.
- **Praefix eines neuen Labs vor dem Schreiben gegen die App pruefen.** `mbd` war bereits von
  `microbatch-denominator` belegt, samt eigenem `mbdStageMarkup`; `sliceDeclaration` zog daraufhin die
  fremde Funktion, und die Kollision erzeugte zusaetzlich einen Fehler, der wie ein fremdes,
  vorbestehendes Problem aussah. `grep -c '\bprefix' index.html` kostet eine Sekunde.
- **Ein `type="range"` versteckt seine interessanten Werte vor `lab prose anchors`.** Der Sweep probiert
  nur `min`, `max` und `Math.round((min+max)/2)`; bei 0,5 bis 2 sind das 0,5, 1 und 2, denn
  Math.round(1,25) = 1. Ein von der Prosa zitierter Zwischenwert ist damit unerreichbar. Selects werden
  vollstaendig durchgezaehlt — fuer eine kleine, diskrete Wertemenge ist ein Select deshalb nicht nur
  die bessere Bedienung, sondern die pruefbare Variante.

## Die zwei Achten: Best-of-8-Filter gegen Gruppe von 8 (v189)

- **Lecture 16 nennt Best-of-n-Schwierigkeitsfilterung dreimal und rechnet sie nie** (S. 52 als
  einen von drei „Key steps", S. 53 Kimis „Select only examples that models fail on best-of-8",
  S. 63 Qwens „Filtering for difficulty (by best-of-n, like kimi)" samt „RL with GRPO on only
  3995 examples"). Die Bruecke in die Assignments: A5 §6.4 faehrt `group_size = 8` und bietet
  „pass@k for k between 1 and group_size" als **optionales** Log an.
- **Die Identitaet:** bei k = G ist 1 − pass@G exakt der Anteil der Prompts, deren Gruppe lauter
  gleiche Rewards hat und keinen Gradienten traegt. Keine Naeherung. Das als Nice-to-have
  angebotene Log ist damit die einzige Zahl, die sagt, welcher Teil des Gradientenbatches leer war
  - und nur eine **untere** Schranke, weil kein pass@k die vollstaendig geloesten Gruppen melden
  kann (jedes pass@k ist eins, sobald eine Antwort stimmt).
- **Der Filter waehlt nach genau dem Ereignis aus, das den Gradienten loescht.** Gleichverteilter
  Prior: Keep-Rate 1/9, Posterior Beta(1; 9) (Bayes, konjugiert), stille Gruppen 22,2222 % ->
  52,9453 % (Faktor 2,3825), Signalband um p = 0,5 von 40 % auf 4,0334 % (Faktor 9,9172). Richtung
  in allen 60 Kombinationen gleich, Hoehe eine Aussage ueber den Prior.
- **Das Vorzeichen des Befunds haengt an einer Zahl, die niemand loggt.** Mit p′ = p + s·(1 − p)
  dreht das Urteil bei s* = 0,137078; bei s = 0,4 ist der gefilterte Satz mit 1,2162 % gegen
  18,7003 % um Faktor 15,3761 besser. Die Filterregel ist eine Wette auf die SFT-Stufe dazwischen,
  nicht eine Aussage ueber die aktuelle Policy.
- **Zwei Achten sind nicht eine.** n (Filterbreite) und G (Gruppengroesse) sind unabhaengig; dass
  der Kurs beide auf 8 setzt, macht den Befund konkret und ist keine Rechenregel. Ein Regler fuer
  beide war der erste Entwurf und verbarg, dass die Zahlen unterschiedlich an ihnen haengen.
- **Stille Gruppen haben zwei Quellen, und ein Faehigkeitssprung bedient beide** - deshalb ist die
  Kurve des ungefilterten Satzes nicht monoton: der Sprung schiebt leichte Aufgaben nach p = 1.
- **Die Gruppengroesse ist der teure Hebel:** der Anteil faellt harmonisch (gleichverteilt exakt
  9/(G + 9) von unten), die Generierung kostet linear in G, und bei festen 256 Antworten je Batch
  bleiben bei G = 64 genau vier Prompts - G kauft Signal und nimmt Ablesepunkte.
- Siehe [[cs336-two-denominators-two-indices]] fuer die beiden Indizes, an denen GRPOs Biases
  haengen, und [[cs336-group-mean-own-reward]] fuer das Gruppenmittel selbst.

- **Eine alternierende Entwicklung ist ein Inhaltsfehler, den kein Float-Vergleich findet.**
  E[p'^G] als Entwicklung von (1−(1−s)(1−p))^G in Momenten von (1−p) loescht sich bei G = 64
  vollstaendig aus (C(64,32) ~ 1,8e18) und lieferte 4,66 als „Wahrscheinlichkeit". Zwei Regeln
  daraus: eine Groesse mit bekanntem Bild gehoert **gegen ihr Bild** geprueft (hier [0,1], nicht
  nur gegen eine zweite Formel), und wo eine Umformung alle Summanden positiv macht
  (p' = s + (1−s)p), ist sie der richtige Weg - nicht die naheliegende.
- **Eine Toleranz wird gemessen, nicht gesetzt - und die Messung gehoert in den Guard.** 1e-12
  sah grosszuegig aus und war nur 30,8-fach vom gemessenen Abstand entfernt; die 50-fach-Schranke
  des eigenen Blocks hat das gemeldet. Erst messen (moment 3,24e-14, band 9,44e-13), dann die
  Toleranz darauf setzen.
- **Eine Schwelle in einem Guard ist eine Behauptung ueber den Geltungsbereich.** „Der Teil von
  oben verschwindet daneben" gilt auf den Lever-Sprossen (12.870-fach bei G = 8), aber nicht bei
  G = 4 (495-fach). Die Prosa meinte die Sprossen; der Guard prueft jetzt beide Bereiche mit je
  eigener, gemessener Schranke, statt die eine Schranke ueberall zu verlangen.
- **Ein symmetrischer Prior macht zwei verschiedene Groessen numerisch gleich und damit jeden
  Anker zwischen ihnen blind.** Bei Beta(1; 1) sind „alle falsch" und „alle richtig" beide
  11,1111 %. Der Guard verlangt deshalb, dass mindestens ein angebotener Prior sie um Faktor 10
  trennt, verankert den Render **dort**, und verlangt umgekehrt, dass ein symmetrischer Prior sie
  exakt gleich macht - beide Richtungen.
- **Eine Richtungsaussage ueber eine Groesse, die von zwei fallenden Faktoren haengt, ist keine
  Eigenschaft des Reglers.** Der Standardfehler ueber G faellt beim mittellastigen Prior und
  steigt bei den beiden anderen (256/G und q fallen gleichzeitig). Die Prosa behauptete zuerst
  die Richtung; jetzt misst das Lab sie an den Reglerraendern und der Guard verlangt, dass
  **beide** Richtungen erreichbar bleiben, sonst waere der Satz unfalsifizierbar.
- **Ein Wechsel zweier Kurven, die sich am Rand wieder treffen, darf nicht am Rand getestet
  werden.** Bei s = 1 ist jede Aufgabe geloest und beide Saetze liegen bei eins; eine Pruefung
  dort sieht Gleichheit und meldete „kein Wechsel", obwohl der Wechsel bei 0,137078 liegt.
  Richtig ist Rastersuche nach dem Vorzeichenwechsel, dann Halbierung - und der Guard verlangt
  zusaetzlich, dass die Kurven sich am Rand treffen, also genau den Grund, aus dem der naive
  Test versagt.
- **Zitierte Saetze stehen oft in der Stage, nicht in den Kartenfeldern.** Ein Satzcheck ueber
  `bonTexts` allein war fuer zwei der drei woertlichen Zitate stumm; er muss die Vereinigung aus
  Kartenfeldern und uebersetzten Stage-Literalen lesen, denn das ist, was der Leser sieht.
- **Eine Wortstellung aendert die Ziffernreihenfolge.** „group_size = 8 in Assignment 5 §6.4"
  gegen „in Assignment 5 §6.4 group_size = 8" ergibt 8|5|6.4 gegen 5|6.4|8 - die
  Sprachparitaetspruefung der Zahlen faengt das, und die Uebersetzung muss der Reihenfolge des
  Originals folgen.
- **Der eigene Guard findet fehlende Registrierungen, die die volle Suite nicht nennt.** Das Lab
  fehlte in der `labs`-Liste des Moduls `rlvr`; keine andere Pruefung verlangte das. Ein neuer
  Block sollte jede Stelle, an der sein Artefakt erreichbar sein soll, ausdruecklich aufzaehlen.
- **Eine Schlankfassung ist ein Artefakt des Guards und veraltet mit ihm** (Lauf 2). Nach einer
  Guard-Mutation stellte `restore()` die Datei wieder her, baute `_slim.mjs` aber nicht neu; die
  zwei folgenden HTML-Kontrollen liefen gegen den mutierten Guard und meldeten „gefangen" - mit der
  Meldung der *vorigen* Mutation (`9/(G + 9) is 0.75`). Eine fremde Fehlermeldung an einer Kontrolle
  ist das Erkennungszeichen; nach **jedem** `restore()` neu bauen.
- **Toter Code macht Mutationen inert, und die Antwort ist Loeschen.** Die Rueckfallzeile in
  `bonPassKs` war durch eine andere Guard-Regel (G teilt 256, Zweierpotenz) unerreichbar und machte
  zwei Mutationen unfangbar. Geloescht: eine ist jetzt gefangen, die andere existiert nicht mehr.
- **Ein Label ist eine zweite Angabe derselben Parameter.** Die Pruefung „es gibt einen
  symmetrischen Prior" war blind, sobald es zwei gab und einer kippte (Beta(2; 3) unter dem Label
  Beta(2; 2)). Der Leser liest die Parameter aus dem Label; jedes Label traegt jetzt `Beta(a; b)`.
- **Ein Zitat-Mutant muss alle Vorkommen ersetzen** - ein Satz, der dreimal im HTML steht, ist gegen
  eine Einzelmutation blind, und „nicht mehr zitiert" ist eine Aussage ueber alle Stellen.
- **Ein Doku-Fehler vorne in der Suite verdeckt einen Inhaltsfehler hinten** (Lauf 3). Weil der
  `activity.md`-Eintrag fehlte, scheiterte die Suite in Lauf 2 an `cache version` und erreichte
  `accordion route` und `formula field fallthrough` nie - dort standen der Quellkommentar noch auf 134
  Detailseiten statt 135 und eine Karte ohne englische `expr`, also deutsche Formelzeile im Englischen. Wer
  einen Lauf birgt, muss die Suite **bis zum Ende** gruen sehen; „scheitert nur an der Doku" ist eine
  Vermutung ueber alles, was danach kommt.

## Best-of-n als Policy: KL-Budget und Grenze (v190)

- **Lecture 15 S. 54 nennt „get 1024 LM outputs, take the best one" und rechnet es nie.** Best-of-n ist die
  eine Policy, deren Abstand zur Referenz man ohne Training kennt: KL(π_BoN ‖ π_ref) ≤ ln n − (n − 1)/n,
  bei n = 1024 also 5,932448 Nats. Der Gewinn bei normalverteiltem Reward ist σ·E[max von n
  Standardnormalen] (3,2482·σ bei n = 1024).
- **Die Grenze ist S. 56.** Der Tilt π_ref·exp(r/β) kostet bei normalverteiltem Reward σ²/(2β²) Nats und
  holt σ²/β, also Gewinn = σ·√(2·KL). Best-of-n erreicht davon 90,77 % (n = 2) bis 94,30 % (n = 1024),
  steigend. Jede Vervierfachung von n kostet ln 4 − 3/(4n) Nats, aber viermal so viel Inferenz bei
  jeder Anfrage - Best-of-n ist die ehrliche Baseline eines RLHF-Laufs, selten das Produkt.
- **Die Formel ist der stetige Grenzwert, keine Eigenschaft verschiedener Rewards.** Mit K gleich
  wahrscheinlichen Antworten, alle mit verschiedenem Reward, liegt der KL bei jedem K darunter
  (n = K = 1024: 0,0407 Nats) und erreicht die Formel erst im Grenzfall. Bei einem binaeren Verifier ist
  der KL hoechstens ln(1/p) - bei p = 0,5 und n = 1024 0,6931 statt 5,9324, Faktor 8,56. K = 2 ist genau
  der binaere Verifier bei p = ½.
- **Lehre fuer die Arbeit: der erste Satz eines Fallstricks ist eine Behauptung wie jede Zahl.** „Exakt,
  wenn verschiedene Antworten verschiedene Rewards haben" klang wie Lehrbuch und war falsch; gefunden erst,
  als der Guard eine zweite, diskrete Rechnung neben die stetige stellte. Eine Gegenprobe, die nur die
  Zahlen des Beispiels nachrechnet, haette den Satz bestaetigt.
- **Ein Integral mit Knick braucht eine gemessene Toleranz.** Der Tail-Weg zu E[max] hat bei x = 0 einen
  Sprung im Integranden; die Trapezregel verliert dort ihre spektrale Genauigkeit und liegt 3,77·10⁻¹⁰
  neben dem Dichte-Weg. Die zuerst gesetzte Toleranz 10⁻⁹ waere nur 2,65-fach gewesen; der Guard misst
  jetzt jeden Abstand und verlangt Faktor 50.

## Zwei Rewardstufen lassen Best-of-n nichts zu verbessern (v191)

- **Die Ausnutzung von Best-of-n haengt an der Form des Rewards, nicht an n.** v190 hat KL, Gewinn und
  Grenze fuer n = 1024 hingestellt; die offene Frage war, wovon die 94,3010 % abhaengen. Antwort: von der
  Zahl der Rewardstufen und davon, ob die obere Flanke beschraenkt ist.
- **Bei einem binaeren Verifier ist Best-of-n die Optimalpolicy - exakt dieselbe Verteilung, nicht fast.**
  Ein zweistufiger Reward hat genau eine Kennzahl zu verschieben, die Trefferrate; der Tilt
  π_ref·exp(r/β) verschiebt genau die und laesst die Verhaeltnisse innerhalb beider Klassen unberuehrt.
  Zu jedem n gehoert ein β mit e^(1/β) = q(1−p)/((1−q)p), bei p = 0,5 exakt 2^n − 1. Ausnutzung bei jedem
  p und jedem n genau 100 %. **Folge fuer A5:** in der RLVR-Haelfte kauft GRPO nicht Reward je Nat, sondern
  den Zeitpunkt der Zahlung - einmal im Training statt n Generierungen je Anfrage. In der DPO-Haelfte
  (gelerntes Reward-Modell, Flanke) gilt dagegen die Rechnung von v190.
- **Die Gegenrichtung: die Zahl der Stufen ist der Regler, die Beschraenktheit der Flanke das Vorzeichen.**
  Gleichverteilte Leiter mit L Stufen, Gewinn ueber dem Referenzmittel: L = 2 exakt 1; L = 16 bei n = 2
  94,9672 %; jede Leiter laeuft mit wachsendem n gegen 100 %, weil Best-of-n irgendwann sicher die beste
  Antwort zieht. Der stetige normalverteilte Fall ist nach oben unbeschraenkt und liegt bei n = 4096 noch
  5,2179 Prozentpunkte darunter (90,7749 % bei n = 2 bis 94,7821 % bei n = 4096). **Nicht** „erreicht die
  Grenze nie": E[max von n] ~ sqrt(2 ln n) und sqrt(2 KL) = sqrt(2 ln n - 2 + 2/n) teilen ihren fuehrenden
  Term, die Ausnutzung laeuft gegen eins - nur logarithmisch langsam (Vierfachschritt 1024 -> 4096:
  0,4811 Punkte, der naechste 0,4012). Das war ein eigener Ueberclaim in der ersten Fassung.
- **Eine Zahl, die zwei Rechenwege verschieden ausrechnen, darf nicht gedruckt werden.** Bei n = 2^40
  liegen Dichte- und Tail-Integral fuer E[max] 2,5 Prozentpunkte auseinander (97,54 gegen 99,99), weil
  Phi^(n-1) dort an der Gleitkommaauflaesung von Phi nahe eins haengt; bis n = 10^6 stimmen sie auf acht
  Stellen. Die Grenze der Rechnung gehoert in den Guard, der die Uebereinstimmung an den gedruckten n
  selbst prueft.
- **Best-of-n zahlt zweimal.** Fuer denselben Gewinn braucht der Tilt bei n = 1024 nur Gewinn²/2 =
  5,275530 statt 5,932448 Nats, also 11,0733 % weniger Budget - und eine Generierung statt 1024.
- **Root Cause, die zweimal getaeuscht hat: ein Verhaeltnis kann ueberlaufen, wo sein Logarithmus endlich
  bleibt.** Die Odds als `(1−w)(1−p)/(w·p)` gerechnet liefen bei p = 0,5 und n ≥ 1024 auf `Infinity`, weil
  w = 5,56·10⁻³⁰⁹ darstellbar ist und 1/w nicht - und liessen einen voellig gewoehnlichen Tilt
  (β = 0,000352 bei n = 4096) wie einen entarteten aussehen. In Logs gerechnet, ln((1−p)^n) = n·ln(1−p),
  ist β an jeder Einstellung endlich und positiv. **Und die erste Guard-Fassung verzweigte auf `q >= 1`
  statt auf die Ueberlauf-Bedingung** und meldete damit einen Defekt dort, wo keiner war (p = 0,1,
  n = 1024: w = 1,5·10⁻⁴⁷, q in einem Double exakt eins, β = 0,009084 normal) - die falsche Verzweigung
  haette genau den einen Fall verdeckt, der wirklich kaputt war. Lehre: die Abbruchbedingung einer
  Pruefung auf die Groesse pruefen, die wirklich ueberlaeuft, nicht auf die, die danach auffaellig wird.
- **Eine Aufzaehlung als „zweite Route" muss exakt sein, sonst misst sie ihre eigene Akkumulation.** Die
  Summe ueber alle 2^n Zugfolgen in Floats lag bei p = 0,3 und n = 6 um 1,1·10⁻¹⁵ neben der geschlossenen
  Form - mehr als deren eigene Rundung. In BigInt mit Nenner 10^n ist sie es nicht.
- **`renderApi` verdrahtet `en-US` fest, also sieht ein darauf gebauter Guard den deutschen Render nie.**
  Zweiten Kontext mit getauschtem Locale-Stub bauen (Muster `dhDeApi`) und verlangen, dass die beiden
  Renders verschieden sind - sonst ist „beide Locales" ein zweimal gezaehlter Render. Dazu: `data-`Anker
  aus `fixedNum` sind locale-abhaengig (1024 → „1.024" im Deutschen), ganzzahlige Anker gehoeren
  locale-frei geschrieben.
- **`alignment` ist eine Modul-ID, keine Assignment-ID.** Labs erreichen die A5-Seite ueber `MODULES`,
  nicht ueber `ASSIGNMENTS` (a1 bis a5) und nicht ueber deren `missions`-Listen.

## Der Boden, den kein Zukauf an GPUs senkt (v192)

- **Aktivierungsspeicher je Transformer-Schicht, Lecture 7 Folien 40-45 (Korthikanti et al. 2022,
  auf Folie 41 zitiert), in Bytes je Element des s·b·h-Gitters:** ohne Parallelismus 34 + 5·a·s/h;
  unter Tensor-Parallelismus vom Grad t `10 + 24/t + 5·a·s/(h·t)`; mit Sequence-Parallelismus dazu
  exakt `(34 + 5·a·s/h)/t`. Die 10 lassen sich nicht sharden (Folie 43: LayerNorm 4, Dropout 2,
  Blockeingaenge 4 - alles punktweise), die 24 schon (8 im Attention-Block, 16 im MLP). **Die 34
  steht auf keiner Folie**; sie ist 4 (zwei LayerNorms) + 11 (Attention) + 19 (MLP).
- **Die absolute Ersparnis des Sequence-Parallelismus ist konfigurationsfrei, die der Rekomputation
  nicht - deshalb kreuzen sich die beiden Massnahmen.** A_TP − A_TP+SP = 10·s·b·h·(1 − 1/t) enthaelt
  kein a und kein s/d_head; was Folie 42 per Rekomputation spart, ist 5·a·s/(h·t). Gleich sind sie
  bei **s\* = (Boden/Quadratkoeffizient)·d_head·(t − 1)**, also 1.792 mit Dropout und 3.584 ohne
  (t = 8, d_head = 128). Die Sequenzlaenge des Kurses, A2s 2.048, liegt **zwischen** beiden: welche
  Massnahme der groessere Hebel ist, haengt an einer Architekturentscheidung, die Folie 42 nicht
  nennt. **GPT-3 hat Dropout, A1s Modell nicht** - das Wort kommt im A1-Handout null Mal vor, und
  L3 S. 50 fuehrt LLaMA und PaLM mit 0. Ohne Dropout: 32 + 2·a·s/h, Boden 8, geteilt weiter 24.
- **Sequence-Parallelismus hilft dort am wenigsten, wo die Sequenz am laengsten ist** - der Posten,
  der mit der Sequenz waechst, ist derjenige, den Tensor-Parallelismus schon teilt. Verhaeltnis bei
  t = 8: 1,6140 bei s = 2.048, 1,1977 bei s = 8.192, aber 3,0588 nach der Rekomputation (und dort
  kommen s, h und a nicht mehr vor). **Drei Zahlen fuer eine Massnahme, weil sich der Nenner bewegt;
  nur die absolute Ersparnis ist eine Eigenschaft.** Der Boden als Rechnung statt als Faustregel:
  43,4783 % des Postens bei t = 8, deshalb kauft t = 8 → 16 nur 28,2609 % statt 50,0000 %.
- **Lehre fuer die Guard-Suite, die vier Defekte auf einmal erklaert: ein Quelltext-Slice von
  „meinem Marker" bis „dem naechsten Marker" ist eine Wette darauf, dass niemand dazwischen baut -
  und in diesem Repo baut jede Version dazwischen.** `speculative-sampling` → `lsh-bands` umspannte
  seit v185 fuenf spaeter gebaute Labs (410 statt 46 `tr()`-Literale), ebenso `mla-cache`,
  `moe-batch-drop` und `bon-difficulty-filter`; der Panel-Slice von `card bon dead group` wuchs von
  31 auf 62 `localizedUi`-Strings, weil v191 seinen Panel-Zweig dazwischen schob. Jeder Block
  beurteilte so fremde Labs nach **seiner eigenen** Regel. Jeder Slice endet jetzt am Marker des
  Labs, das wirklich folgt, **und jeder Block prueft selbst, dass er nicht wieder darueber
  hinausreicht.**
- **Ein Ankerliteral ist das Attribut, nicht die Anzeige.** `bklKey` schreibt
  `String(Math.round(v*1e6)/1e6)`, also sechs Dezimalen **ohne nachlaufende Null**, waehrend der
  Kasten `fixedNum(v,4)` zeigt. Von der Anzeige abgeschrieben waren `data-bkl-over="8.5587"`
  (richtig 8.558714) und `data-bkl-ratio="94.3010"` (richtig 94.300952) - letzteres durch die
  nachlaufende Null **nie** erreichbar. Die Fehlermeldung des Render-Sweeps lautet „is missing from
  the render at {state}" und sieht wie ein unerzeugbarer Zustand aus; der Zustand war in Ordnung.
- **Ein unmaskierter Punkt in einem `new RegExp` aus einer Konstante ist „beliebiges Zeichen".**
  `s:\s*1.4` traf die drei Ziffern von „s: 114/8" in einer anderen Karte und meldete eine zweite
  Deklaration von MiniCPMs 1,4.
- **Ein Fehler in Block 32 verdeckt alles ab Block 33.** v191s Kettenkopf war rot, und erst nachdem
  der Anker-Fehler weg war, kamen drei weitere vorbestehende Defekte zum Vorschein. Ein
  „bestaetigender voller Lauf" ist deshalb kein Formalismus; er ist die einzige Messung.
- **Exakte Bruchrechnung statt Toleranz.** Wo die Karte nur rationale Arithmetik druckt (BigInt
  Zaehler und Nenner), gibt es keine Toleranzkonstante zu begruenden - und damit auch keine
  ungepruefte. 504 Konfigurationen, jede Identitaet exakt.
- Die drei Pruefungen, die Shortcut-Etappe 1 fuer Block und KV-Cache verlangt, sind drei verschiedene Fragen mit je einem systematischen blinden Fleck, und das Lab `kv-equivalence` rechnet die Matrix aus: Der Aequivalenztest (Prefill = Prefill + Decode) fragt, ob zwei Wege dasselbe rechnen, und ist blind fuer jeden Fehler, den beide teilen — fehlende Skalierung mit der Wurzel aus d_head, GQA-Zuordnung und Erweitern vor dem Cachen bestehen ihn alle drei. Die Referenz auf den vollen Forward ist blind fuer den Fehler, der nur im Decode sitzt (RoPE mit Position 0). Der Shape-Assert sieht allein das Erweitern vor dem Cachen, und nur wenn er die Cache-Achse gegen H_kv prueft statt die Ausgabe-Shape. Unabhaengig heisst dabei auch, dass die Referenz K und V selbst aus K_kv erweitern muss: reicht man ihr die eigenen erweiterten Tensoren, erbt sie die GQA-Zuordnung und schweigt zu `repeat` statt `repeat_interleave`. Zwei Reglerstellungen loeschen einen Fehler fuer alle Lesarten — bei H_kv = 1 und H_kv = H sind `h mod H_kv` und `h div (H/H_kv)` dieselbe Abbildung, und bei k = 1 besteht die Maske nach dem Softmax die auf die Decode-Zeilen verkuerzte Aequivalenz, weil die einzige Decode-Zeile die letzte ist und fuer die letzte Zeile nichts zu maskieren bleibt. Eine Testaufstellung, die alle fuenf Fehler findet, braucht alle drei Pruefungen streng, H_kv strikt zwischen 1 und H, k >= 2, eine Referenz mit eigener Erweiterung und einen Assert auf die Cache-Achse.
- Ein Lab, dessen Modell *exakt* ist statt simuliert, kann die Spielzeugmodell-Falle konstruktiv nicht haben: `decode-sampling` bekommt die Logits direkt vorgegeben, `target-shift` rechnet die empirische bedingte Entropie eines Zaehlmodells, `init-scale` die zentralen Momente der abgeschnittenen Normalverteilung in geschlossener Form. Nur `causal-invariance` simulierte Attention — und nur dort fehlte eine Abhaengigkeit. Vor einem neuen "welcher Test findet was"-Lab zuerst fragen, ob das Modell exakt sein kann.

## Eine Summe haelt ihre Summanden nicht auseinander (v198)

- **Jede Aussage ueber einen einzelnen Summanden, die an der Summe geprueft wird, ist genau dann
  blind, wenn die vertauschten Summanden gleich gross sind.** Bei den ZeRO-Stufen ist das keine
  Randbemerkung, sondern der ganze Fall: B_rank = b_fix + b_shard/G, die Stufen unterscheiden sich
  nur darin, wo die Grenze zwischen den beiden Summen laeuft, und der Abstand zwischen "Stufe 2
  teilt die Gradienten" (Folie 19) und "Stufe 2 teilt die Gewichte" ist exakt
  **(b_g − b_p)(1 − 1/G)**. Er verschwindet an genau zwei Stellen und an keiner dritten: bei gleich
  breiten Posten und bei G = 1. Folie 14, Folie 25, A2, `shard-ledger` und Shortcut-Etappe 3 geben
  Gewichten und Gradienten jeweils dieselbe Breite — die Behauptung der Folien 19 und 21 ist in
  keiner Quelle des Kurses an einer Zahl pruefbar.
- **Nur eine der vier Zeilen kann die Behauptung ueberhaupt tragen.** Ohne Sharding, bei Stufe 1
  und bei Stufe 3 liegen Gewichte und Gradienten auf derselben Seite der Teilung. Vor der naechsten
  Karte dieser Art: nicht fragen, ob die Tabelle stimmt, sondern welche ihrer Zeilen eine Pruefung
  ist. Die Antwort ist oft genau eine.
- **Mehr GPUs machen den Unterschied schaerfer, nicht unschaerfer.** Der geteilte Anteil faellt mit
  1/G, also bleibt am Ende der ungeteilte stehen — und der ist bei den beiden Lesarten ein anderer.
  Das Verhaeltnis laeuft monoton gegen b_g/b_p, und die beiden Obergrenzen M/b_p und M/b_g sind
  dieser Grenzwert; darin steht weder G noch der Optimizerzustand. Die naheliegende Erwartung
  (Sharding wasche Unterschiede aus) ist genau falsch herum.
- **Eine Richtung allein belegt nichts.** Mit FP32-Gradienten sieht der vertauschte Entwurf
  schlechter aus — wer nur so herum prueft, hat eine Rangfolge bestaetigt, die er erwartet hat.
  Erst die Gegenrichtung (FP32-Gewichte, BF16-Gradienten), in der er besser aussieht, zeigt, dass
  die Zeile die Zuordnung misst. Jedes Messinstrument dieser Art gehoert doppelt gebaut.
- **Negative Null ist ein Gesundheitsmarker wie NaN und undefined.** Eine geschlossene Form, die
  ein Produkt mit einem exakt verschwindenden Faktor ist, druckt bei negativem anderem Faktor
  "−0,0000". `+ 0` normalisiert; der Guard verbietet die Zeichenfolge zusammen mit NaN.
  Siehe [[cs336-mutation-test-blind-spots]].
- **Eine gedruckte Spalte, die kein Needle liest, ist ungeprueft** — auch wenn das Modell dahinter
  dicht geprueft ist. Zwei der 53 Mutationen entkamen zuerst: die Spalte "davon erreicht" wurde
  gerendert und nie zurueckgelesen, und A2s Format liess sich eine Masterkopie geben, weil keine
  externe Quelle es verbuergte. Ein Format, das eine andere Flaeche der App schon rechnet, gehoert
  aus deren gedruckter Bilanz gelesen und nicht zweitgetippt.

## v199 (2026-12-15): wer den Aktivierungsspeicher teilt

- **ZeRO-3/FSDP teilt keine Aktivierungen** (Lecture 7 Folie 27). Ueber die Schichten teilt nur
  Pipeline-Parallelismus, und unter 1F1B haelt die erste Stage bis zu p Microbatches zu L/p Schichten, am
  Peak also wieder L. Innerhalb einer Schicht teilt TP alles ausser den vier Eingaengen der Norms und
  Linearschichten; die teilt erst Sequence-Parallelismus.
- **Llama-3-70B, 4k, BF16, FlashAttention, TP = 8:** 20,25 Werte je Token, Schicht und Einheit von d; je
  Sequenz und GPU 32,4 GB ohne, 13,6 GB mit Sequence-Parallelismus. Fuer eine GPT-3-Schicht ohne Dropout
  ergibt dieselbe Zaehlung die 24 + 8 Byte der Karte `activation-parallel-floor`.
- **Ein abgebrochener Lauf ohne Commit ist aus dem Sitzungstranskript nachspielbar**, solange er nur ueber
  Shell-Befehle geschrieben hat (v198 so geborgen). Besser: direkt nach gruener Suite committen.

## v200 (2026-12-16): was ein Kurzcheck belegen kann

- **Ein Kurzcheck sieht nur die Probleme, nach denen er fragt.** Deshalb traegt jede Frage des regulaeren
  Pfads `covers` (beruehrte Kernprobleme) und `go` (die eine Seite, die ihre Antwort lehrt); die Seite
  schreibt selbst hin, was nicht abgefragt ist. Neue Fragen immer ans Ende von `checks`, Optionen nie
  umsortieren: gespeicherte Antworten sind Indizes.
- **A5-Supplement §4.2.1 trainiert SFT ohne Antwortmaske** (verketteter Tokenstrom, Fenster fester Laenge,
  Loss auf jedem Token). Antwortmasken gehoeren zum RLVR-Teil von A5 und zu anderen SFT-Rezepten.
- **Pruefbefunde gehoeren nicht in Lerntext.** "Fehlte im Markup", "Kettenkopf", "die App hatte" stehen in
  activity.md und Kommentaren; der Guard `learner prose` haelt sie von den Seiten fern.

## v201 (2026-12-16): ein Lab, das seine Etappe korrigiert, muss nachziehen

- **Korrigiert ein Lauf eine Lernseite, weil ein Lab sie widerlegt hat, muss das Lab im selben Lauf
  umformuliert werden.** Sonst sagt es weiter "fehlt in der Etappe", waehrend die Etappe es laengst sagt
  (v196/v197 -> acht Saetze in `precision-thresholds` und `kv-equivalence`). Die Sache bleibt im Lab, die
  Behauptung ueber die andere Seite faellt weg. `learner prose` kennt diese Phrasen jetzt.
- **Kurze Labels tragen keine deutschen Funktionswoerter.** `panel i18n` fragt deshalb zusaetzlich das
  korpusabgeleitete Vokabular (`germanResidueWords`); 197 Panel-Labels erkennt nur dieses.
- **Skizzen runden wie ein Whiteboard, Labs messen.** Shortcut-Etappen nennen eine Nachkommastelle, das
  Lab behaelt vier. Eine gerundete Zahl ist in ihrer Etappe nicht eindeutig (16,9 steht zweimal), also
  verlangt der Guard sie im Satzteil, der sie benennt.


## Bruecke 2017 -> A1 auf beiden Linien (v122)

- Das Video lehrt den Transformer von 2017, A1 baut acht Teile anders (Aufbau, Platz und Art der Norm,
  Position, FFN, Bias, Embedding, Training). Seit v122 steht die Seite `#detail/guide/paper-2017` auch
  auf `main`, mit Grafik und Mini-Beispiel (LayerNorm([3, 1]) = [1, −1] gegen x + 0 = [3, 1]). Seit dem
  Merge v179 gibt es sie nur noch einmal, in der `main`-Fassung.
- **`.check-list li` ist ein Zwei-Spalten-Raster (Pfeil, Text).** Ein zweites Kind im `li` faellt in die
  1,25-rem-Pfeilspalte; jede Liste mit Knopfzeile unter dem Text braucht `grid-column: 2` fuer diese Zeile.
- **Browsertest in geplanten Laeufen:** `preview_start` ist gesperrt, `navigate` auf die `file://`-Adresse
  der `index.html` geht. Der Hash faellt dabei weg (danach `location.hash` setzen), und `i18n-en.js` laedt
  unter dem Vorschau-Schema nicht: Englisch dort nur fuer Inline-Texte pruefen, Konzepttitel headless.

## Kette -> main feldweise, byte-gleich (v123)

- **Drei-Wege-Port statt Merge:** Merge-Basis von `main` und Kette ist `5a95cf5` (v116). Ein Feld wird nur
  uebernommen, wenn `main` es seit der Basis nicht geaendert hat und die Kette schon; der Rohtext wird
  byte-gleich kopiert (Literal-Scanner ueber `{...}`/`[...]`, nicht `JSON.stringify`), damit ein spaeterer
  Merge dieselbe Aenderung zweimal sieht und nicht kollidiert. `formulas`-Felder und jeder Text, dessen
  Zahlen nur eine Kettenkarte herleitet („im Beispiel der Karte"), bleiben zurueck.
- **Probe-Merge der Kette (22.12.):** 40 Konflikte in `index.html`, alle CSS/Navigation/Renderer; Inhalte
  konfliktfrei. Der volle Merge ist eine UI-Entscheidung des Nutzers, kein Inhaltsproblem.
- `attention-explainer.html` ist seit dem Nutzer-v121 **nicht mehr** byte-gleich mit der Kette: Play/Pause
  und Voice setzen `d`-Attribute stabiler Pfade (`playPausePath`, `voicePath`), der Pill hat
  `lastChapterPillKey`; beim Merge diese Fassung behalten.
- **Browser-Vorschau haelt einen Schnappschuss:** `location.reload()` laedt nach einer Dateiaenderung den
  alten Stand (`claude-preview-page:`); nach jedem Edit erneut `navigate` auf die `file://`-Adresse.
  Unter diesem Schema laedt auch `assets/attention-explainer/manifest.js` nicht, das Video ist dort nur
  headless pruefbar.

## Eine Referenz aus derselben Quelle buergt fuer sich selbst (v180)

- Der Sprachvergleich im Waechter `stage visuals` (seit v181 Teil von `shortcut stages`) verglich eine englische Grafik mit der deutschen
  **derselben Realm**. Gegen eingebaute Fixtures (Markup nachtraeglich veraendert) funktioniert das. Steht
  das deutsche Wort aber schon im englischen Zweig von `index.html`, enthaelt die Referenz denselben Fehler,
  und der Waechter bleibt gruen. Erst die Mutation am Quelltext hat das gezeigt. Fixtures allein haetten es
  nicht gezeigt. **Lehre: eine Referenz muss eine Quelle haben, die die Mutation nicht beruehrt.** Fuer
  Sprachlecks ist das der Korpus-Detektor (`GERMAN_WORDS` + `germanResidueWords`): Er leitet das Vokabular
  aus den Datenkonstanten und dem Sprachpaket ab, nicht aus den Ternaries des Renderers.
- **Handy-Ueberlauf:** `grid-template-columns: 1fr` heisst minmax(auto, 1fr). Eine einspaltige Grid-Spalte
  waechst dann auf ihr breitestes unteilbares Token. Abhilfe ist `minmax(0, 1fr)`, fuer Fliesstext dazu
  `overflow-wrap: break-word` auf `main`. Messung im Browser bei 375 px mit allen `<details>` offen, immer mit
  Gegenprobe (Regeln per Probe-Style abschalten: es muessen wieder 23 Routen erscheinen).

## Eine Konstante vor ihrer Deklaration loescht den Lernstand still (v181)

- `readStoredUser` laeuft frueh im Skript und faengt jeden Fehler mit `catch { return normalizeUser(); }`. Liest
  die Normalisierung eine `const`, die erst weiter unten steht, wirft das einen ReferenceError, der Nutzer ist
  danach leer, und der naechste Klick speichert das Leere. Kein Test sah das, weil keiner mit gespeichertem Stand
  startete. **Regel:** Alles, was `normalizeUser` liest, steht oberhalb von `let user = readStoredUser(...)`; der
  Waechter `shortcut stages` laedt die Seite deshalb mit gespeichertem Stand neu (fuenf Seitenarten).
- **Handy-Durchgang schnell und trotzdem ehrlich:** `renderCurrent()` zeichnet die Seite, schaltet sie aber nicht
  sichtbar. Wer alle Routen in einer Schleife misst, muss `.view[hidden]` selbst umschalten, sonst misst er 348-mal
  dieselbe sichtbare Seite und meldet 0. So dauert der Durchgang 8 s je Sprache; mit Wartezeiten je Seite drosselt
  der verdeckte Browser die Zeitgeber, und es werden Minuten. Die Gegenprobe ohne die Regeln gehoert immer dazu.
- **Verteilte Suite:** Der volle Lauf dauert am Stueck rund 6 Minuten. In unabhaengige Teile zerlegt (jeder Block
  mit genau den Anweisungen, die er braucht) sind es mit sechs Prozessen unter 3 Minuten bei gleichem Urteil. Die
  gedruckten Zaehler gelten dann je Teil; vor einem Push zaehlt der Lauf am Stueck, denn ihn fuehrt auch GitHub aus.

## Die Nachbar-Regel beim BPE-Nachfuehren und A1s blindes Beispiel (v182)

- A1 §2.5 nennt das Nachfuehren der Paarzaehlungen, rechnet es aber nicht vor. Die Kurzform „(L,A) und (B,R) ab,
  (L,AB) und (AB,R) dazu“ mit L und R aus dem **alten** Wort ist genau dann falsch, wenn ein Wort das gemergte Paar
  zweimal direkt hintereinander enthaelt (Fundstellen j und j + 2 im Scan von links): hahaha nach (h, a) gibt
  (a, h) −6 statt 0, (ha, ha) 0 statt 6, (a, ha) 8 statt 2, und Merge 2 wird (a, ha). „aaa“ ist exakt, „aaaa“ nicht.
  A1s bpe_example trifft in zwoelf Merges nie ein solches Wort, seine Tests bleiben also gruen. Sicher ist: fuer
  jedes betroffene Wort alle alten Paare ab, alle neuen dazu. Ein Index, der neue Paare nie aufnimmt, wiederholt
  auf A1s Beispiel Merge 3. Lab `bpe-incremental`, Waechter `bpe incremental`.
- **Verdrahtung, die erst die Suite zeigt:** `declarationStart`/`sliceDeclaration` lesen nur eine Konstante je
  `const` (`const A=1,B=2` ist fuer den Render-Sweep unsichtbar: „no declaration for B“). Eine neue Kurzcheck-Frage
  einer Station braucht in `quick path` je einen Eintrag in `QP_KEYS` (Phrase nur in der richtigen Option) und
  `QP_ANCHORS` (Satz auf der Zielseite, DE und EN) **an ihrem Index**, sonst meldet der Guard die Nachbarfrage.
- Mutationstest-Lehre: Ein Stolperstein, der nur ueber ein Stichwort (`re.escape`) verankert ist, laesst seine
  Begruendung und Quellenangabe frei; die tragenden Satzteile pinnen und die Behauptung selbst ausfuehren
  (`"a<|endoftext|>b".split(/<|endoftext|>/)` gibt a, |, |, b).

## Eine Handaufgabe braucht einen Korpus, in dem jeder Fehler sein eigenes Ergebnis hat (v183)

- Die Station `a1-bpe` verlangte zwei BPE-Merges von Hand ohne Korpus und ohne Loesung. Ein Schluessel, der nur die
  richtige Antwort zeigt, laesst den Lerner mit „falsch“ allein. Der Korpus `tea hat tea<|endoftext|>the that that`
  ist so gesucht, dass bei Merge 1 vier Paare gleichauf liegen (je 3) und jedes einer anderen Lesart von A1 §2.5
  gehoert: (t, h) A1s Regel (max ueber Anzahl und Paar), (h, a) das zuerst gezaehlte (`max(counts, key=counts.get)`),
  (a, t) das geloeschte statt abgetrennte Special Token (Dokumente kleben zu ␠teathe), (␠, t) das kleinere Paar; bei
  Merge 2 (t, e) fuer das als Text gezaehlte `<|endoftext|>` und (h, a) fuer nicht nachgefuehrte Zaehlungen. Der
  Waechter `hand bpe key` verlangt, dass die gleichauf liegenden Paare **genau** Schluessel plus benannte Fehler sind.
- Lehre fuer jeden kuenftigen Aufgaben-Korpus: Erst pruefen, dass **jede Regel, die die Aufgabe lehrt, im Korpus eine
  Wirkung hat**. Der erste Kandidat (`hat tea<|endoftext|>that the`) hatte alle fuenf Diagnosen, aber kein Pre-Token
  kam zweimal vor; die Mutation „Pre-Token-Gewicht ignoriert“ war inert, also pruefte die Aufgabe A1s Gewichtung nie.
  Suche per Skript ueber kleine Wortlisten (Trainer mit Modi split/delete/keep und Regeln a1/first/min) findet solche
  Korpora in Sekunden; drei Woerter je Dokument genuegen.
- Verdrahtung: Block `quick path` setzte die Aufgabenschritte aus **allen** `<li>` des Abschnitts 2 zusammen; ein
  Zusatzblock mit eigenen Listen in Abschnitt 2 braucht dort einen Schnitt (`split('<div class="qp-hand"')[0]`).

## Die erste Zahl eines Laufs sieht nur den LM-Head (v184)

- Nach der letzten RMSNorm (Gain 1) hat jeder Vektor exakt die Laenge √d_model, unabhaengig von allem davor. Jedes Logit
  w·x streut deshalb mit s = √d_model · std(W_head), und der erwartete Loss bei Schritt 0 ist ln V + s²/2 (Log des
  Mittels von e^z bei normalverteilten Logits; der Abbruch der Reihe kostet bei V = 10.000 weniger als 1e-4). Mit
  PyTorch 2.11 an einem echten Pre-Norm-Modell in A1s Breite nachgemessen: mittleres logsumexp 9,2579 gegen 9,2577,
  PyTorch-Standard 9,3769 gegen 9,3770.
- Der Loss eines Batches wackelt um das Ziel-Logit (Streuung s je Token), nicht um logsumexp; logits.std() wackelt kaum.
  Deshalb trennt logits.std() alle sichtbaren Init-Fehler (0,308 richtig, 0,312 Grenzen ±3, 0,004 std=σ², 0,000 Gain
  null, 0,577 nn.Linear-Standard), der Loss allein nicht: std=σ² und Gain null liegen beide auf ln V = 9,210.
- Strukturell blind: die Breitenregel auf dem Embedding (dieselben Zahlen wie richtig). Allgemein: eine Pruefung hinter
  einer Normierung sieht nichts, was nur Laengen davor aendert.
- Waechter-Lehren aus dem Mutationstest (29/31 im ersten Anlauf): Labels, die gegen `QP_START_CASES` selbst geprueft
  wurden, liessen ein deutsches Label im Englischen durch (Referenz aus derselben Quelle); und ein Wert im Rechenbuch, als
  Fragment gesucht, fand sich in der Summe der naechsten Zeile wieder (9,2103 in „9,2103 + 0,0474“). Beides behoben:
  Labels im Waechter getippt, Rechenbuch Zeile fuer Zeile als Paare verglichen; danach 31/31.

## Eine Handaufgabe gehoert an jede Stelle, die dieselbe Rechnung verlangt (v185)

- Der Lecture-Weg (Assignment-Guide, Themen = `missions`) und der regulaere Pfad (Stationen) formulieren teils
  dieselbe Aufgabe in eigenen Worten. Bekommt eine Station einen Korpus mit Schluessel, bleibt der Zwilling im anderen
  Weg sonst ohne: A1-Thema `text-tokenizer` verlangte die BPE-Handrechnung noch einen Lauf nach v183 ohne Korpus.
- Mechanik: `ASSIGNMENT_MISSION_GUIDES[<thema>].hand = "<id>"`, und `assignmentMissionMarkup` rendert
  `qpHandMarkup({hand})` zwischen Auftrag und Problemliste. Derselbe Block aus derselben Funktion, kein Duplikat; der
  Waechter `mission hand bpe` verlangt Bytegleichheit mit der Station, damit `hand bpe key` fuer beide Orte gilt.
- Die Zuordnung Thema ↔ Handaufgabe wird aus dem Auftragstext gelesen (`BPE-Merges … von Hand` / `BPE merges by
  hand`), nicht als Liste getippt: ein neues Thema mit derselben Forderung faellt ohne Block auf. Fuer die naechste
  Handaufgabe (etwa `start-loss` an einem Thema) denselben Weg nehmen und das Lesemuster erweitern.

## Farbschema gehoert dem Browser, Rahmen gehoeren dem Bedienbaren (v186)

- Das Farbschema steht allein unter `cs336-theme-v1` und nur als `"dark"`. Solange es im Nutzerobjekt lag, konnte jeder Login,
  Import und fehlgeschlagene Speichervorgang einen alten Dunkel-Wert zurueckbringen. Hell hat keinen Eintrag, weil ein
  Loeschen auch bei vollem Speicher gelingt, ein Schreiben nicht.
- Nutzerwunsch zur Oberflaeche: keine Widgets. Listen bestehen aus Nummer, Titel, Zeile und Trennlinie; Plaketten sind
  Text; ein Rahmen steht nur um Knoepfe, Felder, die aktive Zeile und echte Zeichnungen. Zwei Trennlinien treffen sich nie.
- Ein Abschnitt mit eigener Trennlinie braucht im CSS eine Regel fuer seinen Vorgaenger (`+` oder `:has(+ …)`), sonst klebt
  der letzte Knopf an der Linie oder zwei Linien liegen uebereinander. Kontrast-, Rahmen- und Ueberlaufpruefung sehen das
  nicht; erst der Abstand jedes Nachbarpaars ueber alle Routen zeigte es (v187: 13 Muster, schon in v186).
  Ohne Grenzwert suchen: zwei Linien, zwischen denen nichts steht, und Text direkt an einer Linie, in jeder Breite
  zwischen zwei Umbruechen und in jedem Lab-Zustand. Die Grenze 14 px uebersah Doppellinien auf 128 Seiten (v188).
- Ein Audit, das nur den Ruhezustand misst, sieht das geoeffnete Handymenue nicht (38 bis 42 px statt 44). Geoeffnete
  Zustaende (Menue, Kapitelauswahl, Videoende, aufgeklappte Bereiche) brauchen einen eigenen Durchgang.
- Ein Zaehler muss am Element haengen, das der Code wirklich beschreibt: Der Waechter zaehlte `playPauseIcon`, geschrieben
  wurde `playPausePath`, und der Stillstand-Test blieb gruen.

## Ein GRPO-Loss, an dem jeder Fehler seine eigene Zahl hat (v187)

- Mini-Batch: Rewards 1, 0, 1, 1 bei group_size 2, Tokens [7,8,21,22], [7,8,31,0], [9,41,42,43], [9,51,0,0], Promptlaengen
  2, 2, 1, 1. Richtig: Advantages ±0,7071 und 0, Loss -0,1591 (PyTorch 2.8, `torch.std` mit G−1). Elf Fehllesungen von A5
  §4.2 liegen alle auf anderen Losses; die vollstaendige Tabelle steht getippt im Waechter `grpo step key`.
- Zwei Eigenschaften machen den Batch diagnostisch: B = G, damit ein vertauschtes `view` keinen Shape-Fehler meldet, und eine
  Gruppe ohne Streuung, damit ein fehlendes advantage_eps als nan erscheint und ihre Zeilen den Nenner mitzaehlen.
- Logwahrscheinlichkeiten einer Handaufgabe muessen von einem Modell stammen koennen: gleicher Praefix, gleicher Wert, Summe
  der Wahrscheinlichkeiten hoechstens 1. Der Waechter prueft das; das Lab `policy-loss-tracer` erfuellt es nicht (maskiert).
- „Keine Ueberbreite" belegt kein sauberes Layout: eine Tabelle passte erst, weil ihre Masken umbrachen. Zeilenhoehen mitmessen.
- Die Suite laesst sich nach Bloecken auf vier Prozesse verteilen (Blockenden per Parser, alles vor Zeile 620 in jedem Teil),
  Beleg ist die Vereinigung der OK-Namen. Das allein lohnt nicht: 4:58 statt 5:30 min bei dreifacher Rechenzeit, weil der
  gemeinsame Render-Durchlauf in jedem Teil laeuft. Verteilt man auch die drei Schleifen ueber die Labs auf zwoelf
  Prozesse, sind es 72 bis 138 s bei denselben 166 OK-Zeilen.
