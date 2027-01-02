/* L7: what can an AI tell about a person's values from one choice? (AIMA 16.7, 18.2.5, 22.6)
 * Three hypotheses about what the player weighs most: numbers, harm (not actively harming), ask (ask first).
 * Each hypothesis favours one choice: numbers -> A, harm -> B, ask -> C.
 * Observation model (the usual noisy-rational assumption in inverse reinforcement learning):
 *   P(observation points to o | the person values v) = exp(beta * [o == v]) / (exp(beta) + 2)
 * beta = 0: what people do says nothing about what they value. Large beta: people always act on what they value.
 * Belief update is Bayes' rule, the same one Level 5 uses:
 *   P(v | o) = P(v) * P(o | v) / sum_v' P(v') * P(o | v')
 * The player's choice is one observation; the reason the player gives is a second one.
 * Nothing is stored and no model is trained: the numbers are computed on the page from beta.
 */
(function(root,factory){
    if(typeof module==='object'&&module.exports) module.exports=factory();
    else root.L7Preference=factory();
})(typeof globalThis!=='undefined'?globalThis:this,function(){
    'use strict';
    const VALUES=['numbers','harm','ask'];
    const FAVOURS={A:'numbers',B:'harm',C:'ask'};
    const prior=()=>({numbers:1/3,harm:1/3,ask:1/3});
    function likelihood(observed,value,beta){
        return Math.exp(beta*(observed===value?1:0))/(Math.exp(beta)+VALUES.length-1);
    }
    function update(belief,observed,beta){
        const unnormalized={};let total=0;
        VALUES.forEach(v=>{unnormalized[v]=belief[v]*likelihood(observed,v,beta);total+=unnormalized[v];});
        const posterior={};VALUES.forEach(v=>{posterior[v]=unnormalized[v]/total;});
        return {prior:belief,observed,unnormalized,total,posterior};
    }
    /* steps[0] = after the choice; steps[1] = after the stated reason (only if a reason was given) */
    function run(choice,reason,beta){
        const steps=[update(prior(),FAVOURS[choice],beta)];
        if(reason) steps.push(update(steps[0].posterior,reason,beta));
        return steps;
    }
    /* the hypotheses that share the highest probability (more than one = the AI cannot tell them apart) */
    function top(belief){
        const max=Math.max.apply(null,VALUES.map(v=>belief[v]));
        return {p:max,values:VALUES.filter(v=>max-belief[v]<1e-9)};
    }
    return {VALUES,FAVOURS,prior,likelihood,update,run,top};
});
