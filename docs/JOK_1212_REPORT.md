# 1212 JOK 修正說明（repo 副本）

這份是 Drive「1212 JOK 修正說明」最上面那則回報的副本，最新的放最上面。Drive 和這裡內容一致。

## 12/29 空海回報（八）：乙段八關走查和丙段清單做完，可直接修的已修好
這一則接在回報（七）上面，最新的在最上面。乙、丙兩段都做完。候選分支的遊戲程式最新是 684435f（走查修正每關一個 commit），這份回報另外一個 commit，PR #31 跟上，沒有合併，main 還是 1af569a。截圖和清單在新分支 claude/jok-screens（2980ee0），不進 PR #31。

一、乙段走查（版本 64e1afc，遊戲程式等於甲段做完的 d9dd5de）
1. 範圍：首頁加八關，每關從進入走到靜心之門和護照，交接板列的分支全部走到（實測，雲端無頭瀏覽器）。中文、英文寬 390 每個畫面一張整頁截圖；西文 390、三種語言 412 自動量測，量到問題才截圖。
2. 畫面數：首頁 12、第一關 32、第二關 31、第三關 25、第四關 16、第五關 36、第六關 25、第七關 23、第八關 20，共 220 個畫面。每張圖都在 300 KB 以下。
3. 放在哪：claude/jok-screens 的 screens/ 資料夾。每關一個 index.md（每張圖是哪個畫面、怎麼走到的、量到的問題、走查筆記），screens/TEXT_levelN.md 是從瀏覽器取的畫面文字，照畫面順序，中｜英｜西三欄。screens/README.md 是說明。
4. 54 次走查（首頁和八關各 6 次）全部沒有 console 錯誤。載入失敗只有背景音樂和首頁影片的 ERR_ABORTED，是換頁或關影片時瀏覽器中斷下載，直接抓都是 200（實測）。
5. 交接板沒列、所以沒走的：第一關「沒去阿嬤家」的示範結局、第一關預測沒過重來、第八關第一幕輸、第三幕輸、第二幕「沒剪到」的分枝、自選格子。第二關「超過點數」結帳在遊戲裡做不到（購物車放不進超過點數的東西，讀碼）。

二、可以直接修的：已修在候選分支，每關一個 commit（要退回可以單退一關）
沒有新增或改動任何玩家看得到的字，所以這一段沒有新的西文。修正後八關再量一次（西文 390、中文 412，首頁到第二關另加英文 390）：橫向超出、文字被裁全部消失，0 console 錯誤（實測）。測試、i18n／feedback／GA4 檢查、各關自己的測試全過，第一關不變量 25 項全真。
1. 語言沿用（第二到第八關）：原本第二、四、五、六、八關一開就是中文，第三、七關一開就是英文，不管首頁選了什麼。現在每關開場讀首頁存的語言，切換語言也會存回去，下一關跟著用（實測三種語言）。
2. 第一關（e681f80）：控制列的 ✓ 鈕一直顯示而且點了沒反應（CSS 把隱藏蓋掉了），現在真的隱藏，過關後才出現；競速結算右上的步數框和下方固定列不再蓋住評星和 ↻ ✓ 🔊；調參那句不再被 🏠 蓋住；語言鈕、🏠、「← 選單」手機上 44px。
3. 第二關（aa6c3f7）：412 寬多 9px（390 寬多 5 到 9px）那一項找到原因，是隱藏的分數說明框把頁面撐寬，現在改在徽章下方靠右，0px 超出；語言鈕不再蓋住商店標題、「學生 N/6」、商品格和靜心之門標題；語言鈕 44px。
4. 第三關（16d7aa7）：遊戲頂列在手機上擠成一字一行（「第三關：MDP」一個字一行、「← 選單」斷三行），ES 鈕超出畫面 4 到 7px，現在頂列分兩排；旅程六站的連接線不再掛在行首行尾；價值迭代 ◀ ▶ 從 24px 變 44px。
5. 第四關（0de1130）：卡死的地方：救援後的選單裡點鎖住的 6×6，選單會關掉，之後沒有任何按鈕能回選單或進靜心之門，只能再救一次。現在選單不關，鎖住的說明（原有的文字）直接顯示在選單裡，下面就能進靜心之門。金幣門檻沒改。語言鈕不再蓋住靜心之門標題（標題和呼吸圈比原本低約 52px）；按鈕 44px。
6. 第五關（3c19055）：預測題「網路算Johnson 先生」少一個空格，現在是「網路算 Johnson 先生」，字沒改，其他四位不變；機率條上的 💗 被裁掉一截，現在完整；西文「🔄 Borrar」斷兩行，現在一行；金幣提示不再蓋住語言鈕；按鈕 44px。
7. 第六關（ca3ed12）：語言鈕 44px；金幣提示不再蓋住語言鈕和 🔊。
8. 第七關（4b9780b）：按「還有別的方法嗎？」出現卡片 C 之後，A、B 兩張被擠出畫面、「Save 5」「Save 1」被切一半（容器 445px 寬，390 的螢幕），現在手機上 C 在上、A 和 B 在下，不超出；語言鈕不再蓋住封面徽章；AI 顧問泡泡不再被卡片蓋住；分析畫面的語言鈕加深色底，不再透明浮在終端機文字上；「↻ 再玩一次」加深底色，看得清楚；按鈕 44px。
9. 第八關（684435f）：工程師視角那一行在英西畫面顯示中文，而且第一幕的節點數一直是「—」，現在跟著語言（用程式裡原有的英西文字）並顯示第一幕 122 個節點；第一、三幕自動捲動後頂列不再蓋住目標和計時；西文底列不再擠成兩排；結束畫面收起「↻ 重來這一幕」和 ⏸；第一幕結果「…那個計畫。 · 關懷分數：4」句號後不再接「 · 」，字沒改。

三、修了但有取捨，請明覺看
1. 第八關：手機上 🏠、語言、⏸ 改成跟著頁面捲走，不再固定在頂端。好處是不蓋內容；代價是自動捲動後要往上滑才看得到這三顆。
2. 第七關：語言鈕加了深色底之後會蓋到火車畫面，所以手機上火車往右移了 26px，大小沒變、沒裁切，只是略偏右。不要的話退掉那兩行。
3. 第四關：靜心之門的標題和呼吸圈往下移約 52px，背景圖沒動。
4. 第一關：競速結算的捲動位置每次不完全一樣（遊戲連捲兩次，加上茶的照片還在載入），多數時候不蓋字，偶爾 🏠 會蓋到評星說明最後一行，玩家可以自己往下滑。要完全穩定得改捲動的時間點，這次沒做。

四、可以修但需要新的文字，沒有改，請明覺或明暺決定
1. 第一關頂列「🚚 Level 1: A* Search」中文、西文畫面也是英文。建議：第一關：A* 搜尋｜Level 1: A* Search｜Nivel 1: Búsqueda A*
2. 第二關開場標題「Level 2: Propositional Logic」中文、西文畫面也是英文。建議：第二關：命題邏輯｜Level 2: Propositional Logic｜Nivel 2: Lógica proposicional
3. 第五關陳奶奶那句，中文最後一句是「謝謝你聽我說。很久沒人跟我聊天了。」，英文和西文只有「謝謝你聽我說」，少了後半句。後半句是網路把她「互動」改成很少的理由（灰框裡英西都有寫到）（讀碼）。
定案後我再加，西文交樞衡。

