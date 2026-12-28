// L2 命題邏輯測試（12/28 A4，明覺核對過）：六位學生和愛心桶共用一個多規則 KB
//   R1 A ⇒ T｜R2 T ∧ H ∧ (W ∨ F) ⇒ C｜R3 G ⇒ F；事實 A、H、W（或 ¬W），愛心桶再加 G
// 遊戲的 TT-ENTAILS 跟獨立寫的 128 列真值表比對；「用了哪幾條規則」由前向鏈結現場算。
const fs = require('fs');
const path = require('path');
const vm = require('vm');
const L = require('../assets/js/l2-prop-logic.js');
const html = fs.readFileSync(path.join(__dirname, '..', 'level2', 'index.html'), 'utf8');
let pass = 0, fail = 0;
function check(name, ok) { if (ok) pass++; else { fail++; console.log('FAIL', name); } }

// 獨立實作：七個符號用位元遮罩列 128 列，規則寫成子句
function independent(f) {
  let n = 0, cFalse = 0;
  for (let bits = 0; bits < 128; bits++) {
    const [a, t, h, w, fF, g, c] = [0, 1, 2, 3, 4, 5, 6].map(i => !!(bits & (1 << i)));
    const kb = (!a || t) && (!t || !h || !(w || fF) || c) && (!g || fF)
      && a === (f.A !== false) && h === f.H && w === f.W && (!f.G || g);
    if (kb) { n++; if (!c) cFalse++; }
  }
  return { n, cFalse, entails: n > 0 && cFalse === 0 };
}
check('七個符號、128 個模型', L.SYMBOLS.length === 7 && L.allModels(L.SYMBOLS).length === 128);
check('三條規則', L.RULES.map(r => r.text).join(' | ') === 'A ⇒ T | T ∧ H ∧ (W ∨ F) ⇒ C | G ⇒ F');
for (const H of [true, false]) for (const W of [true, false]) for (const G of [false, true]) {
  const f = { A: true, H, W, G };
  const r = L.evaluate(f), ind = independent(f);
  check(`H=${H} W=${W} G=${G}：模型數一致（${ind.n}）`, r.models.length === ind.n);
  check(`H=${H} W=${W} G=${G}：⊨ 結果一致`, r.entails === ind.entails);
  check(`H=${H} W=${W} G=${G}：KB ⊭ ¬C（規則是單向的）`, !L.ttEntails(L.kb(f), m => !m.C).entails);
}
// 明覺核對的三個數字：點數夠 3 列 C 全真；超過 4 列其中 1 列 C 為假；加 G 剩 1 列 C 為真
const ok = L.evaluate({ A: true, H: true, W: true });
const over = L.evaluate({ A: true, H: true, W: false });
const bucket = L.bucketCheck(true);
check('點數夠：3 個模型，KB ⊨ C', ok.models.length === 3 && ok.entails);
check('超過點數：4 個模型，1 個 C 為假，KB ⊭ C', over.models.length === 4 && over.models.filter(m => !m.C).length === 1 && !over.entails);
check('愛心桶加 G：1 個模型，KB ⊨ C', bucket.models.length === 1 && bucket.entails && bucket.models[0].F);
check('愛心桶加 G 之前就是超過點數那一種', JSON.stringify(L.bucketCheck(false).models) === JSON.stringify(over.models));
// 前向鏈結：用了哪幾條規則
check('點數夠：用 R1、R2 兩條', ok.used.map(u => u.id).join(',') === 'R1,R2');
check('超過點數：推不出 C，不列規則', over.used.length === 0 && !over.known.C && over.known.T);
check('愛心桶：用 R1、R3、R2 三條', bucket.used.map(u => u.id).join(',') === 'R1,R3,R2');
check('沒有全勤獎時推不出（檢查用，故事裡不會出現）', !L.evaluate({ A: false, H: true, W: true }).entails);

