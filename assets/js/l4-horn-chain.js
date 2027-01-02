// L4 Horn 鏈結：同一個 Horn 知識庫，兩種推法。
//   前向鏈結 PL-FC-ENTAILS?（AIMA 4th ed. §7.5.4, Fig. 7.15）：從已知事實往前推，推到目標或推不動為止。
//   反向鏈結 PL-BC（AIMA 4th ed. §7.5.4）：從目標往回找，找哪條規則能推出它，再把規則的前提當成新的子目標，
//   一路找到已知的感知事實。
// 知識庫只放 Horn 子句（每條最多一個結論）。微風、謠言氣息、雜音「有」的時候，結論是「旁邊某一格有危害」，
// 是析取式，不是 Horn 子句，所以不放進來；那一類推論要用消解法（resolution）。
// 「沒有危險」用一個命題符號 NotDanger(x,y) 表示，不是 ¬Danger(x,y)，這樣每條子句都是確定子句（definite clause）。
(function (root) {
  'use strict';

  const key = (x, y) => x + ',' + y;
  const S = {
    visited:  (x, y) => 'Visited(' + key(x, y) + ')',
    noBreeze: (x, y) => 'NoBreeze(' + key(x, y) + ')',
    noStench: (x, y) => 'NoStench(' + key(x, y) + ')',
    noMurmur: (x, y) => 'NoMurmur(' + key(x, y) + ')',
    notDanger:  (x, y) => 'NotDanger(' + key(x, y) + ')',
    notRumor:   (x, y) => 'NotRumor(' + key(x, y) + ')',
    notBarrier: (x, y) => 'NotBarrier(' + key(x, y) + ')',
    safe:     (x, y) => 'Safe(' + key(x, y) + ')',
    cleared: 'RumorCleared'
  };

  function neighborsOf(x, y, n) {
    const out = [];
    if (x > 1) out.push([x - 1, y]);
    if (x < n) out.push([x + 1, y]);
    if (y > 1) out.push([x, y - 1]);
    if (y < n) out.push([x, y + 1]);
    return out;
  }

  // visited: [{x, y, breeze, stench, murmur}]，只用玩家真的走過、真的感覺到的東西
  // ruledOutRumor: 用澄清寶物試過、確定不是謠言源的格子 [{x, y}]
  function buildHornKB(visited, n, rumorCleared, ruledOutRumor) {
    const facts = new Set();
    const rules = [];
    for (const v of visited) {
      facts.add(S.visited(v.x, v.y));
      if (!v.breeze) facts.add(S.noBreeze(v.x, v.y));
      if (!v.stench) facts.add(S.noStench(v.x, v.y));
      if (!v.murmur) facts.add(S.noMurmur(v.x, v.y));
    }
    if (rumorCleared) facts.add(S.cleared);
    for (const c of ruledOutRumor || []) facts.add(S.notRumor(c.x, c.y));
    // 規則是整張地圖都適用的公理，跟玩家走到哪裡無關
    for (let x = 1; x <= n; x++) for (let y = 1; y <= n; y++) {
      // 旁邊一格沒有微風、謠言氣息、雜音 ⇒ 這一格沒有那種危害
      for (const [i, j] of neighborsOf(x, y, n)) {
        rules.push({ body: [S.noBreeze(i, j)], head: S.notDanger(x, y),  kind: 'percept' });
        rules.push({ body: [S.noStench(i, j)], head: S.notRumor(x, y),   kind: 'percept' });
        rules.push({ body: [S.noMurmur(i, j)], head: S.notBarrier(x, y), kind: 'percept' });
      }
      // 站過的格子就沒有三種危害
      rules.push({ body: [S.visited(x, y)], head: S.notDanger(x, y),  kind: 'visited' });
      rules.push({ body: [S.visited(x, y)], head: S.notRumor(x, y),   kind: 'visited' });
      rules.push({ body: [S.visited(x, y)], head: S.notBarrier(x, y), kind: 'visited' });
      // 謠言源被澄清寶物清掉之後，全圖都沒有謠言源
      rules.push({ body: [S.cleared], head: S.notRumor(x, y), kind: 'cleared' });
      // 三種危害都排除了才安全
      rules.push({ body: [S.notDanger(x, y), S.notRumor(x, y), S.notBarrier(x, y)], head: S.safe(x, y), kind: 'safe' });
    }
    return { facts, rules, n };
  }

  // PL-FC-ENTAILS?：每條規則記住還差幾個前提（count），agenda 放剛知道為真的符號
  function forwardChain(kb, q) {
    const count = kb.rules.map(r => r.body.length);
    const inferred = new Set();
    const agenda = [...kb.facts];
    const byBody = new Map();
    kb.rules.forEach((r, i) => r.body.forEach(b => {
      if (!byBody.has(b)) byBody.set(b, []);
      byBody.get(b).push(i);
    }));
    const trace = [...kb.facts].map(f => ({ sym: f, rule: null }));
    const known = new Set(kb.facts);
    let pops = 0;
    while (agenda.length) {
      const p = agenda.shift();
      pops++;
      if (p === q) return { entailed: true, trace, pops, derived: known.size };
      if (inferred.has(p)) continue;
      inferred.add(p);
      for (const i of byBody.get(p) || []) {
        if (--count[i] === 0) {
          const h = kb.rules[i].head;
          if (!known.has(h)) {
            known.add(h);
            trace.push({ sym: h, rule: kb.rules[i] });
            agenda.push(h);
          }
        }
      }
    }
    return { entailed: known.has(q), trace, pops, derived: known.size };
  }

  // PL-BC：AND-OR 搜尋。OR：找一條結論是目標的規則；AND：規則的每個前提都要證出來
  function backwardChain(kb, q) {
    const byHead = new Map();
    kb.rules.forEach(r => {
      if (!byHead.has(r.head)) byHead.set(r.head, []);
      byHead.get(r.head).push(r);
    });
    const steps = [];
    const proved = new Map();   // 已經證過的子目標，不重找
    let goals = 0;
    function prove(g, depth, path) {
      goals++;
      const node = { sym: g, ok: false, fact: false, rule: null, children: [], failedRules: 0, again: false, loop: false };
      steps.push({ t: 'goal', sym: g, depth });
      if (kb.facts.has(g)) { steps.push({ t: 'fact', sym: g, depth }); node.ok = node.fact = true; return node; }
      if (proved.has(g)) {
        steps.push({ t: proved.get(g) ? 'again-yes' : 'again-no', sym: g, depth });
        node.ok = proved.get(g); node.again = true; return node;
      }
      if (path.has(g)) { steps.push({ t: 'loop', sym: g, depth }); node.loop = true; return node; }
      path.add(g);
      const rules = byHead.get(g) || [];
      for (const r of rules) {
        steps.push({ t: 'rule', sym: g, rule: r, depth });
        const kids = [];
        let all = true;
        for (const b of r.body) {          // AND：一個前提證不出就換下一條規則
          const k = prove(b, depth + 1, path);
          kids.push(k);
          if (!k.ok) { all = false; break; }
        }
        if (all) { node.ok = true; node.rule = r; node.children = kids; break; }
        node.failedRules++;
        node.lastFail = { rule: r, children: kids };
        (node.fails || (node.fails = [])).push({ rule: r, children: kids });
        steps.push({ t: 'rule-fail', sym: g, rule: r, depth });
      }
      path.delete(g);
      proved.set(g, node.ok);
      node.norule = rules.length === 0;
      steps.push({ t: node.ok ? 'yes' : 'no', sym: g, depth, norule: node.norule });
      return node;
    }
    const tree = prove(q, 0, new Set());
    return { entailed: tree.ok, tree, steps, goals };
  }

  // 同一個 Horn 知識庫寫成子句（給消解法用）：A ∧ B ⇒ C  →  ¬A ∨ ¬B ∨ C
  function toClauses(kb) {
    const cs = [...kb.facts].map(f => [f]);
    for (const r of kb.rules) cs.push([...r.body.map(b => '-' + b), r.head]);
    return cs;
  }

  function ruleText(r) { return r.body.join(' ∧ ') + ' ⇒ ' + r.head; }

  const api = { buildHornKB, forwardChain, backwardChain, toClauses, ruleText, S, neighborsOf };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.L4Horn = api;
})(typeof window !== 'undefined' ? window : this);
