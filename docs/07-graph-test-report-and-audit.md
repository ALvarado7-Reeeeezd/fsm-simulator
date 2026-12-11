# 07 — Graph Test Report & Audit

FSM Simulator | v0.7.0 | 11 Desember 2026 | **APPROVED WITH LIMITATIONS**

## 1. Environment

| Item | Actual |
|---|---|
| OS/runtime | Windows 11 26H2, PowerShell (owner-provided local run) |
| Node.js | v22.16.0 (satisfies `>=22.12 <23`) |
| npm | 10.9.2 |
| Cytoscape package | 3.35.0; installed by successful `npm ci` |
| Vite | 8.4.2; installed and production build passed |
| Vitest | 5.1.2; installed and 155 tests passed |
| Playwright Test | 1.65.2; installed and 3 Chromium E2E passed |
| package-lock.json | present; lockfileVersion 3 |
| node_modules | included in the owner-uploaded `runtime-audited2` archive as a generated/install artifact; exclude from clean GitHub source commits |
| Browser | Chrome for Testing 159.0.8154.6 (Playwright Chromium) |

Logs berada di `docs/evidence/stage07/`.

## 2. Source preservation audit

Perbandingan langsung dengan `fsm-simulator-stage-06 (1).zip`:

- 158 file asli ditemukan di arsip Stage 06.
- 155/158 file byte-identical setelah implementasi Stage 07.
- Tiga file berubah secara disengaja: `README.md` (panduan Stage 07), `package.json` (versi v0.7.0, exact dependency versions, script E2E), dan `src/main.js` (wiring real graph port).
- Tidak ada file Stage 06 yang hilang.
- Enam modul `src/core/*` tidak diubah.
- Seluruh test Stage 05/06 yang sudah ada tidak diubah.
- `src/app/controller.js`, `src/app/selectors.js`, `src/ui/view.js`, `src/ui/styles.css`, HTML, dan desain Tahap 04 tetap byte-identical terhadap ZIP Tahap 06.

Manifest dan source ZIP asli dipertahankan; tidak mengubah grammar, algoritma, public core contract, atau requirement baseline.

## 3. Source recovery gaps

Dua dokumen yang diminta dalam pre-flight (`03-Technology-Stack-and-ADR.md` dan `03-Testing-Security-and-Performance-Architecture.md`) tidak ditemukan dalam ZIP Tahap 06 maupun daftar file Project yang tersedia. Audit memakai dokumen Stage 03 lain yang tersedia, UI/UX Stage 04, handover Stage 05/06, dan instruksi Tahap 07. Dokumen yang tidak tersedia tidak diklaim telah dibaca.

## 4. Actual command results

| Command | Actual result | Status |
|---|---|---|
| `node --version` | v22.16.0 | Executed |
| `npm --version` | 10.9.2 | Executed |
| `npm run test:native` | 155 passed / 0 failed / 0 skipped | **Passed** |
| `node --check` untuk JS di `src` dan `tests` | exit 0 | **Passed** |
| `python3 tests/audit/stage06-static.py` | 35 unique IDs, bindings/resources/button semantics/import DAG/core isolation/prohibited sinks; 12 modules; static contrast checks pass | **Passed (static only)** |
| `npm ci` | 40 packages added; 41 audited; 0 vulnerabilities | **Passed** |
| `npm run test:native` | 155 passed / 0 failed / 0 skipped | **Passed** |
| `npm test` | 11 test files passed; 155 tests passed | **Passed** |
| `npm run build` | Vite 8.4.2; 17 modules transformed; production build completed | **Passed** |
| `npx playwright install chromium` | Chrome for Testing 159.0.8154.6 downloaded | **Passed** |
| `npm run test:e2e` | 3 Chromium E2E tests passed in 5.9 seconds | **Passed** |
| Graph READY and visible canvas | asserted for DFA A, NFA B, and one-state initial-final fixture | **Passed for these scenarios** |
| Detailed geometry / canvas highlight / pointer gesture audit | not asserted by the three current E2E tests | **Pending** |

The native test runner is not a substitute for Vitest; the test double is not proof of actual Cytoscape rendering.

## 5. Test case details

### Existing regression suite — 129 passed

Stage 05 core, Stage 06 selector/controller, mathematical oracle, parser, validator, tokenizer, and simulation tests rerun unchanged. No regression failure observed.

### Adapter unit — 11 passed

| Test | Coverage |
|---|---|
| ADAPTER-01 | Fixture A: Q, anchor, arrow, four triples, self-loops |
| ADAPTER-02 | Fixture B: NFA branch preservation |
| ADAPTER-03 | Grouped labels in alphabet order |
| ADAPTER-04 | Opposite directions remain separate |
| ADAPTER-05 | Unreachable state remains |
| ADAPTER-06 | Initial + final same state |
| ADAPTER-07 | Expanded visual triples equal model triples |
| ADAPTER-08 | Invalid revision/model rejected |
| ADAPTER-09 | `__proto__` and `constructor` are labels, not renderer IDs |
| ADAPTER-10 | Immutable detached result and no model mutation
| ADAPTER-11 | Maximum approved boundary: 100 states, 62 symbols, 10,000 transition triples |

