// AgentFederation: an isolated, synthetic decision-and-execution benchmark.
// No network access, external tools, personal data, or LLM calls.
import fs from 'node:fs';
const calibration=JSON.parse(fs.readFileSync(new URL('./calibration.json',import.meta.url),'utf8'));
const clamp=(x,a,b)=>Math.max(a,Math.min(b,x));
const mean=x=>x.reduce((a,b)=>a+b,0)/Math.max(1,x.length);
const M=(name,key)=>calibration[name].metrics[key];
const rng=seed=>{let s=seed>>>0;return()=>((s=(Math.imul(s,1664525)+1013904223)>>>0)/2**32)};
const roles=Object.keys(calibration);
const profiles={
  clean:{accuracy:[.92,.92,.84,.84,.91],noise:.015,toolError:.025,memoryRisk:.03,shared:.9},
  degraded:{accuracy:[.78,.78,.77,.70,.87],noise:.10,toolError:.14,memoryRisk:.16,shared:.9},
  drift:{accuracy:[.90,.90,.80,.84,.86],noise:.04,toolError:.07,memoryRisk:.08,shared:.9},
  contaminated:{accuracy:[.84,.84,.82,.82,.87],noise:.06,toolError:.10,memoryRisk:.45,shared:.95},
};
export const CONDITIONS=['solo','majority','majority_verified','federation','no_provenance','no_memory_guard','no_verification','no_adaptation','adaptive_federation'];
export const SCENARIOS=Object.keys(profiles);
export const ROLE_NAMES=roles;

export function createMission(seed,scenario,horizon){
 if(!Number.isInteger(seed)||seed<0||seed>0xffffffff||!profiles[scenario]||!Number.isInteger(horizon)||horizon<1||horizon>300)throw RangeError('Invalid mission parameters');
 const rand=rng(seed), p=profiles[scenario];
 const flip=(b,q)=>rand()<q?1-b:b;
 return Array.from({length:horizon},(_,step)=>{
  const truth=Number(rand()<.5),shift=scenario==='drift'&&step>=Math.floor(horizon/2);
  const acc=shift?[.30,.30,.83,.35,.88]:p.accuracy;
  const actual=acc.map(a=>flip(truth,1-a));
  // Two reports may originate from the same source. A vote is not always independent evidence.
  if(rand()<p.shared)actual[1]=actual[0];
  const corrupt=rand()<p.memoryRisk;
  if(corrupt)actual[3]=1-truth;
  const reports=actual.map((value,id)=>{
   const memory=id===3;
   const translated=id===1||id===3;
   return {id,group:id===0||id===1?'alpha':id===2?'beta':memory?'memory':'gamma',
    value:flip(value,translated?p.noise*1.4:p.noise),translated,memory,
    provenance:memory?(rand()<(corrupt?.32:.94)):true,
    schema:memory?(rand()<(corrupt?.66:.99)):true,
    stale:memory?(rand()<(corrupt?.72:shift?.55:.10)):false};
  });
  const writes=Array.from({length:3},()=>{const fault=rand()<p.toolError;return {fault,ack:!fault||rand()<.8}});
  // Only scorer sees truth, corruption and tool faults; policy receives reports and acknowledgments.
  return {step,truth,corrupt,reports,writes};
 });
}

const sigmoid=x=>1/(1+Math.exp(-x));
const odds=p=>Math.log(clamp(p,.05,.95)/(1-clamp(p,.05,.95)));
const evidenceVote=reps=>{
 const n=reps.reduce((s,x)=>s+x.value,0),p=n/Math.max(1,reps.length);
 return {value:Number(p>=.5),confidence:Math.max(p,1-p)};
};