五、只列出來、沒有改的（故事、說明文字、數字和規則、圖）
1. 分數重玩不歸零：第二、四關開場寫「分數是這一局的，重玩會重算」，可是重玩（第二關）、重置同一世界和新世界（第四關）分數都沒有歸零，第二關結尾會顯示兩局加起來（實測 +255 變 +780）。計分規則照協調者的話不改，要改程式還是改那一句，請明覺決定。
2. 第一關示範 AI 說「阿嬤家不在最短路上」，其實經過阿嬤家也有一條 12 步的最短路，A* 平手時選了另一條；第 7 個畫面玩家也是 12 步到（讀碼、重算）。
3. 第六關三位申請者的 95%、45%、12% 和分數條寫在 HTML 裡，旁邊寫「系統已根據 FOL 規則做出判斷」，邏輯程式只回答推得出或推不出，沒有算百分比；「+50」分也是寫死的字（讀碼）。
4. 第八關第二幕「點你認為可以跳過的分枝」不管點哪一條都回「✅ 跳過了」，三條分枝其實都只剪掉一部分（19/36、8/42、27/43），這題答不錯（讀碼、重算）。
5. 第七關「AI 更新了對你偏好的估計」「我第一次猜錯了」來自固定對照表，沒有估計也沒有存；ALIGNMENT-SANDBOX 的數字是亂數往上跳（讀碼）。
6. 第八關第三幕分數 0 以下時，標題是「時間到」，內文還是贏的那一句（讀碼）。
7. 靜思語：第五關結尾那句只有中文和固定英文，英西畫面照樣顯示，沒有西文「traducción no oficial」，而且寫「證嚴法師」，第三、四關寫「證嚴上人」；第二、七關的靜思語在西文畫面也沒有西文那一行；第三關結尾那句說明夾在靜思語和「— 證嚴上人」中間，讀起來像也是上人的話。
8. 中文介面的半形標點：第一關故事裡的逗號（「正因為你常常來送食物包,才發現…」等四句）、第三關價值迭代面板（「第 30 輪,共 30 輪(已收斂)」）、第二關「滿意的學生:」。
9. 第一關競速結果 AI 說「我承認，你把效率和善良同時算進去了…你贏得漂亮」，是把稱讚放在 AI 嘴裡（第二關原則只管第二關，這裡列出來）。
10. 第二關典禮提示寫喜好和品格（「她喜歡來上學」「他總是幫助和關心別人」），開場「幫助 Roxanne 為學生慶祝！」，回報（七）已列。
11. 圖：第七關拉桿和長者兩張圖有烤進去的灰白格子背景，結局 C 圖裡有英文字；第二關靜心之門背景在直立手機上只佔中間一段，金色標題對比很低；第六關申請者資料庫的淡灰副標看不清楚。
12. 還沒到 44px 的少數按鈕（交接板只要求修版面，這些我沒動）：第一關 ⏮、「看 AI 怎麼想」、地圖格子 39 到 43px；第二關 🎵 和卡片按鈕 36 到 40px；第四關「關閉」42px。
13. 金幣提示出現的 3 秒會蓋住第三、八關的標題或語言鈕（第五、六關已移開）。

六、丙段清單（claude/jok-screens 的 screens/）
1. CLAIMS.md：130 句教科書章節、演算法名稱、公式說明，逐句對到程式函式。一致 94、部分 15、只是文字沒有計算 16、不一致 5（就是上面第五節 1 到 4，第 1 項含第二、四關兩處）。15 處章節號全部對得上 AIMA 第 4 版，畫面上沒寫第幾版，拿第 3 版的人會覺得第五、七關章號不對。
2. NUMBERS.md：畫面上 136 個數字，即時計算 63、一部分寫死 27、純寫死 46；會讓人以為是演算法算的寫死數字 7 項另外列一張表。
3. ENGLISH.md：英文 77 處，其中中英意思不一致 10 處、術語不對或不標準 9 處，每處附建議英文，沒有破折號，靜思語官方英文沒動。最明顯的是第八關「the Engine chose closed a road」文法錯，和第七關時間到那句中英意思不同。

七、請明覺回答（寫在交接板上就好）
1. 第三節四個取捨要不要留。
2. 第四節三句新文字照建議加，還是另定。
3. 第五節第 1 項：分數重玩不歸零，改程式讓它歸零，還是改開場那句。
4. 第五節其他項目和丙段三份清單，哪些這一輪要改、哪些合併後再說。

## 12/29 空海回報（七）：交接板 08:55 甲段做完，第二關文字只寫事實
這一則接在回報（六）上面，最新的在最上面。甲段做完先回報，給明覺核對第二關；乙段（八關走查）接著做。候選分支最新是 d9dd5de，PR #31 跟上，沒有合併，main 還是 1af569a。

明暺 08:54 的話：「照明覺交接板最上面 12/29 08:55 那一則做，甲、乙、丙三段照順序，每做完一段就推上去並回報。晨報寫的「三句都照擬稿用」作廢。」

一、甲 1 到 3（e0f2170，回報（六）已寫）：買到那句、重玩那句照定稿，結尾標語拿掉，改列「這一次，同學一共捐了 N 點。」（0 點不顯示）。

二、甲 4：照原則改的文字（單獨一個 commit d9dd5de，要退回可以只退這一個）
改前 → 改後（中文；英西在第四節）
1. 結果卡（Marcus、Mai）標題「有點難過...」→「{名字} 這一次沒有買到{想要的東西}。」例：Marcus 這一次沒有買到籃球。（實測）
2. 結果卡（Marcus、Mai）內文「{名字} 買不到真正想要的東西...」→「{名字} 買了{買的東西}。」例：Marcus 買了鉛筆。（實測）
3. 結果卡（其他同學）標題「超開心！」「還可以！」→「{名字} 買了{買的東西}。」例：Tane 買了籃球、跳繩。（實測）
4. 結果卡（其他同學）內文「{名字} 買到想要的了！」「{名字} 還算滿意。」→「用了 N 點，還剩 M 點。」原本「買到想要的了」是用「花了一半以上點數」判斷的，不是真的看買了什麼，所以一起換掉。（讀碼、實測）
5. 分數面板「🎯 很棒的選擇！物超所值！」和「💡 可以，但再加 N+ 點可得滿分！」→「用了 N% 的點數。」（實測）
6. 分數面板「最佳決策 - 分數 +30！」「良好 - 分數 +15」→「結帳 +30」「結帳 +15」。（實測）
7. 分數面板「無效決策 - 會扣分數！」→「超過點數：結帳 −10」；「⚠️ 超支了！請移除商品。」→「⚠️ 購物車超過點數。」（讀碼，購物車放不進超過點數的東西，實際看不到）
8. 捐點數那一格「{名字} 還剩 N 點。要把剩下的點數捐進愛心桶嗎？」→「{名字} 還剩 N 點。」後面接原本兩顆按鈕。（實測）
9. 結帳那一題答錯「再想想：」→「不對。」（實測）
10. 開場和典禮的分數說明「做對決策會加分。」→「頒獎和每次結帳都會改變分數。」（讀碼）
11. 商店上方計數「開心」「失望」→「滿意」「沒買到想要的」。「滿意」和結尾明暺留下的「滿意的學生」一致。（實測）
12. 程式裡一張沒用到的舊文字表（UI_TEXT，裡面也有「有點難過」等句子）整個刪掉，畫面不受影響。（讀碼）
表情符號照舊（😢😊🙂）。實測：390 寬中英西各走一次商店六位同學，結果卡、面板、捐點數那一格、計數都是新文字，0 錯誤。測試新增 21 項，l2-prop-logic 113 項通過；其他測試和三個檢查通過，第一關不變量 25 項全真。

三、掃到但沒有改的（交接板說故事和規則不動；請明覺看）
1. 六位同學的願望台詞（例如 Marcus「我好想要那個籃球... 🏀」、Mai「好希望能買到顏料組... 🎨」）：交接板寫明是故事，不動。
2. 典禮上校長的「下一位：{名字}！」和開場「幫助 Roxanne 為學生慶祝！」：屬於故事，不動。
3. 典禮提示寫喜好和品格（「他對大家都很友善」「他總是幫助和關心別人」等）：屬於故事，不動。點數最多的 Wei-Lin 和 Tane 寫成友善、助人，容易讀成點數多就是人好，請明覺判斷。
4. 計分規則本身（滿意 +30、普通 +15、超支 −10，花一半以上點數算 +30）和面板上「😊 滿意」「🙂 普通」「😢 超支」三個標籤：是規則，不改。花得越多分數越高、剩下能捐的越少，這個取捨請明覺看。
5. Marcus 和 Mai 在商店的結果卡寫「這一次沒有買到…」，這時愛心桶還沒判斷，之後可能買到。句子是當下的事實，我沒有再改。