### Renderer unit — 9 passed with factory test double

| Test | Coverage |
|---|---|
| RENDERER-01 | Cytoscape element projection, double-border style, loops and reverse-edge style |
| RENDERER-02 | Exact active states, empty set, null clear, revision mismatch |
| RENDERER-03 | Invisible anchor follows initial node position |
| RENDERER-04 | Fit, resize, zoom contract |
| RENDERER-05 | Pending layout cancellation and clear |
| RENDERER-06 | Destroy lifecycle is terminal
| RENDERER-07 | Unsafe generated IDs rejected before factory call
| RENDERER-08 | Zero-sized viewport cannot become ready
| RENDERER-09 | New render cancels previous pending layout |

These tests validate renderer contract and orchestration only. They do not render pixels, verify Cytoscape API compatibility, or establish arrow/loop geometry.

### Graph integration — 6 passed with graph-port harness

| Test | Coverage |
|---|---|
| GRAPH-IT-01 | Validated NFA B becomes graph READY; GraphData revision |
| GRAPH-IT-02 | Start, NFA Forward, Backward, Run All use exact snapshots |
| GRAPH-IT-03 | Empty active set clears highlight but stays RUNNING until input end |
| GRAPH-IT-04 | String edit preserves graph and clears snapshot |
| GRAPH-IT-05 | Definition edit clears graph and increments revision |
| GRAPH-IT-06 | Graph error is separate from mathematical result; retry restores readiness |

The integration harness uses the real Core FSM Engine and Graph Adapter but a graph-port test harness. It is not a real browser renderer test.

### Playwright scenarios executed — 3 passed

`tests/e2e/graph.spec.js` includes:

- E2E-GRAPH-01: DFA A rendering, Start/Forward/Backward/Reset, zoom and fit.
- E2E-GRAPH-02: NFA B branches, ACCEPTED and empty active set behavior.
- E2E-GRAPH-03: one-state initial-final machine and empty word.

All three scenarios passed on Playwright Chromium. The tests verify graph READY state and visible Cytoscape canvas, simulation synchronization and control invocation. They do not inspect all node/edge geometry, canvas fill colors, pointer pan/drag, or touch behavior.

## 6. Static security/accessibility audit

Actual static audit results:

- 35 unique HTML IDs; references, resource paths, native button types and view binding IDs pass.
- Production initial simulation buttons retain disabled semantics.
- Import DAG and core isolation scan pass for 12 modules.
- Prohibited unsafe sinks scan passes.
- Twelve static contrast pairs pass the thresholds recorded by the Stage 04 audit script. Lowest listed text contrast is 6.15:1; lowest listed non-text/control contrast is 4.76:1.
- Responsive breakpoint and reduced-motion declarations exist.

Not verified: actual computed browser styles, rendered graph geometry, keyboard traversal in a browser, screen reader output, canvas accessibility, touch gesture behavior, DOM XSS browser behavior, and WCAG conformance. Static contrast is not a WCAG audit.

## 7. Bug and limitation register

| ID | Severity | Finding | Status |
|---|---|---|---|
| BLK-07-001 | High | npm registry previously returned `EAI_AGAIN` in the analysis container | Closed for owner environment; local `npm ci` passed |
| BLK-07-002 | High | Cytoscape runtime/rendering | Partially verified: app graph READY and visible canvas in 3 Chromium scenarios; detailed geometry pending |
| BLK-07-003 | High | Vite production build | Closed: build passed on owner environment |
| BLK-07-004 | High | Vitest suite | Closed: 155/155 passed on owner environment |
| BLK-07-005 | High | Playwright Test runner | Closed: 3/3 Chromium E2E passed on owner environment |
| BLK-07-006 | High | Browser visual/geometry/gesture/screenshot acceptance | Open: detailed acceptance assertions and screenshot review pending |
| LIM-07-001 | Medium | Long state labels are abbreviated in canvas; full labels remain in text alternative | Implemented by design; visual review pending |
| LIM-07-002 | Medium | Dense graph readability and 100-state layout not benchmarked | Stage 08 / pending |
| LIM-07-003 | Medium | Dependency license and transitive dependency audit not executed | Open |

No production math/core bug was observed in the executed native suite. This is not proof of absence of bugs.

## 8. Requirement audit

FR-012, FR-013, FR-014, FR-015 and FR-024 have source implementation, focused contract tests, and limited real-browser E2E evidence. The E2E confirms a visible Cytoscape canvas and simulation flows but not the complete visual acceptance wording. Keep AC-012–015 and AC-024 Pending Visual/Interaction Verification until the exact geometry, canvas highlighting and direct interaction effects are inspected.

