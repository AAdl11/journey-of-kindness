# level8 after2 截圖（戊段 c 組，分支 wu-c）

中文和英文寬 390，每個畫面一張整頁截圖，伺服器 127.0.0.1:8783 serves /home/user/wt-wu-c（d471f8f 之後加上戊段 c 組的 commit）。走法和畫面編號跟 index.md 相同。
「跟丁段 after 比」：把畫面上抓到的文字和丁段 c 組的 after 那一套（index_after.md）逐句比。這一輪改的句子另見 /home/user/hb/ding/WU_TEXT_c.md。
整頁截圖會把固定在畫面上的列（頂端語言列、第八關底部「↻ 重新這一幕」）拍在頁面最上面那一屏的位置，不是手機實際捲動後看到的位置。

| # | 畫面 | 怎麼走到的 | 中文 | 英文 | 跟丁段 after 比 |
|---|---|---|---|---|---|
| 01 | 第八關封面：三幕介紹；頁底工程師視角按鈕（0 枚金幣） | 開啟 level8/index.html（localStorage 清空，0 枚金幣）；關卡打開時預設中文（不讀首頁存的語言），先點右上語言按鈕 | ![](zh-after2-01-intro.png) | ![](en-after2-01-intro.png) | 文字相同 |
| 02 | 0 枚金幣點工程師視角：顯示要 5 枚才開 | 封面點頁底「🔒 工程師視角」 | ![](zh-after2-02-engineer-locked-0.png) | ![](en-after2-02-engineer-locked-0.png) | 文字相同 |
| 03 | 4 枚金幣點工程師視角：仍鎖住，顯示目前 4 枚 | 用程式在 localStorage 的 jok_progress 放第二到五關各一枚金幣（共 4 枚），重新載入、點語言，再點「🔒 工程師視角」 | ![](zh-after2-03-engineer-locked-4.png) | ![](en-after2-03-engineer-locked-4.png) | 文字相同 |
| 04 | 30 秒說明（金幣標籤顯示 4） | 點「🌳 開始任務」 | ![](zh-after2-04-guide.png) | ![](en-after2-04-guide.png) | 文字相同 |
| 05 | 第一幕示範：AI 志工走一次陷阱路線 | 點說明頁的出發按鈕，第一次進第一幕會自動播示範，等 3.5 秒 | ![](zh-after2-05-demo.png) | ![](en-after2-05-demo.png) | 文字相同 |
| 06 | 第一幕：示範結束，輪到你（亮起的格子、服務、等待） | 等示範播完（約 12 秒） | ![](zh-after2-06-act1-turn.png) | ![](en-after2-06-act1-turn.png) | 文字相同 |
| 07 | 第一幕：測試機回合前先猜它會從哪裡出招 | 你走一步之後，出現預測按鈕 | ![](zh-after2-07-act1-predict.png) | ![](en-after2-07-act1-predict.png) | 文字相同 |
| 08 | 第一幕：猜完之後測試機出招的說明 | 預測點「🚧 封這條路」（沒有封路選項時點「⏭ 它會跳過」） | ![](zh-after2-08-act1-predict-result.png) | ![](en-after2-08-act1-predict-result.png) | 文字有變（中） |
| 09 | 第一幕結果：最急的人家平安了（+1 金幣，湊滿 5 枚） | 每個你的回合，用頁面自己的 L8_SEARCH.minimax 算出最好的一步，再點那個格子或按鈕；走到結局 | ![](zh-after2-09-act1-result.png) | ![](en-after2-09-act1-result.png) | 文字相同 |
| 10 | 完整的未來之樹（第一幕） | 結果視窗點「▶ 下一步：看整棵樹」 | ![](zh-after2-10-tree.png) | ![](en-after2-10-tree.png) | 文字相同 |
| 11 | 湊滿 5 枚後點工程師視角：打開（第一幕之後） | 在樹的畫面點頁底「工程師視角」（第一幕贏了之後共 5 枚） | ![](zh-after2-11-engineer-open-tree.png) | ![](en-after2-11-engineer-open-tree.png) | 文字相同 |
| 12 | 第二幕：三個分枝按鈕，猜哪一枝可以跳過 | 點「✂️ 第二幕：想得更快」 | ![](zh-after2-12-act2.png) | ![](en-after2-12-act2.png) | 文字相同 |
| 13 | 第二幕：剪枝結果、探索節點數、排序說明 | 點第一個分枝按鈕，等動畫跑完 | ![](zh-after2-13-act2-done.png) | ![](en-after2-13-act2-done.png) | 文字相同 |
| 14 | 第二幕：切到「好棋優先」 | 點「走步排序：自然順序」切換 | ![](zh-after2-14-act2-bestfirst.png) | ![](en-after2-14-act2-bestfirst.png) | 文字相同 |
| 15 | 第三幕：五乘五園區、幽靈志工預演、跟著最亮路線走（還算不了 Minimax） | 點「🌫 第三幕：整個園區」，等第一次預演 | ![](zh-after2-15-act3-turn.png) | ![](en-after2-15-act3-turn.png) | 文字有變（中、英） |
| 16 | 暫停視窗 | 點右上 ⏸ | ![](zh-after2-16-pause.png) | ![](en-after2-16-pause.png) | 文字有變（中、英） |
| 17 | 第三幕：剩 6 個時間單位以內，MCTS 和完整 Minimax 並列對照 | 每回合點「跟著最亮的路線走」，直到出現並列對照 | ![](zh-after2-17-act3-compare.png) | ![](en-after2-17-act3-compare.png) | 文字有變（中、英） |
| 18 | 第三幕打開工程師視角：三種方法的節點數和 MCTS 表格 | 同一個回合點頁底「工程師視角」 | ![](zh-after2-18-engineer-act3.png) | ![](en-after2-18-engineer-act3.png) | 文字有變（中、英） |
| 19 | 第三幕結果 | 一路點「跟著最亮的路線走」到結局 | ![](zh-after2-19-act3-result.png) | ![](en-after2-19-act3-result.png) | 文字有變（中、英） |
| 20 | 完成畫面：三種方法總結、護照卡 | 結果視窗點「▶ 下一步：完成這一關」 | ![](zh-after2-20-finish.png) | ![](en-after2-20-finish.png) | 文字有變（英） |

