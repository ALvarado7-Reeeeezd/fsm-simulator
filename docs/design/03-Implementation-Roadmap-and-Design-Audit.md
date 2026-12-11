# Implementation Roadmap and Design Audit

**FSM Simulator | v1.1 | Approved (with limitations) | 9 Desember 2026**

Baseline: SRS v1.1 — Approved; Reference Analysis v1.1 — Approved (with limitations). Keputusan desain Tahap 03 Approved (9 Desember 2026); verifikasi teknis tetap terbatas; tidak ada implementasi atau hasil uji aplikasi.

## 9. Roadmap and acceptance gates
| Stage | Tasks in dependency order | Gate / evidence | Dependency |
|---|---|---|---|
| 04 UI/UX | task flows → components/states → wireframes → responsive variants → accessibility and prototype review | user approves UI contract; all controls and feedback reachable | design approval; graph visual uncertainty noted |
| 05 Core | setup lock → limits/model → parser → validator → tokenizer → transition → snapshots/history → guards → unit/property tests | no DOM; baseline core TC evidence; oracle exact, no invalid model | approved grammar/type/ADR |
| 06 Frontend | semantic HTML → controller/selectors → editor/string controls → feedback → CSS responsive | real controls connected, integration tests; renderer port wired in 07, no dummy final | core tested + UI approved |
| 07 Graph/integration | isolated graph spike → adapter tests → renderer notation/interactions → controller ports → failure/retry | AC-012–015/024 visual proof and revision tests; if spike fails revisit ADR | model/contract + UI |
| 08 QA | all baseline TC → cross-browser/viewport → security/performance → regressions | 38 Must pass with evidence; unresolved blockers explicit | integrated app |
| 09 Docs | setup, guide, grammar, theory, source citations, test report, limitations | clean clone by another user; explain trace A/B | verified build |
| 10 Deploy | GitHub repository + release commit → Actions build/upload → Pages public smoke → submission links | AC-046/048 evidence, actual public URL and SHA, no auth | QA/README |
No next stage before user approval. Optional examples/export only after Must and separate decision; ε-NFA stays deferred. Confirm submission with lecturer before hand-in.

## 8. Evidence and limitation register
| ID | Component/requirement | Method | Expected | Actual/evidence | Status | Limitation/follow-up |
| --- | --- | --- | --- | --- | --- | --- |
| DV-001 | PDF + baseline | local PDF extraction and page render; count unique SRS IDs, RTM priorities | 20 SR; 48 req and unchanged IDs | page 1 inspected; counts matched | Reviewed | not implementation |
| DV-002 | FR-019/020/026–029, NFR-004 | independent path enumeration vs union recurrence on five fixtures, all words length 0–6 | equal prefix sets/final | 635 comparisons matched; A01/Bba and illegal token assertions | Analytically Verified | toy mathematical fixtures; not actual engine tests |
| DV-003 | FR-021/023/030/031 | manual dry run B abb/ba; guard/ownership review | history and status restored | tables in algorithms doc | Reviewed | implementation property tests pending |
| DV-004 | FR-005–011 | static EBNF/fixture review | unambiguous syntax and no invalid model | A/B examples and invalid mutations specified | Reviewed | parser not implemented; no executable grammar validation |
| DV-005 | FR-012–015/024 | official Cytoscape docs and adapter mapping review | required notation/interactions available | double border and loop documented; exact mapping A/B | Reviewed | spike not executed; graph fidelity pending |
| DV-006 | NFR-002/009 | design complexity and docs | feasible bounded static app | targets/datasets specified and approved; measurement pending | Pending Verification | no benchmark/browser run |
| DV-007 | NFR-012/014 | Vite/Pages official docs | base and dist plan | documented; no repo/deploy | Reviewed | actual workflow pending |
| DV-008 | FR-030/031 | dependency and contract static review | no circular imports or duplicate state | directed module diagram, revision guards | Reviewed | no source integration yet |
| DV-009 | reference runtime | prior stage evidence | actual parser/controls | 0 executed/55 blocked inherited | Blocked | no interactive reference verification this stage |
| DV-010 | Mermaid diagrams | static text review and fence count | consistent names and flow | diagram sources included | Reviewed | renderer unavailable; not rendered |
| DV-011 | design package | automated structural check | 10 docs, links, IDs, hash | see audit footer | Reviewed | not semantic or application testing |


## 10. Self-review / risks
| Finding / component | Severity | Related | Correction in design | Status / residual risk |
|---|---|---|---|---|
| DFA partial could silently classify NFA | High | FR-009 | manual type, exact cardinality | Reviewed; negative unit pending |
| NFA must not lose branches | High | FR-020/029 | set union, ∅ persists, oracle | Analytically Verified; actual engine pending |
| prefix final mistaken accepted | High | FR-026/027/028 | statusAt only at n, ε at Start | Analytically Verified; UI pending |
| history alias or inverse δ | High | FR-021/023 | immutable private snapshots, cursor | Reviewed; alias/property tests pending |
| stale result after edit | High | FR-030/031 | revision invalidation, graph epoch | Reviewed; race/ports tests pending |
| unsafe labels or markup | High | NFR-011 | allowlist, textContent, Map, no eval | Reviewed; SEC-001 pending |
| canvas final ring/anchor/edge overlap | High | FR-012–015/024 | documented style, aux, spike gate | Pending Verification; fallback Viz.js |
| synchronous stress long task/history | High | NFR-002 | bounds, benchmark, review worker if needed | Pending Verification; adjust with approval |
| graph/engine status mismatch | High | BR-015/NFR-003 | same snapshot, no relayout, retry error orthogonal | Reviewed; E2E pending |
| version/license incompatibility | Medium | NFR-005/009/011 | pin exact, clean install, license audit | Pending Verification |
| keyboard/canvas and viewport | Medium | NFR-007/008 | equivalent text, named controls | Pending Verification |
| base path and public SHA | High | NFR-012/014 | Pages build and clean browser smoke | Pending Verification |
| source scope drift | High | FR-032–034 | defer, CR policy | Reviewed; source hash checked |
| grammar restriction vs desired alphabet | Medium | FR-006/016 | explicit ASCII one-char and empty Σ support | Approved; verification pending |

