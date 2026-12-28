# 1212 JOK 修正說明（repo 副本）

這份是 Drive「1212 JOK 修正說明」最上面那則回報的副本，最新的放最上面。Drive 和這裡內容一致。

## 12/28 空海最終完整版：總指令 A 和 B（給明暺、明覺）
這一份取代今天之前所有方塊，只看這一份就好。

━━ 結論 ━━
- 做好、已推上 claude/jok-candidate：A1、A3、A6、A7、A8，以及 B 的共用錢包、第四和第八關金幣、各頁金幣顯示、兩個門檻、第一關卡片字。PR #31 已跟上，沒有合併，main 不動。
- 等明覺重算：A2 第三關數字表。
- 等明暺審草稿：A4 第二關、A5 第五關、三題預測題。
- 還沒做：第二關金幣（等 A4）、第三五六關預測題（等審；第三關等 A2，第五關等 A5）。
- 最新 commit：af94433。手機連結都要先按紅色的 Open the page：
首頁 https://raw.githack.com/AAdl11/journey-of-kindness/af944330a2a50b7ca635efcd2fd89f1dbeb37393/index.html
第二關 https://raw.githack.com/AAdl11/journey-of-kindness/af944330a2a50b7ca635efcd2fd89f1dbeb37393/level2/index.html
第四關 https://raw.githack.com/AAdl11/journey-of-kindness/af944330a2a50b7ca635efcd2fd89f1dbeb37393/level4/index.html
第六關 https://raw.githack.com/AAdl11/journey-of-kindness/af944330a2a50b7ca635efcd2fd89f1dbeb37393/level6/index.html
第七關 https://raw.githack.com/AAdl11/journey-of-kindness/af944330a2a50b7ca635efcd2fd89f1dbeb37393/level7/index.html
第八關 https://raw.githack.com/AAdl11/journey-of-kindness/af944330a2a50b7ca635efcd2fd89f1dbeb37393/level8/index.html
- 證據標示：實測＝我跑過；讀碼＝看程式碼確認；未驗證＝沒跑過。手機寬度都是雲端無頭瀏覽器 Android 412×915、iPhone 390×844，中英西文都切過，真手機還沒驗。
- 每一項改完都跑過：全部測試、i18n、feedback、GA4 三個 gate、第一關舊檢查，都過。（實測）
- 西文：今天新增的全部加進樞衡審稿清單和審稿 txt，Doc 讀回來確認過。

━━ 要明暺選的事（9 件，每件附建議）━━
1. 第三關新數字表（見 A2）和畫面新文字草稿。
建議：明覺重算一致就照表做。
2. 第二關多規則知識庫（見 A4）。
選項甲：一個知識庫，模型表七欄。選項乙：主線五欄，愛心桶另一個知識庫。
建議：甲。同一套規則從頭用到尾，符合「每位學生走同一個多規則 KB」。
3. 第五關要讓 Devon 哪一項證據「未知」（見 A5）。
選項甲：連結未知。選項乙：互動未知。
建議：甲。乙在網路裡是末端節點，加總結果一定是 1，等於沒加總，行家一眼看穿。甲才是真的對隱藏變數加總。代價是 Devon 起始機率從 72% 變 46%，拜訪後變 56%。
4. 第二關結尾英文會有兩個 Score：「得分: 5/6」和「分數: +N」。
建議：把 5/6 那行改成「滿意的學生：5/6」｜Happy students: 5/6。
5. 第六關規則二（見 A3）。我加了 ∀x Eligible(x) ∧ HighMotivation(x) ⇒ Admitted(x)，讓 DeShawn 的待定是「缺一個事實」。替代做法：不加規則，待定只因動機分數 LOW。
建議：留著。舊畫面 Registered、Completed 都 TRUE 卻寫 Eligible = PENDING，照規則一其實推得出，行家會抓到。
6. 第六關 TELL 之後，照規則二系統仍會把 Marcus 列待定，因為知識庫沒有 HighMotivation(Marcus)。
建議：在找到簽到表那一頁加一句講明。草稿：「照系統規則，Marcus 還會被列待定。歡迎他，是志工團隊看見他之後的決定。」｜By the system's rules, Marcus would still be on hold. Welcoming him is the volunteer team's decision, made after seeing who he is.
7. 第八關 UCT 探索常數（見 A7 第 4 點）。
建議：選 B，把效用換算成 0 到 1、常數維持 √2，這是課本 UCB1 的標準做法。實測選到最佳的比例從 31/40 升到 35/40。
8. 第一關要不要也放共用金幣？現在第一關道場的「金幣：N」只算第一關自己的金幣，用來開卡片。再放一個共用總數，同一頁會有兩個不同的「金幣」數字。
建議：道場那個改叫「第一關金幣：N／4」，旁邊不另放總數。總數在首頁和其他關看得到。
9. 三題預測題的中英文草稿（見 B 預測題）。
建議：照草稿做，第六關先做，因為它不用等別的。

