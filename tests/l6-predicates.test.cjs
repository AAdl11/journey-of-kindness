// L6 一致性測試：判決由 assets/js/l6-fol-chain.js 現場推，頁面上沒有寫死的判決。
// 改一個事實，模組推出來的判決和畫面文字都要跟著變。
const fs = require('fs');
const path = require('path');
const F = require('../assets/js/l6-fol-chain.js');
const html = fs.readFileSync(path.join(__dirname, '..', 'level6', 'index.html'), 'utf8');
let pass = 0, fail = 0;
function check(name, ok) { if (ok) { pass++; } else { fail++; console.log('FAIL', name); } }
const text = (h) => h.replace(/<[^>]+>/g, ' ').replace(/&gt;/g, '>').replace(/\s+/g, ' ');

// 規則寫法：頁面上的 ∀x 規則和模組裡的第一條規則一字不差
const RULE = '∀x Registered(x) ∧ Completed(x) ⇒ Eligible(x)';
const ruleLines = html.match(/∀x[^<]*/g) || [];
check('至少兩處規則', ruleLines.length >= 2);
ruleLines.forEach((r, i) => check('規則 ' + i + ' 用 ⇒ 寫法且謂詞一致', r.trim() === RULE));
check('模組第一條規則跟頁面一樣', F.view.ruleText(F.DEFAULT_KB.rules[0]) === RULE);
check('沒有舊謂詞 RecordFound / RecordEntered', !/RecordFound|RecordEntered/.test(html));
check('沒有 Prolog 式 ← 規則', !/Eligible\(x\)\s*←/.test(html));

