// 預測題（12/28 B）：每題的正解由各關模組現場算；這裡用模組獨立算一次，並確認頁面接的是同一個算法。
const fs = require('fs'), path = require('path'), vm = require('vm');
const P = require('../assets/js/jok-predict.js');
const F6 = require('../assets/js/l6-fol-chain.js');
const BN = require('../assets/js/l5-bayes-net.js');
const VI = require('../assets/js/l3-value-iteration.js');
const read = f => fs.readFileSync(path.join(__dirname, '..', f), 'utf8');
let pass = 0, fail = 0;
function check(name, ok) { if (ok) pass++; else { fail++; console.log('FAIL', name); } }

// 共用小工具：只算對錯
check('grade：答對', P.grade({ id: 'x', correct: 'a' }, 'a').right === true);
check('grade：答錯', P.grade({ id: 'x', correct: 'a' }, 'b').right === false);
check('繼續按鈕三語', P.UI.cont.zh === '繼續' && P.UI.cont.en === 'Continue' && P.UI.cont.es === 'Continuar');
const src = read('assets/js/jok-predict.js');
check('每次遊玩同一題只問一次', src.includes('if (answered[opts.id]) {') && src.includes('answered[opts.id] = r;'));
check('答對才給金幣', src.includes('if (r.right && opts.level && root.JokCoins) root.JokCoins.earn(opts.level, l);'));

// 第六關：知識庫推得出 Marcus 符合資格嗎？
const h6 = read('level6/index.html');
const kb = F6.cloneKB(F6.DEFAULT_KB);
check('第六關：預設知識庫推不出 Eligible(Marcus)', F6.ask(kb, ['Eligible', 'Marcus']) !== 'derivable');
check('第六關：TELL Completed(Marcus) 之後推得出', F6.ask(F6.tell(kb, ['Completed', 'Marcus']), ['Eligible', 'Marcus']) === 'derivable');
check('第六關：頁面用模組現場算正解', h6.includes("return L6Fol.ask(kb, ['Eligible', 'Marcus']) === 'derivable' ? 'eligible' : 'not-derivable';") && h6.includes('correct: l6PredictAnswer(l6KB),'));
check('第六關：缺的事實由模組列出', h6.includes('const miss = (v.missingForEligible || []).join'));
check('第六關：按「查看系統判決」先問，答完才進判決畫面', h6.includes('onclick="askVerdictPrediction()"') && h6.includes("const go = () => goToScreen('screen-judgment');") && h6.includes('onDone: go'));

// 第三關：第一個「最佳和看起來最好的不一樣」的階段，價值迭代建議哪個行動
const h3 = read('level3/index.html');
const grab = n => h3.match(new RegExp('const ' + n + ' = ([\\s\\S]*?\\n\\]|[\\s\\S]*?\\n\\});'))[1];
const ctx = {}; vm.runInNewContext('STAGES=' + grab('STAGES') + ';ACTIONS=' + grab('ACTIONS'), ctx);
const RT = +h3.match(/const LEADER_REWARD = ([0-9.]+);/)[1];
const rounds = VI.run(VI.buildMdp(ctx.STAGES, ctx.ACTIONS, RT), 0.9, 0.001);
const pol = rounds[rounds.length - 1].policy;
const differs = i => { const a = ctx.ACTIONS[ctx.STAGES[i].id]; if (!a) return false;
  const joy = a.reduce((m, x) => x.reward > m.reward ? x : m).id, grow = a.reduce((m, x) => x.prob.advance > m.prob.advance ? x : m).id;
  return pol[i] !== joy || pol[i] !== grow; };
const stage = ctx.STAGES.findIndex((_, i) => differs(i));
check('第三關：題目出在新朋友階段', stage === 0);
check('第三關：正解是打個招呼', pol[stage] === 'approach');
check('第三關：頁面正解取自價值迭代的結果', h3.includes('correct: h.best.id,') && h3.includes('const bestId = VI_ROUNDS[VI_ROUNDS.length - 1].policy[stageIdx];'));
check('第三關：選行動之前問', h3.includes('    maybeAskL3Prediction();\n}'));

// 第五關：例子是 Devon 的連結從未知補成低，機率怎麼變（12/28 15:45 起題目對第一位拜訪的鄰居問）
const h5 = read('level5/index.html');
const devonEv = { Stress: 'high', Interaction: 'new', Behavior: 'busy' };
const p0 = BN.enumerationAsk('NeedsCare', devonEv).T, p1 = BN.enumerationAsk('NeedsCare', Object.assign({}, devonEv, { Connection: 'low' })).T;
check('第五關：正解是上升，46% → 56%', p1 > p0 && Math.round(100 * p0) === 46 && Math.round(100 * p1) === 56);
check('第五關：頁面用貝氏網路現場算方向', h5.includes("const correct = p1 > p0 + 1e-9 ? 'up' : p1 < p0 - 1e-9 ? 'down' : 'same';") && h5.includes("L5BayesNet.enumerationAsk('NeedsCare', ev).T"));
check('第五關：第一位鄰居拜訪完、公布重算之前問（詳細測試在 l5-first-visit-predict）', h5.includes('askVisitPrediction(c, () => showResult(c));'));
check('第五關：Johnson、陳奶奶那兩句的數字用拜訪前後現場算的', h5.includes(".replace('{before}', u.before).replace('{after}', u.after)") && (h5.match(/limitNote: \{ zh:/g) || []).length === 2);
console.log(`jok-predict: ${pass} pass, ${fail} fail`);
process.exit(fail ? 1 : 0);
