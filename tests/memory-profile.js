
import os from 'node:os';

import {parseDefinition} from '../src/core/parser.js';
import {validateMachine} from '../src/core/validator.js';
import * as Simulation from '../src/core/simulation.js';
import {LIMITS} from '../src/core/limits.js';

const REVISION = Object.freeze({model: 0, input: 0});
const REPEATED_CYCLES = 10;
const MIB = 1024 ** 2;

function unwrap(result) {
  if (!result?.ok) {
    throw new Error(
      JSON.stringify(result?.diagnostics ?? result)
    );
  }

  return result.value;
}

// Generate maximum approved NFA stress dataset.
function makeStressNfa() {
  const stateCount = 100;
  const alphabet = ['a', 'b'];
  const destinationsPerPair = 50;

  const offsets = Array.from(
    {length: destinationsPerPair},
    (_, i) => i
  );

  const states = Array.from(
    {length: stateCount},
    (_, i) => `q${i}`
  );

  const edges = [];

  for (let stateIndex = 0; stateIndex < stateCount; stateIndex++) {
    for (
      let symbolIndex = 0;
      symbolIndex < alphabet.length;
      symbolIndex++
    ) {
      for (const offset of offsets) {
        const targetIndex =
          (stateIndex + symbolIndex + offset) % stateCount;

        edges.push([
          states[stateIndex],
          alphabet[symbolIndex],
          states[targetIndex]
        ]);
      }
    }
  }

  return {
    type: 'NFA',
    states,
    alphabet,
    initial: states[0],
    accepting: [states[stateCount - 1]],
    edges
  };
}

// Convert machine into the application's actual input grammar.
function toDefinition(machine) {
  return [
    '#states',
    ...machine.states,
    '#initial',
    machine.initial,
    '#accepting',
    ...machine.accepting,
    '#alphabet',
    ...machine.alphabet,
    '#transitions',
    ...machine.edges.map(
      ([source, symbol, target]) =>
        `${source}:${symbol}>${target}`
    )
  ].join('\n');
}

// Parse and validate the stress dataset.
function prepareFixture() {
  const machine = makeStressNfa();
  const raw = toDefinition(machine);

  const parsed = unwrap(parseDefinition(raw));

  const model = unwrap(
    validateMachine(parsed, machine.type)
  );

  const tokens = Array.from(
    {length: 2000},
    (_, index) =>
      machine.alphabet[index % machine.alphabet.length]
  );

  if (
    machine.states.length > LIMITS.states ||
    machine.edges.length > LIMITS.destinations ||
    tokens.length > LIMITS.tokens
  ) {
    throw new Error(
      'Stress NFA exceeds approved resource limits'
    );
  }

  return {
    model,
    tokens,
    dataset: {
      type: machine.type,
      states: machine.states.length,
      alphabet: machine.alphabet.length,
      transitionTriples: machine.edges.length,
      tokens: tokens.length
    }
  };
}

// Explicit garbage collection.
function collectGarbage() {
  if (typeof global.gc !== 'function') {
    throw new Error(
      'Garbage collector unavailable. ' +
      'Run with --expose-gc.'
    );
  }

  global.gc();
  global.gc();
}

// Capture memory after garbage collection.
function memoryRecord(phase) {
  collectGarbage();

  const memory = process.memoryUsage();

  const record = {
    record: 'memory',
    phase,

    heapUsedMiB: Number(
      (memory.heapUsed / MIB).toFixed(3)
    ),

    heapTotalMiB: Number(
      (memory.heapTotal / MIB).toFixed(3)
    ),

    rssMiB: Number(
      (memory.rss / MIB).toFixed(3)
    ),

    externalMiB: Number(
      (memory.external / MIB).toFixed(3)
    ),

    arrayBuffersMiB: Number(
      ((memory.arrayBuffers ?? 0) / MIB).toFixed(3)
    )
  };

  console.log(JSON.stringify(record));

  return memory.heapUsed;
}

// Verify that Run All reaches the final input position.
function assertCompletedSession(
  session,
  expectedTokens,
  datasetName
) {
  const snapshot = Simulation.getSnapshot(session);

  if (
    !snapshot ||
    snapshot.position !== expectedTokens
  ) {
    throw new Error(
      `Run All did not reach final position for ${datasetName}`
    );
  }

  return {
    position: snapshot.position,
    status: snapshot.status,
    activeStateCount: snapshot.activeStates.length
  };
}

