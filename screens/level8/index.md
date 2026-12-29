# level8 走查（候選版 64e1afc）

中文和英文寬 390 截圖，每個畫面一張整頁截圖。西文 390 和三種語言 412 只自動量測，量到問題才截圖。

| # | 畫面 | 怎麼走到的 | 中文 | 英文 |
|---|---|---|---|---|
| 01 | 第八關封面：三幕介紹；頁底工程師視角按鈕（0 枚金幣） | 開啟 level8/index.html（localStorage 清空，0 枚金幣）；關卡打開時預設中文（不讀首頁存的語言），先點右上語言按鈕 | ![](../level8/zh-01-intro.png) | ![](../level8/en-01-intro.png) |
| 02 | 0 枚金幣點工程師視角：顯示要 5 枚才開 | 封面點頁底「🔒 工程師視角」 | ![](../level8/zh-02-engineer-locked-0.png) | ![](../level8/en-02-engineer-locked-0.png) |
| 03 | 4 枚金幣點工程師視角：仍鎖住，顯示目前 4 枚 | 用程式在 localStorage 的 jok_progress 放第二到五關各一枚金幣（共 4 枚），重新載入、點語言，再點「🔒 工程師視角」 | ![](../level8/zh-03-engineer-locked-4.png) | ![](../level8/en-03-engineer-locked-4.png) |
| 04 | 30 秒說明（金幣標籤顯示 4） | 點「🌳 開始任務」 | ![](../level8/zh-04-guide.png) | ![](../level8/en-04-guide.png) |
| 05 | 第一幕示範：AI 志工走一次陷阱路線 | 點說明頁的出發按鈕，第一次進第一幕會自動播示範，等 3.5 秒 | ![](../level8/zh-05-demo.png) | ![](../level8/en-05-demo.png) |
| 06 | 第一幕：示範結束，輪到你（亮起的格子、服務、等待） | 等示範播完（約 12 秒） | ![](../level8/zh-06-act1-turn.png) | ![](../level8/en-06-act1-turn.png) |
| 07 | 第一幕：測試機回合前先猜它會從哪裡出招 | 你走一步之後，出現預測按鈕 | ![](../level8/zh-07-act1-predict.png) | ![](../level8/en-07-act1-predict.png) |
| 08 | 第一幕：猜完之後測試機出招的說明 | 預測點「🚧 封這條路」（沒有封路選項時點「⏭ 它會跳過」） | ![](../level8/zh-08-act1-predict-result.png) | ![](../level8/en-08-act1-predict-result.png) |
| 09 | 第一幕結果：最急的人家平安了（+1 金幣，湊滿 5 枚） | 每個你的回合，用頁面自己的 L8_SEARCH.minimax 算出最好的一步，再點那個格子或按鈕；走到結局 | ![](../level8/zh-09-act1-result.png) | ![](../level8/en-09-act1-result.png) |
| 10 | 完整的未來之樹（第一幕） | 結果視窗點「▶ 下一步：看整棵樹」 | ![](../level8/zh-10-tree.png) | ![](../level8/en-10-tree.png) |
| 11 | 湊滿 5 枚後點工程師視角：打開（第一幕之後） | 在樹的畫面點頁底「工程師視角」（第一幕贏了之後共 5 枚） | ![](../level8/zh-11-engineer-open-tree.png) | ![](../level8/en-11-engineer-open-tree.png) |
| 12 | 第二幕：三個分枝按鈕，猜哪一枝可以跳過 | 點「✂️ 第二幕：想得更快」 | ![](../level8/zh-12-act2.png) | ![](../level8/en-12-act2.png) |
| 13 | 第二幕：剪枝結果、探索節點數、排序說明 | 點第一個分枝按鈕，等動畫跑完 | ![](../level8/zh-13-act2-done.png) | ![](../level8/en-13-act2-done.png) |
| 14 | 第二幕：切到「好棋優先」 | 點「走步排序：自然順序」切換 | ![](../level8/zh-14-act2-bestfirst.png) | ![](../level8/en-14-act2-bestfirst.png) |
| 15 | 第三幕：五乘五園區、幽靈志工預演、跟著最亮路線走（還算不了 Minimax） | 點「🌫 第三幕：整個園區」，等第一次預演 | ![](../level8/zh-15-act3-turn.png) | ![](../level8/en-15-act3-turn.png) |
| 16 | 暫停視窗 | 點右上 ⏸ | ![](../level8/zh-16-pause.png) | ![](../level8/en-16-pause.png) |
| 17 | 第三幕：剩 6 個時間單位以內，MCTS 和完整 Minimax 並列對照 | 每回合點「跟著最亮的路線走」，直到出現並列對照 | ![](../level8/zh-17-act3-compare.png) | ![](../level8/en-17-act3-compare.png) |
| 18 | 第三幕打開工程師視角：三種方法的節點數和 MCTS 表格 | 同一個回合點頁底「工程師視角」 | ![](../level8/zh-18-engineer-act3.png) | ![](../level8/en-18-engineer-act3.png) |
| 19 | 第三幕結果 | 一路點「跟著最亮的路線走」到結局 | ![](../level8/zh-19-act3-result.png) | ![](../level8/en-19-act3-result.png) |
| 20 | 完成畫面：三種方法總結、護照卡 | 結果視窗點「▶ 下一步：完成這一關」 | ![](../level8/zh-20-finish.png) | ![](../level8/en-20-finish.png) |

