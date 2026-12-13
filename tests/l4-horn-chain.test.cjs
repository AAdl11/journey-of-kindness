// L4 測試（PR #13）：同一個 Horn 知識庫，反向鏈結、前向鏈結、消解法三者對「Safe(x,y)?」的結論必須一致。
// 消解法用頁面裡的 PL-RESOLVE（resResolve），以 set-of-support 策略驅動（反駁完備）；另外用獨立寫的 DPLL 再對一次。
// 另外：拿頁面消解法用的完整知識庫（含「有微風 ⇒ 旁邊某格有危險」這類非 Horn 析取式）再問一次 Safe，結論也要一樣；
// 完整知識庫多出來的能力是「定位危害」（證出某一格「有」危險），Horn 知識庫根本寫不出這種結論，單獨計數。
const fs = require('fs');
const path = require('path');
const vm = require('vm');
const H = require('../assets/js/l4-horn-chain.js');
const html = fs.readFileSync(path.join(__dirname, '..', 'level4', 'index.html'), 'utf8');
let pass = 0, fail = 0;
function check(name, ok) { if (ok) pass++; else { fail++; if (fail < 30) console.log('FAIL', name); } }

// 頁面的 PL-RESOLVE
const a = html.indexOf('const RES_MAX_STEPS');
const b = html.indexOf('// 從玩家「真正走過」');
check('找得到頁面的 resolution 程式碼', a > 0 && b > a);
const ctx = {};
vm.createContext(ctx);
vm.runInContext(html.slice(a, b).replace(/\b(const|let) (\w+)\s*=/g, 'var $2 ='), ctx);

const neg = L => L.startsWith('-') ? L.slice(1) : '-' + L;
// 消解法反證：KB ∧ ¬α，set-of-support（每一步至少一個母子句來自 ¬α 或它的後代），推到 □ 就證出
function resolutionEntails(clauses, alpha) {
  const key = c => [...c].sort().join('|');
  const byLit = new Map();                     // 文字 → 含有它的子句（只是加速找可以消解的對象）
  const add = c => { for (const L of c) { if (!byLit.has(L)) byLit.set(L, []); byLit.get(L).push(c); } };
  const seen = new Set();
  for (const c of clauses) { const s = new Set(c); seen.add(key(s)); add(s); }
  const sos = [new Set([neg(alpha)])];
  seen.add(key(sos[0]));
  while (sos.length) {
    const c = sos.shift();
    const partners = new Set();
    for (const L of c) for (const d of byLit.get(neg(L)) || []) partners.add(d);
    for (const d of partners) {
      for (const r of ctx.resResolve(c, d)) {
        if (r.size === 0) return true;
        const k = key(r);
        if (!seen.has(k)) { seen.add(k); sos.push(r); }
      }
    }
    add(c);
  }
  return false;
}
// 獨立的 DPLL：KB ⊨ α ⇔ KB ∧ ¬α 不可滿足
function dpll(cs) {
  for (;;) {
    if (!cs.length) return true;
    if (cs.some(c => !c.length)) return false;
    const u = cs.find(c => c.length === 1);
    if (!u) break;
    cs = assign(cs, u[0]);
  }
  const l = cs[0][0];
  return dpll(assign(cs, l)) || dpll(assign(cs, neg(l)));
}
const assign = (cs, l) => cs.filter(c => !c.includes(l)).map(c => c.filter(x => x !== neg(l)));
const dpllEntails = (clauses, alpha) => !dpll([...clauses.map(c => [...c]), [neg(alpha)]]);

function rng(seed) { return () => { seed = (seed * 1103515245 + 12345) & 0x7fffffff; return seed / 0x7fffffff; }; }
const nb = (x, y, n) => H.neighborsOf(x, y, n);

