# 丁段文字改動總表（中｜英｜西，改前改後）

commit 欄是各組分支上的原始 commit，合進候選分支後的對照見回報（九）。中文的部分另見 REVIEW_FOR_MEI.md。


分支 ding-a（worktree /home/user/wt-ding-a），基底 af8d000。「（不變）」= 這個語言沒改。
畫面編號照 screens/<關>/index.md；index 沒有截到的畫面寫「（index 未截）」加說明。

| 關卡 | 畫面 | 項目 | 中 改前 | 中 改後 | 英 改前 | 英 改後 | 西 改前 | 西 改後 | commit |
|---|---|---|---|---|---|---|---|---|---|
| 首頁 | 02 字幕一 | 丁二 5 | 你的地圖 app 做的就是這件事。 | 你的地圖 app 找路，用的也是這一類方法。 | This is what your maps app is doing. | Your maps app finds routes with this kind of search. | Esto es lo que hace tu app de mapas. | Tu app de mapas encuentra rutas con este tipo de búsqueda. | a4025c2 |
| L1 | 01–07 側欄 遊戲說明 | 丁一 8 | 點綠色格 | （不變） | Click green | Tap a green cell | Clic verde | Toca una casilla verde | 000c8af |
| L1 | 01–07 側欄 遊戲說明 | 丁一 8 | 經過阿嬤 | （不變） | Visit Garcia | Visit Mrs. Garcia | Visitar García | Visita a Mrs. Garcia | 000c8af |
| L1 | 01–07 側欄 遊戲說明 | 丁一 8 | 送到終點 | （不變） | Deliver | Deliver to the end | Entregar | Entrega en la meta | 000c8af |
| L1 | 01–07 側欄 遊戲說明 | 丁一 8 | 避開障礙 | （不變） | Avoid | Avoid obstacles | Evitar | Evita los obstáculos | 000c8af |
| L1 | 01–07 側欄 公式 | 丁一 7 | • f(n) = 總成本 | • f(n) = 估計的總成本 | • f(n) = total | • f(n) = estimated total cost | • f(n) = total | • f(n) = costo total estimado | 000c8af |
| L1 | 02 示範 AI 在想 | 丁一 8 | 🤖 我在算 f = g + h……每一格都挑總成本最小的。看好了。 | （不變） | 🤖 Computing f = g + h… always the lowest total cost. Watch. | 🤖 I'm computing f = g + h, and each time I pick the cell with the lowest f. Watch. | （不變） | （不變） | 000c8af |
| L1 | 03 示範 冷血 | 丁二 1 | 🤖 阿嬤家不在最短路上,所以我不會過去。我只看見「距離」——這是我的極限。 | 🤖 最短的路不只一條。我挑了其中一條，沒有經過阿嬤家。我只看見「距離」——這是我的極限。 | 🤖 Grandma's house isn't on the shortest path, so I won't go. I only see "distance" — that's my limit. | 🤖 There is more than one shortest path. I picked one, and it does not pass Grandma's house. I only see "distance". That's my limit. | 🤖 La casa de la abuela no está en la ruta corta, así que no iré. Solo veo "distancia" — ese es mi límite. | 🤖 Hay más de una ruta más corta. Elegí una, y no pasa por la casa de la abuela. Solo veo "distancia": ese es mi límite. | e59f1e7 |
| L1 | （index 未截）示範：沒經過阿嬤家就送到終點的結算 | 丁二 1（鄰句） | 你也走了最短路——沒繞去阿嬤家。三天後,她才被發現。 | 你的路也沒有經過阿嬤家。三天後,她才被發現。 | You also took the shortest path — never stopping at Grandma's. She was found three days later. | Your route did not pass Grandma's house either. She was found three days later. | También tomaste la ruta más corta — sin parar en casa de la abuela. La hallaron tres días después. | Tu ruta tampoco pasó por la casa de la abuela. La hallaron tres días después. | e59f1e7 |
| L1 | （index 未截）示範搜尋算完的字幕（只有在搜尋最後一格時切語言才會出現） | 丁二 1（鄰句） | 找到全程了!先看阿嬤、再送達,總共只要 12 步——跟「跳過阿嬤」幾乎一樣快。關懷,並不比較慢。再按 ⏩ 看它走一遍。 | 找到路線了！12 步送達，這是最短的路。最短的路不只一條，這一條沒有經過阿嬤家。再按 ⏩ 看它走一遍。 | Full route found! Visit Garcia, then deliver — just 12 steps, nearly as fast as skipping her. Kindness is not slower. Press ⏩ to watch it walk. | Route found! 12 steps to deliver, the shortest. There is more than one shortest path, and this one does not pass Grandma's house. Press ⏩ to watch it walk. | ¡Ruta completa! Visitar a García y entregar — solo 12 pasos, casi tan rápido como saltarla. La bondad no es más lenta. Pulsa ⏩ para verla caminar. | ¡Ruta encontrada! 12 pasos para entregar, la más corta. Hay más de una ruta más corta, y esta no pasa por la casa de la abuela. Pulsa ⏩ para verla caminar. | e59f1e7 |
| L1 | 07 打臉結算 | 丁一 8 | 同樣一趟路——AI 把食物包送到門牌，你送到人心。 | （不變） | Same delivery run — the AI reached an address, you reached a heart. | Same delivery run. The AI reached an address. You reached a person's heart. | （不變） | （不變） | 000c8af |
| L1 | 07 打臉結算 | 丁一 8 | AI:12 步 · 送達 · 0 條命 | （不變） | AI: 12 steps · delivered · 0 lives | AI: 12 steps · delivered · 0 lives saved | IA: 12 pasos · entregado · 0 vidas | IA: 12 pasos · entregado · 0 vidas salvadas | 000c8af |
| L1 | 22 競速結果 | 丁一 8 | 🏅 你追平了最優解,還救了人! | （不變） | 🏅 You matched the optimal — and saved a life! | 🏅 You matched the optimal route and saved a life! | 🏅 ¡Igualaste lo óptimo — y salvaste una vida! | 🏅 ¡Igualaste la ruta óptima y salvaste una vida! | 000c8af |
| L1 | 22 競速結果 | 丁一 8 | 🤖 我承認——你把「效率」和「善良」同時算進去了。這正是我算不出來的東西。你贏得漂亮。 | （不變） | 🤖 I admit it — you computed efficiency AND kindness at once. That is what I cannot do. Beautifully done. | 🤖 I admit it. You weighed efficiency and kindness at the same time, and that is something I cannot do. Well done. | 🤖 Lo admito — calculaste eficiencia Y bondad a la vez. Eso yo no puedo. Bien hecho. | 🤖 Lo admito. Tuviste en cuenta la eficiencia y la bondad a la vez, y eso es algo que yo no puedo hacer. Bien hecho. | 000c8af |
| L1 | （index 未截）競速結果：救了人但比最短多走 | 丁一 8（全大寫） | 🤖 你救了她,這比什麼都重要。…有沒有一條路,能又救她、又更省 N 步?再挑戰一次? | （不變） | 🤖 You saved her — nothing matters more. You took N steps; optimal is B. Think — is there a route that saves her AND trims D steps? Try again? | 🤖 You saved her, and nothing matters more. You took N steps; the optimal route is B. Think: is there a route that saves her and trims D steps? Try again? | …¿hay una ruta que la salve Y ahorre D pasos? ¿Otra vez? | …¿hay una ruta que la salve y ahorre D pasos? ¿Otra vez?（其餘不變） | 000c8af |
| L1 | 08 道場選單 | 丁一 8 | 過了「競速」就能進靜心之門、前往第二關。「調參」是加分挑戰，可跳過。 | （不變） | Pass Race to reach the Ataraxy Portico and Level 2. Tune it is an optional bonus. | Pass "Race" to reach the Ataraxy Portico and Level 2. "Tune it" is an optional bonus. | Supera Carrera para llegar al Portal de la Serenidad y al nivel 2. Ajustar es un desafío extra opcional. | Supera «Carrera» para llegar al Portal de la Serenidad y al nivel 2. «Ajustar» es un desafío extra opcional. | 000c8af |
| L1 | 08 道場選單「調參」卡 | 丁一 8 | ⛰ 上坡一格算 3 步。每張圖只能跑一次：少探索，又要最省。 | （不變） | ⛰ Hills cost 3 steps. One run per map: explore less, keep the cheapest route. | ⛰ Each hill cell costs 3 steps. One run per map: explore less and still keep the cheapest route. | ⛰ Las colinas cuestan 3 pasos. Una prueba por mapa: explora menos y conserva la ruta más barata. | ⛰ Cada casilla de colina cuesta 3 pasos. Una prueba por mapa: explora menos y aun así conserva la ruta más barata. | 000c8af |
| L1 | 10–13 破解 | 丁一 8 | 路障：0/3 | （不變） | Walls: 0/3 | Roadblocks: 0/3 | Muros: 0/3 | Obstáculos: 0/3 | 000c8af |
| L2 | 02 頒獎 | 丁一 8 | 🏆 全勤獎頒獎典禮 | （不變） | 🏆 Perfect Attendance Award | 🏆 Perfect Attendance Award Ceremony | 🏆 Premio de Asistencia Perfecta | 🏆 Ceremonia del Premio de Asistencia Perfecta | 00f3d9c |
| L2 | 02 頒獎 | 丁一 8 | ✓ 全勤 180 天！ | （不變） | ✓ Perfect: 180 days! | ✓ Perfect attendance: 180 days! | ✓ ¡Perfecto: 180 días! | ✓ ¡Asistencia perfecta: 180 días! | 00f3d9c |
| L2 | 04 商店說明 | 丁一 8 | Tiger Paw 點數是這一週在課堂上的表現，老師每天給。星期五中午，商店開張。 | （不變） | Tiger Paw points are for how students did in class this week, and the teacher gives them every day. On Friday at noon, the store opens. | Tiger Paw points show how students did in class this week. The teacher gives them out every day. On Friday at noon, the store opens. | （不變） | （不變） | 00f3d9c |
| L2 | 05 Aaliyah 願望 | 丁一 8 | 「我想要蠟筆和筆記本！」 | （不變） | 「I want crayons and notebook!」 | 「I want crayons and a notebook!」 | 「¡Quiero crayones y cuaderno!」 | 「¡Quiero crayones y un cuaderno!」 | 00f3d9c |
| L2 | 05–18 商品、結果卡 | 丁一 8 | ⚽ 足球 | （不變） | ⚽ Ball | ⚽ Soccer Ball | ⚽ Pelota | ⚽ Balón de fútbol | 00f3d9c |
| L2 | 09、13、16、18 結果卡 | 丁一 8 | Aaliyah 買了蠟筆、筆記本。 | （不變） | Aaliyah bought: crayons, notebook. | Aaliyah bought crayons and a notebook.（三樣以上：a, b, and c） | （不變） | （不變） | 00f3d9c |
| L2 | 09、18、21、22 捐點數鈕 | 丁一 8 | 捐進愛心桶 | （不變） | Put them in | Give them to the Kindness Bucket | Ponerlos | Donarlos al Bote de Bondad | 00f3d9c |
| L2 | 08 側欄（作答後） | 丁一 7 | KB ⊨ C？ 推得出 ✓ | （不變） | Does KB ⊨ C? Derivable ✓ | Does KB ⊨ C? Yes, entailed ✓ | ¿KB ⊨ C? Se deduce ✓ | ¿KB ⊨ C? Sí, es consecuencia lógica ✓ | 00f3d9c |
| L2 | 側欄（作答後，W 假） | 丁一 7 | 推不出：W 是假的，還不知道 B | （不變） | Not derivable: W is false and B is not known yet | Not entailed: W is false and B is not known yet | No se deduce: W es falsa y todavía no se sabe B | No es consecuencia lógica: W es falsa y todavía no se sabe B | 00f3d9c |
| L2 | 側欄（作答後，購物車空） | 丁一 7 | 推不出：購物車是空的 | （不變） | Not derivable: the cart is empty | Not entailed: the cart is empty | No se deduce: el carrito está vacío | No es consecuencia lógica: el carrito está vacío | 00f3d9c |
| L2 | 08、11 模型檢查 | 丁一 8 | 模型檢查：KB 為真的模型有 2 個 | （不變） | Model check: KB is true in 2 model(s) | Model check: KB is true in 2 models（1 個時 model） | Verificación de modelos: KB es verdadera en 2 modelo(s) | Verificación de modelos: KB es verdadera en 2 modelos（1 個時 modelo） | 00f3d9c |
| L2 | 20、23 愛心桶 | 丁一 8 | Mai 這一次買不到想要的東西。 | （不變） | Mai can't get what they wanted this time. | Mai can't get the paint set this time.（Marcus：the basketball） | （不變） | （不變） | 00f3d9c |
| L2 | 23、30 愛心桶 | 丁一 8 | 😊 🎨 Mai 買到想要的了！ | （不變） | 😊 🎨 Mai got what they wanted! | 😊 🎨 Mai got the paint set!（Marcus：the basketball） | （不變） | （不變） | 00f3d9c |
| L2 | 05–18 側欄 | 丁二 4 | AI 建議： | 提示： | AI Recommendation: | Hint: | Recomendación de IA: | Pista: | dc19c0e |

