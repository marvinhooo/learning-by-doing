# Deep Review v143 — 2026-10-13

Geplanter Lauf (Iteration Counter 22 → 23). Branch `claude/deep-review-v143`, gebaut auf dem
Kettenkopf v142 (`c892318`) per `git switch -c`. Der zugewiesene Worktree stand auf `781cdad`
(= `origin/main`, v136); die Ahnenprüfung über `refs/heads` und `refs/remotes` fand **keinen Zweig
außerhalb des Kopfs**. Uncommittete Worktrees nur bekannte Altstände (`frosty-swirles` = v76,
`xenodochial-jones` = v126, `charming-mccarthy` = v139). Haupt-Checkout dirty, mtimes vom
5./6. Oktober — keine aktive Codex-Session, unberührt gelassen.

## Der Hebel: Trace-Lecture 8

Lecture 8 ist vollständig gedruckt (419 Zeilen, jeder Abschnittskörper, 11 Seiten). Abschnitte:
`collective_operations`, `torch_distributed` (Hardware, NCCL), `benchmarking`, `data_parallelism`,
`tensor_parallelism`, `pipeline_parallelism`.

**Geprüft und abgedeckt:** Ring-Volumen 2(d−1)/d (`ring-allreduce`), algbw/busbw und A2s
All-Reduce-Tabelle (Lab `distributed-runtime`), DP/TP/PP (Konzepte, `pipeline-efficiency`).

## Die Lücke: zwei Messzeilen, zwei Zählweisen

`benchmarking()`, Trace-Zeilen 178–244:

```
all_reduce:     sent_bytes = size_bytes * 2 * (world_size - 1)   # 2x because send input and receive output
                total_duration = world_size * duration
reduce_scatter: data_bytes = output.element_size() * output.numel()
                sent_bytes = data_bytes * (world_size - 1)        # How much needs to be sent (no 2x here)
                total_duration = world_size * duration
```

Durch A2 §8.1s eigenes Ringmodell (T_RS = (N−1)/N · S/W, T_AR = 2(N−1)/N · S/W) gerechnet:

| Zeile | gibt zurück | d = 4, β = 450 GB/s | gedruckt (÷1024³) |
|---|---|---|---|
| All-Reduce | β | 450 GB/s | 419 |
| Reduce-Scatter (Lecture) | **β/d** | 112,5 GB/s | 105 |
| Reduce-Scatter mit `input` | β | 450 GB/s | 419 |

Die All-Reduce-Zeile zählt eine Summe über alle Ranks (d · 2(d−1)/d · S = 2(d−1)·S) und teilt
durch Rank-Sekunden — konsistent. Die Reduce-Scatter-Zeile zählt nur, was **ein** Rank sendet,
und das noch an der Ausgabe. Der Fehler ist d, wächst also mit der Rankzahl (225 / 112,5 / 75 GB/s
bei 2 / 4 / 6 Ranks): eine Tabelle, die „Reduce-Scatter skaliert schlecht" sagt. Bei d = 2 ist er
ununterscheidbar von dem „fehlenden 2x", von dem der Kommentar spricht.

Relevanz: A2 `distributed_communication_single_node` verlangt nur All-Reduce, aber wer den
Lecture-Code als Vorlage nimmt und Reduce-Scatter mitmisst (oder später FSDP, das Reduce-Scatter
auf den Gradienten macht), erbt den Faktor. `reduce_scatter` kam im Markup null Mal vor.

## Änderungen

- **Neue Formelkarte `collective-busbw`** (DE/EN, Antwortschlüssel): busbw = Bytes je Rank / T;
  All-Reduce 2(d−1)/d · S/T, Reduce-Scatter (d−1)/d · S_in/T, S_in = d·S_out. Beispiel ist
  Lecture 8s eigener Aufbau (d = 4, num_elements = 100·1024² float32), β = 450 GB/s aus dem Lab.
  Fallen: der fehlende Faktor ist d, nicht 2; Rank-Sekunden verlangen eine Summe über alle Ranks;
  die beiden Messungen der Lecture sind nicht gleich groß (1200 gegen 600 MiB je Rank); keine
  Startlatenz im Modell. Check (b) überträgt die Regel aufs All-Gather (voller Tensor = Ausgabe).
- Verdrahtung: hinter `ring-allreduce` im Tafelwerk, ans Ende des Konzepts `collectives`, von l08
  hinter `ring-allreduce` kuratiert, Quellen L8 S. 5–6 · A2 S. 32, 40, neues l08-Lernziel.
- **l08-Einordnung neu geschrieben.** Sie versprach DDP-Buckets, Overlap, ZeRO und FSDP — die
  Trace enthält nichts davon (Overlap: „What's missing? More communication/computation overlap";
  FSDP: „not used in this course"). Jetzt: Collectives samt Rechenbeispiel, Hardware-Hierarchie,
  NCCL-Messung, DP/TP/PP als nackter Code; DDP-Buckets/ZeRO/FSDP ausdrücklich Lecture 7 und A2
  zugeordnet. Die geforderten Abkürzungs-Fragmente (DDP, ZeRO, FSDP) bleiben erklärt.
- **Guard `card collective busbw`** (100 → 101 Blöcke, 161 Prüfungen): A2 §8.1s Ring wird
  **Chunk für Chunk simuliert**; die Reduktion muss Lecture 8s eigenes Beispiel reproduzieren
  ([0,1,2,3]+rank → 6, 10, 14, 18; Rank r besitzt nach Reduce-Scatter 4r+6), die Volumina je Rank
  werden aus der Simulation gezählt statt getippt, β wird aus dem Lab `distributed-runtime`
  gelesen, die beiden Lecture-Zeilen sind transkribiert und laufen auf der simulierten Zeit
  (Fehler genau d bei d = 2, 4, 6). Das Koinzidenz-Prädikat (d = 2) ist sehend belegt.
  Alle Kartenzahlen in DE und EN aus dem Modell gelesen; fünf Fixtures plus Kontrolle.
- **Mutationstest** (Schlankfassung): 40 Mutationen (25 am Inhalt, 15 am Guard-Modell),
  **0 entkommen, 0 inert**, Kontrolle vor und nach grün. Zwei Zwischenbefunde: eine reine
  Negativprüfung (`D === 2`) war redundant und überlebte ihre Mutation → entfernt; die verbleibende
  Koinzidenzprüfung überlebte ihre Mutation ebenfalls, bis sie bei d = 2 sehend gezeigt wurde.
- Cache v121, README 95 Formeln, Akkordeon-Kommentar (95 / 301 / 304).

## Nicht getan / offen

- **Kein Browsertest** (geplanter Lauf). Ersatz: volle Guard-Suite (101 Blöcke) inklusive der
  Render-, Akkordeon-, Zahlen- und Markup-Guards. Browsertest v139–v143 steht weiter aus.
- **Alles ab v137 ungepusht**; `origin/main` = `781cdad`. Push bleibt Nutzerentscheidung.
- Nächster Griff im Trace-Hebel: die gedruckten Körper von **L01, L12, L13, L14**.
- In Lecture 8 bewusst ohne Karte: Hardwarezahlen (PCIe 7.0 x16 242 GB/s, H100 18 NVLink-Links
  900 GB/s gegen HBM 3,9 TB/s) — qualitativ, kein Assignment rechnet damit; die TP-Variante der
  Lecture (Spalten-Shard + All-Gather nach jedem Layer) unterscheidet sich von A2s
  TP-Analyse (tp_calcs) — ein möglicher Folgehebel, falls der Nutzer die Abweichung erklärt haben will.