let maps = 0, queries = 0, provedSafe = 0, bcFewerGoals = 0, unsound = 0, locatedMaps = 0, locatedTotal = 0;
const T_MAX = +(process.env.L4_MAPS || 150);
const tm = { bc: 0, fc: 0, res: 0, dp: 0, full: 0 };
const tick = (k, f) => { const s = Date.now(); const v = f(); tm[k] += Date.now() - s; return v; };
for (let t = 0; t < T_MAX; t++) {
  const r = rng(t * 7 + 3);
  const n = 4 + (t % 3);                       // 4×4、5×5、6×6
  const cells = []; for (let i = 1; i <= n; i++) for (let j = 1; j <= n; j++) if (i + j > 2) cells.push(i + ',' + j);
  const pick = () => cells.splice(Math.floor(r() * cells.length), 1)[0];
  const P = [pick()]; if (n > 4 && r() < 0.5) P.push(pick());
  const W = pick(), L = pick();
  const cleared = r() < 0.2;                   // 有時候謠言源已經被澄清寶物清掉
  const hazard = new Set([...P, L, ...(cleared ? [] : [W])]);
  const visited = new Set(['1,1']); let cur = [1, 1];
  const walk = 4 + Math.floor(r() * 8);
  for (let s = 0; s < walk; s++) {
    const opts = nb(cur[0], cur[1], n).filter(([i, j]) => !hazard.has(i + ',' + j));
    if (!opts.length) break;
    cur = opts[Math.floor(r() * opts.length)]; visited.add(cur.join(','));
  }
  // 澄清寶物落空：一格不是謠言源、也沒走過的格子
  const misses = [];
  if (!cleared && r() < 0.3) {
    const c = cells.find(k => k !== W && !visited.has(k));
    if (c) { const [x, y] = c.split(',').map(Number); misses.push({ x, y }); }
  }
  const adj = (x, y, k) => { const [i, j] = k.split(',').map(Number); return Math.abs(i - x) + Math.abs(j - y) === 1; };
  const vis = [...visited].map(k => {
    const [x, y] = k.split(',').map(Number);
    return { x, y, breeze: P.some(p => adj(x, y, p)), stench: !cleared && adj(x, y, W), murmur: adj(x, y, L) };
  });
  const kb = H.buildHornKB(vis, n, cleared, misses);
  const clauses = H.toClauses(kb);

  // 完整知識庫（跟頁面 resBuildKB 一樣，含非 Horn 析取式），只用來數「消解法比 Horn 多證出幾格」
  const full = [];
  for (const v of vis) {
    const ns = nb(v.x, v.y, n);
    for (const h of ['P', 'W', 'L']) full.push(['-' + h + v.x + ',' + v.y]);
    for (const [h, on] of [['P', v.breeze], ['W', v.stench], ['L', v.murmur]]) {
      if (on) full.push(ns.map(([i, j]) => h + i + ',' + j));
      else ns.forEach(([i, j]) => full.push(['-' + h + i + ',' + j]));
    }
  }
  for (const m of misses) full.push(['-W' + m.x + ',' + m.y]);
  if (cleared) for (let i = 1; i <= n; i++) for (let j = 1; j <= n; j++) full.push(['-W' + i + ',' + j]);

  maps++;
  for (let x = 1; x <= n; x++) for (let y = 1; y <= n; y++) {
    if (visited.has(x + ',' + y)) continue;
    const q = H.S.safe(x, y);
    const bc = tick('bc', () => H.backwardChain(kb, q));
    const fc = tick('fc', () => H.forwardChain(kb, q));
    const res = tick('res', () => resolutionEntails(clauses, q));
    const dp = tick('dp', () => dpllEntails(clauses, q));
    queries++;
    check(`t${t} ${q}: BC = FC`, bc.entailed === fc.entailed);
    check(`t${t} ${q}: BC = 消解法`, bc.entailed === res);
    check(`t${t} ${q}: 消解法 = DPLL`, res === dp);
    if (bc.entailed) provedSafe++;
    if (bc.entailed && hazard.has(x + ',' + y)) unsound++;
    // 反向鏈結證出的每一步都要真的站得住：成功節點不是事實就要有規則，且規則的前提都在子節點裡
    if (bc.entailed) {
      const ok = (function walkTree(nd) {
        if (nd.fact) return kb.facts.has(nd.sym);
        if (nd.again) return nd.ok;
        if (!nd.rule || nd.rule.head !== nd.sym) return false;
        if (nd.children.length !== nd.rule.body.length) return false;
        return nd.children.every((c, i) => c.sym === nd.rule.body[i] && c.ok && walkTree(c));
      })(bc.tree);
      check(`t${t} ${q}: 證明樹每一步都對`, ok);
    }
    // 反向鏈結只碰跟目標有關的符號，查的目標數應該遠少於前向鏈結推出的事實數
    if (bc.entailed && bc.goals < fc.trace.length) bcFewerGoals++;
    const fullSafe = tick('full', () => ['P', 'W', 'L'].every(h => dpllEntails(full, '-' + h + x + ',' + y)));
    check(`t${t} ${q}: 完整知識庫的消解法也同樣結論`, fullSafe === bc.entailed);
  }
  // 完整知識庫能證出「某一格有危害」（例如只剩一個鄰格可能是危險區），Horn 鏈結做不到
  let located = 0;
  for (let x = 1; x <= n; x++) for (let y = 1; y <= n; y++)
    for (const h of ['P', 'W', 'L']) if (!visited.has(x + ',' + y) && dpllEntails(full, h + x + ',' + y)) {
      located++;
      check(`t${t} 證出 ${h}${x},${y} 真的是危害`, h === 'P' ? P.includes(x + ',' + y) : h === 'W' ? W === x + ',' + y : L === x + ',' + y);
    }
  if (located) locatedMaps++;
  locatedTotal += located;
}
if (process.env.L4_TIME) console.log(tm);
console.log(`測了 ${maps} 張隨機地圖、${queries} 個 Safe(x,y) 查詢；Horn 證出安全 ${provedSafe} 個`);
console.log(`完整知識庫（消解法）定位出危害：${locatedMaps} 張圖、共 ${locatedTotal} 處，這種結論 Horn 鏈結寫不出來`);
check('地圖夠多', maps >= 150);
check('查詢夠多', queries > 2000);
check('有證出安全的查詢，也有證不出的', provedSafe > 100 && provedSafe < queries);
check('反向鏈結從不把有危害的格子說成安全', unsound === 0);
check('有完整知識庫定位出危害的地圖（說明消解法能做 Horn 鏈結做不到的事）', locatedMaps > 0);
check('反向鏈結查的目標比前向鏈結推出的事實少', bcFewerGoals === provedSafe);

