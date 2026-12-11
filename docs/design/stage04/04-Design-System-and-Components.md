# Design System and Component Library

**FSM Simulator | Tahap 04 | v1.2 | Approved (with limitations) | 10 Desember 2026**

Catatan historis persetujuan v1.1: Persetujuan pengguna: 9 Desember 2026, 21.19 WIB (Asia/Jakarta). Seluruh 15/15 kelompok review dan 22/22 UDR (UDR-001–022) disetujui; 0 ditolak, 0 belum disetujui, tanpa catatan revisi. Readiness teknis tetap Ready with Limitations. Revisi v1.1 hanya administratif: tidak mengubah spesifikasi, aset visual, SRS/ADR, prioritas, ID, AC/TC, scope atau hasil audit. 0 CR. Tahap 05–10 tetap Pending; Tahap 05 dan implementasi hanya dimulai setelah instruksi eksplisit berikutnya.

Baseline SRS v1.1 Approved; Tahap 03 v1.1 Approved (with limitations), ADR-001–019 Approved. UDR-001–022 dan keputusan UI/UX Tahap 04 v1.1 tetap menjadi baseline yang disetujui. Revisi v1.2 merekonsiliasi dua dokumen teknis Tahap 03 yang kini tersedia dan memperbarui inventaris sumber, audit, pemetaan ADR/test, serta handover; tidak mengubah requirement, ID, prioritas, scope, keputusan visual yang disetujui, atau aset. Tidak ada implementasi produksi atau pengujian aplikasi yang diklaim.