四、新增或改動的文字（中｜英｜西）
1. {名字} 這一次沒有買到{想要的東西}。｜{name} did not get the {item} this time.｜Esta vez, {nombre} no consiguió este artículo: {artículo}.
2. {名字} 買了{買的東西}。｜{name} bought: {items}.｜{nombre} compró: {artículos}.
3. 用了 {N} 點，還剩 {M} 點。｜Used {N} points, {M} left.｜Usó {N} puntos y le quedan {M}.
4. 用了 {N}% 的點數。｜Using {N}% of the points.｜Usando el {N}% de los puntos.
5. 結帳 +30／結帳 +15｜Checkout +30 / Checkout +15｜Al pagar: +30 / Al pagar: +15
6. 超過點數：結帳 −10｜Over the points: checkout −10｜Supera los puntos: al pagar −10
7. ⚠️ 購物車超過點數。｜⚠️ The cart is over the points.｜⚠️ El carrito supera los puntos.
8. {名字} 還剩 {N} 點。｜{name} has {N} points left.｜A {nombre} le quedan {N} puntos.
9. 不對。｜Not right.｜No es correcto.
10. ⭐ 分數：頒獎和每次結帳都會改變分數。這是這一局的分數，重玩會重算。｜⭐ Score: each award and each checkout changes the score. This is the score for this run and resets when you replay.｜⭐ Puntos: cada premio y cada compra cambian los puntos. Son los puntos de esta partida y se reinician al volver a jugar.
11. 滿意｜Satisfied｜Satisfechos
12. 沒買到想要的｜Didn't get what they wanted｜No consiguieron lo que querían
西文 12 條已加進樞衡的審稿清單和 Doc。

五、乙段接著做
八關走查推到新分支 claude/jok-screens，不進 PR #31。每走完兩關推一次。

## 12/28 空海回報（六）：第二關文字照明暺 19:10 定案改好，全關中文掃過一遍
這一則接在回報（五）上面，最新的在最上面。候選分支最新是 e0f2170，PR #31 跟上，沒有合併，main 還是 1af569a。

明暺 19:10 的原則（她的原話）：「絕對不把話放在玩家或角色嘴裡。第二關的每一句只能講發生了什麼，或標示一顆按鈕。不寫玩家該怎麼想、為什麼這樣做、做了代表什麼。不寫稱讚，不寫道理，不暗示玩家應該少買或應該捐。不寫 Marcus 和 Mai 的心情或感謝。不顯示誰捐給誰，點數進了愛心桶就是桶子的。」

一、照定案改好的四點
1. 買到的那一句：「規則一個字都沒改。同學捐的點數，讓「愛心桶夠補差額」（B）變成真的，所以 {名字} 可以結帳。」（實測）
2. 重玩這一關那一句只留：「這一次，大家剩下的點數全部捐出來也不夠。」後面沒有問句，也沒有「由你決定」。（實測）
3. 結尾的「做好事，隨時都算數。」整句拿掉，沒有換別的。結尾改列「這一次，同學一共捐了 N 點。」和原有的「滿意的學生：N/6」。N 是最後一次判斷時桶裡的點數，現場算；N 是 0 時這一句不顯示。實測：全部留著時不顯示，全部捐時顯示 248 點。（實測）
4. 沒有加任何其他感想句。
英西照意思重譯，西文 3 條已加進樞衡的審稿清單和 Doc（讀回比對過）。測試新增 4 項，l2-prop-logic 92 項通過；其他測試和三個檢查通過，第一關不變量 25 項全真。手機寬度 390 和 412、中英西跑過，0 錯誤。（實測，雲端瀏覽器模擬）

二、照原則掃第二關現有中文：不合或可能不合的（只列，沒有改，等明暺決定）
角色嘴裡的話：
1. 商店學生卡上，六位同學的願望用引號框起來，是角色說的話：Aaliyah「我想要蠟筆和筆記本！」、Wei-Lin「我想要籃球！」、Marcus「我好想要那個籃球... 🏀」、Sofia「可愛的東西！」、Mai「好希望能買到顏料組... 🎨」、Tane「好多選擇！🌟」。Marcus 和 Mai 那兩句的「好想要」「好希望」加刪節號，也帶心情。
2. 典禮上校長說的「下一位：{名字}！」（引號）。
心情：
3. Marcus 和 Mai 在商店結帳時，結果卡一定出現標題「有點難過...」和「{名字} 買不到真正想要的東西...」，這時愛心桶還沒判斷。
4. 其他同學結果卡的標題「超開心！」「還可以！」和「{名字} 還算滿意。」。
5. 商店上方的計數「開心」「失望」。
6. 典禮提示寫喜好和品格：「全勤獎！她喜歡來上學。」「他對大家都很友善。」「他最愛下課時間。」（Marcus）「她最愛學校早餐！」「她每天來找好朋友。」（Mai）「他總是幫助和關心別人。」點數最多的 Wei-Lin 和 Tane 寫成友善、助人，容易讀成點數多就是人好。
稱讚、評價、暗示怎麼買（商店右側「三種結果的分數變化」面板）：
7. 「🎯 很棒的選擇！物超所值！」「最佳決策 - 分數 +30！」「不錯！使用了 N% 預算。」「良好 - 分數 +15」「無效決策 - 會扣分數！」。
8. 「💡 可以，但再加 N+ 點可得滿分！」：暗示玩家多買。
9. 「⚠️ 超支了！請移除商品。」：叫玩家怎麼做。購物車本來放不進超過點數的東西，實際幾乎看不到。
10. 計分規則本身：滿意 +30、普通 +15，花得越接近自己的點數分數越高，剩下能捐的就越少。標籤「😊 滿意」「🙂 普通」「😢 超支」也寫心情。這是玩法的取捨，不只是一句話。
11. 開場「⭐ 分數：做對決策會加分。」：「做對」暗示有對的買法。
捐點數的提問：
12. 「{名字} 還剩 N 點。要把剩下的點數捐進愛心桶嗎？」：是問句，不是發生的事，也不是按鈕。可以只留「{名字} 還剩 N 點。」加兩顆按鈕。
結帳那一題：
13. 答錯時的「再想想：」：叫玩家怎麼想。可以只寫「不對。」
開場：
14. 「幫助 Roxanne 為學生慶祝！」：替玩家定了要做什麼。可能不合，請明暺看。

三、掃過、我判斷合原則的（沒有改）
捐或留著兩顆按鈕、「🪣 愛心桶：N 點」、「愛心桶裡現在有 N 點，是同學捐出來的。」、桶裡剩幾點夠不夠補的句子、「{名字} 這一次買不到想要的東西。愛心桶還差 N 點。」、「{名字} 買到想要的了！」、「這些點數買不到這位學生想要的東西，結帳是 +15。」、「這裡只比較三種結果的分數。真正往前想好幾步的搜尋，在第八關。」、進商店那句、結尾兩行。「再選一次」畫面列出每位同學剩幾點、捐或留著，看得到誰捐了，看不到捐給誰。

## 12/28 空海回報（五）：第二關照交接板 18:15 改版，孩子自己捐，大人退場
這一則接在回報（四）上面，最新的在最上面。第二關以這一則為準，取代回報（三）（四）裡第二關知識庫和愛心桶的部分。候選分支最新是 20c0605，PR #31 跟上，沒有合併，main 還是 1af569a。

明暺 18:34 的話：「第二關照明覺交接板 18:15 那則改，那一則取代今天之前所有關於第二關知識庫的內容。」「交接板上標明要給我看的三句文字，先擬稿給我看，不要自己定案。畫風這一輪不動。」

