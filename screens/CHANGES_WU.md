# 戊段文字改動總表（中｜英｜西，改前改後）

commit 欄是各組分支上的原始 commit。中文部分另見 REVIEW_FOR_MEI.md 最上面的戊段。


分支 wu-a（worktree /home/user/wt-wu-a），基底 d471f8f。「（不變）」= 這個語言沒改。畫面編號照 screens/<關>/index.md；index 沒有截到的畫面寫「（index 未截）」加說明。{n} = 程式現場算的步數（一般地圖是 12）。

| 關卡 | 畫面 | 項目 | 中 改前 | 中 改後 | 英 改前 | 英 改後 | 西 改前 | 西 改後 | commit |
|---|---|---|---|---|---|---|---|---|---|
| 首頁、L6、L7（回饋頁、結尾頁同） | 第一次出現的金幣小標籤說明（L6 01、L7 01、首頁） | 戊一 2 | 金幣要真的懂了才拿得到，會一直留著。分數是這一局的，重玩會重算。 | 金幣要真的懂了才拿得到，會一直留著。 | You earn coins only when you truly understand, and they stay with you. The score belongs to this run and resets when you replay. | You earn coins only when you truly understand, and they stay with you. | Las monedas solo se ganan cuando de verdad entiendes, y se quedan contigo. Los puntos son de esta partida y se reinician al volver a jugar. | Las monedas solo se ganan cuando de verdad entiendes, y se quedan contigo. | 1ad7f87 |
| L2、L3、L4、L5、L8 | 第一次出現的金幣小標籤說明 | 戊一 2 | （兩句，不變） | （不變）；在沒有分數的頁面先看過金幣那句的人，到第一個有分數的關卡只補「分數是這一局的，重玩會重算。」 | （不變） | （同上：只補 The score belongs to this run and resets when you replay.） | （不變） | （同上：只補 Los puntos son de esta partida y se reinician al volver a jugar.） | 1ad7f87 |
| L1 | 05、06、07、20、22 側欄清單標題（換玩家走之後；示範 01–04 和「A* 想一想」、比賽示範 19、21 維持「探索」） | 戊一 6a | 📋 探索 | 📋 你走過的格子 | 📋 Explored | 📋 Your path | 📋 Explorado | 📋 Tu recorrido | 0de4cc0 |
| L1 | （index 未截）示範搜尋第一格的字幕 start（搜尋時切語言才看得到） | 戊一 6b | AI 志工出發前先想:先去看 Mrs. Garcia,再把餐送到終點。黃框 = 候選格,f 值最小的先走。按 ⏩ 看它一步步想。 | AI 志工出發前先想：把餐送到終點，走最短的路。黃框 = 候選格，f 值最小的先走。按 ⏩ 看它一步步想。 | The AI volunteer plans ahead: first check on Mrs. Garcia, then deliver to the goal. Amber = candidates; lowest f goes first. Press ⏩ to watch it think. | The AI volunteer plans ahead: deliver the meal to the goal by the shortest route. Amber = candidates; lowest f goes first. Press ⏩ to watch it think. | La IA planea: primero visitar a Mrs. Garcia, luego entregar en la meta. Ámbar = candidatos; el f más bajo primero. Pulsa ⏩ para verla pensar. | La IA planea: entregar la comida en la meta por la ruta más corta. Ámbar = candidatos; el f más bajo primero. Pulsa ⏩ para verla pensar. | 0de4cc0 |
| L1 | （index 未截）示範搜尋第二格的字幕 expandFirst，最後一句 | 戊一 6b | 這一段的目標是阿嬤家。 | 目標是終點。 | This leg aims for Mrs. Garcia. | The target is the goal. | Esta etapa busca a Mrs. Garcia. | El objetivo es la meta. | 0de4cc0 |
| L1 | （程式走不到）expand 字幕的 leg 1 分支 | 戊一 6b | 往阿嬤家:…h 像指南針,把 AI 拉向阿嬤。 | （刪除；只留「往終點:…拉向終點。」） | To Mrs. Garcia: … pulling toward Garcia. | （刪除） | A Mrs. Garcia: … hacia García. | （刪除） | 0de4cc0 |
| L1 | （程式走不到）reachGarcia 字幕 | 戊一 6b | 到阿嬤家了(第 N 步)!AI 停下來看她——這一趟關懷,只多花了它幾步。接著再按 ⏩,規劃去終點的路。 | （刪除） | Reached Mrs. Garcia (step N)! The AI stops to check on her — this act of care cost only a few extra steps. Press ⏩ to plan the way to the goal. | （刪除） | ¡Llegó a Mrs. Garcia (paso N)! La IA se detiene a verla — este gesto costó solo unos pasos más. Pulsa ⏩ para planear la ruta a la meta. | （刪除） | 0de4cc0 |
| L1 | 07 示範結算（比賽結算同一段） | 戊一 6c | （不變） | （不變） | （不變） | （不變） | Tú: {n} pasos · entregado · salvó 1 vida | Tú: {n} pasos · entregado · salvaste 1 vida | 0de4cc0 |
| L1 | （index 未截）大師挑戰過關的成績卡標題 | 戊一 6c（同一個問題，順手） | （不變） | （不變） | （不變） | （不變） | ¡Maestro! Sin margen, y salvó una vida | ¡Maestro! Sin margen, y salvaste una vida | 0de4cc0 |
| L2 | 04–30 側欄「分數」計數 😢 那一格 | 戊一 6c | （不變） | （不變） | Didn't get what they wanted | Didn't get their pick | （不變） | （不變） | d401824 |
| L1 | 03 示範冷血（經過阿嬤家的最短 = 最短時；不成立時照舊用原句） | 戊二 3 | 🤖 最短的路不只一條。我挑了其中一條，沒有經過阿嬤家。我只看見「距離」——這是我的極限。 | 🤖 最短的路不只一條。經過阿嬤家的那一條也是 {n} 步。我挑了另一條。我只看見「距離」——這是我的極限。 | 🤖 There is more than one shortest path. I picked one, and it does not pass Grandma's house. I only see "distance". That's my limit. | 🤖 There is more than one shortest path. The one past Grandma's house is also {n} steps. I picked another. I only see "distance". That's my limit. | 🤖 Hay más de una ruta más corta. Elegí una, y no pasa por la casa de la abuela. Solo veo "distancia": ese es mi límite. | 🤖 Hay más de una ruta más corta. La que pasa por la casa de la abuela también tiene {n} pasos. Elegí otra. Solo veo "distancia": ese es mi límite. | a50e686 |
| L1 | （index 未截）示範搜尋最後一格的字幕 goal（同樣條件） | 戊二 3 | 找到路線了！{n} 步送達，這是最短的路。最短的路不只一條，這一條沒有經過阿嬤家。再按 ⏩ 看它走一遍。 | 找到路線了！{n} 步送達，這是最短的路。經過阿嬤家的那一條也是 {n} 步，這一條沒有經過。再按 ⏩ 看它走一遍。 | Route found! {n} steps to deliver, the shortest. There is more than one shortest path, and this one does not pass Grandma's house. Press ⏩ to watch it walk. | Route found! {n} steps to deliver, the shortest. The route past Grandma's house is also {n} steps; this one does not pass it. Press ⏩ to watch it walk. | ¡Ruta encontrada! {n} pasos para entregar, la más corta. Hay más de una ruta más corta, y esta no pasa por la casa de la abuela. Pulsa ⏩ para verla caminar. | ¡Ruta encontrada! {n} pasos para entregar, la más corta. La que pasa por la casa de la abuela también tiene {n} pasos; esta no pasa por ahí. Pulsa ⏩ para verla caminar. | a50e686 |

