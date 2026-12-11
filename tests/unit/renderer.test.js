import {test} from '../fixtures/test-api.js';
import assert from 'node:assert/strict';
import {createGraphRenderer} from '../../src/graph/renderer.js';
import {A, model} from '../fixtures/machines.js';
import {buildGraphData} from '../../src/graph/adapter.js';

class FakeNode {
  constructor(data) { this._data = data; this._position = {x: 0, y: 0}; this.classes = new Set(); this.handlers = new Map(); }
  data(key) { return this._data[key]; }
  position(value) {
    if (value === undefined) return {...this._position};
    this._position = {...value};
    for (const handler of this.handlers.get('position') ?? []) handler({target: this});
    return this;
  }
  on(event, handler) { if (!this.handlers.has(event)) this.handlers.set(event, new Set()); this.handlers.get(event).add(handler); return this; }
  off(event, handler) { this.handlers.get(event)?.delete(handler); return this; }
  addClass(name) { this.classes.add(name); return this; }
  removeClass(name) { this.classes.delete(name); return this; }
  empty() { return false; }
}

class FakeCollection {
  constructor(items, owner) { this.items = items; this.owner = owner; }
  [Symbol.iterator]() { return this.items[Symbol.iterator](); }
  removeClass(name) { for (const item of this.items) item.removeClass(name); return this; }
  layout(options) {
    const layout = {
      options,
      handler: null,
      one(event, handler) { if (event === 'layoutstop') this.handler = handler; return this; },
      run: () => {
        if (this.owner.deferLayout) { this.owner.pendingLayout = layout; return layout; }
        this.items.forEach((node, index) => {
          const angle = -Math.PI / 2 + (2 * Math.PI * index / this.items.length);
          node.position({x: Math.cos(angle) * 100, y: Math.sin(angle) * 100});
        });
        layout.handler?.();
        return layout;
      }
    };
    return layout;
  }
}

class FakeCy {
  constructor(options, {deferLayout = false} = {}) {
    this.options = options;
    this.deferLayout = deferLayout;
    this.pendingLayout = null;
    this.nodesById = new Map();
    this.nodesList = [];
    for (const element of options.elements.filter(item => item.data && !item.data.source)) {
      const node = new FakeNode(element.data);
      this.nodesById.set(element.data.id, node);
      this.nodesList.push(node);
    }
    this.zoomLevel = 1;
    this.fitCalls = [];
    this.resizeCalls = 0;
    this.destroyed = false;
  }
  nodes(selector) {
    return new FakeCollection(this.nodesList.filter(node => selector?.includes('kind = "state"')
      ? node.data('kind') === 'state' : true), this);
  }
  getElementById(id) { return this.nodesById.get(id); }
  elements() { return new FakeCollection(this.nodesList, this); }
  batch(callback) { callback(); }
  fit(elements, padding) { this.fitCalls.push({elements, padding}); }
  resize() { this.resizeCalls++; }
  zoom(value) {
    if (value === undefined) return this.zoomLevel;
    this.zoomLevel = typeof value === 'number' ? value : value.level;
  }
  destroy() { this.destroyed = true; }
}

class FakeResizeObserver {
  static instances = [];
  constructor(callback) { this.callback = callback; this.observed = null; this.disconnected = false; FakeResizeObserver.instances.push(this); }
  observe(target) { this.observed = target; }
  disconnect() { this.disconnected = true; }
}

function setup({deferLayout = false} = {}) {
  FakeResizeObserver.instances = [];
  const container = {
    clientWidth: 800, clientHeight: 420, ownerDocument: {defaultView: {}},
    clearCount: 0, replaceChildren() { this.clearCount++; }
  };
  let instance = null;
  let options = null;
  const renderer = createGraphRenderer({
    container,
    cytoscapeFactory(config) { options = config; instance = new FakeCy(config, {deferLayout}); return instance; },
    ResizeObserverImpl: FakeResizeObserver
  });
  return {container, renderer, get instance() { return instance; }, get options() { return options; }};
}

const graph = () => buildGraphData(model(A), 12);

test('RENDERER-01 creates Cytoscape elements and approved graph notation styles', async () => {
  const h = setup();
  const result = await h.renderer.renderGraph(graph(), 4);
  assert.equal(result.ok, true);
  assert.equal(h.options.elements.filter(element => element.data.kind === 'state').length, 2);
  assert.equal(h.options.elements.filter(element => element.data.kind === 'initial-anchor').length, 1);
  assert.equal(h.options.elements.filter(element => element.data.kind === 'transition').length, 4);
  assert.equal(h.options.elements.filter(element => element.data.kind === 'initial-arrow').length, 1);
  const finalStyle = h.options.style.find(style => style.selector === 'node[kind = "state"][?final]');
  assert.equal(finalStyle.style['border-style'], 'double');
  const finalActiveStyle = h.options.style.find(style => style.selector === 'node[kind = "state"][?final].active');
  assert.equal(finalActiveStyle.style['border-style'], 'double');
  const initialArrowStyle = h.options.style.find(style => style.selector === 'edge[kind = "initial-arrow"]');
  assert.equal(initialArrowStyle.style['target-arrow-shape'], 'triangle');
  const loop = h.options.elements.find(element => element.data.kind === 'transition' && element.data.loop);
  assert.equal(loop.data.curveStyle, 'bezier');
  assert.equal(h.options.style.find(style => style.selector === 'edge[kind = "transition"][?loop]').style['loop-direction'], '0deg');
  assert.equal(Object.hasOwn(h.options, 'wheelSensitivity'), false);
  const opposite = h.options.elements.filter(element => element.data.kind === 'transition' && element.data.source !== element.data.target);
  assert.ok(opposite.every(element => element.data.curveStyle === 'unbundled-bezier'));
  assert.equal(h.instance.fitCalls.length, 1);
});

