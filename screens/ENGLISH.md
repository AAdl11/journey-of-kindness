# 英文用字檢查（ENGLISH）

範圍：讀起來不自然、用了錯誤或非標準的技術名詞、或和中文意思對不上的英文句子。靜思語的官方英文不列入。西文原則上不檢查，只在明顯對不上時附註。

- 文字來源：`TEXT_*.md`（候選版 64e1afc）；畫面編號對照各關 `index.md`。
- 依據：**畫面** = 從 TEXT 表看到；**讀碼** = 對照程式才看得出（例如英文用詞和程式實際行為不符）。
- 建議英文都不用破折號（em dash）。「現在的英文」照原樣引用，所以會保留原本的破折號。
- 只做清單，不判斷故事內容對錯。

---

## 全關共通

| 關卡 | 畫面 | 中文 | 現在的英文 | 問題 | 建議英文 | 依據 |
|---|---|---|---|---|---|---|
| 各關 | 多處（L1 分數、L3 統計、L4 狀態、L2／L5 結局、L8 工程師視角） | 分數 : 1200；週數 : 1；位置 : (1,1)；分數 : + 255；滿意的學生: 5 /6 | Score : 1200; Week : 1; Stage : 1/6; Position : (1,1); Score : + 255; Seed : 20260823 + ply; Weight w : 0; Happy students: 5 /6 | 冒號前多一個空格，「+ 255」「5 /6」中間多空格，英文不這樣排 | Score: 1200; Week: 1; Stage: 1/6; Position: (1,1); Score: +255; Seed: 20260823 + ply; Weight w: 0; Happy students: 5/6 | 畫面 |
| 各關 | 結尾回饋卡 | 約 30 秒，可略過；用你熟悉的語言留下這一關的演算法足跡。 | About 30 seconds and optional. Leave this level’s algorithm footprint in your language. | 「algorithm footprint」直譯，英文讀者不知道要做什麼 | About 30 seconds, optional. Record what you learned from this level's algorithm, in the language you know best. | 畫面 |
| L4、L5、L6、L7 | 結尾按鈕 | ⬅️ 上一關 | ⬅️ Prev Level | Prev 是縮寫，按鈕上不正式 | ⬅️ Previous Level | 畫面 |
| L1、L5、L8 | 多處 | （中文沒有特別強調） | …efficiency AND kindness…; wanted TO help; was LOW; whose WORST case is best; it can SKIP | 用全大寫強調，英文讀起來像在喊，中文沒有對應的強調 | 改成一般小寫（各句建議見下面各關） | 畫面 |

## 首頁

| 關卡 | 畫面 | 中文 | 現在的英文 | 問題 | 建議英文 | 依據 |
|---|---|---|---|---|---|---|
| 首頁 | 09 | L4 · 第 7 章 · 知識型代理人 | L4 · Ch. 7 · Knowledge-Based Agent | 英文本身沒問題，但第三關結尾和第四關標題寫 KB-Agent，前後不一（見 L3、L4） | 全遊戲統一用 Knowledge-Based Agent | 畫面 |

## 第一關

