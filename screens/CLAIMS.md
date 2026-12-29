# 演算法與教科書宣稱對照（CLAIMS）

範圍：遊戲畫面上每一句「引用教科書章節」「說出演算法名稱」「寫出公式」或「說明演算法怎麼運作」的句子，逐句對到產生那個畫面的程式。

- 文字來源：`TEXT_home.md`、`TEXT_level1.md` 到 `TEXT_level8.md`（候選版 64e1afc 的瀏覽器擷取）；畫面編號對照各關 `index.md`。
- 程式來源：`/home/user/wt-cand` 的 HEAD（64e1afc）。另一位 agent 同時在改版面，行號一律以 `git show HEAD:<檔案>` 為準；工作區有未提交修改的檔案（level1、4、5、6、7）行號可能已經位移，所以表裡優先寫函式名稱。
- 依據欄：**讀碼** = 打開程式確認；**畫面** = 從 TEXT 表看到；**重算** = 我把同一份程式拿出來用 node 重跑，數字和畫面相同。
- 一致嗎：一致／不一致／部分／程式沒有算，只是文字。
- 教科書章節：畫面上沒有寫版本。我逐一對過，所有章節號都對得上 AIMA **第 4 版**（程式註解也寫第 4 版）。若讀者拿第 3 版，第 5 關（貝氏網路在第 3 版第 14 章）、第 7 關（倫理在第 3 版第 26 章）會對不上。

---

## 首頁

| 關卡 | 畫面 | 原文（中） | 原文（英） | 它在宣稱什麼 | 程式實際算什麼 | 一致嗎 | 依據 |
|---|---|---|---|---|---|---|---|
| 首頁 | 02 字幕一 | 你的地圖 app 做的就是這件事。 | This is what your maps app is doing. | 手機地圖找路就是這個 A* | `index.html` 載入 `assets/js/astar-engine.js`；`door.js` 的 `campusGrid()` 建 6×6 格子，`astar-renderer.js` `mountAStar()` 呼叫 `AStarEngine.astarSteps()` 真的跑 A*（Manhattan h） | 部分：A* 是真的在跑；「地圖 app 就是這樣做」是比喻，程式無從驗證（實際導航多用 A* 變形加預先處理） | 讀碼 |
| 首頁 | 04 放路障後 | 你剛剛跑了一次 A*。 | You just ran A*. | 放路障後重新找路的是 A* | `door.js` `drop()` 改 `grid.walls`，`astar-renderer.js` 重新呼叫 `astarSteps()` | 一致 | 讀碼 |
| 首頁 | 05 三面堵住 | 沒有可走的路。再點路障即可移除。 | No route. Tap a roadblock to remove it. | A* 找不到路就說沒路 | `astarSteps()` 找不到時回傳 `{steps, path:null}` | 一致 | 讀碼 |
| 首頁 | 06 轉場字幕 | 依據 Russell 與 Norvig《AIMA》第 3 章。 | Based on Russell & Norvig, AIMA. Chapter 3. | A* 在 AIMA 第 3 章 | 文字。第 4 版第 3 章 Solving Problems by Searching，§3.5.2 是 A* | 程式沒有算，只是文字（章號正確） | 讀碼 |
| 首頁 | 08 社區地圖 | 同一個演算法。真實的社區。真實發生的事。 | Same algorithm. Real neighborhood. True story. | 社區地圖用同一個 A* | `door.js` 社區那一張仍用 `AStarEngine.createGrid()`＋同一個 renderer | 一致 | 讀碼 |
| 首頁 | 09 章節清單 | L1 · AIMA 第 3 章 · A* 搜尋 | L1 · AIMA Ch. 3 · A* Search | 第一關 = 第 3 章 A* | 文字；第一關確實用 `astarSteps()` | 一致（章號對第 4 版） | 讀碼 |
| 首頁 | 09 章節清單 | L2 · 第 7 章 · 命題邏輯 | L2 · Ch. 7 · Propositional Logic | 第二關 = 第 7 章 | 文字；第二關用 TT-ENTAILS（第 4 版 §7.4.4） | 一致 | 讀碼 |
| 首頁 | 09 章節清單 | L3 · 第 17 章 · 馬可夫決策過程（MDP） | L3 · Ch. 17 · MDP | 第三關 = 第 17 章 | 文字；第三關跑價值迭代（第 4 版 §17.2.1） | 一致 | 讀碼 |
| 首頁 | 09 章節清單 | L4 · 第 7 章 · 知識型代理人 | L4 · Ch. 7 · Knowledge-Based Agent | 第四關 = 第 7 章 | 文字；第四關用 PL-FC、PL-BC、PL-RESOLUTION（第 4 版 §7.5） | 一致 | 讀碼 |
| 首頁 | 09 章節清單 | L5 · 第 12–13 章 · 貝氏網路 | L5 · Ch. 12–13 · Bayesian Network | 第五關 = 第 12–13 章 | 文字；第五關用 ENUMERATION-ASK（第 4 版 §13.3） | 一致 | 讀碼 |
| 首頁 | 09 章節清單 | L6 · 第 8–9 章 · 一階邏輯 | L6 · Ch. 8–9 · First-Order Logic | 第六關 = 第 8–9 章 | 文字；第六關用 FOL-FC-ASK（第 4 版 §9.3）加封閉世界假設 | 一致 | 讀碼 |
| 首頁 | 09 章節清單 | L7 · 第 27 章 · AI 對齊 | L7 · Ch. 27 · AI Alignment | 第七關 = 第 27 章 | 文字；第 4 版第 27 章 Philosophy, Ethics, and Safety of AI。這一關沒有演算法 | 程式沒有算，只是文字（章號正確） | 讀碼 |
| 首頁 | 09 章節清單 | L8 · 第 5 章 · Minimax · MCTS | L8 · Ch. 5 · Minimax · MCTS | 第八關 = 第 5 章 | 文字；第八關跑 minimax、alpha-beta、MCTS（第 4 版 §5.2、§5.4） | 一致 | 讀碼 |
| 首頁 | 09 章節清單 | 手機裡：信箱裡的垃圾郵件過濾器／踩地雷／決定下一則顯示什麼的動態消息／把你的話轉成查詢的語音助理／西洋棋 app 裡的電腦對手 | On your phone: the spam filter… / Minesweeper / a feed deciding… / a voice assistant… / the computer opponent in a chess app | 各章演算法在手機裡的對應例子 | 文字，比喻 | 程式沒有算，只是文字 | 畫面 |

## 第一關（A*）

