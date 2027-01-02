// L8 第三幕（12/28 A7）：剩 6 個時間單位以內，同一個局面同時用完整 Minimax 算，跟 MCTS 的選擇並列。
const fs = require('fs');
const path = require('path');
const E = require('../level8/engine.js');
const S = require('../level8/search_core.js');
const html = fs.readFileSync(path.join(__dirname, '..', 'level8', 'index.html'), 'utf8');
const strings = fs.readFileSync(path.join(__dirname, '..', 'level8', 'strings.js'), 'utf8');
let pass = 0, fail = 0;
const check = (n, ok) => { if (ok) pass++; else { fail++; console.log('FAIL', n); } };

check('門檻是剩 6 個時間單位', /const EXACT_HORIZON = 6;/.test(html));
check('預演後呼叫並列對照', /updateEngineerTable\(lastMcts\);\s*showCompare\(G, lastMcts\);/.test(html));
check('對照用完整 minimax，不是 alpha-beta', /const mm = SEARCH\.minimax\(state\);/.test(html));
check('畫面有對照欄', html.includes('id="mcts-compare"'));
check('mcts_core.js 已刪除', !fs.existsSync(path.join(__dirname, '..', 'level8', 'mcts_core.js')));
check('頁面不載入 mcts_core', !/mcts_core/.test(html));
['compareFmt', 'compareSame', 'compareTie', 'compareWorse', 'compareTooBig'].forEach(k =>
  check(k + ' 三種語言都有', (strings.match(new RegExp('\\b' + k + ':', 'g')) || []).length === 3));

// 門檻以內，完整 Minimax 在手機上算得動：從 A3 隨機走到剩 6 個時間單位，節點數都要在 5 萬以內
let seed = 11;
const rnd = () => { seed = (seed * 1103515245 + 12345) & 0x7fffffff; return seed / 0x7fffffff; };
let maxNodes = 0, n = 0;
for (let i = 0; i < 12; i++) {
  let G = E.initState('A3');
  while (!E.isTerminal(G) && !(G.toMove === 'MAX' && G.T - G.t <= 6)) {
    const L = E.legalMoves(G); G = E.apply(G, L[Math.floor(rnd() * L.length)]);
  }
  if (E.isTerminal(G)) continue;
  const m = S.minimax(G); n++;
  maxNodes = Math.max(maxNodes, m.nodes);
  // 完整 Minimax 的值等於 alpha-beta 的值
  check('位置 ' + i + ' minimax 與 alpha-beta 同值', m.value === S.alphabeta(G, -Infinity, Infinity, {}).value);
}
check('抽到門檻內的位置', n >= 5);
check('門檻內最多 5 萬個節點（實際 ' + maxNodes + '）', maxNodes <= 50000);

console.log(`l8-compare: ${pass} pass, ${fail} fail`);
process.exit(fail ? 1 : 0);
