// Browser-only fixture: uses the installed Cytoscape, not a mock or app-global hook.
import cytoscape from 'cytoscape';
import {createGraphRenderer} from '../../src/graph/renderer.js';
import {buildGraphData} from '../../src/graph/adapter.js';
import {A, B, model} from './machines.js';

export async function inspectRealGraph(type, width) {
  const machine = type === 'DFA' ? A : B;
  const mount = document.createElement('div');
  Object.assign(mount.style, {position: 'fixed', left: '0', top: '0', width: `${width}px`, height: '240px', zIndex: '9999', background: 'white'});
  document.body.append(mount);
  let cy;
  const renderer = createGraphRenderer({container: mount, cytoscapeFactory: options => (cy = cytoscape(options))});
  try {
    const graph = buildGraphData(model(machine), 1);
    const result = await renderer.renderGraph(graph, 1);
    if (!result.ok) throw new Error(JSON.stringify(result));
    const stateStyles = () => cy.nodes('[kind = "state"]').map(node => ({id: node.data('stateId'), border: node.style('border-style'), active: node.hasClass('active'), color: node.style('background-color')}));
    const initial = stateStyles();
    const activeResult = renderer.updateActiveStates({activeStates: [...machine.states]}, 1);
    if (!activeResult.ok) throw new Error(JSON.stringify(activeResult));
    const active = stateStyles();
    renderer.updateActiveStates({activeStates: []}, 1);
    const empty = stateStyles();
    const loops = cy.edges('[kind = "transition"][?loop]').length;
    cy.panBy({x: 1000, y: 1000});
    const fitResult = renderer.fit();
    if (!fitResult.ok) throw new Error(JSON.stringify(fitResult));
    const bounds = cy.elements().renderedBoundingBox();
    const visible = bounds.x1 >= -1 && bounds.y1 >= -1 && bounds.x2 <= cy.width() + 1 && bounds.y2 <= cy.height() + 1;
    return {initial, active, empty, loops, visible, bounds};
  } finally {
    renderer.destroy();
    mount.remove();
  }
}
