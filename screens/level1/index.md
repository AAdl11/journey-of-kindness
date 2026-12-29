# level1 走查（候選版 64e1afc）

中文和英文寬 390 截圖，每個畫面一張整頁截圖。西文 390 和三種語言 412 只自動量測，量到問題才截圖。

| # | 畫面 | 怎麼走到的 | 中文 | 英文 |
|---|---|---|---|---|
| 01 | 示範第一幕開場：AI 字幕「🎬 1/3」，下方有「進入你的回合」 | 第一次進第一關，自動開演 | ![](../level1/zh-01-demo-act1.png) | ![](../level1/en-01-demo-act1.png) |
| 02 | 示範第一幕：AI 在想（思考之光逐格展開，g/h/f 跟著變） | 等 AI 搜尋動畫跑幾格 | ![](../level1/zh-02-demo-thinking.png) | ![](../level1/en-02-demo-thinking.png) |
| 03 | 示範第二幕：AI 走直達路經過阿嬤家不停，阿嬤家暗下來 | 自動演到靠近阿嬤家 | ![](../level1/zh-03-demo-cold.png) | ![](../level1/en-03-demo-cold.png) |
| 04 | 示範：AI 抵達終點（🤖 12/12） | 自動演到終點 | ![](../level1/zh-04-demo-arrive.png) | ![](../level1/en-04-demo-arrive.png) |
| 05 | 示範第三幕：交棒給玩家，阿嬤家閃紅 | AI 抵達 2 秒後自動交棒 | ![](../level1/zh-05-demo-handoff.png) | ![](../level1/en-05-demo-handoff.png) |
| 06 | 示範第三幕：走到阿嬤家，揭曉「你發現了 AI 看不見的事」和阿嬤照片 | 照著經過阿嬤家的最短路一格一格點綠色格 | ![](../level1/zh-06-demo-reveal.png) | ![](../level1/en-06-demo-reveal.png) |
| 07 | 示範第三幕結算：同樣步數，AI 0 條命、你救了 1 條命，泡茶照和「進入道場」 | 送到終點後自動出現 | ![](../level1/zh-07-demo-faceslap.png) | ![](../level1/en-07-demo-faceslap.png) |
| 08 | 道場選單：四張卡，只有「破」開著，金幣 0/4 | 按「進入道場」 | ![](../level1/zh-08-menu.png) | ![](../level1/en-08-menu.png) |
| 09 | 道場選單：按鎖住的卡，出現要先過哪一關的提示 | 按第四張（還沒解鎖）卡 | ![](../level1/zh-09-menu-locked.png) | ![](../level1/en-09-menu-locked.png) |
| 10 | 「破」第一次進入：AI 示範放一個路障（閃黃格） | 按「破」卡，等示範 | ![](../level1/zh-10-break-demo.png) | ![](../level1/en-10-break-demo.png) |
| 11 | 「破」換你：目標要讓路線變長 N 步，最多 3 個路障 | 示範約 7.6 秒後交棒 | ![](../level1/zh-11-break-your-turn.png) | ![](../level1/en-11-break-your-turn.png) |
| 12 | 「破」把起點堵死：沒有路的提示，不給金幣 | 在起點右邊和下面各放一個路障 | ![](../level1/zh-12-break-nopath.png) | ![](../level1/en-12-break-nopath.png) |
| 13 | 「破」過關：+1 金幣，「下一關：預測」、再玩一次、回道場選單 | 移除那兩個，改放三個能讓路線變長的路障 | ![](../level1/zh-13-break-pass.png) | ![](../level1/en-13-break-pass.png) |
| 14 | 「預測」第一次進入：AI 示範下一格會展開哪一格 | 按「下一關：預測」，等示範 | ![](../level1/zh-14-predict-demo.png) | ![](../level1/en-14-predict-demo.png) |
| 15 | 「預測」換你：點 f 最小的那一格，10 題答對 7 題過關 | 示範結束後 | ![](../level1/zh-15-predict-your-turn.png) | ![](../level1/en-15-predict-your-turn.png) |
| 16 | 「預測」答錯一題：顯示正確的 f，閃出正確格子 | 故意點終點格（不在候選裡） | ![](../level1/zh-16-predict-wrong.png) | ![](../level1/en-16-predict-wrong.png) |
| 17 | 「預測」答對一題：格子變綠，計數 +1 | 點 f 最小的候選格（同分時故意選另一格） | ![](../level1/zh-17-predict-correct.png) | ![](../level1/en-17-predict-correct.png) |
| 18 | 「預測」過關（9/10）：+1 金幣，「下一關：比賽」 | 剩下九題都答 f 最小的格子 | ![](../level1/zh-18-predict-pass.png) | ![](../level1/en-18-predict-pass.png) |
| 19 | 「比賽」第一次進入：AI 先演一次自己的路（金色路線） | 按「下一關：比賽」 | ![](../level1/zh-19-race-demo.png) | ![](../level1/en-19-race-demo.png) |
| 20 | 「比賽」換你：經過阿嬤家再送到終點，步數不超過 A* | 示範結束後 | ![](../level1/zh-20-race-your-turn.png) | ![](../level1/en-20-race-your-turn.png) |
| 21 | 「比賽」按「看 AI 怎麼想」：AI 的路線再演一次（不動玩家位置） | 按側欄「看 AI 怎麼想」 | ![](../level1/zh-21-race-hint.png) | ![](../level1/en-21-race-hint.png) |
| 22 | 「比賽」過關：成績卡、+1 金幣、靜心之門鈕、加碼「調」 | 照經過阿嬤家的最短路點到終點 | ![](../level1/zh-22-race-result.png) | ![](../level1/en-22-race-result.png) |
| 23 | 靜心之門開啟：呼吸環開始（深呼吸…）、靜思語卡、前往第二關、回道場、回首頁 | 比賽成績卡按「靜心之門」 | ![](../level1/zh-23-portico-open.png) | ![](../level1/en-23-portico-open.png) |
| 24 | 靜心之門三次呼吸結束：呼吸環變成 🙏 | 等三次呼吸（約 25 秒） | ![](../level1/zh-24-portico-closed.png) | ![](../level1/en-24-portico-closed.png) |
| 25 | 回到道場選單：金幣 3/4，出現「前往第二關」 | 靜心之門按「回道場」 | ![](../level1/zh-25-menu-after-race.png) | ![](../level1/en-25-menu-after-race.png) |
| 26 | 「調」第一次進入：AI 示範 w=0 和 w=1 的差別（滑桿先鎖住） | 按「調」卡，等示範 | ![](../level1/zh-26-tune-demo.png) | ![](../level1/en-26-tune-demo.png) |
| 27 | 「調」換你：選 w，按執行（看不到 E、C） | 示範結束後 | ![](../level1/zh-27-tune-your-turn.png) | ![](../level1/en-27-tune-your-turn.png) |
| 28 | 「調」選錯 w：說明哪裡不夠，「下一張地圖」，和「直接前往第二關」 | 把滑桿設成會失敗的 w（程式設值），按「執行」 | ![](../level1/zh-28-tune-wrong.png) | ![](../level1/en-28-tune-wrong.png) |
| 29 | 「調」第一張地圖過了：再一張 | 按「下一張地圖」，設對的 w，按「執行」 | ![](../level1/zh-29-tune-round1.png) | ![](../level1/en-29-tune-round1.png) |
| 30 | 「調」過關：+1 金幣，四關全過，「前往第二關 →」 | 第二張地圖也設對的 w | ![](../level1/zh-30-tune-pass.png) | ![](../level1/en-30-tune-pass.png) |
| 31 | 道場選單：金幣 4/4、大師徽章 | 按「回道場選單」 | ![](../level1/zh-31-menu-master.png) | ![](../level1/en-31-menu-master.png) |
| 32 | 過完第一關回首頁：L1 卡顯示「已完成」，金幣 4 | 選單按「前往第二關」進靜心之門，再按「回首頁」 | ![](../level1/zh-32-home-after-l1.png) | ![](../level1/en-32-home-after-l1.png) |

## 量到的問題

### zh 390

- 01 示範第一幕開場：AI 字幕「🎬 1/3」，下方有「進入你的回合」
  - 按鈕矮於 44px：button#lang-en.lang-btn h=24 "EN"；button#lang-zh.lang-btn.active h=24 "中文"；button#lang-es.lang-btn h=24 "ES"；button h=35 "🏠"；button.btn.btn-secondary h=35 "← 選單"；div.astar-cell.search-current h=43 "🤖"
- 02 示範第一幕：AI 在想（思考之光逐格展開，g/h/f 跟著變）
  - 按鈕矮於 44px：button#lang-en.lang-btn h=24 "EN"；button#lang-zh.lang-btn.active h=24 "中文"；button#lang-es.lang-btn h=24 "ES"；button h=35 "🏠"；button.btn.btn-secondary h=35 "← 選單"；div.astar-cell.search-closed h=43 "🚚"
- 03 示範第二幕：AI 走直達路經過阿嬤家不停，阿嬤家暗下來
  - 按鈕矮於 44px：button#lang-en.lang-btn h=24 "EN"；button#lang-zh.lang-btn.active h=24 "中文"；button#lang-es.lang-btn h=24 "ES"；button h=35 "🏠"；button.btn.btn-secondary h=35 "← 選單"；div.astar-cell.ai-path h=43 "0, 0"
- 04 示範：AI 抵達終點（🤖 12/12）
  - 按鈕矮於 44px：button#lang-en.lang-btn h=24 "EN"；button#lang-zh.lang-btn.active h=24 "中文"；button#lang-es.lang-btn h=24 "ES"；button h=35 "🏠"；button.btn.btn-secondary h=35 "← 選單"；div.astar-cell.ai-path h=43 "0, 0"
- 05 示範第三幕：交棒給玩家，阿嬤家閃紅
  - 按鈕矮於 44px：button#lang-en.lang-btn h=24 "EN"；button#lang-zh.lang-btn.active h=24 "中文"；button#lang-es.lang-btn h=24 "ES"；button h=35 "🏠"；button.btn.btn-secondary h=35 "← 選單"；div.astar-cell.player h=43 "🚚"
- 06 示範第三幕：走到阿嬤家，揭曉「你發現了 AI 看不見的事」和阿嬤照片
  - 按鈕矮於 44px：button#lang-en.lang-btn h=24 "EN"；button#lang-zh.lang-btn.active h=24 "中文"；button#lang-es.lang-btn h=24 "ES"；button h=35 "🏠"；button.btn.btn-secondary h=35 "← 選單"；div.astar-cell.visited h=43 "·"
- 07 示範第三幕結算：同樣步數，AI 0 條命、你救了 1 條命，泡茶照和「進入道場」
  - 按鈕矮於 44px：button#lang-en.lang-btn h=24 "EN"；button#lang-zh.lang-btn.active h=24 "中文"；button#lang-es.lang-btn h=24 "ES"；button h=35 "🏠"；button.btn.btn-secondary h=35 "← 選單"；div.astar-cell.visited h=43 "·"
- 08 道場選單：四張卡，只有「破」開著，金幣 0/4
  - 文字疊在一起："每個考驗首次通過給一枚金幣，用來解鎖下一張卡。"(span) × "過了「競速」就能進靜心之門、前往第二關。「調參」是加分挑戰，可跳過。"(span)
  - 按鈕矮於 44px：button#lang-en.lang-btn h=24 "EN"；button#lang-zh.lang-btn.active h=24 "中文"；button#lang-es.lang-btn h=24 "ES"；button h=35 "🏠"
- 09 道場選單：按鎖住的卡，出現要先過哪一關的提示
  - 文字疊在一起："每個考驗首次通過給一枚金幣，用來解鎖下一張卡。"(span) × "過了「競速」就能進靜心之門、前往第二關。「調參」是加分挑戰，可跳過。"(span)
  - 按鈕矮於 44px：button#lang-en.lang-btn h=24 "EN"；button#lang-zh.lang-btn.active h=24 "中文"；button#lang-es.lang-btn h=24 "ES"；button h=35 "🏠"
- 10 「破」第一次進入：AI 示範放一個路障（閃黃格）
  - 文字疊在一起：""(span) × "▶ 示範給我看"(span)；""(span) × "← 道場選單"(span)
  - 按鈕矮於 44px：button#lang-en.lang-btn h=24 "EN"；button#lang-zh.lang-btn.active h=24 "中文"；button#lang-es.lang-btn h=24 "ES"；button h=35 "🏠"；div.jok-astar-cell.astar-closed h=39 "🚚"；div.jok-astar-cell.astar-closed h=39 "1, 0"
- 11 「破」換你：目標要讓路線變長 N 步，最多 3 個路障
  - 文字疊在一起：""(span) × "▶ 示範給我看"(span)；""(span) × "← 道場選單"(span)
  - 按鈕矮於 44px：button#lang-en.lang-btn h=24 "EN"；button#lang-zh.lang-btn.active h=24 "中文"；button#lang-es.lang-btn h=24 "ES"；button h=35 "🏠"；div.jok-astar-cell.astar-closed h=39 "🚚"；div.jok-astar-cell.astar-closed h=39 "1, 0"
- 12 「破」把起點堵死：沒有路的提示，不給金幣
  - 文字疊在一起：""(span) × "▶ 示範給我看"(span)
  - 按鈕矮於 44px：button#lang-en.lang-btn h=24 "EN"；button#lang-zh.lang-btn.active h=24 "中文"；button#lang-es.lang-btn h=24 "ES"；button h=35 "🏠"；div.jok-astar-cell.astar-closed h=39 "🚚"；div.jok-astar-cell.dojo-player-wall h=39 "■"
- 13 「破」過關：+1 金幣，「下一關：預測」、再玩一次、回道場選單
  - 文字疊在一起：""(span) × "▶ 示範給我看"(span)
  - 按鈕矮於 44px：button#lang-en.lang-btn h=24 "EN"；button#lang-zh.lang-btn.active h=24 "中文"；button#lang-es.lang-btn h=24 "ES"；button h=35 "🏠"；div.jok-astar-cell.astar-closed h=39 "🚚"；div.jok-astar-cell.astar-closed h=39 "1, 0"
- 14 「預測」第一次進入：AI 示範下一格會展開哪一格
  - 文字疊在一起：""(span) × "▶ 示範給我看"(span)；""(span) × "← 道場選單"(span)
  - 按鈕矮於 44px：button#lang-en.lang-btn h=24 "EN"；button#lang-zh.lang-btn.active h=24 "中文"；button#lang-es.lang-btn h=24 "ES"；button h=35 "🏠"；div.jok-astar-cell.astar-closed h=39 "🚚"；div.jok-astar-cell.astar-open h=39 "12"
