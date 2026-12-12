// L2 命題邏輯測試：遊戲的 TT-ENTAILS 跟獨立寫的判斷比對，
// 並確認頁面的結帳規則改由 KB ⊨ C 決定。
const fs = require('fs');
const path = require('path');
const L = require('../assets/js/l2-prop-logic.js');
const html = fs.readFileSync(path.join(__dirname, '..', 'level2', 'index.html'), 'utf8');
let pass = 0, fail = 0;
function check(name, ok) { if (ok) pass++; else { fail++; console.log('FAIL', name); } }

// 獨立實作：用位元遮罩列出 8 個模型，規則寫成 (¬H ∨ ¬W ∨ C)
function independentEntails(H, W) {
  let kbModels = 0, cTrueInAll = true;
  for (let bits = 0; bits < 8; bits++) {
    const h = !!(bits & 4), w = !!(bits & 2), c = !!(bits & 1);
    const kbTrue = (!h || !w || c) && h === H && w === W;
    if (kbTrue) { kbModels++; if (!c) cTrueInAll = false; }
  }
  return { kbModels, entails: kbModels > 0 && cTrueInAll };
}
check('8 個模型', L.allModels(L.SYMBOLS).length === 8);
for (const H of [true, false]) for (const W of [true, false]) {
  const r = L.ttEntails(L.kb({ H, W }), m => m.C);
  const ind = independentEntails(H, W);
  check(`H=${H} W=${W}：⊨ 結果一致`, r.entails === ind.entails);
  check(`H=${H} W=${W}：KB 模型數一致`, r.models.length === ind.kbModels);
  // 規則是單向的：KB 從來推不出 ¬C
  check(`H=${H} W=${W}：KB ⊭ ¬C`, !L.ttEntails(L.kb({ H, W }), m => !m.C).entails);
}
// 跟原本的算術判斷一致（遊戲行為不變）
let same = 0, n = 0;
for (let budget = 0; budget <= 120; budget += 5) for (let cart = 0; cart <= 140; cart += 1) {
  n++; if (L.check(cart, budget).entails === (cart > 0 && cart <= budget)) same++;
}
check(`結帳結果和原本規則一致（${n} 組）`, same === n);
// 頁面
check('頁面載入 l2-prop-logic.js', html.includes('<script src="../assets/js/l2-prop-logic.js"></script>'));
check('updateLogic 用 KB ⊨ C', html.includes('const check = L2PropLogic.check(total, budget);'));
check('checkout 用 KB ⊨ C', html.includes('const valid = L2PropLogic.check(total, s.points).entails;'));
check('沒有把 valid 當結論的舊公式', !html.includes('→ valid'));
check('有讓玩家判斷 KB ⊨ C 的按鈕', /guessEntail\(true\)/.test(html) && /guessEntail\(false\)/.test(html));
check('規則寫成 H ∧ W ⇒ C', html.includes("text: 'H ∧ W ⇒ C'") || fs.readFileSync(path.join(__dirname, '..', 'assets/js/l2-prop-logic.js'), 'utf8').includes("'H ∧ W ⇒ C'"));
check('ELO 預測標籤三語', ['😊 Satisfied', '🙂 Okay', '😢 Over budget'].every(s => html.includes('data-en="' + s + '"')) && !/font-medium">😊 滿意<\/p>/.test(html));
console.log(`l2-prop-logic: ${pass} pass, ${fail} fail`);
process.exit(fail ? 1 : 0);
