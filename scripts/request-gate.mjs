// Bound synchronous SQLite work and yield to Node's I/O poll between batches.
// Busy callers queue fairly; new sockets and health checks keep being serviced.
export function createRequestGate({concurrency=8,maxQueue=1024}={}){
 if(!Number.isInteger(concurrency)||concurrency<1||!Number.isInteger(maxQueue)||maxQueue<1)throw Error('Invalid request limits');
 const queue=[];let active=0,scheduled=false,peakActive=0,peakQueued=0,rejected=0;
 function schedule(){if(scheduled)return;scheduled=true;setImmediate(()=>{scheduled=false;while(active<concurrency&&queue.length){const job=queue.shift();active++;peakActive=Math.max(peakActive,active);Promise.resolve().then(job.work).then(job.resolve,job.reject).finally(()=>{active--;if(queue.length)schedule()});}});}
 return {run(work){if(queue.length>=maxQueue){rejected++;return Promise.reject(Object.assign(new Error('PAW is busy. Please try again shortly.'),{status:503}));}return new Promise((resolve,reject)=>{queue.push({work,resolve,reject});peakQueued=Math.max(peakQueued,queue.length);schedule()});},metrics(){return {active,queued:queue.length,peakActive,peakQueued,rejected,concurrency,maxQueue}}};
}
export function configureCallingHttp(server){server.keepAliveTimeout=65000;server.headersTimeout=70000;server.requestTimeout=120000;}
