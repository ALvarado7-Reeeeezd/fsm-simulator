# FSM Data Model and Input Grammar

**FSM Simulator | v1.1 | Approved (with limitations) | 9 Desember 2026**

Baseline: SRS v1.1 — Approved; Reference Analysis v1.1 — Approved (with limitations). Keputusan desain Tahap 03 Approved (9 Desember 2026); verifikasi teknis tetap terbatas; tidak ada implementasi atau hasil uji aplikasi.

## G. Formal model and data schema
M=(Q,Σ,δ,q₀,F). DFA total δ:Q×Σ→Q; NFA δ:Q×Σ→P(Q) without ε. Model type is selected metadata, not sixth mathematical component. All states finite, Q nonempty, Σ finite (may empty), q₀∈Q exactly once, F⊆Q including empty; all references valid; DFA exactly one distinct destination per pair; NFA missing pair = ∅. Q and Σ names need not be disjoint (different grammatical contexts, mathematical no need); this is an approved intentional departure from reference documentation, not baseline change. 

| Field | Runtime type / ownership | Invariant |
|---|---|---|
| type | 'DFA' or 'NFA' | explicit user selection |
| states / alphabet | private ordered arrays + Set | unique; order declaration |
| initial | StateId string | in Q |
| accepting | private Set | subset Q |
| transitions | private Map<StateId, Map<Symbol,Set<StateId>>> | sparse, validated; lookup absent returns empty |
| activeStates | readonly array StateId (set semantics) | unique, stable order by Q |
| tokens | readonly string[] | all in Σ |
| Snapshot | {position:number,activeStates:readonly StateId[],status:RUNNING/ACCEPTED/REJECTED} | 0≤position≤n, A⊆Q |
| Session | opaque private {model,tokens,revision,history,cursor} | same model/input revision; history[position].position=position |
| Diagnostic | code/category/message/optional line,column,section,tokenIndex | user-facing locations 1-based |
| GraphData | {modelRevision,nodes,edges} | view-only, see graph document |

Map/Set average sublinear per ECMAScript, assume expected O(1) hash lookup for analysis; array scan O(Q) or O(T), array stable for display; nested Map avoids string composite-key collisions, object risks prototype keys; dense matrix O(QΣ) wastes sparse NFA. Set dedup; stable snapshots sorted via rank map or scan Q (chosen sort by rank O(A log A)); DFA singleton avoids sort. Private closure/encapsulation: Object.freeze(Map) alone does not freeze entries. Model getters provide copies or iterators over primitive values only; targets readonly copied array, no mutable Set exposure. Snapshot arrays copied/frozen; no object reference alias. Input model not serialized for rilis; JSON example only diagnostic representation, arrays/triples not actual Maps. State labels not used as graph selector IDs. 

```mermaid
classDiagram
 class MachineModel {
  type
  states
  alphabet
  initial
  accepting
  transitionLookup
 }
 class Session {
  revision
  tokens
  cursor
 }
 class Snapshot {
  position
  activeStates
  status
 }
 class GraphData {
  modelRevision
  nodes
  edges
 }
 Session --> MachineModel : readonly
 Session *-- Snapshot : history
 MachineModel ..> GraphData : projected
```
Example B model JSON (display serialization):
```json
{"type":"NFA","states":["s","f"],"alphabet":["a","b"],"initial":"s","accepting":["f"],"transitions":[["s","a",["s","f"]],["f","b",["f"]]]}
```
## H. Grammar specification (ADR-005/006)
Choose section format over inline tuple (harder diagnostics) and JSON (quotes/brackets overhead). Five headers exact lowercase required once, any order. One member per line; initial exactly one. Section contents end at next header or EOF. F, Σ, transitions may empty; Q not empty. No comment syntax; `#` reserved for headers. Leading/trailing spaces/tabs on definition lines ignored; internal spaces/tabs around `:`, `>`, `,` allowed, not inside names; blank lines ignored. Normalize CRLF to LF (lone CR error); optional one initial BOM removed, no Unicode normalization; reject non-ASCII except BOM at start and LF/tab; perform epsilon-specific recognition on transition lines before generic lexical rejection. State name `[A-Za-z0-9_][A-Za-z0-9_]*` length ≤64, symbols `[A-Za-z0-9]` one char; case sensitive, no escaping or special symbols. `$` or `ε` at transition symbol gets EPSILON_UNSUPPORTED before generic lexical diagnostic. No automatic lowercasing. Duplicate state, alphabet, accepting member → error; duplicate exact transition triple (including repeated destination same line) merged by set semantics with no error; multiple distinct destinations across lines or one row union, DFA validator rejects if >1. NFA omitted pair ∅; empty RHS invalid syntax; no explicit empty-target marker; empty transitions section legal NFA or DFA when Σ empty. Empty Σ means only empty string valid; DFA total vacuously. Empty F valid means all legal strings rejected. Type selected outside grammar, not header. Input string raw characters exact, no trimming/normalization, whitespace invalid unless empty string; every code point checked against Σ, no greedy matching. String ε displayed in guide for empty input only, never type ε. Unknown headers rejected, no comments. Approved limits policy in test doc: 256 KiB UTF-8 definition, 100 states, 62 alphabet chars, 10,000 individual written destination occurrences, 2,000 input code points; reject before expensive work; no silent truncation. Duplicate lines count toward resource bound.

