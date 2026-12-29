# home 走查（候選版 64e1afc）

中文和英文寬 390 截圖，每個畫面一張整頁截圖。西文 390 和三種語言 412 只自動量測，量到問題才截圖。

| # | 畫面 | 怎麼走到的 | 中文 | 英文 |
|---|---|---|---|---|
| 01 | 首頁開場：標題和校園地圖（還沒有字幕） | 開啟 index.html，約 1.5 秒 | ![](../home/zh-01-door-start.png) | ![](../home/en-01-door-start.png) |
| 02 | 字幕一：你的地圖 app 做的就是這件事，A* 開始走 | 開場約 3 秒後自動出現 | ![](../home/zh-02-caption-maps.png) | ![](../home/en-02-caption-maps.png) |
| 03 | 字幕二：放一個路障試試（地圖可以點） | 開場約 6 秒後自動出現 | ![](../home/zh-03-caption-drop.png) | ![](../home/en-03-caption-drop.png) |
| 04 | 放了一個路障後：重新找路，跳出「你剛剛跑了一次 A*」 | 點地圖格子 (3,5)（第 3 欄第 5 列）放路障 | ![](../home/zh-04-roadblock-toast.png) | ![](../home/en-04-roadblock-toast.png) |
| 05 | 把起點三面都堵住：沒有可走的路 | 再點起點上、下、右三格放路障 | ![](../home/zh-05-no-path.png) | ![](../home/en-05-no-path.png) |
| 06 | 轉場字幕：依據 Russell 與 Norvig《AIMA》第 3 章 | 移除路障後約 12 秒自動轉場 | ![](../home/zh-06-caption-book.png) | ![](../home/en-06-caption-book.png) |
| 07 | 轉場字幕：LPC AI 證書畢業生做的，留給下一屆 | 接著自動出現 | ![](../home/zh-07-caption-grad.png) | ![](../home/en-07-caption-grad.png) |
| 08 | 社區地圖：同一個演算法，真實的社區；終點換成 Garcia 阿嬤 | 轉場後自動出現，等 2.5 秒讓路線走完 | ![](../home/zh-08-neighborhood.png) | ![](../home/en-08-neighborhood.png) |
| 09 | 八個章節清單（捲到章節區） | 往下捲到「八個章節」 | ![](../home/zh-09-chapters.png) | ![](../home/en-09-chapters.png) |
| 10 | 頁尾：語言鈕、音樂鈕（按過一次）、這個遊戲的由來、GitHub、隱私說明 | 捲到頁尾，按一次「音樂」 | ![](../home/zh-10-footer-music.png) | ![](../home/en-10-footer-music.png) |
| 11 | 「這個遊戲的由來」影片對話框 | 按頁尾「這個遊戲的由來」 | ![](../home/zh-11-story-dialog.png) | ![](../home/en-11-story-dialog.png) |
| 12 | 按頁尾語言鈕切換後的首頁（先用另一種語言開，再按本語言） | 把語言存成 英文 重開，按頁尾「繁中」 | ![](../home/zh-12-lang-switched.png) | ![](../home/en-12-lang-switched.png) |

## 量到的問題

### zh 390

- 載入失敗：
  - /intro.mp4 net::ERR_ABORTED
  - /assets/audio/welcome_mp3.mp3 net::ERR_ABORTED

### en 390

- 01 首頁開場：標題和校園地圖（還沒有字幕）
  - 沒翻譯候選：中文「繁中」 button
- 02 字幕一：你的地圖 app 做的就是這件事，A* 開始走
  - 沒翻譯候選：中文「繁中」 button
- 03 字幕二：放一個路障試試（地圖可以點）
  - 沒翻譯候選：中文「繁中」 button
- 04 放了一個路障後：重新找路，跳出「你剛剛跑了一次 A*」
  - 沒翻譯候選：中文「繁中」 button
- 05 把起點三面都堵住：沒有可走的路
  - 沒翻譯候選：中文「繁中」 button
- 06 轉場字幕：依據 Russell 與 Norvig《AIMA》第 3 章
  - 沒翻譯候選：中文「繁中」 button
