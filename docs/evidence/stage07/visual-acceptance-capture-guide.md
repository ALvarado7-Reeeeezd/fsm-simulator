# Stage 07 — Visual Acceptance Capture Guide

FSM Simulator v0.7.0 | 10 December 2026

Purpose: collect real-browser visual evidence for the remaining graph acceptance criteria. The app runtime and three Playwright E2E scenarios have already passed; this guide is for the visual details not asserted by those tests.

## Start the app

From the project root:

```powershell
npm ci
npm run dev
```

Open the local Vite URL shown in the terminal (normally `http://localhost:5173`).

Use Windows Snipping Tool (`Win + Shift + S`) or the browser screenshot feature. Keep the graph toolbar and state/transition textual alternative visible where possible.

## Capture set

| Suggested file name | Setup / action | Acceptance evidence |
|---|---|---|
| `visual-01-dfa-a-initial.png` | Select DFA; paste Fixture A below; set word `01`; Create Automaton | All Q nodes, normal/final state notation, initial arrow, transition directions and loops (AC-012/013/014) |
| `visual-02-nfa-b-initial.png` | Select NFA; paste Fixture B below; set word `ab`; Create Automaton | NFA graph branches and all B transitions/loops (AC-014) |
| `visual-03-nfa-b-after-a.png` | From Fixture B, Start then Step Forward once | `s` and `f` should both be active/highlighted (AC-024) |
| `visual-04-nfa-b-empty-after-b.png` | Change word to `ba`; Start then Step Forward once | Active set is `∅`; no node remains highlighted; status remains RUNNING until the final symbol is consumed (AC-024) |
| `visual-05-zoom-effect.png` | On DFA A or NFA B, capture before and after one Zoom In action | The graph viewport visibly changes scale while preserving graph semantics (AC-015) |
| `visual-06-one-state-initial-final.png` | Paste the one-state fixture below and Create Automaton | Exactly one mathematical state, initial arrow, final double circle (AC-012/013) |

For AC-015, an additional short screen recording of background pan or state drag is useful. If dragging `q₀`, confirm the initial arrow anchor follows it. Do not move a node into a position that hides the labels.

## Fixture A — DFA

```text
#states
q0
q1
#initial
q0
#accepting
q1
#alphabet
0
1
#transitions
q0:0>q0
q0:1>q1
q1:0>q0
q1:1>q1
```

## Fixture B — NFA

```text
#states
s
f
#initial
s
#accepting
f
#alphabet
a
b
#transitions
s:a>s,f
f:b>f
```

## One-state initial-final fixture

```text
#states
q0
#initial
q0
#accepting
q0
#alphabet
#transitions
```

## Review checklist

- [ ] Every state in Q appears exactly once.
- [ ] Every state in F has a double circle; non-final states do not.
- [ ] Initial arrow terminates at q₀ and does not create a mathematical state.
- [ ] All A/B transitions appear with correct direction and symbol labels.
- [ ] Self-loops are visible and labels do not overlap important graph elements.
- [ ] NFA branch from `s` on `a` reaches both `s` and `f`.
- [ ] After `a`, both `s` and `f` are visibly highlighted.
- [ ] After first `b` from the start of word `ba`, the active set is empty and all nodes return to inactive color.
- [ ] Zoom visibly changes graph scale; pan or drag changes the viewport/node position without changing FSM semantics.
- [ ] Initial arrow anchor follows q₀ when q₀ is dragged.
- [ ] Graph remains usable at the 360 px and 1280 px viewport sizes.

Upload the captured images (and optional recording) for review. Do not mark AC-012–015 or AC-024 Passed until the relevant evidence is inspected against the SRS wording.
