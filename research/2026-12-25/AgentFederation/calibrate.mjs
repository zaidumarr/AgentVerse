import fs from 'node:fs';
import path from 'node:path';
import {pathToFileURL} from 'node:url';

const root=process.argv[2];
if(!root) throw Error('Usage: node calibrate.mjs <folder containing 15 pinned repository checkouts>');
const manifest=JSON.parse(fs.readFileSync(new URL('./source-manifest.json',import.meta.url),'utf8'));
const seeds=Array.from({length:12},(_,i)=>23001+i);
const mean=a=>a.reduce((x,y)=>x+y,0)/a.length;
const runWorld=w=>{for(let n=0;!w.state().done;n++){if(n>1000||!w.step())throw Error('World failed to advance')}return w.state()};
const outputs={};
for(const spec of manifest){
 const name=spec.repo.split('/')[1];
 const engine=await import(pathToFileURL(path.resolve(root,name,'engine.mjs')));
 const runs=seeds.map(seed=>{
  if(name==='AgentVerse'){
   const w=runWorld(engine.createWorld(seed,'watch'));
   return {coordination:w.agents.reduce((s,a)=>s+a.pacts.length,0)/2,marketTrades:w.agents.reduce((s,a)=>s+a.marketTrades,0)};
  }
  if(name==='AgentSurvival'){
   const w=runWorld(engine.createSurvival(seed,'watch','drought'));
   return {survival:w.agents.filter(a=>a.alive).length/w.agents.length};
  }
  if(name==='LinguaAgents'){
   const r=engine.createExperiment().runResearch(seed,6000,3);
   return {heldout:r.history.at(-1).heldout};
  }
  const r=engine.run(seed,500);
  return {...r.metrics,...(name==='AgentTrust'?Object.fromEntries(r.estimates.map((v,i)=>['source'+i,v])):{})};
 });
 outputs[name]={commit:spec.commit,seeds,metrics:Object.fromEntries(Object.keys(runs[0]).map(k=>[k,mean(runs.map(x=>x[k]))]))};
 console.log(name,'calibrated');
}
fs.writeFileSync(new URL('./calibration.json',import.meta.url),JSON.stringify(outputs,null,2)+'\n');
