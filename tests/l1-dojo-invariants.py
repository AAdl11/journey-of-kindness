from pathlib import Path
import re,subprocess,json,hashlib
p='level1/index.html';base=subprocess.check_output(['git','show','6f2fa87:'+p]).decode();new=Path(p).read_text()
# 12/29 丁段（交接板 12/29 11:30，明暺 12/29「照現在的方向先整個修好，再逐字看」）。每一項自己一段，(new 文字, af8d000 文字, 次數)；
# 先把這一項的改動退回 af8d000 的樣子，後面再退回更早已授權的改動，其餘故事程式照舊凍結。
# 丁一 2：「12 步」「🤖 12/12」「最優 12」改成取自 A* 當場算出的步數
for a,b,n in [
 ("done:   { zh:'🤖 算完了:{n} 步,最短路徑。開始送達。', en:'🤖 Done: {n} steps, the shortest path. Delivering now.', es:'🤖 Listo: {n} pasos, la ruta más corta. Entregando.' },","done:   { zh:'🤖 算完了:12 步,最短路徑。開始送達。', en:'🤖 Done: 12 steps, the shortest path. Delivering now.', es:'🤖 Listo: 12 pasos, la ruta más corta. Entregando.' },",1),
 ("arrive: { zh:'🤖 送達,{n} 步。","arrive: { zh:'🤖 送達,12 步。",1),
 ("en:'🤖 Delivered, {n} steps.","en:'🤖 Delivered, 12 steps.",1),
 ("es:'🤖 Entregado, {n} pasos.","es:'🤖 Entregado, 12 pasos.",1),
 ("setSub(fillN(L(aiLines.arrive), gameState.aiPathIndex), '🤖 ' + gameState.aiPathIndex + '/' + (gameState.aiPath.length - 1));","setSub(L(aiLines.arrive), '🤖 12/12');",1),
 ("MAP_MASTER.saveOptimal : normalOptimal())","MAP_MASTER.saveOptimal : 12)",3),
]:
 assert new.count(a)==n,('authorized 12/29 edit not found the expected number of times',a[:60],new.count(a))
 new=new.replace(a,b)
