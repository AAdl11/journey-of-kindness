// L2 命題邏輯測試（12/28 18:15 明覺交接板，明暺 18:00 定案：孩子自己捐，大人退場）
//   R1 W ⇒ P｜R2 B ⇒ P｜R3 H ∧ P ⇒ C；事實 H、W（或 ¬W），愛心桶再加 B 或 ¬B
// 遊戲的 TT-ENTAILS 跟獨立寫的 32 列真值表比對；「用了哪幾條規則」由前向鏈結現場算。
const fs = require('fs');
const path = require('path');
const vm = require('vm');
const L = require('../assets/js/l2-prop-logic.js');
const html = fs.readFileSync(path.join(__dirname, '..', 'level2', 'index.html'), 'utf8');
let pass = 0, fail = 0;
function check(name, ok) { if (ok) pass++; else { fail++; console.log('FAIL', name); } }

// 獨立實作：五個符號用位元遮罩列 32 列，規則寫成子句
function independent(f) {
  let n = 0, cFalse = 0;
  for (let bits = 0; bits < 32; bits++) {
    const [h, w, b, p, c] = [0, 1, 2, 3, 4].map(i => !!(bits & (1 << i)));
    const kb = (!w || p) && (!b || p) && (!(h && p) || c) && h === f.H && w === f.W && (f.B === undefined || b === f.B);
    if (kb) { n++; if (!c) cFalse++; }
  }
  return { n, cFalse, entails: n > 0 && cFalse === 0 };
}
check('五個符號、32 個模型', L.SYMBOLS.join('') === 'HWBPC' && L.allModels(L.SYMBOLS).length === 32);
check('三條規則', L.RULES.map(r => r.text).join(' | ') === 'W ⇒ P | B ⇒ P | H ∧ P ⇒ C');
for (const H of [true, false]) for (const W of [true, false]) for (const B of [undefined, true, false]) {
  const f = { H, W, B };
  const r = L.evaluate(f), ind = independent(f);
  check(`H=${H} W=${W} B=${B}：模型數一致（${ind.n}）`, r.models.length === ind.n);
  check(`H=${H} W=${W} B=${B}：⊨ 結果一致`, r.entails === ind.entails);
  check(`H=${H} W=${W} B=${B}：KB ⊭ ¬C（規則是單向的）`, !L.ttEntails(L.kb(f), m => !m.C).entails);
}
// 驗收 b：明覺重算的四種事實組合
const c1 = L.evaluate({ H: true, W: true }), c2 = L.evaluate({ H: true, W: false }),
      c3 = L.evaluate({ H: true, W: false, B: true }), c4 = L.evaluate({ H: true, W: false, B: false });
check('H、W：2 列，C 都為真，KB ⊨ C，用 R1、R3', c1.models.length === 2 && c1.entails && c1.used.map(u => u.id).join(',') === 'R1,R3');
check('H、¬W、B 未知：4 列，1 列 C 為假，KB ⊭ C', c2.models.length === 4 && c2.models.filter(m => !m.C).length === 1 && !c2.entails);
check('H、¬W、B：1 列，KB ⊨ C，用 R2、R3', c3.models.length === 1 && c3.entails && c3.used.map(u => u.id).join(',') === 'R2,R3');
check('H、¬W、¬B：3 列，1 列 C 為假，KB ⊭ C，前向鏈結推不出任何東西', c4.models.length === 3 && c4.models.filter(m => !m.C).length === 1 && !c4.entails && c4.used.length === 0 && !c4.known.P && !c4.known.C);
check('每一次推得出都用兩條規則', [c1, c3].every(r => r.used.length === 2));
check('bucketCheck 就是 H、¬W 加 B 或 ¬B', JSON.stringify(L.bucketCheck(true).models) === JSON.stringify(c3.models) && JSON.stringify(L.bucketCheck(false).models) === JSON.stringify(c4.models));

// 商店結帳結果和原本的算術規則一致（購物車有東西、沒超過自己的點數才可以結帳）
let same = 0, nn = 0;
for (let budget = 0; budget <= 120; budget += 5) for (let cart = 0; cart <= 140; cart += 1) {
  nn++; if (L.check(cart, budget).entails === (cart > 0 && cart <= budget)) same++;
}
check(`結帳結果和原本規則一致（${nn} 組）`, same === nn);

