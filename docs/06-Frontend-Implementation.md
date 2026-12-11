# 06 — Frontend Implementation

FSM Simulator | v0.6.0 | 10 Desember 2026 | Ready with Limitations (belum Approved)

## Executive summary / scope
Frontend produksi nyata HTML5/CSS3/Vanilla JS ES Modules, menggunakan enam modul core Tahap 05 yang tidak berubah. Editor, tipe, panduan manual, parser/validator, input validation, diagnostic, application state, controls, textual graph equivalent, progress dan status tersedia. Tidak ada Cytoscape adapter/renderer produksi; PENDING bukan READY. Seluruh kontrol simulasi tetap dikunci sampai graph READY. Controller tests memakai graph test double saja. Tidak ada deployment, generator, auto-load fixture, export, epsilon, login atau backend. SRS v1.1 tetap Approved; semua ID/grammar/algoritma dipertahankan.

## Source recovery
| Source | Result | Usage / limitation |
|---|---|---|
| TUGAS PROJECT.pdf, Project Instructions | tersedia, PDF teks halaman 1 diperiksa | instruksi wajib, bukan acceptance evidence |
| 01-SRS, RTM, Master Checklist, Requirement Audit, Handover | tersedia | baseline 20 SR/34 FR/14 NFR/16 BR/10 US/10 UC/48 AC/TC; 38 Must/7 Should/2 Could/1 Won't |
| Tahap 02 reference reports | tersedia di Project; keterbatasan warisan | bukan oracle runtime |
| 03-Handover, Architecture, Structure/Contracts, Graph Integration, RTM, Grammar, Algorithms, Roadmap | tersedia | arsitektur, guard, core API, renderer boundary |
| 03-Technology-Stack-and-ADR.md; 03-Testing-Security-and-Performance-Architecture.md | original belum tersedia langsung; rekonsiliasi di Master 04 §Stage 03 technical source reconciliation, handover, master 05 | cukup untuk frontend; exact canonical technical test subcase IDs dan original evidence masih terbuka |
| 04-UI-UX-Design-Master v1.2 | standalone sama byte dengan isi ZIP | approved with limitations, UDR-001–022 |
| 04-Handover, design system, component spec, interaction, audit, revision, tokens, assets | ada di docs/design/stage04; HF-S01-1280 diperiksa sebagai referensi visual | static mockup bukan screenshot aplikasi |
| 05-Core-Engine-Master v1.1, Handover, Documentation, Test Report and Audit | di ZIP; Master identik standalone | prior approval dan keterbatasan tetap |
| fsm-simulator-stage-05-v1.1.zip | ekstraksi berhasil; 124 file baseline, hash before/after | enam core, tests, aset, historical docs identik |
| package.json, vitest.config.js, .nvmrc | diperiksa | Node 22, ESM, Vitest globals; wildcard placeholders bukan rilis; lockfile tidak ada |

Tidak mengubah sumber asli Project atau arsip Tahap 05. Tidak perlu meminta ulang desain/core; dua dokumen teknis asli tidak menjadi blocker implementasi frontend yang kontraknya telah tersedia. Tetap diperlukan untuk verifikasi QA penuh. PDF dan register menjadi batas scope; tidak perlu menelusuri ulang reference app yang sudah dianalisis.

## Architecture / source tree
```text
fsm-simulator/
  index.html                     semantic app shell
  package.json                   version 0.6.0, dev/build/preview added
  vite.config.js                 base './'
  vitest.config.js               unchanged
  .nvmrc, .gitignore             unchanged
  README.md                      updated, old preserved docs/05-README-preserved.md
  src/
    main.js                      bootstrap + wiring
    core/                        six files, unchanged
    app/controller.js            state owner, guards, graph port
    app/selectors.js             pure projection
    ui/view.js                   DOM bindings and renderer of ViewState
    ui/styles.css                tokens and responsive layout
  tests/
    fixtures/                    unchanged
    unit/selectors.test.js       SEL-01..06
    integration/controller.test.js APP-01..24
    unit/, integration/          all inherited tests retained
    browser/stage06-smoke.py     optional Python Playwright smoke
    audit/stage06-static.py      static checks and token contrasts
    performance/                 unchanged prior core benchmark
  docs/                         inherited docs, design, evidence + 06 docs
```
No src/graph production folder yet. No circular import. `main -> controller,view`, `controller -> core,selectors`, `selectors -> simulation`, `view -> DOM only`. CSS linked in index to support both native HTTP preview and Vite. No external fonts/assets or CDN runtime.

