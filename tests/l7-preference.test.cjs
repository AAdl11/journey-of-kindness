// L7 preference inference: Bayes' rule over three value hypotheses with a noisy-rational observation model.
// Independent check: recompute every posterior by brute force from the definition, for all 3 choices x (no reason + 3 reasons) x several betas.
// Run: node tests/l7-preference.test.cjs   (exit 0 = pass)
'use strict';
const assert = require('node:assert/strict');
const P = require('../assets/js/l7-preference.js');
let checks = 0;
const close = (a, b, msg) => { assert(Math.abs(a - b) < 1e-12, msg + ': ' + a + ' vs ' + b); checks++; };
const V = ['numbers', 'harm', 'ask'], FAV = { A: 'numbers', B: 'harm', C: 'ask' };
const lik = (o, v, b) => (o === v ? Math.exp(b) : 1) / (Math.exp(b) + 2);
for (const beta of [0, 0.5, 1.5, 3, 5]) {
  for (const o of V) close(V.reduce((s, x) => s + lik(x, o, beta), 0), 1, 'likelihoods over observations sum to 1');
  for (const choice of ['A', 'B', 'C']) for (const reason of [null, ...V]) {
    const steps = P.run(choice, reason, beta);
    assert.equal(steps.length, reason ? 2 : 1); checks++;
    const joint = V.map(v => (1 / 3) * lik(FAV[choice], v, beta) * (reason ? lik(reason, v, beta) : 1));
    const z = joint.reduce((s, x) => s + x, 0);
    const last = steps[steps.length - 1].posterior;
    V.forEach((v, i) => close(last[v], joint[i] / z, `posterior ${choice}/${reason}/${beta}/${v}`));
    close(V.reduce((s, v) => s + last[v], 0), 1, 'posterior sums to 1');
  }
}
// beta = 0: a choice tells the AI nothing, the blank page stays blank
V.forEach(v => close(P.run('A', null, 0)[0].posterior[v], 1 / 3, 'beta 0 leaves the prior'));
// one observation never gives certainty; a matching reason raises the belief, a different reason leaves a tie
const one = P.run('A', null, 1.5)[0].posterior, same = P.run('A', 'numbers', 1.5)[1].posterior, diff = P.run('A', 'harm', 1.5)[1].posterior;
assert(one.numbers > 1 / 3 && one.numbers < 1); checks++;
assert(same.numbers > one.numbers && same.numbers < 1); checks++;
close(diff.numbers, diff.harm, 'choice and reason pointing different ways tie');
assert.deepEqual(P.top(diff).values, ['numbers', 'harm']); checks++;
assert.deepEqual(P.top(same).values, ['numbers']); checks++;
// the page uses the engine, shows where the numbers come from, and still stores nothing
const html = require('node:fs').readFileSync(require('node:path').join(__dirname, '..', 'level7', 'index.html'), 'utf8');
for (const s of ['../assets/js/l7-preference.js', 'L7Preference.run(', 'id="l7-beta"', 'β 是設計者設的假設，不是從資料學來的', 'β is an assumption set by the designer, not learned from data', 'β es un supuesto del diseñador, no algo aprendido de datos']) { assert(html.includes(s), 'page has: ' + s); checks++; }
// the page: one belief panel on the analysis screen, the same engine behind the ending, language switch re-renders both
for (const s of ['id="l7-bars"', 'data-l7-next', 'function renderL7Next()', 'renderAskBackReply(); renderL7Next();', '下一個發放日', '你的選擇和你說的理由，算成一樣可靠的兩個線索。']) { assert(html.includes(s), 'page has: ' + s); checks++; }
assert.equal((html.match(/id="l7-bars"/g) || []).length, 1); checks++;
assert.equal((html.match(/data-l7-next/g) || []).length >= 3, true); checks++;
assert(!/localStorage\.setItem\([^)]*askBack|localStorage\.setItem\([^)]*belief/.test(html), 'the answer and the belief are not stored'); checks++;
console.log('L7 PREFERENCE INFERENCE PASSED — ' + checks + ' checks');