━━ 只是告知（已做好或不影響結果，不用選）━━
- 「+50 ELO」改成「分數 +50」，數字放後面，「+50 分數」讀起來不順。
- 第二關 Tiger Paw 點數西文原本叫 Puntos，分數照總指令也叫 Puntos，同字，已告訴樞衡。
- 第二關草稿：側欄作答前不露答案，但購物車超過點數時數字仍會變紅。那是事實，不是推論。
- 第六關：異議畫面「系統顯示 Completed(Marcus) = FALSE」和調查第 4 步留著，它們是故事不是判決。
- 第六關判決畫面不另加封閉世界假設的解釋，避免破「關鍵洞見」的哏，每一行已寫「系統當成 FALSE」。95%、45%、12% 是系統分數，沒動。
- 第八關並列對照只在剩 6 個時間單位以內出現，更早的話手機會卡好幾秒。
- 第八關 level8/mcts_core.js 已刪除，本來就沒被載入。
- 章節標題比書上簡短（第四關 §7.5、第七關 18.2.5 和 22.6），都不算錯，沒改。
- 第七關西文那句是我譯的，交樞衡審。
- 第二、五關開始畫面的金幣標籤在「⭐ 分數」說明的下一行，是分開的兩行，不是並排。

━━ A1 全站 ELO 改名「分數」（169b5b7，做好）━━
驗收：
- 畫面上 ELO、AlphaGo 都是 0 處：過。八關中英西文、兩種寬度整頁文字都找不到。（實測）
- i18n gate 加一項擋這兩個字：過。故意放回去都被擋下。（實測）
改的中文：
- 第二關開場卡用明暺給的字：「⭐ 分數：做對決策會加分。這是這一局的分數，重玩會重算。」
- 其他照規則改：
  - 第一關徽章「⭐ 分數」
  - 第二關「分數」「三種結果的分數變化」「分數預測：」「無效決策 - 會扣分數！」「最佳決策 - 分數 +30！」「良好 - 分數 +15」
  - 第四關「分數加分」「分數：+N」
  - 第五關「⭐ 分數」「分數 +N」「分數: +N」
  - 第六關「分數 +50」
- 刪掉「ELO 積分系統」和指定的三句 AlphaGo。
英文：
- ⭐ Score: good decisions add points. This is the score for this run and resets when you replay.
- INVALID - Score will drop!｜OPTIMAL - Max score +30!｜GOOD - Score +15｜OK, but add N+ pts for the max score!｜Score bonus: +N
- 其他都是 Score。