## Core contracts (unchanged)
`parseDefinition(raw)` Result parsed; `validateMachine(parsed,type)` Result immutable model; `tokenizeInput(raw)` Result tokens; `validateInput(tokens,model)` Result immutable tokens; `startSimulation(model,tokens,revision)` Result opaque handle; `stepForward/stepBackward/runAll(session,revision)` Result handle; `resetSimulation(sessionOrNull)` null; `getSnapshot(sessionOrNull)` detached immutable snapshot/null. `getNextStates` stays in engine; not called by view. `Result<T>={ok:true,value:T}|{ok:false,diagnostics:Diagnostic[]}`. Diagnostic `code,category,message,line?,column?,section?,tokenIndex?`; location 1-based, cursor 0-based. Revision `{model:number,input:number}`. Core model read-only `type,states,alphabet,initial,accepting,targets(q,a),hasState,hasSymbol,isAccepting,stateRank`. No import of private builder. DFA total; NFA union; ∅ persists; final iff position n; illegal symbol not REJECTED. Resource limits from limits.js: 256 KiB, 100 states, name length 64, alphabet 62, 10000 destinations, 2000 tokens, 50 diagnostics.

## Controller API and state model
`createController({graphPort=null,onChange=()=>{}}={})` returns frozen `{dispatch,getViewState,graphAction,destroy}`. `dispatch({type,value?}) -> Result<ViewState>`; onChange receives detached ViewState after commit, and loading/async graph result updates. Expected errors from core retained; guard error INVALID_OPERATION; unexpected caught with safe UNEXPECTED_ERROR. Event lock prevents reentry (including observer). No state held on window or DOM. Core session private; controller only owns opaque handle. Derived status not stored.

| Field | Role |
|---|---|
| selectedType, rawDefinition, definitionStatus | explicit DFA default, raw draft, EMPTY/DIRTY/INVALID/VALID |
| model, definitionDiagnostics | immutable core model or null, parser/validator messages |
| rawInput, validatedTokens, inputDiagnostics | raw string, frozen validated tokens or null, messages |
| modelRevision, inputRevision | increments on effective edits / explicit re-Create model |
| session | private handle or null, reset discards reference |
| graphStatus, graphRevision, renderEpoch, graphDiagnostics | NONE/PENDING/LOADING/READY/ERROR, model revision guard, epoch for obsolete work |
| operationDiagnostics | safe operation error, cleared on next dispatch |

Event contract (value is raw string/type for edits, omitted for controls):
| AppEvent | Precondition / actual postcondition |
|---|---|
| EDIT_DEFINITION | changed raw string -> DIRTY, modelRevision++, reset, clear graph and tokens; preserve raw word |
| CHANGE_TYPE | DFA/NFA explicit; same value no-op; invalidate as above |
| CREATE | parse and validate selected type before committing, re-Create modelRevision++, clear stale state; invalid Result + diagnostics; valid model, revalidate current word, graph PENDING or injected lifecycle |
| EDIT_STRING | changed raw -> inputRevision++, reset session, validate if model, graph retained and highlight clear if ready |
| START | valid model/tokens, graph READY same revision, no session; actual core start, empty evaluated immediately |
| FORWARD / BACKWARD / RUN_ALL | guarded current revision, same graph, position boundaries; calls corresponding core op; snapshot projected |
| RESET | with session discard only session, preserve draft/type/model/input/tokens/graph, clear highlight if ready; no session no-op |
| RETRY_GRAPH | valid model + ERROR; new epoch, render current revision; same snapshot if session exists |

`deriveControlState(appState)` and `deriveViewState(appState)` pure: read snapshot once for view, copy/freeze diagnostics and sliced token arrays, expose immutable model, no session handle; `status` null/READY/INPUT ERROR or exact core snapshot enum. Position null if unchecked/invalid, else i/n (0 before start); next symbol, consumed and unconsumed from slices. `activeStates=null` means no session, [] means mathematical ∅. Controls shared between view and controller; no duplicate acceptance algorithm. No-session PENDING shows neutral status, position for validated input, and explicit pending message; never READY. No truncation by maxlength.

