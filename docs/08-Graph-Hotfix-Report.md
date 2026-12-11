# Stage 08 — Graph hotfix (candidate, pending full runtime verification)

Baseline: fsm-simulator-stage-07-runtime-audited.zip, package v0.7.0. No SRS/ADR or core changes. User supplied screenshots and console output 10 December 2026. This patch is not a Stage 07 approval or release.

## Root cause and corrective action

- Canvas offset: `.canvas` sets `text-align:center` and Cytoscape's absolute canvas layers have no explicit horizontal inset. The alignment is inherited; the reported 360 px layer was offset 180 px. User's temporary `left:0` override removed clipping, removing override reproduced clipping, and changing internal wrapper alignment to left independently restored it. Original CSS also reproduced the offset in an isolated Chromium DOM experiment. `src/ui/styles.css`: scope `text-align:left` to `#graph-mount` and set canvas left/top 0, right/bottom auto. Keep the placeholder centered and preserve native pan/zoom.
- Invalid boolean selectors: user browser console reports `[final = true]` (two rules) and `[loop = true]` invalid. `src/graph/renderer.js`: use `[?final]`, `[?loop]`; no graph data or engine changes. Remove custom `wheelSensitivity` to use Cytoscape default. No change to Fit algorithm: CSS fix addresses misplaced canvas layers.
- Favicon 404 is unrelated and not changed in this patch.
- The earlier defect ID descriptions changed during diagnosis; retain these as findings under graph visual acceptance rather than silently rewriting earlier logs. AC-012–015 and AC-024 remain pending complete visual verification; no baseline status changed.

## Files
- `src/ui/styles.css`, `src/graph/renderer.js`: production fixes.
- `tests/unit/renderer.test.js`: corrected selector contract and loop/default wheel tests (mock only).
- `tests/e2e/graph.spec.js`: preserve 3 previous E2E tests; add 4 actual app canvas alignment tests across viewports, warning checks, and 1 real renderer style/Fit bounds test.
- `tests/fixtures/graph-runtime-check.js`: browser-only fixture, injects actual Cytoscape, no production global hook. Tests final/nonfinal borders, highlight/empty set, self loops and Fit geometry after pan. E2E not executed here.
- `tests/browser/stage08-canvas-offset.py`: isolated CSS regression experiment, use original ZIP as input. Requires Python Playwright and Chromium. No application/Cytoscape loaded in this experiment.
- `docs/evidence/stage08/`: actual test command outputs.

## Execution
Node 22.16.0: `npm run test:native`: 155 passed, 0 failed. Includes fake renderer contract tests, not actual visual renderer. `node --check` on new JS files passed. Isolated Chromium experiment: 4 viewport widths (360, 427, 768, 1280), DPR 1/2; all 8 reproduced half-width original offset and all 8 had zero patched offset. Isolated CSS only. `npm test`, `npm run build`, `npm run test:e2e`: blocked, local npm dependencies absent; globally available playwright CLI does not support test. No independent full application pass claimed. Runtime fixture and E2E tests not verified in this environment.

## Apply and validate on Windows
Stop Vite (Ctrl+C). Back up project. Extract overlay ZIP into root with package.json, replace files when prompted. No dependency changes. `npm run test:native`, `npm test`, `npm run build`, `npm run test:e2e` (install existing dependencies with `npm ci` if needed, browser with `npx playwright install chromium` if needed). `npm run dev`; hard refresh with Ctrl+F5 (temporary console overrides must be absent). Recreate DFA A, NFA B, single initial-final; Fit, zoom, pan, drag; after ab first a both active, after ba first b none and RUNNING; confirm final rings, arrows, all nodes, labels, mobile/desktop and console. Capture fresh screenshots. Pan/zoom may intentionally move graph out of view; Fit must recover. Do not mark QA passed without actual evidence. If any test fails, retain logs and do not release.
