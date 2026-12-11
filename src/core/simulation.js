import {LIMITS,ok,fail,collector} from './limits.js';
import {isMachineModel} from './model.js';
const sessions=new WeakMap();
const invalid=()=>fail('INVALID_OPERATION','operation','Invalid session, revision or cursor');
const validRevision=r=>r&&Number.isSafeInteger(r.model)&&r.model>=0&&Number.isSafeInteger(r.input)&&r.input>=0;
/** Shared exact transition: union all successors, stable declaration order. */
export function getNextStates(model,active,symbol){
  if(!model.hasSymbol(symbol)||active.some(q=>!model.hasState(q))||(model.type==='DFA'&&active.length!==1))throw new Error('Transition invariant violated');
  const next=new Set();for(const q of active){const targets=model.targets(q,symbol);if(model.type==='DFA'&&targets.length!==1)throw new Error('DFA totality invariant');for(const t of targets)next.add(t);}
  return Object.freeze([...next].sort((a,b)=>model.stateRank(a)-model.stateRank(b)));
}
const statusAt=(m,a,i,n)=>i<n?'RUNNING':a.some(q=>m.isAccepting(q))?'ACCEPTED':'REJECTED';
const snapshot=(m,a,i,n)=>Object.freeze({position:i,activeStates:Object.freeze([...a]),status:statusAt(m,a,i,n)});
/** Start an opaque session at position zero; copy tokens and revision. */
export function startSimulation(model,tokens,revision){
  if(!validRevision(revision)||!isMachineModel(model)||!Array.isArray(tokens))return invalid();
  if(tokens.length>LIMITS.tokens)return fail('RESOURCE_LIMIT','resource','Input exceeds 2000 tokens');
  const e=collector();for(let i=0;i<tokens.length;i++)if(!model.hasSymbol(tokens[i]))e.add('INPUT_SYMBOL','input','Illegal input symbol',{tokenIndex:i+1});if(e.hasErrors)return e.result();
  const handle=Object.freeze({});sessions.set(handle,{model,tokens:Object.freeze([...tokens]),revision:{model:revision.model,input:revision.input},history:[snapshot(model,[model.initial],0,tokens.length)],cursor:0});return ok(handle);
}
function guarded(handle,revision){const s=sessions.get(handle);return s&&validRevision(revision)&&s.revision.model===revision.model&&s.revision.input===revision.input?s:null;}
function advance(s){if(!s.history[s.cursor+1]){const a=getNextStates(s.model,s.history[s.cursor].activeStates,s.tokens[s.cursor]);s.history.push(snapshot(s.model,a,s.cursor+1,s.tokens.length));}s.cursor++;}
/** Consume exactly one token; reuse cached future snapshot. */
export function stepForward(session,revision){const s=guarded(session,revision);if(!s||s.cursor>=s.tokens.length)return invalid();advance(s);return ok(session);}
/** Restore preceding snapshot, never invert transitions. */
export function stepBackward(session,revision){const s=guarded(session,revision);if(!s||s.cursor===0)return invalid();s.cursor--;return ok(session);}
/** Compute remaining snapshots in staged history, commit only on success. */
export function runAll(session,revision){const s=guarded(session,revision);if(!s||s.cursor>=s.tokens.length)return invalid();const staged={...s,history:[...s.history]};while(staged.cursor<staged.tokens.length)advance(staged);s.history=staged.history;s.cursor=staged.cursor;return ok(session);}
/** Caller replaces its reference with null; model and input untouched. */
export function resetSimulation(sessionOrNull){return null;}
/** Detached immutable snapshot, or null when absent. */
export function getSnapshot(sessionOrNull){const s=sessions.get(sessionOrNull);if(!s)return null;const v=s.history[s.cursor];return Object.freeze({...v,activeStates:Object.freeze([...v.activeStates])});}
