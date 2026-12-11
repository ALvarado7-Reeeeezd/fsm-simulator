import {LIMITS,ok,fail,collector} from './limits.js';
/** Exact Unicode code points; no normalization or trimming. */
export function tokenizeInput(raw){
  if(typeof raw!=='string')throw new TypeError('Expected input string');
  const tokens=[];for(const c of raw){if(tokens.length===LIMITS.tokens)return fail('RESOURCE_LIMIT','resource','Input exceeds 2000 code points');tokens.push(c);}return ok(tokens);
}
/** Check membership; return immutable independent tokens. */
export function validateInput(tokens,model){
  if(!Array.isArray(tokens))throw new TypeError('Expected tokens array');
  if(tokens.length>LIMITS.tokens)return fail('RESOURCE_LIMIT','resource','Input exceeds 2000 tokens');
  const e=collector();for(let i=0;i<tokens.length;i++)if(!model.hasSymbol(tokens[i]))e.add('INPUT_SYMBOL','input',`Illegal symbol at position ${i+1}`,{tokenIndex:i+1});
  return e.hasErrors?e.result():ok(Object.freeze([...tokens]));
}