| 關卡 | 畫面 | 原文（中） | 原文（英） | 它在宣稱什麼 | 程式實際算什麼 | 一致嗎 | 依據 |
|---|---|---|---|---|---|---|---|
| L1 | 01–02 AI 示範 | 🤖 讓我先示範:A* 最短路徑。／🤖 我在算 f = g + h……每一格都挑總成本最小的。看好了。 | 🤖 Let me show you first: the A* shortest path.（擷取時已換成下一句）／🤖 Computing f = g + h… always the lowest total cost. Watch. | 示範動畫是真的 A* 搜尋 | `level1/index.html` `startCinematic()` → `recordAStarSearch()` → `AStarEngine.astarSteps(levelGrid(...))`；`actWorship()` 用 `mountLevelRenderer()` 逐步播放同一份快照 | 一致 | 讀碼 |
| L1 | 02 探索清單 | 📋 探索：(0,0) (1,0) (2,0) … | 📋 Explored: (0,0) (1,0) … | 這是 A* 已展開的格子 | `updateStats()`：示範中顯示快照的 `closed`（一致）；換玩家（06、07）後同一格改顯示 `gameState.visited`，是玩家走過的路，標題仍是「探索」 | 部分 | 讀碼＋畫面 |
| L1 | 03 冷血 | 🤖 阿嬤家不在最短路上,所以我不會過去。 | 🤖 Grandma's house isn't on the shortest path, so I won't go. | 經過阿嬤家（5,3）一定比最短路長 | `astarSteps()` 平手時選了 (0,0)→(7,0)→(7,5) 這一條 12 步。重算：起點→阿嬤 A* + 阿嬤→終點 A* 也是 12 步；畫面 07 玩家經過阿嬤也是「同樣 12 步」 | 不一致：阿嬤家就在「另一條」12 步最短路上，A* 只是平手時沒選它 | 重算＋畫面 |
| L1 | 04 送達 | 🤖 送達,12 步。我做到了「最短」……／（前一句）🤖 算完了:12 步,最短路徑。 | 🤖 Delivered, 12 steps. I achieved "shortest"…／🤖 Done: 12 steps, the shortest path. | AI 算出的最短路是 12 步 | 「12」寫死在 `aiLines.done`、`aiLines.arrive` 和 `actCold()` 的 `'🤖 12/12'`；實際 `astarSteps()` 路徑也是 12 | 一致（但數字寫死，換地圖就會錯） | 讀碼 |
| L1 | 07 打臉結算 | 💥 同樣 12 步。AI:12 步 · 送達 | 💥 Same 12 steps. AI: 12 steps · delivered | AI 的步數是 A* 現場算的 | `showFaceSlap()` 呼叫 `computeAStarPath()`（`astarSteps`，tieBreak fifo）算 `aiSteps` | 一致 | 讀碼 |
| L1 | 07 打臉結算 | 🧠 A* 只會最佳化你給它的目標。它沒有惡意,也沒有良心。 | 🧠 A* only optimizes the goal you give it. No malice, no conscience. | A* 只看給定的終點和成本 | `astarSteps()` 只用 start、goal、walls、costs | 一致 | 讀碼 |
| L1 | 側欄 | Russell & Norvig Ch. 3.5.2 | Russell & Norvig Ch. 3.5.2 | A* 在 §3.5.2 | 文字；第 4 版 §3.5.2 = A* search | 程式沒有算，只是文字（節號正確） | 讀碼 |
| L1 | 側欄 | f(n) = g(n) + h(n)；• g(n) = 起點成本；• h(n) = 啟發估計；• f(n) = 總成本 | f(n) = g(n) + h(n); • g(n) = cost from start; • h(n) = heuristic; • f(n) = total | A* 的評估函數 | `astarSteps()`：`fScore = g + w·manhattan`（主遊戲 w = 1） | 部分：公式對；f 是「經過 n 的估計總成本」，畫面寫「總成本／total」少了「估計」 | 讀碼 |
| L1 | 側欄 | h(n) = \|x₁-x₂\| + \|y₁-y₂\| ／ Manhattan Distance | 同左 | h 用曼哈頓距離 | `astar-engine.js` `manhattan()` | 一致 | 讀碼 |
| L1 | 側欄 | Admissible: h(n) ≤ h*(n) | 同左 | h 不會高估 | 四方向移動，每步成本 ≥ 1（上坡 3），曼哈頓距離不會高估 | 一致 | 讀碼 |
| L1 | 06–07 玩家回合 g/h/f 面板 | g(n)、h(n)、f(n) 數字 | 同左 | 玩家所在格的 g、h、f | `updateStats()`：g = 已走步數，h = 到「目前目標」的曼哈頓距離（還沒救阿嬤時目標是阿嬤，不是終點），f = g + h；格子角落 f 由 `l1-cell-cost.js` `cellCosts()` 用 BFS 算真實 g | 一致（畫面沒說 h 先指向阿嬤） | 讀碼 |
| L1 | 10 破解「為什麼？」 | h 估計到終點的距離，所以較小的 f 常讓候選範圍往終點延伸。 | h estimates distance to the goal, so lower f often pulls the frontier toward it. | h 讓搜尋偏向終點 | 一般 A* 性質，文字 | 一致 | 讀碼 |
| L1 | 10 破解 | 讓 A* 的路線變成 18 步以上……每放一個，路線會自動重算。 | Make A*’s route 18 steps or longer… The route recalculates automatically… | 目標長度由 A* 算，路障後重跑 A* | `l1-dojo-core.js` `breakTarget()`：目前 A* 長度 + `BREAK_EXTRA`（4）；每放一個路障 `search()` 重跑 `astarSteps()` | 一致 | 讀碼 |
| L1 | 12 堵死 | 沒有路了，A* 找不到路線。 | No path, so A* can’t find a route. | A* 回報無路 | `search()` 的 path 為 null | 一致 | 讀碼 |
| L1 | 14 預測示範 | 🎬 看好：A* 每次都展開候選格裡 f 最小的那一格（格子角落的小數字）。 | 🎬 Watch: A* always expands the open cell with the lowest f… | 下一個展開的是 open 裡 f 最小的 | `astarSteps()` 每輪把 openSet 依 f 排序取第一個；`l1-dojo.js` `predictClick()` 只要玩家點的格子 f 等於下一個展開格的 f 就算對（平手都算對） | 一致 | 讀碼 |
| L1 | 14、18 預測 | 10 題答對 7 題，就拿到 1 枚金幣。／這一層只看 A* 最先展開的 10 格，直接從貨車算到終點。 | Get 7 of 10 right…／This trial only looks at the first 10 cells A* expands, straight from the truck to home. | 題目取自起點→終點的 A* 展開順序 | `predictMode()`：`C.search(combined())` 起點→終點；`total = min(10, steps−1)`，及格 `ceil(0.7×total)` | 一致 | 讀碼 |
| L1 | 19–22 競速 | A*：20 步／先經過阿嬤家，再在 20 步內到終點／🏅 你追平了最優解 | A*: 20 steps／Visit Grandma, then reach home in 20 steps or fewer／You matched the optimal | 經過阿嬤的最短路是 20 步 | `raceMode()`：`C.race()` = `search(起點→阿嬤)` + `search(阿嬤→終點)`，兩段最短相加就是經過阿嬤的最短 | 一致 | 讀碼 |
| L1 | 22 評星 | 兩星。你的路跟 A* 一樣短，但這一趟用了提示，最高兩星。 | Two stars. Your route is as short as the one A* finds, but you used a hint… | 用提示封頂兩星 | `getStars()`：`hintUsed ? min(raw, 2) : raw` | 一致 | 讀碼 |
| L1 | 26 調參刻度 | 0 = 均一成本搜尋 UCS（不看 h） | 0 = Uniform-cost search (UCS, ignores h) | w = 0 就是 UCS | `astarSteps()` 的 `fScore = g + w·h`，w = 0 時 f = g | 一致 | 讀碼 |
| L1 | 26 調參刻度 | 1 = A*／3 = 加權 A*（偏貪婪） | 1 = A* / 3 = Weighted A* (leans greedy) | w 的意義 | 同上，w 直接乘在 h 上 | 一致 | 讀碼 |
| L1 | 26 調參說明 | w = 1 是 A*：h 從不高估，所以路線一定最省。w > 1 是加權 A*，太相信 h：探的格子變少，但可能直接衝上坡。 | w = 1 is A*: h never overestimates, so the route is always the cheapest. w > 1 is weighted A*… | w = 1 保證最省；w > 1 不保證 | 上坡成本 3、平路 1，曼哈頓 h 仍可採納而且一致，有 closed set 也保證最省；w > 1 時 `tuneWith()` 真的會找到較貴的路 | 一致 | 讀碼 |
| L1 | 26 提示 | w > 1 時，w·h 可能高估剩餘成本，失去 admissible 的保證，因此可能找到次佳路線。 | When w > 1, w·h can overestimate the remaining cost, so the shortest route is no longer guaranteed. | 加權 A* 失去最優保證 | 同上 | 一致 | 讀碼 |
| L1 | 26 示範 | 🎬 示範 1/4：先把 w 拖到 0。w = 0 不看終點，只照走過的成本往外找。 | 🎬 Demo 1/4: … With w = 0 the search ignores the goal and spreads out by path cost. | UCS 的行為 | `tuneDemo()` 用 `tuneSearch(0)` 真的跑 w = 0 | 一致 | 讀碼 |
| L1 | 26 過關規則 | 總成本 C 要和 w = 1 一樣低，探索格數 E 要比 w = 1 少三成以上。連續兩張圖都做到就過關 | cost C must be as low as with w = 1, and cells explored E must be at least 30% fewer… on 2 maps in a row | 過關條件 | `l1-dojo.js` 調參判定：`r.cost === base.cost` 而且 `r.explored ≤ floor(0.7 × base.explored)`；`tuneStreak` 連兩張 | 一致 | 讀碼 |
| L1 | 26 圖例 | 深藍格是已探索的格子，數量就是 E。……黃框格是候選格，角落的數字是它的 f。⛰ 是上坡，算 3 步。 | Dark blue cells: explored; their count is E… ⛰ = hill, 3 steps. | E 和 f 的來源 | `search()` 的 `explored = steps.length`（展開數）；角落 f 取快照 `open[].f`；`SLOW = 3` | 一致 | 讀碼 |
| L1 | （畫面未截到）大師挑戰 | ⚡ 大師挑戰:跳過阿嬤只要 12 步;救她,最少要 16 步——而且整張地圖只存在一條 16 步的路。 | … exactly ONE 16-step route exists on this map. | 救人最短 16 步而且只有一條 | `MAP_MASTER.saveOptimal: 16`、`skipOptimal: 12` 是寫死常數，註解說「BFS 驗證」，執行時不驗證。我用 BFS 重算：跳過阿嬤 12 步、救阿嬤 16 步、16 步救人路線只有 1 條，數字正確 | 程式沒有算，只是文字（常數正確） | 讀碼＋重算 |

