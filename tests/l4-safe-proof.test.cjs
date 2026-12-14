// L4 測試：「這一格安全嗎？」要三個部分（¬P、¬W、¬L）都證明才回答安全。
// 把頁面裡的消解法（resolution）抽出來，跟獨立寫的 DPLL 可滿足性檢查比對。
const fs = require('fs');
const path = require('path');
const vm = require('vm');
const html = fs.readFileSync(path.join(__dirname, '..', 'level4', 'index.html'), 'utf8');
let pass = 0, fail = 0;
function check(name, ok) { if (ok) pass++; else { fail++; console.log('FAIL', name); } }

const a = html.indexOf('const RES_MAX_STEPS');
const b = html.indexOf('// 從玩家「真正走過」');
const safeFn = html.match(/function resProveSafe\(kb, x, y\) \{[\s\S]*?\n\}/);
check('找得到 resolution 程式碼', a > 0 && b > a && !!safeFn);
const ctx = {};
vm.createContext(ctx);
vm.runInContext(html.slice(a, b).replace(/\bconst (\w+)\s*=/g, 'var $1 =') + '\n' + safeFn[0], ctx);

// 獨立實作：KB ⊨ α ⇔ KB ∧ ¬α 不可滿足（DPLL）
function dpll(clauses) {
  clauses = clauses.map(c => [...c]);
  for (;;) {
    if (clauses.length === 0) return true;
    if (clauses.some(c => c.length === 0)) return false;
    const unit = clauses.find(c => c.length === 1);
    if (!unit) break;
    clauses = assign(clauses, unit[0]);
  }
  const lit = clauses[0][0];
  return dpll(assign(clauses, lit)) || dpll(assign(clauses, neg(lit)));
}
const neg = L => L.startsWith('-') ? L.slice(1) : '-' + L;
function assign(clauses, lit) {
  return clauses.filter(c => !c.includes(lit)).map(c => c.filter(l => l !== neg(lit)));
}
const entails = (kb, goal) => !dpll([...kb.map(c => [...c]), [neg(goal)]]);

// 隨機世界：一個危險區 P、一個謠言源 W、一個語言障礙 L，從 (1,1) 走一段安全路
function rng(seed) { return () => { seed = (seed * 1103515245 + 12345) & 0x7fffffff; return seed / 0x7fffffff; }; }
function neighbors(x, y, n) { return [[x - 1, y], [x + 1, y], [x, y - 1], [x, y + 1]].filter(([i, j]) => i >= 1 && j >= 1 && i <= n && j <= n); }
function buildKB(world, visited, n) {
  const kb = [], seen = new Set();
  const push = c => { const k = [...c].sort().join('|'); if (!seen.has(k)) { seen.add(k); kb.push(new Set(c)); } };
  for (const key of visited) {
    const [x, y] = key.split(',').map(Number);
    const ns = neighbors(x, y, n);
    for (const h of ['P', 'W', 'L']) push(['-' + h + x + ',' + y]);
    for (const h of ['P', 'W', 'L']) {
      const sensed = ns.some(([i, j]) => world[h] === i + ',' + j);
      if (sensed) push(ns.map(([i, j]) => h + i + ',' + j));
      else ns.forEach(([i, j]) => push(['-' + h + i + ',' + j]));
    }
  }
  return kb;
}
let compared = 0, capped = 0, oldWouldLie = 0, newSafeButHazard = 0;
const N = 4;
for (let t = 0; t < 120; t++) {
  const r = rng(t + 7);
  const cells = []; for (let i = 1; i <= N; i++) for (let j = 1; j <= N; j++) if (i + j > 2) cells.push(i + ',' + j);
  const pick = () => cells.splice(Math.floor(r() * cells.length), 1)[0];
  const world = { P: pick(), W: pick(), L: pick() };
  const hazard = new Set([world.P, world.W, world.L]);
  const visited = new Set(['1,1']); let cur = [1, 1];
  for (let s = 0; s < 6; s++) {
    const opts = neighbors(cur[0], cur[1], N).filter(([i, j]) => !hazard.has(i + ',' + j));
    if (!opts.length) break;
    cur = opts[Math.floor(r() * opts.length)]; visited.add(cur.join(','));
  }
  const kb = buildKB(world, visited, N);
  for (let x = 1; x <= N; x++) for (let y = 1; y <= N; y++) {
    if (visited.has(x + ',' + y)) continue;
    const q = ctx.resProveSafe(kb, x, y);
    for (const p of q.parts) {
      if (p.res.exhausted) { capped++; continue; }
      compared++;
      check(`t${t} (${x},${y}) ${p.h}：消解法 = DPLL`, p.res.proved === entails(kb, p.goal));
    }
    const pOnly = q.parts[0].res.proved;
    if (pOnly && !q.safe) oldWouldLie++;
    if (q.safe && hazard.has(x + ',' + y)) newSafeButHazard++;
    check(`t${t} (${x},${y}) 安全 ⇔ 三個都證明`, q.safe === q.parts.every(p => p.res.proved));
  }
}
console.log(`比對 ${compared} 個證明（${capped} 個觸及步數上限略過）；舊版只證 ¬P 會誤報安全的格子：${oldWouldLie}`);
check('有比對到夠多證明', compared > 500);
check('新版從不把有危害的格子說成安全', newSafeButHazard === 0);
check('至少找到一個舊版會誤報的格子（證明這個修正有作用）', oldWouldLie > 0);
check('語言障礙用 L 不用 B（AIMA 的 B 是微風）', !/resClause\('-?B'/.test(html) && !html.includes("['P', 'W', 'B']"));
check('公式框不再用 ∃ 量詞', !html.includes('∃n∈Adj'));
check('頁面 cellQuery 用三部分證明', html.includes('const q = resProveSafe(kb, x, y);') && !html.includes("const goal = '-P' + x + ',' + y;"));
console.log(`l4-safe-proof: ${pass} pass, ${fail} fail`);
process.exit(fail ? 1 : 0);