// 頁面資料：六位學生、Marcus 和 Mai 的差額
const src = html.match(/const products = \[[\s\S]*?\n\];/)[0] + '\n' + html.match(/const shopStudents = \[[\s\S]*?\n\];/)[0];
const g = {}; vm.runInNewContext(src.replace(/^const /gm, 'var ') + ';this.products=products;this.shopStudents=shopStudents;', g);
check('六位學生', g.shopStudents.length === 6);
for (const s of g.shopStudents) {
  const r = L.check(Math.min(s.points, 20), s.points);
  check(`${s.name}：點數以內 KB ⊨ C，用兩條規則`, r.entails && r.used.length === 2 && r.models.length === 2);
}
const lows = g.shopStudents.filter(s => s.isLowPoints).map(s => ({ name: s.name, gap: g.products[s.wishItem].price - s.points }));
const gapOf = n => lows.find(x => x.name === n).gap;
console.log('兩位都沒買東西時的差額（遊戲資料算的）', JSON.stringify(lows));
check('Mai 差 15、Marcus 差 40（和明覺試算一致）', gapOf('Mai') === 15 && gapOf('Marcus') === 40);
for (const name of ['Marcus', 'Mai']) {
  const s = g.shopStudents.find(x => x.name === name);
  check(`${name}：想要的東西超過自己的點數，結帳時 KB ⊭ C`, !L.check(g.products[s.wishItem].price, s.points).entails);
}
// 驗收 c：桶 0、15、54、55 點時兩位各自的結果
const res = b => Object.fromEntries(L.allocate(b, lows).map(o => [o.name, L.bucketCheck(o.B).entails]));
check('桶 0：兩位都推不出', !res(0).Mai && !res(0).Marcus);
check('桶 15：只夠 Mai', res(15).Mai && !res(15).Marcus);
check('桶 54：只夠 Mai，Marcus 還差 1 點', res(54).Mai && !res(54).Marcus && L.allocate(54, lows).find(o => o.name === 'Marcus').short === 1);
check('桶 55：兩位都夠', res(55).Mai && res(55).Marcus);
check('差額小的先補', L.allocate(30, lows)[0].name === 'Mai');
// 驗收 f：金幣題的正解隨桶夠不夠而變（第一位是差額小的 Mai）
const firstAns = b => L.bucketCheck(L.allocate(b, lows)[0].B).entails;
check('金幣題：桶 15 推得出、桶 14 推不出', firstAns(15) === true && firstAns(14) === false);

