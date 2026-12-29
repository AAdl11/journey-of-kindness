from pathlib import Path
import re,subprocess,json,hashlib
p='level1/index.html';base=subprocess.check_output(['git','show','6f2fa87:'+p]).decode();new=Path(p).read_text()
# 12/29 己段（交接板 12/29 17:35）己一 2：英文畫面字串拿掉破折號（中文、西文不動）。先退回這一項。
for a,b,n in [
 ('steps. Your turn. Press 🎮','steps. Your turn — press 🎮',1),
 ('Optimality guaranteed: h never overestimates','Optimality guaranteed — h never overestimates',1),
 ('a week of groceries, and the message','a week of groceries — and the message',1),
 ('I believe you can see what I cannot. Go try.','I believe you can see what I cannot — go try.',1),
 ('then cut to the goal. Every step\\u2019s f counts.','then cut to the goal — every step\\u2019s f counts.',1),
 ('You took the shortest path, like me.','You took the shortest path — like me.',1),
 ('understand A*. You understand how','understand A* — you understand how',1),
 ('data-en="· Mrs. Garcia Mission"','data-en="— Mrs. Garcia Mission"',1),
]:
 assert new.count(a)==n,('authorized 12/29 己一 2 edit not found the expected number of times',a[:60],new.count(a))
 new=new.replace(a,b)
# 12/29 己段（交接板 12/29 17:35）己一 1：「你走過的格子」記走到的那一格，makeChoice 改成先移動、再記錄。先退回這一項。
for a,b,n in [
 ("        gameState.player = {x: gameState.garcia.x, y: gameState.garcia.y}; \n        gameState.visited.push({x: gameState.player.x, y: gameState.player.y}); \n","        gameState.visited.push({x: gameState.player.x, y: gameState.player.y}); \n        gameState.player = {x: gameState.garcia.x, y: gameState.garcia.y}; \n",1),
]:
 assert new.count(a)==n,('authorized 12/29 己一 1 edit not found the expected number of times',a[:60],new.count(a))
 new=new.replace(a,b)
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
# 12/29 戊段（交接板 12/29 15:20）：戊二 3 要先退回，下一段丁二 1 才找得到它改過的那幾句。
# 待明暺看：戊二 3（冷血那句和「找到路線了」字幕：經過阿嬤家的最短 = 最短時，多說「經過阿嬤家的那一條也是 N 步」，N 現場算）
for a,b,n in [
 ("    coldSame:{ zh:'🤖 最短的路不只一條。經過阿嬤家的那一條也是 {n} 步。我挑了另一條。我只看見「距離」——這是我的極限。', en:'🤖 There is more than one shortest path. The one past Grandma\\'s house is also {n} steps. I picked another. I only see \"distance\". That\\'s my limit.', es:'🤖 Hay más de una ruta más corta. La que pasa por la casa de la abuela también tiene {n} pasos. Elegí otra. Solo veo \"distancia\": ese es mi límite.' },\n","",1),
 ("            setSub(coldLine(), '❄️');","            setSub(L(aiLines.cold), '❄️');",1),
 ("            goal: garciaOnAShortestPath() ? {\n                zh: '找到路線了！' + (gameState.aiPath.length - 1) + ' 步送達，這是最短的路。經過阿嬤家的那一條也是 ' + (gameState.aiPath.length - 1) + ' 步，這一條沒有經過。再按 ⏩ 看它走一遍。',\n                en: 'Route found! ' + (gameState.aiPath.length - 1) + ' steps to deliver, the shortest. The route past Grandma\\'s house is also ' + (gameState.aiPath.length - 1) + ' steps; this one does not pass it. Press ⏩ to watch it walk.',\n                es: '¡Ruta encontrada! ' + (gameState.aiPath.length - 1) + ' pasos para entregar, la más corta. La que pasa por la casa de la abuela también tiene ' + (gameState.aiPath.length - 1) + ' pasos; esta no pasa por ahí. Pulsa ⏩ para verla caminar.'\n            } : {\n","            goal: {\n",1),
]:
 assert new.count(a)==n,('authorized 12/29 戊二 3 edit not found the expected number of times',a[:60],new.count(a))
 new=new.replace(a,b)
