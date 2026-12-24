import json, itertools, os
from locust import HttpUser, task, between, events
from locust.exception import StopUser
identities=json.load(open('/tmp/paw-load-identities.json'))
ids=itertools.cycle(identities)
class CallingMember(HttpUser):
    wait_time=between(3,5)
    def on_start(self):
        self.identity=next(ids)
        self.client.headers.update({'Cookie':'__Host-paw_member='+self.identity['token'],'X-Paw-Batch':'main'})
    def get_state(self):
        with self.client.get('/api/state',name='Calling sheet',catch_response=True) as r:
            if r.status_code!=200: r.failure('State HTTP '+str(r.status_code)); raise StopUser()
            s=r.json()
            if s['me']['id']!=self.identity['id'] or any(c['member']!=self.identity['id'] for c in s['contacts']): r.failure('DATA ISOLATION FAILURE'); self.environment.runner.quit(); raise StopUser()
            return s
    @task
    def call_journey(self):
        s=self.get_state(); c=next(c for c in s['contacts'] if c['id']==self.identity['contactId'])
        with self.client.post('/api/action',name='Call start',json={'action':'callStart','id':c['id'],'revision':s['revision'],'callVersion':c.get('callVersion',0)},catch_response=True) as r:
            if r.status_code!=200: r.failure('Start HTTP '+str(r.status_code)); raise StopUser()
        s=self.get_state(); c=next(c for c in s['contacts'] if c['id']==self.identity['contactId'])
        with self.client.post('/api/action',name='Call remark',json={'action':'call','id':c['id'],'revision':s['revision'],'callVersion':c['callVersion'],'callSessionId':s['activeCall']['id'],'status':'વાત થઈ','notes':'Load fixture '+self.identity['id']},catch_response=True) as r:
            if r.status_code!=200: r.failure('Remark HTTP '+str(r.status_code)); raise StopUser()
        self.get_state()
        if os.getenv('PAW_LOAD_ONCE')=='1': raise StopUser()
@events.quitting.add_listener
def check(environment,**kwargs):
    if environment.stats.total.num_failures: environment.process_exit_code=1
