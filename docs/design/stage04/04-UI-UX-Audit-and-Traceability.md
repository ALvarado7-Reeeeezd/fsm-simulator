# UI/UX Audit and Traceability

**FSM Simulator | Tahap 04 | v1.2 | Approved (with limitations) | 10 Desember 2026**

Baseline SRS v1.1 Approved; Tahap 03 v1.1 Approved (with limitations), ADR-001–019 Approved. UDR-001–022 dan keputusan UI/UX Tahap 04 v1.1 tetap menjadi baseline yang disetujui. Revisi v1.2 merekonsiliasi dua dokumen teknis Tahap 03 yang kini tersedia dan memperbarui inventaris sumber, audit, pemetaan ADR/test, serta handover; tidak mengubah requirement, ID, prioritas, scope, keputusan visual yang disetujui, atau aset. Tidak ada implementasi produksi atau pengujian aplikasi yang diklaim.

## Source review dan keterbatasan akses
PDF halaman 1 diekstrak dengan pdftotext dan dirender ke PNG lalu diperiksa visual; TXT URL dan Project Instructions tersedia. Pada revisi v1.2, seluruh 25 dokumen Tahap 01–03 yang terdaftar dalam inventaris sumber tersedia dan diperiksa, termasuk 03-Technology-Stack-and-ADR.md serta 03-Testing-Security-and-Performance-Architecture.md yang sebelumnya belum tersedia. Review mencakup requirement/SRS, baseline Tahap 02, seluruh 10 dokumen Tahap 03, UI contract, grammar, algoritma, module contracts, ADR lengkap, serta arsitektur testing/security/performance. Tidak mengklaim membuka chat lain atau menjalankan aplikasi.
| Source | Access | Relevance |
| --- | --- | --- |
| 01-Master-Requirements-Checklist.md | Tersedia | baseline / prior analysis / architecture sesuai nama |
| 01-Project-Handover.md | Tersedia | baseline / prior analysis / architecture sesuai nama |
| 01-Requirement-Audit.md | Tersedia | baseline / prior analysis / architecture sesuai nama |
| 01-Requirements-Traceability-Matrix.md | Tersedia | baseline / prior analysis / architecture sesuai nama |
| 01-SRS.md | Tersedia | baseline / prior analysis / architecture sesuai nama |
| 02-FSM-Input-Format-Analysis.md | Tersedia | baseline / prior analysis / architecture sesuai nama |
| 02-Feature-Adoption-and-Decision-Register.md | Tersedia | baseline / prior analysis / architecture sesuai nama |
| 02-Project-Handover.md | Tersedia | baseline / prior analysis / architecture sesuai nama |
| 02-Reference-Analysis-Audit.md | Tersedia | baseline / prior analysis / architecture sesuai nama |
| 02-Reference-Application-Analysis.md | Tersedia | baseline / prior analysis / architecture sesuai nama |
| 02-Reference-Feature-Inventory.md | Tersedia | baseline / prior analysis / architecture sesuai nama |
| 02-Reference-Test-Report.md | Tersedia | baseline / prior analysis / architecture sesuai nama |
| 02-Requirement-Coverage-and-Gap-Analysis.md | Tersedia | baseline / prior analysis / architecture sesuai nama |
| 02-Simulation-Behavior-Analysis.md | Tersedia | baseline / prior analysis / architecture sesuai nama |
| 02-UI-UX-Benchmarking.md | Tersedia | baseline / prior analysis / architecture sesuai nama |
| 03-FSM-Algorithms-and-Simulation-Engine.md | Tersedia | baseline / prior analysis / architecture sesuai nama |
| 03-FSM-Data-Model-and-Input-Grammar.md | Tersedia | baseline / prior analysis / architecture sesuai nama |
| 03-Graph-Visualization-and-UI-Integration.md | Tersedia | baseline / prior analysis / architecture sesuai nama |
| 03-Implementation-Roadmap-and-Design-Audit.md | Tersedia | baseline / prior analysis / architecture sesuai nama |
| 03-Project-Handover.md | Tersedia | baseline / prior analysis / architecture sesuai nama |
| 03-Project-Structure-and-Module-Contracts.md | Tersedia | baseline / prior analysis / architecture sesuai nama |
| 03-Requirements-to-Design-Traceability-Matrix.md | Tersedia | baseline / prior analysis / architecture sesuai nama |
| 03-System-Design-and-Architecture.md | Tersedia | baseline / prior analysis / architecture sesuai nama |
| 03-Technology-Stack-and-ADR.md | Tersedia (diterima pada revisi v1.2) | ADR-001–019, evaluasi stack, batas versi/lisensi, fallback renderer dan keputusan teknologi lengkap |
| 03-Testing-Security-and-Performance-Architecture.md | Tersedia (diterima pada revisi v1.2) | UT/IT/E2E/SEC/PERF/REL/DEP plan, dataset, batas sumber daya, target benchmark, browser/viewport dan security gates |
Temuan tambahan: file 02-Project-Handover.md memiliki judul internal yang tidak konsisten dengan isi historis; status Tahap 02 tetap ditentukan oleh isi dan dokumen audit terkait, bukan judul saja. Hierarki sumber tetap PDF > SRS approved > dokumen Tahap 03 approved > analisis Tahap 02 > usulan Tahap 04. Pemetaan ADR UDR pada v1.2 diperiksa terhadap register ADR lengkap; tanda “—” berarti keputusan visual/UI merupakan keputusan Tahap 04 tanpa ADR Tahap 03 langsung. Tidak ada CR dan tidak ada sumber Tahap 01–03 yang diedit.
## UDR — UI/UX Decision Register
| ID | Context | Alternatives | Selected | Rationale | Req | Related ADR* | Trade-off | Verification | Status |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| UDR-001 | Visual direction | A educational/B developer/C lab | C lab with clarity of A | Graph + steps close | FR-012–025 | — (UI decision Tahap 04) | More grid coordination | Task study + screen review | Approved |
| UDR-002 | Theme | Light/dark/dual | Light | High graph readability, no toggle scope | NFR-001/008 | — (UI decision Tahap 04) | No dark option | Contrast and user feedback | Approved |
| UDR-003 | Layout | Equal two/three panels/full width sim | 352px editor + graph/sim right | Graph breadth and action proximity | FR-001/012–025 NFR-007 | ADR-001/002 (static client + CSS stack constraints); ADR-019 (control separation only) | Scroll on small screens | 360/768/1280 E2E | Approved |
| UDR-004 | IA | Multi-page/modal/single | Single workspace + disclosures | No navigation overhead | NFR-001/013 | ADR-001/002 (static client context only) | Longer stacked page | Walkthrough | Approved |
| UDR-005 | Palette | Green active/blue/amber | Amber active; blue actions; green accepted/red rejected | Distinguish active vs final | FR-024/026/027 NFR-008 | ADR-011/013/014 (status, ownership and error semantics only) | Color cues need labels | Contrast + noncolor review | Approved |
| UDR-006 | Typography | Webfont/system | System + mono | Lightweight and formal syntax | NFR-001/002 | ADR-002/003 (stack constraints only) | OS differences | Viewport QA | Approved |
| UDR-007 | Spacing | Ad hoc/4pt | 4pt scale | Consistency | NFR-001/007 | — (UI decision Tahap 04) | Dense at narrow widths | Mockup and QA | Approved |
| UDR-008 | Radius | Square/large/6–12 | 6 controls,12 panels | Neutral workspace | NFR-001 | — (UI decision Tahap 04) | Subtle separation | Visual review | Approved |
| UDR-009 | Icons | Icon only/label + icon | Label first; original simple lines | Discoverability, no dependency | NFR-008 | — (UI decision Tahap 04) | Slight width overhead | Keyboard labels | Approved |
| UDR-010 | Editor | Code library/gutter/native | Native textarea + guide + diagnostics | Preserve formal input, avoid complexity | FR-001/005–011 | ADR-005/010 | No live highlighting/line gutter | TC-001/005/011 | Approved |
| UDR-011 | Graph | SVG change/Cytoscape target | Cytoscape unchanged; 60px nodes, double ring, arrows | Approved adapter and notation | FR-012–015/024 | ADR-004/015 (renderer and interaction constraints) | Visual fidelity pending spike | TC-012–015/024; UT-007; E2E-003 | Approved |
| UDR-012 | Controls | Combined/separate | Five separate; Start then Forward primary | Guard and intent | FR-018–023/031 | ADR-019 | More width, wrap | TC-018–023/031 | Approved |
| UDR-013 | Status | Toast/color/text | Persistent text + semantic region | Final iff n, visible state | FR-024–029 | ADR-011/013 | Extra space | Oracle visual checks | Approved |
| UDR-014 | Errors | Toast/modal/inline | Persistent inline diagnostics + Retry Graph | Recover without losing valid data | FR-011/017/030/031 NFR-003 | ADR-014 | Panel growth | Negative paths | Approved |
| UDR-015 | Responsive | Fixed/stack/breakpoint | 1024 split; 600/360 stack with controls wrap | Keep graph and controls visible | NFR-007 | — (UI decision Tahap 04; CSS stack from ADR-002) | Vertical scrolling | TC-041; E2E-004 | Approved |
| UDR-016 | Accessibility | Color-only/native + text | Native keyboard/focus/text equivalent | Canvas alternative and noncolor | NFR-008 | ADR-004/015 (canvas and graph interaction constraints) | No keyboard node drag needed for math; verify equivalent | TC-042; E2E-004 | Approved |
| UDR-017 | Language | English/Indonesian/hybrid | Indonesia explanation, English fixed controls | Student clarity & terminology | NFR-001/013 | — (UI decision Tahap 04) | Mixed technical vocabulary | Study comprehension | Approved |
| UDR-018 | Motion | Animated/autoplay/subtle | 120ms hover only, no simulation animation | No timing mismatch | NFR-003/008 | — (UI decision Tahap 04; no animation ADR) | Less decorative | Reduced motion QA | Approved |
| UDR-019 | Optional features | Add now/defer | FR-032/033 deferred, ε-NFA FR-034 Won’t | Must first; static guide only | FR-032–034 | ADR-004/005/006/007/011 (scope/grammar/type/simulation constraints only) | No one-click fixture/export | Scope review | Approved |
| UDR-020 | Progress | Full unbounded strip/internal scroll | i/n + next + internal token strip | Handle 2000 symbols | FR-025/028 NFR-007 | ADR-012/013/018 (history, ownership and resource limits) | Scroll in strip | Long input QA; UT-006; PERF-001 | Approved |
| UDR-021 | Graph zoom | Implicit gestures only/named controls | ± 1.2, Fit, pan/drag; text equivalent | Discoverability | FR-015 NFR-008 | ADR-004/015 | Zoom bounds tuning | Spike; E2E-003 | Approved |
| UDR-022 | Study | Assume usability/actual tasks | TBD-08 protocol before release | No fabricated evidence | NFR-001/008 | ADR-016 (test strategy context only; participant study remains TBD-08) | Recruitment effort | 5–6 participants; E2E-004 task-study context | Approved |
## UI Requirements Traceability Matrix
48 baris FR/NFR, 20 SR path terpisah. 38 Must diberi design specification/indirect gate; tidak ada claim AC/TC pass. 31 FR inti memiliki UI mapping, FR-032/033 Could deferred, FR-034 Won’t; NFR tanpa representasi langsung diberi alasan. Prioritas, ID dan AC/TC asli diambil dari RTM, bukan penomoran baru. BR-001–016, US-001–010 dan UC-001–010 tetap mengikuti SRS; tidak diubah atau ditambah. Semua UI state derived, tidak memindah perhitungan algoritme ke UI.
| UI Component ID | Requirement ID | Priority (baseline) | Design specification | UI State | Screen/Mockup | Event | AC/TC | Design Status |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| UI-003 | FR-001 | Must | Textarea raw | all | S01 | EDIT_DEFINITION | AC-001/TC-001 | Design specified; Pending Implementation |
| UI-003/UI-021 | FR-002 | Must | 5 section → valid model text equivalent | valid | S02 | CREATE | AC-002/TC-002 | Design specified; Pending Implementation |
| UI-002/UI-010 | FR-003 | Must | manual DFA + validation | valid | S02 | CHANGE_TYPE/CREATE | AC-003/TC-003 | Design specified; Pending Implementation |
| UI-002/UI-010 | FR-004 | Must | manual NFA + validation | valid | S03 | CHANGE_TYPE/CREATE | AC-004/TC-004 | Design specified; Pending Implementation |
| UI-003/UI-010 | FR-005 | Must | parser diagnostics not computed UI | invalid | S06 | CREATE | AC-005/TC-005 | Design specified; Pending Implementation |
| UI-011 | FR-006 | Must | Q/Σ diagnostics | invalid | S06 | CREATE | AC-006/TC-006 | Design specified; Pending Implementation |
| UI-011 | FR-007 | Must | initial/final diagnostics | invalid | S06 | CREATE | AC-007/TC-007 | Design specified; Pending Implementation |
| UI-011 | FR-008 | Must | reference diagnostics | invalid | S06 | CREATE | AC-008/TC-008 | Design specified; Pending Implementation |
| UI-002/UI-011 | FR-009 | Must | DFA total error, no downgrade | invalid | S06 | CREATE | AC-009/TC-009 | Design specified; Pending Implementation |
| UI-002/UI-021 | FR-010 | Must | NFA missing pair ∅; text equivalent | valid | S03 | CREATE | AC-010/TC-010 | Design specified; Pending Implementation |
| UI-010/UI-011 | FR-011 | Must | persistent location errors | invalid | S06 | CREATE | AC-011/TC-011 | Design specified; Pending Implementation |
| UI-012/UI-015 | FR-012 | Must | ordinary/final ring | ready | S02 | CREATE | AC-012/TC-012 | Design specified; Pending Implementation |
| UI-012/UI-015 | FR-013 | Must | initial arrow | ready | S02/S11 | CREATE | AC-013/TC-013 | Design specified; Pending Implementation |
| UI-012/UI-015/UI-021 | FR-014 | Must | labeled directed edge | ready | S02/S03 | CREATE | AC-014/TC-014 | Design specified; Pending Implementation |
| UI-012/UI-013/UI-021 | FR-015 | Must | zoom/pan/drag/Fit + text | ready | S02 | renderer visual | AC-015/TC-015 | Design specified; Pending Implementation |
| UI-009 | FR-016 | Must | raw string field | all | S02 | EDIT_STRING | AC-016/TC-016 | Design specified; Pending Implementation |
| UI-009/UI-020 | FR-017 | Must | INPUT ERROR separate | invalid input | S07 | EDIT_STRING | AC-017/TC-017 | Design specified; Pending Implementation |
| UI-008/UI-017/UI-018 | FR-018 | Must | snapshot zero (empty final) | start | S12/S11 | START | AC-018/TC-018 | Design specified; Pending Implementation |
| UI-008/UI-015/UI-017 | FR-019 | Must | single DFA snapshot | running | S10 | FORWARD | AC-019/TC-019 | Design specified; Pending Implementation |
| UI-008/UI-015/UI-018 | FR-020 | Must | union active set | running | S03 | FORWARD | AC-020/TC-020 | Design specified; Pending Implementation |
| UI-008/UI-017/UI-018 | FR-021 | Must | restore prior snapshot | final/running | S03/S04 | BACKWARD | AC-021/TC-021 | Design specified; Pending Implementation |
| UI-008/UI-016 | FR-022 | Must | clear session keep input | ready | S02 | RESET | AC-022/TC-022 | Design specified; Pending Implementation |
| UI-008/UI-016/UI-017 | FR-023 | Must | remaining + Backward enabled | final | S04 | RUN_ALL | AC-023/TC-023 | Design specified; Pending Implementation |
| UI-015/UI-018 | FR-024 | Must | all active amber and textual | running/final | S03/S09 | FORWARD/BACKWARD | AC-024/TC-024 | Design specified; Pending Implementation |
| UI-017 | FR-025 | Must | i/n and next | running | S03/S10 | FORWARD/BACKWARD | AC-025/TC-025 | Design specified; Pending Implementation |
| UI-016 | FR-026 | Must | ACCEPTED only at n | final | S04 | RUN_ALL/FORWARD/START | AC-026/TC-026 | Design specified; Pending Implementation |
| UI-016 | FR-027 | Must | REJECTED only at n | final | S05/S14 | RUN_ALL/FORWARD/START | AC-027/TC-027 | Design specified; Pending Implementation |
| UI-009/UI-017/UI-016 | FR-028 | Must | empty 0/0 | final | S11 | START | AC-028/TC-028 | Design specified; Pending Implementation |
| UI-015/UI-018/UI-016 | FR-029 | Must | ∅ and RUNNING until end | running/final | S09/S14 | FORWARD | AC-029/TC-029 | Design specified; Pending Implementation |
| UI-003/UI-002/UI-009/UI-019 | FR-030 | Must | edit clears stale | dirty | S13 | EDIT_DEFINITION/CHANGE_TYPE/EDIT_STRING | AC-030/TC-030 | Design specified; Pending Implementation |
| UI-008/UI-020 | FR-031 | Must | guard exact matrix | all | S01–S14 | all guarded | AC-031/TC-031 | Design specified; Pending Implementation |
| — | FR-032 | Could | Optional examples/export deferred | N/A | — | — | AC-032/TC-032 | Could — deferred |
| — | FR-033 | Could | Optional examples/export deferred | N/A | — | — | AC-033/TC-033 | Could — deferred |
| — | FR-034 | Won’t (release awal) | ε-NFA deferred; reject unsupported transition | N/A | — | — | AC-034/TC-034 | Won’t release awal |
| UI-004/UI-021 | NFR-001 | Should | Guide, grouping | all | S01–S14 | — | AC-035/TC-035 | Design specified; Pending Implementation |
| UI-003/UI-017 | NFR-002 | Must | bounds and internal scroll; benchmark external | all | S03 | — | AC-036/TC-036 | Design specified; Pending Implementation |
| UI-020/UI-008 | NFR-003 | Must | recovery + coherent snapshot | error | S08 | RETRY_GRAPH | AC-037/TC-037 | Design specified; Pending Implementation |
| UI-015/UI-016/UI-018 | NFR-004 | Must | engine oracle shown, UI no algorithm | all | S03/S04/S09 | — | AC-038/TC-038 | Design specified; Pending Implementation |
| — | NFR-005 | Should | No direct UI; modular design + code review | N/A | — | — | AC-039/TC-039 | Indirect; Pending Implementation |
| — | NFR-006 | Should | No direct UI; ESM/ports and core tests | N/A | — | — | AC-040/TC-040 | Indirect; Pending Implementation |
| UI-001–021 | NFR-007 | Should | Responsive spec and mockups | all | S03 360/768/1280 | — | AC-041/TC-041 | Design specified; Pending Implementation |
| UI-001–021 | NFR-008 | Should | Keyboard/focus/text equivalent | all | S03 | — | AC-042/TC-042 | Design specified; Pending Implementation |
| — | NFR-009 | Must | Browser target QA; no direct component | N/A | — | — | AC-043/TC-043 | Indirect; Pending Implementation |
| — | NFR-010 | Should | Clean clone/build; no direct UI | N/A | — | — | AC-044/TC-044 | Indirect; Pending Implementation |
| UI-003/UI-011/UI-021 | NFR-011 | Must | Text only, safe input; security tests | invalid | S06 | CREATE | AC-045/TC-045 | Design specified; Pending Implementation |
| — | NFR-012 | Must | Deployment gate; no direct UI | N/A | — | — | AC-046/TC-046 | Indirect; Pending Implementation |
| UI-004/UI-021 | NFR-013 | Should | Inline guide + external README | all | S01 | — | AC-047/TC-047 | Design specified; Pending Implementation |
| — | NFR-014 | Must | GitHub publication gate; no direct UI | N/A | — | — | AC-048/TC-048 | Indirect; Pending Implementation |

