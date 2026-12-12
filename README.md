# FSM Simulator

**Interactive Deterministic Finite Automata (DFA) and Nondeterministic Finite Automata (NFA) Simulator**

FSM Simulator is a web-based educational application designed to help students understand, construct, visualize, and simulate Finite State Machines (FSM), particularly Deterministic Finite Automata (DFA) and Nondeterministic Finite Automata (NFA).

The application provides a structured environment for defining automata, validating their formal specifications, visualizing state-transition diagrams, and observing how input strings are processed step by step.

Built for learning **Formal Languages and Automata Theory**, FSM Simulator connects mathematical concepts with interactive visual representations.

---

## Table of Contents

- [Overview](#overview)
- [Key Features](#key-features)
- [Supported Automata](#supported-automata)
- [How It Works](#how-it-works)
- [Input Definition Format](#input-definition-format)
- [Example Automata](#example-automata)
- [Getting Started](#getting-started)
- [Available Commands](#available-commands)
- [Project Structure](#project-structure)
- [Technology Stack](#technology-stack)
- [Documentation](#documentation)
- [Limitations](#limitations)
- [Deployment](#deployment)

---

## Overview

A Finite State Machine is a mathematical model of computation consisting of a finite set of states, an input alphabet, a transition function, an initial state, and a set of accepting states.

FSM Simulator allows users to define these components manually and observe how an automaton processes an input string.

A machine is represented by the formal five-tuple:

\[
M = (Q, \Sigma, \delta, q_0, F)
\]

Where:

| Symbol | Description |
|---|---|
| \(Q\) | Finite set of states |
| \(\Sigma\) | Input alphabet |
| \(\delta\) | Transition function |
| \(q_0\) | Initial state |
| \(F\) | Set of accepting states |

Rather than requiring users to calculate every transition manually, the simulator provides an interactive interface that visualizes the automaton's behavior and its execution process.

The application is intended for educational use, algorithm exploration, and understanding the fundamental concepts of finite automata.

## Key Features

### 1. Automata Definition Editor

Define an automaton using five structured components:

- States (Q)
- Input Alphabet (Σ)
- Transition Function (δ)
- Initial State (q₀)
- Accepting States (F)

The editor provides a structured text-based input format with syntax and semantic validation.

### 2. DFA and NFA Validation

Select the automaton type explicitly before creating a machine.

The simulator validates:

- Required definition sections.
- State and alphabet declarations.
- Initial and accepting state references.
- Transition references.
- DFA determinism and transition completeness.
- NFA transition behavior.

Invalid definitions are reported as validation errors rather than being treated as rejected input strings.

### 3. Interactive State Diagram

Visualize the automaton as a directed graph.

The graph includes:

- Circular state nodes.
- Double-circle accepting states.
- Initial-state indicators.
- Directed transition edges.
- Transition labels.
- Self-loop transitions.
- Visual highlighting of active states.

The graph also provides zoom and fit controls.

### 4. Step-by-Step String Simulation

Enter an input string and observe how the automaton processes it.

Available simulation controls:

| Control | Function |
|---|---|
| Start | Initialize the simulation |
| Step Forward | Process the next input symbol |
| Step Backward | Return to the previous simulation state |
| Run All | Process all remaining input symbols |
| Reset | Clear the current simulation session |

The interface displays the current reading position, consumed and unconsumed symbols, active states, and simulation result.

### 5. Execution Visualization

During simulation, users can observe:

- Current input position.
- Symbols already processed.
- Remaining input symbols.
- Current active state or state set.
- State transitions.
- Final acceptance or rejection result.

This makes it easier to understand the relationship between the transition function and the resulting automaton behavior.

---

## Supported Automata

### Deterministic Finite Automaton (DFA)

A DFA has exactly one transition destination for every combination of state and input symbol.

Its transition function is:

\[
\delta: Q \times \Sigma \rightarrow Q
\]

The simulator validates that a DFA is:

- Deterministic.
- Complete.
- Defined using valid states and alphabet symbols.

Incomplete or nondeterministic transition definitions are rejected during validation.

The simulator does not automatically create sink states to repair incomplete DFA definitions.

### Nondeterministic Finite Automaton (NFA)

An NFA can have:

- Multiple destinations for the same state and input symbol.
- No destination for a particular state and input symbol.

Its transition function is:

\[
\delta: Q \times \Sigma \rightarrow \mathcal{P}(Q)
\]

During simulation, the application maintains a set of active states and calculates the next active-state set for each input symbol.

An input string is accepted if at least one active state belongs to the accepting-state set after the entire input has been processed.

### Supported Scope

| Automaton Type | Support |
|---|---|
| DFA | Supported |
| NFA | Supported |
| ε-NFA | Not supported |
| Pushdown Automaton (PDA) | Not supported |
| Turing Machine | Not supported |

The simulator focuses on standard DFA and NFA without epsilon transitions.

---

## How It Works

The application follows a structured processing pipeline:

1. **Machine Selection** — Select DFA or NFA.
2. **Definition Input** — Enter the five formal components.
3. **Parsing** — Convert the text definition into structured data.
4. **Validation** — Check syntax and mathematical consistency.
5. **Graph Generation** — Generate the state-transition diagram.
6. **Input Validation** — Verify that the input string belongs to the defined alphabet.
7. **Simulation** — Execute the transition function step by step.
8. **Result Evaluation** — Determine whether the input string is accepted or rejected.

The simulation engine separates automata computation from graph visualization. The graph represents the machine's structure, while the simulation engine determines its mathematical behavior.

---

## Input Definition Format

FSM Simulator uses a five-section text format.

Each section must have its corresponding header:

| Section | Header | Description |
|---|---|---|
| States | `#states` | Defines all states |
| Initial | `#initial` | Defines exactly one initial state |
| Accepting | `#accepting` | Defines accepting states |
| Alphabet | `#alphabet` | Defines input symbols |
| Transitions | `#transitions` | Defines state transitions |

The five headers are case-sensitive and must each appear exactly once. Their order can vary.

### Transition Syntax

The general transition format is:

```text
source:symbol>destination
```

For an NFA with multiple destinations:

```text
source:symbol>destination1,destination2
```

State names can contain ASCII letters, digits, and underscores. Input symbols consist of one ASCII alphanumeric character.

### Input Format Rules

- Each state, alphabet symbol, and accepting state is declared on a separate line.
- The initial section must contain exactly one state.
- The accepting-state section may be empty.
- The alphabet and transition sections may be empty when mathematically valid.
- State names are case-sensitive.
- Spaces around transition separators are allowed.
- Blank lines are ignored.
- Comments are not supported.
- Epsilon transitions using `$` or `ε` are not supported.

---

## Example Automata

### Example 1: DFA — Binary Strings Ending in 1

This DFA accepts binary strings whose last symbol is `1`.

**Definition:**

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

**Expected behavior:**

| Input | Result | Explanation |
|---|---|---|
| `1` | ACCEPTED | Ends in 1 |
| `01` | ACCEPTED | Ends in 1 |
| `101` | ACCEPTED | Ends in 1 |
| `0` | REJECTED | Ends in 0 |
| `100` | REJECTED | Ends in 0 |
| `1110` | REJECTED | Ends in 0 |

### Example 2: NFA — Language a⁺b*

This NFA accepts one or more `a` symbols followed by zero or more `b` symbols.

**Definition:**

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

The transition `s:a>s,f` represents nondeterministic branching into two possible states.

**Expected behavior:**

| Input | Result | Explanation |
|---|---|---|
| `a` | ACCEPTED | One or more a |
| `aa` | ACCEPTED | Multiple a |
| `ab` | ACCEPTED | a followed by b |
| `aabbb` | ACCEPTED | Multiple a followed by b |
| `b` | REJECTED | Must begin with a |
| `ba` | REJECTED | Invalid sequence |

These examples illustrate the difference between deterministic and nondeterministic transition behavior.

---

## Getting Started

### Prerequisites

Make sure the following tools are installed:

| Requirement | Version |
|---|---|
| Node.js | `>=22.12 <23` |
| npm | Compatible with the installed Node.js version |
| Git | Recommended |
| Modern web browser | Chrome, Edge, Firefox, or equivalent |

Check your Node.js and npm versions:

```bash
node --version
npm --version
```

Make sure the Node.js version satisfies the project requirement.

### 1. Clone the Repository

```bash
git clone https://github.com/ALvarado7-Reeeeezd/fsm-simulator.git
```

Navigate to the project directory:

```bash
cd fsm-simulator
```

### 2. Install Dependencies

Install the exact dependencies recorded in `package-lock.json`:

```bash
npm ci
```

Wait until the installation process finishes.

### 3. Run the Development Server

Start the Vite development server:

```bash
npm run dev
```

Vite will display a local development URL in the terminal, typically:

```text
http://localhost:5173/
```

Open the displayed URL in your web browser.

The application is now ready to use.

### 4. Stop the Development Server

To stop the development server, press:

```text
Ctrl + C
```

---

## Using the Simulator

Follow these steps to simulate an automaton:

1. Open FSM Simulator in your browser.
2. Select the desired machine type: DFA or NFA.
3. Enter the automaton definition using the five required sections.
4. Click the Create control to parse and validate the definition.
5. Review any syntax or semantic validation errors.
6. If the definition is valid, inspect the generated state-transition graph.
7. Enter an input string using symbols from the defined alphabet.
8. Click Start to initialize the simulation.
9. Use Step Forward or Run All to process the input.
10. Use Step Backward to inspect previous execution states.
11. Review the final acceptance or rejection result.
12. Use Reset to start another simulation with the existing definition.

**Important:** An invalid input symbol produces an input validation error. It is different from a valid input string that is rejected by the automaton.

An empty input string is also valid and can be evaluated by the simulator.

---

## Available Commands

The project provides the following npm scripts:

| Command | Description |
|---|---|
| `npm run dev` | Start the development server |
| `npm run build` | Generate the production build |
| `npm run preview` | Preview the production build locally |
| `npm test` | Run Vitest tests |
| `npm run test:native` | Run native Node.js tests |
| `npm run test:e2e` | Run Playwright end-to-end tests |
| `npm run demo` | Execute DFA/NFA demonstration examples |
| `npm run benchmark` | Run Core FSM computational benchmarks |

### Run Automated Tests

Run the native test suite:

```bash
npm run test:native
```

Run Vitest:

```bash
npm test
```

### Run Browser End-to-End Tests

Install the Playwright Chromium browser if it has not been installed:

```bash
npx playwright install chromium
```

Then execute:

```bash
npm run test:e2e
```

The Playwright configuration starts the Vite development server automatically for browser tests.

### Generate a Production Build

Run:

```bash
npm run build
```

Vite generates the production output in:

```text
dist/
```

### Preview the Production Build

Run:

```bash
npm run preview
```

Open the local URL displayed by Vite to inspect the production build.

---

## Project Structure

The application uses a modular architecture that separates automata computation, application logic, graph visualization, and user interface components.

```text
fsm-simulator/
│
├── docs/
│   ├── index.md
│   ├── user-guide.md
│   ├── installation-guide.md
│   ├── input-format-and-grammar.md
│   ├── fsm-theory-and-algorithms.md
│   ├── system-architecture.md
│   ├── developer-guide.md
│   └── ...
│
├── src/
│   ├── main.js
│   │
│   ├── core/
│   │   ├── limits.js
│   │   ├── model.js
│   │   ├── parser.js
│   │   ├── validator.js
│   │   ├── tokenizer.js
│   │   └── simulation.js
│   │
│   ├── app/
│   │   ├── controller.js
│   │   └── selectors.js
│   │
│   ├── graph/
│   │   ├── adapter.js
│   │   └── renderer.js
│   │
│   └── ui/
│       ├── view.js
│       └── styles.css
│
├── tests/
│   ├── unit/
│   ├── integration/
│   └── e2e/
│
├── index.html
├── package.json
├── package-lock.json
├── vite.config.js
├── vitest.config.js
├── playwright.config.js
├── .gitignore
└── README.md
```

### Main Modules

| Module | Responsibility |
|---|---|
| `core/parser.js` | Parse the automaton definition |
| `core/validator.js` | Validate syntax and semantic rules |
| `core/model.js` | Represent the validated machine |
| `core/tokenizer.js` | Validate and tokenize input strings |
| `core/simulation.js` | Execute DFA and NFA transitions |
| `app/controller.js` | Coordinate application operations |
| `app/selectors.js` | Derive application state for the UI |
| `graph/adapter.js` | Convert machine data into graph data |
| `graph/renderer.js` | Render the automaton graph |
| `ui/view.js` | Manage interface rendering |
| `main.js` | Initialize and connect application modules |

---

## Technology Stack

FSM Simulator is built using the following technologies:

| Technology | Version | Purpose |
|---|---|---|
| HTML5 | — | Application structure |
| CSS3 | — | Styling and responsive interface |
| JavaScript ES Modules | — | Application logic |
| Node.js | `>=22.12 <23` | Development runtime |
| Vite | `8.4.2` | Development server and production bundler |
| Cytoscape.js | `3.35.0` | State-transition graph visualization |
| Vitest | `5.1.2` | Unit and integration testing |
| Playwright | `1.65.2` | Browser end-to-end testing |

The application runs primarily on the client side and does not require a dedicated application backend, user authentication, or a database.

---

## Documentation

Additional technical and user documentation is available in the `docs/` directory.

| Document | Description |
|---|---|
| [Documentation Index](docs/index.md) | Overview of project documentation |
| [User Guide](docs/user-guide.md) | Detailed instructions for using the simulator |
| [Installation Guide](docs/installation-guide.md) | Installation, development, build, and testing |
| [Input Format and Grammar](docs/input-format-and-grammar.md) | Formal definition syntax and input rules |
| [FSM Theory and Algorithms](docs/fsm-theory-and-algorithms.md) | Mathematical foundations and simulation algorithms |
| [System Architecture](docs/system-architecture.md) | Application architecture and data flow |
| [Developer Guide](docs/developer-guide.md) | Source code organization and development practices |
| [Testing and QA](docs/testing-and-qa-report.md) | Test documentation |
| [Requirements Traceability](docs/requirements-traceability.md) | Requirement and implementation references |
| [Known Limitations](docs/known-limitations.md) | Supported scope and technical limitations |
| [References](docs/references.md) | Technical references and dependencies |

---

## Limitations

The current application focuses on standard finite automata.

The following capabilities are outside its supported scope:

- Epsilon transitions (ε-transitions).
- Epsilon-NFA simulation.
- Pushdown Automata (PDA).
- Turing Machines.
- User accounts and authentication.
- Database-backed user data.
- Real-time collaborative editing.

The input definition format uses five explicit sections and supports ASCII alphanumeric input symbols and state identifiers as described in the input grammar documentation.

---

## Deployment

FSM Simulator can be deployed as a static web application.

For Netlify deployment, use the following build configuration:

| Setting | Value |
|---|---|
| Repository | `ALvarado7-Reeeeezd/fsm-simulator` |
| Production branch | `main` |
| Build command | `npm run build` |
| Publish directory | `dist` |
| Node.js version | `22.12.0` |

To deploy through Netlify:

1. Sign in to Netlify.
2. Choose **Add new project** and import an existing Git repository.
3. Connect your GitHub account if necessary.
4. Select `ALvarado7-Reeeeezd/fsm-simulator`.
5. Select the `main` production branch.
6. Configure the build command and publish directory as specified above.
7. Set the `NODE_VERSION` environment variable to `22.12.0`.
8. Start the deployment.

Once repository integration and deployment are configured, subsequent pushes to the production branch can trigger automatic deployments.

---

**FSM Simulator**

An interactive learning tool for understanding and exploring Deterministic and Nondeterministic Finite Automata.

Built for learning Formal Languages and Automata Theory.