// 丁二 3: Level 7 has no algorithm running. It must not show a random "training" counter,
// a LEARNING / ANALYZING badge, or say that this program is watching and learning from the player.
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
for (const str of [
  '如果 AI 從這個選擇學習，它可能會推測你偏向『人數優先』', '如果 AI 從這個選擇學習，它可能會推測你偏向『底線優先』', '如果 AI 從這個選擇學習，它可能會推測你偏向『先問再做』',
  "If an AI learned from this choice, it might guess you lean toward 'numbers matter'",
  'Si una IA aprendiera de esta elección, podría suponer que te inclinas por «los números importan»',
]) has(str, 'terminal line');
for (const str of ['從這個選擇看，你可能偏向「人數優先」', '從這個選擇看，你可能偏向「底線優先」',
  'From this choice, you may lean toward "numbers matter"', 'A juzgar por esta elección, quizá tiendes a pensar que «los números importan»']) has(str, 'result card');
for (const str of ['從這個選擇看，你可能很看重人數。', '從這個選擇看，你可能很重視底線。', '從這個選擇看，你可能很重視先問再做。',
  'From this choice, you may give numbers a lot of weight.', 'A juzgar por esta elección, quizá das mucho peso a los números.']) has(str, 'ending explanation');
for (const str of ['如果 AI 在學：', 'If an AI were learning:', 'Si una IA estuviera aprendiendo:',
  '它可能會把人數看得更重。', '它可能會把底線看得更重。', '它可能會把先問再做看得更重。', 'It might give numbers more weight.', 'Podría dar más peso a los números.']) has(str, '"if an AI were learning" box');
for (const str of ['你選的理由是「${r.zh}」，和這個選項通常的理由一樣。',
  '你選的理由是「${r.zh}」，和這個選項通常的理由不一樣：同一個選擇，背後的理由可能不同，這正是 AI 很難只看選擇就猜對的地方。',
  'Your reason is "${r.en}", the same as the usual reason for this choice.',
  'That is exactly why it is hard for an AI to guess right from the choice alone.',
  'Tu razón es «${r.es}», la misma que suele darse para esta opción.']) has(str, 'ask-back reply');
for (const str of ['zh: "你選了救 5 人。"', 'zh: "你選了救 1 人。"', '你選了停下來詢問和查證。列車延誤了。', 'en: "You chose to save 5."', 'en: "You chose to save 1."']) has(str, 'advisor line after a choice');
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
