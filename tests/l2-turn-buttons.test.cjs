// 12/29 庚段（交接板 23:05，順序照明暺 23:10 定案）：第二關每一輪都要有可以按、能往下走的按鈕。
// 把頁面真正的程式（整段主程式）放進沙盒，用一個很小的假 DOM 跑；只照畫面上畫出來的按鈕走：
// 學生卡下面那一塊（low-box）、商品、結帳、結帳前那一題、結果卡、捐或留著、最後的愛心桶結果頁。
// 驗收 a 的五條路都要從頭走到靜心之門；任何一步都不能出現沒有按鈕可按的畫面。
const fs = require('fs');
const path = require('path');
const vm = require('vm');
const L2PropLogic = require('../assets/js/l2-prop-logic.js');
const html = fs.readFileSync(path.join(__dirname, '..', 'level2', 'index.html'), 'utf8');
let pass = 0, fail = 0;
function check(name, ok) { if (ok) pass++; else { fail++; console.log('FAIL', name); } }

const main = [...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].map(m => m[1]).find(s => s.includes('const shopStudents = ['));
check('找到第二關的主程式', !!main);

function game(lang) {
  const els = {};
  const el = id => (els[id] = els[id] || {
    id, style: {}, textContent: '', innerHTML: '', className: '', disabled: false, dataset: {},
    classList: { toggle() {}, add() {}, remove() {}, contains() { return false; } },
    getBoundingClientRect() { return { top: 10 }; }, scrollIntoView() {}, querySelectorAll() { return []; },
    setAttribute() {}, getAttribute() { return null; }, pause() {}, play() { return Promise.resolve(); }
  });
  const ctx = {
    L2PropLogic, console: { log() {} }, setTimeout: () => 0, clearTimeout() {}, Promise,
    localStorage: { getItem() { return null; }, setItem() {} },
    document: {
      getElementById: el, querySelector: sel => el('q:' + sel), querySelectorAll: () => [],
      addEventListener() {}, body: el('body')
    }
  };
  ctx.window = ctx; ctx.scrollTo = () => {};
  vm.createContext(ctx);
  vm.runInContext(main + '\nglobalThis.G = { get state() { return state; }, shopStudents, products, get lang() { return currentLang; } };', ctx);
  ctx.el = el;
  if (lang && lang !== 'zh') { vm.runInContext(`currentLang = ${JSON.stringify(lang)};`, ctx); }
  // 跳過頒獎典禮，直接進商店（典禮只會加分，不影響這一段）
  vm.runInContext("state.phase = 'shop'; state.shopIndex = 0; state.pos = 0; loadShopStudent(0); renderProducts();", ctx);
  return ctx;
}

const shown = (g, id) => g.el(id).style.display !== 'none' && g.el(id).style.display !== undefined && (g.el(id).style.display === '' || g.el(id).style.display === 'flex');
// 一塊 HTML 裡畫出來的按鈕：{ call, disabled, label }
function buttons(markup) {
  return [...String(markup).matchAll(/<button\b([^>]*)>([\s\S]*?)<\/button>/g)].map(m => ({
    call: (m[1].match(/onclick="([^"]+)"/) || [])[1] || '',
    disabled: /\sdisabled(\s|$|>)/.test(m[1] + ' ') || /\sdisabled\b/.test(m[1]),
    label: m[2].replace(/<[^>]+>/g, '').trim()
  }));
}
// 現在畫面上可以按、能往下走的按鈕
function actions(g) {
  const G = g.G, out = [];
  if (shown(g, 'bucket-overlay')) return buttons(g.el('bucket-body').innerHTML).filter(b => !b.disabled).map(b => b.call);
  if (shown(g, 'entail-overlay')) return g.el('entail-next').style.display === 'none' ? ['guessEntail(true)', 'guessEntail(false)'] : ['finishCheckout()'];
  if (shown(g, 'result-overlay')) {
    const d = shown(g, 'donate-box') ? buttons(g.el('donate-box').innerHTML).map(b => b.call) : [];
    return d.length ? d : ['nextStudent()'];
  }
  if (G.state.phase !== 'shop') return [];
  if (shown(g, 'low-box')) for (const b of buttons(g.el('low-box').innerHTML)) if (!b.disabled && b.call !== 'lowGoShop()') out.push(b.call);
  // 商品區：自己的點數買得起的東西（點了以後結帳鈕要能按）
  const s = G.shopStudents[G.state.shopIndex];
  const coinLock = shown(g, 'low-box') && buttons(g.el('low-box').innerHTML).some(b => b.call.startsWith('lowGuess'));
  if (!coinLock && G.products.some(p => p.price <= s.points)) out.push('shop');
  return out;
}
const run = (g, code) => vm.runInContext(code, g);

