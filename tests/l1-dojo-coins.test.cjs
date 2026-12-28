// L1 道場金幣補充測試（不重複 l1-dojo-core.test.cjs）：
// 金幣只由 passed 旗標算出（竄改金幣數或旗標開不了卡）、第 i 張卡要 i 枚金幣、
// 重玩或重新載入後不會再給金幣，以及「調權重要連過 2 張圖」這條規則（在 assets/js/l1-dojo.js 的 tuneCommit）。
'use strict';
const fs = require('fs');
const path = require('path');
const vm = require('vm');
const C = require('../assets/js/l1-dojo-core.js');
const src = fs.readFileSync(path.join(__dirname, '..', 'assets', 'js', 'l1-dojo.js'), 'utf8');
let pass = 0, fail = 0;
function check(name, ok) { if (ok) pass++; else { fail++; console.log('FAIL', name); } }
const MODES = ['break', 'predict', 'race', 'tune'];
const memStorage = raw => ({ raw, getItem() { return this.raw; }, setItem(_, v) { this.raw = v; } });

// 1. 四關名稱和順序
check('四個試煉依序為 break, predict, race, tune', JSON.stringify(C.MODES) === JSON.stringify(MODES));

// 2. 第 i 張卡要 i 枚金幣：i-1 枚打不開，i 枚打得開
MODES.forEach((m, i) => {
  if (i > 0) check(`${m}（第 ${i + 1} 張）${i - 1} 枚金幣打不開`, !C.unlocked({ coins: i - 1 }, m));
  check(`${m}（第 ${i + 1} 張）${i} 枚金幣打得開`, C.unlocked({ coins: i }, m));
});
check('不存在的試煉不會解鎖', !C.unlocked({ coins: 99 }, 'master'));
check('不存在的試煉不給金幣', C.award(C.normalize(null), 'master') === false);

// 3. 金幣由 passed 旗標重算：竄改金幣數開不了卡
{
  const s = C.normalize({ coins: 99, passed: { break: true } });
  check('只過 break、金幣寫 99：重算成 1', s.coins === 1);
  check('只過 break、金幣寫 99：predict 開、race 和 tune 不開', C.unlocked(s, 'predict') && !C.unlocked(s, 'race') && !C.unlocked(s, 'tune'));
  const t = C.normalize({ coins: 0, passed: { break: true, predict: true, race: true, tune: true }, master: true });
  check('四關都過、金幣寫 0：重算成 4，master 保留', t.coins === 4 && t.master === true);
  const u = C.normalize({ coins: 4, passed: { break: 'true', predict: 1, race: {}, tune: 'yes' } });
  check('旗標不是 true（字串、數字、物件）都不算過關', u.coins === 0 && MODES.every(m => u.passed[m] === false));
  check('旗標不是 true：只有第一張卡開著', MODES.map(m => C.unlocked(u, m)).join() === 'true,false,false,false');
  const v = C.normalize({ coins: 3, passed: { race: true } });
  check('只有 race 旗標：金幣 1，race 仍要 2 枚所以不開', v.coins === 1 && !C.unlocked(v, 'race'));
}
// 從儲存讀回來時也重算
{
  const st = memStorage(JSON.stringify({ levels: { '1': { coins: 4, master: true, passed: {} } } }));
  const s = C.load(st);
  check('儲存裡金幣寫 4、沒有旗標：載入後 0 枚、只開第一張、沒有 master', s.coins === 0 && s.master === false && MODES.map(m => C.unlocked(s, m)).join() === 'true,false,false,false');
  const st2 = memStorage(JSON.stringify({ levels: { '1': { coins: 0, passed: { break: true, predict: true } } } }));
  check('儲存裡金幣寫 0、過了兩關：載入後 2 枚', C.load(st2).coins === 2);
}

// 4. 每關第一次過給一枚，重玩、存檔再載入都不再給
{
  const st = memStorage('{}');
  let s = C.load(st);
  MODES.forEach((m, i) => {
    check(`${m} 第一次過：給金幣`, C.award(s, m) === true && s.coins === i + 1);
    C.save(st, s);
    s = C.load(st);
    check(`${m} 存檔載入後金幣仍是 ${i + 1}`, s.coins === i + 1 && s.passed[m] === true);
    check(`${m} 載入後重玩：不給金幣`, C.award(s, m) === false && s.coins === i + 1);
  });
  check('四關都過以後金幣是 4，不會超過', s.coins === 4);
}

// 5. tuneStreak 只接受 0 或 1（重新載入時連勝只保留「已過 1 張」）
check('tuneStreak 1 保留', C.normalize({ tuneStreak: 1 }).tuneStreak === 1);
for (const bad of [2, '1', true, -1, 1.5]) check(`tuneStreak ${JSON.stringify(bad)} 歸零`, C.normalize({ tuneStreak: bad }).tuneStreak === 0);