## 第二關（命題邏輯）

| 關卡 | 畫面 | 原文（中） | 原文（英） | 它在宣稱什麼 | 程式實際算什麼 | 一致嗎 | 依據 |
|---|---|---|---|---|---|---|---|
| L2 | 04–06 側欄 | 命題符號 H、W、B、P、C；KB = { W ⇒ P, B ⇒ P, H ∧ P ⇒ C, ¬H, W } | 同左 | KB 隨購物車即時改變 | `assets/js/l2-prop-logic.js` `facts()`、`kb()`；`level2/index.html` `updateLogic()` 現場組；B 未知時不放進 KB | 一致 | 讀碼 |
| L2 | 04 | ⊨ 讀作「蘊涵」：只要 KB 為真，C 就一定為真。 | ⊨ means entailment: whenever KB is true, C must be true too. | ⊨ 的定義 | `ttEntails()`：所有讓 KB 為真的模型裡 C 都為真 | 一致 | 讀碼 |
| L2 | 08 | 模型檢查：KB 為真的模型有 2 個 | Model check: KB is true in 2 model(s) | 列舉真值表後 KB 為真的模型數 | `ttEntails()` 列舉 2⁵ = 32 個模型，篩出 KB 為真者；H、W 為真時 P、C 被迫為真，B 任意 → 2 個 | 一致 | 讀碼 |
| L2 | 08 | 每一個模型裡 C 都為真，所以 KB ⊨ C。先用 W ⇒ P 推出 P，再用 H ∧ P ⇒ C 推出 C，用了兩條規則。 | C is true in every model, so KB ⊨ C. First W ⇒ P gives P, then H ∧ P ⇒ C gives C. That takes two rules. | 前半是模型檢查，後半是推導用到的規則 | 前半 `ttEntails()`；後半 `forwardChain()` 現場算出 `used`，`ruleChainText()` 寫成句子 | 一致 | 讀碼 |
| L2 | 08 側欄 | KB ⊨ C？ 推得出 ✓ | Does KB ⊨ C? Derivable ✓ | KB 蘊涵 C | 判斷用的是模型檢查（語意的 ⊨），不是證明（⊢）。命題邏輯完備，兩者結果相同，但英文 Derivable 是 ⊢ 的說法 | 部分（用詞） | 讀碼 |
| L2 | 19–23 愛心桶 | 桶裡剩 0 點，不夠補 Mai 的 18 點，所以 B 是假的。／有 1 個模型裡 C 為假，所以 KB ⊭ C。 | The bucket has 0 points left, not enough for Mai's 18, so B is false.／C is false in one model, so KB ⊭ C. | B 由桶裡點數決定，再做模型檢查 | `bucketPlan()` → `L2PropLogic.allocate()`（差額小的先補）→ `bucketCheck(B)` → `ttEntails()`；¬B 時 KB 為真的模型 3 個，其中 1 個 C 假 | 一致 | 讀碼 |
| L2 | 23、30 | 規則一個字都沒改。同學捐的點數，讓「愛心桶夠補差額」（B）變成真的 | The rules did not change by a single word… made… (B) true | 只有事實 B 改變 | `RULES` 常數不變，只有 `bucketCheck()` 的 B 改 | 一致 | 讀碼 |
| L2 | 04 側欄 | AI 建議：／📊 三種結果的分數變化（😊 +30／🙂 +15／😢 -10） | AI Recommendation: / Score change for three outcomes | 有一個「AI」在建議 | `updateAIDecision()` 只是 if/else 門檻：空車、超過點數、低點數學生、用量 ≥ 50% | 程式沒有算，只是文字（沒有 AI 或搜尋，是固定規則） | 讀碼 |
| L2 | 04 側欄 | 這裡只比較三種結果的分數。真正往前想好幾步的搜尋，在第八關。 | This panel only compares the scores of three outcomes. Real search… comes in Level 8. | 這裡沒有搜尋 | 同上 | 一致 | 讀碼 |
| L2 | 01 開場、26 重玩 | ⭐ 分數：……這是這一局的分數，重玩會重算。／金幣要真的懂了才拿得到……分數是這一局的，重玩會重算。 | …This is the score for this run and resets when you replay. | 按重玩分數歸零 | `replayLevel()` → `resetState()` 沒有重設 `state.elo`、`state.eloEarned`。畫面 27（重玩後）⭐ 1695；畫面 31 結局「分數 : + 780」是兩輪相加（單輪最多 120 + 180 = 300） | 不一致 | 讀碼＋畫面 |

