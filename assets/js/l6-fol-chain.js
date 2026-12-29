// L6 一階邏輯前向鏈結：FOL-FC-ASK（AIMA 4th ed. §9.3），只處理確定子句（definite clause），沒有函數符號。
// 事實和規則都是資料；畫面上的判決、TELL 之後的新結論都由這裡現場推出來，不寫死在頁面上。
//
// 這個模組只回答兩種結果：「推得出」或「推不出」。
// 「推不出」不等於「為假」。系統把推不出當成不符合，是封閉世界假設（closed-world assumption），
// 那是 systemVerdict() 這個「系統的做法」，不是邏輯本身的結論；這兩件事在程式裡分開放。
(function (root) {
  'use strict';

  // 原子式寫成陣列：['Registered', 'Lily']。以 ? 開頭的參數是變數，例如 '?x'。
  const isVar = (t) => typeof t === 'string' && t.charAt(0) === '?';
  const show = (atom) => atom[0] + '(' + atom.slice(1).join(', ') + ')';

  // 第六關的知識庫：三位申請者的資料，加上系統的兩條規則。
  const DEFAULT_KB = {
    facts: [
      ['Registered', 'Lily'], ['Completed', 'Lily'], ['HighMotivation', 'Lily'],
      ['Registered', 'DeShawn'], ['Completed', 'DeShawn'], ['MotivationScore', 'DeShawn', 'LOW'],
      ['Registered', 'Marcus']
    ],
    rules: [
      { id: 'eligible', body: [['Registered', '?x'], ['Completed', '?x']], head: ['Eligible', '?x'] },
      { id: 'admitted', body: [['Eligible', '?x'], ['HighMotivation', '?x']], head: ['Admitted', '?x'] }
    ]
  };

  function cloneKB(kb) {
    return {
      facts: kb.facts.map(f => f.slice()),
      rules: kb.rules.map(r => ({ id: r.id, body: r.body.map(a => a.slice()), head: r.head.slice() }))
    };
  }

  // 合一：只有常數和變數，沒有函數符號，所以不用 occurs check。
  function unifyAtom(pattern, fact, theta) {
    if (pattern.length !== fact.length || pattern[0] !== fact[0]) return null;
    const out = Object.assign({}, theta);
    for (let i = 1; i < pattern.length; i++) {
      const p = isVar(pattern[i]) && out[pattern[i]] !== undefined ? out[pattern[i]] : pattern[i];
      if (isVar(p)) out[p] = fact[i];
      else if (p !== fact[i]) return null;
    }
    return out;
  }
  const subst = (atom, theta) => atom.map((t, i) => (i > 0 && isVar(t) && theta[t] !== undefined) ? theta[t] : t);

  // 找出讓整個前提成立的所有代換
  function matchBody(body, facts, theta) {
    if (!body.length) return [theta];
    const out = [];
    for (const f of facts) {
      const t = unifyAtom(body[0], f, theta);
      if (t) out.push(...matchBody(body.slice(1), facts, t));
    }
    return out;
  }

  // FOL-FC-ASK：一輪一輪用規則推新事實，推不出新的就停（不動點）。
  function forwardChain(kb) {
    const known = new Map(kb.facts.map(f => [show(f), { atom: f, rule: null, from: [] }]));
    const rounds = [];
    let added = true;
    while (added) {
      added = false;
      const facts = [...known.values()].map(k => k.atom);
      const fresh = [];
      for (const r of kb.rules) {
        for (const theta of matchBody(r.body, facts, {})) {
          const h = subst(r.head, theta);
          const key = show(h);
          if (!known.has(key) && !fresh.some(x => x.key === key)) {
            fresh.push({ key, atom: h, rule: r.id, from: r.body.map(b => show(subst(b, theta))) });
          }
        }
      }
      for (const n of fresh) { known.set(n.key, { atom: n.atom, rule: n.rule, from: n.from }); added = true; }
      if (fresh.length) rounds.push(fresh.map(n => ({ atom: n.key, rule: n.rule, from: n.from })));
    }
    return { known, rounds };
  }

  // 推得出 / 推不出。這裡沒有「為假」。
  function ask(kb, atom) {
    return forwardChain(kb).known.has(show(atom)) ? 'derivable' : 'not-derivable';
  }

  function isFact(kb, atom) {
    const key = show(atom);
    return kb.facts.some(f => show(f) === key);
  }

  // 目標推不出時，缺的是哪幾個「知識庫裡要有的事實」。
  // 推導出來的原子會往它的規則再找下去，直到碰到沒有規則能推出的原子為止。
  function missingFacts(kb, goal, chained) {
    const fc = chained || forwardChain(kb);
    const out = [];
    const seen = new Set();
    (function need(atom) {
      const key = show(atom);
      if (fc.known.has(key) || seen.has(key)) return;
      seen.add(key);
      const rules = kb.rules.filter(r => unifyAtom(r.head, atom, {}));
      if (!rules.length) { out.push(key); return; }
      // 只有一條規則能推出它時，逐一找前提裡缺的；有好幾條時，列在目標本身（不替系統挑規則）
      if (rules.length > 1) { out.push(key); return; }
      const theta = unifyAtom(rules[0].head, atom, {});
      for (const b of rules[0].body) need(subst(b, theta));
    })(goal);
    return out;
  }

  // 系統的做法（不是邏輯）：
  //   推得出 Admitted(x) → 錄取
  //   推得出 Eligible(x)，推不出 Admitted(x) → 待定
  //   推不出 Eligible(x) → 系統用封閉世界假設當成不符合 → 拒絕
  function systemVerdict(kb, person) {
    const fc = forwardChain(kb);
    const eligible = fc.known.has(show(['Eligible', person]));
    const admitted = fc.known.has(show(['Admitted', person]));
    let status = 'rejected';
    if (admitted) status = 'admitted';
    else if (eligible) status = 'on-hold';
    return {
      person,
      status,
      eligible: eligible ? 'derivable' : 'not-derivable',
      admitted: admitted ? 'derivable' : 'not-derivable',
      closedWorld: !eligible,               // 只有被拒絕這一種，是把「推不出」當成「不符合」
      missing: admitted ? [] : missingFacts(kb, ['Admitted', person], fc),
      missingForEligible: eligible ? [] : missingFacts(kb, ['Eligible', person], fc)
    };
  }

  // TELL(KB, 事實)：回傳加了這個事實的新知識庫，原本的不動。
  function tell(kb, atom) {
    const next = cloneKB(kb);
    if (!isFact(next, atom)) next.facts.push(atom.slice());
    return next;
  }


  // ===== 畫面文字：由上面的推理結果組出來，頁面只負責放進對應的位置 =====
  const TEXT = {
    derivable:    { zh: '推得出 ✓', en: 'derivable ✓', es: 'derivable ✓' },
    notDerivable: { zh: '推不出', en: 'not derivable', es: 'no derivable' },
    cwa:          { zh: '系統當成 FALSE ✗', en: 'the system treats it as FALSE ✗', es: 'el sistema lo toma como FALSE ✗' },
    missing:      { zh: '缺', en: 'missing', es: 'falta' },
    rulesTitle:   { zh: '系統規則', en: 'System Rules', es: 'Reglas del sistema' },
    status: {
      admitted: { zh: '錄取', en: 'ADMITTED', es: { f: 'ADMITIDA', m: 'ADMITIDO' } },
      'on-hold': { zh: '待定', en: 'ON HOLD', es: 'EN ESPERA' },
      rejected: { zh: '拒絕', en: 'REJECTED', es: { f: 'RECHAZADA', m: 'RECHAZADO' } }
    },
    card: {
      admitted: { icon: '✅', cls: 'text-green-600', zh: '系統判定：錄取', en: 'System: ADMITTED', es: { f: 'Sistema: ADMITIDA', m: 'Sistema: ADMITIDO' } },
      'on-hold': { icon: '🤔', cls: 'text-amber-600', zh: '系統判定：符合資格，還沒錄取', en: 'System: ELIGIBLE, NOT ADMITTED', es: { f: 'Sistema: ELEGIBLE, AÚN NO ADMITIDA', m: 'Sistema: ELEGIBLE, AÚN NO ADMITIDO' } },
      rejected: { icon: '❌', cls: 'text-red-600', zh: '系統判定：不符資格', en: 'System: INELIGIBLE', es: 'Sistema: NO ELEGIBLE' }
    }
  };
  const pick = (o, lang, gender) => {
    const v = o[lang] !== undefined ? o[lang] : o.en;
    return (v && typeof v === 'object') ? (v[gender] || v.m) : v;
  };
  const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  const ruleText = (r) => '∀x ' + r.body.map(show).join(' ∧ ').replace(/\?x/g, 'x') + ' ⇒ ' + show(r.head).replace(/\?x/g, 'x');
  // 中文用全形標點，英文和西文用半形
  const P = (lang) => lang === 'zh' ? { sep: '：', comma: '，', open: '（', close: '）' } : { sep: ': ', comma: ', ', open: ' (', close: ')' };
  const line = (cls, color, text, bold) =>
    '<div class="fol-line ' + cls + '"><span class="' + color + (bold ? ' font-bold' : '') + '">' + esc(text) + '</span></div>';

  // 一個原子式在知識庫裡的樣子：本來就有的事實寫 = TRUE；推得出 / 推不出照實寫
  function atomLine(kb, fc, atom, lang, conclude) {
    const key = show(atom);
    const pre = conclude ? '∴ ' : '';
    if (!conclude && isFact(kb, atom)) return line('fol-true', 'text-green-400', key + ' = TRUE ✓');
    if (fc.known.has(key)) return line('fol-true', 'text-green-400', pre + key + P(lang).sep + pick(TEXT.derivable, lang), conclude);
    return null;
  }

  // 申請者詳情的查詢終端
  function terminalHTML(kb, person, lang) {
    const fc = forwardChain(kb);
    const v = systemVerdict(kb, person);
    const sep = P(lang).sep;
    const out = [];
    for (const a of [['Registered', person], ['Completed', person]]) {
      out.push(atomLine(kb, fc, a, lang, false) ||
        line('fol-false', 'text-red-400', show(a) + sep + pick(TEXT.notDerivable, lang) + ' → ' + pick(TEXT.cwa, lang)));
    }
    // 跟這個人有關、但不在規則裡的資料（例如動機分數），照資料顯示
    kb.facts.filter(f => f[1] === person && f.length > 2)
      .forEach(f => out.push(line('fol-unknown', 'text-amber-400', f[0] + '(' + f[1] + ') = ' + f[2] + ' ⚠️')));
    const el = ['Eligible', person];
    if (v.eligible === 'derivable') {
      out.push(atomLine(kb, fc, el, lang, true));
      const hm = ['HighMotivation', person];
      out.push(atomLine(kb, fc, hm, lang, false) ||
        line('fol-unknown', 'text-amber-400', show(hm) + sep + pick(TEXT.notDerivable, lang)));
      const ad = ['Admitted', person];
      out.push(v.admitted === 'derivable'
        ? atomLine(kb, fc, ad, lang, true)
        : line('fol-unknown', 'text-amber-400', '∴ ' + show(ad) + sep + pick(TEXT.notDerivable, lang) + ' → ' +
            pick(TEXT.status['on-hold'], lang) + P(lang).open + pick(TEXT.missing, lang) + ' ' + v.missing.join(', ') + P(lang).close, true));
    } else {
      out.push(line('fol-false', 'text-red-400', '∴ ' + show(el) + sep + pick(TEXT.notDerivable, lang) + ' → ' + pick(TEXT.cwa, lang), true));
    }
    return out.join('');
  }

  // 系統判決畫面：先列規則，再列每個人的判決
  function judgmentHTML(kb, people, lang, genders) {
    const sep = P(lang).sep;
    const out = ['<p class="text-blue-300 text-sm mb-2">// ' + esc(pick(TEXT.rulesTitle, lang)) + '</p>'];
    kb.rules.forEach(r => out.push('<div class="fol-line fol-rule mb-1"><span class="text-cyan-300">' + esc(ruleText(r)) + '</span></div>'));
    out.push('<div class="mb-3"></div>');
    for (const p of people) {
      const v = systemVerdict(kb, p);
      const st = pick(TEXT.status[v.status], lang, (genders || {})[p]);
      if (v.status === 'admitted') {
        out.push(line('fol-true', 'text-green-400', show(['Admitted', p]) + sep + pick(TEXT.derivable, lang) + ' → ' + st));
      } else if (v.status === 'on-hold') {
        out.push(line('fol-unknown', 'text-amber-400', show(['Eligible', p]) + sep + pick(TEXT.derivable, lang) + P(lang).comma +
          show(['Admitted', p]) + sep + pick(TEXT.notDerivable, lang) + ' → ' + st));
      } else {
        out.push(line('fol-false', 'text-red-400', show(['Eligible', p]) + sep + pick(TEXT.notDerivable, lang) + ' → ' +
          pick(TEXT.cwa, lang) + ' → ' + st, true));
      }
    }
    return out.join('');
  }

  // 申請者卡片上的系統判定：字由 systemVerdict 的 status 決定（錄取／符合資格還沒錄取／不符資格），
  // 卡片和三個詳情頁用同一句。gender 只給西文陰陽性用。
  function cardHTML(kb, person, lang, gender) {
    const c = TEXT.card[systemVerdict(kb, person).status];
    return '<span class="' + c.cls + '">' + c.icon + ' ' + esc(pick(c, lang, gender)) + '</span>';
  }

  // TELL 之後的知識庫更新
  function tellHTML(kb, atom, goal, lang) {
    const next = tell(kb, atom);
    const fc = forwardChain(next);
    const sep = P(lang).sep;
    const ok = fc.known.has(show(goal));
    return line('fol-true', 'text-green-400', 'TELL(KB, ' + show(atom) + ') ✓') +
      (ok ? line('fol-true', 'text-green-400', '∴ ' + show(goal) + sep + pick(TEXT.derivable, lang), true)
          : line('fol-false', 'text-red-400', '∴ ' + show(goal) + sep + pick(TEXT.notDerivable, lang), true));
  }

  const view = { TEXT, ruleText, terminalHTML, judgmentHTML, cardHTML, tellHTML };

  const api = { view, DEFAULT_KB, cloneKB, show, forwardChain, ask, isFact, missingFacts, systemVerdict, tell };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.L6Fol = api;
})(typeof window !== 'undefined' ? window : this);
