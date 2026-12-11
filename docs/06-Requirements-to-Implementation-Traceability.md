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