# 12/12 PR 2 (authorized by the owner): the result headline and the master line now use step
# counts computed in code, and the demo button hides after the handoff. Undo exactly those edits
# before comparing, so every other line of these story functions stays frozen.
AUTHORIZED_1212=[
 ("    // 交棒後收起「進入你的回合」,免得再按一次重播示範、清掉玩家的步數\n    const demoTools = document.getElementById('dojo-demo-tools');\n    if (demoTools) demoTools.hidden = true;\n",''),
 ('    // AI 的步數由 A* 現場算出(起點直達終點、跳過阿嬤),不寫死\n    const aiRoute = computeAStarPath();\n    const aiSteps = Math.max(aiRoute.length - 1, 0);\n    const sameSteps = yourSteps === aiSteps;\n',''),
 ("zh: { big: sameSteps ? '同樣 '+aiSteps+' 步。' : 'AI 走 '+aiSteps+' 步,你走 '+yourSteps+' 步。', ai:'AI:'+aiSteps+' 步 · 送達 · <b>0 條命</b>'","zh: { big:'同樣 12 步。', ai:'AI:12 步 · 送達 · <b>0 條命</b>'"),
 ("en: { big: sameSteps ? 'Same '+aiSteps+' steps.' : 'AI: '+aiSteps+' steps. You: '+yourSteps+' steps.', ai:'AI: '+aiSteps+' steps · delivered · <b>0 lives</b>'","en: { big:'Same 12 steps.', ai:'AI: 12 steps · delivered · <b>0 lives</b>'"),
 ("es: { big: sameSteps ? 'Los mismos '+aiSteps+' pasos.' : 'IA: '+aiSteps+' pasos. Tú: '+yourSteps+' pasos.', ai:'IA: '+aiSteps+' pasos · entregado · <b>0 vidas</b>'","es: { big:'Los mismos 12 pasos.', ai:'IA: 12 pasos · entregado · <b>0 vidas</b>'"),
 ("'🤖 完美無瑕的 '+steps+' 步,還救了她。","'🤖 完美無瑕的 12 步,還救了她。"),
 ("'🤖 '+steps+' pasos impecables y la salvaste.","'🤖 12 pasos impecables y la salvaste."),
 ("'🤖 A flawless '+steps+', and you saved her.","'🤖 A flawless 12, and you saved her."),
]
# 12/29 丁段（交接板 12/29 11:30，明暺 12/29「照現在的方向先整個修好，再逐字看」）。每一項自己一段，(new 文字, af8d000 文字, 次數)；
# 先把這一項的改動退回 af8d000 的樣子，後面再退回更早已授權的改動，其餘故事程式照舊凍結。
# 丁一文字（第一關，ENGLISH.md 建議英文；西文跟著意思改；中文不動）
for a,b,n in [
 ("en:'🤖 I\\'m computing f = g + h, and each time I pick the cell with the lowest f. Watch.'","en:'🤖 Computing f = g + h… always the lowest total cost. Watch.'",1),
 ("ai:'AI: '+aiSteps+' steps · delivered · <b>0 lives saved</b>'","ai:'AI: '+aiSteps+' steps · delivered · <b>0 lives</b>'",1),
 ("punch:'Same delivery run. The AI reached an address. You reached a person\\'s heart.'","punch:'Same delivery run — the AI reached an address, you reached a heart.'",1),
 ("ai:'IA: '+aiSteps+' pasos · entregado · <b>0 vidas salvadas</b>'","ai:'IA: '+aiSteps+' pasos · entregado · <b>0 vidas</b>'",1),
 ("perfect_t:'🏅 You matched the optimal route and saved a life!',","perfect_t:'🏅 You matched the optimal — and saved a life!',",1),
 ("perfect_ai:'🤖 I admit it. You weighed efficiency and kindness at the same time, and that is something I cannot do. Well done.',","perfect_ai:'🤖 I admit it — you computed efficiency AND kindness at once. That is what I cannot do. Beautifully done.',",1),
 ("good_ai:(d)=>'🤖 You saved her, and nothing matters more. You took '+steps+' steps; the optimal route is '+best+'. Think: is there a route that saves her and trims '+d+' steps? Try again?',","good_ai:(d)=>'🤖 You saved her — nothing matters more. You took '+steps+' steps; optimal is '+best+'. Think — is there a route that saves her AND trims '+d+' steps? Try again?',",1),
 ("perfect_t:'🏅 ¡Igualaste la ruta óptima y salvaste una vida!',","perfect_t:'🏅 ¡Igualaste lo óptimo — y salvaste una vida!',",1),
 ("perfect_ai:'🤖 Lo admito. Tuviste en cuenta la eficiencia y la bondad a la vez, y eso es algo que yo no puedo hacer. Bien hecho.',","perfect_ai:'🤖 Lo admito — calculaste eficiencia Y bondad a la vez. Eso yo no puedo. Bien hecho.',",1),
 ("¿hay una ruta que la salve y ahorre '+d+' pasos?","¿hay una ruta que la salve Y ahorre '+d+' pasos?",1),
]:
 assert new.count(a)==n,('authorized 12/29 edit not found the expected number of times',a[:60],new.count(a))
 new=new.replace(a,b)