Audit dimensions: completeness/traceability 38 Must specified, 48 mapped; modularity/dependency direction reviewed from diagram (no runtime imports yet); formal correctness checked via induction and path oracle; grammar/contract reviewed statically; security/performance/visualization/deployment only designed, not proven; maintainability via ESM and canonical docs; no implementation or baseline modifications. No CR detected. No visual UI final. Review gate is **Ready with Limitations**; document status Approved (with limitations); technical verification remains pending. 

## 11. Definition of Done
- [x] PDF and available stage files inspected, baseline registers reconciled.
- [x] Stack selected and approved with alternatives, architecture, folder/contracts and data ownership specified.
- [x] Grammar, tokenization, type, parser, validator, algorithms, snapshots, lifecycle and guard specified.
- [x] Graph, UI handoff, integration sequences, QA/security/performance and deploy plan specified.
- [x] ADR/TBD, 48 design mappings, risks and handovers prepared.
- [x] Mathematical verification executed independently.
- [ ] Renderer spike and actual browser/runtime checks (blocked/not executed); required before graph integration acceptance.
- [ ] Dependency pin/install, Mermaid actual rendering, benchmarks and release QA (pending).
- [x] User approval of stage 03 (9 Desember 2026). No coding or stage 04/05 started.

## Approval recorded
All 15 decision groups approved without revisions; ADR-001–019 Approved. Administrative status finalized without changing baseline; proceed to stage 04 only upon further user instruction. [03-Project-Handover.md](03-Project-Handover.md) contains handoff.


**Actual structural audit:** 10/10 documents nonempty; 17 Mermaid blocks (fence balance checked, no rendering); all Markdown intra-package links exist; 48/48 requirement IDs mapped and 38/38 Must design specified; 19 unique ADR rows; baseline counts and prioritas matched; 26 feature/29 UI/14 EV/55 REF-TC/16 GAP counts matched; 17 source files SHA-256 unchanged. Mathematical comparisons 635; application tests 0. Static checks do not establish semantic correctness of every line.

## Tambahan evidence aktual: batas eksekusi graf
DV-005A — Graph spike (FR-012–015/024): expected double border, initial arrow, directed label/loop, multiple highlight, zoom/pan/drag tanpa mutasi data. Actual: browser Chromium tersedia, tetapi navigasi file dan HTTP localhost menghasilkan `net::ERR_BLOCKED_BY_ADMINISTRATOR`; script graf dan assertion tidak berjalan. Bundle lokal 3.33.1 teridentifikasi, bukan dependency final. Registri npm gagal DNS, URL reference resolving timeout. Status **Blocked**. Artefak eksperimen dan log keterbatasan disimpan terpisah di `03-Verification-Evidence.zip`; tidak ada screenshot. Oracle Python yang benar-benar dijalankan juga disertakan untuk reproduksi.


## Catatan persetujuan v1.1 — 9 Desember 2026
- Pengguna menyetujui 15/15 kelompok keputusan dalam review Tahap 03, tanpa keputusan ditolak, tanpa catatan revisi. ADR-001–019 disahkan sebagai baseline teknis (Approved); status dokumen Approved (with limitations), readiness Ready with Limitations.
- Revisi administratif dari v1.0 Draft for Review: tidak ada perubahan desain substantif, scope, ID requirement/AC/TC, prioritas, grammar, algoritma atau kontrak. SRS v1.1 tetap Approved; Tahap 02 tetap Approved (with limitations); 0 CR.
- Persetujuan desain bukan bukti implementasi, kelulusan AC/TC, atau verifikasi runtime. 635 perbandingan matematis adalah bukti yang diwarisi; graph spike tetap Blocked, 55 REF-TC tetap Blocked, dependency/lisensi aktual, render Mermaid, benchmark, QA browser dan deployment tetap belum terverifikasi.
- Fallback Viz.js bersyarat jika notasi Cytoscape.js gagal diverifikasi; wajib tetap memenuhi seluruh AC terkait graf, termasuk interaksi langsung. Tidak mengaktifkan fallback tanpa bukti dan review dampak.
- Tahap 03 selesai secara administratif. Tahap 04/05 dan implementasi belum dimulai; lanjut hanya atas instruksi pengguna berikutnya.

**Audit finalisasi administratif v1.1 (aktual):** 10/10 dokumen, header persetujuan konsisten, 19 ADR Approved unik, semua tautan Markdown intra-paket valid, fence code seimbang, urutan ID requirement/AC/TC dalam matriks sama persis dengan v1.0, hash sumber Tahap 01/02 serta arsip v1.0 dan evidence tidak berubah. Tidak ada pengujian aplikasi atau graph spike baru.
