import {parseDefinition} from '../core/parser.js';
import {validateMachine} from '../core/validator.js';
import {tokenizeInput, validateInput} from '../core/tokenizer.js';
import {startSimulation, stepForward, stepBackward, runAll, resetSimulation, getSnapshot} from '../core/simulation.js';
import {ok, fail} from '../core/limits.js';
import {deriveControlState, deriveViewState} from './selectors.js';

const operations = Object.freeze({FORWARD: stepForward, BACKWARD: stepBackward, RUN_ALL: runAll});
const guards = Object.freeze({START:'start', FORWARD:'forward', BACKWARD:'backward', RUN_ALL:'runAll', RESET:'reset', RETRY_GRAPH:'retryGraph'});
const invalid = () => fail('INVALID_OPERATION','operation','Operasi tidak tersedia pada kondisi saat ini.');
const unexpected = () => fail('UNEXPECTED_ERROR','operation','Operasi tidak dapat diselesaikan. Coba kembali.');
const graphFailure = () => fail('GRAPH_ERROR','graph','Graf tidak tersedia. Model dan hasil matematika tetap tersimpan.');

/**
 * Own the application state. graphPort is optional until Stage 07.
 * Port: buildGraphData(model, revision), renderGraph(data, epoch, {onError}) -> Result or Promise<Result>,
 * updateActiveStates(snapshotOrNull, revision), clear(), resize(), fit(), destroy() -> Result.
 * Optional zoom(direction) for toolbar. The renderer must cancel obsolete visual work on clear/destroy.
 * onChange receives a detached ViewState after commit (including async graph completion).
 */