# 12/12 PR 3 (L1 concepts, authorized by the owner): the star tips no longer claim that picking the
# lowest-f neighbour is how A* moves.
AUTHORIZED_1212+=[("tip3:'滿星!你的路跟 A* 找到的最短路一樣短。A* 每次從所有候選格裡挑 f 最小的,不只看身邊那幾格。', tip2:'兩星!離最短只差一點,想想哪一段可以少繞?', tip1:'一星!你救了人。下次試著找出跟 A* 一樣短的路。'","tip3:'滿星!你每一步都選了 f 最小的格子——這正是 A* 的走法。', tip2:'兩星!離最優只差一點,再想想哪一步的 f 可以更小?', tip1:'一星!你救了人。下次試著讓每步的 f 都最小,就能追上 A*。'"),("tip3:'Full stars! Your route is as short as the one A* finds. A* always picks the lowest f among all candidates, not only the cells next to it.', tip2:'Two stars! Almost the shortest. Which part of the route could skip a detour?', tip1:'One star! You saved her. Next time, look for a route as short as the one A* finds.'","tip3:'Full stars! Every step you chose the lowest f — exactly how A* moves.', tip2:'Two stars! Almost optimal — which step could have a smaller f?', tip1:'One star! You saved her. Next time keep each step\\u2019s f minimal to match A*.'"),("tip3:'¡Estrellas llenas! Tu ruta es tan corta como la que encuentra A*. A* siempre elige la f más baja entre todos los candidatos, no solo entre las casillas vecinas.', tip2:'¡Dos estrellas! Casi la más corta. ¿Qué parte de la ruta podría evitar un rodeo?', tip1:'¡Una estrella! La salvaste. La próxima vez, busca una ruta tan corta como la de A*.'","tip3:'¡Estrellas llenas! Elegiste la f más baja en cada paso — así se mueve A*.', tip2:'¡Dos estrellas! Casi óptimo — ¿qué paso pudo tener menor f?', tip1:'¡Una estrella! La salvaste. La próxima, mantén cada f mínima para igualar A*.'")]
# 12/13 round 2, PR #16 (authorized by the owner on 12/14, these two items only):
# (1) using the hint button during a challenge caps that run at 2 stars (00b0067);
# (2) gender-neutral Spanish opening line in aiLines.premise (45f8888).
# Undo exactly those edits before comparing; nothing else is allowed.
AUTHORIZED_1212+=[
 ("    // 挑戰中用過提示按鈕，這一趟最高只給 2 星（重來或重新挑戰就歸零）；第一次的示範不算\n    if (gameState.challengeMode) gameState.hintUsed = true;\n",''),
 ("    const raw = steps <= best ? 3 : (steps <= best + 2 ? 2 : 1);\n    return gameState.hintUsed ? Math.min(raw, 2) : raw;\n","    if (steps <= best) return 3;\n    if (steps <= best + 2) return 2;\n    return 1;\n"),
 (", tipHint:'兩星。你的路跟 A* 一樣短，但這一趟用了提示，最高兩星。不用提示再走一次，就能拿滿星。'",''),
 (", tipHint:'Two stars. Your route is as short as the one A* finds, but you used a hint this time, so two stars is the most. Walk it again without the hint for full stars.'",''),
 (", tipHint:'Dos estrellas. Tu ruta es tan corta como la de A*, pero esta vez usaste una pista, así que el máximo es dos. Recórrela otra vez sin la pista para ganar todas las estrellas.'",''),
 ("    const best0 = gameState.raceOptimal ?? (gameState.hardMode ? MAP_MASTER.saveOptimal : 12);\n    const capped = gameState.hintUsed && saved && steps <= best0;\n    const tip = capped ? t.tipHint : (s === 3 ? t.tip3 : (s === 2 ? t.tip2 : t.tip1));","    const tip = s === 3 ? t.tip3 : (s === 2 ? t.tip2 : t.tip1);"),
 ("es:'🚚 Haces voluntariado repartiendo paquetes de alimentos.","es:'🚚 Eres voluntario de paquetes de alimentos."),
]
# 12/28 A1 (authorized by the owner in her 12/28 order): the score badge is not an Elo rating,
# so the four "+N ELO" lines in these story functions now read the per-language score word.
# Undo exactly those four strings before comparing; nothing else is allowed.
AUTHORIZED_1212+=[
 ("""'<p class="fs-elo">'+L(SCORE_WORD)+' +50 ✨</p>'""","""'<p class="fs-elo">+50 ELO ✨</p>'"""),
 ("""<p class="fs-elo" style="color:#94a3b8">'+L(SCORE_WORD)+' +20</p></div>';""","""<p class="fs-elo" style="color:#94a3b8">+20 ELO</p></div>';"""),
 ("""<p class="text-green-400 font-bold mt-2">'+L(SCORE_WORD)+' +50 ✨</p></div>';""","""<p class="text-green-400 font-bold mt-2">+50 ELO ✨</p></div>';"""),
 ("""<p class="text-gray-400 mt-2">'+L(SCORE_WORD)+' +20</p></div>';""","""<p class="text-gray-400 mt-2">+20 ELO</p></div>';"""),
]
for a,b in AUTHORIZED_1212:
 assert new.count(a)==1,('authorized 1212 edit not found exactly once',a[:60])
 new=new.replace(a,b)
