/** Approved resource policy. */
export const LIMITS = Object.freeze({definitionBytes:262144, states:100, nameLength:64, alphabet:62, destinations:10000, tokens:2000, diagnostics:50});
/** Result helpers; reserve final diagnostic slot for overflow summary. */
export const ok = value => ({ok:true,value});
export const fail = (code,category,message,location={}) => ({ok:false,diagnostics:[{code,category,message,...location}]});
export function collector(){
  const rows=[]; let count=0;
  return {add(code,category,message,location={}){count++; if(rows.length<LIMITS.diagnostics) rows.push({code,category,message,...location});}, get hasErrors(){return count>0;}, result(){return {ok:false,diagnostics:count>LIMITS.diagnostics?[...rows.slice(0,49),{code:'DIAGNOSTIC_LIMIT',category:'resource',message:`${count-49} additional diagnostics omitted`}]:rows};}};
}