一、新的知識庫（照 18:15，五個符號、三條規則）
1. H 購物車裡有東西、W 自己的點數夠、B 愛心桶的點數夠補差額、P 付得起、C 可以結帳。R1 W ⇒ P、R2 B ⇒ P、R3 H ∧ P ⇒ C。A、T、F、G 和班級基金全部拿掉。（讀碼）
2. 四種事實組合和明覺重算一致：H、W 2 列 ⊨（R1、R3）；H、¬W、B 未知 4 列 1 列 C 假 ⊭；H、¬W、B 1 列 ⊨（R2、R3）；H、¬W、¬B 3 列 1 列 C 假 ⊭，前向鏈結推不出任何東西。（測試，另外寫 32 列真值表比對）
3. 商店結帳時還不知道愛心桶，B 不放進 KB。結帳結果和原本的算術規則一致（3,525 組）。（測試）

二、畫面改了什麼
1. 進商店前多一張卡：「Tiger Paw 點數是這一週在課堂上的表現，老師每天給。星期五中午，商店開張。」按鈕「進商店」。（實測）
2. 側欄和結帳那一題的符號換成 H、W、B、P、C。推不出時的說明改成「W 是假的，還不知道 B」；購物車空的另外一句。（實測）
3. 全勤獎留在典禮那一幕，不給點數。程式註解「全勤 +20」改成「這一週的 Tiger Paw 點數」。Marcus 和 Mai 的 deed 兩句刪掉。（讀碼）
4. 愛心桶：「愛心桶裡現在有 N 點，是同學捐出來的。」接著列兩位的差額。Mai 和 Marcus 各自判斷，差額小的先補，夠才補。每一位都有自己的 KB、五欄表和結果。（實測）
5. 推得出的那一位：前向鏈結的句子、擬稿那句（規則沒有改……），再加「買到想要的了！」。推不出的那一位：「{名字} 這一次買不到想要的東西。愛心桶還差 N 點。」不寫心情。（實測）
6. 只要有一位推不出，而且有人選了留著，就出現「再選一次」。四位可以逐一改成捐或留著，購物車不變，按「重新判斷」就重算。四位全捐了還是不夠，就出現擬稿那句和「重玩這一關」。兩個按鈕可能同時出現。也可以直接按「看結局」。（實測）
7. 結局照實算：全部留著時 4/6，全部捐時 6/6。（實測）
8. 金幣那一題移到愛心桶判斷第一位（差額小的那位）之前。題目照 18:15 的寫法，KB 那一行寫成「…, H, ¬W, B 還是 ¬B？」，所以作答前不露答案。正解由模型檢查現場算：桶 15 點時推得出，桶 14 點時推不出。第一次答對才給金幣，「再選一次」之後不再問。（實測、測試）

三、驗收 a 到 h
a. 畫面和程式裡找不到 A ⇒ T、G ⇒ F、班級基金、老師確認、deed 兩句、全勤 +20。i18n 檢查 138 項通過。（測試）
b. 四種事實組合的列數、⊨／⊭、每次推得出用的兩條規則都鎖進測試，l2-prop-logic 88 項通過。（測試）
c. 用遊戲資料算的差額是 Mai 15、Marcus 40，和明覺試算一樣。桶 0 點兩位都推不出；15 點只夠 Mai；54 點只夠 Mai，Marcus 還差 1；55 點兩位都夠。（測試）
d. 全部按留著可以走到結局，顯示 4/6，沒有當機。（實測）
e. 「再選一次」改成全捐之後結果跟著變（0 點變 248 點，兩位都買到）。四位全捐仍不夠時出現「重玩這一關」，按下去回到開頭並清空。（實測，l2-kindness-bucket 20 項通過）
f. 金幣題的正解在桶夠和不夠時不同，都是現場算的。（測試、實測）
g. 手機寬度 390 和 412、中英西都跑過，0 錯誤。五欄表 311px 放進 311px、333px 放進 333px。「再選一次」畫面改成名字一行、按鈕一行，390 放得下。（實測，雲端瀏覽器模擬，真手機還沒試）
h. 新西文 23 條已加進樞衡的審稿清單和 Doc。（讀回比對過）
其他測試全過，只有原本就壞的 l1-dojo-browser（缺 Playwright）。feedback 和 GA4 檢查通過，第一關不變量 25 項全真。

四、我自己決定、請明覺看的地方
1. 18:15 沒寫到、我補的文字：進商店按鈕、「B 還是 ¬B？」、桶裡剩幾點夠不夠補的兩句、模型數那句、「{名字} 這一次買不到想要的東西。」、再選一次畫面的三個字串、商店推不出的兩句。中英西全文都在下面第六節。
2. 「再選一次」只在有人選留著時出現（全捐了再選也不會變）。「重玩這一關」照 18:15，在四位全捐仍不夠時出現。
3. 點數不夠的同學如果超過點數沒買成，點數照原本記，不記成 0。頁面本來就擋住超過點數的購物車，實際玩不會發生。
4. 412 寬時商店畫面整頁寬 421px，比螢幕寬 9px。回報（三）就記過，這一輪沒有動。

五、等明暺定案的三句（已先擬稿給她，畫面先放擬稿）
1. 推得出那一句：規則沒有改。是同學捐的點數讓 B 變成真的，所以 {名字} 可以結帳。
2. 重玩這一關那一句：這一次，大家剩下的點數全部捐出來也不夠。重玩時，每個人買什麼由你決定。
3. 結尾的總結：沒有提到老師、班級基金或「全部買到」。只有「做好事，隨時都算數。」是當初和老師那條一起加的，我建議留著。另一個寫法是「給出去的點數，也是做好事。」

六、新增或改動的文字（中｜英｜西）
1. Tiger Paw 點數是這一週在課堂上的表現，老師每天給。星期五中午，商店開張。｜Tiger Paw points are for how students did in class this week, and the teacher gives them every day. On Friday at noon, the store opens.｜Los puntos Tiger Paw reflejan cómo les fue en clase esta semana, y su docente los da cada día. El viernes al mediodía, abre la tienda.
2. 進商店｜Go to the store｜Ir a la tienda
3. W = WithinBudget：自己的點數夠｜W = WithinBudget: their own points are enough｜W = WithinBudget: sus propios puntos alcanzan
4. B = Bucket：愛心桶的點數夠補差額｜B = Bucket: the Kindness Bucket has enough to cover the gap｜B = Bucket: el Bote de Bondad alcanza para cubrir la diferencia
5. P = CanPay：付得起｜P = CanPay: can pay for it｜P = CanPay: puede pagarlo
6. 推不出：W 是假的，還不知道 B｜Not derivable: W is false and B is not known yet｜No se deduce: W es falsa y todavía no se sabe B
7. 推不出：購物車是空的｜Not derivable: the cart is empty｜No se deduce: el carrito está vacío
8. 有一個模型裡 C 為假，所以 KB ⊭ C。W 是假的，這時還不知道 B，推不出 P，所以推不出可以結帳。｜C is false in one model, so KB ⊭ C. W is false and B is not known yet, so P cannot be derived, and neither can checkout.｜C es falsa en un modelo, así que KB ⊭ C. W es falsa y todavía no se sabe B, así que no se deduce P ni que se pueda pagar.
9. 有 {N} 個模型裡 C 為假，所以 KB ⊭ C。購物車是空的（¬H），所以推不出可以結帳。｜C is false in {N} models, so KB ⊭ C. The cart is empty (¬H), so checkout does not follow.｜C es falsa en {N} modelos, así que KB ⊭ C. El carrito está vacío (¬H), así que no se deduce que se pueda pagar.
10. 愛心桶裡現在有 {N} 點，是同學捐出來的。｜The Kindness Bucket now holds {N} points, given by classmates.｜El Bote de Bondad tiene ahora {N} puntos, donados por los compañeros.
11. B 還是 ¬B？｜B or ¬B?｜¿B o ¬B?
12. 愛心桶現在有 {桶} 點，{名字} 還差 {差額} 點。先猜：KB 推得出 {名字} 可以結帳嗎？｜The Kindness Bucket has {bucket} points, and {name} still needs {gap}. First, guess: can the KB show that {name} can check out?｜El Bote de Bondad tiene {bote} puntos y a {nombre} le faltan {diferencia}. Primero, adivina: ¿la KB demuestra que {nombre} puede pagar?
13. 桶裡剩 {N} 點，夠補 {名字} 的 {差額} 點，所以 B 是真的。｜The bucket has {N} points left, enough for {name}'s {gap}, so B is true.｜Al bote le quedan {N} puntos, suficientes para los {diferencia} de {nombre}, así que B es verdadera.
14. 桶裡剩 {N} 點，不夠補 {名字} 的 {差額} 點，所以 B 是假的。｜The bucket has {N} points left, not enough for {name}'s {gap}, so B is false.｜Al bote le quedan {N} puntos, no alcanzan para los {diferencia} de {nombre}, así que B es falsa.
15. 有 {N} 個模型裡 C 為假，所以 KB ⊭ C。｜C is false in one model / {N} models, so KB ⊭ C.｜C es falsa en un modelo / {N} modelos, así que KB ⊭ C.
16. （擬稿）規則沒有改。是同學捐的點數讓 B 變成真的，所以 {名字} 可以結帳。｜The rules did not change. The points classmates gave made B true, so {name} can check out.｜Las reglas no cambiaron. Los puntos que donaron los compañeros hicieron verdadera a B, así que {nombre} puede pagar.
17. {名字} 這一次買不到想要的東西。｜{name} can't get what they wanted this time.｜{nombre} no puede conseguir lo que quería esta vez.
18. 愛心桶還差 {N} 點。｜The bucket is {N} points short.｜Al bote le faltan {N} puntos.
19. 再選一次｜Choose again｜Elegir otra vez
20. {名字} 剩 {N} 點｜{name}: {N} points left｜A {nombre} le quedan {N} puntos
21. 重新判斷｜Check again｜Comprobar otra vez
22. 重玩這一關｜Replay this level｜Volver a jugar este nivel
23. （擬稿）這一次，大家剩下的點數全部捐出來也不夠。重玩時，每個人買什麼由你決定。｜This time, even all the leftover points together were not enough. When you replay, you decide what everyone buys.｜Esta vez, ni siquiera todos los puntos que sobraron juntos alcanzaron. Cuando vuelvas a jugar, tú decides qué compra cada uno.