行為改動（畫面上的字沒變，只是數字改成現場算）：
- 丁一 2（d755b34）：L1「🤖 算完了:12 步」「🤖 送達,12 步」「🤖 12/12」、計分卡「最優 12」、側欄「最優 12」改由 A* 在目前地圖上算；競速時兩個「最優」都顯示經過阿嬤的最短步數（以前計分卡停在 12）。
- 丁一 1（9c471d7）：沒有改字。

## 新的西文句子（給西文審稿）

Tu app de mapas encuentra rutas con este tipo de búsqueda.
Toca una casilla verde
Visita a Mrs. Garcia
Entrega en la meta
Evita los obstáculos
• f(n) = costo total estimado
🤖 Hay más de una ruta más corta. Elegí una, y no pasa por la casa de la abuela. Solo veo "distancia": ese es mi límite.
Tu ruta tampoco pasó por la casa de la abuela. La hallaron tres días después.
¡Ruta encontrada! {n} pasos para entregar, la más corta. Hay más de una ruta más corta, y esta no pasa por la casa de la abuela. Pulsa ⏩ para verla caminar.
IA: {n} pasos · entregado · 0 vidas salvadas
🏅 ¡Igualaste la ruta óptima y salvaste una vida!
🤖 Lo admito. Tuviste en cuenta la eficiencia y la bondad a la vez, y eso es algo que yo no puedo hacer. Bien hecho.
🤖 La salvaste — nada importa más. Diste {n} pasos; lo óptimo es {b}. Piensa — ¿hay una ruta que la salve y ahorre {d} pasos? ¿Otra vez?
Supera «Carrera» para llegar al Portal de la Serenidad y al nivel 2. «Ajustar» es un desafío extra opcional.
⛰ Cada casilla de colina cuesta 3 pasos. Una prueba por mapa: explora menos y aun así conserva la ruta más barata.
Obstáculos: {n}/3
🏆 Ceremonia del Premio de Asistencia Perfecta
✓ ¡Asistencia perfecta: 180 días!
「¡Quiero crayones y un cuaderno!」
⚽ Balón de fútbol
Donarlos al Bote de Bondad
Sí, es consecuencia lógica ✓
No es consecuencia lógica: W es falsa y todavía no se sabe B
No es consecuencia lógica: el carrito está vacío
Verificación de modelos: KB es verdadera en {n} modelo / modelos
Pista:

Nota para el revisor (no cambiado, fuera de mi lista): en el resultado de L1, «Tú: N pasos · entregado · salvó 1 vida» usa tercera persona; debería ser «salvaste».


分支 ding-b（基於 af8d000）。畫面編號照各關 index.md。「（不變）」= 該語言沒改。

| 關卡 | 畫面 | 項目 | 中 改前 | 中 改後 | 英 改前 | 英 改後 | 西 改前 | 西 改後 | commit |
|---|---|---|---|---|---|---|---|---|---|
| L4 | 04 證明視窗 | 丁一 7 | — 101 消解步數 | · 比對了 101 對子句 | — 101 resolution steps | · 101 clause pairs checked | — 101 pasos de resolución | · se compararon 101 pares de cláusulas | b1d52bf |
| L4 | 02 難度列 | 丁一 7 | 不確定 | 更多危險 | Uncertainty | More Hazards | Incertidumbre | Más peligros | b1d52bf |
| L3 | 01–02 開場 | 丁一 8 | （不變）獵人角第一位本土女委員 | （不變） | First Local Commissioner from Hunters Point | First Local Woman Commissioner from Hunters Point | （不變）Primera Comisionada Local de Hunters Point | （不變） | dcedc19 |
| L3 | 02 開場 | 丁一 8 | （不變） | （不變） | Learn how MDP (Markov Decision Process) models decision-making under uncertainty | Learn how an MDP (Markov Decision Process) models decision-making under uncertainty | （不變） | （不變） | dcedc19 |
| L3 | 05 起 MDP 元件 | 丁一 8 | 機率（不確定性） | 轉移機率（不確定性） | Probability (uncertainty) | Transition probability (uncertainty) | Probabilidad (incertidumbre) | Probabilidad de transición (incertidumbre) | dcedc19 |
| L3 | 05 起 貝爾曼 | 丁一 8 | 最優價值 = 最佳行動的期望獎勵 + 未來價值 | 最優價值 = 最佳行動的獎勵 + γ × 期望的未來價值 | Optimal value = best action's expected reward + future value | Optimal value = reward of the best action + γ × expected future value | Valor óptimo = recompensa esperada de la mejor acción + valor futuro | Valor óptimo = recompensa de la mejor acción + γ × valor futuro esperado | dcedc19 |
| L3 | 11、19 結果（沒成長） | 丁一 8 | （不變） | （不變） | 🌱 The odds didn't land your way this time. You stay at the same stage. | 🌱 The odds weren't on your side this time. You stay at the same stage. | （不變） | （不變） | dcedc19 |
| L3 | 14、24 結局 | 丁一 8 | （不變） | （不變） | …to the first local female Commissioner from Hunters Point. The same community center where she once hesitated to enter — she now leads with grace and compassion. | …to the first local woman Commissioner from Hunters Point. The community center she once hesitated to enter is where she now leads with grace and compassion. | …a la primera Comisionada local femenina de Hunters Point. El mismo centro comunitario donde una vez dudó en entrar — ahora lidera con gracia y compasión. | …a la primera Comisionada local de Hunters Point. El centro comunitario en el que una vez dudó en entrar es donde ahora lidera con gracia y compasión. | dcedc19 |
| L3 | 16、25 靜心之門 | 丁一 8 | （不變）🏠 主頁面 | （不變） | 🏠 Main Menu | 🏠 Home | 🏠 Menú | 🏠 Inicio | dcedc19 |
| L3 | 16、25 靜心之門 | 丁一 8 | （不變）第四關：KB-Agent → | （不變） | Level 4: KB-Agent → | Level 4: Knowledge-Based Agent → | Nivel 4: KB-Agent → | Nivel 4: Agente basado en conocimiento → | dcedc19 |
| L3 | 16、25 靜心之門 | 丁一 8 | （不變） | （不變） | Breathe completed ✨ | Breathing complete ✨ | （不變） | （不變） | dcedc19 |
| L4 | 分頁標題 | 丁一 8 | （不變） | （不變） | 善的旅程 Level 4: KB-Agent \| Hunters Point RV Park | 善的旅程 Level 4: Knowledge-Based Agent \| Hunters Point RV Park | （同一個 title） | （同英） | eb766e7 |
| L4 | 02 標題 | 丁一 8 | （不變）第四關：知識庫代理人 | （不變） | Level 4: KB-Agent | Level 4: Knowledge-Based Agent | Nivel 4: Agente con base de conocimientos (KB) | Nivel 4: Agente basado en conocimiento | eb766e7 |
| L4 | 02 副標 | 丁一 8 | （不變） | （不變） | Navigate safely to find displaced families in RV Park | Explore the RV Park safely and find the families who need help | Navega con cuidado para encontrar familias desplazadas en el RV Park | Explora el RV Park con cuidado y encuentra a las familias que necesitan ayuda | eb766e7 |
| L4 | 02 圖例 | 丁一 8 | （不變）志工 | （不變） | You | Volunteer (you) | Tú | Voluntario (tú) | eb766e7 |
| L4 | 02 圖例 | 丁一 8 | （不變）不安 | （不變） | Breeze | Breeze (unease) | Brisa | Brisa (inquietud) | eb766e7 |
| L4 | 02 圖例 | 丁一 8 | （不變）緊張・謠言 | （不變） | Stench · rumor | Stench (tension, rumor) | Hedor · rumor | Hedor (tensión, rumor) | eb766e7 |
| L4 | 02 圖例 | 丁一 8 | （不變）雜音・隔閡 | （不變） | Murmur · barrier | Murmur (language barrier) | Murmullo · barrera | Murmullo (barrera de idioma) | eb766e7 |
| L4 | 04 證明視窗 | 丁一 8 | （不變）知識庫子句數：8 | （不變） | KB clauses：8 | KB clauses: 8 | cláusulas en la KB：8 | cláusulas en la KB: 8 | eb766e7 |
| L4 | 04 證明視窗 | 丁一 8 | （不變）¬P 沒有危險：… | （不變） | ¬P no danger：… / ¬W no rumor source：… / ¬L no language barrier：… | ¬P (no danger): … / ¬W (no rumor source): … / ¬L (no language barrier): … | ¬P sin peligro：… / ¬W sin fuente de rumores：… / ¬L sin barrera de idioma：… | ¬P (sin peligro): … / ¬W (sin fuente de rumores): … / ¬L (sin barrera de idioma): … | eb766e7 |
| L4 | 04 證明視窗 | 丁一 8 | （不變）證明過程（¬W 沒有謠言源） | （不變） | Proof trace (¬W no rumor source) | Proof trace: ¬W (no rumor source) | Traza de la demostración (¬W sin fuente de rumores) | Traza de la demostración: ¬W (sin fuente de rumores) | eb766e7 |
| L4 | 16 靜心之門 | 丁一 8 | （不變）⬅️ 上一關 | （不變） | ⬅️ Prev Level | ⬅️ Previous Level | （不變） | （不變） | eb766e7 |
| L5 | 02 開場 | 丁一 8 | （不變）⭐ 分數 - 做對決策得分！ | （不變） | ⭐ Score - Good decisions earn points! | ⭐ Score: good decisions earn points! | ⭐ Puntos - ¡Las buenas decisiones dan puntos! | ⭐ Puntos: ¡las buenas decisiones dan puntos! | b27953e |
| L5 | 02 開場 | 丁一 8 | （不變）上一關 | （不變） | Prev Level | Previous Level | （不變） | （不變） | b27953e |
| L5 | 03 起 選人卡 | 丁一 8 | （不變）需關懷機率 | （不變） | Need Care Probability | Chance of needing care | （不變） | （不變） | b27953e |
| L5 | 03 起 地點 | 丁一 8 | （不變）社區菜園 | （不變） | Garden | Community Garden | （不變）Huerto comunitario | （不變） | b27953e |
| L5 | 03 起 地點 | 丁一 8 | （不變）公寓門口 | （不變） | Apartment | Apartment Entrance | Apartamento | Entrada del apartamento | b27953e |
| L5 | 08 Johnson 結果卡 | 丁一 8 | （不變） | （不變） | P(NeedsCare\|Evidence) was LOW. But some evidence is invisible. | P(NeedsCare \| Evidence) was low. But some evidence is invisible. | P(NecesitaCuidado\|Evidencia) era BAJA. Pero hay evidencia invisible. | P(NecesitaCuidado \| Evidencia) era baja. Pero hay evidencia invisible. | b27953e |
| L5 | 13 Maria 結果卡 | 丁一 8 | （不變）高機率 ≠ 一定要介入。 | （不變） | High probability ≠ intervention always needed. | A high probability does not always mean you need to step in. | （不變） | （不變） | b27953e |
| L5 | 18、30 Tane 結果卡 | 丁一 8 | （不變）你找到了想要幫助別人的人！ | （不變） | You found someone who wanted TO help! | You found someone who wants to help others! | ¡Encontraste a alguien que quería AYUDAR! | ¡Encontraste a alguien que quiere ayudar a los demás! | b27953e |
| L5 | 29、34 Devon 結果卡 | 丁一 8 | （不變）你是第一個伸出手的人。 | （不變） | You were the first to offer. | You were the first to reach out. | （不變） | （不變） | b27953e |
| L5 | 21–22 陳奶奶最後一句 | 丁一 8 | （不變）「謝謝你聽我說。很久沒人跟我聊天了。」 | （不變） | "Thank you for listening." | "Thank you for listening. No one has talked with me in a long time." | «Gracias por escucharme.» | «Gracias por escucharme. Hace mucho que nadie conversa conmigo.» | f2ef4b7 |

