# level1 改後截圖（丁段 a 組，分支 ding-a，從 af8d000 起的 7 個 commit 之後）

中文和英文寬 390 整頁截圖，檔名有 after。西文 390 只量測，量到問題才截圖（檔名 es390-after-problem-…）。原本的 index.md 和改前截圖沒動。
「和改前比」一欄只列這一輪（丁段 a 組）改到的句子：有改的列出改後的句子（中英），寫「沒變」表示這一輪沒有改到這個畫面的字。版面和按鈕的其他差異來自 af8d000 之前的走查修正（例如 ✓ 鈕、固定列），或截圖時機不同，不是這一輪改的。

| # | 畫面 | 怎麼走到的 | 中文 | 英文 | 和改前比 |
|---|---|---|---|---|---|
| 01 | 示範第一幕開場：AI 字幕「🎬 1/3」，下方有「進入你的回合」 | 第一次進第一關，自動開演 | ![](./zh-after-01-demo-act1.png) | ![](./en-after-01-demo-act1.png) | 有改：「• f(n) = 估計的總成本」「🤖 I'm computing f = g + h, and each time I pick the cell with the lowest f. Watch.」「Tap a green cell」「Visit Mrs. Garcia」等 |
| 02 | 示範第一幕：AI 在想（思考之光逐格展開，g/h/f 跟著變） | 等 AI 搜尋動畫跑幾格 | ![](./zh-after-02-demo-thinking.png) | ![](./en-after-02-demo-thinking.png) | 有改：「• f(n) = 估計的總成本」「🤖 I'm computing f = g + h, and each time I pick the cell with the lowest f. Watch.」「Tap a green cell」「Visit Mrs. Garcia」等 |
| 03 | 示範第二幕：AI 走直達路經過阿嬤家不停，阿嬤家暗下來 | 自動演到靠近阿嬤家 | ![](./zh-after-03-demo-cold.png) | ![](./en-after-03-demo-cold.png) | 有改：「🤖 最短的路不只一條。我挑了其中一條，沒有經過阿嬤家。我只看見「距離」——這是我的極限。」「• f(n) = 估計的總成本」「🤖 There is more than one shortest path. I picked one, and it does not pass Grandma's house」「Tap a green cell」等 |
| 04 | 示範：AI 抵達終點（🤖 12/12） | 自動演到終點 | ![](./zh-after-04-demo-arrive.png) | ![](./en-after-04-demo-arrive.png) | 有改：「• f(n) = 估計的總成本」「Tap a green cell」「Visit Mrs. Garcia」「Deliver to the end」等 |
| 05 | 示範第三幕：交棒給玩家，阿嬤家閃紅 | AI 抵達 2 秒後自動交棒 | ![](./zh-after-05-demo-handoff.png) | ![](./en-after-05-demo-handoff.png) | 有改：「• f(n) = 估計的總成本」「Tap a green cell」「Visit Mrs. Garcia」「Deliver to the end」等 |
| 06 | 示範第三幕：走到阿嬤家，揭曉「你發現了 AI 看不見的事」和阿嬤照片 | 照著經過阿嬤家的最短路一格一格點綠色格 | ![](./zh-after-06-demo-reveal.png) | ![](./en-after-06-demo-reveal.png) | 有改：「• f(n) = 估計的總成本」「Tap a green cell」「Visit Mrs. Garcia」「Deliver to the end」等 |
| 07 | 示範第三幕結算：同樣步數，AI 0 條命、你救了 1 條命，泡茶照和「進入道場」 | 送到終點後自動出現 | ![](./zh-after-07-demo-faceslap.png) | ![](./en-after-07-demo-faceslap.png) | 有改：「• f(n) = 估計的總成本」「AI: 12 steps · delivered · 0 lives saved」「Same delivery run. The AI reached an address. You reached a person's heart.」「Tap a green cell」等 |
| 08 | 道場選單：四張卡，只有「破」開著，金幣 0/4 | 按「進入道場」 | ![](./zh-after-08-menu.png) | ![](./en-after-08-menu.png) | 有改：「Each trial awards one coin, once. Coins unlock the next card. Pass "Race" to reach the Ata」「⛰ Each hill cell costs 3 steps. One run per map: explore less and still keep the cheapest 」 |
| 09 | 道場選單：按鎖住的卡，出現要先過哪一關的提示 | 按第四張（還沒解鎖）卡 | ![](./zh-after-09-menu-locked.png) | ![](./en-after-09-menu-locked.png) | 有改：「Each trial awards one coin, once. Coins unlock the next card. Pass "Race" to reach the Ata」「⛰ Each hill cell costs 3 steps. One run per map: explore less and still keep the cheapest 」 |
| 10 | 「破」第一次進入：AI 示範放一個路障（閃黃格） | 按「破」卡，等示範 | ![](./zh-after-10-break-demo.png) | ![](./en-after-10-break-demo.png) | 有改：「Roadblocks: 0/3」 |
| 11 | 「破」換你：目標要讓路線變長 N 步，最多 3 個路障 | 示範約 7.6 秒後交棒 | ![](./zh-after-11-break-your-turn.png) | ![](./en-after-11-break-your-turn.png) | 有改：「Roadblocks: 0/3」 |
| 12 | 「破」把起點堵死：沒有路的提示，不給金幣 | 在起點右邊和下面各放一個路障 | ![](./zh-after-12-break-nopath.png) | ![](./en-after-12-break-nopath.png) | 有改：「Roadblocks: 2/3」 |
| 13 | 「破」過關：+1 金幣，「下一關：預測」、再玩一次、回道場選單 | 移除那兩個，改放三個能讓路線變長的路障 | ![](./zh-after-13-break-pass.png) | ![](./en-after-13-break-pass.png) | 有改：「Roadblocks: 3/3」 |
| 14 | 「預測」第一次進入：AI 示範下一格會展開哪一格 | 按「下一關：預測」，等示範 | ![](./zh-after-14-predict-demo.png) | ![](./en-after-14-predict-demo.png) | 沒變 |
| 15 | 「預測」換你：點 f 最小的那一格，10 題答對 7 題過關 | 示範結束後 | ![](./zh-after-15-predict-your-turn.png) | ![](./en-after-15-predict-your-turn.png) | 沒變 |
| 16 | 「預測」答錯一題：顯示正確的 f，閃出正確格子 | 故意點終點格（不在候選裡） | ![](./zh-after-16-predict-wrong.png) | ![](./en-after-16-predict-wrong.png) | 沒變 |
| 17 | 「預測」答對一題：格子變綠，計數 +1 | 點 f 最小的候選格（同分時故意選另一格） | ![](./zh-after-17-predict-correct.png) | ![](./en-after-17-predict-correct.png) | 沒變 |
| 18 | 「預測」過關（9/10）：+1 金幣，「下一關：比賽」 | 剩下九題都答 f 最小的格子 | ![](./zh-after-18-predict-pass.png) | ![](./en-after-18-predict-pass.png) | 沒變 |
| 19 | 「比賽」第一次進入：AI 先演一次自己的路（金色路線） | 按「下一關：比賽」 | ![](./zh-after-19-race-demo.png) | ![](./en-after-19-race-demo.png) | 有改：「• f(n) = 估計的總成本」「Tap a green cell」「Visit Mrs. Garcia」「Deliver to the end」等 |
| 20 | 「比賽」換你：經過阿嬤家再送到終點，步數不超過 A* | 示範結束後 | ![](./zh-after-20-race-your-turn.png) | ![](./en-after-20-race-your-turn.png) | 有改：「• f(n) = 估計的總成本」「Tap a green cell」「Visit Mrs. Garcia」「Deliver to the end」等 |
| 21 | 「比賽」按「看 AI 怎麼想」：AI 的路線再演一次（不動玩家位置） | 按側欄「看 AI 怎麼想」 | ![](./zh-after-21-race-hint.png) | ![](./en-after-21-race-hint.png) | 有改：「• f(n) = 估計的總成本」「Tap a green cell」「Visit Mrs. Garcia」「Deliver to the end」等 |
| 22 | 「比賽」過關：成績卡、+1 金幣、靜心之門鈕、加碼「調」 | 照經過阿嬤家的最短路點到終點 | ![](./zh-after-22-race-result.png) | ![](./en-after-22-race-result.png) | 有改：「• f(n) = 估計的總成本」「🏅 🏅 You matched the optimal route and saved a life!」「🤖 I admit it. You weighed efficiency and kindness at the same time, and that is something 」「Tap a green cell」等 |
| 23 | 靜心之門開啟：呼吸環開始（深呼吸…）、靜思語卡、前往第二關、回道場、回首頁 | 比賽成績卡按「靜心之門」 | ![](./zh-after-23-portico-open.png) | ![](./en-after-23-portico-open.png) | 沒變 |
| 24 | 靜心之門三次呼吸結束：呼吸環變成 🙏 | 等三次呼吸（約 25 秒） | ![](./zh-after-24-portico-closed.png) | ![](./en-after-24-portico-closed.png) | 沒變 |
| 25 | 回到道場選單：金幣 3/4，出現「前往第二關」 | 靜心之門按「回道場」 | ![](./zh-after-25-menu-after-race.png) | ![](./en-after-25-menu-after-race.png) | 有改：「Each trial awards one coin, once. Coins unlock the next card. Pass "Race" to reach the Ata」「⛰ Each hill cell costs 3 steps. One run per map: explore less and still keep the cheapest 」 |
| 26 | 「調」第一次進入：AI 示範 w=0 和 w=1 的差別（滑桿先鎖住） | 按「調」卡，等示範 | ![](./zh-after-26-tune-demo.png) | ![](./en-after-26-tune-demo.png) | 沒變 |
| 27 | 「調」換你：選 w，按執行（看不到 E、C） | 示範結束後 | ![](./zh-after-27-tune-your-turn.png) | ![](./en-after-27-tune-your-turn.png) | 沒變 |
| 28 | 「調」選錯 w：說明哪裡不夠，「下一張地圖」，和「直接前往第二關」 | 把滑桿設成會失敗的 w（程式設值），按「執行」 | ![](./zh-after-28-tune-wrong.png) | ![](./en-after-28-tune-wrong.png) | 沒變 |
| 29 | 「調」第一張地圖過了：再一張 | 按「下一張地圖」，設對的 w，按「執行」 | ![](./zh-after-29-tune-round1.png) | ![](./en-after-29-tune-round1.png) | 沒變 |
| 30 | 「調」過關：+1 金幣，四關全過，「前往第二關 →」 | 第二張地圖也設對的 w | ![](./zh-after-30-tune-pass.png) | ![](./en-after-30-tune-pass.png) | 沒變 |
| 31 | 道場選單：金幣 4/4、大師徽章 | 按「回道場選單」 | ![](./zh-after-31-menu-master.png) | ![](./en-after-31-menu-master.png) | 有改：「Each trial awards one coin, once. Coins unlock the next card. Pass "Race" to reach the Ata」「⛰ Each hill cell costs 3 steps. One run per map: explore less and still keep the cheapest 」 |
| 32 | 過完第一關回首頁：L1 卡顯示「已完成」，金幣 4 | 選單按「前往第二關」進靜心之門，再按「回首頁」 | ![](./zh-after-32-home-after-l1.png) | ![](./en-after-32-home-after-l1.png) | 沒變 |