- 15 「預測」換你：點 f 最小的那一格，10 題答對 7 題過關
  - 文字疊在一起：""(span) × "▶ 示範給我看"(span)
  - 按鈕矮於 44px：button#lang-en.lang-btn h=24 "EN"；button#lang-zh.lang-btn.active h=24 "中文"；button#lang-es.lang-btn h=24 "ES"；button h=35 "🏠"；div.jok-astar-cell.astar-closed h=39 "🚚"；div.jok-astar-cell.astar-open h=39 "12"
- 16 「預測」答錯一題：顯示正確的 f，閃出正確格子
  - 文字疊在一起：""(span) × "▶ 示範給我看"(span)
  - 按鈕矮於 44px：button#lang-en.lang-btn h=24 "EN"；button#lang-zh.lang-btn.active h=24 "中文"；button#lang-es.lang-btn h=24 "ES"；button h=35 "🏠"；div.jok-astar-cell.astar-closed h=39 "🚚"；div.jok-astar-cell.astar-open h=39 "12"
- 17 「預測」答對一題：格子變綠，計數 +1
  - 文字疊在一起：""(span) × "▶ 示範給我看"(span)
  - 按鈕矮於 44px：button#lang-en.lang-btn h=24 "EN"；button#lang-zh.lang-btn.active h=24 "中文"；button#lang-es.lang-btn h=24 "ES"；button h=35 "🏠"；div.jok-astar-cell.astar-closed h=39 "🚚"；div.jok-astar-cell.astar-closed h=39 "1, 0"
- 18 「預測」過關（9/10）：+1 金幣，「下一關：比賽」
  - 文字疊在一起："金幣現在：2 枚。"(span) × "← 道場選單"(span)；"「競速」已解鎖。"(span) × "第一關金幣：2／4"(span)；""(span) × "▶ 示範給我看"(span)
  - 按鈕矮於 44px：button#lang-en.lang-btn h=24 "EN"；button#lang-zh.lang-btn.active h=24 "中文"；button#lang-es.lang-btn h=24 "ES"；button h=35 "🏠"；div.jok-astar-cell.astar-closed h=39 "🚚"；div.jok-astar-cell.astar-closed h=39 "1, 0"
- 19 「比賽」第一次進入：AI 先演一次自己的路（金色路線）
  - 文字疊在一起："Russell & Norvig Ch. 3.5.2"(p.text-xs.text-yellow-400) × "← 道場選單"(span)
  - 按鈕矮於 44px：button#lang-en.lang-btn h=24 "EN"；button#lang-zh.lang-btn.active h=24 "中文"；button#lang-es.lang-btn h=24 "ES"；button h=35 "🏠"；button.btn.btn-secondary h=35 "← 選單"；div.astar-cell.search-closed h=43 "🚚"
- 20 「比賽」換你：經過阿嬤家再送到終點，步數不超過 A*
  - 按鈕矮於 44px：button#lang-en.lang-btn h=24 "EN"；button#lang-zh.lang-btn.active h=24 "中文"；button#lang-es.lang-btn h=24 "ES"；button h=35 "🏠"；button.btn.btn-secondary h=35 "← 選單"；div.astar-cell.player h=43 "🚚"
- 21 「比賽」按「看 AI 怎麼想」：AI 的路線再演一次（不動玩家位置）
  - 按鈕矮於 44px：button#lang-en.lang-btn h=24 "EN"；button#lang-zh.lang-btn.active h=24 "中文"；button#lang-es.lang-btn h=24 "ES"；button h=35 "🏠"；button.btn.btn-secondary h=35 "← 選單"；div.astar-cell.search-closed h=43 "🚚"
- 22 「比賽」過關：成績卡、+1 金幣、靜心之門鈕、加碼「調」
  - 文字疊在一起："競速考驗通過。+1 金幣"(span) × "「調參」已解鎖。"(span)；"金幣現在：3 枚。"(span) × "「調參」已解鎖。"(span)
  - 按鈕矮於 44px：button#lang-en.lang-btn h=24 "EN"；button#lang-zh.lang-btn.active h=24 "中文"；button#lang-es.lang-btn h=24 "ES"；button h=35 "🏠"；button.btn.btn-secondary h=35 "← 選單"；div.astar-cell.visited h=43 "·"
- 23 靜心之門開啟：呼吸環開始（深呼吸…）、靜思語卡、前往第二關、回道場、回首頁
  - 按鈕矮於 44px：button#lang-en.lang-btn h=24 "EN"；button#lang-zh.lang-btn.active h=24 "中文"；button#lang-es.lang-btn h=24 "ES"；button h=35 "🏠"；button#continue-btn.btn.btn-primary h=43 "前往第二關 →"；button.btn.btn-secondary h=43 "回道場"
  - 沒翻譯候選：英文「To willingly undergo hardships for the sake of oth」 p.text-sm.text-white/90
- 24 靜心之門三次呼吸結束：呼吸環變成 🙏
  - 按鈕矮於 44px：button#lang-en.lang-btn h=24 "EN"；button#lang-zh.lang-btn.active h=24 "中文"；button#lang-es.lang-btn h=24 "ES"；button h=35 "🏠"；button#continue-btn.btn.btn-primary h=43 "前往第二關 →"；button.btn.btn-secondary h=43 "回道場"
  - 沒翻譯候選：英文「To willingly undergo hardships for the sake of oth」 p.text-sm.text-white/90
- 25 回到道場選單：金幣 3/4，出現「前往第二關」
  - 文字疊在一起："每個考驗首次通過給一枚金幣，用來解鎖下一張卡。"(span) × "過了「競速」就能進靜心之門、前往第二關。「調參」是加分挑戰，可跳過。"(span)
  - 按鈕矮於 44px：button#lang-en.lang-btn h=24 "EN"；button#lang-zh.lang-btn.active h=24 "中文"；button#lang-es.lang-btn h=24 "ES"；button h=35 "🏠"
- 26 「調」第一次進入：AI 示範 w=0 和 w=1 的差別（滑桿先鎖住）
  - 按鈕矮於 44px：button#lang-en.lang-btn h=24 "EN"；button#lang-zh.lang-btn.active h=24 "中文"；button#lang-es.lang-btn h=24 "ES"；button h=35 "🏠"
- 27 「調」換你：選 w，按執行（看不到 E、C）
  - 按鈕矮於 44px：button#lang-en.lang-btn h=24 "EN"；button#lang-zh.lang-btn.active h=24 "中文"；button#lang-es.lang-btn h=24 "ES"；button h=35 "🏠"
- 28 「調」選錯 w：說明哪裡不夠，「下一張地圖」，和「直接前往第二關」
  - 按鈕矮於 44px：button#lang-en.lang-btn h=24 "EN"；button#lang-zh.lang-btn.active h=24 "中文"；button#lang-es.lang-btn h=24 "ES"；button h=35 "🏠"
- 29 「調」第一張地圖過了：再一張
  - 按鈕矮於 44px：button#lang-en.lang-btn h=24 "EN"；button#lang-zh.lang-btn.active h=24 "中文"；button#lang-es.lang-btn h=24 "ES"；button h=35 "🏠"
- 30 「調」過關：+1 金幣，四關全過，「前往第二關 →」
  - 按鈕矮於 44px：button#lang-en.lang-btn h=24 "EN"；button#lang-zh.lang-btn.active h=24 "中文"；button#lang-es.lang-btn h=24 "ES"；button h=35 "🏠"
- 31 道場選單：金幣 4/4、大師徽章
  - 文字疊在一起："每個考驗首次通過給一枚金幣，用來解鎖下一張卡。"(span) × "過了「競速」就能進靜心之門、前往第二關。「調參」是加分挑戰，可跳過。"(span)
  - 按鈕矮於 44px：button#lang-en.lang-btn h=24 "EN"；button#lang-zh.lang-btn.active h=24 "中文"；button#lang-es.lang-btn h=24 "ES"；button h=35 "🏠"
- 載入失敗：
  - /level1/welcome_mp3.mp3 net::ERR_ABORTED
  - /level1/meditation.mp3 net::ERR_ABORTED

### en 390

- 01 示範第一幕開場：AI 字幕「🎬 1/3」，下方有「進入你的回合」
  - 按鈕矮於 44px：button#lang-en.lang-btn.active h=24 "EN"；button#lang-zh.lang-btn h=24 "中文"；button#lang-es.lang-btn h=24 "ES"；button h=35 "🏠"；button.btn.btn-secondary h=35 "← Menu"；div.astar-cell.search-current h=43 "🤖"
- 02 示範第一幕：AI 在想（思考之光逐格展開，g/h/f 跟著變）
  - 按鈕矮於 44px：button#lang-en.lang-btn.active h=24 "EN"；button#lang-zh.lang-btn h=24 "中文"；button#lang-es.lang-btn h=24 "ES"；button h=35 "🏠"；button.btn.btn-secondary h=35 "← Menu"；div.astar-cell.search-closed h=43 "🚚"
- 03 示範第二幕：AI 走直達路經過阿嬤家不停，阿嬤家暗下來
  - 按鈕矮於 44px：button#lang-en.lang-btn.active h=24 "EN"；button#lang-zh.lang-btn h=24 "中文"；button#lang-es.lang-btn h=24 "ES"；button h=35 "🏠"；button.btn.btn-secondary h=35 "← Menu"；div.astar-cell.ai-path h=43 "0, 0"
- 04 示範：AI 抵達終點（🤖 12/12）
  - 按鈕矮於 44px：button#lang-en.lang-btn.active h=24 "EN"；button#lang-zh.lang-btn h=24 "中文"；button#lang-es.lang-btn h=24 "ES"；button h=35 "🏠"；button.btn.btn-secondary h=35 "← Menu"；div.astar-cell.ai-path h=43 "0, 0"
- 05 示範第三幕：交棒給玩家，阿嬤家閃紅
  - 按鈕矮於 44px：button#lang-en.lang-btn.active h=24 "EN"；button#lang-zh.lang-btn h=24 "中文"；button#lang-es.lang-btn h=24 "ES"；button h=35 "🏠"；button.btn.btn-secondary h=35 "← Menu"；div.astar-cell.player h=43 "🚚"
- 06 示範第三幕：走到阿嬤家，揭曉「你發現了 AI 看不見的事」和阿嬤照片
  - 按鈕矮於 44px：button#lang-en.lang-btn.active h=24 "EN"；button#lang-zh.lang-btn h=24 "中文"；button#lang-es.lang-btn h=24 "ES"；button h=35 "🏠"；button.btn.btn-secondary h=35 "← Menu"；div.astar-cell.visited h=43 "·"
- 07 示範第三幕結算：同樣步數，AI 0 條命、你救了 1 條命，泡茶照和「進入道場」
  - 按鈕矮於 44px：button#lang-en.lang-btn.active h=24 "EN"；button#lang-zh.lang-btn h=24 "中文"；button#lang-es.lang-btn h=24 "ES"；button h=35 "🏠"；button.btn.btn-secondary h=35 "← Menu"；div.astar-cell.visited h=43 "·"
- 08 道場選單：四張卡，只有「破」開著，金幣 0/4
  - 文字疊在一起："Each trial awards one coin, once. Coins "(span) × "Pass Race to reach the Ataraxy Portico a"(span)；"Advanced"(span) × "Opens at 1 coin"(span)；"Advanced"(span) × "Opens at 2 coins"(span)；"Master"(span) × "Opens at 3 coins"(span)
  - 按鈕矮於 44px：button#lang-en.lang-btn.active h=24 "EN"；button#lang-zh.lang-btn h=24 "中文"；button#lang-es.lang-btn h=24 "ES"；button h=35 "🏠"
- 09 道場選單：按鎖住的卡，出現要先過哪一關的提示
  - 文字疊在一起："Each trial awards one coin, once. Coins "(span) × "Pass Race to reach the Ataraxy Portico a"(span)；"Advanced"(span) × "Opens at 1 coin"(span)；"Advanced"(span) × "Opens at 2 coins"(span)；"Master"(span) × "Opens at 3 coins"(span)
  - 按鈕矮於 44px：button#lang-en.lang-btn.active h=24 "EN"；button#lang-zh.lang-btn h=24 "中文"；button#lang-es.lang-btn h=24 "ES"；button h=35 "🏠"
- 10 「破」第一次進入：AI 示範放一個路障（閃黃格）
  - 文字疊在一起："Why does this happen?"(span) × "← Dojo menu"(span)；""(span) × "▶ Show me how"(span)
  - 按鈕矮於 44px：button#lang-en.lang-btn.active h=24 "EN"；button#lang-zh.lang-btn h=24 "中文"；button#lang-es.lang-btn h=24 "ES"；button h=35 "🏠"；div.jok-astar-cell.astar-closed h=39 "🚚"；div.jok-astar-cell.astar-closed h=39 "1, 0"
- 11 「破」換你：目標要讓路線變長 N 步，最多 3 個路障
  - 文字疊在一起："Why does this happen?"(span) × "← Dojo menu"(span)；""(span) × "▶ Show me how"(span)
  - 按鈕矮於 44px：button#lang-en.lang-btn.active h=24 "EN"；button#lang-zh.lang-btn h=24 "中文"；button#lang-es.lang-btn h=24 "ES"；button h=35 "🏠"；div.jok-astar-cell.astar-closed h=39 "🚚"；div.jok-astar-cell.astar-closed h=39 "1, 0"
- 12 「破」把起點堵死：沒有路的提示，不給金幣
  - 文字疊在一起：""(span) × "▶ Show me how"(span)
  - 按鈕矮於 44px：button#lang-en.lang-btn.active h=24 "EN"；button#lang-zh.lang-btn h=24 "中文"；button#lang-es.lang-btn h=24 "ES"；button h=35 "🏠"；div.jok-astar-cell.astar-closed h=39 "🚚"；div.jok-astar-cell.dojo-player-wall h=39 "■"
- 13 「破」過關：+1 金幣，「下一關：預測」、再玩一次、回道場選單
  - 文字疊在一起：""(span) × "▶ Show me how"(span)
  - 按鈕矮於 44px：button#lang-en.lang-btn.active h=24 "EN"；button#lang-zh.lang-btn h=24 "中文"；button#lang-es.lang-btn h=24 "ES"；button h=35 "🏠"；div.jok-astar-cell.astar-closed h=39 "🚚"；div.jok-astar-cell.astar-closed h=39 "1, 0"
- 14 「預測」第一次進入：AI 示範下一格會展開哪一格
  - 文字疊在一起：""(span) × "▶ Show me how"(span)；""(span) × "← Dojo menu"(span)
  - 按鈕矮於 44px：button#lang-en.lang-btn.active h=24 "EN"；button#lang-zh.lang-btn h=24 "中文"；button#lang-es.lang-btn h=24 "ES"；button h=35 "🏠"；div.jok-astar-cell.astar-closed h=39 "🚚"；div.jok-astar-cell.astar-open h=39 "12"