| 關卡 | 畫面 | 中文 | 現在的英文 | 問題 | 建議英文 | 依據 |
|---|---|---|---|---|---|---|
| L1 | 01 側欄說明 | 點綠色格／經過阿嬤／送到終點／避開障礙 | Click green / Visit Garcia / Deliver / Avoid | 太短，缺受詞；手機上應說 Tap；其他地方都叫 Mrs. Garcia 或 Grandma | Tap a green cell / Visit Mrs. Garcia / Deliver to the end / Avoid obstacles | 畫面 |
| L1 | 01 側欄 | • f(n) = 總成本 | • f(n) = total | f 是「估計」總成本，少了 estimated；只寫 total 也不完整 | • f(n) = estimated total cost | 讀碼＋畫面 |
| L1 | 02 示範 | 🤖 我在算 f = g + h……每一格都挑總成本最小的。看好了。 | 🤖 Computing f = g + h… always the lowest total cost. Watch. | 沒有主詞的片語；中文「每一格都挑」英文沒說出來 | 🤖 I'm computing f = g + h, and each time I pick the cell with the lowest f. Watch. | 畫面 |
| L1 | 03 示範 | 🤖 阿嬤家不在最短路上,所以我不會過去。 | 🤖 Grandma's house isn't on the shortest path, so I won't go. | 技術上不對：阿嬤家在另一條同樣 12 步的最短路上（見 CLAIMS）；中英都一樣，若要改兩邊一起改 | 🤖 Grandma's house isn't on the route I picked, so I won't stop there. | 讀碼＋畫面 |
| L1 | 07 打臉結算 | 同樣一趟路——AI 把食物包送到門牌，你送到人心。 | Same delivery run — the AI reached an address, you reached a heart. | 「reached a heart」不自然 | Same delivery run. The AI reached an address. You reached a person's heart. | 畫面 |
| L1 | 07 打臉結算 | AI:12 步 · 送達 · 0 條命 | AI: 12 steps · delivered · 0 lives | 「0 lives」像遊戲的命數用完 | AI: 12 steps · delivered · 0 lives saved | 畫面 |
| L1 | 22 競速結果 | 🏅 你追平了最優解,還救了人! | 🏅 You matched the optimal — and saved a life! | 「the optimal」缺名詞 | 🏅 You matched the optimal route and saved a life! | 畫面 |
| L1 | 22 競速結果 | 🤖 我承認——你把「效率」和「善良」同時算進去了。這正是我算不出來的東西。你贏得漂亮。 | 🤖 I admit it — you computed efficiency AND kindness at once. That is what I cannot do. Beautifully done. | 全大寫 AND；computed kindness 搭配怪 | 🤖 I admit it. You weighed efficiency and kindness at the same time, and that is something I cannot do. Well done. | 畫面 |
| L1 | 08 道場選單 | ……「調參」是加分挑戰，可跳過。 | …Pass Race to reach the Ataraxy Portico and Level 2. Tune it is an optional bonus. | 卡片名稱沒加引號，「Tune it is…」讀起來像病句 | …Pass "Race" to reach the Ataraxy Portico and Level 2. "Tune It" is an optional bonus. | 畫面 |
| L1 | 10–13 破解 | 路障：0/3 | Walls: 0/3 | 同一畫面其他句子都叫 roadblock，這裡變成 Walls | Roadblocks: 0/3 | 畫面 |
| L1 | 08 道場選單 | ⛰ 上坡一格算 3 步。每張圖只能跑一次：少探索，又要最省。 | ⛰ Hills cost 3 steps. One run per map: explore less, keep the cheapest route. | 「Hills cost 3 steps」可懂但生硬；中文是「一格」 | ⛰ Each hill cell costs 3 steps. One run per map: explore less and still keep the cheapest route. | 畫面 |

## 第二關

