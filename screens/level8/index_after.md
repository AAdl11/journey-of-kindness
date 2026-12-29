# level8 after 截圖（丁段 c 組，分支 ding-c）

中文和英文寬 390，每個畫面一張整頁截圖，伺服器 127.0.0.1:8773 serves /home/user/wt-ding-c（af8d000 之後加上 c 組的 commit）。走法和畫面編號跟 index.md 相同。
「跟 before 比」：把畫面上抓到的文字和 before 那一套（候選版 64e1afc）逐句比。before 之後還有走查修正的八個 commit，所以有些差別不是 c 組改的；c 組改的句子另見 /home/user/hb/ding/TEXT_c.md。

| # | 畫面 | 怎麼走到的 | 中文 | 英文 | 跟 before 比 |
|---|---|---|---|---|---|
| 01 | 第八關封面：三幕介紹；頁底工程師視角按鈕（0 枚金幣） | 開啟 level8/index.html（localStorage 清空，0 枚金幣）；關卡打開時預設中文（不讀首頁存的語言），先點右上語言按鈕 | ![](zh-after-01-intro.png) | ![](en-after-01-intro.png) | 文字有變（英） |
| 02 | 0 枚金幣點工程師視角：顯示要 5 枚才開 | 封面點頁底「🔒 工程師視角」 | ![](zh-after-02-engineer-locked-0.png) | ![](en-after-02-engineer-locked-0.png) | 文字有變（英） |
| 03 | 4 枚金幣點工程師視角：仍鎖住，顯示目前 4 枚 | 用程式在 localStorage 的 jok_progress 放第二到五關各一枚金幣（共 4 枚），重新載入、點語言，再點「🔒 工程師視角」 | ![](zh-after-03-engineer-locked-4.png) | ![](en-after-03-engineer-locked-4.png) | 文字有變（英） |
| 04 | 30 秒說明（金幣標籤顯示 4） | 點「🌳 開始任務」 | ![](zh-after-04-guide.png) | ![](en-after-04-guide.png) | 文字有變（中、英） |
| 05 | 第一幕示範：AI 志工走一次陷阱路線 | 點說明頁的出發按鈕，第一次進第一幕會自動播示範，等 3.5 秒 | ![](zh-after-05-demo.png) | ![](en-after-05-demo.png) | 文字相同 |
| 06 | 第一幕：示範結束，輪到你（亮起的格子、服務、等待） | 等示範播完（約 12 秒） | ![](zh-after-06-act1-turn.png) | ![](en-after-06-act1-turn.png) | 文字相同 |
| 07 | 第一幕：測試機回合前先猜它會從哪裡出招 | 你走一步之後，出現預測按鈕 | ![](zh-after-07-act1-predict.png) | ![](en-after-07-act1-predict.png) | 文字相同 |
| 08 | 第一幕：猜完之後測試機出招的說明 | 預測點「🚧 封這條路」（沒有封路選項時點「⏭ 它會跳過」） | ![](zh-after-08-act1-predict-result.png) | ![](en-after-08-act1-predict-result.png) | 文字有變（英） |
| 09 | 第一幕結果：最急的人家平安了（+1 金幣，湊滿 5 枚） | 每個你的回合，用頁面自己的 L8_SEARCH.minimax 算出最好的一步，再點那個格子或按鈕；走到結局 | ![](zh-after-09-act1-result.png) | ![](en-after-09-act1-result.png) | 文字有變（中、英） |
| 10 | 完整的未來之樹（第一幕） | 結果視窗點「▶ 下一步：看整棵樹」 | ![](zh-after-10-tree.png) | ![](en-after-10-tree.png) | 文字有變（中、英） |
| 11 | 湊滿 5 枚後點工程師視角：打開（第一幕之後） | 在樹的畫面點頁底「工程師視角」（第一幕贏了之後共 5 枚） | ![](zh-after-11-engineer-open-tree.png) | ![](en-after-11-engineer-open-tree.png) | 文字有變（中、英） |
| 12 | 第二幕：三個分枝按鈕，猜哪一枝可以跳過 | 點「✂️ 第二幕：想得更快」 | ![](zh-after-12-act2.png) | ![](en-after-12-act2.png) | 文字有變（中、英） |
| 13 | 第二幕：剪枝結果、探索節點數、排序說明 | 點第一個分枝按鈕，等動畫跑完 | ![](zh-after-13-act2-done.png) | ![](en-after-13-act2-done.png) | 文字有變（中、英） |
| 14 | 第二幕：切到「好棋優先」 | 點「走步排序：自然順序」切換 | ![](zh-after-14-act2-bestfirst.png) | ![](en-after-14-act2-bestfirst.png) | 文字有變（中、英） |
| 15 | 第三幕：五乘五園區、幽靈志工預演、跟著最亮路線走（還算不了 Minimax） | 點「🌫 第三幕：整個園區」，等第一次預演 | ![](zh-after-15-act3-turn.png) | ![](en-after-15-act3-turn.png) | 文字有變（中、英） |
| 16 | 暫停視窗 | 點右上 ⏸ | ![](zh-after-16-pause.png) | ![](en-after-16-pause.png) | 文字有變（中、英） |
| 17 | 第三幕：剩 6 個時間單位以內，MCTS 和完整 Minimax 並列對照 | 每回合點「跟著最亮的路線走」，直到出現並列對照 | ![](zh-after-17-act3-compare.png) | ![](en-after-17-act3-compare.png) | 文字有變（中、英） |
| 18 | 第三幕打開工程師視角：三種方法的節點數和 MCTS 表格 | 同一個回合點頁底「工程師視角」 | ![](zh-after-18-engineer-act3.png) | ![](en-after-18-engineer-act3.png) | 文字有變（中、英） |
| 19 | 第三幕結果 | 一路點「跟著最亮的路線走」到結局 | ![](zh-after-19-act3-result.png) | ![](en-after-19-act3-result.png) | 文字有變（中、英） |
| 20 | 完成畫面：三種方法總結、護照卡 | 結果視窗點「▶ 下一步：完成這一關」 | ![](zh-after-20-finish.png) | ![](en-after-20-finish.png) | 文字有變（中、英） |