// 六位學生：照頁面上的資料，各自買願望清單時的推導
const src = html.match(/const products = \[[\s\S]*?\n\];/)[0] + '\n' + html.match(/const shopStudents = \[[\s\S]*?\n\];/)[0];
const g = {}; vm.runInNewContext(src.replace(/^const /gm, 'var ') + ';this.products=products;this.shopStudents=shopStudents;', g);
check('六位學生', g.shopStudents.length === 6);
for (const s of g.shopStudents) {
  // 在自己的點數以內買：A、H、W → 兩條規則推出 C
  const r = L.check(Math.min(s.points, 20), s.points);
  check(`${s.name}：點數以內 KB ⊨ C，用兩條規則`, r.entails && r.used.length === 2 && r.models.length === 3);
}
for (const name of ['Marcus', 'Mai']) {
  const s = g.shopStudents.find(x => x.name === name);
  const want = g.products[s.wishItem].price;
  check(`${name}：願望（${want} 點）超過自己的 ${s.points} 點，KB ⊭ C`, want > s.points && !L.check(want, s.points).entails);
}

// 結帳結果和原本的算術規則一致（遊戲行為不變）
let same = 0, n = 0;
for (let budget = 0; budget <= 120; budget += 5) for (let cart = 0; cart <= 140; cart += 1) {
  n++; if (L.check(cart, budget).entails === (cart > 0 && cart <= budget)) same++;
}
check(`結帳結果和原本規則一致（${n} 組）`, same === n);

// 頁面
check('頁面載入 l2-prop-logic.js', html.includes('<script src="../assets/js/l2-prop-logic.js"></script>'));
check('updateLogic 用 KB ⊨ C', html.includes('const check = L2PropLogic.check(total, budget);'));
check('checkout 用 KB ⊨ C', html.includes('const valid = L2PropLogic.check(total, s.points).entails;'));
check('有讓玩家判斷 KB ⊨ C 的按鈕', /guessEntail\(true\)/.test(html) && /guessEntail\(false\)/.test(html));
check('側欄不再用 ❌ 代表推不出', !/logic-result[^\n]*❌/.test(html) && !html.includes("valid ? '✓' : '❌'"));
check('側欄作答前不露答案', html.includes("const k = entailGuess === null ? 'wait'") && html.includes("wait: { zh: '結帳時再判斷'"));
check('規則句子由前向鏈結算出', html.includes('ruleChainText(r.used)') && html.includes('ruleChainText(b1.used)'));
// 12/28 15:39 明暺定案：第二關金幣改到愛心桶加 G 之前那一題
check('商店結帳那一題不再給金幣', !/function guessEntail[\s\S]*?\n\}/.exec(html)[0].includes('JokCoins.earn'));
check('愛心桶那一題正解現在是推不出（模型檢查現場算）', L.bucketCheck(false).entails === false && L.bucketCheck(true).entails === true);
check('愛心桶第一次答對才給第二關金幣，正解取自模型檢查', html.includes("if (v === L2PropLogic.bucketCheck(false).entails && typeof JokCoins !== 'undefined') JokCoins.earn(2, currentLang);") && html.includes('if (state.bucketGuess !== null) return;'));
check('愛心桶作答前不露表格和答案', /if \(state\.bucketGuess === null\) \{[\s\S]*?return;\n    \}\n[\s\S]*?html \+= modelTable\(b0\)/.test(html));
check('愛心桶那一題只在重新開始時清空（每次遊玩答一次）', (html.match(/state\.bucketGuess = null;/g) || []).length === 1 && /bucketGuess: null/.test(html));
check('愛心桶題目三語', ['先猜：現在的 KB 推得出', 'First, guess: can the KB as it stands show that', 'Primero, adivina: ¿la KB, tal como está, demuestra que'].every(t => html.includes(t)));
check('七欄表可以左右滑，不縮字', (html.match(/class="l2-model-grid" style="overflow-x:auto;max-width:100%;"/g) || []).length === 2);
check('符號 A、T 三語', ['A = Attendance：拿到全勤獎', 'T = TigerPaw：有 Tiger Paw 點數可以用'].every(t => html.includes(t)));
check('ELO 預測標籤三語', ['😊 Satisfied', '🙂 Okay', '😢 Over budget'].every(s => html.includes('data-en="' + s + '"')) && !/font-medium">😊 滿意<\/p>/.test(html));
console.log(`l2-prop-logic: ${pass} pass, ${fail} fail`);
process.exit(fail ? 1 : 0);