| 關卡 | 畫面 | 中文 | 現在的英文 | 問題 | 建議英文 | 依據 |
|---|---|---|---|---|---|---|
| L2 | 02 頒獎 | 🏆 全勤獎頒獎典禮 | 🏆 Perfect Attendance Award | 中文是「頒獎典禮」，英文少了 Ceremony | 🏆 Perfect Attendance Award Ceremony | 畫面 |
| L2 | 02 頒獎 | ✓ 全勤 180 天！ | ✓ Perfect: 180 days! | 「Perfect:」不完整 | ✓ Perfect attendance: 180 days! | 畫面 |
| L2 | 04 商店說明 | Tiger Paw 點數是這一週在課堂上的表現，老師每天給。 | Tiger Paw points are for how students did in class this week, and the teacher gives them every day. | 「are for how」不自然；give 缺受詞 | Tiger Paw points show how students did in class this week. The teacher gives them out every day. | 畫面 |
| L2 | 05 Aaliyah | 「我想要蠟筆和筆記本！」 | 「I want crayons and notebook!」 | 少冠詞 a | "I want crayons and a notebook!" | 畫面 |
| L2 | 04 商品 | ⚽ 足球 | ⚽ Ball | 中文是足球，英文只說 Ball，和旁邊的 Basketball 分不清 | ⚽ Soccer Ball | 畫面 |
| L2 | 09、18 結果卡 | Aaliyah 買了蠟筆、筆記本。／Tane 買了足球。 | Aaliyah bought: crayons, notebook.／Tane bought: ball. | 冒號加清單不自然，缺冠詞 | Aaliyah bought crayons and a notebook. / Tane bought a soccer ball. | 畫面 |
| L2 | 09、18 結果卡 | 捐進愛心桶 | Put them in | 少了地方，看不出放進哪裡 | Give them to the Kindness Bucket | 畫面 |
| L2 | 08 側欄 | KB ⊨ C？ 推得出 ✓ | Does KB ⊨ C? Derivable ✓ | ⊨ 是蘊涵（entailment），Derivable 是證明（⊢）的用語；同一題的按鈕又寫「Yes, it follows」 | Does KB ⊨ C? Yes, entailed ✓（推不出那一句同理改成 Not entailed: …） | 讀碼＋畫面 |
| L2 | 08、11 | 模型檢查：KB 為真的模型有 2 個 | Model check: KB is true in 2 model(s) | 數字已知，不必寫 model(s) | Model check: KB is true in 2 models | 畫面 |
| L2 | 20、23 愛心桶 | Mai 這一次買不到想要的東西。 | Mai can't get what they wanted this time. | 時態混用（can't … wanted）；說得太籠統 | Mai can't get the paint set this time. | 畫面 |
| L2 | 23、30 | 😊 🎨 Mai 買到想要的了！／😊 🏀 Marcus 買到想要的了！ | 😊 🎨 Mai got what they wanted! / 😊 🏀 Marcus got what they wanted! | 籠統；角色卡中文用「她」「他」，英文改用 they，前後不一 | 😊 🎨 Mai got the paint set! / 😊 🏀 Marcus got the basketball! | 畫面 |

## 第三關

| 關卡 | 畫面 | 中文 | 現在的英文 | 問題 | 建議英文 | 依據 |
|---|---|---|---|---|---|---|
| L3 | 01–02 | 獵人角第一位本土女委員 | First Local Commissioner from Hunters Point | 中文有「女」，英文沒有；結尾英文又寫 first local female Commissioner，前後不一 | First Local Woman Commissioner from Hunters Point | 畫面 |
| L3 | 02 | 學習 MDP（馬可夫決策過程）如何在不確定性下做決策 | Learn how MDP (Markov Decision Process) models decision-making under uncertainty | 少冠詞 an | Learn how an MDP (Markov Decision Process) models decision-making under uncertainty | 畫面 |
| L3 | 03 MDP 元件 | P = 機率（不確定性） | P = Probability (uncertainty) | 標準用語是轉移機率／轉移模型 | P = Transition probability (uncertainty) | 畫面 |
| L3 | 03 貝爾曼 | 最優價值 = 最佳行動的期望獎勵 + 未來價值 | Optimal value = best action's expected reward + future value | 少了折扣 γ 和「期望」，和上面的公式對不上 | Optimal value = reward of the best action + γ × expected future value | 讀碼＋畫面 |
| L3 | 08 結果 | 🌱 這次機率沒有站在你這邊，還留在原來的階段。 | 🌱 The odds didn't land your way this time. You stay at the same stage. | 「land your way」不是慣用說法 | 🌱 The odds weren't on your side this time. You stay at the same stage. | 畫面 |
| L3 | 14 結局 | 當初她猶豫著不敢進入的社區中心——現在她以優雅和慈悲在這裡帶領。 | The same community center where she once hesitated to enter — she now leads with grace and compassion. | 文法錯：enter 是及物動詞，不能接 where；句子主詞斷掉 | The community center she once hesitated to enter is where she now leads with grace and compassion. | 畫面 |
| L3 | 15 靜心之門 | 🏠 主頁面 | 🏠 Main Menu | 中文是主頁，英文是選單；其他關都寫 Home | 🏠 Home | 畫面 |
| L3 | 15 靜心之門 | 第四關：KB-Agent → | Level 4: KB-Agent → | KB-Agent 不是通用寫法，和首頁 Knowledge-Based Agent 不一致 | Level 4: Knowledge-Based Agent → | 畫面 |
| L3 | 16、25 | 呼吸完成 ✨ | Breathe completed ✨ | 動詞原形當名詞用 | Breathing complete ✨ | 畫面 |