export function createController({graphPort = null, onChange = () => {}} = {}) {
  let state = {selectedType:'DFA', rawDefinition:'', definitionStatus:'EMPTY', model:null,
    definitionDiagnostics:[], rawInput:'', validatedTokens:null, inputDiagnostics:[],
    modelRevision:0,inputRevision:0,session:null,graphStatus:'NONE',graphRevision:null,
    renderEpoch:0,graphDiagnostics:[],operationDiagnostics:[]};
  let busy = false, disposed = false;
  const getViewState = () => deriveViewState(state);
  const notify = () => { const previousBusy=busy; busy=true; try { onChange(getViewState()); } catch { /* view failure must not undo committed mathematics */ console.error('View rendering failed'); } finally { busy=previousBusy; } };
  const commit = patch => { state = {...state,...patch}; };
  const revision = () => ({model:state.modelRevision,input:state.inputRevision});
  function inputPatch(raw, model) {
    if (!model) return {validatedTokens:null,inputDiagnostics:[]};
    const tokenized = tokenizeInput(raw);
    const result = tokenized.ok ? validateInput(tokenized.value,model) : tokenized;
    return {validatedTokens:result.ok ? result.value : null,inputDiagnostics:result.ok ? [] : result.diagnostics};
  }
  function setGraphError(result = graphFailure()) {
    commit({graphStatus:'ERROR',graphRevision:null,graphDiagnostics:result.diagnostics,renderEpoch:state.renderEpoch+1});
  }
  function graphCall(method,...args) {
    try {
      const result = graphPort[method](...args);
      return result?.ok === true || (result?.ok === false && Array.isArray(result.diagnostics)) ? result : graphFailure();
    } catch { return graphFailure(); }
  }
  function clearGraph() {
    if (!graphPort) return ok(null);
    const result = graphCall('clear');
    if (!result.ok) commit({graphDiagnostics:result.diagnostics});
    return result;
  }
  function syncHighlight() {
    if (state.graphStatus !== 'READY') return;
    const result = graphCall('updateActiveStates',getSnapshot(state.session),state.modelRevision);
    if (!result.ok) setGraphError(result);
  }
  function completeGraph(epoch, modelRevision, result) {
    if (disposed || epoch !== state.renderEpoch || modelRevision !== state.modelRevision || state.graphStatus !== 'LOADING') return;
    if (result?.ok !== true) setGraphError(result?.ok === false && Array.isArray(result.diagnostics) ? result : graphFailure());
    else { commit({graphStatus:'READY',graphRevision:modelRevision,graphDiagnostics:[]}); syncHighlight(); }
    if (!busy) notify();
  }
  function renderGraph() {
    if (!graphPort) { commit({graphStatus:'PENDING',graphRevision:null}); return; }
    const epoch = state.renderEpoch+1, modelRevision = state.modelRevision;
    commit({renderEpoch:epoch,graphStatus:'LOADING',graphRevision:null,graphDiagnostics:[]});
    notify(); // mount must have measurable dimensions before renderer starts
    const onError = () => queueMicrotask(() => {
      if (!disposed && epoch === state.renderEpoch && modelRevision === state.modelRevision && ['READY','LOADING'].includes(state.graphStatus)) {
        setGraphError(); notify();
      }
    });
    try {
      const data = graphPort.buildGraphData(state.model,modelRevision);
      const result = graphPort.renderGraph(data,epoch,{onError});
      if (result && typeof result.then === 'function') Promise.resolve(result).then(r=>completeGraph(epoch,modelRevision,r),()=>completeGraph(epoch,modelRevision,graphFailure()));
      else completeGraph(epoch,modelRevision,result);
    } catch { completeGraph(epoch,modelRevision,graphFailure()); }
  }
  function invalidateModel(patch) {
    commit({...patch,model:null,session:resetSimulation(state.session),definitionDiagnostics:[],
      validatedTokens:null,inputDiagnostics:[],modelRevision:state.modelRevision+1,
      graphStatus:'NONE',graphRevision:null,renderEpoch:state.renderEpoch+1,graphDiagnostics:[]});
    return clearGraph();
  }
  function handle(event) {
    if (!event || typeof event.type !== 'string') return invalid();
    const {type,value} = event;
    if (Object.hasOwn(guards,type) && !deriveControlState(state)[guards[type]]) return type === 'RESET' ? ok(null) : invalid();
    switch(type) {
      case 'EDIT_DEFINITION':
        if (typeof value !== 'string') return invalid();
        if (value !== state.rawDefinition) invalidateModel({rawDefinition:value,definitionStatus:'DIRTY'});
        break;
      case 'CHANGE_TYPE':
        if (value !== 'DFA' && value !== 'NFA') return invalid();
        if (value !== state.selectedType) invalidateModel({selectedType:value,definitionStatus:'DIRTY'});
        break;
      case 'CREATE': {
        // Prepare validation before changing state; no stale model on expected invalid input.
        const parsed = parseDefinition(state.rawDefinition);
        const result = parsed.ok ? validateMachine(parsed.value,state.selectedType) : parsed;
        const input = inputPatch(state.rawInput,result.ok ? result.value : null);
        const cleared = invalidateModel({definitionStatus:result.ok?'VALID':'INVALID'});
        if (!result.ok) { commit({definitionDiagnostics:result.diagnostics}); return result; }
        commit({model:result.value,...input});
        if (!cleared.ok) setGraphError(cleared); else renderGraph();
        break;
      }
      case 'EDIT_STRING': {
        if (typeof value !== 'string') return invalid();
        if (value === state.rawInput) break;
        const input = inputPatch(value,state.model);
        commit({rawInput:value,inputRevision:state.inputRevision+1,session:resetSimulation(state.session),...input});
        syncHighlight(); break;
      }
      case 'START': {
        const result = startSimulation(state.model,state.validatedTokens,revision());
        if (!result.ok) return result;
        commit({session:result.value}); syncHighlight(); break;
      }
      case 'FORWARD': case 'BACKWARD': case 'RUN_ALL': {
        const result = operations[type](state.session,revision());
        if (!result.ok) return result;
        commit({session:result.value}); syncHighlight(); break;
      }
      case 'RESET': commit({session:resetSimulation(state.session)}); syncHighlight(); break;
      case 'RETRY_GRAPH': renderGraph(); break;
      default: return invalid();
    }
    return ok(null);
  }
  /** Dispatch a canonical event and return Result<ViewState>. */
  function dispatch(event) {
    if (busy || disposed) return invalid();
    busy = true;
    let result;
    try { commit({operationDiagnostics:[]}); result = handle(event); }
    catch { result = unexpected(); }
    if (!result.ok && (event?.type !== 'CREATE' || result.diagnostics[0]?.code === 'UNEXPECTED_ERROR')) commit({operationDiagnostics:result.diagnostics});
    notify(); busy = false;
    return result.ok ? ok(getViewState()) : result;
  }
  /** Visual-only commands; no semantic mutations. */
  function graphAction(action) {
    if (busy || disposed || !deriveControlState(state).graphControls) return invalid();
    busy = true;
    const result = action === 'FIT' ? graphCall('fit') : action === 'RESIZE' ? graphCall('resize') :
      action === 'ZOOM_IN' || action === 'ZOOM_OUT' ? graphCall('zoom',action === 'ZOOM_IN' ? 1 : -1) : invalid();
    if (!result.ok && result.diagnostics[0]?.code !== 'INVALID_OPERATION') {setGraphError(result);notify();}
    busy = false; return result;
  }
  /** Release renderer resources and invalidate outstanding callbacks. */
  function destroy() { if (!disposed) { disposed = true; if (graphPort) graphCall('destroy'); } }
  return Object.freeze({dispatch,getViewState,graphAction,destroy});
}
