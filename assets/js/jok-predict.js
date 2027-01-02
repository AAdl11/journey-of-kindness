/* 預測題（12/28 B，明暺 12/28 定案）：判決或重算之前先猜一次。
 * 規則：每次遊玩（這一頁載入一次）只能答一次；第一次就答對才給這一關的金幣；答錯照常往下走。
 * 正解由各關現場算好再傳進來，這裡只負責畫面和記錄。
 *
 * JokPredict.ask({
 *   id:       'l6-marcus'            // 同一題在這次遊玩只問一次
 *   level:    6                      // 答對時 JokCoins.earn(level)
 *   lang:     'zh' | 'en' | 'es'
 *   question: { zh, en, es }
 *   options:  [{ id, label: { zh, en, es } }]
 *   correct:  option id
 *   feedback: (chosenId, isRight, lang) => 文字
 *   onDone:   (result) => 關掉之後接著走原本的流程
 * })
 */
(function (root) {
  'use strict';
  const UI = { cont: { zh: '繼續', en: 'Continue', es: 'Continuar' } };
  const answered = {};
  const open = {};

  function L(lang) {
    const s = String(lang || 'en').toLowerCase();
    return s.indexOf('zh') === 0 ? 'zh' : s.indexOf('es') === 0 ? 'es' : 'en';
  }
  function pick(o, l) { return (o && (o[l] || o.en)) || ''; }

  // 只算結果，不碰畫面（測試用）
  function grade(opts, chosen) {
    return { id: opts.id, chosen, right: chosen === opts.correct, correct: opts.correct };
  }

  function ask(opts) {
    if (answered[opts.id]) { if (opts.onDone) opts.onDone(answered[opts.id]); return null; }
    if (typeof document === 'undefined' || open[opts.id]) return null;
    const l = L(opts.lang);
    const wrap = document.createElement('div');
    wrap.className = 'jok-predict';
    wrap.setAttribute('role', 'dialog');
    wrap.setAttribute('aria-modal', 'true');
    wrap.style.cssText = 'position:fixed;inset:0;z-index:9000;background:rgba(15,23,42,.72);display:flex;align-items:center;justify-content:center;padding:16px;box-sizing:border-box;';
    const card = document.createElement('div');
    card.style.cssText = 'background:#fff;color:#1f2937;border-radius:16px;max-width:440px;width:100%;max-height:90vh;overflow:auto;padding:18px;box-sizing:border-box;font-size:16px;line-height:1.5;box-shadow:0 10px 30px rgba(0,0,0,.35);';
    const q = document.createElement('p');
    q.className = 'jok-predict-q';
    q.style.cssText = 'font-weight:700;margin:0 0 12px;';
    q.textContent = '🔮 ' + pick(opts.question, l);
    card.appendChild(q);
    const list = document.createElement('div');
    list.style.cssText = 'display:flex;flex-direction:column;gap:8px;';
    const fb = document.createElement('p');
    fb.className = 'jok-predict-feedback';
    fb.style.cssText = 'margin:12px 0 0;display:none;';
    const btns = opts.options.map(o => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'jok-predict-opt';
      b.dataset.opt = o.id;
      b.textContent = pick(o.label, l);
      b.style.cssText = 'text-align:left;padding:10px 12px;border-radius:10px;border:2px solid #cbd5e1;background:#f8fafc;color:#1f2937;font-size:15px;cursor:pointer;white-space:normal;';
      b.addEventListener('click', () => choose(o.id));
      list.appendChild(b);
      return b;
    });
    card.appendChild(list);
    card.appendChild(fb);
    const go = document.createElement('button');
    go.type = 'button';
    go.className = 'jok-predict-continue';
    go.textContent = pick(UI.cont, l);
    go.style.cssText = 'display:none;margin-top:14px;width:100%;padding:10px;border-radius:10px;border:0;background:#4f46e5;color:#fff;font-weight:700;font-size:16px;cursor:pointer;';
    card.appendChild(go);
    wrap.appendChild(card);
    document.body.appendChild(wrap);
    open[opts.id] = true;

    function choose(id) {
      if (answered[opts.id]) return;
      const r = grade(opts, id);
      answered[opts.id] = r;
      btns.forEach(b => {
        b.disabled = true;
        b.style.cursor = 'default';
        if (b.dataset.opt === opts.correct) { b.style.borderColor = '#16a34a'; b.style.background = '#dcfce7'; }
        else if (b.dataset.opt === id) { b.style.borderColor = '#dc2626'; b.style.background = '#fee2e2'; }
      });
      fb.textContent = (r.right ? '✅ ' : '💡 ') + opts.feedback(id, r.right, l);
      fb.style.display = 'block';
      go.style.display = 'block';
      if (r.right && opts.level && root.JokCoins) root.JokCoins.earn(opts.level, l);
    }
    go.addEventListener('click', () => { wrap.remove(); delete open[opts.id]; if (opts.onDone) opts.onDone(answered[opts.id]); });
    return wrap;
  }

  const api = { ask, grade, answered, UI };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.JokPredict = api;
})(typeof window !== 'undefined' ? window : this);
