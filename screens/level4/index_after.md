# 第四關 after 截圖（丁段 b 組，分支 ding-b）

- 伺服器 http://127.0.0.1:8772 serves /home/user/wt-ding-b（af8d000 之後的 b 組 commit）。走法和 index.md 相同（同一支走查腳本、同樣固定亂數），畫面編號一致。
- 「和改前不同」一欄：拿這次畫面上看得到的句子跟改前走查（/home/user/hb/walk/json）比，列出新出現的句子（最多 3 句，各截 70 字）。改前走查早於走查修正的 commit，所以也會列出那些 commit 改到的畫面。動態數字（分數、金幣提示）不同也會出現。
- 西文 390 只量測：沒有橫向超出、沒有文字被裁。量測檔 /home/user/hb/ding/b/json/L4_es_390.json。

- 這一輪 b 組改到的畫面：每個遊戲畫面（難度「更多危險」三語、英西標題與副標、圖例括號寫法）、04 證明視窗（「比對了 101 對子句」三語、英西半形冒號、¬P (no danger)）、16（Previous Level）。分數（丁一 1）：09 重新載入後 ⭐ 1200；12 從選單進 6×6 時分數歸回 1200，救援後是 1306（改前同一步是 1416 = 上一局 1310 + 30 + 76）。

