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
