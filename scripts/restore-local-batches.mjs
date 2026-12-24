// One-time, reversible cleanup of batches made by the old automatic importer.
import {realpathSync} from 'node:fs';
import {fileURLToPath} from 'node:url';
import {DatabaseSync} from 'node:sqlite';
export function restoreLocalBatches(original, now=new Date().toISOString()) {
 const root=structuredClone(original),archived=[];
 for(const [id,batch] of Object.entries(root.batches||{})){
  if(batch.archivedAt || !batch.cflWorkshopId || id!=='cfl-'+encodeURIComponent(batch.cflWorkshopId) || batch.rosterImports?.['paw29-user-screenshots-v1']?.source!=='CFL workshop; no default roster')continue;
  batch.archivedAt=now;batch.archivedBy='Owner requested local batch list';archived.push({id,name:batch.batchName,contacts:batch.contacts?.length||0});
 }
 const importedLabel=root.cflWorkshopTitle&&(root.cflSourceBatchName||root.batchName===root.cflWorkshopTitle+' · Main Batch')?root.cflWorkshopTitle+' · '+(root.cflSourceBatchName||'Main Batch'):null;
 if(importedLabel&&root.batchName===importedLabel){root.batchName=root.cflWorkshopTitle;if(root.workshop?.name===importedLabel)root.workshop.name=root.batchName}
 root.cflSelectionEnabled=true;
 return {root,archived};
}
if(process.argv[1]&&realpathSync(process.argv[1])===fileURLToPath(import.meta.url)){
 if(!process.env.PAW_DATA_DIR)throw Error('Load the PAW server environment first.');
 const db=new DatabaseSync(process.env.PAW_DATA_DIR+'/paw.sqlite');db.exec('PRAGMA busy_timeout=10000');
 const backup=process.env.PAW_DATA_DIR+'/before-local-batch-list-'+Date.now()+'.sqlite';db.prepare('VACUUM INTO ?').run(backup);
 db.exec('BEGIN IMMEDIATE');
 try{
  const row=db.prepare('SELECT value,revision FROM app_state WHERE id=?').get('main');
  const result=restoreLocalBatches(JSON.parse(row.value));
  if(db.prepare('UPDATE app_state SET value=?,revision=revision+1 WHERE id=? AND revision=?').run(JSON.stringify(result.root),'main',row.revision).changes!==1)throw Error('Concurrent update.');
  db.exec('COMMIT');console.log(JSON.stringify({backup,archived:result.archived,active:Object.entries({main:result.root,...result.root.batches}).filter(([,b])=>!b.archivedAt).map(([id,b])=>({id,name:b.batchName,contacts:b.contacts.length})),connectionPreserved:Boolean(result.root.cflWorkshopId&&result.root.cflSourceBatchId)}));
 }catch(error){db.exec('ROLLBACK');throw error}finally{db.close()}
}
