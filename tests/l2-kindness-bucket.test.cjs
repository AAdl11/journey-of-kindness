// L2 愛心桶測試（12/28 18:15 明覺交接板，明暺 18:00 定案：孩子自己捐，大人退場）
// 把頁面真正的資料（shopStudents、products）和計算（結帳後記剩幾點、donate()、bucketPlan()、
// bucketMaxEnough()、setGift() 用的 gifts）拿出來跑。
// 差額 = 想要的東西的價錢 − 結帳後自己剩的點數；桶裡的點數先補差額小的那一位，夠才補。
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
const fnSrc = ['function bucketTotal(gifts) {', 'function donate(yes) {', 'function bucketPlan(gifts) {', 'function bucketMaxEnough() {'].map(h => between(h, '\n}')).join('\n');
const leftSrc = between('const left = s.points - total;', "if (state.donateLeft) state.gifts[s.name] = { left: state.donateLeft, gave: false };");
check('找到資料、bucketTotal、donate、bucketPlan、bucketMaxEnough 和結帳後記點數的程式', dataSrc.length > 100 && fnSrc.split('function').length === 5 && leftSrc.includes('state.lowLeft[s.name] = valid ? Math.max(0, left) : s.points;'));

// 沙盒：頁面的函式原封不動，只把畫面和音效換成空函式
function game() {
  const ctx = { L2PropLogic, renderDonate() {}, playSound() {} };
  vm.createContext(ctx);
  vm.runInContext(dataSrc + '\nvar state = { bucket: 0, lowLeft: {}, gifts: {}, donated: false, donateLeft: 0, shopIndex: 0 };\n' + fnSrc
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
  return ctx;
}
const g0 = game();
const P = name => g0.products.findIndex(p => p.name.en === name);
const byName = n => g0.shopStudents.find(x => x.name === n);

// 1. 資料
check('點數不夠的同學是 Marcus 和 Mai', JSON.stringify(g0.shopStudents.filter(x => x.isLowPoints).map(x => x.name)) === '["Marcus","Mai"]');
check('Marcus 20 點，想要籃球 60 點', byName('Marcus').points === 20 && g0.products[byName('Marcus').wishItem].price === 60);
check('Mai 20 點，想要顏料組 35 點', byName('Mai').points === 20 && g0.products[byName('Mai').wishItem].price === 35);
check('捐點數的同學有四位', g0.shopStudents.filter(x => !x.isLowPoints).length === 4);

// 2. 沒有結帳紀錄：Mai 差 15、Marcus 差 40，桶 0 點，兩位都推不出，Mai 排第一
{
  const plan = g0.bucketPlan();
  check('預設：處理順序 Mai（15）再 Marcus（40）', plan.results.map(r => r.name + r.gap).join(',') === 'Mai15,Marcus40');
  check('預設：桶 0 點，兩位都推不出，各差 15 和 40', plan.bucket === 0 && plan.results.every(r => !r.check.entails) && plan.results[0].short === 15 && plan.results[1].short === 40);
}

// 3. 驗收 d：全部按「留著」→ 兩位都買不到，桶 0 點
{
  const g = game();
  g.buy('Aaliyah', [P('Crayons')], false);
  g.buy('Wei-Lin 偉琳', [P('Basketball')], false);
  g.buy('Marcus', [P('Pencil')], true);
  g.buy('Sofia', [P('Plush Toy')], false);
  g.buy('Mai', [P('Pencil')], true);
  g.buy('Tane', [P('Soccer Ball')], false);
  check('全部留著：桶 0 點，兩位都推不出', g.bucketPlan().bucket === 0 && !g.result().Mai && !g.result().Marcus);
  check('全部留著：四位捐點數的同學都記下來，可以「再選一次」', Object.keys(g.state.gifts).length === 4 && Object.values(g.state.gifts).every(x => !x.gave));
  // 驗收 e：再選一次，改成全部捐 → 結果跟著變
  for (const k of Object.keys(g.state.gifts)) g.state.gifts[k].gave = true;
  const r = g.result();
  check('再選一次改成全部捐：桶夠的那一位推得出', g.bucketPlan().bucket > 0 && (r.Mai || r.Marcus));
  check('全部捐的情況就是 bucketMaxEnough 算的', g.bucketMaxEnough() === (r.Mai && r.Marcus));
}

// 4. 一次完整的例子：Marcus 和 Mai 各買一支鉛筆（差額 45、20），有剩的都捐
{
  const g = game();
  g.buy('Aaliyah', [P('Crayons'), P('Notebook')], true);    // 38 - 35 = 3
  g.buy('Wei-Lin 偉琳', [P('Basketball')], true);           // 85 - 60 = 25
  g.buy('Marcus', [P('Pencil')], true);                     // 剩 15，不問捐
  g.buy('Sofia', [P('Plush Toy')], false);                  // 剩 12，選擇留著
  g.buy('Mai', [P('Pencil')], true);                        // 剩 15，不問捐
  g.buy('Tane', [P('Soccer Ball'), P('Paint Set')], true);         // 95 - 75 = 20
  const plan = g.bucketPlan();
  check('例子：Marcus、Mai 結帳後各剩 15 點', g.state.lowLeft.Marcus === 15 && g.state.lowLeft.Mai === 15);
  check('例子：點數不夠的同學不會被問要不要捐', plan.bucket === 3 + 25 + 20 && !g.state.gifts.Marcus && !g.state.gifts.Mai);
  check('例子：Mai 差 20 先補，剩 28 不夠 Marcus 的 45，還差 17', plan.results[0].name === 'Mai' && plan.results[0].B && plan.results[1].name === 'Marcus' && !plan.results[1].B && plan.results[1].short === 17);
  check('例子：Sofia 改成捐，12 點還是不夠（還差 5），bucketMaxEnough 是假的', (() => { g.state.gifts.Sofia.gave = true; return !g.result().Marcus && g.bucketPlan().results[1].short === 5 && !g.bucketMaxEnough(); })());
}
{
  // 捐得夠多：兩位都推得出
  const g = game();
  g.buy('Aaliyah', [P('Pencil')], true);                    // 33
  g.buy('Wei-Lin 偉琳', [P('Pencil')], true);               // 80
  g.buy('Marcus', [P('Chocolate')], true);
  g.buy('Mai', [P('Chocolate')], true);
  const r = g.result();
  check('捐 113 點：兩位都推得出', g.bucketPlan().bucket === 113 && r.Mai && r.Marcus);
}
{
  // 超過點數的購物車（頁面擋住了，這裡直接呼叫）：沒有買成，點數還在，不捐
  const g = game();
  g.buy('Marcus', [P('Soccer Ball')], true);
  g.buy('Sofia', [P('Basketball')], true);
  check('超過點數：沒買成，點數還是 20，差額 40', g.state.lowLeft.Marcus === 20 && g.bucketPlan().results.find(r => r.name === 'Marcus').gap === 40);
  check('超過點數的同學不能捐', g.bucketPlan().bucket === 0 && !g.state.gifts.Sofia);
}
// 5. 結局照實算
check('結局只把推得出的人數從難過移到開心', html.includes('const got = bucketPlan().results.filter(x => x.check.entails).length;') && html.includes('state.sadCount = Math.max(0, state.sadCount - got);') && html.includes('state.happyCount += got;'));
check('購物車空的時候不能結帳', html.includes("document.getElementById('checkout-btn').disabled = state.cart.length === 0;"));

console.log(`l2-kindness-bucket: ${pass} pass, ${fail} fail`);
process.exit(fail ? 1 : 0);