## K. Design system — Approved tokens
Original logo two nodes plus arrow. Primary action blue; secondary action neutral outline. Active amber separate from success green. Error red is shared pigment, but label, region and icon distinguish INPUT ERROR vs REJECTED vs definition/graph error. Semantic tokens for errors use warning for graph unavailable/resource context; unexpected uses error. READY neutral, RUNNING blue. Consumed muted surface with “Dibaca”, next outline+text “Berikutnya”, unconsumed white. No global color status based on active final.
| Token | HEX | Role |
| --- | --- | --- |
| color-background | #F1F5F9 | bg |
| color-surface | #FFFFFF | surface |
| color-text-primary | #0F172A | text |
| color-text-secondary | #334155 | secondary |
| color-text-muted | #475569 | muted |
| color-border-subtle | #CBD5E1 | border |
| color-border-control | #64748B | outline |
| color-action-primary | #1D4ED8 | primary |
| color-action-hover | #1E40AF | hover |
| color-status-running-bg / color-current-symbol | #DBEAFE | selected |
| color-status-accepted | #166534 | success |
| color-status-accepted-bg | #DCFCE7 | successbg |
| color-status-rejected / color-error | #991B1B | error |
| color-error-bg | #FEE2E2 | errorbg |
| color-warning | #92400E | warning |
| color-warning-bg | #FEF3C7 | warningbg |
| color-graph-active | #FDE68A | active |
| color-graph-active-outline | #92400E | activeborder |
| color-focus | #2563EB | focus |
| color-disabled-bg / color-consumed-bg | #E2E8F0 | disabled |
| color-disabled-text | #475569 | disabledtext |
| color-graph-canvas | #F8FAFC | canvas |
CSS naming handoff only: prefix `--` for custom properties; aliases separated above are independent semantic names with same value. Accent = current/selected blue #DBEAFE, secondary = #334155. Warning = #92400E on #FEF3C7. Graph active = #FDE68A / #92400E. Border subtle decorative only; interactive field boundary uses outline #64748B.
| Token / style | Value |
| --- | --- |
| font-body | system-ui, -apple-system, BlinkMacSystemFont, Segoe UI, sans-serif |
| font-mono | ui-monospace, SFMono-Regular, Consolas, Liberation Mono, monospace |
| h1 | 20/28px 600; design board display 24/32 |
| h2 | 18/26px 600 |
| body | 14/20px 400 |
| label/button | 14/20px 600 |
| helper/legend | 12–13/18px 400 |
| status | 12/18px 600 |
| editor/string/token | 14/20px 400; mono |
| space-1/2/3/4/6/8 | 4/8/12/16/24/32 px |
| radius-sm/md/lg | 4/6/12 px |
| border | 1px controls/panels; graph 2px; focus2px offset2 |
| elevation | none by default; optional 0 1px 2px rgba(15,23,42,.08) only panel separation |
| icons | original simple line 16–20 px, stroke 2; labels remain; minus/plus/arrow/play/reset, status check/cross/! |
| motion | hover color 120ms ease-out optional, pressed darken; no graph animation; reduced motion none |
Default controls: white, outline; hover selected pale or darker primary; pressed no position shift; focus ring #2563EB 2px offset 2 with surface gap; disabled bg #E2E8F0 text #475569 and no activation, no hover. Error controls outline #991B1B + text error; selected type has radio dot and border, no color-only. Create primary always except transient busy reentrancy; Start primary READY and Step Forward primary RUNNING; other actions secondary. No faux loading: synchronous calls render once, busy lock only if needed per controller/actual graph render. For low-fi monochrome board, no color semantics intended. Actual fonts are system; SVG uses DejaVu fallback rendered at target sizes.
## L. Component library
Shared anatomy: label + content + feedback; padding 16 panels, 8–12 internal. All buttons radius6, surfaces radius12, text input/textarea radius6; text color primary unless semantic. Secondary text muted; focus as above, error text red, status palettes; layout fluid, wrap on mobile. Per-component specifics and planned verification below; verification is planned unless static evidence stated.
| ID | Name | Anatomy | Size/type | Variants/state | Reads | Emits | Requirement | Accessibility/responsive + verification |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| UI-001 | Header | Logo, h1, context | 64h; 20/28 600 | static | identity | — | NFR-001 | landmark/h1; context hidden small; check keyboard/viewport + applicable AC/TC in trace matrix |
| UI-002 | Machine type selector | fieldset, legend, DFA/NFA radio | 80×44; gap8 | selected/hover/focus | selectedType | CHANGE_TYPE | FR-003/004/030 | radio arrow navigation, DFA default; check keyboard/viewport + applicable AC/TC in trace matrix |
| UI-003 | Definition editor | label, textarea, hint | width100%, 330h, 14/20 mono | default/focus/error | raw definition | EDIT_DEFINITION | FR-001/002/005–011 | native textarea; preserve whitespace; no line gutter; check keyboard/viewport + applicable AC/TC in trace matrix |
| UI-004 | Syntax guide | details, summary, grammar, text fixture | summary min44; body14/20 | open/closed/focus | static guide | local disclosure | NFR-001/013 | native details; no auto fill; check keyboard/viewport + applicable AC/TC in trace matrix |
| UI-005 | Primary button | text + optional icon | 44h, 14/20 600, pad12 | hover/pressed/focus/disabled | control availability | CREATE / START / FORWARD | FR-005/018/019/020 | native button; Create full width; check keyboard/viewport + applicable AC/TC in trace matrix |
| UI-006 | Secondary button | text | 44h pad12 | hover/pressed/focus/disabled | controls | RESET / BACKWARD / RUN_ALL / RETRY_GRAPH | FR-021/022/023/031 | native; outline; check keyboard/viewport + applicable AC/TC in trace matrix |
| UI-007 | Icon button | minus/plus with accessible name | 44×44 | hover/pressed/focus/disabled | graph ready | renderer visual only | FR-015 | title + aria-label; Fit text; check keyboard/viewport + applicable AC/TC in trace matrix |
| UI-008 | Simulation control group | five separate controls | 44h gap8; wrap | derived flags | ControlState | START / RESET / BACKWARD / FORWARD / RUN_ALL | FR-018–023/031 | fixed order, mobile grid; check keyboard/viewport + applicable AC/TC in trace matrix |
| UI-009 | String input | label, input, helper, error | 44h 100%, mono14/20 | default/focus/error | raw string, token diagnostic | EDIT_STRING | FR-016/017/028 | no trim/autocorrect; empty actual value; check keyboard/viewport + applicable AC/TC in trace matrix |
| UI-010 | Validation message | icon + persistent text | 14/20, gap8 | valid/dirty/invalid | model state, diagnostic | — | FR-005–011/030 | role alert on Create error; text wrap; check keyboard/viewport + applicable AC/TC in trace matrix |
| UI-011 | Diagnostic list | summary + location + message | 14/20; gap8; list | syntax/semantic/type/resource | diagnostics | — | FR-006–011 | line/col when present, no invented positions; cap per baseline; check keyboard/viewport + applicable AC/TC in trace matrix |
| UI-012 | Graph viewport | canvas / placeholder / error | min196 desktop,190 mobile | none/ready/error | GraphData, snapshot | renderer interactions only | FR-012–015/024 | name/description + text equivalent; check keyboard/viewport + applicable AC/TC in trace matrix |
| UI-013 | Graph toolbar | zoom−/+ and Fit | 44h gap8 | ready/disabled | graph readiness | renderer visual only | FR-015 | native controls keyboard, no custom AppEvent; check keyboard/viewport + applicable AC/TC in trace matrix |
| UI-014 | Graph legend | circle/double/arrow/active label | 12–13/18; wrap | static while valid | notation | — | FR-012–014/024 | text + symbols; no color only; check keyboard/viewport + applicable AC/TC in trace matrix |
| UI-015 | Graph state indicator | circle + name + optional active label | 60 diameter; ring gap6 | inactive/final/initial/active combinations | node, snapshot | drag visual only | FR-012/013/024 | active text elsewhere; no semantics change; check keyboard/viewport + applicable AC/TC in trace matrix |
| UI-016 | Status indicator | text label + explanation | min28h, 12/18 600 | READY/RUNNING/ACCEPTED/REJECTED/input error | derived status | — | FR-026–031 | live region status; never stale; check keyboard/viewport + applicable AC/TC in trace matrix |
| UI-017 | String progress tracker | i/n, tokens, consumed/next text | 24×28 token gap6; mono14 | none/current/consumed/unconsumed/end/empty | valid tokens + position | — | FR-025/028 | accessible summary; scroll internal; check keyboard/viewport + applicable AC/TC in trace matrix |
| UI-018 | Active state display | ordered set or ∅ or — | 14/20; wrap | none/single/multiple/empty | snapshot | — | FR-019/020/024/029 | readable set, not color alone; check keyboard/viewport + applicable AC/TC in trace matrix |
| UI-019 | Empty state | heading + next action hint | canvas center,16/24 | initial/dirty/invalid | model absent | — | FR-001/011/030 | no old graph; check keyboard/viewport + applicable AC/TC in trace matrix |
| UI-020 | Error state | inline issue + retry if graph | 14/20; persistent | definition/input/resource/graph/unexpected | diagnostics, graph status | RETRY_GRAPH if relevant | FR-011/017/031 NFR-003 | role alert; no toast only; check keyboard/viewport + applicable AC/TC in trace matrix |
| UI-021 | Help disclosure / graph text | summary + model tuple/transitions | 44 summary; 14/20 body | open/closed | model or static info | local disclosure | FR-002/015 NFR-008 | available even graph error; no invalid graph text; check keyboard/viewport + applicable AC/TC in trace matrix |
## M. Definition editor
Native textarea no third-party editor, syntax highlighting or synchronized gutter (cost/risk accessibility); diagnostics show line/column when available. CSS wrap off for formal text inside textarea, scroll horizontally internally for long lines; no page overflow; spellcheck=false, autocapitalize=off, autocomplete=off where supported. Preserve CRLF behavior per grammar; no auto-format. Placeholder “Tulis #states, #initial, …” not a valid machine, guide gives complete A and B examples to type manually. Set 330px min-height, resizable vertically; Create even if empty. Error list immediately after Create: “DFA belum lengkap: transisi dari q1 untuk simbol 1 belum didefinisikan.” No invented line if missing pair. For syntax errors report 1-based original line/col. Initial state exactly one. Text displays user input as textContent, never HTML.
## N. Graph styling target
Canvas #F8FAFC, optional subtle dot pattern #CBD5E1 (decorative); graph real nodes circle 60×60 at zoom1, fill white, stroke #475569 2px; labels mono 15/20 600, center. For names up to 64 char: keep circle, display abbreviated name only when necessary with explicit ellipsis; full name and stable unique ID in text equivalent; if ambiguous use unique shortened identifiers or fit text size with review, never silently conflate nodes. Target minimum gap center 100 px, for 2 nodes ~190, fit padding 24; circle layout Q order (approved), spacing/layout spike pending. Final ring border-style double total ~6px, inner radius 24, outer30; active fill amber and dark amber outline 2–3px, keep ring. Active non-color: text list always, optional “AKTIF” outside node label if collision allows; mockup shows label. Initial arrow 2px line + triangle, no visible aux circle; anchor follows initial node drag. All transitions arrow at target with 2px stroke #475569 and clear triangle ~10–12px. Loop bezier separate above node; reverse edges on separate curves; group symbols in alphabet declaration order with comma + space, no loss; no synthetic sink. Edge label plain mono14, text background canvas when overlaps, no markup. Unreachable states shown, even isolated. Initial+final ring plus arrow. Wheel/pinch zoom, drag background pan, drag real node visual only, Fit explicit, zoom ± relative step proposed factor 1.2 with bounds 0.25–3 (verify renderer). ResizeObserver resize without resetting zoom each step; graph layout only on model change, not snapshot. On graph error show Retry Graph, text equivalent retained; highlight none because canvas unavailable, snapshot still textual. No graph editor. Exact double-ring, loop, label and gestures gated on actual Cytoscape spike. Stage 03 alignment: Cytoscape.js remains ADR-004 selection; GraphData is projected from the validated model, generated node/edge IDs are renderer-only, and aux0/initial-arrow anchor is not a mathematical state. Graph updates consume the same revision/snapshot as the UI, do not relayout on Forward/Backward, and must preserve the final ring when a node is active. The previously attempted spike is Blocked, not passed or failed; exact package version and transitive licenses remain unverified. Viz.js must not be activated without a reproducible failed spike and impact review. Board: [Graph notation](assets/BOARD-Graph-Notation.svg). Design system/component board: [Tokens](assets/BOARD-Design-System-Components.svg).