- 07 轉場字幕：LPC AI 證書畢業生做的，留給下一屆
  - 沒翻譯候選：中文「繁中」 button
- 08 社區地圖：同一個演算法，真實的社區；終點換成 Garcia 阿嬤
  - 沒翻譯候選：中文「繁中」 button
- 09 八個章節清單（捲到章節區）
  - 沒翻譯候選：中文「繁中」 button
- 10 頁尾：語言鈕、音樂鈕（按過一次）、這個遊戲的由來、GitHub、隱私說明
  - 沒翻譯候選：中文「繁中」 button
- 11 「這個遊戲的由來」影片對話框
  - 文字疊在一起："L8 · Ch. 5 · Minimax · MCTS"(span.text-en) × "Close"(span.text-en)
  - 沒翻譯候選：中文「繁中」 button
- 12 按頁尾語言鈕切換後的首頁（先用另一種語言開，再按本語言）
  - 沒翻譯候選：中文「繁中」 button
- 載入失敗：
  - /intro.mp4 net::ERR_ABORTED
  - /assets/audio/welcome_mp3.mp3 net::ERR_ABORTED

### es 390

- 01 首頁開場：標題和校園地圖（還沒有字幕）
  - 沒翻譯候選：中文「繁中」 button
- 02 字幕一：你的地圖 app 做的就是這件事，A* 開始走
  - 沒翻譯候選：中文「繁中」 button
- 03 字幕二：放一個路障試試（地圖可以點）
  - 沒翻譯候選：中文「繁中」 button
- 04 放了一個路障後：重新找路，跳出「你剛剛跑了一次 A*」
  - 沒翻譯候選：中文「繁中」 button
- 05 把起點三面都堵住：沒有可走的路
  - 沒翻譯候選：中文「繁中」 button
- 06 轉場字幕：依據 Russell 與 Norvig《AIMA》第 3 章
  - 沒翻譯候選：中文「繁中」 button
- 07 轉場字幕：LPC AI 證書畢業生做的，留給下一屆
  - 沒翻譯候選：中文「繁中」 button
- 08 社區地圖：同一個演算法，真實的社區；終點換成 Garcia 阿嬤
  - 沒翻譯候選：中文「繁中」 button
- 09 八個章節清單（捲到章節區）
  - 沒翻譯候選：中文「繁中」 button
- 10 頁尾：語言鈕、音樂鈕（按過一次）、這個遊戲的由來、GitHub、隱私說明
  - 沒翻譯候選：中文「繁中」 button
- 11 「這個遊戲的由來」影片對話框
  - 沒翻譯候選：中文「繁中」 button
- 12 按頁尾語言鈕切換後的首頁（先用另一種語言開，再按本語言）
  - 沒翻譯候選：中文「繁中」 button
- 載入失敗：
  - /intro.mp4 net::ERR_ABORTED
  - /assets/audio/welcome_mp3.mp3 net::ERR_ABORTED

### zh 412

- 載入失敗：
  - /intro.mp4 net::ERR_ABORTED
  - /assets/audio/welcome_mp3.mp3 net::ERR_ABORTED

### en 412

- 01 首頁開場：標題和校園地圖（還沒有字幕）
  - 沒翻譯候選：中文「繁中」 button
- 02 字幕一：你的地圖 app 做的就是這件事，A* 開始走
  - 沒翻譯候選：中文「繁中」 button
- 03 字幕二：放一個路障試試（地圖可以點）
  - 沒翻譯候選：中文「繁中」 button
- 04 放了一個路障後：重新找路，跳出「你剛剛跑了一次 A*」
  - 沒翻譯候選：中文「繁中」 button
- 05 把起點三面都堵住：沒有可走的路
  - 沒翻譯候選：中文「繁中」 button
- 06 轉場字幕：依據 Russell 與 Norvig《AIMA》第 3 章
  - 沒翻譯候選：中文「繁中」 button
- 07 轉場字幕：LPC AI 證書畢業生做的，留給下一屆
  - 沒翻譯候選：中文「繁中」 button