━━ A2 第三關新數字表（等明覺重算，還沒改遊戲）━━
只改數字：歡喜 R、成長機率 P（停留 = 1 − P），加領袖終點獎勵。故事、行動、階段名稱不動。γ = 0.9，領袖是終點，V(領袖) = 80。
V(s) = max_a [ R(s,a) + γ ( (1−P)·V(s) + P·V(s+1) ) ]
新舊數字（R／P，舊 → 新）：
新朋友：只是看看 1/0.40 → 2/0.30｜打個招呼 3/0.70 → 1/0.65｜回家 0/0 → 0/0.05
好奇者：今天不行 1/0.30 → 2/0.20｜今天幫忙 5/0.80 → 3/0.70｜只拿食物 0/0.10 → 4/0.05
幫手：偶爾來 3/0.50 → 4/0.35｜參加培訓 8/0.90 → 2/0.90｜休息一下 1/0.20 → 1/0.10
常客：繼續幫忙 5/0.60 → 5/0.25｜指導 Marcus 12/0.90 → 4/0.80｜減少時間 2/0.30 → 2/0.15
導師：還沒準備好 5/0.40 → 7/0.20｜接受培訓 20/0.95 → 2/0.90｜考慮一下 3/0.60 → 3/0.45
領袖終點獎勵：0 → 80
Q 值（γ = 0.9，★ 是最佳）：
新朋友 V = 53.81：只是看看 52.46｜打個招呼 53.81 ★｜回家 48.77
好奇者 V = 61.30：今天不行 58.07｜今天幫忙 61.30 ★｜只拿食物 59.40
幫手 V = 66.27：偶爾來 65.45｜參加培訓 66.27 ★｜休息一下 61.16
常客 V = 71.99：繼續幫忙 70.79｜指導 Marcus 71.99 ★｜減少時間 67.39
導師 V = 76.43：還沒準備好 76.43 ★｜接受培訓 73.68｜考慮一下 73.23
三種策略各階段長期價值：
最佳：53.81／61.30／66.27／71.99／76.43
只看眼前（只是看看、只拿食物、偶爾來、繼續幫忙、還沒準備好）：39.46／46.67／61.48／68.30／76.43
只看成長（打招呼、今天幫忙、參加培訓、指導 Marcus、接受培訓）：52.07／59.27／63.91／69.33／73.41
驗收（實測）：
a. V 從新朋友一路升到導師，再到領袖 80：過
b. 新朋友、好奇者、幫手、常客四階段，眼前歡喜最多的都不是最佳：過
c. 導師階段成長最高是「接受培訓」，最佳是留下來帶人的「還沒準備好」：過
d. 每階段歡喜最多和成長最高是不同行動：過
e. γ 改 0.5，新朋友變「只是看看」，導師變「接受培訓」：過
f. 停留機率都大於 0，「這次機率沒有站在你這邊」仍會出現：過
最佳和第二名差距：新朋友 1.36、好奇者 1.91、幫手 0.83、常客 1.20、導師 2.75。
故事意思：
- 導師階段最佳是「還沒準備好」，瑪雅每週仍有 20% 機會往上，故事照樣走到第一位本土女委員。
- 好奇者階段「只拿食物」眼前歡喜最多，長期最好的是「今天幫忙」。
畫面新文字草稿（只在最佳和看起來最好的不一樣的階段出現）：
中：看起來最好的是「{行動}」（{眼前歡喜最多／成長機率最高}），但價值迭代把之後幾週一起算，建議「{最佳行動}」。
EN: The option that looks best is "{option}" ({most joy right now / highest chance to grow}), but value iteration also counts the weeks ahead and recommends "{best}".
確認後才做：改遊戲數字、讓模組支援終點獎勵、加測試鎖住 b、c、d、e。

━━ A3 第六關判決改成現場推理（2f877f7，做好）━━
- 新模組 assets/js/l6-fol-chain.js：一階邏輯前向鏈結 FOL-FC-ASK，事實和規則寫成資料。
- 規則一：∀x Registered(x) ∧ Completed(x) ⇒ Eligible(x)
- 規則二（新）：∀x Eligible(x) ∧ HighMotivation(x) ⇒ Admitted(x)
- 模組只回答「推得出／推不出」。系統把推不出 Eligible 當成不符合，是封閉世界假設，畫面寫「推不出 → 系統當成 FALSE ✗」。
結果：
- Lily：錄取
- DeShawn：Eligible 推得出，Admitted 推不出 → 待定（缺 HighMotivation(DeShawn)）
- Marcus：Eligible 推不出 → 拒絕（缺 Completed(Marcus)）
- TELL(KB, Completed(Marcus)) 之後：Eligible(Marcus) 推得出 ✓
驗收：
- 畫面沒有寫死的判決：過。（讀碼＋實測）
- 改一個事實畫面跟著變：過。拿掉 Completed(Lily)，Lily 變拒絕。（實測，測試 45 項）
新中文：推得出 ✓｜推不出｜系統當成 FALSE ✗｜缺｜系統規則
英文：derivable ✓｜not derivable｜the system treats it as FALSE ✗｜missing｜System Rules