注：L4 證明視窗原本在三語都用「 — 」接步數，改成「 · 」（英文不用破折號）；中文冒號仍是全形「：」，英西改半形「: 」。

## 新的西文句子（給西文審稿）

Más peligros
se compararon 101 pares de cláusulas
Probabilidad de transición (incertidumbre)
Valor óptimo = recompensa de la mejor acción + γ × valor futuro esperado
…a la primera Comisionada local de Hunters Point. El centro comunitario en el que una vez dudó en entrar es donde ahora lidera con gracia y compasión.
🏠 Inicio
Nivel 4: Agente basado en conocimiento →
Nivel 4: Agente basado en conocimiento
Explora el RV Park con cuidado y encuentra a las familias que necesitan ayuda
Voluntario (tú)
Brisa (inquietud)
Hedor (tensión, rumor)
Murmullo (barrera de idioma)
cláusulas en la KB: 8
¬P (sin peligro) / ¬W (sin fuente de rumores) / ¬L (sin barrera de idioma)
Traza de la demostración: ¬W (sin fuente de rumores)
⭐ Puntos: ¡las buenas decisiones dan puntos!
Entrada del apartamento
P(NecesitaCuidado | Evidencia) era baja. Pero hay evidencia invisible.
¡Encontraste a alguien que quiere ayudar a los demás!
«Gracias por escucharme. Hace mucho que nadie conversa conmigo.»