EBNF on normalized nonblank trimmed lines, `NL` separator or EOF at final line; header boundaries enforced by section splitter, exactly one of each header (permutation constraint outside EBNF). Lists zero or more rows, validator enforces counts. `H` zero/more horizontal spaces; `alnum` ASCII letters/digits.
```ebnf
machine = section, { NL, section } ;
section = states | initial | accepting | alphabet | transitions ;
states = "#states", { NL, name } ;
initial = "#initial", { NL, name } ;
accepting = "#accepting", { NL, name } ;
alphabet = "#alphabet", { NL, symbol } ;
transitions = "#transitions", { NL, transition } ;
transition = name, H, ":", H, symbol, H, ">", H, name, { H, ",", H, name } ;
name = (alnum | "_"), { alnum | "_" } ;
symbol = alnum ;
alnum = "A"…"Z" | "a"…"z" | "0"…"9" ;
H = { " " | TAB } ;
```
Lexical normalization retains original line and column offsets (BOM counted as original column where needed); parser reports first syntax/structure error per line and collects independent errors capped 50, stable source order, missing sections after scan; no valid parsed object on error. Validator collects independent semantic errors, stops type checks if references invalid to avoid cascading; DFA missing pairs report up to diagnostic cap with summary. Resource violations fail early. 

### I. Type selection
Manual radio/select DFA/NFA, default DFA visibly selected, no auto downgrade; auto detection alone risks accepting partial DFA as NFA; hybrid adds explanation/complexity without mandatory benefit. NFA selected with singleton total structure remains NFA and valid; optional structural info not needed. Type change invalidates model and session just like edit; user Create again. Tests TC-003/004/009/010/030 check intent and type switching.

### J. Parser algorithm
```mermaid
flowchart TD
 A[Raw definition] --> B{Resource check}
 B -->|fail| E[Result diagnostics]
 B -->|ok| C[Normalize newline and trim lines]
 C --> D[Split exact headers with spans]
 D --> F[Parse lists and transitions]
 F --> G{Syntax errors or missing sections}
 G -->|yes| E
 G -->|no| H[ParsedDefinition only]
```
```text
parseDefinition(raw):
  check size; normalize CRLF and leading BOM, preserve spans
  sections = ParseSections(lines) // recognized headers, duplicates, content outside
  for each required header: record missing if absent
  states = ParseStateList(sections.states) // one lexical name per line
  alphabet = ParseAlphabet(sections.alphabet) // one ASCII alnum per line
  initials = ParseInitialState(sections.initial) // list, count validated later
  accepting = ParseAcceptingStates(sections.accepting) // names
  transitions = ParseTransitions(sections.transitions)
  if diagnostics: return error; else return parsed rows with spans
ParseSections: scan line index; blank skip; header starts # -> exact known and unseen; unknown/duplicate invalidate block; else append row under current header or error
ParseStateList: match full name; preserve value + line/col; length guard
ParseAlphabet: full single symbol; preserve value + span
ParseInitialState: use ParseStateList (no silent first selection)
ParseAcceptingStates: use ParseStateList, allow no rows
ParseTransitions: full anchored pattern; epsilon-specific check; split RHS commas, preserve each span; count written triples; reject extra separators/empty RHS; collect diagnostics
```
Parsed data example A: states rows q0(line2),q1(3); initial q0(5); accepting q1(7); alphabet 0(9),1(10); transition rows (q0,0,[q0],12),(q0,1,[q1],13),(q1,0,[q0],14),(q1,1,[q1],15). B: states s(2),f(3); initial s(5); F f(7); alphabet a(9),b(10); rows (s,a,[s,f],12),(f,b,[f],13). Model builder strips spans after validation; parser output never used by simulation.

