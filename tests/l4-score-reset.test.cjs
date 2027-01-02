// 丁一 1（L4）：開場說「分數是這一局的，重玩會重算」。
// 重置同一世界、新世界、AI 演示、換難度、6×6、靜心之門回來後的新一輪，分數都要回到起始值。
'use strict';
const assert = require('assert');
const fs = require('fs');
const path = require('path');
const vm = require('vm');

class FakeClassList {
  constructor() { this.names = new Set(); }
  add(...n) { n.forEach(x => this.names.add(x)); }
  remove(...n) { n.forEach(x => this.names.delete(x)); }
  toggle(name, force) { const next = force === undefined ? !this.names.has(name) : !!force; next ? this.names.add(name) : this.names.delete(name); return next; }
  contains(n) { return this.names.has(n); }
}
class FakeElement {
  constructor(id) { this.id = id; this.style = {}; this.dataset = {}; this.attributes = {}; this.classList = new FakeClassList(); this.textContent = ''; this.innerHTML = ''; this.disabled = false; }
  setAttribute(k, v) { this.attributes[k] = String(v); }
  getAttribute(k) { return this.attributes[k] || null; }
  appendChild() {} play() { return Promise.resolve(); } pause() {}
}
const elements = new Map();
const getElement = id => { if (!elements.has(id)) elements.set(id, new FakeElement(id)); return elements.get(id); };
const document = { getElementById: getElement, querySelectorAll() { return []; }, addEventListener() {}, body: new FakeElement('body') };
const localStorage = { data: new Map(), getItem(k) { return this.data.has(k) ? this.data.get(k) : null; }, setItem(k, v) { this.data.set(k, String(v)); } };
const window = { document, localStorage, location: { href: '' }, addEventListener() {} };
const ctx = vm.createContext({
  console: { log() {}, error: console.error }, document, window, localStorage,
  Math, Set, Array, Object, JSON, Date, RegExp, Promise,
  setTimeout() { return 0; }, clearTimeout() {}, setInterval() { return 0; }, clearInterval() {}, confetti() {}
});
const html = fs.readFileSync(path.join(__dirname, '..', 'level4', 'index.html'), 'utf8');
const scripts = [...html.matchAll(/<script(?:\s[^>]*)?>([\s\S]*?)<\/script>/gi)].map(m => m[1]).filter(s => s.includes('CONFIGURATION'));
assert.strictEqual(scripts.length, 1, 'expected one Level 4 game script');
ctx.L4Horn = require(path.join(__dirname, '..', 'assets', 'js', 'l4-horn-chain.js'));
vm.runInContext(scripts[0], ctx, { filename: 'level4/index.html' });
const run = code => vm.runInContext(code, ctx);

// 開場文字真的這樣說（共用的金幣說明），這個測試鎖的是那句話
const coins = fs.readFileSync(path.join(__dirname, '..', 'assets', 'js', 'jok-coins.js'), 'utf8');
assert(coins.includes('重玩會重算'), 'intro line about the score resetting is still shown');

const START = run('START_ELO');
assert.strictEqual(START, 1200, 'start score is 1200');
run('newRandomWorld()');
assert.strictEqual(run('agent.elo'), START, 'a fresh world starts at the start score');

let n = 0;
function earnThen(label, action) {
  run('agent.elo = ' + (START + 216));
  assert.strictEqual(run('agent.elo'), START + 216);
  run(action);
  assert.strictEqual(run('agent.elo'), START, label + ' must reset the score to ' + START);
  assert.strictEqual(getElement('elo-display').textContent, START, label + ' must show the reset score');
  n++;
}
earnThen('Reset same world (choosePostMission reset)', "choosePostMission('reset')");
earnThen('resetGame()', 'resetGame()');
earnThen('New world (choosePostMission new_world)', "choosePostMission('new_world')");
earnThen('AI demo on a new world', "choosePostMission('ai_demo'); stopAIDemo()");
earnThen('Switch to 6x6 (choosePostMission endurance)', "choosePostMission('endurance')");
earnThen('Switch to 6x6 (difficulty row)', 'setDifficulty(6)');
earnThen('Switch tier (basic)', "setTier('basic')");
earnThen('Switch tier (master)', "setTier('master')");
earnThen('Back from the Ataraxy gate after a rescue', 'world.escaped = true; backToGame()');

// 同一局內加分仍照常累加（沒有把分數鎖死）
run("newRandomWorld(); agent.elo += 30;");
assert.strictEqual(run('agent.elo'), START + 30, 'score still accumulates within one run');

console.log('l4-score-reset: ' + n + ' replay paths reset the score; PASS');
