/* Level 4 touch-interaction regression tests. Node.js built-ins only. */
'use strict';

const assert = require('assert');
const fs = require('fs');
const path = require('path');
const vm = require('vm');

class FakeClassList {
  constructor() { this.names = new Set(); }
  add(...names) { names.forEach(name => this.names.add(name)); }
  remove(...names) { names.forEach(name => this.names.delete(name)); }
  toggle(name, force) {
    const next = force === undefined ? !this.names.has(name) : !!force;
    next ? this.names.add(name) : this.names.delete(name);
    return next;
  }
  contains(name) { return this.names.has(name); }
}

class FakeElement {
  constructor(id = '') {
    this.id = id;
    this.style = {};
    this.dataset = {};
    this.attributes = {};
    this.classList = new FakeClassList();
    this.textContent = '';
    this.innerHTML = '';
    this.disabled = false;
  }
  setAttribute(name, value) { this.attributes[name] = String(value); }
  getAttribute(name) { return this.attributes[name] || null; }
  play() { return Promise.resolve(); }
  pause() {}
}

const elements = new Map();
const getElement = id => {
  if (!elements.has(id)) elements.set(id, new FakeElement(id));
  return elements.get(id);
};

const document = {
  getElementById: getElement,
  querySelectorAll() { return []; },
  addEventListener() {}
};
const localStorage = {
  data: new Map(),
  getItem(key) { return this.data.has(key) ? this.data.get(key) : null; },
  setItem(key, value) { this.data.set(key, String(value)); }
};
const window = {
  document,
  localStorage,
  location: { href: '' },
  addEventListener() {}
};
const context = vm.createContext({
  console: { log() {}, error: console.error },
  document,
  window,
  localStorage,
  Math,
  Set,
  Array,
  Object,
  JSON,
  Date,
  RegExp,
  Promise,
  setTimeout() { return 0; },
  clearTimeout() {},
  setInterval() { return 0; },
  clearInterval() {},
  confetti() {}
});

const html = fs.readFileSync(path.join(__dirname, 'index.html'), 'utf8');
const scripts = [...html.matchAll(/<script(?:\s[^>]*)?>([\s\S]*?)<\/script>/gi)]
  .map(match => match[1])
  .filter(source => source.includes('CONFIGURATION'));
assert.strictEqual(scripts.length, 1, 'expected one Level 4 game script');
// 反向鏈結引擎在另一個檔案（index.html 用 <script src> 載入），測試也要先載入
context.L4Horn = require(path.join(__dirname, '..', 'assets', 'js', 'l4-horn-chain.js'));
vm.runInContext(scripts[0], context, { filename: 'level4/index.html' });

function run(code) { return vm.runInContext(code, context); }
function resetSafeFixture() {
  run(`
    GRID_SIZE = 4;
    TIER = 'challenge';
    world = {
      agentPos:{x:1,y:1}, familyPos:{x:4,y:4}, barrierPos:{x:4,y:3},
      dangerZones:[{x:3,y:4}], wumpusPos:{x:3,y:3}, wumpusAlive:true,
      alive:true, hasFamily:false, escaped:false, trail:null, clarity:1
    };
    agent = {visited:new Set(), safe:new Set(), bcProved:new Set(), kb:new Set(), steps:0, elo:1200};
    resolutionMode = false; clarityMode = false; updateKB(1,1); updateDisplays();
  `);
}

resetSafeFixture();
run('cellAction(2,1)');
assert.strictEqual(run('agent.steps'), 1, 'tapping one adjacent cell must move exactly once');
assert.deepStrictEqual(JSON.parse(run('JSON.stringify(world.agentPos)')), { x: 2, y: 1 });

resetSafeFixture();
run('cellAction(4,4)');
assert.strictEqual(run('agent.steps'), 0, 'tapping a non-adjacent cell must not move');

resetSafeFixture();
run('world.wumpusPos={x:2,y:1}; clarityMode=true; cellAction(2,1)');
assert.strictEqual(run('world.clarity'), 0, 'Clarity Treasure must be single-use');
assert.strictEqual(run('world.wumpusAlive'), false, 'explicit adjacent target must dispel the rumor source');
assert.strictEqual(run('clarityMode'), false, 'Clarity mode must exit after use');
assert.strictEqual(run('agent.steps'), 0, 'using Clarity Treasure must not move the player');

resetSafeFixture();
run('toggleResolution(); cellAction(4,4)');
assert.strictEqual(getElement('res-modal').style.display, 'flex', 'Resolution mode must query a tapped cell');
assert.strictEqual(run('agent.steps'), 0, 'Resolution query must not move the player');

assert(!html.includes('dpad-container'), 'direction pad must remain removed');
assert(html.includes('id="clarity-btn"'), 'Clarity Treasure must remain in the toolbar');

// 霧氣落空後，那一格在反向鏈結裡證得出不是謠言源（ClarityMiss 進 Horn 知識庫）
resetSafeFixture();
run(`
  world.wumpusPos = {x:1,y:3}; world.wumpusAlive = true; world.clarity = 1;
  agent.visited.add(posKey(1,1)); agent.visited.add(posKey(1,2));
  world.agentPos = {x:1,y:2}; updateKB(1,1); updateKB(1,2);
`);
assert.strictEqual(run('L4Horn.backwardChain(hornKB(), L4Horn.S.notRumor(2,2)).entailed'), false,
  'before the miss, the stench at (1,2) leaves (2,2) unproved');