## 這一輪文字有變的畫面

- 08 第一幕：猜完之後測試機出招的說明
- 15 第三幕：五乘五園區、幽靈志工預演、跟著最亮路線走（還算不了 Minimax）
- 16 暫停視窗
- 17 第三幕：剩 6 個時間單位以內，MCTS 和完整 Minimax 並列對照
- 18 第三幕打開工程師視角：三種方法的節點數和 MCTS 表格
- 19 第三幕結果
- 20 完成畫面：三種方法總結、護照卡

## 逐句差別（左：丁段 after，右：這一輪）

- 中 08 拿掉：✅ 被你料中 — 測試機選擇封了一條路。
- 中 08 新的：✅ 被你料中 — 測試機封了一條路。
- 中 15 拿掉：最亮的路線被預演了 133 次。越亮 = 預演越多次。 — 或點任何亮起的格子，自己決定
- 中 15 新的：最亮的路線被預演了 133 次。越亮 = 預演越多次。 或點任何亮起的格子，自己決定。
- 中 16 拿掉：最亮的路線被預演了 133 次。越亮 = 預演越多次。 — 或點任何亮起的格子，自己決定
- 中 16 新的：最亮的路線被預演了 133 次。越亮 = 預演越多次。 或點任何亮起的格子，自己決定。
- 中 17 拿掉：最亮的路線被預演了 172 次。越亮 = 預演越多次。 — 或點任何亮起的格子，自己決定
- 中 17 新的：最亮的路線被預演了 172 次。越亮 = 預演越多次。 或點任何亮起的格子，自己決定。
- 中 18 拿掉：最亮的路線被預演了 172 次。越亮 = 預演越多次。 — 或點任何亮起的格子，自己決定
- 中 18 新的：最亮的路線被預演了 172 次。越亮 = 預演越多次。 或點任何亮起的格子，自己決定。
- 中 19 拿掉：最亮的路線被預演了 125 次。越亮 = 預演越多次。 — 或點任何亮起的格子，自己決定
- 中 19 拿掉：關懷分數 4。你從頭到尾沒看過整棵樹 — 沒有人看得完。你抽樣了未來，讓好的未來發光。這就是蒙地卡羅樹搜尋。
- 中 19 新的：最亮的路線被預演了 125 次。越亮 = 預演越多次。 或點任何亮起的格子，自己決定。
- 中 19 新的：關懷分數 4。你從頭到尾沒看過整棵樹 — 沒有人看得完。你抽樣了未來。被預演最多次的路最亮。這就是蒙地卡羅樹搜尋。
- 英 15 拿掉：The brightest route was simulated 133 times. Brighter = simulated more often. — or tap any highlighted tile to choose your own
- 英 15 新的：The brightest route was simulated 133 times. Brighter = simulated more often. Or tap any highlighted tile to choose your own.
- 英 16 拿掉：The brightest route was simulated 133 times. Brighter = simulated more often. — or tap any highlighted tile to choose your own
- 英 16 新的：The brightest route was simulated 133 times. Brighter = simulated more often. Or tap any highlighted tile to choose your own.
- 英 17 拿掉：The brightest route was simulated 172 times. Brighter = simulated more often. — or tap any highlighted tile to choose your own
- 英 17 新的：The brightest route was simulated 172 times. Brighter = simulated more often. Or tap any highlighted tile to choose your own.
- 英 18 拿掉：The brightest route was simulated 172 times. Brighter = simulated more often. — or tap any highlighted tile to choose your own
- 英 18 新的：The brightest route was simulated 172 times. Brighter = simulated more often. Or tap any highlighted tile to choose your own.
- 英 19 拿掉：The brightest route was simulated 125 times. Brighter = simulated more often. — or tap any highlighted tile to choose your own
- 英 19 拿掉：Care score 4. You never saw the whole tree — nobody can. You sampled futures and let the good ones glow. That is Monte Carlo Tree Search.
- 英 19 新的：The brightest route was simulated 125 times. Brighter = simulated more often. Or tap any highlighted tile to choose your own.
- 英 19 新的：Care score 4. You never saw the whole tree. Nobody can. You sampled the future. The most simulated route is the brightest. That is Monte Carlo Tree Search.
- 英 20 拿掉：About 30 seconds and optional. Leave this level’s algorithm footprint in your language.
- 英 20 新的：About 30 seconds, optional. Record what you learned from this level's algorithm, in the language you know best.

