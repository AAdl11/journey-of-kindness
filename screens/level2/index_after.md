# level2 改後截圖（丁段 a 組，分支 ding-a，從 af8d000 起的 7 個 commit 之後）

中文和英文寬 390 整頁截圖，檔名有 after。西文 390 只量測，量到問題才截圖（檔名 es390-after-problem-…）。原本的 index.md 和改前截圖沒動。
「和改前比」一欄只列這一輪（丁段 a 組）改到的句子：有改的列出改後的句子（中英），寫「沒變」表示這一輪沒有改到這個畫面的字。版面和按鈕的其他差異來自 af8d000 之前的走查修正（例如 ✓ 鈕、固定列），或截圖時機不同，不是這一輪改的。

| # | 畫面 | 怎麼走到的 | 中文 | 英文 | 和改前比 |
|---|---|---|---|---|---|
| 01 | 第二關開場卡：頒獎典禮 + Tiger Paw 商店，金幣數，「開始典禮！」 | 開啟第二關 | ![](./zh-after-01-intro.png) | ![](./en-after-01-intro.png) | 沒變 |
| 02 | 頒獎典禮第一位：Aaliyah，全勤 180 天，「頒發獎狀」鈕 | 按「開始典禮！」 | ![](./zh-after-02-ceremony-first.png) | ![](./en-after-02-ceremony-first.png) | 有改：「🏆 Perfect Attendance Award Ceremony」「✓ Perfect attendance: 180 days!」 |
| 03 | 按下頒發獎狀：彩帶，分數 +20，鈕暫時不能按 | 按「頒發獎狀」（其餘五位照樣按過，不另截） | ![](./zh-after-03-ceremony-presenting.png) | ![](./en-after-03-ceremony-presenting.png) | 有改：「🏆 Perfect Attendance Award Ceremony」「✓ Perfect attendance: 180 days!」 |
| 04 | 進商店前的說明卡：Tiger Paw 點數是這一週課堂表現，星期五中午商店開張 | 六位頒完獎後自動出現 | ![](./zh-after-04-shop-intro.png) | ![](./en-after-04-shop-intro.png) | 有改：「提示：」「「I want crayons and a notebook!」」「Soccer Ball」「⚽ Soccer Ball」等 |
| 05 | 商店第 1 位：Aaliyah 的學生卡（購物車空的） | 按「進商店」 | ![](./zh-after-05-shop-1.png) | ![](./en-after-05-shop-1.png) | 有改：「提示：」「「I want crayons and a notebook!」」「Soccer Ball」「⚽ Soccer Ball」等 |
| 06 | Aaliyah 放進蠟筆和筆記本：購物車、剩餘點數、側欄邏輯檢查 | 點「蠟筆」「筆記本」 | ![](./zh-after-06-shop-cart.png) | ![](./en-after-06-shop-cart.png) | 有改：「提示：」「「I want crayons and a notebook!」」「Soccer Ball」「⚽ Soccer Ball」等 |
| 07 | 結帳前的題目：KB ⊨ C 嗎？（還沒作答） | 按「結帳」 | ![](./zh-after-07-entail-question.png) | ![](./en-after-07-entail-question.png) | 有改：「提示：」「「I want crayons and a notebook!」」「Soccer Ball」「⚽ Soccer Ball」等 |
| 08 | 結帳題答對：模型檢查表，KB ⊨ C，用了兩條規則 | 按「⊨ 推得出」 | ![](./zh-after-08-entail-right.png) | ![](./en-after-08-entail-right.png) | 有改：「提示：」「「I want crayons and a notebook!」」「Soccer Ball」「⚽ Soccer Ball」等 |
| 09 | 第 1 位 Aaliyah 的結果卡（下面問要不要捐進愛心桶） | 按「看結帳結果」 | ![](./zh-after-09-result-1.png) | ![](./en-after-09-result-1.png) | 有改：「提示：」「「I want crayons and a notebook!」」「Soccer Ball」「⚽ Soccer Ball」等 |
| 10 | 商店第 2 位：Wei-Lin 偉琳 的學生卡（購物車空的） | 上一位結果卡按「下一位」 | ![](./zh-after-10-shop-2.png) | ![](./en-after-10-shop-2.png) | 有改：「提示：」「Soccer Ball」「⚽ Soccer Ball」「Hint:」 |
| 11 | 結帳題答錯：「不對。」加模型檢查表 | Wei-Lin 結帳時故意按「⊭ 推不出」 | ![](./zh-after-11-entail-wrong.png) | ![](./en-after-11-entail-wrong.png) | 有改：「提示：」「Soccer Ball」「⚽ Soccer Ball」「Does KB ⊨ C? Yes, entailed ✓」等 |
| 12 | 商店第 3 位：Marcus 的學生卡（購物車空的） | 上一位結果卡按「下一位」 | ![](./zh-after-12-shop-3.png) | ![](./en-after-12-shop-3.png) | 有改：「提示：」「Soccer Ball」「⚽ Soccer Ball」「Hint:」 |
| 13 | 第 3 位 Marcus 的結果卡 | 按「看結帳結果」 | ![](./zh-after-13-result-3.png) | ![](./en-after-13-result-3.png) | 有改：「提示：」「Soccer Ball」「⚽ Soccer Ball」「Does KB ⊨ C? Yes, entailed ✓」等 |
| 14 | 商店第 4 位：Sofia 的學生卡（購物車空的） | 上一位結果卡按「下一位」 | ![](./zh-after-14-shop-4.png) | ![](./en-after-14-shop-4.png) | 有改：「提示：」「Soccer Ball」「⚽ Soccer Ball」「Hint:」 |
| 15 | 商店第 5 位：Mai 的學生卡（購物車空的） | 上一位結果卡按「下一位」 | ![](./zh-after-15-shop-5.png) | ![](./en-after-15-shop-5.png) | 有改：「提示：」「Soccer Ball」「⚽ Soccer Ball」「Hint:」 |
| 16 | 第 5 位 Mai 的結果卡 | 按「看結帳結果」 | ![](./zh-after-16-result-5.png) | ![](./en-after-16-result-5.png) | 有改：「提示：」「Soccer Ball」「⚽ Soccer Ball」「Does KB ⊨ C? Yes, entailed ✓」等 |
| 17 | 商店第 6 位：Tane 的學生卡（購物車空的） | 上一位結果卡按「下一位」 | ![](./zh-after-17-shop-6.png) | ![](./en-after-17-shop-6.png) | 有改：「提示：」「Soccer Ball」「⚽ Soccer Ball」「Hint:」 |
| 18 | 第 6 位 Tane 的結果卡（下面問要不要捐進愛心桶） | 按「看結帳結果」 | ![](./zh-after-18-result-6.png) | ![](./en-after-18-result-6.png) | 有改：「提示：」「Soccer Ball」「⚽ Soccer Ball」「Does KB ⊨ C? Yes, entailed ✓」等 |
| 19 | 愛心桶（大家都留著，桶裡 0 點）：先猜 KB 推得出 Mai 可以結帳嗎 | 第六位按「下一位」後自動出現 | ![](./zh-after-19-bucket-question.png) | ![](./en-after-19-bucket-question.png) | 有改：「提示：」「Soccer Ball」「⚽ Soccer Ball」「Does KB ⊨ C? Yes, entailed ✓」等 |
| 20 | 愛心桶答錯（桶裡 0 點，兩位都補不上）：「不對，推不出」、兩張模型表、「再選一次」「看結局」 | 故意按「⊨ 推得出」 | ![](./zh-after-20-bucket-keep-wrong.png) | ![](./en-after-20-bucket-keep-wrong.png) | 有改：「提示：」「Soccer Ball」「⚽ Soccer Ball」「Does KB ⊨ C? Yes, entailed ✓」等 |
| 21 | 「再選一次」畫面：四位同學各自捐或留著，「重新判斷」 | 按「再選一次」 | ![](./zh-after-21-bucket-again.png) | ![](./en-after-21-bucket-again.png) | 有改：「提示：」「Soccer Ball」「⚽ Soccer Ball」「Does KB ⊨ C? Yes, entailed ✓」等 |
| 22 | 「再選一次」改成 Wei-Lin 捐：桶裡 25 點 | Wei-Lin 那一列按「捐進愛心桶」 | ![](./zh-after-22-bucket-again-set.png) | ![](./en-after-22-bucket-again-set.png) | 有改：「提示：」「Soccer Ball」「⚽ Soccer Ball」「Does KB ⊨ C? Yes, entailed ✓」等 |
| 23 | 重新判斷後：Mai 補得上（差 18 點），Marcus 補不上（差 44 點） | 按「重新判斷」 | ![](./zh-after-23-bucket-only-mai.png) | ![](./en-after-23-bucket-only-mai.png) | 有改：「提示：」「Soccer Ball」「⚽ Soccer Ball」「Does KB ⊨ C? Yes, entailed ✓」等 |
| 24 | 結局靜心之門：滿意的學生 N/6、分數、「這一次，同學一共捐了 25 點。」 | 按「看結局」 | ![](./zh-after-24-ending-open.png) | ![](./en-after-24-ending-open.png) | 沒變 |
| 25 | 結局靜心之門三次呼吸結束（🙏） | 等三次呼吸（約 25 秒） | ![](./zh-after-25-ending-closed.png) | ![](./en-after-25-ending-closed.png) | 沒變 |
| 26 | 結局按「重玩」：回到第二關開場卡 | 結局按「🔄 重玩」 | ![](./zh-after-26-replay-intro.png) | ![](./en-after-26-replay-intro.png) | 沒變 |
| 27 | 全部捐了也不夠（只有 Aaliyah 剩 3 點）：「答對了」、兩位都補不上、「這一次，大家剩下的點數全部捐出來也不夠。」「重玩這一關」 | 重玩一輪：除了 Aaliyah 大家把點數花光，Aaliyah 捐 3 點；愛心桶按「⊭ 推不出」 | ![](./zh-after-27-bucket-replay.png) | ![](./en-after-27-bucket-replay.png) | 有改：「提示：」「Soccer Ball」「⚽ Soccer Ball」「Does KB ⊨ C? Yes, entailed ✓」等 |
| 28 | 按「重玩這一關」：回到第二關開場卡 | 愛心桶按「重玩這一關」 | ![](./zh-after-28-replay-from-bucket.png) | ![](./en-after-28-replay-from-bucket.png) | 沒變 |
| 29 | 按「捐進愛心桶」後：結果卡顯示愛心桶點數 | Aaliyah 結果卡按「捐進愛心桶」 | ![](./zh-after-29-donated.png) | ![](./en-after-29-donated.png) | 有改：「提示：」「「I want crayons and a notebook!」」「Soccer Ball」「⚽ Soccer Ball」等 |
| 30 | 全部捐（桶裡 87 點）：「答對了。」、Mai 和 Marcus 都補得上、規則一個字都沒改 | 重玩一輪，每位都按「捐進愛心桶」；愛心桶按「⊨ 推得出」 | ![](./zh-after-30-bucket-give-all.png) | ![](./en-after-30-bucket-give-all.png) | 有改：「提示：」「Soccer Ball」「⚽ Soccer Ball」「Does KB ⊨ C? Yes, entailed ✓」等 |
| 31 | 全部捐的結局：滿意的學生 6/6、「這一次，同學一共捐了 87 點。」 | 按「看結局」 | ![](./zh-after-31-ending-give-all.png) | ![](./en-after-31-ending-give-all.png) | 沒變 |

