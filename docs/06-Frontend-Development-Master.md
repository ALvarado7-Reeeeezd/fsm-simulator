# FSM Simulator — 06 Frontend Development Master

**v0.6.0 | Ready with Limitations | 10 Desember 2026 | Belum Approved**

Dokumen mandiri untuk handover Tahap 07. Memuat implementasi, arsitektur, kontrak, audit, traceability dan handover aktual. Source utama ZIP Tahap 06. Graph dan deployment belum diimplementasikan.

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

---

# 06 — Frontend Test Report and Audit

10 Desember 2026 | v0.6.0 | Ready with Limitations; not Approved.

## Environment and method
Linux, Node v22.16.0, npm 10.9.2, Chromium 144.0.7559.96, Python Playwright 1.57.0. Native `node:test` via inherited test-api wrapper (also Vitest-compatible by design, execution unverified). No dependency installation successful. Logs in `evidence/stage06/`. Test double isolated in tests. Static checks are not browser acceptance. All baseline TC-001–048 full acceptance remain Not Executed; individual technical evidence mapped separately. No final graph, release build, deployment or cross-browser verification.

| Command | Actual | Evidence |
|---|---|---|
| node --version; npm --version; chromium --version | v22.16.0 / 10.9.2 / 144.0.7559.96 | environment.log |
| node --test tests/unit/*.test.js tests/integration/*.test.js (preflight) | 99 passed / 0 failed | core.log |
| npm run test:native (final) | 129 passed / 0 failed / 0 skipped / 0 cancelled | native-regression.log |
| node --test tests/unit/{parser,validator,tokenizer,simulation}.test.js tests/integration/{core,stage04}.test.js | 99 passed / 0 failed | core-regression.log |
| node --test tests/unit/selectors.test.js tests/integration/controller.test.js | 30 passed / 0 failed | application-tests.log |
| npm install --ignore-scripts --fetch-retries=0 --fetch-timeout=10000 | Blocked EAI_AGAIN registry DNS; no lock | install.log |
| npm test | Blocked vitest not found | vitest.log |
| npm run build | Blocked vite not found | build.log |
| npm run dev -- --host 127.0.0.1 | Blocked vite not found | dev.log |
| find src tests -name '*.js' ... node --check | exit 0 | js-syntax.log |
| python tests/audit/stage06-static.py | Pass 35 unique HTML IDs, binding refs, button initial disabled, import DAG, 10 modules, prohibited sinks scan, 12 contrast pairs; geometry not verified | static-audit.log |
| local Python HTTP asset GET (12 paths) | 12 HTTP 200; exact bytes | static-http.log |
| python tests/browser/stage06-smoke.py | Blocked at page.goto; ERR_BLOCKED_BY_ADMINISTRATOR (local HTTP), 0 checks reached | browser-local-http-blocked.log |
| FSM_OFFLINE_ROUTE=1 python tests/browser/stage06-smoke.py | Blocked same policy before any assertion; route-only local assets test | browser.log |
| source hash preservation | 122/124 original paths byte-identical; README original archived; package version/scripts changed; all 6 core and previous tests unchanged | preservation.log, source-baseline.sha256 |
| npm ci, npm audit, browser screenshots, actual viewport/keyboard/DOM XSS, actual graph, full PERF, cross-browser, deploy | Not Executed / dependencies or policy | future gate |

## New test case register (actual Passed)
| ID | Case | Actual |
|---|---|---|
| SEL-01 | graph current ready/no session | Start only |
| SEL-02 | pending/loading/error/stale/model/input invalid | all disabled |
| SEL-03 | position 0/middle/final/error | flags match matrix |
| SEL-04 | empty word | REJECTED at 0; Reset only |
| SEL-05 | purity and diagnostic detachment | same projection; frozen copy |
| SEL-06 | progress | snapshot-consistent slices |
| APP-01 | DFA create no renderer | valid model, PENDING, Start blocked |
| APP-02 | NFA create | branching and missing pair correct |
| APP-03 | incomplete DFA | old model/session absent; DFA_INCOMPLETE |
| APP-04 | whitespace | raw preserved; INPUT ERROR, not rejection |
| APP-05 | definition edit | revision++, graph clear, no session; input retained |
| APP-06 | string edit | revision++, graph/model retained, highlight null |
| APP-07 | type edit | invalidates; explicit NFA after Create |
| APP-08 | DFA lifecycle | prefix RUNNING, final rejection, history, reset preserves input |
| APP-09 | NFA abb | {s,f}, ACCEPTED; history restored |
| APP-10 | NFA ba | ∅ RUNNING then REJECTED |
| APP-11 | empty string variants | immediate ACCEPTED/REJECTED |
| APP-12 | graph highlight error | committed position preserved, retry restores |
| APP-13 | stale async completion | ignored after model edit |
| APP-14 | async completion after input edit | latest input revision used |
| APP-15 | graph exception | math valid, safe error, no rejection |
| APP-16 | repeated Create | revision++, old session cleared |
| APP-17 | malformed event | invalid guard, no model mutation |
| APP-18 | markup and resource | invalid diagnostics, no session |
| APP-19 | obsolete graph error | ignored after recreate |
| APP-20 | runtime graph failure, Reset | ERROR retained, raw input preserved |
| APP-21 | reentrancy/dispose | blocked |
| APP-22 | graph visual commands | no port blocked; double call guarded |
| APP-23 | failed graph clear | model retained, Start blocked |
| APP-24 | async rejection/dispose | ERROR distinct, retry after dispose blocked |

All simulation tests use actual core; only graph readiness/result behavior mocked. 99 inherited tests rerun; previous independent path oracle also exercised by core integration suite. No acceptance TC status upgraded solely from these tests.

## Browser / responsive / accessibility
Planned 360/768/1280 smoke in harness covers initial, create valid DFA/NFA, invalid definition, raw input and limits, text equivalent, disabled guard, overlap/overflow, XSS, __proto__, keyboard focus, disclosure and isolated DOM rendering with graph double. Both navigations blocked before assertions. No screenshots generated, no geometry or keyboard claims. HTML audit validates unique ID/association/resource paths/disabled; design token contrast 12 calculated pairs (minimum tested text 6.15:1; control outline 4.76:1; focus 5.17:1; active outline 5.69:1). Actual computed style, contrast, text zoom, screen reader and mobile touch Not Executed. No WCAG conformance claim.

## Security review
Static scan prohibits unsafe sinks, user text inserted via textContent. Core tests and APP-04/17/18 verify whitespace/malformed event/markup/resource guard. __proto__ scenario part of inherited core tests and browser plan; no browser DOM injection proof. No dynamic user CSS selectors or runtime network APIs. Dependency audit not executed. No secrets added. Browser markup and script execution tests blocked. Bounds preserved and no silent truncation. Graph security remains Stage 07 generated IDs/labels, Stage 08 SEC-001.

## Bug and limitation register
| ID | Type / severity | Observation / response | Status |
|---|---|---|---|
| BUG-06-001 | integration design / high | Renderer may need measurable mount before rendering; send LOADING notification before port invocation | fixed in code; real renderer verification pending |
| BUG-06-002 | graph lifecycle / high | Failed clear could otherwise allow stale graph readiness; block READY, preserve model and expose retry | fixed; APP-23 Passed, actual renderer pending |
| BUG-06-003 | reentrancy / medium | Async observer could dispatch while notification in progress; guard notification itself | fixed; APP-21 verifies synchronous reentry; async observer specific verification pending |
| BLK-06-001 | dependency / high | EAI_AGAIN, wildcard placeholders, no lockfile | open; verify/pin versions, npm install, ci/audit |
| BLK-06-002 | build/test tool / high | Vite/Vitest unavailable; native tests succeeded | open; build/dev/Vitest required |
| BLK-06-003 | browser policy / high | Chromium launch succeeds but navigation blocked by administrator | open; execute smoke on permitted machine; 0 DOM assertions |
| BLK-06-004 | original docs / medium | two original Stage 03 technical docs missing; approved summary available | partial; recover originals for exact technical subcase mapping |
| BLK-06-005 | intentional stage boundary / high | graph adapter/renderer absent, production controls disabled | Stage 07 pending, not bug or fake result |
| LIM-06-001 | presentation / low | English core diagnostic preserved with Indonesian label; all message localization not complete; native DOM CRLF behavior | documented, future review |
| LIM-06-002 | visual / medium | static style faithful to specified tokens/layout, no rendered screenshot; exact fidelity not proven | browser QA pending |

No unresolved failed native assertions. No core source bug found in executed regression; no core code changed. Test double pass is not proof of graph adapter/renderer fidelity. Source version bumped to v0.6.0, dependency specs unchanged. No baseline CR.

## Final audit (32 checks grouped)
- Source preservation, public imports and syntax, config JSON, static HTTP serving: verified; official build blocked. README archive preserves original.
- HTML landmarks/labels/button types, design token layout, editor and type selection bindings, parser/validator/tokenizer call path: implemented and source-reviewed; actual DOM blocked.
- Single state owner, pure selectors, revision/invalidation/guards: actual native tests pass. Diagnostics/status from core and snapshot; empty input and invalid input distinct, actual app tests pass.
- Graph honest placeholder, no fake renderer or hardcoded simulation, no inert enabled graph controls: source review and native guard tests pass; real rendering pending.
- Responsive/accessibility/security: static checks and core/controller negative tests pass; browser QA blocked. No blanket AC pass.
- Regression: 129/129 native, Vitest blocked. Build/dev blocked. Docs and ZIP produced; clean-extraction validation evidence external to ZIP.

Technical readiness: **Ready with Limitations** for user review of Stage 06 source; not ready for final release, not yet Approved. Do not begin Stage 07 without instruction. Full TC/AC acceptance remains open; see traceability.

---

# 06 — Requirements-to-Implementation Traceability

Baseline SRS v1.1 Approved | source v0.6.0 | Ready with Limitations (not Approved). 48 FR/NFR and canonical AC/TC retained. Each technical result describes only executed layer; **all TC-001–048 acceptance-level Not Executed**. No baseline CR. Files relative to src except index/config/docs. APP and SEL are new local technical tests, not renumbering baseline. Static/HTTP evidence is not browser proof. Design reference 03 design matrix and 04 components.

| Requirement ID | Design Reference | Source File | Implementation | Test ID | Test Result | Evidence | Remaining Work |
|---|---|---|---|---|---|---|---|
| FR-001 (Definisi melalui area teks; Must) | Editor | index.html; ui/view.js; app/controller.js | Implemented at Frontend Layer | AC-001/TC-001; APP-05 | native pass; HTML static; canonical TC Not Executed | evidence/stage06/native-regression.log | DOM editor smoke |
| FR-002 (Representasi lima komponen; Must) | Model | core/model.js; validator.js | Partially Implemented | AC-002/TC-002; APP-01/02 | native core+app pass; canonical TC Not Executed | evidence/stage06/native-regression.log | actual model/graph workflow |
| FR-003 (Dukungan DFA; Must) | Type | index.html; app/controller.js; core/validator.js | Implemented at Frontend Layer | AC-003/TC-003; APP-01/03/07 | native pass; static radio; canonical TC Not Executed | evidence/stage06/native-regression.log | DOM and graph workflow |
| FR-004 (Dukungan NFA; Must) | Type | index.html; app/controller.js; core/validator.js | Implemented at Frontend Layer | AC-004/TC-004; APP-02/07 | native pass; static radio; canonical TC Not Executed | evidence/stage06/native-regression.log | DOM and graph workflow |
| FR-005 (Parsing struktur; Must) | Grammar | core/parser.js; app/controller.js | Partially Implemented | AC-005/TC-005; APP-01/03/18 | native pass; canonical TC Not Executed | evidence/stage06/native-regression.log | DOM error workflow |
| FR-006 (Validasi Q dan Σ; Must) | Model invariants | core/validator.js; app/controller.js | Partially Implemented | AC-006/TC-006; core regression | native pass; canonical TC Not Executed | evidence/stage06/native-regression.log | full QA |
| FR-007 (Validasi initial dan final state; Must) | Model invariants | core/validator.js; app/controller.js | Partially Implemented | AC-007/TC-007; core regression | native pass; canonical TC Not Executed | evidence/stage06/native-regression.log | full QA |
| FR-008 (Validasi referensi transisi; Must) | References | core/validator.js; app/controller.js | Partially Implemented | AC-008/TC-008; core regression | native pass; canonical TC Not Executed | evidence/stage06/native-regression.log | full QA |
| FR-009 (Validasi fungsi DFA; Must) | DFA total | core/validator.js; app/controller.js | Partially Implemented | AC-009/TC-009; APP-03 | native pass; canonical TC Not Executed | evidence/stage06/native-regression.log | browser workflow |
| FR-010 (Validasi fungsi NFA; Must) | NFA set | core/validator.js; app/controller.js | Partially Implemented | AC-010/TC-010; APP-02/09/10 | native pass; canonical TC Not Executed | evidence/stage06/native-regression.log | browser workflow |
| FR-011 (Diagnostik kesalahan definisi; Must) | Diagnostic | ui/view.js; app/controller.js | Implemented at Frontend Layer | AC-011/TC-011; APP-03/18 | native pass; static binding; canonical TC Not Executed | evidence/stage06/native-regression.log | DOM diagnostic visual/loc |
| FR-012 (Diagram state dan final state; Must) | Nodes | index.html; ui/styles.css | Pending Graph Integration | AC-012/TC-012; none | not executed; canonical TC Not Executed | — | actual nodes and final rings |
| FR-013 (Diagram initial state; Must) | Initial arrow | index.html; ui/styles.css | Pending Graph Integration | AC-013/TC-013; none | not executed; canonical TC Not Executed | — | actual initial arrow |
| FR-014 (Diagram transisi dan label; Must) | Edges | index.html; ui/view.js | Pending Graph Integration | AC-014/TC-014; APP-02 (model only) | native model pass; canonical TC Not Executed | evidence/stage06/native-regression.log | actual directed edges and labels |
| FR-015 (Interaksi diagram; Must) | Interaction | index.html; app/controller.js | Pending Graph Integration | AC-015/TC-015; APP-22 | native guard pass; canonical TC Not Executed | evidence/stage06/native-regression.log | real zoom/pan/drag/fit |
| FR-016 (Input string; Must) | String | index.html; ui/view.js; app/controller.js | Implemented at Frontend Layer | AC-016/TC-016; APP-04/06 | native pass; static field; canonical TC Not Executed | evidence/stage06/native-regression.log | actual input DOM |
| FR-017 (Validasi string; Must) | String validation | core/tokenizer.js; app/controller.js; ui/view.js | Implemented at Frontend Layer | AC-017/TC-017; APP-04/18 | native pass; canonical TC Not Executed | evidence/stage06/native-regression.log | DOM input error |
| FR-018 (Start dan inisialisasi; Must) | Init | core/simulation.js; app/controller.js; ui/view.js | Partially Implemented | AC-018/TC-018; APP-08/11; SEL-03 | native pass with double; canonical TC Not Executed | evidence/stage06/native-regression.log | real graph-ready UI |
| FR-019 (Step Forward DFA; Must) | DFA transition | core/simulation.js; app/controller.js | Partially Implemented | AC-019/TC-019; APP-08 | native pass with double; canonical TC Not Executed | evidence/stage06/native-regression.log | actual graph highlight |
| FR-020 (Step Forward NFA; Must) | NFA transition | core/simulation.js; app/controller.js | Partially Implemented | AC-020/TC-020; APP-09/10 | native pass with double; canonical TC Not Executed | evidence/stage06/native-regression.log | actual graph highlight |
| FR-021 (Step Backward; Must) | History | core/simulation.js; app/controller.js | Partially Implemented | AC-021/TC-021; APP-08/09 | native pass with double; canonical TC Not Executed | evidence/stage06/native-regression.log | browser with graph |
| FR-022 (Reset; Must) | Reset | core/simulation.js; app/controller.js | Partially Implemented | AC-022/TC-022; APP-08/20 | native pass with double; canonical TC Not Executed | evidence/stage06/native-regression.log | browser with graph |
| FR-023 (Run All dan riwayat; Must) | Run All | core/simulation.js; app/controller.js | Partially Implemented | AC-023/TC-023; APP-08/09 | native pass with double; canonical TC Not Executed | evidence/stage06/native-regression.log | browser with graph |
| FR-024 (Penanda state aktif; Must) | Highlight | ui/view.js; app/selectors.js; app/controller.js | Pending Graph Integration | AC-024/TC-024; APP-09/10/12; SEL-06 | native textual projection pass; visual not executed; canonical TC Not Executed | evidence/stage06/native-regression.log | real highlight exact active set |
| FR-025 (Posisi pembacaan string; Must) | Position | app/selectors.js; ui/view.js | Implemented at Frontend Layer | AC-025/TC-025; SEL-06; APP-08 | native pass; canonical TC Not Executed | evidence/stage06/native-regression.log | DOM token/position |
| FR-026 (Status ACCEPTED; Must) | Acceptance | core/simulation.js; ui/view.js; app/selectors.js | Partially Implemented | AC-026/TC-026; APP-09/11 | native pass with double; canonical TC Not Executed | evidence/stage06/native-regression.log | real UI final |
| FR-027 (Status REJECTED; Must) | Rejection | core/simulation.js; ui/view.js; app/selectors.js | Partially Implemented | AC-027/TC-027; APP-08/10/11 | native pass with double; canonical TC Not Executed | evidence/stage06/native-regression.log | real UI final |
| FR-028 (String kosong; Must) | Empty word | core/simulation.js; app/controller.js | Partially Implemented | AC-028/TC-028; APP-11; SEL-04 | native pass with double; canonical TC Not Executed | evidence/stage06/native-regression.log | real empty input UI |
| FR-029 (Himpunan aktif kosong; Must) | Empty active | core/simulation.js; ui/view.js | Partially Implemented | AC-029/TC-029; APP-10 | native pass with double; canonical TC Not Executed | evidence/stage06/native-regression.log | empty-set DOM/graph |
| FR-030 (Sinkronisasi perubahan input; Must) | Invalidation | app/controller.js; app/selectors.js | Implemented at Frontend Layer | AC-030/TC-030; APP-05/06/07/13/14/16/19 | native pass; canonical TC Not Executed | evidence/stage06/native-regression.log | browser stale workflow |
| FR-031 (Guard kontrol simulasi; Must) | Guard | app/controller.js; app/selectors.js; ui/view.js | Implemented at Frontend Layer | AC-031/TC-031; SEL-01..04; APP-01/08/12/17/21/22/23 | native pass; static disabled; canonical TC Not Executed | evidence/stage06/native-regression.log | actual browser graph guard |
| FR-032 (Contoh FSM bawaan; Could) | Optional examples | none | Not Applicable to Stage 06 | AC-032/TC-032; none | not executed; canonical TC Not Executed | — | Could; no auto fixture; manual guide only |
| FR-033 (Ekspor diagram; Could) | Optional export | none | Not Applicable to Stage 06 | AC-033/TC-033; none | not executed; canonical TC Not Executed | — | Could deferred |
| FR-034 (Dukungan ε-NFA; Won’t (release awal)) | ε-NFA deferred | core/parser.js | Not Applicable to Stage 06 | AC-034/TC-034; core regression | prior exclusion verified; canonical TC Not Executed | evidence/stage06/native-regression.log | Won’t release awal |
| NFR-001 (Usability; Should) | Usability | index.html; ui/view.js; ui/styles.css | Implemented at Frontend Layer | AC-035/TC-035; static audit | static only; canonical TC Not Executed | evidence/stage06/static-audit.log | user study and browser usability |
| NFR-002 (Performance; Must) | Performance | core/limits.js; ui/view.js | Pending QA | AC-036/TC-036; APP-18 | native bounds pass; canonical TC Not Executed | evidence/stage06/native-regression.log | browser PERF targets |
| NFR-003 (Reliability; Must) | Reliability | app/controller.js; core | Partially Implemented | AC-037/TC-037; APP-12/13/14/15/19/20/21/23/24 | native pass; canonical TC Not Executed | evidence/stage06/native-regression.log | real graph failure and cross-browser |
| NFR-004 (Correctness; Must) | Correctness | core; app/controller.js | Partially Implemented | AC-038/TC-038; 99 core; APP-08..11 | native pass; canonical TC Not Executed | evidence/stage06/native-regression.log | integrated QA |
| NFR-005 (Maintainability; Should) | Maintainability | src; docs | Implemented at Frontend Layer | AC-039/TC-039; static audit | import DAG/source review; canonical TC Not Executed | evidence/stage06/static-audit.log | maintainer clean setup |
| NFR-006 (Modularity; Should) | Modularity | src; tests | Implemented at Frontend Layer | AC-040/TC-040; static audit; SEL-05 | DAG/purity pass; canonical TC Not Executed | evidence/stage06/static-audit.log | full QA |
| NFR-007 (Responsiveness; Should) | Responsive | ui/styles.css | Pending QA | AC-041/TC-041; BR-360/768/1280 | blocked browser; static breakpoints; canonical TC Not Executed | evidence/stage06/browser.log | viewport geometry and touch |
| NFR-008 (Accessibility; Should) | Accessibility | index.html; ui/styles.css; ui/view.js | Pending QA | AC-042/TC-042; static audit; BR-A11Y | static contrast/IDs pass; browser blocked; canonical TC Not Executed | evidence/stage06/static-audit.log | screen reader/keyboard/computed styles |
| NFR-009 (Aplikasi berbasis browser dan kompatibilitas; Must) | Browser | index.html; src/main.js; vite.config.js | Pending QA | AC-043/TC-043; static-http; browser harness | HTTP pass; browser blocked; build blocked; canonical TC Not Executed | evidence/stage06/static-http.log; browser.log; build.log | browser matrix/Vite |
| NFR-010 (Portability; Should) | Portability | package.json; vite.config.js; README | Pending QA | AC-044/TC-044; npm install/build | blocked; canonical TC Not Executed | evidence/stage06/build.log | exact lock and clean clone |
| NFR-011 (Security; Must) | Security | core; ui/view.js; app/controller.js | Partially Implemented | AC-045/TC-045; APP-04/17/18; static audit | native and static pass; browser blocked; canonical TC Not Executed | evidence/stage06/static-audit.log | DOM XSS, dependency audit |
| NFR-012 (Deployability; Must) | Deploy | vite.config.js | Not Applicable to Stage 06 | AC-046/TC-046; none | not executed; canonical TC Not Executed | — | Stage 10 deployment |
| NFR-013 (Documentation; Should) | Docs | docs/06-*; README | Implemented at Frontend Layer | AC-047/TC-047; documentation review | prepared; canonical TC Not Executed | — | final docs and user guide Stage 09 |
| NFR-014 (Publikasi source code GitHub; Must) | GitHub | none | Not Applicable to Stage 06 | AC-048/TC-048; none | not executed; canonical TC Not Executed | — | Stage 10 GitHub |

## Implementation coverage (not acceptance coverage)

- Implemented at Frontend Layer: 13
- Partially Implemented: 20
- Pending Graph Integration: 5
- Not Applicable to Stage 06: 5
- Pending QA: 5

Total 48. Source SR-001–020 links remain in canonical RTM (copied below). SR-005–009/016 visual graph pending; SR-019/020 deployment pending. All BR/US/UC remain unchanged in approved SRS; no ID renumbering.

## Canonical source requirement mapping

| ID sumber | Lokasi di PDF (hlm. 1) | Butir | Requirement terkait |
|---|---|---|---|
| SR-001 | Deskripsi Tugas | Aplikasi web interaktif berbasis browser | NFR-009, FR-015 |
| SR-002 | Deskripsi Tugas | Simulasi visual DFA | FR-003, FR-019, FR-024 |
| SR-003 | Deskripsi Tugas | Simulasi visual NFA | FR-004, FR-020, FR-024 |
| SR-004 | Fitur Wajib 1 | Definisi manual lima komponen melalui area teks | FR-001, FR-002 |
| SR-005 | Fitur Wajib 2 | Diagram grafis interaktif | FR-015 |
| SR-006 | Fitur Wajib 2a | State berbentuk lingkaran | FR-012 |
| SR-007 | Fitur Wajib 2a | Final state lingkaran ganda | FR-012 |
| SR-008 | Fitur Wajib 2a | Panah masuk initial state | FR-013 |
| SR-009 | Fitur Wajib 2b | Panah transisi berlabel simbol input | FR-014 |
| SR-010 | Fitur Wajib 3a | Kolom string uji | FR-016 |
| SR-011 | Fitur Wajib 3b | Start | FR-018 |
| SR-012 | Fitur Wajib 3b | Reset | FR-022 |
| SR-013 | Fitur Wajib 3b | Step Forward satu simbol | FR-019, FR-020 |
| SR-014 | Fitur Wajib 3b | Step Backward satu simbol | FR-021 |
| SR-015 | Fitur Wajib 3b | Run All hingga selesai | FR-023 |
| SR-016 | Fitur Wajib 3c | Perubahan warna node aktif | FR-024 |
| SR-017 | Fitur Wajib 3c | ACCEPTED pada akhir string bila diterima | FR-026 |
| SR-018 | Fitur Wajib 3c | REJECTED pada akhir string bila ditolak | FR-027 |
| SR-019 | Ketentuan Pengumpulan | Source code diunggah ke repositori GitHub | NFR-014 |
| SR-020 | Ketentuan Pengumpulan | Deploy pada GitHub Pages, Vercel, atau Netlify; dapat diakses online | NFR-012 |

---

# 06 — Project Handover

FSM Simulator, Teori Bahasa dan Otomata | 10 Desember 2026 | source v0.6.0 | Ready with Limitations (awaiting user review).

## Status / baseline
Stage 01 SRS v1.1 Approved; 02 Approved with limitations (55 reference tests blocked); 03 v1.1 Approved with limitations (ADR-001–019); 04 v1.2 Approved with limitations (UDR-001–022); 05 v0.5.0 Approved with limitations, documentation v1.1; 06 source implemented, Ready with Limitations, **not Approved**. Stage 07–10 not started. 20 SR, 34 FR, 14 NFR, 16 BR, 10 US, 10 UC, 48 AC/TC, 38 Must/7 Should/2 Could/1 Won't. Source requirements: manual five-section definition, DFA/NFA, graph circle/double final/initial arrow/labeled transition/direct interaction, input, Start/Reset/Forward/Backward/Run All, highlight, final ACCEPTED/REJECTED, GitHub and public deployment. No CR; FR-032/033 Could not implemented; FR-034 Won't. Keep original IDs, algorithms, grammar. PDF and approved baseline supersede reference.

## Source of truth and package
Use `fsm-simulator-stage-06.zip` as base, not fresh project. Root `fsm-simulator/`. Core `src/core/{limits,model,parser,validator,tokenizer,simulation}.js` identical to 05; all 99 original tests retained. New `index.html`, `src/main.js`, `src/app/{controller,selectors}.js`, `src/ui/{view,styles.css}`, `vite.config.js`, tests SEL-01–06/APP-01–24, browser/static audit harnesses, docs/06-*. Package version v0.6.0, added dev/build/preview scripts, dependencies unchanged wildcard placeholders. No package-lock.json; no node_modules. Prior design assets and documentation retained; original README archived. `docs/design/stage04/04-UI-UX-Design-Master.md` approved v1.2, exact source for design; original two Stage 03 technical docs still unavailable; reconciliation section in Master 04 usable, recover originals for exact canonical test IDs. Handover 03 and Structure/Module Contracts in `docs/design/`; core contracts in `docs/05-Core-Engine-Master.md`. 06 implementation doc contains actual state/event/port contracts and test report/traceability contain evidence.

## Technical API quick reference
Core `parseDefinition`, `validateMachine`, `tokenizeInput`, `validateInput`, `startSimulation`, `stepForward`, `stepBackward`, `runAll`, `resetSimulation`, `getSnapshot`; Result and Revision as 05. Controller factory `createController({graphPort,onChange})` -> dispatch(event):Result<ViewState>, getViewState(), graphAction(action), destroy(). Edits use `event.value`; events CHANGE_TYPE/EDIT_DEFINITION/CREATE/EDIT_STRING/START/FORWARD/BACKWARD/RUN_ALL/RESET/RETRY_GRAPH. Controller only owner of raw definition/word, model, modelRevision/inputRevision, session, graphStatus/graphRevision/renderEpoch, diagnostics. Selectors pure from immutable model and snapshot; status derived, position, total, consumed, unconsumed, nextSymbol, activeStates, control flags; handle not exposed. Model edit/type/Create invalidates graph/model/session; input edit preserves graph/model but invalidates session; Reset preserves raw definition and word; guard uses graph READY + current model revision, tokens valid and cursor. Error not REJECTED. No session active=null; empty active=[]; empty word valid. Browser view `createView(document)` bindEvents(emit,graphAction), render(ViewState), destroy, graphMount. Main `bootstrap(document,graphPort=null)`, wires view and controller. Production null port means PENDING, Start etc intentionally disabled.

## Stage 07 integration instructions (do not execute in Stage 06)
1. Preserve current package/source and rerun `npm run test:native` (129 expected). Recover missing originals as possible. Verify exact dependency versions/engines/license, pin, install actual lockfile, run Vitest/build/dev and clean install. Browser policy blocker must be resolved on permitted environment, not bypassed. Use real browser smoke and capture evidence.
2. Implement isolated Cytoscape spike first, according to ADR-004. Verify A/B/A+/U, double ring, arrow, loops, reverse/parallel grouping, disconnected Q, zoom/pan/drag/Fit, active fill without ring loss, mobile; do not activate Viz.js fallback just because prior spike blocked.
3. Add `src/graph/adapter.js` `buildGraphData(model,modelRevision)`, preserve all Q and triples; generated IDs n0 etc, aux0 and aux-edge not mathematical state; group symbols by ordered pair alphabet order. Add `renderer.js` actual renderer. Use `#graph-mount`; `renderGraph(data,epoch,{onError}) -> Result<void> | Promise<Result<void>>`, `updateActiveStates(snapshotOrNull,modelRevision)`, `clear/resize/fit/destroy/zoom(direction)` Result. Real port must cancel/destroy stale visual callbacks and instances, no stale mutation; graph errors trigger epoch guard via callback. ResizeObserver (actual renderer), no relayout on step. Change bootstrap call only to pass real port; do not alter core. On loading mount revealed before render; controller only sets READY after success and applies latest snapshot. Retry same revision/epoch fresh, snapshot preserved. Graph ready error guard applies to all sim operations except Reset.
4. Test adapter losslessness (triple expansion), renderer integration and actual browser, stale async, retries, highlight exact active set and ∅, Reset, edits and re-create. Preserve 30 new application tests and 99 inherited. FR-012–015 and visual portion FR-024 require real evidence, not double. Review UI against HF-S01–14 and responsive 360/768/1280. Stage 08 full TC/security/performance/accessibility/cross-browser remains later; no deployment in 07.

## Actual test and limitations
99 preflight core Passed; 129 final native Passed (99 core, 6 selectors, 24 controller), 0 failures; test double not graph. 35 HTML IDs, import DAG 10 modules, unsafe sink scan, 12 static contrasts pass. 12 static HTTP assets 200. Chromium policy denied local HTTP and route-only attempt before assertion; no screenshot/DOM/geometry checks. Vitest/build/dev blocked (dependency registry EAI_AGAIN, executable missing). No actual graph, no public repo/deploy, no full acceptance TC pass. All existing baseline files preserved; 122/124 byte-identical at path, README old archived, package version/scripts only modified. Status Ready with Limitations, user approval required.

## How to run
Extract ZIP, cd fsm-simulator, Node >=22.12 <23. `npm run test:native` no dependency. Optional local preview Python 3 `python -m http.server 8000 --bind 127.0.0.1`, browser http://127.0.0.1:8000/. Create manual definition (guide fixture) and type word; graph placeholder PENDING. No simulation until graph real READY. Official commands after pin/install: `npm test`, `npm run build`, `npm run dev`, `npm run preview`, `npm ci` only after real lock. Browser smoke `python tests/browser/stage06-smoke.py` on permitted machine with Python Playwright+Chromium; static audit `python tests/audit/stage06-static.py`. Do not install wildcard placeholders for release. Documentation master consolidates implementation, tests, traceability and this handover. User review/approval before proceeding.

---