FR-033 remains deferred and FR-034 remains Won't for initial release. No new CR or baseline ID changes.

**Stage-level decision:** the project owner explicitly approved Stage 07 with limitations on 11 Desember 2026 (“Gua Approve dah”). This approval accepts the stage deliverables with the open visual/interaction limitations recorded above. It does not mark AC-012–015 or AC-024 Passed; those criteria remain Pending Visual/Interaction Verification and are carried forward to Stage 08 QA. See `07-user-approval-record.md`.

## 9. ZIP validation

The owner-uploaded `fsm-simulator-stage-07-runtime-audited2.zip` passed ZIP CRC validation during this update. It contains the real `package-lock.json`, project source/tests/docs, and generated `node_modules/` and `dist/` directories. These generated artifacts are retained in the provided archive but should be excluded from clean GitHub source commits. Independent source-preservation comparison against Stage 06 found 0 missing originals, 155 byte-identical files, and 3 intentional modifications; historical counts are documented in `docs/evidence/stage07/runtime-archive-audit-2026-12-10.md`.

## 10. Initial container completion & hardening rerun (historical, 10 Desember 2026)

The native suite was rerun after adding ADAPTER-11 and RENDERER-07–09: 155 Passed / 0 Failed / 0 Skipped. JavaScript syntax checks, static audit, demo, and core benchmark executed. A CSS-only Chromium smoke passed at 360, 768, and 1280 px, checking responsive shell geometry, no horizontal overflow, control dimensions/non-overlap, and visible focus. Screenshots are `evidence/stage07/css-shell-360.png` and `css-shell-1280.png`. This test removes the application module script and does not load Cytoscape.

The initial analysis-container attempt reproduced the npm registry blocker (`EAI_AGAIN`) and browser navigation policy. This historical environment limitation was superseded by the owner's Windows environment, where dependencies installed and the real Playwright application tests passed. Full latest evidence: `docs/evidence/stage07/runtime-verification-2026-12-10.md`.

## 11. Overall status and user approval

**Stage 07 — Approved with Limitations (user approval recorded 11 Desember 2026).** The dependency installation, lockfile-based `npm ci`, 155 native tests, 155 Vitest tests, Vite production build, and 3 Playwright Chromium E2E scenarios passed in the owner-provided Windows environment. The E2E run demonstrates that the production app initializes Cytoscape, reports graph READY, and mounts a visible canvas for DFA A, NFA B, and a one-state initial-final machine.

Detailed notation geometry, actual canvas active-color changes, direct pointer pan/drag, touch, and resize behavior are not yet asserted or visually reviewed. The user approved Stage 07 while accepting these documented limitations. AC-012–015 and AC-024 therefore remain Pending Visual/Interaction Verification; they are not Passed and must be tracked as QA carry-over in Stage 08. Stage 08 remains Not Started until separately instructed. See `docs/07-user-approval-record.md` and `docs/evidence/stage07/runtime-verification-2026-12-10.md`.


## 12. Runtime evidence update (10 Desember 2026)

The earlier blocked rows in sections 1 and 4 record the initial container attempt. They are superseded for the project owner's Windows environment by the successful local run recorded in `docs/evidence/stage07/runtime-verification-2026-12-10.md`. The prior failure logs are retained as historical evidence, not current status. The three E2E scenarios are real Playwright Test runs; they do not yet constitute the full visual acceptance audit.


## 13. Independent archive audit (10 Desember 2026)

The uploaded runtime-verified ZIP was independently inspected after extraction:

- ZIP CRC check: passed.
- `package-lock.json`: present; lockfileVersion 3; root metadata agrees with `package.json`; direct versions match.
- Stage 06 source preservation: 158 baseline files, 0 missing, 155 byte-identical, 3 intentional modifications (`README.md`, `package.json`, `src/main.js`).
- New Stage 07 additions in the submitted archive: 35.
- In that earlier normalized archive, `node_modules/`, `dist/`, and `.git/` were absent.
- `test-results/.last-run.json`: `status=passed`, no failed tests.
- Native suite independently rerun on the extracted archive: 155 passed / 0 failed / 0 skipped.
- Static frontend audit independently rerun: 35 unique IDs, 12-module import/core isolation checks, unsafe-sink scan and static contrast thresholds passed.
- JavaScript syntax check over `src/` and `tests/`: passed.
- Core demo rerun: DFA `01` accepted; NFA `ab` accepted; NFA `ba` rejected after full input.

**Archive clarification:** the current owner-uploaded `fsm-simulator-stage-07-runtime-audited2.zip` is a later archive and includes `node_modules/` and `dist/`. The absence statement above applies only to the earlier normalized archive audited on 10 Desember 2026. The owner-provided transcript remains the evidence for `npm ci`, Vitest, Vite build, Playwright Chromium E2E and browser installation; those commands were not independently rerun in this isolated audit container. Full records are in `docs/evidence/stage07/`.