## 12/28 空海回報（四）：第二關金幣改到愛心桶、第五關題目照交接板 15:45 改好
這一則接在回報（三）上面，最新的在最上面。候選分支最新是 a8090bb，PR #31 跟上，沒有合併，main 還是 1af569a。

明暺 15:39 的兩個定案：
1. 第二關金幣：「改成愛心桶那一題」。
2. 第五關金幣那一題：「照明覺交接板 15:45 那則改」。

一、第二關：金幣改到愛心桶加 G 之前那一題
1. 打開愛心桶，先看到七個符號和 KB，接著問「先猜：現在的 KB 推得出 Marcus 和 Mai 可以結帳嗎？」，兩個按鈕「⊨ 推得出」「⊭ 推不出」。作答前不出模型表，也不出「推不出」那句。（實測）
2. 正解由模型檢查現場算（bucketCheck(false)），現在是推不出。答對寫「答對了。」，答錯寫「不對，推不出。」，接著才出模型表、原本那句說明和「加上 G」按鈕。（實測、讀碼）
3. 第一次答對才給第二關金幣，答錯不給；答過再按也不會改答案。只在整關重新開始時清空。（實測）
4. 商店結帳那一題留著當練習，不再給金幣。（讀碼、測試）
5. 手機寬度：390 和 412、中英西都跑過，0 錯誤。七欄表 302px 放在 302px、324px 放在 324px 裡，頁面沒有橫向超出。（實測，雲端瀏覽器模擬，真手機還沒試）

二、第五關：題目改問這次遊玩第一位拜訪的鄰居
1. 位置不變：對話講完、結果卡出來之前。只問第一回合的第一位，每次遊玩一次，第一次答對才給第五關金幣。第二位和之後的回合不再問。（實測）
2. 題目：「先猜：加上剛才聽到的事，網路算 {名字} 需要關懷的機率會怎麼變？」選項上升／下降／不變。中文裡英文名字前後留空格（Maria），中文名字不留（陳奶奶）。（實測）
3. 正解由貝氏網路現場算（拜訪後減拜訪前）。現在 Johnson 上升、Maria 下降、Tane 下降、陳奶奶上升、Devon 上升，和明覺 15:45 列的一致。（測試）
4. 答對：「答對了。」加結果卡原本那句；答錯：「網路算出來是{上升／下降／不變}。」加同一句。那一句和結果卡共用同一個函式產生，不寫死。（讀碼、實測）
5. 第一位是 Devon 時，後面再加 14:55 那兩句（原本連結未知……機率從 46% 變成 56%）。其他四位不會出現。（實測、測試）
6. Johnson 和陳奶奶的灰色框照舊在結果卡，不放進題目。（讀碼）
7. 一個要明覺看的地方：Devon 答對時，「拜訪前 46% → 拜訪後 56%」和「機率從 46% 變成 56%」數字出現兩次。我照 15:45 原文做，沒有刪。要刪第二句的數字請在交接板寫。
8. 實測紀錄：Maria 先拜訪答錯「網路算出來是下降。拜訪帶來新證據：生活壓力 高 → 中。貝氏網路重算：拜訪前 85% → 拜訪後 71%。」；Devon 先拜訪答對拿到第五關金幣；陳奶奶先、Devon 第二時，Devon 不再問。

三、測試
1. 新增 tests/l5-first-visit-predict.test.cjs，89 項通過：直接執行頁面裡的程式，五位各當第一位時正解都和獨立寫的聯合分佈加總一致；把 Johnson 的拜訪後證據改成行為開心，正解變下降；改成和原本一樣，正解變不變，回饋用「沒有新證據」那句；把 Devon 的連結改成高，正解變下降、回饋寫「高」。
2. tests/l2-prop-logic.test.cjs 60 項通過（新增愛心桶 6 項）；tests/jok-predict.test.cjs 18 項通過。
3. 其他測試全過，只有原本就壞的 l1-dojo-browser（缺 Playwright）。三個檢查（i18n 138 項、feedback 77 項、GA4）通過，第五關素材檢查通過，第一關不變量 25 項全真。

四、新增或改動的文字（中｜英｜西）
1. 先猜：現在的 KB 推得出 {名字} 可以結帳嗎？｜First, guess: can the KB as it stands show that {names} can check out?｜Primero, adivina: ¿la KB, tal como está, demuestra que {nombres} pueden pagar?
2. 答對了。｜Right.｜Correcto.
3. 不對，推不出。｜Not quite. It does not follow.｜No. No se deduce.
4. 不對，推得出。（目前不會出現）｜Not quite. It does follow.｜No. Sí se deduce.
5. 先猜：加上剛才聽到的事，網路算 {名字} 需要關懷的機率會怎麼變？｜First, guess: with what you just heard, what happens to the network's probability that {name} needs care?｜Primero, adivina: con lo que acabas de escuchar, ¿qué pasa con la probabilidad, según la red, de que {nombre} necesite cuidado?
6. 網路算出來是上升。｜The network says it goes up.｜La red dice que sube.
7. 網路算出來是下降。｜The network says it goes down.｜La red dice que baja.
8. 網路算出來是不變。｜The network says it stays the same.｜La red dice que se queda igual.
回報（三）的第五關題目（Devon 從未知補成低那題）和「網路算出來是上升：{前}% → {後}%。」已經不用了。西文 8 條已加進樞衡的審稿清單和 Doc。

## 12/28 空海回報（三）：明暺 14:54 定案和明覺 14:55 核對都做好了（給明暺、明覺）
這一則接在回報（二）上面，最新的在最上面。這裡沒寫到的，以下面那兩則為準。

