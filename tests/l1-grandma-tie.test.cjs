// 戊二 3（交接板 12/29 15:20）：第一關示範冷血那句和「找到路線了」字幕補一個事實：
// 「經過阿嬤家的那一條也是 N 步」。N 現場算；只有「經過阿嬤家的最短步數 = 最短步數」時才這樣說，不成立就用原本的句子。
// 這裡把 level1/index.html 裡真正的函式（levelGrid、computeAStarPath、normalOptimal、shortestLen、viaGarciaOptimal、
// garciaOnAShortestPath、coldLine、subtitleContent）拿出來，在兩張地圖上跑，再用獨立的 BFS 對答案。
const fs = require('fs');
const path = require('path');
const vm = require('vm');
const AStarEngine = require('../assets/js/astar-engine.js');
const html = fs.readFileSync(path.join(__dirname, '..', 'level1', 'index.html'), 'utf8');
let pass = 0, fail = 0;
const check = (n, ok) => { if (ok) pass++; else { fail++; console.log('FAIL', n); } };

function fn(name) {
  const start = html.indexOf('function ' + name + '(');
  if (start < 0) throw new Error('missing function ' + name);
  // 函式到下一個頂層宣告為止
  const rest = html.slice(start + 1);
  const m = /\n(?:function |const |let |\/\/ )/.exec(rest);
  return html.slice(start, start + 1 + m.index);
}
function block(name) { return html.match(new RegExp('const ' + name + ' = \\{[\\s\\S]*?\\n\\};'))[0]; }

const src = [
  block('MAP_NORMAL'), block('MAP_MASTER'), block('aiLines'),
  'const L = (obj) => obj[currentLang] || obj.en;',
  'const fillN = (text, n) => text.replace(/\\{n\\}/g, n);',
  'function manhattan(p1, p2) { return Math.abs(p1.x - p2.x) + Math.abs(p1.y - p2.y); }',
  fn('levelGrid'), fn('computeAStarPath'), fn('normalOptimal'), fn('shortestLen'), fn('viaGarciaOptimal'),
  fn('garciaOnAShortestPath'), fn('coldLine'), fn('recordLeg'), fn('recordAStarSearch'), fn('subtitleContent'),
  'this.api = { MAP_NORMAL, MAP_MASTER, aiLines, normalOptimal, viaGarciaOptimal, garciaOnAShortestPath, coldLine, recordAStarSearch, subtitleContent };'
].join('\n');

function world(mapName) {
  const ctx = { AStarEngine, currentLang: 'zh', console, searchViz: { active: true, steps: [], idx: 0, phase: 'search' } };
  vm.createContext(ctx);
  vm.runInContext('var gameState = { gridWidth: 8, gridHeight: 6, goal: { x: 7, y: 5 }, garcia: null, obstacles: [], aiPath: [], aiPathIndex: 0 };', ctx);
  vm.runInContext(src, ctx);
  const m = ctx.api[mapName];
  ctx.gameState.garcia = { x: m.garcia.x, y: m.garcia.y };
  ctx.gameState.obstacles = m.obstacles.map(o => ({ x: o.x, y: o.y }));
  return ctx;
}
// 獨立的 BFS
function bfs(obstacles, from, to) {
  const blocked = new Set(obstacles.map(o => o.x + ',' + o.y));
  const dist = new Map([[from.x + ',' + from.y, 0]]), q = [from];
  while (q.length) {
    const c = q.shift();
    for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
      const n = { x: c.x + dx, y: c.y + dy }, k = n.x + ',' + n.y;
      if (n.x < 0 || n.y < 0 || n.x >= 8 || n.y >= 6 || blocked.has(k) || dist.has(k)) continue;
      dist.set(k, dist.get(c.x + ',' + c.y) + 1); q.push(n);
    }
  }
  return dist.get(to.x + ',' + to.y);
}
const S = { x: 0, y: 0 }, G = { x: 7, y: 5 };

