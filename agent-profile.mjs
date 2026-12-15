// Portable, data-only experience summaries. Never execute imported content.
const sources=['AgentVerse','AgentSurvival','LinguaAgents'];
export function parseProfile(input){
 const p=typeof input==='string'?JSON.parse(input):input;
 if(!p||typeof p!=='object'||p.schema!=='servemaison-agent-profile-v1'||!sources.includes(p.source)||!Number.isInteger(p.seed)||p.seed<0||p.seed>4294967295||!Number.isInteger(p.observations)||p.observations<0||p.observations>1000000)throw new TypeError('Invalid profile');
 const cooperation=p.skills?.cooperation;
 if(cooperation!==null&&(!Number.isFinite(cooperation)||cooperation<0||cooperation>1))throw new TypeError('Invalid cooperation hint');
 const raw=p.memory?.protocol;
 if(!Array.isArray(raw)||raw.length>32||raw.some(x=>!x||typeof x.concept!=='string'||x.concept.length>80||typeof x.signal!=='string'||x.signal.length>80))throw new TypeError('Invalid protocol memory');
 return {schema:'servemaison-agent-profile-v1',source:p.source,seed:p.seed,observations:p.observations,skills:{cooperation},memory:{protocol:raw.map(x=>({concept:x.concept,signal:x.signal}))}};
}
export function makeProfile(source,seed,observations,cooperation=null,protocol=[]){return parseProfile({schema:'servemaison-agent-profile-v1',source,seed,observations,skills:{cooperation},memory:{protocol}})}
