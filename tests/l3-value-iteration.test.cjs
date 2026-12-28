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
const RT=+html.match(/const LEADER_REWARD = ([0-9.]+);/)[1];
assert.equal(RT,90,'leader terminal reward 90 (12/28 明暺選乙)');
assert.equal(GAMMA,0.9,'the page uses γ = 0.9, as the MDP panel says');
let checks=1;
const rounds=L.run(L.buildMdp(STAGES,ACTIONS,RT),GAMMA);const final=rounds[rounds.length-1];
// exact optimum by enumeration
const ids=STAGES.map(s=>s.id);const live=ids.filter(id=>ACTIONS[id]);
let best=null;
(function enumerate(i,choice){
  if(i===live.length){
    const V=ids.map(id=>ACTIONS[id]?0:RT);
    for(let s=ids.length-1;s>=0;s--){const a=choice[ids[s]];if(!a)continue;
      const vNext=s+1<ids.length?(ACTIONS[ids[s+1]]?V[s+1]:RT):RT; // the leader stage is terminal with value RT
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
// round 1 is one Bellman update from V0 (0 everywhere, leader fixed at RT); the old hardcoded table is gone
ids.forEach((id,k)=>{if(ACTIONS[id]){const v0n=ACTIONS[ids[k+1]]?0:RT;
  assert.ok(Math.abs(rounds[1].V[k]-Math.max(...ACTIONS[id].map(a=>a.reward+GAMMA*a.prob.advance*v0n)))<1e-9);checks++;}});
assert.ok(!/const VALUES = \{/.test(html),'hardcoded VALUES table removed');checks++;
// A2 acceptance (12/28, version 乙). a: V rises stage by stage up to the leader's 90
const increasing=final.V.every((v,k,a)=>k===0||v>a[k-1]);
assert.equal(increasing,true,'a: V rises to the leader');checks++;
assert.equal(final.V[ids.length-1],RT);checks++;
const byId=Object.fromEntries(ids.map((id,k)=>[id,k]));
const joyMax=id=>ACTIONS[id].reduce((m,a)=>a.reward>m.reward?a:m).id;
const growMax=id=>ACTIONS[id].reduce((m,a)=>a.prob.advance>m.prob.advance?a:m).id;
const bestAt=(r,id)=>r[r.length-1].policy[byId[id]];
// b: at newcomer, curious, helper and mentor the most joy now is not the best (先苦後甘)
for(const id of ['newcomer','curious','helper','mentor']){assert.notEqual(bestAt(rounds,id),joyMax(id),'b at '+id);checks++;}
// c: 不急著往上 sits at regular: highest growth is Mentor Marcus, the best is Keep helping
assert.equal(growMax('regular'),'mentor');assert.equal(bestAt(rounds,'regular'),'continue','c');checks++;
// and the mentor stage's best is the story's high point, Accept training
assert.equal(bestAt(rounds,'mentor'),'accept_cert');checks++;
// d: in every stage the most-joy and highest-growth actions differ
for(const id of live){assert.notEqual(joyMax(id),growMax(id),'d at '+id);checks++;}
// e: with γ = 0.5 newcomer turns to Just watch and regular to Mentor Marcus
const half=L.run(L.buildMdp(STAGES,ACTIONS,RT),0.5);
assert.equal(bestAt(half,'newcomer'),'observe','e newcomer');checks++;
assert.equal(bestAt(half,'regular'),'mentor','e regular');checks++;
// f: every action can fail to advance, so "the odds didn't land your way" still appears
for(const id of live)for(const a of ACTIONS[id]){assert.ok(a.prob.stay>0);checks++;}
// the published numbers (γ = 0.9): 60.18 / 68.75 / 74.91 / 81.68 / 82.31
[60.18,68.75,74.91,81.68,82.31].forEach((v,k)=>{assert.ok(Math.abs(final.V[k]-v)<0.01,'V '+ids[k]);checks++;});
// The stop rule shown on screen uses the same ε and γ as the run, not a typed-in number
assert.ok(/const VI_STOP = VI_EPSILON \* \(1 - GAMMA\) \/ GAMMA;/.test(html),'stop threshold computed from ε and γ');checks++;
assert.ok(/L3ValueIteration\.run\([^)]*\), GAMMA, VI_EPSILON\)/.test(html),'run() gets the same ε');checks++;
assert.ok(html.includes('id="vi-stop-rule"'),'stop rule shown on screen');checks++;
{const thr=0.001*(1-0.9)/0.9;const last=rounds[rounds.length-1].delta,prev=rounds[rounds.length-2].delta;
 assert.ok(last<thr&&prev>=thr,'stops at the first round under the threshold');checks++;}
console.log('rounds:',rounds.length-1,'V*:',final.V.map(v=>v.toFixed(2)).join(' '),'π*:',final.policy.join(' '));
console.log(JSON.stringify({passed:checks,total:checks}));