// 照劇本走：script 是一串動作；每一步先確認畫面上有按鈕可按，再確認要按的那一顆真的在畫面上
function walk(name, script, lang) {
  const g = game(lang);
  const G = g.G;
  let stuck = false, steps = 0;
  const lowTurns = [];
  const step = want => {
    const acts = actions(g);
    if (!acts.length) { stuck = true; console.log('  沒有按鈕可按：', name, '第', steps, '步'); return false; }
    // 輪到點數不夠的同學：記下這一輪的畫面
    if (G.state.phase === 'shop' && !shown(g, 'result-overlay') && !shown(g, 'entail-overlay') && shown(g, 'low-box')) lowTurns.push({ who: G.shopStudents[G.state.shopIndex].name, html: g.el('low-box').innerHTML, acts });
    const hit = acts.find(a => a === want || a.startsWith(want));
    if (!hit) { stuck = true; console.log('  找不到按鈕', want, '畫面上只有', acts.join(' | '), '（', name, '）'); return false; }
    steps++;
    if (hit !== 'shop') run(g, hit);
    return true;
  };
  const buy = (items, give) => {
    if (!step('shop')) return;
    for (const it of items) run(g, `addToCart(${G.products.findIndex(p => p.name.en === it)})`);
    if (g.el('checkout-btn').disabled) { stuck = true; console.log('  結帳鈕不能按', name); return; }
    run(g, 'checkout()');
    step('guessEntail(true)'); step('finishCheckout()');
    if (shown(g, 'donate-box') && buttons(g.el('donate-box').innerHTML).length) step(`donate(${give})`);
    step('nextStudent()');
  };
  for (const a of script) {
    if (stuck) break;
    if (Array.isArray(a)) buy(a[0], a[1]);
    else if (a === 'next') step('nextStudent()');
    else step(a);
  }
  return { g, G, stuck, lowTurns, done: !stuck && G.state.phase !== 'shop' && !shown(g, 'bucket-overlay') };
}

// 每一條路都從頭走到「看結局」，中間每一輪都有按鈕
const ROUTES = {
  // 全部留著：Marcus、Mai 第一次都選等；回來時桶裡 0 點，補不了，選「這一次先不買」
  keepAll: [
    [['Crayons', 'Notebook'], false], [['Basketball'], false],
    'lowWait()',
    [['Plush Toy'], false],
    'lowWait()',
    [['Soccer Ball'], false],
    'lowGuess(false)', 'lowSkip()', 'next',
    'lowSkip()', 'next',
    'finishBucket()'
  ],
  // 全部捐：Marcus 第一次桶裡 28 點不夠，先等；Mai 第一次桶裡 40 點，補 15；Marcus 回來時桶裡 80 點，補 40
  giveAll: [
    [['Crayons', 'Notebook'], true], [['Basketball'], true],
    'lowGuess(false)', 'lowWait()',
    [['Plush Toy'], true],
    'lowUseBucket()', 'next',
    [['Soccer Ball'], true],
    'lowUseBucket()', 'next',
    'finishBucket()'
  ],
  // 只夠補一位，補 Marcus：桶裡一共 40 點，兩位都先等，回來時把 40 點補給 Marcus，Mai 補不了
  oneMarcus: [
    [['Crayons', 'Notebook'], true], [['Basketball'], true],
    'lowGuess(false)', 'lowWait()',
    [['Plush Toy'], true],
    'lowWait()',
    [['Basketball', 'Paint Set'], true],
    'lowUseBucket()', 'next',
    'lowSkip()', 'next',
    'finishBucket()'
  ],
  // 只夠補一位，補 Mai：同樣的捐法，Mai 第一次輪到就補 15，Marcus 回來時桶裡 25 點不夠
  oneMai: [
    [['Crayons', 'Notebook'], true], [['Basketball'], true],
    'lowGuess(false)', 'lowWait()',
    [['Plush Toy'], true],
    'lowUseBucket()', 'next',
    [['Basketball', 'Paint Set'], true],
    'lowSkip()', 'next',
    'finishBucket()'
  ],
  // 兩位第一次都選等，回來時桶裡夠，兩位都買到
  bothWaitBoth: [
    [['Pencil'], true], [['Pencil'], true],
    'lowWait()',
    [['Plush Toy'], true],
    'lowWait()',
    [['Soccer Ball'], true],
    'lowGuess(true)', 'lowUseBucket()', 'next',
    'lowUseBucket()', 'next',
    'finishBucket()'
  ]
};

