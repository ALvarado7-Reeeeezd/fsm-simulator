const models=new WeakSet();
/** Internal builder: only validator supplies verified data. Collections are privately owned. */
export function createMachineModel({type,states,alphabet,initial,accepting,transitions}){
  const qs=Object.freeze([...states]), symbols=Object.freeze([...alphabet]), finals=Object.freeze([...accepting]);
  const qset=new Set(qs), aset=new Set(symbols), fset=new Set(finals), rank=new Map(qs.map((q,i)=>[q,i]));
  const table=new Map();
  for(const [q,row] of transitions) table.set(q,new Map([...row].map(([a,t])=>[a,new Set(t)])));
  const ordered=values=>Object.freeze([...values].sort((a,b)=>rank.get(a)-rank.get(b)));
  const cached=new Map();
  for(const [q,row] of table) cached.set(q,new Map([...row].map(([a,t])=>[a,ordered(t)])));
  const empty=Object.freeze([]);
  const model=Object.freeze({type,states:qs,alphabet:symbols,initial,accepting:finals,hasState:q=>qset.has(q),hasSymbol:a=>aset.has(a),isAccepting:q=>fset.has(q),stateRank:q=>rank.get(q),targets:(q,a)=>cached.get(q)?.get(a)??empty});
  models.add(model);return model;
}
/** Internal provenance check. */
export const isMachineModel = model => models.has(model);