// 1. 示範用的一般地圖：經過阿嬤家的最短 = 最短，新句子出現，N 是現場算的數
{
  const w = world('MAP_NORMAL');
  const m = w.api.MAP_NORMAL;
  const shortest = bfs(m.obstacles, S, G), via = bfs(m.obstacles, S, m.garcia) + bfs(m.obstacles, m.garcia, G);
  check('BFS：一般地圖經過阿嬤家的最短 = 最短', via === shortest);
  check('頁面 A* 算的最短 = BFS', w.api.normalOptimal() === shortest);
  check('頁面 A* 算的經過阿嬤 = BFS', w.api.viaGarciaOptimal() === via);
  check('一般地圖：成立', w.api.garciaOnAShortestPath() === true);
  const N = shortest;
  check('冷血中文', w.api.coldLine() === '🤖 最短的路不只一條。經過阿嬤家的那一條也是 ' + N + ' 步。我挑了另一條。我只看見「距離」——這是我的極限。');
  w.currentLang = 'en';
  check('冷血英文', w.api.coldLine() === '🤖 There is more than one shortest path. The one past Grandma\'s house is also ' + N + ' steps. I picked another. I only see "distance". That\'s my limit.');
  w.currentLang = 'es';
  check('冷血西文', w.api.coldLine() === '🤖 Hay más de una ruta más corta. La que pasa por la casa de la abuela también tiene ' + N + ' pasos. Elegí otra. Solo veo "distancia": ese es mi límite.');
  // 「我挑了另一條」：AI 示範走的那一條真的沒經過阿嬤家
  const rec = w.api.recordAStarSearch();
  check('AI 示範的路沒經過阿嬤家', !rec.path.some(p => p.x === m.garcia.x && p.y === m.garcia.y));
  check('AI 示範的路就是最短', rec.path.length - 1 === N);
  // 「找到路線了」字幕
  w.gameState.aiPath = rec.path;
  w.searchViz.steps = rec.steps; w.searchViz.idx = rec.steps.length - 1;
  w.currentLang = 'zh';
  check('字幕中文', w.api.subtitleContent().text === '找到路線了！' + N + ' 步送達，這是最短的路。經過阿嬤家的那一條也是 ' + N + ' 步，這一條沒有經過。再按 ⏩ 看它走一遍。');
  w.currentLang = 'en';
  check('字幕英文', w.api.subtitleContent().text === 'Route found! ' + N + ' steps to deliver, the shortest. The route past Grandma\'s house is also ' + N + ' steps; this one does not pass it. Press ⏩ to watch it walk.');
  w.currentLang = 'es';
  check('字幕西文', w.api.subtitleContent().text === '¡Ruta encontrada! ' + N + ' pasos para entregar, la más corta. La que pasa por la casa de la abuela también tiene ' + N + ' pasos; esta no pasa por ahí. Pulsa ⏩ para verla caminar.');
}
// 2. 大師地圖：經過阿嬤家要 16 步、最短 12 步，不成立 → 用原本的句子
{
  const w = world('MAP_MASTER');
  check('大師地圖：不成立', w.api.garciaOnAShortestPath() === false);
  check('大師地圖：經過阿嬤 16', w.api.viaGarciaOptimal() === 16 && w.api.normalOptimal() === 12);
  check('大師地圖：冷血用原句', w.api.coldLine() === w.api.aiLines.cold.zh);
  const rec = w.api.recordAStarSearch();
  w.gameState.aiPath = rec.path; w.searchViz.steps = rec.steps; w.searchViz.idx = rec.steps.length - 1;
  check('大師地圖：字幕用原句', w.api.subtitleContent().text === '找到路線了！12 步送達，這是最短的路。最短的路不只一條，這一條沒有經過阿嬤家。再按 ⏩ 看它走一遍。');
}
// 3. 阿嬤家被堵到要繞路時也不成立（改一般地圖的障礙，讓阿嬤家偏離最短路）
{
  const w = world('MAP_NORMAL');
  w.gameState.garcia = { x: 0, y: 5 };
  const via = bfs(w.gameState.obstacles, S, { x: 0, y: 5 }) + bfs(w.gameState.obstacles, { x: 0, y: 5 }, G);
  const shortest = bfs(w.gameState.obstacles, S, G);
  check('阿嬤搬到 (0,5) 時 BFS 判斷和頁面一致', w.api.garciaOnAShortestPath() === (via === shortest));
}
// 4. 冷血那句由 coldLine() 決定，句子裡沒有寫死的步數；英文新句子沒有破折號，中文照交接板保留「——」
check('actCold 用 coldLine()', /setSub\(coldLine\(\), '❄️'\)/.test(fn('actCold')));
check('coldSame 用 {n}', /coldSame:\{ zh:'[^']*也是 \{n\} 步/.test(html));
{
  const w = world('MAP_NORMAL');
  check('英文新句子沒有破折號', !/—/.test(w.api.aiLines.coldSame.en));
  check('中文冷血保留「——」', w.api.aiLines.coldSame.zh.includes('——'));
}
console.log(`l1-grandma-tie: ${pass} pass, ${fail} fail`);
process.exit(fail ? 1 : 0);
