// L5 貝氏網路測試：把遊戲的列舉推論（ENUMERATION-ASK）跟一個獨立寫的
// 「完整聯合分佈逐列加總」比對，也檢查頁面沒有寫死機率。
const fs = require('fs');
const path = require('path');
const BN = require('../assets/js/l5-bayes-net.js');
const html = fs.readFileSync(path.join(__dirname, '..', 'level5', 'index.html'), 'utf8');
let pass = 0, fail = 0;
function check(name, ok) { if (ok) pass++; else { fail++; console.log('FAIL', name); } }
const close = (a, b) => Math.abs(a - b) < 1e-12;

const net = BN.NET;
// 1. CPT 每一列加總為 1，且涵蓋所有父節點組合
for (const v of net.order) {
  const n = net.nodes[v];
  const combos = n.parents.reduce((acc, p) => acc.flatMap(a => net.nodes[p].values.map(x => a.concat(x))), [[]]);
  for (const c of combos) {
    const row = n.cpt[c.join(',')];
    check(`${v}|${c} 存在`, !!row);
    if (row) check(`${v}|${c} 加總為 1`, close(n.values.reduce((s, x) => s + row[x], 0), 1));
  }
}
// 2. order 是拓撲順序（父節點都排在前面）→ 也代表沒有環
net.order.forEach((v, i) => net.nodes[v].parents.forEach(p => check(`${p} 在 ${v} 前`, net.order.indexOf(p) < i)));
check('結構：Stress、Connection → NeedsCare → Interaction、Behavior',
  JSON.stringify(net.nodes.NeedsCare.parents) === '["Stress","Connection"]' &&
  JSON.stringify(net.nodes.Interaction.parents) === '["NeedsCare"]' &&
  JSON.stringify(net.nodes.Behavior.parents) === '["NeedsCare"]');

// 3. 獨立實作：列出完整聯合分佈（3×3×2×3×5 = 270 列），直接加總
function jointRows() {
  const rows = [];
  for (const S of net.nodes.Stress.values) for (const C of net.nodes.Connection.values)
  for (const N of ['T', 'F']) for (const I of net.nodes.Interaction.values) for (const B of net.nodes.Behavior.values) {
    const p = net.nodes.Stress.cpt[''][S] * net.nodes.Connection.cpt[''][C] *
      net.nodes.NeedsCare.cpt[S + ',' + C][N] * net.nodes.Interaction.cpt[N][I] * net.nodes.Behavior.cpt[N][B];
    rows.push({ Stress: S, Connection: C, NeedsCare: N, Interaction: I, Behavior: B, p });
  }
  return rows;
}
const J = jointRows();
check('聯合分佈 270 列、總和為 1', J.length === 270 && close(J.reduce((s, r) => s + r.p, 0), 1));
function bruteForce(e) {
  const m = J.filter(r => Object.keys(e).every(k => r[k] === e[k]));
  const t = m.filter(r => r.NeedsCare === 'T').reduce((s, r) => s + r.p, 0);
  return t / m.reduce((s, r) => s + r.p, 0);
}
// 每一種完整證據組合（135 種）
let full = 0;
for (const S of net.nodes.Stress.values) for (const C of net.nodes.Connection.values)
for (const I of net.nodes.Interaction.values) for (const B of net.nodes.Behavior.values) {
  const e = { Stress: S, Connection: C, Interaction: I, Behavior: B };
  const a = BN.enumerationAsk('NeedsCare', e).T, b = bruteForce(e), c = BN.explain(e).posterior;
  if (close(a, b) && close(a, c)) full++; else console.log('mismatch', e, a, b, c);
}
check('135 種完整證據：列舉推論 = 聯合分佈加總 = 畫面算式', full === 135);
// 部分證據（有隱藏變數要加總掉）
const partials = [{}, { Stress: 'high' }, { Behavior: 'withdrawn' }, { Connection: 'none', Interaction: 'new' }, { Stress: 'low', Behavior: 'happy' }];
partials.forEach(e => check('部分證據 ' + JSON.stringify(e), close(BN.enumerationAsk('NeedsCare', e).T, bruteForce(e))));

