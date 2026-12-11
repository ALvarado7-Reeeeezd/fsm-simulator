import {isMachineModel} from '../core/model.js';

/**
 * Project an immutable validated MachineModel into renderer-independent graph data.
 * State and edge IDs are generated from declaration order; user labels are data only.
 * The auxiliary initial anchor is visual-only and is never part of Q.
 */
export function buildGraphData(model, modelRevision) {
  if (!isMachineModel(model)) {
    throw new TypeError('buildGraphData requires a validated MachineModel.');
  }
  if (!Number.isSafeInteger(modelRevision) || modelRevision < 0) {
    throw new TypeError('modelRevision must be a non-negative safe integer.');
  }

  const stateNodeIds = new Map();
  const nodes = model.states.map((stateId, index) => {
    const id = `n${index}`;
    stateNodeIds.set(stateId, id);
    return Object.freeze({
      id,
      kind: 'state',
      stateId,
      label: stateId,
      final: model.isAccepting(stateId)
    });
  });

  const initialNodeId = stateNodeIds.get(model.initial);
  if (!initialNodeId) {
    throw new Error('Validated model has no mapped initial state.');
  }

  nodes.push(Object.freeze({id: 'aux0', kind: 'initial-anchor'}));

  // One visual edge per ordered pair. Iterating Σ in declaration order preserves
  // the approved symbol order in grouped labels.
  const edgeByPair = new Map();
  const edges = [];
  for (const sourceState of model.states) {
    const source = stateNodeIds.get(sourceState);
    for (const symbol of model.alphabet) {
      for (const targetState of model.targets(sourceState, symbol)) {
        const target = stateNodeIds.get(targetState);
        if (!target) throw new Error('Validated model contains an unmapped transition target.');
        const sourceIndex = Number(source.slice(1));
        const targetIndex = Number(target.slice(1));
        const key = `${sourceIndex}:${targetIndex}`;
        let edge = edgeByPair.get(key);
        if (!edge) {
          edge = {id: `e${edges.length}`, source, target, kind: 'transition', symbols: []};
          edgeByPair.set(key, edge);
          edges.push(edge);
        }
        edge.symbols.push(symbol);
      }
    }
  }

  edges.push(Object.freeze({
    id: 'aux-edge',
    source: 'aux0',
    target: initialNodeId,
    kind: 'initial-arrow',
    symbols: Object.freeze([])
  }));

  const frozenEdges = edges.map(edge => Object.isFrozen(edge)
    ? edge
    : Object.freeze({...edge, symbols: Object.freeze([...edge.symbols])}));

  return Object.freeze({
    modelRevision,
    nodes: Object.freeze(nodes),
    edges: Object.freeze(frozenEdges)
  });
}