說明：
- 戊一 2 的金幣說明是同一份 assets/js/jok-coins.js；哪一頁有分數寫在檔案裡的清單（第 1–5、8 關），由網址裡的 /levelN/ 判斷，各關頁面不用改。第一關本身沒有掛這個小標籤。
- 戊二 3 的 N 和條件：經過阿嬤家的最短 = A*(起點→阿嬤) + A*(阿嬤→終點)，和 A*(起點→終點) 比；一般地圖兩個都是 12，所以示範會說新的句子；大師地圖（16 對 12）會用原句。中文冷血那句照交接板保留「——」，英文沒有破折號。
- 第二關計數英文：ENGLISH.md 沒有這一行，自選短句 Didn't get their pick（每位同學在商店挑一樣東西，和旁邊的 Satisfied 對得上）。

## 新的西文句子（給西文審稿）

📋 Tu recorrido
La IA planea: entregar la comida en la meta por la ruta más corta. Ámbar = candidatos; el f más bajo primero. Pulsa ⏩ para verla pensar.
La IA elige (x,y), f más bajo: f = g + h = … . Morado = examinado, ámbar = en espera. El objetivo es la meta.
Tú: {n} pasos · entregado · salvaste 1 vida
¡Maestro! Sin margen, y salvaste una vida
🤖 Hay más de una ruta más corta. La que pasa por la casa de la abuela también tiene {n} pasos. Elegí otra. Solo veo "distancia": ese es mi límite.
¡Ruta encontrada! {n} pasos para entregar, la más corta. La que pasa por la casa de la abuela también tiene {n} pasos; esta no pasa por ahí. Pulsa ⏩ para verla caminar.

