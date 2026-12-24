"""Orchestrate the established Locust engine and independent SQL readback.
No concurrent traffic is implemented here. Target is the isolated loopback fixture.
"""
import json, pathlib, subprocess, sys, urllib.request, time, os
root=pathlib.Path(__file__).resolve().parent.parent
prefix=os.environ.get('PAW_LOAD_PREFIX','/tmp/paw-confirmed-native')
engine=os.environ.get('PAW_LOCUST','/tmp/paw-load-venv/bin/locust')
def integrity():
    with urllib.request.urlopen('http://127.0.0.1:4199/__integrity',timeout=20) as r: return json.load(r)
hold400=int(os.environ.get('PAW_LOAD_HOLD400','630'))
plan=[('smoke',5,5,10),('300',300,40,45),('400',400,40,hold400),('recovery',5,5,12)]
summary=[]
for phase,users,rate,seconds in plan:
    name=prefix+'-'+phase
    before=integrity();env=dict(os.environ,PAW_LOAD_OUTPUT=name)
    command=[engine,'-f','load-test/locustfile.py','--headless','-H','http://127.0.0.1:4199','-u',str(users),'-r',str(rate),'-t',str(seconds)+'s','--stop-timeout','30','--csv',name,'--csv-full-history','--only-summary']
    print('Starting',phase,'users',users,'seconds',seconds,flush=True)
    with open(name+'.log','w') as log: result=subprocess.run(command,cwd=root,env=env,stdout=log,stderr=subprocess.STDOUT)
    after=integrity();pathlib.Path(name+'-integrity.json').write_text(json.dumps(after,indent=2))
    outcome=json.load(open(name+'-journeys.json'));counts=outcome['counts'];delta=after['totalCalls']-before['totalCalls']
    passed=result.returncode==0 and counts['failed']==0 and counts['unfinished']==0 and not counts['aborted'] and counts['interrupted_write']==0 and counts['peak_users']==users and len(set(counts['initial_members']))==users and after['allNotesValid'] and after['activeCalls']==0 and delta==counts['completed']
    row={'phase':phase,'users':users,'seconds':seconds,'returncode':result.returncode,'passed':passed,'durable_call_delta':delta,'completed':counts['completed'],'initial_members':len(set(counts['initial_members'])),'unfinished':counts['unfinished'],'aborted':counts['aborted'],'dbPath':after['dbPath']};summary.append(row)
    pathlib.Path(prefix+'-summary.json').write_text(json.dumps(summary,indent=2));print(json.dumps(row),flush=True)
    if not passed:sys.exit(1)