# 12/29 丁段（交接板 12/29 11:30，明暺 12/29「照現在的方向先整個修好，再逐字看」）。每一項自己一段，(new 文字, af8d000 文字, 次數)；
# 先把這一項的改動退回 af8d000 的樣子，後面再退回更早已授權的改動，其餘故事程式照舊凍結。
# 待明暺看：丁二 1（阿嬤家其實在另一條同樣最短的路上；示範那一句和前後兩句照同一個事實改）
for a,b,n in [
 ('    cold:   { zh:\'🤖 最短的路不只一條。我挑了其中一條，沒有經過阿嬤家。我只看見「距離」——這是我的極限。\', en:\'🤖 There is more than one shortest path. I picked one, and it does not pass Grandma\\\'s house. I only see "distance". That\\\'s my limit.\', es:\'🤖 Hay más de una ruta más corta. Elegí una, y no pasa por la casa de la abuela. Solo veo "distancia": ese es mi límite.\' },','    cold:   { zh:\'🤖 阿嬤家不在最短路上,所以我不會過去。我只看見「距離」——這是我的極限。\', en:\'🤖 Grandma\\\'s house isn\\\'t on the shortest path, so I won\\\'t go. I only see "distance" — that\\\'s my limit.\', es:\'🤖 La casa de la abuela no está en la ruta corta, así que no iré. Solo veo "distancia" — ese es mi límite.\' },',1),
 ("desc:'你的路也沒有經過阿嬤家。三天後,她才被發現。'","desc:'你也走了最短路——沒繞去阿嬤家。三天後,她才被發現。'",1),
 ("desc:'Your route did not pass Grandma\\'s house either. She was found three days later.'","desc:'You also took the shortest path — never stopping at Grandma\\'s. She was found three days later.'",1),
 ("desc:'Tu ruta tampoco pasó por la casa de la abuela. La hallaron tres días después.'","desc:'También tomaste la ruta más corta — sin parar en casa de la abuela. La hallaron tres días después.'",1),
 ("            goal: {\n                zh: '找到路線了！' + (gameState.aiPath.length - 1) + ' 步送達，這是最短的路。最短的路不只一條，這一條沒有經過阿嬤家。再按 ⏩ 看它走一遍。',\n                en: 'Route found! ' + (gameState.aiPath.length - 1) + ' steps to deliver, the shortest. There is more than one shortest path, and this one does not pass Grandma\\'s house. Press ⏩ to watch it walk.',\n                es: '¡Ruta encontrada! ' + (gameState.aiPath.length - 1) + ' pasos para entregar, la más corta. Hay más de una ruta más corta, y esta no pasa por la casa de la abuela. Pulsa ⏩ para verla caminar.'\n            }","            goal: {\n                zh: '找到全程了!先看阿嬤、再送達,總共只要 ' + (gameState.aiPath.length - 1) + ' 步——跟「跳過阿嬤」幾乎一樣快。關懷,並不比較慢。再按 ⏩ 看它走一遍。',\n                en: 'Full route found! Visit Garcia, then deliver — just ' + (gameState.aiPath.length - 1) + ' steps, nearly as fast as skipping her. Kindness is not slower. Press ⏩ to watch it walk.',\n                es: '¡Ruta completa! Visitar a García y entregar — solo ' + (gameState.aiPath.length - 1) + ' pasos, casi tan rápido como saltarla. La bondad no es más lenta. Pulsa ⏩ para verla caminar.'\n            }",1),
]:
 assert new.count(a)==n,('authorized 12/29 edit not found the expected number of times',a[:60],new.count(a))
 new=new.replace(a,b)