// 6. l1-dojo.js：每個試煉各用自己的名字領一次金幣；鎖住的卡進不去
for (const m of MODES) {
  const n = src.split("award('" + m + "'").length - 1;
  check(`l1-dojo.js 裡 award('${m}' 只出現一次`, n === 1);
}
check('enter() 先檢查 C.unlocked，鎖住就返回', /function enter\(m\)\{[\s\S]*?if\(!C\.unlocked\(state,m\)\)\{[\s\S]*?return;\}/.test(src));
check('enter() 每次進場重設 trialPassed', /function enter\(m\)\{[\s\S]*?trialPassed=false;/.test(src));

// 7. 調權重連過 2 張圖：把 l1-dojo.js 真正的 award() 和 tuneCommit() 拿出來，在沙盒裡跑
function grab(name) {
  const i = src.indexOf('function ' + name + '(');
  const j = src.indexOf('\n}\n', i);
  return i < 0 || j < 0 ? '' : src.slice(i, j + 2);
}
const awardSrc = grab('award'), commitSrc = grab('tuneCommit');
check('找到 award() 和 tuneCommit()', awardSrc.includes('C.award(state,m)') && commitSrc.includes('state.tuneStreak'));
function sandbox(state) {
  const el = () => ({ disabled: false, value: '1', innerHTML: '', scrollIntoView() {} });
  const els = {};
  const ctx = {
    C, state, runs: [], results: [], analyticsLog: [],
    $(id) { return els[id] || (els[id] = el()); },
    persist() { ctx.saved = JSON.parse(JSON.stringify(ctx.state)); },
    analytics(name) { ctx.analyticsLog.push(name); },
    button() { return ''; }, tag(k) { return k; },
    result(id, first, m) { ctx.results.push({ id, first, m }); },
    // 12/28: Tune's pass card has its own next step (Go to Level 2); it reports like result().
    tunePassCard(first) { ctx.results.push({ id: 'tunePass', first, m: 'tune' }); },
    tuneSkipBox() {}, showResult() {},
    tuneShow() { return ctx.runs.shift(); }
  };
  vm.createContext(ctx);
  vm.runInContext('var demoActive=false,tuneLocked=false,trialPassed=false,lastTune=null,tuneFailed=false;\n' + awardSrc + '\n' + commitSrc, ctx);
  ctx.play = run => { ctx.tuneLocked = false; ctx.runs.push(run); ctx.tuneCommit(); };
  return ctx;
}
const BASE = { explored: 100, cost: 10 };
const OK = { base: BASE, r: { path: [1], cost: 10, explored: 70 } };          // 70 <= floor(0.7*100)
const TOO_MANY = { base: BASE, r: { path: [1], cost: 10, explored: 71 } };    // 探索太多
const WRONG_COST = { base: BASE, r: { path: [1], cost: 12, explored: 40 } };  // 路線變貴
const readyForTune = () => C.normalize({ passed: { break: true, predict: true, race: true } });
{
  const x = sandbox(readyForTune());
  x.play(OK);
  check('連過：第 1 張過了，連勝 1，還沒給金幣', x.state.tuneStreak === 1 && x.state.coins === 3 && !x.state.passed.tune && x.results.length === 0);
  check('連過：連勝有存檔', x.saved.tuneStreak === 1);
  x.play(OK);
  check('連過：第 2 張過了，給第 4 枚金幣、master、連勝歸零', x.state.coins === 4 && x.state.passed.tune && x.state.master && x.state.tuneStreak === 0);
  check('連過：結果是 tunePass 且是第一次', x.results.length === 1 && x.results[0].id === 'tunePass' && x.results[0].first === true);
  check('連過：送出 l1_tune_pass 和 l1_coin', x.analyticsLog.join() === 'l1_tune_pass,l1_coin');
  x.play(OK);
  check('同一次進場領完以後再按：不再計算、不再給', x.state.coins === 4 && x.results.length === 1);
}
{
  const x = sandbox(readyForTune());
  x.play(OK); x.play(WRONG_COST); x.play(OK);
  check('過、錯（路線變貴）、過：沒有金幣，連勝 1', x.state.coins === 3 && !x.state.passed.tune && x.state.tuneStreak === 1);
  x.play(TOO_MANY);
  check('探索 71 > 70：算失敗，連勝歸零', x.state.tuneStreak === 0 && x.state.coins === 3);
  x.play(OK); x.play(OK);
  check('之後再連過 2 張：拿到金幣', x.state.coins === 4 && x.state.passed.tune);
}
{
  const x = sandbox(readyForTune());
  x.play({ base: BASE, r: { path: null, cost: null, explored: 30 } });
  check('沒走到終點：算失敗', x.state.tuneStreak === 0 && x.state.coins === 3);
}
{
  // 過了 1 張就重新載入：連勝 1 留著，新的一次進場再過 1 張就拿到
  const x = sandbox(readyForTune());
  x.play(OK);
  const st = memStorage('{}');
  C.save(st, x.saved);
  const y = sandbox(C.load(st));
  check('重新載入後連勝仍是 1', y.state.tuneStreak === 1);
  y.play(OK);
  check('重新載入後再過 1 張：拿到金幣（共 2 張連過）', y.state.coins === 4 && y.state.passed.tune);
}
{
  // 已經拿過 tune 金幣，再進來連過 2 張：結果是重玩，不給金幣
  const x = sandbox(C.normalize({ passed: { break: true, predict: true, race: true, tune: true }, master: true }));
  x.play(OK); x.play(OK);
  check('tune 已過再連過 2 張：金幣仍是 4', x.state.coins === 4);
  check('tune 已過再連過 2 張：結果標成不是第一次', x.results.length === 1 && x.results[0].first === false);
  check('tune 已過再連過 2 張：不送 l1_coin', !x.analyticsLog.includes('l1_coin'));
}

console.log(`l1-dojo-coins: ${pass} pass, ${fail} fail`);
process.exit(fail ? 1 : 0);
