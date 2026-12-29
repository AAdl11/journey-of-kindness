# level3 走查（候選版 64e1afc）

中文和英文寬 390 截圖，每個畫面一張整頁截圖。西文 390 和三種語言 412 只自動量測，量到問題才截圖。

| # | 畫面 | 怎麼走到的 | 中文 | 英文 |
|---|---|---|---|---|
| 01 | 開場畫面（剛載入，還沒按語言） | 開 level3/index.html；首頁已設 jok-lang=zh，沒有按任何鈕 | ![](../level3/zh-01-intro-as-loaded.png) | ![](../level3/en-01-intro-as-loaded.png) |
| 02 | 開場畫面（已切換語言） | 按開場畫面上的語言鈕 | ![](../level3/zh-02-intro.png) | ![](../level3/en-02-intro.png) |
| 03 | 進入遊戲：預測題（價值迭代會建議哪一個行動） | 按「開始瑪雅的旅程」；第一階段一出現就跳預測題 | ![](../level3/zh-03-predict-q.png) | ![](../level3/en-03-predict-q.png) |
| 04 | 預測題答對後的回饋（含金幣提示） | 選「打個招呼」（價值迭代的答案） | ![](../level3/zh-04-predict-fb.png) | ![](../level3/en-04-predict-fb.png) |
| 05 | 遊戲畫面第一階段（新朋友），價值迭代面板在收斂那一輪 | 按預測題的「繼續」 | ![](../level3/zh-05-game-start.png) | ![](../level3/en-05-game-start.png) |
| 06 | 價值迭代面板第 0 輪（V 全是 0） | 按面板上的 ◀ 直到第 0 輪（30 下） | ![](../level3/zh-06-vi-round0.png) | ![](../level3/en-06-vi-round0.png) |
| 07 | 價值迭代面板第 1 輪 | 再按一次 ▶ | ![](../level3/zh-07-vi-round1.png) | ![](../level3/en-07-vi-round1.png) |
| 08 | 最佳行動（價值迭代 π*）：第一次做決定的結果（newcomer→approach） | 每一步都選最佳行動（價值迭代 π*）；第 1 次選「approach」按「做決定」，等 2 秒換下一個畫面 | ![](../level3/zh-08-best-r1.png) | ![](../level3/en-08-best-r1.png) |
| 09 | 最佳行動（價值迭代 π*）：成長到「curious」的結果 | 繼續每一步選最佳行動（價值迭代 π*）；第 2 次決定（approach）成長 | ![](../level3/zh-09-best-to-curious.png) | ![](../level3/en-09-best-to-curious.png) |
| 10 | 最佳行動（價值迭代 π*）：成長到「helper」的結果 | 繼續每一步選最佳行動（價值迭代 π*）；第 3 次決定（help_once）成長 | ![](../level3/zh-10-best-to-helper.png) | ![](../level3/en-10-best-to-helper.png) |
| 11 | 最佳行動（價值迭代 π*）：第一次沒有成長的結果 | 繼續每一步選最佳行動（價值迭代 π*）；第 4 次決定（training）沒有成長 | ![](../level3/zh-11-best-stay.png) | ![](../level3/en-11-best-stay.png) |
| 12 | 最佳行動（價值迭代 π*）：成長到「regular」的結果 | 繼續每一步選最佳行動（價值迭代 π*）；第 5 次決定（training）成長 | ![](../level3/zh-12-best-to-regular.png) | ![](../level3/en-12-best-to-regular.png) |
| 13 | 最佳行動（價值迭代 π*）：成長到「mentor」的結果 | 繼續每一步選最佳行動（價值迭代 π*）；第 7 次決定（continue）成長 | ![](../level3/zh-13-best-to-mentor.png) | ![](../level3/en-13-best-to-mentor.png) |
| 14 | 最佳行動（價值迭代 π*）：成長到「leader」的結果 | 繼續每一步選最佳行動（價值迭代 π*）；第 8 次決定（accept_cert）成長 | ![](../level3/zh-14-best-to-leader.png) | ![](../level3/en-14-best-to-leader.png) |
| 15 | 靜心之門：剛進來（準備） | 按「進入靜心之門」 | ![](../level3/zh-15-best-gate-start.png) | ![](../level3/en-15-best-gate-start.png) |
| 16 | 靜心之門：三次呼吸結束（週數、喜悅統計、三顆鈕） | 等三次呼吸跑完（約 25 秒） | ![](../level3/zh-16-best-gate-end.png) | ![](../level3/en-16-best-gate-end.png) |
| 17 | 再玩一次：回到第一階段（同一頁不再問預測題） | 在靜心之門按「再玩一次」 | ![](../level3/zh-17-joy-start.png) | ![](../level3/en-17-joy-start.png) |
| 18 | 眼前喜悅最多：第一次做決定的結果（newcomer→observe） | 每一步都選眼前喜悅最多；第 1 次選「observe」按「做決定」，等 2 秒換下一個畫面 | ![](../level3/zh-18-joy-r1.png) | ![](../level3/en-18-joy-r1.png) |
| 19 | 眼前喜悅最多：第一次沒有成長的結果 | 繼續每一步選眼前喜悅最多；第 2 次決定（observe）沒有成長 | ![](../level3/zh-19-joy-stay.png) | ![](../level3/en-19-joy-stay.png) |
| 20 | 眼前喜悅最多：成長到「curious」的結果 | 繼續每一步選眼前喜悅最多；第 6 次決定（observe）成長 | ![](../level3/zh-20-joy-to-curious.png) | ![](../level3/en-20-joy-to-curious.png) |
| 21 | 眼前喜悅最多：成長到「helper」的結果 | 繼續每一步選眼前喜悅最多；第 52 次決定（leave）成長 | ![](../level3/zh-21-joy-to-helper.png) | ![](../level3/en-21-joy-to-helper.png) |
| 22 | 眼前喜悅最多：成長到「regular」的結果 | 繼續每一步選眼前喜悅最多；第 53 次決定（occasional）成長 | ![](../level3/zh-22-joy-to-regular.png) | ![](../level3/en-22-joy-to-regular.png) |
| 23 | 眼前喜悅最多：成長到「mentor」的結果 | 繼續每一步選眼前喜悅最多；第 54 次決定（continue）成長 | ![](../level3/zh-23-joy-to-mentor.png) | ![](../level3/en-23-joy-to-mentor.png) |
| 24 | 眼前喜悅最多：成長到「leader」的結果 | 繼續每一步選眼前喜悅最多；第 56 次決定（decline_cert）成長 | ![](../level3/zh-24-joy-to-leader.png) | ![](../level3/en-24-joy-to-leader.png) |
| 25 | 靜心之門（喜悅路線）：呼吸結束，統計數字 | 按「進入靜心之門」，等三次呼吸跑完 | ![](../level3/zh-25-joy-gate-end.png) | ![](../level3/en-25-joy-gate-end.png) |

