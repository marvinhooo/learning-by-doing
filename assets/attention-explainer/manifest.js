window.ATTENTION_EXPLAINER_MANIFEST = {
  "paper": {
    "title": "Attention Is All You Need",
    "authors": "Vaswani et al., NeurIPS 2017",
    "url": "https://proceedings.neurips.cc/paper_files/paper/2017/file/3f5ee243547dee91fbd053c1c4a845aa-Paper.pdf"
  },
  "mathExample": {
    "q": [
      2,
      1,
      0,
      1
    ],
    "dk": 4,
    "scale": 2.0,
    "candidates": [
      {
        "k": [
          2,
          2,
          0,
          0
        ],
        "dot": 6,
        "scaled": 3.0,
        "exp": 20.09,
        "weight": 0.7054
      },
      {
        "k": [
          1,
          1,
          0,
          1
        ],
        "dot": 4,
        "scaled": 2.0,
        "exp": 7.39,
        "weight": 0.2595
      },
      {
        "k": [
          0,
          0,
          2,
          0
        ],
        "dot": 0,
        "scaled": 0.0,
        "exp": 1.0,
        "weight": 0.0351
      }
    ]
  },
  "voices": {
    "de": "de-DE-ChristophNeural",
    "en": "en-US-AndrewMultilingualNeural"
  },
  "chapters": [
    {
      "id": "bottleneck",
      "num": "01",
      "de": {
        "short": "Das Problem",
        "title": "Warum alte Modelle warten mussten",
        "subtitle": "RNNs lesen Wort für Wort — Transformer verarbeiten den ganzen Satz auf einmal",
        "audio": "assets/attention-explainer/de/ch01.mp3",
        "duration": 26.448,
        "cues": [
          {
            "start": 0.0,
            "end": 6.653,
            "text": "Bevor es Transformer gab, lasen Sprachmodelle wie RNNs einen Satz streng Wort für Wort."
          },
          {
            "start": 6.653,
            "end": 13.567,
            "text": "Jeder Schritt musste auf den vorherigen warten, und weite Bezüge verblassten im kurzen Arbeitsgedächtnis."
          },
          {
            "start": 13.567,
            "end": 19.57,
            "text": "Der Transformer aus dem Paper Attention Is All You Need wirft diese Schleifen komplett hinaus."
          },
          {
            "start": 19.57,
            "end": 26.448,
            "text": "Er legt alle Wörter gleichzeitig nebeneinander und verbindet selbst entfernte Begriffe in genau einem Schritt."
          }
        ]
      },
      "en": {
        "short": "The Bottleneck",
        "title": "Why Old Models Had to Wait",
        "subtitle": "RNNs read word by word — Transformers process the entire sentence in parallel",
        "audio": "assets/attention-explainer/en/ch01.mp3",
        "duration": 28.488,
        "cues": [
          {
            "start": 0.0,
            "end": 7.109,
            "text": "Before Transformers, recurrent models like RNNs had to read every sentence strictly one word at a time."
          },
          {
            "start": 7.109,
            "end": 13.71,
            "text": "Each step waited for the previous hidden state, so distant clues gradually faded along the chain."
          },
          {
            "start": 13.71,
            "end": 20.833,
            "text": "The Transformer from Attention Is All You Need throws away recurrence and convolutions completely."
          },
          {
            "start": 20.833,
            "end": 28.488,
            "text": "It views every word in parallel and connects even distant words across a path length of just one step."
          }
        ]
      }
    },
    {
      "id": "self-attention",
      "num": "02",
      "de": {
        "short": "Self-Attention",
        "title": "Self-Attention: Alle Wörter im Blick",
        "subtitle": "Keine Warteschlange — jedes Wort kann jedes andere Wort direkt prüfen",
        "audio": "assets/attention-explainer/de/ch02.mp3",
        "duration": 32.4,
        "cues": [
          {
            "start": 0.0,
            "end": 5.13,
            "text": "Nimm den Satz: Das Tier lief nicht über die Straße, weil es müde war."
          },
          {
            "start": 5.13,
            "end": 11.601,
            "text": "Für uns ist sofort klar, worauf sich das Wort es bezieht — für den Rechner ist das zunächst offen."
          },
          {
            "start": 11.601,
            "end": 18.502,
            "text": "In der Self-Attention blickt das Fokuswort es gleichzeitig zu jedem anderen Wort im Satz zurück und voraus."
          },
          {
            "start": 18.502,
            "end": 25.924,
            "text": "Die Distanz spielt keine Rolle: Tier bekommt ein hohes Gewicht, müde liefert den Kontext, Straße bleibt schwach."
          },
          {
            "start": 25.924,
            "end": 32.4,
            "text": "Genau diesen Blick berechnet das Modell nicht nur für es, sondern parallel für jedes einzelne Wort."
          }
        ]
      },
      "en": {
        "short": "Every Word Looks",
        "title": "Self-Attention: All Words Visible at Once",
        "subtitle": "No waiting line — every word can inspect every other word directly",
        "audio": "assets/attention-explainer/en/ch02.mp3",
        "duration": 32.64,
        "cues": [
          {
            "start": 0.0,
            "end": 5.325,
            "text": "Take the sentence: The animal didn't cross the street because it was too tired."
          },
          {
            "start": 5.325,
            "end": 11.692,
            "text": "To us, who the word it refers to is obvious — to a computer, it starts out ambiguous."
          },
          {
            "start": 11.692,
            "end": 18.085,
            "text": "With self-attention, the focus word it looks directly at every other word in the sentence at once."
          },
          {
            "start": 18.085,
            "end": 25.377,
            "text": "Distance doesn't matter: animal lights up strongly, tired adds the clue, and street stays faint."
          },
          {
            "start": 25.377,
            "end": 32.64,
            "text": "Best of all, the Transformer runs this exact lookup in parallel for every single word in the sentence."
          }
        ]
      }
    },
    {
      "id": "qkv",
      "num": "03",
      "de": {
        "short": "Q, K & V",
        "title": "Query, Key & Value: Die Formel dahinter",
        "subtitle": "Aus drei gelernten Vektoren werden per Skalarprodukt und Softmax exakte Gewichte",
        "audio": "assets/attention-explainer/de/ch03.mp3",
        "duration": 44.16,
        "cues": [
          {
            "start": 0.0,
            "end": 8.541,
            "text": "Wie berechnet das Modell diese Gewichte? Aus jedem Wort erzeugt es drei Vektoren: Query, Key und Value."
          },
          {
            "start": 8.541,
            "end": 17.07,
            "text": "Die Query fragt, was das Fokuswort sucht; jeder Key verrät, was ein Kandidat anbietet; der Value trägt seinen Inhalt."
          },
          {
            "start": 17.07,
            "end": 25.481,
            "text": "Das Skalarprodukt von Query und Key misst die Ähnlichkeit — bei unserem Beispiel ergibt Tier sechs, müde vier und Straße null."
          },
          {
            "start": 25.481,
            "end": 34.674,
            "text": "Wir teilen durch die Wurzel aus d k, hier Wurzel vier gleich zwei, damit große Vektoren den Softmax nicht in flache Extrembereiche drücken."
          },
          {
            "start": 34.674,
            "end": 44.16,
            "text": "Softmax macht daraus Wahrscheinlichkeiten von etwa einundsiebzig, sechsundzwanzig und vier Prozent und mischt genau so die Value-Vektoren zusammen."
          }
        ]
      },
      "en": {
        "short": "Q, K & V",
        "title": "Query, Key & Value: The Math Inside",
        "subtitle": "Three learned vectors turn similarity scores into exact probability weights",
        "audio": "assets/attention-explainer/en/ch03.mp3",
        "duration": 45.144,
        "cues": [
          {
            "start": 0.0,
            "end": 7.473,
            "text": "How are those weights computed? Every word is projected into three learned vectors: Query, Key, and Value."
          },
          {
            "start": 7.473,
            "end": 15.403,
            "text": "The Query asks what the focus word needs; each Key advertises what a candidate offers; the Value holds its meaning."
          },
          {
            "start": 15.403,
            "end": 24.856,
            "text": "A dot product between Query and Key scores their match — in this tiny example, animal scores six, tired four, and street zero."
          },
          {
            "start": 24.856,
            "end": 35.585,
            "text": "We divide by the square root of d k, here square root of four equals two, so large vectors don't push softmax into flat vanishing-gradient tails."
          },
          {
            "start": 35.585,
            "end": 45.144,
            "text": "Softmax turns those scores into about seventy-one, twenty-six, and four percent, then blends the Value vectors with those exact weights."
          }
        ]
      }
    },
    {
      "id": "multi-head",
      "num": "04",
      "de": {
        "short": "Multi-Head",
        "title": "Multi-Head Attention: 8 Blickwinkel parallel",
        "subtitle": "Ein Kopf müsste alles mitteln — acht spezialisierte Köpfe sehen verschiedene Muster zugleich",
        "audio": "assets/attention-explainer/de/ch04.mp3",
        "duration": 31.512,
        "cues": [
          {
            "start": 0.0,
            "end": 5.273,
            "text": "Ein einzelner Attention-Kopf muss alle Beziehungen in einem Mittelwert unterbringen."
          },
          {
            "start": 5.273,
            "end": 13.828,
            "text": "Deshalb teilt das Paper den 512-dimensionalen Vektor in acht parallele Köpfe mit je 64 Dimensionen auf."
          },
          {
            "start": 13.828,
            "end": 22.76,
            "text": "Ein Kopf löst Pronomen wie es zu Tier auf, ein anderer prüft Grammatik, ein dritter den Zustand müde, ein vierter direkte Nachbarn."
          },
          {
            "start": 22.76,
            "end": 31.512,
            "text": "Alle acht Ergebnisse werden wieder aneinandergehängt und linear gemischt — bei fast gleichen Rechenkosten, aber deutlich besserer Übersetzung."
          }
        ]
      },
      "en": {
        "short": "Multi-Head",
        "title": "Multi-Head Attention: 8 Perspectives at Once",
        "subtitle": "A single average blurs clues — eight smaller heads track different relationships together",
        "audio": "assets/attention-explainer/en/ch04.mp3",
        "duration": 32.88,
        "cues": [
          {
            "start": 0.0,
            "end": 6.145,
            "text": "A single attention head is forced to average every kind of clue into one distribution."
          },
          {
            "start": 6.145,
            "end": 14.531,
            "text": "So the paper splits the 512-dimensional representation into eight parallel heads of 64 dimensions each."
          },
          {
            "start": 14.531,
            "end": 23.072,
            "text": "One head links pronouns like it to animal, another tracks grammar, a third connects tired, and a fourth watches local neighbors."
          },
          {
            "start": 23.072,
            "end": 32.88,
            "text": "Their outputs are concatenated and projected back together — at roughly the same compute cost, yet zero point nine BLEU stronger than one head."
          }
        ]
      }
    },
    {
      "id": "positional",
      "num": "05",
      "de": {
        "short": "Positionen",
        "title": "Positional Encoding: Ordnung ohne Schleifen",
        "subtitle": "Ohne Positionsmuster kann Self-Attention vertauschte Wörter nicht unterscheiden",
        "audio": "assets/attention-explainer/de/ch05.mp3",
        "duration": 30.312,
        "cues": [
          {
            "start": 0.0,
            "end": 6.367,
            "text": "Weil alle Wörter gleichzeitig verarbeitet werden, kennt nackte Self-Attention keine Reihenfolge."
          },
          {
            "start": 6.367,
            "end": 13.437,
            "text": "Die Sätze Der Hund jagt die Katze und Die Katze jagt den Hund würden ohne Hilfe wie dieselbe Wortmenge aussehen."
          },
          {
            "start": 13.437,
            "end": 20.768,
            "text": "Darum addiert der Transformer zu jedem Wort-Embedding ein festes Wellenmuster aus Sinus- und Kosinusfunktionen."
          },
          {
            "start": 20.768,
            "end": 30.312,
            "text": "Schnelle Wellen trennen Nachbarwörter, langsame markieren grobe Positionen — und feste Abstände bleiben als lineare Verschiebung leicht erkennbar."
          }
        ]
      },
      "en": {
        "short": "Positions",
        "title": "Positional Encoding: Order Without Loops",
        "subtitle": "Without position signals, self-attention cannot tell a shuffled sentence apart",
        "audio": "assets/attention-explainer/en/ch05.mp3",
        "duration": 30.768,
        "cues": [
          {
            "start": 0.0,
            "end": 7.031,
            "text": "Because every word enters in parallel, bare self-attention has no built-in sense of word order."
          },
          {
            "start": 7.031,
            "end": 13.815,
            "text": "Without help, The dog chases the cat and The cat chases the dog would look like the exact same bag of words."
          },
          {
            "start": 13.815,
            "end": 21.445,
            "text": "So the Transformer adds a unique wave pattern of sines and cosines directly onto each token embedding."
          },
          {
            "start": 21.445,
            "end": 30.768,
            "text": "Fast waves distinguish neighboring slots while slow waves mark broad location — letting the model read relative offsets linearly."
          }
        ]
      }
    },
    {
      "id": "masking",
      "num": "06",
      "de": {
        "short": "Maskierung",
        "title": "Causal Masking: Kein Blick in die Zukunft",
        "subtitle": "Beim Erzeugen neuer Wörter darf jede Position nur auf bereits bekannte Wörter schauen",
        "audio": "assets/attention-explainer/de/ch06.mp3",
        "duration": 28.704,
        "cues": [
          {
            "start": 0.0,
            "end": 5.638,
            "text": "Im Encoder darf jedes Wort nach links und rechts über die gesamte Eingabe schauen."
          },
          {
            "start": 5.638,
            "end": 12.5,
            "text": "Im Decoder beim Schreiben der Antwort wäre das jedoch Schummeln, weil künftige Wörter noch gar nicht existieren."
          },
          {
            "start": 12.5,
            "end": 20.52,
            "text": "Darum setzt eine kausale Dreiecksmaske alle verbotenen Zellen oberhalb der Diagonalen vor dem Softmax auf minus unendlich."
          },
          {
            "start": 20.52,
            "end": 28.704,
            "text": "Da e hoch minus unendlich genau null ergibt, bleibt jedes künftige Gewicht null — Training läuft trotzdem komplett parallel."
          }
        ]
      },
      "en": {
        "short": "Causal Mask",
        "title": "Causal Masking: No Peeking Ahead",
        "subtitle": "When generating output tokens, every position may only attend to the past",
        "audio": "assets/attention-explainer/en/ch06.mp3",
        "duration": 30.768,
        "cues": [
          {
            "start": 0.0,
            "end": 6.927,
            "text": "Inside the Encoder, every token can look both left and right across the entire input sentence."
          },
          {
            "start": 6.927,
            "end": 13.502,
            "text": "Inside the Decoder, peeking ahead would cheat during training because future words aren't known yet."
          },
          {
            "start": 13.502,
            "end": 22.122,
            "text": "So a triangular causal mask sets every future cell above the diagonal to negative infinity right before softmax."
          },
          {
            "start": 22.122,
            "end": 30.768,
            "text": "Since e to the negative infinity is zero, future weights vanish completely while training stays fully parallel."
          }
        ]
      }
    },
    {
      "id": "architecture",
      "num": "07",
      "de": {
        "short": "Architektur",
        "title": "Der vollständige Transformer-Stack",
        "subtitle": "Sechs Encoder- und sechs Decoder-Schichten mit Residual-Brücken, LayerNorm und FFN",
        "audio": "assets/attention-explainer/de/ch07.mp3",
        "duration": 41.328,
        "cues": [
          {
            "start": 0.0,
            "end": 8.346,
            "text": "Setzen wir alles zusammen: Links stapelt der Encoder sechs identische Blöcke aus Multi-Head Self-Attention und Feed-Forward-Netz."
          },
          {
            "start": 8.346,
            "end": 16.445,
            "text": "Um jede Teilschicht führt eine Residual-Verbindung plus LayerNorm — so bleiben Signale und Gradienten auch tief im Netz stabil."
          },
          {
            "start": 16.445,
            "end": 23.971,
            "text": "Rechts baut der Decoder ebenfalls sechs Blöcke, ergänzt um eine maskierte Self-Attention und eine Cross-Attention."
          },
          {
            "start": 23.971,
            "end": 31.822,
            "text": "In der Cross-Attention stellt der Decoder die Fragen als Query, während Keys und Values fertig aus dem Encoder kommen."
          },
          {
            "start": 31.822,
            "end": 41.328,
            "text": "Im Basismodell mit d model gleich 512 und innerer Breite 2048 sind das rund 65 Millionen Parameter."
          }
        ]
      },
      "en": {
        "short": "Architecture",
        "title": "The Full Transformer Stack",
        "subtitle": "Six encoder and six decoder layers linked by residual paths, LayerNorm, and FFNs",
        "audio": "assets/attention-explainer/en/ch07.mp3",
        "duration": 40.992,
        "cues": [
          {
            "start": 0.0,
            "end": 10.065,
            "text": "Now put every piece together: on the left, six identical Encoder layers pair multi-head self-attention with a position-wise feed-forward network."
          },
          {
            "start": 10.065,
            "end": 17.617,
            "text": "Each sub-layer is wrapped in a residual skip connection and LayerNorm, keeping signals and gradients steady across depth."
          },
          {
            "start": 17.617,
            "end": 24.635,
            "text": "On the right, six Decoder layers add masked self-attention plus a middle cross-attention bridge."
          },
          {
            "start": 24.635,
            "end": 32.083,
            "text": "In cross-attention, the Decoder asks the Queries while reading Keys and Values directly from the Encoder output."
          },
          {
            "start": 32.083,
            "end": 40.992,
            "text": "In the base model with d model 512 and feed-forward width 2048, that totals about 65 million parameters."
          }
        ]
      }
    },
    {
      "id": "action",
      "num": "08",
      "de": {
        "short": "Live & Impact",
        "title": "Token für Token — und warum es alles änderte",
        "subtitle": "Vom parallelen Verstehen zur schrittweisen Ausgabe und den modernen Sprachmodellen",
        "audio": "assets/attention-explainer/de/ch08.mp3",
        "duration": 43.344,
        "cues": [
          {
            "start": 0.0,
            "end": 5.924,
            "text": "Im Einsatz liest der Encoder den ganzen Quellsatz in einem einzigen parallelen Schritt ein."
          },
          {
            "start": 5.924,
            "end": 13.789,
            "text": "Dann erzeugt der Decoder die Übersetzung Token für Token: Ein Linear Layer und Softmax wählen das wahrscheinlichste nächste Wort."
          },
          {
            "start": 13.789,
            "end": 19.713,
            "text": "Jedes neue Wort wandert sofort zurück in die Eingabe, bis das Satzende erreicht ist."
          },
          {
            "start": 19.713,
            "end": 34.856,
            "text": "Das Ergebnis übertraf bisherige Ensembles deutlich: 28,4 BLEU auf Englisch-Deutsch, 41,0 auf Englisch-Französisch — und das Basismodell trainierte in nur zwölf Stunden auf acht P100-GPUs."
          },
          {
            "start": 34.856,
            "end": 43.344,
            "text": "Genau dieser Mechanismus aus Self-Attention, kausaler Maske und Feed-Forward-Blöcken bildet bis heute das Herz moderner Sprachmodelle."
          }
        ]
      },
      "en": {
        "short": "Live & Impact",
        "title": "Token by Token — And Why It Changed AI",
        "subtitle": "From one parallel encoding pass to autoregressive generation and modern LLMs",
        "audio": "assets/attention-explainer/en/ch08.mp3",
        "duration": 42.336,
        "cues": [
          {
            "start": 0.0,
            "end": 6.901,
            "text": "At inference time, the Encoder digests the entire source sentence in one parallel pass."
          },
          {
            "start": 6.901,
            "end": 15.169,
            "text": "Then the Decoder writes the translation one token at a time: a linear layer and softmax score every candidate word."
          },
          {
            "start": 15.169,
            "end": 20.729,
            "text": "Each chosen token feeds straight back into the input until the sentence finishes."
          },
          {
            "start": 20.729,
            "end": 33.554,
            "text": "It smashed previous benchmarks: 28.4 BLEU on English-German, 41.0 on English-French — and the base model trained in just twelve hours on eight P100 GPUs."
          },
          {
            "start": 33.554,
            "end": 42.336,
            "text": "That exact recipe of self-attention, causal masking, and feed-forward blocks still powers modern large language models today."
          }
        ]
      }
    }
  ],
  "totalDuration": {
    "de": 278.208,
    "en": 284.016
  }
};