| Source ID | PDF location | Requirement | Mapped FR/NFR (unchanged) |
| --- | --- | --- | --- |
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
## Y. Usability expert review
Heuristic review desain (bukan user research atau app QA). Nielsen 10 heuristik dipakai sebagai lensa kualitatif, tidak diberi skor empiris.
| Heuristic | Finding / design response | Risk / next verification |
| --- | --- | --- |
| Visibility of system status | i/n, next, active set, status, graph state | verify live region and coherent revision |
| Match real world | Istilah δ, q₀, F dan kontrol dosen | verify beginner comprehension |
| User control/freedom | Reset preserves, Backward restores, edit free | test after Run All |
| Consistency/standards | fixed labels and order, native fields | keyboard and viewport QA |
| Error prevention | explicit type, disabled guard, no implicit downgrade | invalid dispatch tests |
| Recognition rather than recall | syntax disclosure and legend | guide discoverability |
| Flexibility/efficiency | Run All, paste, Fit, step | long graph/input test |
| Aesthetic/minimalist | workspace, no decorative navigation | dense graph and mobile scroll risk |
| Recognize/diagnose/recover | line/column/pair, Retry Graph | negative task study |
| Help/documentation | inline guide and text equivalent | verify guide example via actual parser |
Cognitive walkthrough (expert desk review): ask whether user forms right goal, notices action, links action to goal, understands feedback. Review is qualitative, no participants, no actual clicks.
| Task | Goal/action discoverability | Feedback / interpretation | Finding / mitigation | Status |
| --- | --- | --- | --- | --- |
| New DFA | 01 label + default DFA + guide; Create prominent | valid graph and READY | may not know all headers; complete example in disclosure | Reviewed |
| Make NFA | radio visible + NFA multi-target hint | graph branching, all active highlighted | explicit missing pair = ∅; no auto downgrade | Reviewed |
| Repair partial DFA | diagnostic pair near Create | edit removes stale graph; Create again | no fabricated line; specific source/symbol | Reviewed |
| Step by step | Start then blue Forward | 0/n then 1/n + next | final prefix status stays RUNNING | Reviewed |
| Backward after Run All | Backward still enabled at final n>0 | position and active set restored | not inverse δ; label and guide | Reviewed |
| Input error vs reject | error beside string; final result separate | invalid no session; reject only n/n | distinct text/region, not color alone | Reviewed |
| Mobile task | stack numbered; graph gestures+toolbar | visible controls after scroll | vertical distance; use task study before sticky changes | Reviewed |
## Contrast and accessibility verification
Relative luminance sRGB linearization: c<=0.04045 → c/12.92 else ((c+0.055)/1.055)^2.4; L=.2126R+.7152G+.0722B; contrast=(lighter+.05)/(darker+.05). Computation executed for actual target token pairs, not browser screenshot pixel sampling. Targets 4.5 normal text and 3 nontext inherited. Border subtle and dot pattern decorative only; active fill difference alone not sufficient, dark outline and text supply indicator. Disabled not treated as evidence of conformance. No WCAG claim.
| Pair | Foreground | Background | Ratio | Target | Result |
| --- | --- | --- | --- | --- | --- |
| primary text | #0F172A | #FFFFFF | 17.85:1 | 4.5:1 | Meets target |
| body on background | #0F172A | #F1F5F9 | 16.30:1 | 4.5:1 | Meets target |
| secondary | #334155 | #FFFFFF | 10.35:1 | 4.5:1 | Meets target |
| helper | #475569 | #FFFFFF | 7.58:1 | 4.5:1 | Meets target |
| button | #FFFFFF | #1D4ED8 | 6.70:1 | 4.5:1 | Meets target |
| button hover | #FFFFFF | #1E40AF | 8.72:1 | 4.5:1 | Meets target |
| ready/disabled | #475569 | #E2E8F0 | 6.15:1 | 4.5:1 | Meets target |
| running | #1D4ED8 | #DBEAFE | 5.49:1 | 4.5:1 | Meets target |
| accepted | #166534 | #DCFCE7 | 6.49:1 | 4.5:1 | Meets target |
| rejected/input error | #991B1B | #FEE2E2 | 6.80:1 | 4.5:1 | Meets target |
| warning | #92400E | #FEF3C7 | 6.37:1 | 4.5:1 | Meets target |
| active text | #0F172A | #FDE68A | 14.33:1 | 4.5:1 | Meets target |
| active label | #92400E | #F8FAFC | 6.78:1 | 4.5:1 | Meets target |
| active boundary | #92400E | #FDE68A | 5.69:1 | 3:1 | Meets target |
| active boundary canvas | #92400E | #F8FAFC | 6.78:1 | 3:1 | Meets target |
| node/edge | #475569 | #F8FAFC | 7.24:1 | 3:1 | Meets target |
| field boundary | #64748B | #FFFFFF | 4.76:1 | 3:1 | Meets target |
| focus | #2563EB | #FFFFFF | 5.17:1 | 3:1 | Meets target |
| focus background | #2563EB | #F1F5F9 | 4.72:1 | 3:1 | Meets target |
| next symbol border | #1D4ED8 | #DBEAFE | 5.49:1 | 3:1 | Meets target |
| error border | #991B1B | #FFFFFF | 8.31:1 | 3:1 | Meets target |
Actual keyboard, focus order, screen reader, touch, reduced motion and responsive CSS remain Pending Implementation. Verify no hidden controls, text reflow 200%, current symbol visibility, keyboard named zoom/fit, no forced focus jumps; 44px target approved; actual compliance pending. SVG mockup inspection is not assistive-tech testing.
## TBD-08 user study plan (protocol specified; empirical validation open)
Recruit 5–6 consenting volunteers, ideally 2 beginners, 2 knowledgeable students, 1 evaluator or advanced peer; include independent learner and mobile user where feasible. No personal demographics beyond relevant experience; use pseudonym. Moderated task-based study with app integrated or clearly limited interactive prototype; static boards may support comprehension interview only. Give goal not exact click instructions. Think aloud optional; record observed action/error and timestamps with consent. Pilot one session to refine instructions. Tasks: (1) create A and explain 01; (2) B abb and identify two active states at 1/3; (3) repair A missing q1:1; (4) step and predict next; (5) Run All then Backward; (6) compare A2 vs A10 and B ba prefix; (7) mobile Fit, read labels, simulate; (8) reset and verify inputs unchanged. Approved study goals (not new SRS acceptance criteria): all critical correctness tasks correct without facilitator doing them; target ≥80% participants complete each task independently; zero false interpretation INPUT ERROR as rejection or prefix accepted before end as release goal; report exact denominators and time medians, not universal usability claims. Record task completion (independent/assisted/fail), time on task, attempts, error count, assistance, observed misunderstanding, device/viewport, quotes with permission. Suggested time target 3–5 min create first DFA as exploratory, not acceptance threshold without pilot. Post-task: ease 1–5, “bagaimana tahu input habis?”, “apa perbedaan state aktif dan final?”, “apa yang membingungkan?”, “apa fungsi Reset/Backward?”. Triage issues by severity; revise UDR/layout only with approval if scope/contract affected. Report template:
| Participant | Task | Viewport | Completion | Time | Errors | Assistance | Notes | Severity |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| — | — | — | Not executed | — | — | — | — | — |