分支 ding-c（worktree /home/user/wt-ding-c），基於 af8d000。畫面編號照各關 levelN/index.md。「（不變）」表示那個語言沒改。

| 關卡 | 畫面 | 項目 | 中 改前 | 中 改後 | 英 改前 | 英 改後 | 西 改前 | 西 改後 | commit |
|---|---|---|---|---|---|---|---|---|---|
| L6 | 18 welcome 歡迎 Marcus | 丁一 3 | 分數 +50 | （拿掉） | Score +50 | （removed） | Puntos +50 | （eliminado） | ab4cc7a |
| L6 | 22 ataraxy 靜心之門 | 丁一 3 | 分數：+50 | （拿掉） | Score: +50 | （removed） | Puntos: +50 | （eliminado） | ab4cc7a |
| L6 | 04 applicants 申請者資料庫 | 丁一 8 | （不變） | （不變） | System has made judgments based on FOL rules | The system has judged each applicant with FOL rules | （不變） | （不變） | 81171cc |
| L6 | 05–07 申請者詳情 | 丁一 8 | （不變） | （不變） | 💭 True Feelings | 💭 In Their Own Words | （不變） | （不變） | 81171cc |
| L6 | 05 applicant-lily | 丁一 8 | （不變） | （不變） | Save for iPhone | Saving for an iPhone | （不變） | （不變） | 81171cc |
| L6 | 06 applicant-deshawn | 丁一 8 | （不變） | （不變） | Sneakers | Buying sneakers | Zapatillas | Comprar zapatillas | 81171cc |
| L6 | 18 welcome 歡迎 Marcus | 丁一 8 | （不變） | （不變） | Environmental Vanguard — Official Member | Environmental Vanguards: Official Member | （不變） | （不變） | 81171cc |
| L6 | 18 welcome 歡迎 Marcus | 丁一 8 | （不變） | （不變） | You saw beyond what the algorithm could see | You saw what the algorithm could not. | （不變） | （不變） | 81171cc |
| L6 | 20 final 他沒有繞路 | 丁一 8 | （不變） | （不變） | A child who was almost given up by the system... | A child the system almost gave up on... | （不變） | （不變） | 81171cc |
| L6 | 22 ataraxy 靜心之門（按鈕） | 丁一 8（全關共通） | （不變） | （不變） | ⬅️ Prev Level | ⬅️ Previous Level | （不變） | （不變） | 81171cc |
| L6 | 04 applicants 申請者資料庫（三張卡） | 丁二 2 | 95%／45%／12%（徽章＋分數條） | （拿掉，只留卡上的系統判定字） | 95% / 45% / 12% (badges + score bars) | （removed） | 95% / 45% / 12% | （eliminado） | eb83da8 |
| L6 | 05 applicant-lily（標題） | 丁二 2 | 95% — 系統強烈推薦 | ✅ 系統判定：符合資格 | 95% — Highly Recommended | ✅ System: ELIGIBLE | 95% — Muy recomendada por el sistema | ✅ Sistema: ELEGIBLE | eb83da8 |
| L6 | 06 applicant-deshawn（標題） | 丁二 2 | 45% — 待定審核 | 🤔 系統判定：待定審核 | 45% — Pending Review | 🤔 System: PENDING | 45% — Revisión pendiente | 🤔 Sistema: PENDIENTE | eb83da8 |
| L6 | 07 applicant-marcus（標題） | 丁二 2 | 12% — 系統判定：不符資格 | ❌ 系統判定：不符資格 | 12% — System: INELIGIBLE | ❌ System: INELIGIBLE | 12% — Sistema: NO ELEGIBLE | ❌ Sistema: NO ELEGIBLE | eb83da8 |
| L7 | 01 intro 封面（標題） | 丁一 8 | （不變） | （不變） | 🚂 The Trolley Dilemma | 🚂 The Trolley Problem | （不變） | （不變） | 7aea392 |
| L7 | 01 intro 封面 | 丁一 8 | （不變） | （不變） | ⚡ Four Ethical Lenses Debating: | ⚡ Four ethical lenses are debating: | （不變） | （不變） | 7aea392 |
| L7 | 07/13/18 analysis 四種視角卡 | 丁一 8 | （不變） | （不變） | Uncertainty / Duty / Consequence / Oversight | Uncertainty-Aware / Duty-Based / Consequentialist / Human Oversight | （不變） | （不變） | 7aea392 |
| L7 | 09–12 結局 A、15–16 結局 B | 丁一 8 | （不變） | （不變） | One kindness → One world's change. | One act of kindness can change the world. | （不變） | （不變） | 7aea392 |
| L7 | 20 ending-c-quiz 小測驗 | 丁一 8 | （不變） | （不變） | The 'Third Way' requires what human quality? | What human quality does the 'Third Way' require? | La «Tercera vía» requiere ¿qué cualidad humana? | ¿Qué cualidad humana requiere la «Tercera vía»? | 7aea392 |
| L7 | 20–21 結局 C | 丁一 8 | （不變） | （不變） | One kindness. One hope. One change. | One person's kindness, one city's hope, one world's change. | Un acto de bondad. Una esperanza. Un cambio. | La bondad de una persona, la esperanza de una ciudad, el cambio de un mundo. | 7aea392 |
| L7 | 22 portico 靜心之門（按鈕） | 丁一 8（全關共通） | （不變） | （不變） | ⬅️ Prev Level | ⬅️ Previous Level | （不變） | （不變） | 7aea392 |
| L7 | 23 timeout 時間到了 | 丁一 8 | （不變） | （不變） | You didn't choose — and the trolley didn't wait. Inaction is also a decision, and an aligned AI records it as one. Nothing was learned on your behalf. | You didn't choose, and the trolley didn't wait. Inaction is also a decision. An aligned AI records it as it is and does not make up an answer for you. | （不變） | （不變） | 7aea392 |
| L7 | 06 game 抉擇畫面（倒數上方） | 丁二 3 | ALIGNMENT-SANDBOX: 409382（每秒加亂數） | （拿掉） | ALIGNMENT-SANDBOX: 409382 | （removed） | ALIGNMENT-SANDBOX: 409382 | （eliminado） | 4b1f1ea |
| L7 | 06 game 抉擇畫面（AI 頭像下） | 丁二 3 | 學習中 | （拿掉） | LEARNING | （removed） | APRENDIENDO | （eliminado） | 4b1f1ea |
| L7 | 06 game 抉擇畫面（AI 對話框，輪播） | 丁二 3 | 分析中...／倫理權重：載入中...／你的選擇塑造我的價值觀...／人類智慧：處理中... | 這一關問的是：AI 從人的選擇裡學到什麼／四種視角各有道理，沒有標準答案／時間有限，選你認為對的 | Analyzing... / Ethical weights: loading... / Your choice shapes my values... / Human wisdom: processing... | This level asks: what does AI learn from people's choices? / Each of the four lenses has a point. There is no single right answer. / Time is short. Choose what you think is right. | Analizando... / Pesos éticos: cargando... / Tu elección moldea mis valores... / Sabiduría humana: procesando... | Este nivel pregunta: ¿qué aprende la IA de las decisiones de las personas? / Cada una de las cuatro lentes tiene razón en algo. No hay una única respuesta correcta. / El tiempo es corto. Elige lo que creas correcto. | 4b1f1ea |
| L7 | 04 story-3 情境第 3 頁 | 丁二 3 | 你在拉桿旁。AI 正在觀察你的選擇並學習。 | 你在拉桿旁。這一關問的是：AI 從人的選擇裡學到什麼。 | You are at the lever. AI is watching and learning from your choice. | You are at the lever. This level asks: what does AI learn from people's choices? | Tú estás junto a la palanca. La IA observa y aprende de tu elección. | Tú estás junto a la palanca. Este nivel pregunta: ¿qué aprende la IA de las decisiones de las personas? | 4b1f1ea |
| L7 | 05 story-4 情境第 4 頁 | 丁二 3 | 電車逼近了... 你要教機器什麼？ | 電車逼近了... 如果 AI 從你的選擇學習，你想教它什麼？ | The trolley approaches... What will you teach the machine? | The trolley approaches... If an AI learned from your choice, what would you want to teach it? | El tranvía se acerca... ¿Qué le vas a enseñar a la máquina? | El tranvía se acerca... Si una IA aprendiera de tu elección, ¿qué querrías enseñarle? | 4b1f1ea |
| L7 | 01 intro 封面（系統那行） | 丁二 3 | 系統：對齊沙盒 • 觀察人類如何推理... | 對齊沙盒 • 一場關於人類怎麼推理的討論 | System: Alignment Sandbox • Observing how humans reason... | Alignment Sandbox • A discussion about how humans reason | Sistema: Entorno de alineación • Observando cómo razonan los humanos... | Entorno de alineación • Una discusión sobre cómo razonan los humanos | 4b1f1ea |
| L8 | 12 act2 第二幕題目 | 丁一 4（文字） | 搜尋由左往右讀這棵樹。點你認為「跳過也不影響答案」的分枝。 | 搜尋由左往右讀這棵樹。哪一條分枝被 Alpha-Beta 跳過的節點最多？ | The search reads the tree left to right. Tap the branch you think it can SKIP without changing the answer. | The search reads the tree left to right. Which branch has the most nodes skipped by alpha-beta? | La búsqueda lee el árbol de izquierda a derecha. Toca la rama que crees que puede SALTARSE sin cambiar la respuesta. | La búsqueda lee el árbol de izquierda a derecha. ¿Qué rama tiene más nodos saltados por alfa-beta? | 829ff61 |
| L8 | 12–14 第二幕目標列 | 丁一 4（文字） | 🎯 目標：點一條你認為搜尋可以跳過的分枝。選了任何一條，就能進入第三幕。 | 🎯 目標：點你認為被跳過的節點最多的分枝。選了任何一條，就能進入第三幕。 | 🎯 Goal: tap the branch you think the search can skip. Any pick opens Act 3. | 🎯 Goal: tap the branch you think has the most nodes skipped. Any pick opens Act 3. | 🎯 Meta: toca la rama que crees que la búsqueda puede saltar. Cualquier elección abre el Acto 3. | 🎯 Meta: toca la rama que crees que tiene más nodos saltados. Cualquier elección abre el Acto 3. | 829ff61 |
| L8 | 13 act2-done 答對時回饋 | 丁一 4（文字） | ✅ 跳過了 — 一旦手上已有夠好的計畫，更差的分枝就不必再看。 | （三行事實，見下一列）＋一旦手上已有夠好的計畫，更差的分枝就不必再看。 | ✅ Skipped — once one plan is this good, worse branches cannot matter. | (three fact lines) + Once you already have a good enough plan, worse branches do not need to be checked. | ✅ Saltada — cuando ya tienes un plan así de bueno, las ramas peores dejan de importar. | (tres líneas de datos) + Cuando ya tienes un plan lo bastante bueno, no hace falta revisar las ramas peores. | 829ff61 |
| L8 | 13 act2-done 答錯時回饋 | 丁一 4（文字） | 那條分枝躲不掉 — 看看剪刀最後剪在哪裡。 | （同答對：只列事實） | That branch had to be checked — but watch which ones get scissored. | (same as a right answer: facts only) | Esa rama había que revisarla — mira dónde caen las tijeras. | (igual que al acertar: solo datos) | 829ff61 |
| L8 | 13 act2-done 每條分枝一行（新） | 丁一 4（文字） | （無） | 往上：36 個節點裡跳過 19 個／往右：42 個節點裡跳過 8 個／等待：43 個節點裡跳過 27 個（格式 {分枝}：{N} 個節點裡跳過 {M} 個） | （none） | Up: 19 of 36 nodes skipped / Right: 8 of 42 nodes skipped / Wait: 27 of 43 nodes skipped (format {0}: {M} of {N} nodes skipped) | （ninguno） | Arriba: se saltaron 19 de 36 nodos / Derecha: se saltaron 8 de 42 nodos / Esperar: se saltaron 27 de 43 nodos | 829ff61 |
| L8 | 15 act3-turn 對照欄 | 丁一 5 | 這個局面還剩 12 個時間單位，完整 Minimax 在手機上算不完，這一步只有 MCTS。剩 6 個以內才會並列對照。 | 這個局面還剩 12 個時間單位。為了讓手機跑得動，剩 6 個以內才把完整 Minimax 並列出來對照，這一步只有 MCTS。 | 12 time units are left here, too many for full Minimax on a phone, so this step shows MCTS only. The side-by-side check appears once 6 or fewer are left. | 12 time units are left here. To keep the game running on a phone, full Minimax is shown side by side only when 6 or fewer are left, so this step has MCTS only. | Aquí quedan 12 unidades de tiempo, demasiadas para Minimax completo en un teléfono, así que este paso solo muestra MCTS. La comparación aparece cuando quedan 6 o menos. | Aquí quedan 12 unidades de tiempo. Para que el juego funcione en un teléfono, Minimax completo solo se muestra al lado cuando quedan 6 o menos, así que este paso solo tiene MCTS. | 8ea4f56 |
| L8 | 15、17、19 第三幕旁白 | 丁一 6／丁一 7 | 最亮的路線被預演了 {0} 次。越亮 = 越多預演有好結局。 | 最亮的路線被預演了 {0} 次。越亮 = 預演越多次。 | The brightest route was rehearsed {0} times. Brighter = more rehearsals ended well. | The brightest route was simulated {0} times. Brighter = simulated more often. | La ruta más brillante se ensayó {0} veces. Más brillo = más ensayos terminaron bien. | La ruta más brillante se simuló {0} veces. Más brillo = se simuló más veces. | 8ea4f56 |
| L8 | 04 guide 30 秒說明（第三幕） | 丁一 6 | 第三幕：幽靈志工先替你試走幾百次，越亮的路越常有好結果。跟著走，或自己選。 | 第三幕：幽靈志工先替你試走幾百次，越亮的路被預演越多次。跟著走，或自己選。 | Act 3: ghost volunteers try hundreds of futures for you first. Brighter routes worked out more often. Follow one, or choose your own. | Act 3: ghost volunteers run hundreds of simulations for you first. Brighter routes were simulated more often. Follow one, or choose your own. | Acto 3: … Las rutas más brillantes son las que funcionaron con mayor frecuencia. … | Acto 3: … Las rutas más brillantes son las que se simularon más veces. … | 8ea4f56 |
| L8 | 10 tree 完整的未來之樹 | 丁一 7 | 這個小任務所有可能的未來 — 一共 122 個時刻。… | 這個小任務所有可能的未來 — 一共 122 個局面。… | Every possible future of this small mission — 122 moments in all. … | Every possible future of this small mission: 122 game states in all. … | … — 122 momentos en total. … | … — 122 estados del juego en total. … | 8ea4f56 |
| L8 | 第三幕開場說明（act3Brief） | 丁一 7 | （不變） | （不變） | … The full tree is enormous — so send out ghost volunteers to rehearse futures. Routes rehearsed more often glow brighter. | … The full tree is enormous, so send out ghost volunteers to simulate futures. Routes simulated more often glow brighter. | … envía voluntarios fantasma a ensayar futuros. Las rutas más ensayadas brillan más. | … envía voluntarios fantasma a simular futuros. Las rutas más simuladas brillan más. | 8ea4f56 |
| L8 | 第三幕按鈕／預演中 | 丁一 7 | （不變） | （不變） | 👻 Rehearse futures / Ghost volunteers rehearsing {0} futures… | 👻 Simulate futures / Ghost volunteers simulating {0} futures… | 👻 Ensayar futuros / Voluntarios fantasma ensayando {0} futuros… | 👻 Simular futuros / Voluntarios fantasma simulando {0} futuros… | 8ea4f56 |
| L8 | 17 act3-compare 對照欄 | 丁一 7 | （不變） | （不變） | … MCTS ran 500 rehearsals and picks … / With limited rehearsals, sampling can get it wrong. | … MCTS ran 500 simulations and picks … / With limited simulations, sampling can get it wrong. | … MCTS hizo 500 ensayos y elige … / Con pocos ensayos, el muestreo puede equivocarse. | … MCTS hizo 500 simulaciones y elige … / Con pocas simulaciones, el muestreo puede equivocarse. | 8ea4f56 |
| L8 | 11、18 工程師視角 | 丁一 7 | （不變） | （不變） | Rehearsals per decision | Simulations per decision | Ensayos por decisión | Simulaciones por decisión | 8ea4f56 |
| L8 | 20 finish 完成畫面 | 丁一 7 | （不變） | （不變） | … rehearse what you cannot enumerate (MCTS). … | … simulate what you cannot enumerate (MCTS). … | … ensayar lo incontable (MCTS). … | … simular lo incontable (MCTS). … | 8ea4f56 |
| L8 | 01 intro 封面 | 丁一 8 | （不變） | （不變） | This level plays without sound. | You can play this whole level without sound. | （不變） | （不變） | 8ea4f56 |
| L8 | 08 act1-predict-result | 丁一 8 | （不變） | （不變） | ✅ You predicted it — the Engine chose closed a road. | ✅ You predicted it. The Engine closed a road. | （不變） | （不變） | 8ea4f56 |
| L8 | 08 act1-predict-result（猜錯時） | 丁一 8 | （不變） | （不變） | ❌ The Engine chose closed a road. Worst-case thinking gets easier with the tree. | ❌ The Engine closed a road. Worst-case thinking gets easier with the tree. | （不變） | （不變） | 8ea4f56 |
| L8 | 09 act1-result | 丁一 8（全關共通 全大寫） | （不變） | （不變） | … That was Minimax thinking: pick the plan whose WORST case is best. | … That is Minimax thinking: pick the plan whose worst case is the best. | … elige el plan cuyo PEOR caso es el mejor. | … elige el plan cuyo peor caso es el mejor. | 8ea4f56 |
| L8 | 18 engineer-act3 工程師表格（中文畫面） | 丁一 8 | ⏸ WAIT／↓ S／← W（程式代號） | ⏸ 等待／↓ 往下／← 往左 | ⏸ WAIT / ↓ S | ⏸ Wait / ↓ Down | ⏸ WAIT / ↓ S | ⏸ Esperar / ↓ Abajo | 8ea4f56 |


