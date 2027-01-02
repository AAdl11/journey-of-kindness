// 12/29 丁一 1（交接板 11:30）：第二關開場寫「這是這一局的分數，重玩會重算」。
// 把頁面真正的 state、resetState()、replayLevel()、bucketReplay() 拿出來跑：
// 結局的「重玩」和愛心桶的「重玩這一關」都要把 state.elo 回到起始分數、state.eloEarned 歸零，畫面上的數字也跟著回來。
const fs = require('fs');
const path = require('path');
const vm = require('vm');
const html = fs.readFileSync(path.join(__dirname, '..', 'level2', 'index.html'), 'utf8');
let pass = 0, fail = 0;
function check(name, ok) { if (ok) pass++; else { fail++; console.log('FAIL', name); } }
function between(start, end) {
  const i = html.indexOf(start);
  const j = html.indexOf(end, i);
  return i < 0 || j < 0 ? '' : html.slice(i, j + end.length);
}
const stateSrc = between('const SCORE_START = 1200;', '\n};');
const fnSrc = ['function resetState() {', 'function replayLevel() {', 'function bucketReplay() {'].map(h => between(h, '\n}')).join('\n');
check('找到 SCORE_START、state、resetState、replayLevel、bucketReplay', stateSrc.includes('elo: SCORE_START,') && fnSrc.split('function ').length === 4);
check('畫面上的起始分數和 SCORE_START 一樣', (html.match(/<span id="elo-(ceremony|display)">1200<\/span>/g) || []).length === 2);

function game() {
  const els = {};
  const el = id => (els[id] = els[id] || { textContent: '', style: {}, pause() {} });
  const ctx = { shown: null };
  ctx.document = { getElementById: el };
  ctx.showScreen = id => { ctx.shown = id; };
  vm.createContext(ctx);
  vm.runInContext(stateSrc + '\n' + fnSrc + '\nglobalThis.state = state; globalThis.SCORE_START = SCORE_START;', ctx);
  ctx.el = el;
  return ctx;
}

// 一輪玩下來：頒獎 6 × 20，結帳加減分（例：+30 +15 +15 -10 +30 +30）
function playRound(g) {
  for (let i = 0; i < 6; i++) { g.state.elo += 20; g.state.eloEarned += 20; }
  for (const d of [30, 15, 15, -10, 30, 30]) { g.state.elo += d; g.state.eloEarned += Math.max(0, d); }
}

{
  const g = game();
  check('起始分數 1200、本局得分 0', g.state.elo === 1200 && g.state.eloEarned === 0 && g.SCORE_START === 1200);
  playRound(g);
  const first = { elo: g.state.elo, earned: g.state.eloEarned };
  check('第一輪結束分數有變', first.elo === 1200 + 120 + 110 && first.earned === 120 + 120);
  g.el('elo-ceremony').textContent = String(first.elo); g.el('elo-display').textContent = String(first.elo); g.el('elo-earned').textContent = String(first.earned);
  g.replayLevel();
  check('結局「重玩」：state.elo 回到 1200', g.state.elo === 1200);
  check('結局「重玩」：state.eloEarned 歸零', g.state.eloEarned === 0);
  check('結局「重玩」：頒獎、商店、結局畫面的數字也回到起始', String(g.el('elo-ceremony').textContent) === '1200' && String(g.el('elo-display').textContent) === '1200' && String(g.el('elo-earned').textContent) === '0');
  check('結局「重玩」：回到開場卡', g.shown === 'intro-screen');
  playRound(g);
  check('重玩後第二輪的分數只算這一輪（不是兩輪相加）', g.state.elo === first.elo && g.state.eloEarned === first.earned);
}
{
  const g = game();
  playRound(g);
  g.bucketReplay();
  check('愛心桶「重玩這一關」：state.elo 回到 1200、state.eloEarned 歸零', g.state.elo === 1200 && g.state.eloEarned === 0);
  check('愛心桶「重玩這一關」：關掉愛心桶視窗、回到開場卡', g.el('bucket-overlay').style.display === 'none' && g.shown === 'intro-screen');
}
check('開場和結局都還寫「重玩會重算」', html.includes('這是這一局的分數，重玩會重算。'));
console.log(`l2-score-reset: ${pass} pass, ${fail} fail`);
process.exit(fail ? 1 : 0);