## 文字差別（before → after，- 是 before，+ 是 after，每個畫面最多列 12 行）

### 01 intro（英）

    -This level plays without sound.
    +You can play this whole level without sound.

### 02 engineer-locked-0（英）

    -This level plays without sound.
    +You can play this whole level without sound.

### 03 engineer-locked-4（英）

    -This level plays without sound.
    +You can play this whole level without sound.

### 04 guide（中）

    -第三幕：幽靈志工先替你試走幾百次，越亮的路越常有好結果。跟著走，或自己選。
    +第三幕：幽靈志工先替你試走幾百次，越亮的路被預演越多次。跟著走，或自己選。

### 04 guide（英）

    -Act 3: ghost volunteers try hundreds of futures for you first. Brighter routes worked out more often. Follow one, or choose your own.
    +Act 3: ghost volunteers run hundreds of simulations for you first. Brighter routes were simulated more often. Follow one, or choose your own.

### 08 act1-predict-result（英）

    -✅ You predicted it — the Engine chose closed a road.
    +✅ You predicted it. The Engine closed a road.

### 09 act1-result（中）

    -你找到了測試機切不斷的路線。這就是 Minimax 思考：挑「最壞情況最好」的那個計畫。 · 關懷分數：4
    +你找到了測試機切不斷的路線。這就是 Minimax 思考：挑「最壞情況最好」的那個計畫。關懷分數：4

### 09 act1-result（英）

    -You found the route the Engine could not cut. That was Minimax thinking: pick the plan whose WORST case is best. · Care score: 4
    +You found the route the Engine could not cut. That is Minimax thinking: pick the plan whose worst case is the best. Care score: 4

### 10 tree（中）

    -這個小任務所有可能的未來 — 一共 122 個時刻。亮起的路徑，就是撐得住測試機最強抵抗的計畫。
    +這個小任務所有可能的未來 — 一共 122 個局面。亮起的路徑，就是撐得住測試機最強抵抗的計畫。

### 10 tree（英）

    -Every possible future of this small mission — 122 moments in all. The lit path is the plan that survives the Engine’s best resistance.
    +Every possible future of this small mission: 122 game states in all. The lit path is the plan that survives the Engine’s best resistance.