- 15 「預測」換你：點 f 最小的那一格，10 題答對 7 題過關
  - 文字疊在一起：""(span) × "▶ Show me how"(span)
  - 按鈕矮於 44px：button#lang-en.lang-btn.active h=24 "EN"；button#lang-zh.lang-btn h=24 "中文"；button#lang-es.lang-btn h=24 "ES"；button h=35 "🏠"；div.jok-astar-cell.astar-closed h=39 "🚚"；div.jok-astar-cell.astar-open h=39 "12"
- 16 「預測」答錯一題：顯示正確的 f，閃出正確格子
  - 文字疊在一起：""(span) × "▶ Show me how"(span)
  - 按鈕矮於 44px：button#lang-en.lang-btn.active h=24 "EN"；button#lang-zh.lang-btn h=24 "中文"；button#lang-es.lang-btn h=24 "ES"；button h=35 "🏠"；div.jok-astar-cell.astar-closed h=39 "🚚"；div.jok-astar-cell.astar-open h=39 "12"
- 17 「預測」答對一題：格子變綠，計數 +1
  - 文字疊在一起：""(span) × "▶ Show me how"(span)
  - 按鈕矮於 44px：button#lang-en.lang-btn.active h=24 "EN"；button#lang-zh.lang-btn h=24 "中文"；button#lang-es.lang-btn h=24 "ES"；button h=35 "🏠"；div.jok-astar-cell.astar-closed h=39 "🚚"；div.jok-astar-cell.astar-closed h=39 "1, 0"
- 18 「預測」過關（9/10）：+1 金幣，「下一關：比賽」
  - 文字疊在一起：""(span) × "▶ Show me how"(span)
  - 按鈕矮於 44px：button#lang-en.lang-btn.active h=24 "EN"；button#lang-zh.lang-btn h=24 "中文"；button#lang-es.lang-btn h=24 "ES"；button h=35 "🏠"；div.jok-astar-cell.astar-closed h=39 "🚚"；div.jok-astar-cell.astar-closed h=39 "1, 0"
- 19 「比賽」第一次進入：AI 先演一次自己的路（金色路線）
  - 文字疊在一起："Russell & Norvig Ch. 3.5.2"(p.text-xs.text-yellow-400) × "← Dojo menu"(span)
  - 按鈕矮於 44px：button#lang-en.lang-btn.active h=24 "EN"；button#lang-zh.lang-btn h=24 "中文"；button#lang-es.lang-btn h=24 "ES"；button h=35 "🏠"；button.btn.btn-secondary h=35 "← Menu"；div.astar-cell.search-closed h=43 "🚚"
- 20 「比賽」換你：經過阿嬤家再送到終點，步數不超過 A*
  - 文字疊在一起："Russell & Norvig Ch. 3.5.2"(p.text-xs.text-yellow-400) × "← Dojo menu"(span)
  - 按鈕矮於 44px：button#lang-en.lang-btn.active h=24 "EN"；button#lang-zh.lang-btn h=24 "中文"；button#lang-es.lang-btn h=24 "ES"；button h=35 "🏠"；button.btn.btn-secondary h=35 "← Menu"；div.astar-cell.player h=43 "🚚"
- 21 「比賽」按「看 AI 怎麼想」：AI 的路線再演一次（不動玩家位置）
  - 文字疊在一起："Russell & Norvig Ch. 3.5.2"(p.text-xs.text-yellow-400) × "← Dojo menu"(span)
  - 按鈕矮於 44px：button#lang-en.lang-btn.active h=24 "EN"；button#lang-zh.lang-btn h=24 "中文"；button#lang-es.lang-btn h=24 "ES"；button h=35 "🏠"；button.btn.btn-secondary h=35 "← Menu"；div.astar-cell.search-closed h=43 "🚚"
- 22 「比賽」過關：成績卡、+1 金幣、靜心之門鈕、加碼「調」
  - 文字疊在一起："Race trial passed. +1 coin"(span) × "Tune it is now unlocked."(span)；"Coins now: 3."(span) × "Tune it is now unlocked."(span)
  - 按鈕矮於 44px：button#lang-en.lang-btn.active h=24 "EN"；button#lang-zh.lang-btn h=24 "中文"；button#lang-es.lang-btn h=24 "ES"；button h=35 "🏠"；button.btn.btn-secondary h=35 "← Menu"；div.astar-cell.visited h=43 "·"
- 23 靜心之門開啟：呼吸環開始（深呼吸…）、靜思語卡、前往第二關、回道場、回首頁
  - 按鈕矮於 44px：button#lang-en.lang-btn.active h=24 "EN"；button#lang-zh.lang-btn h=24 "中文"；button#lang-es.lang-btn h=24 "ES"；button h=35 "🏠"；button#continue-btn.btn.btn-primary h=43 "Go to Level 2 →"；button.btn.btn-secondary h=43 "Back to the Dojo"
  - 沒翻譯候選：中文「不辭勞苦的付出，便是『慈悲』」 p.text-sm.text-white/90
- 24 靜心之門三次呼吸結束：呼吸環變成 🙏
  - 按鈕矮於 44px：button#lang-en.lang-btn.active h=24 "EN"；button#lang-zh.lang-btn h=24 "中文"；button#lang-es.lang-btn h=24 "ES"；button h=35 "🏠"；button#continue-btn.btn.btn-primary h=43 "Go to Level 2 →"；button.btn.btn-secondary h=43 "Back to the Dojo"
  - 沒翻譯候選：中文「不辭勞苦的付出，便是『慈悲』」 p.text-sm.text-white/90
- 25 回到道場選單：金幣 3/4，出現「前往第二關」
  - 文字疊在一起："Each trial awards one coin, once. Coins "(span) × "Pass Race to reach the Ataraxy Portico a"(span)；"Advanced"(span) × "Opens at 1 coin"(span)；"Advanced"(span) × "Opens at 2 coins"(span)；"Master"(span) × "Opens at 3 coins"(span)
  - 按鈕矮於 44px：button#lang-en.lang-btn.active h=24 "EN"；button#lang-zh.lang-btn h=24 "中文"；button#lang-es.lang-btn h=24 "ES"；button h=35 "🏠"
- 26 「調」第一次進入：AI 示範 w=0 和 w=1 的差別（滑桿先鎖住）
  - 文字疊在一起："👉 You tune the weight w. After you pres"(span) × "← Dojo menu"(span)；"👉 You tune the weight w. After you pres"(span) × "Level 1 coins: 3/4"(span)
  - 按鈕矮於 44px：button#lang-en.lang-btn.active h=24 "EN"；button#lang-zh.lang-btn h=24 "中文"；button#lang-es.lang-btn h=24 "ES"；button h=35 "🏠"
- 27 「調」換你：選 w，按執行（看不到 E、C）
  - 文字疊在一起："👉 You tune the weight w. After you pres"(span) × "← Dojo menu"(span)；"👉 You tune the weight w. After you pres"(span) × "Level 1 coins: 3/4"(span)
  - 按鈕矮於 44px：button#lang-en.lang-btn.active h=24 "EN"；button#lang-zh.lang-btn h=24 "中文"；button#lang-es.lang-btn h=24 "ES"；button h=35 "🏠"
- 28 「調」選錯 w：說明哪裡不夠，「下一張地圖」，和「直接前往第二關」
  - 文字疊在一起："👉 You tune the weight w. After you pres"(span) × "← Dojo menu"(span)；"👉 You tune the weight w. After you pres"(span) × "Level 1 coins: 3/4"(span)
  - 按鈕矮於 44px：button#lang-en.lang-btn.active h=24 "EN"；button#lang-zh.lang-btn h=24 "中文"；button#lang-es.lang-btn h=24 "ES"；button h=35 "🏠"
- 29 「調」第一張地圖過了：再一張
  - 文字疊在一起："👉 You tune the weight w. After you pres"(span) × "← Dojo menu"(span)；"👉 You tune the weight w. After you pres"(span) × "Level 1 coins: 3/4"(span)
  - 按鈕矮於 44px：button#lang-en.lang-btn.active h=24 "EN"；button#lang-zh.lang-btn h=24 "中文"；button#lang-es.lang-btn h=24 "ES"；button h=35 "🏠"
- 30 「調」過關：+1 金幣，四關全過，「前往第二關 →」
  - 文字疊在一起："👉 You tune the weight w. After you pres"(span) × "← Dojo menu"(span)；"👉 You tune the weight w. After you pres"(span) × "Level 1 coins: 4/4"(span)
  - 按鈕矮於 44px：button#lang-en.lang-btn.active h=24 "EN"；button#lang-zh.lang-btn h=24 "中文"；button#lang-es.lang-btn h=24 "ES"；button h=35 "🏠"
- 31 道場選單：金幣 4/4、大師徽章
  - 文字疊在一起："Each trial awards one coin, once. Coins "(span) × "Pass Race to reach the Ataraxy Portico a"(span)；"Advanced"(span) × "Opens at 1 coin"(span)；"Advanced"(span) × "Opens at 2 coins"(span)；"Master"(span) × "Opens at 3 coins"(span)
  - 按鈕矮於 44px：button#lang-en.lang-btn.active h=24 "EN"；button#lang-zh.lang-btn h=24 "中文"；button#lang-es.lang-btn h=24 "ES"；button h=35 "🏠"
- 32 過完第一關回首頁：L1 卡顯示「已完成」，金幣 4
  - 沒翻譯候選：中文「繁中」 button
- 載入失敗：
  - /level1/welcome_mp3.mp3 net::ERR_ABORTED
  - /level1/meditation.mp3 net::ERR_ABORTED

### es 390

- 01 示範第一幕開場：AI 字幕「🎬 1/3」，下方有「進入你的回合」
  - 按鈕矮於 44px：button#lang-en.lang-btn h=24 "EN"；button#lang-zh.lang-btn h=24 "中文"；button#lang-es.lang-btn.active h=24 "ES"；button h=35 "🏠"；button.btn.btn-secondary h=35 "← Menú"；div.astar-cell.search-current h=43 "🤖"
  - 沒翻譯候選：英文？「🚚 Level 1: A* Search」 span.font-bold.text-sm
- 02 示範第一幕：AI 在想（思考之光逐格展開，g/h/f 跟著變）
  - 按鈕矮於 44px：button#lang-en.lang-btn h=24 "EN"；button#lang-zh.lang-btn h=24 "中文"；button#lang-es.lang-btn.active h=24 "ES"；button h=35 "🏠"；button.btn.btn-secondary h=35 "← Menú"；div.astar-cell.search-closed h=43 "🚚"
  - 沒翻譯候選：英文？「🚚 Level 1: A* Search」 span.font-bold.text-sm
- 03 示範第二幕：AI 走直達路經過阿嬤家不停，阿嬤家暗下來
  - 按鈕矮於 44px：button#lang-en.lang-btn h=24 "EN"；button#lang-zh.lang-btn h=24 "中文"；button#lang-es.lang-btn.active h=24 "ES"；button h=35 "🏠"；button.btn.btn-secondary h=35 "← Menú"；div.astar-cell.ai-path h=43 "0, 0"
  - 沒翻譯候選：英文？「🚚 Level 1: A* Search」 span.font-bold.text-sm
- 04 示範：AI 抵達終點（🤖 12/12）
  - 按鈕矮於 44px：button#lang-en.lang-btn h=24 "EN"；button#lang-zh.lang-btn h=24 "中文"；button#lang-es.lang-btn.active h=24 "ES"；button h=35 "🏠"；button.btn.btn-secondary h=35 "← Menú"；div.astar-cell.ai-path h=43 "0, 0"
  - 沒翻譯候選：英文？「🚚 Level 1: A* Search」 span.font-bold.text-sm
- 05 示範第三幕：交棒給玩家，阿嬤家閃紅
  - 按鈕矮於 44px：button#lang-en.lang-btn h=24 "EN"；button#lang-zh.lang-btn h=24 "中文"；button#lang-es.lang-btn.active h=24 "ES"；button h=35 "🏠"；button.btn.btn-secondary h=35 "← Menú"；div.astar-cell.player h=43 "🚚"
  - 沒翻譯候選：英文？「🚚 Level 1: A* Search」 span.font-bold.text-sm
- 06 示範第三幕：走到阿嬤家，揭曉「你發現了 AI 看不見的事」和阿嬤照片
  - 按鈕矮於 44px：button#lang-en.lang-btn h=24 "EN"；button#lang-zh.lang-btn h=24 "中文"；button#lang-es.lang-btn.active h=24 "ES"；button h=35 "🏠"；button.btn.btn-secondary h=35 "← Menú"；div.astar-cell.visited h=43 "·"
  - 沒翻譯候選：英文？「🚚 Level 1: A* Search」 span.font-bold.text-sm
- 07 示範第三幕結算：同樣步數，AI 0 條命、你救了 1 條命，泡茶照和「進入道場」
  - 按鈕矮於 44px：button#lang-en.lang-btn h=24 "EN"；button#lang-zh.lang-btn h=24 "中文"；button#lang-es.lang-btn.active h=24 "ES"；button h=35 "🏠"；button.btn.btn-secondary h=35 "← Menú"；div.astar-cell.visited h=43 "·"
  - 沒翻譯候選：英文？「🚚 Level 1: A* Search」 span.font-bold.text-sm
- 08 道場選單：四張卡，只有「破」開著，金幣 0/4（截圖 ../level1/es390-problem-08-menu.png）
  - 文字疊在一起："Cada prueba da una moneda solo la primer"(span) × "Supera Carrera para llegar al Portal de "(span)；"Avanzado"(span) × "Se abre con 1 moneda"(span)；"Avanzado"(span) × "Se abre con 2 monedas"(span)；"Maestro"(span) × "Se abre con 3 monedas"(span)
  - 按鈕矮於 44px：button#lang-en.lang-btn h=24 "EN"；button#lang-zh.lang-btn h=24 "中文"；button#lang-es.lang-btn.active h=24 "ES"；button h=35 "🏠"
- 09 道場選單：按鎖住的卡，出現要先過哪一關的提示（截圖 ../level1/es390-problem-09-menu-locked.png）
  - 文字疊在一起："Cada prueba da una moneda solo la primer"(span) × "Supera Carrera para llegar al Portal de "(span)；"Avanzado"(span) × "Se abre con 1 moneda"(span)；"Avanzado"(span) × "Se abre con 2 monedas"(span)；"Maestro"(span) × "Se abre con 3 monedas"(span)
  - 按鈕矮於 44px：button#lang-en.lang-btn h=24 "EN"；button#lang-zh.lang-btn h=24 "中文"；button#lang-es.lang-btn.active h=24 "ES"；button h=35 "🏠"
