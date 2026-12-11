# Stage 07 — Completion & Runtime Verification Hardening

FSM Simulator | 11 Desember 2026 | **Approved with Limitations**

## 1. Scope

This addendum continues the existing Stage 07 source baseline. It does not restart the project, alter the approved SRS v1.1, change requirement IDs, modify the Stage 05 Core FSM Engine, or replace the Stage 06 frontend. No deployment or Stage 08 work is included.

## 2. Source preservation

A byte-level comparison was repeated against `fsm-simulator-stage-06 (1).zip`:

- Stage 06 archive files: 158.
- Missing original files: 0.
- Byte-identical original files: 155.
- Intentional modifications: 3 (`README.md`, `package.json`, `src/main.js`).
- Core modules, controller, selectors, view, CSS, HTML, and existing tests remain byte-identical to the Stage 06 archive.
- Stage 07 test hardening was added only in new/Stage 07 test files.

Evidence: `evidence/stage07/source-preservation.log`.

## 3. Native test hardening

Fresh command: `npm run test:native`.

**155 Passed / 0 Failed / 0 Skipped.**

Composition:

| Suite | Passed |
|---|---:|
| Existing Stage 05/06 regression and application suites | 129 |
| Graph Adapter unit | 11 |
| Graph Renderer contract unit (Cytoscape factory test double) | 9 |
| Graph integration (graph-port harness) | 6 |
| **Total** | **155** |

New hardening cases:

- `ADAPTER-11`: maximum approved graph boundary — 100 states, 62 alphabet symbols, 10,000 transition triples; the expanded grouped visual edges must equal the original mathematical triples.
- `RENDERER-07`: unsafe generated node IDs are rejected before the Cytoscape factory is invoked.
- `RENDERER-08`: a zero-sized viewport cannot be marked render-ready.
- `RENDERER-09`: a newer render cancels a previous pending layout; only the current generation becomes ready.

The adapter boundary fixture contains 77,782 UTF-8 bytes, below the approved 256 KiB definition limit. The maximum-boundary invariant is included in the repeatable native suite. No formal Cytoscape rendering or graph-layout performance benchmark has been executed.

Evidence: `evidence/stage07/native-tests.log` and `tests/unit/adapter.test.js`, `tests/unit/renderer.test.js`.

## 4. Additional checks

- `node --check` over all JavaScript files in `src/` and `tests/`: Passed.
- Existing static HTML/import/security/contrast audit: Passed; geometry remains separate from the static audit.
- Core demo: Passed; DFA `01` and NFA `ab` accepted, NFA `ba` rejected after full consumption.
- Existing core benchmark command executed. Its near-limit simulation case (100 states, 10,000 triples, 2,000 tokens) recorded median 421.972 ms and p95 453.102 ms in this run. This is a Core FSM simulation benchmark, not a Cytoscape rendering benchmark.
- CSS-only Chromium smoke: Passed at 360, 768, and 1280 px. It checked no horizontal overflow, graph viewport dimensions, 44 px control heights, no control overlap, and visible keyboard focus. Script: `tests/browser/stage07-css-smoke.py`. Screenshots: `evidence/stage07/css-shell-360.png` and `css-shell-1280.png`.

**Important boundary:** the CSS-only browser smoke deliberately removes the application module script. It does not load the controller, Cytoscape, Graph Adapter, or Graph Renderer. It is evidence for the responsive HTML/CSS shell only.

## 5. Dependency verification

Exact direct dependency versions in `package.json` were checked against public package metadata:

| Package | Pinned version | Public metadata |
|---|---:|---|
| `cytoscape` | 3.35.0 | MIT |
| `vite` | 8.4.2 | MIT |
| `vitest` | 5.1.2 | MIT |
| `@playwright/test` | 1.65.2 | Apache-2.0 |

Node.js v22.16.0 satisfies the declared project range and the published Node requirements for Vite 8.4.2 and Vitest 5.1.2. Cytoscape's official style documentation lists `border-style: double`, `unbundled-bezier`, `loop-direction`, and `loop-sweep` as supported features. These are documentation/metadata checks only; they do not prove the installed runtime works.

Public references:

- https://www.npmjs.com/package/cytoscape
- https://www.npmjs.com/package/vite
- https://www.npmjs.com/package/vitest
- https://www.npmjs.com/package/@playwright/test
- https://js.cytoscape.org/

## 6. Initial isolated-container blockers (historical; superseded by owner local run)