## 西文 390 量測

- 01 第二關開場卡：頒獎典禮 + Tiger Paw 商店，金幣數，「開始典禮！」：沒翻譯候選：英文？「Level 2: Propositional Logic」 span.bg-gradient-to-r.from-pink-500
- 04 進商店前的說明卡：Tiger Paw 點數是這一週課堂表現，星期五中午商店開張：文字疊在一起："「¡Quiero crayones y un cuaderno!」"(p#student-wish.text-base.text-pink-600) × "Los puntos Tiger Paw reflejan cómo les f"(p.text-base.text-gray-700)；"🐯 38 pts"(div.tiger-paw-badge) × "Los puntos
- 05 商店第 1 位：Aaliyah 的學生卡（購物車空的）：文字疊在一起："Tijeras"(div.product-name) × "pts"(span.text-gray-600)；"Crayones"(div.product-name) × "✓ Pagar"(button#checkout-btn.checkout-btn)；"😢"(span.text-2xl) × "No consiguieron lo que querían"(span)
- 06 Aaliyah 放進蠟筆和筆記本：購物車、剩餘點數、側欄邏輯檢查：文字疊在一起："Tijeras"(div.product-name) × "pts"(span.text-gray-600)；"Crayones"(div.product-name) × "✓ Pagar"(button#checkout-btn.checkout-btn)；"😢"(span.text-2xl) × "No consiguieron lo que querían"(span)
- 07 結帳前的題目：KB ⊨ C 嗎？（還沒作答）：文字疊在一起："👧🏿"(div#student-avatar.student-avatar) × "Antes de pagar: una pregunta"(p.text-xl.font-bold)；"👧🏿"(div#student-avatar.student-avatar) × "H = HasItems: el carrito no está vacío"(p)；"Aaliyah"(p#s
- 08 結帳題答對：模型檢查表，KB ⊨ C，用了兩條規則：文字疊在一起："👧🏿"(div#student-avatar.student-avatar) × "C = CanCheckout: se puede pagar"(p)；"「¡Quiero crayones y un cuaderno!」"(p#student-wish.text-base.text-pink-600) × "⊨ Sí, se deduce"(button.btn.btn-sec
- 09 第 1 位 Aaliyah 的結果卡（下面問要不要捐進愛心桶）：文字疊在一起："👧🏿"(div#student-avatar.student-avatar) × "😊"(div#result-emoji.text-7xl.mb-4)；"Aaliyah"(p#student-name.text-2xl.font-bold) × "Aaliyah compró: crayones, cuaderno."(p#result-title.text-2xl.font-b
- 10 商店第 2 位：Wei-Lin 偉琳 的學生卡（購物車空的）：文字疊在一起："Tijeras"(div.product-name) × "pts"(span.text-gray-600)；"Crayones"(div.product-name) × "✓ Pagar"(button#checkout-btn.checkout-btn)；"😢"(span.text-2xl) × "No consiguieron lo que querían"(span)；沒翻譯候選：中文「Wei-Lin 偉琳」 p#student-name.text-2xl.font-bold
- 11 結帳題答錯：「不對。」加模型檢查表：文字疊在一起："👦🏻"(div#student-avatar.student-avatar) × "C = CanCheckout: se puede pagar"(p)；"Wei-Lin 偉琳"(p#student-name.text-2xl.font-bold) × "Tu decisión: ¿KB ⊨ C?"(p.font-bold.mb-2)；"「¡Quiero un balón de ；沒翻譯候選：中文「Wei-Lin 偉琳」 p#student-name.text-2xl.font-bold
- 12 商店第 3 位：Marcus 的學生卡（購物車空的）：文字疊在一起："✂️"(div.product-emoji) × "pts"(span.text-gray-600)；"🖍️"(div.product-emoji) × "✓ Pagar"(button#checkout-btn.checkout-btn)；"😢"(span.text-2xl) × "No consiguieron lo que querían"(span)
- 13 第 3 位 Marcus 的結果卡：文字疊在一起："👦🏿"(div#student-avatar.student-avatar) × "😢"(div#result-emoji.text-7xl.mb-4)；"Marcus"(p#student-name.text-2xl.font-bold) × "Esta vez, Marcus no consiguió este artíc"(p#result-title.text-2xl.fo
- 14 商店第 4 位：Sofia 的學生卡（購物車空的）：文字疊在一起："📒"(div.product-emoji) × "pts"(span.text-gray-600)；"🎨"(div.product-emoji) × "✓ Pagar"(button#checkout-btn.checkout-btn)；"😢"(span.text-2xl) × "No consiguieron lo que querían"(span)
- 15 商店第 5 位：Mai 的學生卡（購物車空的）：文字疊在一起："✂️"(div.product-emoji) × "pts"(span.text-gray-600)；"🖍️"(div.product-emoji) × "✓ Pagar"(button#checkout-btn.checkout-btn)；"😢"(span.text-2xl) × "No consiguieron lo que querían"(span)
- 16 第 5 位 Mai 的結果卡：文字疊在一起："👧🏻"(div#student-avatar.student-avatar) × "😢"(div#result-emoji.text-7xl.mb-4)；"Mai"(p#student-name.text-2xl.font-bold) × "Esta vez, Mai no consiguió este artículo"(p#result-title.text-2xl.font-
- 17 商店第 6 位：Tane 的學生卡（購物車空的）：文字疊在一起："📒"(div.product-emoji) × "pts"(span.text-gray-600)；"🎨"(div.product-emoji) × "✓ Pagar"(button#checkout-btn.checkout-btn)；"😢"(span.text-2xl) × "No consiguieron lo que querían"(span)
- 18 第 6 位 Tane 的結果卡（下面問要不要捐進愛心桶）：文字疊在一起："Tane"(p#student-name.text-2xl.font-bold) × "🙂"(div#result-emoji.text-7xl.mb-4)；"4.º grado"(p#student-grade.text-sm.text-gray-500) × "🙂"(div#result-emoji.text-7xl.mb-4)；"「¡Tantas opciones! 🌟」"(
- 19 愛心桶（大家都留著，桶裡 0 點）：先猜 KB 推得出 Mai 可以結帳嗎：文字疊在一起："👦🏾"(div#student-avatar.student-avatar) × "El Bote de Bondad tiene ahora 0 puntos, "(p.mb-2)；"Tane"(p#student-name.text-2xl.font-bold) × "🪣 Bote de Bondad"(p.text-xl.font-bold)；"4.º grado"(p#st
- 20 愛心桶答錯（桶裡 0 點，兩位都補不上）：「不對，推不出」、兩張模型表、「再選一次」「看結局」：文字疊在一起："🐯 Tiger Paw Store"(span.font-bold.text-lg) × "🪣 Bote de Bondad"(p.text-xl.font-bold)；"Estudiante 6/6"(span.text-sm.text-purple-600) × "El Bote de Bondad tiene ahora 0 puntos, "(p.mb-2)；"Estudi
- 21 「再選一次」畫面：四位同學各自捐或留著，「重新判斷」：文字疊在一起："Tane"(p#student-name.text-2xl.font-bold) × "🪣 Bote de Bondad: 0 puntos"(p.mb-2.font-bold)；"4.º grado"(p#student-grade.text-sm.text-gray-500) × "A Aaliyah le quedan 3 puntos"(p.mb-1)；"🐯 95 pts"；沒翻譯候選：中文「A Wei-Lin 偉琳 le quedan 25 puntos」 p.mb-1
- 22 「再選一次」改成 Wei-Lin 捐：桶裡 25 點：文字疊在一起："Tane"(p#student-name.text-2xl.font-bold) × "🪣 Bote de Bondad: 25 puntos"(p.mb-2.font-bold)；"4.º grado"(p#student-grade.text-sm.text-gray-500) × "A Aaliyah le quedan 3 puntos"(p.mb-1)；"🐯 95 pts；沒翻譯候選：中文「A Wei-Lin 偉琳 le quedan 25 puntos」 p.mb-1
- 23 重新判斷後：Mai 補得上（差 18 點），Marcus 補不上（差 44 點）：文字疊在一起："🐯 Tiger Paw Store"(span.font-bold.text-lg) × "🪣 Bote de Bondad"(p.text-xl.font-bold)；"Estudiante 6/6"(span.text-sm.text-purple-600) × "El Bote de Bondad tiene ahora 25 puntos,"(p.mb-2)；"Estudi
- 24 結局靜心之門：滿意的學生 N/6、分數、「這一次，同學一共捐了 25 點。」：沒翻譯候選：中文「「人的觀念不正，就不能正業；觀念如果偏差，所做的事也會錯誤」」 p.text-2xl.font-bold；中文「— 證嚴法師靜思語」 p.text-sm.mt-2
- 25 結局靜心之門三次呼吸結束（🙏）：沒翻譯候選：中文「「人的觀念不正，就不能正業；觀念如果偏差，所做的事也會錯誤」」 p.text-2xl.font-bold；中文「— 證嚴法師靜思語」 p.text-sm.mt-2
- 26 結局按「重玩」：回到第二關開場卡：沒翻譯候選：英文？「Level 2: Propositional Logic」 span.bg-gradient-to-r.from-pink-500
- 27 全部捐了也不夠（只有 Aaliyah 剩 3 點）：「答對了」、兩位都補不上、「這一次，大家剩下的點數全部捐出來也不夠。」「重玩這一關」：文字疊在一起："🐯 Tiger Paw Store"(span.font-bold.text-lg) × "🪣 Bote de Bondad"(p.text-xl.font-bold)；"Estudiante 6/6"(span.text-sm.text-purple-600) × "El Bote de Bondad tiene ahora 3 puntos, "(p.mb-2)；"Estudi
- 28 按「重玩這一關」：回到第二關開場卡：沒翻譯候選：英文？「Level 2: Propositional Logic」 span.bg-gradient-to-r.from-pink-500
- 29 按「捐進愛心桶」後：結果卡顯示愛心桶點數：文字疊在一起："👧🏿"(div#student-avatar.student-avatar) × "😊"(div#result-emoji.text-7xl.mb-4)；"Aaliyah"(p#student-name.text-2xl.font-bold) × "Aaliyah compró: crayones, cuaderno."(p#result-title.text-2xl.font-b
- 30 全部捐（桶裡 87 點）：「答對了。」、Mai 和 Marcus 都補得上、規則一個字都沒改：文字疊在一起："🐯 Tiger Paw Store"(span.font-bold.text-lg) × "🪣 Bote de Bondad"(p.text-xl.font-bold)；"Estudiante 6/6"(span.text-sm.text-purple-600) × "El Bote de Bondad tiene ahora 87 puntos,"(p.mb-2)；"Estudi
- 31 全部捐的結局：滿意的學生 6/6、「這一次，同學一共捐了 87 點。」：沒翻譯候選：中文「「人的觀念不正，就不能正業；觀念如果偏差，所做的事也會錯誤」」 p.text-2xl.font-bold；中文「— 證嚴法師靜思語」 p.text-sm.mt-2

## 說明

- 丁一 1：走查實測，結局按「重玩」後分數回到 1200、本局得分 0；按「重玩這一關」也一樣。第三輪結局的「分數: +」是這一輪的 255（改前是三輪相加 780）。
- 丁一 7：側欄 Does KB ⊨ C? 作答後寫「Yes, entailed ✓」（截圖 08）。
- 量測裡的「文字疊在一起」多半是結果卡、愛心桶這些蓋在頁面上的視窗和底下的商店內容重疊（視窗本來就蓋在上面），不是這一輪的字造成的；改前的清單只列前四項，被當時的語言鈕和橫向超出佔掉。
