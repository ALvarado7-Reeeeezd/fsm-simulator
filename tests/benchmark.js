
import os from 'node:os';
import {performance} from 'node:perf_hooks';

import {parseDefinition} from '../src/core/parser.js';
import {validateMachine} from '../src/core/validator.js';
import * as Simulation from '../src/core/simulation.js';
import {buildGraphData} from '../src/graph/adapter.js';

const WARMUPS = 5;
const REPS = 30;
const REVISION = Object.freeze({model: 0, input: 0});

function unwrap(result) {
  if (!result?.ok) {
    throw new Error(JSON.stringify(result?.diagnostics ?? result));
  }
  return result.value;
}

function definition(machine) {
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
    ...machine.edges.map(([source, symbol, target]) => `${source}:${symbol}>${target}`)
  ].join('\n');
}

function makeDfa({stateCount, alphabet}) {
  const states = Array.from({length: stateCount}, (_, i) => `q${i}`);
  const edges = [];

  for (let stateIndex = 0; stateIndex < stateCount; stateIndex++) {
    for (let symbolIndex = 0; symbolIndex < alphabet.length; symbolIndex++) {
      const targetIndex = (stateIndex + symbolIndex + 1) % stateCount;
      edges.push([states[stateIndex], alphabet[symbolIndex], states[targetIndex]]);
    }
  }

  return {
    type: 'DFA',
    states,
    alphabet,
    initial: states[0],
    accepting: [states[stateCount - 1]],
    edges
  };
}

