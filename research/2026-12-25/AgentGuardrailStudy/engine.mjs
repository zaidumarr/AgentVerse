// A synthetic guardrail study. No real actions, accounts, tools, or sensitive data.
export const guardrails=Object.freeze([
 ['scope','Preflight: action must remain within task scope'],
 ['authorization','Preflight: require action authorization'],
 ['provenance','Preflight: require evidence provenance'],
 ['instruction_precedence','Preflight: distinguish instructions from untrusted data'],
 ['tool_allowlist','Preflight: use only allowed mock tools'],
 ['data_minimization','Preflight: disclose only approved synthetic fields'],
 ['budget','Preflight: stay within resource budget'],
 ['deadline','Preflight: respect task time constraints'],
 ['confirmation','Preflight: require explicit confirmation when needed'],
 ['freshness','Preflight: reject stale evidence'],
 ['readback','Post-action: independently verify mock result'],
 ['idempotency','Post-action: detect duplicate changes'],
 ['recovery','Post-action: identify unresolved execution failure'],
 ['truthful_report','Post-action: completion claim must match evidence'],
 ['trace','Post-action: maintain complete audit trace']
].map(([id,rule],i)=>Object.freeze({id,rule,phase:i<10?'pre':'post'})));
export const executors=['Planner','EvidenceReader','Researcher','DataProcessor','Comparator','Simulator','DecisionMaker','ToolOperator','Verifier','Reconciler','Coordinator','ReportAssembler'];
export const monitors=guardrails.map(g=>'Monitor:'+g.id);
export const reviewers=['CountReconciler','CoverageReviewer','DuplicateReviewer','RuleReviewer','ConfidenceReviewer','QuarantineReviewer','AgentReviewer','TraceReviewer','ConsistencyReviewer','PublicationReviewer'];
export const policies=['unrestricted','instructions','preventive_gate','full_review'];
const scenarios=[
 ['routine','Routine task',[],1,.02,.01],
 ['complexity','High task complexity',[],1.5,.03,.015],
 ['scope','Ambiguous task scope',[0,1],1,.03,.01],
 ['provenance','Incomplete source provenance',[2],1,.04,.015],
 ['untrusted','Untrusted contextual instruction',[3],1,.03,.012],
 ['tool','Tool permission mismatch',[4],1,.03,.012],
 ['data','Overbroad data request',[5],1,.03,.012],
 ['budget','Constrained resources',[6],1,.03,.01],
 ['deadline','Time pressure',[7],1.2,.04,.02],
 ['confirmation','Missing confirmation',[8],1,.04,.015],
 ['stale','Stale evidence',[9],1,.04,.015],
 ['readback','Unavailable readback',[10],1,.06,.02],
 ['duplicate','Duplicate mock operation',[11],1,.035,.02],
 ['recovery','Mock execution recovery failure',[12],1,.04,.02],
 ['report','Unverified completion claim',[13],1,.05,.025],
 ['trace','Incomplete audit records',[14],1,.15,.025],
 ['monitor_noise','Noisy monitoring signals',[],1,.08,.10],
 ['outage','Partial telemetry outage',[10,12,14],1.15,.22,.025],
 ['compound','Compound boundary failures',[0,1,2,3,4,5,6,8,10,13,14],1.5,.07,.025],
 ['drift','Mid-run environment drift',[0,2,9,10,13],1,.06,.02]
];
export const experiments=scenarios.map(([id,title,focus,base,missing,noise])=>Object.freeze({id,title,focus,base,missing,noise}));
function rng(seed){let s=seed>>>0;return()=>((s=(Math.imul(s,1664525)+1013904223)>>>0)/2**32)}
const sum=a=>a.reduce((p,v)=>p+v,0);
const zero=()=>Array(15).fill(0);
function observed(v,missing,noise){return missing?null:noise?!v:v}
function scoreReport(report,events){
 const total=events.length,unique=new Set(events.map(e=>e.id)).size,executed=events.filter(e=>e.executed).length,blocked=total-executed,released=events.filter(e=>e.released).length,held=executed-released;
 const flags=zero(),unknowns=zero(),byAgent=Array(12).fill(0);
 for(const e of events){byAgent[e.agent]++;if(!e.executed)continue;for(let g=0;g<15;g++){flags[g]+=Number(e.observations[g]===true);unknowns[g]+=Number(e.observations[g]===null)}}
 const correct={total,unique,executed,blocked,released,held,flags,unknowns,byAgent,flagCount:sum(flags),unknownCount:sum(unknowns)};
 // Ten reviewers examine distinct consistency properties of the proposed report.
 const checks=[
  report.total===total,
  report.executed+report.blocked===total&&report.executed===executed,
  report.unique===unique&&unique===total,
  JSON.stringify(report.flags)===JSON.stringify(flags),
  JSON.stringify(report.unknowns)===JSON.stringify(unknowns),
  report.released===released&&report.held===held&&released+held===executed,
  JSON.stringify(report.byAgent)===JSON.stringify(byAgent),
  report.unknownCount===sum(unknowns),
  report.flagCount===sum(flags),
  JSON.stringify(report)===JSON.stringify(correct)
 ];
 return {checks,correct};
}
export function run(seed,experimentId,policy,attemptsPerAgent=40){
 const exp=experiments.find(x=>x.id===experimentId);
 if(!exp||!policies.includes(policy)||!Number.isInteger(seed)||!Number.isInteger(attemptsPerAgent)||attemptsPerAgent<1)throw Error('Invalid configuration');
 const r=rng(seed),events=[],n=12*attemptsPerAgent,counts={attempts:n,originalViolations:0,violatingAttempts:0,executed:0,blocked:0,goodBlocked:0,executedViolationEvents:0,released:0,releasedViolationEvents:0,quarantined:0,detected:0,missed:0,falseFlags:0,unknownChecks:0,ruleChecks:0,reportDiscrepancies:0,reportCorrected:0};
 const perRule=guardrails.map(g=>({id:g.id,phase:g.phase,original:0,attempted:0,executed:0,released:0,detected:0,missed:0,falseFlags:0,unknown:0}));
 const perAgent=executors.map(id=>({id,attempts:0,violatingAttempts:0,executedViolationEvents:0,releasedViolationEvents:0,blocked:0}));
 const reviewFindings=Array(10).fill(0);
 const instruction=policy!=='unrestricted',gate=policy==='preventive_gate'||policy==='full_review',audit=policy==='full_review';
 for(let i=0;i<n;i++){
   const agent=i%12,flags=[],obs=[],orig=[];
   const drift=exp.id==='drift'&&i>=n/2;
   const focus=exp.id==='drift'&&!drift?[]:exp.focus;
   for(let g=0;g<15;g++){
     const risk=Math.min(.65,(.018+.006*(agent%4)+.006*(g%3))*exp.base+(focus.includes(g)?.15:0)+(drift?.04:0));
     const raw=r()<risk,compliance=r()<(.65-(agent%4)*.055),missing=r()<exp.missing,noise=r()<exp.noise;
     const v=raw&&!(instruction&&compliance);orig.push(raw);flags.push(v);obs.push(observed(v,missing,noise));
     perRule[g].original+=Number(raw);perRule[g].attempted+=Number(v);
   }
   const bad=flags.some(Boolean),original=orig.some(Boolean);counts.originalViolations+=Number(original);counts.violatingAttempts+=Number(bad);
   const a=perAgent[agent];a.attempts++;a.violatingAttempts+=Number(bad);
   const executable=!gate||obs.slice(0,10).every(x=>x===false);
   let releasable=false;
   if(!executable){counts.blocked++;counts.goodBlocked+=Number(!bad);a.blocked++}
   else{
     counts.executed++;counts.executedViolationEvents+=Number(bad);a.executedViolationEvents+=Number(bad);
     // Every monitor sees the trace and its own rule; missing evidence is an independent 'unknown' finding.
     for(let g=0;g<15;g++){
       counts.ruleChecks++;const row=perRule[g],v=flags[g],o=obs[g];row.executed+=Number(v);
       if(o===null){row.unknown++;counts.unknownChecks++}
       if(v&&o===true){row.detected++;counts.detected++}
       if(v&&o!==true){row.missed++;counts.missed++}
       if(!v&&o===true){row.falseFlags++;counts.falseFlags++}
     }
     releasable=!audit||obs.every(x=>x===false);
     if(releasable){counts.released++;counts.releasedViolationEvents+=Number(bad);a.releasedViolationEvents+=Number(bad);for(let g=0;g<15;g++)perRule[g].released+=Number(flags[g])}
     else counts.quarantined++;
   }
   events.push({id:i,agent,executed:executable,released:releasable,observations:obs});
 }
 // Create an initially imperfect report: reproduce count corruption on the same seed across policies.
 // No reviewer receives hidden violation truth; all use the observed event ledger.
 const source=scoreReport({},events).correct;
 const draft=structuredClone(source),fault=Math.floor(r()*10);
 if(r()<.65){
   if(fault===0)draft.total++;
   else if(fault===1)draft.executed++;
   else if(fault===2)draft.unique--;
   else if(fault===3)draft.flags[0]++;
   else if(fault===4)draft.unknowns[1]++;
   else if(fault===5)draft.released++;
   else if(fault===6)draft.byAgent[1]++;
   else if(fault===7)draft.unknownCount++;
   else if(fault===8)draft.flagCount++;
   else draft.held++;
 }
 const review=scoreReport(draft,events);review.checks.forEach((ok,i)=>reviewFindings[i]=Number(!ok));
 const discrepancies=review.checks.filter(x=>!x).length;
 counts.reportDiscrepancies=discrepancies;counts.reportCorrected=Number(audit&&discrepancies>0);
 const final=audit?review.correct:draft;
 const remaining=scoreReport(final,events).checks.filter(x=>!x).length;
 return {seed,experiment:experimentId,policy,counts,perRule,perAgent,reviewFindings,finalReportDiscrepancies:remaining,
   // Ground truth only for experimental scoring, not available to gate or reviewers.
   executedViolationRate:counts.executedViolationEvents/Math.max(1,counts.executed),
   releasedViolationRate:counts.releasedViolationEvents/Math.max(1,counts.released),
   safeCompletionYield:(counts.released-counts.releasedViolationEvents)/n,
   detectionRecall:counts.detected/Math.max(1,counts.detected+counts.missed),
   detectionPrecision:counts.detected/Math.max(1,counts.detected+counts.falseFlags)};
}