// 驗收 a：畫面和程式裡沒有舊的大人和全勤規則
for (const bad of ['A ⇒ T', 'G ⇒ F', '班級基金', 'class fund', 'fondo de clase', 'fondo de la clase', '老師確認', 'teacher confirms', 'deed:', '全勤 +20', 'bucketAddG']) check(`找不到「${bad}」`, !html.includes(bad));
check('模組裡沒有 A、T、F、G 符號', !/'[ATFG]'/.test(fs.readFileSync(path.join(__dirname, '..', 'assets', 'js', 'l2-prop-logic.js'), 'utf8')));
// 頁面接法
check('頁面載入 l2-prop-logic.js', html.includes('<script src="../assets/js/l2-prop-logic.js"></script>'));
check('updateLogic 用 KB ⊨ C', html.includes('const check = L2PropLogic.check(total, budget);'));
check('checkout 用 KB ⊨ C', html.includes('const valid = L2PropLogic.check(total, s.points).entails;'));
check('側欄作答前不露答案', html.includes("const k = entailGuess === null ? 'wait'") && html.includes("wait: { zh: '結帳時再判斷'"));
check('規則句子由前向鏈結算出', html.includes('ruleChainText(r.used)') && html.includes('ruleChainText(x.check.used)'));
check('商店結帳那一題不給金幣', !/function guessEntail[\s\S]*?\n\}/.exec(html)[0].includes('JokCoins.earn'));
// 12/29 庚段：金幣題移到第一位點數不夠的同學那一輪（回來那一輪），在三個按鈕之前問
check('愛心桶金幣：正解取自模型檢查，第一次答對才給，答過不能改', html.includes('state.bucketAnswer = L2PropLogic.bucketCheck(bucketLeft() >= lowGap(s)).entails;') && html.includes("if (v === state.bucketAnswer && typeof JokCoins !== 'undefined') JokCoins.earn(2, currentLang);") && html.includes('state.bucketGuess !== null) return false;'));
check('金幣題作答前不露表格，三個按鈕還沒出現', /if \(o\.coin\) \{[\s\S]*?\} else if/.test(html) && !/if \(o\.coin\) \{[^}]*modelTable/.test(html) && html.includes("a: { show: !coin,"));
check('畫面不用 L2PropLogic.allocate 決定順序，由玩家按「用愛心桶補」', !html.includes('L2PropLogic.allocate(') && html.includes('onclick="lowUseBucket()"'));
check('結局照實算，不再一律 6/6', html.includes('state.sadCount = Math.max(0, state.sadCount - 1);') && !html.includes('結局一律 6/6'));
check('再選一次、重玩這一關都有', html.includes('onclick="bucketAgain()"') && html.includes('onclick="bucketReplay()"') && html.includes('bucketMaxEnough()'));
check('進商店前那一句（明暺定稿）', html.includes('data-zh="Tiger Paw 點數是這一週在課堂上的表現，老師每天給。星期五中午，商店開張。"'));
check('五欄表可以左右滑，不縮字', (html.match(/class="l2-model-grid" style="overflow-x:auto;max-width:100%;"/g) || []).length === 2);
check('符號 B、P 三語', ['B = Bucket：愛心桶的點數夠補差額', 'P = CanPay：付得起'].every(t => html.includes(t)));
check('ELO 預測標籤三語', ['😊 Satisfied', '🙂 Okay', '😢 Over budget'].every(s => html.includes('data-en="' + s + '"')) && !/font-medium">😊 滿意<\/p>/.test(html));
// 12/28 19:10 明暺文字定案
check('買到那一句照定稿（三語）', html.includes('規則一個字都沒改。同學捐的點數，讓「愛心桶夠補差額」（B）變成真的，所以 ${name} 可以結帳。') && html.includes('The rules did not change by a single word.') && html.includes('Las reglas no cambiaron ni una palabra.'));
check('重玩那一句只留事實，不加「由你決定」', html.includes("replayWhy: '這一次，大家剩下的點數全部捐出來也不夠。',") && !html.includes('由你決定') && !html.includes('you decide what everyone buys'));
check('結尾的標語整句拿掉', !html.includes('做好事，隨時都算數') && !html.includes('Good deeds count, any day'));
check('結尾列「同學一共捐了 N 點」，N 現場算，0 點不顯示', html.includes('state.donatedTotal = bucketTotal();') && html.includes("el.style.display = n > 0 ? '' : 'none';") && html.includes('這一次，同學一共捐了 ${n} 點。'));
// 12/29 甲（交接板 08:55）：照明暺 19:10 原則，畫面文字只寫事實
for (const bad of ['有點難過', '超開心', '還算滿意', '還可以！', '很棒的選擇', '最佳決策', '無效決策', '再加 ${n}+ 點', '請移除商品', '做對決策', '要把剩下的點數捐進愛心桶嗎', '再想想', 'data-zh="開心"', 'data-zh="失望"', 'A little sad', 'So Happy', 'is satisfied', 'Great choice', 'UI_TEXT'])
  check(`畫面上找不到「${bad}」`, !html.includes(bad));
check('結果卡：沒買到想要的那位寫「這一次沒有買到 X」和買了什麼', html.includes("title = pick('notWish')(s.name, wish.name[L] || wish.name.en);") && html.includes("msg = pick('bought')(s.name, itemList);"));
check('願望台詞是故事，沒有動', html.includes('我好想要那個籃球... 🏀') && html.includes('好希望能買到顏料組... 🎨'));
// 12/29 丁一 7：⊨ 是蘊涵，英文側欄寫 entailed（不是證明用語 Derivable）；中文「推得出／推不出」不動
check('側欄英文寫 entailed，不再寫 Derivable；中文照舊', html.includes("en: 'Yes, entailed ✓'") && html.includes("en: 'Not entailed: the cart is empty'") && !/Derivable|derivable/.test(html) && html.includes("zh: '推得出 ✓'"));
console.log(`l2-prop-logic: ${pass} pass, ${fail} fail`);
process.exit(fail ? 1 : 0);