## 量到的問題

### zh 390

- 01 開場畫面（剛載入，還沒按語言）
  - 沒翻譯候選：英文「A Story of Transformation」 p.text-white/80.mb-6；英文「First Local Commissioner from Hunters Point」 p.text-white/70.text-sm；英文「You earn coins only when you truly understand, and」 div.jok-coin-intro
- 03 進入遊戲：預測題（價值迭代會建議哪一個行動）
  - 文字疊在一起："新朋友"(div.stage-label) × "🔮 先猜：在這個階段，價值迭代會建議哪一個行動？"(p.jok-predict-q)；"好奇者"(div.stage-label) × "🔮 先猜：在這個階段，價值迭代會建議哪一個行動？"(p.jok-predict-q)；"幫手"(div.stage-label) × "🔮 先猜：在這個階段，價值迭代會建議哪一個行動？"(p.jok-predict-q)
  - 按鈕矮於 44px：button.px-2.py-1 h=24 "◀"；button.px-2.py-1 h=24 "▶"
- 04 預測題答對後的回饋（含金幣提示）
  - 文字疊在一起："👀"(span) × "🔮 先猜：在這個階段，價值迭代會建議哪一個行動？"(p.jok-predict-q)；"🎓"(span) × "✅ 答對了。看起來最好的是「只是看看」（眼前歡喜最多），但價值迭代把之後幾週一起"(p.jok-predict-feedback)；"領袖"(div.stage-label) × "✅ 答對了。看起來最好的是「只是看看」（眼前歡喜最多），但價值迭代把之後幾週一起"(p.jok-predict-feedback)
  - 按鈕矮於 44px：button.px-2.py-1 h=24 "◀"；button.px-2.py-1 h=24 "▶"
- 05 遊戲畫面第一階段（新朋友），價值迭代面板在收斂那一輪
  - 按鈕矮於 44px：button.px-2.py-1 h=24 "◀"；button.px-2.py-1 h=24 "▶"
- 06 價值迭代面板第 0 輪（V 全是 0）
  - 按鈕矮於 44px：button.px-2.py-1 h=24 "◀"；button.px-2.py-1 h=24 "▶"
- 07 價值迭代面板第 1 輪
  - 按鈕矮於 44px：button.px-2.py-1 h=24 "◀"；button.px-2.py-1 h=24 "▶"
- 08 最佳行動（價值迭代 π*）：第一次做決定的結果（newcomer→approach）
  - 按鈕矮於 44px：button.px-2.py-1 h=24 "◀"；button.px-2.py-1 h=24 "▶"
- 09 最佳行動（價值迭代 π*）：成長到「curious」的結果
  - 按鈕矮於 44px：button.px-2.py-1 h=24 "◀"；button.px-2.py-1 h=24 "▶"
- 10 最佳行動（價值迭代 π*）：成長到「helper」的結果
  - 按鈕矮於 44px：button.px-2.py-1 h=24 "◀"；button.px-2.py-1 h=24 "▶"
- 11 最佳行動（價值迭代 π*）：第一次沒有成長的結果
  - 按鈕矮於 44px：button.px-2.py-1 h=24 "◀"；button.px-2.py-1 h=24 "▶"
- 12 最佳行動（價值迭代 π*）：成長到「regular」的結果
  - 按鈕矮於 44px：button.px-2.py-1 h=24 "◀"；button.px-2.py-1 h=24 "▶"
- 13 最佳行動（價值迭代 π*）：成長到「mentor」的結果
  - 按鈕矮於 44px：button.px-2.py-1 h=24 "◀"；button.px-2.py-1 h=24 "▶"
- 14 最佳行動（價值迭代 π*）：成長到「leader」的結果
  - 按鈕矮於 44px：button.px-2.py-1 h=24 "◀"；button.px-2.py-1 h=24 "▶"
- 17 再玩一次：回到第一階段（同一頁不再問預測題）
  - 按鈕矮於 44px：button.px-2.py-1 h=24 "◀"；button.px-2.py-1 h=24 "▶"
- 18 眼前喜悅最多：第一次做決定的結果（newcomer→observe）
  - 按鈕矮於 44px：button.px-2.py-1 h=24 "◀"；button.px-2.py-1 h=24 "▶"
- 19 眼前喜悅最多：第一次沒有成長的結果
  - 按鈕矮於 44px：button.px-2.py-1 h=24 "◀"；button.px-2.py-1 h=24 "▶"
- 20 眼前喜悅最多：成長到「curious」的結果
  - 按鈕矮於 44px：button.px-2.py-1 h=24 "◀"；button.px-2.py-1 h=24 "▶"
- 21 眼前喜悅最多：成長到「helper」的結果
  - 按鈕矮於 44px：button.px-2.py-1 h=24 "◀"；button.px-2.py-1 h=24 "▶"