## 西文 390 量測

- 01 示範第一幕開場：AI 字幕「🎬 1/3」，下方有「進入你的回合」：沒翻譯候選：英文？「🚚 Level 1: A* Search」 span.font-bold.text-sm
- 02 示範第一幕：AI 在想（思考之光逐格展開，g/h/f 跟著變）：沒翻譯候選：英文？「🚚 Level 1: A* Search」 span.font-bold.text-sm
- 03 示範第二幕：AI 走直達路經過阿嬤家不停，阿嬤家暗下來：沒翻譯候選：英文？「🚚 Level 1: A* Search」 span.font-bold.text-sm
- 04 示範：AI 抵達終點（🤖 12/12）：沒翻譯候選：英文？「🚚 Level 1: A* Search」 span.font-bold.text-sm
- 05 示範第三幕：交棒給玩家，阿嬤家閃紅：沒翻譯候選：英文？「🚚 Level 1: A* Search」 span.font-bold.text-sm
- 06 示範第三幕：走到阿嬤家，揭曉「你發現了 AI 看不見的事」和阿嬤照片：沒翻譯候選：英文？「🚚 Level 1: A* Search」 span.font-bold.text-sm
- 07 示範第三幕結算：同樣步數，AI 0 條命、你救了 1 條命，泡茶照和「進入道場」：沒翻譯候選：英文？「🚚 Level 1: A* Search」 span.font-bold.text-sm
- 08 道場選單：四張卡，只有「破」開著，金幣 0/4：文字疊在一起："Cada prueba da una moneda solo la primer"(span) × "Supera «Carrera» para llegar al Portal d"(span)；"Avanzado"(span) × "Se abre con 1 moneda"(span)；"Avanzado"(span) × "Se abre con 2 monedas"(sp
- 09 道場選單：按鎖住的卡，出現要先過哪一關的提示：文字疊在一起："Cada prueba da una moneda solo la primer"(span) × "Supera «Carrera» para llegar al Portal d"(span)；"Avanzado"(span) × "Se abre con 1 moneda"(span)；"Avanzado"(span) × "Se abre con 2 monedas"(sp
- 10 「破」第一次進入：AI 示範放一個路障（閃黃格）：文字疊在一起："■"(div.jok-astar-cell.astar-wall) × "Monedas del nivel 1: 0/4"(span)；"🏠"(div.jok-astar-cell.astar-closed) × "Monedas del nivel 1: 0/4"(span)；""(span) × "▶ Muéstrame cómo"(span)
- 11 「破」換你：目標要讓路線變長 N 步，最多 3 個路障：文字疊在一起："■"(div.jok-astar-cell.astar-wall) × "Monedas del nivel 1: 0/4"(span)；"🏠"(div.jok-astar-cell.astar-closed) × "Monedas del nivel 1: 0/4"(span)；""(span) × "▶ Muéstrame cómo"(span)
- 12 「破」把起點堵死：沒有路的提示，不給金幣：文字疊在一起：""(span) × "▶ Muéstrame cómo"(span)
- 13 「破」過關：+1 金幣，「下一關：預測」、再玩一次、回道場選單：文字疊在一起："■"(div.jok-astar-cell.astar-wall) × "Monedas del nivel 1: 1/4"(span)；"🏠"(div.jok-astar-cell.astar-closed) × "Monedas del nivel 1: 1/4"(span)；"Monedas ahora: 1."(span) × "Predecir ya está desbl
- 14 「預測」第一次進入：AI 示範下一格會展開哪一格：文字疊在一起："¿Por qué ocurre?"(span) × "← Menú del dojo"(span)；""(span) × "▶ Muéstrame cómo"(span)
- 15 「預測」換你：點 f 最小的那一格，10 題答對 7 題過關：文字疊在一起：""(span) × "▶ Muéstrame cómo"(span)；""(span) × "← Menú del dojo"(span)；""(span) × "Monedas del nivel 1: 1/4"(span)
- 16 「預測」答錯一題：顯示正確的 f，閃出正確格子：文字疊在一起：""(span) × "▶ Muéstrame cómo"(span)；""(span) × "← Menú del dojo"(span)；""(span) × "Monedas del nivel 1: 1/4"(span)
- 17 「預測」答對一題：格子變綠，計數 +1：文字疊在一起：""(span) × "▶ Muéstrame cómo"(span)；""(span) × "← Menú del dojo"(span)；""(span) × "Monedas del nivel 1: 1/4"(span)
- 18 「預測」過關（9/10）：+1 金幣，「下一關：比賽」：文字疊在一起："Monedas ahora: 2."(span) × "Carrera ya está desbloqueado."(span)；""(span) × "▶ Muéstrame cómo"(span)
- 19 「比賽」第一次進入：AI 先演一次自己的路（金色路線）：沒翻譯候選：英文？「🚚 Level 1: A* Search」 span.font-bold.text-sm
- 20 「比賽」換你：經過阿嬤家再送到終點，步數不超過 A*：沒翻譯候選：英文？「🚚 Level 1: A* Search」 span.font-bold.text-sm
- 21 「比賽」按「看 AI 怎麼想」：AI 的路線再演一次（不動玩家位置）：沒翻譯候選：英文？「🚚 Level 1: A* Search」 span.font-bold.text-sm
- 22 「比賽」過關：成績卡、+1 金幣、靜心之門鈕、加碼「調」：文字疊在一起："Dos estrellas. Tu ruta es tan corta como"(div.star-tip) × "← Menú del dojo"(span)；"Dos estrellas. Tu ruta es tan corta como"(div.star-tip) × "Monedas del nivel 1: 3/4"(span)；"Prueba de carrera；沒翻譯候選：英文？「🚚 Level 1: A* Search」 span.font-bold.text-sm
- 23 靜心之門開啟：呼吸環開始（深呼吸…）、靜思語卡、前往第二關、回道場、回首頁：沒翻譯候選：英文？「「To willingly undergo hardships for the sake of ot」 p.text-lg.font-bold
- 24 靜心之門三次呼吸結束：呼吸環變成 🙏：沒翻譯候選：英文？「「To willingly undergo hardships for the sake of ot」 p.text-lg.font-bold
- 25 回到道場選單：金幣 3/4，出現「前往第二關」：文字疊在一起："Cada prueba da una moneda solo la primer"(span) × "Supera «Carrera» para llegar al Portal d"(span)；"Avanzado"(span) × "Se abre con 1 moneda"(span)；"Avanzado"(span) × "Se abre con 2 monedas"(sp
- 26 「調」第一次進入：AI 示範 w=0 和 w=1 的差別（滑桿先鎖住）：文字疊在一起："👉 Ajustas el peso w. Después de pulsar "(span) × "← Menú del dojo"(span)；"👉 Ajustas el peso w. Después de pulsar "(span) × "Monedas del nivel 1: 3/4"(span)
- 27 「調」換你：選 w，按執行（看不到 E、C）：文字疊在一起："👉 Ajustas el peso w. Después de pulsar "(span) × "← Menú del dojo"(span)；"👉 Ajustas el peso w. Después de pulsar "(span) × "Monedas del nivel 1: 3/4"(span)
- 28 「調」選錯 w：說明哪裡不夠，「下一張地圖」，和「直接前往第二關」：文字疊在一起："👉 Ajustas el peso w. Después de pulsar "(span) × "← Menú del dojo"(span)；"👉 Ajustas el peso w. Después de pulsar "(span) × "Monedas del nivel 1: 3/4"(span)
- 29 「調」第一張地圖過了：再一張：文字疊在一起："👉 Ajustas el peso w. Después de pulsar "(span) × "← Menú del dojo"(span)；"👉 Ajustas el peso w. Después de pulsar "(span) × "Monedas del nivel 1: 3/4"(span)
- 30 「調」過關：+1 金幣，四關全過，「前往第二關 →」：文字疊在一起："👉 Ajustas el peso w. Después de pulsar "(span) × "← Menú del dojo"(span)；"👉 Ajustas el peso w. Después de pulsar "(span) × "Monedas del nivel 1: 4/4"(span)
- 31 道場選單：金幣 4/4、大師徽章：文字疊在一起："Cada prueba da una moneda solo la primer"(span) × "Supera «Carrera» para llegar al Portal d"(span)；"Avanzado"(span) × "Se abre con 1 moneda"(span)；"Avanzado"(span) × "Se abre con 2 monedas"(sp

## 說明

- 丁一 2：這張地圖 A* 剛好也是 12 步，所以「🤖 算完了:12 步」「🤖 12/12」看起來沒變；數字現在由 A* 在目前地圖上算（實測：在頁面裡多放一個障礙重看示範，字幕變成「Done: 14 steps」、最優 14）。競速時計分卡和側欄的「最優」都顯示經過阿嬤的最短步數。
- 丁一 1：實測 ↻ 重來、競速「再玩一次」、再看一次示範，分數都回到 1200。
- 中文 27–30「調」：整頁截圖裡底部固定列（← 道場選單、金幣）疊在說明文字上，是固定在視窗底部的列被整頁截圖拍到頁面中間；這幾個畫面的中文字這一輪沒改。
- 西文量測裡「文字疊在一起」的兩個 span（金幣說明和「Supera «Carrera»…」）是同一行裡相鄰的兩段文字，改前就有。