- 10 「破」第一次進入：AI 示範放一個路障（閃黃格）（截圖 ../level1/es390-problem-10-break-demo.png）
  - 文字疊在一起："■"(div.jok-astar-cell.astar-wall) × "Monedas del nivel 1: 0/4"(span)；"🏠"(div.jok-astar-cell.astar-closed) × "Monedas del nivel 1: 0/4"(span)；""(span) × "▶ Muéstrame cómo"(span)
  - 按鈕矮於 44px：button#lang-en.lang-btn h=24 "EN"；button#lang-zh.lang-btn h=24 "中文"；button#lang-es.lang-btn.active h=24 "ES"；button h=35 "🏠"；div.jok-astar-cell.astar-closed h=39 "🚚"；div.jok-astar-cell.astar-closed h=39 "1, 0"
- 11 「破」換你：目標要讓路線變長 N 步，最多 3 個路障（截圖 ../level1/es390-problem-11-break-your-turn.png）
  - 文字疊在一起："■"(div.jok-astar-cell.astar-wall) × "Monedas del nivel 1: 0/4"(span)；"🏠"(div.jok-astar-cell.astar-closed) × "Monedas del nivel 1: 0/4"(span)；""(span) × "▶ Muéstrame cómo"(span)
  - 按鈕矮於 44px：button#lang-en.lang-btn h=24 "EN"；button#lang-zh.lang-btn h=24 "中文"；button#lang-es.lang-btn.active h=24 "ES"；button h=35 "🏠"；div.jok-astar-cell.astar-closed h=39 "🚚"；div.jok-astar-cell.astar-closed h=39 "1, 0"
- 12 「破」把起點堵死：沒有路的提示，不給金幣（截圖 ../level1/es390-problem-12-break-nopath.png）
  - 文字疊在一起：""(span) × "▶ Muéstrame cómo"(span)
  - 按鈕矮於 44px：button#lang-en.lang-btn h=24 "EN"；button#lang-zh.lang-btn h=24 "中文"；button#lang-es.lang-btn.active h=24 "ES"；button h=35 "🏠"；div.jok-astar-cell.astar-closed h=39 "🚚"；div.jok-astar-cell.dojo-player-wall h=39 "■"
- 13 「破」過關：+1 金幣，「下一關：預測」、再玩一次、回道場選單（截圖 ../level1/es390-problem-13-break-pass.png）
  - 文字疊在一起："■"(div.jok-astar-cell.astar-wall) × "Monedas del nivel 1: 1/4"(span)；"🏠"(div.jok-astar-cell.astar-closed) × "Monedas del nivel 1: 1/4"(span)；"Monedas ahora: 1."(span) × "Predecir ya está desbloqueado."(span)；""(span) × "▶ Muéstrame cómo"(span)
  - 按鈕矮於 44px：button#lang-en.lang-btn h=24 "EN"；button#lang-zh.lang-btn h=24 "中文"；button#lang-es.lang-btn.active h=24 "ES"；button h=35 "🏠"；div.jok-astar-cell.astar-closed h=39 "🚚"；div.jok-astar-cell.astar-closed h=39 "1, 0"
- 14 「預測」第一次進入：AI 示範下一格會展開哪一格（截圖 ../level1/es390-problem-14-predict-demo.png）
  - 文字疊在一起："¿Por qué ocurre?"(span) × "← Menú del dojo"(span)；""(span) × "▶ Muéstrame cómo"(span)
  - 按鈕矮於 44px：button#lang-en.lang-btn h=24 "EN"；button#lang-zh.lang-btn h=24 "中文"；button#lang-es.lang-btn.active h=24 "ES"；button h=35 "🏠"；div.jok-astar-cell.astar-closed h=39 "🚚"；div.jok-astar-cell.astar-open h=39 "12"
- 15 「預測」換你：點 f 最小的那一格，10 題答對 7 題過關（截圖 ../level1/es390-problem-15-predict-your-turn.png）
  - 文字疊在一起：""(span) × "▶ Muéstrame cómo"(span)；""(span) × "← Menú del dojo"(span)；""(span) × "Monedas del nivel 1: 1/4"(span)
  - 按鈕矮於 44px：button#lang-en.lang-btn h=24 "EN"；button#lang-zh.lang-btn h=24 "中文"；button#lang-es.lang-btn.active h=24 "ES"；button h=35 "🏠"；div.jok-astar-cell.astar-closed h=39 "🚚"；div.jok-astar-cell.astar-open h=39 "12"
- 16 「預測」答錯一題：顯示正確的 f，閃出正確格子（截圖 ../level1/es390-problem-16-predict-wrong.png）
  - 文字疊在一起：""(span) × "▶ Muéstrame cómo"(span)；""(span) × "← Menú del dojo"(span)；""(span) × "Monedas del nivel 1: 1/4"(span)
  - 按鈕矮於 44px：button#lang-en.lang-btn h=24 "EN"；button#lang-zh.lang-btn h=24 "中文"；button#lang-es.lang-btn.active h=24 "ES"；button h=35 "🏠"；div.jok-astar-cell.astar-closed h=39 "🚚"；div.jok-astar-cell.astar-open h=39 "12"
- 17 「預測」答對一題：格子變綠，計數 +1（截圖 ../level1/es390-problem-17-predict-correct.png）
  - 文字疊在一起：""(span) × "▶ Muéstrame cómo"(span)；""(span) × "← Menú del dojo"(span)；""(span) × "Monedas del nivel 1: 1/4"(span)
  - 按鈕矮於 44px：button#lang-en.lang-btn h=24 "EN"；button#lang-zh.lang-btn h=24 "中文"；button#lang-es.lang-btn.active h=24 "ES"；button h=35 "🏠"；div.jok-astar-cell.astar-closed h=39 "🚚"；div.jok-astar-cell.astar-closed h=39 "1, 0"
- 18 「預測」過關（9/10）：+1 金幣，「下一關：比賽」（截圖 ../level1/es390-problem-18-predict-pass.png）
  - 文字疊在一起："Monedas ahora: 2."(span) × "Carrera ya está desbloqueado."(span)；""(span) × "▶ Muéstrame cómo"(span)
  - 按鈕矮於 44px：button#lang-en.lang-btn h=24 "EN"；button#lang-zh.lang-btn h=24 "中文"；button#lang-es.lang-btn.active h=24 "ES"；button h=35 "🏠"；div.jok-astar-cell.astar-closed h=39 "🚚"；div.jok-astar-cell.astar-closed h=39 "1, 0"
- 19 「比賽」第一次進入：AI 先演一次自己的路（金色路線）（截圖 ../level1/es390-problem-19-race-demo.png）
  - 文字疊在一起："Russell & Norvig Ch. 3.5.2"(p.text-xs.text-yellow-400) × "← Menú del dojo"(span)
  - 按鈕矮於 44px：button#lang-en.lang-btn h=24 "EN"；button#lang-zh.lang-btn h=24 "中文"；button#lang-es.lang-btn.active h=24 "ES"；button h=35 "🏠"；button.btn.btn-secondary h=35 "← Menú"；div.astar-cell.search-closed h=43 "🚚"
  - 沒翻譯候選：英文？「🚚 Level 1: A* Search」 span.font-bold.text-sm
- 20 「比賽」換你：經過阿嬤家再送到終點，步數不超過 A*（截圖 ../level1/es390-problem-20-race-your-turn.png）
  - 文字疊在一起："Russell & Norvig Ch. 3.5.2"(p.text-xs.text-yellow-400) × "← Menú del dojo"(span)
  - 按鈕矮於 44px：button#lang-en.lang-btn h=24 "EN"；button#lang-zh.lang-btn h=24 "中文"；button#lang-es.lang-btn.active h=24 "ES"；button h=35 "🏠"；button.btn.btn-secondary h=35 "← Menú"；div.astar-cell.player h=43 "🚚"
  - 沒翻譯候選：英文？「🚚 Level 1: A* Search」 span.font-bold.text-sm
- 21 「比賽」按「看 AI 怎麼想」：AI 的路線再演一次（不動玩家位置）（截圖 ../level1/es390-problem-21-race-hint.png）
  - 文字疊在一起："Russell & Norvig Ch. 3.5.2"(p.text-xs.text-yellow-400) × "← Menú del dojo"(span)
  - 按鈕矮於 44px：button#lang-en.lang-btn h=24 "EN"；button#lang-zh.lang-btn h=24 "中文"；button#lang-es.lang-btn.active h=24 "ES"；button h=35 "🏠"；button.btn.btn-secondary h=35 "← Menú"；div.astar-cell.search-closed h=43 "🚚"
  - 沒翻譯候選：英文？「🚚 Level 1: A* Search」 span.font-bold.text-sm
- 22 「比賽」過關：成績卡、+1 金幣、靜心之門鈕、加碼「調」（截圖 ../level1/es390-problem-22-race-result.png）
  - 文字疊在一起："Dos estrellas. Tu ruta es tan corta como"(div.star-tip) × "← Menú del dojo"(span)；"Dos estrellas. Tu ruta es tan corta como"(div.star-tip) × "Monedas del nivel 1: 3/4"(span)；"Prueba de carrera superada. +1 moneda"(span) × "Monedas ahora: 3."(span)；"Monedas ahora: 3."(span) × "Ajustar ya está desbloqueado."(span)
  - 按鈕矮於 44px：button#lang-en.lang-btn h=24 "EN"；button#lang-zh.lang-btn h=24 "中文"；button#lang-es.lang-btn.active h=24 "ES"；button h=35 "🏠"；button.btn.btn-secondary h=35 "← Menú"；div.astar-cell.visited h=43 "·"
  - 沒翻譯候選：英文？「🚚 Level 1: A* Search」 span.font-bold.text-sm
- 23 靜心之門開啟：呼吸環開始（深呼吸…）、靜思語卡、前往第二關、回道場、回首頁
  - 按鈕矮於 44px：button#lang-en.lang-btn h=24 "EN"；button#lang-zh.lang-btn h=24 "中文"；button#lang-es.lang-btn.active h=24 "ES"；button h=35 "🏠"；button#continue-btn.btn.btn-primary h=43 "Ir al nivel 2 →"；button.btn.btn-secondary h=43 "Volver al dojo"
  - 沒翻譯候選：英文？「「To willingly undergo hardships for the sake of ot」 p.text-lg.font-bold
- 24 靜心之門三次呼吸結束：呼吸環變成 🙏
  - 按鈕矮於 44px：button#lang-en.lang-btn h=24 "EN"；button#lang-zh.lang-btn h=24 "中文"；button#lang-es.lang-btn.active h=24 "ES"；button h=35 "🏠"；button#continue-btn.btn.btn-primary h=43 "Ir al nivel 2 →"；button.btn.btn-secondary h=43 "Volver al dojo"
  - 沒翻譯候選：英文？「「To willingly undergo hardships for the sake of ot」 p.text-lg.font-bold
- 25 回到道場選單：金幣 3/4，出現「前往第二關」（截圖 ../level1/es390-problem-25-menu-after-race.png）
  - 文字疊在一起："Cada prueba da una moneda solo la primer"(span) × "Supera Carrera para llegar al Portal de "(span)；"Avanzado"(span) × "Se abre con 1 moneda"(span)；"Avanzado"(span) × "Se abre con 2 monedas"(span)；"Maestro"(span) × "Se abre con 3 monedas"(span)
  - 按鈕矮於 44px：button#lang-en.lang-btn h=24 "EN"；button#lang-zh.lang-btn h=24 "中文"；button#lang-es.lang-btn.active h=24 "ES"；button h=35 "🏠"
- 26 「調」第一次進入：AI 示範 w=0 和 w=1 的差別（滑桿先鎖住）（截圖 ../level1/es390-problem-26-tune-demo.png）
  - 文字疊在一起："👉 Ajustas el peso w. Después de pulsar "(span) × "← Menú del dojo"(span)；"👉 Ajustas el peso w. Después de pulsar "(span) × "Monedas del nivel 1: 3/4"(span)
  - 按鈕矮於 44px：button#lang-en.lang-btn h=24 "EN"；button#lang-zh.lang-btn h=24 "中文"；button#lang-es.lang-btn.active h=24 "ES"；button h=35 "🏠"
- 27 「調」換你：選 w，按執行（看不到 E、C）（截圖 ../level1/es390-problem-27-tune-your-turn.png）
  - 文字疊在一起："👉 Ajustas el peso w. Después de pulsar "(span) × "← Menú del dojo"(span)；"👉 Ajustas el peso w. Después de pulsar "(span) × "Monedas del nivel 1: 3/4"(span)
  - 按鈕矮於 44px：button#lang-en.lang-btn h=24 "EN"；button#lang-zh.lang-btn h=24 "中文"；button#lang-es.lang-btn.active h=24 "ES"；button h=35 "🏠"
- 28 「調」選錯 w：說明哪裡不夠，「下一張地圖」，和「直接前往第二關」（截圖 ../level1/es390-problem-28-tune-wrong.png）
  - 文字疊在一起："👉 Ajustas el peso w. Después de pulsar "(span) × "← Menú del dojo"(span)；"👉 Ajustas el peso w. Después de pulsar "(span) × "Monedas del nivel 1: 3/4"(span)
  - 按鈕矮於 44px：button#lang-en.lang-btn h=24 "EN"；button#lang-zh.lang-btn h=24 "中文"；button#lang-es.lang-btn.active h=24 "ES"；button h=35 "🏠"
- 29 「調」第一張地圖過了：再一張（截圖 ../level1/es390-problem-29-tune-round1.png）
  - 文字疊在一起："👉 Ajustas el peso w. Después de pulsar "(span) × "← Menú del dojo"(span)；"👉 Ajustas el peso w. Después de pulsar "(span) × "Monedas del nivel 1: 3/4"(span)
  - 按鈕矮於 44px：button#lang-en.lang-btn h=24 "EN"；button#lang-zh.lang-btn h=24 "中文"；button#lang-es.lang-btn.active h=24 "ES"；button h=35 "🏠"
- 30 「調」過關：+1 金幣，四關全過，「前往第二關 →」（截圖 ../level1/es390-problem-30-tune-pass.png）
  - 文字疊在一起："👉 Ajustas el peso w. Después de pulsar "(span) × "← Menú del dojo"(span)；"👉 Ajustas el peso w. Después de pulsar "(span) × "Monedas del nivel 1: 4/4"(span)
  - 按鈕矮於 44px：button#lang-en.lang-btn h=24 "EN"；button#lang-zh.lang-btn h=24 "中文"；button#lang-es.lang-btn.active h=24 "ES"；button h=35 "🏠"
