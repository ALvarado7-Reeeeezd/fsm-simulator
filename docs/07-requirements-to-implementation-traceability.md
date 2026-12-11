# 07 — Requirements to Implementation Traceability

FSM Simulator | v0.7.0 | 11 Desember 2026

**Stage 07 status: APPROVED WITH LIMITATIONS** — explicit user approval recorded 11 Desember 2026. See `07-user-approval-record.md`.

Status terms: **Implemented** = source exists; **Partially Implemented** = source exists but a required behavior/visual is incomplete or not proven; **Pending Verification** = acceptance evidence for that requirement is not yet complete; **Blocked** = execution prevented by environment; **Not Applicable to Stage 07** = outside this stage.

**Important distinction:** Stage-level approval is separate from requirement-level verification. The user accepted Stage 07 with the documented limitations; this does not mark AC-012–015 or AC-024 as Passed. Keep their rows Pending Visual/Interaction Verification until the full acceptance evidence exists. Carry these open items into Stage 08 QA.

| Requirement ID | Source File | Implementation | Test ID | Test Result | Evidence | Remaining Work |
|---|---|---|---|---|---|---|
| FR-012 | `src/graph/adapter.js`, `src/graph/renderer.js` | State nodes, final double border, all Q including unreachable | ADAPTER-01/05/06/11; RENDERER-01/07/08; E2E-GRAPH-01/03 | Adapter/contract Passed; E2E confirms READY + visible canvas; exact Q count/double-ring visual Pending | `native-tests.log`; `runtime-verification-2026-12-10.md` | Inspect screenshot/geometry: every Q exactly once and F double rings |
| FR-013 | `src/graph/adapter.js`, `src/graph/renderer.js` | `aux0` + `aux-edge` to q₀; anchor follows q₀ drag | ADAPTER-06/11; RENDERER-03; E2E-GRAPH-03 | Mapping/contract Passed; E2E one-state graph canvas READY; arrow endpoint/anchor visual Pending | `native-tests.log`; `runtime-verification-2026-12-10.md` | Inspect arrow endpoint and anchor-following after q₀ drag |
| FR-014 | `src/graph/adapter.js`, `src/graph/renderer.js` | Directed transition edges, grouped labels, self-loops, opposite directions | ADAPTER-01–04/07/11; RENDERER-01; E2E-GRAPH-01/02 | Adapter invariant Passed; E2E confirms A/B canvas READY; exact arrow/label/loop/curve visuals Pending | `native-tests.log`; `runtime-verification-2026-12-10.md` | Inspect every A/B edge, symbol label, loop, reverse direction and overlap |
| FR-015 | `src/graph/renderer.js`, `src/main.js`, existing `index.html` | Pan/zoom/drag/Fit and native zoom controls wired | RENDERER-04; E2E-GRAPH-01 | E2E invokes Zoom In/Out/Fit in real Chromium; viewport movement and pointer/touch gestures not asserted | `native-tests.log`; `runtime-verification-2026-12-10.md` | Assert actual viewport change from zoom or pan/drag; review touch and keyboard |
| FR-024 | `src/graph/renderer.js`, existing `src/app/controller.js` | Snapshot-driven active class, empty/null clear, revision guard | RENDERER-02; GRAPH-IT-02/03/04; E2E-GRAPH-01/02 | E2E verifies textual active sets and DFA/NFA results; actual canvas fill color remains Pending | `native-tests.log`; `runtime-verification-2026-12-10.md` | Verify rendered node colors for B after `a`, empty set after `b`, and reset color |
| FR-030 | Existing `src/app/controller.js` | Model/type edit invalidation preserved | Existing APP-05/07/16; GRAPH-IT-05 | Passed in native suite | `native-tests.log` | Browser regression |
| FR-031 | Existing controller/selectors + renderer port | Graph status, retry, stale callback guard | APP-12/13/19/20/23/24; GRAPH-IT-06; RENDERER-09 | Passed with native port test doubles | `native-tests.log` | Actual Cytoscape async failure/retry browser test |
| NFR-007 | Existing UI + graph toolbar | Native buttons and accessible names; focus tokens preserved | Static audit; CSS-SMOKE-360/768/1280 | Static checks and CSS-only visible focus Passed; app JS keyboard/touch Pending | `static-audit.log`; `css-smoke.log` | Browser keyboard/focus and touch audit with production JS/renderer |
| NFR-008 | Existing view textual equivalent + active text | Text alternative and non-color active-state information | Static audit; GRAPH-IT-02/03 | Source/static + native contract Passed | `static-audit.log`; `native-tests.log` | Screen reader and canvas accessibility review |
| NFR-009 | `main.js`, `package.json`, `vite.config.js` | Browser app and Vite configuration retained | Vite build; E2E-GRAPH-01/02/03 | Chromium runtime/build passed; Firefox/Edge and clean-browser compatibility remain outside this Stage 07 run | `runtime-verification-2026-12-10.md` | Cross-browser compatibility audit in QA; do not claim all browser targets from Chromium only |
| NFR-011 | Adapter/renderer generated IDs and text-only labels | No user label in selector; no unsafe HTML/eval | ADAPTER-09; RENDERER-07; static audit | Native/static Passed; browser XSS Pending | `native-tests.log`; `static-audit.log` | Browser DOM/security test and dependency audit |

## Coverage summary

- Source implementation exists for all five graph-focus FRs.
- Adapter mapping invariant is verified by 11 native tests, including the maximum approved resource boundary.
- Renderer contract is verified by 9 native tests using a factory test double.
- Controller/adapter integration is verified by 6 native graph integration tests using a graph-port harness.
- 3 Playwright Chromium E2E scenarios executed and passed. They verify graph READY/visible canvas for A, B and one-state initial-final, plus DFA/NFA simulation flows. They do not inspect all rendered graph geometry or actual canvas active colors.
- AC-012–015 and AC-024 remain **Pending Visual/Interaction Verification**, not Passed. The E2E evidence is real-browser evidence but does not cover the full acceptance wording. These are accepted limitations under the Stage 07 user approval and remain open QA carry-over items.
- No requirement ID, priority, baseline acceptance criterion, or SRS version was changed.
- FR-033 is deferred; FR-034 remains Won't for initial release.


Completion hardening details: `07-completion-hardening.md`. The app now has actual Chromium E2E evidence, but AC-012–015 and AC-024 remain Pending Visual/Interaction Verification until exact geometry, rendered highlights, and viewport interaction effects are reviewed.


Runtime verification evidence: `docs/evidence/stage07/runtime-verification-2026-12-10.md`. Lockfile/source archive audit: `docs/evidence/stage07/runtime-archive-audit-2026-12-10.md`.


## Stage approval record

Stage 07 was explicitly approved by the project owner on 11 Desember 2026 with the status **Approved with Limitations**. The approval accepts the stage deliverables and the limitations documented in this matrix; it does not waive the need to verify the pending acceptance criteria or permit them to be marked Passed without evidence. Stage 08 QA remains Not Started until separately instructed.

Approval source and scope: `docs/07-user-approval-record.md`.