- 22 眼前喜悅最多：成長到「regular」的結果
  - 按鈕矮於 44px：button.px-2.py-1 h=24 "◀"；button.px-2.py-1 h=24 "▶"
- 23 眼前喜悅最多：成長到「mentor」的結果
  - 按鈕矮於 44px：button.px-2.py-1 h=24 "◀"；button.px-2.py-1 h=24 "▶"
- 24 眼前喜悅最多：成長到「leader」的結果
  - 按鈕矮於 44px：button.px-2.py-1 h=24 "◀"；button.px-2.py-1 h=24 "▶"
- 載入失敗：
  - /level3/AnaCaptainslogue_-_Noir_Et_Blanc_Vie.mp3 net::ERR_ABORTED
  - /feedback/?level=3&lang=zh net::ERR_ABORTED

### en 390

- 03 進入遊戲：預測題（價值迭代會建議哪一個行動）
  - 橫向超出 4px：button.lang-btn right=394 "ES"
  - 文字疊在一起："Newcomer"(div.stage-label) × "🔮 First, guess: at this stage, which ac"(p.jok-predict-q)；"Curious"(div.stage-label) × "🔮 First, guess: at this stage, which ac"(p.jok-predict-q)；"Helper"(div.stage-label) × "🔮 First, guess: at this stage, which ac"(p.jok-predict-q)；"💪"(span) × "👀 Just watch"(button.jok-predict-opt)
  - 按鈕矮於 44px：button.px-2.py-1 h=24 "◀"；button.px-2.py-1 h=24 "▶"
- 04 預測題答對後的回饋（含金幣提示）
  - 橫向超出 4px：button.lang-btn right=394 "ES"
  - 文字疊在一起："🗺️ Your Journey"(h3.text-yellow-300.font-bold) × "🔮 First, guess: at this stage, which ac"(p.jok-predict-q)；"Your Journey"(span.lang-text) × "🔮 First, guess: at this stage, which ac"(p.jok-predict-q)；"👀"(span) × "👀 Just watch"(button.jok-predict-opt)；"🎓"(span) × "✅ Right. The option that looks best is ""(p.jok-predict-feedback)
  - 按鈕矮於 44px：button.px-2.py-1 h=24 "◀"；button.px-2.py-1 h=24 "▶"
- 05 遊戲畫面第一階段（新朋友），價值迭代面板在收斂那一輪
  - 橫向超出 4px：button.lang-btn right=394 "ES"
  - 按鈕矮於 44px：button.px-2.py-1 h=24 "◀"；button.px-2.py-1 h=24 "▶"
- 06 價值迭代面板第 0 輪（V 全是 0）
  - 橫向超出 4px：button.lang-btn right=394 "ES"
  - 按鈕矮於 44px：button.px-2.py-1 h=24 "◀"；button.px-2.py-1 h=24 "▶"
- 07 價值迭代面板第 1 輪
  - 橫向超出 4px：button.lang-btn right=394 "ES"
  - 按鈕矮於 44px：button.px-2.py-1 h=24 "◀"；button.px-2.py-1 h=24 "▶"
- 08 最佳行動（價值迭代 π*）：第一次做決定的結果（newcomer→approach）
  - 橫向超出 4px：button.lang-btn right=394 "ES"
  - 按鈕矮於 44px：button.px-2.py-1 h=24 "◀"；button.px-2.py-1 h=24 "▶"
- 09 最佳行動（價值迭代 π*）：成長到「curious」的結果
  - 橫向超出 4px：button.lang-btn right=394 "ES"
  - 按鈕矮於 44px：button.px-2.py-1 h=24 "◀"；button.px-2.py-1 h=24 "▶"
- 10 最佳行動（價值迭代 π*）：成長到「helper」的結果
  - 橫向超出 4px：button.lang-btn right=394 "ES"
  - 按鈕矮於 44px：button.px-2.py-1 h=24 "◀"；button.px-2.py-1 h=24 "▶"
- 11 最佳行動（價值迭代 π*）：第一次沒有成長的結果
  - 橫向超出 4px：button.lang-btn right=394 "ES"
  - 按鈕矮於 44px：button.px-2.py-1 h=24 "◀"；button.px-2.py-1 h=24 "▶"
- 12 最佳行動（價值迭代 π*）：成長到「regular」的結果
  - 橫向超出 4px：button.lang-btn right=394 "ES"
  - 按鈕矮於 44px：button.px-2.py-1 h=24 "◀"；button.px-2.py-1 h=24 "▶"
- 13 最佳行動（價值迭代 π*）：成長到「mentor」的結果
  - 橫向超出 4px：button.lang-btn right=394 "ES"
  - 按鈕矮於 44px：button.px-2.py-1 h=24 "◀"；button.px-2.py-1 h=24 "▶"
- 14 最佳行動（價值迭代 π*）：成長到「leader」的結果
  - 橫向超出 4px：button.lang-btn right=394 "ES"
  - 按鈕矮於 44px：button.px-2.py-1 h=24 "◀"；button.px-2.py-1 h=24 "▶"
- 17 再玩一次：回到第一階段（同一頁不再問預測題）
  - 橫向超出 4px：button.lang-btn right=394 "ES"
  - 按鈕矮於 44px：button.px-2.py-1 h=24 "◀"；button.px-2.py-1 h=24 "▶"
- 18 眼前喜悅最多：第一次做決定的結果（newcomer→observe）
  - 橫向超出 4px：button.lang-btn right=394 "ES"
  - 按鈕矮於 44px：button.px-2.py-1 h=24 "◀"；button.px-2.py-1 h=24 "▶"
- 19 眼前喜悅最多：第一次沒有成長的結果
  - 橫向超出 4px：button.lang-btn right=394 "ES"
  - 按鈕矮於 44px：button.px-2.py-1 h=24 "◀"；button.px-2.py-1 h=24 "▶"