## 量到的問題

### zh 390

- 01 第八關封面：三幕介紹；頁底工程師視角按鈕（0 枚金幣）
  - 文字疊在一起："第一幕 · Minimax"(b) × "小樹林 — 一戶最急的人家"(span)；"第二幕 · Alpha-Beta"(b) × "同一片樹林 — 想得更快"(span)
- 02 0 枚金幣點工程師視角：顯示要 5 枚才開
  - 文字疊在一起："第一幕 · Minimax"(b) × "小樹林 — 一戶最急的人家"(span)；"第二幕 · Alpha-Beta"(b) × "同一片樹林 — 想得更快"(span)
- 03 4 枚金幣點工程師視角：仍鎖住，顯示目前 4 枚
  - 文字疊在一起："第一幕 · Minimax"(b) × "小樹林 — 一戶最急的人家"(span)；"第二幕 · Alpha-Beta"(b) × "同一片樹林 — 想得更快"(span)
- 08 第一幕：猜完之後測試機出招的說明
  - 文字疊在一起："中文"(button.lang-btn.active) × "⚙️ 壓力測試機"(span)；"EN"(button.lang-btn) × "⚙️ 壓力測試機"(span)；"集滿 5 枚開啟，目前 4 枚"(p#engineer-lock.engineer-lock) × "🎬 再看一次示範"(button#btn-replay-demo)
- 09 第一幕結果：最急的人家平安了（+1 金幣，湊滿 5 枚）
  - 文字疊在一起："中文"(button.lang-btn.active) × "🪙 +1 金幣（金幣：5）"(div.jok-coin-toast fixed)；"EN"(button.lang-btn) × "🪙 +1 金幣（金幣：5）"(div.jok-coin-toast fixed)
- 13 第二幕：剪枝結果、探索節點數、排序說明
  - 文字疊在一起："答案永遠相同。自然順序探索 68 個節點；好棋優先只要 62 個。排序越好，剪枝"(p#ordering-lesson.narrator) × "↻ 重新這一幕"(button)
- 14 第二幕：切到「好棋優先」
  - 文字疊在一起："中文"(button.lang-btn.active) × ""(text)
- 16 暫停視窗
  - 文字疊在一起："這個局面還剩 12 個時間單位，完整 Minimax 在手機上算不完，這一步只有"(p#mcts-compare.compare-line) × "⏸"(p)

### en 390

- 01 第八關封面：三幕介紹；頁底工程師視角按鈕（0 枚金幣）
  - 文字疊在一起："Act 1 · Minimax"(b) × "The grove — one urgent household"(span)；"Act 2 · Alpha-Beta"(b) × "Same grove — think faster"(span)；"Act 3 · Monte Carlo"(b) × "The whole park — too big to check everyt"(span)
- 02 0 枚金幣點工程師視角：顯示要 5 枚才開
  - 文字疊在一起："Act 1 · Minimax"(b) × "The grove — one urgent household"(span)；"Act 2 · Alpha-Beta"(b) × "Same grove — think faster"(span)；"Act 3 · Monte Carlo"(b) × "The whole park — too big to check everyt"(span)
- 03 4 枚金幣點工程師視角：仍鎖住，顯示目前 4 枚
  - 文字疊在一起："Act 1 · Minimax"(b) × "The grove — one urgent household"(span)；"Act 2 · Alpha-Beta"(b) × "Same grove — think faster"(span)；"Act 3 · Monte Carlo"(b) × "The whole park — too big to check everyt"(span)
- 08 第一幕：猜完之後測試機出招的說明
  - 文字疊在一起："中文"(button.lang-btn) × "⚙️ Stress-Test Engine"(span)；"EN"(button.lang-btn.active) × "⚙️ Stress-Test Engine"(span)；"Opens at 5 coins. You have 4."(p#engineer-lock.engineer-lock) × "🎬 Watch the demo again"(button#btn-replay-demo)
- 09 第一幕結果：最急的人家平安了（+1 金幣，湊滿 5 枚）
  - 文字疊在一起："中文"(button.lang-btn) × "🪙 +1 coin (Coins: 5)"(div.jok-coin-toast fixed)；"EN"(button.lang-btn.active) × "🪙 +1 coin (Coins: 5)"(div.jok-coin-toast fixed)
- 11 湊滿 5 枚後點工程師視角：打開（第一幕之後）
  - 沒翻譯候選：中文「第一幕全樹：— 節點 · 第二幕探索：—（自然）/ —（好棋優先）」 p#eng-counts.mono
- 12 第二幕：三個分枝按鈕，猜哪一枝可以跳過
  - 文字疊在一起："your turn"(span) × "↻ Restart act"(button)
- 13 第二幕：剪枝結果、探索節點數、排序說明
  - 文字疊在一起："Same answer every time. Natural order ex"(p#ordering-lesson.narrator) × "↻ Restart act"(button)
- 15 第三幕：五乘五園區、幽靈志工預演、跟著最亮路線走（還算不了 Minimax）
  - 文字疊在一起："Follow the brightest route"(button#btn-follow.btn-ghosty) × "↻ Restart act"(button)
- 16 暫停視窗
  - 文字疊在一起："12 time units are left here, too many fo"(p#mcts-compare.compare-line) × "⏸"(p)；"Follow the brightest route"(button#btn-follow.btn-ghosty) × "↻ Restart act"(button)
- 17 第三幕：剩 6 個時間單位以內，MCTS 和完整 Minimax 並列對照
  - 文字疊在一起："Follow the brightest route"(button#btn-follow.btn-ghosty) × "↻ Restart act"(button)

### es 390

- 01 第八關封面：三幕介紹；頁底工程師視角按鈕（0 枚金幣）（截圖 ../level8/es390-problem-01-intro.png）
  - 文字疊在一起："Acto 1 · Minimax"(b) × "La arboleda — una familia urgente"(span)；"Acto 2 · Alfa-Beta"(b) × "La misma arboleda — piensa más rápido"(span)；"Acto 3 · Monte Carlo"(b) × "Todo el parque — demasiado grande para r"(span)
  - 沒翻譯候選：英文？「HUNTERS POINT · LEVEL 8」 p.mono
- 02 0 枚金幣點工程師視角：顯示要 5 枚才開（截圖 ../level8/es390-problem-02-engineer-locked-0.png）
  - 文字疊在一起："Acto 1 · Minimax"(b) × "La arboleda — una familia urgente"(span)；"Acto 2 · Alfa-Beta"(b) × "La misma arboleda — piensa más rápido"(span)；"Acto 3 · Monte Carlo"(b) × "Todo el parque — demasiado grande para r"(span)
  - 沒翻譯候選：英文？「HUNTERS POINT · LEVEL 8」 p.mono
- 03 4 枚金幣點工程師視角：仍鎖住，顯示目前 4 枚（截圖 ../level8/es390-problem-03-engineer-locked-4.png）
  - 文字疊在一起："Acto 1 · Minimax"(b) × "La arboleda — una familia urgente"(span)；"Acto 2 · Alfa-Beta"(b) × "La misma arboleda — piensa más rápido"(span)；"Acto 3 · Monte Carlo"(b) × "Todo el parque — demasiado grande para r"(span)
  - 沒翻譯候選：英文？「HUNTERS POINT · LEVEL 8」 p.mono
- 07 第一幕：測試機回合前先猜它會從哪裡出招（截圖 ../level8/es390-problem-07-act1-predict.png）
  - 文字疊在一起："🚧 Cerrará el camino"(button#chip-edge.btn-secondary) × "🎬 Ver la demostración otra vez"(button#btn-replay-demo)
- 08 第一幕：猜完之後測試機出招的說明（截圖 ../level8/es390-problem-08-act1-predict-result.png）
  - 文字疊在一起："中文"(button.lang-btn) × "Atendidas 0 / 2"(span#hud-served.hud-chip)；"Se abre con 5 monedas. Tienes 4."(p#engineer-lock.engineer-lock) × "🎬 Ver la demostración otra vez"(button#btn-replay-demo)
- 09 第一幕結果：最急的人家平安了（+1 金幣，湊滿 5 枚）（截圖 ../level8/es390-problem-09-act1-result.png）
  - 文字疊在一起："中文"(button.lang-btn) × "🪙 +1 moneda (Monedas: 5)"(div.jok-coin-toast fixed)；"EN"(button.lang-btn) × "🪙 +1 moneda (Monedas: 5)"(div.jok-coin-toast fixed)
- 11 湊滿 5 枚後點工程師視角：打開（第一幕之後）
  - 沒翻譯候選：中文「第一幕全樹：— 節點 · 第二幕探索：—（自然）/ —（好棋優先）」 p#eng-counts.mono
- 13 第二幕：剪枝結果、探索節點數、排序說明（截圖 ../level8/es390-problem-13-act2-done.png）
  - 文字疊在一起："La respuesta es siempre la misma. El ord"(p#ordering-lesson.narrator) × "↻ Reiniciar acto"(button)
- 14 第二幕：切到「好棋優先」（截圖 ../level8/es390-problem-14-act2-bestfirst.png）
  - 文字疊在一起："⏸"(button#btn-pause.btn-secondary) × ""(text)
- 16 暫停視窗（截圖 ../level8/es390-problem-16-pause.png）
  - 文字疊在一起："La ruta más brillante se ensayó 133 vece"(p#narrator.narrator) × "⏸"(p)；"Aquí quedan 12 unidades de tiempo, demas"(p#mcts-compare.compare-line) × "▶ Continuar"(button.btn-primary)

### zh 412

- 08 第一幕：猜完之後測試機出招的說明（截圖 ../level8/zh412-problem-08-act1-predict-result.png）
  - 文字疊在一起："中文"(button.lang-btn.active) × "⚙️ 壓力測試機"(span)；"EN"(button.lang-btn) × "⚙️ 壓力測試機"(span)；"集滿 5 枚開啟，目前 4 枚"(p#engineer-lock.engineer-lock) × "🎬 再看一次示範"(button#btn-replay-demo)
- 09 第一幕結果：最急的人家平安了（+1 金幣，湊滿 5 枚）（截圖 ../level8/zh412-problem-09-act1-result.png）
  - 文字疊在一起："中文"(button.lang-btn.active) × "🪙 +1 金幣（金幣：5）"(div.jok-coin-toast fixed)；"EN"(button.lang-btn) × "🪙 +1 金幣（金幣：5）"(div.jok-coin-toast fixed)
- 13 第二幕：剪枝結果、探索節點數、排序說明（截圖 ../level8/zh412-problem-13-act2-done.png）
  - 文字疊在一起："答案永遠相同。自然順序探索 68 個節點；好棋優先只要 62 個。排序越好，剪枝"(p#ordering-lesson.narrator) × "↻ 重新這一幕"(button)

### en 412

- 01 第八關封面：三幕介紹；頁底工程師視角按鈕（0 枚金幣）（截圖 ../level8/en412-problem-01-intro.png）
  - 文字疊在一起："Act 1 · Minimax"(b) × "The grove — one urgent household"(span)；"Act 2 · Alpha-Beta"(b) × "Same grove — think faster"(span)；"Act 3 · Monte Carlo"(b) × "The whole park — too big to check everyt"(span)
- 02 0 枚金幣點工程師視角：顯示要 5 枚才開（截圖 ../level8/en412-problem-02-engineer-locked-0.png）
  - 文字疊在一起："Act 1 · Minimax"(b) × "The grove — one urgent household"(span)；"Act 2 · Alpha-Beta"(b) × "Same grove — think faster"(span)；"Act 3 · Monte Carlo"(b) × "The whole park — too big to check everyt"(span)
- 03 4 枚金幣點工程師視角：仍鎖住，顯示目前 4 枚（截圖 ../level8/en412-problem-03-engineer-locked-4.png）
  - 文字疊在一起："Act 1 · Minimax"(b) × "The grove — one urgent household"(span)；"Act 2 · Alpha-Beta"(b) × "Same grove — think faster"(span)；"Act 3 · Monte Carlo"(b) × "The whole park — too big to check everyt"(span)
- 08 第一幕：猜完之後測試機出招的說明（截圖 ../level8/en412-problem-08-act1-predict-result.png）
  - 文字疊在一起："中文"(button.lang-btn) × "⚙️ Stress-Test Engine"(span)；"EN"(button.lang-btn.active) × "⚙️ Stress-Test Engine"(span)；"Opens at 5 coins. You have 4."(p#engineer-lock.engineer-lock) × "🎬 Watch the demo again"(button#btn-replay-demo)
- 09 第一幕結果：最急的人家平安了（+1 金幣，湊滿 5 枚）（截圖 ../level8/en412-problem-09-act1-result.png）
  - 文字疊在一起："中文"(button.lang-btn) × "🪙 +1 coin (Coins: 5)"(div.jok-coin-toast fixed)；"EN"(button.lang-btn.active) × "🪙 +1 coin (Coins: 5)"(div.jok-coin-toast fixed)
- 11 湊滿 5 枚後點工程師視角：打開（第一幕之後）
  - 沒翻譯候選：中文「第一幕全樹：— 節點 · 第二幕探索：—（自然）/ —（好棋優先）」 p#eng-counts.mono
- 12 第二幕：三個分枝按鈕，猜哪一枝可以跳過（截圖 ../level8/en412-problem-12-act2.png）
  - 文字疊在一起："your turn"(span) × "↻ Restart act"(button)
- 13 第二幕：剪枝結果、探索節點數、排序說明（截圖 ../level8/en412-problem-13-act2-done.png）
  - 文字疊在一起："Same answer every time. Natural order ex"(p#ordering-lesson.narrator) × "↻ Restart act"(button)
- 16 暫停視窗（截圖 ../level8/en412-problem-16-pause.png）
  - 文字疊在一起："12 time units are left here, too many fo"(p#mcts-compare.compare-line) × "⏸"(p)

### es 412

- 01 第八關封面：三幕介紹；頁底工程師視角按鈕（0 枚金幣）（截圖 ../level8/es412-problem-01-intro.png）
  - 文字疊在一起："Acto 1 · Minimax"(b) × "La arboleda — una familia urgente"(span)；"Acto 2 · Alfa-Beta"(b) × "La misma arboleda — piensa más rápido"(span)；"Acto 3 · Monte Carlo"(b) × "Todo el parque — demasiado grande para r"(span)
  - 沒翻譯候選：英文？「HUNTERS POINT · LEVEL 8」 p.mono
- 02 0 枚金幣點工程師視角：顯示要 5 枚才開（截圖 ../level8/es412-problem-02-engineer-locked-0.png）
  - 文字疊在一起："Acto 1 · Minimax"(b) × "La arboleda — una familia urgente"(span)；"Acto 2 · Alfa-Beta"(b) × "La misma arboleda — piensa más rápido"(span)；"Acto 3 · Monte Carlo"(b) × "Todo el parque — demasiado grande para r"(span)
  - 沒翻譯候選：英文？「HUNTERS POINT · LEVEL 8」 p.mono
- 03 4 枚金幣點工程師視角：仍鎖住，顯示目前 4 枚（截圖 ../level8/es412-problem-03-engineer-locked-4.png）
  - 文字疊在一起："Acto 1 · Minimax"(b) × "La arboleda — una familia urgente"(span)；"Acto 2 · Alfa-Beta"(b) × "La misma arboleda — piensa más rápido"(span)；"Acto 3 · Monte Carlo"(b) × "Todo el parque — demasiado grande para r"(span)
  - 沒翻譯候選：英文？「HUNTERS POINT · LEVEL 8」 p.mono
- 06 第一幕：示範結束，輪到你（亮起的格子、服務、等待）（截圖 ../level8/es412-problem-06-act1-turn.png）
  - 文字疊在一起："⏸ Esperar"(button#btn-wait.btn-secondary) × "🎬 Ver la demostración otra vez"(button#btn-replay-demo)
- 08 第一幕：猜完之後測試機出招的說明（截圖 ../level8/es412-problem-08-act1-predict-result.png）
  - 文字疊在一起："Se abre con 5 monedas. Tienes 4."(p#engineer-lock.engineer-lock) × "🎬 Ver la demostración otra vez"(button#btn-replay-demo)
- 09 第一幕結果：最急的人家平安了（+1 金幣，湊滿 5 枚）（截圖 ../level8/es412-problem-09-act1-result.png）
  - 文字疊在一起："🏠"(button#btn-home.home-btn fixed) × "Acto 1 · Minimax"(span#hud-act.hud-chip)；"中文"(button.lang-btn) × "Tiempo 3 / 3"(span#hud-time.hud-chip)；"中文"(button.lang-btn) × "🪙 +1 moneda (Monedas: 5)"(div.jok-coin-toast fixed)；"Tiempo 3 / 3"(span#hud-time.hud-chip) × "🪙 +1 moneda (Monedas: 5)"(div.jok-coin-toast fixed)
- 11 湊滿 5 枚後點工程師視角：打開（第一幕之後）
  - 沒翻譯候選：中文「第一幕全樹：— 節點 · 第二幕探索：—（自然）/ —（好棋優先）」 p#eng-counts.mono
- 13 第二幕：剪枝結果、探索節點數、排序說明（截圖 ../level8/es412-problem-13-act2-done.png）
  - 文字疊在一起："La respuesta es siempre la misma. El ord"(p#ordering-lesson.narrator) × "↻ Reiniciar acto"(button)
- 16 暫停視窗（截圖 ../level8/es412-problem-16-pause.png）
  - 文字疊在一起："Aquí quedan 12 unidades de tiempo, demas"(p#mcts-compare.compare-line) × "⏸"(p)；"Aquí quedan 12 unidades de tiempo, demas"(p#mcts-compare.compare-line) × "▶ Continuar"(button.btn-primary)；"Aquí quedan 12 unidades de tiempo, demas"(p#mcts-compare.compare-line) × "↻ Reiniciar acto"(button.btn-secondary)


## 走查時記下的事

（第八關走查時記下的事；driver：/home/user/hb/walk/L8.cjs）

- 怎麼走的：開頭 localStorage 清空（0 枚金幣）看工程師視角鎖住；再用程式在 jok_progress 放第二到五關各一枚（共 4 枚）、重新載入，看「目前 4 枚」仍鎖住；第一幕贏了拿到第八關那一枚，湊滿 5 枚後工程師視角打開。第一幕每個你的回合，用頁面自己的 L8_SEARCH.minimax 算出最好的一步，再真的點那個格子或按鈕（所以一定贏）；測試機回合前的預測，有「封這條路」就點它，沒有就點「它會跳過」。第二幕點第一個分枝（結果是「✅ 跳過了」），再按排序切換。第三幕每回合點「跟著最亮的路線走」，剩 6 個時間單位以內時拍並列對照，同時打開工程師視角拍三種方法的節點數和 MCTS 表格。完成畫面「到結尾」確實去到 /outro.html。
- console 錯誤、載入失敗：六次都沒有。
- 語言：關卡打開時一律是中文，不讀首頁存的 jok-lang。
- 工程師視角的「第一幕全樹：— 節點 · 第二幕探索：—（自然）/ —（好棋優先）」那一行，英文、西文畫面上是中文（en/es 390、412 都量到，畫面 11）。原因（讀碼）：這一行只在頁面載入時用預設中文寫一次，換語言不會重寫，要到第二幕跑完才會用當時的語言重寫。第三幕再打開時已經是正確語言。
- 同一行在第一幕結束、樹已經畫出來（畫面上寫 122）時，工程師視角仍顯示「—」，要到第二幕跑完才有數字（讀碼：看樹的畫面沒有呼叫 updateEngineerCounts）。
- 第一幕、第三幕：預測按鈕和動作列出現時，頁面會自動往下捲，讓它們不被底部固定列擋住；捲完之後，頂端固定的 🏠、語言按鈕、⏸ 蓋住目標說明、幕名／時間／已服務、⚙️ 壓力測試機，第三幕還蓋住旁白第一行（三種語言、390 和 412 都量到；用 elementFromPoint 確認）。不整頁的視窗截圖存在 /home/user/hb/walk/raw/probe8_es_390_predict.png、probe8_es_390_act3.png。
- 西文的底部固定列（「🎬 Ver la demostración otra vez」「↻ Reiniciar acto」）換成兩行，變成一個大方塊，在 390 寬時蓋住預測按鈕和頁底「🔒 Vista de ingeniería」按鈕（要靠自動捲動才露出來）。
- 第二幕排序說明那一段、第三幕「跟著最亮的路線走」按鈕，在捲到頂時被底部「↻ 重新這一幕」蓋住一部分（英文、西文較明顯）。
- 完成畫面仍顯示底部「↻ 重新這一幕」和右上 ⏸；讀碼看，這時 phase 還是 act3，按下去會重新開始第三幕（這一步沒有實際點）。
- 拿到金幣時的提示固定在頂端中間，約 3 秒內蓋住語言按鈕和幕名、時間（三種語言都有）。
- 語言按鈕、工程師視角按鈕的高度都夠 44px，第八關沒有量到矮按鈕。
- 封面「第一幕 · Minimax — 小樹林…」那幾行量到的「文字疊在一起」是同一行裡粗體和一般字換行造成的誤判，截圖看沒有疊字。
- 暫停視窗可以按「▶ 繼續」回去；每個結果視窗都有下一步、再玩一次、回選單；沒有走不出去的畫面。
- 護照卡出現在完成畫面，連結 ../feedback/?level=8&lang=zh|en|es，三種語言都對。
- 沒走到的分支：第一幕輸掉、第二幕選到「躲不掉」的分枝、第三幕自己點格子不跟幽靈、第三幕輸掉（act3EndTitle）、示範重播、回選單。
- 只列不改：第一幕結果內文寫成「…那個計畫。 · 關懷分數：4」（句號後面又接「 · 」）；讀碼看，第三幕分數 ≤ 0 時標題是「時間到了」，內文卻仍用贏的那一句（act3WinBodyFmt）。
