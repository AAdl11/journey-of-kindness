// L2 愛心桶測試（12/28 18:15 明覺交接板，明暺 18:00 定案：孩子自己捐，大人退場）
// 12/29 庚段（交接板 23:05）：誰拿到愛心桶由玩家決定，不再自動「差額小的先補」。
// 把頁面真正的資料（shopStudents、products）和計算（結帳後記剩幾點、donate()、bucketLeft()、lowGap()、
// bucketPlan()、bucketMaxEnough()）拿出來跑。差額 = 想要的東西的價錢 − 自己現在的點數。
const fs = require('fs');
const path = require('path');
const vm = require('vm');
const L2PropLogic = require('../assets/js/l2-prop-logic.js');
const html = fs.readFileSync(path.join(__dirname, '..', 'level2', 'index.html'), 'utf8');
let pass = 0, fail = 0;
function check(name, ok) { if (ok) pass++; else { fail++; console.log('FAIL', name); } }

function between(start, end) {
  const i = html.indexOf(start);
  const j = html.indexOf(end, i);
  return i < 0 || j < 0 ? '' : html.slice(i, j + end.length);
}
const dataSrc = between('const shopStudents = [', '\n];') + '\n' + between('const products = [', '\n];');
const fnSrc = ['function bucketTotal(gifts) {', 'function donate(yes) {', 'function bucketLeft(gifts) {', 'function lowGap(s) {', 'function bucketPlan(gifts) {', 'function bucketMaxEnough() {'].map(h => between(h, '\n}')).join('\n');
const leftSrc = between('const left = s.points - total;', "if (state.donateLeft) state.gifts[s.name] = { left: state.donateLeft, gave: false };");
check('找到資料、bucketTotal、donate、bucketPlan、bucketMaxEnough 和結帳後記點數的程式', dataSrc.length > 100 && fnSrc.split('function').length === 7 && leftSrc.includes('state.lowLeft[s.name] = valid ? Math.max(0, left) : s.points;'));

// 沙盒：頁面的函式原封不動，只把畫面和音效換成空函式
function game() {
  const ctx = { L2PropLogic, renderDonate() {}, playSound() {} };
  vm.createContext(ctx);
  vm.runInContext(dataSrc + '\nvar state = { bucket: 0, lowLeft: {}, gifts: {}, helped: {}, donated: false, donateLeft: 0, shopIndex: 0 };\n' + fnSrc
    + '\nfunction checkoutPoints(s, total, valid) {\n' + leftSrc + '\n}\nglobalThis.shopStudents = shopStudents; globalThis.products = products;', ctx);
  // 照頁面的順序幫一位學生結帳：cart 是 products 的索引，give 表示要不要捐剩下的點數
  ctx.buy = (name, cart, give) => {
    const s = ctx.shopStudents.find(x => x.name === name);
    ctx.state.shopIndex = ctx.shopStudents.indexOf(s);
    const total = cart.reduce((a, i) => a + ctx.products[i].price, 0);
    const valid = L2PropLogic.check(total, s.points).entails;   // 頁面的 showCheckoutResult 也這樣算 valid
    ctx.checkoutPoints(s, total, valid);
    if (ctx.state.donateLeft) ctx.donate(give);
  };
  ctx.result = () => Object.fromEntries(ctx.bucketPlan().results.map(r => [r.name, r.check.entails]));
  ctx.help = name => { const s = ctx.shopStudents.find(x => x.name === name); ctx.state.helped[name] = ctx.lowGap(s); ctx.state.lowLeft[name] = 0; };
  ctx.byName = n => ctx.shopStudents.find(x => x.name === n);
  return ctx;
}
const g0 = game();
g0.byName = n => g0.shopStudents.find(x => x.name === n);
const P = name => g0.products.findIndex(p => p.name.en === name);
const byName = n => g0.shopStudents.find(x => x.name === n);

// 1. 資料
check('點數不夠的同學是 Marcus 和 Mai', JSON.stringify(g0.shopStudents.filter(x => x.isLowPoints).map(x => x.name)) === '["Marcus","Mai"]');
check('Marcus 20 點，想要籃球 60 點', byName('Marcus').points === 20 && g0.products[byName('Marcus').wishItem].price === 60);
check('Mai 20 點，想要顏料組 35 點', byName('Mai').points === 20 && g0.products[byName('Mai').wishItem].price === 35);
check('捐點數的同學有四位', g0.shopStudents.filter(x => !x.isLowPoints).length === 4);