━━ A4 第二關多規則知識庫（草稿，等明暺審）━━
- 符號：A = 拿到全勤獎（新）、T = 有 Tiger Paw 點數可以用（新）、H、W、F、G、C（原有）。
- 規則：R1 A ⇒ T｜R2 T ∧ H ∧ (W ∨ F) ⇒ C｜R3 G ⇒ F
- 事實：每次結帳放 A、H、W 或 ¬W；愛心桶再加 G。
推導（真值表實測）：
- 點數夠：R1 推出 T，R2 推出 C，用 2 條規則，KB ⊨ C（3 個模型）。
- 超過點數：推不出 C（4 個模型，1 個 C 為假）。
- 愛心桶 Marcus 籃球、Mai 顏料組：R1、R3、R2 三條，KB ⊨ C（1 個模型）。
- 所以每一次結帳都用到 2 條以上規則。
新文字：
- 符號：A = Attendance：拿到全勤獎｜got the Perfect Attendance Award；T = TigerPaw：有 Tiger Paw 點數可以用｜has Tiger Paw points to spend
- 側欄「可結帳？ ❌／✓」改成「KB ⊨ C？」｜Does KB ⊨ C?
  - 作答前：「結帳時再判斷」｜Decide at checkout
  - 推得出：「推得出 ✓」｜Derivable ✓
  - 推不出：「推不出：W 是假的，F 也推不出」｜Not derivable: W is false and F cannot be derived
- 答完說明，推得出：「每一個模型裡 C 都為真，所以 KB ⊨ C。先用 A ⇒ T 推出 T，再用 T ∧ H ∧ (W ∨ F) ⇒ C 推出 C，用了兩條規則。」｜C is true in every model, so KB ⊨ C. First A ⇒ T gives T, then T ∧ H ∧ (W ∨ F) ⇒ C gives C. That takes two rules.
- 答完說明，推不出：「有一個模型裡 C 為假，所以 KB ⊭ C。W 是假的，F 也推不出，所以推不出可以結帳。」｜C is false in one model, so KB ⊭ C. W is false and F cannot be derived, so checkout does not follow.
- 愛心桶按鈕：「加上 G：老師確認平常有好表現」｜Add G: the teacher confirms everyday good behavior
- 愛心桶說明：「用 G ⇒ F 推出 F，再用 A ⇒ T、T ∧ H ∧ (W ∨ F) ⇒ C 推出 C，一共三條規則。」｜G ⇒ F gives F, then A ⇒ T and T ∧ H ∧ (W ∨ F) ⇒ C give C. That takes three rules.
- 「用了哪幾條規則」會由前向鏈結現場算，不寫死。

