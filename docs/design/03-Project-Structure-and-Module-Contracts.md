# Project Structure and Module Contracts

**FSM Simulator | v1.1 | Approved (with limitations) | 9 Desember 2026**

Baseline: SRS v1.1 — Approved; Reference Analysis v1.1 — Approved (with limitations). Keputusan desain Tahap 03 Approved (9 Desember 2026); verifikasi teknis tetap terbatas; tidak ada implementasi atau hasil uji aplikasi.

## F. Folder tree (rencana, tidak dibuat sebagai source code)
```text
fsm-simulator/
  index.html
  package.json
  package-lock.json
  vite.config.js
  vitest.config.js
  playwright.config.js
  .gitignore
  .nvmrc
  .github/workflows/ci-pages.yml
  README.md
  LICENSE
  THIRD_PARTY_NOTICES.md
  src/
    main.js
    core/
      parser.js
      validator.js
      model.js
      tokenizer.js
      simulation.js
      limits.js
    app/
      controller.js
      selectors.js
    graph/
      adapter.js
      renderer.js
    ui/
      view.js
      styles.css
  tests/
    fixtures/machines.js
    fixtures/oracle.js
    unit/parser.test.js
    unit/validator.test.js
    unit/tokenizer.test.js
    unit/simulation.test.js
    unit/adapter.test.js
    integration/controller.test.js
    e2e/workflow.spec.js
    e2e/graph.spec.js
    e2e/security.spec.js
    performance/benchmark.js
  docs/
    design/  (paket Markdown tahap ini)
    user-guide.md
    test-report.md
```
Assets baru dibuat bila dibutuhkan; tidak ada folder kosong. History internal simulation.js agar tidak overengineering. View memegang DOM, selectors murni; controller tidak mengenal DOM langsung, menerima injected port render. 