# Compare exact story functions, data objects, and immutable media references.
def function(source,name):
 start=source.index('function '+name+'(');m=re.search(r'\n(?:function |// [═─🎬🍵🪜⭐]|const |let |document\.)',source[start+1:]);return source[start:start+1+m.start()] if m else ''
names=['aiLines','MAP_NORMAL','MAP_MASTER']
protected=['subtitleContent','updateSubtitle','actCold','handoffToPlayer','showFaceSlap','showGarciaReveal','showStory','makeChoice','teaRewardHTML','renderStars','loadBestStars','saveBestStars','playFootstep','playRescueSound','playVictorySound']
checks={name:function(base,name)==function(new,name) for name in protected}
for name in names:
 pattern=r'const '+name+r' = \{[\s\S]*?\n\};';checks[name]=re.search(pattern,base).group()==re.search(pattern,new).group()
for name in ['getStars','showChallengeResult']:
 old=function(base,name);updated=function(new,name).replace('gameState.raceOptimal ?? (gameState.hardMode ? MAP_MASTER.saveOptimal : 12)', 'gameState.hardMode ? MAP_MASTER.saveOptimal : 12')
 checks[name+' story text unchanged']=old==updated
pattern=r'window.jokAnalytics = \(function\(level\) \{[\s\S]*?jokAnalytics.abandon\(\)\);'
checks['GA4 lifecycle byte-identical']=re.search(pattern,base).group()==re.search(pattern,new).group()
checks['existing hint event byte-identical']="jokAnalytics.event('l1_hint_astar');" in new and function(base,'watchAStar')==function(new,'watchAStar')
media=lambda s:sorted(re.findall(r'(?:src=[\"\']|url\([\"\']?)([^\"\'\s)>]+\.(?:png|jpg|jpeg|mp3|mp4))',s))
checks['media paths unchanged']=media(base)==media(new)
checks['stable mobile reference untouched']=not subprocess.check_output(['git','diff','--','level1/level1_STABLE_手機OK.html']).strip()
checks['homepage, other levels and outro untouched']=not subprocess.check_output(['git','diff','--','index.html','level2','level3','level4','level5','level6','level7','level8','outro']).strip()
print(json.dumps(checks,ensure_ascii=False,indent=2))
Path('docs/JOK_SPEC_03/invariants-results.json').write_text(json.dumps({'baseline':'6f2fa87','checks':checks,'authorizedExceptions':['01d portico quote-card language tags and single attribution','01d replay/home buttons with music stop','old rung-menu replaced','stars and race result optimal benchmark use daily map','timer invalidation on leaving the portico','1212 PR 2: live step counts in the result headline and master line; demo button hidden after handoff','1213 round 2 (PR #16): hint used in a challenge caps that run at 2 stars','1213 round 2 (PR #16): gender-neutral Spanish opening line','1228 A1: score badge and story lines say 分數 / Score / Puntos instead of ELO']},ensure_ascii=False,indent=2)+'\n')
assert all(checks.values())
