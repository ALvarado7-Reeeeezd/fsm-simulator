import cytoscape from 'cytoscape';
import {createController} from './app/controller.js';
import {buildGraphData} from './graph/adapter.js';
import {createGraphRenderer} from './graph/renderer.js';
import {createView} from './ui/view.js';

function createDefaultGraphPort(container, cytoscapeFactory = cytoscape) {
  const renderer = createGraphRenderer({container, cytoscapeFactory});
  return Object.freeze({buildGraphData, ...renderer});
}

/**
 * Bootstrap the existing Stage 06 application with a real Cytoscape graph port.
 * Pass an explicit graphPort (including null) only for isolated integration tests.
 */
export function bootstrap(document, graphPort = undefined) {
  const view = createView(document);
  const resolvedGraphPort = graphPort === undefined
    ? createDefaultGraphPort(view.graphMount)
    : graphPort;
  const controller = createController({graphPort: resolvedGraphPort, onChange: view.render});
  view.bindEvents(controller.dispatch, controller.graphAction);
  view.render(controller.getViewState());
  return Object.freeze({destroy(){view.destroy();controller.destroy();}});
}

try { bootstrap(document); }
catch { document.getElementById('startup-error').hidden=false; console.error('FSM startup failed'); }