// 2. 沒有結帳紀錄：Mai 差 15、Marcus 差 40，桶 0 點，兩位都推不出；順序照頁面上的同學順序（不再依差額排）
{
  const plan = g0.bucketPlan();
  check('預設：照同學順序 Marcus（40）、Mai（15）', plan.results.map(r => r.name + r.gap).join(',') === 'Marcus40,Mai15');
  check('預設：桶 0 點，兩位都推不出，各差 40 和 15', plan.bucket === 0 && plan.results.every(r => !r.check.entails) && plan.results[0].short === 40 && plan.results[1].short === 15);
}

// 3. 全部按「留著」→ 兩位都推不出，桶 0 點；改成全部捐 → 結果跟著變
{
  const g = game();
  g.buy('Aaliyah', [P('Crayons')], false);
  g.buy('Wei-Lin 偉琳', [P('Basketball')], false);
  g.buy('Sofia', [P('Plush Toy')], false);
  g.buy('Tane', [P('Soccer Ball')], false);
  check('全部留著：桶 0 點，兩位都推不出', g.bucketLeft() === 0 && !g.result().Mai && !g.result().Marcus);
  check('全部留著：四位捐點數的同學都記下來，可以「再選一次」', Object.keys(g.state.gifts).length === 4 && Object.values(g.state.gifts).every(x => !x.gave));
  for (const k of Object.keys(g.state.gifts)) g.state.gifts[k].gave = true;
  const r = g.result();
  check('改成全部捐（18 + 25 + 12 + 55 = 110）：兩位都推得出', g.bucketLeft() === 110 && r.Mai && r.Marcus && g.bucketMaxEnough());
}

// 4. 玩家決定先補誰：補了一位，桶裡就扣掉那一位的差額，另一位看扣掉之後的數字
{
  const g = game();
  g.buy('Aaliyah', [P('Crayons'), P('Notebook')], true);   // 3
  g.buy('Wei-Lin 偉琳', [P('Basketball')], true);          // 25
  g.buy('Sofia', [P('Plush Toy')], true);                  // 12
  check('桶裡 40 點：兩位各自看都推得出（40 ≥ 40、40 ≥ 15）', g.bucketLeft() === 40 && g.result().Marcus && g.result().Mai);
  g.help('Marcus');
  check('補 Marcus 40：桶裡剩 0，Mai 推不出，還差 15', g.bucketLeft() === 0 && !g.result().Mai && g.bucketPlan().results.find(r => r.name === 'Mai').short === 15);
  check('補過的那一位記為買到，差額照補的點數', g.bucketPlan().results.find(r => r.name === 'Marcus').helped === true && g.bucketPlan().results.find(r => r.name === 'Marcus').gap === 40);
  check('還留著點數的都捐了也不夠 Mai：bucketMaxEnough 是假的', !g.bucketMaxEnough());
}
{
  const g = game();
  g.buy('Aaliyah', [P('Crayons'), P('Notebook')], true);
  g.buy('Wei-Lin 偉琳', [P('Basketball')], true);
  g.buy('Sofia', [P('Plush Toy')], true);
  g.help('Mai');
  check('改補 Mai 15：桶裡剩 25，Marcus 推不出，還差 15', g.bucketLeft() === 25 && !g.result().Marcus && g.bucketPlan().results.find(r => r.name === 'Marcus').short === 15);
}
{
  // 用自己的點數買了別的：差額變大（Mai 從差 15 變成最多差 35）
  const g = game();
  g.buy('Mai', [P('Crayons')], true);
  check('Mai 用 20 點買了蠟筆：剩 0，差額從 15 變成 35，不會被問要不要捐', g.state.lowLeft.Mai === 0 && g.lowGap(g.byName('Mai')) === 35 && !g.state.gifts.Mai);
}
{
  // 超過點數的購物車（頁面擋住了，這裡直接呼叫）：沒有買成，點數還在，不捐
  const g = game();
  g.buy('Marcus', [P('Soccer Ball')], true);
  g.buy('Sofia', [P('Basketball')], true);
  check('超過點數：沒買成，點數還是 20，差額 40', g.state.lowLeft.Marcus === 20 && g.bucketPlan().results.find(r => r.name === 'Marcus').gap === 40);
  check('超過點數的同學不能捐', g.bucketLeft() === 0 && !g.state.gifts.Sofia);
}
// 5. 結局照實算：滿意／沒買到在那一輪結束時算；結果頁才補到的，當場從沒買到改成滿意
check('結果頁補到的那一位當場改算滿意，結局不再重算', html.includes('state.sadCount = Math.max(0, state.sadCount - 1);') && !html.includes('const got = bucketPlan()'));
check('購物車空的時候不能結帳；金幣題還沒答也不能結帳', html.includes("document.getElementById('checkout-btn').disabled = state.cart.length === 0 || (s && s.isLowPoints && coinShowNow(s));"));

console.log(`l2-kindness-bucket: ${pass} pass, ${fail} fail`);
process.exit(fail ? 1 : 0);