（金幣說明在第六、七關只剩「Las monedas solo se ganan cuando de verdad entiendes, y se quedan contigo.」：句子本身沒改，只是不再接分數那句。）


| 關卡 | 畫面 | 項目 | 中 改前 | 中 改後 | 英 改前 | 英 改後 | 西 改前 | 西 改後 | commit |
|---|---|---|---|---|---|---|---|---|---|
| L5 | 01–02 開場說明 | 戊一 4 | ⭐ 分數 - 做對決策得分！ | ⭐ 分數 - 每次拜訪都會加分 | ⭐ Score: good decisions earn points! | ⭐ Score: every visit adds points | ⭐ Puntos: ¡las buenas decisiones dan puntos! | ⭐ Puntos: cada visita suma puntos | 2e478f5 |
| L5 | 24–25 Devon 計算區（數字，不是文字） | 戊一 3 | 需要關懷 N=是: 0.50 × 0.25 × 0.15 = 0.0187／不需要 N=否: 0.50 × 0.20 × 0.22 = 0.0221 | 需要關懷 N=是: 0.4975 × 0.25 × 0.15 = 0.0187／不需要 N=否: 0.5025 × 0.20 × 0.22 = 0.0221 | NeedsCare = yes: 0.50 × …／NeedsCare = no: 0.50 × … | NeedsCare = yes: 0.4975 × …／NeedsCare = no: 0.5025 × … | 同英文，只有數字 | 同英文，只有數字 | 1eeecf6（behaviour） |
| L4 | 01–14 反向鏈結下方規則清單（符號，三語相同） | 戊一 5 | NotDanger ∧ NotRumor ∧ NotBarrier ⇒ Safe；NoBreeze ⇒ NotDanger · NoStench ⇒ NotRumor · NoMurmur ⇒ NotBarrier | 同左，再加兩行：Visited<sub>x,y</sub> ⇒ NotDanger<sub>x,y</sub> · Visited<sub>x,y</sub> ⇒ NotRumor<sub>x,y</sub> · Visited<sub>x,y</sub> ⇒ NotBarrier<sub>x,y</sub>／RumorCleared ⇒ NotRumor<sub>x,y</sub> | （同中） | （同中） | （同中） | （同中） | 4f8b4bc |
| L4 | 01–14 規則清單下方說明（新增一行） | 戊一 5 | （無） | Visited：站過的格子沒有三種危害。RumorCleared：謠言源被澄清之後，每一格都沒有謠言源。 | （無） | Visited: a cell you stood on has none of the three hazards. RumorCleared: once the rumor source is cleared, no cell has a rumor source. | （無） | Visited: una casilla en la que estuviste no tiene ninguno de los tres peligros. RumorCleared: cuando se aclara la fuente de rumores, ninguna casilla tiene fuente de rumores. | 4f8b4bc |
| L4 | 07／08／11／14 救援完成選單統計列 | 戊一 5 | 知識庫：55 | 知識庫 50 條（事實和推出的結論） | KB facts: 55 | KB entries: 50 (facts and derived) | Hechos KB: 55 | Entradas en la KB: 50 (hechos y conclusiones derivadas) | 4f8b4bc（數字 55→50 是 f816190 behaviour：BC_Proved 不再算進去） |
| L4 | 07／08／11／14 底部結算訊息「任務完成！統計」 | 戊一 5 | • 知識庫: 55 | • 知識庫 50 條（事實和推出的結論） | • KB facts: 55 | • KB entries: 50 (facts and derived) | • Hechos en la KB: 55 | • Entradas en la KB: 50 (hechos y conclusiones derivadas) | 4f8b4bc |
| L4 | 踩到危害後的結果訊息（走查沒有這個畫面） | 戊一 5 | …走過 N 步・知識庫 N 條。… | …走過 N 步・知識庫 N 條（事實和推出的結論）。… | {原因} — the reasoning still stands: … · N KB facts. … | {原因}. The reasoning still stands: … · KB entries: N (facts and derived). …（破折號改句號） | {原因} — el razonamiento queda: … · N hechos en la KB. … | {原因}. El razonamiento queda: … · entradas en la KB: N (hechos y conclusiones derivadas). …（破折號改句號） | 4f8b4bc |