test('RENDERER-02 active highlighting uses only snapshot state IDs and preserves empty/null', async () => {
  const h = setup();
  await h.renderer.renderGraph(graph(), 1);
  assert.equal(h.renderer.updateActiveStates({activeStates: ['q0']}, 12).ok, true);
  assert.equal(h.instance.getElementById('n0').classes.has('active'), true);
  assert.equal(h.instance.getElementById('n1').classes.has('active'), false);
  assert.equal(h.renderer.updateActiveStates({activeStates: []}, 12).ok, true);
  assert.equal(h.instance.nodesList.some(node => node.classes.has('active')), false);
  assert.equal(h.renderer.updateActiveStates({activeStates: ['q1']}, 12).ok, true);
  assert.equal(h.instance.getElementById('n1').classes.has('active'), true);
  assert.equal(h.renderer.updateActiveStates(null, 12).ok, true);
  assert.equal(h.instance.nodesList.some(node => node.classes.has('active')), false);
  assert.equal(h.renderer.updateActiveStates({activeStates: ['q0']}, 11).ok, false);
  assert.equal(h.renderer.updateActiveStates({activeStates: ['missing']}, 12).ok, false);
});

test('RENDERER-03 initial anchor is invisible and follows initial node position', async () => {
  const h = setup();
  await h.renderer.renderGraph(graph(), 1);
  const anchor = h.instance.getElementById('aux0');
  const before = anchor.position();
  h.instance.getElementById('n0').position({x: -180, y: 60});
  const after = anchor.position();
  assert.notDeepEqual(after, before);
  assert.equal(h.options.elements.find(element => element.data.id === 'aux0').grabbable, false);
  assert.equal(h.options.elements.find(element => element.data.id === 'aux0').selectable, false);
});

test('RENDERER-04 fit, resize and zoom are visual-only renderer operations', async () => {
  const h = setup();
  await h.renderer.renderGraph(graph(), 1);
  assert.equal(h.renderer.zoom(1).ok, true);
  assert.equal(h.instance.zoomLevel, 1.2);
  assert.equal(h.renderer.zoom(-1).ok, true);
  assert.ok(Math.abs(h.instance.zoomLevel - 1) < 1e-9);
  assert.equal(h.renderer.fit().ok, true);
  FakeResizeObserver.instances.at(-1).callback();
  assert.equal(h.renderer.resize().ok, true);
  assert.equal(h.instance.fitCalls.length, 2);
  assert.equal(h.instance.resizeCalls, 2);
  assert.equal(h.renderer.zoom(0).ok, false);
});

test('RENDERER-05 clear cancels pending layout and destroys the old Cytoscape instance', async () => {
  const h = setup({deferLayout: true});
  const pending = h.renderer.renderGraph(graph(), 1);
  assert.ok(h.instance);
  const cleared = h.renderer.clear();
  const result = await pending;
  assert.equal(cleared.ok, true);
  assert.equal(result.ok, false);
  assert.equal(h.instance.destroyed, true);
  assert.equal(h.renderer.updateActiveStates(null, 12).ok, false);
});

test('RENDERER-06 destroy is terminal and clears graph resources', async () => {
  const h = setup();
  await h.renderer.renderGraph(graph(), 1);
  const oldInstance = h.instance;
  const observer = FakeResizeObserver.instances.at(-1);
  assert.equal(h.renderer.destroy().ok, true);
  assert.equal(oldInstance.destroyed, true);
  assert.equal(observer.disconnected, true);
  assert.equal((await h.renderer.renderGraph(graph(), 2)).ok, false);
});

test('RENDERER-07 rejects unsafe generated IDs before constructing Cytoscape', async () => {
  const h = setup();
  const source = graph();
  const malformed = {
    modelRevision: source.modelRevision,
    nodes: source.nodes.map(node => node.id === 'n0' ? {...node, id: '__proto__'} : {...node}),
    edges: source.edges.map(edge => ({...edge, symbols: [...edge.symbols]}))
  };
  const result = await h.renderer.renderGraph(malformed, 1);
  assert.equal(result.ok, false);
  assert.equal(h.instance, null);
  assert.equal(h.container.clearCount, 0);
});

test('RENDERER-08 refuses a zero-sized viewport without reporting readiness', async () => {
  const h = setup();
  h.container.clientWidth = 0;
  const result = await h.renderer.renderGraph(graph(), 1);
  assert.equal(result.ok, false);
  assert.equal(result.diagnostics[0].code, 'GRAPH_CONTAINER_NOT_MEASURABLE');
  assert.equal(h.instance, null);
});

test('RENDERER-09 a newer render cancels the pending layout from the previous render', async () => {
  const h = setup({deferLayout: true});
  const first = h.renderer.renderGraph(graph(), 1);
  const firstInstance = h.instance;
  const second = h.renderer.renderGraph(graph(), 2);
  const secondInstance = h.instance;
  const firstResult = await first;
  assert.equal(firstResult.ok, false);
  assert.equal(firstInstance.destroyed, true);
  assert.notEqual(firstInstance, secondInstance);
  secondInstance.pendingLayout.handler();
  const secondResult = await second;
  assert.equal(secondResult.ok, true);
  assert.equal(h.renderer.updateActiveStates({activeStates: ['q0']}, 12).ok, true);
  assert.equal(secondInstance.getElementById('n0').classes.has('active'), true);
});
