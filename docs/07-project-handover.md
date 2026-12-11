# 07 — Project Handover

FSM Simulator | v0.7.0 | 11 Desember 2026 | **APPROVED WITH LIMITATIONS**

## 1. Stage status

| Stage | Status |
|---|---|
| 01 Requirement Analysis & SRS | Approved |
| 02 Reference Analysis | Approved (with limitations) |
| 03 System Design & Architecture | Approved (with limitations) |
| 04 UI/UX Design | Approved (with limitations), v1.2 |
| 05 Core FSM Engine | Approved (with limitations) |
| 06 Frontend Development | Ready with Limitations (awaiting user review; not Approved) |
| 07 Graph Visualization & System Integration | **Approved with Limitations** (user approved 11 Desember 2026) |
| 08 QA | Not started |
| 09 Documentation finalization | Not started |
| 10 Deployment | Not started; no deployment performed |

SRS v1.1, all IDs, priorities, grammar, mathematical semantics and approved UI tokens are preserved. No CR.

### 1.1 User approval and accepted limitations

The project owner explicitly approved Stage 07 in the project conversation with the message **“Gua Approve dah”** on 11 Desember 2026. The recorded stage decision is **Approved with Limitations**.

This is a stage-level approval of the delivered implementation and runtime evidence with the known limitations disclosed in this handover. It does not convert any unverified acceptance criterion into Passed. **AC-012–015 and AC-024 remain Pending Visual/Interaction Verification** and are carried forward as QA work. Stage 08 remains Not Started until separately instructed. No deployment approval is implied.

See `docs/07-user-approval-record.md` for the approval record and scope.

## 2. Source recovery gaps

Dua dokumen yang disebut dalam prompt Tahap 07 tidak ditemukan di ZIP Tahap 06 maupun daftar file Project yang tersedia saat audit: `03-Technology-Stack-and-ADR.md` dan `03-Testing-Security-and-Performance-Architecture.md`. Keputusan teknis dan test gate yang dipakai di tahap ini ditelusuri dari `03-System-Design-and-Architecture.md`, `03-Project-Handover.md`, `03-Project-Structure-and-Module-Contracts.md`, `03-Graph-Visualization-and-UI-Integration.md`, `03-Implementation-Roadmap-and-Design-Audit.md`, dokumen final UI/UX Tahap 04, serta instruksi Tahap 07. Dua dokumen yang hilang tidak dianggap telah dibaca; lampirkan jika perlu audit silang terhadap detail lengkapnya.

## 3. Source baseline

Base ZIP: `fsm-simulator-stage-06 (1).zip`.

- 158 original files recovered; none missing.
- 155 files remain byte-identical.
- Intentional modifications: `README.md`, `package.json`, `src/main.js`.
- Core `src/core/*`, controller, selectors, view, CSS, HTML, Stage 04 design assets and existing tests remain unchanged.
- New production source: `src/graph/adapter.js`, `src/graph/renderer.js`.
- New tests: `tests/unit/adapter.test.js`, `tests/unit/renderer.test.js`, `tests/integration/graph-integration.test.js`, `tests/e2e/graph.spec.js`.
- New config: `playwright.config.js`.

## 4. Public graph APIs

### Adapter

```js
import {buildGraphData} from './graph/adapter.js';
const graphData = buildGraphData(validatedModel, modelRevision);
```

Requires a validated Core `MachineModel`; returns frozen renderer-independent GraphData.

### Renderer

```js
import cytoscape from 'cytoscape';
import {createGraphRenderer} from './graph/renderer.js';
const renderer = createGraphRenderer({container, cytoscapeFactory: cytoscape});
```

Methods: `renderGraph`, `updateActiveStates`, `clear`, `resize`, `fit`, `zoom`, `destroy`. `renderGraph` is asynchronous until layout completion.

### Controller wiring

`src/main.js` creates the view, real Cytoscape renderer, Graph Adapter function, and passes the graph port to the existing `createController`. `bootstrap(document, explicitGraphPort)` remains available for isolated tests; pass `null` only when intentionally testing no renderer.

## 5. Simulation/graph synchronization

- The core session/snapshot remains the sole source of active states.
- Renderer validates model revision and state mapping.
- Forward/Backward/Run All update only node classes; no GraphData rebuild or layout.
- Empty active set removes all highlights but is not an immediate REJECTED result.
- Reset and string edit clear highlight but retain graph.
- Definition/type edit clears graph and invalidates model revision.
- Graph error does not alter mathematics; controller retry is revision guarded.

## 6. Dependency state and commands

Pinned exact versions in `package.json`: Cytoscape 3.35.0, Vite 8.4.2, Vitest 5.1.2, Playwright Test 1.65.2. Node baseline `>=22.12 <23`; actual Node v22.16.0.

`package-lock.json` (lockfileVersion 3) is included and matches the direct dependency versions in `package.json`. The project owner successfully ran `npm ci` on Windows 11 using Node.js v22.16.0 and npm 10.9.2: 40 packages added, 41 audited, 0 vulnerabilities. The owner-uploaded `fsm-simulator-stage-07-runtime-audited2.zip` includes `node_modules/` and `dist/` as generated/install artifacts. They are preserved in this submitted archive, but should be excluded from clean GitHub source commits; `npm ci` recreates dependencies and `npm run build` recreates `dist/`.

