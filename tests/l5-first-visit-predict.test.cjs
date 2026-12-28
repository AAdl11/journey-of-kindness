// 第五關預測題（12/28 明暺定案照明覺交接板 15:45）：對這次遊玩第一位拜訪的鄰居問「機率會怎麼變」。
// 直接執行頁面裡的程式（角色資料、預覽、回饋句），和獨立寫的聯合分佈加總比對：
// 五位各當第一位時正解都由現場計算得出；把某一位的拜訪後證據改掉，正解跟著變。
const fs = require('fs'), path = require('path'), vm = require('vm');
const BN = require('../assets/js/l5-bayes-net.js');
const html = fs.readFileSync(path.join(__dirname, '..', 'level5', 'index.html'), 'utf8');
let pass = 0, fail = 0;
function check(name, ok) { if (ok) pass++; else { fail++; console.log('FAIL', name); } }

const between = (a, b) => { const i = html.indexOf(a); const j = html.indexOf(b, i); if (i < 0 || j < 0) throw new Error('找不到 ' + a); return html.slice(i, j); };
const code = [
  between('const characters = [', '\n];') + '\n];',
  between('const BN_NODE = {', 'function applyVisitEvidence'),
  between('const UPDATE_TXT = {', 'const BN_TXT = {'),
  between('function l5VisitPreview(c) {', 'function askVisitPrediction(')
].join('\n') + '\n;globalThis.out = { characters, l5VisitPreview, l5PredictionFeedback, updateText };';
const ctx = { L5BayesNet: BN, currentLang: 'zh', globalThis: null };
ctx.globalThis = ctx;
vm.runInNewContext(code, ctx);
const { characters, l5VisitPreview, l5PredictionFeedback } = ctx.out;
characters.forEach(c => { c.bayesian.posterior = BN.enumerationAsk('NeedsCare', c.bayesian.evidence).T; c.bayesian.probability = Math.round(100 * c.bayesian.posterior); });

// 獨立實作：完整聯合分佈逐列加總
const net = BN.NET;
const J = [];
for (const S of net.nodes.Stress.values) for (const C of net.nodes.Connection.values) for (const N of ['T', 'F'])
for (const I of net.nodes.Interaction.values) for (const B of net.nodes.Behavior.values)
  J.push({ Stress: S, Connection: C, NeedsCare: N, Interaction: I, Behavior: B,
    p: net.nodes.Stress.cpt[''][S] * net.nodes.Connection.cpt[''][C] * net.nodes.NeedsCare.cpt[S + ',' + C][N] * net.nodes.Interaction.cpt[N][I] * net.nodes.Behavior.cpt[N][B] });
const brute = e => { const m = J.filter(r => Object.keys(e).every(k => r[k] === e[k])); return m.filter(r => r.NeedsCare === 'T').reduce((s, r) => s + r.p, 0) / m.reduce((s, r) => s + r.p, 0); };
const dir = (a, b) => b > a + 1e-9 ? 'up' : b < a - 1e-9 ? 'down' : 'same';

const expectNow = { johnson: 'up', maria: 'down', tane: 'down', chen: 'up', devon: 'up' };
check('五位鄰居都在', characters.length === 5);
for (const c of characters) {
  const before = brute(c.bayesian.evidence), after = brute(Object.assign({}, c.bayesian.evidence, c.afterVisit));
  const d = l5VisitPreview(c);
  check(`${c.id}：正解 = 獨立算的方向（${dir(before, after)}）`, d.correct === dir(before, after));
  check(`${c.id}：現在的正解和明覺 15:45 列的一致（${expectNow[c.id]}）`, d.correct === expectNow[c.id]);
  check(`${c.id}：前後百分比是現場算的`, d.update.before === Math.round(100 * before) && d.update.after === Math.round(100 * after));
  check(`${c.id}：預覽不改角色資料`, !c.visited && JSON.stringify(c.bayesian.evidence) === JSON.stringify(c.bayesian.evidence) && d.update.changes.length === 1);
  for (const l of ['zh', 'en', 'es']) {
    const ok = l5PredictionFeedback(c, d, true, l), no = l5PredictionFeedback(c, d, false, l);
    check(`${c.id} ${l}：答對開頭`, ok.startsWith({ zh: '答對了。', en: 'Right. ', es: 'Correcto. ' }[l]));
    check(`${c.id} ${l}：答錯說出網路算的方向`, no.startsWith({ zh: '網路算出來是', en: 'The network says it ', es: 'La red dice que ' }[l]));
    check(`${c.id} ${l}：兩種都帶結果卡那一句的數字`, [ok, no].every(t => t.includes(d.update.before + '%') && t.includes(d.update.after + '%')));
    const extra = { zh: '三種可能照機率加起來算', en: 'added up all three possibilities', es: 'sumó las tres posibilidades' }[l];
    check(`${c.id} ${l}：14:55 那兩句只在 Devon 出現`, ok.includes(extra) === (c.id === 'devon') && no.includes(extra) === (c.id === 'devon'));
  }
}
check('Devon zh 回饋全文', l5PredictionFeedback(characters[4], l5VisitPreview(characters[4]), true, 'zh') ===
  '答對了。拜訪帶來新證據：社區連結 未知 → 低。貝氏網路重算：拜訪前 46% → 拜訪後 56%。原本連結未知，網路把高、低、無三種可能照機率加起來算。現在確定是低，機率從 46% 變成 56%。');
check('Maria en 答錯全文', l5PredictionFeedback(characters[1], l5VisitPreview(characters[1]), false, 'en').startsWith('The network says it goes down. The visit brought new evidence: Life Stress'));

// 把某一位的拜訪後證據改掉，正解跟著變
const j = characters[0], keep = j.afterVisit;
j.afterVisit = { Behavior: 'happy' };
check('Johnson 拜訪後改成行為開心：正解跟著變成下降', l5VisitPreview(j).correct === 'down' && dir(brute(j.bayesian.evidence), brute(Object.assign({}, j.bayesian.evidence, j.afterVisit))) === 'down');
j.afterVisit = { Stress: 'low' };
const jSame = l5VisitPreview(j);
check('Johnson 拜訪後證據和原本一樣：正解是不變，回饋用「沒有新證據」那句', jSame.correct === 'same' && l5PredictionFeedback(j, jSame, false, 'zh') === '網路算出來是不變。這次拜訪沒有新證據，機率維持 5%。');
j.afterVisit = keep;
const dv = characters[4], keepD = dv.afterVisit;
dv.afterVisit = { Connection: 'high' };
const dHigh = l5VisitPreview(dv);
check('Devon 連結改成高：正解跟著變成下降，回饋寫「高」', dHigh.correct === 'down' && l5PredictionFeedback(dv, dHigh, true, 'zh').includes('現在確定是高'));
dv.afterVisit = keepD;

// 頁面接法：第一回合第一位、對話講完結果卡出來之前問；每次遊玩只問一次
check('只問第一回合第一位', html.includes("state.round !== 1 || state.currentVisitIndex !== 0 || c.visited) return then();"));
check('對話講完、結果卡之前問', html.includes('askVisitPrediction(c, () => showResult(c));'));
check('同一個題號（每次遊玩答一次）', (html.match(/id: 'l5-first-visit'/g) || []).length === 1 && !html.includes("'l5-devon'"));
console.log(`l5-first-visit-predict: ${pass} pass, ${fail} fail`);
process.exit(fail ? 1 : 0);
