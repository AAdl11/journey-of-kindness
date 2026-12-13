// L2 愛心桶點數測試：把頁面真正的資料（shopStudents、products）和計算（結帳後記剩幾點、
// donate()、bucketPlan()）拿出來跑，算出 Marcus 和 Mai 的差額。
// 差額 = 想要的東西的價格 - 結帳後還剩的點數（level2/index.html 的 bucketPlan）。
// 所以差額跟兩人在店裡先買了什麼有關：
//   沒有結帳紀錄時（預設值）：Marcus 60 - 20 = 40，Mai 35 - 20 = 15，加起來 55。
//   實際玩的時候購物車不能是空的，兩人各至少花 3 點，加起來介於 61 和 95 之間；
//   要剛好 65，兩人合計要先花 10 點（例如各買一支 5 點的鉛筆：45 + 20）。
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
const bucketPlanSrc = between('function bucketPlan() {', '\n}');
const donateSrc = between('function donate(yes) {', '\n}');
const leftSrc = between('const left = s.points - total;', 'state.donateLeft = (valid && !s.isLowPoints && left > 0) ? left : 0;');
check('找到 shopStudents、products、bucketPlan、donate 和結帳後記點數的程式', dataSrc.length > 100 && bucketPlanSrc && donateSrc && leftSrc.includes('state.lowLeft[s.name] = Math.max(0, left);'));

// 沙盒：頁面的函式原封不動，只把畫面和音效換成空函式
function game() {
  const ctx = { L2PropLogic, renderDonate() {}, playSound() {} };
  vm.createContext(ctx);
  vm.runInContext(dataSrc + '\nvar state = { bucket: 0, lowLeft: {}, donated: false, donateLeft: 0 };\n' + bucketPlanSrc + '\n' + donateSrc
    + '\nfunction checkoutPoints(s, total, valid) {\n' + leftSrc + '\n}\nglobalThis.shopStudents = shopStudents; globalThis.products = products;', ctx);
  // 照頁面的順序幫一位學生結帳：cart 是 products 的索引，give 表示要不要捐剩下的點數
  ctx.buy = (name, cart, give) => {
    const s = ctx.shopStudents.find(x => x.name === name);
    const total = cart.reduce((a, i) => a + ctx.products[i].price, 0);
    const valid = L2PropLogic.check(total, s.points).entails;   // 頁面的 showCheckoutResult 也這樣算 valid
    ctx.checkoutPoints(s, total, valid);
    if (ctx.state.donateLeft) ctx.donate(give);
  };
  return ctx;
}
const g0 = game();
const P = name => g0.products.findIndex(p => p.name.en === name);
const byName = n => g0.shopStudents.find(x => x.name === n);

// 1. 資料：點數不夠的剛好是 Marcus 和 Mai
const lows = g0.shopStudents.filter(x => x.isLowPoints).map(x => x.name);
check('點數不夠的同學是 Marcus 和 Mai', JSON.stringify(lows) === '["Marcus","Mai"]');
check('Marcus 20 點，想要籃球 60 點', byName('Marcus').points === 20 && g0.products[byName('Marcus').wishItem].name.en === 'Basketball' && g0.products[byName('Marcus').wishItem].price === 60);
check('Mai 20 點，想要顏料組 35 點', byName('Mai').points === 20 && g0.products[byName('Mai').wishItem].name.en === 'Paint Set' && g0.products[byName('Mai').wishItem].price === 35);

// 2. 沒有結帳紀錄（bucketPlan 的預設值：left = 原本的點數）
{
  const plan = g0.bucketPlan();
  const gap = n => plan.lows.find(x => x.s.name === n).gap;
  check('預設：Marcus 差額 40（60 - 20）', gap('Marcus') === 40);
  check('預設：Mai 差額 15（35 - 20）', gap('Mai') === 15);
  check('預設：兩人差額加起來 55（不是 65）', plan.gap === 55);
  check('預設：桶裡 0 點，班級基金補 55', plan.fromBucket === 0 && plan.fromFund === 55);
}

