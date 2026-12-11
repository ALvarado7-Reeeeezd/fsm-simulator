/** Stage 04 v1.2 storyboard → production core checks only; no UI/graph/guard selector tested. */
import {test} from '../fixtures/test-api.js';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {A,B,Aplus,definition,model,unwrap} from '../fixtures/machines.js';
import {parseDefinition} from '../../src/core/parser.js';
import {validateMachine} from '../../src/core/validator.js';
import {tokenizeInput,validateInput} from '../../src/core/tokenizer.js';
import * as S from '../../src/core/simulation.js';
const manifest=JSON.parse(readFileSync(new URL('../../docs/design/stage04/assets/screen-manifest.json',import.meta.url),'utf8'));
const scenes=manifest.filter(x=>x.viewport===1280&&x.asset.startsWith('HF-'));
const fixtures={A,B,'A+':Aplus};
const revision={model:1,input:1};
for(const scene of scenes.filter(x=>Array.isArray(x.active))){
  test(`UX-CORE ${scene.id} ${scene.mode} mathematical snapshot`,()=>{
    const m=model(fixtures[scene.fixture]);
    const tokens=unwrap(validateInput(unwrap(tokenizeInput(scene.word)),m));
    const session=unwrap(S.startSimulation(m,tokens,revision));
    for(let i=0;i<scene.position;i++)unwrap(S.stepForward(session,revision));
    assert.deepEqual(S.getSnapshot(session),{position:scene.position,activeStates:scene.active,status:scene.status});
    // Graph error S08: mathematical snapshot only; actual error/Retry/disabled controls require controller/renderer.
  });
}
test('UX-CORE S02 valid model and word, no session yet',()=>{
  const scene=scenes.find(x=>x.id==='S02');const m=model(A);
  assert.deepEqual(unwrap(validateInput(unwrap(tokenizeInput(scene.word)),m)),['0','1']);
  assert.equal(S.getSnapshot(null),null); // READY is controller-derived, not core status.
});
test('UX-CORE S06 partial DFA rejected; missing pair has no fabricated location',()=>{
  const r=validateMachine(unwrap(parseDefinition(definition(A).replace('\nq1:1>q1',''))),'DFA');
  assert.equal(r.ok,false);const d=r.diagnostics.find(x=>x.code==='DFA_INCOMPLETE');
  assert(d);assert.equal(d.line,undefined);assert.equal(d.column,undefined);assert.match(d.message,/q1:1/);
});
test('UX-CORE S07 invalid input has one-based index, no final result',()=>{
  const scene=scenes.find(x=>x.id==='S07');const r=validateInput(unwrap(tokenizeInput(scene.word)),model(A));
  assert.equal(r.ok,false);assert.equal(r.diagnostics[0].code,'INPUT_SYMBOL');assert.equal(r.diagnostics[0].tokenIndex,1);
});
test('SEC-CORE img onerror markup rejected at grammar boundary',()=>{
  const r=parseDefinition(definition(A).replace('\nq0\n','\n<img src=x onerror=alert(1)>\n'));
  assert.equal(r.ok,false);assert(r.diagnostics.some(x=>x.code==='INVALID_LEXEME'));
});