| State | Start | Reset | Backward | Forward | Run All |
|---|---|---|---|---|---|
| Invalid / dirty / PENDING / LOADING no session | N | N | N | N | N |
| Valid + current graph READY, no session | Y | N | N | N | N |
| RUNNING i=0 | N | Y | N | Y | Y |
| RUNNING 0<i<n | N | Y | Y | Y | Y |
| Final n>0 | N | Y | Y | N | N |
| Final n=0 | N | Y | N | N | N |
| Graph ERROR with session | N | Y | N | N | N |

## Graph integration boundary
No fake renderer, no dummy nodes. Production `bootstrap(document)` passes null graph port. Stage 07 inject a real port with `buildGraphData(model, modelRevision) -> GraphData`, `renderGraph(data, epoch, {onError}) -> Result<void> | Promise<Result<void>>`, `updateActiveStates(snapshotOrNull, modelRevision) -> Result<void>`, `clear()/resize()/fit()/destroy() -> Result<void>`, `zoom(direction) -> Result<void>` (direction +1/-1). Third render arg is additive optional callback for runtime error. `graphAction('FIT'|'RESIZE'|'ZOOM_IN'|'ZOOM_OUT')` visual-only guarded. Graph loading notified before renderer mount to enable sizing; real port must destroy obsolete instances/visual callbacks, not merely rely on state epoch. Async completion and runtime error use epoch+model revision; stale ignored; dispose prevents commits. Graph failures preserve valid math/snapshot, block all except Reset; retry uses current model and applies latest snapshot. Failed clear blocks READY. Renderer must implement cancellation, ResizeObserver, graph notation and interactions; graph test double only in tests. `#graph-mount` is real DOM container; graph placeholder and legend static. Do not implement Stage 07 yet.

## UI / responsive / accessibility
UI-001–020 target: brand/header, three numbered panels, explicit radios, native editor, guide with textual manual examples A/B, Create, definition diagnostics, graph canvas/toolbar/legend/text equivalent, word, five controls in Start/Reset/Backward/Forward/Run All order, progress and active set, status, retry and error feedback. DOM order editor -> graph -> simulation. `createView(document)` returns `{bindEvents,render,destroy,graphMount}`; events send only canonical types, graph toolbar uses graphAction; cleanup releases listeners. DOM nodes created using createElement/textContent/replaceChildren. No algorithm in view; model.targets only used to produce accessible textual transition list, not next-state computation. Definition/word values written only when changed. Native `textarea` for definition; single-row textarea for word to preserve newline as invalid input instead of silently stripping via text input (documented implementation decision; browser normalizes CRLF as native DOM behavior; core still receives exact DOM value). Guide examples static text, no auto-load, not FR-032 implementation. Diagnostic code/locations and original English messages preserved, Indonesian summaries for frequent codes; complete localization not claimed. PENDING placeholder replaces mockup graph because renderer deferred. No auto-scroll page; token strip internal scroll to next. Long text wraps, no fixed clipping; actual layout blocked browser.

Design tokens exact colors from 04 system, system font 14/20, h1 20/28, h2 18/26, mono editor 14/20. Header 64, panel pad16/radius12, controls min44/radius6, textarea min330, graph min196/190, no elevation. Workspace max1440, desktop grid 352 + flexible column, 24 margin, gap16; stack <1024, mobile <600 margin16, 2-column controls + full Run All, <360 fallback 12 margin and one column. Visible focus outline, labels, native disabled, associated diagnostic IDs, role=status and role=alert, details/summary, icon names accessible, status not color-only; reduced motion. Token contrast 12 pairs calculated and passed static thresholds; no actual screenreader or WCAG conformance claim.

## Security / performance
No unsafe HTML insertion, eval, Function constructor, user CSS selectors or external URLs. Core resource limits reused; no silent trimming/normalization in application. Model names with __proto__ handled by core Map. Unexpected error message generic. Diagnostic list capped by core. Controller integration tests cover markup, whitespace, resource and stale events. Browser security/actual layout not executed due policy. No full performance benchmark; token strip bounded at 2000, textual graph view cached by immutable model, no transition relayout. Browser benchmark and full QA pending.

## Run instructions
See root README. Python static preview `python -m http.server 8000 --bind 127.0.0.1`, open http://127.0.0.1:8000/ from project root. Node22.12+ `npm run test:native` works without deps. Official Vite/Vitest blocked until exact dependency resolution/lockfile. No backend or deploy. Graph readiness and browser policy remain blockers. User approval required before 07.
