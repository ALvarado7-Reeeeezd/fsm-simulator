import {ok, fail} from '../core/limits.js';

const GRAPH_ERROR = () => fail('GRAPH_ERROR', 'graph', 'Graf tidak dapat dirender. Periksa konfigurasi visualisasi lalu coba kembali.');
const NOT_READY = () => fail('GRAPH_NOT_READY', 'graph', 'Graf belum siap.');
const REVISION_MISMATCH = () => fail('GRAPH_REVISION_MISMATCH', 'graph', 'Revisi graf tidak cocok dengan model aktif.');
const SAFE_ID = /^(?:n\d+|e\d+|aux0|aux-edge)$/;
const NODE_SIZE = 60;
const INITIAL_OFFSET = 88;
const MIN_ZOOM = 0.25;
const MAX_ZOOM = 3;
const ZOOM_FACTOR = 1.2;

const graphStyle = Object.freeze([
  {
    selector: 'node[kind = "state"]',
    style: {
      shape: 'ellipse', width: NODE_SIZE, height: NODE_SIZE,
      'background-color': '#FFFFFF', 'border-width': 2, 'border-color': '#475569',
      label: 'data(label)', color: '#0F172A',
      'font-family': 'ui-monospace, SFMono-Regular, Consolas, Liberation Mono, monospace',
      'font-size': 15, 'font-weight': 600,
      'text-halign': 'center', 'text-valign': 'center', 'text-wrap': 'none',
      'text-max-width': 54, 'overlay-opacity': 0, 'z-index': 10
    }
  },
  {
    selector: 'node[kind = "state"][?final]',
    style: {'border-style': 'double', 'border-width': 6}
  },
  {
    selector: 'node[kind = "state"].active',
    style: {'background-color': '#FDE68A', 'border-color': '#92400E', 'border-width': 2}
  },
  {
    selector: 'node[kind = "state"][?final].active',
    style: {'background-color': '#FDE68A', 'border-color': '#92400E', 'border-style': 'double', 'border-width': 6}
  },
  {
    selector: 'node[kind = "initial-anchor"]',
    style: {
      width: 1, height: 1, opacity: 0, 'background-opacity': 0,
      'border-opacity': 0, label: '', 'overlay-opacity': 0, 'z-index': 0
    }
  },
  {
    selector: 'edge[kind = "transition"]',
    style: {
      width: 2, 'line-color': '#475569',
      'target-arrow-color': '#475569', 'target-arrow-shape': 'triangle',
      'arrow-scale': 1, 'curve-style': 'data(curveStyle)',
      'control-point-distances': 'data(curveDistance)',
      'control-point-weights': 0.5,
      label: 'data(label)', color: '#334155',
      'font-family': 'ui-monospace, SFMono-Regular, Consolas, Liberation Mono, monospace',
      'font-size': 14, 'font-weight': 600,
      'text-background-color': '#F8FAFC', 'text-background-opacity': 1,
      'text-background-padding': 2, 'text-rotation': 'none',
      'text-margin-y': -2, 'overlay-opacity': 0, 'z-index': 5
    }
  },
  {
    selector: 'edge[kind = "transition"][?loop]',
    style: {'curve-style': 'bezier', 'loop-direction': '0deg', 'loop-sweep': '70deg'}
  },
  {
    selector: 'edge[kind = "initial-arrow"]',
    style: {
      width: 2, 'line-color': '#475569',
      'target-arrow-color': '#475569', 'target-arrow-shape': 'triangle',
      'arrow-scale': 1, 'curve-style': 'straight', label: '',
      'overlay-opacity': 0, 'z-index': 4
    }
  }
]);

function displayLabel(label, order) {
  if (label.length <= 8) return label;
  return `${label.slice(0, 5)}…${order}`;
}

