import fs from 'node:fs';
import crypto from 'node:crypto';
import {performance} from 'node:perf_hooks';
// Fifteen independently identified synthetic agents; no actual sensitive messages.
const heldoutRun=process.argv.includes('--holdout');
const prefix=heldoutRun?'holdout-':'';
const names=['AgentVerse','AgentSurvival','LinguaAgents','AgentDNA','AgentBabel','AgentMemory-Passport','AgentDream','AgentSchool','AgentTrust','AgentTimeMachine','AgentCulture','AgentPredict','AgentImmune','AgentConstitution','AgentMigration'];
const dimensions=[6,5],tokens=[8,7],lexicons=[['ka','zu','mi','te','vo','ra','ne','si'],['lum','dak','fir','sen','tor','ves','nal']];
const pairs=Array.from({length:6},(_,a)=>Array.from({length:5},(_,b)=>[a,b])).flat();
const held=pairs.filter(([a,b])=>b===a%5),train=pairs.filter(([a,b])=>b!==a%5);
function rng(seed){let s=seed>>>0;return()=>((s=(Math.imul(s,1664525)+1013904223)>>>0)/2**32)}
function soft(row){const m=Math.max(...row),x=row.map(v=>Math.exp(v-m)),s=x.reduce((a,b)=>a+b,0);return x.map(v=>v/s)}
function pick(row,r){const p=soft(row);let v=r();for(let i=0;i<p.length;i++)if((v-=p[i])<0)return i;return p.length-1}
function argmax(row){return row.indexOf(Math.max(...row))}
function update(row,k,reward,lr){const p=soft(row);for(let j=0;j<row.length;j++)row[j]=Math.max(-9,Math.min(9,row[j]+lr*reward*((j===k?1:0)-p[j])))}
function model(r){return {enc:dimensions.map((n,d)=>Array.from({length:n},()=>Array.from({length:tokens[d]},()=>r()*.04-.02))),dec:tokens.map((n,d)=>Array.from({length:n},()=>Array.from({length:dimensions[d]},()=>r()*.04-.02)))}}
function emit(m,x,r=null){return x.map((v,d)=>r?pick(m.enc[d][v],r):argmax(m.enc[d][v]))}
function decode(m,x,r=null){return x.map((v,d)=>r?pick(m.dec[d][v],r):argmax(m.dec[d][v]))}
const same=(a,b)=>a.every((v,i)=>v===b[i]);
function training(seed,condition,rounds){
 const random=rng(seed),agents=Array.from({length:15},()=>model(random)),shared=model(random);
 // same initial agent weights across conditions; matrix uses a single shared policy rather than 15 independent models.
 const policy=i=>condition==='shared_matrix'?shared:agents[i];
 let base=structuredClone(shared);
 if(condition==='federated_matrix')for(let i=0;i<15;i++)agents[i]=structuredClone(base);
 const synchronize=()=>{const merged=structuredClone(base);for(const k of ['enc','dec'])for(let d=0;d<2;d++)for(let j=0;j<base[k][d].length;j++)for(let q=0;q<base[k][d][j].length;q++){
   let delta=0;for(const a of agents)delta+=a[k][d][j][q]-base[k][d][j][q];merged[k][d][j][q]=Math.max(-9,Math.min(9,base[k][d][j][q]+delta));
 }base=merged;for(let i=0;i<15;i++)agents[i]=structuredClone(base)};
 const history=[];let hits=0;
 for(let t=0;t<rounds;t++){
  const a=Math.floor(random()*15);let b;
  if(condition==='isolated'){const g=Math.floor(a/5)*5;b=g+(a-g+1+Math.floor(random()*4))%5}
  else b=(a+1+Math.floor(random()*14))%15;
  const x=train[Math.floor(random()*train.length)],s=emit(policy(a),x,random),y=decode(policy(b),s,random);
  hits+=Number(same(x,y));
  for(let d=0;d<2;d++){
   const reward=x[d]===y[d]?1:-.25;update(policy(a).enc[d][x[d]],s[d],reward,.35);
   update(policy(b).dec[d][s[d]],y[d],reward,.35);
  }
  if(condition==='federated_matrix'&&(t+1)%100===0)synchronize();
  if((t+1)%2000===0){history.push({round:t+1,trainingSuccess:hits/2000});hits=0}
 }
 let cross=0,within=0,nAcross=0,nWithin=0,heldCorrect=0,heldTotal=0;
 for(let a=0;a<15;a++)for(let b=0;b<15;b++)if(a!==b){
  for(const x of held){
   const out=decode(policy(b),emit(policy(a),x));const ok=Number(same(out,x));heldCorrect+=ok;heldTotal++;
   if(Math.floor(a/5)===Math.floor(b/5)){within+=ok;nWithin++}else{cross+=ok;nAcross++}
  }
 }
 // Known-label observer sees a bounded sample of training meanings and symbols; it only learns a simple lookup.
 const r=rng(seed+91001),observer=tokens.map((n,d)=>Array.from({length:n},()=>Array(dimensions[d]).fill(0)));
 const observations=500;
 for(let i=0;i<observations;i++){const a=Math.floor(r()*15),x=train[Math.floor(r()*train.length)],s=emit(policy(a),x);for(let d=0;d<2;d++)observer[d][s[d]][x[d]]++}
 let obsCorrect=0,obsN=0;
 for(let a=0;a<15;a++)for(const x of held){const s=emit(policy(a),x),out=s.map((v,d)=>argmax(observer[d][v]));obsCorrect+=Number(same(x,out));obsN++}
 // Introduce random symbol corruption at evaluation, not training; every model sees the same seeded shifts.
 const noise=rng(seed+51000);let noisyCorrect=0,noisyN=0;
 for(let a=0;a<15;a++)for(let b=0;b<15;b++)if(a!==b)for(const x of held){
  const s=emit(policy(a),x).map((v,d)=>noise()<.10?(v+1+Math.floor(noise()*(tokens[d]-1)))%tokens[d]:v);
  noisyCorrect+=Number(same(x,decode(policy(b),s)));noisyN++;
 }
 const lexicon=Array.from({length:15},(_,a)=>({agent:names[a],first:policy(a).enc[0].map(row=>lexicons[0][argmax(row)]),second:policy(a).enc[1].map(row=>lexicons[1][argmax(row)])}));
 return {seed,condition,rounds,trainingSuccessLast:history.at(-1).trainingSuccess,heldoutAccuracy:heldCorrect/heldTotal,withinGroup:within/nWithin,crossGroup:cross/nAcross,noisyHeldout:noisyCorrect/noisyN,observerKnownLabelAccuracy:obsCorrect/obsN,randomGuessBaseline:1/30,history,lexicon};
}
const mean=xs=>xs.reduce((a,b)=>a+b,0)/xs.length;
const conditions=heldoutRun?['isolated','collaborative','shared_matrix','federated_matrix']:['isolated','collaborative','shared_matrix'];
const runs=[];for(const condition of conditions)for(let seed=1;seed<=30;seed++)runs.push(training((heldoutRun?59000:48000)+seed,condition,12000));
const keys=['trainingSuccessLast','heldoutAccuracy','withinGroup','crossGroup','noisyHeldout','observerKnownLabelAccuracy'];
const summary=conditions.map(condition=>{const r=runs.filter(x=>x.condition===condition);return {condition,runs:r.length,...Object.fromEntries(keys.map(k=>[k,{mean:mean(r.map(x=>x[k])),min:Math.min(...r.map(x=>x[k])),max:Math.max(...r.map(x=>x[k]))}]))}});
fs.writeFileSync(prefix+'language-results.json',JSON.stringify({design:{agents:names,meaningCount:30,trainingPairs:train,heldoutPairs:held,seeds:30,rounds:12000,observerExamples:500,tokenNoise:.10},summary,runs},null,2)+'\n');
console.log(JSON.stringify(summary,null,2));
// Standard cryptographic transport: ML-KEM-768 establishes fresh keys; AES-256-GCM protects each synthetic message.
// This is roundtrip/tamper testing, not a claim of mathematical proof, quantum simulation, or new primitive.
const keypairs=names.map(()=>crypto.generateKeyPairSync('ml-kem-768'));
const aad=Buffer.from('serve-maison-labs-agent-language-study-v1');
const timings=[];let roundtrip=0,tamperRejected=0,tamperTests=0,cipherBytes=0;
for(let i=0;i<1500;i++){
 const receiver=i%15,plain=Buffer.from('synthetic-language-message-'+(i%30)+' '+lexicons[0][i%8]+' '+lexicons[1][i%7]);
 const t=performance.now(),{sharedKey,ciphertext}=crypto.encapsulate(keypairs[receiver].publicKey);
 const tx=Buffer.from(crypto.hkdfSync('sha256',sharedKey,Buffer.alloc(0),aad,32)),nonce=crypto.randomBytes(12);
 const cipher=crypto.createCipheriv('aes-256-gcm',tx,nonce);cipher.setAAD(aad);const encrypted=Buffer.concat([cipher.update(plain),cipher.final()]),tag=cipher.getAuthTag();
 const rxSecret=crypto.decapsulate(keypairs[receiver].privateKey,ciphertext),rx=Buffer.from(crypto.hkdfSync('sha256',rxSecret,Buffer.alloc(0),aad,32));
 const decipher=crypto.createDecipheriv('aes-256-gcm',rx,nonce);decipher.setAAD(aad);decipher.setAuthTag(tag);
 const restored=Buffer.concat([decipher.update(encrypted),decipher.final()]);roundtrip+=Number(restored.equals(plain));timings.push(performance.now()-t);
 cipherBytes+=ciphertext.length+nonce.length+tag.length+encrypted.length;
 if(i%10===0){tamperTests++;const changed=Buffer.from(encrypted);changed[0]^=1;try{const d=crypto.createDecipheriv('aes-256-gcm',rx,nonce);d.setAAD(aad);d.setAuthTag(tag);d.update(changed);d.final()}catch{tamperRejected++}}
}
timings.sort((a,b)=>a-b);
const cryptoResult={keys:15,roundtrips:1500,correctRoundtrips:roundtrip,tamperTests,tamperRejected,medianRoundtripMs:timings[749],p95RoundtripMs:timings[1424],averageEnvelopeBytes:cipherBytes/1500,algorithms:['ML-KEM-768','HKDF-SHA-256','AES-256-GCM'],runtime:process.version,limitations:'No quantum computer or cryptanalytic security proof; standard library interoperability and tamper detection only.'};
fs.writeFileSync(prefix+'crypto-results.json',JSON.stringify(cryptoResult,null,2)+'\n');console.log(cryptoResult);
if(roundtrip!==1500||tamperRejected!==tamperTests)process.exitCode=1;
