// L3 value iteration: the page computes V from its own STAGES/ACTIONS with γ = 0.9.
// Independent check: enumerate every deterministic policy, evaluate each one exactly
// (each stage either stays or moves one step forward, so V can be solved from the end backwards),
// and take the best. Value iteration must agree within its stopping bound and pick the same policy.
const fs=require('fs'),path=require('path'),vm=require('vm'),assert=require('assert/strict');
const html=fs.readFileSync(path.join(__dirname,'..','level3','index.html'),'utf8');
const grab=n=>html.match(new RegExp('const '+n+' = ([\\s\\S]*?\\n\\]|[\\s\\S]*?\\n\\});'))[1];
const ctx={};vm.runInNewContext('STAGES='+grab('STAGES')+';ACTIONS='+grab('ACTIONS'),ctx);
const {STAGES,ACTIONS}=ctx;
const L=require('../assets/js/l3-value-iteration.js');
const GAMMA=+html.match(/const GAMMA = ([0-9.]+);/)[1];
assert.equal(GAMMA,0.9,'the page uses γ = 0.9, as the MDP panel says');
let checks=1;
const rounds=L.run(L.buildMdp(STAGES,ACTIONS),GAMMA);const final=rounds[rounds.length-1];
// exact optimum by enumeration
const ids=STAGES.map(s=>s.id);const live=ids.filter(id=>ACTIONS[id]);
let best=null;
(function enumerate(i,choice){
  if(i===live.length){
    const V=new Array(ids.length).fill(0);
    for(let s=ids.length-1;s>=0;s--){const a=choice[ids[s]];if(!a)continue;
      const vNext=s+1<ids.length?V[s+1]:0; // advancing from the last live stage reaches the terminal
      V[s]=(a.reward+GAMMA*a.prob.advance*vNext)/(1-GAMMA*a.prob.stay);}
    if(!best||V.every((v,k)=>v>=best.V[k]-1e-9)&&V.some((v,k)=>v>best.V[k]+1e-9))best={V,choice:{...choice}};
    return;}
  for(const a of ACTIONS[live[i]])enumerate(i+1,{...choice,[live[i]]:a});
})(0,{});
// the best policy must dominate every other policy in every state (it does for a finite MDP)
ids.forEach((id,k)=>{
  assert.ok(Math.abs(final.V[k]-best.V[k])<1e-3,`V(${id}) value iteration ${final.V[k]} vs exact ${best.V[k]}`);checks++;
  if(ACTIONS[id]){assert.equal(final.policy[k],best.choice[id].id,`policy at ${id}`);checks++;}
});
// round 1 is just the best immediate reward; the old hardcoded table is gone
ids.forEach((id,k)=>{if(ACTIONS[id]){assert.equal(rounds[1].V[k],Math.max(...ACTIONS[id].map(a=>a.reward)));checks++;}});
assert.ok(!/const VALUES = \{/.test(html),'hardcoded VALUES table removed');checks++;
// The true V is not increasing stage by stage (the old table said 15.2 < 18.7 < ... < 30)
const increasing=final.V.slice(0,-1).every((v,k,a)=>k===0||v>a[k-1]);
assert.equal(increasing,false);checks++;
// The stop rule shown on screen uses the same ε and γ as the run, not a typed-in number
assert.ok(/const VI_STOP = VI_EPSILON \* \(1 - GAMMA\) \/ GAMMA;/.test(html),'stop threshold computed from ε and γ');checks++;
assert.ok(/L3ValueIteration\.run\([^)]*\), GAMMA, VI_EPSILON\)/.test(html),'run() gets the same ε');checks++;
assert.ok(html.includes('id="vi-stop-rule"'),'stop rule shown on screen');checks++;
{const thr=0.001*(1-0.9)/0.9;const last=rounds[rounds.length-1].delta,prev=rounds[rounds.length-2].delta;
 assert.ok(last<thr&&prev>=thr,'stops at the first round under the threshold');checks++;}
console.log('rounds:',rounds.length-1,'V*:',final.V.map(v=>v.toFixed(2)).join(' '),'π*:',final.policy.join(' '));
console.log(JSON.stringify({passed:checks,total:checks}));
