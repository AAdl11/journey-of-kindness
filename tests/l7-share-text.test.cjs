// L7 分享文字測試：C 結局分享按鈕與分享文字用明暺 12/13 定案的版本
// （按鈕＝選項一，貼出文字＝寫法 B，結尾句號，自動附遊戲網址；西文依 B 擬，是草稿）。
const fs = require('fs');
const path = require('path');
const html = fs.readFileSync(path.join(__dirname, '..', 'level7', 'index.html'), 'utf8');
let pass = 0, fail = 0;
function check(name, ok) { if (ok) pass++; else { fail++; console.log('FAIL', name); } }

check('zh button', html.includes('分享：「我選擇先停下來，問清楚。」'));
check('en button', html.includes('Share: "I chose to stop and ask first."'));
check('es button', html.includes('Compartir: «Elegí detenerme y preguntar primero»'));
check('zh share text ends with a period',
  html.includes('火車衝過來，只能選一邊嗎？我選擇先停下來，問清楚。🚂 這是線上遊戲《善的旅程》第七關，換你試試。#ThirdWayAI2026 #JourneyOfKindness'));
check('en share text ends with a period',
  html.includes("A trolley is coming. Do you have to pick a side? I chose to stop and ask first. 🚂 It's Level 7 of Journey of Kindness, an online game. Your turn. #ThirdWayAI2026 #JourneyOfKindness"));
check('es share text follows B',
  html.includes('Viene un tranvía. ¿Hay que elegir un lado? Elegí detenerme y preguntar primero. 🚂 Es el nivel 7 de Journey of Kindness, un juego en línea. Te toca. #ThirdWayAI2026 #JourneyOfKindness'));
check('no question mark ending left', !html.includes('換你試試？') && !html.includes('Your turn?'));
check('old share lines are gone',
  !/我教會 AI 慈悲|教會 AI 選擇慈悲|taught AI compassion|compassion over calculation|Le enseñé compasión|compasión sobre el cálculo/.test(html));
const fn = html.slice(html.indexOf('function shareResult'), html.indexOf('function shareResult') + 1600);
check('shareResult still branches en / es / zh', /currentLang === 'en'/.test(fn) && /currentLang === 'es'/.test(fn));
check('game URL defined', html.includes("const GAME_URL = 'https://aadl11.github.io/journey-of-kindness/';"));
check('URL appended to shared and copied text', /const text = body \+ '\\n' \+ GAME_URL;/.test(fn) && /text: text/.test(fn) && /writeText\(text\)/.test(fn));

console.log(`L7 share text: ${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
