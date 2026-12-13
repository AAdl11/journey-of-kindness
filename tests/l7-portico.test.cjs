// 第七關「完成」先進靜心之門，門內「第八關 →」再前往第八關（12/13 明暺定案第四節）
const fs = require('fs');
const path = require('path');
const s = fs.readFileSync(path.join(__dirname, '..', 'level7', 'index.html'), 'utf8');
let fail = 0;
const check = (name, ok) => { console.log((ok ? 'PASS ' : 'FAIL ') + name); if (!ok) fail++; };
const cj = s.match(/function completeJourney\(\) \{([\s\S]*?)\n\}/);
check('completeJourney opens the Ataraxy Portico', !!cj && /goToMindfulness\(\);/.test(cj[1]) && !/location\.href/.test(cj[1]));
const ht = s.match(/function goToHopeTree\(\) \{([\s\S]*?)\n\s*\}/);
check('portico Level 8 button goes to level8', !!ht && /'\.\.\/level8\/index\.html'/.test(ht[1]));
check('portico screen exists', s.includes('id="mindfulness-screen"'));
check('portico quote is the book wording (談心境 p.23)', s.includes('「要用心，不要操心、煩心。」') && s.includes('"Be mindful, not worried or perturbed."'));
check('portico has Level 8 button in three languages', /goToHopeTree\(\)[\s\S]{0,300}Level 8 →[\s\S]{0,120}第八關 →[\s\S]{0,80}Nivel 8 →/.test(s));
check('every Complete button calls completeJourney', (s.match(/onclick="completeJourney\(\)"/g) || []).length >= 3);
if (fail) { console.log(fail + ' failed'); process.exit(1); } else console.log('all passed');
