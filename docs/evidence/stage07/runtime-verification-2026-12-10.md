# Stage 07 — Local Runtime Verification Evidence

FSM Simulator v0.7.0 | 10 December 2026

## Environment

- OS reported by NVM diagnostics: Windows 11 26H2.
- Shell: Windows PowerShell.
- Node.js: `v22.16.0`.
- npm: `10.9.2`.
- Project engine range: `>=22.12 <23` — satisfied.
- Browser runner: Playwright Test `1.65.2`.
- Browser installed by `npx playwright install chromium`: Chrome for Testing `159.0.8154.6`.
- The active `node.exe` resolved from the standalone Node installation under `C:\Program Files\nodejs`; NVM's shim/default selection remains unconfigured (`nvm default` reported `vnone`). This did not prevent the project commands from running on the required Node version.

## Commands and observed results

| Command | Observed result | Status |
|---|---|---|
| `npm ci` | Added 40 packages; audited 41 packages; found 0 vulnerabilities | Passed |
| `npm run test:native` | 155 tests, 155 passed, 0 failed, 0 skipped | Passed |
| `npm test` | Vitest: 11 test files passed; 155 tests passed | Passed |
| `npm run build` | Vite 8.4.2 transformed 17 modules; build completed in 217 ms | Passed |
| `npx playwright install chromium` | Chrome for Testing 159.0.8154.6 and required Playwright browser support downloaded | Passed |
| `npm run test:e2e` | 3 Playwright tests passed in 5.9 seconds | Passed |

### Production build output

- `dist/index.html`: 5.56 kB (2.18 kB gzip)
- `dist/assets/index-BDrLLmoJ.css`: 7.56 kB (2.28 kB gzip)
- `dist/assets/index-g39oQN4Z.js`: 472.33 kB (150.47 kB gzip)

### Playwright E2E scenarios

1. `E2E-GRAPH-01` — DFA A: application reports graph `READY`, a visible Cytoscape canvas is present, Start/Forward/Backward/Reset synchronize the active-state text and final status, and Zoom In/Zoom Out/Fit controls can be invoked.
2. `E2E-GRAPH-02` — NFA B: both active branches are represented in the active-state text, accepted path is accepted, empty active set remains `RUNNING` until the input is consumed, then becomes `REJECTED`; graph remains `READY`.
3. `E2E-GRAPH-03` — one-state initial-final machine: graph `READY`, visible canvas, textual alternative contains `Q = {q0}`, and empty input is accepted.

`test-results/.last-run.json` in the submitted archive reports `status: passed` and an empty `failedTests` array.

## Interpretation and limitations

This is evidence that dependency installation, lockfile-based clean installation, the native regression suite, Vitest, Vite production bundling, Playwright Test, Chromium startup, Cytoscape application initialization, graph READY state, and a visible Cytoscape canvas worked on the submitted local environment.

The three E2E scenarios do **not** directly assert every visual acceptance detail. In particular, they do not inspect rendered pixel geometry for:
- every state appearing exactly once and final-state double rings;
- exact initial-arrow endpoint;
- all transition arrow directions and labels, self-loop geometry, opposite-direction curves, and grouped labels;
- actual canvas node fill changes for active/inactive states;
- pointer drag/pan behavior, touch gestures, resize behavior, or dense-graph overlap.

E2E-01 invokes the zoom and fit controls but does not assert the resulting viewport transform. Active-state assertions inspect the textual active-state display, not the canvas fill color. Therefore AC-012, AC-013, AC-014, AC-015, and AC-024 remain **Pending Visual/Interaction Verification**. Do not mark these acceptance criteria Passed solely from the current three E2E tests.

`npm ci` reported zero vulnerabilities for the installed dependency set at the time of the run. This is not a substitute for a separately archived full dependency/license audit or ongoing vulnerability monitoring.

## Source of evidence

The command outputs were supplied by the project owner in the PowerShell execution transcript on 10 December 2026. The submitted archive independently contains the matching `package-lock.json`, pinned package manifest, Playwright configuration, three E2E tests, and `test-results/.last-run.json` success marker. The raw full console transcript remains in the conversation attachment; this file is a concise audit record, not a replacement for that transcript.