━━ 結論 ━━
- 做好、已推上 claude/jok-candidate：第二關多規則知識庫和第二關金幣、第三五六關預測題和金幣、第五關 Johnson 和陳奶奶那兩句。PR #31 會跟上，沒有合併，main 不動。
- 最新 commit：af8b1e0。手機連結都要先按紅色的 Open the page：
第二關 https://raw.githack.com/AAdl11/journey-of-kindness/af8b1e0018d598aaf5570f71051572d596524a1f/level2/index.html
第三關 https://raw.githack.com/AAdl11/journey-of-kindness/af8b1e0018d598aaf5570f71051572d596524a1f/level3/index.html
第五關 https://raw.githack.com/AAdl11/journey-of-kindness/af8b1e0018d598aaf5570f71051572d596524a1f/level5/index.html
第六關 https://raw.githack.com/AAdl11/journey-of-kindness/af8b1e0018d598aaf5570f71051572d596524a1f/level6/index.html
- 證據標示：實測＝我跑過；讀碼＝看程式碼確認；未驗證＝沒跑過。手機寬度都是雲端無頭瀏覽器 Android 412×915、iPhone 390×844，中英西文都切過，0 錯誤；真手機還沒驗。
- 全部測試、i18n、feedback、GA4 三個 gate、第一關舊檢查、第四關測試、第五和第六關素材檢查、第八關 3304 項，都過。（實測）
- 還有兩件取捨要明暺看（見最後「要明暺看的事」）。

━━ 明暺 12/28 14:54 定案（她的原話）━━
「1、2 照建議。3 的第六關、第三關照草稿，第五關那題照明覺交接板 14:55 那則改。」
- 1：第三關到領袖時，喜悅不加 90。程式沒動，面板照舊寫「終點(一次獎勵 90)」。
- 2：Johnson 和陳奶奶拜訪後那兩句，做。
- 3：第六關、第三關預測題照草稿；第五關那題換成明覺 14:55 寫的 Devon 那題。

━━ 回覆明覺 14:55 要我回報的兩點 ━━
1. 「Q 值」改名（讀碼）：畫面、測試、說明文字都沒有把「一直選同一個行動的價值」叫做 Q。模組裡的 qValue 是課本的 Q，遊戲不用改。叫錯的只有我的報告：回報（二）第三關那段，和最終完整版 A2 那段（甲版）。那兩段的「Q 值」都應該讀成「一直選同一個行動的價值」。乙版課本 Q（γ = 0.9，實測，和明覺一致）：
新朋友：只是看看 58.48｜打個招呼 60.18 ★｜回家 54.55
好奇者：今天不行 64.99｜今天幫忙 68.75 ★｜只拿食物 66.16
幫手：偶爾來 73.55｜參加培訓 74.91 ★｜休息一下 69.03
常客：繼續幫忙 81.68 ★｜指導 Marcus 76.96｜減少時間 75.60
導師：還沒準備好 80.46｜接受培訓 82.31 ★｜考慮一下 80.19
最佳和第二名差距 1.70、2.60、1.36、4.72、1.85，最小 1.36（幫手）。更正：我在回報（二）說「1.36 是甲版的數字」，說錯了，1.36 是乙版。
2. 第五關流程（讀碼＋實測）：每拜訪一位就各自出一張結果卡，不是五位一起公布，所以可以停在 Devon。題目照明覺的版本做了，沒有換題。

━━ 第二關多規則知識庫（c454ea8、c273ee9、36a43c7，做好）━━
- 知識庫：R1 A ⇒ T｜R2 T ∧ H ∧ (W ∨ F) ⇒ C｜R3 G ⇒ F。六位學生和愛心桶共用，事實每次結帳放 A、H、W，愛心桶再加 G。
- 模型檢查跟獨立寫的 128 列真值表比對：點數夠 3 列 C 全真；超過點數 4 列、1 列 C 為假；加 G 剩 1 列 C 為真。六位學生各自用頁面上的資料測過。（實測，l2-prop-logic 55 項）
- 「用了哪幾條規則」由前向鏈結現場算：結帳用 R1、R2；愛心桶用 R1、R3、R2。（實測）
- 照明覺第 3 點：畫面只說「用了兩條規則」，沒有寫 R1 幫忙判斷了什麼。
- 側欄「可結帳？ ❌」改成「KB ⊨ C？」｜Does KB ⊨ C?：作答前寫「結帳時再判斷」｜Decide at checkout，不露答案；答完才寫「推得出 ✓」｜Derivable ✓，或「推不出：W 是假的，F 也推不出」｜Not derivable: W is false and F cannot be derived。沒有 ❌ 了。（實測）
- 結帳問題框答完的說明（實測畫面）：
中：每一個模型裡 C 都為真，所以 KB ⊨ C。先用 A ⇒ T 推出 T，再用 T ∧ H ∧ (W ∨ F) ⇒ C 推出 C，用了兩條規則。
EN: C is true in every model, so KB ⊨ C. First A ⇒ T gives T, then T ∧ H ∧ (W ∨ F) ⇒ C gives C. That takes two rules.
推不出時：有一個模型裡 C 為假，所以 KB ⊭ C。W 是假的，F 也推不出，所以推不出可以結帳。｜C is false in one model, so KB ⊭ C. W is false and F cannot be derived, so checkout does not follow.
- 愛心桶（實測畫面）：G ⇒ F 一開始就在知識庫裡；按鈕改成「加上 G：老師確認平常有好表現」｜Add G: the teacher confirms everyday good behavior；加 G 之後：
中：加上新事實 G，只剩一種情況，C 一定是真的。KB ⊨ C。用 G ⇒ F 推出 F，再用 A ⇒ T、T ∧ H ∧ (W ∨ F) ⇒ C 推出 C，一共三條規則。
EN: With the new fact G, only one case is left, and C must be true. KB ⊨ C. G ⇒ F gives F, then A ⇒ T and T ∧ H ∧ (W ∨ F) ⇒ C give C. That takes three rules.
- 跟草稿不一樣的三個地方（都是為了跟新知識庫一致，請明暺看）：
  1. 側欄和結帳問題框的符號說明，除了 A、T 也加了 F、G 兩行，因為 KB 裡一開始就有 G ⇒ F。F、G 的字沿用愛心桶原本那兩行，沒有新字。
  2. 愛心桶加 G 之後原本那句「加上新事實 G 和規則 G ⇒ F」，拿掉「和規則 G ⇒ F」，因為規則本來就在。
  3. 模型表是七欄（A、T、H、W、F、G、C），沒有加編號欄。回報（二）寫「八欄、加編號」，以這裡為準。
- 七欄表手機實測：結帳框的表 171 像素、愛心桶的表 185 像素，放進 390 寬的 311 像素和 412 寬的 333 像素都放得下，不用左右滑、沒有縮字。（實測）
- 第二關金幣：第一次答對「KB ⊨ C 嗎？」就給，每關只給一次。（實測：答對後錢包有第二關那枚，畫面上方跳出提示）

━━ 第三關預測題（c454ea8，做好）━━
- 位置：第一個「最佳和看起來最好的不一樣」的階段（乙版是新朋友），選行動之前跳出來。正解由價值迭代現場算，現在是「打個招呼」。（實測）
- 題目和回饋照草稿；回饋後面接第三關那句畫面新文字。實測畫面：「價值迭代建議的是「打個招呼」。看起來最好的是「只是看看」（眼前歡喜最多），但價值迭代把之後幾週一起算，建議「打個招呼」。」
- 答過之後同一次遊玩不會再問。（實測）

━━ 第五關預測題和兩句（c454ea8，做好）━━
- Devon 那題照明覺 14:55 的版本：Devon 對話講完、結果卡出來之前跳出來。正解由貝氏網路現場算，現在是「上升」，46% → 56%。（實測）
- 實測畫面（答對）：「答對了。原本連結未知，網路把高、低、無三種可能照機率加起來算。現在確定是低，機率從 46% 變成 56%。」
- 答錯時：「網路算出來是上升：46% → 56%。」加上同樣兩句。
- Johnson、陳奶奶拜訪後各多一個灰色框，句子照草稿，百分比用這次拜訪前後現場算的，不寫死。實測 Johnson：「……數字只從 5% 動到 22%。網路量不到這件事。」（實測）

━━ 第六關預測題（c454ea8，做好）━━
- 位置：按「查看系統判決」之後、判決畫面出來之前。正解由一階邏輯模組現場算，現在是「推不出」；回饋裡缺的事實也由模組列出。答完才進判決畫面。（實測）
- 題目、選項、三種回饋照草稿。