### K. Validator
```mermaid
flowchart TD
 P[Parsed rows] --> S{Counts and duplicates valid}
 S -->|no| E[Diagnostics]
 S -->|yes| M{References in Q and alphabet}
 M -->|no| E
 M -->|yes| T[Group triple destinations]
 T --> D{Selected DFA}
 D -->|yes| C{Every pair exactly one}
 C -->|no| E
 C -->|yes| V[Validated model]
 D -->|no| V
```
```text
validateMachine(parsed,type):
 check type enum, Q count, initial count, unique lists, resource limits
 build temporary Q, Σ, F sets; check q0/F and transition refs
 if error return diagnostics
 group transitions into nested Map of destination Sets
 if DFA: for each q in Q and a in Σ: require targetSet size exactly 1
 if error return diagnostics
 return createMachineModel(validated data)
tokenizeInput(raw): check codepoint length, return exact codepoints
validateInput(tokens,model): collect first invalid token indices (cap 50); if none return immutable copy
```
| Rule | BR/FR | Condition | Result | Code | Message example | AC/TC |
| --- | --- | --- | --- | --- | --- | --- |
| VAL-001 | FR-005/011 | empty definition/missing header | error | MISSING_SECTION | Bagian #states wajib | 005/011 |
| VAL-002 | FR-005 | unknown/duplicate header or before header | error | SECTION_INVALID | Header tidak sah/berulang | 005/011 |
| VAL-003 | FR-005/008 | transition invalid | error | TRANSITION_SYNTAX | Gunakan asal:simbol>tujuan | 005/008 |
| VAL-004 | BR-001/FR-006 | Q empty | error | EMPTY_STATES | Minimal satu state | 006 |
| VAL-005 | BR-001/FR-006 | duplicate Q/Σ | error | DUPLICATE_MEMBER | Anggota berulang | 006 |
| VAL-006 | FR-006/011 | invalid name/symbol/markup | error | INVALID_LEXEME | Nama/simbol tidak sah | 006/011/045 |
| VAL-007 | BR-002/FR-007 | initial count !=1 or not in Q | error | INVALID_INITIAL | Initial harus satu anggota Q | 007 |
| VAL-008 | BR-002/FR-007 | F unknown or duplicate | error | INVALID_FINAL | Final tidak terdaftar/berulang | 007 |
| VAL-009 | BR-003/FR-008 | unknown source/destination | error | UNKNOWN_STATE | State z tidak terdaftar | 008 |
| VAL-010 | BR-003/FR-008 | symbol outside Σ | error | UNKNOWN_SYMBOL | Simbol x di luar alfabet | 008 |
| VAL-011 | BR-004/FR-009 | DFA missing destination | error | DFA_INCOMPLETE | Pasangan q1,1 belum punya tujuan | 009 |
| VAL-012 | BR-004/FR-009 | DFA >1 distinct destination | error | DFA_NONDETERMINISTIC | DFA harus tepat satu tujuan | 009 |
| VAL-013 | BR-005/FR-010 | NFA absent or multiple targets | valid | — | Tidak ada error | 010 |
| VAL-014 | BR-006/FR-017 | test token not in Σ | error | INPUT_SYMBOL | Simbol ilegal pada posisi 1 | 017 |
| VAL-015 | BR-006/007/FR-028 | empty string | valid | — | Evaluasi saat Start | 028 |
| VAL-016 | FR-034/BR-003 | epsilon notation | error | EPSILON_UNSUPPORTED | ε-NFA belum didukung | 034/008 |
| VAL-017 | NFR-002/011 | limit exceeded | error | RESOURCE_LIMIT | Batas terlampaui; kurangi ukuran | 036/045 |
| VAL-018 | BR-001/002/FR-006/007 | empty F/Σ with valid refs | valid | — | Himpunan kosong diizinkan | 006/007 |
| VAL-019 | FR-003/004 | type not DFA/NFA | error | INVALID_TYPE | Pilih DFA atau NFA | 003/004 |
| VAL-020 | FR-008/009/010 | duplicate identical triple | valid | — | Digabung tanpa perubahan semantik | 008/009/010 |