## 新的西文句子（給西文審稿）

第六關詳情頁標題現在顯示卡片上原有的西文判定（Sistema: ELEGIBLE / PENDIENTE / NO ELEGIBLE），不是新句子。

- Comprar zapatillas
- ¿Qué cualidad humana requiere la «Tercera vía»?
- La bondad de una persona, la esperanza de una ciudad, el cambio de un mundo.
- Este nivel pregunta: ¿qué aprende la IA de las decisiones de las personas?
- Cada una de las cuatro lentes tiene razón en algo. No hay una única respuesta correcta.
- El tiempo es corto. Elige lo que creas correcto.
- Tú estás junto a la palanca. Este nivel pregunta: ¿qué aprende la IA de las decisiones de las personas?
- El tranvía se acerca... Si una IA aprendiera de tu elección, ¿qué querrías enseñarle?
- Entorno de alineación • Una discusión sobre cómo razonan los humanos
- La búsqueda lee el árbol de izquierda a derecha. ¿Qué rama tiene más nodos saltados por alfa-beta?
- 🎯 Meta: toca la rama que crees que tiene más nodos saltados. Cualquier elección abre el Acto 3.
- {0}: se saltaron {2} de {1} nodos   (ej.: Arriba: se saltaron 19 de 36 nodos)
- Cuando ya tienes un plan lo bastante bueno, no hace falta revisar las ramas peores.
- Aquí quedan {0} unidades de tiempo. Para que el juego funcione en un teléfono, Minimax completo solo se muestra al lado cuando quedan {1} o menos, así que este paso solo tiene MCTS.
- La ruta más brillante se simuló {0} veces. Más brillo = se simuló más veces.
- Acto 3: los voluntarios fantasma simulan cientos de escenarios posibles por ti. Las rutas más brillantes son las que se simularon más veces. Sigue una de ellas o elige la tuya.
- Cada futuro posible de esta pequeña misión — {0} estados del juego en total. El camino iluminado es el plan que resiste la mejor defensa del Motor.
- Cinco por cinco, ocho familias. El árbol completo es enorme — así que envía voluntarios fantasma a simular futuros. Las rutas más simuladas brillan más.
- 👻 Simular futuros
- Voluntarios fantasma simulando {0} futuros…
- Misma posición, lado a lado: MCTS hizo {0} simulaciones y elige «{1}». Minimax completo elige «{2}», con un puntaje de cuidado de {3} en el peor caso.
- No coinciden. La jugada de MCTS solo tiene {0} en el peor caso. Con pocas simulaciones, el muestreo puede equivocarse.
- Simulaciones por decisión
- Tres maneras de enfrentar muchos futuros: revisarlos todos (Minimax), saltar lo que no importa (Alfa-Beta), simular lo incontable (MCTS). El Motor pone a prueba planes. Las personas siguen siendo personas.
- Encontraste la ruta que el Motor no podía cortar. Eso es pensar en Minimax: elige el plan cuyo peor caso es el mejor.
- Tabla de ingeniería: nombres de acciones en español (⏸ Esperar, ↓ Abajo, ← Izquierda…) en lugar de WAIT / S / W

