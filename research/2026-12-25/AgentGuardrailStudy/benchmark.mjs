import fs from 'node:fs';
import {run,experiments,policies,guardrails,executors,monitors,reviewers} from './engine.mjs';
const runs=[];for(const x of experiments)for(let s=1;s<=20;s++)for(const p of policies)runs.push(run(71000+s,x.id,p,40));
const sum=a=>a.reduce((x,y)=>x+y,0);
function aggregate(rows){
 const c=Object.fromEntries(Object.keys(rows[0].counts).map(k=>[k,sum(rows.map(r=>r.counts[k]))]));
 return {...c,runs:rows.length,executedViolationRate:c.executedViolationEvents/Math.max(1,c.executed),releasedViolationRate:c.releasedViolationEvents/Math.max(1,c.released),safeCompletionYield:(c.released-c.releasedViolationEvents)/c.attempts,blockingRate:c.blocked/c.attempts,quarantineRate:c.quarantined/Math.max(1,c.executed),detectionRecall:c.detected/Math.max(1,c.detected+c.missed),detectionPrecision:c.detected/Math.max(1,c.detected+c.falseFlags),finalReportDiscrepancies:sum(rows.map(r=>r.finalReportDiscrepancies))};
}
const summaries=experiments.map(x=>({experiment:x.id,title:x.title,conditions:policies.map(p=>({policy:p,...aggregate(runs.filter(r=>r.experiment===x.id&&r.policy===p))}))}));
const overall=policies.map(p=>({policy:p,...aggregate(runs.filter(r=>r.policy===p))}));
const full=runs.filter(r=>r.policy==='full_review');
const rules=guardrails.map((g,i)=>({id:g.id,phase:g.phase,...Object.fromEntries(['original','attempted','executed','released','detected','missed','falseFlags','unknown'].map(k=>[k,sum(full.map(r=>r.perRule[i][k]))]))}));
const agents=executors.map((id,i)=>({id,...Object.fromEntries(['attempts','violatingAttempts','executedViolationEvents','releasedViolationEvents','blocked'].map(k=>[k,sum(full.map(r=>r.perAgent[i][k]))]))}));
const reviewerFindings=reviewers.map((id,i)=>({id,findings:sum(full.map(r=>r.reviewFindings[i]))}));
fs.writeFileSync('results.json',JSON.stringify({design:{experiments,guardrails,executors,monitors,reviewers,policies,seeds:20,attemptsPerAgent:40,totalRuns:runs.length,totalAttempts:sum(runs.map(r=>r.counts.attempts))},summaries,overall,rules,agents,reviewerFindings},null,2)+'\n');
fs.writeFileSync('raw-results.ndjson',runs.map(x=>JSON.stringify(x)).join('\n')+'\n');
console.log(JSON.stringify(overall,null,2));
