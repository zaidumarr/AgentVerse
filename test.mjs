import test from 'node:test';import assert from 'node:assert/strict';import {createWorld,readWorldLink,createWorldLink} from './engine.mjs';
test('20 seeded simulations preserve invariants',()=>{for(let seed=0;seed<20;seed++){const a=createWorld(seed,'watch'),b=createWorld(seed,'watch');for(let i=0;i<60;i++){assert.ok(a.step());b.step();const s=a.state();assert.ok(s.agents.every(x=>x.energy>=0&&x.energy<=12&&x.food>=0&&x.ore>=0));assert.equal(new Set(s.agents.map(x=>x.x+','+x.y)).size,s.agents.length);assert.ok(s.agents.every(x=>s.cells[x.y*s.width+x.x].kind!=='rock'));}assert.ok(a.state().done);assert.equal(a.step(),false);assert.deepEqual(a.state(),b.state())}});
test('invalid actions do not consume turns',()=>{const p=createWorld(2);assert.equal(p.step({type:'move',dx:99,dy:99}),false);assert.equal(p.state().turn,0);assert.ok(p.step({type:'wait'}));assert.equal(p.state().turn,1)});

test('replay links preserve the starting world and its mode',()=>{
 const url='https://example.test/AgentVerse/?other=removed#old';
 const link=createWorldLink(url,4294967295,'watch');
 assert.equal(link,'https://example.test/AgentVerse/?seed=4294967295&mode=watch');
 const {seed,mode}=readWorldLink(link);
 assert.deepEqual({seed,mode},{seed:4294967295,mode:'watch'});
 assert.deepEqual(createWorld(seed,mode).state(),createWorld(4294967295,'watch').state());
 assert.deepEqual(readWorldLink(createWorldLink(url,0,'play')),{seed:0,mode:'play'});
});
test('invalid replay parameters fall back; local file paths are never shared',()=>{
 const root='https://example.test/AgentVerse/';
 for(const suffix of ['','?seed=1e3&mode=bad','?seed=4294967296','?seed=-1','?seed=4.2','?seed=']){
  assert.deepEqual(readWorldLink(root+suffix),{seed:42,mode:'play'});
 }
 assert.equal(createWorldLink('file:///Users/example/play.html',7,'watch'),null);
 assert.deepEqual(readWorldLink('file:///Users/example/play.html?seed=7&mode=watch'),{seed:7,mode:'watch'});
});

test('explainable decisions are isolated snapshots; food gifts balance globally',()=>{for(let seed=0;seed<12;seed++){const w=createWorld(seed,'watch');for(let i=0;i<60;i++)w.step();const s=w.state();assert.ok(s.agents.every(a=>a.decision&&Number.isFinite(a.decision.utility)));assert.equal(s.agents.reduce((n,a)=>n+a.sharedFood,0),s.agents.reduce((n,a)=>n+a.receivedFood,0));s.agents[0].decision.alternatives.length=0;assert.notEqual(w.state().agents[0].decision.alternatives.length,0)}});

test('market conserves credits and refuses invalid sale',()=>{const w=createWorld(42,'play');assert.equal(w.step({type:'sellOre'}),false);assert.equal(w.state().turn,0);assert.ok(w.step({type:'buyFood'}));assert.equal(w.state().agents[0].credits,8);for(let i=0;i<20;i++)w.step();const s=w.state();assert.equal(s.market.credits+s.agents.reduce((n,a)=>n+a.credits,0),160);assert.ok(s.market.food>=0&&s.market.ore>=0&&s.market.credits>=0);s.market.credits=0;assert.notEqual(w.state().market.credits,0)});

test('portable cooperation hint is bounded and optional',()=>{const w=createWorld(42,'watch',{skills:{cooperation:1}});assert.equal(w.state().cooperationBonus,4);assert.equal(createWorld(42,'watch').state().cooperationBonus,0);});

import {makeProfile,parseProfile} from './agent-profile.mjs';
test('portable profile schema roundtrip and rejects invalid values',()=>{const p=makeProfile('AgentVerse',42,60,.3,[{concept:'tree',signal:'zu'}]);assert.deepEqual(parseProfile(JSON.stringify(p)),p);assert.throws(()=>parseProfile({...p,skills:{cooperation:5}}),TypeError);assert.throws(()=>parseProfile({...p,memory:{protocol:[{concept:'x'.repeat(81),signal:'a'}]}}),TypeError);assert.equal(parseProfile({...p,untrusted:'ignored'}).untrusted,undefined)});

import {restoreReplay} from './engine.mjs';
test('replay restores exact seeded state for play and watch',()=>{for(const mode of ['play','watch']){const game=createWorld(42,mode);const actions=[];for(let i=0;i<15&&!game.state().done;i++){assert.ok(game.step({type:'wait'}));actions.push({type:'wait'})}const payload={schema:'agentverse-replay-v1',seed:42,mode,actions};const restored=restoreReplay(JSON.stringify(payload));assert.deepEqual(restored.game.state(),game.state());assert.deepEqual(restored.replay,payload);assert.throws(()=>restoreReplay({...payload,actions:[{type:'move',dx:99,dy:0}]}));assert.throws(()=>restoreReplay({...payload,actions:Array(100).fill({type:'wait'})}));assert.throws(()=>restoreReplay({...payload,seed:-1}));}});