- 31 道場選單：金幣 4/4、大師徽章（截圖 ../level1/es390-problem-31-menu-master.png）
  - 文字疊在一起："Cada prueba da una moneda solo la primer"(span) × "Supera Carrera para llegar al Portal de "(span)；"Avanzado"(span) × "Se abre con 1 moneda"(span)；"Avanzado"(span) × "Se abre con 2 monedas"(span)；"Maestro"(span) × "Se abre con 3 monedas"(span)
  - 按鈕矮於 44px：button#lang-en.lang-btn h=24 "EN"；button#lang-zh.lang-btn h=24 "中文"；button#lang-es.lang-btn.active h=24 "ES"；button h=35 "🏠"
- 32 過完第一關回首頁：L1 卡顯示「已完成」，金幣 4
  - 沒翻譯候選：中文「繁中」 button
- 載入失敗：
  - /level1/welcome_mp3.mp3 net::ERR_ABORTED
  - /level1/meditation.mp3 net::ERR_ABORTED

### zh 412

- 01 示範第一幕開場：AI 字幕「🎬 1/3」，下方有「進入你的回合」
  - 按鈕矮於 44px：button#lang-en.lang-btn h=24 "EN"；button#lang-zh.lang-btn.active h=24 "中文"；button#lang-es.lang-btn h=24 "ES"；button h=35 "🏠"；button.btn.btn-secondary h=35 "← 選單"；button#ai-back-btn.ctrl-btn.backward h=40 "⏮"
- 02 示範第一幕：AI 在想（思考之光逐格展開，g/h/f 跟著變）
  - 按鈕矮於 44px：button#lang-en.lang-btn h=24 "EN"；button#lang-zh.lang-btn.active h=24 "中文"；button#lang-es.lang-btn h=24 "ES"；button h=35 "🏠"；button.btn.btn-secondary h=35 "← 選單"；button#ai-back-btn.ctrl-btn.backward h=40 "⏮"
- 03 示範第二幕：AI 走直達路經過阿嬤家不停，阿嬤家暗下來
  - 按鈕矮於 44px：button#lang-en.lang-btn h=24 "EN"；button#lang-zh.lang-btn.active h=24 "中文"；button#lang-es.lang-btn h=24 "ES"；button h=35 "🏠"；button.btn.btn-secondary h=35 "← 選單"；button#ai-back-btn.ctrl-btn.backward h=40 "⏮"
- 04 示範：AI 抵達終點（🤖 12/12）
  - 按鈕矮於 44px：button#lang-en.lang-btn h=24 "EN"；button#lang-zh.lang-btn.active h=24 "中文"；button#lang-es.lang-btn h=24 "ES"；button h=35 "🏠"；button.btn.btn-secondary h=35 "← 選單"；button#ai-back-btn.ctrl-btn.backward h=40 "⏮"
- 05 示範第三幕：交棒給玩家，阿嬤家閃紅
  - 按鈕矮於 44px：button#lang-en.lang-btn h=24 "EN"；button#lang-zh.lang-btn.active h=24 "中文"；button#lang-es.lang-btn h=24 "ES"；button h=35 "🏠"；button.btn.btn-secondary h=35 "← 選單"；button#ai-back-btn.ctrl-btn.backward h=40 "⏮"
- 06 示範第三幕：走到阿嬤家，揭曉「你發現了 AI 看不見的事」和阿嬤照片（截圖 ../level1/zh412-problem-06-demo-reveal.png）
  - 文字疊在一起："正因為你常常來送食物包,才發現今天不對勁。"(span.text-pink-200) × "扶起她,再把食物包送到終點。"(span.text-green-400.font-bold)
  - 按鈕矮於 44px：button#lang-en.lang-btn h=24 "EN"；button#lang-zh.lang-btn.active h=24 "中文"；button#lang-es.lang-btn h=24 "ES"；button h=35 "🏠"；button.btn.btn-secondary h=35 "← 選單"；button#ai-back-btn.ctrl-btn.backward h=40 "⏮"
- 07 示範第三幕結算：同樣步數，AI 0 條命、你救了 1 條命，泡茶照和「進入道場」
  - 按鈕矮於 44px：button#lang-en.lang-btn h=24 "EN"；button#lang-zh.lang-btn.active h=24 "中文"；button#lang-es.lang-btn h=24 "ES"；button h=35 "🏠"；button.btn.btn-secondary h=35 "← 選單"；button#ai-back-btn.ctrl-btn.backward h=40 "⏮"
- 08 道場選單：四張卡，只有「破」開著，金幣 0/4（截圖 ../level1/zh412-problem-08-menu.png）
  - 文字疊在一起："每個考驗首次通過給一枚金幣，用來解鎖下一張卡。"(span) × "過了「競速」就能進靜心之門、前往第二關。「調參」是加分挑戰，可跳過。"(span)
  - 按鈕矮於 44px：button#lang-en.lang-btn h=24 "EN"；button#lang-zh.lang-btn.active h=24 "中文"；button#lang-es.lang-btn h=24 "ES"；button h=35 "🏠"
- 09 道場選單：按鎖住的卡，出現要先過哪一關的提示（截圖 ../level1/zh412-problem-09-menu-locked.png）
  - 文字疊在一起："每個考驗首次通過給一枚金幣，用來解鎖下一張卡。"(span) × "過了「競速」就能進靜心之門、前往第二關。「調參」是加分挑戰，可跳過。"(span)
  - 按鈕矮於 44px：button#lang-en.lang-btn h=24 "EN"；button#lang-zh.lang-btn.active h=24 "中文"；button#lang-es.lang-btn h=24 "ES"；button h=35 "🏠"
- 10 「破」第一次進入：AI 示範放一個路障（閃黃格）（截圖 ../level1/zh412-problem-10-break-demo.png）
  - 文字疊在一起：""(span) × "▶ 示範給我看"(span)
  - 按鈕矮於 44px：button#lang-en.lang-btn h=24 "EN"；button#lang-zh.lang-btn.active h=24 "中文"；button#lang-es.lang-btn h=24 "ES"；button h=35 "🏠"；div.jok-astar-cell.astar-closed h=42 "🚚"；div.jok-astar-cell.astar-closed h=42 "1, 0"
- 11 「破」換你：目標要讓路線變長 N 步，最多 3 個路障（截圖 ../level1/zh412-problem-11-break-your-turn.png）
  - 文字疊在一起：""(span) × "▶ 示範給我看"(span)
  - 按鈕矮於 44px：button#lang-en.lang-btn h=24 "EN"；button#lang-zh.lang-btn.active h=24 "中文"；button#lang-es.lang-btn h=24 "ES"；button h=35 "🏠"；div.jok-astar-cell.astar-closed h=42 "🚚"；div.jok-astar-cell.astar-closed h=42 "1, 0"
- 12 「破」把起點堵死：沒有路的提示，不給金幣（截圖 ../level1/zh412-problem-12-break-nopath.png）
  - 文字疊在一起：""(span) × "▶ 示範給我看"(span)；""(span) × "← 道場選單"(span)；""(span) × "第一關金幣：0／4"(span)
  - 按鈕矮於 44px：button#lang-en.lang-btn h=24 "EN"；button#lang-zh.lang-btn.active h=24 "中文"；button#lang-es.lang-btn h=24 "ES"；button h=35 "🏠"；div.jok-astar-cell.astar-closed h=42 "🚚"；div.jok-astar-cell.dojo-player-wall h=42 "■"
- 13 「破」過關：+1 金幣，「下一關：預測」、再玩一次、回道場選單（截圖 ../level1/zh412-problem-13-break-pass.png）
  - 文字疊在一起："下一關：預測"(span) × "← 道場選單"(span)；"道場選單"(span) × "第一關金幣：1／4"(span)；""(span) × "▶ 示範給我看"(span)
  - 按鈕矮於 44px：button#lang-en.lang-btn h=24 "EN"；button#lang-zh.lang-btn.active h=24 "中文"；button#lang-es.lang-btn h=24 "ES"；button h=35 "🏠"；div.jok-astar-cell.astar-closed h=42 "🚚"；div.jok-astar-cell.astar-closed h=42 "1, 0"
- 14 「預測」第一次進入：AI 示範下一格會展開哪一格（截圖 ../level1/zh412-problem-14-predict-demo.png）
  - 文字疊在一起：""(span) × "▶ 示範給我看"(span)
  - 按鈕矮於 44px：button#lang-en.lang-btn h=24 "EN"；button#lang-zh.lang-btn.active h=24 "中文"；button#lang-es.lang-btn h=24 "ES"；button h=35 "🏠"；div.jok-astar-cell.astar-closed h=42 "🚚"；div.jok-astar-cell.astar-open h=42 "12"
- 15 「預測」換你：點 f 最小的那一格，10 題答對 7 題過關（截圖 ../level1/zh412-problem-15-predict-your-turn.png）
  - 文字疊在一起：""(span) × "▶ 示範給我看"(span)；""(span) × "← 道場選單"(span)
  - 按鈕矮於 44px：button#lang-en.lang-btn h=24 "EN"；button#lang-zh.lang-btn.active h=24 "中文"；button#lang-es.lang-btn h=24 "ES"；button h=35 "🏠"；div.jok-astar-cell.astar-closed h=42 "🚚"；div.jok-astar-cell.astar-open h=42 "12"
- 16 「預測」答錯一題：顯示正確的 f，閃出正確格子（截圖 ../level1/zh412-problem-16-predict-wrong.png）
  - 文字疊在一起：""(span) × "▶ 示範給我看"(span)；""(span) × "← 道場選單"(span)
  - 按鈕矮於 44px：button#lang-en.lang-btn h=24 "EN"；button#lang-zh.lang-btn.active h=24 "中文"；button#lang-es.lang-btn h=24 "ES"；button h=35 "🏠"；div.jok-astar-cell.astar-closed h=42 "🚚"；div.jok-astar-cell.astar-open h=42 "12"
- 17 「預測」答對一題：格子變綠，計數 +1（截圖 ../level1/zh412-problem-17-predict-correct.png）
  - 文字疊在一起：""(span) × "▶ 示範給我看"(span)；""(span) × "← 道場選單"(span)
  - 按鈕矮於 44px：button#lang-en.lang-btn h=24 "EN"；button#lang-zh.lang-btn.active h=24 "中文"；button#lang-es.lang-btn h=24 "ES"；button h=35 "🏠"；div.jok-astar-cell.astar-closed h=42 "🚚"；div.jok-astar-cell.astar-closed h=42 "1, 0"
- 18 「預測」過關（9/10）：+1 金幣，「下一關：比賽」（截圖 ../level1/zh412-problem-18-predict-pass.png）
  - 文字疊在一起："金幣現在：2 枚。"(span) × "← 道場選單"(span)；""(span) × "▶ 示範給我看"(span)
  - 按鈕矮於 44px：button#lang-en.lang-btn h=24 "EN"；button#lang-zh.lang-btn.active h=24 "中文"；button#lang-es.lang-btn h=24 "ES"；button h=35 "🏠"；div.jok-astar-cell.astar-closed h=42 "🚚"；div.jok-astar-cell.astar-closed h=42 "1, 0"
- 19 「比賽」第一次進入：AI 先演一次自己的路（金色路線）（截圖 ../level1/zh412-problem-19-race-demo.png）
  - 文字疊在一起："Russell & Norvig Ch. 3.5.2"(p.text-xs.text-yellow-400) × "← 道場選單"(span)
  - 按鈕矮於 44px：button#lang-en.lang-btn h=24 "EN"；button#lang-zh.lang-btn.active h=24 "中文"；button#lang-es.lang-btn h=24 "ES"；button h=35 "🏠"；button.btn.btn-secondary h=35 "← 選單"；button#astar-think-btn.btn.btn-secondary h=39 "看 AI 怎麼想"
- 20 「比賽」換你：經過阿嬤家再送到終點，步數不超過 A*
  - 按鈕矮於 44px：button#lang-en.lang-btn h=24 "EN"；button#lang-zh.lang-btn.active h=24 "中文"；button#lang-es.lang-btn h=24 "ES"；button h=35 "🏠"；button.btn.btn-secondary h=35 "← 選單"；button#astar-think-btn.btn.btn-secondary h=39 "看 AI 怎麼想"
- 21 「比賽」按「看 AI 怎麼想」：AI 的路線再演一次（不動玩家位置）
  - 按鈕矮於 44px：button#lang-en.lang-btn h=24 "EN"；button#lang-zh.lang-btn.active h=24 "中文"；button#lang-es.lang-btn h=24 "ES"；button h=35 "🏠"；button.btn.btn-secondary h=35 "← 選單"；button#astar-think-btn.btn.btn-secondary h=39 "看 AI 怎麼想"
- 22 「比賽」過關：成績卡、+1 金幣、靜心之門鈕、加碼「調」（截圖 ../level1/zh412-problem-22-race-result.png）
  - 文字疊在一起："競速考驗通過。+1 金幣"(span) × "「調參」已解鎖。"(span)；"金幣現在：3 枚。"(span) × "「調參」已解鎖。"(span)
  - 按鈕矮於 44px：button#lang-en.lang-btn h=24 "EN"；button#lang-zh.lang-btn.active h=24 "中文"；button#lang-es.lang-btn h=24 "ES"；button h=35 "🏠"；button.btn.btn-secondary h=35 "← 選單"；button#astar-think-btn.btn.btn-secondary h=39 "看 AI 怎麼想"
- 23 靜心之門開啟：呼吸環開始（深呼吸…）、靜思語卡、前往第二關、回道場、回首頁
  - 按鈕矮於 44px：button#lang-en.lang-btn h=24 "EN"；button#lang-zh.lang-btn.active h=24 "中文"；button#lang-es.lang-btn h=24 "ES"；button h=35 "🏠"；button#continue-btn.btn.btn-primary h=43 "前往第二關 →"；button.btn.btn-secondary h=43 "回道場"
  - 沒翻譯候選：英文「To willingly undergo hardships for the sake of oth」 p.text-sm.text-white/90
- 24 靜心之門三次呼吸結束：呼吸環變成 🙏
  - 按鈕矮於 44px：button#lang-en.lang-btn h=24 "EN"；button#lang-zh.lang-btn.active h=24 "中文"；button#lang-es.lang-btn h=24 "ES"；button h=35 "🏠"；button#continue-btn.btn.btn-primary h=43 "前往第二關 →"；button.btn.btn-secondary h=43 "回道場"
  - 沒翻譯候選：英文「To willingly undergo hardships for the sake of oth」 p.text-sm.text-white/90