## Audit register — 30 criteria
| Audit ID | Design Component | Finding | Severity | Correction | Verification | Residual Risk |
| --- | --- | --- | --- | --- | --- | --- |
| UX-AUD-001 | Mandatory UI | All FR001–031 specified; release gates separate | High | Trace table; no visual substitute for deployment | structural mapping | TCs pending |
| UX-AUD-002 | Formal editor | Five exact headers; no syntax highlight claim | High | Native textarea; fixture text | static asset/grammar review | parser pending |
| UX-AUD-003 | Machine type | Manual, default DFA | High | radio visible, no auto downgrade | static review | controller pending |
| UX-AUD-004 | Graph math | A/B edges from approved fixtures | High | Separate reverse curves; static graph board | vector review + fixture computation | renderer blocked inherited |
| UX-AUD-005 | Initial arrow | Mobile anchor initially outside viewport | High | Clamp start in canvas | SVG re-render | Cytoscape anchor pending |
| UX-AUD-006 | Final ring | Active ring must remain | High | double circle with amber fill | SVG inspection | actual border-style pending |
| UX-AUD-007 | Edge direction | Reverse endpoint near node obscures arrow | High | Endpoint outward, ensure arrow direction clear | SVG inspection | renderer routing pending |
| UX-AUD-008 | NFA multi active | Both s and f amber | High | S03 text {s,f}, RUNNING | snapshot consistency check | engine pending |
| UX-AUD-009 | Empty set | ∅ before end remains RUNNING | High | S09 and S14 | snapshot check | engine pending |
| UX-AUD-010 | Five controls | Separate labels | High | consistent order | SVG and matrix review | binding pending |
| UX-AUD-011 | Availability | Guard inherited | High | matrix exact compare | script check against manifest | direct dispatch pending |
| UX-AUD-012 | Progress | Consumed vs next initially only color | High | add read count/next text | SVG inspection | long string scroll pending |
| UX-AUD-013 | Final prefix | A10 i1 final q1 not accepted | High | S10 RUNNING | oracle | UI/engine pending |
| UX-AUD-014 | Input error | Not REJECTED | High | S07 no session | manifest | validator pending |
| UX-AUD-015 | Reset | Do not clear raw | High | state table and event rules | static review | integration pending |
| UX-AUD-016 | Edit | No stale model/result | High | S13 dirty, graph blank | static review | race pending |
| UX-AUD-017 | Graph failure | Retry and retain snapshot | High | S08 reset only + retry | static review | epoch tests pending |
| UX-AUD-018 | Responsive | Mobile controls wrap, page vertical | High | 360/768 boards | static SVG review | CSS/browser pending |
| UX-AUD-019 | Noncolor | Text set + status + next | High | explicit labels | static review | screen reader pending |
| UX-AUD-020 | Contrast | Token pairs computed | Medium | 21 pairs target met | numeric computation | actual compositing pending |
| UX-AUD-021 | Keyboard | Native controls, text alternative | High | tab order, focus, names | expert review | actual keyboard pending |
| UX-AUD-022 | Tokens | Central table + board | Medium | consistent HEX | SVG palette review | CSS pending |
| UX-AUD-023 | Typography | Editor compact in first pass | Medium | 14/20 instead of 12/13 | SVG revision | OS font variance |
| UX-AUD-024 | Microcopy | Specific actions and errors | Medium | register | expert review | study pending |
| UX-AUD-025 | Stack | No new UI framework or UI runtime dependency; approved Cytoscape.js remains the graph runtime dependency | High | native HTML/CSS/JS UI + Stage 03 approved Cytoscape.js | ADR-002/004 and TECH-01/02 review | exact package pin, transitive license audit and clean install pending |
| UX-AUD-026 | Scope | No new dependency | High | SVG authoring only | artifact inspection | implementation review |
| UX-AUD-027 | Optional | No example load/export | High | static guide only | asset review | scope gate |
| UX-AUD-028 | Fixture | Screen manifests computed | High | independent cross-check expected values | script check | not app tests |
| UX-AUD-029 | Evidence | No claimed runtime | High | status labels and limits | document review | actual tests pending |
| UX-AUD-030 | Source completeness / handoff | Two Stage 03 technical documents were absent from the original v1.1 review package | Medium | add both documents to the source inventory; reconcile ADR, QA, benchmark and handover references without changing UI decisions | source inventory + SHA-256 + full document review in v1.2 | Closed for source access; technical execution gates remain open |
## Stage 03 technical source reconciliation (v1.2)