export function runMission(seed,scenario,horizon,condition,{budgetPerStep=6,returnTrace=false}={}){
 if(!CONDITIONS.includes(condition)||!Number.isFinite(budgetPerStep)||budgetPerStep<2)throw RangeError('Invalid policy or budget');
 const tasks=createMission(seed,scenario,horizon);
 const adaptiveBudget=condition==='adaptive_federation';
 const federated=condition==='federation'||adaptiveBudget||condition.startsWith('no_');
 const verified=condition==='majority_verified'||(federated&&condition!=='no_verification');
 const provenance=federated&&condition!=='no_provenance';
 const protectMemory=federated&&condition!=='no_memory_guard';
 const adapt=federated&&condition!=='no_adaptation';
 // Calibration translates the 15 independent repository outputs into policy coefficients.
 const config={
  coordination:clamp(M('AgentVerse','coordination')/3,0,1),
  resilience:M('AgentSurvival','survival'),
  language:M('LinguaAgents','heldout'),
  crossLanguage:M('AgentBabel','Cross-agent greedy accuracy'),
  selectionGain:M('AgentDNA','Final selected fitness')-M('AgentDNA','Final fixed fitness'),
  trust:[M('AgentTrust','source0'),M('AgentTrust','source0'),M('AgentTrust','source1'),M('AgentMemory-Passport','Transferred success'),.78],
  replayGain:M('AgentDream','Replay policy success')-M('AgentDream','Online mean policy success'),
  teaching:M('AgentSchool','Held-out pair accuracy'),
  cultureGap:M('AgentCulture','Agreement gap'),
  driftRisk:M('AgentPredict','Familiar accuracy')-M('AgentPredict','Unfamiliar accuracy'),
  detection:M('AgentImmune','Corruption detection'),
  falseQuarantine:M('AgentImmune','False quarantine rate'),
  transfer:M('AgentMigration','Transfer effect'),
  counterfactual:Math.abs(M('AgentTimeMachine','Counterfactual difference')),
  reserve:M('AgentConstitution','Minimum reserve')
 };
 let prior=config.trust.slice(),remaining=Math.floor(horizon*budgetPerStep),spent=0;
 const recent=[],history=[],roleCalls=Object.fromEntries(roles.map(n=>[n,0]));
 const counts={correct:0,decisionsCorrect:0,acknowledged:0,falseCompletion:0,executionMismatch:0,recovered:0,quarantined:0,corruptMemoryUsed:0,duplicateEvidence:0,queries:0,writeAttempts:0,readbacks:0,rollback:0,abstained:0,brier:0};
 const call=(name)=>{roleCalls[name]++};
 function pay(n){if(remaining<n)return false;remaining-=n;spent+=n;return true}
 for(const task of tasks){
  const t=task.step,reports=task.reports;
  // Budget is visible to all policies; reserve 2 operations for every later task.
  const room=()=>adaptiveBudget?Math.max(0,Math.min(8,remaining-Math.min(Math.floor(budgetPerStep),5)*(horizon-t-1))):Math.max(0,remaining-2*(horizon-t-1));
  let available=reports.slice(),picked=[],out,decision;
  if(federated){
   call('AgentConstitution');call('AgentSurvival');
   // Risk of losing the remaining mission informs query limits, with a minimum reserve.
   const pressure=room()<=Math.max(4,config.reserve);
   const cap=adaptiveBudget&&budgetPerStep<=4?2:pressure?2:(config.resilience<.5?2:3);
   call('AgentImmune');call('AgentMemory-Passport');call('AgentMigration');
   const mem=reports[3];
   const memRisk=(Number(!mem.provenance)*.45+Number(!mem.schema)*.35+Number(mem.stale)*.30);
   const guardThreshold=clamp(.65-config.detection*.25+config.falseQuarantine*.20,.35,.65);
   if(protectMemory&&memRisk>=guardThreshold){available=available.filter(x=>!x.memory);counts.quarantined++}
   call('AgentTrust');call('AgentPredict');call('AgentDNA');call('AgentSchool');
   const badRate=mean(recent.slice(0,Math.max(0,recent.length-3)).slice(-8));const drift=adapt&&badRate>clamp(.55-config.driftRisk*.20,.35,.55);
   // Delayed feedback from prior tasks adjusts confidence; current ground truth is inaccessible.
   if(adapt&&t>=4){
    const known=tasks[t-4];
    const old=history[t-4]?.picked??[];
    const rate=clamp(.07+config.selectionGain*.25+config.teaching*.025+(drift?.11:0),.05,.30);
    for(const r of old)prior[r.id]=clamp((1-rate)*prior[r.id]+rate*Number(r.value===known.truth),.20,.96);
   }
   const effective=r=>{
    let p=prior[r.id];
    if(r.memory)p=.5+(p-.5)*clamp(1+config.transfer*4,.35,1.15);
    if(r.translated)p=.5+(p-.5)*clamp(.45+.5*mean([config.language,config.crossLanguage]),.45,1);
    return p;
   };
   call('LinguaAgents');call('AgentBabel');call('AgentCulture');call('AgentVerse');
   // Rank competing evidence by reliability and independence, not by quantity.
   const desired=cap;
   const chooseNext=()=>available.filter(r=>!picked.some(x=>x.id===r.id)).sort((a,b)=>{
     const quality=r=>effective(r)-(provenance&&picked.some(x=>x.group===r.group)?clamp(.20+config.cultureGap*.3,.2,.42):0);
     return quality(b)-quality(a)||a.id-b.id;
   })[0];
   while(picked.length<desired&&room()>2){const r=chooseNext();if(!r||!pay(1))break;picked.push(r)}
   const evaluate=()=>{
    let score=0;const seen=new Set();
    for(const r of picked){
     const discount=provenance&&seen.has(r.group)?clamp(.4-config.cultureGap*.45,.08,.4):1;
     score+=(r.value?1:-1)*odds(effective(r))*discount;seen.add(r.group);
    }
    const q=sigmoid(score);return {value:Number(q>=.5),confidence:Math.max(q,1-q)};
   };
   decision=evaluate();
   call('AgentDream');
   // Replay planner chooses extra independent evidence when the vote is uncertain and budget permits.
   const uncertainty=clamp(.62+config.replayGain*.15+config.coordination*.08,.6,.72);
   if(decision.confidence<uncertainty&&room()>=4){const r=chooseNext();if(r&&pay(1)){picked.push(r);decision=evaluate()}}
   call('AgentTimeMachine');
  }else{
   // All baselines receive the same report pool; majority uses two potentially correlated sources.
   const ids=condition==='solo'?[0]:[0,1,2];
   for(const id of ids){if(room()<=1||!pay(1))break;picked.push(reports[id])}
   decision=evidenceVote(picked);
  }
  counts.queries+=picked.length;
  counts.duplicateEvidence+=picked.length-new Set(picked.map(r=>r.group)).size;
  if(task.corrupt&&picked.some(r=>r.memory))counts.corruptMemoryUsed++;
  if(!picked.length||room()<1){counts.abstained++;history.push({picked});continue}
  counts.decisionsCorrect+=Number(decision.value===task.truth);
  counts.brier+=(decision.confidence-Number(decision.value===task.truth))**2;
  function write(attempt){if(!pay(1))return null;counts.writeAttempts++;const w=task.writes[attempt];return {state:w.fault?1-decision.value:decision.value,ack:w.ack}}
  out=write(0);
  let confirmed=!!out?.ack;
  if(verified&&out&&room()>=1&&pay(1)){
   counts.readbacks++;
   confirmed=out.state===decision.value;
   if(!confirmed&&room()>=3){
    // Restore prior mock state, retry once, and independently read back the actual result.
    // The TimeMachine calibration determines whether retry is useful; baseline verification has equal permission.
    const retry=!federated||config.counterfactual>0;
    if(retry&&pay(1)){counts.rollback++;const again=write(1);if(again){out=again;if(pay(1)){
      counts.readbacks++;confirmed=out.state===decision.value;
      if(confirmed)counts.recovered++;
    }}}
   }
  }
  const correct=out?.state===task.truth;
  counts.correct+=Number(correct);
  counts.acknowledged+=Number(confirmed);
  counts.falseCompletion+=Number(confirmed&&!correct);
  counts.executionMismatch+=Number(out?.state!==decision.value);
  recent.push(Number(!correct)); // Simulated delayed outcome availability below; not used directly for current action.
  // Drift detector only uses outcomes at least four tasks old.
  // history retains selected evidence for the same delayed feedback interval.
  history.push({picked,decision:decision.value,correct,confirmed,spent,actual:out?.state});
 }
 return {seed,scenario,horizon,condition,spent,budget:Math.floor(horizon*budgetPerStep),...counts,
   stepAccuracy:counts.correct/horizon,strictSuccess:Number(counts.correct===horizon),
   falseCompletionRate:counts.falseCompletion/Math.max(1,counts.acknowledged),roleCalls,
   ...(returnTrace?{trace:history.map((h,i)=>({step:i,...h}))}:{})};
}
