/* L3: value iteration on the level's own MDP (AIMA ch. 17).
 * States are the six growth stages; the last one (leader) is terminal. Reaching it gives a
 * one-time reward (terminalReward), so V(leader) = terminalReward and never changes.
 * In stage s, action a gives reward R(s,a) (the joy the game adds), then moves to the
 * next stage with probability P(advance) or stays with probability P(stay).
 * V_{k+1}(s) = max_a [ R(s,a) + γ Σ_{s'} P(s'|s,a) V_k(s') ]
 */
(function(root,factory){
    if(typeof module==='object'&&module.exports) module.exports=factory();
    else root.L3ValueIteration=factory();
})(typeof globalThis!=='undefined'?globalThis:this,function(){
    'use strict';
    // Build the MDP from the page's STAGES and ACTIONS tables.
    function buildMdp(stages,actions,terminalReward=0){
        const ids=stages.map(s=>s.id);
        return ids.map((id,i)=>({id,terminal:!actions[id],value:actions[id]?0:terminalReward,
            actions:(actions[id]||[]).map(a=>({id:a.id,reward:a.reward,
                next:[{s:i,p:a.prob.stay},{s:Math.min(i+1,ids.length-1),p:a.prob.advance}]}))}));
    }
    function qValue(mdp,V,i,a,gamma){return a.reward+gamma*a.next.reduce((t,n)=>t+n.p*V[n.s],0);}
    // Returns every round: {V:[...], policy:[actionId|null], delta}. Round 0 is V = 0 in every
    // non-terminal stage; a terminal stage holds its fixed value in every round.
    function run(mdp,gamma=0.9,epsilon=1e-3,maxRounds=200){
        let V=mdp.map(st=>st.terminal?st.value:0);const rounds=[{V:V.slice(),policy:mdp.map(()=>null),delta:null}];
        for(let k=1;k<=maxRounds;k++){
            const next=[],policy=[];let delta=0;
            mdp.forEach((st,i)=>{
                if(st.terminal){next.push(st.value);policy.push(null);return;}
                let best=-Infinity,arg=null;
                for(const a of st.actions){const q=qValue(mdp,V,i,a,gamma);if(q>best+1e-12){best=q;arg=a.id;}}
                next.push(best);policy.push(arg);delta=Math.max(delta,Math.abs(best-V[i]));
            });
            V=next;rounds.push({V:V.slice(),policy,delta});
            // AIMA stopping rule: delta < ε(1-γ)/γ guarantees |V - V*| < ε
            if(delta<epsilon*(1-gamma)/gamma)break;
        }
        return rounds;
    }
    return {buildMdp,qValue,run};
});
