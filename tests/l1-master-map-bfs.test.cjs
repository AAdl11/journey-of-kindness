// 12/29 丁一 2（交接板 11:30）：第一關畫面上的步數不再寫死。
// (1) 大師地圖的三個常數：跳過阿嬤最短 12 步（skipOptimal）、救阿嬤最短 16 步（saveOptimal）、
//     而且「只有一條」16 步救人路線。這裡用 BFS 從 level1/index.html 讀出的地圖重算；地圖改了，這個測試會擋。
// (2) 一般地圖：A* 當場算出的步數等於 BFS 最短距離；頁面上的「12 步」「最優 12」「🤖 12/12」改成取自 A*。
const fs = require('fs');
const path = require('path');
const AStarEngine = require('../assets/js/astar-engine.js');
const root = path.join(__dirname, '..');
const html = fs.readFileSync(path.join(root, 'level1', 'index.html'), 'utf8');
const dojo = fs.readFileSync(path.join(root, 'assets', 'js', 'l1-dojo.js'), 'utf8');
let pass = 0, fail = 0;
function check(name, ok) { if (ok) pass++; else { fail++; console.log('FAIL', name); } }

const COLS = 8, ROWS = 6, START = { x: 0, y: 0 }, GOAL = { x: 7, y: 5 };
function readMap(name) {
  const block = html.match(new RegExp('const ' + name + ' = \\{([\\s\\S]*?)\\n\\};'))[1];
  const g = block.match(/garcia:\s*\{\s*x:\s*(\d+),\s*y:\s*(\d+)/);
  const num = k => { const m = block.match(new RegExp(k + ':\\s*(\\d+)')); return m ? +m[1] : null; };
  const obstacles = [...block.match(/obstacles:\s*\[([^\]]*)\]/)[1].matchAll(/\{x:(\d+),y:(\d+)\}/g)].map(m => ({ x: +m[1], y: +m[2] }));
  return { garcia: { x: +g[1], y: +g[2] }, obstacles, skipOptimal: num('skipOptimal'), saveOptimal: num('saveOptimal') };
}
// BFS：從 from 出發，每一格的最短步數和最短路徑條數
function bfs(map, from) {
  const blocked = new Set(map.obstacles.map(o => o.x + ',' + o.y));
  const dist = new Map([[from.x + ',' + from.y, 0]]), count = new Map([[from.x + ',' + from.y, 1]]);
  const q = [from];
  while (q.length) {
    const c = q.shift(), ck = c.x + ',' + c.y;
    for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
      const n = { x: c.x + dx, y: c.y + dy }, nk = n.x + ',' + n.y;
      if (n.x < 0 || n.y < 0 || n.x >= COLS || n.y >= ROWS || blocked.has(nk)) continue;
      if (!dist.has(nk)) { dist.set(nk, dist.get(ck) + 1); count.set(nk, 0); q.push(n); }
      if (dist.get(nk) === dist.get(ck) + 1) count.set(nk, count.get(nk) + count.get(ck));
    }
  }
  return { d: p => dist.get(p.x + ',' + p.y), n: p => count.get(p.x + ',' + p.y) || 0, blocked };
}
// 另一個獨立算法：深度優先列舉剛好 L 步、從起點經過阿嬤再到終點的走法（用到阿嬤、到終點的距離剪枝）
function countWalks(map, L) {
  const toG = bfs(map, map.garcia), toEnd = bfs(map, GOAL);
  let found = 0;
  (function go(p, steps, visited) {
    const left = L - steps;
    const need = visited ? toEnd.d(p) : toG.d(p) + toEnd.d(map.garcia);
    if (need === undefined || need > left) return;
    if (left === 0) { if (visited && p.x === GOAL.x && p.y === GOAL.y) found++; return; }
    for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
      const n = { x: p.x + dx, y: p.y + dy };
      if (n.x < 0 || n.y < 0 || n.x >= COLS || n.y >= ROWS || toG.blocked.has(n.x + ',' + n.y)) continue;
      go(n, steps + 1, visited || (n.x === map.garcia.x && n.y === map.garcia.y));
    }
  })(START, 0, false);
  return found;
}