// 3. 實際玩：購物車不能空、也放不下超過點數的東西，所以每人先花 3 到 20 點
check('購物車空的時候不能結帳', html.includes("document.getElementById('checkout-btn').disabled = state.cart.length === 0;"));
check('加購物車時超過剩餘點數的東西放不進去', html.includes('} else if (products[idx].price <= remaining) {'));
const reachable = new Set([0]);
for (const p of g0.products) for (const v of [...reachable]) if (v + p.price <= 20) reachable.add(v + p.price);
reachable.delete(0);
const spends = [...reachable].sort((a, b) => a - b);
check('20 點能湊出的花費是 3 到 20 的每一個整數', JSON.stringify(spends) === JSON.stringify(Array.from({ length: 18 }, (_, i) => i + 3)));
{
  // 每一種「Marcus 花 a 點、Mai 花 b 點」都跑一次頁面的計算
  let formulaOk = 0, n = 0, min = Infinity, max = -Infinity;
  const hits65 = [];
  for (const a of spends) for (const b of spends) {
    const g = game();
    const ctxM = g.shopStudents.find(x => x.name === 'Marcus'), ctxMai = g.shopStudents.find(x => x.name === 'Mai');
    g.checkoutPoints(ctxM, a, true); g.checkoutPoints(ctxMai, b, true);
    const plan = g.bucketPlan();
    const gm = plan.lows[0].gap, gi = plan.lows[1].gap;
    n++;
    if (gm === 40 + a && gi === 15 + b && plan.gap === 55 + a + b) formulaOk++;
    min = Math.min(min, plan.gap); max = Math.max(max, plan.gap);
    if (plan.gap === 65) hits65.push([a, b]);
  }
  check(`Marcus 差額 = 40 + 他先花的點數，Mai 差額 = 15 + 她先花的點數（${n} 種組合）`, formulaOk === n);
  check('實際玩時兩人差額加起來最少 61、最多 95', min === 61 && max === 95);
  check('加起來剛好 65 只有在兩人合計先花 10 點時', hits65.length > 0 && hits65.every(([a, b]) => a + b === 10));
}

// 4. 一次完整的例子：六位依序結帳，有剩點數的都捐，Marcus 和 Mai 各買一支鉛筆
{
  const g = game();
  g.buy('Aaliyah', [P('Crayons'), P('Notebook')], true);    // 38 - 35 = 3
  g.buy('Wei-Lin 偉琳', [P('Basketball')], true);           // 85 - 60 = 25
  g.buy('Marcus', [P('Pencil')], true);                     // 剩 15，不問捐
  g.buy('Sofia', [P('Plush Toy')], false);                  // 剩 12，選擇留著
  g.buy('Mai', [P('Pencil')], true);                        // 剩 15，不問捐
  g.buy('Tane', [P('Ball'), P('Paint Set')], true);         // 95 - 75 = 20
  const plan = g.bucketPlan();
  check('例子：Marcus、Mai 結帳後各剩 15 點', g.state.lowLeft.Marcus === 15 && g.state.lowLeft.Mai === 15);
  check('例子：點數不夠的同學不會被問要不要捐', g.state.bucket === 3 + 25 + 20);
  check('例子：Marcus 差額 45、Mai 差額 20、加起來 65', plan.lows[0].gap === 45 && plan.lows[1].gap === 20 && plan.gap === 65);
  check('例子：桶裡 48 點全撥出，班級基金補 17', plan.fromBucket === 48 && plan.fromFund === 17 && plan.fromBucket + plan.fromFund === plan.gap);
}
{
  // 捐的比差額多：桶只撥差額那麼多，班級基金不用補
  const g = game();
  g.buy('Aaliyah', [P('Pencil')], true);                    // 33
  g.buy('Wei-Lin 偉琳', [P('Pencil')], true);               // 80
  g.buy('Marcus', [P('Chocolate')], true);
  g.buy('Mai', [P('Chocolate')], true);
  const plan = g.bucketPlan();
  check('捐 113 點、差額 61：桶撥 61，班級基金補 0', g.state.bucket === 113 && plan.gap === 61 && plan.fromBucket === 61 && plan.fromFund === 0);
}
{
  // 超過點數的購物車（頁面擋住了，這裡直接呼叫）：剩餘點數記成 0，不會變負的，也不捐
  const g = game();
  g.buy('Marcus', [P('Ball')], true);
  g.buy('Sofia', [P('Basketball')], true);
  check('超過點數：剩餘記 0，差額是全價 60', g.state.lowLeft.Marcus === 0 && g.bucketPlan().lows[0].gap === 60);
  check('超過點數的同學不能捐', g.state.bucket === 0);
}
// 5. 結局：Marcus 和 Mai 從失望改算開心
check('結局把點數不夠的人數從難過移到開心', html.includes('const lows = shopStudents.filter(x => x.isLowPoints).length;') && html.includes('state.sadCount = Math.max(0, state.sadCount - lows);') && html.includes('state.happyCount += lows;'));

console.log(`l2-kindness-bucket: ${pass} pass, ${fail} fail`);
process.exit(fail ? 1 : 0);
