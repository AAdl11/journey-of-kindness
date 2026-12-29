// 丁一 1（L3、L5）：開場說「分數是這一局的，重玩會重算」。
// 第三關「再玩一次」走 startGame()，第五關「重玩」重新載入頁面；兩條路都要回到起始分數。
'use strict';
const assert = require('assert');
const fs = require('fs');
const path = require('path');
const vm = require('vm');
const read = p => fs.readFileSync(path.join(__dirname, '..', p), 'utf8');
const fn = (src, name) => {
  const m = src.match(new RegExp('function ' + name + '\\(\\) \\{[\\s\\S]*?\\n\\}'));
  assert(m, 'found ' + name + '()');
  return m[0];
};

// ── 第三關：把分數加上去，按「再玩一次」（backToGame → startGame），分數回到 1200
const l3 = read('level3/index.html');
assert(/onclick="backToGame\(\)"[^>]*data-zh="← 再玩一次"/.test(l3), 'L3 Play Again button calls backToGame()');
const init = l3.match(/let gameStats = (\{[^}]*\});/);
assert(init, 'L3 gameStats initial value');
const ctx = vm.createContext({});
const noop = 'function(){}';
vm.runInContext(`
  var gameStats = ${init[1]};
  var START = gameStats.elo;
  var currentStage = 3, selectedAction = 'x', actionBusy = true, runToken = 0, lastResult = {}, musicPlaying = true;
  var jokAnalytics = { start: ${noop} };
  var meditationMusic = { pause: ${noop} }, bgMusic = { play: function(){ return { catch: ${noop} }; } };
  var document = { getElementById: function(){ return { style: {} }; } };
  var showScreen = ${noop}, renderJourneyPath = ${noop}, renderSituation = ${noop}, renderActions = ${noop},
      updateStats = ${noop}, updateValueDisplay = ${noop}, toggleMusic = ${noop};
  ${fn(l3, 'startGame')}
  ${fn(l3, 'backToGame')}
`, ctx);
const START3 = vm.runInContext('START', ctx);
assert.strictEqual(START3, 1200, 'L3 start score is 1200');
vm.runInContext('gameStats.elo += 30 + 30 + 5; gameStats.week = 6;', ctx);
assert.strictEqual(vm.runInContext('gameStats.elo', ctx), 1265);
vm.runInContext('backToGame()', ctx);
assert.strictEqual(vm.runInContext('gameStats.elo', ctx), START3, 'L3 Play Again resets the score');
assert.strictEqual(vm.runInContext('gameStats.week', ctx), 1, 'L3 Play Again resets the week');
assert(/id="elo-display">1200</.test(l3), 'L3 badge starts at the same score');

// ── 第五關：「重玩」是重新載入頁面；分數只存在頁面變數裡，不存 localStorage，所以重載就回到起始值
const l5 = read('level5/index.html');
assert(/onclick="location\.reload\(\)"[^>]*>🔄 <span[^>]*data-zh="重玩"/.test(l5), 'L5 Replay button reloads the page');
const st = l5.match(/let state = \{ elo: (\d+), eloEarned: 0,/);
assert(st, 'L5 state starts with a fixed score and eloEarned 0');
assert(new RegExp('id="elo-display">' + st[1] + '<').test(l5), 'L5 badge starts at the same score');
const storageLines = l5.split('\n').filter(l => /localStorage|sessionStorage/.test(l));
assert(storageLines.every(l => !/elo/i.test(l)), 'L5 never stores the score, so a reload resets it');
assert(storageLines.every(l => /jok-lang/.test(l)), 'L5 storage is only the language choice');

console.log('l3-l5-score-reset: PASS');