- 08 社區地圖：同一個演算法，真實的社區；終點換成 Garcia 阿嬤
  - 沒翻譯候選：中文「繁中」 button
- 09 八個章節清單（捲到章節區）
  - 沒翻譯候選：中文「繁中」 button
- 10 頁尾：語言鈕、音樂鈕（按過一次）、這個遊戲的由來、GitHub、隱私說明
  - 沒翻譯候選：中文「繁中」 button
- 11 「這個遊戲的由來」影片對話框
  - 沒翻譯候選：中文「繁中」 button
- 12 按頁尾語言鈕切換後的首頁（先用另一種語言開，再按本語言）
  - 沒翻譯候選：中文「繁中」 button
- 載入失敗：
  - /intro.mp4 net::ERR_ABORTED
  - /assets/audio/welcome_mp3.mp3 net::ERR_ABORTED

### es 412

- 01 首頁開場：標題和校園地圖（還沒有字幕）
  - 沒翻譯候選：中文「繁中」 button
- 02 字幕一：你的地圖 app 做的就是這件事，A* 開始走
  - 沒翻譯候選：中文「繁中」 button
- 03 字幕二：放一個路障試試（地圖可以點）
  - 沒翻譯候選：中文「繁中」 button
- 04 放了一個路障後：重新找路，跳出「你剛剛跑了一次 A*」
  - 沒翻譯候選：中文「繁中」 button
- 05 把起點三面都堵住：沒有可走的路
  - 沒翻譯候選：中文「繁中」 button
- 06 轉場字幕：依據 Russell 與 Norvig《AIMA》第 3 章
  - 沒翻譯候選：中文「繁中」 button
- 07 轉場字幕：LPC AI 證書畢業生做的，留給下一屆
  - 沒翻譯候選：中文「繁中」 button
- 08 社區地圖：同一個演算法，真實的社區；終點換成 Garcia 阿嬤
  - 沒翻譯候選：中文「繁中」 button
- 09 八個章節清單（捲到章節區）
  - 沒翻譯候選：中文「繁中」 button
- 10 頁尾：語言鈕、音樂鈕（按過一次）、這個遊戲的由來、GitHub、隱私說明
  - 沒翻譯候選：中文「繁中」 button
- 11 「這個遊戲的由來」影片對話框（截圖 ../home/es412-problem-11-story-dialog.png）
  - 文字疊在一起："L8 · Cap. 5 · Minimax · MCTS"(span.text-es) × "Cerrar"(span.text-es)
  - 沒翻譯候選：中文「繁中」 button
- 12 按頁尾語言鈕切換後的首頁（先用另一種語言開，再按本語言）
  - 沒翻譯候選：中文「繁中」 button
- 載入失敗：
  - /intro.mp4 net::ERR_ABORTED
  - /assets/audio/welcome_mp3.mp3 net::ERR_ABORTED


## 走查時記下的事

- 六次走查（zh/en/es × 390/412）都走得完 12 個畫面；console 沒有錯誤。
- 載入失敗只有 /intro.mp4 和 /assets/audio/welcome_mp3.mp3 的 net::ERR_ABORTED：是走查自己關掉影片對話框、重開頁面時中斷串流造成的。影片實際有載入（readyState 4），音樂鈕按下後 aria-pressed=true、音樂在播。不算錯誤。
- 地圖格子點了會放路障、再點會移除；起點三面堵住會出「沒有可走的路」；移除後約 12 秒自動轉場到社區地圖（實玩）。
- 頁尾語言鈕：用另一種語言存檔重開，再按本語言鈕，標題和 localStorage jok-lang 都切換成功（實測）。
- 量測的「沒翻譯候選：繁中」是語言鈕本身的標籤，不是漏翻；11 號「文字疊在一起：L8 … × Close/Cerrar」是影片對話框蓋在章節卡上（正常的對話框），不是排版錯。
- 沒有量到橫向超出、文字被裁、按鈕矮於 44px。
- 語言鈕在頁尾，不會蓋到內容。
