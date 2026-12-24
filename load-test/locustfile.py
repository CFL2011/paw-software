"""Loopback-only calling workload; distinct authenticated members, no retries."""
import json, os, time, math, collections, pathlib
import gevent, psutil, urllib.request
from gevent.event import Event
from gevent.lock import Semaphore
from locust import HttpUser, task, between, events
from locust.exception import StopUser
identities=json.load(open('/tmp/paw-load-identities.json'))
lock=Semaphore(); available=collections.deque(identities)
barriers={'start':Event(),'remark':Event()}; ready={'start':0,'remark':0}
counts={'started':0,'completed':0,'failed':0,'peak_users':0,'initial_members':[],'aborted':None,'cancelled_read':0,'interrupted_write':0}
recent=collections.deque(); telemetry=[]; running=True; monitor=None; test_env=None; histograms={}
output=os.getenv('PAW_LOAD_OUTPUT','/tmp/paw-calling-run')
def abort(env,reason):
    if counts['aborted'] is None:
        counts['aborted']=reason
        gevent.spawn(env.runner.quit)
def barrier(env,name):
    with lock:
        ready[name]+=1
        if ready[name]==env.parsed_options.num_users: barriers[name].set()
    if not barriers[name].wait(timeout=35):
        abort(env,'Initial '+name+' barrier did not reach all members'); raise StopUser()
@events.test_start.add_listener
def start_monitor(environment,**kwargs):
    global monitor,test_env
    test_env=environment
    process=psutil.Process(); process.cpu_percent()
    def watch():
        while running:
            now=time.monotonic()
            while recent and recent[0][0]<now-10: recent.popleft()
            row={'at':time.time(),'users':environment.runner.user_count,'generator_cpu_percent':process.cpu_percent(),'generator_rss':process.memory_info().rss}
            try:
                with urllib.request.urlopen(environment.host+'/__metrics',timeout=5) as probe:
                    if probe.status==200: row['backend']=json.loads(probe.read())
            except Exception as e: row['backend_probe_error']=str(e)
            row['phase']='steady' if len(counts['initial_members'])==environment.parsed_options.num_users and row['users']==environment.parsed_options.num_users else 'ramp-or-drain'
            counts['peak_users']=max(counts['peak_users'],row['users']);telemetry.append(row)
            if len(recent)>=100:
                errors=sum(x[2] for x in recent); p95=sorted(x[1] for x in recent)[math.ceil(.95*len(recent))-1];row['recent_http_p95_ms']=p95;row['recent_http_samples']=len(recent);row['recent_http_errors']=errors
                if errors/len(recent)>.01: abort(environment,'Recent HTTP failure rate exceeded 1%')
                if p95>5000: abort(environment,'Recent HTTP p95 exceeded 5 seconds')
            gevent.sleep(2)
    monitor=gevent.spawn(watch)
@events.request.add_listener
def observed(request_type,name,response_time,response_length,exception,**kwargs):
    phase='steady' if test_env and len(counts['initial_members'])==test_env.parsed_options.num_users and test_env.runner.user_count==test_env.parsed_options.num_users else 'ramp-or-drain'
    key=phase+'|'+request_type+'|'+name
    bucket=str(round(response_time))
    histograms.setdefault(key,collections.Counter())[bucket]+=1
    if request_type!='JOURNEY': recent.append((time.monotonic(),response_time,exception is not None))
class CallingMember(HttpUser):
    wait_time=between(3,5)
    def on_start(self):
        if not self.host.startswith(('http://127.0.0.1:','http://localhost:')): raise RuntimeError('Fixture workload only allows loopback')
        with lock:
            if not available: raise RuntimeError('Not enough distinct member identities')
            self.identity=available.popleft()
        self.client.headers.update({'Cookie':'__Host-paw_member='+self.identity['token'],'X-Paw-Batch':'main'})
        self.first=True;self.active_ms=0;self.phase="idle";self.journey_failed=False
    def on_stop(self):
        if hasattr(self,'identity'):
            if not self.journey_failed and self.phase=='read': counts['cancelled_read']+=1
            elif not self.journey_failed and self.phase!='idle': counts['interrupted_write']+=1
            with lock: available.append(self.identity)
    def request(self,method,path,name,body=None):
        with self.client.request(method,path,name=name,json=body,timeout=15,catch_response=True) as r:
            self.active_ms+=r.elapsed.total_seconds()*1000
            if r.status_code!=200:
                r.failure(name+' HTTP '+str(r.status_code)+' '+repr(r.error));self.journey_failed=True;counts['failed']+=1;raise StopUser()
            try: return r.json()
            except Exception:
                r.failure(name+' invalid JSON');counts['failed']+=1;abort(self.environment,'Invalid API response');raise StopUser()
    def get_state(self):
        s=self.request('GET','/api/state','Calling sheet')
        if s.get('me',{}).get('id')!=self.identity['id'] or any(c['member']!=self.identity['id'] for c in s['contacts']):
            counts['failed']+=1;abort(self.environment,'DATA ISOLATION FAILURE');raise StopUser()
        return s
    @task
    def call_journey(self):
        counts['started']+=1;self.active_ms=0;self.phase='read';self.journey_failed=False
        s=self.get_state(); c=next(c for c in s['contacts'] if c['id']==self.identity['contactId']); previous=c.get('calls',0)
        if self.first: barrier(self.environment,'start')
        self.phase='starting'
        self.request('POST','/api/action','Call start',{'action':'callStart','id':c['id'],'revision':s['revision'],'callVersion':c.get('callVersion',0)})
        self.phase='calling'
        s=self.get_state(); c=next(c for c in s['contacts'] if c['id']==self.identity['contactId']);session=s['activeCall']['id']
        if s['activeCall']['contactId']!=c['id']:
            counts['failed']+=1;abort(self.environment,'Wrong active contact');raise StopUser()
        if self.first: barrier(self.environment,'remark')
        self.request('POST','/api/action','Call remark',{'action':'call','id':c['id'],'revision':s['revision'],'callVersion':c['callVersion'],'callSessionId':session,'status':'વાત થઈ','notes':'Load fixture '+self.identity['id']})
        saved=self.get_state();contact=next(c for c in saved['contacts'] if c['id']==self.identity['contactId'])
        if contact['calls']!=previous+1 or contact['notes']!='Load fixture '+self.identity['id'] or contact.get('lastCompletedSessionId')!=session or sum(log['sessionId']==session for log in contact['callLog'])!=1 or saved['activeCall'] is not None:
            counts['failed']+=1;abort(self.environment,'DURABLE CALL VERIFICATION FAILURE');raise StopUser()
        counts['completed']+=1;self.phase='idle'
        if self.first: counts['initial_members'].append(self.identity['id'])
        self.first=False
        self.environment.events.request.fire(request_type='JOURNEY',name='Calling workflow',response_time=self.active_ms,response_length=0,exception=None)
        if os.getenv('PAW_LOAD_ONCE')=='1': raise StopUser()
@events.quitting.add_listener
def finish(environment,**kwargs):
    global running
    running=False
    counts['unfinished']=counts['started']-counts['completed']-counts['failed']-counts['cancelled_read']
    pathlib.Path(output+'-journeys.json').write_text(json.dumps({'counts':counts,'telemetry':telemetry,'request_histograms':histograms},indent=2))
    if environment.stats.total.num_failures or counts['failed'] or counts['unfinished'] or counts['aborted'] or counts['interrupted_write']: environment.process_exit_code=1