The two previously unavailable source documents are now reviewed. Their presence closes the documentation-access gap only; it does not close any runtime verification gate.

| Source | Reconciled facts used by Stage 04 | Stage 04 impact | Evidence status |
| --- | --- | --- | --- |
| 03-Technology-Stack-and-ADR.md | ADR-001–019 are Approved; Vanilla JS ESM/JSDoc + Vite + standard CSS; Cytoscape.js selected; Viz.js is conditional fallback only after a failed spike and impact review; exact dependency versions and licenses still require pin/audit. | No new framework or graph renderer is introduced. Existing UI direction remains unchanged. ADR references in UDR are corrected to actual constraints; visual choices without a direct ADR are marked as Stage 04 decisions. | Source reviewed; dependency verification pending. |
| 03-Testing-Security-and-Performance-Architecture.md | UT-001–007, IT-001–003, E2E-001–004, SEC-001, PERF-001, REL-001, DEP-001; resource bounds; browser/device proposals; performance targets and measurement protocol. | Adds exact verification crosswalk and prevents targets being mistaken for measurements. Security, accessibility, responsive, graph and performance tests remain implementation/QA gates. | Test architecture reviewed; application test execution 0. |

### Cross-stage UI/UX verification map
| UI/UX area | Stage 04 artifacts | Stage 03 source / ADR | Planned verification | Current evidence |
| --- | --- | --- | --- | --- |
| Formal editor and diagnostics | UDR-010, UI-003/UI-010/UI-011 | ADR-005/010; grammar and parser contracts | UT-001/002; IT-001; SEC-001; TC-001–011/045 | Design specified; parser/UI not implemented. |
| Machine type and validation | Type selector, validation feedback | ADR-007/009/010 | UT-002; IT-001; TC-003/004/006–010 | Design specified; validator tests pending. |
| Graph notation and interaction | UDR-011/021; graph board; text equivalent | ADR-004/015; Graph Visualization and UI Integration | UT-007; IT-003; E2E-003; TC-012–015/024 | Static vector review only; graph spike Blocked. |
| Simulation controls and status | UDR-012/013/020; control matrix and progress | ADR-011/012/013/018/019 | UT-004/005/006; IT-002; E2E-001/002; TC-018–031/036/038 | Design specified; engine/controller tests pending. |
| Error and recovery | UDR-014; diagnostics, INPUT ERROR, Retry Graph | ADR-013/014; error/revision contracts | IT-001/002/003; SEC-001; TC-011/017/030/031/037/045 | Copy and states specified; execution pending. |
| Responsive and accessibility | UDR-015/016; 360/768/1280 boards; text alternative | ADR-002/004/015; NFR-007/008 | E2E-004; TC-041/042/043 | Static mockup and contrast calculation only; browser/assistive-tech QA pending. |
| User study | UDR-022; TBD-08 protocol | TBD-08; E2E-004 task-study context | 5–6 participant protocol specified in Stage 04 | Not executed; no participant results. |
| Security and performance | UX-AUD-025/026; safe labels and bounded UI | ADR-018; NFR-002/011 | SEC-001; PERF-001; TC-036/045 | No application security/performance run. |
| Release and deploy | Handover Stage 10 | ADR-017; DEP-001; TC-046/048 | clean build, Pages smoke, repo/SHA check | No repository release or deployment. |

