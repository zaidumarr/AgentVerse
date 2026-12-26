import fs from 'node:fs';
import os from 'node:os';
import crypto from 'node:crypto';
import {Worker,isMainThread,parentPort,workerData} from 'node:worker_threads';
import {performance} from 'node:perf_hooks';
const fields=['characters','words','sentence_marks','lines','section_mentions','usc_mentions','cfr_mentions','shall','may','must','not','means','except','numbers','year_mentions'];
const count=(s,re)=>(s.match(re)||[]).length;
const features=[
 s=>s.length,s=>count(s,/\b\w+\b/g),s=>count(s,/[.!?]+/g),s=>s.split('\n').length,
 s=>count(s,/\bsections?\b|§/gi),s=>count(s,/\bU\.?\s*S\.?\s*C\.?\b/gi),s=>count(s,/\bC\.?\s*F\.?\s*R\.?\b/gi),
 s=>count(s,/\bshall\b/gi),s=>count(s,/\bmay\b/gi),s=>count(s,/\bmust\b/gi),s=>count(s,/\bnot\b/gi),
 s=>count(s,/\bmeans\b/gi),s=>count(s,/\bexcept\b/gi),s=>count(s,/\b\d+(?:\.\d+)?\b/g),s=>count(s,/\b(?:18|19|20)\d{2}\b/g)
];
const decoder=new TextDecoder();
function decode(bytes,offsets,r){return decoder.decode(bytes.subarray(offsets[r],offsets[r+1]))}
function fillRows(bytes,offsets,start,end,out,base=0){
 for(let r=start;r<end;r++){const txt=decode(bytes,offsets,r);for(let c=0;c<15;c++)out[(r-base)*15+c]=features[c](txt)}
}
function auditColumn(matrix,c,count){let sum=0;for(let r=0;r<count;r++){const v=matrix[r*15+c];if(v<0)throw Error('Missing cell');sum+=v}return sum}
if(!isMainThread){
 const bytes=new Uint8Array(workerData.bytes),offsets=new Uint32Array(workerData.offsets),n=offsets.length-1;
 parentPort.on('message',msg=>{
   try{
    const t=performance.now();
    if(msg.type==='independent'){
      const out=new Int32Array((msg.end-msg.start)*15);fillRows(bytes,offsets,msg.start,msg.end,out,msg.start);
      parentPort.postMessage({id:msg.id,start:msg.start,values:out,ms:performance.now()-t},[out.buffer]);
    }else if(msg.type==='matrix'){
      const out=new Int32Array(msg.matrix);fillRows(bytes,offsets,msg.start,msg.end,out);
      parentPort.postMessage({id:msg.id,ms:performance.now()-t});
    }else if(msg.type==='specialist'){
      const out=new Int32Array(msg.matrix);for(let r=0;r<n;r++)out[r*15+msg.col]=features[msg.col](decode(bytes,offsets,r));
      parentPort.postMessage({id:msg.id,ms:performance.now()-t});
    }else if(msg.type==='audit'){
      const sum=auditColumn(new Int32Array(msg.matrix),msg.col,n);
      parentPort.postMessage({id:msg.id,sum,ms:performance.now()-t});
    }
   }catch(e){parentPort.postMessage({id:msg.id,error:String(e)})}
 });
 parentPort.postMessage({ready:true});
}else{
 function readCorpus(directory){
   const map=new Map();
   for(const f of fs.readdirSync(directory).filter(x=>x.endsWith('.ndjson')).sort()){
    for(const line of fs.readFileSync(directory+'/'+f,'utf8').split('\n').filter(Boolean)){
     const d=JSON.parse(line);if(typeof d.text!=='string'||d.text.trim().length<50||!d.sourceUrl)continue;
     const prev=map.get(d.sourceUrl);if(!prev||prev.text.length<d.text.length)map.set(d.sourceUrl,d);
    }
   }
   return [...map.values()].sort((a,b)=>a.sourceUrl.localeCompare(b.sourceUrl));
 }
 function workload(docs,n){
   // No synthetic legal text. Repeat real excerpts deterministically only for the load-test condition.
   const texts=Array.from({length:n},(_,i)=>docs[i%docs.length].text),enc=new TextEncoder();
   const sizes=texts.map(t=>enc.encode(t).length);const total=sizes.reduce((a,b)=>a+b,0);
   const bytes=new SharedArrayBuffer(total),offsets=new SharedArrayBuffer(4*(n+1));
   const b=new Uint8Array(bytes),o=new Uint32Array(offsets);let cur=0;
   texts.forEach((s,i)=>{o[i]=cur;const v=enc.encode(s);b.set(v,cur);cur+=v.length});o[n]=cur;
   return {bytes,offsets,n,total};
 }
 function hash(m){return crypto.createHash('sha256').update(Buffer.from(m.buffer,m.byteOffset,m.byteLength)).digest('hex')}
 function verify(m,expected){const h=hash(m);if(expected&&h!==expected)throw Error('Output matrix mismatch');return h}
 function localAudit(m,n){return fields.map((_,c)=>auditColumn(m,c,n))}
 const mean=a=>a.reduce((s,v)=>s+v,0)/a.length;
 const median=a=>{const x=[...a].sort((a,b)=>a-b);return x.length%2?x[x.length>>1]:(x[x.length/2-1]+x[x.length/2])/2};
 async function runExperiment(corpus,n,workers,trials){
   const data=workload(corpus,n),bytes=new Uint8Array(data.bytes),offsets=new Uint32Array(data.offsets);
   const reference=new Int32Array(n*15);fillRows(bytes,offsets,0,n,reference);const expected=hash(reference),expectedSums=localAudit(reference,n);
   let serial=0,seq=0;
   const boot=performance.now(),pool=await Promise.all(Array.from({length:workers},()=>new Promise((resolve,reject)=>{
     const w=new Worker(new URL(import.meta.url),{workerData:{bytes:data.bytes,offsets:data.offsets}});
     const ready=m=>{if(m.ready){w.off('message',ready);resolve(w)}};w.on('message',ready);w.on('error',reject);
   })));const startupMs=performance.now()-boot;
   function send(w,msg){return new Promise((resolve,reject)=>{const id=++seq;const handler=m=>{if(m.id===id){w.off('message',handler);m.error?reject(Error(m.error)):resolve(m)}};w.on('message',handler);w.postMessage({...msg,id})})}
   const modes=['serial','independent','shared_matrix','column_specialists'];const observations=[];
   try{
    for(let trial=-1;trial<trials;trial++){
     const order=Array.from({length:4},(_,i)=>modes[(i+(trial+4))%4]);
     for(const mode of order){
      const begin=performance.now(),m=new Int32Array(mode==='shared_matrix'||mode==='column_specialists'?new SharedArrayBuffer(n*15*4):new ArrayBuffer(n*15*4));m.fill(-1);
      let compute=0,merge=0,audit=0;
      const t=performance.now();
      if(mode==='serial')fillRows(bytes,offsets,0,n,m);
      else if(mode==='column_specialists'){
       // 15 distinct matrix columns; if pool has fewer workers, process several columns per worker.
       await Promise.all(pool.map(async(w,i)=>{for(let col=i;col<15;col+=workers)await send(w,{type:'specialist',col,matrix:m.buffer})}));
      }else{
       const result=await Promise.all(pool.map((w,i)=>send(w,{type:mode==='independent'?'independent':'matrix',start:Math.floor(i*n/workers),end:Math.floor((i+1)*n/workers),matrix:mode==='shared_matrix'?m.buffer:undefined})));
       compute=performance.now()-t;
       if(mode==='independent'){const mt=performance.now();for(const item of result)m.set(item.values,item.start*15);merge=performance.now()-mt}
      }
      if(!compute)compute=performance.now()-t;
      const at=performance.now();
      let sums;
      if(mode==='shared_matrix'||mode==='column_specialists'){
        const entries=await Promise.all(pool.map(async(w,i)=>{const a=[];for(let col=i;col<15;col+=workers){const r=await send(w,{type:'audit',col,matrix:m.buffer});a.push([col,r.sum])}return a}));
        sums=Array(15);for(const [col,sum] of entries.flat())sums[col]=sum;
      }else sums=localAudit(m,n);
      if(JSON.stringify(sums)!==JSON.stringify(expectedSums))throw Error('Audit mismatch');
      const digest=verify(m,expected);audit=performance.now()-at;
      const totalMs=performance.now()-begin;
      if(trial>=0)observations.push({trial,mode,totalMs,computeMs:compute,mergeMs:merge,auditMs:audit,digest,decodedDocuments:mode==='column_specialists'?15*n:n});
     }
    }
   }finally{await Promise.all(pool.map(w=>w.terminate()))}
   const summaries=modes.map(mode=>{
    const vals=observations.filter(x=>x.mode===mode),med=median(vals.map(v=>v.totalMs));
    return {mode,medianMs:med,minMs:Math.min(...vals.map(v=>v.totalMs)),maxMs:Math.max(...vals.map(v=>v.totalMs)),medianComputeMs:median(vals.map(v=>v.computeMs)),medianMergeMs:median(vals.map(v=>v.mergeMs)),medianAuditMs:median(vals.map(v=>v.auditMs)),documentsPerSecond:n/(med/1000),decodedDocuments:vals[0].decodedDocuments,outputMatch:vals.every(v=>v.digest===expected)};
   });
   const baseline=summaries[0].medianMs;for(const s of summaries)s.speedup=baseline/s.medianMs;
   return {jobs:n,uniqueSectionUnits:Math.min(n,corpus.length),utf8Bytes:data.total,workers,trials,startupMs,expectedSha256:expected,fields,expectedSums,summaries,observations};
 }
 const corpus=readCorpus(process.argv[2]??'corpus');if(!corpus.length)throw Error('No public text records found');
 const countsByTitle={};for(const d of corpus)countsByTitle[d.title]=(countsByTitle[d.title]??0)+1;
 const out={hardware:{platform:os.platform(),arch:os.arch(),logicalCPUs:os.cpus().length,memGiB:os.totalmem()/2**30,node:process.version},corpus:{uniqueSectionUnits:corpus.length,countsByTitle,sourceCommit:'fbb76033825661e124636ef96af8fb8588386c62',sourceRepository:'https://github.com/CourtGPT/us-code',unit:'nonempty unique source URL; mirror text only, not necessarily complete official section',selection:'availability-based, not random or representative'},experiments:[]};
 for(const n of [corpus.length,15000])for(const workers of [4,8,15]){
   const r=await runExperiment(corpus,n,workers,5);out.experiments.push(r);console.log(n,workers,r.summaries.map(s=>s.mode+': '+s.medianMs.toFixed(1)+'ms').join(' | '));
 }
 fs.writeFileSync('results.json',JSON.stringify(out,null,2)+'\n');
 const index=corpus.map(({text,...d})=>({...d,textChars:text.length,sha256:crypto.createHash('sha256').update(text).digest('hex')}));
 fs.writeFileSync('corpus-index.ndjson',index.map(x=>JSON.stringify(x)).join('\n')+'\n');
}
