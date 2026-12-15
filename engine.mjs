// AgentVerse simulation engine. No network or external dependencies.
export function createWorld(seed=42,mode="play",profile=null){
 const hint=profile?.skills?.cooperation;const cooperationBonus=Number.isFinite(hint)?4*Math.max(0,Math.min(1,hint)):0;
 let rng=Number(seed)>>>0;const rand=()=>{rng=(Math.imul(rng,1664525)+1013904223)>>>0;return rng/4294967296};
 const width=15,height=10,limit=60,dirs=[[0,-1],[1,0],[0,1],[-1,0]],names=["You","Nova","Atlas","Echo","Orion","Vega"],colors=["#67e8f9","#a78bfa","#fbbf24","#34d399","#fb7185","#93c5fd"];
 const cells=Array.from({length:width*height},(_,i)=>({x:i%width,y:Math.floor(i/width),kind:rand()<.13?"rock":rand()<.36?"food":rand()<.33?"ore":"plain",stock:0}));
 const at=(x,y)=>x>=0&&x<width&&y>=0&&y<height?cells[y*width+x]:null;
 for(const c of cells)c.stock=c.kind==="food"||c.kind==="ore"?2+Math.floor(rand()*4):0;
 const starts=[[1,1],[13,8],[13,1],[1,8],[7,2],[7,7]];
 const agents=names.map((name,id)=>({id,name:id===0&&mode==="watch"?"Sol":name,color:colors[id],x:starts[id][0],y:starts[id][1],energy:12,food:4,ore:0,score:0,alive:true,goal:"Explore",strategy:["balanced","cooperate","harvest","explore","compete","cooperate"][id],memory:{},pacts:[],sharedFood:0,receivedFood:0,decision:null,credits:10,marketTrades:0}));
 for(const a of agents){at(a.x,a.y).kind="plain";at(a.x,a.y).stock=0}
 let turn=0,done=false;const market={food:12,ore:0,credits:100};const events=[];const log=(a,msg)=>{events.unshift({turn,agent:a.name,message:msg});if(events.length>100)events.pop()};
 const distance=(a,b)=>Math.abs(a.x-b.x)+Math.abs(a.y-b.y);
 const occupied=(x,y,a)=>agents.some(b=>b.alive&&b.id!==a.id&&b.x===x&&b.y===y);
 const canMove=(a,x,y)=>!!at(x,y)&&at(x,y).kind!=="rock"&&!occupied(x,y,a);
 function paths(a){const q=[{x:a.x,y:a.y,steps:0,first:null}],seen=new Set([a.x+","+a.y]);for(let i=0;i<q.length;i++){const p=q[i];for(const [dx,dy] of dirs){const x=p.x+dx,y=p.y+dy,k=x+","+y;if(!seen.has(k)&&canMove(a,x,y)){seen.add(k);q.push({x,y,steps:p.steps+1,first:p.first||{dx,dy}})}}}return q;}
 const adjacent=a=>agents.filter(b=>b.alive&&b.id!==a.id&&distance(a,b)===1);
 function action(a,act){if(!a.alive||done)return false;const b=agents.find(x=>x.id===act.target);
  switch(act.type){
   case "move":{if(!dirs.some(d=>d[0]===act.dx&&d[1]===act.dy))return false;const x=a.x+act.dx,y=a.y+act.dy;if(!canMove(a,x,y)||a.energy<1)return false;a.x=x;a.y=y;a.energy--;return true}
   case "gather":{const c=at(a.x,a.y);if(!c.stock||a.energy<1)return false;c.stock--;a.energy--;if(c.kind==="food")a.food++;else if(c.kind==="ore"){a.ore++;a.score+=2}else return false;log(a,"Gathered "+c.kind);return true}
   case "rest":a.energy=Math.min(12,a.energy+4);return true;
   case "eat":if(!a.food||a.energy>=12)return false;a.food--;a.energy=Math.min(12,a.energy+6);return true;
   case "trade":if(!b||!b.alive||distance(a,b)!==1||a.ore<1||b.food<2)return false;a.ore--;b.ore++;b.food--;a.food++;log(a,"Traded ore for food with "+b.name);return true;
   case "ally":if(!b||!b.alive||distance(a,b)!==1||a.pacts.includes(b.id))return false;if(b.id===0&&mode==="play"&&a.id!==0)return false;if(b.strategy==="compete"&&a.id!==0)return false;a.pacts.push(b.id);b.pacts.push(a.id);a.score+=3;b.score+=3;log(a,"Formed a pact with "+b.name);return true;
   case "share":if(!b||!b.alive||distance(a,b)!==1||!a.pacts.includes(b.id)||a.food<2)return false;a.food--;b.food++;a.sharedFood++;b.receivedFood++;log(a,"Shared food with "+b.name);return true;
   case "buyFood":{const price=market.food<5?3:2;if(a.credits<price||market.food<1)return false;a.credits-=price;market.credits+=price;market.food--;a.food++;a.marketTrades++;log(a,"Bought food for "+price+" credits");return true;}
   case "sellOre":{const price=market.ore>=10?1:2;if(a.ore<1||market.credits<price)return false;a.ore--;market.ore++;a.credits+=price;market.credits-=price;a.marketTrades++;log(a,"Sold ore for "+price+" credits");return true;}
   case "wait":return true;
   default:return false;
  }
 }
 function decide(a){
 const near=adjacent(a),c=at(a.x,a.y),choices=[];
 const offer=(act,u,goal)=>choices.push({act,u,goal});
 if(a.food<2&&market.food>0&&a.credits>=(market.food<5?3:2))offer({type:"buyFood"},14,"Buy food at market");
 if(a.ore>2&&market.credits>=(market.ore>=10?1:2)&&a.credits<7)offer({type:"sellOre"},10,"Sell ore at market");
 offer({type:"rest"},a.energy<4?12:a.energy<9?3:-2,"Recover");
 if(a.food&&a.energy<=6)offer({type:"eat"},15,"Refuel");
 if(c.stock&&a.energy>0)offer({type:"gather"},c.kind==="food"?(a.food<4?14:4):9,"Gather "+c.kind);
 for(const b of near){if(a.pacts.includes(b.id)&&a.food>=3&&b.food<2&&a.strategy==="cooperate")offer({type:"share",target:b.id},16+cooperationBonus,"Help ally "+b.name);if(a.ore&&b.food>=2&&a.food<3)offer({type:"trade",target:b.id},13,"Trade with "+b.name);if(!a.pacts.includes(b.id)&&a.strategy!=="compete"&&(b.id!==0||mode==="watch")&&b.strategy!=="compete")offer({type:"ally",target:b.id},a.strategy==="cooperate"?13:6,"Ally with "+b.name)}
 const reach=paths(a);for(const p of reach){if(!p.first||!a.energy)continue;const cell=at(p.x,p.y),visits=a.memory[p.x+","+p.y]||0;let u=1/(1+visits)-p.steps*.1;let goal="Explore";if(cell.stock){u=(cell.kind==="food"?(a.food<3?12:3):8)-p.steps*.75;goal="Seek "+cell.kind}if(a.strategy==="explore")u+=1/(1+visits);if(a.strategy==="harvest"&&cell.kind==="ore"&&cell.stock)u+=2;if(a.strategy==="compete"&&cell.kind==="ore"&&cell.stock)u+=3;if(a.strategy==="cooperate"&&agents.some(b=>b.id!==a.id&&b.alive&&!a.pacts.includes(b.id)&&distance(p,b)===1)){u+=2;goal="Meet a neighbor"}offer({type:"move",...p.first},u,goal);}
 choices.sort((x,y)=>y.u-x.u);const chosen=choices[0];a.goal=chosen.goal;const success=action(a,chosen.act);if(!success)action(a,{type:"rest"});a.decision={action:success?chosen.act.type:"rest",goal:chosen.goal,utility:chosen.u,alternatives:choices.slice(1,4).map(x=>({action:x.act.type,goal:x.goal,utility:x.u})),fallback:!success};a.memory[a.x+","+a.y]=(a.memory[a.x+","+a.y]||0)+1;
 }
 function step(input={type:"wait"}){
 if(done)return false;if(mode==="play"&&!action(agents[0],input))return false;
 turn++;
 for(const a of agents)if(a.alive&&(a.id!==0||mode==="watch"))decide(a);
 if(turn%5===0)for(const a of agents)if(a.alive){if(a.food>0)a.food--;else a.energy=Math.max(0,a.energy-3)}
 if(turn%4===0)for(const c of cells)if((c.kind==="food"||c.kind==="ore")&&c.stock<5&&rand()<.22)c.stock++;
 if(turn>=limit)done=true;return true;
 }
 function state(){return {width,height,turn,limit,done,mode,cooperationBonus,market:{...market},cells:cells.map(c=>({...c})),agents:agents.map(a=>({...a,pacts:[...a.pacts],memory:{...a.memory},decision:a.decision?{...a.decision,alternatives:a.decision.alternatives.map(x=>({...x}))}:null})),events:events.map(e=>({...e})),leaderboard:[...agents].sort((a,b)=>b.score-a.score||b.ore-a.ore||a.id-b.id).map(a=>({id:a.id,name:a.name,score:a.score,ore:a.ore})),nearby:adjacent(agents[0]).map(a=>a.id)}}
 return {step,state};
}

