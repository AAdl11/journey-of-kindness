/* L2 命題邏輯：可不可以結帳
 * 符號：H = HasItems（購物車裡有東西），W = WithinBudget（沒超過點數），C = CanCheckout（可以結帳）
 * KB = { H ∧ W ⇒ C, 加上目前 H、W 的真假 }，問 KB ⊨ C 嗎？
 * 推論：真值表模型檢查 TT-ENTAILS（Russell & Norvig, AIMA 第 4 版，第 7 章）。
 */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.L2PropLogic = factory();
})(typeof self !== 'undefined' ? self : this, function () {
  const SYMBOLS = ['H', 'W', 'C'];

  // 算術只用來決定事實的真假；邏輯本身只看命題符號
  function facts(cartTotal, budget) {
    return { H: cartTotal > 0, W: cartTotal <= budget };
  }

  // 知識庫裡的句子，每一句是「模型 → 真/假」
  function kb(f) {
    return [
      { text: 'H ∧ W ⇒ C', holds: m => !(m.H && m.W) || m.C },
      { text: f.H ? 'H' : '¬H', holds: m => m.H === f.H },
      { text: f.W ? 'W' : '¬W', holds: m => m.W === f.W }
    ];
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

  function check(cartTotal, budget) {
    const f = facts(cartTotal, budget);
    const sentences = kb(f);
    const r = ttEntails(sentences, m => m.C);
    return { facts: f, kbText: sentences.map(s => s.text), models: r.models, entails: r.entails };
  }

  // 愛心桶：買想要的東西時，H = 購物車裡有東西，W = 沒超過點數，
  // F = 差額補上（愛心桶加上老師的班級基金），G = 老師確認平常有好表現，C = 可以結帳
  // 加 G 之前：KB = { H ∧ (W ∨ F) ⇒ C, H, ¬W }，C 推不出；加 G 和 G ⇒ F 之後，KB ⊨ C。
  function bucketKB(withG) {
    const s = [
      { text: 'H ∧ (W ∨ F) ⇒ C', holds: m => !(m.H && (m.W || m.F)) || m.C },
      { text: 'H', holds: m => m.H },
      { text: '¬W', holds: m => !m.W }
    ];
    if (withG) s.push({ text: 'G', holds: m => m.G }, { text: 'G ⇒ F', holds: m => !m.G || m.F });
    return s;
  }

  function bucketCheck(withG) {
    const symbols = withG ? ['H', 'W', 'F', 'G', 'C'] : ['H', 'W', 'F', 'C'];
    const sentences = bucketKB(withG);
    const models = allModels(symbols).filter(m => sentences.every(x => x.holds(m)));
    return { symbols, kbText: sentences.map(x => x.text), models, entails: models.every(m => m.C) };
  }

  return { SYMBOLS, facts, kb, allModels, ttEntails, check, bucketKB, bucketCheck };
});