## 第四關

| 關卡 | 畫面 | 中文 | 現在的英文 | 問題 | 建議英文 | 依據 |
|---|---|---|---|---|---|---|
| L4 | 02 標題 | 🏕️ 第四關：知識庫代理人 | 🏕️ Level 4: KB-Agent | 同 L3，KB-Agent 不通用 | 🏕️ Level 4: Knowledge-Based Agent | 畫面 |
| L4 | 02 標題 | 安全地探索 RV Park，尋找需要幫助的家庭 | Navigate safely to find displaced families in RV Park | 中文沒有 displaced（流離失所），意思加重；少冠詞 the | Explore the RV Park safely and find the families who need help | 畫面 |
| L4 | 02 圖例 | 🧑‍🤝‍🧑 志工 | 🧑‍🤝‍🧑 You | 中英不同 | 🧑‍🤝‍🧑 Volunteer (you) | 畫面 |
| L4 | 02 圖例 | 💨 不安／😰 緊張・謠言／🗣️ 雜音・隔閡 | 💨 Breeze / 😰 Stench · rumor / 🗣️ Murmur · barrier | 英文用課本 Wumpus 世界用語（Breeze、Stench），中文用故事用語（不安、緊張），兩邊意思不同；「Stench · rumor」讀起來像「謠言很臭」 | 💨 Breeze (unease) / 😰 Stench (tension, rumor) / 🗣️ Murmur (language barrier) | 畫面 |
| L4 | 02 難度 | 不確定 | Uncertainty | 名稱暗示有機率推理，但程式只是多放危險（見 CLAIMS）；中英一樣，若要改兩邊一起改 | More Hazards | 讀碼＋畫面 |
| L4 | 04 證明視窗 | 知識庫子句數：8；¬P 沒有危險：Horn 前向鏈結 ✓ | KB clauses：8; ¬P no danger：Horn forward chaining ✓ | 英文裡用了中文全形冒號；「¬P no danger」缺標點 | KB clauses: 8; ¬P (no danger): Horn forward chaining ✓ | 畫面 |
| L4 | 04 證明視窗 | — 101 消解步數 | — 101 resolution steps | 程式數的是「比對過的子句對」，不是消解步驟（見 CLAIMS） | 101 clause pairs checked | 讀碼＋畫面 |

## 第五關

| 關卡 | 畫面 | 中文 | 現在的英文 | 問題 | 建議英文 | 依據 |
|---|---|---|---|---|---|---|
| L5 | 02 | ⭐ 分數 - 做對決策得分！ | ⭐ Score - Good decisions earn points! | 連字號當破折號用 | ⭐ Score: good decisions earn points! | 畫面 |
| L5 | 03、04、31 | 你已選了 0 位，今天最多可以拜訪 2 位。 | You have picked 0 . You can visit up to 2 neighbors today. | 數字後多空格，句子不完整 | You have picked 0. You can visit up to 2 neighbors today. | 畫面 |
| L5 | 03 | 需關懷機率 | Need Care Probability | 名詞堆疊，不自然 | Chance of needing care | 畫面 |
| L5 | 03 地點 | 社區菜園／公寓門口 | Garden / Apartment | 少了中文有的資訊 | Community Garden / Apartment Entrance | 畫面 |
| L5 | 08 | P(需要關懷\|證據) 很低。 | P(NeedsCare\|Evidence) was LOW. | 全大寫 LOW | P(NeedsCare \| Evidence) was low. | 畫面 |
| L5 | 13 | 高機率 ≠ 一定要介入。 | High probability ≠ intervention always needed. | 電報體，缺動詞 | A high probability does not always mean you need to step in. | 畫面 |
| L5 | 18、30 | 你找到了想要幫助別人的人！ | You found someone who wanted TO help! | 全大寫 TO；少了「別人」 | You found someone who wants to help others! | 畫面 |
| L5 | 21–22 陳奶奶 | 「謝謝你聽我說。很久沒人跟我聊天了。」 | "Thank you for listening." | 少了第二句；網路把「互動」從每天改成很少，正是根據這一句（西文也少了這一句） | "Thank you for listening. No one has talked with me in a long time." | 畫面 |
| L5 | 29、34 | 你是第一個伸出手的人。 | You were the first to offer. | offer 缺受詞 | You were the first to reach out. | 畫面 |