### 11 engineer-open-tree（中）

    -這個小任務所有可能的未來 — 一共 122 個時刻。亮起的路徑，就是撐得住測試機最強抵抗的計畫。
    +這個小任務所有可能的未來 — 一共 122 個局面。亮起的路徑，就是撐得住測試機最強抵抗的計畫。
    -第一幕全樹：— 節點 · 第二幕探索：—（自然）/ —（好棋優先）
    +第一幕全樹：122 節點 · 第二幕探索：—（自然）/ —（好棋優先）

### 11 engineer-open-tree（英）

    -Every possible future of this small mission — 122 moments in all. The lit path is the plan that survives the Engine’s best resistance.
    +Every possible future of this small mission: 122 game states in all. The lit path is the plan that survives the Engine’s best resistance.
    -Rehearsals per decision
    +Simulations per decision
    -第一幕全樹：— 節點 · 第二幕探索：—（自然）/ —（好棋優先）
    +Act 1 full tree: 122 nodes · Act 2 explored: — (natural) / — (best-first)

### 12 act2（中）

    -🎯 目標：點一條你認為搜尋可以跳過的分枝。選了任何一條，就能進入第三幕。
    +🎯 目標：點你認為被跳過的節點最多的分枝。選了任何一條，就能進入第三幕。
    -同樣的局面、同一棵樹。看搜尋怎麼跳過「不可能改變答案」的分枝 — 這就是剪枝。節點更少，答案相同。 搜尋由左往右讀這棵樹。點你認為「跳過也不影響答案」的分枝。
    +同樣的局面、同一棵樹。看搜尋怎麼跳過「不可能改變答案」的分枝 — 這就是剪枝。節點更少，答案相同。 搜尋由左往右讀這棵樹。哪一條分枝被 Alpha-Beta 跳過的節點最多？

### 12 act2（英）

    -🎯 Goal: tap the branch you think the search can skip. Any pick opens Act 3.
    +🎯 Goal: tap the branch you think has the most nodes skipped. Any pick opens Act 3.
    -Same situation, same tree. Watch the search skip branches that cannot change the answer — that is pruning. Fewer nodes, same best plan. The search reads the tree left to right. Tap the branch you think it can SKIP without changing the answer.
    +Same situation, same tree. Watch the search skip branches that cannot change the answer — that is pruning. Fewer nodes, same best plan. The search reads the tree left to right. Which branch has the most nodes skipped by alpha-beta?

### 13 act2-done（中）

    -🎯 目標：點一條你認為搜尋可以跳過的分枝。選了任何一條，就能進入第三幕。
    +🎯 目標：點你認為被跳過的節點最多的分枝。選了任何一條，就能進入第三幕。
    -✅ 跳過了 — 一旦手上已有夠好的計畫，更差的分枝就不必再看。
    +往上：36 個節點裡跳過 19 個 往右：42 個節點裡跳過 8 個 等待：43 個節點裡跳過 27 個 一旦手上已有夠好的計畫，更差的分枝就不必再看。
    +↑ 往上
    +→ 往右
    +⏸ 等待

### 13 act2-done（英）

    -🎯 Goal: tap the branch you think the search can skip. Any pick opens Act 3.
    +🎯 Goal: tap the branch you think has the most nodes skipped. Any pick opens Act 3.
    -✅ Skipped — once one plan is this good, worse branches cannot matter.
    +Up: 19 of 36 nodes skipped Right: 8 of 42 nodes skipped Wait: 27 of 43 nodes skipped Once you already have a good enough plan, worse branches do not need to be checked.
    +↑ Up
    +→ Right
    +⏸ Wait

### 14 act2-bestfirst（中）

    -🎯 目標：點一條你認為搜尋可以跳過的分枝。選了任何一條，就能進入第三幕。
    +🎯 目標：點你認為被跳過的節點最多的分枝。選了任何一條，就能進入第三幕。
    -✅ 跳過了 — 一旦手上已有夠好的計畫，更差的分枝就不必再看。
    +往上：36 個節點裡跳過 19 個 往右：42 個節點裡跳過 8 個 等待：43 個節點裡跳過 27 個 一旦手上已有夠好的計畫，更差的分枝就不必再看。
    +↑ 往上
    +→ 往右
    +⏸ 等待