━━ A5 第五關（草稿，等明暺審）━━
現況（實測，列舉推論，拜訪前 → 拜訪後）：
- Johnson 5% → 22%
- Maria 85% → 71%
- Tane 71% → 48%
- 陳奶奶 3% → 6%
- Devon 72% → 56%
五個人四項證據全部已知，列舉推論沒有要加總的。
改法（建議選項甲）：Devon 剛搬來，「社區連結」沒有紀錄，畫面標「未知」。拜訪後他說剛搬來，連結補成「低」。
新的拜訪前後表（實測）：
｜人｜拜訪前｜拜訪後｜方向｜拜訪聽到的事｜網路有沒有對應節點
｜Johnson｜5%｜22%｜升｜老伴上個月走了，假裝很好｜沒有，只能用「壓力 → 高」代替
｜Maria｜85%｜71%｜降｜剛找到新工作，事情在好轉｜有，壓力 → 中
｜Tane｜71%｜48%｜降｜每週偷偷幫 Johnson 先生倒垃圾｜有，連結 → 高
｜陳奶奶｜3%｜6%｜升｜想念台灣的家，很久沒人聊天｜沒有，只能用「互動 → 很少」代替
｜Devon｜46%（連結未知）｜56%｜升｜剛搬來｜有，連結 → 低
- 排名不變：拜訪前 Maria、Tane、Devon 在前三。
- 加總那一步（實測）：
  - 需要關懷：0.25×0.70 + 0.35×0.60 + 0.15×0.75 = 0.4975
  - 不需要：0.25×0.30 + 0.35×0.40 + 0.15×0.25 = 0.5025
  - 再乘上其他證據、正規化，得到 46%。
- 選項乙（互動未知）：Devon 72% → 67%。但互動是末端節點，三個可能加起來一定是 1，看起來有加總，其實沒有作用。
新文字草稿：
1. Devon 卡片：連結「未知」｜Unknown
2. 計算說明（只在 Devon 出現）：「Devon 剛搬來，還沒有社區連結的紀錄，所以標「未知」。列舉推論把連結的三種可能（高、低、無）都算進去：每一種的機率，乘上那種情況下需要關懷的機率，再加起來。」｜Devon just moved here, so there is no record of his community connection yet. It shows as Unknown. Enumeration counts all three possibilities (high, low, none): each one's probability times the chance of needing care in that case, added together.
3. Johnson 拜訪後：「這次聽到的是失去老伴的悲傷。這個網路沒有「悲傷」或「孤單」的節點，最接近的只有「壓力」，所以只把壓力改成高，數字只從 5% 動到 22%。網路量不到這件事。」｜What you heard on this visit was grief over losing his partner. This network has no node for grief or loneliness. The closest is Stress, so only Stress changed to high, and the number moved only from 5% to 22%. The network cannot measure this.
4. 陳奶奶拜訪後：「這次聽到的是想念台灣的家，也很久沒人聊天。這個網路沒有「想家」或「孤單」的節點，只能把互動改成很少，數字只從 3% 動到 6%。網路量不到這件事。」｜What you heard was that she misses her home in Taiwan and has had no one to talk to for a long time. This network has no node for homesickness or loneliness, so only Interaction changed to rare, and the number moved only from 3% to 6%. The network cannot measure this.
5. 機率表不動。實作時加測試：Devon 的查詢不含連結，列舉推論對它加總的結果要等於手算。
要注意：Devon 的洞見句「這次數據是對的！」原本是在 72% 下寫的。改成 46% → 56% 之後，這句還說得通（拜訪後機率上升），但沒那麼強。我沒動，請明暺看。

━━ A6 第七關照實標示（d71f4aa，做好）━━
- 三個章節前加「延伸閱讀：」｜Further reading:
- 新一行：「這一關沒有演算法在算，是一場討論。」｜No algorithm runs in this level. It is a discussion.
- 中英西文、兩種寬度實測，沒有超出寬度。