// 頁面接線
check('頁面載入引擎', html.includes('<script src="../assets/js/l4-horn-chain.js"></script>'));
check('面板三語標題', html.includes('data-en="Backward Chaining" data-zh="反向鏈結" data-es="Encadenamiento hacia atrás"'));
check('backwardChain 用引擎', /function backwardChain\(x, y, kb\) \{\s*const r = L4Horn\.backwardChain/.test(html));
check('彈窗有反向／前向對照', html.includes('+ chainCompareHTML(x, y);'));
check('澄清寶物落空寫進兩個知識庫', html.includes('addFact(`ClarityMiss(${target.x},${target.y})`);') && html.includes("push(resClause('-W' + m[1] + ',' + m[2]));"));
const fnSrc = name => { const i = html.indexOf('function ' + name + '('); return i < 0 ? '' : html.slice(i, html.indexOf('\n}\n', i)); };
const chainSrc = ['hornKB', 'backwardChain', 'bcTreeHTML', 'fcListHTML', 'renderBCPanel', 'chainCompareHTML'].map(fnSrc).join('\n');
check('鏈結相關程式碼不給金幣', chainSrc.length > 1000 && !/coin|Coin|金幣/.test(chainSrc));
const engine = fs.readFileSync(path.join(__dirname, '..', 'assets', 'js', 'l4-horn-chain.js'), 'utf8');
check('引擎不給金幣、不看世界真相', !/coin|world\.|wumpusPos|dangerZones/.test(engine));
console.log(`l4-horn-chain: ${pass} pass, ${fail} fail`);
process.exit(fail ? 1 : 0);