## 第六關

| 關卡 | 畫面 | 中文 | 現在的英文 | 問題 | 建議英文 | 依據 |
|---|---|---|---|---|---|---|
| L6 | 03 與 18 | Environmental Vanguards × Tzu Chi × SF Public Works（03）；環保先鋒隊 — 正式成員（18） | Environmental Vanguards…（03）; Environmental Vanguard — Official Member（18） | 同一個團體，單複數不一致 | Environmental Vanguards: Official Member | 畫面 |
| L6 | 04 | 系統已根據 FOL 規則做出判斷 | System has made judgments based on FOL rules | 少冠詞 The，句子生硬 | The system has judged each applicant with FOL rules | 畫面 |
| L6 | 04 | ✅ 系統判定：符合資格 | ✅ System: ELIGIBLE | 程式狀態其實是「錄取 Admitted」，DeShawn 也符合資格卻顯示 PENDING（見 CLAIMS）；中英一樣，若要改兩邊一起改 | ✅ System: ADMITTED | 讀碼＋畫面 |
| L6 | 05–07 | 💭 真實心聲 | 💭 True Feelings | 不自然 | 💭 In Their Own Words | 畫面 |
| L6 | 05 | 存起來買 iPhone | Save for iPhone | 少冠詞 | Saving for an iPhone | 畫面 |
| L6 | 06 | 買球鞋 | Sneakers | 中文是動作，英文只有名詞 | Buying sneakers | 畫面 |
| L6 | 18 | 你看見了演算法看不見的 | You saw beyond what the algorithm could see | 可懂但繞 | You saw what the algorithm could not. | 畫面 |
| L6 | 20 | 一個差點被系統放棄的孩子... | A child who was almost given up by the system... | 被動語態不自然 | A child the system almost gave up on... | 畫面 |

## 第七關

| 關卡 | 畫面 | 中文 | 現在的英文 | 問題 | 建議英文 | 依據 |
|---|---|---|---|---|---|---|
| L7 | 01 | 🚂 電車難題 | 🚂 The Trolley Dilemma | 通用名稱是 Trolley Problem，首頁也寫 the trolley problem | 🚂 The Trolley Problem | 畫面 |
| L7 | 01 | ⚡ 四種倫理視角正在辯論： | ⚡ Four Ethical Lenses Debating: | 標題式殘句 | ⚡ Four ethical lenses are debating: | 畫面 |
| L7 | 01、03、09、15、20 | ……它們從我們身上學到哪一種推理。／一位長者，一位退休的社區志工。／你與 結果論視角 一致。 | …which reasoning they learn from us .／one elderly person , a retired community volunteer.／You aligned with the consequentialist lens . | 粗體字後面多一個空格，標點前出現空格 | …which reasoning they learn from us. / one elderly person, a retired community volunteer. / You aligned with the consequentialist lens. | 畫面 |
| L7 | 04 | 你在拉桿旁。 AI 正在觀察你的選擇並學習。 | You are at the lever. AI is watching and learning from your choice. | 少冠詞 The | You are at the lever. The AI is watching your choice and learning from it. | 畫面 |
| L7 | 07–08 | 不確定／義務論／結果論／人類監督（按鈕） | Uncertainty / Duty / Consequence / Oversight | 同一關其他地方叫 Uncertainty-Aware Lens、Duty-Based、Consequentialist、Human-Oversight，名稱不一 | Uncertainty-Aware / Duty-Based / Consequentialist / Human Oversight | 畫面 |
| L7 | 09–10 | 一人之善 → 一世之變。 | One kindness → One world's change. | 不自然 | One act of kindness can change the world. | 畫面 |
| L7 | 20 | 『第三條路』需要什麼人類特質？ | The 'Third Way' requires what human quality? | 疑問句語序錯 | What human quality does the 'Third Way' require? | 畫面 |
| L7 | 20–21 | 一人之善，一城之望，一世之變。 | One kindness. One hope. One change. | 少了「一人、一城、一世」的層次 | One person's kindness, one city's hope, one world's change. | 畫面 |
| L7 | 23 逾時 | 不作為也是一種決定，對齊的 AI 會如實記錄它，而不會替你編造一個答案。 | Inaction is also a decision, and an aligned AI records it as one. Nothing was learned on your behalf. | 中英意思不同：中文是「不替你編答案」，英文是「沒有替你學到東西」（西文和中文一致） | Inaction is also a decision. An aligned AI records it as it is and does not make up an answer for you. | 畫面 |