### 14 act2-bestfirst（英）

    -🎯 Goal: tap the branch you think the search can skip. Any pick opens Act 3.
    +🎯 Goal: tap the branch you think has the most nodes skipped. Any pick opens Act 3.
    -✅ Skipped — once one plan is this good, worse branches cannot matter.
    +Up: 19 of 36 nodes skipped Right: 8 of 42 nodes skipped Wait: 27 of 43 nodes skipped Once you already have a good enough plan, worse branches do not need to be checked.
    +↑ Up
    +→ Right
    +⏸ Wait

### 15 act3-turn（中）

    -最亮的路線被預演了 133 次。越亮 = 越多預演有好結局。 — 或點任何亮起的格子，自己決定
    -這個局面還剩 12 個時間單位，完整 Minimax 在手機上算不完，這一步只有 MCTS。剩 6 個以內才會並列對照。
    +最亮的路線被預演了 133 次。越亮 = 預演越多次。 — 或點任何亮起的格子，自己決定
    +這個局面還剩 12 個時間單位。為了讓手機跑得動，剩 6 個以內才把完整 Minimax 並列出來對照，這一步只有 MCTS。

### 15 act3-turn（英）

    -The brightest route was rehearsed 133 times. Brighter = more rehearsals ended well. — or tap any highlighted tile to choose your own
    -12 time units are left here, too many for full Minimax on a phone, so this step shows MCTS only. The side-by-side check appears once 6 or fewer are left.
    +The brightest route was simulated 133 times. Brighter = simulated more often. — or tap any highlighted tile to choose your own
    +12 time units are left here. To keep the game running on a phone, full Minimax is shown side by side only when 6 or fewer are left, so this step has MCTS only.

### 16 pause（中）

    -最亮的路線被預演了 133 次。越亮 = 越多預演有好結局。 — 或點任何亮起的格子，自己決定
    -這個局面還剩 12 個時間單位，完整 Minimax 在手機上算不完，這一步只有 MCTS。剩 6 個以內才會並列對照。
    +最亮的路線被預演了 133 次。越亮 = 預演越多次。 — 或點任何亮起的格子，自己決定
    +這個局面還剩 12 個時間單位。為了讓手機跑得動，剩 6 個以內才把完整 Minimax 並列出來對照，這一步只有 MCTS。

### 16 pause（英）

    -The brightest route was rehearsed 133 times. Brighter = more rehearsals ended well. — or tap any highlighted tile to choose your own
    -12 time units are left here, too many for full Minimax on a phone, so this step shows MCTS only. The side-by-side check appears once 6 or fewer are left.
    +The brightest route was simulated 133 times. Brighter = simulated more often. — or tap any highlighted tile to choose your own
    +12 time units are left here. To keep the game running on a phone, full Minimax is shown side by side only when 6 or fewer are left, so this step has MCTS only.

### 17 act3-compare（中）

    -最亮的路線被預演了 172 次。越亮 = 越多預演有好結局。 — 或點任何亮起的格子，自己決定
    +最亮的路線被預演了 172 次。越亮 = 預演越多次。 — 或點任何亮起的格子，自己決定

### 17 act3-compare（英）

    -The brightest route was rehearsed 172 times. Brighter = more rehearsals ended well. — or tap any highlighted tile to choose your own
    -Same position, side by side: MCTS ran 500 rehearsals and picks "Down". Full Minimax picks "Down", with a worst-case care score of 4. They agree.
    +The brightest route was simulated 172 times. Brighter = simulated more often. — or tap any highlighted tile to choose your own
    +Same position, side by side: MCTS ran 500 simulations and picks "Down". Full Minimax picks "Down", with a worst-case care score of 4. They agree.

### 18 engineer-act3（中）

    -最亮的路線被預演了 172 次。越亮 = 越多預演有好結局。 — 或點任何亮起的格子，自己決定
    +最亮的路線被預演了 172 次。越亮 = 預演越多次。 — 或點任何亮起的格子，自己決定
    -↓ S
    +↓ 往下
    -⏸ WAIT
    +⏸ 等待
    -← W
    +← 往左