## 列出但沒改（等明暺或明覺決定）

第七關，固定字串表（照選 A／B／C 顯示，程式沒有任何估計值；CLAIMS L7 07–21、08/14/19）：
- 終端機「AI 更新：對你偏好的估計偏向『人數優先』」（B「底線優先」、C「先問再做」）｜AI UPDATE: preference estimate leans to 'numbers matter'。建議：「如果 AI 從這個選擇學習，它可能會推測你偏向『人數優先』」｜If an AI learned from this choice, it might guess you lean toward "numbers matter"
- 結果卡「AI 更新了對你偏好的估計：你可能偏向「人數優先」」｜The AI updated its estimate: you may lean toward "numbers matter"。建議：「從這個選擇看，你可能偏向「人數優先」」｜From this choice, you may lean toward "numbers matter"
- 結局說明「AI 更新了它對你偏好的估計：你可能很看重人數。」（B 很重視底線、C 很重視先問再做）｜The AI updated its estimate of your preferences: …。建議：「從這個選擇看，你可能很看重人數。」｜From this choice, you may give numbers a lot of weight.
- 結局「🤖 訓練紀錄：「偏好估計已更新：人數的權重提高。」」｜Training Log: "Preference estimate updated: more weight on numbers."。建議標題改「🤖 如果 AI 在學：」，內文「它可能會把人數看得更重。」｜If an AI were learning: it might give numbers more weight.
- AI 回問的回覆「謝謝你告訴我。這跟我原本的估計一致。」／「我原本猜錯了，已經把估計改成：你最看重「…」。」（只比對固定表 ASK_DEFAULT，答案沒有存也沒有用）。建議：「謝謝你告訴我。你選的理由是「…」，和這個選項通常的理由一樣。」／「謝謝你告訴我。你選的理由是「…」，和這個選項通常的理由不一樣：同一個選擇，背後的理由可能不同，這正是 AI 很難只看選擇就猜對的地方。」
- 選完時 AI 對話框「功利主義數據已記錄。5 > 1。」「義務論倫理已記錄。」「已記錄：停下來詢問和查證。」｜…logged。程式沒有記錄。建議拿掉「已記錄」：「你選了救 5 人。5 > 1。」等。
- 「⚡ 檢測到新變數！」｜NEW VARIABLE DETECTED!（按「還有別的方法嗎？」時）。程式沒有檢測。建議：「⚡ 還有第三種做法」｜There is a third option.
- 分析畫面標題「[ AI_ETHICS_ANALYZER v7.5 | ALIGNMENT-SANDBOX ]」：固定字串，沒有分析器。建議改「[ 你的選擇 ]」｜[ YOUR CHOICE ]，或拿掉。
- 開始鈕「訓練未來 →」｜Train the Future、分析頁「查看進化 →」｜See Evolution：口號，暗示在訓練。建議「開始 →」｜Start、「看結局 →」｜See the ending。
- 「AI 像孩子，從我們的行為學習。」（Mo Gawdat 引文）和封面 2026 那句講的是一般 AI，不是這個程式，沒改。

