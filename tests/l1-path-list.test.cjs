// 己一 1：第一關側欄「你走過的格子」= 玩家實際走過的格子：起點只列一次、每步記走到的那一格、最後一格要列出、沒有連續重複。
const fs = require('fs'), path = require('path'), vm = require('vm');
const html = fs.readFileSync(path.join(__dirname, '..', 'level1', 'index.html'), 'utf8');
let pass = 0, fail = 0;
const check = (name, ok) => { if (ok) { pass++; } else { fail++; console.log('FAIL', name); } };

// 取最後一個 movePlayer(x, y) 定義（同名函式以最後一個為準，這是玩家點格子時實際跑的那一個）
const marker = 'function movePlayer(x, y) {';
const start = html.lastIndexOf(marker);
check('找到 movePlayer(x, y)', start > 0);
let depth = 0, end = start;
for (let i = html.indexOf('{', start); i < html.length; i++) {
  if (html[i] === '{') depth++;
  else if (html[i] === '}') { depth--; if (depth === 0) { end = i + 1; break; } }
}
const src = html.slice(start, end);

const noop = () => {};
const el = { classList: { remove: noop, add: noop }, textContent: '', innerHTML: '' };
const ctx = {
  gameState: { mode: 'player', player: { x: 0, y: 0 }, visited: [{ x: 0, y: 0 }], steps: 0,
    garcia: { x: 9, y: 9 }, goal: { x: 3, y: 2 }, madeChoice: null, challengeMode: false, reachedGoal: false, hardMode: false },
  hintPlayback: { active: false, path: null },
  isAdjacent: () => true, isValidMove: () => true,
  playFootstep: noop, renderGrid: noop, checkGarciaProximity: noop, playRescueSound: noop, showGarciaReveal: noop,
  playVictorySound: noop, showChallengeResult: noop, showFaceSlap: noop, showHardFail: noop,
  document: { getElementById: () => el }
};
vm.createContext(ctx);
vm.runInContext(src, ctx);

const route = [[1, 0], [2, 0], [2, 1], [3, 1], [3, 2]];
for (const [x, y] of route) vm.runInContext(`movePlayer(${x}, ${y})`, ctx);
const v = ctx.gameState.visited.map(c => c.x + ',' + c.y);
const want = ['0,0'].concat(route.map(([x, y]) => x + ',' + y));
check('清單等於實際走過的格子（起點加每一步走到的格子）', JSON.stringify(v) === JSON.stringify(want));
check('起點只列一次', v.filter(k => k === '0,0').length === 1);
check('最後一格有列出', v[v.length - 1] === '3,2');
check('沒有連續重複', v.every((k, i) => i === 0 || k !== v[i - 1]));
check('步數 = 清單長度 − 1', ctx.gameState.steps === v.length - 1);

// 側欄清單由 gameState.visited 畫出
check('側欄清單由 gameState.visited 畫出', /getElementById\('explored-list'\)\.innerHTML = gameState\.visited\.map/.test(html));

console.log(`l1-path-list: ${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