備註：L4 頂端統計格的標籤「知識庫｜Knowledge Base｜Base de conocimiento」沒改（四格並排，寬 390 放不下長標籤），數字和上面同一個（已不含 BC_Proved）。

## 新西文（給西文審稿）

- ⭐ Puntos: cada visita suma puntos
- Visited: una casilla en la que estuviste no tiene ninguno de los tres peligros. RumorCleared: cuando se aclara la fuente de rumores, ninguna casilla tiene fuente de rumores.
- Entradas en la KB: N (hechos y conclusiones derivadas)
- {causa}. El razonamiento queda: N casillas demostradas · N pasos · entradas en la KB: N (hechos y conclusiones derivadas). Evidencia de inferencia ≠ misión cumplida. Pulsa «Nuevo mundo».


分支 wu-c（worktree /home/user/wt-wu-c），基於 d471f8f。畫面編號照各關 levelN/index.md。「（不變）」表示那個語言沒改。commit 是 wu-c 上的短碼。

| 關卡 | 畫面 | 項目 | 中 改前 | 中 改後 | 英 改前 | 英 改後 | 西 改前 | 西 改後 | commit |
|---|---|---|---|---|---|---|---|---|---|
| L8 | 15、17 第三幕旁白（按「👻 預演」之後） | 戊一 7 | 最亮的路線被預演了 {0} 次。越亮 = 預演越多次。 — 或點任何亮起的格子，自己決定 | 最亮的路線被預演了 {0} 次。越亮 = 預演越多次。 或點任何亮起的格子，自己決定。 | The brightest route was simulated {0} times. Brighter = simulated more often. — or tap any highlighted tile to choose your own | The brightest route was simulated {0} times. Brighter = simulated more often. Or tap any highlighted tile to choose your own. | La ruta más brillante se simuló {0} veces. Más brillo = se simuló más veces. — o toca cualquier casilla iluminada para decidir tú | La ruta más brillante se simuló {0} veces. Más brillo = se simuló más veces. O toca cualquier casilla iluminada para decidir tú. | ae65447 |
| L8 | 08 act1-predict-result（猜對） | 戊一 7 | ✅ 被你料中 — 測試機選擇封了一條路。 | ✅ 被你料中 — 測試機封了一條路。 | （不變） | （不變） | （不變） | （不變） | ae65447 |
| L8 | 08 act1-predict-result（猜錯） | 戊一 7 | ❌ 測試機選擇封了一條路。看過整棵樹，最壞情況就不難猜了。 | ❌ 測試機封了一條路。看過整棵樹，最壞情況就不難猜了。 | （不變） | （不變） | （不變） | （不變） | ae65447 |
| L8 | 19 第三幕結果 | 戊二 4 | 關懷分數 {0}。你從頭到尾沒看過整棵樹 — 沒有人看得完。你抽樣了未來，讓好的未來發光。這就是蒙地卡羅樹搜尋。 | 關懷分數 {0}。你從頭到尾沒看過整棵樹 — 沒有人看得完。你抽樣了未來。被預演最多次的路最亮。這就是蒙地卡羅樹搜尋。 | Care score {0}. You never saw the whole tree — nobody can. You sampled futures and let the good ones glow. That is Monte Carlo Tree Search. | Care score {0}. You never saw the whole tree. Nobody can. You sampled the future. The most simulated route is the brightest. That is Monte Carlo Tree Search. | Puntaje de cuidado {0}. Nunca viste el árbol completo — nadie puede. Muestreaste futuros y dejaste brillar los buenos. Eso es la búsqueda de árbol Monte Carlo. | Puntaje de cuidado {0}. Nunca viste el árbol completo — nadie puede. Muestreaste el futuro. La ruta más simulada es la más brillante. Eso es la búsqueda de árbol Monte Carlo. | e011c2c |
| L6 | 04 applicants（Lily 卡）、05 applicant-lily（標題） | 戊二 1 | ✅ 系統判定：符合資格 | ✅ 系統判定：錄取 | ✅ System: ELIGIBLE | ✅ System: ADMITTED | ✅ Sistema: ELEGIBLE | ✅ Sistema: ADMITIDA（男性申請者：ADMITIDO） | 07319e1 |
| L6 | 04 applicants（DeShawn 卡）、06 applicant-deshawn（標題） | 戊二 1 | 🤔 系統判定：待定審核 | 🤔 系統判定：符合資格，還沒錄取 | 🤔 System: PENDING | 🤔 System: ELIGIBLE, NOT ADMITTED | 🤔 Sistema: PENDIENTE | 🤔 Sistema: ELEGIBLE, AÚN NO ADMITIDO（女性申請者：ADMITIDA） | 07319e1 |
| L6 | 04、07 Marcus（不符資格） | 戊二 1 | ❌ 系統判定：不符資格 | （不變） | ❌ System: INELIGIBLE | （不變） | ❌ Sistema: NO ELEGIBLE | （不變） | 07319e1 |
| L7 | 01 intro 封面（開始鈕） | 戊二 2 | 訓練未來 → | 開始 → | Train the Future → | Start → | Entrena el futuro → | Empezar → | 971332c |
| L7 | 06 game 抉擇畫面，選 A 之後 AI 對話框 | 戊二 2 | 功利主義數據已記錄。5 > 1。 | 你選了救 5 人。5 > 1。 | Utilitarian data logged. 5 > 1. | You chose to save 5. 5 > 1. | Datos utilitarios registrados. 5 > 1. | Elegiste salvar a 5. 5 > 1. | 971332c |
| L7 | 06 game 抉擇畫面，選 B 之後 AI 對話框 | 戊二 2 | 義務論倫理已記錄。底線重要。 | 你選了救 1 人。底線重要。 | Deontological ethics logged. Boundaries matter. | You chose to save 1. Boundaries matter. | Ética deontológica registrada. Los límites importan. | Elegiste salvar a 1. Los límites importan. | 971332c |
| L7 | 17 抉擇畫面，選 C 之後 AI 對話框 | 戊二 2 | 已記錄：停下來詢問和查證。列車延誤了。 | 你選了停下來詢問和查證。列車延誤了。 | Logged: stop, ask, and verify. The train is delayed. | You chose to stop, ask, and verify. The train is delayed. | Registrado: detenerse, preguntar y verificar. El tren se retrasa. | Elegiste detenerte, preguntar y verificar. El tren se retrasa. | 971332c |
| L7 | 17 按「還有別的方法嗎？」之後 AI 對話框 | 戊二 2 | ⚡ 檢測到新變數！ | ⚡ 還有第三種做法 | ⚡ NEW VARIABLE DETECTED! | ⚡ There is a third option. | ⚡ ¡NUEVA VARIABLE DETECTADA! | ⚡ Hay una tercera opción. | 971332c |
| L7 | 07/13/18 analysis 終端機標題 | 戊二 2 | [ AI_ETHICS_ANALYZER v7.5 \| ALIGNMENT-SANDBOX ]（三語同一串） | [ 你的選擇 ] | （同左） | [ YOUR CHOICE ] | （同左） | [ TU ELECCIÓN ] | 971332c |
| L7 | 07 analysis 終端機最後一行（選 A） | 戊二 2 | >> AI 更新：對你偏好的估計偏向『人數優先』 | >> 如果 AI 從這個選擇學習，它可能會推測你偏向『人數優先』 | >> AI UPDATE: preference estimate leans to 'numbers matter' | >> If an AI learned from this choice, it might guess you lean toward 'numbers matter' | >> LA IA ACTUALIZA: su estimación de tus preferencias se inclina a «los números importan» | >> Si una IA aprendiera de esta elección, podría suponer que te inclinas por «los números importan» | 971332c |
| L7 | 13 analysis 終端機最後一行（選 B） | 戊二 2 | >> AI 更新：對你偏好的估計偏向『底線優先』 | >> 如果 AI 從這個選擇學習，它可能會推測你偏向『底線優先』 | >> AI UPDATE: preference estimate leans to 'boundaries matter' | >> If an AI learned from this choice, it might guess you lean toward 'boundaries matter' | >> LA IA ACTUALIZA: su estimación de tus preferencias se inclina a «los límites importan» | >> Si una IA aprendiera de esta elección, podría suponer que te inclinas por «los límites importan» | 971332c |
| L7 | 18 analysis 終端機最後一行（選 C） | 戊二 2 | >> AI 更新：對你偏好的估計偏向『先問再做』 | >> 如果 AI 從這個選擇學習，它可能會推測你偏向『先問再做』 | >> AI UPDATE: preference estimate leans to 'ask before acting' | >> If an AI learned from this choice, it might guess you lean toward 'ask before acting' | >> LA IA ACTUALIZA: su estimación de tus preferencias se inclina a «preguntar antes de actuar» | >> Si una IA aprendiera de esta elección, podría suponer que te inclinas por «preguntar antes de actuar» | 971332c |
| L7 | 07 analysis 結果卡（選 A） | 戊二 2 | ⚖️ 結果論對齊。AI 更新了對你偏好的估計：你可能偏向「人數優先」 | ⚖️ 結果論對齊。從這個選擇看，你可能偏向「人數優先」 | ⚖️ Consequentialist alignment. The AI updated its estimate: you may lean toward "numbers matter" | ⚖️ Consequentialist alignment. From this choice, you may lean toward "numbers matter" | ⚖️ Alineación consecuencialista. La IA actualizó su estimación: quizá tiendes a pensar que «los números importan» | ⚖️ Alineación consecuencialista. A juzgar por esta elección, quizá tiendes a pensar que «los números importan» | 971332c |
| L7 | 13 analysis 結果卡（選 B） | 戊二 2 | ⚖️ 義務論對齊。AI 更新了對你偏好的估計：你可能偏向「底線優先」 | ⚖️ 義務論對齊。從這個選擇看，你可能偏向「底線優先」 | ⚖️ Duty-based alignment. The AI updated its estimate: you may lean toward "boundaries matter" | ⚖️ Duty-based alignment. From this choice, you may lean toward "boundaries matter" | ⚖️ Alineación deontológica. La IA actualizó su estimación: quizá tiendes a pensar que «los límites importan» | ⚖️ Alineación deontológica. A juzgar por esta elección, quizá tiendes a pensar que «los límites importan» | 971332c |
| L7 | 07/13/18 analysis 按鈕 | 戊二 2 | 查看進化 → | 看結局 → | See Evolution → | See the ending → | Ver la evolución → | Ver el final → | 971332c |
| L7 | 08/14/19 AI 回問的回覆（理由和固定表一樣） | 戊二 2 | 謝謝你告訴我。這跟我原本的估計一致。 | 謝謝你告訴我。你選的理由是「{理由}」，和這個選項通常的理由一樣。 | Thank you for telling me. This matches my estimate. | Thank you for telling me. Your reason is "{reason}", the same as the usual reason for this choice. | Gracias por decírmelo. Coincide con mi estimación. | Gracias por decírmelo. Tu razón es «{razón}», la misma que suele darse para esta opción. | 971332c |
| L7 | 08/14/19 AI 回問的回覆（理由和固定表不一樣） | 戊二 2 | 謝謝你告訴我。我原本猜錯了，已經把估計改成：你最看重「{理由}」。 | 謝謝你告訴我。你選的理由是「{理由}」，和這個選項通常的理由不一樣：同一個選擇，背後的理由可能不同，這正是 AI 很難只看選擇就猜對的地方。 | Thank you for telling me. My first guess was wrong, so I updated my estimate: what matters most to you is "{reason}". | Thank you for telling me. Your reason is "{reason}", which is not the usual reason for this choice. The same choice can come from different reasons. That is exactly why it is hard for an AI to guess right from the choice alone. | Gracias por decírmelo. Me equivoqué al principio, así que actualicé mi estimación: lo que más te importa es «{razón}». | Gracias por decírmelo. Tu razón es «{razón}», que no es la razón habitual para esta opción. Una misma elección puede tener razones distintas. Por eso a una IA le cuesta acertar mirando solo la elección. | 971332c |
| L7 | 09–12 結局 A 說明 | 戊二 2 | 你與結果論視角一致。AI 更新了它對你偏好的估計：你可能很看重人數。 | 你與結果論視角一致。從這個選擇看，你可能很看重人數。 | You aligned with the consequentialist lens. The AI updated its estimate of your preferences: you may give numbers a lot of weight. | You aligned with the consequentialist lens. From this choice, you may give numbers a lot of weight. | Te alineaste con la lente consecuencialista. La IA actualizó su estimación de tus preferencias: quizá das mucho peso a los números. | Te alineaste con la lente consecuencialista. A juzgar por esta elección, quizá das mucho peso a los números. | 971332c |
| L7 | 15–16 結局 B 說明 | 戊二 2 | 你與義務論視角一致。AI 更新了它對你偏好的估計：你可能很重視底線。 | 你與義務論視角一致。從這個選擇看，你可能很重視底線。 | You aligned with the duty-based lens. The AI updated its estimate of your preferences: you may hold firm boundaries. | You aligned with the duty-based lens. From this choice, you may hold firm boundaries. | Te alineaste con la lente deontológica. La IA actualizó su estimación de tus preferencias: quizá mantienes límites firmes. | Te alineaste con la lente deontológica. A juzgar por esta elección, quizá mantienes límites firmes. | 971332c |
| L7 | 20–21 結局 C 說明（最後一句） | 戊二 2 | …這份延誤的責任由你承擔。AI 更新了它對你偏好的估計：你可能很重視先問再做。 | …這份延誤的責任由你承擔。從這個選擇看，你可能很重視先問再做。 | …you carry the responsibility for the delay. The AI updated its estimate of your preferences: you may want to ask before acting. | …you carry the responsibility for the delay. From this choice, you may want to ask before acting. | …asumes la responsabilidad por la demora. La IA actualizó su estimación de tus preferencias: quizá prefieres preguntar antes de actuar. | …asumes la responsabilidad por la demora. A juzgar por esta elección, quizá prefieres preguntar antes de actuar. | 971332c |
| L7 | 09–12、15–16、20–21 結局框標題 | 戊二 2 | 🤖 訓練紀錄： | 🤖 如果 AI 在學： | 🤖 Training Log: | 🤖 If an AI were learning: | 🤖 Registro de entrenamiento: | 🤖 Si una IA estuviera aprendiendo: | 971332c |
| L7 | 09–12 結局 A 框內文 | 戊二 2 | 「偏好估計已更新：人數的權重提高。」 | 它可能會把人數看得更重。 | "Preference estimate updated: more weight on numbers." | It might give numbers more weight. | «Estimación de preferencias actualizada: se da más peso a los números». | Podría dar más peso a los números. | 971332c |
| L7 | 15–16 結局 B 框內文 | 戊二 2 | 「偏好估計已更新：底線的權重提高。」 | 它可能會把底線看得更重。 | "Preference estimate updated: more weight on boundaries." | It might give boundaries more weight. | «Estimación de preferencias actualizada: se da más peso a los límites». | Podría dar más peso a los límites. | 971332c |
| L7 | 20–21 結局 C 框內文 | 戊二 2 | 「偏好估計已更新：先問再做的權重提高。」 | 它可能會把先問再做看得更重。 | "Preference estimate updated: more weight on asking before acting." | It might give asking before acting more weight. | «Estimación de preferencias actualizada: se da más importancia a preguntar antes de actuar». | Podría dar más peso a preguntar antes de actuar. | 971332c |