function toCytoscapeElements(graphData) {
  if (!graphData || !Number.isSafeInteger(graphData.modelRevision) || graphData.modelRevision < 0 ||
      !Array.isArray(graphData.nodes) || !Array.isArray(graphData.edges)) {
    throw new TypeError('Invalid GraphData contract.');
  }

  const nodeIds = new Set();
  const elementIds = new Set();
  const stateNodeIds = new Set();
  const stateNodeById = new Map();
  const anchors = [];
  const nodes = graphData.nodes.map((node, index) => {
    if (!node || typeof node.id !== 'string' || !SAFE_ID.test(node.id) || nodeIds.has(node.id)) {
      throw new TypeError('GraphData contains an unsafe or duplicate node ID.');
    }
    nodeIds.add(node.id);
    elementIds.add(node.id);
    if (node.kind === 'state') {
      if (!/^n\d+$/.test(node.id) || typeof node.stateId !== 'string' || typeof node.label !== 'string' || typeof node.final !== 'boolean') {
        throw new TypeError('GraphData contains an invalid state node.');
      }
      stateNodeIds.add(node.id);
      stateNodeById.set(node.id, node);
      return {
        data: {
          id: node.id, kind: 'state', stateId: node.stateId,
          label: displayLabel(node.label, index), fullLabel: node.label, final: node.final,
          order: index
        },
        grabbable: true, selectable: false
      };
    }
    if (node.kind === 'initial-anchor') {
      if (node.id !== 'aux0') throw new TypeError('Initial anchor ID must be generated.');
      anchors.push(node);
      return {data: {id: node.id, kind: 'initial-anchor'}, grabbable: false, selectable: false};
    }
    throw new TypeError('GraphData contains an unknown node kind.');
  });

  if (stateNodeIds.size === 0 || anchors.length !== 1 || anchors[0].id !== 'aux0') {
    throw new TypeError('GraphData must contain states and exactly one auxiliary initial anchor.');
  }

  const transitionPairs = new Set();
  let initialArrows = 0;
  let initialTarget = null;
  for (const edge of graphData.edges) {
    if (!edge || typeof edge.id !== 'string' || !SAFE_ID.test(edge.id) || elementIds.has(edge.id)) {
      throw new TypeError('GraphData contains an unsafe or colliding edge ID.');
    }
    elementIds.add(edge.id);
    if (edge.kind === 'transition') {
      if (!/^e\d+$/.test(edge.id)) throw new TypeError('Transition edge ID must be generated.');
      if (!stateNodeIds.has(edge.source) || !stateNodeIds.has(edge.target) ||
          !Array.isArray(edge.symbols) || edge.symbols.length === 0 ||
          edge.symbols.some(symbol => typeof symbol !== 'string')) {
        throw new TypeError('GraphData contains an invalid transition edge.');
      }
      transitionPairs.add(`${edge.source}\u0000${edge.target}`);
    } else if (edge.kind === 'initial-arrow') {
      initialArrows++;
      if (edge.id !== 'aux-edge' || edge.source !== 'aux0' || !stateNodeIds.has(edge.target)) {
        throw new TypeError('GraphData contains an invalid initial arrow.');
      }
      initialTarget = edge.target;
    } else {
      throw new TypeError('GraphData contains an unknown edge kind.');
    }
  }
  if (initialArrows !== 1) throw new TypeError('GraphData must contain exactly one initial arrow.');

  const edges = graphData.edges.map(edge => {
    const isLoop = edge.kind === 'transition' && edge.source === edge.target;
    const hasReverse = edge.kind === 'transition' && transitionPairs.has(`${edge.target}\u0000${edge.source}`);
    const curveStyle = edge.kind !== 'transition' ? 'straight' :
      isLoop ? 'bezier' : hasReverse ? 'unbundled-bezier' : 'straight';
    return {
      data: {
        id: edge.id, source: edge.source, target: edge.target, kind: edge.kind,
        symbols: [...edge.symbols], label: edge.kind === 'transition' ? edge.symbols.join(', ') : '',
        loop: isLoop, curveStyle, curveDistance: hasReverse ? 44 : 0
      },
      selectable: false, grabbable: false
    };
  });

  return {elements: [...nodes, ...edges], initialTarget, stateNodeById};
}

/**
 * Create the real Cytoscape renderer behind the Stage 06 graph port.
 * Cytoscape is injected by main.js so this module can be tested without a package install.
 */