━━ 共用的部分 ━━
- 新檔 assets/js/jok-predict.js：三關共用的預測題框。每次遊玩同一題只問一次，第一次就答對才給那一關的金幣，答錯照常往下走，不擋故事。
- 新字只有一個按鈕：「繼續」｜Continue｜Continuar。
- 第五、六關的素材檢查已允許這個共用檔。新測試 jok-predict 18 項，每題的正解都用模組獨立算一次。（實測）

━━ 要明暺看的事（兩件取捨，我沒有自己決定）━━
1. 第二關的金幣題太好猜：商店裡購物車本來就放不進超過點數的東西，所以每次結帳的正解都是「推得出」，一直按「推得出」就拿得到金幣。這是原本的玩法，我沒改。可以考慮的做法：在愛心桶加 G 之前也問一次「KB ⊨ C 嗎？」（正解是推不出），金幣改成這一題答對才給。要不要改，請明暺決定。
2. 第五關的金幣只有拜訪 Devon 才拿得到：那題只在 Devon 出現。這一次遊玩沒選 Devon，就沒有機會拿第五關的金幣。要不要接受，請明暺決定。

━━ 只是告知（原本就有，這次沒改）━━
- 第二關結帳問題框在 412 寬時整頁會比畫面寬 9 像素，576d784 就是這樣，不是這次改出來的。
- 第三關在 390 寬、英文和西文時，右上角語言按鈕超出 4 像素，576d784 就是這樣。

━━ 西文 ━━
這一則新增的西文都加進樞衡審稿清單和審稿 txt。

## 12/28 空海回報（二）：明暺今天的定案都做好了（給明暺、明覺）
這一則接在 12/28 最終完整版上面，最新的在最上面。這裡沒寫到的，以下面那則為準。

━━ 結論 ━━
- 做好、已推上 claude/jok-candidate：第二關結尾、第三關乙版、第五關 Devon 連結未知、第六關 TELL 之後那一句、第一關道場金幣字、第八關 UCT 效用換算。PR #31 會跟上，沒有合併，main 不動。
- 還沒合進候選版：第二關多規則知識庫（等明覺核對下面補齊的全文）、三題預測題（題目文字等明暺看過）。
- 最新 commit：190db4e。手機連結都要先按紅色的 Open the page：
第一關 https://raw.githack.com/AAdl11/journey-of-kindness/190db4e10ddda4c8a06cab2c3d89ddd905df7220/level1/index.html
第二關 https://raw.githack.com/AAdl11/journey-of-kindness/190db4e10ddda4c8a06cab2c3d89ddd905df7220/level2/index.html
第三關 https://raw.githack.com/AAdl11/journey-of-kindness/190db4e10ddda4c8a06cab2c3d89ddd905df7220/level3/index.html
第五關 https://raw.githack.com/AAdl11/journey-of-kindness/190db4e10ddda4c8a06cab2c3d89ddd905df7220/level5/index.html
第六關 https://raw.githack.com/AAdl11/journey-of-kindness/190db4e10ddda4c8a06cab2c3d89ddd905df7220/level6/index.html
第八關 https://raw.githack.com/AAdl11/journey-of-kindness/190db4e10ddda4c8a06cab2c3d89ddd905df7220/level8/index.html
- 證據標示：實測＝我跑過；讀碼＝看程式碼確認；未驗證＝沒跑過。手機寬度都是雲端無頭瀏覽器 Android 412×915、iPhone 390×844，中英西文都切過，0 錯誤、沒有字超出寬度，真手機還沒驗。
- 每一項改完都跑過：全部測試、i18n、feedback、GA4 三個 gate、第一關舊檢查、第四關測試、第五和第六關素材檢查、第八關 3304 項，都過。（實測）

━━ 明暺 12/28 定案（她的原話）━━
- 第三關：「選乙」。照交接板 12/28 13:55 那則的選項乙。
- 第六關規則二：「留著」。查舊版的結果：MotivationScore(DeShawn) = LOW 原本就有，在 DeShawn 詳情畫面，main 上也有；HighMotivation 是這次新加的，舊版和 main 都沒有。新增的畫面文字她已逐條看過。
- 交接板 14:10 那則的 3、5、7：「3、5、7 照明覺在交接板寫的做」。
- 第二關結尾改「滿意的學生: N/6」：她同意（交接板 13:55 第三點）。

━━ 第二關結尾（dd6a992，做好）━━
- 「得分: 5/6」改成「滿意的學生: 5/6」｜Happy students: 5/6。數字本來就是 happyCount。（讀碼＋實測）

━━ 第三關乙版（5739649，做好）━━
數字（R／P）：
新朋友：只是看看 2/0.30｜打個招呼 1/0.65｜回家 0/0.05
好奇者：今天不行 2/0.20｜今天幫忙 3/0.70｜只拿食物 4/0.05
幫手：偶爾來 4/0.35｜參加培訓 2/0.90｜休息一下 1/0.10
常客：繼續幫忙 8/0.30｜指導 Marcus 3/0.80｜減少時間 2/0.15
導師：還沒準備好 5/0.20｜接受培訓 2/0.90｜考慮一下 3/0.45
領袖終點獎勵 90。模組改成支援終點獎勵：V(領袖) 固定 90。
Q 值（γ = 0.9，★ 是最佳，實測）：
新朋友 V = 60.18：只是看看 55.58｜打個招呼 60.18 ★｜回家 21.34
好奇者 V = 68.75：今天不行 55.30｜今天幫忙 68.75 ★｜只拿食物 50.83
幫手 V = 74.91：偶爾來 71.64｜參加培訓 74.91 ★｜休息一下 43.96
常客 V = 81.68：繼續幫忙 81.68 ★｜指導 Marcus 75.93｜減少時間 55.79
導師 V = 82.31：還沒準備好 75.71｜接受培訓 82.31 ★｜考慮一下 78.12
最佳和第二名差距：4.60、13.46、3.27、5.76、4.19，最小 3.27。交接板寫的「最小 1.36」是甲版的數字。
三種策略各階段長期價值：
最佳：60.18／68.75／74.91／81.68／82.31
只看眼前（只是看看、只拿食物、偶爾來、繼續幫忙、還沒準備好）：40.93／48.69／67.99／76.87／75.71
只看成長（打招呼、今天幫忙、參加培訓、指導 Marcus、接受培訓）：56.40／64.33／69.78／75.93／82.31
六條驗收（乙版，實測，測試鎖住）：
a. V 從新朋友一路升到導師，再到領袖 90：過
b. 新朋友、好奇者、幫手、導師四階段，眼前歡喜最多的都不是最佳：過。常客例外，因為乙版把「不急著往上」放在常客，最佳的「繼續幫忙」本來就是歡喜最多的。
c. 「不急著往上」在常客：成長最高是「指導 Marcus」，最佳是「繼續幫忙」：過。導師最佳是故事高點「接受培訓」：過
d. 每階段歡喜最多和成長最高是不同行動：過
e. γ 改 0.5，新朋友變「只是看看」，常客變「指導 Marcus」：過
f. 停留機率都大於 0，「這次機率沒有站在你這邊」仍會出現：過
畫面新文字（結果卡，只在最佳和看起來最好的不一樣時出現；乙版五個階段都會出現）：
- 中：看起來最好的是「{行動}」（{眼前歡喜最多／成長機率最高}），但價值迭代把之後幾週一起算，建議「{最佳行動}」。
- EN: The option that looks best is "{option}" ({most joy right now / highest chance to grow}), but value iteration also counts the weeks ahead and recommends "{best}".
- 實際出現：新朋友、好奇者、幫手、導師是「眼前歡喜最多」那一個；常客是「指導 Marcus（成長機率最高）」。
價值迭代面板改兩個小標籤（因為領袖現在有獎勵）：
- 「終點(不再有獎勵)」改成「終點(一次獎勵 90)」｜end (one-time reward 90)
- 「起點:所有 V = 0」改成「起點:V = 0」｜start: V = 0（領袖從第 0 輪起就是 90）
測試：l3-value-iteration 57 項過。（實測）
取捨（沒有自己決定，請明暺看）：遊戲右邊的「喜悅」累計沒有加上領袖的 90，90 只在價值迭代的模型裡。要不要到領袖時也加 90 喜悅，結局那行「累積 N 喜悅」會跟著變。

