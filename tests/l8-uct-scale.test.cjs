// L8 UCT scaling (12/28): UCB1 expects rewards in [0, 1]. MCTS selection now rescales the care
// score with utilityBounds() and keeps c = √2. Same 40 random Act 3 positions as the 12/28 study,
// exact best moves from alpha-beta. Before the change (raw score, c = √2): 31/40 at 100 rehearsals,
// 29/40 at 500 (more rehearsals did worse: too little exploration). After: 35/40 at both.
const assert = require('assert/strict');
const E = require('../level8/engine.js');
const S = require('../level8/search_core.js');
let checks = 0;
const A3b = S.utilityBounds(E.initState('A3'));
assert.deepEqual(A3b, { lo: -6, hi: 16 }, 'Act 3 care score runs from -6 to 16'); checks++;
let seed = 7; const rnd = () => { seed = (seed * 1103515245 + 12345) & 0x7fffffff; return seed / 0x7fffffff; };
const pos = [];
while (pos.length < 40) {
  let G = E.initState('A3'); const stop = 6 + Math.floor(rnd() * 4);
  while (!E.isTerminal(G) && !(G.toMove === 'MAX' && G.t >= stop)) { const L = E.legalMoves(G); G = E.apply(G, L[Math.floor(rnd() * L.length)]); }
  if (!E.isTerminal(G) && E.legalMoves(G).length > 1) pos.push(G);
}
const exact = pos.map(G => {
  const vals = E.legalMoves(G).map(a => ({ a: JSON.stringify(a), v: S.alphabeta(E.apply(G, a), -Infinity, Infinity, { order: 'best-first' }).value }));
  return { best: Math.max(...vals.map(x => x.v)), vals };
});
const result = {};
for (const it of [100, 500]) {
  let opt = 0, loss = 0;
  pos.forEach((G, i) => {
    const r = S.mcts(G, it, 1000 + i);
    const v = exact[i].vals.find(x => x.a === JSON.stringify(r.action)).v;
    if (v === exact[i].best) opt++; loss += exact[i].best - v;
  });
  result[it] = { opt, loss: +(loss / pos.length).toFixed(2) };
}
assert.equal(result[100].opt, 35, '100 rehearsals: best move in 35 of 40'); checks++;
assert.equal(result[500].opt, 35, '500 rehearsals: best move in 35 of 40'); checks++;
// stored values stay in the original score (Engineer View table unchanged)
const r = S.mcts(pos[0], 200, 1);
assert.ok(r.rootActions.every(a => a.mean === null || (a.mean >= A3b.lo && a.mean <= A3b.hi)), 'means stay in the care-score range'); checks++;
console.log('UCT scaled:', JSON.stringify(result));
console.log(JSON.stringify({ passed: checks, total: checks }));