| File | Responsibility / public API | Imports/dependencies | Requirements | Tahap |
|---|---|---|---|---|
| src/main.js | bootstrap dan wiring ports | controller, view, renderer, CSS | FR-001–031 | 06/07 |
| core/parser.js | parseDefinition | limits | FR-005/011 | 05 |
| core/validator.js | validateMachine | model, limits | FR-003–011 | 05 |
| core/model.js | createMachineModel internal, read-only model accessors | none | FR-002/006–010 | 05 |
| core/tokenizer.js | tokenizeInput, validateInput | limits | FR-016/017/028 | 05 |
| core/simulation.js | getNextStates, startSimulation, stepForward, stepBackward, runAll, resetSimulation, getSnapshot | model interface only | FR-018–029/031 | 05 |
| core/limits.js | policy constants | none | NFR-002/011 | 05 |
| app/controller.js | dispatch, getViewState | core, selectors, adapter; injected renderer/view ports | FR-001–031 | 06/07 |
| app/selectors.js | deriveControlState, deriveViewState | simulation snapshot getter | FR-011/024–031 | 06 |
| graph/adapter.js | buildGraphData | model interface only | FR-012–014 | 07 |
| graph/renderer.js | renderGraph, updateActiveStates, clear, resize, fit, destroy | Cytoscape | FR-012–015/024 | 07 |
| ui/view.js | bindEvents, render | DOM only, emits events | FR-001/011/015–031 | 06 |
| ui/styles.css | responsive, focus, legend | CSS | NFR-001/007/008 | 06 |
| index.html | semantic skeleton, entry | main.js | NFR-009 | 06 |
| package.json/lock/.nvmrc | scripts, locked versions | npm/Node | NFR-005/010 | 05 |
| vite.config.js | static build/base | Vite | NFR-012 | 06/10 |
| vitest.config.js | node tests | Vitest | NFR-003/004/006 | 05 |
| playwright.config.js | browser projects | Playwright | NFR-009 | 08 |
| tests/fixtures/* | machine texts, independent traces | no production simulation | NFR-004 | 05 |
| tests/unit/* | one module per suite | Vitest | FR-002–011/017–029 | 05/07 |
| tests/integration/controller.test.js | revision/ports/guards | Vitest | FR-030/031 | 06/07 |
| tests/e2e/* | user, visual and security | Playwright | FR-001–031, NFR-011 | 08 |
| tests/performance/benchmark.js | sample/p95/memory | browser + Node | NFR-002 | 08 |
| .gitignore | ignore dist/node_modules/reports | Git | NFR-005 | 05 |
| .github/workflows/ci-pages.yml | ci/test/build/deploy | GitHub Actions | NFR-012/014 | 10 |
| README, docs/* | setup, theory, trace, results | Markdown | NFR-013 | 09 |
| LICENSE, THIRD_PARTY_NOTICES | license and attribution | none | NFR-014 | 09 |

## D. Dependency diagram (import direction)
```mermaid
flowchart TD
 main --> controller
 main --> view
 main --> renderer
 controller --> parser
 controller --> validator
 controller --> tokenizer
 controller --> simulation
 controller --> selectors
 controller --> adapter
 selectors --> simulation
 validator --> model
 parser --> limits
 validator --> limits
 tokenizer --> limits
 renderer --> cytoscape
```
Model interface dibaca oleh simulation/adapter tanpa import runtime jika hanya structural JSDoc. Tidak ada edge balik; ports dipasang main. Semua core pure terhadap DOM; model immutable by private closure, session private mutable hanya via guarded functions (no exposed arrays). 

## R. Canonical module contracts
Notasi konseptual, bukan implementasi. `Result<T> = {ok:true,value:T} | {ok:false,diagnostics:Diagnostic[]}`. Expected input/guard/resource/graph errors lewat Result; unexpected invariant error dilempar dan ditangkap controller, log aman, no partial commit. `Diagnostic={code,category,message,line?:number,column?:number,tokenIndex?:number,section?:string}`; positions 1-based untuk user, cursor 0-based. `Revision={model:number,input:number}`; session revision checked before actions; graph checks model revision and epoch. 

| Signature | Precondition | Output/postcondition | Effects/errors |
|---|---|---|---|
| parseDefinition(raw:string):Result<ParsedDefinition> | raw string | section rows + spans; never model | pure; syntax/resource |
| validateMachine(parsed:ParsedDefinition,type:MachineType):Result<MachineModel> | syntax valid, selected type | immutable validated model | pure; semantic/type/resource; calls internal builder |
| createMachineModel(validated:ValidatedData):MachineModel | private validator only, all invariants | read-only getters/state order, targets copies | internal exception on bug |
| tokenizeInput(raw:string):Result<Symbol[]> | raw string | exact chars including whitespace candidate; empty [] | pure; resource; no trim |
| validateInput(tokens:Symbol[],model:MachineModel):Result<ReadonlyTokens> | valid model | copied tokens all in Σ | pure; INPUT error |
| getNextStates(model,active:ReadonlyStateIds,symbol:Symbol):ReadonlyStateIds | active subset Q, symbol ∈ Σ, model valid | ordered unique destinations | pure; invariant exception |
| startSimulation(model,tokens,revision):Result<Session> | model/tokens validated, no active session (controller guard) | private session snapshot 0 | resource; no input consumption |
| stepForward(session,revision):Result<Session> | same revision, i<n | i+1, history updated; future reused | returns same private handle on success; invalid operation no mutation |
| stepBackward(session,revision):Result<Session> | same revision, i>0 | cursor i−1 | no history deletion; guard no mutation |
| runAll(session,revision):Result<Session> | same revision, i<n | i=n, all snapshots preserved | stage new snapshots and commit atomically; guard/limit |
| resetSimulation(sessionOrNull):null | any | session released | no model/string effects |
| getSnapshot(sessionOrNull):Snapshot or null | read-only | detached immutable snapshot | pure read |
| deriveControlState(appState):ControlState | consistent revision | enabled flags per matrix | pure; no business state mutation |
| deriveViewState(appState):ViewState | controller current state | status/position/tokens/diagnostics from same snapshot | pure |
| buildGraphData(model,modelRevision):GraphData | valid model | every Q and transition represented | pure; view IDs separate |
| renderGraph(data,epoch):Result<void> | container mounted, current epoch | renderer ready or error | destroy old instance, layout once |
| updateActiveStates(snapshotOrNull,modelRevision):Result<void> | current graph revision | highlight exactly active; null clears | graph only; error leaves math unchanged |
| clear()/resize()/fit()/destroy():Result<void> | renderer mounted or no-op | visual only | never changes model/session |
| dispatch(event:AppEvent):Result<ViewState> | controller initialized | guarded commit then render | only controller writes app state; unexpected error recovery |
| getViewState():ViewState | controller initialized | detached current view | pure |
| bindEvents(emit)/render(viewState):void | DOM initialized | events or display | no core computation |

`Session` opaque, exposes no mutable model or history references; `Snapshot` copied on read, arrays frozen (primitive values). No separate mutable status; selector derives from snapshot. `invalidateSession` is controller action shared by EDIT_DEFINITION, CHANGE_TYPE, EDIT_STRING; calls resetSimulation and increments revision; no additional public core API. `getSimulationStatus` derived by selector from getSnapshot; no duplicate field. Full operations pseudocode in [03-FSM-Algorithms-and-Simulation-Engine.md](03-FSM-Algorithms-and-Simulation-Engine.md).

## S. Sequence diagrams
### Create valid/invalid
```mermaid
sequenceDiagram
 participant U as view
 participant C as controller
 participant P as parser
 participant V as validator
 participant A as adapter
 participant G as renderer
 U->>C: CREATE
 C->>P: parseDefinition(raw)
 P-->>C: Result
 alt syntax valid
  C->>V: validateMachine(parsed,type)
  V-->>C: Result
  alt valid
   C->>C: publish model, validate string
   C->>A: buildGraphData(model,rev)
   A-->>C: graph data
   C->>G: renderGraph(data,epoch)
   G-->>C: ready or graph error
  else semantic invalid
   C->>C: clear model/session, diagnostics
  end
 else syntax invalid
  C->>C: clear model/session, diagnostics
 end
 C-->>U: render derived view
```
### Start/Forward/Backward
```mermaid
sequenceDiagram
 participant U as view
 participant C as controller
 participant S as simulation
 participant G as renderer
 U->>C: START or FORWARD or BACKWARD
 C->>C: guard + revisions
 alt permitted
  C->>S: startSimulation or stepForward or stepBackward
  S-->>C: Result session
  C->>S: getSnapshot
  S-->>C: snapshot
  C->>G: updateActiveStates(snapshot,rev)
  C-->>U: render derived view
 else invalid operation
  C-->>U: unchanged session + diagnostic
 end
```
### Run All / Reset
```mermaid
sequenceDiagram
 participant U as view
 participant C as controller
 participant S as simulation
 participant G as renderer
 U->>C: RUN_ALL or RESET
 C->>C: guard
 alt run all permitted
  C->>S: runAll(session,rev)
  S-->>C: final session with history
 else reset
  C->>S: resetSimulation(session)
  S-->>C: null
 end
 C->>S: getSnapshot(session)
 C->>G: updateActiveStates(snapshot or null,rev)
 C-->>U: render derived view
```
### Input invalidation
```mermaid
sequenceDiagram
 participant U as view
 participant C as controller
 participant S as simulation
 participant G as renderer
 U->>C: EDIT_DEFINITION or CHANGE_TYPE or EDIT_STRING
 C->>C: increment relevant revision
 C->>S: resetSimulation(session)
 alt definition or type changed
  C->>G: clear
  C->>C: model null, dirty
 else string changed
  C->>G: updateActiveStates(null,rev)
  C->>C: tokenize and validate if model exists
 end
 C-->>U: render no previous result
```
Sequence uses same guard and canonical Result; graph failure does not change committed snapshot. `RESET` with no session no-op; invalid RUN_ALL does not enter mutation branch. CREATE while already valid is allowed only via explicit revalidation; clears old session and increments model revision to avoid reuse. See [03-Graph-Visualization-and-UI-Integration.md](03-Graph-Visualization-and-UI-Integration.md) for UI states.


## Catatan persetujuan v1.1 — 9 Desember 2026
- Pengguna menyetujui 15/15 kelompok keputusan dalam review Tahap 03, tanpa keputusan ditolak, tanpa catatan revisi. ADR-001–019 disahkan sebagai baseline teknis (Approved); status dokumen Approved (with limitations), readiness Ready with Limitations.
- Revisi administratif dari v1.0 Draft for Review: tidak ada perubahan desain substantif, scope, ID requirement/AC/TC, prioritas, grammar, algoritma atau kontrak. SRS v1.1 tetap Approved; Tahap 02 tetap Approved (with limitations); 0 CR.
- Persetujuan desain bukan bukti implementasi, kelulusan AC/TC, atau verifikasi runtime. 635 perbandingan matematis adalah bukti yang diwarisi; graph spike tetap Blocked, 55 REF-TC tetap Blocked, dependency/lisensi aktual, render Mermaid, benchmark, QA browser dan deployment tetap belum terverifikasi.
- Fallback Viz.js bersyarat jika notasi Cytoscape.js gagal diverifikasi; wajib tetap memenuhi seluruh AC terkait graf, termasuk interaksi langsung. Tidak mengaktifkan fallback tanpa bukti dan review dampak.
- Tahap 03 selesai secara administratif. Tahap 04/05 dan implementasi belum dimulai; lanjut hanya atas instruksi pengguna berikutnya.