| # | 畫面 | 怎麼走到的 | 中文 | 英文 | 和改前不同（中／英） |
|---|---|---|---|---|---|
| 01 | 剛載入（還沒按語言） | 開 level4/index.html；首頁已設 jok-lang=zh，沒有按任何鈕；jok_progress 清空（0 枚金幣） | ![](zh-after-01-loaded.png) | ![](en-after-01-loaded.png) | 中：「更多危險」<br>英：「← Menu」<br>「🏕️ Level 4: Knowledge-Based Agent」<br>「Explore the RV Park safely and find the families who need help」 |
| 02 | 4×4 地圖起點（0 枚金幣，6×6 上鎖） | 按右上角語言鈕 | ![](zh-after-02-map-start.png) | ![](en-after-02-map-start.png) | 中：「更多危險」<br>英：「🏕️ Level 4: Knowledge-Based Agent」<br>「Explore the RV Park safely and find the families who need help」<br>「More Hazards」 |
| 03 | 按難度列的「6×6 耐力」：上鎖提示 | 0 枚金幣時按難度列「6×6 · 耐力」 | ![](zh-after-03-diff6-locked.png) | ![](en-after-03-diff6-locked.png) | 中：「更多危險」<br>英：「🏕️ Level 4: Knowledge-Based Agent」<br>「Explore the RV Park safely and find the families who need help」<br>「More Hazards」 |
| 04 | 證明視窗：問 (1,2) 安全嗎（歸結＋反向／前向鏈結） | 按「歸結證明」鈕，再點格子 (1,2) | ![](zh-after-04-proof-modal.png) | ![](en-after-04-proof-modal.png) | 中：「更多危險」<br>「三個沒有都證明，所以不能說這一格安全。 · 比對了 101 對子句」<br>英：「🏕️ Level 4: Knowledge-Based Agent」<br>「Explore the RV Park safely and find the families who need help」<br>「More Hazards」 |
| 05 | 走第一步之後 | 關掉證明視窗、關掉證明模式，點相鄰格走第一步（路線由程式依世界位置算好，避開危險，只為走查） | ![](zh-after-05-move1.png) | ![](en-after-05-move1.png) | 中：「更多危險」<br>英：「🏕️ Level 4: Knowledge-Based Agent」<br>「Explore the RV Park safely and find the families who need help」<br>「More Hazards」 |
| 06 | 找到家庭（第二階段：護送回 (1,1)） | 繼續點格子走到家庭那一格 | ![](zh-after-06-family-found.png) | ![](en-after-06-family-found.png) | 中：「更多危險」<br>英：「🏕️ Level 4: Knowledge-Based Agent」<br>「Explore the RV Park safely and find the families who need help」<br>「More Hazards」 |
| 07 | 救援完成選單（這次拿到第 1 枚金幣，6×6 仍上鎖） | 點格子把家庭護送回 (1,1) | ![](zh-after-07-complete-menu-locked.png) | ![](en-after-07-complete-menu-locked.png) | 中：「更多危險」<br>英：「🏕️ Level 4: Knowledge-Based Agent」<br>「Explore the RV Park safely and find the families who need help」<br>「More Hazards」 |
| 08 | 在救援完成選單按「6×6 耐力挑戰」（上鎖）之後 | 選單裡按上鎖的「🧭 6×6 耐力挑戰」 | ![](zh-after-08-menu-endurance-locked.png) | ![](en-after-08-menu-endurance-locked.png) | 中：「更多危險」<br>「🎉 任務完成！ 📊 統計: • 步數: 6 • 安全格: 8 • 反向鏈結證出: 5 • 知識庫: 55 • 分數加分: +88」<br>「🎉 救援完成——接下來做什麼？」<br>英：「🏕️ Level 4: Knowledge-Based Agent」<br>「Explore the RV Park safely and find the families who need help」<br>「More Hazards」 |
| 09 | 重新載入：4 枚金幣，難度列的 6×6 不再上鎖 | 在 localStorage 的 jok_progress 另外設第二、三、五關的金幣（加上第四關剛拿的共 4 枚），重新載入，按語言鈕 | ![](zh-after-09-map-unlocked.png) | ![](en-after-09-map-unlocked.png) | 中：「更多危險」<br>英：「🏕️ Level 4: Knowledge-Based Agent」<br>「Explore the RV Park safely and find the families who need help」<br>「More Hazards」 |
| 10 | 6×6 耐力（從難度列進入） | 按難度列「6×6 · 耐力」 | ![](zh-after-10-board6-diff.png) | ![](en-after-10-board6-diff.png) | 中：「更多危險」<br>英：「🏕️ Level 4: Knowledge-Based Agent」<br>「Explore the RV Park safely and find the families who need help」<br>「More Hazards」 |
| 11 | 救援完成選單（4 枚金幣，6×6 已開） | 按「純邏輯」回 4×4，點格子救援一次 | ![](zh-after-11-complete-menu-unlocked.png) | ![](en-after-11-complete-menu-unlocked.png) | 中：「更多危險」<br>英：「🏕️ Level 4: Knowledge-Based Agent」<br>「Explore the RV Park safely and find the families who need help」<br>「More Hazards」 |
| 12 | 6×6 耐力（從救援完成選單進入） | 選單裡按「🧭 6×6 耐力挑戰」 | ![](zh-after-12-board6-menu.png) | ![](en-after-12-board6-menu.png) | 中：「⭐ 1200」<br>「更多危險」<br>英：「🏕️ Level 4: Knowledge-Based Agent」<br>「Explore the RV Park safely and find the families who need help」<br>「⭐ 1200」 |
| 13 | 6×6：找到家庭 | 在 6×6 點格子走到家庭 | ![](zh-after-13-board6-found.png) | ![](en-after-13-board6-found.png) | 中：「⭐ 1230」<br>「更多危險」<br>英：「🏕️ Level 4: Knowledge-Based Agent」<br>「Explore the RV Park safely and find the families who need help」<br>「⭐ 1230」 |
| 14 | 6×6 救援完成選單 | 在 6×6 把家庭護送回 (1,1) | ![](zh-after-14-complete-menu-6.png) | ![](en-after-14-complete-menu-6.png) | 中：「⭐ 1306」<br>「更多危險」<br>英：「🏕️ Level 4: Knowledge-Based Agent」<br>「Explore the RV Park safely and find the families who need help」<br>「⭐ 1306」 |
| 15 | 靜心之門：剛進來 | 選單裡按「🙏 進入靜心之門」 | ![](zh-after-15-portico-start.png) | ![](en-after-15-portico-start.png) | 中：沒有<br>英：「⬅️ Previous Level」 |
| 16 | 靜心之門：三次呼吸結束 | 等倒數跑完（約 12 秒） | ![](zh-after-16-portico-end.png) | ![](en-after-16-portico-end.png) | 中：沒有<br>英：「⬅️ Previous Level」 |

## 西文 390 量測

- 沒有橫向超出、沒有文字被裁。
- 量測時因「文字疊在一起」（浮動的金幣提示、彈窗蓋住底下頁面，改前也有）自動存的圖：![](es390-after-problem-04-proof-modal.png) ![](es390-after-problem-05-move1.png) ![](es390-after-problem-06-family-found.png) ![](es390-after-problem-07-complete-menu-locked.png) ![](es390-after-problem-08-menu-endurance-locked.png) ![](es390-after-problem-11-complete-menu-unlocked.png) ![](es390-after-problem-12-board6-menu.png) ![](es390-after-problem-13-board6-found.png) ![](es390-after-problem-14-complete-menu-6.png)