- 25 回到道場選單：金幣 3/4，出現「前往第二關」（截圖 ../level1/zh412-problem-25-menu-after-race.png）
  - 文字疊在一起："每個考驗首次通過給一枚金幣，用來解鎖下一張卡。"(span) × "過了「競速」就能進靜心之門、前往第二關。「調參」是加分挑戰，可跳過。"(span)
  - 按鈕矮於 44px：button#lang-en.lang-btn h=24 "EN"；button#lang-zh.lang-btn.active h=24 "中文"；button#lang-es.lang-btn h=24 "ES"；button h=35 "🏠"
- 26 「調」第一次進入：AI 示範 w=0 和 w=1 的差別（滑桿先鎖住）
  - 按鈕矮於 44px：button#lang-en.lang-btn h=24 "EN"；button#lang-zh.lang-btn.active h=24 "中文"；button#lang-es.lang-btn h=24 "ES"；button h=35 "🏠"
- 27 「調」換你：選 w，按執行（看不到 E、C）
  - 按鈕矮於 44px：button#lang-en.lang-btn h=24 "EN"；button#lang-zh.lang-btn.active h=24 "中文"；button#lang-es.lang-btn h=24 "ES"；button h=35 "🏠"
- 28 「調」選錯 w：說明哪裡不夠，「下一張地圖」，和「直接前往第二關」
  - 按鈕矮於 44px：button#lang-en.lang-btn h=24 "EN"；button#lang-zh.lang-btn.active h=24 "中文"；button#lang-es.lang-btn h=24 "ES"；button h=35 "🏠"
- 29 「調」第一張地圖過了：再一張
  - 按鈕矮於 44px：button#lang-en.lang-btn h=24 "EN"；button#lang-zh.lang-btn.active h=24 "中文"；button#lang-es.lang-btn h=24 "ES"；button h=35 "🏠"
- 30 「調」過關：+1 金幣，四關全過，「前往第二關 →」
  - 按鈕矮於 44px：button#lang-en.lang-btn h=24 "EN"；button#lang-zh.lang-btn.active h=24 "中文"；button#lang-es.lang-btn h=24 "ES"；button h=35 "🏠"
- 31 道場選單：金幣 4/4、大師徽章（截圖 ../level1/zh412-problem-31-menu-master.png）
  - 文字疊在一起："每個考驗首次通過給一枚金幣，用來解鎖下一張卡。"(span) × "過了「競速」就能進靜心之門、前往第二關。「調參」是加分挑戰，可跳過。"(span)
  - 按鈕矮於 44px：button#lang-en.lang-btn h=24 "EN"；button#lang-zh.lang-btn.active h=24 "中文"；button#lang-es.lang-btn h=24 "ES"；button h=35 "🏠"
- 載入失敗：
  - /level1/welcome_mp3.mp3 net::ERR_ABORTED
  - /level1/meditation.mp3 net::ERR_ABORTED

### en 412

- 01 示範第一幕開場：AI 字幕「🎬 1/3」，下方有「進入你的回合」
  - 按鈕矮於 44px：button#lang-en.lang-btn.active h=24 "EN"；button#lang-zh.lang-btn h=24 "中文"；button#lang-es.lang-btn h=24 "ES"；button h=35 "🏠"；button.btn.btn-secondary h=35 "← Menu"；button#ai-back-btn.ctrl-btn.backward h=40 "⏮"
- 02 示範第一幕：AI 在想（思考之光逐格展開，g/h/f 跟著變）
  - 按鈕矮於 44px：button#lang-en.lang-btn.active h=24 "EN"；button#lang-zh.lang-btn h=24 "中文"；button#lang-es.lang-btn h=24 "ES"；button h=35 "🏠"；button.btn.btn-secondary h=35 "← Menu"；button#ai-back-btn.ctrl-btn.backward h=40 "⏮"
- 03 示範第二幕：AI 走直達路經過阿嬤家不停，阿嬤家暗下來
  - 按鈕矮於 44px：button#lang-en.lang-btn.active h=24 "EN"；button#lang-zh.lang-btn h=24 "中文"；button#lang-es.lang-btn h=24 "ES"；button h=35 "🏠"；button.btn.btn-secondary h=35 "← Menu"；button#ai-back-btn.ctrl-btn.backward h=40 "⏮"
- 04 示範：AI 抵達終點（🤖 12/12）
  - 按鈕矮於 44px：button#lang-en.lang-btn.active h=24 "EN"；button#lang-zh.lang-btn h=24 "中文"；button#lang-es.lang-btn h=24 "ES"；button h=35 "🏠"；button.btn.btn-secondary h=35 "← Menu"；button#ai-back-btn.ctrl-btn.backward h=40 "⏮"
- 05 示範第三幕：交棒給玩家，阿嬤家閃紅
  - 按鈕矮於 44px：button#lang-en.lang-btn.active h=24 "EN"；button#lang-zh.lang-btn h=24 "中文"；button#lang-es.lang-btn h=24 "ES"；button h=35 "🏠"；button.btn.btn-secondary h=35 "← Menu"；button#ai-back-btn.ctrl-btn.backward h=40 "⏮"
- 06 示範第三幕：走到阿嬤家，揭曉「你發現了 AI 看不見的事」和阿嬤照片
  - 按鈕矮於 44px：button#lang-en.lang-btn.active h=24 "EN"；button#lang-zh.lang-btn h=24 "中文"；button#lang-es.lang-btn h=24 "ES"；button h=35 "🏠"；button.btn.btn-secondary h=35 "← Menu"；button#ai-back-btn.ctrl-btn.backward h=40 "⏮"
- 07 示範第三幕結算：同樣步數，AI 0 條命、你救了 1 條命，泡茶照和「進入道場」
  - 按鈕矮於 44px：button#lang-en.lang-btn.active h=24 "EN"；button#lang-zh.lang-btn h=24 "中文"；button#lang-es.lang-btn h=24 "ES"；button h=35 "🏠"；button.btn.btn-secondary h=35 "← Menu"；button#ai-back-btn.ctrl-btn.backward h=40 "⏮"
- 08 道場選單：四張卡，只有「破」開著，金幣 0/4（截圖 ../level1/en412-problem-08-menu.png）
  - 文字疊在一起："Each trial awards one coin, once. Coins "(span) × "Pass Race to reach the Ataraxy Portico a"(span)；"Advanced"(span) × "Opens at 1 coin"(span)；"Advanced"(span) × "Opens at 2 coins"(span)；"Master"(span) × "Opens at 3 coins"(span)
  - 按鈕矮於 44px：button#lang-en.lang-btn.active h=24 "EN"；button#lang-zh.lang-btn h=24 "中文"；button#lang-es.lang-btn h=24 "ES"；button h=35 "🏠"
- 09 道場選單：按鎖住的卡，出現要先過哪一關的提示（截圖 ../level1/en412-problem-09-menu-locked.png）
  - 文字疊在一起："Each trial awards one coin, once. Coins "(span) × "Pass Race to reach the Ataraxy Portico a"(span)；"Advanced"(span) × "Opens at 1 coin"(span)；"Advanced"(span) × "Opens at 2 coins"(span)；"Master"(span) × "Opens at 3 coins"(span)
  - 按鈕矮於 44px：button#lang-en.lang-btn.active h=24 "EN"；button#lang-zh.lang-btn h=24 "中文"；button#lang-es.lang-btn h=24 "ES"；button h=35 "🏠"
- 10 「破」第一次進入：AI 示範放一個路障（閃黃格）（截圖 ../level1/en412-problem-10-break-demo.png）
  - 文字疊在一起：""(span) × "▶ Show me how"(span)；""(span) × "← Dojo menu"(span)；""(span) × "Level 1 coins: 0/4"(span)；"▶ Show me how"(span) × "← Dojo menu"(span)
  - 按鈕矮於 44px：button#lang-en.lang-btn.active h=24 "EN"；button#lang-zh.lang-btn h=24 "中文"；button#lang-es.lang-btn h=24 "ES"；button h=35 "🏠"；div.jok-astar-cell.astar-closed h=42 "🚚"；div.jok-astar-cell.astar-closed h=42 "1, 0"
- 11 「破」換你：目標要讓路線變長 N 步，最多 3 個路障（截圖 ../level1/en412-problem-11-break-your-turn.png）
  - 文字疊在一起：""(span) × "▶ Show me how"(span)；""(span) × "← Dojo menu"(span)；""(span) × "Level 1 coins: 0/4"(span)；"▶ Show me how"(span) × "← Dojo menu"(span)
  - 按鈕矮於 44px：button#lang-en.lang-btn.active h=24 "EN"；button#lang-zh.lang-btn h=24 "中文"；button#lang-es.lang-btn h=24 "ES"；button h=35 "🏠"；div.jok-astar-cell.astar-closed h=42 "🚚"；div.jok-astar-cell.astar-closed h=42 "1, 0"
- 12 「破」把起點堵死：沒有路的提示，不給金幣（截圖 ../level1/en412-problem-12-break-nopath.png）
  - 文字疊在一起：""(span) × "▶ Show me how"(span)
  - 按鈕矮於 44px：button#lang-en.lang-btn.active h=24 "EN"；button#lang-zh.lang-btn h=24 "中文"；button#lang-es.lang-btn h=24 "ES"；button h=35 "🏠"；div.jok-astar-cell.astar-closed h=42 "🚚"；div.jok-astar-cell.dojo-player-wall h=42 "■"
- 13 「破」過關：+1 金幣，「下一關：預測」、再玩一次、回道場選單（截圖 ../level1/en412-problem-13-break-pass.png）
  - 文字疊在一起："You just made A* work harder. +1 coin"(span) × "← Dojo menu"(span)；"You just made A* work harder. +1 coin"(span) × "Level 1 coins: 1/4"(span)；""(span) × "▶ Show me how"(span)
  - 按鈕矮於 44px：button#lang-en.lang-btn.active h=24 "EN"；button#lang-zh.lang-btn h=24 "中文"；button#lang-es.lang-btn h=24 "ES"；button h=35 "🏠"；div.jok-astar-cell.astar-closed h=42 "🚚"；div.jok-astar-cell.astar-closed h=42 "1, 0"
- 14 「預測」第一次進入：AI 示範下一格會展開哪一格（截圖 ../level1/en412-problem-14-predict-demo.png）
  - 文字疊在一起：""(span) × "▶ Show me how"(span)
  - 按鈕矮於 44px：button#lang-en.lang-btn.active h=24 "EN"；button#lang-zh.lang-btn h=24 "中文"；button#lang-es.lang-btn h=24 "ES"；button h=35 "🏠"；div.jok-astar-cell.astar-closed h=42 "🚚"；div.jok-astar-cell.astar-open h=42 "12"
- 15 「預測」換你：點 f 最小的那一格，10 題答對 7 題過關（截圖 ../level1/en412-problem-15-predict-your-turn.png）
  - 文字疊在一起：""(span) × "▶ Show me how"(span)；""(span) × "← Dojo menu"(span)
  - 按鈕矮於 44px：button#lang-en.lang-btn.active h=24 "EN"；button#lang-zh.lang-btn h=24 "中文"；button#lang-es.lang-btn h=24 "ES"；button h=35 "🏠"；div.jok-astar-cell.astar-closed h=42 "🚚"；div.jok-astar-cell.astar-open h=42 "12"
- 16 「預測」答錯一題：顯示正確的 f，閃出正確格子（截圖 ../level1/en412-problem-16-predict-wrong.png）
  - 文字疊在一起：""(span) × "▶ Show me how"(span)；""(span) × "← Dojo menu"(span)
  - 按鈕矮於 44px：button#lang-en.lang-btn.active h=24 "EN"；button#lang-zh.lang-btn h=24 "中文"；button#lang-es.lang-btn h=24 "ES"；button h=35 "🏠"；div.jok-astar-cell.astar-closed h=42 "🚚"；div.jok-astar-cell.astar-open h=42 "12"
- 17 「預測」答對一題：格子變綠，計數 +1（截圖 ../level1/en412-problem-17-predict-correct.png）
  - 文字疊在一起：""(span) × "▶ Show me how"(span)；""(span) × "← Dojo menu"(span)
  - 按鈕矮於 44px：button#lang-en.lang-btn.active h=24 "EN"；button#lang-zh.lang-btn h=24 "中文"；button#lang-es.lang-btn h=24 "ES"；button h=35 "🏠"；div.jok-astar-cell.astar-closed h=42 "🚚"；div.jok-astar-cell.astar-closed h=42 "1, 0"
- 18 「預測」過關（9/10）：+1 金幣，「下一關：比賽」（截圖 ../level1/en412-problem-18-predict-pass.png）
  - 文字疊在一起：""(span) × "▶ Show me how"(span)
  - 按鈕矮於 44px：button#lang-en.lang-btn.active h=24 "EN"；button#lang-zh.lang-btn h=24 "中文"；button#lang-es.lang-btn h=24 "ES"；button h=35 "🏠"；div.jok-astar-cell.astar-closed h=42 "🚚"；div.jok-astar-cell.astar-closed h=42 "1, 0"
- 19 「比賽」第一次進入：AI 先演一次自己的路（金色路線）
  - 按鈕矮於 44px：button#lang-en.lang-btn.active h=24 "EN"；button#lang-zh.lang-btn h=24 "中文"；button#lang-es.lang-btn h=24 "ES"；button h=35 "🏠"；button.btn.btn-secondary h=35 "← Menu"；button#astar-think-btn.btn.btn-secondary h=39 "See how AI thinks"
- 20 「比賽」換你：經過阿嬤家再送到終點，步數不超過 A*
  - 按鈕矮於 44px：button#lang-en.lang-btn.active h=24 "EN"；button#lang-zh.lang-btn h=24 "中文"；button#lang-es.lang-btn h=24 "ES"；button h=35 "🏠"；button.btn.btn-secondary h=35 "← Menu"；button#astar-think-btn.btn.btn-secondary h=39 "See how AI thinks"
- 21 「比賽」按「看 AI 怎麼想」：AI 的路線再演一次（不動玩家位置）
  - 按鈕矮於 44px：button#lang-en.lang-btn.active h=24 "EN"；button#lang-zh.lang-btn h=24 "中文"；button#lang-es.lang-btn h=24 "ES"；button h=35 "🏠"；button.btn.btn-secondary h=35 "← Menu"；button#astar-think-btn.btn.btn-secondary h=39 "See how AI thinks"
- 22 「比賽」過關：成績卡、+1 金幣、靜心之門鈕、加碼「調」（截圖 ../level1/en412-problem-22-race-result.png）
  - 文字疊在一起："Two stars. Your route is as short as the"(div.star-tip) × "← Dojo menu"(span)；"Two stars. Your route is as short as the"(div.star-tip) × "Level 1 coins: 3/4"(span)；"Race trial passed. +1 coin"(span) × "Tune it is now unlocked."(span)；"Coins now: 3."(span) × "Tune it is now unlocked."(span)
  - 按鈕矮於 44px：button#lang-en.lang-btn.active h=24 "EN"；button#lang-zh.lang-btn h=24 "中文"；button#lang-es.lang-btn h=24 "ES"；button h=35 "🏠"；button.btn.btn-secondary h=35 "← Menu"；button#astar-think-btn.btn.btn-secondary h=39 "See how AI thinks"
