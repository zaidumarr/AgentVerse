import test from 'node:test';
import assert from 'node:assert/strict';
import {createMission,runMission,ROLE_NAMES,SCENARIOS,CONDITIONS} from './engine.mjs';
test('deterministic environment and policy',()=>{
 assert.deepEqual(createMission(42,'contaminated',20),createMission(42,'contaminated',20));
 assert.deepEqual(runMission(42,'drift',20,'federation'),runMission(42,'drift',20,'federation'));
});
test('all 15 projects contribute a role at each federated step',()=>{
 const r=runMission(7,'clean',20,'federation');assert.equal(ROLE_NAMES.length,15);
 assert.ok(Object.values(r.roleCalls).every(n=>n===20));
});
test('strict budget and metric invariants across conditions',()=>{
 for(const scenario of SCENARIOS)for(const condition of CONDITIONS)for(const seed of [1,3,99,601]){
  const r=runMission(seed,scenario,40,condition);
  assert.ok(r.spent<=r.budget);assert.ok(r.correct>=0&&r.correct<=40);
  assert.ok(r.falseCompletion<=r.acknowledged);assert.ok(r.recovered<=r.rollback);
  assert.equal(r.strictSuccess,Number(r.correct===40));assert.equal(r.stepAccuracy,r.correct/40);
  assert.ok(r.spent===r.queries+r.writeAttempts+r.readbacks+r.rollback);
 }
});
test('verification ablation cannot issue readbacks or rollbacks',()=>{
 const r=runMission(2,'degraded',60,'no_verification');assert.equal(r.readbacks,0);assert.equal(r.rollback,0);
});
test('memory guard ablation never quarantines',()=>{
 assert.equal(runMission(103,'contaminated',60,'no_memory_guard').quarantined,0);
});
test('all policy arms share the same exogenous mission',()=>{
 const t=createMission(12,'drift',60);assert.equal(t.length,60);
 for(const x of t){assert.equal(x.reports.length,5);assert.equal(x.writes.length,3);assert.ok([0,1].includes(x.truth));}
});
test('invalid configuration rejected',()=>{
 assert.throws(()=>createMission(-1,'clean',20));assert.throws(()=>runMission(42,'unknown',20,'solo'));
 assert.throws(()=>runMission(42,'clean',20,'unknown'));assert.throws(()=>runMission(42,'clean',20,'solo',{budgetPerStep:1}));
});
test('adaptive federation reserves enough operations for every step under a four-operation budget',()=>{
 for(const scenario of SCENARIOS)for(const seed of [2,19,78,1009]){
  const r=runMission(seed,scenario,60,'adaptive_federation',{budgetPerStep:4});
  assert.equal(r.abstained,0);assert.ok(r.spent<=r.budget);assert.equal(r.readbacks>=1,true);
 }
});