Reproducible setup from the project root:

```bash
npm ci
npm run test:native
npm test
npm run build
npx playwright install chromium
npm run test:e2e
```

The successful local run produced 155/155 native tests, 155/155 Vitest tests, a Vite production build, and 3/3 Playwright Chromium E2E tests. The recorded `npm ci` audit result is not a substitute for a full transitive license review or ongoing vulnerability monitoring.

## 7. Actual test results

- `npm ci`: Passed; 40 packages added, 41 audited, 0 vulnerabilities.
- `npm run test:native`: 155 Passed / 0 Failed / 0 Skipped.
- `npm test`: 11 test files passed; 155 tests passed.
- `npm run build`: Vite 8.4.2 production build passed (17 modules transformed).
- `npx playwright install chromium`: Chrome for Testing 159.0.8154.6 installed.
- `npm run test:e2e`: 3/3 Chromium E2E passed.
- E2E proves graph READY and a visible Cytoscape canvas for DFA A, NFA B and one-state initial-final machine, plus core simulation flow.
- Detailed rendered geometry, exact initial-arrow endpoint, all transition labels/loops/curves, actual canvas highlight color, direct pointer pan/drag, touch, resize, dense graph readability and cross-browser behavior remain unverified.

A separate CSS-only Chromium smoke passed at 360/768/1280 px; it does not load app JavaScript or Cytoscape. Full runtime evidence: `docs/evidence/stage07/runtime-verification-2026-12-10.md`; archive and source preservation evidence: `docs/evidence/stage07/runtime-archive-audit-2026-12-10.md`.

## 8. Known issues / limitations

1. Detailed Cytoscape geometry is not yet visually audited (all states exactly once, double rings, initial arrow endpoint, labels, loops, reverse curves).
2. Actual canvas active-fill changes are not asserted by current E2E tests.
3. Current E2E invokes zoom/fit controls but does not assert viewport transform or pointer pan/drag.
4. `AC-012–015` and `AC-024` remain Pending Visual/Interaction Verification. This is an accepted Stage 07 limitation, not a pending stage approval; do not mark these criteria Passed without evidence.
5. Dense graph readability/performance, 100-state rendered layout, touch, screen reader and cross-browser behavior remain unverified.
6. No WCAG conformance claim.

## 9. Source ZIP

The current owner-uploaded archive `fsm-simulator-stage-07-runtime-audited2.zip` passed ZIP CRC validation during this document update and contains `package-lock.json`, source, tests, documentation, plus `node_modules/` and `dist/` generated artifacts. These generated artifacts are retained in the submitted archive but should be excluded from clean GitHub source commits. The historical Stage 06 preservation audit remains: 158 baseline files, 0 missing, 155 byte-identical, and 3 intentional source modifications. See `docs/evidence/stage07/runtime-archive-audit-2026-12-10.md` for the recorded comparison.

## 10. Stage 08 handover

Stage 07 is **Approved with Limitations**. The runtime blockers are cleared for the owner environment. Stage 08 QA is the next planned stage but remains **Not Started** until separately instructed.

Carry the following open verification items into the Stage 08 QA backlog:

- Capture and inspect actual Cytoscape screenshots for DFA A, NFA B, one-state initial-final, grouped labels, reverse edges, loops and unreachable state.
- Verify exact double-ring and initial-arrow geometry, transition labels/directions, no fictitious edges, and anchor-following behavior.
- Assert actual canvas active-fill changes for DFA/NFA snapshots and empty active set.
- Verify a real viewport transform from zoom/pan/drag, plus resize behavior.
- Update AC-012–015 and AC-024 only when the complete acceptance wording is supported by evidence.

These are accepted limitations and carry-over QA tasks; they do not revoke or defer the recorded Stage 07 approval. No deployment was performed.


## 11. Completion & hardening update

- Native suite: 155 Passed / 0 Failed / 0 Skipped.
- New tests: ADAPTER-11, RENDERER-07–09.
- `node --check`, static audit, demo and core benchmark executed.
- CSS-only Chromium smoke passed at 360/768/1280 px; no app JS or Cytoscape loaded.
- Owner's local `npm ci`, native tests, Vitest, Vite build, and 3 Playwright Chromium E2E tests passed using Node.js v22.16.0.
- Production Cytoscape initializes, graph reaches READY, and visible canvas is asserted for three fixtures.
- Detailed graph notation geometry, canvas highlight pixels, direct pointer gestures, touch and resize still require visual/interaction evidence.
- Stage 07 status: **Approved with Limitations** (user approval recorded 11 Desember 2026). AC-012–015 and AC-024 remain Pending Visual/Interaction Verification as carry-over QA items.
- See `docs/evidence/stage07/runtime-verification-2026-12-10.md` and `07-completion-hardening.md`.


## 12. Runtime verification update

The successful owner-provided local test run supersedes the earlier blocked-environment notes in the initial handover. The initial failures remain historical evidence only. The active runtime results and remaining visual acceptance gaps are recorded in `docs/evidence/stage07/runtime-verification-2026-12-10.md`.
