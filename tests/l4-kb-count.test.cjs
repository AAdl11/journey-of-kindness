// 戊一 5（L4）：「知識庫 N 條（事實和推出的結論）」的 N 只算事實和推出的結論。
// 反向鏈結證出一格時的紀錄（以前寫成 BC_Proved(x,y) 放進知識庫）不算進去，另外記在 agent.bcProved，
// 結算畫面用「反向鏈結證出」單獨顯示。畫面上每個知識庫數字都要等於這個數。
'use strict';
const assert = require('assert');
const fs = require('fs');
const path = require('path');
const vm = require('vm');

class FakeClassList {
  constructor() { this.names = new Set(); }
  add(...n) { n.forEach(x => this.names.add(x)); }
  remove(...n) { n.forEach(x => this.names.delete(x)); }
  toggle(name, force) { const next = force === undefined ? !this.names.has(name) : !!force; next ? this.names.add(name) : this.names.delete(name); return next; }
  contains(n) { return this.names.has(n); }
}
class FakeElement {
  constructor(id) { this.id = id; this.style = {}; this.dataset = {}; this.attributes = {}; this.classList = new FakeClassList(); this.textContent = ''; this.innerHTML = ''; this.disabled = false; }
  setAttribute(k, v) { this.attributes[k] = String(v); }
  getAttribute(k) { return this.attributes[k] || null; }
  appendChild() {} play() { return Promise.resolve(); } pause() {}
}
const elements = new Map();
const getElement = id => { if (!elements.has(id)) elements.set(id, new FakeElement(id)); return elements.get(id); };
const document = { getElementById: getElement, querySelectorAll() { return []; }, addEventListener() {}, body: new FakeElement('body') };
const localStorage = { data: new Map(), getItem(k) { return this.data.has(k) ? this.data.get(k) : null; }, setItem(k, v) { this.data.set(k, String(v)); } };
const window = { document, localStorage, location: { href: '' }, addEventListener() {} };
const ctx = vm.createContext({
  console: { log() {}, error: console.error }, document, window, localStorage,
  Math, Set, Array, Object, JSON, Date, RegExp, Promise,
  setTimeout() { return 0; }, clearTimeout() {}, setInterval() { return 0; }, clearInterval() {}, confetti() {}
});
const html = fs.readFileSync(path.join(__dirname, '..', 'level4', 'index.html'), 'utf8');
const scripts = [...html.matchAll(/<script(?:\s[^>]*)?>([\s\S]*?)<\/script>/gi)].map(m => m[1]).filter(s => s.includes('CONFIGURATION'));
assert.strictEqual(scripts.length, 1, 'expected one Level 4 game script');
ctx.L4Horn = require(path.join(__dirname, '..', 'assets', 'js', 'l4-horn-chain.js'));
vm.runInContext(scripts[0], ctx, { filename: 'level4/index.html' });
const run = code => vm.runInContext(code, ctx);

// 只有事實（感知、走過）和推出的結論（NotDanger／NotRumor／NotBarrier／Safe）可以進知識庫
const ALLOWED = /^(Visited|Safe|NoBreeze|Breeze|NoStench|Stench|NoMurmur|Murmur|NotDanger|NotRumor|NotBarrier|RumorCleared|ClarityMiss)\(\d+,\d+\)$/;
assert(!/addFact\(`BC_/.test(html), 'no bookkeeping entry is written into the KB');

let worlds = 0, proofs = 0;
for (let tries = 0; tries < 400 && worlds < 25; tries++) {
  run('newRandomWorld()');
  // 只為測試：用世界真相挑一條安全的第一步（遊戲本身不偷看）
  const step = run(`(() => {
    const bad = (x, y) => world.dangerZones.some(d => d.x === x && d.y === y)
      || (world.barrierPos.x === x && world.barrierPos.y === y)
      || (world.wumpusPos && world.wumpusPos.x === x && world.wumpusPos.y === y);
    if (!bad(2, 1)) return [1, 0];
    if (!bad(1, 2)) return [0, 1];
    return null;
  })()`);
  if (!step) continue;
  run(`movePlayer(${step[0]}, ${step[1]})`);
  const kb = run('[...agent.kb]');
  const bc = run('agent.bcProved.size');
  proofs += bc;
  for (const f of kb) assert(ALLOWED.test(f), 'KB holds only facts and derived conclusions, found ' + f);
  assert.strictEqual(String(getElement('kb-display').textContent), String(kb.length), 'top KB number = facts + derived');
  assert(!/BC_/.test(getElement('kb-facts-display').innerHTML), 'KB list shows no bookkeeping entry');
  worlds++;
}
assert(worlds >= 10, 'walked enough worlds (' + worlds + ')');
assert(proofs > 0, 'backward chaining proved cells along the way (' + proofs + '), still counted separately');

// 結算選單、結算訊息、失敗訊息都用同一個數（agent.kb.size，裡面已經沒有紀錄項）
assert(/const kbCount = agent\.kb\.size;/.test(html), 'completion uses the KB size');
assert(/_kb\s*= agent\.kb\.size/.test(html), 'failure message uses the KB size');
run("currentLang = 'zh'; showCompletionMenu({ steps: 6, safe: 8, bc: 5, kb: agent.kb.size, bonus: 88 })");
assert(getElement('completion-stats').textContent.includes(String(run('agent.kb.size'))), 'completion menu shows the same number');

// 標籤（戊一文字）：說清楚這個數含推出的結論；規則清單列出前向鏈結用到的全部規則類別
for (const lab of ['知識庫 ${kbCount} 條（事實和推出的結論）', 'KB entries: ${kbCount} (facts and derived)', 'Entradas en la KB: ${kbCount} (hechos y conclusiones derivadas)',
                   '知識庫 ${stats.kb} 條（事實和推出的結論）', 'KB entries: ${stats.kb} (facts and derived)', 'Entradas en la KB: ${stats.kb} (hechos y conclusiones derivadas)',
                   '知識庫 ${_kb} 條（事實和推出的結論）', 'KB entries: ${_kb} (facts and derived)', 'entradas en la KB: ${_kb} (hechos y conclusiones derivadas)']) {
  assert(html.includes(lab), 'label: ' + lab);
}
assert(!/KB facts:|Hechos KB:|hechos en la KB\.|Hechos en la KB:/.test(html), 'old "KB facts" labels are gone');
const box = html.match(/<div class="formula-box mono"[\s\S]*?<\/div>/)[0].replace(/<sub>([^<]*)<\/sub>/g, '_$1');
const kinds = { percept: 0, visited: 0, cleared: 0, safe: 0 };
for (const r of run('hornKB().rules')) kinds[r.kind]++;
assert(Object.values(kinds).every(n => n > 0), 'Horn KB uses four rule kinds');
for (const rule of ['NotDanger_x,y ∧ NotRumor_x,y ∧ NotBarrier_x,y ⇒ Safe_x,y', 'NoBreeze_a ⇒ NotDanger_x,y', 'NoStench_b ⇒ NotRumor_x,y', 'NoMurmur_c ⇒ NotBarrier_x,y',
                    'Visited_x,y ⇒ NotDanger_x,y', 'Visited_x,y ⇒ NotRumor_x,y', 'Visited_x,y ⇒ NotBarrier_x,y', 'RumorCleared ⇒ NotRumor_x,y']) {
  assert(box.includes(rule), 'rule list shows ' + rule);
}

console.log(`l4-kb-count: PASS (${worlds} worlds, ${proofs} backward-chaining proofs kept outside the KB)`);