// (1) 大師地圖
{
  const m = readMap('MAP_MASTER');
  const fromStart = bfs(m, START), fromG = bfs(m, m.garcia);
  const skip = fromStart.d(GOAL), save = fromStart.d(m.garcia) + fromG.d(GOAL);
  const routes = fromStart.n(m.garcia) * fromG.n(GOAL);
  check(`大師地圖：跳過阿嬤的最短步數 = skipOptimal（BFS ${skip}，常數 ${m.skipOptimal}）`, skip === m.skipOptimal && skip === 12);
  check(`大師地圖：經過阿嬤的最短步數 = saveOptimal（BFS ${save}，常數 ${m.saveOptimal}）`, save === m.saveOptimal && save === 16);
  check(`大師地圖：${m.saveOptimal} 步的救人路線只有一條（BFS 路徑計數 ${routes}）`, routes === 1);
  check(`大師地圖：另一種算法（列舉剛好 ${m.saveOptimal} 步的走法）也只有一條`, countWalks(m, m.saveOptimal) === 1);
  check(`大師地圖：比 ${m.saveOptimal} 少一步就救不到`, countWalks(m, m.saveOptimal - 1) === 0);
  const A = AStarEngine.astarSteps(AStarEngine.createGrid({ cols: COLS, rows: ROWS, walls: m.obstacles, start: START, goal: GOAL, tieBreak: 'fifo' }));
  check('大師地圖：A* 跳過阿嬤的步數也等於 skipOptimal', Array.isArray(A) && A[A.length - 1].path.length - 1 === m.skipOptimal);
  check('大師挑戰那一句的數字取自 MAP_MASTER，沒有寫死 12、16、4',
    html.includes("'⚡ 大師挑戰:跳過阿嬤只要 ' + MAP_MASTER.skipOptimal + ' 步;救她,最少要 ' + MAP_MASTER.saveOptimal + ' 步") && !html.includes('跳過阿嬤只要 12 步') && !html.includes('Fuel: exactly 16'));
}
// (2) 一般地圖
{
  const m = readMap('MAP_NORMAL');
  const fromStart = bfs(m, START), fromG = bfs(m, m.garcia);
  const A = AStarEngine.astarSteps(AStarEngine.createGrid({ cols: COLS, rows: ROWS, walls: m.obstacles, start: START, goal: GOAL, tieBreak: 'fifo' }));
  const path0 = A[A.length - 1].path, aSteps = path0.length - 1;
  check(`一般地圖：A* 步數（${aSteps}）= BFS 最短距離（${fromStart.d(GOAL)}）`, aSteps === fromStart.d(GOAL));
  check(`一般地圖：最短的路不只一條（BFS 計數 ${fromStart.n(GOAL)}）`, fromStart.n(GOAL) > 1);
  check('一般地圖：有一條同樣最短、經過阿嬤家的路', fromStart.d(m.garcia) + fromG.d(GOAL) === fromStart.d(GOAL));
  check('一般地圖：A* 示範挑的那一條沒有經過阿嬤家', !path0.some(p => p.x === m.garcia.x && p.y === m.garcia.y));
}
// (3) 頁面不再寫死 12
check('「算完了」「送達」兩句的步數用 {n} 帶入', html.includes("done:   { zh:'🤖 算完了:{n} 步") && html.includes("arrive: { zh:'🤖 送達,{n} 步") && !/aiLines[\s\S]*?12 (步|steps|pasos)[\s\S]*?\n\};/.test(html.match(/const aiLines = \{[\s\S]*?\n\};/)[0]));
check('抵達時的進度不是寫死的「🤖 12/12」', !html.includes("'🤖 12/12'") && html.includes("'🤖 ' + gameState.aiPathIndex + '/' + (gameState.aiPath.length - 1)"));
check('計分卡「最優」和側欄「最優」不寫死，由 showOptimal() 填', html.includes('<p id="best-steps" class="sc-value mono">-</p>') && html.includes('<p id="optimal-steps" class="stat-value text-purple-400 mono">-</p>') && html.includes('showOptimal(normalOptimal());'));
check('評星、結算的最短步數不再退回寫死的 12', !html.includes('MAP_MASTER.saveOptimal : 12') && (html.match(/MAP_MASTER\.saveOptimal : normalOptimal\(\)/g) || []).length === 3);
check('挑戰的步數上限和挑戰那一句用 A* 算出的步數', html.includes('gameState.stepBudget = hard ? MAP_MASTER.saveOptimal : aiSteps;') && html.includes("挑戰 AI 的 ' + aiSteps + ' 步"));
check('道場不再把側欄「最優」寫成 12；競速時計分卡和側欄都顯示經過阿嬤的最短步數', !dojo.includes("textContent=12") && dojo.includes('showOptimal(gameState.raceOptimal);') && dojo.includes('applyMap(false);showOptimal(normalOptimal());'));
console.log(`l1-master-map-bfs: ${pass} pass, ${fail} fail`);
process.exit(fail ? 1 : 0);
