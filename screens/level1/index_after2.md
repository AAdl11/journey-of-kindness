# level1 改後截圖 after2（戊段 a 組，分支 wu-a，從 d471f8f 起的 4 個 commit 之後）

中文和英文寬 390 整頁截圖，檔名有 after2。西文 390 只量測，量到問題才截圖（檔名 es390-after2-problem-…）。原本的 index.md、改前截圖和丁段的 after 截圖都沒動。
「和丁段 after 比」一欄只列這一輪（戊段 a 組）改到、畫面上看得到的句子：有改的列出改後的句子（中英），寫「沒變」表示這一輪沒有改到這個畫面上看得到的字。
示範開頭兩句（start、expandFirst）和「找到路線了」字幕只在搜尋那一格切換語言時出現，走查截不到，改動和驗證寫在 /home/user/hb/ding/WU_TEXT_a.md。

| # | 畫面 | 怎麼走到的 | 中文 | 英文 | 和丁段 after 比 |
|---|---|---|---|---|---|
| 01 | 示範第一幕開場：AI 字幕「🎬 1/3」，下方有「進入你的回合」 | 第一次進第一關，自動開演 | ![](./zh-after2-01-demo-act1.png) | ![](./en-after2-01-demo-act1.png) | 沒變 |
| 02 | 示範第一幕：AI 在想（思考之光逐格展開，g/h/f 跟著變） | 等 AI 搜尋動畫跑幾格 | ![](./zh-after2-02-demo-thinking.png) | ![](./en-after2-02-demo-thinking.png) | 沒變 |
| 03 | 示範第二幕：AI 走直達路經過阿嬤家不停，阿嬤家暗下來 | 自動演到靠近阿嬤家 | ![](./zh-after2-03-demo-cold.png) | ![](./en-after2-03-demo-cold.png) | 有改：「🤖 最短的路不只一條。經過阿嬤家的那一條也是 12 步。我挑了另一條。我只看見「距離」——這是我的極限。」「🤖 There is more than one shortest path. The one past Grandma's house is also 12 steps. I p」 |
| 04 | 示範：AI 抵達終點（🤖 12/12） | 自動演到終點 | ![](./zh-after2-04-demo-arrive.png) | ![](./en-after2-04-demo-arrive.png) | 沒變 |
| 05 | 示範第三幕：交棒給玩家，阿嬤家閃紅 | AI 抵達 2 秒後自動交棒 | ![](./zh-after2-05-demo-handoff.png) | ![](./en-after2-05-demo-handoff.png) | 有改：「📋 你走過的格子」「📋 Your path」 |
| 06 | 示範第三幕：走到阿嬤家，揭曉「你發現了 AI 看不見的事」和阿嬤照片 | 照著經過阿嬤家的最短路一格一格點綠色格 | ![](./zh-after2-06-demo-reveal.png) | ![](./en-after2-06-demo-reveal.png) | 有改：「📋 你走過的格子」「📋 Your path」 |
| 07 | 示範第三幕結算：同樣步數，AI 0 條命、你救了 1 條命，泡茶照和「進入道場」 | 送到終點後自動出現 | ![](./zh-after2-07-demo-faceslap.png) | ![](./en-after2-07-demo-faceslap.png) | 有改：「📋 你走過的格子」「📋 Your path」 |
| 08 | 道場選單：四張卡，只有「破」開著，金幣 0/4 | 按「進入道場」 | ![](./zh-after2-08-menu.png) | ![](./en-after2-08-menu.png) | 沒變 |
| 09 | 道場選單：按鎖住的卡，出現要先過哪一關的提示 | 按第四張（還沒解鎖）卡 | ![](./zh-after2-09-menu-locked.png) | ![](./en-after2-09-menu-locked.png) | 沒變 |
| 10 | 「破」第一次進入：AI 示範放一個路障（閃黃格） | 按「破」卡，等示範 | ![](./zh-after2-10-break-demo.png) | ![](./en-after2-10-break-demo.png) | 沒變 |
| 11 | 「破」換你：目標要讓路線變長 N 步，最多 3 個路障 | 示範約 7.6 秒後交棒 | ![](./zh-after2-11-break-your-turn.png) | ![](./en-after2-11-break-your-turn.png) | 沒變 |
| 12 | 「破」把起點堵死：沒有路的提示，不給金幣 | 在起點右邊和下面各放一個路障 | ![](./zh-after2-12-break-nopath.png) | ![](./en-after2-12-break-nopath.png) | 沒變 |
| 13 | 「破」過關：+1 金幣，「下一關：預測」、再玩一次、回道場選單 | 移除那兩個，改放三個能讓路線變長的路障 | ![](./zh-after2-13-break-pass.png) | ![](./en-after2-13-break-pass.png) | 沒變 |
| 14 | 「預測」第一次進入：AI 示範下一格會展開哪一格 | 按「下一關：預測」，等示範 | ![](./zh-after2-14-predict-demo.png) | ![](./en-after2-14-predict-demo.png) | 沒變 |
| 15 | 「預測」換你：點 f 最小的那一格，10 題答對 7 題過關 | 示範結束後 | ![](./zh-after2-15-predict-your-turn.png) | ![](./en-after2-15-predict-your-turn.png) | 沒變 |
| 16 | 「預測」答錯一題：顯示正確的 f，閃出正確格子 | 故意點終點格（不在候選裡） | ![](./zh-after2-16-predict-wrong.png) | ![](./en-after2-16-predict-wrong.png) | 沒變 |
| 17 | 「預測」答對一題：格子變綠，計數 +1 | 點 f 最小的候選格（同分時故意選另一格） | ![](./zh-after2-17-predict-correct.png) | ![](./en-after2-17-predict-correct.png) | 沒變 |
| 18 | 「預測」過關（9/10）：+1 金幣，「下一關：比賽」 | 剩下九題都答 f 最小的格子 | ![](./zh-after2-18-predict-pass.png) | ![](./en-after2-18-predict-pass.png) | 沒變 |
| 19 | 「比賽」第一次進入：AI 先演一次自己的路（金色路線） | 按「下一關：比賽」 | ![](./zh-after2-19-race-demo.png) | ![](./en-after2-19-race-demo.png) | 沒變 |
| 20 | 「比賽」換你：經過阿嬤家再送到終點，步數不超過 A* | 示範結束後 | ![](./zh-after2-20-race-your-turn.png) | ![](./en-after2-20-race-your-turn.png) | 有改：「📋 你走過的格子」「📋 Your path」 |
| 21 | 「比賽」按「看 AI 怎麼想」：AI 的路線再演一次（不動玩家位置） | 按側欄「看 AI 怎麼想」 | ![](./zh-after2-21-race-hint.png) | ![](./en-after2-21-race-hint.png) | 沒變 |
| 22 | 「比賽」過關：成績卡、+1 金幣、靜心之門鈕、加碼「調」 | 照經過阿嬤家的最短路點到終點 | ![](./zh-after2-22-race-result.png) | ![](./en-after2-22-race-result.png) | 有改：「📋 你走過的格子」「📋 Your path」 |
| 23 | 靜心之門開啟：呼吸環開始（深呼吸…）、靜思語卡、前往第二關、回道場、回首頁 | 比賽成績卡按「靜心之門」 | ![](./zh-after2-23-portico-open.png) | ![](./en-after2-23-portico-open.png) | 沒變 |
| 24 | 靜心之門三次呼吸結束：呼吸環變成 🙏 | 等三次呼吸（約 25 秒） | ![](./zh-after2-24-portico-closed.png) | ![](./en-after2-24-portico-closed.png) | 沒變 |
| 25 | 回到道場選單：金幣 3/4，出現「前往第二關」 | 靜心之門按「回道場」 | ![](./zh-after2-25-menu-after-race.png) | ![](./en-after2-25-menu-after-race.png) | 沒變 |
| 26 | 「調」第一次進入：AI 示範 w=0 和 w=1 的差別（滑桿先鎖住） | 按「調」卡，等示範 | ![](./zh-after2-26-tune-demo.png) | ![](./en-after2-26-tune-demo.png) | 沒變 |
| 27 | 「調」換你：選 w，按執行（看不到 E、C） | 示範結束後 | ![](./zh-after2-27-tune-your-turn.png) | ![](./en-after2-27-tune-your-turn.png) | 沒變 |
| 28 | 「調」選錯 w：說明哪裡不夠，「下一張地圖」，和「直接前往第二關」 | 把滑桿設成會失敗的 w（程式設值），按「執行」 | ![](./zh-after2-28-tune-wrong.png) | ![](./en-after2-28-tune-wrong.png) | 沒變 |
| 29 | 「調」第一張地圖過了：再一張 | 按「下一張地圖」，設對的 w，按「執行」 | ![](./zh-after2-29-tune-round1.png) | ![](./en-after2-29-tune-round1.png) | 沒變 |
| 30 | 「調」過關：+1 金幣，四關全過，「前往第二關 →」 | 第二張地圖也設對的 w | ![](./zh-after2-30-tune-pass.png) | ![](./en-after2-30-tune-pass.png) | 沒變 |
| 31 | 道場選單：金幣 4/4、大師徽章 | 按「回道場選單」 | ![](./zh-after2-31-menu-master.png) | ![](./en-after2-31-menu-master.png) | 沒變 |
| 32 | 過完第一關回首頁：L1 卡顯示「已完成」，金幣 4 | 選單按「前往第二關」進靜心之門，再按「回首頁」 | ![](./zh-after2-32-home-after-l1.png) | ![](./en-after2-32-home-after-l1.png) | 有改：「金幣要真的懂了才拿得到，會一直留著。」「You earn coins only when you truly understand, and they stay with you.」 |

## 西文 390 量測

橫向超出、文字被裁：沒有。
和丁段 after 的西文量測比，新出現的問題種類：沒有（「文字疊在一起」「沒翻譯候選」都是丁段就量到的同一批，來自固定列和道場卡片的版面，不是這一輪的字）。

## 說明

- 32 回首頁：首頁的金幣小標籤說明現在只說「金幣要真的懂了才拿得到，會一直留著。」（首頁沒有分數，戊一 2）。分數那句留到第一個有分數的關卡（第二關起）再出現一次。
- 第一關本身沒有掛共用的金幣小標籤，所以金幣說明不在第一關出現（和改前一樣）。
- 側欄清單在「你走過的格子」時，每走一步列的是走之前那一格，所以剛交棒走第一步會看到「(0,0) (0,0)」。這是本來就有的顯示方式，這一輪沒有改，列在回報。
