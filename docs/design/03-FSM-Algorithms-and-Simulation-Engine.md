# FSM Algorithms and Simulation Engine

**FSM Simulator | v1.1 | Approved (with limitations) | 9 Desember 2026**

Baseline: SRS v1.1 — Approved; Reference Analysis v1.1 — Approved (with limitations). Keputusan desain Tahap 03 Approved (9 Desember 2026); verifikasi teknis tetap terbatas; tidak ada implementasi atau hasil uji aplikasi.

## L/M. Mathematical correctness and shared transition
Preconditions: model valid, tokens validated, active subset Q, for DFA active singleton. A₀={q₀}. DFA: qᵢ₊₁=δ(qᵢ,aᵢ₊₁), wrapped singleton. NFA: Aᵢ₊₁=⋃q∈Aᵢ δ(q,aᵢ₊₁). Induction: initially exactly reachable states of empty prefix; if Aᵢ equals reachable prefix states, all possible one-symbol successors are precisely union, so Aᵢ₊₁ is exact, no paths lost or invented. For ∅, union over no elements ∅. DFA totality implies singleton by induction; no sink addition. Termination position increases once per token; only at n test intersection F. Empty input uses base case. Illegal input is not a word in Σ* and does not start simulation. No exponential path enumeration in production.
```text
getNextStates(model, active, symbol):
 assert valid model, active subset Q, symbol in Σ
 if DFA: assert active length == 1 and targets length == 1
 result = new Set
 for q in active: for r in model.targets(q,symbol): result.add(r)
 return independent readonly array ordered by model state rank
statusAt(model, active, i, n):
 if i < n: return RUNNING
 if any q in active belongs to F: return ACCEPTED
 return REJECTED
```
Postconditions: no mutation, exact unique state set, current position untouched by getNextStates. statusAt internal helper. DFA flowchart:
```mermaid
flowchart TD
 A[Valid DFA and tokens] --> B[Snapshot 0 singleton initial]
 B --> C{Position equals n}
 C -->|no| D[Lookup unique target for next symbol]
 D --> E[Increment and save singleton]
 E --> C
 C -->|yes| F{State is final}
 F -->|yes| G[ACCEPTED]
 F -->|no| H[REJECTED]
```
NFA flowchart:
```mermaid
flowchart TD
 A[Valid NFA and tokens] --> B[Snapshot 0 initial set]
 B --> C{Position equals n}
 C -->|no| D[New empty set]
 D --> E[Union targets for every active state]
 E --> F[Increment and save set even if empty]
 F --> C
 C -->|yes| G{Intersection with final nonempty}
 G -->|yes| H[ACCEPTED]
 G -->|no| I[REJECTED]
```
These loops show Run All semantics; interactive Forward executes one loop body.

## N/O. Simulation engine and history
Alternatives: recompute prefix uses little history but Backward O(i·step), checkpoint trade-off complex; full snapshots give O(1) cursor restore and O(A) detached rendering copy, memory O(nQ) worst-case, simple for bounded educational datasets. Choose full immutable snapshot history + cursor, reuse future since model and tokens cannot change in session. No mutable exposed reference; never inverse δ. Store status with snapshot (derived at construction only, never separately mutable). Retain future after Backward; deterministic Forward uses cached snapshot or appends. Reset/edit drops full session. Session guard checks revision; controller also blocks graph failure, invalid model/string and concurrent event. 
```text
startSimulation(model,tokens,revision):
 verify validated input and bound; make private Session
 snapshot0 = immutable(0,[model.initial],statusAt(...,0,n))
 history=[snapshot0]; cursor=0; return ok(session)
stepForward(session,revision):
 require current revision and cursor<n else error without mutation
 if history[cursor+1] exists: cursor +=1; return ok(session)
 next = getNextStates(model,history[cursor].activeStates,tokens[cursor])
 snapshot = immutable(cursor+1,next,statusAt(model,next,cursor+1,n))
 append snapshot; increment cursor; return ok(session)
stepBackward(session,revision):
 require current revision and cursor>0 else error without mutation
 cursor -=1; return ok(session)
runAll(session,revision):
 require revision match and cursor<n else error without mutation
 stage a shallow copy of history array (entries immutable), staged cursor
 repeat same Forward rule on staged state until cursor=n
 commit staged history and cursor once; return ok(session)
resetSimulation(anySession): return null // caller replaces reference
getSnapshot(session): null if absent else detached frozen snapshot at cursor
invalidateSession(controller): increment relevant revision; set session=null; clear highlight/result
```
Runtime guard is not disabled button alone; invalid op returns INVALID_OPERATION, no session mutation. Precondition Start READY and graph ready is controller guard; startSimulation internal accepts validated model/tokens only. getSnapshot copy O(A); cached cursor movement O(1). Run All staging prevents partial commit on internal exception. All controls and Result contracts in [03-Project-Structure-and-Module-Contracts.md](03-Project-Structure-and-Module-Contracts.md).

