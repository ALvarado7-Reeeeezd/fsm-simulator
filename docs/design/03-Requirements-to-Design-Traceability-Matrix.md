# Requirements to Design Traceability Matrix

**FSM Simulator | v1.1 | Approved (with limitations) | 9 Desember 2026**

Baseline: SRS v1.1 — Approved; Reference Analysis v1.1 — Approved (with limitations). Keputusan desain Tahap 03 Approved (9 Desember 2026); verifikasi teknis tetap terbatas; tidak ada implementasi atau hasil uji aplikasi.

## Z. Full traceability
All rows preserve IDs and priority from baseline RTM; status Design Specified is specification coverage only, not implementation or pass. All SR-001–020 preserve path through RTM. TC plans refer to original acceptance criteria plus technical subcases in test architecture. No hidden dependency on FR-032/033; FR-034 remains Won’t. 
| Requirement | Priority | Design component | Module (src relative unless config/docs) | Algorithm/contract | ADR | AC | Planned test | Design coverage | Residual risk |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| FR-001 | Must | Editor | ui/view.js | EDIT_DEFINITION | ADR-002, ADR-005 | AC-001 | TC-001 (Planned) | Design Specified | UI binding |
| FR-002 | Must | Model | core/validator.js; core/model.js | validateMachine | ADR-008, ADR-009 | AC-002 | TC-002 (Planned) | Design Specified | model alias |
| FR-003 | Must | Type | core/validator.js | validateMachine DFA | ADR-007, ADR-009 | AC-003 | TC-003 (Planned) | Design Specified | intent |
| FR-004 | Must | Type | core/validator.js | validateMachine NFA | ADR-007, ADR-009 | AC-004 | TC-004 (Planned) | Design Specified | intent |
| FR-005 | Must | Grammar | core/parser.js | parseDefinition | ADR-005, ADR-010 | AC-005 | TC-005 (Planned) | Design Specified | syntax |
| FR-006 | Must | Model invariants | core/validator.js | validateMachine | ADR-005, ADR-008 | AC-006 | TC-006 (Planned) | Design Specified | edge cases |
| FR-007 | Must | Model invariants | core/validator.js | validateMachine | ADR-008, ADR-010 | AC-007 | TC-007 (Planned) | Design Specified | empty F |
| FR-008 | Must | References | core/validator.js | validateMachine | ADR-009, ADR-010 | AC-008 | TC-008 (Planned) | Design Specified | unknown refs |
| FR-009 | Must | DFA total | core/validator.js | validateMachine | ADR-007, ADR-009 | AC-009 | TC-009 (Planned) | Design Specified | partial |
| FR-010 | Must | NFA set | core/validator.js | validateMachine | ADR-007, ADR-009 | AC-010 | TC-010 (Planned) | Design Specified | empty pairs |
| FR-011 | Must | Diagnostic | core/parser.js; core/validator.js; ui/view.js | Result / Diagnostic | ADR-010, ADR-014 | AC-011 | TC-011 (Planned) | Design Specified | location |
| FR-012 | Must | Nodes | graph/adapter.js; graph/renderer.js | buildGraphData/renderGraph | ADR-004 | AC-012 | TC-012 (Planned) | Design Specified | ring visual |
| FR-013 | Must | Initial arrow | graph/adapter.js; graph/renderer.js | aux anchor | ADR-004 | AC-013 | TC-013 (Planned) | Design Specified | anchor placement |
| FR-014 | Must | Edges | graph/adapter.js; graph/renderer.js | group ordered pair | ADR-004 | AC-014 | TC-014 (Planned) | Design Specified | label overlap |
| FR-015 | Must | Interaction | graph/renderer.js | zoom/pan/drag | ADR-004, ADR-015 | AC-015 | TC-015 (Planned) | Design Specified | touch/visual |
| FR-016 | Must | String | ui/view.js; core/tokenizer.js | EDIT_STRING/tokenizeInput | ADR-006 | AC-016 | TC-016 (Planned) | Design Specified | binding |
| FR-017 | Must | String validation | core/tokenizer.js | validateInput | ADR-006, ADR-014 | AC-017 | TC-017 (Planned) | Design Specified | input error |
| FR-018 | Must | Init | core/simulation.js | startSimulation | ADR-011, ADR-019 | AC-018 | TC-018 (Planned) | Design Specified | empty word |
| FR-019 | Must | DFA transition | core/simulation.js | getNextStates/stepForward | ADR-009, ADR-011 | AC-019 | TC-019 (Planned) | Design Specified | singleton |
| FR-020 | Must | NFA transition | core/simulation.js | getNextStates/stepForward | ADR-009, ADR-011 | AC-020 | TC-020 (Planned) | Design Specified | union |
| FR-021 | Must | History | core/simulation.js | stepBackward | ADR-012 | AC-021 | TC-021 (Planned) | Design Specified | restore |
| FR-022 | Must | Reset | core/simulation.js; app/controller.js | resetSimulation | ADR-012, ADR-019 | AC-022 | TC-022 (Planned) | Design Specified | preserve inputs |
| FR-023 | Must | Run All | core/simulation.js | runAll | ADR-011, ADR-012 | AC-023 | TC-023 (Planned) | Design Specified | history memory |
| FR-024 | Must | Highlight | graph/renderer.js; app/controller.js | updateActiveStates | ADR-004, ADR-013 | AC-024 | TC-024 (Planned) | Design Specified | canvas fidelity |
| FR-025 | Must | Position | app/selectors.js; ui/view.js | deriveViewState | ADR-013 | AC-025 | TC-025 (Planned) | Design Specified | off by one |
| FR-026 | Must | Acceptance | core/simulation.js | statusAt | ADR-011 | AC-026 | TC-026 (Planned) | Design Specified | prefix |
| FR-027 | Must | Rejection | core/simulation.js | statusAt | ADR-011 | AC-027 | TC-027 (Planned) | Design Specified | prefix |
| FR-028 | Must | Empty word | core/simulation.js | startSimulation/statusAt | ADR-011 | AC-028 | TC-028 (Planned) | Design Specified | epsilon distinction |
| FR-029 | Must | Empty active | core/simulation.js | getNextStates | ADR-011 | AC-029 | TC-029 (Planned) | Design Specified | premature stop |
| FR-030 | Must | Invalidation | app/controller.js | dispatch/invalidates revision | ADR-013 | AC-030 | TC-030 (Planned) | Design Specified | stale results |
| FR-031 | Must | Guard | app/controller.js; app/selectors.js; core/simulation.js | deriveControlState + guards | ADR-013, ADR-019 | AC-031 | TC-031 (Planned) | Design Specified | illegal action |
| FR-032 | Could | Optional examples | ui/view.js | defer fixed fixture UI | ADR-005 | AC-032 | TC-032 (Planned) | Design Pending | optional only |
| FR-033 | Could | Optional export | graph/renderer.js | defer export | ADR-004 | AC-033 | TC-033 (Planned) | Design Pending | optional only |
| FR-034 | Won’t (release awal) | ε-NFA deferred | core/parser.js | EPSILON_UNSUPPORTED | ADR-005, ADR-011 | AC-034 | TC-034 (Planned) | Deferred by Approved Scope | scope guard |
| NFR-001 | Should | Usability | ui/view.js | guide and state text | ADR-019 | AC-035 | TC-035 (Planned) | Design Specified | UI study |
| NFR-002 | Must | Performance | core/limits.js; core/simulation.js; graph/renderer.js | limits/benchmark | ADR-018 | AC-036 | TC-036 (Planned) | Design Specified | benchmark pending |
| NFR-003 | Must | Reliability | app/controller.js; core/simulation.js | Result/revision/guard | ADR-013, ADR-014 | AC-037 | TC-037 (Planned) | Design Specified | integration |
| NFR-004 | Must | Correctness | core/simulation.js; core/validator.js | independent oracle | ADR-009, ADR-011 | AC-038 | TC-038 (Planned) | Design Specified | engine tests pending |
| NFR-005 | Should | Maintainability | src/main.js; docs/ | ESM/JSDoc | ADR-002, ADR-003 | AC-039 | TC-039 (Planned) | Design Specified | review |
| NFR-006 | Should | Modularity | src/core/; src/app/; src/graph/ | independent contracts | ADR-001, ADR-010 | AC-040 | TC-040 (Planned) | Design Specified | dependency |
| NFR-007 | Should | Responsive | ui/styles.css; graph/renderer.js | viewport/resize | ADR-015 | AC-041 | TC-041 (Planned) | Design Specified | viewport |
| NFR-008 | Should | Accessibility | ui/view.js; ui/styles.css | labels/keyboard/noncolor | ADR-015, ADR-019 | AC-042 | TC-042 (Planned) | Design Specified | audit |
| NFR-009 | Must | Browser | index.html; vite.config.js | browser E2E | ADR-002, ADR-016 | AC-043 | TC-043 (Planned) | Design Specified | actual compatibility |
| NFR-010 | Should | Portability | package.json; README.md | npm ci | ADR-017 | AC-044 | TC-044 (Planned) | Design Specified | clean clone |
| NFR-011 | Must | Security | core/parser.js; core/limits.js; ui/view.js | allowlist/textContent | ADR-014, ADR-018 | AC-045 | TC-045 (Planned) | Design Specified | dependency audit |
| NFR-012 | Must | Deploy | vite.config.js; .github/workflows/ci-pages.yml | base/build/public smoke | ADR-017 | AC-046 | TC-046 (Planned) | Design Specified | not deployed |
| NFR-013 | Should | Docs | README.md; docs/ | guide and theory | ADR-002 | AC-047 | TC-047 (Planned) | Design Specified | review |
| NFR-014 | Must | GitHub | README.md; Git repo | release SHA/repo | ADR-017 | AC-048 | TC-048 (Planned) | Design Specified | not published |

