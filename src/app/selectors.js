import {getSnapshot} from '../core/simulation.js';

/** Derive all guards from the current model, graph revision and snapshot. */
export function deriveControlState(state, snapshot = getSnapshot(state.session)) {
  const ready = !!state.model && state.validatedTokens !== null &&
    state.graphStatus === 'READY' && state.graphRevision === state.modelRevision;
  const remaining = ready && !!snapshot && snapshot.position < state.validatedTokens.length;
  return Object.freeze({start: ready && !snapshot, forward: remaining,
    backward: ready && !!snapshot && snapshot.position > 0, runAll: remaining,
    reset: !!snapshot, retryGraph: !!state.model && state.graphStatus === 'ERROR',
    graphControls: !!state.model && state.graphStatus === 'READY' && state.graphRevision === state.modelRevision});
}

const copyDiagnostics = rows => Object.freeze(rows.map(d => Object.freeze({...d})));
/** Detached presentation projection; no simulation decisions are computed here. */
export function deriveViewState(state) {
  const snapshot = getSnapshot(state.session);
  const tokens = state.validatedTokens;
  const position = tokens === null ? null : snapshot?.position ?? 0;
  return Object.freeze({selectedType: state.selectedType, rawDefinition: state.rawDefinition,
    rawInput: state.rawInput, definitionStatus: state.definitionStatus, model: state.model,
    modelRevision: state.modelRevision, inputRevision: state.inputRevision,
    graphStatus: state.graphStatus, graphRevision: state.graphRevision, renderEpoch: state.renderEpoch,
    definitionDiagnostics: copyDiagnostics(state.definitionDiagnostics),
    inputDiagnostics: copyDiagnostics(state.inputDiagnostics),
    graphDiagnostics: copyDiagnostics(state.graphDiagnostics),
    operationDiagnostics: copyDiagnostics(state.operationDiagnostics),
    inputStatus: tokens !== null ? 'VALID' : state.inputDiagnostics.length ? 'INVALID' : 'UNCHECKED',
    status: snapshot?.status ?? (state.inputDiagnostics.length ? 'INPUT ERROR' :
      tokens !== null && state.model && state.graphStatus === 'READY' && state.graphRevision === state.modelRevision ? 'READY' : null),
    snapshot, position, total: tokens?.length ?? null,
    consumed: Object.freeze(tokens?.slice(0, position) ?? []),
    unconsumed: Object.freeze(tokens?.slice(position) ?? []),
    nextSymbol: tokens?.[position] ?? null, activeStates: snapshot?.activeStates ?? null,
    controls: deriveControlState(state, snapshot)});
}