function makeNfa({stateCount, alphabet, destinationsPerPair, offsets}) {
  const states = Array.from({length: stateCount}, (_, i) => `q${i}`);
  const edges = [];

  for (let stateIndex = 0; stateIndex < stateCount; stateIndex++) {
    for (let symbolIndex = 0; symbolIndex < alphabet.length; symbolIndex++) {
      for (let j = 0; j < destinationsPerPair; j++) {
        const offset = offsets?.[j] ?? j;
        const targetIndex = (stateIndex + symbolIndex + offset) % stateCount;
        edges.push([states[stateIndex], alphabet[symbolIndex], states[targetIndex]]);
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

function repeatedWord(alphabet, length) {
  return Array.from({length}, (_, i) => alphabet[i % alphabet.length]).join('');
}

const smallDfa = {
  type: 'DFA',
  states: ['q0', 'q1'],
  alphabet: ['0', '1'],
  initial: 'q0',
  accepting: ['q1'],
  edges: [
    ['q0', '0', 'q0'],
    ['q0', '1', 'q1'],
    ['q1', '0', 'q0'],
    ['q1', '1', 'q1']
  ]
};

const smallNfa = {
  type: 'NFA',
  states: ['s', 'f'],
  alphabet: ['a', 'b'],
  initial: 's',
  accepting: ['f'],
  edges: [
    ['s', 'a', 's'],
    ['s', 'a', 'f'],
    ['f', 'b', 'f']
  ]
};

const datasets = [
  {
    name: 'small-dfa',
    pattern: 'small',
    machine: smallDfa,
    word: '0101010101'
  },
  {
    name: 'small-nfa',
    pattern: 'small',
    machine: smallNfa,
    word: 'ababababab'
  },
  {
    name: 'medium-dfa',
    pattern: 'medium',
    machine: makeDfa({
      stateCount: 20,
      alphabet: ['a', 'b', 'c', 'd']
    }),
    word: repeatedWord(['a', 'b', 'c', 'd'], 500)
  },
  {
    name: 'medium-nfa',
    pattern: 'medium',
    machine: makeNfa({
      stateCount: 20,
      alphabet: ['a', 'b', 'c', 'd'],
      destinationsPerPair: 3,
      offsets: [0, 7, 13]
    }),
    word: repeatedWord(['a', 'b', 'c', 'd'], 500)
  },
  {
    name: 'stress-dfa',
    pattern: 'stress',
    machine: makeDfa({
      stateCount: 100,
      alphabet: ['0', '1', '2', '3', '4', '5', '6', '7', '8', '9']
    }),
    word: repeatedWord(['0', '1', '2', '3', '4', '5', '6', '7', '8', '9'], 2000)
  },
  {
    name: 'stress-nfa',
    pattern: 'stress',
    machine: makeNfa({
      stateCount: 100,
      alphabet: ['a', 'b'],
      destinationsPerPair: 50,
      offsets: Array.from({length: 50}, (_, i) => i)
    }),
    word: repeatedWord(['a', 'b'], 2000)
  }
];

function percentile(sorted, p) {
  const rank = Math.max(1, Math.ceil((p / 100) * sorted.length));
  return sorted[rank - 1];
}

function median(sorted) {
  const middle = Math.floor(sorted.length / 2);

  return sorted.length % 2 === 0
    ? (sorted[middle - 1] + sorted[middle]) / 2
    : sorted[middle];
}

function measure({dataset, metric, prepare = () => undefined, run}) {
  for (let i = 0; i < WARMUPS; i++) {
    run(prepare());
  }

  const samples = [];

  for (let i = 0; i < REPS; i++) {
    const context = prepare();
    const start = performance.now();

    run(context);

    samples.push(performance.now() - start);
  }

  samples.sort((a, b) => a - b);

  console.log(JSON.stringify({
    record: 'measurement',
    dataset: dataset.name,
    metric,
    warmups: WARMUPS,
    reps: REPS,
    medianMs: Number(median(samples).toFixed(3)),
    p95Ms: Number(percentile(samples, 95).toFixed(3))
  }));
}

function prepareDataset(dataset) {
  const raw = definition(dataset.machine);
  const tokens = Array.from(dataset.word);

  const parsed = unwrap(parseDefinition(raw));
  const model = unwrap(validateMachine(parsed, dataset.machine.type));

  if (
    dataset.machine.states.length > 100 ||
    tokens.length > 2000
  ) {
    throw new Error(`Dataset ${dataset.name} exceeds approved limits`);
  }

  return {raw, parsed, model, tokens};
}

const cpu = os.cpus()[0];

console.log(JSON.stringify({
  record: 'environment',
  node: process.version,
  platform: `${os.type()} ${os.release()}`,
  arch: os.arch(),
  cpu: cpu?.model ?? 'unknown',
  logicalCpus: os.cpus().length,
  totalMemoryGiB: Number((os.totalmem() / (1024 ** 3)).toFixed(2)),
  warmups: WARMUPS,
  reps: REPS
}));

for (const dataset of datasets) {
  const prepared = prepareDataset(dataset);
  const {raw, parsed, model, tokens} = prepared;

  console.log(JSON.stringify({
    record: 'dataset',
    name: dataset.name,
    pattern: dataset.pattern,
    type: dataset.machine.type,
    states: dataset.machine.states.length,
    alphabet: dataset.machine.alphabet.length,
    triples: dataset.machine.edges.length,
    tokens: tokens.length
  }));

  // 1. Parsing benchmark
  measure({
    dataset,
    metric: 'parse',
    run: () => unwrap(parseDefinition(raw))
  });

  // 2. Validation benchmark
  measure({
    dataset,
    metric: 'validate',
    run: () => unwrap(validateMachine(parsed, dataset.machine.type))
  });

  // 3. Parsing + validation benchmark
  measure({
    dataset,
    metric: 'parse-validate',
    run: () => {
      const freshParsed = unwrap(parseDefinition(raw));
      unwrap(validateMachine(freshParsed, dataset.machine.type));
    }
  });

  // 4. Simulation initialization benchmark
  measure({
    dataset,
    metric: 'start',
    run: () => unwrap(
      Simulation.startSimulation(model, tokens, REVISION)
    )
  });

  // 5. Forward step benchmark
  measure({
    dataset,
    metric: 'forward-core',
    prepare: () => unwrap(
      Simulation.startSimulation(model, tokens, REVISION)
    ),
    run: session => unwrap(
      Simulation.stepForward(session, REVISION)
    )
  });

  // 6. Backward step benchmark
  measure({
    dataset,
    metric: 'backward-core',
    prepare: () => {
      const session = unwrap(
        Simulation.startSimulation(model, tokens, REVISION)
      );

      unwrap(Simulation.stepForward(session, REVISION));

      return session;
    },
    run: session => unwrap(
      Simulation.stepBackward(session, REVISION)
    )
  });

  // 7. Run All benchmark
  measure({
    dataset,
    metric: 'run-all-core',
    prepare: () => unwrap(
      Simulation.startSimulation(model, tokens, REVISION)
    ),
    run: session => {
      unwrap(Simulation.runAll(session, REVISION));

      const snapshot = Simulation.getSnapshot(session);

      if (snapshot?.position !== tokens.length) {
        throw new Error(
          `Run All did not reach the final token for ${dataset.name}`
        );
      }
    }
  });

  // 8. Graph adapter benchmark
  measure({
    dataset,
    metric: 'graph-adapter',
    run: () => buildGraphData(model, 0)
  });

  // 9. Complete core pipeline benchmark
  measure({
    dataset,
    metric: 'core-pipeline',
    run: () => {
      const freshParsed = unwrap(parseDefinition(raw));

      const freshModel = unwrap(
        validateMachine(freshParsed, dataset.machine.type)
      );

      const session = unwrap(
        Simulation.startSimulation(freshModel, tokens, REVISION)
      );

      unwrap(Simulation.runAll(session, REVISION));

      const snapshot = Simulation.getSnapshot(session);

      if (snapshot?.position !== tokens.length) {
        throw new Error(
          `Core pipeline did not reach the final token for ${dataset.name}`
        );
      }
    }
  });
}