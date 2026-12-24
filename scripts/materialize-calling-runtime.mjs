// Rollback helper: run in a maintenance window with live writers stopped.
// It copies normalized call data into the legacy root before old code is used.
import {DatabaseSync} from 'node:sqlite';
import {isAbsolute,join} from 'node:path';
import {realpathSync} from 'node:fs';
import {fileURLToPath} from 'node:url';
import {createSqliteD1} from './sqlite-d1.mjs';
import {hydrateCallingRuntime} from '../worker/calling-runtime.js';
export async function materializeCallingRuntime(db){
 db.exec('BEGIN IMMEDIATE');
 try{
  if(db.prepare('SELECT COUNT(*) n FROM calling_sessions WHERE session_json IS NOT NULL').get().n)throw Error('Finish active calls and stop live writers before rollback.');
  const row=db.prepare("SELECT value FROM app_state WHERE id='main'").get();if(!row)throw Error('PAW root is missing.');
  const root=await hydrateCallingRuntime({DB:createSqliteD1(db)},JSON.parse(row.value));
  if(Object.values({main:root,...root.batches}).some(b=>Object.keys(b.activeCalls||{}).length))throw Error('Finish legacy active calls before rollback.');
  const encoded=JSON.stringify(root,(key,value)=>['_callRuntimeBatch','_callSessionUsers','_callActivity'].includes(key)?undefined:value);
  db.prepare("UPDATE app_state SET value=?,revision=revision+1 WHERE id='main'").run(encoded);
  for(const table of ['calling_records','calling_sessions','calling_activity','calling_commits'])db.exec('DELETE FROM '+table);
  db.exec('COMMIT');return {ok:true};
 }catch(error){if(db.isTransaction)db.exec('ROLLBACK');throw error;}
}
if(process.argv[1]&&realpathSync(process.argv[1])===fileURLToPath(import.meta.url)){
 const dbPath=process.argv[2]||(process.env.PAW_DATA_DIR&&join(process.env.PAW_DATA_DIR,'paw.sqlite'));if(!dbPath||!isAbsolute(dbPath))throw Error('Pass the absolute PAW database path.');
 const db=new DatabaseSync(dbPath);db.exec('PRAGMA busy_timeout=10000');const backup=dbPath+'.before-materialize-'+Date.now()+'.sqlite';db.prepare('VACUUM INTO ?').run(backup);
 try{console.log(JSON.stringify({...await materializeCallingRuntime(db),backup}));}finally{db.close();}
}