# 12/29 戊段（交接板 12/29 15:20）。每一項自己一段，(new 文字, 改前文字, 次數)。
# 戊一文字：第一關（6a 側欄標題跟著清單走、6b 示範開頭兩句和刪掉走不到的 leg 1／reachGarcia、6c 西文 salvó → salvaste）
for a,b,n in [
 ("            document.getElementById('explored-list').textContent = st.closed.map(c => '(' + c.x + ',' + c.y + ')').join(' ');\n            setExploredTitle('explored');\n","            document.getElementById('explored-list').textContent = st.closed.map(c => '(' + c.x + ',' + c.y + ')').join(' ');\n",1),
 ("                zh: 'AI 志工出發前先想：把餐送到終點，走最短的路。黃框 = 候選格，f 值最小的先走。按 ⏩ 看它一步步想。',\n                en: 'The AI volunteer plans ahead: deliver the meal to the goal by the shortest route. Amber = candidates; lowest f goes first. Press ⏩ to watch it think.',\n                es: 'La IA planea: entregar la comida en la meta por la ruta más corta. Ámbar = candidatos; el f más bajo primero. Pulsa ⏩ para verla pensar.'","                zh: 'AI 志工出發前先想:先去看 Mrs. Garcia,再把餐送到終點。黃框 = 候選格,f 值最小的先走。按 ⏩ 看它一步步想。',\n                en: 'The AI volunteer plans ahead: first check on Mrs. Garcia, then deliver to the goal. Amber = candidates; lowest f goes first. Press ⏩ to watch it think.',\n                es: 'La IA planea: primero visitar a Mrs. Garcia, luego entregar en la meta. Ámbar = candidatos; el f más bajo primero. Pulsa ⏩ para verla pensar.'",1),
 ("。紫 = 看過,黃框 = 待考慮。目標是終點。',","。紫 = 看過,黃框 = 待考慮。這一段的目標是阿嬤家。',",1),
 ("'. Purple = examined, amber = waiting. The target is the goal.',","'. Purple = examined, amber = waiting. This leg aims for Mrs. Garcia.',",1),
 ("'. Morado = examinado, ámbar = en espera. El objetivo es la meta.'","'. Morado = examinado, ámbar = en espera. Esta etapa busca a Mrs. Garcia.'",1),
 ("            expand: {\n                zh: '往終點:' + c + ' f=' + st.f + '(g=' + st.g + '+h=' + st.h + ')。h 像指南針,把 AI 拉向終點。候選 ' + st.open.length + ' 格。',\n                en: 'To goal: ' + c + ' f=' + st.f + ' (g=' + st.g + '+h=' + st.h + '). h is a compass pulling toward the goal. ' + st.open.length + ' candidates.',\n                es: 'A la meta: ' + c + ' f=' + st.f + ' (g=' + st.g + '+h=' + st.h + '). h es una brújula hacia la meta. ' + st.open.length + ' candidatos.'\n            },","            expand: {\n                zh: (st.leg === 2 ? '往終點:' : '往阿嬤家:') + c + ' f=' + st.f + '(g=' + st.g + '+h=' + st.h + ')。h 像指南針,把 AI 拉向' + (st.leg === 2 ? '終點' : '阿嬤') + '。候選 ' + st.open.length + ' 格。',\n                en: (st.leg === 2 ? 'To goal: ' : 'To Mrs. Garcia: ') + c + ' f=' + st.f + ' (g=' + st.g + '+h=' + st.h + '). h is a compass pulling toward ' + (st.leg === 2 ? 'the goal' : 'Garcia') + '. ' + st.open.length + ' candidates.',\n                es: (st.leg === 2 ? 'A la meta: ' : 'A Mrs. Garcia: ') + c + ' f=' + st.f + ' (g=' + st.g + '+h=' + st.h + '). h es una brújula hacia ' + (st.leg === 2 ? 'la meta' : 'García') + '. ' + st.open.length + ' candidatos.'\n            },\n            reachGarcia: {\n                zh: '到阿嬤家了(第 ' + st.g + ' 步)!AI 停下來看她——這一趟關懷,只多花了它幾步。接著再按 ⏩,規劃去終點的路。',\n                en: 'Reached Mrs. Garcia (step ' + st.g + ')! The AI stops to check on her — this act of care cost only a few extra steps. Press ⏩ to plan the way to the goal.',\n                es: '¡Llegó a Mrs. Garcia (paso ' + st.g + ')! La IA se detiene a verla — este gesto costó solo unos pasos más. Pulsa ⏩ para planear la ruta a la meta.'\n            },",1),
 ("        else if (st.type === 'goal') kind = 'goal';","        else if (st.type === 'reachGarcia') kind = 'reachGarcia';\n        else if (st.type === 'goal') kind = 'goal';",1),
 ("you:'Tú: '+yourSteps+' pasos · entregado · <b>salvaste 1 vida</b>'","you:'Tú: '+yourSteps+' pasos · entregado · <b>salvó 1 vida</b>'",1),
 ("'¡Maestro! Sin margen, y salvaste una vida'","'¡Maestro! Sin margen, y salvó una vida'",1),
]:
 assert new.count(a)==n,('authorized 12/29 戊 edit not found the expected number of times',a[:60],new.count(a))
 new=new.replace(a,b)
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