- 23 靜心之門開啟：呼吸環開始（深呼吸…）、靜思語卡、前往第二關、回道場、回首頁
  - 按鈕矮於 44px：button#lang-en.lang-btn.active h=24 "EN"；button#lang-zh.lang-btn h=24 "中文"；button#lang-es.lang-btn h=24 "ES"；button h=35 "🏠"；button#continue-btn.btn.btn-primary h=43 "Go to Level 2 →"；button.btn.btn-secondary h=43 "Back to the Dojo"
  - 沒翻譯候選：中文「不辭勞苦的付出，便是『慈悲』」 p.text-sm.text-white/90
- 24 靜心之門三次呼吸結束：呼吸環變成 🙏
  - 按鈕矮於 44px：button#lang-en.lang-btn.active h=24 "EN"；button#lang-zh.lang-btn h=24 "中文"；button#lang-es.lang-btn h=24 "ES"；button h=35 "🏠"；button#continue-btn.btn.btn-primary h=43 "Go to Level 2 →"；button.btn.btn-secondary h=43 "Back to the Dojo"
  - 沒翻譯候選：中文「不辭勞苦的付出，便是『慈悲』」 p.text-sm.text-white/90
- 25 回到道場選單：金幣 3/4，出現「前往第二關」（截圖 ../level1/en412-problem-25-menu-after-race.png）
  - 文字疊在一起："Each trial awards one coin, once. Coins "(span) × "Pass Race to reach the Ataraxy Portico a"(span)；"Advanced"(span) × "Opens at 1 coin"(span)；"Advanced"(span) × "Opens at 2 coins"(span)；"Master"(span) × "Opens at 3 coins"(span)
  - 按鈕矮於 44px：button#lang-en.lang-btn.active h=24 "EN"；button#lang-zh.lang-btn h=24 "中文"；button#lang-es.lang-btn h=24 "ES"；button h=35 "🏠"
- 26 「調」第一次進入：AI 示範 w=0 和 w=1 的差別（滑桿先鎖住）（截圖 ../level1/en412-problem-26-tune-demo.png）
  - 文字疊在一起："👉 You tune the weight w. After you pres"(span) × "← Dojo menu"(span)；"👉 You tune the weight w. After you pres"(span) × "Level 1 coins: 3/4"(span)
  - 按鈕矮於 44px：button#lang-en.lang-btn.active h=24 "EN"；button#lang-zh.lang-btn h=24 "中文"；button#lang-es.lang-btn h=24 "ES"；button h=35 "🏠"
- 27 「調」換你：選 w，按執行（看不到 E、C）（截圖 ../level1/en412-problem-27-tune-your-turn.png）
  - 文字疊在一起："👉 You tune the weight w. After you pres"(span) × "← Dojo menu"(span)；"👉 You tune the weight w. After you pres"(span) × "Level 1 coins: 3/4"(span)
  - 按鈕矮於 44px：button#lang-en.lang-btn.active h=24 "EN"；button#lang-zh.lang-btn h=24 "中文"；button#lang-es.lang-btn h=24 "ES"；button h=35 "🏠"
- 28 「調」選錯 w：說明哪裡不夠，「下一張地圖」，和「直接前往第二關」（截圖 ../level1/en412-problem-28-tune-wrong.png）
  - 文字疊在一起："👉 You tune the weight w. After you pres"(span) × "← Dojo menu"(span)；"👉 You tune the weight w. After you pres"(span) × "Level 1 coins: 3/4"(span)
  - 按鈕矮於 44px：button#lang-en.lang-btn.active h=24 "EN"；button#lang-zh.lang-btn h=24 "中文"；button#lang-es.lang-btn h=24 "ES"；button h=35 "🏠"
- 29 「調」第一張地圖過了：再一張（截圖 ../level1/en412-problem-29-tune-round1.png）
  - 文字疊在一起："👉 You tune the weight w. After you pres"(span) × "← Dojo menu"(span)；"👉 You tune the weight w. After you pres"(span) × "Level 1 coins: 3/4"(span)
  - 按鈕矮於 44px：button#lang-en.lang-btn.active h=24 "EN"；button#lang-zh.lang-btn h=24 "中文"；button#lang-es.lang-btn h=24 "ES"；button h=35 "🏠"
- 30 「調」過關：+1 金幣，四關全過，「前往第二關 →」（截圖 ../level1/en412-problem-30-tune-pass.png）
  - 文字疊在一起："👉 You tune the weight w. After you pres"(span) × "← Dojo menu"(span)；"👉 You tune the weight w. After you pres"(span) × "Level 1 coins: 4/4"(span)
  - 按鈕矮於 44px：button#lang-en.lang-btn.active h=24 "EN"；button#lang-zh.lang-btn h=24 "中文"；button#lang-es.lang-btn h=24 "ES"；button h=35 "🏠"
- 31 道場選單：金幣 4/4、大師徽章（截圖 ../level1/en412-problem-31-menu-master.png）
  - 文字疊在一起："Each trial awards one coin, once. Coins "(span) × "Pass Race to reach the Ataraxy Portico a"(span)；"Advanced"(span) × "Opens at 1 coin"(span)；"Advanced"(span) × "Opens at 2 coins"(span)；"Master"(span) × "Opens at 3 coins"(span)
  - 按鈕矮於 44px：button#lang-en.lang-btn.active h=24 "EN"；button#lang-zh.lang-btn h=24 "中文"；button#lang-es.lang-btn h=24 "ES"；button h=35 "🏠"
- 32 過完第一關回首頁：L1 卡顯示「已完成」，金幣 4
  - 沒翻譯候選：中文「繁中」 button
- 載入失敗：
  - /level1/welcome_mp3.mp3 net::ERR_ABORTED
  - /level1/meditation.mp3 net::ERR_ABORTED

### es 412

- 01 示範第一幕開場：AI 字幕「🎬 1/3」，下方有「進入你的回合」
  - 按鈕矮於 44px：button#lang-en.lang-btn h=24 "EN"；button#lang-zh.lang-btn h=24 "中文"；button#lang-es.lang-btn.active h=24 "ES"；button h=35 "🏠"；button.btn.btn-secondary h=35 "← Menú"；button#ai-back-btn.ctrl-btn.backward h=40 "⏮"
  - 沒翻譯候選：英文？「🚚 Level 1: A* Search」 span.font-bold.text-sm
- 02 示範第一幕：AI 在想（思考之光逐格展開，g/h/f 跟著變）
  - 按鈕矮於 44px：button#lang-en.lang-btn h=24 "EN"；button#lang-zh.lang-btn h=24 "中文"；button#lang-es.lang-btn.active h=24 "ES"；button h=35 "🏠"；button.btn.btn-secondary h=35 "← Menú"；button#ai-back-btn.ctrl-btn.backward h=40 "⏮"
  - 沒翻譯候選：英文？「🚚 Level 1: A* Search」 span.font-bold.text-sm
- 03 示範第二幕：AI 走直達路經過阿嬤家不停，阿嬤家暗下來
  - 按鈕矮於 44px：button#lang-en.lang-btn h=24 "EN"；button#lang-zh.lang-btn h=24 "中文"；button#lang-es.lang-btn.active h=24 "ES"；button h=35 "🏠"；button.btn.btn-secondary h=35 "← Menú"；button#ai-back-btn.ctrl-btn.backward h=40 "⏮"
  - 沒翻譯候選：英文？「🚚 Level 1: A* Search」 span.font-bold.text-sm
- 04 示範：AI 抵達終點（🤖 12/12）
  - 按鈕矮於 44px：button#lang-en.lang-btn h=24 "EN"；button#lang-zh.lang-btn h=24 "中文"；button#lang-es.lang-btn.active h=24 "ES"；button h=35 "🏠"；button.btn.btn-secondary h=35 "← Menú"；button#ai-back-btn.ctrl-btn.backward h=40 "⏮"
  - 沒翻譯候選：英文？「🚚 Level 1: A* Search」 span.font-bold.text-sm
- 05 示範第三幕：交棒給玩家，阿嬤家閃紅
  - 按鈕矮於 44px：button#lang-en.lang-btn h=24 "EN"；button#lang-zh.lang-btn h=24 "中文"；button#lang-es.lang-btn.active h=24 "ES"；button h=35 "🏠"；button.btn.btn-secondary h=35 "← Menú"；button#ai-back-btn.ctrl-btn.backward h=40 "⏮"
  - 沒翻譯候選：英文？「🚚 Level 1: A* Search」 span.font-bold.text-sm
- 06 示範第三幕：走到阿嬤家，揭曉「你發現了 AI 看不見的事」和阿嬤照片
  - 按鈕矮於 44px：button#lang-en.lang-btn h=24 "EN"；button#lang-zh.lang-btn h=24 "中文"；button#lang-es.lang-btn.active h=24 "ES"；button h=35 "🏠"；button.btn.btn-secondary h=35 "← Menú"；button#ai-back-btn.ctrl-btn.backward h=40 "⏮"
  - 沒翻譯候選：英文？「🚚 Level 1: A* Search」 span.font-bold.text-sm
- 07 示範第三幕結算：同樣步數，AI 0 條命、你救了 1 條命，泡茶照和「進入道場」
  - 按鈕矮於 44px：button#lang-en.lang-btn h=24 "EN"；button#lang-zh.lang-btn h=24 "中文"；button#lang-es.lang-btn.active h=24 "ES"；button h=35 "🏠"；button.btn.btn-secondary h=35 "← Menú"；button#ai-back-btn.ctrl-btn.backward h=40 "⏮"
  - 沒翻譯候選：英文？「🚚 Level 1: A* Search」 span.font-bold.text-sm
- 08 道場選單：四張卡，只有「破」開著，金幣 0/4（截圖 ../level1/es412-problem-08-menu.png）
  - 文字疊在一起："Cada prueba da una moneda solo la primer"(span) × "Supera Carrera para llegar al Portal de "(span)；"Principiante"(span) × "Empieza aquí"(span)；"Avanzado"(span) × "Se abre con 1 moneda"(span)；"Avanzado"(span) × "Se abre con 2 monedas"(span)
  - 按鈕矮於 44px：button#lang-en.lang-btn h=24 "EN"；button#lang-zh.lang-btn h=24 "中文"；button#lang-es.lang-btn.active h=24 "ES"；button h=35 "🏠"
- 09 道場選單：按鎖住的卡，出現要先過哪一關的提示（截圖 ../level1/es412-problem-09-menu-locked.png）
  - 文字疊在一起："Cada prueba da una moneda solo la primer"(span) × "Supera Carrera para llegar al Portal de "(span)；"Principiante"(span) × "Empieza aquí"(span)；"Avanzado"(span) × "Se abre con 1 moneda"(span)；"Avanzado"(span) × "Se abre con 2 monedas"(span)
  - 按鈕矮於 44px：button#lang-en.lang-btn h=24 "EN"；button#lang-zh.lang-btn h=24 "中文"；button#lang-es.lang-btn.active h=24 "ES"；button h=35 "🏠"
- 10 「破」第一次進入：AI 示範放一個路障（閃黃格）（截圖 ../level1/es412-problem-10-break-demo.png）
  - 文字疊在一起："■"(div.jok-astar-cell.astar-wall) × "Monedas del nivel 1: 0/4"(span)；"🏠"(div.jok-astar-cell.astar-closed) × "Monedas del nivel 1: 0/4"(span)；""(span) × "▶ Muéstrame cómo"(span)
  - 按鈕矮於 44px：button#lang-en.lang-btn h=24 "EN"；button#lang-zh.lang-btn h=24 "中文"；button#lang-es.lang-btn.active h=24 "ES"；button h=35 "🏠"；div.jok-astar-cell.astar-closed h=42 "🚚"；div.jok-astar-cell.astar-closed h=42 "1, 0"
- 11 「破」換你：目標要讓路線變長 N 步，最多 3 個路障（截圖 ../level1/es412-problem-11-break-your-turn.png）
  - 文字疊在一起："■"(div.jok-astar-cell.astar-wall) × "Monedas del nivel 1: 0/4"(span)；"🏠"(div.jok-astar-cell.astar-closed) × "Monedas del nivel 1: 0/4"(span)；""(span) × "▶ Muéstrame cómo"(span)
  - 按鈕矮於 44px：button#lang-en.lang-btn h=24 "EN"；button#lang-zh.lang-btn h=24 "中文"；button#lang-es.lang-btn.active h=24 "ES"；button h=35 "🏠"；div.jok-astar-cell.astar-closed h=42 "🚚"；div.jok-astar-cell.astar-closed h=42 "1, 0"
- 12 「破」把起點堵死：沒有路的提示，不給金幣（截圖 ../level1/es412-problem-12-break-nopath.png）
  - 文字疊在一起："■"(div.jok-astar-cell.astar-wall) × "Monedas del nivel 1: 0/4"(span)；""(span) × "▶ Muéstrame cómo"(span)
  - 按鈕矮於 44px：button#lang-en.lang-btn h=24 "EN"；button#lang-zh.lang-btn h=24 "中文"；button#lang-es.lang-btn.active h=24 "ES"；button h=35 "🏠"；div.jok-astar-cell.astar-closed h=42 "🚚"；div.jok-astar-cell.dojo-player-wall h=42 "■"
- 13 「破」過關：+1 金幣，「下一關：預測」、再玩一次、回道場選單（截圖 ../level1/es412-problem-13-break-pass.png）
  - 文字疊在一起："■"(div.jok-astar-cell.astar-wall) × "Monedas del nivel 1: 1/4"(span)；"🏠"(div.jok-astar-cell.astar-closed) × "Monedas del nivel 1: 1/4"(span)；"Monedas ahora: 1."(span) × "Predecir ya está desbloqueado."(span)；""(span) × "▶ Muéstrame cómo"(span)
  - 按鈕矮於 44px：button#lang-en.lang-btn h=24 "EN"；button#lang-zh.lang-btn h=24 "中文"；button#lang-es.lang-btn.active h=24 "ES"；button h=35 "🏠"；div.jok-astar-cell.astar-closed h=42 "🚚"；div.jok-astar-cell.astar-closed h=42 "1, 0"