AC/TC column lists identical numeric suffixes, e.g. 005=AC-005/TC-005; extra cases appended as subcases, not replacing baseline. Category syntax/semantic/type/input/resource. Unexpected exceptions never presented as language rejected.

### Fixture A — type DFA
```text
#states
q0
q1
#initial
q0
#accepting
q1
#alphabet
0
1
#transitions
q0:0>q0
q0:1>q1
q1:0>q0
q1:1>q1
```
### Fixture B — type NFA
```text
#states
s
f
#initial
s
#accepting
f
#alphabet
a
b
#transitions
s:a>s,f
f:b>f
```
| Variant | Mutation | Expected |
|---|---|---|
| A partial | remove q1:1>q1 | DFA_INCOMPLETE; same draft valid NFA |
| A nondeterministic | q0:0>q0,q1 | DFA_NONDETERMINISTIC |
| B absent/multiple | original | valid, δ(s,b)=∅, δ(s,a)={s,f} |
| A empty F | remove q1 below #accepting | valid; any valid w rejected |
| empty alphabet | remove alphabet members and all transition rows A | valid DFA/NFA; empty input only |
| A empty input | raw "" | REJECTED at Start; A+ initial also final → ACCEPTED |
| B illegal input | c or space | INPUT_SYMBOL; no session |
| B epsilon | add s:$>f or s:ε>f | EPSILON_UNSUPPORTED |
| invalid markup | state `<script>` | INVALID_LEXEME |
| duplicate exact | repeat q0:0>q0 | valid, one edge semantic |
| duplicate member | add q0 under #states | DUPLICATE_MEMBER |
| missing section | remove #alphabet and its rows | MISSING_SECTION |
| invalid reference | q0:1>z | UNKNOWN_STATE |

Cross-reference: [03-Project-Structure-and-Module-Contracts.md](03-Project-Structure-and-Module-Contracts.md) contracts; [03-FSM-Algorithms-and-Simulation-Engine.md](03-FSM-Algorithms-and-Simulation-Engine.md) algorithms; [03-Testing-Security-and-Performance-Architecture.md](03-Testing-Security-and-Performance-Architecture.md) limits/test plan.


## Catatan persetujuan v1.1 — 9 Desember 2026
- Pengguna menyetujui 15/15 kelompok keputusan dalam review Tahap 03, tanpa keputusan ditolak, tanpa catatan revisi. ADR-001–019 disahkan sebagai baseline teknis (Approved); status dokumen Approved (with limitations), readiness Ready with Limitations.
- Revisi administratif dari v1.0 Draft for Review: tidak ada perubahan desain substantif, scope, ID requirement/AC/TC, prioritas, grammar, algoritma atau kontrak. SRS v1.1 tetap Approved; Tahap 02 tetap Approved (with limitations); 0 CR.
- Persetujuan desain bukan bukti implementasi, kelulusan AC/TC, atau verifikasi runtime. 635 perbandingan matematis adalah bukti yang diwarisi; graph spike tetap Blocked, 55 REF-TC tetap Blocked, dependency/lisensi aktual, render Mermaid, benchmark, QA browser dan deployment tetap belum terverifikasi.
- Fallback Viz.js bersyarat jika notasi Cytoscape.js gagal diverifikasi; wajib tetap memenuhi seluruh AC terkait graf, termasuk interaksi langsung. Tidak mengaktifkan fallback tanpa bukti dan review dampak.
- Tahap 03 selesai secara administratif. Tahap 04/05 dan implementasi belum dimulai; lanjut hanya atas instruksi pengguna berikutnya.
