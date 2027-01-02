/* Level 8 Act 3: the player chooses BEFORE any simulation is shown.
   Locks the 1/2 restructure: no "follow the brightest route" shortcut. */
const fs = require('fs'), path = require('path');
const html = fs.readFileSync(path.join(__dirname, '..', 'level8', 'index.html'), 'utf8');
const strings = fs.readFileSync(path.join(__dirname, '..', 'level8', 'strings.js'), 'utf8');
let n = 0, bad = 0;
function check(name, ok) { n++; if (!ok) { bad++; console.log('FAIL: ' + name); } }
const begin = html.slice(html.indexOf('function beginMaxTurn()'), html.indexOf('function onTileTap('));
check('the turn does not start a simulation by itself', !/SEARCH\.mcts|rehearse\(|proposeAct3\(/.test(begin));
check('the first Act 3 turn explains, later turns are one short line', /t\(phase === 'act3' \? \(act3Stats\.steps === 0 \? 'pickFirst' : 'pickNext'\) : 'yourTurn'\)/.test(begin));
check('what the Engine just did stays in the next turn line', /narrate\(lastEngineSaid \? fmt\('turnAfterFmt', lastEngineSaid, turnMsg\) : turnMsg\)/.test(begin) && (strings.match(/\bturnAfterFmt:/g) || []).length === 3);
check('serving is a tap on the household tile, with its time cost; no serve button', /if \(canServe\) markServe\(/.test(begin) && !/btn-serve/.test(html) && /fmt\('serveBadgeFmt', h \? ENGINE\.serveCost\(G, h\) : 1\)/.test(html));
check('the visit counts are written on the board after the pick', /drawGhosts\(lastMcts\);\n    drawCounts\(lastMcts, action\);/.test(html));
check('no wording calls the most-tried move a majority', !/多數|\bMost ghost|la mayoría/i.test(strings));
check('the panel is named for what it shows, in three languages', /engineerView: '🔍 看它怎麼算'/.test(strings) && /engineerView: '🔍 Show the math'/.test(strings) && /engineerView: '🔍 Ver el cálculo'/.test(strings));
check('the page is fitted to one screen by the board, not by scrolling', /function fitBoard\(\)/.test(html) && !/settleAct3/.test(html) && /\.engineer \{ position: fixed;/.test(html));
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
['pickFirst', 'pickNext', 'pickSameFmt', 'pickDiffFmt', 'pickExactFmt', 'pickExactBestFmt', 'reportScoreFmt', 'reportUrgentFmt', 'reportSameFmt', 'reportExactFmt', 'reportClose'].forEach(function (k) {
  check(k + ' exists in three languages', (strings.match(new RegExp('\\b' + k + ':', 'g')) || []).length === 3);
});
check('removed strings are gone', !/pickWorstFmt|pickGoFmt|pickKeepFmt|pickSwitchFmt/.test(html + strings));
check('the worst-case number of the player move is computed, not typed', /act3Pick\.worst = SEARCH\.minimax\(ENGINE\.apply\(G, action\)\)\.value/.test(html));
check('the result card is this run\'s own tally, not a fixed paragraph', /act3Report\(u\),/.test(html) && !/act3WinBodyFmt/.test(html + strings));
check('the tally counts come from play', /act3Stats\.steps\+\+;/.test(html) && /if \(act3Pick\.worst === lastCompare\.mmValue\) act3Stats\.mineBest\+\+;/.test(html) && /if \(lastCompare\.mctsValue === lastCompare\.mmValue\) act3Stats\.ghostBest\+\+;/.test(html));
check('the tally restarts with the act', /act3Stats = \{ steps: 0, same: 0, exact: 0, mineBest: 0, ghostBest: 0 \};\n  G = |act3Busy = false; awaitingPlayer = false;\n  act3Stats = \{ steps: 0/.test(html));
check('the wait button says what it does', /wait: '⏸ 原地等待'/.test(strings) && /wait: '⏸ Wait here'/.test(strings));
check('coins open challenges, not knowledge: the panel opens for everyone', /function toggleEngineer\(\) \{\n  document\.getElementById\('engineer-body'\)\.classList\.toggle\('open'\);/.test(html) && !/engineerLocked|GATE_ENGINEER/.test(html));
check('the experiment inside the panel is what 5 coins open', /const GATE_EXPERIMENT = 5;/.test(html) && /if \(experimentLocked\(\)\) return;\n      mctsIters = n;/.test(html));
check('Act 2 asks whether the rest still needs checking, in three languages', (strings.match(/\bprunePromptFmt:/g) || []).length === 3 && (strings.match(/\bpruneStop:/g) || []).length === 3 && !/prunePrompt:|pruneBranchFmt:/.test(strings));
check('the tree view fits one screen by its own scroll area', /function fitTree\(\)/.test(html) && !/keepAboveNav/.test(html));
check('Act 2 plays the search out on the tree, node by node, in the order Alpha-Beta reaches them', /const node = viz\.order\[i\];\n      seen\.add\(node\);/.test(html) && /renderTreeSvg\(partial, seen\);\n      treeCenterOn\(node\);/.test(html) && /cuts\.push\(\{ node: node, at: order\.length - 1 \}\);/.test(html));
check('the animation shows only what the search itself marked', /if \(viz\.marks\.get\(ch\) === 'pruned'\)/.test(html));
check('the tree is scaled to its window, and the zoom buttons no longer sit on it', /function treeFitScale\(\)/.test(html) && html.indexOf('id="tree-zoom-bar"') < html.indexOf('class="tree-shell"'));
check('the finish buttons have one fixed layout for every language', /class="finish-row"/.test(html) && /\.finish-row \{ display: grid; grid-template-columns: repeat\(3, 1fr\);/.test(html));
check('pruneWatch exists in three languages', (strings.match(/\bpruneWatch:/g) || []).length === 3);
check('the finish text says what the player did, with no slogan left', !/People stay people/.test(strings) && !/人永遠是人/.test(strings) && !/siguen siendo personas/.test(strings) && /看不完，就多預演幾次（MCTS）。/.test(strings));
check('the closing aphorism is the book text, word for word (Time, p.17)', /finishQuoteNote: '「用智慧探討人生真義，用毅力安排人生時間。」'/.test(strings) && (strings.match(/Use wisdom to contemplate the meaning of life\. Use resolve to organize the time you are given\./g) || []).length === 2 && /\(traducción no oficial\)',\n    finishQuoteCredit/.test(strings) && !/寬容的路/.test(strings) && !/road of tolerance/.test(strings));
check('the aphorism is credited in three languages', (strings.match(/\bfinishQuoteCredit:/g) || []).length === 3 && /data-str="finishQuoteCredit"/.test(html));
console.log(bad ? 'L8 PICK-FIRST FAILED' : 'L8 pick-first: ' + n + ' checks passed');
process.exit(bad ? 1 : 0);
