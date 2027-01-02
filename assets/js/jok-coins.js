// 金幣錢包（12/28 B3）：八關共用 localStorage 的 jok_progress，最多 10 枚。
//   第一關 4 枚：沿用 levels["1"].passed 的四個考驗，一個考驗一枚。
//   第二、三、四、五、六、八關各 1 枚：levels[N].coin === true。第七關不給。
//   每關只給一次。金幣要真的懂了才拿得到，會一直留著；分數是這一局的，重玩會重算，兩者分開放。
//   開場說明的分數那句只在有分數的關卡出現（戊一 2）。
// 第八關以前有兩個存放位置（jok_progress.l8 和 levels["8"]），讀的時候合併成 levels["8"]。
(function (root) {
  'use strict';

  const KEY = 'jok_progress';
  const MAX = 10;
  const L1_MODES = ['break', 'predict', 'race', 'tune'];
  const ONE_COIN_LEVELS = ['2', '3', '4', '5', '6', '8'];
  // 戊一 2：有分數的關卡。第六、七關沒有分數；首頁、回饋頁、結尾頁不是關卡，也沒有分數。
  const SCORE_LEVELS = ['1', '2', '3', '4', '5', '8'];

  const TEXT = {
    chip:   { zh: '🪙 金幣：{n}', en: '🪙 Coins: {n}', es: '🪙 Monedas: {n}' },
    outOf:  { zh: '🪙 金幣：{n}／{max}', en: '🪙 Coins: {n}/{max}', es: '🪙 Monedas: {n}/{max}' },
    earned: { zh: '🪙 +1 金幣（金幣：{n}）', en: '🪙 +1 coin (Coins: {n})', es: '🪙 +1 moneda (Monedas: {n})' },
    // 戊一 2：說明分兩句。金幣那句每一頁都可以出現；分數那句只在有分數的關卡出現（第六、七關沒有分數）。
    introCoin: {
      zh: '金幣要真的懂了才拿得到，會一直留著。',
      en: 'You earn coins only when you truly understand, and they stay with you.',
      es: 'Las monedas solo se ganan cuando de verdad entiendes, y se quedan contigo.'
    },
    introScore: {
      zh: '分數是這一局的，重玩會重算。',
      en: 'The score belongs to this run and resets when you replay.',
      es: 'Los puntos son de esta partida y se reinician al volver a jugar.'
    },
    introJoin: { zh: '', en: ' ', es: ' ' },
    needFmt: {
      zh: '集滿 {n} 枚開啟，目前 {m} 枚',
      en: 'Opens at {n} coins. You have {m}.',
      es: 'Se abre con {n} monedas. Tienes {m}.'
    }
  };

  function memoryStorage() {
    const m = {};
    return { getItem: k => (k in m ? m[k] : null), setItem: (k, v) => { m[k] = String(v); } };
  }
  let fallback = null;
  function store(s) {
    if (s) return s;
    try { if (root.localStorage) { root.localStorage.getItem(KEY); return root.localStorage; } } catch (e) {}
    return fallback || (fallback = memoryStorage());
  }

  function read(s) {
    let p;
    try { p = JSON.parse(store(s).getItem(KEY) || '{}'); } catch (e) { p = {}; }
    if (!p || typeof p !== 'object' || Array.isArray(p)) p = {};
    if (!p.levels || typeof p.levels !== 'object' || Array.isArray(p.levels)) p.levels = {};
    // 第八關的舊位置併進 levels["8"]
    if (p.l8 && typeof p.l8 === 'object') {
      p.levels['8'] = Object.assign({}, p.l8, p.levels['8'] || {});
      delete p.l8;
    }
    return p;
  }
  function write(p, s) {
    try { store(s).setItem(KEY, JSON.stringify(p)); return true; } catch (e) { return false; }
  }

  function l1Count(p) {
    const passed = (p.levels['1'] && p.levels['1'].passed) || {};
    return L1_MODES.filter(m => passed[m] === true).length;
  }
  function breakdown(s) {
    const p = read(s);
    const out = { '1': l1Count(p) };
    ONE_COIN_LEVELS.forEach(l => { out[l] = (p.levels[l] && p.levels[l].coin === true) ? 1 : 0; });
    return out;
  }
  function total(s) {
    const b = breakdown(s);
    return Math.min(MAX, Object.keys(b).reduce((a, k) => a + b[k], 0));
  }
  function has(level, s) {
    level = String(level);
    if (level === '1') return l1Count(read(s)) > 0;
    const p = read(s);
    return !!(p.levels[level] && p.levels[level].coin === true);
  }

  // 給第二到八關的那一枚；已經給過就回 false，不會重複給
  function award(level, s) {
    level = String(level);
    if (ONE_COIN_LEVELS.indexOf(level) < 0) return false;
    const p = read(s);
    const L = p.levels[level] = Object.assign({}, p.levels[level] || {});
    if (L.coin === true) return false;
    L.coin = true;
    L.coinAt = new Date().toISOString();
    p.version = p.version || 1;
    return write(p, s);
  }

  // 第八關兩個存放位置統一：把 levels["8"] 的欄位合併寫回，舊的 l8 拿掉
  function saveLevel(level, patch, s) {
    const p = read(s);
    level = String(level);
    p.levels[level] = Object.assign({}, p.levels[level] || {}, patch);
    return write(p, s);
  }
  function getLevel(level, s) {
    return read(s).levels[String(level)] || {};
  }

  function introSeen(s) { return read(s).coinIntroSeen === true; }
  function markIntroSeen(s) { const p = read(s); p.coinIntroSeen = true; return write(p, s); }
  // 分數那句另外記：第一次在沒有分數的頁面看到說明時，分數那句不出現，留到第一個有分數的關卡再說一次
  function scoreIntroSeen(s) { return read(s).scoreIntroSeen === true; }
  function markScoreIntroSeen(s) { const p = read(s); p.scoreIntroSeen = true; return write(p, s); }

  // 這一頁有沒有分數：opts.hasScore 明寫就照它；不然看網址裡的 /levelN/
  function levelOf(path) {
    const m = /(?:^|\/)level(\d)(?:\/|$)/.exec(String(path || ''));
    return m ? m[1] : null;
  }
  function pageHasScore(opts, path) {
    if (opts && typeof opts.hasScore === 'boolean') return opts.hasScore;
    const lv = (opts && opts.level != null) ? String(opts.level) : levelOf(path);
    return lv !== null && SCORE_LEVELS.indexOf(lv) >= 0;
  }
  // 要說哪幾句：金幣那句沒看過就說；分數那句只在有分數的頁面、而且沒看過時說
  function introParts(hasScore, s) {
    const parts = [];
    if (!introSeen(s)) parts.push('introCoin');
    if (hasScore && !scoreIntroSeen(s)) parts.push('introScore');
    return parts;
  }
  function introText(parts, lang) {
    return parts.map(k => text(k, lang)).join(text('introJoin', lang));
  }

  function fill(t, vars) { return String(t).replace(/\{(\w+)\}/g, (_, k) => (k in vars ? vars[k] : '{' + k + '}')); }
  function text(key, lang, vars) {
    const o = TEXT[key];
    const l = String(lang || 'en').toLowerCase().indexOf('zh') === 0 ? 'zh' : (String(lang).indexOf('es') === 0 ? 'es' : 'en');
    let t = (l in o) ? o[l] : o.en;
    // 英文單複數：1 coin、2 coins
    if (l === 'en' && key === 'needFmt' && vars && Number(vars.n) === 1) t = 'Opens at 1 coin. You have {m}.';
    return fill(t, Object.assign({ max: MAX }, vars || {}));
  }

  // ===== 畫面：一個小標籤，和第一次出現時的說明 =====
  // opts.getLang：回傳目前語言；opts.mount：要放進去的元素（不給就固定在畫面一角）；
  // opts.outOf：顯示「N／10」；opts.style：固定位置時的 CSS
  const chips = [];
  function renderChip(c) {
    const n = total();
    const lang = c.getLang ? c.getLang() : 'en';
    c.el.querySelector('.jok-coin-count').textContent = text(c.outOf ? 'outOf' : 'chip', lang, { n });
    const note = c.el.querySelector('.jok-coin-intro');
    if (note) note.textContent = introText(c.introParts || [], lang);
  }
  function mountChip(opts) {
    if (typeof document === 'undefined') return null;
    opts = opts || {};
    const el = document.createElement('div');
    el.className = 'jok-coin-chip';
    el.setAttribute('role', 'status');
    el.innerHTML = '<span class="jok-coin-count"></span>';
    const base = 'background:rgba(15,23,42,.82);color:#fde68a;border:1px solid rgba(253,230,138,.6);border-radius:999px;padding:4px 10px;font-size:13px;font-weight:700;line-height:1.3;max-width:min(92vw,360px);';
    if (opts.mount) {
      el.style.cssText = 'display:inline-block;' + base + (opts.style || '');
      opts.mount.appendChild(el);
    } else {
      el.style.cssText = 'position:fixed;z-index:60;' + base + (opts.style || 'top:8px;left:8px;');
      document.body.appendChild(el);
    }
    // 第一次在任何一頁看到金幣時，附上一句說明；按一下就收起，以後不再出現。
    // 戊一 2：分數那句只在有分數的關卡附上；在沒有分數的頁面先看過金幣那句的人，到第一個有分數的關卡再看分數那句。
    const parts = introParts(pageHasScore(opts, typeof location !== 'undefined' ? location.pathname : ''));
    if (parts.length) {
      const note = document.createElement('div');
      note.className = 'jok-coin-intro';
      note.style.cssText = 'font-weight:400;font-size:12px;color:#f8fafc;margin-top:4px;white-space:normal;';
      el.style.borderRadius = '12px';
      el.appendChild(note);
      if (parts.indexOf('introCoin') >= 0) markIntroSeen();
      if (parts.indexOf('introScore') >= 0) markScoreIntroSeen();
      el.addEventListener('click', () => { if (note.parentNode) { note.remove(); el.style.borderRadius = '999px'; } }, { once: true });
    }
    const c = { el, getLang: opts.getLang, outOf: !!opts.outOf, introParts: parts };
    chips.push(c);
    // 有些頁面換語言時只改 <html lang>／data-lang，跟著更新
    if (chips.length === 1 && typeof MutationObserver !== 'undefined') {
      new MutationObserver(refresh).observe(document.documentElement, { attributes: true, attributeFilter: ['lang', 'data-lang'] });
    }
    renderChip(c);
    return el;
  }
  function refresh() { chips.forEach(renderChip); }

  // 拿到金幣時的提示（不擋畫面，幾秒後消失）
  function toast(lang) {
    if (typeof document === 'undefined') return;
    const el = document.createElement('div');
    el.className = 'jok-coin-toast';
    el.setAttribute('role', 'status');
    el.textContent = text('earned', lang, { n: total() });
    el.style.cssText = 'position:fixed;left:50%;top:12px;transform:translateX(-50%);z-index:10000;background:#facc15;color:#1f2937;border-radius:999px;padding:8px 16px;font-weight:800;font-size:15px;box-shadow:0 6px 24px rgba(0,0,0,.35);max-width:92vw;text-align:center;';
    document.body.appendChild(el);
    setTimeout(() => el.remove(), 3200);
    refresh();
  }

  // 給一枚並提示；回傳是不是這次才給的
  function earn(level, lang, s) {
    const fresh = award(level, s);
    if (fresh) toast(lang);
    return fresh;
  }

  const api = { KEY, MAX, L1_MODES, ONE_COIN_LEVELS, SCORE_LEVELS, TEXT, read, total, breakdown, has, award, earn, saveLevel, getLevel,
    introSeen, markIntroSeen, scoreIntroSeen, markScoreIntroSeen, levelOf, pageHasScore, introParts, introText,
    text, mountChip, refresh, toast };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.JokCoins = api;
})(typeof window !== 'undefined' ? window : this);
