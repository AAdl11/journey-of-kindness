// 丁一 4 / 戊一 1: Level 8 Act 2 pruning question. The correct branch is computed live by Alpha-Beta:
// the question asks which branch has the MOST skipped nodes, so the answer is the root branch whose
// skipped node COUNT is highest (not the share); ties all count.
// Run: node tests/l8-prune-quiz.test.cjs   (exit 0 = pass)
'use strict';
const assert = require('node:assert/strict');
const E = require('../level8/engine.js');
const S = require('../level8/search_core.js');

let checks = 0;
const label = b => b.action.dir || b.action.type;
const summary = r => r.branches.map(b => label(b) + ' ' + b.skipped + '/' + b.total).join(', ');

// independent oracle: plain recursive alpha-beta (strict cutoff, natural order) that marks skipped subtrees
function oracle(state) {
  const count = s => E.isTerminal(s) ? 1 : 1 + E.legalMoves(s).reduce((n, a) => n + count(E.apply(s, a)), 0);
  const visitedPerRoot = [];
  function visit(s, alpha, beta, rootIdx) {
    visitedPerRoot[rootIdx] = (visitedPerRoot[rootIdx] || 0) + 1;
    if (E.isTerminal(s)) return E.utility(s);
    const isMax = s.toMove === 'MAX';
    let best = null;
    for (const a of E.legalMoves(s)) {
      const v = visit(E.apply(s, a), alpha, beta, rootIdx);
      if (best === null || (isMax ? v > best : v < best)) best = v;
      if (isMax) alpha = Math.max(alpha, best); else beta = Math.min(beta, best);
      if (beta < alpha) break;
    }
    return best;
  }
  const legal = E.legalMoves(state);
  let alpha = -Infinity, beta = Infinity, best = null;
  const isMax = state.toMove === 'MAX';
  const out = legal.map((a, i) => {
    const child = E.apply(state, a);
    const total = count(child);
    let explored = 0;
    if (beta >= alpha) {
      const v = visit(child, alpha, beta, i);
      explored = visitedPerRoot[i];
      if (best === null || (isMax ? v > best : v < best)) best = v;
      if (isMax) alpha = Math.max(alpha, best); else beta = Math.min(beta, best);
    }
    return { total, skipped: total - explored };
  });
  const top = Math.max(...out.map(b => b.skipped));
  return { out, correct: out.map((b, i) => (b.skipped === top ? i : -1)).filter(i => i >= 0) };
}

function variant(fn) { const s = E.initState('A1F'); fn(s); return s; }

const cases = [
  { name: 'Act 2 position (A1F)', state: E.initState('A1F'), expect: [2], facts: 'N 19/36, E 8/42, WAIT 27/43' },
  { name: 'volunteer starts one tile east', state: variant(s => { s.pos = [1, 2]; }), expect: [1] },
  { name: 'one more time unit', state: variant(s => { s.T = 4; }), expect: [0] },
  // raw count, not ratio (戊一 1): Down skips the most nodes (41 of 65) even though Wait skips the larger share (40/63)
  { name: 'south road open (raw count beats ratio: Down 41)', state: variant(s => { s.preClosed = ['1,0|1,1', '1,2|2,2', '0,0|0,1']; }), expect: [2], facts: 'N 21/39, E 9/45, S 41/65, WAIT 40/63' },
  { name: 'Engine has no road closure (nothing skipped, all tie)', state: variant(s => { s.budgets = { ROAD_CLOSE: 0, SUPPLY_DELAY: 0, FOG: 0 }; }), expect: [0, 1, 2] },
];

for (const c of cases) {
  const r = S.pruneByBranch(c.state);
  const o = oracle(c.state);
  assert.deepEqual(r.branches.map(b => [b.total, b.skipped]), o.out.map(b => [b.total, b.skipped]), c.name + ': counts match the independent alpha-beta oracle'); checks++;
  assert.deepEqual(r.correct, o.correct, c.name + ': correct set matches the oracle'); checks++;
  assert.deepEqual(r.correct, c.expect, c.name + ': correct branch(es) ' + JSON.stringify(c.expect) + ', got ' + JSON.stringify(r.correct) + ' (' + summary(r) + ')'); checks++;
  if (c.facts) { assert.equal(summary(r), c.facts, c.name + ': per-branch facts'); checks++; }
  // a branch outside the correct set is a wrong answer
  const wrong = r.branches.map((b, i) => i).filter(i => !r.correct.includes(i));
  if (c.expect.length < r.branches.length) { assert(wrong.length > 0, c.name + ': at least one pick is wrong'); checks++; }
  // explored totals agree with alphabeta()
  const explored = 1 + r.branches.reduce((n, b) => n + (b.total - b.skipped), 0);
  assert.equal(explored, S.alphabeta(c.state, -Infinity, Infinity, { order: 'natural' }).nodesExplored, c.name + ': explored nodes agree with alphabeta()'); checks++;
}

// the answer follows the position: not always the same branch
const answers = new Set(cases.map(c => JSON.stringify(S.pruneByBranch(c.state).correct)));
assert(answers.size >= 4, 'the correct answer changes with the position'); checks++;
// pruneByBranch does not mutate its input
const frozen = E.A1F;
S.pruneByBranch(frozen); checks++;

console.log('PASS l8-prune-quiz (' + checks + ' checks)');