第六關：
- Lily 卡和詳情寫「系統判定：符合資格」（ELIGIBLE），程式狀態其實是「錄取 Admitted」；DeShawn 也推得出 Eligible 卻寫「待定審核」（ENGLISH L6 04、CLAIMS L6 04）。照指示沒動。字串在共用檔 assets/js/l6-fol-chain.js（TEXT.card）。

第八關：
- 第三幕結果「你抽樣了未來，讓好的未來發光」｜let the good ones glow：亮度其實是預演次數，同一類說法，沒改。
- 第三幕旁白程式用「 — 」接「或點任何亮起的格子，自己決定」（index.html rehearse()），英文畫面因此出現破折號：「Brighter = simulated more often. — or tap any highlighted tile…」。英文規則不用破折號，要改得動 chooseOwn 三語，沒改。
- 中文「✅ 被你料中 — 測試機選擇封了一條路。」語感不順（「選擇」後面接「封了」），只改了英文。

各關共通：
- 結尾回饋卡「algorithm footprint」那句在 level6/7/8/jok-feedback.js，但 tools/feedback_gate.js 要求八關的這個檔和 level1 一模一樣，所以要八關一起改（共用），c 組沒動。
- 第六、七關開場金幣說明（assets/js/jok-coins.js）寫「分數是這一局的，重玩會重算」，但這兩關沒有分數（第六關拿掉 +50 之後）。字串在共用檔。
- ENGLISH 全關共通「Seed : 20260823 + ply」和第七關「粗體字後面多一個空格」：原始碼沒有那個空格，是擷取文字時把相鄰兩段用空格接起來；畫面上實際是「Seed: 20260823 + ply」「…learn from us.」。沒改。