━━ A7 第八關（bd8a239，做好）━━
1. 第三幕原本沒有跟完整 Minimax 並列。（讀碼）
2. 現在每次預演後多一行對照：
- 剩 6 個時間單位以內，同一局面再用完整 Minimax 算：寫出 MCTS 預演幾次、選哪步，Minimax 選哪步、最壞情況關懷分數，以及一致、一樣好、或 MCTS 較差。
- 更早的局面寫明太大、算不完。
- 實測：剩 7 個時要 25.6 萬個節點、8 秒；剩 6 個以內最多約 3.6 萬個節點，雲端瀏覽器約 0.1 秒。
- 玩一次看到「選的不一樣但一樣好」；另一次看到 MCTS 真的選差（2 分對 3 分）。
3. mcts_core.js 已刪除。新測試 25 項、第八關原本 3304 項都過。
4. UCT 常數實測：40 個局面，用 alpha-beta 算真正最好的。
- A 現狀：100 次預演 31/40，500 次 29/40。預演越多反而沒變好，探索太少。
- B 效用換算成 0 到 1：35/40、35/40。
- C 常數 √2 × 5：30/40、35/40。
- 選 B 或 C 後，第三幕結果和 MCTS 測試都要重跑。
新中文：
- 同一個局面對照：MCTS 預演 {次數} 次，選「{行動}」。完整 Minimax 選「{行動}」，最壞情況關懷分數 {分數}。
- 兩者一致。
- 選的不一樣，但 MCTS 選的最壞情況也是 {分數}，一樣好。
- 兩者不一致：MCTS 選的最壞情況只有 {分數}。預演次數有限，抽樣會出錯。
- 這個局面還剩 {N} 個時間單位，完整 Minimax 在手機上算不完，這一步只有 MCTS。剩 6 個以內才會並列對照。
英文：
- Same position, side by side: MCTS ran {n} rehearsals and picks "{move}". Full Minimax picks "{move}", with a worst-case care score of {score}.
- They agree.
- Different moves, but the MCTS move also has a worst case of {score}, so it is just as good.
- They disagree. The MCTS move has a worst case of only {score}. With limited rehearsals, sampling can get it wrong.
- {N} time units are left here, too many for full Minimax on a phone, so this step shows MCTS only. The side-by-side check appears once 6 or fewer are left.

━━ A8 AIMA 第四版章節對照（做好）━━
來源：aima.cs.berkeley.edu 第四版完整目錄（實測，網頁讀過）。畫面上沒有圖號。
17 處全部一致：
- 首頁 L1 第 3 章、簡介第 3 章、第一關 3.5.2 A* search
- 首頁 L2 第 7 章（7.4 命題邏輯）
- 首頁和第三關 第 17 章（17.2 MDP 演算法）
- 首頁 L4 和第四關 第 7 章（7.1 知識型代理人）、第四關消解法 §7.5（消解法在 7.5.2）
- 首頁 L5 第 12–13 章（貝氏網路 13.2、精確推論 13.3）
- 首頁 L6 第 8–9 章（前向鏈結 9.3）
- 首頁 L7 第 27 章、第七關 27.3 AI 倫理、16.7 未知的偏好、18.2.5（書上是 Uncertain payoffs and assistance games）、22.6（書上是 Apprenticeship and Inverse Reinforcement Learning）
- 首頁 L8 第 5 章（5.2 Minimax、5.3 Alpha-Beta、5.4 MCTS）

━━ B 金幣（做好的部分）━━
1. 第一關第一張卡（af94433）：「集滿 0 枚開啟」改成「直接開始」｜Start here｜Empieza aquí；第二張卡英文用單數「Opens at 1 coin」、西文「Se abre con 1 moneda」：過（實測）。卡片解鎖仍只算第一關自己的金幣（讀碼）。
2. 共用錢包（b296f9a）：
- 沿用 jok_progress：第一關 4 枚照舊，第二到六關和第八關各 1 枚，最多 10 枚：過。
- 每關只給一次：過。
- 第八關兩個存放位置統一成一個：過，首頁兩種都讀得到。
- 新測試 21 項過。（實測）
3. 第四關金幣：玩家自己把家庭護送回 (1,1) 才給：過。這一局只要 AI 演示走過一步，就不算進 rescues，也不給金幣，另外記成 AI 救援：過。測試補了。（實測）
4. 第八關金幣：第一幕贏就給，示範不會觸發：過。（實測＋讀碼）
5. 顯示（1debeea）：
- 「🪙 金幣：N」放在首頁章節標題下、第二到八關的開始畫面（第四關在難度列下面，第八關在說明頁）、護照頁。
- 結尾頁放在護照卡上，寫「金幣：N／10」。
- 都自己一行，不跟 ⭐ 分數並排。
- 第一次看到時，下面附明暺那句說明，只出現一次。
- 換語言會跟著換：過。拿到金幣時，畫面上方跳出「🪙 +1 金幣（金幣：N）」幾秒。（實測）
6. 門檻（bdad993）：
- 第四關 6×6 耐力要 4 枚，難度列和救援完成選單兩個入口都擋，裸推理不擋：過。
- 第八關工程師視角要 5 枚：過。
- 沒到門檻時按鈕有 🔒，按下去顯示「集滿 N 枚開啟，目前 M 枚」。實測 1 枚和 4 枚、4 枚和 5 枚，各三種語言都對。（實測）
- 第八關第三幕的 MCTS 對照行在工程師視角外面，人人看得到。
新中文（空海寫的，請審）：拿到金幣的提示「🪙 +1 金幣（金幣：N）」。其他都是明暺給的字。
英文：🪙 Coins: N｜🪙 Coins: N/10｜🪙 +1 coin (Coins: N)｜Opens at N coins. You have M.｜You earn coins only when you truly understand, and they stay with you. The score belongs to this run and resets when you replay.