// 4. 頁面：沒有寫死的 probability，五位鄰居都有證據，且證據值都在網路裡
check('頁面沒有寫死 probability: 數字', !/probability:\s*\d/.test(html));
check('頁面用 enumerationAsk 算機率', html.includes("L5BayesNet.enumerationAsk('NeedsCare', c.bayesian.evidence)"));
// 證據寫成 { 節點: '值', ... }；沒有寫的節點是未知（A5 12/28：Devon 的 Connection 未知）
const evs = [...html.matchAll(/evidence: \{([^}]*)\}/g)].map(m => Object.fromEntries([...m[1].matchAll(/(\w+): '(\w+)'/g)].map(x => [x[1], x[2]])));
check('五位鄰居都有證據', evs.length === 5);
const shown = {};
const names = ['johnson', 'maria', 'tane', 'chen', 'devon'];
evs.forEach((m, i) => {
  const e = Object.assign({}, m);
  for (const k in e) check(`${names[i]} 的 ${k}=${e[k]} 在網路裡`, net.nodes[k].values.includes(e[k]));
  shown[names[i]] = Math.round(100 * bruteForce(e));
});
console.log('各鄰居（獨立實作算出）', JSON.stringify(shown));
// 故事前提：Johnson、陳奶奶低（可以 Override），Maria 高
check('Johnson、陳奶奶低於 30%（才會出現 Override）', shown.johnson < 30 && shown.chen < 30);
check('Maria、Tane、Devon 高於 30%', shown.maria > 30 && shown.tane > 30 && shown.devon > 30);
// A5（12/28 明暺照交接板）：Devon 的社區連結未知，列舉推論真的對隱藏變數加總
check('Devon 的證據沒有 Connection（未知）', !('Connection' in evs[4]) && Object.keys(evs[4]).length === 3);
check('Devon 拜訪前 46%', shown.devon === 46);
{ const x = BN.explain(evs[4]);
  check('Devon 的加總那一步：0.50×0.35 + 0.35×0.60 + 0.15×0.75 = 0.4975', !!x.sum && close(x.prior.T, 0.4975) && close(x.prior.F, 0.5025) && x.sum.T.length === 3);
  check('Devon：畫面算式 = 列舉推論 = 聯合分佈加總', close(x.posterior, bruteForce(evs[4])) && close(x.posterior, BN.enumerationAsk('NeedsCare', evs[4]).T)); }
check('Devon 卡片連結顯示未知', /connection: \{ en: 'Unknown', zh: '未知', es: 'Desconocida' \}/.test(html));

// 拜訪人數：開場說「拜訪 2 位」，選擇上限和「已選擇 n/2」用同一個數字
{ const page = fs.readFileSync(path.join(__dirname, '..', 'level5', 'index.html'), 'utf8');
  const m = page.match(/const MAX_VISITS = (\d+);/);
  check('有 MAX_VISITS', !!m);
  check('開場人數 = MAX_VISITS', !!m && page.includes('最多可以拜訪 <strong>' + m[1] + ' 位</strong>') && page.includes('can visit up to ' + m[1] + ' neighbors'));
  check('選擇上限用 MAX_VISITS，不再寫死 3', page.includes('state.selected.length < MAX_VISITS') && page.includes('state.selected.length >= MAX_VISITS') && !/state\.selected\.length (<|>=) 3/.test(page));
  // 第二輪 25：計數改成完整句子，上限仍由 MAX_VISITS 帶入
  check('計數顯示 n 與 MAX_VISITS', page.includes('id="selected-max"') && page.includes('(state.selected.length, MAX_VISITS)') && !page.includes('</span>/3</p>'));
}
// 第二輪：拜訪後把新證據寫回，再用貝氏網路重算
{ const ups = [...html.matchAll(/\{ id: '(\w+)', afterVisit: \{ (\w+): '(\w+)' \}/g)];
  check('五位鄰居都有拜訪後的新證據', ups.length === 5);
  const after = {};
  ups.forEach(m => {
    check(`${m[1]} 拜訪後 ${m[2]}=${m[3]} 在網路裡`, !!net.nodes[m[2]] && net.nodes[m[2]].values.includes(m[3]));
    const i = names.indexOf(m[1]);
    const e = Object.assign({}, evs[i]);
    check(`${m[1]} 的新證據真的不同`, e[m[2]] !== m[3]);
    e[m[2]] = m[3];
    after[m[1]] = Math.round(100 * bruteForce(e));
    check(`${m[1]} 拜訪後機率有變`, after[m[1]] !== shown[m[1]]);
  });
  console.log('拜訪後（獨立實作算出）', JSON.stringify(after));
  check('Johnson 拜訪後上升（看見隱藏的悲傷）', after.johnson > shown.johnson);
  check('Devon 拜訪後連結補成低：56%', after.devon === 56);
  check('頁面重算也用 enumerationAsk', /function applyVisitEvidence[\s\S]*?L5BayesNet\.enumerationAsk\('NeedsCare', c\.bayesian\.evidence\)/.test(html));
  check('Override 加分用拜訪前的機率', /const override = c\.bayesian\.probability < 30;[^\n]*\n\s*applyVisitEvidence\(c\)/.test(html));
}
console.log(`l5-bayes-net: ${pass} pass, ${fail} fail`);
process.exit(fail ? 1 : 0);