Coverage: 38/38 Must specified, 7/7 Should specified at technical level (UI details and evidence pending), 2 Could pending, 1 Won’t deferred. 45/48 design specified; 0 app tests executed. All 48 IDs mapped. Source RTM unchanged. UI final, version pin, graph spike and performance measurement pending.

## Gap mitigation register
| Gap | Related | Mitigation | Design status | Verification |
| --- | --- | --- | --- | --- |
| GAP-001 | FR-034 | Defer ε-NFA | Deferred | Approved scope or optional |
| GAP-002 | FR-032 | Defer fixed examples until Must | Deferred | Approved scope or optional |
| GAP-003 | — | Defer regex/generator | Deferred | Approved scope or optional |
| GAP-004 | FR-009 BR-004 | Manual type + totality | Addressed by Design | Pending verification |
| GAP-005 | FR-005–011 | Explicit grammar and diagnostics | Addressed by Design | Pending verification |
| GAP-006 | FR-022 BR-013 | Reset session null preserves draft | Addressed by Design | Pending verification |
| GAP-007 | FR-021 FR-023 | Immutable history + cursor | Addressed by Design | Pending verification |
| GAP-008 | FR-020 FR-029 BR-010 | Union and final-at-n oracle | Addressed by Design | Pending verification |
| GAP-009 | FR-012–015 FR-024 | Cytoscape adapter + spike | Mitigation Proposed | Pending verification |
| GAP-010 | FR-011 FR-025 NFR-001 | Text status, position, diagnostics | Addressed by Design | Pending verification |
| GAP-011 | NFR-008 | Keyboard and noncolor | Mitigation Proposed | Pending verification |
| GAP-012 | NFR-007 | Viewport 360/768/1280 | Mitigation Proposed | Pending verification |
| GAP-013 | NFR-002 NFR-005 NFR-006 | Vite modules + benchmark | Mitigation Proposed | Pending verification |
| GAP-014 | FR-030 FR-031 | Revision and guards | Addressed by Design | Pending verification |
| GAP-015 | FR-026 FR-027 FR-017 | Input error separate from language result | Addressed by Design | Pending verification |
| GAP-016 | NFR-012 NFR-014 | Pages workflow + SHA | Mitigation Proposed | Pending verification |