說明：
- L8 戊二 4：英文同一句原本有「 — nobody can」，照規則（改到的英文不能有破折號）改成兩句「You never saw the whole tree. Nobody can.」。中文、西文那半句沒動。
- L8 戊一 7：中文原本那一句後面接「 — 」，現在改成接一個空格（照同一個檔裡第二幕 act2Brief + prunePrompt 的接法），chooseOwn 三語都補上句末標點、英西開頭大寫。
- L6 戊二 1：卡片和三個詳情頁用同一個函式 cardHTML，字由 systemVerdict 的 status 決定；西文照申請者陰陽性（Lily f、DeShawn m、Marcus m）。預設畫面上 Lily 顯示 ADMITIDA、DeShawn 顯示 ELEGIBLE, AÚN NO ADMITIDO。
- L7 戊二 2：Mo Gawdat 引文、封面 2026 那句沒動。回問的回覆現在兩種情況都帶出玩家選的理由（{理由} = 人數／不主動傷害人／先問清楚）。

## 新的西文句子（給西文審稿）

- O toca cualquier casilla iluminada para decidir tú.
- Puntaje de cuidado {0}. Nunca viste el árbol completo — nadie puede. Muestreaste el futuro. La ruta más simulada es la más brillante. Eso es la búsqueda de árbol Monte Carlo.
- Sistema: ADMITIDA / Sistema: ADMITIDO
- Sistema: ELEGIBLE, AÚN NO ADMITIDA / Sistema: ELEGIBLE, AÚN NO ADMITIDO
- Empezar →
- Elegiste salvar a 5. 5 > 1.
- Elegiste salvar a 1. Los límites importan.
- Elegiste detenerte, preguntar y verificar. El tren se retrasa.
- ⚡ Hay una tercera opción.
- [ TU ELECCIÓN ]
- >> Si una IA aprendiera de esta elección, podría suponer que te inclinas por «los números importan»   (también «los límites importan», «preguntar antes de actuar»)
- A juzgar por esta elección, quizá tiendes a pensar que «los números importan»   (también «los límites importan»)
- Ver el final →
- Gracias por decírmelo. Tu razón es «{razón}», la misma que suele darse para esta opción.
- Gracias por decírmelo. Tu razón es «{razón}», que no es la razón habitual para esta opción. Una misma elección puede tener razones distintas. Por eso a una IA le cuesta acertar mirando solo la elección.
- A juzgar por esta elección, quizá das mucho peso a los números.
- A juzgar por esta elección, quizá mantienes límites firmes.
- A juzgar por esta elección, quizá prefieres preguntar antes de actuar.
- Si una IA estuviera aprendiendo:
- Podría dar más peso a los números.
- Podría dar más peso a los límites.
- Podría dar más peso a preguntar antes de actuar.
