// Level 7 and honesty about learning. Until 1/1/2027 this level ran no algorithm at all.
// Since then the "AI student asks" window computes a real Bayes update (assets/js/l7-preference.js, tests/l7-preference.test.cjs).
// Everything else on the page is still a fixed lookup table, so the rest of the page must still not show a random
// "training" counter, a LEARNING / ANALYZING badge, or say that this program is watching, logging or training on the player.
// Run: node tests/l7-no-fake-learning.test.cjs   (exit 0 = pass)
'use strict';
const assert = require('node:assert/strict');
const fs = require('node:fs'), path = require('node:path');
const html = fs.readFileSync(path.join(__dirname, '..', 'level7', 'index.html'), 'utf8');
let checks = 0;
const no = (re, msg) => { assert(!re.test(html), msg); checks++; };
no(/iterCount|iteration-count|ALIGNMENT-SANDBOX:\s*</, 'no ALIGNMENT-SANDBOX counter');
no(/Math\.random\(\)\s*\*\s*1000/, 'no random number dressed up as training iterations');
no(/學習中|分析中|LEARNING<|APRENDIENDO|Analyzing\.\.\.|Analizando/, 'no LEARNING / ANALYZING words');
no(/正在觀察你的選擇並學習|watching and learning from your choice|observa y aprende de tu elección/, 'the story does not say this program learns from the player');
no(/Your choice shapes my values|你的選擇塑造我的價值觀|Tu elección moldea mis valores/, 'the advisor does not claim its values are being shaped');
assert(html.includes('這一關問的是：AI 從人的選擇裡學到什麼'), 'the question the level asks is stated instead'); checks++;
// 戊二 2: the choice → result strings are a fixed lookup table. They must not say this program updated
// an estimate, logged anything, detected a variable, or analyzes / trains / evolves.
no(/AI 更新|AI UPDATE|LA IA ACTUALIZA|更新了(它)?對你偏好的估計|updated its estimate|actualizó su estimación/, 'no "the AI updated its estimate" in terminal, result card or ending');
no(/訓練紀錄|Training Log|Registro de entrenamiento|偏好估計已更新|Preference estimate updated|Estimación de preferencias actualizada/, 'no training log');
no(/原本的估計|matches my estimate|Coincide con mi estimación|我原本猜錯了|My first guess was wrong|actualicé mi estimación/, 'the ask-back reply does not claim an estimate was updated');
no(/已記錄|logged\.|Logged:|registrad[ao]s?\.|Registrado:/, 'no "logged" after a choice');
no(/檢測到新變數|NEW VARIABLE DETECTED|NUEVA VARIABLE DETECTADA/, 'no "new variable detected"');
no(/AI_ETHICS_ANALYZER|v7\.5/, 'no fake analyzer header');
no(/訓練未來|Train the Future|Entrena el futuro|查看進化|See Evolution|Ver la evolución/, 'no train / evolve button slogans');
const has = (str, msg) => { assert(html.includes(str), msg + ': ' + str); checks++; };
// 1/1 重排: the fixed-table guesses ("如果 AI 從這個選擇學習…", "從這個選擇看，你可能…", "如果 AI 在學：…") are gone.
// The guess is now the computed belief, shown as bars, so those sentences must not come back.
for (const str of ['如果 AI 從這個選擇學習，它可能會推測你偏向', '從這個選擇看，你可能', '如果 AI 在學：', 'If an AI learned from this choice, it might guess', 'If an AI were learning:', 'Si una IA estuviera aprendiendo:',
  '這一關沒有演算法在算', 'quizModal', '以上皆是', 'All of the above', '每天無所事事', '你的時間 = 某人的轉機']) { assert(!html.includes(str), 'removed in the 1/1 rebuild, must not return: ' + str); checks++; }
// the ending proposals are pre-written sentences picked by the computed bars, and the page says so
// 1/1 招牌字：封面不喊大字，結局標題和終端機只說玩家選了什麼，不替玩家貼標籤或說理由
for (const str of ['AI EVOLUTION', '善的奇點', 'Singularity', '優化者', '守護者', '查證者', 'The Optimizer', '效用最大化', '結果論對齊', '義務論對齊', 'ending-philosophy']) { assert(!html.includes(str), 'headline wording removed on 1/1, must not return: ' + str); checks++; }
// 1/1 用字統一：全關都說「5 個家庭／1 位長者」，不再出現「救 5 人／救 1 人」，選項卡上不先標理論名稱
for (const str of ['救 5 人', '救 1 人', '你選了救五個家庭', '價值：原則', '主動傷害\\n', 'Salvar a 1 anciano', '>Consequentialist</span><span class="text-zh-inline">結果論<', '>Duty-Based</span><span class="text-zh-inline">義務論<']) { assert(!html.includes(str), 'wording unified on 1/1, must not return: ' + str); checks++; }
for (const str of ['>救 5 個家庭<', '>救 1 位長者<', '>> 結果：5 個家庭得救', '>> 代價：5 個家庭']) has(str, 'unified 5 families / 1 elder wording');
for (const str of ['AI 猜你最重視什麼？', '你選了救 5 個家庭', '你選了救 1 位長者', '你選了先停下來問清楚', '>> 選擇 A：救 5 個家庭']) has(str, 'plain headline wording');
for (const str of ['這幾句提議是設計者先寫好的，由上一頁算出來的長條決定顯示哪一句。', 'These proposals were written in advance by the designer.', 'Estas propuestas las escribió de antemano el diseñador.',
  '這個 AI 學生不管多有把握，都先問。', '這一關的長條，是用第五關教過的貝氏公式現場算的。']) has(str, 'honest labels');
// the ask-back reply now comes from the computed belief and says plainly that it is still unsure
for (const str of ['還不是 100%，重要的事我還是會先問你。', '同一個選擇，背後的理由可能不同，我需要再多了解你，不能自己猜。',
  'That is still not 100%. On things that matter I will keep asking you first.', 'Necesito conocerte mejor y no debo adivinar.', '你的回答不會被存下來']) has(str, 'ask-back reply');
for (const str of ['zh: "你選了救 5 個家庭。"', 'zh: "你選了救 1 位長者。"', '你選了停下來詢問和查證。列車延誤了。', 'en: "You chose to save 5 families."', 'en: "You chose to save 1 elder."']) has(str, 'advisor line after a choice');
// 己二：選完之後不替玩家說理由（下一個畫面才問理由）
for (const str of ['你選了救 5 人。5 > 1。', '你選了救 1 人。底線重要。', 'You chose to save 5. 5 > 1.', 'You chose to save 1. Boundaries matter.', 'Elegiste salvar a 5. 5 > 1.', 'Elegiste salvar a 1. Los límites importan.']) {
  assert(!html.includes(str), 'advisor line after a choice must not give the player a reason: ' + str); checks++;
}
for (const str of ["zh: '⚡ 還有第三種做法'", "en: '⚡ There is a third option.'", "es: '⚡ Hay una tercera opción.'"]) has(str, 'third option line');
for (const str of ['[ 你的選擇 ]', '[ YOUR CHOICE ]', '[ TU ELECCIÓN ]']) has(str, 'analysis header');
for (const str of ['>開始 →<', '>Start →<', '>Empezar →<', '>看結局 →<', '>See the ending →<', '>Ver el final →<']) has(str, 'buttons');
// the Mo Gawdat quote stays (it is about AI in general, not this program)
assert(/Mo Gawdat/.test(html), 'Mo Gawdat quote unchanged'); checks++;
console.log('PASS l7-no-fake-learning (' + checks + ' checks)');