## 西文 390 量測（只量，有問題才截圖）

西文走了 20 個畫面；有問題的畫面 6 個（丁段 6 個）。
- 01 [同丁段] 文字疊在一起："Acto 1 · Minimax"(b) × "La arboleda — una familia urgente"(span)；"Acto 2 · Alfa-Beta"(b) × "La misma arboleda — piensa más rápido"(span)；"Acto 3 · Monte Carlo"(b) × "Todo el parque — demasiado grande para r"(span)；沒翻譯候選：英文？「HUNTERS POINT · LEVEL 8」 p.mono（截圖 es390-after2-problem-01-intro.png）
- 02 [同丁段] 文字疊在一起："Acto 1 · Minimax"(b) × "La arboleda — una familia urgente"(span)；"Acto 2 · Alfa-Beta"(b) × "La misma arboleda — piensa más rápido"(span)；"Acto 3 · Monte Carlo"(b) × "Todo el parque — demasiado grande para r"(span)；沒翻譯候選：英文？「HUNTERS POINT · LEVEL 8」 p.mono（截圖 es390-after2-problem-02-engineer-locked-0.png）
- 03 [同丁段] 文字疊在一起："Acto 1 · Minimax"(b) × "La arboleda — una familia urgente"(span)；"Acto 2 · Alfa-Beta"(b) × "La misma arboleda — piensa más rápido"(span)；"Acto 3 · Monte Carlo"(b) × "Todo el parque — demasiado grande para r"(span)；沒翻譯候選：英文？「HUNTERS POINT · LEVEL 8」 p.mono（截圖 es390-after2-problem-03-engineer-locked-4.png）
- 06 [同丁段] 文字疊在一起："⏸ Esperar"(button#btn-wait.btn-secondary) × "🎬 Ver la demostración otra vez"(button#btn-replay-demo)（截圖 es390-after2-problem-06-act1-turn.png）
- 12 [同丁段] 文字疊在一起："−"(button) × "↻ Reiniciar acto"(button)；"Saltar animación"(button#btn-skip-anim.mono) × "↻ Reiniciar acto"(button)（截圖 es390-after2-problem-12-act2.png）
- 16 [同丁段] 文字疊在一起："La ruta más brillante se simuló 133 vece"(p#narrator.narrator) × "⏸"(p)；"Aquí quedan 12 unidades de tiempo. Para "(p#mcts-compare.compare-line) × "▶ Continuar"(button.btn-primary)（截圖 es390-after2-problem-16-pause.png）

## 補充：13 第二幕剪枝結果（戊一 9）

整頁截圖 13 會先捲回頁首再拍，所以底部「↻ 重新這一幕」畫在 + / − / 跳過動畫上面；手機實際捲動後的位置要看下面兩張只拍螢幕的截圖（390×844，遊戲自己捲完之後）：

| 中文 | 英文 |
|---|---|
| ![](zh-after2-13-act2-done-viewport.png) | ![](en-after2-13-act2-done-viewport.png) |

量測（elementFromPoint，390×844 和 412×844，中英西）：修之前，動畫跑的時候底部列真的蓋住 + / − / 跳過動畫（中 390），英西選分枝前就蓋住；動畫跑完遊戲自己捲動後蓋住「走步排序」那顆按鈕。修之後四個時間點（選分枝前、動畫中、跑完、捲到底）都沒有按鈕被蓋住。代價：跑完後畫面捲到「第三幕」按鈕在底部列上方，上面四行剪枝結果會捲出螢幕上緣，要往上捲才看得到。
西文 390 量測表裡 12 那一條「Saltar animación × Reiniciar acto」也是先捲回頁首才量的，遊戲自己捲完之後沒有蓋住。

英文 20 結尾回饋卡那句的差別來自候選版 c5a9197（丁段 c 組之後的 commit），不是這一輪改的。
