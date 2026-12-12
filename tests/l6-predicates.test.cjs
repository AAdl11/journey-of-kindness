// L6 一致性測試：規則只用一組謂詞，寫成 AIMA 的 ⇒ 形式，
// 並用一個小的前向鏈結（forward chaining）確認畫面上的判決跟規則一致。
const fs = require('fs');
const path = require('path');
const html = fs.readFileSync(path.join(__dirname, '..', 'level6', 'index.html'), 'utf8');
let pass = 0, fail = 0;
function check(name, ok) { if (ok) { pass++; } else { fail++; console.log('FAIL', name); } }

const RULE = '∀x Registered(x) ∧ Completed(x) ⇒ Eligible(x)';
const ruleLines = html.match(/∀x[^<]*/g) || [];
check('至少兩處規則', ruleLines.length >= 2);
ruleLines.forEach((r, i) => check('規則 ' + i + ' 用 ⇒ 寫法且謂詞一致', r.trim() === RULE));
check('沒有舊謂詞 RecordFound / RecordEntered', !/RecordFound|RecordEntered/.test(html));
check('沒有 Prolog 式 ← 規則', !/Eligible\(x\)\s*←/.test(html));

// 前向鏈結：從事實推出所有能推的 Eligible
function forwardChain(facts) {
  const kb = new Set(facts);
  let added = true;
  while (added) {
    added = false;
    for (const f of [...kb]) {
      const m = f.match(/^Registered\((\w+)\)$/);
      if (m && kb.has('Completed(' + m[1] + ')') && !kb.has('Eligible(' + m[1] + ')')) {
        kb.add('Eligible(' + m[1] + ')'); added = true;
      }
    }
  }
  return kb;
}
// 封閉世界假設下的 ASK：推不出就回 FALSE
const askCWA = (kb, q) => kb.has(q);

// 畫面上的 KB（讀自頁面的 TRUE 事實）
const shownTrue = [...html.matchAll(/>((?:Registered|Completed)\((\w+)\)) = TRUE ✓</g)].map(m => m[1]);
const kb0 = forwardChain(shownTrue);
check('Lily 推得出 Eligible', askCWA(kb0, 'Eligible(Lily)') && /Eligible\(Lily\) = TRUE/.test(html));
check('Marcus 起初推不出 Completed', !askCWA(kb0, 'Completed(Marcus)') && /Completed\(Marcus\) = FALSE ✗/.test(html));
check('Marcus 起初在 CWA 下 Eligible = FALSE', !askCWA(kb0, 'Eligible(Marcus)') && /Eligible\(Marcus\) = FALSE ✗/.test(html));
// 補上紙本證據後
check('頁面有 TELL(KB, Completed(Marcus))', html.includes('TELL(KB, Completed(Marcus)) ✓'));
const kb1 = forwardChain([...shownTrue, 'Completed(Marcus)']);
check('TELL 之後 Marcus 推得出 Eligible', askCWA(kb1, 'Eligible(Marcus)') && /∴ Eligible\(Marcus\) = TRUE ✓/.test(html));
check('洞見寫成「推不出 ≠ 為假」', html.includes('KB ⊬ Completed(x) ≠ ¬Completed(x)'));

console.log(`l6-predicates: ${pass} pass, ${fail} fail`);
process.exit(fail ? 1 : 0);