// 頁面上不再有寫死的判決
const body = html.replace(/<script[\s\S]*?<\/script>/g, '');
check('頁面沒有寫死的 Eligible(…) = TRUE/FALSE/PENDING', !/(Eligible|Admitted)\(\w+\) = (TRUE|FALSE|PENDING)/.test(body));
check('頁面沒有寫死的 Registered/Completed = TRUE/FALSE ✓✗', !/(Registered|Completed)\(\w+\) = (TRUE|FALSE) [✓✗]/.test(body));
check('頁面載入模組', html.includes('<script src="../assets/js/l6-fol-chain.js"></script>'));
['Lily', 'DeShawn', 'Marcus'].forEach(p => {
  check(p + ' 卡片由模組填', html.includes('data-l6-card="' + p + '"'));
  check(p + ' 詳情由模組填', html.includes('data-l6-terminal="' + p + '"'));
});
check('判決畫面由模組填', html.includes('id="l6-judgment"'));
check('TELL 畫面由模組填', html.includes('id="l6-tell"'));
check('調查查詢由模組算', /queryHTML\(\['Registered', 'Marcus'\]/.test(html) && /queryHTML\(\['Completed', 'Marcus'\]/.test(html));

// 推理本身：推得出 / 推不出，沒有「為假」
const kb = F.DEFAULT_KB;
check('Lily 推得出 Eligible', F.ask(kb, ['Eligible', 'Lily']) === 'derivable');
check('Lily 推得出 Admitted', F.ask(kb, ['Admitted', 'Lily']) === 'derivable');
check('DeShawn 推得出 Eligible', F.ask(kb, ['Eligible', 'DeShawn']) === 'derivable');
check('DeShawn 推不出 Admitted', F.ask(kb, ['Admitted', 'DeShawn']) === 'not-derivable');
check('Marcus 起初推不出 Completed', F.ask(kb, ['Completed', 'Marcus']) === 'not-derivable');
check('Marcus 起初推不出 Eligible', F.ask(kb, ['Eligible', 'Marcus']) === 'not-derivable');

// 系統的做法：封閉世界假設只用在「推不出 Eligible」那一種
const v = Object.fromEntries(['Lily', 'DeShawn', 'Marcus'].map(p => [p, F.systemVerdict(kb, p)]));
check('Lily 錄取', v.Lily.status === 'admitted' && !v.Lily.closedWorld);
check('DeShawn 待定，缺 HighMotivation(DeShawn)', v.DeShawn.status === 'on-hold' && v.DeShawn.missing.join() === 'HighMotivation(DeShawn)');
check('Marcus 拒絕是封閉世界假設', v.Marcus.status === 'rejected' && v.Marcus.closedWorld);
check('Marcus 缺 Completed(Marcus)', v.Marcus.missingForEligible.join() === 'Completed(Marcus)');

// TELL 之後的新結論
const kb1 = F.tell(kb, ['Completed', 'Marcus']);
check('TELL 不改原本的知識庫', F.ask(kb, ['Completed', 'Marcus']) === 'not-derivable');
check('TELL 之後 Marcus 推得出 Eligible', F.ask(kb1, ['Eligible', 'Marcus']) === 'derivable');
check('TELL 畫面寫推得出', text(F.view.tellHTML(kb, ['Completed', 'Marcus'], ['Eligible', 'Marcus'], 'zh')).includes('∴ Eligible(Marcus)：推得出 ✓'));

// 改一個事實，判決和畫面文字跟著變
const noCompleted = { facts: kb.facts.filter(f => !(f[0] === 'Completed' && f[1] === 'Lily')), rules: kb.rules };
check('拿掉 Completed(Lily) → Lily 被拒絕', F.systemVerdict(noCompleted, 'Lily').status === 'rejected');
check('拿掉 Completed(Lily) → 卡片變不符資格', text(F.view.cardHTML(noCompleted, 'Lily', 'zh')).includes('系統判定：不符資格'));
check('拿掉 Completed(Lily) → 判決畫面變拒絕', text(F.view.judgmentHTML(noCompleted, ['Lily'], 'zh')).includes('Eligible(Lily)：推不出 → 系統當成 FALSE ✗ → 拒絕'));
const motivated = F.tell(kb, ['HighMotivation', 'DeShawn']);
check('補上 HighMotivation(DeShawn) → DeShawn 錄取', F.systemVerdict(motivated, 'DeShawn').status === 'admitted');
check('補上 HighMotivation(DeShawn) → 卡片變錄取', text(F.view.cardHTML(motivated, 'DeShawn', 'zh')).includes('系統判定：錄取'));
const kbNoRule = { facts: kb.facts, rules: [] };
check('拿掉規則 → 誰都推不出 Eligible', ['Lily', 'DeShawn'].every(p => F.ask(kbNoRule, ['Eligible', p]) === 'not-derivable'));

// 預設畫面文字（三種語言）
const zhJudge = text(F.view.judgmentHTML(kb, ['Lily', 'DeShawn', 'Marcus'], 'zh', { Lily: 'f' }));
check('判決畫面列出兩條規則', zhJudge.includes(RULE) && zhJudge.includes('∀x Eligible(x) ∧ HighMotivation(x) ⇒ Admitted(x)'));
check('判決畫面 Lily 錄取', zhJudge.includes('Admitted(Lily)：推得出 ✓ → 錄取'));
check('判決畫面 DeShawn 待定', zhJudge.includes('Admitted(DeShawn)：推不出 → 待定'));
check('判決畫面 Marcus 拒絕', zhJudge.includes('Eligible(Marcus)：推不出 → 系統當成 FALSE ✗ → 拒絕'));
const esJudge = text(F.view.judgmentHTML(kb, ['Lily', 'Marcus'], 'es', { Lily: 'f', Marcus: 'm' }));
check('西文 Lily ADMITIDA、Marcus RECHAZADO', esJudge.includes('ADMITIDA') && esJudge.includes('RECHAZADO'));
const enTerm = text(F.view.terminalHTML(kb, 'DeShawn', 'en'));
check('英文 DeShawn 顯示缺的事實', enTerm.includes('ON HOLD (missing HighMotivation(DeShawn))'));
check('英文沒有全形標點', !/[：，（）]/.test(enTerm));
check('洞見寫成「推不出 ≠ 為假」', html.includes('KB ⊬ Completed(x) ≠ ¬Completed(x)'));

// 戊二 1：卡片字由 systemVerdict 的 status 決定；推得出 Eligible 時畫面不能只寫待定
{
  const statusText = { admitted: { zh: '系統判定：錄取', en: 'System: ADMITTED' },
    'on-hold': { zh: '系統判定：符合資格，還沒錄取', en: 'System: ELIGIBLE, NOT ADMITTED' },
    rejected: { zh: '系統判定：不符資格', en: 'System: INELIGIBLE' } };
  const kbs = [['預設', kb], ['拿掉 Completed(Lily)', noCompleted], ['補上 HighMotivation(DeShawn)', motivated],
    ['TELL Completed(Marcus)', F.tell(kb, ['Completed', 'Marcus'])], ['拿掉規則', kbNoRule]];
  const seen = new Set();
  for (const [name, k] of kbs) for (const p of ['Lily', 'DeShawn', 'Marcus']) {
    const st = F.systemVerdict(k, p).status; seen.add(st);
    const zh = text(F.view.cardHTML(k, p, 'zh')), en = text(F.view.cardHTML(k, p, 'en'));
    check(name + '：' + p + ' 卡片字跟著 status（' + st + '）', zh.includes(statusText[st].zh) && en.includes(statusText[st].en));
    if (F.ask(k, ['Eligible', p]) === 'derivable') check(name + '：' + p + ' 推得出 Eligible，卡片寫出符合資格或錄取，不是只寫待定',
      /符合資格|錄取/.test(zh) && !/待定/.test(zh) && /ELIGIBLE|ADMITTED/.test(en) && !/PENDING|ON HOLD/.test(en));
  }
  check('三種 status 都測到', seen.size === 3);
  check('預設 DeShawn 卡片：符合資格，還沒錄取', text(F.view.cardHTML(kb, 'DeShawn', 'zh')).trim() === '🤔 系統判定：符合資格，還沒錄取');
  check('預設 Lily 卡片：錄取', text(F.view.cardHTML(kb, 'Lily', 'en')).trim() === '✅ System: ADMITTED');
  check('西文卡片照陰陽性', text(F.view.cardHTML(kb, 'Lily', 'es', 'f')).includes('Sistema: ADMITIDA') &&
    text(F.view.cardHTML(kb, 'DeShawn', 'es', 'm')).includes('Sistema: ELEGIBLE, AÚN NO ADMITIDO'));
  check('頁面把卡片字交給 cardHTML（卡片三張＋詳情頁三頁）', (html.match(/data-l6-card="/g) || []).length === 6 && /V\.cardHTML\(l6KB, el\.dataset\.l6Card, currentLang, L6_GENDER\[el\.dataset\.l6Card\]\)/.test(html));
}

// 12/28：TELL 之後照規則二 Marcus 仍是待定，畫面那一句只在這種情況出現（現場判斷）
check('TELL 之後系統仍判 Marcus 待定', F.systemVerdict(F.tell(kb, ['Completed', 'Marcus']), 'Marcus').status === 'on-hold');
check('TELL 之後那一句存在、預設隱藏、由 renderFol 依判決顯示', /id="l6-after-tell"[^>]*hidden/.test(html) && html.includes("a.hidden = L6Fol.systemVerdict(L6Fol.tell(l6KB, ['Completed', 'Marcus']), 'Marcus').status !== 'on-hold'"));
{ const kb2 = F.tell(F.cloneKB(kb), ['HighMotivation', 'Marcus']);
  check('知識庫有 HighMotivation(Marcus) 時 TELL 之後就是錄取（那一句不會出現）', F.systemVerdict(F.tell(kb2, ['Completed', 'Marcus']), 'Marcus').status === 'admitted'); }
console.log(`l6-predicates: ${pass} pass, ${fail} fail`);
process.exit(fail ? 1 : 0);