assert.strictEqual(run('useClarity(2,2)'), true, 'clarity on (2,2) must run');
assert(run("agent.kb.has('ClarityMiss(2,2)')"), 'a clarity miss must be recorded as ClarityMiss');
assert.strictEqual(run('L4Horn.backwardChain(hornKB(), L4Horn.S.notRumor(2,2)).entailed'), true,
  'after the miss, backward chaining proves (2,2) is not a rumor source');
assert(html.includes('id="completion-menu"'), 'mission completion must open a player-choice dialog');
assert(!/setTimeout\s*\(\s*\(\)\s*=>\s*openMeditationGate\(\)/.test(html),
  'mission completion must never auto-jump to Ataraxy Portico');
for (const choice of ['reset', 'ai_demo', 'new_world', 'endurance', 'ataraxy']) {
  assert(html.includes(`choosePostMission('${choice}')`), `completion choice missing: ${choice}`);
}
assert(html.includes("track('post_complete_choice'"), 'post-completion player choice must be tracked');

// 12/28 B1：玩家自己護送回 (1,1) 才算救援、給第四關金幣；AI 演示走過的一局不算
const W = require(path.join(__dirname, '..', 'assets', 'js', 'jok-coins.js'));
context.JokCoins = { earn: (level) => W.award(level, localStorage), total: () => W.total(localStorage), text: W.text };
function progress4() { return (JSON.parse(localStorage.getItem('jok_progress') || '{}').levels || {})['4'] || {}; }
function familyNextDoor() {
  resetSafeFixture();
  run('world.familyPos = {x:2,y:1}; aiTouchedRun = false;');
}
localStorage.data.clear();
familyNextDoor();
run('aiTouchedRun = true; cellAction(2,1); cellAction(1,1)');
assert.strictEqual(run('world.escaped'), true, 'AI-assisted run still reaches (1,1)');
assert.strictEqual(progress4().rescues || 0, 0, 'an AI-assisted rescue must not count in rescues');
assert.strictEqual(progress4().aiRescues, 1, 'an AI-assisted rescue is recorded separately');
assert.strictEqual(W.has(4, localStorage), false, 'an AI-assisted rescue must not give the Level 4 coin');
familyNextDoor();
run('cellAction(2,1); cellAction(1,1)');
assert.strictEqual(progress4().rescues, 1, "the player's own rescue counts");
assert.strictEqual(W.has(4, localStorage), true, "the player's own rescue gives the Level 4 coin");
familyNextDoor();
run('cellAction(2,1); cellAction(1,1)');
assert.strictEqual(progress4().rescues, 2, 'a second rescue counts again');
assert.strictEqual(W.total(localStorage), 1, 'the Level 4 coin is given only once');
run('resetGame()');
assert.strictEqual(run('aiTouchedRun'), false, 'reset clears the AI flag');
run('aiStep()');
assert.strictEqual(run('aiTouchedRun'), true, 'one AI step marks the run as AI-assisted');

// 12/28 B2：6×6 耐力要 4 枚金幣，兩個入口都擋；裸推理不擋
localStorage.data.clear();
W.award(4, localStorage);                      // 只有 1 枚
resetSafeFixture();
run("GRID_SIZE = 4; TIER = 'basic'; setDifficulty(6)");
assert.strictEqual(run('GRID_SIZE'), 4, '6×6 must stay closed below 4 coins');
assert(getElement('story-box').innerHTML.includes('集滿 4 枚開啟，目前 1 枚'), 'locked 6×6 shows how many coins are needed');
run('renderGateLocks()');
assert.strictEqual(getElement('diff-6').dataset.locked, 'true', 'difficulty-row 6×6 button shows locked');
assert.strictEqual(getElement('post-endurance').dataset.locked, 'true', 'completion-menu 6×6 button shows locked');
run("GRID_SIZE = 4; choosePostMission('endurance')");
assert.strictEqual(run('GRID_SIZE'), 4, 'the completion-menu entrance is gated too');
assert(!/function setTier\([^)]*\) \{[^}]*enduranceLocked/.test(html), 'Unassisted (setTier) stays open, with no coin gate');
localStorage.setItem('jok_progress', JSON.stringify({ levels: { '1': { passed: { break: true, predict: true, race: true } }, '4': { coin: true } } }));
document.body = getElement('body');
run('setDifficulty(6)');
assert.strictEqual(run('GRID_SIZE'), 6, '6×6 opens at 4 coins');
run('renderGateLocks()');
assert.strictEqual(getElement('diff-6').dataset.locked, 'false', 'the lock mark goes away at 4 coins');
assert(html.includes('id="post-endurance"') && html.includes("choosePostMission('endurance')"), 'both 6×6 entrances keep their buttons');

console.log('LEVEL 4 INTERACTION TESTS PASSED — tap movement, completion choice dialog, Clarity Treasure, Resolution query, no D-pad');
