// 戊一 2（交接板 12/29 15:20）：金幣說明的「分數是這一局的，重玩會重算。」只在有分數的關卡顯示。
// 第六、七關沒有分數，只留「金幣要真的懂了才拿得到，會一直留著。」三語同步。
// 首頁、回饋頁、結尾頁不是關卡，也只說金幣那句；分數那句留到第一個有分數的關卡再說一次。
const fs = require('fs');
const path = require('path');
let pass = 0, fail = 0;
const check = (n, ok) => { if (ok) pass++; else { fail++; console.log('FAIL', n); } };

// ---- 極小的假 DOM，只夠 mountChip 用 ----
function fakeEl(tag) {
  const el = {
    tag, children: [], className: '', textContent: '', style: { cssText: '' }, attrs: {}, listeners: {},
    setAttribute(k, v) { this.attrs[k] = v; },
    appendChild(c) { c.parentNode = this; this.children.push(c); return c; },
    remove() { if (this.parentNode) { const a = this.parentNode.children; a.splice(a.indexOf(this), 1); this.parentNode = null; } },
    addEventListener(t, f) { this.listeners[t] = f; },
    querySelector(sel) {
      const cls = sel.replace(/^\./, '');
      const walk = (n) => { for (const c of n.children) { if (c.className === cls) return c; const r = walk(c); if (r) return r; } return null; };
      return walk(this);
    }
  };
  Object.defineProperty(el, 'innerHTML', {
    set(h) { el.children = []; const m = /class="([^"]+)"/.exec(h); if (m) { const c = fakeEl('span'); c.className = m[1]; el.appendChild(c); } }
  });
  return el;
}
const mem = {};
global.localStorage = { getItem: k => (k in mem ? mem[k] : null), setItem: (k, v) => { mem[k] = String(v); } };
global.document = { createElement: fakeEl, body: fakeEl('body'), documentElement: {} };
global.location = { pathname: '/' };
// jok-coins.js 在 node 裡的 root 是 module.exports，localStorage 要從 root 讀，所以用 vm 給它 window
const vm = require('vm');
const src = fs.readFileSync(path.join(__dirname, '..', 'assets', 'js', 'jok-coins.js'), 'utf8');
function load() {
  const win = { localStorage: global.localStorage };
  const ctx = { window: win, document: global.document, location: global.location, setTimeout, console };
  vm.createContext(ctx);
  vm.runInContext(src, ctx);
  return win.JokCoins;
}
const ZH_COIN = '金幣要真的懂了才拿得到，會一直留著。';
const ZH_SCORE = '分數是這一局的，重玩會重算。';
function mountAt(p, lang) {
  global.location.pathname = p;
  const W = load();
  const slot = fakeEl('div');
  const el = W.mountChip({ mount: slot, getLang: () => lang });
  const note = el.querySelector('.jok-coin-intro');
  return note ? note.textContent : null;
}
function reset() { Object.keys(mem).forEach(k => delete mem[k]); }

// 1. 有分數的關卡：兩句都說（和以前一樣）
['/level2/index.html', '/level3/', '/level4/index.html', '/level5/index.html', '/level8/index.html', '/journey-of-kindness/level2/index.html'].forEach(p => {
  reset();
  check(p + ' 中文兩句', mountAt(p, 'zh') === ZH_COIN + ZH_SCORE);
});
// 2. 第六、七關：只說金幣那句（三語）
['/level6/index.html', '/level7/index.html', '/journey-of-kindness/level7/'].forEach(p => {
  reset(); check(p + ' 中文只說金幣', mountAt(p, 'zh') === ZH_COIN);
  reset(); check(p + ' 英文只說金幣', mountAt(p, 'en') === 'You earn coins only when you truly understand, and they stay with you.');
  reset(); check(p + ' 西文只說金幣', mountAt(p, 'es') === 'Las monedas solo se ganan cuando de verdad entiendes, y se quedan contigo.');
});
// 3. 首頁、回饋頁、結尾頁：只說金幣那句
['/index.html', '/', '/feedback/index.html', '/outro.html'].forEach(p => {
  reset(); check(p + ' 只說金幣', mountAt(p, 'zh') === ZH_COIN);
});
// 4. 先到第七關（只看到金幣那句），再到第二關：第二關只補分數那句；之後不再出現
reset();
check('先第七關', mountAt('/level7/index.html', 'zh') === ZH_COIN);
check('第七關第二次不再說', mountAt('/level7/index.html', 'zh') === null);
check('到第二關補分數那句', mountAt('/level2/index.html', 'en') === 'The score belongs to this run and resets when you replay.');
check('第三關不再說', mountAt('/level3/index.html', 'zh') === null);
// 5. 先到第二關（兩句都看過），再到第六關：什麼都不說
reset();
mountAt('/level2/index.html', 'zh');
check('看過兩句後第六關不說', mountAt('/level6/index.html', 'zh') === null);
// 6. 英西兩句之間有空格，中文沒有
reset();
check('英文兩句', mountAt('/level8/index.html', 'en') === 'You earn coins only when you truly understand, and they stay with you. The score belongs to this run and resets when you replay.');
reset();
check('西文兩句', mountAt('/level5/index.html', 'es') === 'Las monedas solo se ganan cuando de verdad entiendes, y se quedan contigo. Los puntos son de esta partida y se reinician al volver a jugar.');
// 7. 頁面明寫 hasScore 時照它
{
  const W = load();
  check('hasScore:false 蓋過網址', W.pageHasScore({ hasScore: false }, '/level2/') === false);
  check('level:6 沒分數', W.pageHasScore({ level: 6 }, '/') === false);
  check('level:4 有分數', W.pageHasScore({ level: 4 }, '/') === true);
  check('level10 不算 level1', W.levelOf('/level10/') === null);
  check('第六、七關不在有分數的清單', W.SCORE_LEVELS.indexOf('6') < 0 && W.SCORE_LEVELS.indexOf('7') < 0);
}
// 8. 英文新句子沒有破折號
{
  const W = load();
  ['introCoin', 'introScore'].forEach(k => check(k + ' 英文沒有破折號', !/—/.test(W.TEXT[k].en)));
}

console.log(`jok-coins-intro: ${pass} pass, ${fail} fail`);
process.exit(fail ? 1 : 0);