Complexity: n input length, Q number of states, S alphabet size, T distinct triples, Aᵢ active count, Dᵢ total visited outgoing destinations on token. Expected lookup O(1) + output size, DFA step O(1), DFA all O(n) and history O(n). NFA step O(Aᵢ+Dᵢ+Aᵢ₊₁ log Aᵢ₊₁) due rank sorting, temporary O(Q), worst O(Q² + Q log Q); Run All sum over remaining steps plus O(history length) staging, history O(nQ) references. Input validation O(n). Backward cursor O(1), reading snapshot O(Aᵢ). UI and graph cost separate; no graph relayout per step.

### Independent traces (computed, not application tests)
| Fixture | String | Trace positions 0..n | Final |
| --- | --- | --- | --- |
| A | 01 | {q0} → {q0} → {q1} | ACCEPTED |
| A | 1 | {q0} → {q1} | ACCEPTED |
| A | 0 | {q0} → {q0} | REJECTED |
| A | 101 | {q0} → {q1} → {q0} → {q1} | ACCEPTED |
| A | 110 | {q0} → {q1} → {q1} → {q0} | REJECTED |
| A | ε (kosong) | {q0} | REJECTED |
| A | 2 | — | INPUT ERROR |
| A | 10 | {q0} → {q1} → {q0} | REJECTED |
| B | a | {s} → {f,s} | ACCEPTED |
| B | ab | {s} → {f,s} → {f} | ACCEPTED |
| B | abb | {s} → {f,s} → {f} → {f} | ACCEPTED |
| B | aa | {s} → {f,s} → {f,s} | ACCEPTED |
| B | ba | {s} → ∅ → ∅ | REJECTED |
| B | b | {s} → ∅ | REJECTED |
| B | ε (kosong) | {s} | REJECTED |
| B | c | — | INPUT ERROR |
| A+ | ε (kosong) | {q0} | ACCEPTED |
| B+ | ε (kosong) | {s} | ACCEPTED |
| B union | aa | {s} → {f,s} → {f,s} | ACCEPTED |

Verification: Python enumerated individual finite paths for fixtures A, B, A+, B+, B union and compared reachable sets to set recurrence for all words length 0–6 (635 comparisons); A01/Bba exact assertions and illegal A2/Bc assertions succeeded. This is mathematical design checking only, not parser/engine tests. B union adds δ(f,a)={f}; aa yields duplicate reachable f via two paths but set contains it once. A10 visits final at prefix then rejects at end. All intermediate positions RUNNING including empty set. 

### History dry run B abb
| Action | Position | Active | Status | Cursor | Stored positions |
|---|---|---|---|---|---|
| Start | 0 | {s} | RUNNING | 0 | [0] |
| Forward a | 1 | {s,f} | RUNNING | 1 | [0,1] |
| Forward b | 2 | {f} | RUNNING | 2 | [0,1,2] |
| Backward | 1 | {s,f} | RUNNING | 1 | [0,1,2] |
| Forward b | 2 | {f} | RUNNING | 2 | [0,1,2] cached |
| Run All | 3 | {f} | ACCEPTED | 3 | [0,1,2,3] |
| Backward | 2 | {f} | RUNNING | 2 | [0,1,2,3] |
| Reset | 0 display | — | READY | — | [] |
| Start | 0 | {s} | RUNNING | 0 | [0] |
B ba: Start {s} cursor 0 RUNNING; Forward ∅ cursor 1 RUNNING; Forward ∅ cursor 2 REJECTED; Backward ∅ cursor 1 RUNNING; Backward {s} cursor 0 RUNNING; stored [0,1,2]. These tables are manual dry runs, not executed session operations.

