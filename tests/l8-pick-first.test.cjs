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
check('an Act 3 tap goes through pickAct3', /if \(phase === 'act3'\) return pickAct3\(action\);/.test(pa));
const pick = html.slice(html.indexOf('function pickAct3('), html.indexOf('function renderPick('));
check('the simulation runs inside pickAct3, after the choice', /SEARCH\.mcts\(G, mctsIters, MCTS_SEED_BASE \+ ply\)/.test(pick));
check('only one place calls the simulation for play', (html.match(/lastMcts = SEARCH\.mcts\(/g) || []).length === 1);
check('the chosen move is played without a second tap', /commitAction\(action\);/.test(pick) && !/btn-keep|btn-switch|btn-follow/.test(html));
check('a second tap while the choice is shown is ignored', /if \(act3Busy \|\|/.test(pick));
check('no follow-the-brightest shortcut', !/followBest|chooseOwn|ghostLessonFmt/.test(html + strings));
check('the choice line is on the main screen for everyone', /id="pick-line"/.test(html.slice(0, html.indexOf('id="engineer"'))));
check('the MCTS and Minimax detail line sits in the Engineer View', html.indexOf('id="mcts-compare"') > html.indexOf('id="engineer-body"'));
['pickFirst', 'pickSameFmt', 'pickDiffFmt', 'pickExactFmt', 'pickExactBestFmt'].forEach(function (k) {
  check(k + ' exists in three languages', (strings.match(new RegExp('\\b' + k + ':', 'g')) || []).length === 3);
});
check('removed strings are gone', !/pickWorstFmt|pickGoFmt|pickKeepFmt|pickSwitchFmt/.test(html + strings));
check('the worst-case number of the player move is computed, not typed', /act3Pick\.worst = SEARCH\.minimax\(ENGINE\.apply\(G, action\)\)\.value/.test(html));
console.log(bad ? 'L8 PICK-FIRST FAILED' : 'L8 pick-first: ' + n + ' checks passed');
process.exit(bad ? 1 : 0);
