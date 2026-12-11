import {LIMITS,ok,fail,collector} from './limits.js';
const headers=['states','initial','accepting','alphabet','transitions'];
const name=/^[A-Za-z0-9_]{1,64}$/;
const symbol=/^[A-Za-z0-9]$/;
/** Parse raw definition into section rows with 1-based source spans, not a model. */
export function parseDefinition(raw){
  if(typeof raw!=='string') throw new TypeError('Expected definition string');
  if(raw.length>LIMITS.definitionBytes || new TextEncoder().encode(raw).length>LIMITS.definitionBytes) return fail('RESOURCE_LIMIT','resource','Definition exceeds 256 KiB');
  const errors=collector(), parsed=Object.fromEntries(headers.map(h=>[h,[]])), seen=new Set();
  let section=null, destinations=0;
  const lines=raw.replace(/\r\n/g,'\n').split('\n');
  for(let i=0;i<lines.length;i++){
    let original=lines[i], offset=0;
    if(i===0&&original.startsWith('\uFEFF')){original=original.slice(1);offset=1;}
    const leading=original.match(/^[ \t]*/)[0].length;
    const text=original.replace(/^[ \t]+|[ \t]+$/g,'');
    const span={line:i+1,column:leading+offset+1,...(section?{section}:{})};
    const error=(code,message)=>errors.add(code,'syntax',message,span);
    if(!text) continue;
    if(text.startsWith('#')){
      const h=text.slice(1);
      if(!headers.includes(h)||seen.has(h)){error('SECTION_INVALID','Unknown or duplicate header');section=null;continue;}
      section=h;seen.add(h);continue;
    }
    if(!section){error('SECTION_INVALID','Content outside section');continue;}
    if(section==='transitions'&&/^[A-Za-z0-9_]+[ \t]*:[ \t]*[$ε][ \t]*>/.test(text)){error('EPSILON_UNSUPPORTED','Epsilon transitions are unsupported');continue;}
    if(/[^\x20-\x7E\t]/.test(text)){error('INVALID_LEXEME','Illegal character');continue;}
    if(section==='transitions'){
      const m=/^([A-Za-z0-9_]+)[ \t]*:[ \t]*([A-Za-z0-9])[ \t]*>[ \t]*([A-Za-z0-9_]+(?:[ \t]*,[ \t]*[A-Za-z0-9_]+)*)$/.exec(text);
      if(!m){error('TRANSITION_SYNTAX','Use source:symbol>target[,target]');continue;}
      const targets=m[3].split(',').map(s=>s.trim());
      if(!name.test(m[1])||targets.some(t=>!name.test(t))){error('INVALID_LEXEME','Invalid state name');continue;}
      destinations+=targets.length;
      if(destinations>LIMITS.destinations) return fail('RESOURCE_LIMIT','resource','Too many written destinations',span);
      parsed[section].push({source:m[1],symbol:m[2],targets,...span});
    }else{
      if(!(section==='alphabet'?symbol:name).test(text)){error('INVALID_LEXEME','Invalid state or alphabet member');continue;}
      parsed[section].push({value:text,...span});
      if((section==='states'&&parsed.states.length>LIMITS.states)||(section==='alphabet'&&parsed.alphabet.length>LIMITS.alphabet)) return fail('RESOURCE_LIMIT','resource','Too many members',span);
    }
  }
  for(const h of headers) if(!seen.has(h)) errors.add('MISSING_SECTION','syntax',`Missing #${h}`,{section:h});
  return errors.hasErrors?errors.result():ok(parsed);
}
