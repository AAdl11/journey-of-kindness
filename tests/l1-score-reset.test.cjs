// 12/29 丁一 1（交接板 11:30）：分數是這一局的，重玩會重算。第一關以前 ↻ 重來、再看一次示範、
// 競速的「再玩一次／再試一次」都沒有把 gameState.elo 歸回起始分數，分數會一輪一輪累加。
// 這裡把頁面真正的 gameState、resetScore()、applyMap()、enterChallenge()、startCinematic()、resetLevel()
// 拿出來跑（畫面和音效換成空函式），確認每一個新的一局都從 1200 開始；道場的「再玩一次」走 enter('race') → enterChallenge。
const fs = require('fs');
const path = require('path');
const vm = require('vm');
const AStarEngine = require('../assets/js/astar-engine.js');
const root = path.join(__dirname, '..');
const html = fs.readFileSync(path.join(root, 'level1', 'index.html'), 'utf8');
const dojo = fs.readFileSync(path.join(root, 'assets', 'js', 'l1-dojo.js'), 'utf8');
let pass = 0, fail = 0;
function check(name, ok) { if (ok) pass++; else { fail++; console.log('FAIL', name); } }
function between(start, end) {
  const i = html.indexOf(start);
  const j = html.indexOf(end, i);
  return i < 0 || j < 0 ? '' : html.slice(i, j + end.length);
}
const fnNames = ['resetScore', 'applyMap', 'levelGrid', 'computeAStarPath', 'normalOptimal', 'showOptimal', 'enterChallenge', 'startCinematic', 'resetLevel', 'manhattan'];
const src = [between('const gameState = {', '\n};'), between('const MAP_NORMAL = {', '\n};'), between('const MAP_MASTER = {', '\n};'), 'const SCORE_START = 1200;']
  .concat(fnNames.filter(n => html.includes('function ' + n + '(')).map(n => between('function ' + n + '(', '\n}'))).join('\n');
check('找到 gameState、SCORE_START、resetScore、enterChallenge、startCinematic、resetLevel', ['resetScore', 'enterChallenge', 'startCinematic', 'resetLevel'].every(n => src.includes('function ' + n + '(')) && html.includes('const SCORE_START = 1200;'));
check('gameState 的起始分數和 SCORE_START 一樣', /elo: 1200, gridWidth/.test(html));

function game() {
  const els = {};
  const node = id => (els[id] = els[id] || { textContent: '', innerHTML: '', hidden: false, classList: { add() {}, remove() {}, toggle() {} } });
  const noop = () => {};
  const ctx = { AStarEngine, console, els,
    document: { getElementById: node, querySelectorAll: () => [], querySelector: () => null },
    window: {}, L1Dojo: undefined,
    stopCinematic: noop, setCardActive: noop, setSub: noop, renderGrid: noop, updateButtonStates: noop, cancelAStarHint: noop,
    recordAStarSearch: () => ({ steps: [{}], path: [{ x: 0, y: 0 }] }), actWorship: noop,
    searchViz: {}, cinematic: {}, currentLang: 'zh', L: o => o.zh, aiLines: { intro: { zh: '' } },
    setTimeout: () => 0 };
  vm.createContext(ctx);
  vm.runInContext(src + '\nglobalThis.gameState = gameState;', ctx);
  return ctx;
}
const elo = g => g.gameState.elo;
const shown = g => String(g.els['elo-display'] && g.els['elo-display'].textContent);

{
  const g = game();
  check('一開始 1200', elo(g) === 1200);
  // 示範看完、救了人：+50（showFaceSlap），畫面變 1250
  g.gameState.elo += 50;
  g.enterChallenge(false);
  check('進競速（新的一局）：分數回到 1200，畫面也是 1200', elo(g) === 1200 && shown(g) === '1200');
  g.gameState.elo += 60;   // 競速追平：+60
  g.enterChallenge(false); // 道場「再玩一次」→ enter('race') → raceMode → enterChallenge
  check('競速「再玩一次」：分數回到 1200，不累加', elo(g) === 1200 && shown(g) === '1200');
  g.gameState.elo += 15;
  g.resetLevel();
  check('↻ 重來：分數回到 1200', elo(g) === 1200 && shown(g) === '1200');
  g.gameState.elo += 50;
  g.startCinematic();
  check('再看一次示範：分數回到 1200', elo(g) === 1200 && shown(g) === '1200');
}
// 道場的「再玩一次」「再試一次」「重來」都會走到 enterChallenge（所以會歸零）
check('道場「再玩一次」「再試一次」走 enter(mode)，競速的 enter 走 raceMode → enterChallenge(false)',
  dojo.includes("if(action==='retry'){") && dojo.includes('enter(mode);') && dojo.includes("if(action==='race')enter('race');")
  && /function raceMode\(\)\{[\s\S]*?enterChallenge\(false\)/.test(dojo));
check('道場的 ↻ 重來在競速裡也走 enter(\'race\')', dojo.includes("function resetActive(){if(mode==='race'){enter('race');return true;}"));
check('enterChallenge 先轉去道場、真的開局時才歸零（歸零在轉去道場那一行之後）',
  /function enterChallenge\(hard\) \{\n    if \(window\.L1Dojo && !L1Dojo\.isRaceStarting\(\)\) \{ L1Dojo\.enter\('race'\); return; \}\n    stopCinematic\(\);\n    searchViz\.active = false;\n    resetScore\(\);/.test(html));
console.log(`l1-score-reset: ${pass} pass, ${fail} fail`);
process.exit(fail ? 1 : 0);
