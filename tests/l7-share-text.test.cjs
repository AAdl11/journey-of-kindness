// L7 分享文字測試：C 結局分享按鈕與分享文字用明暺 12/13 選定的版本
// （按鈕＝選項一，貼出文字＝寫法 B，讓沒玩過的人看得出是線上遊戲）。
// 西文仍是舊字串，等樞衡審過再換，所以這裡只檢查中英。
const fs = require('fs');
const path = require('path');
const html = fs.readFileSync(path.join(__dirname, '..', 'level7', 'index.html'), 'utf8');
let pass = 0, fail = 0;
function check(name, ok) { if (ok) pass++; else { fail++; console.log('FAIL', name); } }

check('zh button', html.includes('分享：「我選擇先停下來，問清楚。」'));
check('en button', html.includes('Share: "I chose to stop and ask first."'));
check('zh share text says it is an online game',
  html.includes('火車衝過來，只能選一邊嗎？我選擇先停下來，問清楚。🚂 這是線上遊戲《善的旅程》第七關，換你試試？#ThirdWayAI2026 #JourneyOfKindness'));
check('en share text says it is an online game',
  html.includes("A trolley is coming. Do you have to pick a side? I chose to stop and ask first. 🚂 It's Level 7 of Journey of Kindness, an online game. Your turn? #ThirdWayAI2026 #JourneyOfKindness"));
check('old zh/en share lines are gone',
  !/我教會 AI 慈悲|教會 AI 選擇慈悲|taught AI compassion|compassion over calculation/.test(html));
const fn = html.slice(html.indexOf('function shareResult'), html.indexOf('function shareResult') + 1200);
check('shareResult still branches en / es / zh', /currentLang === 'en'/.test(fn) && /currentLang === 'es'/.test(fn));

console.log(`L7 share text: ${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