- 20 眼前喜悅最多：成長到「curious」的結果
  - 橫向超出 4px：button.lang-btn right=394 "ES"
  - 按鈕矮於 44px：button.px-2.py-1 h=24 "◀"；button.px-2.py-1 h=24 "▶"
- 21 眼前喜悅最多：成長到「helper」的結果
  - 橫向超出 4px：button.lang-btn right=394 "ES"
  - 按鈕矮於 44px：button.px-2.py-1 h=24 "◀"；button.px-2.py-1 h=24 "▶"
- 22 眼前喜悅最多：成長到「regular」的結果
  - 橫向超出 4px：button.lang-btn right=394 "ES"
  - 按鈕矮於 44px：button.px-2.py-1 h=24 "◀"；button.px-2.py-1 h=24 "▶"
- 23 眼前喜悅最多：成長到「mentor」的結果
  - 橫向超出 4px：button.lang-btn right=394 "ES"
  - 按鈕矮於 44px：button.px-2.py-1 h=24 "◀"；button.px-2.py-1 h=24 "▶"
- 24 眼前喜悅最多：成長到「leader」的結果
  - 橫向超出 4px：button.lang-btn right=394 "ES"
  - 按鈕矮於 44px：button.px-2.py-1 h=24 "◀"；button.px-2.py-1 h=24 "▶"
- 載入失敗：
  - /level3/AnaCaptainslogue_-_Noir_Et_Blanc_Vie.mp3 net::ERR_ABORTED
  - /feedback/?level=3&lang=en net::ERR_ABORTED

### es 390

- 01 開場畫面（剛載入，還沒按語言）
  - 沒翻譯候選：英文？「Maya first came to Tzu Chi's food distribution as 」 p.text-lg.leading-relaxed；英文？「⚠️ This is a fictional story inspired by real volu」 p.text-purple-200.text-sm；英文？「You earn coins only when you truly understand, and」 div.jok-coin-intro
- 03 進入遊戲：預測題（價值迭代會建議哪一個行動）（截圖 ../level3/es390-problem-03-predict-q.png）
  - 橫向超出 7px：button.lang-btn.active right=397 "ES"
  - 文字疊在一起："👀"(span) × "🔮 Primero, adivina: en esta etapa, ¿qué"(p.jok-predict-q)；"Novato"(div.stage-label) × "🔮 Primero, adivina: en esta etapa, ¿qué"(p.jok-predict-q)；"🤔"(span) × "🔮 Primero, adivina: en esta etapa, ¿qué"(p.jok-predict-q)；"Curioso"(div.stage-label) × "🔮 Primero, adivina: en esta etapa, ¿qué"(p.jok-predict-q)
  - 按鈕矮於 44px：button.px-2.py-1 h=24 "◀"；button.px-2.py-1 h=24 "▶"
- 04 預測題答對後的回饋（含金幣提示）（截圖 ../level3/es390-problem-04-predict-fb.png）
  - 橫向超出 7px：button.lang-btn.active right=397 "ES"
  - 文字疊在一起："🗺️ Tu Viaje"(h3.text-yellow-300.font-bold) × "🔮 Primero, adivina: en esta etapa, ¿qué"(p.jok-predict-q)；"Tu Viaje"(span.lang-text) × "🔮 Primero, adivina: en esta etapa, ¿qué"(p.jok-predict-q)；"👀"(span) × "👀 Solo mirar"(button.jok-predict-opt)；"🎓"(span) × "✅ Correcto. La opción que parece mejor e"(p.jok-predict-feedback)
  - 按鈕矮於 44px：button.px-2.py-1 h=24 "◀"；button.px-2.py-1 h=24 "▶"
- 05 遊戲畫面第一階段（新朋友），價值迭代面板在收斂那一輪（截圖 ../level3/es390-problem-05-game-start.png）
  - 橫向超出 7px：button.lang-btn.active right=397 "ES"
  - 按鈕矮於 44px：button.px-2.py-1 h=24 "◀"；button.px-2.py-1 h=24 "▶"
- 06 價值迭代面板第 0 輪（V 全是 0）（截圖 ../level3/es390-problem-06-vi-round0.png）
  - 橫向超出 7px：button.lang-btn.active right=397 "ES"
  - 按鈕矮於 44px：button.px-2.py-1 h=24 "◀"；button.px-2.py-1 h=24 "▶"
- 07 價值迭代面板第 1 輪（截圖 ../level3/es390-problem-07-vi-round1.png）
  - 橫向超出 7px：button.lang-btn.active right=397 "ES"
  - 按鈕矮於 44px：button.px-2.py-1 h=24 "◀"；button.px-2.py-1 h=24 "▶"
- 08 最佳行動（價值迭代 π*）：第一次做決定的結果（newcomer→approach）（截圖 ../level3/es390-problem-08-best-r1.png）
  - 橫向超出 7px：button.lang-btn.active right=397 "ES"
  - 按鈕矮於 44px：button.px-2.py-1 h=24 "◀"；button.px-2.py-1 h=24 "▶"
- 09 最佳行動（價值迭代 π*）：成長到「curious」的結果（截圖 ../level3/es390-problem-09-best-to-curious.png）
  - 橫向超出 7px：button.lang-btn.active right=397 "ES"
  - 按鈕矮於 44px：button.px-2.py-1 h=24 "◀"；button.px-2.py-1 h=24 "▶"
- 10 最佳行動（價值迭代 π*）：成長到「helper」的結果（截圖 ../level3/es390-problem-10-best-to-helper.png）
  - 橫向超出 7px：button.lang-btn.active right=397 "ES"
  - 按鈕矮於 44px：button.px-2.py-1 h=24 "◀"；button.px-2.py-1 h=24 "▶"
- 11 最佳行動（價值迭代 π*）：第一次沒有成長的結果（截圖 ../level3/es390-problem-11-best-stay.png）
  - 橫向超出 7px：button.lang-btn.active right=397 "ES"
  - 按鈕矮於 44px：button.px-2.py-1 h=24 "◀"；button.px-2.py-1 h=24 "▶"
