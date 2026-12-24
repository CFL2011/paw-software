import test from 'node:test';
import assert from 'node:assert/strict';
import {addTeamRoster} from './worker/team-roster.js';
test('roster import shares a known staff identity across phases and rejects ambiguous email ownership',()=>{
 const s={users:[{id:'m',name:'Same Person',email:'same@example.test',role:'member',team:'mission',active:true}]};let id=0;
 const payload={team:'during',reviewed:true,rows:[{ref:'leader',name:'Same Person',email:'same@example.test',role:'leader',region:'india'}]};
 assert.deepEqual(addTeamRoster(s,payload,()=>String(++id)),{added:1,skipped:0});
 assert.deepEqual(addTeamRoster(s,payload,()=>String(++id)),{added:0,skipped:1});
 assert.equal(s.users.filter(u=>u.email==='same@example.test').length,2);
 const before=JSON.stringify(s);
 assert.throws(()=>addTeamRoster(s,{...payload,rows:[{...payload.rows[0],ref:'bad',name:'Different Person'}]},()=>String(++id)));
 assert.equal(JSON.stringify(s),before);
 assert.throws(()=>addTeamRoster(s,{...payload,rows:[{...payload.rows[0],ref:'invalid',email:'bad'}]},()=>String(++id)));
 assert.equal(JSON.stringify(s),before);
});