// Run one simulation and release its session handle.
function runAndReleaseCycle(model, tokens, cycle) {
  let session = unwrap(
    Simulation.startSimulation(
      model,
      tokens,
      REVISION
    )
  );

  unwrap(
    Simulation.runAll(session, REVISION)
  );

  const result = assertCompletedSession(
    session,
    tokens.length,
    `repeated-cycle-${cycle}`
  );

  // Reset returns null. Release the old handle.
  Simulation.resetSimulation(session);
  session = null;

  return result;
}

// Require explicit garbage collection support.
if (typeof global.gc !== 'function') {
  throw new Error(
    'Run this script with: ' +
    'node --expose-gc tests/memory-profile.js'
  );
}

// Prepare benchmark data.
const {model, tokens, dataset} = prepareFixture();

const cpu = os.cpus()[0];

// Environment information.
console.log(JSON.stringify({
  record: 'environment',
  node: process.version,
  platform: `${os.type()} ${os.release()}`,
  arch: os.arch(),
  cpu: cpu?.model ?? 'unknown',
  logicalCpus: os.cpus().length,

  totalMemoryGiB: Number(
    (os.totalmem() / (1024 ** 3)).toFixed(2)
  ),

  gcExposed: true,
  repeatedCycles: REPEATED_CYCLES
}));

// Dataset information.
console.log(JSON.stringify({
  record: 'dataset',
  name: 'stress-nfa',
  ...dataset
}));

// ==========================================
// PHASE 1: BASELINE MEMORY
// ==========================================

const baselineHeap = memoryRecord('baseline');

// ==========================================
// PHASE 2: START SIMULATION
// ==========================================

let session = unwrap(
  Simulation.startSimulation(
    model,
    tokens,
    REVISION
  )
);

memoryRecord('after-start');

// ==========================================
// PHASE 3: RUN ALL
// ==========================================

unwrap(
  Simulation.runAll(session, REVISION)
);

const finalResult = assertCompletedSession(
  session,
  tokens.length,
  'stress-nfa'
);

console.log(JSON.stringify({
  record: 'simulation-result',
  ...finalResult
}));

const afterRunAllHeap = memoryRecord('after-run-all');

// ==========================================
// PHASE 4: RESET AND RELEASE SESSION
// ==========================================

const resetResult =
  Simulation.resetSimulation(session);

if (resetResult !== null) {
  throw new Error(
    'resetSimulation must return null'
  );
}

// Release the handle so its WeakMap entry
// can become eligible for garbage collection.
session = null;

const afterResetHeap = memoryRecord('after-reset');

// ==========================================
// PHASE 5: REPEATED MEMORY TEST
// ==========================================

const repeatedHeapSamples = [];

for (
  let cycle = 1;
  cycle <= REPEATED_CYCLES;
  cycle++
) {
  const result = runAndReleaseCycle(
    model,
    tokens,
    cycle
  );

  console.log(JSON.stringify({
    record: 'cycle-result',
    cycle,
    position: result.position,
    status: result.status,
    activeStateCount: result.activeStateCount
  }));

  repeatedHeapSamples.push(
    memoryRecord(`after-reset-cycle-${cycle}`)
  );
}

// ==========================================
// PHASE 6: FINAL SUMMARY
// ==========================================

const firstCycleHeap =
  repeatedHeapSamples[0];

const lastCycleHeap =
  repeatedHeapSamples[
    repeatedHeapSamples.length - 1
  ];

console.log(JSON.stringify({
  record: 'summary',

  baselineHeapMiB: Number(
    (baselineHeap / MIB).toFixed(3)
  ),

  afterRunAllHeapMiB: Number(
    (afterRunAllHeap / MIB).toFixed(3)
  ),

  afterResetHeapMiB: Number(
    (afterResetHeap / MIB).toFixed(3)
  ),

  resetDeltaFromBaselineMiB: Number(
    ((afterResetHeap - baselineHeap) / MIB).toFixed(3)
  ),

  firstCycleHeapMiB: Number(
    (firstCycleHeap / MIB).toFixed(3)
  ),

  lastCycleHeapMiB: Number(
    (lastCycleHeap / MIB).toFixed(3)
  ),

  repeatedCycleDriftMiB: Number(
    ((lastCycleHeap - firstCycleHeap) / MIB).toFixed(3)
  ),

  repeatedCycles: REPEATED_CYCLES,

  thresholdConfigured: false,

  interpretation:
    'Observational profile only. Review heap drift ' +
    'and environment before setting an acceptance threshold.'
}));