- 12 最佳行動（價值迭代 π*）：成長到「regular」的結果（截圖 ../level3/es390-problem-12-best-to-regular.png）
  - 橫向超出 7px：button.lang-btn.active right=397 "ES"
  - 按鈕矮於 44px：button.px-2.py-1 h=24 "◀"；button.px-2.py-1 h=24 "▶"
- 13 最佳行動（價值迭代 π*）：成長到「mentor」的結果（截圖 ../level3/es390-problem-13-best-to-mentor.png）
  - 橫向超出 7px：button.lang-btn.active right=397 "ES"
  - 按鈕矮於 44px：button.px-2.py-1 h=24 "◀"；button.px-2.py-1 h=24 "▶"
- 14 最佳行動（價值迭代 π*）：成長到「leader」的結果（截圖 ../level3/es390-problem-14-best-to-leader.png）
  - 橫向超出 7px：button.lang-btn.active right=397 "ES"
  - 按鈕矮於 44px：button.px-2.py-1 h=24 "◀"；button.px-2.py-1 h=24 "▶"
- 17 再玩一次：回到第一階段（同一頁不再問預測題）（截圖 ../level3/es390-problem-17-joy-start.png）
  - 橫向超出 7px：button.lang-btn.active right=397 "ES"
  - 按鈕矮於 44px：button.px-2.py-1 h=24 "◀"；button.px-2.py-1 h=24 "▶"
- 18 眼前喜悅最多：第一次做決定的結果（newcomer→observe）（截圖 ../level3/es390-problem-18-joy-r1.png）
  - 橫向超出 7px：button.lang-btn.active right=397 "ES"
  - 按鈕矮於 44px：button.px-2.py-1 h=24 "◀"；button.px-2.py-1 h=24 "▶"
- 19 眼前喜悅最多：第一次沒有成長的結果（截圖 ../level3/es390-problem-19-joy-stay.png）
  - 橫向超出 7px：button.lang-btn.active right=397 "ES"
  - 按鈕矮於 44px：button.px-2.py-1 h=24 "◀"；button.px-2.py-1 h=24 "▶"
- 20 眼前喜悅最多：成長到「curious」的結果（截圖 ../level3/es390-problem-20-joy-to-curious.png）
  - 橫向超出 7px：button.lang-btn.active right=397 "ES"
  - 按鈕矮於 44px：button.px-2.py-1 h=24 "◀"；button.px-2.py-1 h=24 "▶"
- 21 眼前喜悅最多：成長到「helper」的結果（截圖 ../level3/es390-problem-21-joy-to-helper.png）
  - 橫向超出 7px：button.lang-btn.active right=397 "ES"
  - 按鈕矮於 44px：button.px-2.py-1 h=24 "◀"；button.px-2.py-1 h=24 "▶"
- 22 眼前喜悅最多：成長到「regular」的結果（截圖 ../level3/es390-problem-22-joy-to-regular.png）
  - 橫向超出 7px：button.lang-btn.active right=397 "ES"
  - 按鈕矮於 44px：button.px-2.py-1 h=24 "◀"；button.px-2.py-1 h=24 "▶"
- 23 眼前喜悅最多：成長到「mentor」的結果（截圖 ../level3/es390-problem-23-joy-to-mentor.png）
  - 橫向超出 7px：button.lang-btn.active right=397 "ES"
  - 按鈕矮於 44px：button.px-2.py-1 h=24 "◀"；button.px-2.py-1 h=24 "▶"
- 24 眼前喜悅最多：成長到「leader」的結果（截圖 ../level3/es390-problem-24-joy-to-leader.png）
  - 橫向超出 7px：button.lang-btn.active right=397 "ES"
  - 按鈕矮於 44px：button.px-2.py-1 h=24 "◀"；button.px-2.py-1 h=24 "▶"
- 載入失敗：
  - /level3/AnaCaptainslogue_-_Noir_Et_Blanc_Vie.mp3 net::ERR_ABORTED
  - /feedback/?level=3&lang=es net::ERR_ABORTED

### zh 412

- 01 開場畫面（剛載入，還沒按語言）
  - 沒翻譯候選：英文「A Story of Transformation」 p.text-white/80.mb-6；英文「First Local Commissioner from Hunters Point」 p.text-white/70.text-sm；英文「You earn coins only when you truly understand, and」 div.jok-coin-intro
- 03 進入遊戲：預測題（價值迭代會建議哪一個行動）（截圖 ../level3/zh412-problem-03-predict-q.png）
  - 文字疊在一起："💪"(span) × "🔮 先猜：在這個階段，價值迭代會建議哪一個行動？"(p.jok-predict-q)；"🌟"(span) × "🔮 先猜：在這個階段，價值迭代會建議哪一個行動？"(p.jok-predict-q)
  - 按鈕矮於 44px：button.px-2.py-1 h=24 "◀"；button.px-2.py-1 h=24 "▶"
- 04 預測題答對後的回饋（含金幣提示）（截圖 ../level3/zh412-problem-04-predict-fb.png）
  - 文字疊在一起："👀"(span) × "🔮 先猜：在這個階段，價值迭代會建議哪一個行動？"(p.jok-predict-q)；"🤔"(span) × "🔮 先猜：在這個階段，價值迭代會建議哪一個行動？"(p.jok-predict-q)；"🤝"(span) × "🔮 先猜：在這個階段，價值迭代會建議哪一個行動？"(p.jok-predict-q)；"領袖"(div.stage-label) × "✅ 答對了。看起來最好的是「只是看看」（眼前歡喜最多），但價值迭代把之後幾週一起"(p.jok-predict-feedback)
  - 按鈕矮於 44px：button.px-2.py-1 h=24 "◀"；button.px-2.py-1 h=24 "▶"
