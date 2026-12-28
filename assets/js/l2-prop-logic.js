/* L2 命題邏輯：可不可以結帳（12/28 A4：六位學生和愛心桶共用同一個多規則 KB，明覺核對過）
 * 符號：A = 拿到全勤獎，T = 有 Tiger Paw 點數可以用，H = 購物車裡有東西，W = 沒超過點數，
 *       F = 差額補上（愛心桶加上老師的班級基金），G = 老師確認平常有好表現，C = 可以結帳
 * 規則：R1 A ⇒ T｜R2 T ∧ H ∧ (W ∨ F) ⇒ C｜R3 G ⇒ F
 * 事實：每次結帳放 A、H（或 ¬H）、W（或 ¬W）；愛心桶再加 G。
 * 推論：真值表模型檢查 TT-ENTAILS（Russell & Norvig, AIMA 第 4 版，第 7 章）；
 *       「用了哪幾條規則」由前向鏈結現場算。
 * 六位學生都有 A（全勤獎典禮是這一關的開場），所以 R1 每次都成立，它不分辨任何人；分辨的是 W 和 G。
 */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.L2PropLogic = factory();
})(typeof self !== 'undefined' ? self : this, function () {
  const SYMBOLS = ['A', 'T', 'H', 'W', 'F', 'G', 'C'];

  const RULES = [
    { id: 'R1', text: 'A ⇒ T', head: 'T', fires: k => k.A, holds: m => !m.A || m.T },
    { id: 'R2', text: 'T ∧ H ∧ (W ∨ F) ⇒ C', head: 'C', fires: k => k.T && k.H && (k.W || k.F), holds: m => !(m.T && m.H && (m.W || m.F)) || m.C },
    { id: 'R3', text: 'G ⇒ F', head: 'F', fires: k => k.G, holds: m => !m.G || m.F }
  ];

  // 算術只用來決定事實的真假；邏輯本身只看命題符號
  function facts(cartTotal, budget) {
    return { A: true, H: cartTotal > 0, W: cartTotal <= budget };
  }

  // 知識庫裡的句子，每一句是「模型 → 真/假」
  function kb(f) {
    const s = RULES.map(r => ({ text: r.text, holds: r.holds }));
    s.push({ text: f.A === false ? '¬A' : 'A', holds: m => m.A === (f.A !== false) });
    s.push({ text: f.H ? 'H' : '¬H', holds: m => m.H === f.H });
    s.push({ text: f.W ? 'W' : '¬W', holds: m => m.W === f.W });
    if (f.G) s.push({ text: 'G', holds: m => m.G });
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
    const known = { A: f.A !== false, H: !!f.H, W: !!f.W, G: !!f.G, T: false, F: false, C: false };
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
      if (r.id === 'R1') need.add('A');
      if (r.id === 'R2') { need.add('T'); need.add('H'); if (known.W) need.add('W'); else need.add('F'); }
      if (r.id === 'R3') need.add('G');
    }
    return { known, used: known.C ? used.map(r => ({ id: r.id, text: r.text, head: r.head })) : [] };
  }

  function evaluate(f) {
    const sentences = kb(f);
    const r = ttEntails(sentences, m => m.C);
    const fc = forwardChain(f);
    return { symbols: SYMBOLS, facts: f, kbText: sentences.map(s => s.text), models: r.models, entails: r.entails, used: fc.used, known: fc.known };
  }

  function check(cartTotal, budget) { return evaluate(facts(cartTotal, budget)); }

  // 愛心桶：Marcus、Mai 買想要的東西，購物車有東西、點數不夠（¬W）；加 G 之前 C 推不出，加 G 之後 KB ⊨ C
  function bucketCheck(withG) { return evaluate({ A: true, H: true, W: false, G: !!withG }); }

  return { SYMBOLS, RULES, facts, kb, allModels, ttEntails, forwardChain, evaluate, check, bucketCheck };
});