### 18 engineer-act3（英）

    -The brightest route was rehearsed 172 times. Brighter = more rehearsals ended well. — or tap any highlighted tile to choose your own
    -Same position, side by side: MCTS ran 500 rehearsals and picks "Down". Full Minimax picks "Down", with a worst-case care score of 4. They agree.
    +The brightest route was simulated 172 times. Brighter = simulated more often. — or tap any highlighted tile to choose your own
    +Same position, side by side: MCTS ran 500 simulations and picks "Down". Full Minimax picks "Down", with a worst-case care score of 4. They agree.
    -Rehearsals per decision
    +Simulations per decision
    -↓ S
    +↓ Down
    -⏸ WAIT
    +⏸ Wait
    -← W
    +← Left

### 19 act3-result（中）

    -最亮的路線被預演了 125 次。越亮 = 越多預演有好結局。 — 或點任何亮起的格子，自己決定
    +最亮的路線被預演了 125 次。越亮 = 預演越多次。 — 或點任何亮起的格子，自己決定

### 19 act3-result（英）

    -The brightest route was rehearsed 125 times. Brighter = more rehearsals ended well. — or tap any highlighted tile to choose your own
    +The brightest route was simulated 125 times. Brighter = simulated more often. — or tap any highlighted tile to choose your own

### 20 finish（中）

    -⏸
    -↻ 重新這一幕
    -[pause]

### 20 finish（英）

    -⏸
    -Three ways to face many futures: check them all (Minimax), skip what cannot matter (Alpha-Beta), rehearse what you cannot enumerate (MCTS). The Engine drills plans. People stay people.
    +Three ways to face many futures: check them all (Minimax), skip what cannot matter (Alpha-Beta), simulate what you cannot enumerate (MCTS). The Engine drills plans. People stay people.
    -↻ Restart act
    -[pause]

## 西文 390 量測（after）

- 01 intro（before 也有）：文字疊在一起："Acto 1 · Minimax"(b) × "La arboleda — una familia urgente"(span)；"Acto 2 · Alfa-Beta"(b) × "La misma arboleda — piensa más rápido"(span)；"Acto 3 · Monte Carlo"(b) × "Todo el parque — demasiado grande para r"(span)；沒翻譯候選：英文？「HUNTERS POINT · LEVEL 8」 p.mono
- 02 engineer-locked-0（before 也有）：文字疊在一起："Acto 1 · Minimax"(b) × "La arboleda — una familia urgente"(span)；"Acto 2 · Alfa-Beta"(b) × "La misma arboleda — piensa más rápido"(span)；"Acto 3 · Monte Carlo"(b) × "Todo el parque — demasiado grande para r"(span)；沒翻譯候選：英文？「HUNTERS POINT · LEVEL 8」 p.mono
- 03 engineer-locked-4（before 也有）：文字疊在一起："Acto 1 · Minimax"(b) × "La arboleda — una familia urgente"(span)；"Acto 2 · Alfa-Beta"(b) × "La misma arboleda — piensa más rápido"(span)；"Acto 3 · Monte Carlo"(b) × "Todo el parque — demasiado grande para r"(span)；沒翻譯候選：英文？「HUNTERS POINT · LEVEL 8」 p.mono
- 06 act1-turn（before 那套沒有，但在 af8d000 上重量也有，不是 c 組造成）：文字疊在一起："⏸ Esperar"(button#btn-wait.btn-secondary) × "🎬 Ver la demostración otra vez"(button#btn-replay-demo)
- 12 act2（新的；af8d000 上同類情形出現在 13：整頁量測時，固定在視窗底部的「↻ Reiniciar acto」列疊在樹的縮放鈕和「Saltar animación」上，往下捲就分開，是固定列的老問題，不是文字溢出）：文字疊在一起："−"(button) × "↻ Reiniciar acto"(button)；"Saltar animación"(button#btn-skip-anim.mono) × "↻ Reiniciar acto"(button)
- 16 pause（before 也有）：文字疊在一起："La ruta más brillante se simuló 133 vece"(p#narrator.narrator) × "⏸"(p)；"Aquí quedan 12 unidades de tiempo. Para "(p#mcts-compare.compare-line) × "▶ Continuar"(button.btn-primary)

量到問題時的西文截圖檔名是 es390-after-problem-<編號>-<slug>.png（在同一個資料夾）。
