/* L2 命題邏輯：可不可以結帳（12/28 18:15 明覺交接板、明暺 18:00 定案：孩子自己捐，大人退場）
 * 符號：H = 購物車裡有東西，W = 自己的點數夠，B = 愛心桶的點數夠補差額，P = 付得起，C = 可以結帳
 * 規則：R1 W ⇒ P｜R2 B ⇒ P｜R3 H ∧ P ⇒ C
 * 事實：H、W 由購物車總額和自己的點數決定；愛心桶階段再由「桶裡剩的點數 ≥ 差額」決定 B 或 ¬B。
 *       結帳時還不知道愛心桶，所以 B 不放進 KB（未知）。
 * 推論：真值表模型檢查 TT-ENTAILS（Russell & Norvig, AIMA 第 4 版，第 7 章）；
 *       「用了哪幾條規則」由前向鏈結現場算。
 * 全勤獎留在故事裡（典禮那一幕），不給點數，也不進結帳的邏輯。
 */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.L2PropLogic = factory();
})(typeof self !== 'undefined' ? self : this, function () {
  const SYMBOLS = ['H', 'W', 'B', 'P', 'C'];

  const RULES = [
    { id: 'R1', text: 'W ⇒ P', head: 'P', body: ['W'], fires: k => k.W, holds: m => !m.W || m.P },
    { id: 'R2', text: 'B ⇒ P', head: 'P', body: ['B'], fires: k => k.B, holds: m => !m.B || m.P },
    { id: 'R3', text: 'H ∧ P ⇒ C', head: 'C', body: ['H', 'P'], fires: k => k.H && k.P, holds: m => !(m.H && m.P) || m.C }
  ];

  // 算術只用來決定事實的真假；邏輯本身只看命題符號
  function facts(cartTotal, budget) {
    return { H: cartTotal > 0, W: cartTotal <= budget };
  }

  // 知識庫裡的句子，每一句是「模型 → 真/假」；f.B 是 undefined 時 B 未知，不放進 KB
  function kb(f) {
    const s = RULES.map(r => ({ text: r.text, holds: r.holds }));
    s.push({ text: f.H ? 'H' : '¬H', holds: m => m.H === !!f.H });
    s.push({ text: f.W ? 'W' : '¬W', holds: m => m.W === !!f.W });
    if (f.B !== undefined) s.push({ text: f.B ? 'B' : '¬B', holds: m => m.B === !!f.B });
    return s;
  }

  function allModels(symbols) {
    const out = [];
    for (let i = 0; i < (1 << symbols.length); i++) {
      const m = {};
      symbols.forEach((s, j) => { m[s] = !!(i & (1 << j)); });
      out.push(m);
    }
    return out;
  }

  // TT-ENTAILS(KB, α)：α 在所有讓 KB 為真的模型裡都為真
  function ttEntails(sentences, alpha) {
    const models = allModels(SYMBOLS).filter(m => sentences.every(s => s.holds(m)));
    return { models, entails: models.every(alpha) };
  }

  // 前向鏈結：從真的事實出發，規則前提成立就加上結論；回傳推出 C 實際用到的規則（依推出的順序）
  function forwardChain(f) {
    const known = { H: !!f.H, W: !!f.W, B: f.B === true, P: false, C: false };
    const fired = [];
    let changed = true;
    while (changed) {
      changed = false;
      for (const r of RULES) {
        if (!known[r.head] && r.fires(known)) { known[r.head] = true; fired.push(r); changed = true; }
      }
    }
    // 只留推出 C 需要的規則
    const need = new Set(['C']), used = [];
    for (let i = fired.length - 1; i >= 0; i--) {
      const r = fired[i];
      if (!need.has(r.head)) continue;
      used.unshift(r);
      need.delete(r.head);
      r.body.forEach(b => need.add(b));
    }
    return { known, used: known.C ? used.map(r => ({ id: r.id, text: r.text, head: r.head })) : [] };
  }

  function evaluate(f) {
    const sentences = kb(f);
    const r = ttEntails(sentences, m => m.C);
    const fc = forwardChain(f);
    return { symbols: SYMBOLS, facts: f, kbText: sentences.map(s => s.text), models: r.models, entails: r.entails, used: fc.used, known: fc.known };
  }

  // 商店結帳：還不知道愛心桶，B 未知
  function check(cartTotal, budget) { return evaluate(facts(cartTotal, budget)); }

  // 愛心桶：想要的東西放進購物車（H）、自己的點數不夠（¬W），B 由桶裡剩的點數夠不夠補差額決定
  function bucketCheck(bucketEnough) { return evaluate({ H: true, W: false, B: !!bucketEnough }); }

  // 愛心桶怎麼分：差額小的先補，夠才補，補完扣掉，再看下一位（明覺 18:15 第 3 點）
  // students: [{ name, gap }]；回傳依處理順序的 [{ name, gap, before, B, after, short }]
  function allocate(bucket, students) {
    let left = bucket;
    return students.slice().sort((a, b) => a.gap - b.gap).map(s => {
      const before = left, B = left >= s.gap;
      if (B) left -= s.gap;
      return { name: s.name, gap: s.gap, before, B, after: left, short: B ? 0 : s.gap - before };
    });
  }

  return { SYMBOLS, RULES, facts, kb, allModels, ttEntails, forwardChain, evaluate, check, bucketCheck, allocate };
});