## P. Lifecycle
Separate model validity (`UNBUILT/DIRTY/INVALID/VALID`), input validity (`UNCHECKED/INVALID/VALID`), graph (`NONE/READY/ERROR`), session null or snapshot status. UI effective label precedence: invalid/dirty model → definition feedback; valid model + invalid string → INPUT ERROR; valid model/string + no session → READY (show graph error separately if present); snapshot status otherwise. Graph failure not a language result. Graph ready required for Start/Forward/Backward/Run All, Reset allowed even on graph error. Model/string remain intact on graph failure. Start while active or final rejected without mutation; Reset required before new Start. Create clears old session even on unchanged text. Graph interaction is view-only. 
```mermaid
stateDiagram-v2
 [*] --> NO_MODEL
 NO_MODEL --> READY: Create valid + string valid
 NO_MODEL --> INPUT_ERROR: Create valid + string invalid
 NO_MODEL --> NO_MODEL: Create invalid
 INPUT_ERROR --> READY: Edit valid string
 READY --> INPUT_ERROR: Edit invalid string
 READY --> RUNNING: Start nonempty
 READY --> ACCEPTED: Start empty and initial final
 READY --> REJECTED: Start empty and initial nonfinal
 RUNNING --> RUNNING: Forward or Backward within bounds
 RUNNING --> ACCEPTED: Last symbol accepted
 RUNNING --> REJECTED: Last symbol rejected
 ACCEPTED --> RUNNING: Backward when position positive
 REJECTED --> RUNNING: Backward when position positive
 RUNNING --> READY: Reset or edit valid string
 ACCEPTED --> READY: Reset or edit valid string
 REJECTED --> READY: Reset or edit valid string
 RUNNING --> INPUT_ERROR: Edit invalid string
 ACCEPTED --> INPUT_ERROR: Edit invalid string
 REJECTED --> INPUT_ERROR: Edit invalid string
 READY --> NO_MODEL: Edit definition or type
 RUNNING --> NO_MODEL: Edit definition or type
 ACCEPTED --> NO_MODEL: Edit definition or type
 REJECTED --> NO_MODEL: Edit definition or type
 INPUT_ERROR --> NO_MODEL: Edit definition or type
```
Graph error orthogonal to above; retry changes graph readiness, not session status. CREATE from any state first invalidates and follows Create branch; invalid operations self-loop with diagnostic/no mutation. Run All follows same final transitions. Session valid invariant requires model/input revision match; if no session there is no active state; position display 0. Matrix and event details in [03-Graph-Visualization-and-UI-Integration.md](03-Graph-Visualization-and-UI-Integration.md).


## Catatan persetujuan v1.1 — 9 Desember 2026
- Pengguna menyetujui 15/15 kelompok keputusan dalam review Tahap 03, tanpa keputusan ditolak, tanpa catatan revisi. ADR-001–019 disahkan sebagai baseline teknis (Approved); status dokumen Approved (with limitations), readiness Ready with Limitations.
- Revisi administratif dari v1.0 Draft for Review: tidak ada perubahan desain substantif, scope, ID requirement/AC/TC, prioritas, grammar, algoritma atau kontrak. SRS v1.1 tetap Approved; Tahap 02 tetap Approved (with limitations); 0 CR.
- Persetujuan desain bukan bukti implementasi, kelulusan AC/TC, atau verifikasi runtime. 635 perbandingan matematis adalah bukti yang diwarisi; graph spike tetap Blocked, 55 REF-TC tetap Blocked, dependency/lisensi aktual, render Mermaid, benchmark, QA browser dan deployment tetap belum terverifikasi.
- Fallback Viz.js bersyarat jika notasi Cytoscape.js gagal diverifikasi; wajib tetap memenuhi seluruh AC terkait graf, termasuk interaksi langsung. Tidak mengaktifkan fallback tanpa bukti dan review dampak.
- Tahap 03 selesai secara administratif. Tahap 04/05 dan implementasi belum dimulai; lanjut hanya atas instruksi pengguna berikutnya.