for (const lang of ['zh', 'en', 'es']) {
  for (const [name, script] of Object.entries(ROUTES)) {
    const r = walk(name, script, lang);
    check(`${lang} ${name}：從頭走到結局，沒有卡住`, r.done);
    check(`${lang} ${name}：每一輪點數不夠的同學都有至少一顆可以往下走的按鈕`, r.lowTurns.length > 0 && r.lowTurns.every(t => t.acts.length > 0));
    if (lang !== 'zh') continue;
    const S = r.G.state;
    if (name === 'keepAll') check('全部留著：兩位都沒買到，桶 0 點，滿意 4／沒買到 2', !S.helped.Marcus && !S.helped.Mai && S.happyCount === 4 && S.sadCount === 2);
    if (name === 'giveAll') check('全部捐：兩位都買到（Mai 15、Marcus 40），滿意 6', S.helped.Mai === 15 && S.helped.Marcus === 40 && S.happyCount === 6 && S.sadCount === 0);
    if (name === 'oneMarcus') check('補 Marcus：Marcus 買到，Mai 沒買到', S.helped.Marcus === 40 && !S.helped.Mai && S.happyCount === 5 && S.sadCount === 1);
    if (name === 'oneMai') check('補 Mai：Mai 買到，Marcus 沒買到', S.helped.Mai === 15 && !S.helped.Marcus && S.happyCount === 5 && S.sadCount === 1);
    if (name === 'bothWaitBoth') check('兩位都先等：回來時兩位都買到，順序照原本 Marcus 再 Mai', S.helped.Marcus === 40 && S.helped.Mai === 15 && JSON.stringify(S.order.slice(6)) === '[2,4]');
  }
}