All evidence gaps remain open for verification; Addressed by Design does not mean closed. See [03-Testing-Security-and-Performance-Architecture.md](03-Testing-Security-and-Performance-Architecture.md) for test plan, [03-Technology-Stack-and-ADR.md](03-Technology-Stack-and-ADR.md) for ADR.


## Catatan persetujuan v1.1 — 9 Desember 2026
- Pengguna menyetujui 15/15 kelompok keputusan dalam review Tahap 03, tanpa keputusan ditolak, tanpa catatan revisi. ADR-001–019 disahkan sebagai baseline teknis (Approved); status dokumen Approved (with limitations), readiness Ready with Limitations.
- Revisi administratif dari v1.0 Draft for Review: tidak ada perubahan desain substantif, scope, ID requirement/AC/TC, prioritas, grammar, algoritma atau kontrak. SRS v1.1 tetap Approved; Tahap 02 tetap Approved (with limitations); 0 CR.
- Persetujuan desain bukan bukti implementasi, kelulusan AC/TC, atau verifikasi runtime. 635 perbandingan matematis adalah bukti yang diwarisi; graph spike tetap Blocked, 55 REF-TC tetap Blocked, dependency/lisensi aktual, render Mermaid, benchmark, QA browser dan deployment tetap belum terverifikasi.
- Fallback Viz.js bersyarat jika notasi Cytoscape.js gagal diverifikasi; wajib tetap memenuhi seluruh AC terkait graf, termasuk interaksi langsung. Tidak mengaktifkan fallback tanpa bukti dan review dampak.
- Tahap 03 selesai secara administratif. Tahap 04/05 dan implementasi belum dimulai; lanjut hanya atas instruksi pengguna berikutnya.
