import {test} from '../fixtures/test-api.js';
import assert from 'node:assert/strict';
import {buildGraphData} from '../../src/graph/adapter.js';
import {parseDefinition} from '../../src/core/parser.js';
import {validateMachine} from '../../src/core/validator.js';
import {A, Aplus, B, Bunion, model} from '../fixtures/machines.js';

const stateNodes = graph => graph.nodes.filter(node => node.kind === 'state');
const transitionEdges = graph => graph.edges.filter(edge => edge.kind === 'transition');
const expandedTriples = graph => transitionEdges(graph)
  .flatMap(edge => edge.symbols.map(symbol => [edge.source, symbol, edge.target]));
const modelTriples = machine => machine.states.flatMap(source => machine.alphabet.flatMap(symbol =>
  machine.targets(source, symbol).map(target => [source, symbol, target])));
const mappedTriples = graph => {
  const byNode = new Map(stateNodes(graph).map(node => [node.id, node.stateId]));
  return expandedTriples(graph).map(([source, symbol, target]) => [byNode.get(source), symbol, byNode.get(target)]);
};

function fixtureWithUnreachable() {
  const machine = {
    type: 'NFA', states: ['s', 'f', 'u'], alphabet: ['a', 'b'], initial: 's',
    accepting: ['f'], edges: [['s', 'a', 's'], ['s', 'a', 'f'], ['f', 'b', 'f']]
  };
  return model(machine);
}

test('ADAPTER-01 Fixture A maps two real states, initial arrow and all four transitions', () => {
  const graph = buildGraphData(model(A), 7);
  assert.equal(stateNodes(graph).length, 2);
  assert.equal(graph.nodes.filter(node => node.kind === 'initial-anchor').length, 1);
  assert.equal(graph.edges.filter(edge => edge.kind === 'initial-arrow').length, 1);
  assert.equal(transitionEdges(graph).length, 4);
  assert.deepEqual(mappedTriples(graph), modelTriples(model(A)));
  assert.equal(transitionEdges(graph).filter(edge => edge.source === edge.target).length, 2);
  assert.equal(graph.modelRevision, 7);
});

test('ADAPTER-02 Fixture B preserves both NFA branches and all triples', () => {
  const machine = model(B);
  const graph = buildGraphData(machine, 3);
  assert.equal(stateNodes(graph).length, 2);
  assert.deepEqual(mappedTriples(graph), modelTriples(machine));
  assert.ok(transitionEdges(graph).some(edge => edge.source === 'n0' && edge.target === 'n1' && edge.symbols.includes('a')));
});

test('ADAPTER-03 grouped labels preserve alphabet declaration order', () => {
  const graph = buildGraphData(model(Bunion), 1);
  const grouped = transitionEdges(graph).find(edge => edge.source === 'n1' && edge.target === 'n1');
  assert.deepEqual(grouped.symbols, ['a', 'b']);
  assert.equal(transitionEdges(graph).filter(edge => edge.source === 'n1' && edge.target === 'n1').length, 1);
  assert.deepEqual(mappedTriples(graph), modelTriples(model(Bunion)));
});

test('ADAPTER-04 opposite directions remain separate ordered edges', () => {
  const graph = buildGraphData(model(A), 2);
  assert.ok(transitionEdges(graph).some(edge => edge.source === 'n0' && edge.target === 'n1'));
  assert.ok(transitionEdges(graph).some(edge => edge.source === 'n1' && edge.target === 'n0'));
});

test('ADAPTER-05 unreachable states remain in Q projection', () => {
  const graph = buildGraphData(fixtureWithUnreachable(), 4);
  assert.deepEqual(stateNodes(graph).map(node => node.stateId), ['s', 'f', 'u']);
  assert.ok(stateNodes(graph).some(node => node.stateId === 'u'));
});

test('ADAPTER-06 initial and final same state keeps both graph facts', () => {
  const graph = buildGraphData(model(Aplus), 5);
  const initial = stateNodes(graph).find(node => node.stateId === 'q0');
  const arrow = graph.edges.find(edge => edge.kind === 'initial-arrow');
  assert.equal(initial.final, true);
  assert.equal(arrow.target, initial.id);
  assert.equal(graph.nodes.filter(node => node.kind === 'initial-anchor').length, 1);
});

