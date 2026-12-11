const statusHelp = Object.freeze({READY:'Mesin dan string valid. Tekan Start.',RUNNING:'Simulasi berjalan. Hasil akhir setelah semua simbol dibaca.',ACCEPTED:'Seluruh string dibaca; setidaknya satu state aktif termasuk F.',REJECTED:'Seluruh string dibaca; tidak ada state aktif yang termasuk F.','INPUT ERROR':'Perbaiki string uji. Input ilegal bukan REJECTED.'});
const definitionHelp = Object.freeze({EMPTY:'Belum ada mesin. Buat definisi.',DIRTY:'Definisi berubah. Buat ulang mesin untuk melanjutkan.',INVALID:'Definisi tidak valid. Perbaiki diagnostik berikut.'});
const graphHelp = Object.freeze({NONE:['Belum ada diagram','Buat definisi FSM yang valid.'],PENDING:['Visualisasi menunggu Tahap 07','Model valid. Renderer belum terintegrasi.'],LOADING:['Menyiapkan diagram','Tunggu hingga graf tersedia.'],ERROR:['Graf tidak tersedia','Model dan hasil matematika tetap tersimpan. Coba Retry Graph.'],READY:['','']});
const diagnosticLabels = Object.freeze({MISSING_SECTION:'Bagian wajib belum ditemukan.',SECTION_INVALID:'Header atau isi section tidak valid.',TRANSITION_SYNTAX:'Gunakan asal:simbol>tujuan[,tujuan].',DFA_INCOMPLETE:'DFA belum lengkap.',DFA_NONDETERMINISTIC:'DFA memiliki lebih dari satu tujuan.',INPUT_SYMBOL:'Simbol di luar alfabet.',RESOURCE_LIMIT:'Batas sumber daya terlampaui.',EPSILON_UNSUPPORTED:'Transisi epsilon tidak didukung.'});
const diagnosticText = d => [d.code, d.section ? `#${d.section}` : null, d.line !== undefined ? `Baris ${d.line}${d.column !== undefined ? `, kolom ${d.column}` : ''}` : null, d.tokenIndex !== undefined ? `Posisi ${d.tokenIndex}` : null, diagnosticLabels[d.code], d.message].filter(Boolean).join(' · ');
const setText = (node,text) => {if(node.textContent !== text) node.textContent=text;};
/** Bind semantic DOM controls and render a detached ViewState. No FSM algorithm here. */
export function createView(document) {
  const byId = id => {const node=document.getElementById(id);if(!node)throw new Error(`Missing UI element: ${id}`);return node;};
  const ids = ['definition','definition-feedback','definition-errors','create','word','input-errors','start','reset','forward','backward','run-all','position','tokens','progress-text','active','status','status-help','operation-errors','zoom-out','zoom-in','fit','retry','graph-mount','graph-placeholder','graph-heading','graph-message','graph-feedback','graph-errors','graph-equivalent','graph-text'];
  const el = Object.fromEntries(ids.map(id=>[id,byId(id)]));
  const radio = [...document.querySelectorAll('input[name="machine-type"]')];
  const graphPanel = document.querySelector('.graph');
  let cleanup = null, lastModel = null, lastTokenKey = null;
  const diagnosticCache = new Map();
  function renderDiagnostics(id, rows) {
    const key=JSON.stringify(rows); if(diagnosticCache.get(id)===key)return;
    diagnosticCache.set(id,key);
    const fragment=document.createDocumentFragment();
    for(const row of rows){const li=document.createElement('li');li.textContent=diagnosticText(row);fragment.append(li);}
    el[id].replaceChildren(fragment);el[id].hidden=rows.length===0;
  }
  /** Subscribe native events; returned cleanup removes every listener. */
  function bindEvents(emit, graphAction) {
    cleanup?.(); const listeners=[];
    const bind=(node,type,fn)=>{node.addEventListener(type,fn);listeners.push(()=>node.removeEventListener(type,fn));};
    bind(el.definition,'input',()=>emit({type:'EDIT_DEFINITION',value:el.definition.value}));
    bind(el.word,'input',()=>emit({type:'EDIT_STRING',value:el.word.value}));
    for(const r of radio)bind(r,'change',()=>{if(r.checked)emit({type:'CHANGE_TYPE',value:r.value});});
    for(const [id,type] of Object.entries({create:'CREATE',start:'START',reset:'RESET',forward:'FORWARD',backward:'BACKWARD','run-all':'RUN_ALL',retry:'RETRY_GRAPH'}))bind(el[id],'click',()=>emit({type}));
    for(const [id,action] of Object.entries({'zoom-in':'ZOOM_IN','zoom-out':'ZOOM_OUT',fit:'FIT'}))bind(el[id],'click',()=>graphAction(action));
    cleanup=()=>{for(const remove of listeners)remove();cleanup=null;};return cleanup;
  }
  function renderModel(model){
    if(model===lastModel)return;lastModel=model;
    el['graph-text'].replaceChildren();
    if(!model)return;
    const fragment=document.createDocumentFragment();
    const append=text=>{const p=document.createElement('p');p.textContent=text;fragment.append(p);};
    append(`Q = {${model.states.join(', ')}}`);append(`Σ = {${model.alphabet.join(', ')}}`);append(`q₀ = ${model.initial}`);append(`F = {${model.accepting.join(', ')}}`);
    let count=0;
    for(const q of model.states)for(const a of model.alphabet){const targets=model.targets(q,a);if(targets.length){append(`δ(${q}, ${a}) = {${targets.join(', ')}}`);count++;}}
    if(!count)append('Tidak ada transisi tertulis.');
    if(model.type==='NFA')append('Pasangan yang tidak tercantum memiliki tujuan ∅.');
    el['graph-text'].append(fragment);
  }
  function renderTokens(v){
    const key=JSON.stringify([v.position,v.consumed,v.unconsumed]);if(key===lastTokenKey)return;lastTokenKey=key;
    const frag=document.createDocumentFragment();
    for(const [i,t] of [...v.consumed,...v.unconsumed].entries()){
      const span=document.createElement('span');span.className='token'+(i<v.position?' consumed':i===v.position?' next':'');span.textContent=t;frag.append(span);
    }
    el.tokens.replaceChildren(frag);
    const next=el.tokens.querySelector('.next');if(next){const box=el.tokens.getBoundingClientRect(),r=next.getBoundingClientRect();if(r.right>box.right||r.left<box.left)el.tokens.scrollLeft+=r.left-box.left;}
  }
  /** Render only the immutable view projection. */
  function render(v){
    if(el.definition.value!==v.rawDefinition)el.definition.value=v.rawDefinition;
    if(el.word.value!==v.rawInput)el.word.value=v.rawInput;
    for(const r of radio)r.checked=r.value===v.selectedType;
    setText(el['definition-feedback'],v.definitionStatus==='VALID'?`✓ Definisi valid · ${v.selectedType}`:definitionHelp[v.definitionStatus]);
    el.definition.setAttribute('aria-invalid',String(v.definitionStatus==='INVALID'));
    el.word.setAttribute('aria-invalid',String(v.inputStatus==='INVALID'));
    renderDiagnostics('definition-errors',v.definitionDiagnostics);renderDiagnostics('input-errors',v.inputDiagnostics);renderDiagnostics('graph-errors',v.graphDiagnostics);renderDiagnostics('operation-errors',v.operationDiagnostics);
    graphPanel.dataset.status=v.graphStatus;
    const [heading,message]=graphHelp[v.graphStatus];
    setText(el['graph-heading'],heading);setText(el['graph-message'],message);
    el['graph-placeholder'].hidden=v.graphStatus==='READY';
    el['graph-mount'].hidden=!['READY','LOADING'].includes(v.graphStatus);
    setText(el['graph-feedback'],v.graphStatus==='PENDING'?'Kontrol simulasi tersedia setelah graf READY.':v.graphStatus==='ERROR'?'Graf gagal. Retry Graph untuk memulihkan.':'');
    el.retry.hidden=!v.controls.retryGraph;el.retry.disabled=!v.controls.retryGraph;
    for(const id of ['zoom-in','zoom-out','fit'])el[id].disabled=!v.controls.graphControls;
    renderModel(v.model);el['graph-equivalent'].hidden=!v.model;
    for(const [id,flag] of Object.entries({start:'start',reset:'reset',forward:'forward',backward:'backward','run-all':'runAll'}))el[id].disabled=!v.controls[flag];
    el.start.classList.toggle('primary',v.controls.start);el.forward.classList.toggle('primary',v.controls.forward);
    setText(el.position,v.position===null?'Posisi —':`Posisi ${v.position}/${v.total}`);renderTokens(v);
    setText(el['progress-text'],v.position===null?'':v.total===0?'String kosong (ε).':`Dibaca: ${v.consumed.join('')||'—'} · Berikutnya: ${v.nextSymbol??'—'} · Belum dibaca: ${v.unconsumed.join('')||'—'}`);
    setText(el.active,`State aktif: ${v.activeStates===null?'— (belum mulai)':v.activeStates.length?`{${v.activeStates.join(', ')}}`:'∅ (tidak ada state aktif)'}`);
    setText(el.status,v.status??'—');el.status.dataset.status=v.status??'';
    setText(el['status-help'],v.status?statusHelp[v.status]:v.graphStatus==='PENDING'?'Start menunggu integrasi graf Tahap 07.':'Hasil akhir hanya setelah semua simbol dibaca.');
  }
  return Object.freeze({bindEvents,render,destroy:()=>cleanup?.(),graphMount:el['graph-mount']});
}
