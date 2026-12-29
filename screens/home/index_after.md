# home 改後截圖（丁段 a 組，分支 ding-a，從 af8d000 起的 7 個 commit 之後）

中文和英文寬 390 整頁截圖，檔名有 after。西文 390 只量測，量到問題才截圖（檔名 es390-after-problem-…）。原本的 index.md 和改前截圖沒動。
「和改前比」一欄：拿這次和改前（候選版 64e1afc 走查）畫面上取到的文字逐句比；寫「沒變」表示中英兩種語言畫面上的句子都一樣（版面可能因為走查修正而不同）。

| # | 畫面 | 怎麼走到的 | 中文 | 英文 | 和改前比 |
|---|---|---|---|---|---|
| 01 | 首頁開場：標題和校園地圖（還沒有字幕） | 開啟 index.html，約 1.5 秒 | ![](./zh-after-01-door-start.png) | ![](./en-after-01-door-start.png) | 沒變 |
| 02 | 字幕一：你的地圖 app 做的就是這件事，A* 開始走 | 開場約 3 秒後自動出現 | ![](./zh-after-02-caption-maps.png) | ![](./en-after-02-caption-maps.png) | zh：改前「你的地圖 app 做的就是這件事。」 → 改後「你的地圖 app 找路，用的也是這一類方法。」；en：改前「This is what your maps app is doing.」 → 改後「Your maps app finds routes with this kind of search.」 |
| 03 | 字幕二：放一個路障試試（地圖可以點） | 開場約 6 秒後自動出現 | ![](./zh-after-03-caption-drop.png) | ![](./en-after-03-caption-drop.png) | 沒變 |
| 04 | 放了一個路障後：重新找路，跳出「你剛剛跑了一次 A*」 | 點地圖格子 (3,5)（第 3 欄第 5 列）放路障 | ![](./zh-after-04-roadblock-toast.png) | ![](./en-after-04-roadblock-toast.png) | 沒變 |
| 05 | 把起點三面都堵住：沒有可走的路 | 再點起點上、下、右三格放路障 | ![](./zh-after-05-no-path.png) | ![](./en-after-05-no-path.png) | 沒變 |
| 06 | 轉場字幕：依據 Russell 與 Norvig《AIMA》第 3 章 | 移除路障後約 12 秒自動轉場 | ![](./zh-after-06-caption-book.png) | ![](./en-after-06-caption-book.png) | 沒變 |
| 07 | 轉場字幕：LPC AI 證書畢業生做的，留給下一屆 | 接著自動出現 | ![](./zh-after-07-caption-grad.png) | ![](./en-after-07-caption-grad.png) | 沒變 |
| 08 | 社區地圖：同一個演算法，真實的社區；終點換成 Garcia 阿嬤 | 轉場後自動出現，等 2.5 秒讓路線走完 | ![](./zh-after-08-neighborhood.png) | ![](./en-after-08-neighborhood.png) | 沒變 |
| 09 | 八個章節清單（捲到章節區） | 往下捲到「八個章節」 | ![](./zh-after-09-chapters.png) | ![](./en-after-09-chapters.png) | 沒變 |
| 10 | 頁尾：語言鈕、音樂鈕（按過一次）、這個遊戲的由來、GitHub、隱私說明 | 捲到頁尾，按一次「音樂」 | ![](./zh-after-10-footer-music.png) | ![](./en-after-10-footer-music.png) | 沒變 |
| 11 | 「這個遊戲的由來」影片對話框 | 按頁尾「這個遊戲的由來」 | ![](./zh-after-11-story-dialog.png) | ![](./en-after-11-story-dialog.png) | 沒變 |
| 12 | 按頁尾語言鈕切換後的首頁（先用另一種語言開，再按本語言） | 把語言存成 英文 重開，按頁尾「繁中」 | ![](./zh-after-12-lang-switched.png) | ![](./en-after-12-lang-switched.png) | 沒變 |

## 西文 390 量測

沒有量到橫向超出、文字被裁或文字疊在一起。