| Check | Actual result | Status |
|---|---|---|
| `npm install --no-audit --no-fund --fetch-retries=0 --fetch-timeout=20000` | `EAI_AGAIN` resolving `registry.npmjs.org` | Blocked |
| `npm test` | `vitest: not found` | Blocked |
| `npm run build` | `vite: not found` | Blocked |
| `npm run test:e2e` | resolves Python Playwright CLI 1.57.0; `unknown command 'test'` | Not Executed |
| Actual app navigation in Chromium | local HTTP and `file://` navigation return `ERR_BLOCKED_BY_ADMINISTRATOR` | Blocked |
| Actual Cytoscape rendering | Cytoscape package absent; app runtime cannot start | Not Executed |

The initial failed installation did not create a lockfile in that isolated container. This historical failure was subsequently superseded by the owner-provided Windows run: a real `package-lock.json` is now present in the submitted archive, and `npm ci`, Vitest, Vite build, and Playwright E2E all passed. The old failure logs are retained for provenance only.

## 7. Requirement status

FR-012, FR-013, FR-014, FR-015, and FR-024 have production source and focused adapter/renderer/controller contract tests. Three real Chromium E2E scenarios now prove graph READY and visible Cytoscape canvas for A, B and one-state initial-final. However, exact notation geometry, canvas fill colors, pointer/touch interaction effects and resize remain unasserted. AC-012–015 and AC-024 remain **Pending Visual/Interaction Verification**.

No AC is marked Passed based on the Cytoscape factory test double. No WCAG conformance claim is made. No transitive dependency license/security audit is claimed.

## 8. Remaining visual/interaction acceptance work

The dependency installation, lockfile, native/Vitest suites, production build, and Playwright Chromium E2E have passed in the owner environment. Do not repeat `npm install` unless intentionally changing dependency versions. From the project root, use `npm ci` to reproduce the verified dependency tree.

The remaining work is to capture and inspect actual Cytoscape screenshots for Fixture A, Fixture B, one-state initial-final, unreachable states, grouped labels, opposite directions, and self-loops. Verify exact node geometry, double borders, initial-arrow endpoint, edge labels, drag/anchor following, actual zoom/pan movement, resize, active-state fill, backward/reset, graph error, retry, and stale-render cancellation. Update AC-012–015 and AC-024 only after the complete SRS acceptance wording is evidenced.

## 9. Stage decision

**Stage 07 — Approved with Limitations (user approval recorded 11 Desember 2026).** The owner-provided local environment passed dependency installation, native/Vitest suites, production build, and three Chromium E2E scenarios. The production application initializes Cytoscape and produces a visible graph canvas for the tested fixtures. The current E2E assertions do not establish every visual acceptance detail. AC-012–015 and AC-024 therefore remain Pending Visual/Interaction Verification; the user accepted these as documented limitations. Carry them into Stage 08 QA without marking them Passed. Stage 08 remains Not Started until separately instructed.


## 10. Owner-provided local runtime verification (10 Desember 2026)

The owner ran the following successfully from the project root on Windows 11 using Node.js v22.16.0 and npm 10.9.2:

| Command | Result |
|---|---|
| `npm ci` | 40 packages added; 41 audited; 0 vulnerabilities |
| `npm run test:native` | 155 passed / 0 failed / 0 skipped |
| `npm test` | 11 files passed; 155 tests passed |
| `npm run build` | Vite 8.4.2 build passed; 17 modules transformed |
| `npx playwright install chromium` | Chrome for Testing 159.0.8154.6 installed |
| `npm run test:e2e` | 3 passed in 5.9 seconds |

The Playwright scenarios are E2E-GRAPH-01 (DFA A), E2E-GRAPH-02 (NFA B), and E2E-GRAPH-03 (one-state initial-final). They assert graph READY and visible canvas plus the listed simulation flows. They do not assert exact graph geometry or actual canvas fill changes. See `docs/evidence/stage07/runtime-verification-2026-12-10.md`.


## 11. Independent archive/source audit (10 Desember 2026)

The submitted runtime ZIP passed CRC validation and was extracted with normalized path separators for inspection. Source preservation against the Stage 06 baseline was confirmed: 158 original files, none missing, 155 byte-identical and 3 intentional modifications. The extracted native suite was independently rerun and passed 155/155. Static frontend audit, JavaScript syntax checks, and the core demo also passed. The owner-provided Windows transcript is the evidence for the successful clean install, Vitest, Vite build, Playwright browser installation, and three E2E scenarios; these were not independently rerun in the isolated audit container. See `runtime-archive-audit-2026-12-10.md` and the `audit-*-rerun.log` evidence files.
