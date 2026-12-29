// 金幣錢包（12/28 B3）：共用 jok_progress、最多 10 枚、每關只給一次、第八關舊位置合併。
const W = require('../assets/js/jok-coins.js');
let pass = 0, fail = 0;
const check = (n, ok) => { if (ok) pass++; else { fail++; console.log('FAIL', n); } };
const mem = (init) => { const m = {}; if (init) m.jok_progress = JSON.stringify(init); return { getItem: k => (k in m ? m[k] : null), setItem: (k, v) => { m[k] = String(v); }, raw: m }; };

let s = mem();
check('空錢包 0 枚', W.total(s) === 0);
check('第四關第一次給', W.award(4, s) === true);
check('第四關第二次不給', W.award(4, s) === false);
check('第七關不給', W.award(7, s) === false);
check('第一關不從這裡給', W.award(1, s) === false);
check('現在 1 枚', W.total(s) === 1);

// 第一關的四枚沿用 levels["1"].passed，其他欄位保留
s = mem({ version: 1, levels: { '1': { passed: { break: true, predict: true, race: false, tune: true }, seenDemo: true }, '4': { rescues: 3 } } });
check('第一關 3 枚算進來', W.total(s) === 3);
W.award(4, s);
const p = JSON.parse(s.raw.jok_progress);
check('第四關原本的 rescues 還在', p.levels['4'].rescues === 3 && p.levels['4'].coin === true);
check('第一關的欄位沒被動', p.levels['1'].seenDemo === true);

// 全部拿滿是 10 枚
s = mem({ levels: { '1': { passed: { break: true, predict: true, race: true, tune: true } } } });
['2', '3', '4', '5', '6', '8'].forEach(l => W.award(l, s));
check('全部拿滿 10 枚', W.total(s) === 10);
check('各關分開記', JSON.stringify(W.breakdown(s)) === JSON.stringify({ '1': 4, '2': 1, '3': 1, '4': 1, '5': 1, '6': 1, '8': 1 }));

// 第八關兩個舊位置合併成 levels["8"]
s = mem({ l8: { completed: true, utility: 5 }, levels: { '8': { demoSeen: true } } });
W.saveLevel(8, { act1Won: true }, s);
const q = JSON.parse(s.raw.jok_progress);
check('舊的 l8 拿掉了', !('l8' in q));
check('l8 的欄位併進 levels["8"]', q.levels['8'].completed === true && q.levels['8'].utility === 5 && q.levels['8'].demoSeen === true && q.levels['8'].act1Won === true);

// 壞掉的資料不會讓人多拿
s = mem(); s.setItem('jok_progress', '[1,2,3]');
check('陣列當成空的', W.total(s) === 0);
s = mem({ levels: { '2': { coin: 'yes' } } });
check('coin 不是 true 就不算', W.total(s) === 0);

// 文字
check('門檻中文', W.text('needFmt', 'zh', { n: 4, m: 2 }) === '集滿 4 枚開啟，目前 2 枚');
check('門檻英文單數', W.text('needFmt', 'en', { n: 1, m: 0 }) === 'Opens at 1 coin. You have 0.');
check('門檻英文複數', W.text('needFmt', 'en', { n: 5, m: 3 }) === 'Opens at 5 coins. You have 3.');
check('結尾頁 N／10', W.text('outOf', 'zh-Hant', { n: 7 }) === '🪙 金幣：7／10');
check('說明句照明暺的字（有分數的關卡兩句都說）', W.introText(['introCoin', 'introScore'], 'zh') === '金幣要真的懂了才拿得到，會一直留著。分數是這一局的，重玩會重算。');
check('說明一次', (() => { const t = mem(); const a = W.introSeen(t); W.markIntroSeen(t); return a === false && W.introSeen(t) === true; })());

console.log(`jok-coins: ${pass} pass, ${fail} fail`);
process.exit(fail ? 1 : 0);