- 14 「預測」第一次進入：AI 示範下一格會展開哪一格（截圖 ../level1/es412-problem-14-predict-demo.png）
  - 文字疊在一起：""(span) × "▶ Muéstrame cómo"(span)；""(span) × "← Menú del dojo"(span)；""(span) × "Monedas del nivel 1: 1/4"(span)；"▶ Muéstrame cómo"(span) × "← Menú del dojo"(span)
  - 按鈕矮於 44px：button#lang-en.lang-btn h=24 "EN"；button#lang-zh.lang-btn h=24 "中文"；button#lang-es.lang-btn.active h=24 "ES"；button h=35 "🏠"；div.jok-astar-cell.astar-closed h=42 "🚚"；div.jok-astar-cell.astar-open h=42 "12"
- 15 「預測」換你：點 f 最小的那一格，10 題答對 7 題過關（截圖 ../level1/es412-problem-15-predict-your-turn.png）
  - 文字疊在一起：""(span) × "▶ Muéstrame cómo"(span)；""(span) × "← Menú del dojo"(span)；""(span) × "Monedas del nivel 1: 1/4"(span)
  - 按鈕矮於 44px：button#lang-en.lang-btn h=24 "EN"；button#lang-zh.lang-btn h=24 "中文"；button#lang-es.lang-btn.active h=24 "ES"；button h=35 "🏠"；div.jok-astar-cell.astar-closed h=42 "🚚"；div.jok-astar-cell.astar-open h=42 "12"
- 16 「預測」答錯一題：顯示正確的 f，閃出正確格子（截圖 ../level1/es412-problem-16-predict-wrong.png）
  - 文字疊在一起：""(span) × "▶ Muéstrame cómo"(span)；""(span) × "← Menú del dojo"(span)；""(span) × "Monedas del nivel 1: 1/4"(span)
  - 按鈕矮於 44px：button#lang-en.lang-btn h=24 "EN"；button#lang-zh.lang-btn h=24 "中文"；button#lang-es.lang-btn.active h=24 "ES"；button h=35 "🏠"；div.jok-astar-cell.astar-closed h=42 "🚚"；div.jok-astar-cell.astar-open h=42 "12"
- 17 「預測」答對一題：格子變綠，計數 +1（截圖 ../level1/es412-problem-17-predict-correct.png）
  - 文字疊在一起：""(span) × "▶ Muéstrame cómo"(span)；""(span) × "← Menú del dojo"(span)；""(span) × "Monedas del nivel 1: 1/4"(span)
  - 按鈕矮於 44px：button#lang-en.lang-btn h=24 "EN"；button#lang-zh.lang-btn h=24 "中文"；button#lang-es.lang-btn.active h=24 "ES"；button h=35 "🏠"；div.jok-astar-cell.astar-closed h=42 "🚚"；div.jok-astar-cell.astar-closed h=42 "1, 0"
- 18 「預測」過關（9/10）：+1 金幣，「下一關：比賽」（截圖 ../level1/es412-problem-18-predict-pass.png）
  - 文字疊在一起："Esta prueba solo mira las primeras 10 ca"(span) × "← Menú del dojo"(span)；"Esta prueba solo mira las primeras 10 ca"(span) × "Monedas del nivel 1: 2/4"(span)；"Monedas ahora: 2."(span) × "Carrera ya está desbloqueado."(span)；""(span) × "▶ Muéstrame cómo"(span)
  - 按鈕矮於 44px：button#lang-en.lang-btn h=24 "EN"；button#lang-zh.lang-btn h=24 "中文"；button#lang-es.lang-btn.active h=24 "ES"；button h=35 "🏠"；div.jok-astar-cell.astar-closed h=42 "🚚"；div.jok-astar-cell.astar-closed h=42 "1, 0"
- 19 「比賽」第一次進入：AI 先演一次自己的路（金色路線）
  - 按鈕矮於 44px：button#lang-en.lang-btn h=24 "EN"；button#lang-zh.lang-btn h=24 "中文"；button#lang-es.lang-btn.active h=24 "ES"；button h=35 "🏠"；button.btn.btn-secondary h=35 "← Menú"；button#astar-think-btn.btn.btn-secondary h=39 "Mira cómo piensa la IA"
  - 沒翻譯候選：英文？「🚚 Level 1: A* Search」 span.font-bold.text-sm
- 20 「比賽」換你：經過阿嬤家再送到終點，步數不超過 A*
  - 按鈕矮於 44px：button#lang-en.lang-btn h=24 "EN"；button#lang-zh.lang-btn h=24 "中文"；button#lang-es.lang-btn.active h=24 "ES"；button h=35 "🏠"；button.btn.btn-secondary h=35 "← Menú"；button#astar-think-btn.btn.btn-secondary h=39 "Mira cómo piensa la IA"
  - 沒翻譯候選：英文？「🚚 Level 1: A* Search」 span.font-bold.text-sm
- 21 「比賽」按「看 AI 怎麼想」：AI 的路線再演一次（不動玩家位置）
  - 按鈕矮於 44px：button#lang-en.lang-btn h=24 "EN"；button#lang-zh.lang-btn h=24 "中文"；button#lang-es.lang-btn.active h=24 "ES"；button h=35 "🏠"；button.btn.btn-secondary h=35 "← Menú"；button#astar-think-btn.btn.btn-secondary h=39 "Mira cómo piensa la IA"
  - 沒翻譯候選：英文？「🚚 Level 1: A* Search」 span.font-bold.text-sm
- 22 「比賽」過關：成績卡、+1 金幣、靜心之門鈕、加碼「調」（截圖 ../level1/es412-problem-22-race-result.png）
  - 文字疊在一起："Prueba de carrera superada. +1 moneda"(span) × "Monedas ahora: 3."(span)；"Monedas ahora: 3."(span) × "Ajustar ya está desbloqueado."(span)
  - 按鈕矮於 44px：button#lang-en.lang-btn h=24 "EN"；button#lang-zh.lang-btn h=24 "中文"；button#lang-es.lang-btn.active h=24 "ES"；button h=35 "🏠"；button.btn.btn-secondary h=35 "← Menú"；button#astar-think-btn.btn.btn-secondary h=39 "Mira cómo piensa la IA"
  - 沒翻譯候選：英文？「🚚 Level 1: A* Search」 span.font-bold.text-sm
- 23 靜心之門開啟：呼吸環開始（深呼吸…）、靜思語卡、前往第二關、回道場、回首頁
  - 按鈕矮於 44px：button#lang-en.lang-btn h=24 "EN"；button#lang-zh.lang-btn h=24 "中文"；button#lang-es.lang-btn.active h=24 "ES"；button h=35 "🏠"；button#continue-btn.btn.btn-primary h=43 "Ir al nivel 2 →"；button.btn.btn-secondary h=43 "Volver al dojo"
  - 沒翻譯候選：英文？「「To willingly undergo hardships for the sake of ot」 p.text-lg.font-bold
- 24 靜心之門三次呼吸結束：呼吸環變成 🙏
  - 按鈕矮於 44px：button#lang-en.lang-btn h=24 "EN"；button#lang-zh.lang-btn h=24 "中文"；button#lang-es.lang-btn.active h=24 "ES"；button h=35 "🏠"；button#continue-btn.btn.btn-primary h=43 "Ir al nivel 2 →"；button.btn.btn-secondary h=43 "Volver al dojo"
  - 沒翻譯候選：英文？「「To willingly undergo hardships for the sake of ot」 p.text-lg.font-bold
- 25 回到道場選單：金幣 3/4，出現「前往第二關」（截圖 ../level1/es412-problem-25-menu-after-race.png）
  - 文字疊在一起："Cada prueba da una moneda solo la primer"(span) × "Supera Carrera para llegar al Portal de "(span)；"Principiante"(span) × "Empieza aquí"(span)；"Avanzado"(span) × "Se abre con 1 moneda"(span)；"Avanzado"(span) × "Se abre con 2 monedas"(span)
  - 按鈕矮於 44px：button#lang-en.lang-btn h=24 "EN"；button#lang-zh.lang-btn h=24 "中文"；button#lang-es.lang-btn.active h=24 "ES"；button h=35 "🏠"
- 26 「調」第一次進入：AI 示範 w=0 和 w=1 的差別（滑桿先鎖住）（截圖 ../level1/es412-problem-26-tune-demo.png）
  - 文字疊在一起："👉 Ajustas el peso w. Después de pulsar "(span) × "← Menú del dojo"(span)；"👉 Ajustas el peso w. Después de pulsar "(span) × "Monedas del nivel 1: 3/4"(span)
  - 按鈕矮於 44px：button#lang-en.lang-btn h=24 "EN"；button#lang-zh.lang-btn h=24 "中文"；button#lang-es.lang-btn.active h=24 "ES"；button h=35 "🏠"
- 27 「調」換你：選 w，按執行（看不到 E、C）（截圖 ../level1/es412-problem-27-tune-your-turn.png）
  - 文字疊在一起："👉 Ajustas el peso w. Después de pulsar "(span) × "← Menú del dojo"(span)；"👉 Ajustas el peso w. Después de pulsar "(span) × "Monedas del nivel 1: 3/4"(span)
  - 按鈕矮於 44px：button#lang-en.lang-btn h=24 "EN"；button#lang-zh.lang-btn h=24 "中文"；button#lang-es.lang-btn.active h=24 "ES"；button h=35 "🏠"
- 28 「調」選錯 w：說明哪裡不夠，「下一張地圖」，和「直接前往第二關」（截圖 ../level1/es412-problem-28-tune-wrong.png）
  - 文字疊在一起："👉 Ajustas el peso w. Después de pulsar "(span) × "← Menú del dojo"(span)；"👉 Ajustas el peso w. Después de pulsar "(span) × "Monedas del nivel 1: 3/4"(span)
  - 按鈕矮於 44px：button#lang-en.lang-btn h=24 "EN"；button#lang-zh.lang-btn h=24 "中文"；button#lang-es.lang-btn.active h=24 "ES"；button h=35 "🏠"
- 29 「調」第一張地圖過了：再一張（截圖 ../level1/es412-problem-29-tune-round1.png）
  - 文字疊在一起："👉 Ajustas el peso w. Después de pulsar "(span) × "← Menú del dojo"(span)；"👉 Ajustas el peso w. Después de pulsar "(span) × "Monedas del nivel 1: 3/4"(span)
  - 按鈕矮於 44px：button#lang-en.lang-btn h=24 "EN"；button#lang-zh.lang-btn h=24 "中文"；button#lang-es.lang-btn.active h=24 "ES"；button h=35 "🏠"
- 30 「調」過關：+1 金幣，四關全過，「前往第二關 →」（截圖 ../level1/es412-problem-30-tune-pass.png）
  - 文字疊在一起："👉 Ajustas el peso w. Después de pulsar "(span) × "← Menú del dojo"(span)；"👉 Ajustas el peso w. Después de pulsar "(span) × "Monedas del nivel 1: 4/4"(span)
  - 按鈕矮於 44px：button#lang-en.lang-btn h=24 "EN"；button#lang-zh.lang-btn h=24 "中文"；button#lang-es.lang-btn.active h=24 "ES"；button h=35 "🏠"
- 31 道場選單：金幣 4/4、大師徽章（截圖 ../level1/es412-problem-31-menu-master.png）
  - 文字疊在一起："Cada prueba da una moneda solo la primer"(span) × "Supera Carrera para llegar al Portal de "(span)；"Principiante"(span) × "Empieza aquí"(span)；"Avanzado"(span) × "Se abre con 1 moneda"(span)；"Avanzado"(span) × "Se abre con 2 monedas"(span)
  - 按鈕矮於 44px：button#lang-en.lang-btn h=24 "EN"；button#lang-zh.lang-btn h=24 "中文"；button#lang-es.lang-btn.active h=24 "ES"；button h=35 "🏠"
- 32 過完第一關回首頁：L1 卡顯示「已完成」，金幣 4
  - 沒翻譯候選：中文「繁中」 button
- 載入失敗：
  - /level1/welcome_mp3.mp3 net::ERR_ABORTED
  - /level1/meditation.mp3 net::ERR_ABORTED


## 走查時記下的事

- 六次走查（zh/en/es × 390/412）都從示範走到靜心之門、再走完「調參」、回首頁，每次 32 個畫面；console 沒有錯誤。載入失敗只有 welcome_mp3.mp3、meditation.mp3 的 net::ERR_ABORTED，是換頁時中斷音樂串流（走查換頁造成），不算錯誤。
- 四個考驗的金幣都照規則給（破 1、預測 2、競速 3、調參 4；答錯、沒路時不給）（實玩，localStorage jok_progress）。
- 示範第三幕的格子、比賽的格子都是用 tap 點格子（JS click）走的，每一格都有前進（實玩）。「調參」的滑桿沒辦法用 tap 拖，改用程式設 value 並送 input 事件，再按真正的「跑 A*」鈕。
- **死按鈕（實測）**：控制列的 ✓「完成」(#complete-btn) 帶 class hidden，但 `.ctrl-btn{display:flex}` 蓋過 Tailwind 的 `.hidden`，所以一直看得到（截圖 01–07、19–22 底部綠色 ✓）。示範結算時按它沒有反應（canEnterPortico 為 false，畫面不變）。
- **固定元素蓋住內容（實測，遊戲自己捲到的位置）**：比賽過關後（22 race-result），右上角固定的「A*：N 步／你：N 步」框和 🏠 鈕蓋住「本次評星：2/3 · 最佳」和兩星說明；底部固定的「← 道場選單／第一關金幣」列蓋住控制列的 ↻ ✓ 🔊。調參三個結果畫面 🏠 蓋住「👉 要調的是權重 w…」那一行開頭。玩家可以自己捲開。
- 整頁截圖裡底部固定列會出現在頁面中段（例如 18 predict-pass 蓋到「金幣現在：2 枚。」），那是整頁截圖把固定元素畫在第一屏位置造成的；在遊戲自己的捲動位置下沒有蓋到過關訊息。
- 量測「文字疊在一起」大多是同一段裡相鄰的 inline span 換行（例如選單說明兩句、卡片上的「進階 · 集滿 1 枚開啟」），或是底部固定列，不是真的疊字。
- 小觸控目標（量測）：右上語言鈕高 24px，🏠 高 35px，標題列「← 選單」高 35px；390 寬時地圖格子 39–43px。
- 西文：標題列「🚚 Level 1: A* Search」在三種語言都是英文（西文量測抓到）。靜心之門靜思語卡：西文主行是英文、下一行西文「(traducción no oficial)」；英文第二行是中文原文。這是 12/13 定案的做法，不是漏翻。
- **跨關語言（實測）**：從第一關（英文或西文）按靜心之門「前往第二關」，第二關一律用中文開（currentLang=zh，第二關不讀 localStorage jok-lang）。
- 回首頁後 L1 卡顯示「已完成」，金幣 4（實測）。