### Approved benchmark and browser targets (not measurements)
| Measure | Small / medium target | Stress target |
| --- | ---: | ---: |
| Parse + validate p95 | ≤50 ms | ≤200 ms |
| Forward / Backward including next-paint proxy | ≤100 ms | ≤200 ms |
| Run All core + final update | ≤500 ms | ≤2 s |
| Initial graph render | ≤500 ms | ≤2 s |

Datasets: small A/B; medium DFA (20 states, 4 symbols, 80 transitions, 500 input code points); medium NFA (20, 4, 240, 500); stress DFA (100, 10, 1,000, 2,000); stress NFA (100, 2, 10,000, 2,000). Negative resource cases include 101 states and 2,001 input code points. Approved limits remain definition ≤256 KiB UTF-8, Q≤100, state name≤64 characters, Σ≤62 ASCII alphanumeric symbols, ≤10,000 written destination occurrences, and input≤2,000 code points.

Measurement protocol: 5 warmups + 30 measured repetitions; report median and p95 using nearest-rank; separately measure parsing, validation, core step/Run All, graph adapter, render/layout and interaction; record browser, device, OS, viewport, screenshots and console errors. Proposed device is a mainstream laptop (4 logical cores, 8 GB RAM, no throttling), with 360 px mobile emulation and real Android if available. Primary browser proposal: Chrome, Firefox and Edge; Playwright Chromium/Firefox plus branded Chrome/Edge; WebKit/Safari smoke if available (WebKit is not proof of real Safari). Viewports 360/768/1280 px. These are test-plan inputs, not measured pass results.