test('ADAPTER-07 expansion invariant equals every mathematical transition triple', () => {
  for (const machine of [A, Aplus, B, Bunion]) {
    const actual = mappedTriples(buildGraphData(model(machine), 0)).sort((a, b) => JSON.stringify(a).localeCompare(JSON.stringify(b)));
    const expected = modelTriples(model(machine)).sort((a, b) => JSON.stringify(a).localeCompare(JSON.stringify(b)));
    assert.deepEqual(actual, expected);
  }
});

test('ADAPTER-08 rejects invalid revision and non-model input', () => {
  assert.throws(() => buildGraphData({}, 1), /validated MachineModel/);
  assert.throws(() => buildGraphData(model(A), -1), /modelRevision/);
  assert.throws(() => buildGraphData(model(A), 1.5), /modelRevision/);
});

test('ADAPTER-09 user labels never become renderer IDs or selectors', () => {
  const source = {
    type: 'NFA', states: ['__proto__', 'constructor'], alphabet: ['x'],
    initial: '__proto__', accepting: ['constructor'], edges: [['__proto__', 'x', 'constructor']]
  };
  const graph = buildGraphData(model(source), 9);
  assert.deepEqual(stateNodes(graph).map(node => node.id), ['n0', 'n1']);
  assert.deepEqual(stateNodes(graph).map(node => node.stateId), ['__proto__', 'constructor']);
  assert.ok(graph.edges.every(edge => edge.id !== '__proto__' && edge.id !== 'constructor'));
});

test('ADAPTER-10 output is detached and immutable; model remains unchanged', () => {
  const machine = model(A);
  const before = modelTriples(machine);
  const graph = buildGraphData(machine, 11);
  assert.ok(Object.isFrozen(graph));
  assert.ok(Object.isFrozen(graph.nodes));
  assert.ok(Object.isFrozen(graph.nodes[0]));
  assert.ok(Object.isFrozen(graph.edges));
  assert.ok(Object.isFrozen(graph.edges[0].symbols));
  assert.deepEqual(modelTriples(machine), before);
  assert.throws(() => graph.nodes.push({id: 'n9'}), TypeError);
});


test('ADAPTER-11 maximum approved graph boundary preserves all 10,000 transition triples', () => {
  const states = Array.from({length: 100}, (_, i) => `q${String(i).padStart(2, '0')}`);
  const alphabet = [...'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789'];
  const transitions = [];
  let doubledPairs = 0;
  for (let i = 0; i < states.length; i++) {
    for (let j = 0; j < alphabet.length; j++) {
      const targets = [states[(i + j) % states.length]];
      if (doubledPairs < 3800) {
        targets.push(states[(i + j + 1) % states.length]);
        doubledPairs++;
      }
      transitions.push(`${states[i]}:${alphabet[j]}>${targets.join(',')}`);
    }
  }
  const raw = ['#states', ...states, '#initial', states[0], '#accepting', states[99],
    '#alphabet', ...alphabet, '#transitions', ...transitions].join('\n');
  const parsed = parseDefinition(raw);
  assert.equal(parsed.ok, true, JSON.stringify(parsed.diagnostics));
  const validated = validateMachine(parsed.value, 'NFA');
  assert.equal(validated.ok, true, JSON.stringify(validated.diagnostics));

  const machine = validated.value;
  const graph = buildGraphData(machine, 42);
  assert.equal(stateNodes(graph).length, 100);
  assert.equal(graph.nodes.length, 101, 'only one visual anchor is added');
  assert.equal(graph.edges.filter(edge => edge.kind === 'initial-arrow').length, 1);
  assert.equal(expandedTriples(graph).length, 10000);
  assert.deepEqual(mappedTriples(graph).sort((a, b) => JSON.stringify(a).localeCompare(JSON.stringify(b))),
    modelTriples(machine).sort((a, b) => JSON.stringify(a).localeCompare(JSON.stringify(b))));
});
