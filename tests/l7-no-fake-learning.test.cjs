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
console.log('PASS l7-no-fake-learning (' + checks + ' checks)');