Security verification inherited from Stage 03: `<script>`, `img onerror`, `__proto__`, oversized definition/input; no `eval`, `new Function`, user-controlled `innerHTML`, or HTML rendering of labels/diagnostics; use textContent/DOM text APIs, allowlist grammar, generated graph IDs, and resource checks before expensive allocation. SEC-001 remains Planned.

Graph spike evidence: DV-005A remains Blocked. Chromium was available, but local-file and localhost navigation were blocked by `ERR_BLOCKED_BY_ADMINISTRATOR` before graph script/assertions ran. A local Cytoscape.js 3.33.1 bundle was identified but is not the selected final version. npm registry resolution failed DNS and the reference site timed out; no screenshot/assertion exists. Cytoscape.js remains ADR-004 selection; do not activate Viz.js fallback without a failed reproducible spike and impact review/approval.

## Evidence and residual risks
- Reviewed: source alignment, expert walkthrough, static SVG/PNG asset inspection, table consistency and contrast calculations. Static fixture arithmetic checked separately; inherited 635 mathematical comparisons are Stage03 evidence only.
- Pending User Testing: no participants, no survey, no empirical time/completion results. TBD-08 protocol ready, research not closed empirically.
- Pending Implementation: actual keyboard/touch/viewport QA, performance benchmark, security tests, engine/renderer integration and AC/TC execution. Stage 03 now supplies the browser/device proposal, datasets, benchmark thresholds and test IDs; these are planned targets, not measured results. The Cytoscape spike remains Blocked: Chromium file/localhost access was stopped by administrator before the script ran; local bundle 3.33.1 was identified but is not the final dependency pin; npm registry DNS and reference-site resolution failed. No screenshot or assertion exists. The 55 reference tests remain Blocked. Mermaid text was reviewed but not rendered. No interactive prototype, Figma file, deployment or production source code.
- Dense graph labels and small viewport may require zoom/text equivalent; verify actual 100 states/10k written destinations and 2k input without moving goalposts. Graph state labels up to 64 chars; verify no ambiguous shortening. Exact dependency versions/license and ADR/test docs retrieval remain gate.
- Visual mockups are SVG vectors with PNG rendering, not real browser layout or Cytoscape output. Pixel accuracy reflects drawing, not CSS/browser. Guide and text list collapsed in screens; expanded content specified. Screen manifest and JSON contrast are reproducible metadata, not engine proof.
## Definition of Done
[x] Baseline and scope preserved; all 25 source documents Tahap 01–03 inventoried and reviewed, including the two documents newly received in v1.2. [x] personas, journey, IA, flows, recommended theme/layout, wireframes and HF boards. [x] tokens, components, graph styles, UI states, control matrix, microcopy, responsive and accessibility specs. [x] heuristic and cognitive walkthrough, planned user study, contrast calculations, UDR, traceability, handoff and master. [x] Full ADR-001–019, technical test IDs, browser/device proposal, dataset, security and performance targets reconciled. [ ] Actual user testing, interactive prototype, graph spike, browser/renderer QA, benchmark, security execution, exact dependency pin/license audit. [x] User approved Stage 04 v1.2 reconciliation on 10 Desember 2026; all previously approved UI decisions remain unchanged. Readiness remains Ready with Limitations. No Stage05 started.

