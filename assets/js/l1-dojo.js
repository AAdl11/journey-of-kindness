/* L1 UI adapter. Story/demo, media, stars and GA lifecycle remain in index.html. */
(function(){
'use strict';
const C=L1DojoCore, $=id=>document.getElementById(id);
const TEXT={
 title:['A* Dojo','A* 道場','Dojo A*'], coins:['Level 1 coins: {n}/{max}','第一關金幣：{n}／{max}','Monedas del nivel 1: {n}/{max}'],
 break:['Break it','破解','Romper'],predict:['Predict','預測','Predecir'],race:['Race','競速','Carrera'],tune:['Tune it','調參','Ajustar'],
 breakDesc:['Add roadblocks to make the route longer.','放路障，讓路線變長。','Añade obstáculos para alargar la ruta.'],
 predictDesc:['Guess which cell AI expands next.','猜 AI 下一步展開哪一格。','Adivina qué casilla expande la IA.'],
 raceDesc:['Visit Grandma, then match A*.','經過阿嬤，再追平 A*。','Visita a la abuela e iguala A*.'],
 tuneDesc:['⛰ Hills cost 3 steps. One run per map: explore less, keep the cheapest route.','⛰ 上坡一格算 3 步。每張圖只能跑一次：少探索，又要最省。','⛰ Las colinas cuestan 3 pasos. Una prueba por mapa: explora menos y conserva la ruta más barata.'],
 cost:['Opens at {n} coins','集滿 {n} 枚開啟','Se abre con {n} monedas'],
 costZero:['Start here','直接開始','Empieza aquí'],costOne:['Opens at 1 coin','集滿 1 枚開啟','Se abre con 1 moneda'],
 unlocked:['Unlocked','已解鎖','Desbloqueado'],locked:['Locked','尚未解鎖','Bloqueado'],passed:['Passed','已通過','Superado'],
 lockHint:['Pass the previous trial to unlock this mode.','通過上一層的考驗就能解鎖。','Supera la prueba anterior para desbloquear este modo.'],
 economy:['Each trial awards one coin, once. Coins unlock the next card.','每個考驗首次通過給一枚金幣，用來解鎖下一張卡。','Cada prueba da una moneda solo la primera vez. Las monedas desbloquean la siguiente tarjeta.'],
 economyRoute:['Pass Race to reach the Ataraxy Portico and Level 2. Tune it is an optional bonus.','過了「競速」就能進靜心之門、前往第二關。「調參」是加分挑戰，可跳過。','Supera Carrera para llegar al Portal de la Serenidad y al nivel 2. Ajustar es un desafío extra opcional.'],
 tapCard:['Tap a card to start.','點卡片開始。','Toca una tarjeta para empezar.'],
 clear:['Clear my roadblocks','清空我的路障','Borrar mis obstáculos'], cleared:['Your roadblocks have been cleared.','已清空你的路障。','Se borraron tus obstáculos.'],
 demo:['Watch the demo again','再看一次示範','Volver a ver la demostración'],menu:['Dojo menu','道場選單','Menú del dojo'],
 enterDojo:['Enter the dojo','進入道場','Entrar al dojo'],retry:['Try again','再試一次','Reintentar'],
 demoNext:['Go to your turn','進入你的回合','Ir a tu turno'],
 breakTask:['👉 Tap road cells to add roadblocks (up to 3). Make A*’s route {n} steps or longer to earn a coin. The route recalculates automatically after each roadblock.','👉 點道路放路障（最多 3 個），讓 A* 的路線變成 {n} 步以上，就拿到 1 枚金幣。每放一個，路線會自動重算。','👉 Toca calles para poner obstáculos (hasta 3). Haz que la ruta de A* tenga {n} pasos o más para ganar una moneda. La ruta se recalcula sola después de cada obstáculo.'],
 predictTask:['👉 Tap the cell A* will expand next. Get {n} of {total} right to earn a coin.','👉 點 A* 下一步會展開的格子。{total} 題答對 {n} 題，就拿到 1 枚金幣。','👉 Toca la casilla que A* expandirá. Acierta {n} de {total} para ganar una moneda.'],
 tuneTask:['👉 You tune the weight w. After you press Run A*, watch two numbers: cost C must be as low as with w = 1, and cells explored E must be at least 30% fewer than with w = 1. Do it on 2 maps in a row to pass and earn a coin. ⛰ hills cost 3 steps.','👉 要調的是權重 w。按「跑 A*」後看兩個數字：總成本 C 要和 w = 1 一樣低，探索格數 E 要比 w = 1 少三成以上。連續兩張圖都做到就過關，拿 1 枚金幣。⛰ 上坡一格算 3 步。','👉 Ajustas el peso w. Después de pulsar Ejecutar A*, mira dos números: el costo C debe ser tan bajo como con w = 1, y las casillas exploradas E deben ser al menos un 30% menos que con w = 1. Lógralo en 2 mapas seguidos para superar la prueba y ganar una moneda. ⛰ las colinas cuestan 3 pasos.'],
 tuneBonus:['Bonus challenge: Tune it (optional)','加分挑戰：調參（可跳過）','Desafío extra: Ajustar (opcional)'],
 tuneSkip:['This one is a bonus challenge. You can skip it.','這一項是加分挑戰，可以跳過。','Este es un desafío extra. Puedes saltarlo.'],
 toLevel2Arrow:['Go to Level 2 →','前往第二關 →','Ir al nivel 2 →'],
 allPassed:['All four dojo trials passed.','道場四項全過。','Superaste las cuatro pruebas del dojo.'],
 tuneStep1:['① Watch the demo first','① 先看示範','① Primero mira la demostración'],
 tuneStep2:['② Drag the weight w','② 拖權重 w','② Arrastra el peso w'],
 tuneStep3:['③ Press Run A* to see the result. You don’t tap cells here.','③ 按「跑 A*」看結果。這一項不用點格子。','③ Pulsa Ejecutar A* para ver el resultado. Aquí no tocas casillas.'],
 tuneLegend:['Dark blue cells: explored; their count is E. Gold cells: the route found. Green cells: not explored yet. Yellow-edged cells: candidates; the number in the corner is their f. ⛰ = hill, 3 steps.','深藍格是已探索的格子，數量就是 E。金色格是找到的路線。綠色格還沒探索。黃框格是候選格，角落的數字是它的 f。⛰ 是上坡，算 3 步。','Casillas azul oscuro: exploradas; su cantidad es E. Casillas doradas: la ruta encontrada. Casillas verdes: aún sin explorar. Casillas con borde amarillo: candidatas; el número de la esquina es su f. ⛰ = colina, 3 pasos.'],
 toLevel2:['Go to Level 2','前往第二關','Ir al nivel 2'],
 demoPlaying:['🎬 The AI shows you first. Your turn starts in a moment.','🎬 AI 先示範一次，馬上換你。','🎬 La IA te muestra primero. Enseguida es tu turno.'],
 breakDemoPick:['🎬 The AI taps a road cell on the route. That drops a roadblock.','🎬 AI 點路線上的一格道路，放下一個路障。','🎬 La IA toca una calle de la ruta y pone un obstáculo.'],
 breakDemoResult:['🎬 A* went around it: {a} steps before, {b} steps now. Find spots that force a longer way around.','🎬 A* 繞過去了：原本 {a} 步，現在 {b} 步。找出逼它繞更遠的位置。','🎬 A* lo rodeó: antes {a} pasos, ahora {b}. Busca lugares que la obliguen a dar más vuelta.'],
 yourTurnBreak:['✋ Your turn. Tap a road cell to add a roadblock. Tap it again to remove it.','✋ 換你了。點一格道路放路障，再點一次就移除。','✋ Tu turno. Toca una calle para poner un obstáculo. Tócalo otra vez para quitarlo.'],
 predictDemo:['🎬 Watch: A* always expands the open cell with the lowest f (the small number in the corner).','🎬 看好：A* 每次都展開候選格裡 f 最小的那一格（格子角落的小數字）。','🎬 Mira: A* siempre expande la casilla abierta con la f más baja (el número pequeño de la esquina).'],
 yourTurnPredict:['✋ Your turn. Tap the cell with the lowest f.','✋ 換你了。點 f 最小的那一格。','✋ Tu turno. Toca la casilla con la f más baja.'],
 tuneDemo1:['🎬 Demo 1/4: first, w goes to 0. With w = 0 the search ignores the goal and spreads out by path cost.','🎬 示範 1/4：先把 w 拖到 0。w = 0 不看終點，只照走過的成本往外找。','🎬 Demostración 1/4: primero, w va a 0. Con w = 0 la búsqueda ignora la meta y se expande según el costo del camino.'],
 tuneDemo2:['🎬 Demo 2/4: w = 0 explored {e} cells (E), cost {c} (C). Keep these two numbers in mind.','🎬 示範 2/4：w = 0 探索了 {e} 格（E），總成本 {c}（C）。記住這兩個數字。','🎬 Demostración 2/4: w = 0 exploró {e} casillas (E), costo {c} (C). Recuerda estos dos números.'],
 tuneDemo3:['🎬 Demo 3/4: now w goes to 1. That is A*. It uses h to search toward the goal.','🎬 示範 3/4：再把 w 拖到 1，就是 A*。它會參考 h，往終點的方向找。','🎬 Demostración 3/4: ahora w va a 1. Eso es A*. Usa h para buscar hacia la meta.'],
 tuneDemo4:['🎬 Demo 4/4: w = 1 explored {e} cells, cost {c}. Compared with w = 0: E went from {e0} to {e}, C from {c0} to {c}.','🎬 示範 4/4：w = 1 探索了 {e} 格，總成本 {c}。跟 w = 0 比：E 從 {e0} 變 {e}，C 從 {c0} 變 {c}。','🎬 Demostración 4/4: w = 1 exploró {e} casillas, costo {c}. Comparado con w = 0: E pasó de {e0} a {e}, C de {c0} a {c}.'],
 yourTurnTune:['Your turn: drag the weight w, then press Run A*. You don’t tap cells here. Map {r} of 2, one run per map.','換你了：拖權重 w，再按『跑 A*』。這一項不用點格子。第 {r} 張圖，共 2 張，每張只能跑一次。','Tu turno: arrastra el peso w y luego pulsa Ejecutar A*. Aquí no tocas casillas. Mapa {r} de 2, una sola prueba por mapa.'],
 raceDemo:['🎬 Watch the AI’s route to Grandma first. Then it’s your turn.','🎬 先看 AI 怎麼走到阿嬤家，然後換你。','🎬 Primero mira la ruta de la IA hasta la abuela. Luego es tu turno.'],
 showMe:['▶ Show me how','▶ 示範給我看','▶ Muéstrame cómo'],
 backToBoard:['Back to the board','回到地圖','Volver al tablero'],
 playAgain:['Play again','再玩一次','Jugar otra vez'],
 coinEarned:['Coins now: {n}.','金幣現在：{n} 枚。','Monedas ahora: {n}.'],
 backMenu:['← Dojo menu','← 道場選單','← Menú del dojo'],
 route:['Route now: {n} steps','路線現在：{n} 步','Ruta ahora: {n} pasos'],goal:['Goal: {n}+ steps','目標：{n} 步以上','Meta: {n}+ pasos'],walls:['Walls: {n}/3','路障：{n}/3','Muros: {n}/3'],
 wallLimit:['You can place up to 3 roadblocks.','最多可放 3 個路障。','Puedes colocar hasta 3 obstáculos.'],
 noPath:['No path, so A* can’t find a route. The goal is a longer detour, not a full block. Remove a roadblock.','沒有路了，A* 找不到路線。目標是讓它繞遠路，不是把路堵死。請移除一個路障。','No hay ruta, así que A* no encuentra camino. La meta es un rodeo más largo, no bloquearla del todo. Quita un obstáculo.'],
 offRoute:['That roadblock isn’t on A*’s route, so the route didn’t change. Put one on the current route to force a detour.','這個路障不在 A* 的路線上，所以路線沒變。放在目前的路線上，才會逼它繞路。','Ese obstáculo no está en la ruta de A*, así que la ruta no cambió. Ponlo en la ruta actual para obligarla a desviarse.'],
 breakPass:['You just made A* work harder. +1 coin','你讓 A* 多費了一番功夫。+1 金幣','Acabas de hacer trabajar más a A*. +1 moneda'],
 againPass:['Trial passed. This mode’s coin was already earned.','考驗通過。這一層的金幣已經領過了。','Prueba superada. Ya ganaste la moneda de este modo.'],
 predictCount:['Correct: {correct}/{total} · Guess {step}/{total}','答對：{correct}/{total} · 第 {step}/{total} 步','Aciertos: {correct}/{total} · Paso {step}/{total}'],
 correct:['Correct! +1','猜對了！+1','¡Correcto! +1'],wrong:['The next cell has f = {f}.','下一個展開的格子 f = {f}。','La siguiente casilla tiene f = {f}.'],
 predictPass:['Prediction trial passed. +1 coin','預測考驗通過。+1 金幣','Prueba de predicción superada. +1 moneda'],
 predictScope:['This trial only looks at the first {total} cells A* expands, straight from the truck to home. Visiting Grandma on the way comes in the next trial, Race.','這一層只看 A* 最先展開的 {total} 格，直接從貨車算到終點。先經過阿嬤再回家，是下一層「競速」的事。','Esta prueba solo mira las primeras {total} casillas que A* expande, directo del camión a casa. Pasar por la abuela viene en la siguiente prueba, Carrera.'],
 predictFail:['{correct}/{total} correct. Try again on the same map.','答對 {correct}/{total} 步。在同一張地圖再試一次。','{correct}/{total} aciertos. Reintenta en el mismo mapa.'],
 hint:['Why does this happen?','為什麼？','¿Por qué ocurre?'],
 frontier:['h estimates distance to the goal, so lower f often pulls the frontier toward it.','h 估計到終點的距離，所以較小的 f 常讓候選範圍往終點延伸。','h estima la distancia a la meta, por eso una f menor suele orientar la frontera hacia ella.'],
 weight:['Weight w','權重 w','Peso w'],dijkstra:['0 = Uniform-cost search (UCS, ignores h)','0 = 均一成本搜尋 UCS（不看 h）','0 = Búsqueda de costo uniforme (UCS, ignora h)'],
 astar:['1 = A*','1 = A*','1 = A*'],greedy:['3 = Weighted A* (leans greedy)','3 = 加權 A*（偏貪婪）','3 = A* ponderado (tiende a voraz)'],
 tuneNote:['w = 0 ignores the goal and spreads out by path cost (uniform-cost search, UCS). w = 1 is A*: h never overestimates, so the route is always the cheapest. w > 1 is weighted A*. It trusts h more than it should: fewer cells explored, but it may drive straight over hills. How much can you trust h on this map?','w = 0 不看終點，依路徑成本往外擴散（均一成本搜尋 UCS）。w = 1 是 A*：h 從不高估，所以路線一定最省。w > 1 是加權 A*，太相信 h：探的格子變少，但可能直接衝上坡。這張圖上，h 能信多少？','w = 0 ignora la meta y se expande según el costo del camino (búsqueda de costo uniforme, UCS). w = 1 es A*: h nunca sobreestima, así que la ruta siempre es la más barata. w > 1 es A* ponderado y confía de más en h: explora menos, pero puede subir directo por las colinas. ¿Cuánto puedes confiar en h en este mapa?'],
 explored:['Explored E: {n}','探索格數 E：{n}','Exploradas E: {n}'],length:['Path L: {n}','路徑長度 L：{n}','Longitud L: {n}'],
 baseline:['w = 1 baseline: E₁ = {e}, C₁ = {l}','w = 1 基準：E₁ = {e}，C₁ = {l}','Referencia w = 1: E₁ = {e}, C₁ = {l}'],
 runTune:['▶ Run A*','▶ 跑 A*','▶ Ejecutar A*'],nextMap:['New map','換新圖','Mapa nuevo'],routeCost:['Cost C: {n}','總成本 C：{n}','Costo C: {n}'],slowLegend:['⛰ = hill, 3 steps','⛰ = 上坡，算 3 步','⛰ = colina, 3 pasos'],tuneWrongCost:['Cost {c} is more than {b}. w trusted h too much and drove over hills. Try a new map.','總成本 {c}，比 {b} 高。w 太相信 h，直接衝上坡。換張新圖再試。','Costo {c}, más que {b}. w confió de más en h y subió las colinas. Prueba un mapa nuevo.'],tuneWrongExplore:['Cheapest route kept, but {e} cells explored. It needed {max} or fewer. Try a new map.','路線一樣省，但探索了 {e} 格，要 {max} 格以內。換張新圖再試。','Ruta más barata, pero exploró {e} casillas. Hacían falta {max} o menos. Prueba un mapa nuevo.'],tuneRoundPass:['✅ Map 1 cleared. One more: the hills move.','✅ 第 1 張圖過了。再一張，上坡會換位置。','✅ Mapa 1 superado. Uno más: las colinas cambian de lugar.'],tierBasic:['Beginner','入門','Principiante'],tierMid:['Advanced','進階','Avanzado'],tierMaster:['Master','大師','Maestro'],
 tunePass:['A* Master · +1 coin','A* 大師 · +1 金幣','Maestro A* · +1 moneda'],master:['A* Master','A* 大師','Maestro A*'],
 weightHint:['When w > 1, w·h can overestimate the remaining cost, so the shortest route is no longer guaranteed.','w > 1 時，w·h 可能高估剩餘成本，失去 admissible 的保證，因此可能找到次佳路線。','Cuando w > 1, w·h puede sobreestimar el costo restante y ya no se garantiza la ruta más corta.'],
 moved:['A roadblock was moved to the nearest free cell.','一個路障已移到最近的空格。','Se movió un obstáculo a la casilla libre más cercana.'],
 removed:['One of your roadblocks blocked today’s route and has been removed.','你昨天的一個路障今天擋住路了，已移開。','Uno de tus obstáculos bloqueaba la ruta de hoy y se retiró.'],
 removedTune:['A roadblock made the tuning trial impossible and has been removed.','一個路障讓調參考驗無解，已移開。','Un obstáculo impedía resolver la prueba de ajuste y se retiró.'],
 storage:['Progress could not be saved on this device.','這個裝置目前無法儲存進度。','No se pudo guardar el progreso en este dispositivo.'],
 raceHelp:['Visit Grandma, then reach home in {n} steps or fewer to earn a coin.','先經過阿嬤家，再在 {n} 步內到終點，就拿到 1 枚金幣。','Visita a la abuela y llega a casa en {n} pasos o menos para ganar una moneda.'],
 astarSteps:['A*: {n} steps','A*：{n} 步','A*: {n} pasos'],playerSteps:['You: {n} steps','你：{n} 步','Tú: {n} pasos'],
 raceTie:['I tied A* in {n} steps.','我跟 A* 平手，{n} 步。','Empaté con A* en {n} pasos.'],
 raceBetter:['I beat A* by {n} steps.','我比 A* 少 {n} 步。','Superé a A* por {n} pasos.'],
 racePass:['Race trial passed. +1 coin','競速考驗通過。+1 金幣','Prueba de carrera superada. +1 moneda'],
 portico:['Ataraxy Portico','靜心之門','Portal de la Serenidad'],
 saveCard:['Save a screenshot of this card.','可截圖保存這張成績卡。','Puedes guardar una captura de esta tarjeta.']
};
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function strings(id,values={}){return TEXT[id].map(s=>s.replace(/\{(\w+)\}/g,(_,k)=>values[k]??''));}
function text(id,v){return strings(id,v)[['en','zh','es'].indexOf(currentLang)]||strings(id,v)[0];}
function tag(id,v={},name='span'){const a=strings(id,v);return `<${name} data-en="${esc(a[0])}" data-zh="${esc(a[1])}" data-es="${esc(a[2])}">${esc(text(id,v))}</${name}>`;}
function button(id,action,primary=false){return `<button class="dojo-btn${primary?' primary':''}" data-dojo-action="${action}">${tag(id)}</button>`;}
let statsGroup=null,statsAnchor=null;
function restoreStats(){if(statsGroup&&statsAnchor?.parentNode)statsAnchor.parentNode.insertBefore(statsGroup,statsAnchor.nextSibling);}
let storage;try{storage=localStorage;}catch(_){storage={getItem(){throw Error('Storage denied');},setItem(){throw Error('Storage denied');}};}
let state=C.load(storage),map=null,mode='demo',view=null,prediction=null,runId=0,startingRace=false,epoch=0,notice='',lastBreak=null,lastTune=null,trialPassed=false;
function persist(){if(!C.save(storage,state)){notice=tag('storage');return false;}return true;}
function analytics(name,params){if(window.jokAnalytics)jokAnalytics.event(name,params);}
function combined(){return map.walls.concat(state.walls);}
// A trial's first visit plays a short AI demo; player input waits until it ends.
let demoActive=false,demoCleanup=null;
function endDemo(){demoActive=false;if(demoCleanup){const f=demoCleanup;demoCleanup=null;f();}}
function stopView(){runId++;endDemo();if(view){view.destroy();view=null;}prediction=null;}
function stopMeditation(){epoch++;const a=$('meditation-music');a.pause();a.currentTime=0;}
function repair(requireTune=false){
    const r=C.repair(map.walls,state.walls,requireTune);state.walls=r.walls;state.wallsSeed=map.seed;
    if(r.moved)notice+=tag('moved')+' ';
    if(r.removed)notice+=tag(requireTune?'removedTune':'removed')+' ';
    persist();
}
function setView(next){
    mode=next;document.body.dataset.dojoView=next;
    $('dojo-shell').hidden=!['menu','break','predict','tune'].includes(next);
    $('dojo-demo-tools').hidden=next!=='demo';
    $('dojo-race-compare').hidden=next!=='race';
    showScreen('game-screen');
}
// Mode names inside a sentence must follow the language, so these are built per language.
const NEXT=['Next: {m}','下一關：{m}','Siguiente: {m}'],UNLOCKED=['{m} is now unlocked.','「{m}」已解鎖。','{m} ya está desbloqueado.'];
function tagParts(a,name='span'){return `<${name} data-en="${esc(a[0])}" data-zh="${esc(a[1])}" data-es="${esc(a[2])}">${esc(a[['en','zh','es'].indexOf(currentLang)]??a[0])}</${name}>`;}
function withMode(tpl,m){return tagParts(tpl.map((t,i)=>t.replace('{m}',TEXT[m][i])));}
function nextMode(m){return C.MODES[C.MODES.indexOf(m)+1]||null;}
function updateCoins(){document.querySelectorAll('.dojo-coins,.dojo-sticky-coins').forEach(e=>{e.innerHTML=tag('coins',{n:state.coins,max:C.MODES.length});});}
function sticky(show){
    let bar=$('dojo-sticky');if(!bar){bar=document.createElement('div');bar.id='dojo-sticky';document.body.appendChild(bar);}
    bar.innerHTML=`<button class="dojo-btn" data-dojo-action="menu">${tag('backMenu')}</button><span class="dojo-sticky-coins">${tag('coins',{n:state.coins,max:C.MODES.length})}</span>`;bar.hidden=!show;
}
const TIER={break:'tierBasic',predict:'tierMid',race:'tierMid',tune:'tierMaster'};
function menu(){
    restoreStats();
    stopView();stopCinematic();searchViz.active=false;gameState.mode='dojo';stopMeditation();
    setView('menu');
    $('dojo-shell').innerHTML=`<section class="dojo-panel"><div class="dojo-top"><p class="dojo-eyebrow">L1 · A*</p><div class="dojo-coins">${tag('coins',{n:state.coins,max:C.MODES.length})}</div></div><h1 class="dojo-title">${tag('title')}</h1><p class="dojo-help">${tag('economy')} ${tag('economyRoute')}</p><p class="dojo-help dojo-tapcard">👆 ${tag('tapCard')}</p><p class="dojo-status" id="dojo-notice" aria-live="polite">${notice}</p><div class="dojo-cards">${C.MODES.map((m,i)=>`<button class="dojo-card" data-dojo-mode="${m}" data-locked="${!C.unlocked(state,m)}" data-passed="${state.passed[m]}"><small>0${i+1} · ${tag(TIER[m])} · ${i===0?tag('costZero'):i===1?tag('costOne'):tag('cost',{n:i})}</small><strong>${tag(m)}</strong><small>${tag(m+'Desc')}</small><small>${tag(state.passed[m]?'passed':C.unlocked(state,m)?'unlocked':'locked')}</small></button>`).join('')}</div>${state.master?`<div class="dojo-success" id="dojo-master">🏅 ${tag('master')}</div>`:''}${state.passed.race?`<div class="dojo-actions">${button('toLevel2','level2',true)}</div>`:''}<div class="dojo-actions">${button('clear','clear')}${button('demo','demo')}</div><p class="dojo-note">${esc(map.seed)}</p></section>`;
    sticky(false);
    $('dojo-shell').scrollIntoView({block:'start'});
}
function hintBlock(id){return `<details class="dojo-hint"><summary>${tag('hint')}</summary><p>${tag(id)}</p>${button('backToBoard','board')}</details>`;}
function shell(m,vars={}){
    restoreStats();
    setView(m);gameState.mode='dojo';
    const top=`<div class="dojo-top">${button('menu','menu')}<div class="dojo-coins">${tag('coins',{n:state.coins,max:C.MODES.length})}</div></div><h1 class="dojo-mode-title">${tag(m)}</h1>`;
    if(m==='tune'){
        // 12/28: three steps in the order the player acts; the board needs no taps here.
        $('dojo-shell').innerHTML=`<section class="dojo-panel">${top}<p class="dojo-status" id="dojo-notice" aria-live="polite">${notice}</p>
<div class="dojo-step"><p class="dojo-step-title">${tag('tuneStep1')}</p><div class="dojo-actions">${button('showMe','showme')}</div></div>
<div class="dojo-step"><p class="dojo-step-title">${tag('tuneStep2')}</p><p id="dojo-status" class="dojo-status dojo-turn" aria-live="polite"></p><div id="dojo-extra"></div></div>
<div class="dojo-step"><p class="dojo-step-title">${tag('tuneStep3')}</p><div class="dojo-actions"><button class="dojo-btn primary" id="dojo-run" data-dojo-action="tunerun">${tag('runTune')}</button></div><p class="dojo-help" id="dojo-task">${tag('tuneTask')}</p></div>
<div id="dojo-metrics" class="dojo-metrics"></div><p id="dojo-baseline" class="dojo-help"></p><div id="dojoboard"></div><p class="dojo-legend">${tag('tuneLegend')}</p><div id="dojo-result"></div><div id="dojo-skip"></div><div id="dojo-bottom"></div></section>`;
    }else{
        $('dojo-shell').innerHTML=`<section class="dojo-panel">${top}<p class="dojo-task" id="dojo-task">${tag(m+'Task',vars)}</p><p class="dojo-status" id="dojo-notice" aria-live="polite">${notice}</p><div id="dojo-metrics" class="dojo-metrics"></div><div class="dojo-panelstats" id="dojo-panelstats"></div><div id="dojo-extra"></div><p id="dojo-status" class="dojo-status dojo-turn" aria-live="polite"></p><div id="dojoboard"></div><div id="dojo-result"></div><div id="dojo-bottom"></div></section>`;
        $('dojo-panelstats').appendChild(statsGroup);
    }
    sticky(true);
    $('dojo-shell').scrollIntoView({block:'start'});
}
function showStatus(id,vars={}){if($('dojo-status'))$('dojo-status').innerHTML=tag(id,vars);}
function panel(snapshot){if(!snapshot)return;for(const k of ['g','h','f'])$(k+'-value').textContent=snapshot[k];}
function renderCell(cell,p,frame){
    const k=C.key(p),walls=new Set(frame.grid.walls.map(C.key));
    const slow=(frame.grid.costs||[]).some(q=>C.same(q,p));
    cell.textContent=C.same(p,C.START)?'🚚':C.same(p,C.GOAL)?'🏠':C.same(p,C.GARCIA)?'👵':walls.has(k)?'■':slow?'⛰':'';
    if(slow)cell.classList.add('dojo-slow');
    if(state.walls.some(q=>C.same(q,p)))cell.classList.add('dojo-player-wall');
    const candidate=frame.snapshot?.open.find(q=>C.same(p,q));
    if(candidate){const n=document.createElement('small');n.className='dojo-f';n.textContent=candidate.f;cell.appendChild(n);}
}
function mount(w=1,onCellClick,play=false,speed=120,board=null){
    if(view)view.destroy();
    const g=board?C.grid(board.walls,w,C.START,C.GOAL,board.costs):C.grid(combined(),w);
    view=mountAStar($('dojoboard'),g,{renderCell,onCellClick,sound:()=>soundEnabled,onStep:panel});
    if(play)view.setSpeed(speed).play();
    return view;
}
// Draw the finished search and its route at once, so a tap shows its effect immediately.
function showFinal(r){const last=r.steps[r.steps.length-1];view.redraw(last,r.path||[]);panel(last);}
function flash(p){const el=$('dojoboard')?.querySelector(`[data-x="${p.x}"][data-y="${p.y}"]`);if(el)el.classList.add('dojo-flash');}
function award(m,params){
    if(trialPassed)return false;trialPassed=true;
    const first=C.award(state,m);persist();
    analytics('l1_'+m+'_pass',params);
    if(first)analytics('l1_coin',{coins_total:state.coins});
    return first;
}
function resultHtml(id,first,m,extraButtons=''){
    const next=nextMode(m),open=next&&C.unlocked(state,next);
    const earned=first?`<p>${tag('coinEarned',{n:state.coins})}${open?' '+withMode(UNLOCKED,next):''}</p>`:'';
    const nextButton=open?`<button class="dojo-btn primary" data-dojo-mode="${next}">${withMode(NEXT,next)}</button>`:'';
    return `<div class="dojo-success" id="dojo-pass"><h3>${tag(first?id:'againPass')}</h3>${earned}<div class="dojo-actions">${nextButton}${extraButtons||button('playAgain','retry',!open)}${button('menu','menu')}</div></div>`;
}
function result(id,first,m){
    $('dojo-result').innerHTML=resultHtml(id,first,m);updateCoins();
    $('dojo-result').scrollIntoView({block:'center',behavior:'smooth'});
}
function runBreak(){
    const goal=C.breakTarget(map.walls),current=C.search(combined()),extra=current.path?current.length-goal.base:null;
    lastBreak={n0:goal.base,n:current.length,extra,walls:state.walls.length,target:goal.target};
    $('dojo-metrics').innerHTML=tag('route',{n:current.length??'—'})+tag('goal',{n:goal.target})+tag('walls',{n:state.walls.length});
    mount(1,breakClick);showFinal(current);
    if(!current.path){showStatus('noPath');return;}
    if(!demoActive&&!trialPassed&&current.length>=goal.target){
        const first=award('break',{extra_steps:extra,walls_used:state.walls.length});result('breakPass',first,'break');
    }
}
function breakClick(x,y){
    if(mode!=='break')return;
    if(demoActive){showStatus('demoPlaying');return;}
    const p={x,y};
    if(C.protectedCell(p)||map.walls.some(q=>C.same(p,q)))return;
    const at=state.walls.findIndex(q=>C.same(p,q));
    let offRoute=false;
    if(at>=0)state.walls.splice(at,1);
    else if(state.walls.length<3){const prev=C.search(combined());state.walls.push(p);offRoute=!(prev.path||[]).some(q=>C.same(p,q));}
    else{showStatus('wallLimit');return;}
    state.wallsSeed=map.seed;persist();showStatus(offRoute?'offRoute':'yourTurnBreak');runBreak();
}
function breakDemo(){
    if(demoActive)return;
    const version=runId,saved=state.walls.map(p=>({...p})),base=C.search(map.walls);
    // Demo a roadblock that A* simply walks around (same length), so it teaches
    // the move without giving away a passing spot.
    const options=(base.path||[]).filter(q=>!C.protectedCell(q)).map(q=>({q,r:C.search(map.walls.concat([q]))}))
        .filter(o=>o.r.path&&C.race(map.walls.concat([o.q])));
    const pick=options.find(o=>o.r.length===base.length)||options[0];
    if(!pick){state.breakDemoSeen=true;persist();showStatus('yourTurnBreak');return;}
    demoActive=true;demoCleanup=()=>{state.walls=saved;};
    state.walls=[];runBreak();showStatus('demoPlaying');
    const alive=()=>version===runId&&mode==='break'&&demoActive;
    setTimeout(()=>{if(!alive())return;flash(pick.q);showStatus('breakDemoPick');},1200);
    setTimeout(()=>{if(!alive())return;state.walls=[{...pick.q}];runBreak();showStatus('breakDemoResult',{a:base.length,b:pick.r.length});},3200);
    setTimeout(()=>{
        if(!alive())return;
        demoCleanup=null;demoActive=false;state.walls=saved;state.breakDemoSeen=true;persist();runBreak();showStatus('yourTurnBreak');
    },7600);
}
function breakMode(){
    shell('break',{n:C.breakTarget(map.walls).target});
    $('dojo-bottom').innerHTML=hintBlock('frontier')+`<div class="dojo-actions">${button('showMe','showme')}</div>`;
    runBreak();
    if(!state.breakDemoSeen)breakDemo();else if(!trialPassed)showStatus('yourTurnBreak');
}
function predictMetrics(){const p=prediction;$('dojo-metrics').innerHTML=tag('predictCount',{correct:p.correct,total:p.total,step:Math.min(p.index+1,p.total)});}
function predictMode(){
    const r=C.search(combined()),total=Math.min(10,r.steps.length-1);
    shell('predict',{n:Math.ceil(.7*total),total});
    prediction={steps:r.steps.slice(1),total,index:0,correct:0,locked:false};
    $('dojo-bottom').innerHTML=hintBlock('frontier')+`<div class="dojo-actions">${button('showMe','showme')}</div>`;
    mount(1,predictClick);predictFrame();
    if(!state.predictDemoSeen)predictDemo();else showStatus('yourTurnPredict');
}
function predictFrame(){
    const p=prediction;
    if(p.index>=p.total){
        const passed=p.correct>=Math.ceil(.7*p.total);p.locked=true;
        if(passed){const first=award('predict',{correct:p.correct,total:p.total});result('predictPass',first,'predict');document.querySelector('#dojo-pass h3')?.insertAdjacentHTML('afterend',`<p class="dojo-help">${tag('predictScope',{total:p.total})}</p>`);}
        else{$('dojo-result').innerHTML=`<div class="dojo-success">${tag('predictFail',{correct:p.correct,total:p.total})}<div class="dojo-actions">${button('retry','retry',true)}${button('menu','menu')}</div></div>`;$('dojo-result').scrollIntoView({block:'center',behavior:'smooth'});}
        predictMetrics();return;
    }
    const first=C.search(combined()).steps[0];
    const previous=p.index?p.steps[p.index-1]:first;
    view.redraw(previous,[]);panel(previous);
    predictMetrics();
}
function predictDemo(){
    if(demoActive||!prediction)return;
    const version=runId,steps=C.search(combined()).steps;
    demoActive=true;prediction.locked=true;$('dojo-result').innerHTML='';
    view.redraw(steps[0],[]);panel(steps[0]);showStatus('predictDemo');
    const alive=()=>version===runId&&mode==='predict'&&demoActive;
    let i=0;
    const tick=()=>{
        if(!alive())return;
        if(i>=2||!steps[i+1]){
            demoActive=false;state.predictDemoSeen=true;persist();
            Object.assign(prediction,{index:0,correct:0,locked:false});trialPassed=false;predictFrame();showStatus('yourTurnPredict');return;
        }
        flash(steps[i+1].current);
        setTimeout(()=>{if(!alive())return;view.redraw(steps[i+1],[]);panel(steps[i+1]);i++;setTimeout(tick,1000);},1500);
    };
    setTimeout(tick,1800);
}
function predictClick(x,y){
    const p=prediction;if(mode!=='predict'||!p)return;
    if(demoActive){showStatus('demoPlaying');return;}
    if(p.locked)return;
    const next=p.steps[p.index],open=p.index?p.steps[p.index-1].open:C.search(combined()).steps[0].open;
    const chosen=open.find(q=>q.x===x&&q.y===y),correct=!!chosen&&chosen.f===next.f;
    p.locked=true;const version=runId;
    if(correct){p.correct++;showStatus('correct');const cell=$('dojoboard').querySelector(`[data-x="${x}"][data-y="${y}"]`);cell.classList.add('dojo-correct');}
    else{showStatus('wrong',{f:next.f});flash(next.current);}
    setTimeout(()=>{
        if(version!==runId||mode!=='predict')return;
        view.redraw(next,[]);panel(next);p.index++;p.locked=false;predictFrame();
    },correct?450:1000);
}
// Master tier. Each map gets seeded hills; the player sets w without seeing E or C,
// then runs once. Two maps in a row earn the coin, and the second map is one where
// the largest w loses the cheapest route, so "always slide to max" cannot pass.
// A wrong run, a reload or a replay never re-rolls a map in the player's favour.
let tuneBoard=null,tuneLocked=false;
function tuneBoardFor(){
    const round=state.tuneStreak,base=map.seed+':tune:'+state.tuneAttempt;
    for(const strict of round===1?[true,false]:[false])for(let k=0;k<12;k++){
        const costs=C.slowRoads(map.walls,base+':'+k,strict);if(costs)return {walls:map.walls,costs};
    }
    return {walls:map.walls,costs:[]};
}
function tuneSearch(w){return C.search(tuneBoard.walls,w,C.START,C.GOAL,tuneBoard.costs);}
function tuneShow(w,speed=80){
    const base=tuneSearch(1),r=tuneSearch(w);
    $('dojo-weight-value').textContent=w;
    $('dojo-metrics').innerHTML=tag('explored',{n:r.explored})+tag('routeCost',{n:r.cost??'—'});
    $('dojo-baseline').innerHTML=tag('baseline',{e:base.explored,l:base.cost});
    mount(w,null,true,speed,tuneBoard);
    return {base,r};
}
function tuneCommit(){
    if(demoActive||tuneLocked||trialPassed)return;
    tuneLocked=true;$('dojo-run').disabled=true;$('dojo-weight').disabled=true;
    const w=Number($('dojo-weight').value),{base,r}=tuneShow(w),max=Math.floor(.7*base.explored);
    lastTune={w,explored:r.explored,cost:r.cost,baseline_explored:base.explored,baseline_cost:base.cost,round:state.tuneStreak+1};
    const ok=r.path&&r.cost===base.cost&&r.explored<=max;
    state.tuneAttempt++;
    const again=`<div class="dojo-actions">${button('nextMap','tunenext',true)}${button('menu','menu')}</div>`;
    if(ok&&state.tuneStreak===1){state.tuneStreak=0;persist();const first=award('tune',{w,explored:r.explored,baseline_explored:base.explored});tunePassCard(first);return;}
    if(ok){state.tuneStreak=1;persist();$('dojo-result').innerHTML=`<div class="dojo-success"><p>${tag('tuneRoundPass')}</p>${again}</div>`;}
    else{state.tuneStreak=0;persist();tuneFailed=true;$('dojo-result').innerHTML=`<div class="dojo-hint-box"><p>${r.cost!==base.cost?tag('tuneWrongCost',{c:r.cost??'—',b:base.cost}):tag('tuneWrongExplore',{e:r.explored,max})}</p>${again}</div>`;tuneSkipBox();}
    showResult();
}
// 12/28: the bonus-skip box appears only right after a failed run, under the result, and never once Tune is passed.
let tuneFailed=false;
function tuneSkipBox(){
    const box=$('dojo-skip');if(!box)return;
    box.innerHTML=tuneFailed&&!state.passed.tune?`<div class="dojo-hint-box dojo-skip"><p>${tag('tuneSkip')}</p><div class="dojo-actions">${button('toLevel2Arrow','level2',true)}</div></div>`:'';
}
function tunePassCard(first){
    const all=C.MODES.every(m=>state.passed[m]);
    $('dojo-skip').innerHTML='';
    $('dojo-result').innerHTML=`<div class="dojo-success" id="dojo-pass"><h3>${tag(first?'tunePass':'againPass')}</h3>${first?`<p>${tag('coinEarned',{n:state.coins})}</p>`:''}${all?`<p>${tag('allPassed')}</p>`:''}<div class="dojo-actions">${button('toLevel2Arrow','level2',true)}${button('playAgain','retry')}${button('menu','menu')}</div></div>`;
    updateCoins();showResult();
}
// Keep a result card fully clear of the fixed bottom bar on phones.
function showResult(){const skip=$('dojo-skip'),el=skip&&skip.innerHTML?skip:$('dojo-result');if(el)el.scrollIntoView({block:'end',behavior:'smooth'});}
function tuneDemo(){
    if(demoActive)return;
    const version=runId,slider=$('dojo-weight'),r0=tuneSearch(0),r1=tuneSearch(1),SPEED=170;
    demoActive=true;slider.disabled=true;$('dojo-run').disabled=true;
    demoCleanup=()=>{if($('dojo-weight')&&!tuneLocked){$('dojo-weight').disabled=false;$('dojo-run').disabled=false;}};
    const alive=()=>version===runId&&mode==='tune'&&demoActive;
    const later=(ms,f)=>setTimeout(()=>{if(alive())f();},ms);
    // Each run plays at SPEED ms per step; wait for the renderer to finish before the next sentence.
    const play=(w,then)=>{slider.value=String(w);const v=tuneShow(w,SPEED);let called=false;const next=()=>{if(called)return;called=true;then();};
        view.onDone(()=>later(600,next));view.onNoPath(()=>later(600,next));};
    $('dojo-status').scrollIntoView({block:'center',behavior:'smooth'});
    showStatus('tuneDemo1');
    later(2500,()=>play(0,()=>{
        showStatus('tuneDemo2',{e:r0.explored,c:r0.cost});
        later(3500,()=>{showStatus('tuneDemo3');
            later(2500,()=>play(1,()=>{
                showStatus('tuneDemo4',{e:r1.explored,c:r1.cost,e0:r0.explored,c0:r0.cost});
                later(5000,()=>{demoCleanup=null;demoActive=false;
                    // Clear the demo's numbers so the player chooses w from the map, not from E.
                    slider.value='1';$('dojo-weight-value').textContent='1';$('dojo-metrics').innerHTML='';mount(1,null,false,80,tuneBoard);
                    if(!tuneLocked){slider.disabled=false;$('dojo-run').disabled=false;}
                    state.tuneDemoSeen=true;persist();showStatus('yourTurnTune',{r:state.tuneStreak+1});});
            }));
        });
    }));
}
function tuneMode(){
    shell('tune');tuneBoard=tuneBoardFor();tuneLocked=false;trialPassed=false;tuneFailed=false;
    $('dojo-extra').innerHTML=`<label for="dojo-weight">${tag('weight')}: <strong id="dojo-weight-value">1</strong></label><input id="dojo-weight" class="dojo-range" type="range" min="0" max="3" step="0.5" value="1"><div class="dojo-weight-labels">${tag('dijkstra')}${tag('astar')}${tag('greedy')}</div><p class="dojo-help mono">f = g + w·h · ${tag('slowLegend')}</p>`;
    $('dojo-bottom').innerHTML=`<details class="dojo-hint"><summary>${tag('hint')}</summary><p>${tag('tuneNote')}</p><p>${tag('weightHint')}</p>${button('backToBoard','board')}</details>`;
    tuneSkipBox();
    $('dojo-weight').addEventListener('input',e=>{$('dojo-weight-value').textContent=e.target.value;});
    $('dojo-baseline').innerHTML=tag('baseline',{e:tuneSearch(1).explored,l:tuneSearch(1).cost});
    mount(1,null,false,80,tuneBoard);
    if(!state.tuneDemoSeen)tuneDemo();else showStatus('yourTurnTune',{r:state.tuneStreak+1});
}
function raceCompare(){
    if(mode==='race')$('dojo-race-compare').innerHTML=tag('astarSteps',{n:gameState.raceOptimal})+'<br>'+tag('playerSteps',{n:gameState.steps});
}
function raceDemo(){
    const version=runId,help=()=>setSub(text('raceHelp',{n:gameState.raceOptimal}),'A*');
    setSub(text('raceDemo'),'🎬');
    // The hint is the AI's own route to Grandma; it never moves the player.
    // It is a demo here, so it is not counted as a player hint.
    const challenge=gameState.challengeMode;gameState.challengeMode=false;
    try{originalWatch();}finally{gameState.challengeMode=challenge;}
    state.raceDemoSeen=true;persist();
    const poll=setInterval(()=>{
        if(version!==runId||mode!=='race'){clearInterval(poll);return;}
        if(!hintPlayback.active){clearInterval(poll);clearRouteSoon();if(!gameState.reachedGoal)help();}
    },300);
}
// Race: the gold route from the demo or the hint button fades after a moment, so the player finds the way.
function clearRouteSoon(){
    const version=runId;
    const wait=setInterval(()=>{
        if(version!==runId||mode!=='race'){clearInterval(wait);return;}
        if(hintPlayback.active)return;
        clearInterval(wait);
        setTimeout(()=>{if(version===runId&&mode==='race'&&!hintPlayback.active&&hintPlayback.path){hintPlayback.path=null;renderGrid();}},2500);
    },300);
}
function raceMode(){
    restoreStats();
    setView('race');startingRace=true;
    try{enterChallenge(false);}finally{startingRace=false;}
    gameState.obstacles=combined().map(p=>({...p}));gameState.garcia={...C.GARCIA};
    gameState.raceOptimal=C.race(combined()).length;statsGroup.lastElementChild.querySelector('.stat-value').textContent=gameState.raceOptimal;gameState.aiPath=C.search(combined()).path;
    gameState.nearGarcia=false;gameState.garciaHint=true;
    // enterChallenge used the old map; force the shared renderer to mount the daily map.
    if(gridRenderer){gridRenderer.destroy();gridRenderer=null;}gridSignature='';
    setSub(text('raceHelp',{n:gameState.raceOptimal}),'A*');renderGrid();raceCompare();
    sticky(true);
    $('game-screen').scrollIntoView({block:'start'});
    if(!state.raceDemoSeen)raceDemo();
}
function enter(m){
    if(!C.MODES.includes(m))return;
    if(!C.unlocked(state,m)){const n=$('dojo-notice');if(n){n.innerHTML=tag('lockHint');n.scrollIntoView({block:'center',behavior:'smooth'});}return;}
    stopView();stopCinematic();searchViz.active=false;notice='';
    if(m==='predict'||m==='race')repair();
    gameState.raceOptimal=undefined;trialPassed=false;
    jokAnalytics.start('dojo');analytics('l1_mode_enter',{mode:m});
    ({break:breakMode,predict:predictMode,race:raceMode,tune:tuneMode})[m]();
}
function prepareDemo(){
    restoreStats();
    stopView();stopMeditation();setView('demo');gameState.raceOptimal=undefined;gameState.challengeMode=false;gameState.hardMode=false;
    if(statsGroup)statsGroup.lastElementChild.querySelector('.stat-value').textContent=12;
    applyMap(false);gameState.steps=0;gameState.reachedGoal=false;gameState.savedGarcia=false;
    if(gridRenderer){gridRenderer.destroy();gridRenderer=null;}gridSignature='';
}
function finishDemo(){state.seenDemo=true;persist();menu();}
function resetActive(){if(mode==='race'){enter('race');return true;}if(mode==='menu'){menu();return true;}return false;}
window.replayDojo=function(){stopMeditation();menu();};
window.leavePorticoHome=function(){stopMeditation();window.location.href='../index.html';};
window.L1Dojo={menu,enter,tuneBoard:()=>tuneBoard,prepareDemo,finishDemo,resetActive,isRaceStarting:()=>startingRace,
    // Tune is an optional bonus; once Race is passed the player may go to the portico from Tune or the menu.
    canEnterPortico:()=>(mode==='race'&&gameState.savedGarcia&&gameState.reachedGoal&&gameState.steps<=gameState.raceOptimal)||((mode==='tune'||mode==='menu')&&!!state.passed.race),
    breathEpoch:()=>epoch,
    beforePortico(){stopView();sticky(false);restoreStats();mode='portico';document.body.dataset.dojoView='portico';$('dojo-race-compare').hidden=true;$('dojo-shell').hidden=true;$('dojo-shell').innerHTML='';window.scrollTo(0,0);}
};
const originalLang=setLang;
setLang=function(lang){originalLang(lang);raceCompare();if(mode==='race'&&!gameState.reachedGoal)setSub(text('raceHelp',{n:gameState.raceOptimal}),'A*');};
const originalFaceSlap=showFaceSlap;
showFaceSlap=function(saved){
    originalFaceSlap(saved);$('complete-btn').classList.add('hidden');state.seenDemo=true;persist();
    if(!$('story-area').querySelector('[onclick="L1Dojo.finishDemo()"]'))$('story-area').insertAdjacentHTML('beforeend',renderLadder());
};
const originalMove=movePlayer;
movePlayer=function(x,y){if(mode!=='demo'&&mode!=='race')return;originalMove(x,y);raceCompare();};
const originalResult=showChallengeResult;
showChallengeResult=function(){
    originalResult();if(mode!=='race')return;
    const passed=gameState.savedGarcia&&gameState.steps<=gameState.raceOptimal;
    $('complete-btn').classList.toggle('hidden',!passed);
    const area=$('story-area');area.querySelector('.faceslap > p.text-yellow-300')?.remove();
    // The old rung menu was replaced; use one set of result controls here.
    area.querySelector('.dojo-race-actions')?.remove();
    if(passed){
        const first=award('race',{player_steps:gameState.steps,astar_steps:gameState.raceOptimal});
        if(!state.bestRace||gameState.steps<state.bestRace.player){state.bestRace={player:gameState.steps,astar:gameState.raceOptimal};persist();}
        area.insertAdjacentHTML('beforeend',`<div id="dojo-race-card"><small>L1 · ${esc(map.seed)}</small><strong>${tag(gameState.steps===gameState.raceOptimal?'raceTie':'raceBetter',{n:gameState.steps===gameState.raceOptimal?gameState.steps:gameState.raceOptimal-gameState.steps})}</strong><small>${tag('astarSteps',{n:gameState.raceOptimal})}</small></div><p class="dojo-note">${tag('saveCard')}</p><p class="dojo-help">${tag(first?'racePass':'againPass')}${first?' '+tag('coinEarned',{n:state.coins})+(C.unlocked(state,'tune')?' '+withMode(UNLOCKED,'tune'):''):''}</p><div class="dojo-race-actions">${button('portico','portico',true)}${C.unlocked(state,'tune')?`<button class="dojo-btn" data-dojo-mode="tune">${tag('tuneBonus')}</button>`:''}${button('playAgain','race')}${button('menu','menu')}</div>`);updateCoins();
    }else area.insertAdjacentHTML('beforeend',`<div class="dojo-race-actions">${button('retry','race',true)}${button('menu','menu')}</div>`);
    // The base result scrolled the story area before these controls existed; bring them into view on phones.
    area.querySelector('.dojo-race-actions')?.scrollIntoView({behavior:'smooth',block:'end'}); // end + scroll-margin keeps the tea caption below the top bar
};
const originalWatch=watchAStar;
watchAStar=function(){if(mode==='race'||mode==='demo'){originalWatch();if(mode==='race')clearRouteSoon();}};
document.addEventListener('click',e=>{
    const card=e.target.closest('[data-dojo-mode]');if(card){enter(card.dataset.dojoMode);return;}
    const b=e.target.closest('[data-dojo-action]');if(!b)return;
    const action=b.dataset.dojoAction;
    if(action==='menu')menu();
    if(action==='demo'){prepareDemo();startCinematic();}
    if(action==='clear'){state.walls=[];state.wallsSeed=map.seed;notice=tag('cleared');persist();menu();}
    if(action==='retry'){
        // Play again starts Break from a clean board; other trials keep the roadblocks.
        if(mode==='break'){state.walls=[];state.wallsSeed=map.seed;persist();}
        enter(mode);
    }
    if(action==='tunerun'){tuneCommit();return;}
    if(action==='tunenext'){stopView();tuneMode();return;}
    if(action==='showme'){({break:breakDemo,predict:predictDemo,tune:tuneDemo})[mode]?.();}
    if(action==='board'){b.closest('details')?.removeAttribute('open');$('dojoboard')?.scrollIntoView({block:'center',behavior:'smooth'});}
    if(action==='race')enter('race');
    if(action==='portico')completeLevel();
    if(action==='level2'&&(mode==='tune'||mode==='menu'))completeLevel();
    // Only skip ahead while the demo is still playing; after the handoff this would restart it.
    if(action==='demoNext'&&!$('dojo-demo-tools').hidden)aiStepForward();
});
document.addEventListener('DOMContentLoaded',()=>{
    statsGroup=$('g-value').parentNode.parentNode;statsAnchor=document.createComment('shared g/h/f panel');statsGroup.parentNode.insertBefore(statsAnchor,statsGroup);
    const shellEl=document.createElement('main');shellEl.id='dojo-shell';shellEl.className='dojo-shell';shellEl.hidden=true;document.body.appendChild(shellEl);
    const demoTools=document.createElement('div');demoTools.id='dojo-demo-tools';demoTools.className='dojo-demo-tools';demoTools.innerHTML=button('demoNext','demoNext');$('astar-grid').parentNode.appendChild(demoTools);
    const compare=document.createElement('div');compare.id='dojo-race-compare';compare.hidden=true;compare.setAttribute('aria-live','polite');document.body.appendChild(compare);
    map=C.generate(C.dateSeed());repair(false);
    if(state.seenDemo)menu();else{jokAnalytics.start('demo');startCinematic();}
});
})();