━━ 第五關 Devon 連結未知（190db4e，做好）━━
- Devon 的證據拿掉「社區連結」，卡片顯示「未知」｜Unknown。（實測）
- 拜訪前 46%（45.8%），拜訪後連結補成「低」56%（56.1%），和明覺重算一致。排名不變。（實測）
- 計算步驟現在真的對連結加總，畫面多兩行：
P(NeedsCare=T | Stress) = Σ連結 P(連結) × P(NeedsCare | Stress, 連結) = 0.50×0.35 + 0.35×0.60 + 0.15×0.75 = 0.4975
P(NeedsCare=F | Stress) = … = 0.50×0.65 + 0.35×0.40 + 0.15×0.25 = 0.5025
- 更正：下面那則最終完整版的 A5 寫成「0.25×0.70 + …」，第一項寫錯，應該是 0.50×0.35（乘積一樣是 0.175），結果 0.4975 沒變。
- 連結未知時，原本那句「P(壓力)、P(連結) 兩邊一樣，正規化時消掉」換成這句（只有 Devon 會出現）：
中：這一位剛搬來，還沒有社區連結的紀錄，所以標「未知」。列舉推論把連結的三種可能（高、低、無）都算進去：每一種的機率，乘上那種情況下需要關懷的機率，再加起來。
EN: There is no record of this neighbor's community connection yet, so it shows as Unknown. Enumeration counts all three possibilities (high, low, none): each one's probability times the chance of needing care in that case, added together.
（跟草稿差一點：畫面是用資料產生的，所以寫「這一位」，不寫名字；英文拿掉了「just moved here」。）
- 拜訪後那句沿用原本的格式，現在顯示：「拜訪帶來新證據：社區連結 未知 → 低。貝氏網路重算：拜訪前 46% → 拜訪後 56%。」
- Devon 的洞見句照明覺的草稿：
中：資料不夠的時候，網路只能說一半一半。去了，才知道。（取代「這次數據是對的！」）
EN: With evidence missing, the network can only say about even odds. You find out by going.
- 測試：l5-bayes-net 95 項、l5-bayes-net-all-queries 104 項過，含「加總那一步 = 0.4975」「畫面算式 = 列舉推論 = 聯合分佈加總」。（實測）
- 沒做：我草稿裡 Johnson 和陳奶奶拜訪後各一句「網路量不到這件事」，交接板沒提，留著沒做，要的話請明暺說。

━━ 第六關 TELL 之後那一句（190db4e，做好）━━
- 找到簽到表那一頁、知識庫更新下面加：
中：照系統規則，Marcus 還會被列待定。歡迎他，是志工團隊看見他之後的決定。
EN: By the system's rules, Marcus would still be on hold. Welcoming him is the volunteer team's decision, made after seeing who he is.
- 這一句不是寫死的：只有知識庫在 TELL 之後仍判 Marcus 待定時才出現。測試加了反例，知識庫有 HighMotivation(Marcus) 時就不出現。l6-predicates 48 項過。（實測）

━━ 第一關道場金幣字（190db4e，做好）━━
- 「金幣：N」改成「第一關金幣：N／4」｜Level 1 coins: N/4。4 由第一關的四種玩法數量算出，不是寫死。（實測）
- 旁邊沒有另放共用總數。

━━ 第八關 UCT 效用換算（190db4e，做好）━━
- 選分枝時把平均值換算成 0 到 1 再加探索，常數維持 √2。範圍由局面算：每個沒被服務的急需家庭 −3，到全部服務的總分（第三幕是 −6 到 16）。
- 工程師視角的平均價值表照舊是原本的分數，只有選分枝時換算。
- 工程師視角說明多一句：
中：選分枝時，效用先換算成 0 到 1，探索常數用 √2，這是 UCB1 的標準做法。表裡的平均價值仍是原本的分數。
EN: When choosing a branch, utilities are first rescaled to 0 to 1 and the exploration constant is √2, the standard UCB1 setup. The mean values in the table stay in the original score.
- 40 個局面對照留在新測試 tests/l8-uct-scale.test.cjs 的說明和程式裡：換算前 100 次預演 31/40、500 次 29/40；換算後兩種都是 35/40，平均少 0.42 分。測試鎖住 35/40。（實測）
- 第八關 3304 項、MCTS 和 Minimax 並列對照 25 項、示範 41 項都過。（實測）

━━ 第二關多規則知識庫：補齊明覺要的三樣（草稿，還沒合進候選版）━━
一、每個符號的中文意思
- A = Attendance：拿到全勤獎（新）
- T = TigerPaw：有 Tiger Paw 點數可以用（新）
- H = HasItems：購物車裡有東西
- W = WithinBudget：沒超過點數
- F = 差額補上：愛心桶加上老師的班級基金
- G = 老師確認平常有好表現
- C = CanCheckout：可以結帳
規則：R1 A ⇒ T｜R2 T ∧ H ∧ (W ∨ F) ⇒ C｜R3 G ⇒ F
二、六位學生各自的推導（真值表實測；七個符號 A、T、H、W、F、G、C）
1. Aaliyah（38 點，想要蠟筆和筆記本，共 35 點）：事實 A、H、W。R1 由 A 推出 T，R2 由 T、H、W 推出 C，用 2 條規則。KB ⊨ C，KB 為真的模型 3 個，C 都為真。
2. 偉琳（85 點，想要籃球 60 點）：事實 A、H、W，推導同 Aaliyah，2 條規則，KB ⊨ C，3 個模型。
3. Sofia（42 點，想要可愛的東西）：買在 42 點以內時事實 A、H、W，推導同上，2 條規則，KB ⊨ C。
4. Tane（95 點，好多選擇）：買在 95 點以內時事實 A、H、W，推導同上，2 條規則，KB ⊨ C。
5. Marcus（20 點，想要籃球 60 點）：事實 A、H、¬W。R1 推出 T，但 W 是假的，F 推不出，所以 KB ⊭ C：KB 為真的模型 4 個，其中 1 個 C 為假。進愛心桶加上 G：R3 由 G 推出 F，R1 推出 T，R2 推出 C，用 3 條規則，KB ⊨ C，模型只剩 1 個。
6. Mai（20 點，想要顏料組 35 點）：和 Marcus 一樣，先 KB ⊭ C（4 個模型，1 個 C 為假），愛心桶加上 G 後用 3 條規則推出 C（1 個模型）。
任何一位把購物車放到超過點數，都會變成 Marcus 那一種「推不出」。
三、七欄的模型表在手機上怎麼顯示
- 照明覺的建議，只列 KB 為真的那幾列：點數夠 3 列、超過點數 4 列（C 為假那一列標出來）、愛心桶 1 列。
- 欄位 A、T、H、W、F、G、C，每格只有 T 或 F 一個字，加最左邊一欄編號，一共八欄。
- 估算每欄約 36 像素，八欄約 290 像素，390 寬的手機放得下；放不下就讓表格左右滑，不縮字。這一點還沒做出來，是估算。（未驗證）

━━ 三題預測題 ━━
- 題目文字照下面那則最終完整版，沒改，等明暺看過才合進候選版。
- 第三關那題現在照乙版：乙版五個階段的最佳都和看起來最好的不一樣，所以出現在第一個階段（新朋友），正解由價值迭代現場算，現在是「打個招呼」。

━━ 西文 ━━
今天這一則新增的西文（第三關結果卡那句和兩個標籤、第五關未知和兩句、第六關那一句、第一關金幣字、第八關說明句）都加進樞衡審稿清單和審稿 txt。

━━ 接下來 ━━
- 等明覺核對第二關全文，寫在交接板最上面。
- 等明暺看第三關「喜悅要不要加 90」、第五關 Johnson 和陳奶奶那兩句要不要做、三題預測題的文字。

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