## Actual structural verification — run on generated package
- 25/25 source documents across Tahap 01–03 inventoried; the two formerly missing Stage 03 files now have SHA-256 entries and are reviewed. 48 distinct FR/NFR rows and 38 Must checked against original RTM; 20 SR rows; 22 UDR and 30 audit entries.
- 26 screen manifests checked against separately specified expected active set, status and enabled controls for 14 distinct scenario IDs; PNG widths match stated viewport; SVG and PNG files present.
- 21 color pairs computed; all meet stated target. No application test executed; no live user study. Asset review sampled main desktop/mobile and graph notation, not exhaustive browser rendering.
- Source hashes inventoried, source files not overwritten. No production application source. Stage 03 mathematical evidence of 635 comparisons is inherited analytical evidence only; application tests executed in this revision: 0.


## Catatan persetujuan v1.1

Catatan historis persetujuan v1.1: Persetujuan pengguna: 9 Desember 2026, 21.19 WIB (Asia/Jakarta). Seluruh 15/15 kelompok review dan 22/22 UDR (UDR-001–022) disetujui; 0 ditolak, 0 belum disetujui, tanpa catatan revisi. Readiness teknis tetap Ready with Limitations. Revisi v1.1 hanya administratif: tidak mengubah spesifikasi, aset visual, SRS/ADR, prioritas, ID, AC/TC, scope atau hasil audit. 0 CR. Tahap 05–10 tetap Pending; Tahap 05 dan implementasi hanya dimulai setelah instruksi eksplisit berikutnya.

