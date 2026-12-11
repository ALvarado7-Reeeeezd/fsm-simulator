/** Node-only characterization using Stage 04 v1.2 dataset dimensions and sampling protocol.
 * No browser, next paint, graph, final DOM update, controlled hardware or release pass verdict. */
import {performance} from 'node:perf_hooks';
import {cpus,totalmem,platform,arch,release} from 'node:os';
import assert from 'node:assert/strict';
import {A,B,definition,unwrap} from '../fixtures/machines.js';
import {parseDefinition} from '../../src/core/parser.js';
import {validateMachine} from '../../src/core/validator.js';
import {tokenizeInput,validateInput} from '../../src/core/tokenizer.js';
import * as S from '../../src/core/simulation.js';
const rev={model:1,input:1};
function machine(type,n,s,k){
  const states=Array.from({length:n},(_,i)=>`q${i}`),alphabet=Array.from({length:s},(_,i)=>String(i));
  const edges=states.flatMap((q,i)=>alphabet.flatMap((a,j)=>Array.from({length:k},(_,d)=>[q,a,states[(i+j+d+1)%n]])));
  return {type,states,alphabet,edges,initial:states[0],accepting:[states.at(-1)]};
}
const dataset=[['small DFA',A,'01'],['small NFA',B,'abb'],['medium DFA',machine('DFA',20,4,1),'0123'.repeat(125)],['medium NFA',machine('NFA',20,4,3),'0123'.repeat(125)],['stress DFA',machine('DFA',100,10,1),'0123456789'.repeat(200)],['stress NFA',machine('NFA',100,2,50),'01'.repeat(1000)]];
console.log(JSON.stringify({node:process.version,os:platform(),arch:arch(),release:release(),logicalCPUs:cpus().length,cpu:cpus()[0]?.model,ramBytes:totalmem(),warmups:5,repetitions:30,scope:'Node only, shared runtime; topology chosen for stated dataset dimensions'}));
const stats=values=>{const a=[...values].sort((x,y)=>x-y);return {medianMs:(a[14]+a[15])/2,p95Ms:a[Math.ceil(.95*a.length)-1]};};
for(const [name,m,word] of dataset){
  const raw=definition(m),times={parse:[],validate:[],parseValidate:[],forwardCore:[],backwardCore:[],runAllCore:[]};
  for(let i=0;i<35;i++){
    const t0=performance.now(),parsed=unwrap(parseDefinition(raw)),t1=performance.now(),mm=unwrap(validateMachine(parsed,m.type)),t2=performance.now();
    const tokens=unwrap(validateInput(unwrap(tokenizeInput(word)),mm));
    const s=unwrap(S.startSimulation(mm,tokens,rev));
    const a=performance.now();unwrap(S.stepForward(s,rev));const b=performance.now();unwrap(S.stepBackward(s,rev));const c=performance.now();
    const run=unwrap(S.startSimulation(mm,tokens,rev));const d=performance.now();unwrap(S.runAll(run,rev));const e=performance.now();
    assert.equal(S.getSnapshot(run).position,tokens.length);
    if(i>=5){for(const [k,v] of Object.entries({parse:t1-t0,validate:t2-t1,parseValidate:t2-t0,forwardCore:b-a,backwardCore:c-b,runAllCore:e-d}))times[k].push(v);}
  }
  console.log(JSON.stringify({name,states:m.states.length,alphabet:m.alphabet.length,triples:m.edges.length,tokens:word.length, ...Object.fromEntries(Object.entries(times).map(([k,v])=>[k,stats(v)]))}));
}