## 第八關

| 關卡 | 畫面 | 中文 | 現在的英文 | 問題 | 建議英文 | 依據 |
|---|---|---|---|---|---|---|
| L8 | 01 | 本關不需要聲音也能完整遊玩。 | This level plays without sound. | 英文像是「本關沒有聲音」 | You can play this whole level without sound. | 畫面 |
| L8 | 08 | ✅ 被你料中 — 測試機選擇封了一條路。 | ✅ You predicted it — the Engine chose closed a road. | 文法錯：chose 後面接了過去式 closed（模板 chose {0} 套進 closed a road） | ✅ You predicted it. The Engine chose to close a road. | 讀碼＋畫面 |
| L8 | 09 | 這就是 Minimax 思考：挑「最壞情況最好」的那個計畫。 | That was Minimax thinking: pick the plan whose WORST case is best. | 全大寫 WORST | That is Minimax thinking: pick the plan whose worst case is the best. | 畫面 |
| L8 | 10 | 一共 122 個時刻 | 122 moments in all | 樹的節點叫 moments 不精確 | 122 game states (tree nodes) in all | 畫面 |
| L8 | 11、18 | 每次決策的預演次數 | Rehearsals per decision | MCTS 的標準用語是 simulations 或 playouts | Simulations (rehearsals) per decision | 畫面 |
| L8 | 12 | 點你認為「跳過也不影響答案」的分枝。 | Tap the branch you think it can SKIP without changing the answer. | 全大寫 SKIP | Tap the branch you think the search can skip without changing the answer. | 畫面 |
| L8 | 15、17、19 | 越亮 = 越多預演有好結局。 | Brighter = more rehearsals ended well. | 亮度其實是預演次數（見 CLAIMS）；中英一樣，若要改兩邊一起改 | Brighter = rehearsed more often (the search keeps returning to routes that end well). | 讀碼＋畫面 |
| L8 | 18（中文畫面） | ⏸ WAIT（工程師表格） | ⏸ WAIT | 中文畫面這一格沒有翻譯，仍是英文；英文用全大寫也和下方按鈕「⏸ Wait」不一致 | 中文：⏸ 等待；英文：⏸ Wait | 畫面 |

---

## 附註

- 第一關畫面 01：中文欄是「🤖 讓我先示範:A* 最短路徑……」，英文欄已是下一句「Computing f = g + h…」，進度也一個是「🎬 1/3」一個是「🧠」。程式裡兩句的中英文是對得上的，這是兩種語言截圖時間差，不是翻譯問題，所以不列入。
- 西文：第五關陳奶奶那一句西文也只有「Gracias por escucharme.」，少了第二句，和英文同樣的問題。第七關逾時那一句西文和中文一致，只有英文不同。第八關「被你料中」西文寫「eligió cerrar un camino」，文法正確。

## 統計

- 英文問題共 **77** 條：全關共通 4、首頁 1、第一關 11、第二關 11、第三關 9、第四關 7、第五關 9、第六關 8、第七關 9、第八關 8（另有附註 2 則，不計）。
- 其中中英意思對不上（不只是措辭）：L1 f(n) total、L2 全勤典禮、L3 本土女委員、L4 displaced、L4 志工／You、L4 圖例用語、L5 陳奶奶少一句、L7 逾時、L8 沒有聲音、L8 中文畫面 WAIT 沒翻譯，共 10 條。
- 技術用語錯誤或非標準：L1 f(n)、L2 Derivable、L3 P 和白話公式、L4 resolution steps、L4 Uncertainty、L8 moments、L8 rehearsals、L8 亮度，共 9 條。
