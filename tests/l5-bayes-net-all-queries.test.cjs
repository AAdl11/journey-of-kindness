// L5 貝氏網路補充測試（不重複 l5-bayes-net.test.cjs）：
// 1. 每一種證據子集（384 種，含 249 種部分證據）的 P(NeedsCare | e) 加總為 1，且等於完整聯合分佈加總。
// 2. 不只問 NeedsCare：五個節點輪流當查詢變數，其他節點的每一種證據子集都和聯合分佈加總一致。
// 3. 五位鄰居（依 id 對應）：證據只用四個看得到的節點，畫面上的標籤跟證據值是同一個節點、同一個值。
const fs = require('fs');
const path = require('path');
const vm = require('vm');
const BN = require('../assets/js/l5-bayes-net.js');
const html = fs.readFileSync(path.join(__dirname, '..', 'level5', 'index.html'), 'utf8');
let pass = 0, fail = 0;
function check(name, ok) { if (ok) pass++; else { fail++; console.log('FAIL', name); } }
const close = (a, b) => Math.abs(a - b) < 1e-12;
const net = BN.NET;
const VARS = ['Stress', 'Connection', 'NeedsCare', 'Interaction', 'Behavior'];
const OBSERVED = ['Stress', 'Connection', 'Interaction', 'Behavior'];

// 獨立實作：用笛卡兒積列出所有完整指派，乘上各節點的 CPT
function assignments(vars) {
  return vars.reduce((acc, v) => acc.flatMap(a => net.nodes[v].values.map(x => Object.assign({}, a, { [v]: x }))), [{}]);
}
const ROWS = assignments(VARS).map(a => {
  let p = 1;
  for (const v of VARS) p *= net.nodes[v].cpt[net.nodes[v].parents.map(q => a[q]).join(',')][a[v]];
  return { a, p };
});
check('聯合分佈 270 列、總和為 1', ROWS.length === 270 && close(ROWS.reduce((s, r) => s + r.p, 0), 1));
function brute(X, e) {
  const m = ROWS.filter(r => Object.keys(e).every(k => r.a[k] === e[k]));
  const z = m.reduce((s, r) => s + r.p, 0);
  const out = {};
  for (const x of net.nodes[X].values) out[x] = m.filter(r => r.a[X] === x).reduce((s, r) => s + r.p, 0) / z;
  return out;
}
// 每個變數可以「沒觀察到」或觀察到某個值
function evidenceSubsets(vars) {
  return vars.reduce((acc, v) => acc.flatMap(e => [e].concat(net.nodes[v].values.map(x => Object.assign({}, e, { [v]: x })))), [{}]);
}

// 1. P(NeedsCare | e)：384 種證據子集
{
  const subsets = evidenceSubsets(OBSERVED);
  let sumOk = 0, matchOk = 0, partial = 0;
  for (const e of subsets) {
    const q = BN.enumerationAsk('NeedsCare', e), b = brute('NeedsCare', e);
    if (Object.keys(e).length < 4) partial++;
    if (close(q.T + q.F, 1) && Object.keys(q).length === 2) sumOk++;
    if (close(q.T, b.T) && close(q.F, b.F)) matchOk++; else console.log('mismatch', e, q, b);
  }
  check('NeedsCare 證據子集共 384 種（其中 249 種是部分證據）', subsets.length === 384 && partial === 249);
  check(`P(NeedsCare | e) 加總為 1：${sumOk}/384`, sumOk === 384);
  check(`P(NeedsCare | e) = 聯合分佈加總：${matchOk}/384`, matchOk === 384);
}

// 2. 五個節點輪流當查詢變數
for (const X of VARS) {
  const others = VARS.filter(v => v !== X);
  const subsets = evidenceSubsets(others);
  let sumOk = 0, matchOk = 0;
  for (const e of subsets) {
    const q = BN.enumerationAsk(X, e), b = brute(X, e);
    const vals = net.nodes[X].values;
    if (close(vals.reduce((s, x) => s + q[x], 0), 1) && Object.keys(q).length === vals.length) sumOk++;
    if (vals.every(x => close(q[x], b[x]))) matchOk++; else console.log('mismatch', X, e, q, b);
  }
  check(`查詢 ${X}：${subsets.length} 種證據子集，分佈加總為 1`, sumOk === subsets.length);
  check(`查詢 ${X}：${subsets.length} 種證據子集，等於聯合分佈加總`, matchOk === subsets.length);
}

// 3. 五位鄰居：從頁面取出 characters 和 BN_VAL（純資料字面量）
function literal(startMarker, endMarker) {
  const i = html.indexOf(startMarker);
  const j = html.indexOf(endMarker, i);
  if (i < 0 || j < 0) return null;
  return vm.runInNewContext('(' + html.slice(i + startMarker.length - 1, j + 2) + ')');
}
const characters = literal('const characters = [', '\n];');
const BN_VAL = literal('const BN_VAL = {', '\n};');
check('取得 characters 與 BN_VAL', Array.isArray(characters) && BN_VAL && typeof BN_VAL === 'object');
const IDS = ['johnson', 'maria', 'tane', 'chen', 'devon'];
check('五位鄰居 id 依序為 johnson, maria, tane, chen, devon（l5-bayes-net 依這個順序對名字）',
  JSON.stringify((characters || []).map(c => c.id)) === JSON.stringify(IDS));
const LABEL = { Stress: 'stress', Connection: 'connection', Interaction: 'interaction', Behavior: 'behavior' };
for (const c of characters || []) {
  const e = c.bayesian && c.bayesian.evidence;
  // A5（12/28）：Devon 剛搬來，社區連結沒有紀錄，所以不在證據裡，畫面標「未知」
  const expected = c.id === 'devon' ? OBSERVED.filter(n => n !== 'Connection') : OBSERVED;
  check(`${c.id}：證據是 ${expected.length} 個看得到的節點，NeedsCare 不在證據裡`,
    !!e && JSON.stringify(Object.keys(e).sort()) === JSON.stringify(expected.slice().sort()));
  if (!e) continue;
  if (c.id === 'devon') check('devon：連結的標籤是未知（en/zh 對到 BN_VAL.unknown）', c.bayesian.connection.en === 'Unknown' && BN_VAL.unknown && c.bayesian.connection.zh === BN_VAL.unknown.zh);
  for (const node of expected) {
    const shown = c.bayesian[LABEL[node]];
    check(`${c.id}：${node}=${e[node]} 是這個節點的合法值`, net.nodes[node].values.includes(e[node]));
    check(`${c.id}：畫面上的 ${LABEL[node]} 英文標籤對到同一個值`, !!shown && shown.en.toLowerCase() === e[node]);
    check(`${c.id}：畫面上的 ${LABEL[node]} 中文標籤和 CPT 表的標籤一致`, !!shown && !!BN_VAL[e[node]] && shown.zh === BN_VAL[e[node]].zh);
    check(`${c.id}：${LABEL[node]} 有西文標籤`, !!shown && typeof shown.es === 'string' && shown.es.length > 0);
  }
  // 頁面算機率的方式（enumerationAsk(...).T，四捨五入成百分比）和獨立實作一致
  const posterior = BN.enumerationAsk('NeedsCare', e).T;
  check(`${c.id}：enumerationAsk = explain = 聯合分佈加總`, close(posterior, brute('NeedsCare', e).T) && close(posterior, BN.explain(e).posterior));
}
check('頁面把機率四捨五入成百分比', html.includes('c.bayesian.probability = Math.round(100 * c.bayesian.posterior);'));

console.log(`l5-bayes-net-all-queries: ${pass} pass, ${fail} fail`);
process.exit(fail ? 1 : 0);