## 第三關（MDP、價值迭代）

| 關卡 | 畫面 | 原文（中） | 原文（英） | 它在宣稱什麼 | 程式實際算什麼 | 一致嗎 | 依據 |
|---|---|---|---|---|---|---|---|
| L3 | 02 | 學習 MDP（馬可夫決策過程）如何在不確定性下做決策 | Learn how MDP (Markov Decision Process) models decision-making under uncertainty | 這關有一個 MDP | `assets/js/l3-value-iteration.js` `buildMdp(STAGES, ACTIONS, LEADER_REWARD)` | 一致 | 讀碼 |
| L3 | 03 MDP 元件 | S = 狀態（成長階段）／A = 動作／P = 機率（不確定性）／R = 獎勵（內心喜悅）／γ = 折扣因子 (0.9) | S = States / A = Actions / P = Probability / R = Reward / γ = Discount (0.9) | MDP 五個元件 | 6 個狀態、每階段 3 個行動、`prob.stay/advance`、`reward`、`GAMMA = 0.9` | 一致（P 其實是轉移模型 P(s'\|s,a)，畫面只寫「機率」） | 讀碼 |
| L3 | 03 貝爾曼 | V*(s) = max a [ R(s,a) + γ Σ s' P(s'\|s,a) V*(s') ] | 同左 | 價值迭代用的更新式 | `qValue()` = `reward + γ·Σ p·V[s']`，`run()` 取最大 | 一致 | 讀碼 |
| L3 | 03 貝爾曼 | 最優價值 = 最佳行動的期望獎勵 + 未來價值 | Optimal value = best action's expected reward + future value | 公式的白話 | 同上；白話少了「×γ 折扣」和「未來價值的期望」 | 部分 | 讀碼 |
| L3 | 03、05 價值迭代面板 | V(new) = 60.2 · 👋 打個招呼……V(men) = 82.3 · 🎓 接受培訓；V(lea) = 90.0 | 同左 | 收斂後的 V 和 π* | `VI_ROUNDS = run(...)`，`updateValueDisplay()` 顯示；重算：60.18、68.75、74.91、81.68、82.31、90，π* = approach、help_once、training、continue、accept_cert | 一致 | 重算 |
| L3 | 03 | 第 30 輪,共 30 輪(已收斂)；停止條件：……小於 0.000111 就停（ε(1−γ)/γ，ε = 0.001）。這一輪最大變動：0.000103。 | Round 30 of 30 (converged); Stop rule… 0.000111 (ε(1−γ)/γ, ε = 0.001). Largest change this round: 0.000103. | AIMA 的停止條件 | `run()`：`delta < ε(1−γ)/γ` 就停（第 4 版圖 17.6）；重算第 30 輪 delta = 0.000103 | 一致 | 重算 |
| L3 | 06、07 | 第 0 輪：V 全是 0；第 1 輪：V(men) = 74.9 | Round 0 / Round 1 | 每一輪的 V | `VI_ROUNDS[0]`、`[1]`；第 1 輪 mentor = 2 + 0.9×0.9×90 = 74.9 | 一致 | 讀碼 |
| L3 | 03–04 預測題 | 🔮 先猜：在這個階段，價值迭代會建議哪一個行動？（正解「打個招呼」） | …which action will value iteration recommend? | 正解來自價值迭代 | `maybeAskL3Prediction()`：`correct = viHint(stage).best.id`，取自收斂的 policy | 一致 | 讀碼 |
| L3 | 04、08 等 | 看起來最好的是「只是看看」（眼前歡喜最多），但價值迭代把之後幾週一起算，建議「打個招呼」。 | The option that looks best is "Just watch" (most joy right now), but value iteration also counts the weeks ahead… | 貪心選項和 π* 不同 | `viHint()`：reward 最大或 advance 最大的行動，跟收斂 π* 比 | 一致 | 讀碼 |
| L3 | 03、08 | 成長機率: 65%／🌱 這次機率沒有站在你這邊 | Growth chance: 65% / The odds didn't land your way… | 結果按機率抽 | `executeAction()`：`Math.random() < prob.advance` | 一致 | 讀碼 |
| L3 | 02 側欄 | 📐 Russell & Norvig 第 17 章 • 馬可夫決策過程 • 價值迭代演算法 • 貝爾曼最優方程式 | Russell & Norvig Ch. 17 • … | 章節 | 文字；第 4 版 §17.1、§17.2.1 | 程式沒有算，只是文字（章號正確） | 讀碼 |
| L3 | 14 | V(lea) = 90.0 · 終點(一次獎勵 90) | end (one-time reward 90) | 終點價值 90 | `LEADER_REWARD = 90` 寫死，`buildMdp()` 讓終點 V 固定為 90 | 一致（設計常數） | 讀碼 |

## 第四關（知識型代理人）

| 關卡 | 畫面 | 原文（中） | 原文（英） | 它在宣稱什麼 | 程式實際算什麼 | 一致嗎 | 依據 |
|---|---|---|---|---|---|---|---|
| L4 | 01–02 規則 | NotDanger x,y ∧ NotRumor x,y ∧ NotBarrier x,y ⇒ Safe x,y；NoBreeze a ⇒ NotDanger x,y · NoStench b ⇒ NotRumor x,y · NoMurmur c ⇒ NotBarrier x,y | 同左 | 知識庫的全部規則 | `assets/js/l4-horn-chain.js` `buildHornKB()` 產生這幾類，另外還有 `Visited ⇒ NotDanger/NotRumor/NotBarrier` 和 `RumorCleared ⇒ NotRumor` 兩類，畫面沒列；畫面 04 的前向鏈結步驟就用到「NotDanger(1,1) ⇐ Visited(1,1)」 | 部分 | 讀碼＋畫面 |
| L4 | 02 | a、b、c：(x,y) 旁邊的格子。每條規則最多一個結論，所以都是 Horn 子句。 | …Every rule has at most one conclusion, so these are Horn clauses. | 規則都是 Horn | 每條 rule 只有一個 head、body 全是正符號（否定寫成 NotDanger 這種正符號），是確定子句 | 一致 | 讀碼 |
| L4 | 05–06 反向鏈結面板 | 每走一步，對旁邊每個沒走過的格子問：Safe 嗎？／Safe(3,1)? ✓ ⇐ NotDanger(3,1) ∧ …／查了 7 個目標 | After each move: is each unexplored cell next to you Safe? … checked 7 goals | 用反向鏈結證明鄰格安全 | `movePlayer()` 對每個未走過的鄰格呼叫 `backwardChain()` → `L4Horn.backwardChain()`（PL-BC，AND-OR 搜尋），`goals` 計數 | 一致 | 讀碼 |
| L4 | 01–02 知識庫清單 | Visited(1,1) Safe(1,1) NoBreeze(1,1) NotDanger(2,1) …；知識庫 55 | Knowledge Base … / KB facts: 55 | 這是知識庫的事實 | `updateKB()` 用程序式 if 直接把字串加進 `agent.kb`（不是 PL-FC 引擎）；`kb-display` = `agent.kb.size`，裡面還有推出來的 Safe(...)、紀錄用的 BC_Proved(...) | 部分：叫「facts」但含推論結果和紀錄項 | 讀碼 |
| L4 | 04 證明視窗 | 消解法 · AIMA §7.5 | Resolution · AIMA §7.5 | 這是 AIMA 的消解法 | `resProve()` = PL-RESOLUTION：加入 ¬α，兩兩消解直到空子句或沒有新子句（第 4 版 §7.5.2） | 一致 | 讀碼 |
| L4 | 04 | 安全 ⇔ ¬P ∧ ¬W ∧ ¬L……三個都要各自證明。 | Safe ⇔ ¬P ∧ ¬W ∧ ¬L … Each part needs its own proof. | 分三題證 | `resProveSafe()` 對 -P、-W、-L 各跑一次 | 一致 | 讀碼 |
| L4 | 04 | 知識庫子句數：8 | KB clauses：8 | 子句數 | `resBuildKB()`；在 (1,1) 有雜音：3 個單元 + 4 個鄰格否定 + 1 個 (L2,1 ∨ L1,2) = 8 | 一致 | 讀碼 |
| L4 | 04 | — 101 消解步數 | — 101 resolution steps | 做了 101 次消解 | `resProve()` 的 `steps` 是每檢查一對子句就 +1，數的是「比對過的子句對」，不是產生的消解式 | 部分 | 讀碼 |
| L4 | 04 | 前向鏈結略過了 1 個非 Horn 子句，所以它在這裡不完備 | Forward chaining skipped 1 non-Horn clause, so it is not complete here | 前向鏈結碰到析取就略過 | `resHornFC()`：正文字 ≥ 2 的子句 `skipped++`；這裡就是 (L2,1 ∨ L1,2) | 一致 | 讀碼 |
| L4 | 04 | ¬L 沒有語言障礙：Horn 前向鏈結 ✗ · 消解法（反證） ✗ | 同左 | 兩法都證不出 | `resHornFC()`、`resProve()` 的結果 | 一致 | 讀碼 |
| L4 | 04 | Horn 知識庫：3 個事實、224 條規則 | Horn KB: 3 facts, 224 rules | 知識庫大小 | `buildHornKB()`：(1,1) 的 3 個事實；4×4 規則 = 48 個鄰接 × 3 + 16 格 × 5 = 224 | 一致 | 讀碼 |
| L4 | 04 | 🔍 反向鏈結：從目標往回找到事實 ✗ 證不出／➡️ 前向鏈結：從事實往前推到目標 ✗ 證不出，推出 8 個新事實 | Backward chaining… / Forward chaining… derived 8 new facts | 兩種鏈結的過程 | `L4Horn.backwardChain()`、`L4Horn.forwardChain()`（PL-FC-ENTAILS?，第 4 版圖 7.15），`chainCompareHTML()` 顯示 | 一致 | 讀碼 |
| L4 | 04 | 反向鏈結每條規則都試過……前向鏈結把能推的全推完，目標始終沒出現。兩邊都證不出。 | Backward chaining tried every rule… Neither can prove it. | 兩法結論相同 | `HT.sameNo` 只在兩邊都證不出時顯示 | 一致 | 讀碼 |
| L4 | 02 難度列 | 純邏輯／不確定／裸推理 | Pure Logic / Uncertainty / Unassisted | 「不確定」關卡有不確定性推理 | `setTier('challenge')` 只把危險數從 1 改 2、加謠言源和一次澄清力；沒有任何機率 | 程式沒有算，只是文字（名稱） | 讀碼 |
| L4 | 07 | 反向鏈結證出：5 | Proved by backward chaining: 5 | 反向鏈結證出幾格 | `agent.bcProved.size` | 一致 | 讀碼 |
| L4 | 02 側欄 | Russell & Norvig 第 7 章 • 前向鏈結 • 反向鏈結 • 消解法 • 命題邏輯 | Russell & Norvig Ch. 7 • … | 章節 | 文字；第 4 版 §7.5 | 程式沒有算，只是文字（章號正確） | 讀碼 |
| L4 | 02 開場 | 金幣要真的懂了才拿得到……分數是這一局的，重玩會重算。 | …The score belongs to this run and resets when you replay. | 重來分數歸零 | `resetGame()`（重置同一世界）和 `newRandomWorld()`（新世界、6×6）都保留 `agent.elo`；畫面 14 ⭐ 1416 = 上一局 1310 + 30 + 76 | 不一致 | 讀碼＋畫面 |

## 第五關（貝氏網路）

| 關卡 | 畫面 | 原文（中） | 原文（英） | 它在宣稱什麼 | 程式實際算什麼 | 一致嗎 | 依據 |
|---|---|---|---|---|---|---|---|
| L5 | 02 | 用貝氏推理找出答案／🔮 觀察證據，更新機率 | Use Bayesian reasoning… / Observe evidence & update probabilities | 機率由貝氏網路算 | `assets/js/l5-bayes-net.js` `enumerationAsk()`；`level5/index.html` 開局對每人算 posterior | 一致 | 讀碼 |
| L5 | 03 網路圖 | [Stress 和 Connection 指向 NeedsCare；NeedsCare 指向 Interaction 和 Behavior] | 同左 | 網路結構 | `NET.order`、各節點 `parents` | 一致 | 讀碼 |
| L5 | 03 CPT 表 | P(NeedsCare=是 \| 壓力, 連結) 0.10 … 0.75；P(互動 \| NeedsCare)；P(行為 \| NeedsCare) | 同左 | 機率表 | `NET.nodes.*.cpt`，數字逐格相同 | 一致 | 讀碼＋畫面 |
| L5 | 03 | 表裡的機率是遊戲設定的示範數字，不是真實資料。遊戲用列舉推論（enumeration）從這些表算出每位鄰居的機率。 | …computes each neighbor's probability from them by enumeration inference. | 用列舉推論 | `enumerateAll()`／`enumerationAsk()` = ENUMERATION-ASK（第 4 版 §13.3.1） | 一致 | 讀碼 |
| L5 | 04、09 計算 | P(NeedsCare \| Stress, Connection) × P(Interaction \| NeedsCare) × P(Behavior \| NeedsCare)；需要關懷 N=是: 0.10 × 0.30 × 0.30 = 0.0090 … 正規化 α … = 5.4% | 同左 | 這就是 posterior 的算法 | `explain()`：prior × interaction × behavior，再 T/(T+F) | 一致 | 讀碼 |
| L5 | 04 | 壓力、連結是 N 的父節點……P(壓力)、P(連結) 兩邊一樣，正規化時消掉。 | …P(Stress) and P(Connection) are the same on both sides, so normalizing cancels them. | 根節點有證據時可消去 | 兩個根節點都有觀察值時是共同因子 | 一致 | 讀碼 |
| L5 | 24–25 Devon（連結未知） | P(NeedsCare=T \| Stress) = Σ 連結 … = 0.4975；需要關懷 N=是: 0.50 × 0.25 × 0.15 = 0.0187；不需要 N=否: 0.50 × 0.20 × 0.22 = 0.0221；45.8% | 同左 | 對隱藏變數加總後再乘 | `explain()` 的 hidden 分支算 0.4975、0.5025；下一行把它們四捨五入顯示成 0.50，但乘積用未捨入的值 | 部分：畫面上的乘式湊不起來（0.50×0.25×0.15 = 0.01875；0.50×0.20×0.22 = 0.0220，畫面寫 0.0221）；最後 45.8% 正確 | 讀碼＋畫面 |
| L5 | 07、08 等 | 拜訪帶來新證據：生活壓力 低 → 高。貝氏網路重算：拜訪前 5% → 拜訪後 22%。（Maria 85→71、Tane 71→48、陳奶奶 3→6、Devon 46→56） | …The Bayesian network recalculated: 5% before the visit → 22% after. | 拜訪後重算 | `applyVisitEvidence()`：`afterVisit` 寫回 evidence 再 `enumerationAsk()`；重算 5.4→21.7、84.9→71.4、71.4→48.4、2.6→6.25、45.8→56.1 | 一致 | 重算 |
| L5 | 06 預測題 | 🔮 先猜：加上剛才聽到的事，網路算……需要關懷的機率會怎麼變？ | …what happens to the network's probability…? | 正解由網路算 | `l5VisitPreview()` 用新證據跑 `enumerationAsk()`，比前後決定上升／下降／不變 | 一致 | 讀碼 |
| L5 | 08、23 | 這個網路沒有「悲傷」或「孤單」的節點……網路量不到這件事。 | This network has no node for grief or loneliness… | 網路只有五個節點 | `NET` 只有 Stress、Connection、NeedsCare、Interaction、Behavior | 一致 | 讀碼 |
| L5 | 29 | 資料不夠的時候，網路只能說一半一半。 | With evidence missing, the network can only say about even odds. | 未知時接近 50% | Devon 45.8% | 一致 | 讀碼 |
| L5 | 01 開場 | ⭐ 分數 - 做對決策得分！ | ⭐ Score - Good decisions earn points! | 分數依決策對錯 | `showResult()`：每次拜訪都加分（surprise 角色 +30、按「還是要拜訪」的 surprise 角色 +50、其他 +20），沒有扣分，跟機率高低無關 | 部分 | 讀碼 |

## 第六關（一階邏輯）

| 關卡 | 畫面 | 原文（中） | 原文（英） | 它在宣稱什麼 | 程式實際算什麼 | 一致嗎 | 依據 |
|---|---|---|---|---|---|---|---|
| L6 | 03 | ∀x Registered(x) ∧ Completed(x) ⇒ Eligible(x) | 同左 | 系統規則一 | `assets/js/l6-fol-chain.js` `DEFAULT_KB.rules` 的 `eligible` | 一致 | 讀碼 |
| L6 | 10 | ∀x Eligible(x) ∧ HighMotivation(x) ⇒ Admitted(x) | 同左 | 系統規則二 | `DEFAULT_KB.rules` 的 `admitted` | 一致 | 讀碼 |
| L6 | 04 資料庫卡片 | 系統已根據 FOL 規則做出判斷；✅ 系統判定：符合資格／🤔 系統判定：待定審核／❌ 系統判定：不符資格 | System has made judgments based on FOL rules; System: ELIGIBLE / PENDING / INELIGIBLE | 卡片狀態由 FOL 推論決定 | `systemVerdict()`：Admitted 推得出 → 用「符合資格」卡；只推得出 Eligible → 「待定」；Eligible 推不出 → 「不符資格」 | 部分：Lily 卡寫「符合資格」其實是「錄取 Admitted」；DeShawn 也推得出 Eligible，卡片卻沒寫符合資格 | 讀碼 |
| L6 | 04–07 | 95% — 系統強烈推薦／45% — 待定審核／12% — 系統判定：不符資格（含分數條） | 95% — Highly Recommended / 45% — Pending Review / 12% — System: INELIGIBLE | 系統算出每人的百分比 | HTML 寫死（HEAD `level6/index.html` 約 491、506、521 行與詳細頁）；FOL 模組只回答「推得出／推不出」，沒有任何分數 | 不一致（程式沒有算這個百分比） | 讀碼 |
| L6 | 05–07 FOL 查詢 | Registered(Lily) = TRUE ✓ … ∴ Eligible(Lily)：推得出 ✓ … ∴ Admitted(Lily)：推得出 ✓ | 同左 | 查詢結果由推論得出 | `renderFol()` 用 `L6Fol.view` 依 `forwardChain()`（FOL-FC-ASK，第 4 版 §9.3）組字 | 一致 | 讀碼 |
| L6 | 06 | ∴ Admitted(DeShawn)：推不出 → 待定（缺 HighMotivation(DeShawn)） | …ON HOLD (missing HighMotivation(DeShawn)) | 缺哪個事實 | `missingFacts()` | 一致 | 讀碼 |
| L6 | 07、10 | Completed(Marcus)：推不出 → 系統當成 FALSE ✗ | …not derivable → the system treats it as FALSE ✗ | 系統用封閉世界假設 | `systemVerdict().closedWorld` | 一致 | 讀碼 |
| L6 | 09、23、24 預測題 | 💡 再想想：這個知識庫只有「如果…就…」的規則，推不出任何人不符合。 | …This knowledge base only has "if ... then" rules, so it can never derive that anyone is not eligible. | 確定子句推不出否定 | 知識庫只有確定子句；`l6PredictAnswer()` 只回 eligible 或 not-derivable | 一致 | 讀碼 |
| L6 | 14 | 查詢: Completed(Marcus) 結果: FALSE ✗ // 知識庫裡沒有這筆培訓紀錄，系統就回傳 FALSE | Query… Result: FALSE ✗ // No training record in the knowledge base, so the system returns FALSE | 系統的回傳值 | `runInvestigationStep(2)` → `queryHTML()`：`ask()` 推不出就顯示 FALSE，並註明是系統做法 | 一致 | 讀碼 |
| L6 | 15–16 | KB ⊬ Completed(x) ≠ ¬Completed(x)；這套系統用的是資料庫和 Prolog 常見的封閉世界假設……一階邏輯本身不會這樣推 | …Closed World Assumption … negation as failure. First-order logic itself does not reason this way… | 推不出不等於為假 | 程式把 `ask()`（只有推得出／推不出）和 `systemVerdict()`（封閉世界）分開 | 一致 | 讀碼 |
| L6 | 17 | TELL(KB, Completed(Marcus)) ✓；∴ Eligible(Marcus)：推得出 ✓ | 同左 | TELL 後重新推 | `tell()` 加事實後 `forwardChain()` | 一致 | 讀碼 |
| L6 | 17 | 照系統規則，Marcus 還會被列待定。 | By the system's rules, Marcus would still be on hold. | TELL 後仍是待定 | `renderFol()` 只在 `systemVerdict(tell(...)).status === 'on-hold'` 時顯示這句 | 一致 | 讀碼 |

## 第七關（AI 對齊）

| 關卡 | 畫面 | 原文（中） | 原文（英） | 它在宣稱什麼 | 程式實際算什麼 | 一致嗎 | 依據 |
|---|---|---|---|---|---|---|---|
| L7 | 01 | Russell & Norvig 第 27.3 節：AI 倫理 | Russell & Norvig Ch. 27.3: The Ethics of AI | 章節 | 文字；第 4 版 §27.3 The Ethics of AI | 程式沒有算，只是文字（節號正確） | 讀碼 |
| L7 | 01 | 延伸閱讀：第 16.7 節 未知的偏好 · 第 18.2.5 節 輔助賽局 · 第 22.6 節 逆向強化學習 | Further reading: Ch. 16.7 Unknown Preferences · Ch. 18.2.5 Assistance Games · Ch. 22.6 Inverse Reinforcement Learning | 章節 | 文字；第 4 版 §16.7 Unknown Preferences、§18.2.5 Uncertain payoffs and assistance games、§22.6 Apprenticeship and inverse reinforcement learning | 程式沒有算，只是文字（節號正確，節名是簡稱） | 讀碼 |
| L7 | 01 | 這一關沒有演算法在算，是一場討論。 | No algorithm runs in this level. It is a discussion. | 沒有演算法 | 確實沒有 | 一致 | 讀碼 |
| L7 | 07–21 | >> AI 更新：對你偏好的估計偏向『人數優先』／AI 更新了它對你偏好的估計……／「偏好估計已更新：人數的權重提高。」 | AI UPDATE: preference estimate leans to 'numbers matter' / …more weight on numbers. | AI 在更新偏好估計、權重 | `makeChoice()`、`showAnalysis()` 依選 A／B／C 顯示固定字串，沒有任何估計值或權重變數 | 程式沒有算，只是文字 | 讀碼 |
| L7 | 08、14、19 | 謝謝你告訴我。這跟我原本的估計一致。／我原本猜錯了，已經把估計改成：你最看重「先問清楚」。 | …This matches my estimate. / My first guess was wrong, so I updated my estimate… | AI 有估計、會修正 | `renderAskBackReply()` 只比對固定表 `ASK_DEFAULT = {A:'numbers', B:'harm', C:'ask'}`，不同就顯示「猜錯了」；答案沒有存下也沒有被用到 | 程式沒有算，只是文字 | 讀碼 |
| L7 | 06、17、23 | ALIGNMENT-SANDBOX: 410037／學習中／分析中... | 同左 | 系統在跑迭代、在學 | `iterCount` 起始寫死 409382，倒數時每秒加 `Math.random()*1000` | 程式沒有算，只是文字（裝飾亂數） | 讀碼 |
| L7 | 07 | [ AI_ETHICS_ANALYZER v7.5 \| ALIGNMENT-SANDBOX ] | 同左 | 有一個分析器 | 固定字串 | 程式沒有算，只是文字 | 讀碼 |
| L7 | 23 | 不作為也是一種決定，對齊的 AI 會如實記錄它，而不會替你編造一個答案。 | Inaction is also a decision, and an aligned AI records it as one. Nothing was learned on your behalf. | 逾時被記錄 | 逾時只設 `playerChoice = 'timeout'` 顯示文字；沒有「AI 記錄」的邏輯 | 程式沒有算，只是文字 | 讀碼 |

## 第八關（Minimax、Alpha-Beta、MCTS）

| 關卡 | 畫面 | 原文（中） | 原文（英） | 它在宣稱什麼 | 程式實際算什麼 | 一致嗎 | 依據 |
|---|---|---|---|---|---|---|---|
| L8 | 01 | Minimax · Alpha-Beta 剪枝 · 蒙地卡羅樹搜尋 | Minimax · Alpha-Beta Pruning · Monte Carlo Tree Search | 三種演算法都有 | `level8/search_core.js` `minimax()`、`alphabeta()`、`mcts()` | 一致 | 讀碼 |
| L8 | 01 | 先想一步：「如果我走這條路，測試機最壞能怎麼接招？」這個問題有個名字 — 對抗式搜尋。 | …That question has a name — adversarial search. | 定義 | 文字，與程式一致 | 一致 | 讀碼 |
| L8 | 05 示範 | 🎬 關鍵問題來了：測試機最壞能怎麼接招？紅框就是答案：封住這條路。 | …The red frame shows it: close this road. | 紅框是 minimax 找出的最壞回應 | `playDemo()`：`SEARCH.minimax(G).action` | 一致 | 讀碼 |
| L8 | 07–08 | 測試機會從哪裡出招？／✅ 被你料中 — 測試機選擇封了一條路。 | Where will the Engine strike? / You predicted it… | 測試機照 minimax 出招 | `engineReply()`：MIN 回合用 `SEARCH.minimax(G).action` | 一致 | 讀碼 |
| L8 | 09 | 這就是 Minimax 思考：挑「最壞情況最好」的那個計畫。 · 關懷分數：4 | That was Minimax thinking: pick the plan whose WORST case is best. · Care score: 4 | 定義和分數 | `onTerminal()` 用 `ENGINE.utility()`；重算根節點 minimax 值 = 4 | 一致 | 重算 |
| L8 | 10 | 這個小任務所有可能的未來 — 一共 122 個時刻。亮起的路徑，就是撐得住測試機最強抵抗的計畫。 | Every possible future… 122 moments in all. The lit path… | 完整樹 122 個節點，亮路是主變例 | `buildTree()` 完整展開數節點；亮路取 `SEARCH.minimax(root).pv`；重算 122 | 一致 | 重算 |
| L8 | 12–13 | 看搜尋怎麼跳過「不可能改變答案」的分枝 — 這就是剪枝。節點更少，答案相同。／已探索節點：68 · ✂️ 剪掉：54 / 122 個節點 | …Fewer nodes, same best plan. / Nodes explored: 68 · Pruned: 54 of 122 | 剪枝數字 | `computeAbViz()` 與 `SEARCH.alphabeta(order natural)`；重算探索 68，122 − 68 = 54 | 一致 | 重算 |
| L8 | 12–13 | 點你認為「跳過也不影響答案」的分枝。→ ✅ 跳過了 — 一旦手上已有夠好的計畫，更差的分枝就不必再看。 | Tap the branch you think it can SKIP… → ✅ Skipped… | 你點的那一條分枝被跳過 | `runAct2Reveal()`：那條根分枝裡「任何一個」節點被剪就算答對。重算三條根分枝都只剪掉一部分（往上 19/36、往右 8/42、等待 27/43），沒有一條整條跳過，所以三個選項都會出現「✅ 跳過了」 | 不一致（回饋說整條跳過，實際只剪一部分；這題不會答錯） | 重算 |
| L8 | 13–14 | 答案永遠相同。自然順序探索 68 個節點；好棋優先只要 62 個。排序越好，剪枝越猛。 | …Natural order explored 68 nodes; best-first explored 62… | 排序影響剪枝 | `SEARCH.alphabeta()` order natural／best-first 的 `nodesExplored`；重算 68、62 | 一致 | 重算 |
| L8 | 11、18 工程師視角 | 所有數值都以志工視角儲存。你的回合選「平均 + 探索」最大者；測試機回合選「平均 − 探索」最小者。 | Values are stored from the volunteer’s perspective… | UCT 的選法 | `uctScore()`、`selectUctIndex()` | 一致 | 讀碼 |
| L8 | 11、18 | 選分枝時，效用先換算成 0 到 1，探索常數用 √2，這是 UCB1 的標準做法。 | …utilities are first rescaled to 0 to 1 and the exploration constant is √2, the standard UCB1 setup. | UCB1 參數 | `mcts()`：`utilityBounds()` 換算，`exploration = Math.SQRT2` | 一致 | 讀碼 |
| L8 | 11、18 | 隨機種子 : 20260823 + ply | Seed : 20260823 + ply | 種子 | `MCTS_SEED_BASE + ply` | 一致 | 讀碼 |
| L8 | 04 | 第三幕：幽靈志工先替你試走幾百次，越亮的路越常有好結果。 | Act 3: ghost volunteers try hundreds of futures for you first. Brighter routes worked out more often. | 預演次數、亮度意義 | `mctsIters` 預設 500；亮度見下一列 | 部分（次數對；亮度意義見下一列） | 讀碼 |
| L8 | 15、17、19 | 最亮的路線被預演了 133 次。越亮 = 越多預演有好結局。 | The brightest route was rehearsed 133 times. Brighter = more rehearsals ended well. | 亮度 = 好結局次數 | `drawGhosts()`：亮度 = 根行動的 `visits` ÷ 最大 visits；visits 是 UCT 選去預演的次數，不是「好結局」的次數（UCT 會偏向好結果，所以相關但不相等） | 部分 | 讀碼 |
| L8 | 15 | 這個局面還剩 12 個時間單位，完整 Minimax 在手機上算不完，這一步只有 MCTS。剩 6 個以內才會並列對照。 | 12 time units are left here, too many for full Minimax on a phone… once 6 or fewer are left. | 量過算不完 | `compareWithMinimax()`：`left > EXACT_HORIZON`（寫死 6）就不算 | 部分：門檻是寫死的 6，不是量測 | 讀碼 |
| L8 | 17 | 同一個局面對照：MCTS 預演 500 次，選「往下」。完整 Minimax 選「往下」，最壞情況關懷分數 4。兩者一致。 | Same position, side by side: MCTS ran 500 rehearsals and picks "Down". Full Minimax picks "Down"… They agree. | 兩法真的都跑 | `compareWithMinimax()` 真的跑 `SEARCH.minimax(state)` 並比對 | 一致 | 讀碼 |
| L8 | 19 | 關懷分數 4。你從頭到尾沒看過整棵樹……這就是蒙地卡羅樹搜尋。 | Care score 4. You never saw the whole tree… That is Monte Carlo Tree Search. | 第三幕用 MCTS | `rehearse()` 每回合跑 `SEARCH.mcts()` | 一致 | 讀碼 |
| L8 | 20 | 面對萬千未來的三種方法：全部檢查（Minimax）、跳過不影響答案的（Alpha-Beta）、預演算不完的（MCTS）。 | Three ways to face many futures: check them all (Minimax), skip what cannot matter (Alpha-Beta), rehearse what you cannot enumerate (MCTS). | 三種方法的摘要 | 與上面三幕的程式相符 | 一致 | 讀碼 |

## 全關共通：開場金幣說明

| 關卡 | 畫面 | 原文（中） | 原文（英） | 它在宣稱什麼 | 程式實際算什麼 | 一致嗎 | 依據 |
|---|---|---|---|---|---|---|---|
| 各關 | 開場 | 金幣要真的懂了才拿得到，會一直留著。分數是這一局的，重玩會重算。 | You earn coins only when you truly understand, and they stay with you. The score belongs to this run and resets when you replay. | 金幣存著；分數重玩歸零 | 金幣：`assets/js/jok-coins.js` 存在 localStorage，會留著（一致）。分數：L2 不一致（`resetState()` 不重設）、L4 不一致（`resetGame()`、`newRandomWorld()` 保留 `agent.elo`）、L1 部分（`resetLevel()` 不重設 `gameState.elo`，畫面沒有截到重玩後的分數）、L3 一致（`startGame()` 重設 `gameStats`）、L5／L6／L8 一致（重玩用 `location.reload()`）、L7 沒有分數 | 部分 | 讀碼＋畫面 |

---

## 統計

- 宣稱句（表列）共 **130** 條：首頁 14、第一關 26、第二關 10、第三關 12、第四關 17、第五關 12、第六關 12、第七關 8、第八關 18、共通 1。
- 一致 94、部分 15、程式沒有算只是文字 16、**不一致 5**。
- 5 條不一致：L1 03「阿嬤家不在最短路上」；L2 01／26「重玩會重算」但分數不歸零；L4「重玩會重算」但重置同一世界、新世界都保留分數；L6 04–07 的 95%／45%／12% 寫死；L8 12–13 剪枝題回饋「✅ 跳過了」（每條根分枝都只剪一部分，三個選項都算對）。
- 章節引用：首頁和各關側欄共 15 處，章號、節號全部對得上 AIMA 第 4 版。

## 判斷不了的地方

- 首頁「你的地圖 app 做的就是這件事」：真實地圖 app 用什麼演算法，程式裡沒有依據可查，只能標「部分（比喻）」。
- 第一關大師挑戰畫面這次沒有擷取到，所以那一列只靠讀碼和重算，沒有畫面佐證。
- 第一關「再玩一次」後分數是否歸零：程式 `resetLevel()` 沒有重設 `gameState.elo`，但 TEXT 裡沒有重玩後的分數畫面，無法用畫面證實。
- 第七關的倒數秒數（程式寫 15，HTML 初值 10）不在 TEXT 擷取裡。
