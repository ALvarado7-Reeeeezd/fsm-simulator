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
