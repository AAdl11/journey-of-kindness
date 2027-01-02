/* L5 貝氏網路：社區關懷
 * 結構（DAG）：Stress → NeedsCare ← Connection；NeedsCare → Interaction；NeedsCare → Behavior
 * 推論：列舉推論 ENUMERATION-ASK（Russell & Norvig, AIMA 第 4 版，第 13 章）。
 * 表裡的機率是遊戲設定的示範數字，不是真實資料。
 */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.L5BayesNet = factory();
})(typeof self !== 'undefined' ? self : this, function () {
  // 依拓撲順序排列；cpt 的鍵是父節點值用 "," 接起來（沒有父節點就是 ""）
  const NET = {
    order: ['Stress', 'Connection', 'NeedsCare', 'Interaction', 'Behavior'],
    nodes: {
      Stress: { values: ['low', 'medium', 'high'], parents: [],
        cpt: { '': { low: 0.4, medium: 0.35, high: 0.25 } } },
      Connection: { values: ['high', 'low', 'none'], parents: [],
        cpt: { '': { high: 0.5, low: 0.35, none: 0.15 } } },
      NeedsCare: { values: ['T', 'F'], parents: ['Stress', 'Connection'],
        cpt: {
          'low,high': { T: 0.10, F: 0.90 }, 'low,low': { T: 0.25, F: 0.75 }, 'low,none': { T: 0.35, F: 0.65 },
          'medium,high': { T: 0.20, F: 0.80 }, 'medium,low': { T: 0.40, F: 0.60 }, 'medium,none': { T: 0.55, F: 0.45 },
          'high,high': { T: 0.35, F: 0.65 }, 'high,low': { T: 0.60, F: 0.40 }, 'high,none': { T: 0.75, F: 0.25 }
        } },
      Interaction: { values: ['daily', 'rare', 'new'], parents: ['NeedsCare'],
        cpt: { T: { daily: 0.30, rare: 0.45, new: 0.25 }, F: { daily: 0.50, rare: 0.30, new: 0.20 } } },
      Behavior: { values: ['normal', 'happy', 'rushing', 'withdrawn', 'busy'], parents: ['NeedsCare'],
        cpt: { T: { normal: 0.30, happy: 0.10, rushing: 0.25, withdrawn: 0.20, busy: 0.15 },
               F: { normal: 0.35, happy: 0.25, rushing: 0.10, withdrawn: 0.08, busy: 0.22 } } }
    }
  };

  function prob(net, v, value, assignment) {
    const n = net.nodes[v];
    const key = n.parents.map(p => assignment[p]).join(',');
    const row = n.cpt[key];
    if (!row || !(value in row)) throw new Error('CPT missing ' + v + '|' + key + '=' + value);
    return row[value];
  }

  // ENUMERATE-ALL(vars, e)
  function enumerateAll(net, vars, e) {
    if (vars.length === 0) return 1;
    const [Y, ...rest] = vars;
    if (Y in e) return prob(net, Y, e[Y], e) * enumerateAll(net, rest, e);
    let sum = 0;
    for (const y of net.nodes[Y].values) {
      const ey = Object.assign({}, e, { [Y]: y });
      sum += prob(net, Y, y, ey) * enumerateAll(net, rest, ey);
    }
    return sum;
  }

  // ENUMERATION-ASK(X, e, bn)：回傳正規化後的分佈
  function enumerationAsk(X, e, net) {
    net = net || NET;
    const Q = {};
    let total = 0;
    for (const x of net.nodes[X].values) {
      Q[x] = enumerateAll(net, net.order, Object.assign({}, e, { [X]: x }));
      total += Q[x];
    }
    for (const x in Q) Q[x] /= total;
    return Q;
  }

  // 給畫面用的計算步驟：P(N|s,c) × P(r|N) × P(b|N)，再正規化（α）
  // Connection 沒有證據（未知）時，P(N | 壓力) = Σ_c P(c) · P(N | 壓力, c)：對隱藏變數加總（13.3）
  function explain(e, net) {
    net = net || NET;
    const out = { prior: {}, interaction: {}, behavior: {}, unnormalized: {} };
    const hidden = !('Connection' in e);
    if (hidden) out.sum = { T: [], F: [] };
    for (const n of ['T', 'F']) {
      const a = Object.assign({}, e, { NeedsCare: n });
      if (hidden) {
        out.prior[n] = 0;
        for (const c of net.nodes.Connection.values) {
          const pc = prob(net, 'Connection', c, a), pn = prob(net, 'NeedsCare', n, Object.assign({}, a, { Connection: c }));
          out.sum[n].push({ c, pc, pn });
          out.prior[n] += pc * pn;
        }
      } else out.prior[n] = prob(net, 'NeedsCare', n, a);
      out.interaction[n] = prob(net, 'Interaction', e.Interaction, a);
      out.behavior[n] = prob(net, 'Behavior', e.Behavior, a);
      out.unnormalized[n] = out.prior[n] * out.interaction[n] * out.behavior[n];
    }
    out.posterior = out.unnormalized.T / (out.unnormalized.T + out.unnormalized.F);
    return out;
  }

  return { NET, prob, enumerationAsk, explain };
});
