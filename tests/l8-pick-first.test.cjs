/* Level 8 Act 3: the player chooses BEFORE any simulation is shown.
   Locks the 1/2 restructure: no "follow the brightest route" shortcut. */
const fs = require('fs'), path = require('path');
const html = fs.readFileSync(path.join(__dirname, '..', 'level8', 'index.html'), 'utf8');
const strings = fs.readFileSync(path.join(__dirname, '..', 'level8', 'strings.js'), 'utf8');
let n = 0, bad = 0;
function check(name, ok) { n++; if (!ok) { bad++; console.log('FAIL: ' + name); } }
const begin = html.slice(html.indexOf('function beginMaxTurn()'), html.indexOf('function onTileTap('));
check('the turn does not start a simulation by itself', !/SEARCH\.mcts|rehearse\(|proposeAct3\(/.test(begin));
check('Act 3 turn prompt asks for a choice first', /t\(phase === 'act3' \? 'pickFirst' : 'yourTurn'\)/.test(begin));
const pa = html.slice(html.indexOf('function playerAction('), html.indexOf('function commitAction('));
check('an Act 3 action is proposed, not applied at once', /if \(phase === 'act3'\) return proposeAct3\(action\);/.test(pa));
const prop = html.slice(html.indexOf('function proposeAct3('), html.indexOf('function renderPick('));
check('the simulation runs inside proposeAct3, after the choice', /SEARCH\.mcts\(G, mctsIters, MCTS_SEED_BASE \+ ply\)/.test(prop));
check('the simulation runs once per turn', /if \(lastMcts\) \{ act3Pick\.ready = true; return renderPick\(\); \}/.test(prop));
check('only one place calls the simulation for play', (html.match(/lastMcts = SEARCH\.mcts\(/g) || []).length === 1);
check('no follow-the-brightest shortcut', !/btn-follow|followBest|chooseOwn|ghostLessonFmt/.test(html + strings));
check('the player may keep the choice or switch', /id = 'btn-keep'/.test(html) && /id = 'btn-switch'/.test(html));
['pickFirst', 'pickSameFmt', 'pickDiffFmt', 'pickWorstFmt', 'pickGoFmt', 'pickKeepFmt', 'pickSwitchFmt'].forEach(function (k) {
  check(k + ' exists in three languages', (strings.match(new RegExp('\\b' + k + ':', 'g')) || []).length === 3);
});
check('the player-worst-case number is computed, not typed', /act3Pick\.worst = SEARCH\.minimax\(ENGINE\.apply\(G, mine\)\)\.value/.test(html));
console.log(bad ? 'L8 PICK-FIRST FAILED' : 'L8 pick-first: ' + n + ' checks passed');
process.exit(bad ? 1 : 0);
