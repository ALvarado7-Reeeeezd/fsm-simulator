# Stage 07 — Runtime Archive Audit

FSM Simulator v0.7.0 | 10 December 2026

## Archive integrity

- Submitted archive: `fsm-simulator-stage-07-runtime-verified.zip`.
- Size: 3,168,800 bytes.
- ZIP CRC test: passed; no corrupt member reported.
- Entries: 193 files.
- `node_modules/`, `dist/`, and `.git/`: absent.
- `package-lock.json`: present; lockfileVersion 3; 67 package records.
- `test-results/.last-run.json`: present; status `passed`; failedTests empty.

The original submitted archive used backslash path separators in ZIP member names. This audit package normalizes member paths to forward slashes for better cross-platform ZIP interoperability, without changing file contents.

## Lockfile consistency

- `package.json` and lockfile root metadata agree on package name/version, Node engine, and direct dependency versions.
- `cytoscape`: 3.35.0
- `vite`: 8.4.2
- `vitest`: 5.1.2
- `@playwright/test`: 1.65.2
- Lockfile SHA-256: `ab4d0f04d998ba501774eee6c10ca62949670318f3dfecb6289f3e210fc403c1`

The project owner reported a successful `npm ci`, 40 packages added, 41 audited, and zero vulnerabilities. The local runtime transcript is summarized in `runtime-verification-2026-12-10.md`.

## Source preservation comparison

The submitted archive was compared against `fsm-simulator-stage-06 (1).zip`, normalizing the original `fsm-simulator/` root prefix:

- Stage 06 baseline files: 158.
- Missing original files: 0.
- Byte-identical original files: 155.
- Intentional modified originals: 3 — `README.md`, `package.json`, `src/main.js`.
- Additional Stage 07 files: 35.

The six `src/core/*` files and existing Stage 05/06 controller, selectors, view, CSS, HTML, design assets, and tests remain preserved byte-for-byte according to this comparison.

## Current archive status

The runtime-verified archive is structurally valid and contains the lockfile and runtime success marker. The refreshed audit ZIP also includes corrected Stage 07 status documentation, the runtime verification record, the archive audit record, and independent native/static/syntax/demo rerun logs in `docs/evidence/stage07/`.

This archive audit does not constitute approval of visual acceptance criteria or Stage 07 as a whole.


## Refreshed audit package

- Final archive: `fsm-simulator-stage-07-runtime-audited.zip`.
- Final archive entries: 200.
- Original owner-uploaded archive entries: 193.
- Seven audit/evidence files were added: runtime verification summary, archive audit, visual acceptance capture guide, independent native rerun, static audit rerun, JS syntax rerun, and core demo rerun.
- Final archive uses standard forward-slash ZIP member paths (0 backslash paths).
- Final archive passes CRC validation and clean extraction; the extracted native suite again passed 155/155.
- The final audit archive excludes `node_modules/`, `dist/`, and `.git/`.
