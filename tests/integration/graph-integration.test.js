import {test} from '../fixtures/test-api.js';
import assert from 'node:assert/strict';
import {createController} from '../../src/app/controller.js';
import {buildGraphData} from '../../src/graph/adapter.js';
import {ok, fail} from '../../src/core/limits.js';
import {B, definition} from '../fixtures/machines.js';

function graphPortHarness() {
  let graphData = null;
  let highlighted = null;
  let renderCalls = 0;
  let clearCalls = 0;
  let failNextRender = false;
  return {
    port: {
      buildGraphData,
      renderGraph(data) {
        renderCalls++;
        if (failNextRender) { failNextRender = false; return fail('GRAPH_ERROR', 'graph', 'render failed'); }
        graphData = data;
        highlighted = null;
        return ok(null);
      },
      updateActiveStates(snapshot, revision) {
        if (!graphData || graphData.modelRevision !== revision) return fail('GRAPH_REVISION_MISMATCH', 'graph', 'stale');
        highlighted = snapshot === null ? null : [...snapshot.activeStates];
        return ok(null);
      },
      clear() { clearCalls++; graphData = null; highlighted = null; return ok(null); },
      resize: () => ok(null), fit: () => ok(null), zoom: () => ok(null), destroy: () => ok(null)
    },
    get graphData() { return graphData; },
    get highlighted() { return highlighted; },
    get renderCalls() { return renderCalls; },
    get clearCalls() { return clearCalls; },
    failRender() { failNextRender = true; }
  };
}

function createNfaHarness(input = 'ab') {
  const graph = graphPortHarness();
  const changes = [];
  const controller = createController({graphPort: graph.port, onChange: view => changes.push(view)});
  controller.dispatch({type: 'CHANGE_TYPE', value: 'NFA'});
  controller.dispatch({type: 'EDIT_DEFINITION', value: definition(B)});
  controller.dispatch({type: 'EDIT_STRING', value: input});
  return {graph, controller, changes};
}

test('GRAPH-IT-01 NFA B graph is built from the validated model and becomes READY', () => {
  const h = createNfaHarness();
  const created = h.controller.dispatch({type: 'CREATE'});
  assert.equal(created.ok, true);
  const view = h.controller.getViewState();
  assert.equal(view.graphStatus, 'READY');
  assert.equal(view.controls.start, true);
  assert.equal(h.graph.graphData.modelRevision, view.modelRevision);
  const triples = h.graph.graphData.edges.filter(edge => edge.kind === 'transition')
    .flatMap(edge => edge.symbols.map(symbol => [edge.source, symbol, edge.target]));
  assert.equal(triples.length, 3);
  assert.equal(h.graph.renderCalls, 1);
});

test('GRAPH-IT-02 Start, NFA Forward, Backward and Run All synchronize exact snapshots', () => {
  const h = createNfaHarness();
  h.controller.dispatch({type: 'CREATE'});
  const originalGraph = h.graph.graphData;
  h.controller.dispatch({type: 'START'});
  assert.deepEqual(h.graph.highlighted, ['s']);
  h.controller.dispatch({type: 'FORWARD'});
  assert.deepEqual(h.graph.highlighted, ['s', 'f']);
  h.controller.dispatch({type: 'FORWARD'});
  assert.deepEqual(h.graph.highlighted, ['f']);
  assert.equal(h.controller.getViewState().status, 'ACCEPTED');
  h.controller.dispatch({type: 'BACKWARD'});
  assert.deepEqual(h.graph.highlighted, ['s', 'f']);
  h.controller.dispatch({type: 'RUN_ALL'});
  assert.deepEqual(h.graph.highlighted, ['f']);
  assert.equal(h.graph.graphData, originalGraph, 'snapshot changes must not rebuild or relayout graph');
  assert.equal(h.graph.renderCalls, 1);
});

test('GRAPH-IT-03 empty active set removes all highlights but remains RUNNING until end', () => {
  const h = createNfaHarness('ba');
  h.controller.dispatch({type: 'CREATE'});
  h.controller.dispatch({type: 'START'});
  h.controller.dispatch({type: 'FORWARD'});
  assert.deepEqual(h.graph.highlighted, []);
  assert.equal(h.controller.getViewState().status, 'RUNNING');
  h.controller.dispatch({type: 'FORWARD'});
  assert.deepEqual(h.graph.highlighted, []);
  assert.equal(h.controller.getViewState().status, 'REJECTED');
});

test('GRAPH-IT-04 string edit preserves graph and clears snapshot highlight', () => {
  const h = createNfaHarness();
  h.controller.dispatch({type: 'CREATE'});
  h.controller.dispatch({type: 'START'});
  const graphBefore = h.graph.graphData;
  h.controller.dispatch({type: 'EDIT_STRING', value: 'ba'});
  const view = h.controller.getViewState();
  assert.equal(h.graph.graphData, graphBefore);
  assert.equal(h.graph.highlighted, null);
  assert.equal(view.graphStatus, 'READY');
  assert.equal(view.snapshot, null);
  assert.equal(h.graph.renderCalls, 1);
});

test('GRAPH-IT-05 definition edit clears old graph and increments model revision', () => {
  const h = createNfaHarness();
  h.controller.dispatch({type: 'CREATE'});
  const before = h.controller.getViewState().modelRevision;
  h.controller.dispatch({type: 'EDIT_DEFINITION', value: `${definition(B)}\n`});
  const after = h.controller.getViewState();
  assert.equal(after.model, null);
  assert.equal(after.graphStatus, 'NONE');
  assert.equal(after.modelRevision, before + 1);
  assert.equal(h.graph.graphData, null);
  assert.equal(h.graph.clearCalls >= 2, true);
});

test('GRAPH-IT-06 graph render failure remains distinct and retry enables simulation', () => {
  const h = createNfaHarness();
  h.graph.failRender();
  h.controller.dispatch({type: 'CREATE'});
  let view = h.controller.getViewState();
  assert.equal(view.graphStatus, 'ERROR');
  assert.equal(view.model !== null, true);
  assert.equal(view.status, null);
  assert.equal(view.controls.start, false);
  h.controller.dispatch({type: 'RETRY_GRAPH'});
  view = h.controller.getViewState();
  assert.equal(view.graphStatus, 'READY');
  assert.equal(view.controls.start, true);
});