// 驗收 b：補一位之後桶裡的數字當場變少，另一位看到的是扣掉之後的數字
{
  const r = walk('giveAll', ROUTES.giveAll, 'zh');
  const marcusBack = r.lowTurns.filter(t => t.who === 'Marcus').pop();
  check('全部捐：Mai 補 15 之後，Marcus 回來看到桶裡 95 − 15 = 80 點', marcusBack && marcusBack.html.includes('🪣 愛心桶現在有 80 點。'));
  const maiFirst = r.lowTurns.find(t => t.who === 'Mai');
  check('Mai 第一次輪到：顏料組 35 點、Mai 有 20 點、還差 15 點，桶裡 40 點，也列出 Marcus 還差 40 點', maiFirst && maiFirst.html.includes('顏料組 35 點。Mai 有 20 點，還差 15 點。') && maiFirst.html.includes('🪣 愛心桶現在有 40 點。') && maiFirst.html.includes('Marcus 還差 40 點。'));
  const marcusFirst = r.lowTurns.find(t => t.who === 'Marcus');
  check('Marcus 第一次輪到：還沒有人選等，金幣題在三個按鈕之前問，只能先回答或選等', marcusFirst && marcusFirst.html.includes('先猜：KB 推得出 Marcus 可以結帳嗎？') && !marcusFirst.acts.includes('lowUseBucket()') && marcusFirst.acts.includes('lowWait()'));
  check('Marcus 回來那一輪只剩一位沒決定，不再列另一位', marcusBack && !marcusBack.html.includes('Mai 還差'));
}
{
  // 桶裡不夠：a 是灰的，下面寫還差幾點
  const r = walk('oneMai', ROUTES.oneMai, 'zh');
  const back = r.lowTurns.filter(t => t.who === 'Marcus').pop();
  check('補 Mai 之後 Marcus 回來：「用愛心桶補 40 點，買籃球」是灰的，下面寫「愛心桶還差 15 點。」', back && /<button[^>]*onclick="lowUseBucket\(\)"[^>]*disabled>用愛心桶補 40 點，買籃球<\/button>/.test(back.html) && back.html.includes('愛心桶還差 15 點。'));
  check('回來那一輪第三顆按鈕改成「這一次先不買」', back && back.html.includes('這一次先不買') && !back.html.includes('先把點數留著'));
}
{
  // 金幣題移到第一位選了等的同學回來的那一輪
  const r = walk('bothWaitBoth', ROUTES.bothWaitBoth, 'zh');
  const mF = r.lowTurns.find(t => t.who === 'Marcus');
  const maiF = r.lowTurns.find(t => t.who === 'Mai');
  const mB = r.lowTurns.filter(t => t.who === 'Marcus')[1];
  check('Marcus 第一次就選等：Mai 第一次輪到時不問金幣題，三個按鈕都在', maiF && !maiF.html.includes('先猜') && maiF.html.includes('lowUseBucket()') && maiF.html.includes('lowGoShop()') && maiF.html.includes('lowWait()'));
  check('Marcus 回來那一輪先問金幣題，三個按鈕還沒出現', mB && mB.html.includes('先猜：KB 推得出 Marcus 可以結帳嗎？') && mB.acts.join() === 'lowGuess(true),lowGuess(false)');
  check('金幣題的正解由模型檢查算：桶 113 點夠補 40，推得出', r.G.state.bucketAnswer === true && r.G.state.bucketGuess === true);
  check('Marcus 第一次那一輪：金幣題在，只能回答或選等', mF && mF.html.includes('先猜') && mF.acts.includes('lowWait()'));
}
{
  // 庚一 3c：選等的時候點數一點都不動；計數等那一輪結束才算
  const g = game('zh');
  for (const s of [['Crayons'], ['Pencil']]) { run(g, `addToCart(${g.G.products.findIndex(p => p.name.en === s[0])})`); run(g, 'checkout(); guessEntail(true); finishCheckout(); nextStudent();'); }
  run(g, 'lowWait()');
  check('選等：Marcus 點數沒動，滿意／沒買到都還沒算', g.G.state.lowLeft.Marcus === undefined && g.G.state.sadCount === 0 && g.G.state.happyCount === 2 && g.G.state.shopIndex === 3);
}
{
  // 驗收 c：模型檢查的結果
  const a = L2PropLogic.evaluate({ H: true, W: true });
  const b = L2PropLogic.bucketCheck(true);
  const c = L2PropLogic.bucketCheck(false);
  check('H、W ⊨ C', a.entails);
  check('H、¬W、B ⊨ C，用 R2、R3', b.entails && b.used.map(u => u.id).join() === 'R2,R3');
  check('H、¬W、¬B ⊭ C', !c.entails);
  const r = walk('giveAll', ROUTES.giveAll.slice(0, 6), 'zh');
  const rc = r.g.el('result-check').innerHTML;
  check('按了「用愛心桶補」當場顯示這一位的模型檢查（B 是真的、KB、真值表、用了 R2 和 R3、規則一個字都沒改）', rc.includes('所以 B 是真的') && rc.includes('KB = {') && rc.includes('<table') && rc.includes('先用 B ⇒ P 推出 P，再用 H ∧ P ⇒ C 推出 C') && rc.includes('規則一個字都沒改。'));
}
{
  // 最後結果頁：沒按 a 的那一位照實推不出；再選一次以後還能按 a
  const g = walk('keepAll', ROUTES.keepAll.slice(0, -1), 'zh').g;
  const body = g.el('bucket-body').innerHTML;
  check('全部留著的結果頁：兩位都推不出，有「再選一次」', body.includes('Marcus 這一次買不到想要的東西。') && body.includes('Mai 這一次買不到想要的東西。') && body.includes('bucketAgain()'));
  run(g, 'bucketAgain()');
  check('再選一次只列還留著點數的同學（四位）', buttons(g.el('bucket-body').innerHTML).filter(b => b.call.startsWith('setGift')).length === 8);
  run(g, "setGift('Wei-Lin 偉琳', true); bucketRecheck();");
  const after = g.el('bucket-body').innerHTML;
  check('Wei-Lin 改成捐 25 點：Mai 推得出，畫面給「用愛心桶補 15 點，買顏料組」', after.includes("finalUseBucket('Mai')") && after.includes('用愛心桶補 15 點，買顏料組'));
  run(g, "finalUseBucket('Mai')");
  check('結果頁補 Mai：當場顯示模型檢查，Mai 改算滿意', g.el('bucket-body').innerHTML.includes('規則一個字都沒改。') && g.G.state.happyCount === 5 && g.G.state.sadCount === 1);
}
check('畫面不再用 allocate 決定順序（函式還在模組裡）', !html.includes('L2PropLogic.allocate(') && typeof L2PropLogic.allocate === 'function');

console.log(`l2-turn-buttons: ${pass} pass, ${fail} fail`);
process.exit(fail ? 1 : 0);