━━ B 預測題草稿（等明暺審）━━
共通規則：每次遊玩只能答一次，第一次答對才給金幣，答錯照常往下走，正解一律現場算。
第六關（A3 已做好，審過就能做）
- 位置：申請者畫面按「查看系統判決」之後、判決出來之前。
- 題目：「判決出來前先猜：知識庫推得出 Marcus 符合資格嗎？」｜Before the verdict, guess: can the knowledge base derive that Marcus is eligible?
- 選項：推得出符合｜Derivable: eligible；推得出不符合｜Derivable: not eligible；推不出｜Not derivable
- 正解由模組現場算，現在是「推不出」。
- 答對：「答對了。知識庫裡沒有 Completed(Marcus)，所以推不出 Eligible(Marcus)。」｜Right. The knowledge base has no Completed(Marcus), so Eligible(Marcus) cannot be derived.
- 選「推得出符合」：「再想想：Marcus 有 Registered，但知識庫裡沒有 Completed(Marcus)，規則一的前提不齊，所以推不出。」｜Not quite. Marcus has Registered, but the knowledge base has no Completed(Marcus), so rule 1 is missing a premise and nothing follows.
- 選「推得出不符合」：「再想想：這個知識庫只有「如果…就…」的規則，推不出任何人不符合。推不出 Marcus 符合，那叫「推不出」。」｜Not quite. This knowledge base only has "if ... then" rules, so it can never derive that anyone is not eligible. Failing to derive eligible is "not derivable."
第三關（A2 確認後才做）
- 位置：玩家到了「最佳行動和看起來最好的不一樣」的第一個階段，選行動之前。
- 題目：「先猜：在這個階段，價值迭代會建議哪一個行動？」｜First, guess: at this stage, which action will value iteration recommend?
- 選項：這個階段的三個行動，正解由價值迭代現場算。
- 答對：「答對了。」加上 A2 那句畫面新文字。｜Right. + the A2 sentence
- 答錯：「價值迭代建議的是「{最佳行動}」。」加上 A2 那句。｜Value iteration recommends "{best}". + the A2 sentence
第五關（A5 確認後才做）
- 位置：拜訪拿到新證據後、公布重算機率之前。
- 題目：「先猜：加上剛才拜訪聽到的新證據，網路現在算出來誰最需要關懷？」｜First, guess: with the new evidence from your visits, who does the network now say needs care most?
- 選項：五位鄰居，正解是重算後機率最高的那位，現場算。
- 答對：「答對了，網路算出來是 {名字}（{機率}%）。」｜Right. The network says {name} ({p}%).
- 答錯：「網路算出來是 {名字}（{機率}%）。」｜The network says {name} ({p}%).

━━ 接下來 ━━
等明暺選上面 9 件、明覺重算第三關。有回覆再整份重發這一份。
