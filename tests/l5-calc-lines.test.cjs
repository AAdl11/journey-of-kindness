// 戊一 3（L5）：計算區每一條乘式，照畫面上顯示的數字乘回去，要等於畫面上的結果（誤差在最後一位的一半以內，也就是四捨五入對得上）。
// 五位鄰居都查，拜訪前、拜訪後兩組證據都查。Σ 那一行的加總、正規化那一行的百分比也一起查。
// Devon（連結未知）原本顯示 0.50 × 0.20 × 0.22 = 0.0221，乘不出來；改成未捨入的 0.4975、0.5025。
'use strict';
const assert = require('assert');
const fs = require('fs');
const path = require('path');
const vm = require('vm');
const BN = require('../assets/js/l5-bayes-net.js');
const src = fs.readFileSync(path.join(__dirname, '..', 'level5', 'index.html'), 'utf8');

const grab = re => { const m = src.match(re); assert(m, 'found ' + re); return m[0]; };
const fnSrc = grab(/function renderBayesCalc\(c\) \{[\s\S]*?\n\}/);
const txtSrc = grab(/const BN_TXT = \{[\s\S]*?\n\};/);
const fmtSrc = grab(/const f2 = [^\n]*\n\s*const f4 = [^\n]*/);

// 角色的證據和拜訪後的新證據，直接從頁面讀
const chars = [];
for (const m of src.matchAll(/\{ id: '(\w+)', afterVisit: (\{[^}]*\}),[\s\S]*?evidence: (\{[^}]*\}) \}/g)) {
  chars.push({ id: m[1], afterVisit: vm.runInNewContext('(' + m[2] + ')'), evidence: vm.runInNewContext('(' + m[3] + ')') });
}
assert.deepStrictEqual(chars.map(c => c.id), ['johnson', 'maria', 'tane', 'chen', 'devon'], 'five neighbours found');

const box = { innerHTML: '' };
const ctx = vm.createContext({ L5BayesNet: BN, document: { getElementById: () => box }, currentLang: 'zh' });
vm.runInContext(`${txtSrc}\n${fmtSrc}\n${fnSrc}\nthis.renderBayesCalc = renderBayesCalc;`, ctx);

const digits = s => (s.split('.')[1] || '').length;
const halfUnit = s => 0.5 * Math.pow(10, -digits(s)) + 1e-12;
let lines = 0;
function check(label, evidence) {
  for (const lang of ['zh', 'en', 'es']) {
    ctx.currentLang = lang;
    ctx.renderBayesCalc({ bayesian: { evidence } });
    const text = box.innerHTML.replace(/<sub>[^<]*<\/sub>/g, '').replace(/<[^>]+>/g, '\n');
    // 乘式：a × b × c = r
    const prods = [...text.matchAll(/(\d\.\d+) × (\d\.\d+) × (\d\.\d+) = (\d\.\d+)/g)];
    assert.strictEqual(prods.length, 2, `${label}/${lang}: two product lines`);
    for (const m of prods) {
      const p = (+m[1]) * (+m[2]) * (+m[3]);
      assert(Math.abs(p - (+m[4])) <= halfUnit(m[4]), `${label}/${lang}: ${m[0]} (product is ${p.toFixed(6)})`);
      lines++;
    }
    // Σ：a×b + c×d + e×f = r，而且結果和乘式用的位數一樣
    const sums = [...text.matchAll(/= ((?:\d\.\d+×\d\.\d+ \+ )+\d\.\d+×\d\.\d+) = (\d\.\d+)/g)];
    assert.strictEqual(sums.length, 'Connection' in evidence ? 0 : 2, `${label}/${lang}: Σ lines only when Connection is unknown`);
    sums.forEach((m, i) => {
      const s = m[1].split(' + ').reduce((acc, t) => { const [a, b] = t.split('×'); return acc + a * b; }, 0);
      assert(Math.abs(s - (+m[2])) <= halfUnit(m[2]), `${label}/${lang}: Σ ${m[0]}`);
      assert.strictEqual(prods[i][1], m[2], `${label}/${lang}: product line uses the Σ result as shown (${m[2]})`);
      lines++;
    });
    // 正規化：T ÷ (T + F) = x%
    const nm = text.match(/(\d\.\d+) ÷ \((\d\.\d+) \+ (\d\.\d+)\) = (\d+\.\d)%/);
    assert(nm, `${label}/${lang}: normalize line`);
    assert.strictEqual(nm[1], prods[0][4]); assert.strictEqual(nm[2], prods[0][4]); assert.strictEqual(nm[3], prods[1][4]);
    const pct = 100 * nm[1] / (+nm[2] + +nm[3]);
    assert(Math.abs(pct - (+nm[4])) <= 0.05 + 1e-9, `${label}/${lang}: ${nm[0]} (${pct.toFixed(3)}%)`);
    lines++;
  }
}
for (const c of chars) {
  check(c.id + ' before', c.evidence);
  check(c.id + ' after', Object.assign({}, c.evidence, c.afterVisit));
}

// Devon 的畫面數字照明覺算的
ctx.currentLang = 'zh';
ctx.renderBayesCalc({ bayesian: { evidence: chars[4].evidence } });
assert(box.innerHTML.includes('0.4975 × 0.25 × 0.15 = 0.0187'), 'Devon yes line');
assert(box.innerHTML.includes('0.5025 × 0.20 × 0.22 = 0.0221'), 'Devon no line');
assert(box.innerHTML.includes('= 45.8%'), 'Devon still 45.8%');

console.log(`l5-calc-lines: PASS (${lines} displayed lines checked)`);
