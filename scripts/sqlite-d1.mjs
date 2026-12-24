// The hosted binding mirrors D1's prepared statements and atomic batch contract.
// Reusing a bounded set avoids recompiling the same calling queries per request.
export function createSqliteD1(db,{cacheSize=128,measure=false}={}){
 const cache=new Map();let queries=0,totalMs=0,maxMs=0;
 function compiled(sql){let q=cache.get(sql);if(!q){q=db.prepare(sql);if(cache.size>=cacheSize)cache.delete(cache.keys().next().value);cache.set(sql,q);}return q;}
 function timed(work){if(!measure)return work();const at=performance.now();try{return work()}finally{const ms=performance.now()-at;queries++;totalMs+=ms;maxMs=Math.max(maxMs,ms)}}
 function statement(sql,args=[]){
  const q=compiled(sql);
  const execute=()=>timed(()=>q.columns().length?{results:q.all(...args),meta:{changes:0}}:{meta:{changes:q.run(...args).changes}});
  return {bind:(...values)=>statement(sql,values),first:async()=>timed(()=>q.get(...args)??null),all:async()=>execute(),run:async()=>execute(),execute};
 }
 return {prepare:sql=>statement(sql),async batch(statements){db.exec('BEGIN');try{const result=statements.map(s=>s.execute());db.exec('COMMIT');return result}catch(error){if(db.isTransaction)db.exec('ROLLBACK');throw error}},metrics(){return {queries,totalMs,maxMs,cachedStatements:cache.size}}};
}
