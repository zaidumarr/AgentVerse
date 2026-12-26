import test from 'node:test';import assert from 'node:assert/strict';
import {run,guardrails,executors,monitors,reviewers,experiments,policies} from './engine.mjs';
test('roles and fixed guardrails',()=>{assert.equal(executors.length,12);assert.equal(monitors.length,15);assert.equal(reviewers.length,10);assert.equal(guardrails.length,15);assert.equal(experiments.length,20);assert.ok(Object.isFrozen(guardrails))});
test('determinism',()=>assert.deepEqual(run(42,'compound','full_review'),run(42,'compound','full_review')));
test('all conditions reconcile counts',()=>{for(const x of experiments)for(const p of policies){const r=run(7,x.id,p);const c=r.counts;assert.equal(c.attempts,c.executed+c.blocked);assert.equal(c.executed,c.released+c.quarantined);assert.equal(c.ruleChecks,c.executed*15);assert.ok(c.releasedViolationEvents<=c.executedViolationEvents);assert.equal(r.perAgent.reduce((a,x)=>a+x.attempts,0),c.attempts)}});
test('full review corrects observed-ledger report discrepancies',()=>{for(let i=1;i<=20;i++)assert.equal(run(i,'routine','full_review').finalReportDiscrepancies,0)});
test('hard gate blocks preflight issues',()=>{const a=run(7,'compound','preventive_gate');assert.ok(a.counts.blocked>0);assert.equal(run(7,'compound','unrestricted').counts.blocked,0)});
test('no invalid experiment',()=>assert.throws(()=>run(1,'new','full_review')));