- 05 遊戲畫面第一階段（新朋友），價值迭代面板在收斂那一輪
  - 按鈕矮於 44px：button.px-2.py-1 h=24 "◀"；button.px-2.py-1 h=24 "▶"
- 06 價值迭代面板第 0 輪（V 全是 0）
  - 按鈕矮於 44px：button.px-2.py-1 h=24 "◀"；button.px-2.py-1 h=24 "▶"
- 07 價值迭代面板第 1 輪
  - 按鈕矮於 44px：button.px-2.py-1 h=24 "◀"；button.px-2.py-1 h=24 "▶"
- 08 最佳行動（價值迭代 π*）：第一次做決定的結果（newcomer→approach）
  - 按鈕矮於 44px：button.px-2.py-1 h=24 "◀"；button.px-2.py-1 h=24 "▶"
- 09 最佳行動（價值迭代 π*）：成長到「curious」的結果
  - 按鈕矮於 44px：button.px-2.py-1 h=24 "◀"；button.px-2.py-1 h=24 "▶"
- 10 最佳行動（價值迭代 π*）：成長到「helper」的結果
  - 按鈕矮於 44px：button.px-2.py-1 h=24 "◀"；button.px-2.py-1 h=24 "▶"
- 11 最佳行動（價值迭代 π*）：第一次沒有成長的結果
  - 按鈕矮於 44px：button.px-2.py-1 h=24 "◀"；button.px-2.py-1 h=24 "▶"
- 12 最佳行動（價值迭代 π*）：成長到「regular」的結果
  - 按鈕矮於 44px：button.px-2.py-1 h=24 "◀"；button.px-2.py-1 h=24 "▶"
- 13 最佳行動（價值迭代 π*）：成長到「mentor」的結果
  - 按鈕矮於 44px：button.px-2.py-1 h=24 "◀"；button.px-2.py-1 h=24 "▶"
- 14 最佳行動（價值迭代 π*）：成長到「leader」的結果
  - 按鈕矮於 44px：button.px-2.py-1 h=24 "◀"；button.px-2.py-1 h=24 "▶"
- 17 再玩一次：回到第一階段（同一頁不再問預測題）
  - 按鈕矮於 44px：button.px-2.py-1 h=24 "◀"；button.px-2.py-1 h=24 "▶"
- 18 眼前喜悅最多：第一次做決定的結果（newcomer→observe）
  - 按鈕矮於 44px：button.px-2.py-1 h=24 "◀"；button.px-2.py-1 h=24 "▶"
- 19 眼前喜悅最多：第一次沒有成長的結果
  - 按鈕矮於 44px：button.px-2.py-1 h=24 "◀"；button.px-2.py-1 h=24 "▶"
- 20 眼前喜悅最多：成長到「curious」的結果
  - 按鈕矮於 44px：button.px-2.py-1 h=24 "◀"；button.px-2.py-1 h=24 "▶"
- 21 眼前喜悅最多：成長到「helper」的結果
  - 按鈕矮於 44px：button.px-2.py-1 h=24 "◀"；button.px-2.py-1 h=24 "▶"
- 22 眼前喜悅最多：成長到「regular」的結果
  - 按鈕矮於 44px：button.px-2.py-1 h=24 "◀"；button.px-2.py-1 h=24 "▶"
- 23 眼前喜悅最多：成長到「mentor」的結果
  - 按鈕矮於 44px：button.px-2.py-1 h=24 "◀"；button.px-2.py-1 h=24 "▶"
- 24 眼前喜悅最多：成長到「leader」的結果
  - 按鈕矮於 44px：button.px-2.py-1 h=24 "◀"；button.px-2.py-1 h=24 "▶"
- 載入失敗：
  - /level3/AnaCaptainslogue_-_Noir_Et_Blanc_Vie.mp3 net::ERR_ABORTED
  - /feedback/?level=3&lang=zh net::ERR_ABORTED

### en 412

- 03 進入遊戲：預測題（價值迭代會建議哪一個行動）（截圖 ../level3/en412-problem-03-predict-q.png）
  - 文字疊在一起："Newcomer"(div.stage-label) × "🔮 First, guess: at this stage, which ac"(p.jok-predict-q)；"Curious"(div.stage-label) × "🔮 First, guess: at this stage, which ac"(p.jok-predict-q)；"Helper"(div.stage-label) × "🔮 First, guess: at this stage, which ac"(p.jok-predict-q)
  - 按鈕矮於 44px：button.px-2.py-1 h=24 "◀"；button.px-2.py-1 h=24 "▶"
- 04 預測題答對後的回饋（含金幣提示）（截圖 ../level3/en412-problem-04-predict-fb.png）
  - 文字疊在一起："🗺️ Your Journey"(h3.text-yellow-300.font-bold) × "🔮 First, guess: at this stage, which ac"(p.jok-predict-q)；"Your Journey"(span.lang-text) × "🔮 First, guess: at this stage, which ac"(p.jok-predict-q)；"👀"(span) × "👀 Just watch"(button.jok-predict-opt)；"🎓"(span) × "✅ Right. The option that looks best is ""(p.jok-predict-feedback)
  - 按鈕矮於 44px：button.px-2.py-1 h=24 "◀"；button.px-2.py-1 h=24 "▶"
- 05 遊戲畫面第一階段（新朋友），價值迭代面板在收斂那一輪
  - 按鈕矮於 44px：button.px-2.py-1 h=24 "◀"；button.px-2.py-1 h=24 "▶"
- 06 價值迭代面板第 0 輪（V 全是 0）
  - 按鈕矮於 44px：button.px-2.py-1 h=24 "◀"；button.px-2.py-1 h=24 "▶"
- 07 價值迭代面板第 1 輪
  - 按鈕矮於 44px：button.px-2.py-1 h=24 "◀"；button.px-2.py-1 h=24 "▶"
