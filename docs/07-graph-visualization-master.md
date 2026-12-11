# FSM Simulator — Stage 07 Graph Visualization Master

**v0.7.0 | 11 Desember 2026 | APPROVED WITH LIMITATIONS (user approved)**

## Executive summary

Tahap 07 telah menghasilkan Graph Adapter, Cytoscape Renderer, controller graph-port wiring, native unit/integration tests, Playwright E2E, traceability, audit, handover dan source ZIP. Source Tahap 05/06 dipertahankan; 155 native tests passed. Pada Windows 11 dengan Node.js v22.16.0, `npm ci`, Vitest 155/155, Vite production build, dan Playwright Chromium E2E 3/3 berhasil. E2E membuktikan graph READY dan visible Cytoscape canvas untuk DFA A, NFA B, dan one-state initial-final machine. Pemilik project memberikan persetujuan eksplisit pada 11 Desember 2026; status tahap menjadi **Approved with Limitations**.

Status tahap **Approved with Limitations** berdasarkan persetujuan pengguna pada 11 Desember 2026. Detail geometri notasi, initial arrow endpoint, semua loop/label/kurva, canvas active fill, dan pointer/touch gesture belum diuji secara eksplisit. Karena itu AC-012–015 dan AC-024 tetap **Pending Visual/Interaction Verification** dan tidak boleh dilaporkan Passed. Kesenjangan ini diterima sebagai limitation dan dibawa ke backlog QA Tahap 08. Tahap 08 belum dimulai; tidak ada deployment.

## Baseline dan requirement

SRS v1.1 Approved; requirement IDs dan priority tidak berubah. Fokus tahap: FR-012 (state/final), FR-013 (initial arrow), FR-014 (directed transitions/labels), FR-015 (direct interaction), FR-024 (active highlighting). AC-012–015 dan AC-024 tetap Pending Visual/Interaction Verification pada level requirement. Persetujuan Tahap 07 tidak mengubah status acceptance criteria tersebut. FR-033 deferred; FR-034 Won't untuk rilis awal.

## Source recovery gaps

`03-Technology-Stack-and-ADR.md` dan `03-Testing-Security-and-Performance-Architecture.md` tidak ditemukan pada ZIP Stage 06 maupun daftar Project files saat audit. Dokumen Stage 03 lain yang tersedia, Stage 04 design, Stage 05/06 handover dan prompt Stage 07 digunakan; dua dokumen tersebut tidak diklaim telah dibaca.

## Source package

- Base: `fsm-simulator-stage-06 (1).zip`.
- 158 original files; 155 byte-identical; 3 intentional modifications (`README.md`, `package.json`, `src/main.js`); no missing original files.
- New production files: `src/graph/adapter.js`, `src/graph/renderer.js`.
- New tests: `tests/unit/adapter.test.js`, `tests/unit/renderer.test.js`, `tests/integration/graph-integration.test.js`, `tests/e2e/graph.spec.js`.
- New config: `playwright.config.js`.

## Technical architecture

Core FSM Engine remains authoritative. Adapter projects immutable validated MachineModel to GraphData; renderer maps GraphData to Cytoscape; controller sends exact immutable simulation snapshots to renderer. User labels never become IDs/selectors. Initial anchor is visual-only. Transition grouping is lossless by ordered pair and alphabet order. Renderer has generated IDs, revision checks, async layout cancellation, resize/destroy lifecycle, and no simulation logic.

## Main implementation contracts

```js
buildGraphData(model, modelRevision)
createGraphRenderer({container, cytoscapeFactory, ResizeObserverImpl?})
  .renderGraph(data, epoch, {onError})
  .updateActiveStates(snapshotOrNull, modelRevision)
  .clear()
  .resize()
  .fit()
  .zoom(direction)
  .destroy()
```

The renderer is real Cytoscape.js code in production wiring. Unit tests inject a fake factory only to verify the adapter/render contract without the package installed.

## Dependency baseline

| Package | Exact version | Metadata license |
|---|---:|---|
| Cytoscape.js | 3.35.0 | MIT |
| Vite | 8.4.2 | MIT |
| Vitest | 5.1.2 | MIT |
| Playwright Test | 1.65.2 | Apache-2.0 |

Node v22.16.0, npm 10.9.2. `package-lock.json` lockfileVersion 3 is included and root metadata matches the exact direct versions. Owner-provided `npm ci` passed (40 packages added, 41 audited, 0 vulnerabilities). This is not a complete transitive license audit.

## Test status

