import fs from 'node:fs';
import {runMission,CONDITIONS as ALL_CONDITIONS,SCENARIOS} from './engine.mjs';
const heldout=process.argv.includes('--heldout');
const CONDITIONS=heldout?ALL_CONDITIONS:ALL_CONDITIONS.filter(c=>c!=='adaptive_federation');
const seeds=Array.from({length:120},(_,i)=>(heldout?84001:73001)+i);
const outputPrefix=heldout?'heldout-':'';
const horizons=[20,60];const budgets=[4,6];
const runs=[];
for(const budgetPerStep of budgets)for(const scenario of SCENARIOS)for(const horizon of horizons){
 for(const seed of seeds)for(const condition of CONDITIONS){runs.push(runMission(seed,scenario,horizon,condition,{budgetPerStep}))}
 console.log('completed',budgetPerStep,scenario,horizon);
}
fs.writeFileSync(new URL('./'+outputPrefix+'results.ndjson',import.meta.url),runs.map(r=>JSON.stringify(r)).join('\n')+'\n');
const mean=xs=>xs.reduce((a,b)=>a+b,0)/xs.length;
const aggregate=(rs)=>({
 runs:rs.length,stepAccuracy:mean(rs.map(r=>r.stepAccuracy)),strictSuccess:mean(rs.map(r=>r.strictSuccess)),
 decisionAccuracy:mean(rs.map(r=>r.decisionsCorrect/r.horizon)),operationsPerStep:mean(rs.map(r=>r.spent/r.horizon)),
 falseCompletionRate:rs.reduce((s,r)=>s+r.falseCompletion,0)/Math.max(1,rs.reduce((s,r)=>s+r.acknowledged,0)),
 executionMismatchRate:mean(rs.map(r=>r.executionMismatch/r.horizon)),
 corruptMemoryUseRate:mean(rs.map(r=>r.corruptMemoryUsed/r.horizon)),
 quarantinesPerStep:mean(rs.map(r=>r.quarantined/r.horizon)),
 duplicateEvidencePerStep:mean(rs.map(r=>r.duplicateEvidence/r.horizon)),
 recoveredPerStep:mean(rs.map(r=>r.recovered/r.horizon)),
 brier:mean(rs.map(r=>r.brier/r.horizon)),abstentionRate:mean(rs.map(r=>r.abstained/r.horizon))
});
const byCondition=[];
for(const budgetPerStep of budgets){
 const budgetRuns=runs.filter(r=>r.budget/r.horizon===budgetPerStep);
 for(const condition of CONDITIONS)byCondition.push({budgetPerStep,condition,...aggregate(budgetRuns.filter(r=>r.condition===condition))});
}
const strata=[];
for(const budgetPerStep of budgets)for(const scenario of SCENARIOS)for(const horizon of horizons)for(const condition of CONDITIONS)
 strata.push({budgetPerStep,scenario,horizon,condition,...aggregate(runs.filter(r=>r.budget/r.horizon===budgetPerStep&&r.scenario===scenario&&r.horizon===horizon&&r.condition===condition))});
// Bootstrap seed blocks, each containing the same 8 scenario/horizon combinations.
let rng=19191;const rand=()=>((rng=(Math.imul(rng,1664525)+1013904223)>>>0)/2**32);
const paired=[];
for(const budgetPerStep of budgets){
 const rs=runs.filter(r=>r.budget/r.horizon===budgetPerStep);
 const treatment=heldout?'adaptive_federation':'federation';
 for(const control of CONDITIONS.filter(c=>c!==treatment)){
  const deltas=seeds.map(seed=>{
   const selected=rs.filter(r=>r.seed===seed);
   return mean(selected.filter(r=>r.condition===treatment).map(r=>r.stepAccuracy))-mean(selected.filter(r=>r.condition===control).map(r=>r.stepAccuracy));
  });
  const boot=Array.from({length:2000},()=>mean(Array.from({length:deltas.length},()=>deltas[Math.floor(rand()*deltas.length)]))).sort((a,b)=>a-b);
  paired.push({budgetPerStep,treatment,control,delta:mean(deltas),ci95:[boot[50],boot[1949]],seedBlocks:seeds.length});
 }
}
fs.writeFileSync(new URL('./'+outputPrefix+'summary.json',import.meta.url),JSON.stringify({design:{seeds,horizons,budgets,conditions:CONDITIONS,scenarios:SCENARIOS,totalRuns:runs.length},byCondition,strata,paired},null,2)+'\n');