## Revision note v1.2 — 10 Desember 2026

Revisi v1.2 melengkapi akses sumber Tahap 03 dengan 03-Technology-Stack-and-ADR.md dan 03-Testing-Security-and-Performance-Architecture.md; memperbarui source inventory, audit UX-AUD-030, pemetaan ADR dan test, target QA/performance, serta handover. Seluruh ID, prioritas, requirement, scope, UDR-001–022, keputusan visual dan aset v1.1 dipertahankan. Catatan v1.1 tetap merupakan rekaman persetujuan historis; v1.2 disetujui pengguna pada 10 Desember 2026 dengan status Approved (with limitations). Tidak ada implementasi, pengujian aplikasi, user study, graph spike pass, benchmark, atau deployment yang diklaim.

## Final approval v1.2 — 10 Desember 2026

Persetujuan pengguna: “Oke. Saya Approve ini”. Revisi rekonsiliasi Tahap 03 disahkan sebagai baseline Tahap 04 v1.2 **Approved (with limitations)**. Finalisasi ini administratif; versi tetap v1.2, seluruh keputusan UDR-001–022 dan ADR-001–019, requirement, ID, prioritas, grammar, model, algoritma, kontrak, lifecycle, scope dan aset tidak berubah. Readiness tetap **Ready with Limitations**. UX-AUD-030 ditutup hanya untuk kelengkapan akses sumber; bukti runtime/QA tetap terbuka. Arsip bukti terpisah `03-Verification-Evidence.zip` belum tersedia untuk pemeriksaan ulang; hasil matematis dan graph spike terdahulu tetap berstatus sebagaimana terdokumentasi, bukan hasil uji baru. Tidak ada Change Request atau implementasi baru. Tahap 05–10 tetap Pending; persetujuan ini bukan instruksi memulai Tahap 05.
