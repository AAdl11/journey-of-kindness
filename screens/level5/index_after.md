# 第五關 after 截圖（丁段 b 組，分支 ding-b）

- 伺服器 http://127.0.0.1:8772 serves /home/user/wt-ding-b（af8d000 之後的 b 組 commit）。走法和 index.md 相同（同一支走查腳本、同樣固定亂數），畫面編號一致。
- 「和改前不同」一欄：拿這次畫面上看得到的句子跟改前走查（/home/user/hb/walk/json）比，列出新出現的句子（最多 3 句，各截 70 字）。改前走查早於走查修正的 commit，所以也會列出那些 commit 改到的畫面。動態數字（分數、金幣提示）不同也會出現。
- 西文 390 只量測：沒有橫向超出、沒有文字被裁。量測檔 /home/user/hb/ding/b/json/L5_es_390.json。

- 這一輪 b 組改到的畫面：01–02（英文 Score: good decisions…、Previous Level）、03 起選人畫面（Chance of needing care、Community Garden、Apartment Entrance）、08、13、18、29–30、34 結果卡英文、21–23、33 陳奶奶最後一句英西補上第二句。中文畫面這一關沒有改。

| # | 畫面 | 怎麼走到的 | 中文 | 英文 | 和改前不同（中／英） |
|---|---|---|---|---|---|
| 01 | 開場（剛載入，還沒按語言） | 開 level5/index.html；首頁已設 jok-lang=zh，沒有按任何鈕 | ![](zh-after-01-loaded.png) | ![](en-after-01-loaded.png) | 中：沒有<br>英：「Level 5: Bayesian Network」<br>「Circle of Care」<br>「Bayview-Hunters Point Community」 |
| 02 | 開場（已切換語言） | 按右上角語言鈕 | ![](zh-after-02-intro.png) | ![](en-after-02-intro.png) | 中：沒有<br>英：「⭐ Score : good decisions earn points!」<br>「⬅️ Previous Level」 |
| 03 | 選人畫面（第 1 回合，還沒選） | 按「開始遊戲」 | ![](zh-after-03-game-start.png) | ![](en-after-03-game-start.png) | 中：沒有<br>英：「Apartment Entrance」<br>「Community Garden」<br>「Chance of needing care」 |
| 04 | 第一位拜訪 Johnson 先生：選好的選人畫面＋貝氏網路面板 | 重新載入、按語言鈕、按「開始遊戲」；點 Johnson 先生 的卡片 | ![](zh-after-04-johnson-select.png) | ![](en-after-04-johnson-select.png) | 中：沒有<br>英：「Apartment Entrance」<br>「Community Garden」<br>「Chance of needing care」 |
| 05 | 拜訪 Johnson 先生：第一句對話 | 按「拜訪選中的鄰居」 | ![](zh-after-05-johnson-visit.png) | ![](en-after-05-johnson-visit.png) | 中：沒有<br>英：沒有 |
| 06 | Johnson 先生：預測題（機率會怎麼變） | 一直按「繼續」到對話講完 | ![](zh-after-06-johnson-q.png) | ![](en-after-06-johnson-q.png) | 中：「🔮 先猜：加上剛才聽到的事，網路算 Johnson 先生需要關懷的機率會怎麼變？」<br>英：沒有 |
| 07 | Johnson 先生：預測題回饋（答對） | 選「up」（網路算出的答案） | ![](zh-after-07-johnson-fb.png) | ![](en-after-07-johnson-fb.png) | 中：「🔮 先猜：加上剛才聽到的事，網路算 Johnson 先生需要關懷的機率會怎麼變？」<br>英：沒有 |
| 08 | Johnson 先生：結果卡（含灰色「網路量不到」框） | 按預測題的「繼續」 | ![](zh-after-08-johnson-result.png) | ![](en-after-08-johnson-result.png) | 中：沒有<br>英：「P(NeedsCare \| Evidence) was low. But some evidence is invisible.」 |
| 09 | 第一位拜訪 Maria：選好的選人畫面＋貝氏網路面板 | 重新載入、按語言鈕、按「開始遊戲」；點 Maria 的卡片 | ![](zh-after-09-maria-select.png) | ![](en-after-09-maria-select.png) | 中：沒有<br>英：「Apartment Entrance」<br>「Community Garden」<br>「Chance of needing care」 |
| 10 | 拜訪 Maria：第一句對話 | 按「拜訪選中的鄰居」 | ![](zh-after-10-maria-visit.png) | ![](en-after-10-maria-visit.png) | 中：沒有<br>英：「Apartment Entrance」 |
| 11 | Maria：預測題（機率會怎麼變） | 一直按「繼續」到對話講完 | ![](zh-after-11-maria-q.png) | ![](en-after-11-maria-q.png) | 中：沒有<br>英：「Apartment Entrance」 |
| 12 | Maria：預測題回饋（答錯） | 選「up」（故意選錯） | ![](zh-after-12-maria-fb.png) | ![](en-after-12-maria-fb.png) | 中：沒有<br>英：「Apartment Entrance」 |
| 13 | Maria：結果卡 | 按預測題的「繼續」 | ![](zh-after-13-maria-result.png) | ![](en-after-13-maria-result.png) | 中：沒有<br>英：「Apartment Entrance」<br>「A high probability does not always mean you need to step in.」 |
| 14 | 第一位拜訪 Tane：選好的選人畫面＋貝氏網路面板 | 重新載入、按語言鈕、按「開始遊戲」；點 Tane 的卡片 | ![](zh-after-14-tane-select.png) | ![](en-after-14-tane-select.png) | 中：沒有<br>英：「Apartment Entrance」<br>「Community Garden」<br>「Chance of needing care」 |
| 15 | 拜訪 Tane：第一句對話 | 按「拜訪選中的鄰居」 | ![](zh-after-15-tane-visit.png) | ![](en-after-15-tane-visit.png) | 中：沒有<br>英：沒有 |
| 16 | Tane：預測題（機率會怎麼變） | 一直按「繼續」到對話講完 | ![](zh-after-16-tane-q.png) | ![](en-after-16-tane-q.png) | 中：沒有<br>英：沒有 |
| 17 | Tane：預測題回饋（答錯） | 選「up」（故意選錯） | ![](zh-after-17-tane-fb.png) | ![](en-after-17-tane-fb.png) | 中：沒有<br>英：沒有 |
| 18 | Tane：結果卡 | 按預測題的「繼續」 | ![](zh-after-18-tane-result.png) | ![](en-after-18-tane-result.png) | 中：沒有<br>英：「You found someone who wants to help others!」 |
| 19 | 第一位拜訪 陳奶奶：選好的選人畫面＋貝氏網路面板 | 重新載入、按語言鈕、按「開始遊戲」；點 陳奶奶 的卡片 | ![](zh-after-19-chen-select.png) | ![](en-after-19-chen-select.png) | 中：沒有<br>英：「Apartment Entrance」<br>「Community Garden」<br>「Chance of needing care」 |
| 20 | 拜訪 陳奶奶：第一句對話 | 按「拜訪選中的鄰居」 | ![](zh-after-20-chen-visit.png) | ![](en-after-20-chen-visit.png) | 中：沒有<br>英：「Community Garden」 |
| 21 | 陳奶奶：預測題（機率會怎麼變） | 一直按「繼續」到對話講完 | ![](zh-after-21-chen-q.png) | ![](en-after-21-chen-q.png) | 中：沒有<br>英：「Community Garden」<br>「"Thank you for listening. No one has talked with me in a long time."」 |
| 22 | 陳奶奶：預測題回饋（答錯） | 選「down」（故意選錯） | ![](zh-after-22-chen-fb.png) | ![](en-after-22-chen-fb.png) | 中：沒有<br>英：「Community Garden」<br>「"Thank you for listening. No one has talked with me in a long time."」 |
| 23 | 陳奶奶：結果卡（含灰色「網路量不到」框） | 按預測題的「繼續」 | ![](zh-after-23-chen-result.png) | ![](en-after-23-chen-result.png) | 中：沒有<br>英：「Community Garden」<br>「"Thank you for listening. No one has talked with me in a long time."」 |
| 24 | 第一位拜訪 Devon：選好的選人畫面＋貝氏網路面板 | 重新載入、按語言鈕、按「開始遊戲」；點 Devon 的卡片 | ![](zh-after-24-devon-select.png) | ![](en-after-24-devon-select.png) | 中：沒有<br>英：「Apartment Entrance」<br>「Community Garden」<br>「Chance of needing care」 |
| 25 | Devon：展開「網路結構與機率表」 | 點貝氏網路面板下方的展開列 | ![](zh-after-25-devon-cpt.png) | ![](en-after-25-devon-cpt.png) | 中：沒有<br>英：「Apartment Entrance」<br>「Community Garden」<br>「Chance of needing care」 |
| 26 | 拜訪 Devon：第一句對話 | 再點 Tane 的卡片（第二位），按「拜訪選中的鄰居」 | ![](zh-after-26-devon-visit.png) | ![](en-after-26-devon-visit.png) | 中：沒有<br>英：沒有 |
| 27 | Devon：預測題（機率會怎麼變） | 一直按「繼續」到對話講完 | ![](zh-after-27-devon-q.png) | ![](en-after-27-devon-q.png) | 中：沒有<br>英：沒有 |
| 28 | Devon：預測題回饋（答錯） | 選「down」（故意選錯） | ![](zh-after-28-devon-fb.png) | ![](en-after-28-devon-fb.png) | 中：沒有<br>英：沒有 |
| 29 | Devon：結果卡 | 按預測題的「繼續」 | ![](zh-after-29-devon-result.png) | ![](en-after-29-devon-result.png) | 中：沒有<br>英：「You were the first to reach out.」 |
| 30 | 第 1 回合第二位（Tane）：結果卡，沒有預測題 | Devon 結果卡按「繼續」，Tane 對話一直按「繼續」 | ![](zh-after-30-tane-2nd-result.png) | ![](en-after-30-tane-2nd-result.png) | 中：沒有<br>英：「You found someone who wants to help others!」 |
| 31 | 第 2 回合選人（已拜訪的標「已依拜訪更新」；Johnson 用「還是要拜訪」） | Tane 結果卡按「繼續」；按 Johnson 卡上的「還是要拜訪」，再點 Maria | ![](zh-after-31-r2-select.png) | ![](en-after-31-r2-select.png) | 中：沒有<br>英：「Apartment Entrance」<br>「Community Garden」<br>「Chance of needing care」 |
| 32 | 第 3 回合選人 | 第 2 回合兩位的對話和結果卡一路按「繼續」；點陳奶奶、Devon | ![](zh-after-32-r3-select.png) | ![](en-after-32-r3-select.png) | 中：沒有<br>英：「Apartment Entrance」<br>「Community Garden」<br>「Chance of needing care」 |
| 33 | 第 3 回合陳奶奶：結果卡 | 對話一路按「繼續」 | ![](zh-after-33-r3-chen-result.png) | ![](en-after-33-r3-chen-result.png) | 中：沒有<br>英：「Community Garden」<br>「"Thank you for listening. No one has talked with me in a long time."」 |
| 34 | 第 3 回合再訪 Devon：結果卡（沒有新證據） | 陳奶奶結果卡按「繼續」，Devon 對話一路按「繼續」 | ![](zh-after-34-r3-devon-result.png) | ![](en-after-34-r3-devon-result.png) | 中：沒有<br>英：「You were the first to reach out.」 |
| 35 | 靜心之門（結局）：剛進來 | Devon 結果卡按「繼續」（第 3 回合結束） | ![](zh-after-35-ending-start.png) | ![](en-after-35-ending-start.png) | 中：沒有<br>英：沒有 |
| 36 | 靜心之門（結局）：倒數結束 | 等倒數跑完（約 7 秒） | ![](zh-after-36-ending.png) | ![](en-after-36-ending.png) | 中：沒有<br>英：沒有 |

## 西文 390 量測

- 沒有橫向超出、沒有文字被裁。
- 量測時因「文字疊在一起」（浮動的金幣提示、彈窗蓋住底下頁面，改前也有）自動存的圖：![](es390-after-problem-06-johnson-q.png) ![](es390-after-problem-07-johnson-fb.png) ![](es390-after-problem-08-johnson-result.png) ![](es390-after-problem-11-maria-q.png) ![](es390-after-problem-12-maria-fb.png) ![](es390-after-problem-13-maria-result.png) ![](es390-after-problem-16-tane-q.png) ![](es390-after-problem-17-tane-fb.png) ![](es390-after-problem-18-tane-result.png) ![](es390-after-problem-21-chen-q.png) ![](es390-after-problem-22-chen-fb.png) ![](es390-after-problem-23-chen-result.png) ![](es390-after-problem-27-devon-q.png) ![](es390-after-problem-28-devon-fb.png) ![](es390-after-problem-29-devon-result.png) ![](es390-after-problem-30-tane-2nd-result.png) ![](es390-after-problem-33-r3-chen-result.png) ![](es390-after-problem-34-r3-devon-result.png)