| Suite | Actual |
|---|---:|
| Existing Stage 05/06 native regression | 129 Passed |
| Adapter unit | 11 Passed |
| Renderer contract unit (factory test double) | 9 Passed |
| Graph integration (graph-port harness) | 6 Passed |
| **Total native** | **155 Passed, 0 Failed** |

JS syntax and Stage 06 static audit passed. Owner-provided local runtime: Vitest 11 files/155 tests passed; Vite production build passed; Playwright Chromium E2E 3/3 passed. The E2E confirms graph READY and a visible Cytoscape canvas for DFA A, NFA B and one-state initial-final fixture. Static audit does not prove browser behavior or WCAG conformance; detailed graph geometry and gestures remain pending.

## Completion & hardening update (10 Desember 2026)

Native suite diperluas dengan ADAPTER-11 (batas 100 state/62 simbol/10.000 transition triples) dan RENDERER-07–09 (unsafe ID, zero-size viewport, cancellation render stale). `node --check`, static audit, demo, dan CSS-only Chromium smoke pada 360/768/1280 px berhasil. CSS smoke tidak memuat JavaScript aplikasi atau Cytoscape. Detail dan bukti ada di `07-completion-hardening.md` dan `docs/evidence/stage07/`.

## Accepted limitations and QA carry-over

- AC-012: verify all Q exactly once and final double-circle geometry in rendered graph.
- AC-013: visually verify initial arrow endpoint targets exactly q₀.
- AC-014: inspect every A/B transition, labels, loops, directions, grouped labels and absence of fictitious edges.
- AC-015: assert an actual viewport change from zoom/pan/drag; current E2E only invokes zoom/fit controls.
- AC-024: verify actual Cytoscape node fill changes for active/inactive states, including NFA B after `a` and empty active set after `b` from start.
- Touch gestures, resize behavior, dense graph readability, screen reader and cross-browser behavior remain unverified.

## Requirement coverage

FR-012–015/024 have source implementation and focused contract tests, but their remaining visual/browser acceptance evidence is Pending Visual/Interaction Verification. No AC has been marked Passed from fake renderer tests. These open items are accepted limitations under the Stage 07 user approval and are carried into Stage 08 QA; they remain open at requirement level until evidence is produced. FR-030/031 regression behavior remains covered by existing controller tests and new graph integration tests.

## Source ZIP validation

The owner-uploaded `fsm-simulator-stage-07-runtime-audited2.zip` passed ZIP CRC validation during this update. It contains source, tests, documentation, `package-lock.json`, and also `node_modules/` and `dist/` generated artifacts. Keep these generated artifacts out of clean GitHub source commits; they can be recreated using `npm ci` and `npm run build`. Historical clean-source archive validation and Stage 06 source-preservation counts remain documented in the archive audit evidence.

## Stage status and next gate

**Stage 07 — Approved with Limitations (user approved 11 Desember 2026).** Dependency installation, lockfile, native/Vitest suites, Vite build and 3 Chromium E2E tests are complete. The user's approval accepts the Stage 07 deliverables with the limitations recorded in this document; no second Stage 07 approval is required.

AC-012–015 and AC-024 remain Pending Visual/Interaction Verification. Capture/review actual Cytoscape screenshots and verify state/final geometry, initial arrow, all A/B transition notation, canvas active highlighting and direct pan/zoom/drag effect as QA carry-over. Do not mark these ACs Passed until evidence supports their full acceptance wording. Stage 08 remains Not Started until separately instructed; no deployment has occurred.

## Document index

- `07-graph-implementation.md` — architecture and source contracts.
- `07-graph-test-report-and-audit.md` — actual test evidence and limitations.
- `07-completion-hardening.md` — boundary hardening, initial container blockers (historical), and successful owner-local runtime update.
- `07-requirements-to-implementation-traceability.md` — FR/AC/TC status.
- `07-project-handover.md` — usage, source preservation and Stage 08 handover.
- `07-user-approval-record.md` — explicit user approval, scope, and accepted limitations.
- `tests/browser/stage07-css-smoke.py` — CSS-only Chromium shell smoke (not app runtime).
- `docs/evidence/stage07/` — command logs, CSS-only screenshots, owner-local runtime evidence, archive audit, and `visual-acceptance-capture-guide.md`.


## Runtime evidence update (10 Desember 2026)

See `docs/evidence/stage07/runtime-verification-2026-12-10.md` for exact commands and results, and `docs/evidence/stage07/runtime-archive-audit-2026-12-10.md` for lockfile and source preservation checks. Historical blocked install/build/E2E logs are retained for provenance; they are not the latest runtime status.