export function createGraphRenderer({container, cytoscapeFactory, ResizeObserverImpl} = {}) {
  if (!container || typeof container.replaceChildren !== 'function') {
    throw new TypeError('A mounted graph container is required.');
  }
  if (typeof cytoscapeFactory !== 'function') {
    throw new TypeError('A Cytoscape.js factory is required.');
  }

  let cy = null;
  let graphRevision = null;
  let graphReady = false;
  let activeEpoch = null;
  let stateIdToNodeId = new Map();
  let initialNode = null;
  let initialPositionHandler = null;
  let resizeObserver = null;
  let resizeView = null;
  let resizeHandler = null;
  let pendingCancel = null;
  let generation = 0;
  let destroyed = false;
  let currentErrorHandler = null;

  const isCurrent = token => !destroyed && token === generation && !!cy;

  function cleanupCurrent(clearContainer = true) {
    generation++;
    if (pendingCancel) {
      const cancel = pendingCancel;
      pendingCancel = null;
      cancel();
    }
    if (resizeObserver) {
      try { resizeObserver.disconnect(); } catch { /* cleanup must continue */ }
      resizeObserver = null;
    }
    if (resizeView && resizeHandler) {
      resizeView.removeEventListener('resize', resizeHandler);
    }
    resizeView = null;
    resizeHandler = null;
    if (initialNode && initialPositionHandler) {
      try { initialNode.off('position', initialPositionHandler); } catch { /* instance destroy follows */ }
    }
    initialNode = null;
    initialPositionHandler = null;
    if (cy) {
      try { cy.destroy(); } catch { /* DOM cleanup still follows */ }
      cy = null;
    }
    graphRevision = null;
    graphReady = false;
    activeEpoch = null;
    stateIdToNodeId = new Map();
    currentErrorHandler = null;
    if (clearContainer) container.replaceChildren();
  }

  function placeInitialAnchor(token) {
    if (!isCurrent(token) || !initialNode) return;
    const anchor = cy.getElementById('aux0');
    if (!anchor || anchor.empty?.()) throw new Error('Initial anchor is missing.');
    const q0 = initialNode.position();
    const states = [...stateIdToNodeId.values()].map(id => cy.getElementById(id).position());
    const center = states.reduce((sum, point) => ({x: sum.x + point.x / states.length, y: sum.y + point.y / states.length}), {x: 0, y: 0});
    let dx = q0.x - center.x;
    let dy = q0.y - center.y;
    let length = Math.hypot(dx, dy);
    if (length < 0.001) { dx = -1; dy = 0; length = 1; }
    anchor.position({x: q0.x + (dx / length) * INITIAL_OFFSET, y: q0.y + (dy / length) * INITIAL_OFFSET});
  }

  function observeResize(token, onError) {
    const view = container.ownerDocument?.defaultView;
    const Observer = ResizeObserverImpl ?? view?.ResizeObserver ?? globalThis.ResizeObserver;
    const resize = () => {
      if (!isCurrent(token)) return;
      try { cy.resize(); } catch { onError?.(); }
    };
    if (typeof Observer === 'function') {
      resizeObserver = new Observer(resize);
      resizeObserver.observe(container);
    } else if (view?.addEventListener) {
      resizeView = view;
      resizeHandler = resize;
      view.addEventListener('resize', resizeHandler);
    }
  }

  function renderGraph(graphData, epoch, {onError} = {}) {
    if (destroyed) return Promise.resolve(fail('GRAPH_DESTROYED', 'graph', 'Renderer sudah dihancurkan.'));
    if (!Number.isSafeInteger(epoch) || epoch < 0) return Promise.resolve(fail('INVALID_RENDER_EPOCH', 'graph', 'Render epoch tidak valid.'));

    let projection;
    try { projection = toCytoscapeElements(graphData); }
    catch { return Promise.resolve(GRAPH_ERROR()); }

    cleanupCurrent();
    const token = ++generation;
    const modelRevision = graphData.modelRevision;
    currentErrorHandler = typeof onError === 'function' ? onError : null;

    if (container.clientWidth === 0 || container.clientHeight === 0) {
      return Promise.resolve(fail('GRAPH_CONTAINER_NOT_MEASURABLE', 'graph', 'Area diagram belum memiliki ukuran yang dapat dirender.'));
    }

    try {
      cy = cytoscapeFactory({
        container,
        elements: projection.elements,
        style: graphStyle,
        layout: {name: 'preset'},
        minZoom: MIN_ZOOM,
        maxZoom: MAX_ZOOM,
        userZoomingEnabled: true,
        userPanningEnabled: true,
        boxSelectionEnabled: false,
        autounselectify: true,
        autoungrabify: false,
        selectionType: 'single'
      });
      graphRevision = modelRevision;
      activeEpoch = epoch;
      stateIdToNodeId = new Map(projection.stateNodeById.size
        ? [...projection.stateNodeById.values()].map(node => [node.stateId, node.id])
        : []);
      initialNode = cy.getElementById(projection.initialTarget);
      if (!initialNode || initialNode.empty?.()) throw new Error('Initial state node is missing.');
    } catch {
      cleanupCurrent();
      return Promise.resolve(GRAPH_ERROR());
    }

    return new Promise(resolve => {
      let settled = false;
      const settle = result => {
        if (settled) return;
        settled = true;
        if (pendingCancel === cancel) pendingCancel = null;
        resolve(result);
      };
      const cancel = () => settle(fail('GRAPH_RENDER_CANCELLED', 'graph', 'Render graf sudah tidak berlaku.'));
      pendingCancel = cancel;

      try {
        const stateCollection = cy.nodes('[kind = "state"]');
        const layout = stateCollection.layout({
          name: 'circle', fit: false, padding: 24,
          avoidOverlap: true, nodeDimensionsIncludeLabels: true,
          spacingFactor: 1.6, startAngle: -Math.PI / 2,
          clockwise: true, animate: false,
          sort: (a, b) => a.data('order') - b.data('order')
        });
        layout.one('layoutstop', () => {
          if (!isCurrent(token) || activeEpoch !== epoch || graphRevision !== modelRevision) {
            settle(fail('GRAPH_RENDER_STALE', 'graph', 'Render graf sudah tidak berlaku.'));
            return;
          }
          try {
            placeInitialAnchor(token);
            initialPositionHandler = () => placeInitialAnchor(token);
            initialNode.on('position', initialPositionHandler);
            cy.fit(cy.elements(), 24);
            observeResize(token, currentErrorHandler);
            graphReady = true;
            settle(ok(null));
          } catch {
            settle(GRAPH_ERROR());
            cleanupCurrent();
          }
        });
        layout.run();
      } catch {
        settle(GRAPH_ERROR());
        cleanupCurrent();
      }
    });
  }

  function updateActiveStates(snapshotOrNull, modelRevision) {
    if (!cy || !graphReady || graphRevision === null) return NOT_READY();
    if (modelRevision !== graphRevision) return REVISION_MISMATCH();
    let activeIds = [];
    if (snapshotOrNull !== null) {
      if (!snapshotOrNull || !Array.isArray(snapshotOrNull.activeStates)) {
        return fail('INVALID_SNAPSHOT', 'graph', 'Snapshot simulasi tidak valid.');
      }
      for (const stateId of snapshotOrNull.activeStates) {
        const nodeId = stateIdToNodeId.get(stateId);
        if (!nodeId) return fail('UNKNOWN_ACTIVE_STATE', 'graph', 'Snapshot berisi state yang tidak ada pada graf.');
        activeIds.push(nodeId);
      }
    }
    try {
      cy.batch(() => {
        cy.nodes('[kind = "state"]').removeClass('active');
        for (const nodeId of activeIds) cy.getElementById(nodeId).addClass('active');
      });
      return ok(null);
    } catch { return GRAPH_ERROR(); }
  }

  function clear() {
    cleanupCurrent();
    return ok(null);
  }

  function resize() {
    if (!cy || !graphReady) return NOT_READY();
    try { cy.resize(); return ok(null); } catch { return GRAPH_ERROR(); }
  }

  function fit() {
    if (!cy || !graphReady) return NOT_READY();
    try { cy.fit(cy.elements(), 24); return ok(null); } catch { return GRAPH_ERROR(); }
  }

  function zoom(direction) {
    if (!cy || !graphReady) return NOT_READY();
    if (direction !== 1 && direction !== -1) return fail('INVALID_ZOOM_DIRECTION', 'graph', 'Arah zoom tidak valid.');
    try {
      const level = Math.max(MIN_ZOOM, Math.min(MAX_ZOOM, cy.zoom() * (direction > 0 ? ZOOM_FACTOR : 1 / ZOOM_FACTOR)));
      cy.zoom({level, renderedPosition: {x: container.clientWidth / 2, y: container.clientHeight / 2}});
      return ok(null);
    } catch { return GRAPH_ERROR(); }
  }

  function destroy() {
    if (!destroyed) {
      cleanupCurrent();
      destroyed = true;
    }
    return ok(null);
  }

  return Object.freeze({renderGraph, updateActiveStates, clear, resize, fit, zoom, destroy});
}