## Revision note v1.2 — 10 Desember 2026

Revisi v1.2 melengkapi akses sumber Tahap 03 dengan 03-Technology-Stack-and-ADR.md dan 03-Testing-Security-and-Performance-Architecture.md; memperbarui source inventory, audit UX-AUD-030, pemetaan ADR dan test, target QA/performance, serta handover. Seluruh ID, prioritas, requirement, scope, UDR-001–022, keputusan visual dan aset v1.1 dipertahankan. Catatan v1.1 tetap merupakan rekaman persetujuan historis; v1.2 disetujui pengguna pada 10 Desember 2026 dengan status Approved (with limitations). Tidak ada implementasi, pengujian aplikasi, user study, graph spike pass, benchmark, atau deployment yang diklaim.

## Final approval v1.2 — 10 Desember 2026

Persetujuan pengguna: “Oke. Saya Approve ini”. Revisi rekonsiliasi Tahap 03 disahkan sebagai baseline Tahap 04 v1.2 **Approved (with limitations)**. Finalisasi ini administratif; versi tetap v1.2, seluruh keputusan UDR-001–022 dan ADR-001–019, requirement, ID, prioritas, grammar, model, algoritma, kontrak, lifecycle, scope dan aset tidak berubah. Readiness tetap **Ready with Limitations**. UX-AUD-030 ditutup hanya untuk kelengkapan akses sumber; bukti runtime/QA tetap terbuka. Arsip bukti terpisah `03-Verification-Evidence.zip` belum tersedia untuk pemeriksaan ulang; hasil matematis dan graph spike terdahulu tetap berstatus sebagaimana terdokumentasi, bukan hasil uji baru. Tidak ada Change Request atau implementasi baru. Tahap 05–10 tetap Pending; persetujuan ini bukan instruksi memulai Tahap 05.
