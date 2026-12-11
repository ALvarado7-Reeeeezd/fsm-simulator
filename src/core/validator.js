import {LIMITS,ok,fail,collector} from './limits.js';
import {createMachineModel} from './model.js';
/** Validate parsed rows, explicit DFA/NFA intent, then construct an immutable model. */
export function validateMachine(parsed,type){
  if(type!=='DFA'&&type!=='NFA') return fail('INVALID_TYPE','type','Choose DFA or NFA');
  const e=collector();
  const add=(code,message,row={},category='semantic')=>{const {line,column,section}=row;e.add(code,category,message,{...(line!==undefined?{line,column}:{}),...(section?{section}:{})});};
  for(const h of ['states','alphabet','initial','accepting','transitions']) if(!Array.isArray(parsed?.[h])) return fail('MISSING_SECTION','syntax',`Missing ${h}`);
  if(parsed.states.length>LIMITS.states||parsed.alphabet.length>LIMITS.alphabet) return fail('RESOURCE_LIMIT','resource','Too many members');
  function members(rows,pattern,duplicateCode){const set=new Set();for(const r of rows){if(typeof r.value!=='string'||!pattern.test(r.value)) add('INVALID_LEXEME','Invalid member',r);if(set.has(r.value)) add(duplicateCode,'Duplicate member',r);set.add(r.value);}return set;}
  const states=members(parsed.states,/^[A-Za-z0-9_]{1,64}$/,'DUPLICATE_MEMBER');
  const alphabet=members(parsed.alphabet,/^[A-Za-z0-9]$/,'DUPLICATE_MEMBER');
  const accepting=members(parsed.accepting,/^[A-Za-z0-9_]{1,64}$/,'INVALID_FINAL');
  if(!states.size) add('EMPTY_STATES','At least one state required');
  const initial=parsed.initial[0]?.value;
  if(parsed.initial.length!==1||!states.has(initial)) add('INVALID_INITIAL','Initial must be exactly one declared state',parsed.initial[0]);
  for(const r of parsed.accepting) if(!states.has(r.value)) add('INVALID_FINAL','Unknown final state',r);
  const transitions=new Map();let count=0;
  for(const r of parsed.transitions){
    if(!Array.isArray(r.targets)||!r.targets.length){add('TRANSITION_SYNTAX','Missing destination',r,'syntax');continue;}
    count+=r.targets.length;if(count>LIMITS.destinations)return fail('RESOURCE_LIMIT','resource','Too many written destinations');
    if(!states.has(r.source))add('UNKNOWN_STATE','Unknown source state',r);
    if(r.symbol==='$'||r.symbol==='ε')add('EPSILON_UNSUPPORTED','Epsilon unsupported',r,'syntax');
    else if(!alphabet.has(r.symbol))add('UNKNOWN_SYMBOL','Unknown transition symbol',r);
    if(!transitions.has(r.source))transitions.set(r.source,new Map());const row=transitions.get(r.source);
    if(!row.has(r.symbol))row.set(r.symbol,new Set());const targets=row.get(r.symbol);
    for(const t of r.targets){if(!states.has(t))add('UNKNOWN_STATE',`Unknown target ${t}`,r);targets.add(t);}
  }
  if(e.hasErrors)return e.result();
  if(type==='DFA')for(const q of states)for(const a of alphabet){const size=transitions.get(q)?.get(a)?.size??0;if(size!==1)add(size?'DFA_NONDETERMINISTIC':'DFA_INCOMPLETE',`DFA requires one target for ${q}:${a}`,{},'type');}
  return e.hasErrors?e.result():ok(createMachineModel({type,states,alphabet,initial,accepting,transitions}));
}