- 08 最佳行動（價值迭代 π*）：第一次做決定的結果（newcomer→approach）
  - 按鈕矮於 44px：button.px-2.py-1 h=24 "◀"；button.px-2.py-1 h=24 "▶"
- 09 最佳行動（價值迭代 π*）：成長到「curious」的結果
  - 按鈕矮於 44px：button.px-2.py-1 h=24 "◀"；button.px-2.py-1 h=24 "▶"
- 10 最佳行動（價值迭代 π*）：成長到「helper」的結果
  - 按鈕矮於 44px：button.px-2.py-1 h=24 "◀"；button.px-2.py-1 h=24 "▶"
- 11 最佳行動（價值迭代 π*）：第一次沒有成長的結果
  - 按鈕矮於 44px：button.px-2.py-1 h=24 "◀"；button.px-2.py-1 h=24 "▶"
- 12 最佳行動（價值迭代 π*）：成長到「regular」的結果
  - 按鈕矮於 44px：button.px-2.py-1 h=24 "◀"；button.px-2.py-1 h=24 "▶"
- 13 最佳行動（價值迭代 π*）：成長到「mentor」的結果
  - 按鈕矮於 44px：button.px-2.py-1 h=24 "◀"；button.px-2.py-1 h=24 "▶"
- 14 最佳行動（價值迭代 π*）：成長到「leader」的結果
  - 按鈕矮於 44px：button.px-2.py-1 h=24 "◀"；button.px-2.py-1 h=24 "▶"
- 17 再玩一次：回到第一階段（同一頁不再問預測題）
  - 按鈕矮於 44px：button.px-2.py-1 h=24 "◀"；button.px-2.py-1 h=24 "▶"
- 18 眼前喜悅最多：第一次做決定的結果（newcomer→observe）
  - 按鈕矮於 44px：button.px-2.py-1 h=24 "◀"；button.px-2.py-1 h=24 "▶"
- 19 眼前喜悅最多：第一次沒有成長的結果
  - 按鈕矮於 44px：button.px-2.py-1 h=24 "◀"；button.px-2.py-1 h=24 "▶"
- 20 眼前喜悅最多：成長到「curious」的結果
  - 按鈕矮於 44px：button.px-2.py-1 h=24 "◀"；button.px-2.py-1 h=24 "▶"
- 21 眼前喜悅最多：成長到「helper」的結果
  - 按鈕矮於 44px：button.px-2.py-1 h=24 "◀"；button.px-2.py-1 h=24 "▶"
- 22 眼前喜悅最多：成長到「regular」的結果
  - 按鈕矮於 44px：button.px-2.py-1 h=24 "◀"；button.px-2.py-1 h=24 "▶"
- 23 眼前喜悅最多：成長到「mentor」的結果
  - 按鈕矮於 44px：button.px-2.py-1 h=24 "◀"；button.px-2.py-1 h=24 "▶"
- 24 眼前喜悅最多：成長到「leader」的結果
  - 按鈕矮於 44px：button.px-2.py-1 h=24 "◀"；button.px-2.py-1 h=24 "▶"
- 載入失敗：
  - /level3/AnaCaptainslogue_-_Noir_Et_Blanc_Vie.mp3 net::ERR_ABORTED
  - /feedback/?level=3&lang=en net::ERR_ABORTED

### es 412

- 01 開場畫面（剛載入，還沒按語言）
  - 沒翻譯候選：英文？「Maya first came to Tzu Chi's food distribution as 」 p.text-lg.leading-relaxed；英文？「⚠️ This is a fictional story inspired by real volu」 p.text-purple-200.text-sm；英文？「You earn coins only when you truly understand, and」 div.jok-coin-intro
- 03 進入遊戲：預測題（價值迭代會建議哪一個行動）（截圖 ../level3/es412-problem-03-predict-q.png）
  - 文字疊在一起："👀"(span) × "🔮 Primero, adivina: en esta etapa, ¿qué"(p.jok-predict-q)；"🤔"(span) × "🔮 Primero, adivina: en esta etapa, ¿qué"(p.jok-predict-q)；"🤝"(span) × "🔮 Primero, adivina: en esta etapa, ¿qué"(p.jok-predict-q)
  - 按鈕矮於 44px：button.px-2.py-1 h=24 "◀"；button.px-2.py-1 h=24 "▶"
- 04 預測題答對後的回饋（含金幣提示）（截圖 ../level3/es412-problem-04-predict-fb.png）
  - 文字疊在一起："🗺️ Tu Viaje"(h3.text-yellow-300.font-bold) × "🔮 Primero, adivina: en esta etapa, ¿qué"(p.jok-predict-q)；"Tu Viaje"(span.lang-text) × "🔮 Primero, adivina: en esta etapa, ¿qué"(p.jok-predict-q)；"👀"(span) × "👀 Solo mirar"(button.jok-predict-opt)；"Novato"(div.stage-label) × "👋 Saludar"(button.jok-predict-opt)
  - 按鈕矮於 44px：button.px-2.py-1 h=24 "◀"；button.px-2.py-1 h=24 "▶"
- 05 遊戲畫面第一階段（新朋友），價值迭代面板在收斂那一輪
  - 按鈕矮於 44px：button.px-2.py-1 h=24 "◀"；button.px-2.py-1 h=24 "▶"
- 06 價值迭代面板第 0 輪（V 全是 0）
  - 按鈕矮於 44px：button.px-2.py-1 h=24 "◀"；button.px-2.py-1 h=24 "▶"
- 07 價值迭代面板第 1 輪
  - 按鈕矮於 44px：button.px-2.py-1 h=24 "◀"；button.px-2.py-1 h=24 "▶"
- 08 最佳行動（價值迭代 π*）：第一次做決定的結果（newcomer→approach）
  - 按鈕矮於 44px：button.px-2.py-1 h=24 "◀"；button.px-2.py-1 h=24 "▶"