export function readWorldLink(url){
 const params=new URL(url).searchParams, raw=params.get('seed');
 const seed=raw!==null&&/^\d{1,10}$/.test(raw)&&Number(raw)<=0xffffffff?Number(raw):42;
 return {seed,mode:params.get('mode')==='watch'?'watch':'play'};
}
export function createWorldLink(url,seed,mode){
 const link=new URL(url);
 if(!['https:','http:'].includes(link.protocol))return null;
 link.search='';
 link.hash='';
 link.searchParams.set('seed',String(Number(seed)>>>0));
 link.searchParams.set('mode',mode==='watch'?'watch':'play');
 return link.href;
}

// Versioned local replay. Never execute file content.
export function restoreReplay(input){
 if(typeof input==='string'&&input.length>65536)throw new RangeError('Replay too large');
 const p=typeof input==='string'?JSON.parse(input):input;
 if(!p||p.schema!=='agentverse-replay-v1'||!Number.isInteger(p.seed)||p.seed<0||p.seed>4294967295||!['play','watch'].includes(p.mode)||!Array.isArray(p.actions)||p.actions.length>60)throw new TypeError('Invalid replay metadata');
 const game=createWorld(p.seed,p.mode),actions=[];
 for(const raw of p.actions){if(!raw||!["move","gather","eat","rest","trade","ally","share","buyFood","sellOre","wait"].includes(raw.type)||p.mode==='watch'&&raw.type!=='wait')throw new TypeError('Invalid replay action');const a={type:raw.type};if(a.type==='move'){if(![[0,1],[0,-1],[1,0],[-1,0]].some(([x,y])=>x===raw.dx&&y===raw.dy))throw new TypeError('Invalid direction');a.dx=raw.dx;a.dy=raw.dy;}if(["trade","ally","share"].includes(a.type)){if(!Number.isInteger(raw.target)||raw.target<1||raw.target>5)throw new TypeError('Invalid target');a.target=raw.target;}if(!game.step(a))throw new Error('Invalid action at turn '+(actions.length+1));actions.push(a);}
 return {game,replay:{schema:p.schema,seed:p.seed,mode:p.mode,actions}};
}
