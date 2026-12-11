import {parseDefinition} from '../../src/core/parser.js';
import {validateMachine} from '../../src/core/validator.js';
export const A={type:'DFA',states:['q0','q1'],alphabet:['0','1'],initial:'q0',accepting:['q1'],edges:[['q0','0','q0'],['q0','1','q1'],['q1','0','q0'],['q1','1','q1']]};
export const B={type:'NFA',states:['s','f'],alphabet:['a','b'],initial:'s',accepting:['f'],edges:[['s','a','s'],['s','a','f'],['f','b','f']]};
export const Aplus={...A,accepting:['q0','q1']}, Bplus={...B,accepting:['s','f']}, Bunion={...B,edges:[...B.edges,['f','a','f']]};
export function definition(m){return ['#states',...m.states,'#initial',m.initial,'#accepting',...m.accepting,'#alphabet',...m.alphabet,'#transitions',...m.edges.map(([q,a,t])=>`${q}:${a}>${t}`)].join('\n');}
export function unwrap(r){if(!r.ok)throw new Error(JSON.stringify(r.diagnostics));return r.value;}
export const model=m=>unwrap(validateMachine(unwrap(parseDefinition(definition(m))),m.type));