- 09 最佳行動（價值迭代 π*）：成長到「curious」的結果
  - 按鈕矮於 44px：button.px-2.py-1 h=24 "◀"；button.px-2.py-1 h=24 "▶"
- 10 最佳行動（價值迭代 π*）：成長到「helper」的結果
  - 按鈕矮於 44px：button.px-2.py-1 h=24 "◀"；button.px-2.py-1 h=24 "▶"
- 11 最佳行動（價值迭代 π*）：第一次沒有成長的結果
  - 按鈕矮於 44px：button.px-2.py-1 h=24 "◀"；button.px-2.py-1 h=24 "▶"
- 12 最佳行動（價值迭代 π*）：成長到「regular」的結果
  - 按鈕矮於 44px：button.px-2.py-1 h=24 "◀"；button.px-2.py-1 h=24 "▶"
- 13 最佳行動（價值迭代 π*）：成長到「mentor」的結果
  - 按鈕矮於 44px：button.px-2.py-1 h=24 "◀"；button.px-2.py-1 h=24 "▶"
- 14 最佳行動（價值迭代 π*）：成長到「leader」的結果
  - 按鈕矮於 44px：button.px-2.py-1 h=24 "◀"；button.px-2.py-1 h=24 "▶"
- 17 再玩一次：回到第一階段（同一頁不再問預測題）
  - 按鈕矮於 44px：button.px-2.py-1 h=24 "◀"；button.px-2.py-1 h=24 "▶"
- 18 眼前喜悅最多：第一次做決定的結果（newcomer→observe）
  - 按鈕矮於 44px：button.px-2.py-1 h=24 "◀"；button.px-2.py-1 h=24 "▶"
- 19 眼前喜悅最多：第一次沒有成長的結果
  - 按鈕矮於 44px：button.px-2.py-1 h=24 "◀"；button.px-2.py-1 h=24 "▶"
- 20 眼前喜悅最多：成長到「curious」的結果
  - 按鈕矮於 44px：button.px-2.py-1 h=24 "◀"；button.px-2.py-1 h=24 "▶"
- 21 眼前喜悅最多：成長到「helper」的結果
  - 按鈕矮於 44px：button.px-2.py-1 h=24 "◀"；button.px-2.py-1 h=24 "▶"
- 22 眼前喜悅最多：成長到「regular」的結果
  - 按鈕矮於 44px：button.px-2.py-1 h=24 "◀"；button.px-2.py-1 h=24 "▶"
- 23 眼前喜悅最多：成長到「mentor」的結果
  - 按鈕矮於 44px：button.px-2.py-1 h=24 "◀"；button.px-2.py-1 h=24 "▶"
- 24 眼前喜悅最多：成長到「leader」的結果
  - 按鈕矮於 44px：button.px-2.py-1 h=24 "◀"；button.px-2.py-1 h=24 "▶"
- 載入失敗：
  - /level3/AnaCaptainslogue_-_Noir_Et_Blanc_Vie.mp3 net::ERR_ABORTED
  - /feedback/?level=3&lang=es net::ERR_ABORTED


## 走查時記下的事

（第三關走查 12/29，driver：/home/user/hb/walk/L3.cjs；六次都跑完，三語畫面序號一致，各 25 個畫面）

走法：亂數固定（同一個種子），所以三種語言走到同樣的結果。
- 最佳行動路線（價值迭代收斂那一輪的 π*：打個招呼、今天幫忙、參加培訓、繼續幫忙、接受培訓）：8 次決定到領袖，第 9 週，喜悅 27。
- 眼前喜悅最多路線（只是看看、只拿食物、偶爾來、繼續幫忙、還沒準備好）：56 次決定到領袖，第 57 週，喜悅 218。從靜心之門按「再玩一次」開始，同一頁不再問預測題。
- 預測題在第一階段一出現就問（價值迭代答案「打個招呼」），答對拿到 1 枚金幣（toast 出現）。

實玩看到的事：
1. 第三關不讀首頁存的語言（jok-lang），每次都以英文開場；要再按一次語言鈕（01 號畫面三種語言都是英文）。
2. 遊戲畫面頂列（返回鈕、標題、音樂、⭐ 分數、三個語言鈕）在 390 和 412 都擠在一列：標題「第三關：MDP」被擠成一字一行，「← 選單」擠成 3 行（寬 18px），「中文」鈕擠成 2 行；英文「Level 3: MDP」也是一字一行。英文、西文 390 頂列的 ES 鈕超出畫面右邊 4px／7px（橫向捲動）。
3. 「你的旅程」六個階段圓圈換行時，連接線掛在行首行尾（390 寬看得到），屬版面。
4. 價值迭代面板的 ◀ ▶ 鈕高 24px（小於 44px）。
5. 返回鈕「← 選單」跳確認框，按取消留在本頁（正常）。
6. 預測題、金幣 toast 的「文字疊在一起」都是彈窗蓋在畫面上（不是錯）。
7. 沒有 console 錯誤。音樂檔 AnaCaptainslogue_-_Noir_Et_Blanc_Vie.mp3 記為 ERR_ABORTED，是瀏覽器中止媒體預載；同一個網址直接抓回 200，不是缺檔。/feedback/ 的 ERR_ABORTED 是走查程式自己抓護照連結時造成的（抓到 HTTP 200）。
8. 靜心之門「第四關：KB-Agent →」實點後到 /level4/index.html；「再玩一次」實點有效。善的演算法護照連結 ../feedback/?level=3&lang=xx 回 200。

只列不改（內容）：
- 靜心之門卡片：靜思語下面接一句「瑪雅的旅程告訴我們…」，再下面才是「— 證嚴上人」，看起來像那句說明也是上人說的。
- 價值迭代面板中文用半形標點：「第 30 輪,共 30 輪(已收斂)」「終點(一次獎勵 90)」「起點:V = 0」「最優策略 π*:每個階段…」。屬演算法說明文字。
