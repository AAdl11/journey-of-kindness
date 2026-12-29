# level4 走查（候選版 64e1afc）

中文和英文寬 390 截圖，每個畫面一張整頁截圖。西文 390 和三種語言 412 只自動量測，量到問題才截圖。

| # | 畫面 | 怎麼走到的 | 中文 | 英文 |
|---|---|---|---|---|
| 01 | 剛載入（還沒按語言） | 開 level4/index.html；首頁已設 jok-lang=zh，沒有按任何鈕；jok_progress 清空（0 枚金幣） | ![](../level4/zh-01-loaded.png) | ![](../level4/en-01-loaded.png) |
| 02 | 4×4 地圖起點（0 枚金幣，6×6 上鎖） | 按右上角語言鈕 | ![](../level4/zh-02-map-start.png) | ![](../level4/en-02-map-start.png) |
| 03 | 按難度列的「6×6 耐力」：上鎖提示 | 0 枚金幣時按難度列「6×6 · 耐力」 | ![](../level4/zh-03-diff6-locked.png) | ![](../level4/en-03-diff6-locked.png) |
| 04 | 證明視窗：問 (1,2) 安全嗎（歸結＋反向／前向鏈結） | 按「歸結證明」鈕，再點格子 (1,2) | ![](../level4/zh-04-proof-modal.png) | ![](../level4/en-04-proof-modal.png) |
| 05 | 走第一步之後 | 關掉證明視窗、關掉證明模式，點相鄰格走第一步（路線由程式依世界位置算好，避開危險，只為走查） | ![](../level4/zh-05-move1.png) | ![](../level4/en-05-move1.png) |
| 06 | 找到家庭（第二階段：護送回 (1,1)） | 繼續點格子走到家庭那一格 | ![](../level4/zh-06-family-found.png) | ![](../level4/en-06-family-found.png) |
| 07 | 救援完成選單（這次拿到第 1 枚金幣，6×6 仍上鎖） | 點格子把家庭護送回 (1,1) | ![](../level4/zh-07-complete-menu-locked.png) | ![](../level4/en-07-complete-menu-locked.png) |
| 08 | 在救援完成選單按「6×6 耐力挑戰」（上鎖）之後 | 選單裡按上鎖的「🧭 6×6 耐力挑戰」 | ![](../level4/zh-08-menu-endurance-locked.png) | ![](../level4/en-08-menu-endurance-locked.png) |
| 09 | 重新載入：4 枚金幣，難度列的 6×6 不再上鎖 | 在 localStorage 的 jok_progress 另外設第二、三、五關的金幣（加上第四關剛拿的共 4 枚），重新載入，按語言鈕 | ![](../level4/zh-09-map-unlocked.png) | ![](../level4/en-09-map-unlocked.png) |
| 10 | 6×6 耐力（從難度列進入） | 按難度列「6×6 · 耐力」 | ![](../level4/zh-10-board6-diff.png) | ![](../level4/en-10-board6-diff.png) |
| 11 | 救援完成選單（4 枚金幣，6×6 已開） | 按「純邏輯」回 4×4，點格子救援一次 | ![](../level4/zh-11-complete-menu-unlocked.png) | ![](../level4/en-11-complete-menu-unlocked.png) |
| 12 | 6×6 耐力（從救援完成選單進入） | 選單裡按「🧭 6×6 耐力挑戰」 | ![](../level4/zh-12-board6-menu.png) | ![](../level4/en-12-board6-menu.png) |
| 13 | 6×6：找到家庭 | 在 6×6 點格子走到家庭 | ![](../level4/zh-13-board6-found.png) | ![](../level4/en-13-board6-found.png) |
| 14 | 6×6 救援完成選單 | 在 6×6 把家庭護送回 (1,1) | ![](../level4/zh-14-complete-menu-6.png) | ![](../level4/en-14-complete-menu-6.png) |
| 15 | 靜心之門：剛進來 | 選單裡按「🙏 進入靜心之門」 | ![](../level4/zh-15-portico-start.png) | ![](../level4/en-15-portico-start.png) |
| 16 | 靜心之門：三次呼吸結束 | 等倒數跑完（約 12 秒） | ![](../level4/zh-16-portico-end.png) | ![](../level4/en-16-portico-end.png) |

## 量到的問題

### zh 390

- 01 剛載入（還沒按語言）
  - 按鈕矮於 44px：button#lang-en.lang-btn h=25 "EN"；button#lang-zh.lang-btn.active h=25 "中"；button#lang-es.lang-btn h=25 "ES"；button h=21 "← 選單"；button#tier-basic.diff-btn.active h=36 "純邏輯"；button#tier-challenge.diff-btn h=36 "不確定"
- 02 4×4 地圖起點（0 枚金幣，6×6 上鎖）
  - 按鈕矮於 44px：button#lang-en.lang-btn h=25 "EN"；button#lang-zh.lang-btn.active h=25 "中"；button#lang-es.lang-btn h=25 "ES"；button h=21 "← 選單"；button#tier-basic.diff-btn.active h=36 "純邏輯"；button#tier-challenge.diff-btn h=36 "不確定"
- 03 按難度列的「6×6 耐力」：上鎖提示
  - 按鈕矮於 44px：button#lang-en.lang-btn h=25 "EN"；button#lang-zh.lang-btn.active h=25 "中"；button#lang-es.lang-btn h=25 "ES"；button h=21 "← 選單"；button#tier-basic.diff-btn.active h=36 "純邏輯"；button#tier-challenge.diff-btn h=36 "不確定"
- 04 證明視窗：問 (1,2) 安全嗎（歸結＋反向／前向鏈結）
  - 文字疊在一起："🏕️ 第四關：知識庫代理人"(div) × "安全 ⇔ ¬P ∧ ¬W ∧ ¬L（P 危險、W 謠言源、L 語言障礙；課本的 "(div)；"第四關：知識庫代理人"(span) × "安全 ⇔ ¬P ∧ ¬W ∧ ¬L（P 危險、W 謠言源、L 語言障礙；課本的 "(div)；"安全地探索 RV Park，尋找需要幫助的家庭"(div) × "安全 ⇔ ¬P ∧ ¬W ∧ ¬L（P 危險、W 謠言源、L 語言障礙；課本的 "(div)；"步數"(span) × "知識庫子句數：8"(div)
  - 按鈕矮於 44px：button#lang-en.lang-btn h=25 "EN"；button#lang-zh.lang-btn.active h=25 "中"；button#lang-es.lang-btn h=25 "ES"；button h=21 "← 選單"；button#tier-basic.diff-btn.active h=36 "純邏輯"；button#tier-challenge.diff-btn h=36 "不確定"
- 05 走第一步之後
  - 文字疊在一起："BC_Proved(2,2)"(div) × "🔍 反向鏈結"(div.info-title)；"BC_Proved(2,2)"(div) × "反向鏈結"(span)
  - 按鈕矮於 44px：button#lang-en.lang-btn h=25 "EN"；button#lang-zh.lang-btn.active h=25 "中"；button#lang-es.lang-btn h=25 "ES"；button h=21 "← 選單"；button#tier-basic.diff-btn.active h=36 "純邏輯"；button#tier-challenge.diff-btn h=36 "不確定"
- 06 找到家庭（第二階段：護送回 (1,1)）
  - 文字疊在一起："BC_Proved(2,4)"(div) × "🔍 反向鏈結"(div.info-title)；"BC_Proved(2,4)"(div) × "反向鏈結"(span)
  - 按鈕矮於 44px：button#lang-en.lang-btn h=25 "EN"；button#lang-zh.lang-btn.active h=25 "中"；button#lang-es.lang-btn h=25 "ES"；button h=21 "← 選單"；button#tier-basic.diff-btn.active h=36 "純邏輯"；button#tier-challenge.diff-btn h=36 "不確定"
- 07 救援完成選單（這次拿到第 1 枚金幣，6×6 仍上鎖）
  - 文字疊在一起："安全地探索 RV Park，尋找需要幫助的家庭"(div) × "🎉 救援完成——接下來做什麼？"(h2#completion-title)；"步數"(span) × "🎉 救援完成——接下來做什麼？"(h2#completion-title)；"6"(div#steps-display.stat-value) × "🎉 救援完成——接下來做什麼？"(h2#completion-title)；"家庭"(span) × "🎉 救援完成——接下來做什麼？"(h2#completion-title)
  - 按鈕矮於 44px：button#lang-en.lang-btn h=25 "EN"；button#lang-zh.lang-btn.active h=25 "中"；button#lang-es.lang-btn h=25 "ES"；button h=21 "← 選單"；button#tier-basic.diff-btn.active h=36 "純邏輯"；button#tier-challenge.diff-btn h=36 "不確定"
- 08 在救援完成選單按「6×6 耐力挑戰」（上鎖）之後
  - 文字疊在一起："BC_Proved(2,4)"(div) × "🔍 反向鏈結"(div.info-title)；"BC_Proved(2,4)"(div) × "反向鏈結"(span)；"開 ⚖️ 消解法再點一格，可以把兩種鏈結和消解法放在一起比。"(div) × "NotDangerx,y ∧ NotRumorx,y ∧ NotBarrierx"(div.formula-box.mono)；"開 ⚖️ 消解法再點一格，可以把兩種鏈結和消解法放在一起比。"(div) × "x,y"(sub)
  - 按鈕矮於 44px：button#lang-en.lang-btn h=25 "EN"；button#lang-zh.lang-btn.active h=25 "中"；button#lang-es.lang-btn h=25 "ES"；button h=21 "← 選單"；button#tier-basic.diff-btn.active h=36 "純邏輯"；button#tier-challenge.diff-btn h=36 "不確定"
- 09 重新載入：4 枚金幣，難度列的 6×6 不再上鎖
  - 按鈕矮於 44px：button#lang-en.lang-btn h=25 "EN"；button#lang-zh.lang-btn.active h=25 "中"；button#lang-es.lang-btn h=25 "ES"；button h=21 "← 選單"；button#tier-basic.diff-btn.active h=36 "純邏輯"；button#tier-challenge.diff-btn h=36 "不確定"
- 10 6×6 耐力（從難度列進入）
  - 按鈕矮於 44px：button#lang-en.lang-btn h=25 "EN"；button#lang-zh.lang-btn.active h=25 "中"；button#lang-es.lang-btn h=25 "ES"；button h=21 "← 選單"；button#tier-basic.diff-btn h=36 "純邏輯"；button#tier-challenge.diff-btn h=36 "不確定"
- 11 救援完成選單（4 枚金幣，6×6 已開）
  - 文字疊在一起："安全地探索 RV Park，尋找需要幫助的家庭"(div) × "🎉 救援完成——接下來做什麼？"(h2#completion-title)；"步數"(span) × "🎉 救援完成——接下來做什麼？"(h2#completion-title)；"家庭"(span) × "🎉 救援完成——接下來做什麼？"(h2#completion-title)；"1/1 ✅"(div#families-display.stat-value) × "🎉 救援完成——接下來做什麼？"(h2#completion-title)
  - 按鈕矮於 44px：button#lang-en.lang-btn h=25 "EN"；button#lang-zh.lang-btn.active h=25 "中"；button#lang-es.lang-btn h=25 "ES"；button h=21 "← 選單"；button#tier-basic.diff-btn.active h=36 "純邏輯"；button#tier-challenge.diff-btn h=36 "不確定"
- 12 6×6 耐力（從救援完成選單進入）
  - 文字疊在一起："Safe(1,2)"(div) × "🔍 反向鏈結"(div.info-title)；"Safe(1,2)"(div) × "反向鏈結"(span)
  - 按鈕矮於 44px：button#lang-en.lang-btn h=25 "EN"；button#lang-zh.lang-btn.active h=25 "中"；button#lang-es.lang-btn h=25 "ES"；button h=21 "← 選單"；button#tier-basic.diff-btn h=36 "純邏輯"；button#tier-challenge.diff-btn h=36 "不確定"
- 13 6×6：找到家庭
  - 文字疊在一起："Murmur(4,4)"(div) × "🔍 反向鏈結"(div.info-title)；"Murmur(4,4)"(div) × "反向鏈結"(span)；"↳ NoMurmur(5,5)? ✗ 不是已知事實，也沒有規則推得出"(div) × "NotDangerx,y ∧ NotRumorx,y ∧ NotBarrierx"(div.formula-box.mono)；"↳ NoMurmur(5,5)? ✗ 不是已知事實，也沒有規則推得出"(div) × "x,y"(sub)
  - 按鈕矮於 44px：button#lang-en.lang-btn h=25 "EN"；button#lang-zh.lang-btn.active h=25 "中"；button#lang-es.lang-btn h=25 "ES"；button h=21 "← 選單"；button#tier-basic.diff-btn h=36 "純邏輯"；button#tier-challenge.diff-btn h=36 "不確定"
- 14 6×6 救援完成選單
  - 文字疊在一起："安全地探索 RV Park，尋找需要幫助的家庭"(div) × "🎉 救援完成——接下來做什麼？"(h2#completion-title)；"步數"(span) × "🎉 救援完成——接下來做什麼？"(h2#completion-title)；"家庭"(span) × "🎉 救援完成——接下來做什麼？"(h2#completion-title)；"1/1 ✅"(div#families-display.stat-value) × "🎉 救援完成——接下來做什麼？"(h2#completion-title)
  - 按鈕矮於 44px：button#lang-en.lang-btn h=25 "EN"；button#lang-zh.lang-btn.active h=25 "中"；button#lang-es.lang-btn h=25 "ES"；button h=21 "← 選單"；button#tier-basic.diff-btn h=36 "純邏輯"；button#tier-challenge.diff-btn h=36 "不確定"
- 15 靜心之門：剛進來
  - 文字疊在一起："EN"(button#lang-en.lang-btn) × "靜心之門"(h2.text-3xl.font-bold)；"中"(button#lang-zh.lang-btn.active) × "靜心之門"(h2.text-3xl.font-bold)；"ES"(button#lang-es.lang-btn) × "靜心之門"(h2.text-3xl.font-bold)
  - 按鈕矮於 44px：button#lang-en.lang-btn h=25 "EN"；button#lang-zh.lang-btn.active h=25 "中"；button#lang-es.lang-btn h=25 "ES"；button.btn.btn-secondary h=43 "🏠 主頁"；button.btn.btn-secondary h=43 "⬅️ 上一關"；button.btn.btn-secondary h=43 "← 返回第四關"
  - 沒翻譯候選：英文「There is no one on earth I cannot love, trust, and」 p.text-sm.text-white/90
- 16 靜心之門：三次呼吸結束
  - 文字疊在一起："EN"(button#lang-en.lang-btn) × "靜心之門"(h2.text-3xl.font-bold)；"中"(button#lang-zh.lang-btn.active) × "靜心之門"(h2.text-3xl.font-bold)；"ES"(button#lang-es.lang-btn) × "靜心之門"(h2.text-3xl.font-bold)
  - 按鈕矮於 44px：button#lang-en.lang-btn h=25 "EN"；button#lang-zh.lang-btn.active h=25 "中"；button#lang-es.lang-btn h=25 "ES"；button.btn.btn-secondary h=43 "🏠 主頁"；button.btn.btn-secondary h=43 "⬅️ 上一關"；button.btn.btn-secondary h=43 "← 返回第四關"
  - 沒翻譯候選：英文「There is no one on earth I cannot love, trust, and」 p.text-sm.text-white/90
- 載入失敗：
  - /assets/audio/exploration_music.mp3 net::ERR_ABORTED
  - /assets/audio/meditation.mp3 net::ERR_ABORTED
  - /feedback/?level=4&lang=zh net::ERR_ABORTED

### en 390

- 01 剛載入（還沒按語言）
  - 按鈕矮於 44px：button#lang-en.lang-btn h=25 "EN"；button#lang-zh.lang-btn.active h=25 "中"；button#lang-es.lang-btn h=25 "ES"；button h=21 "← 選單"；button#tier-basic.diff-btn.active h=36 "純邏輯"；button#tier-challenge.diff-btn h=36 "不確定"
  - 沒翻譯候選：中文「選單」 span；中文「第四關：知識庫代理人」 span；中文「安全地探索 RV Park，尋找需要幫助的家庭」 div；中文「① 找到家庭」 span；中文「② 護送回起點 (1,1)」 span；中文「步數」 span
- 02 4×4 地圖起點（0 枚金幣，6×6 上鎖）
  - 按鈕矮於 44px：button#lang-en.lang-btn.active h=25 "EN"；button#lang-zh.lang-btn h=25 "中"；button#lang-es.lang-btn h=25 "ES"；button h=21 "← Menu"；button#tier-basic.diff-btn.active h=36 "Pure Logic"；button#tier-challenge.diff-btn h=36 "Uncertainty"
- 03 按難度列的「6×6 耐力」：上鎖提示
  - 按鈕矮於 44px：button#lang-en.lang-btn.active h=25 "EN"；button#lang-zh.lang-btn h=25 "中"；button#lang-es.lang-btn h=25 "ES"；button h=21 "← Menu"；button#tier-basic.diff-btn.active h=36 "Pure Logic"；button#tier-challenge.diff-btn h=36 "Uncertainty"
- 04 證明視窗：問 (1,2) 安全嗎（歸結＋反向／前向鏈結）
  - 文字疊在一起："🏕️ Level 4: KB-Agent"(div) × "Safe ⇔ ¬P ∧ ¬W ∧ ¬L (P = danger, W = rum"(div)；"Level 4: KB-Agent"(span) × "Safe ⇔ ¬P ∧ ¬W ∧ ¬L (P = danger, W = rum"(div)；"Navigate safely to find displaced famili"(div) × "Safe ⇔ ¬P ∧ ¬W ∧ ¬L (P = danger, W = rum"(div)；"🔍 ① Find the family"(span#m-stage1) × "Resolution · AIMA §7.5"(div#res-title)
  - 按鈕矮於 44px：button#lang-en.lang-btn.active h=25 "EN"；button#lang-zh.lang-btn h=25 "中"；button#lang-es.lang-btn h=25 "ES"；button h=21 "← Menu"；button#tier-basic.diff-btn.active h=36 "Pure Logic"；button#tier-challenge.diff-btn h=36 "Uncertainty"
- 05 走第一步之後
  - 文字疊在一起："BC_Proved(2,2)"(div) × "🔍 Backward Chaining"(div.info-title)；"BC_Proved(2,2)"(div) × "Backward Chaining"(span)
  - 按鈕矮於 44px：button#lang-en.lang-btn.active h=25 "EN"；button#lang-zh.lang-btn h=25 "中"；button#lang-es.lang-btn h=25 "ES"；button h=21 "← Menu"；button#tier-basic.diff-btn.active h=36 "Pure Logic"；button#tier-challenge.diff-btn h=36 "Uncertainty"
- 06 找到家庭（第二階段：護送回 (1,1)）
  - 文字疊在一起："BC_Proved(2,4)"(div) × "🔍 Backward Chaining"(div.info-title)；"BC_Proved(2,4)"(div) × "Backward Chaining"(span)；"Turn on ⚖️ Resolution and tap a cell to "(div) × "NotDangerx,y ∧ NotRumorx,y ∧ NotBarrierx"(div.formula-box.mono)；"Turn on ⚖️ Resolution and tap a cell to "(div) × "x,y"(sub)
  - 按鈕矮於 44px：button#lang-en.lang-btn.active h=25 "EN"；button#lang-zh.lang-btn h=25 "中"；button#lang-es.lang-btn h=25 "ES"；button h=21 "← Menu"；button#tier-basic.diff-btn.active h=36 "Pure Logic"；button#tier-challenge.diff-btn h=36 "Uncertainty"
- 07 救援完成選單（這次拿到第 1 枚金幣，6×6 仍上鎖）
  - 文字疊在一起："🏕️ Level 4: KB-Agent"(div) × "🎉 Rescue complete — what next?"(h2#completion-title)；"Level 4: KB-Agent"(span) × "🎉 Rescue complete — what next?"(h2#completion-title)；"Navigate safely to find displaced famili"(div) × "🎉 Rescue complete — what next?"(h2#completion-title)；"🔇"(button#music-btn.music-btn) × "🎉 Rescue complete — what next?"(h2#completion-title)
  - 按鈕矮於 44px：button#lang-en.lang-btn.active h=25 "EN"；button#lang-zh.lang-btn h=25 "中"；button#lang-es.lang-btn h=25 "ES"；button h=21 "← Menu"；button#tier-basic.diff-btn.active h=36 "Pure Logic"；button#tier-challenge.diff-btn h=36 "Uncertainty"
- 08 在救援完成選單按「6×6 耐力挑戰」（上鎖）之後
  - 文字疊在一起："BC_Proved(2,4)"(div) × "🔍 Backward Chaining"(div.info-title)；"BC_Proved(2,4)"(div) × "Backward Chaining"(span)；"Turn on ⚖️ Resolution and tap a cell to "(div) × "NotDangerx,y ∧ NotRumorx,y ∧ NotBarrierx"(div.formula-box.mono)；"Turn on ⚖️ Resolution and tap a cell to "(div) × "x,y"(sub)
  - 按鈕矮於 44px：button#lang-en.lang-btn.active h=25 "EN"；button#lang-zh.lang-btn h=25 "中"；button#lang-es.lang-btn h=25 "ES"；button h=21 "← Menu"；button#tier-basic.diff-btn.active h=36 "Pure Logic"；button#tier-challenge.diff-btn h=36 "Uncertainty"
- 09 重新載入：4 枚金幣，難度列的 6×6 不再上鎖
  - 按鈕矮於 44px：button#lang-en.lang-btn.active h=25 "EN"；button#lang-zh.lang-btn h=25 "中"；button#lang-es.lang-btn h=25 "ES"；button h=21 "← Menu"；button#tier-basic.diff-btn.active h=36 "Pure Logic"；button#tier-challenge.diff-btn h=36 "Uncertainty"
- 10 6×6 耐力（從難度列進入）
  - 按鈕矮於 44px：button#lang-en.lang-btn.active h=25 "EN"；button#lang-zh.lang-btn h=25 "中"；button#lang-es.lang-btn h=25 "ES"；button h=21 "← Menu"；button#tier-basic.diff-btn h=36 "Pure Logic"；button#tier-challenge.diff-btn h=36 "Uncertainty"
- 11 救援完成選單（4 枚金幣，6×6 已開）
  - 文字疊在一起："🏕️ Level 4: KB-Agent"(div) × "🎉 Rescue complete — what next?"(h2#completion-title)；"Level 4: KB-Agent"(span) × "🎉 Rescue complete — what next?"(h2#completion-title)；"Navigate safely to find displaced famili"(div) × "🎉 Rescue complete — what next?"(h2#completion-title)；"🔇"(button#music-btn.music-btn) × "🎉 Rescue complete — what next?"(h2#completion-title)
  - 按鈕矮於 44px：button#lang-en.lang-btn.active h=25 "EN"；button#lang-zh.lang-btn h=25 "中"；button#lang-es.lang-btn h=25 "ES"；button h=21 "← Menu"；button#tier-basic.diff-btn.active h=36 "Pure Logic"；button#tier-challenge.diff-btn h=36 "Uncertainty"
- 12 6×6 耐力（從救援完成選單進入）
  - 文字疊在一起："Safe(1,2)"(div) × "🔍 Backward Chaining"(div.info-title)；"Safe(1,2)"(div) × "Backward Chaining"(span)
  - 按鈕矮於 44px：button#lang-en.lang-btn.active h=25 "EN"；button#lang-zh.lang-btn h=25 "中"；button#lang-es.lang-btn h=25 "ES"；button h=21 "← Menu"；button#tier-basic.diff-btn h=36 "Pure Logic"；button#tier-challenge.diff-btn h=36 "Uncertainty"
- 13 6×6：找到家庭
  - 文字疊在一起："Murmur(4,4)"(div) × "🔍 Backward Chaining"(div.info-title)；"Murmur(4,4)"(div) × "Backward Chaining"(span)；"↳ NoMurmur(5,5)? ✗ not a known fact, and"(div) × "NotDangerx,y ∧ NotRumorx,y ∧ NotBarrierx"(div.formula-box.mono)；"↳ NoMurmur(5,5)? ✗ not a known fact, and"(div) × "x,y"(sub)
  - 按鈕矮於 44px：button#lang-en.lang-btn.active h=25 "EN"；button#lang-zh.lang-btn h=25 "中"；button#lang-es.lang-btn h=25 "ES"；button h=21 "← Menu"；button#tier-basic.diff-btn h=36 "Pure Logic"；button#tier-challenge.diff-btn h=36 "Uncertainty"
- 14 6×6 救援完成選單
  - 文字疊在一起："🏕️ Level 4: KB-Agent"(div) × "🎉 Rescue complete — what next?"(h2#completion-title)；"Level 4: KB-Agent"(span) × "🎉 Rescue complete — what next?"(h2#completion-title)；"Navigate safely to find displaced famili"(div) × "🎉 Rescue complete — what next?"(h2#completion-title)；"🔇"(button#music-btn.music-btn) × "🎉 Rescue complete — what next?"(h2#completion-title)
  - 按鈕矮於 44px：button#lang-en.lang-btn.active h=25 "EN"；button#lang-zh.lang-btn h=25 "中"；button#lang-es.lang-btn h=25 "ES"；button h=21 "← Menu"；button#tier-basic.diff-btn h=36 "Pure Logic"；button#tier-challenge.diff-btn h=36 "Uncertainty"
- 15 靜心之門：剛進來
  - 文字疊在一起："EN"(button#lang-en.lang-btn.active) × "Ataraxy Portico"(h2.text-3xl.font-bold)；"中"(button#lang-zh.lang-btn) × "Ataraxy Portico"(h2.text-3xl.font-bold)；"ES"(button#lang-es.lang-btn) × "Ataraxy Portico"(h2.text-3xl.font-bold)
  - 按鈕矮於 44px：button#lang-en.lang-btn.active h=25 "EN"；button#lang-zh.lang-btn h=25 "中"；button#lang-es.lang-btn h=25 "ES"；button.btn.btn-secondary h=43 "🏠 Home"；button.btn.btn-secondary h=43 "⬅️ Prev Level"；button.btn.btn-secondary h=43 "← Back to Level 4"
- 16 靜心之門：三次呼吸結束
  - 文字疊在一起："EN"(button#lang-en.lang-btn.active) × "Ataraxy Portico"(h2.text-3xl.font-bold)；"中"(button#lang-zh.lang-btn) × "Ataraxy Portico"(h2.text-3xl.font-bold)；"ES"(button#lang-es.lang-btn) × "Ataraxy Portico"(h2.text-3xl.font-bold)
  - 按鈕矮於 44px：button#lang-en.lang-btn.active h=25 "EN"；button#lang-zh.lang-btn h=25 "中"；button#lang-es.lang-btn h=25 "ES"；button.btn.btn-secondary h=43 "🏠 Home"；button.btn.btn-secondary h=43 "⬅️ Prev Level"；button.btn.btn-secondary h=43 "← Back to Level 4"
- 載入失敗：
  - /assets/audio/exploration_music.mp3 net::ERR_ABORTED
  - /assets/audio/meditation.mp3 net::ERR_ABORTED
  - /feedback/?level=4&lang=en net::ERR_ABORTED

### es 390

- 01 剛載入（還沒按語言）
  - 按鈕矮於 44px：button#lang-en.lang-btn h=25 "EN"；button#lang-zh.lang-btn.active h=25 "中"；button#lang-es.lang-btn h=25 "ES"；button h=21 "← 選單"；button#tier-basic.diff-btn.active h=36 "純邏輯"；button#tier-challenge.diff-btn h=36 "不確定"
  - 沒翻譯候選：中文「選單」 span；中文「第四關：知識庫代理人」 span；中文「安全地探索 RV Park，尋找需要幫助的家庭」 div；中文「① 找到家庭」 span；中文「② 護送回起點 (1,1)」 span；中文「步數」 span
- 02 4×4 地圖起點（0 枚金幣，6×6 上鎖）
  - 按鈕矮於 44px：button#lang-en.lang-btn h=25 "EN"；button#lang-zh.lang-btn h=25 "中"；button#lang-es.lang-btn.active h=25 "ES"；button h=21 "← Menú"；button#tier-basic.diff-btn.active h=36 "Lógica pura"；button#tier-challenge.diff-btn h=36 "Incertidumbre"
- 03 按難度列的「6×6 耐力」：上鎖提示
  - 按鈕矮於 44px：button#lang-en.lang-btn h=25 "EN"；button#lang-zh.lang-btn h=25 "中"；button#lang-es.lang-btn.active h=25 "ES"；button h=21 "← Menú"；button#tier-basic.diff-btn.active h=36 "Lógica pura"；button#tier-challenge.diff-btn h=36 "Incertidumbre"
- 04 證明視窗：問 (1,2) 安全嗎（歸結＋反向／前向鏈結）（截圖 ../level4/es390-problem-04-proof-modal.png）
  - 文字疊在一起："🏕️ Nivel 4: Agente con base de conocimi"(div) × "Segura ⇔ ¬P ∧ ¬W ∧ ¬L (P = peligro, W = "(div)；"🏕️ Nivel 4: Agente con base de conocimi"(div) × "cláusulas en la KB：8"(div)；"Nivel 4: Agente con base de conocimiento"(span) × "Segura ⇔ ¬P ∧ ¬W ∧ ¬L (P = peligro, W = "(div)；"Nivel 4: Agente con base de conocimiento"(span) × "cláusulas en la KB：8"(div)
  - 按鈕矮於 44px：button#lang-en.lang-btn h=25 "EN"；button#lang-zh.lang-btn h=25 "中"；button#lang-es.lang-btn.active h=25 "ES"；button h=21 "← Menú"；button#tier-basic.diff-btn.active h=36 "Lógica pura"；button#tier-challenge.diff-btn h=36 "Incertidumbre"
- 05 走第一步之後（截圖 ../level4/es390-problem-05-move1.png）
  - 文字疊在一起："BC_Proved(2,2)"(div) × "🔍 Encadenamiento hacia atrás"(div.info-title)；"BC_Proved(2,2)"(div) × "Encadenamiento hacia atrás"(span)；"Activa ⚖️ Resolución y toca una casilla "(div) × "NotDangerx,y ∧ NotRumorx,y ∧ NotBarrierx"(div.formula-box.mono)；"Activa ⚖️ Resolución y toca una casilla "(div) × "x,y"(sub)
  - 按鈕矮於 44px：button#lang-en.lang-btn h=25 "EN"；button#lang-zh.lang-btn h=25 "中"；button#lang-es.lang-btn.active h=25 "ES"；button h=21 "← Menú"；button#tier-basic.diff-btn.active h=36 "Lógica pura"；button#tier-challenge.diff-btn h=36 "Incertidumbre"
- 06 找到家庭（第二階段：護送回 (1,1)）（截圖 ../level4/es390-problem-06-family-found.png）
  - 文字疊在一起："BC_Proved(2,4)"(div) × "🔍 Encadenamiento hacia atrás"(div.info-title)；"BC_Proved(2,4)"(div) × "Encadenamiento hacia atrás"(span)；"Activa ⚖️ Resolución y toca una casilla "(div) × "NotDangerx,y ∧ NotRumorx,y ∧ NotBarrierx"(div.formula-box.mono)；"Activa ⚖️ Resolución y toca una casilla "(div) × "x,y"(sub)
  - 按鈕矮於 44px：button#lang-en.lang-btn h=25 "EN"；button#lang-zh.lang-btn h=25 "中"；button#lang-es.lang-btn.active h=25 "ES"；button h=21 "← Menú"；button#tier-basic.diff-btn.active h=36 "Lógica pura"；button#tier-challenge.diff-btn h=36 "Incertidumbre"
- 07 救援完成選單（這次拿到第 1 枚金幣，6×6 仍上鎖）（截圖 ../level4/es390-problem-07-complete-menu-locked.png）
  - 文字疊在一起："🏕️ Nivel 4: Agente con base de conocimi"(div) × "🎉 Rescate completo — ¿qué sigue?"(h2#completion-title)；"🏕️ Nivel 4: Agente con base de conocimi"(div) × "Tú decides cuándo entrar al Portal de la"(p)；"Nivel 4: Agente con base de conocimiento"(span) × "🎉 Rescate completo — ¿qué sigue?"(h2#completion-title)；"Nivel 4: Agente con base de conocimiento"(span) × "Tú decides cuándo entrar al Portal de la"(p)
  - 按鈕矮於 44px：button#lang-en.lang-btn h=25 "EN"；button#lang-zh.lang-btn h=25 "中"；button#lang-es.lang-btn.active h=25 "ES"；button h=21 "← Menú"；button#tier-basic.diff-btn.active h=36 "Lógica pura"；button#tier-challenge.diff-btn h=36 "Incertidumbre"
- 08 在救援完成選單按「6×6 耐力挑戰」（上鎖）之後（截圖 ../level4/es390-problem-08-menu-endurance-locked.png）
  - 文字疊在一起："BC_Proved(2,4)"(div) × "🔍 Encadenamiento hacia atrás"(div.info-title)；"BC_Proved(2,4)"(div) × "Encadenamiento hacia atrás"(span)；"✗"(span) × "no es un hecho conocido y ninguna regla "(span)；"✗"(span) × "no es un hecho conocido y ninguna regla "(span)
  - 按鈕矮於 44px：button#lang-en.lang-btn h=25 "EN"；button#lang-zh.lang-btn h=25 "中"；button#lang-es.lang-btn.active h=25 "ES"；button h=21 "← Menú"；button#tier-basic.diff-btn.active h=36 "Lógica pura"；button#tier-challenge.diff-btn h=36 "Incertidumbre"
- 09 重新載入：4 枚金幣，難度列的 6×6 不再上鎖
  - 按鈕矮於 44px：button#lang-en.lang-btn h=25 "EN"；button#lang-zh.lang-btn h=25 "中"；button#lang-es.lang-btn.active h=25 "ES"；button h=21 "← Menú"；button#tier-basic.diff-btn.active h=36 "Lógica pura"；button#tier-challenge.diff-btn h=36 "Incertidumbre"
- 10 6×6 耐力（從難度列進入）
  - 按鈕矮於 44px：button#lang-en.lang-btn h=25 "EN"；button#lang-zh.lang-btn h=25 "中"；button#lang-es.lang-btn.active h=25 "ES"；button h=21 "← Menú"；button#tier-basic.diff-btn h=36 "Lógica pura"；button#tier-challenge.diff-btn h=36 "Incertidumbre"
- 11 救援完成選單（4 枚金幣，6×6 已開）（截圖 ../level4/es390-problem-11-complete-menu-unlocked.png）
  - 文字疊在一起："🏕️ Nivel 4: Agente con base de conocimi"(div) × "🎉 Rescate completo — ¿qué sigue?"(h2#completion-title)；"🏕️ Nivel 4: Agente con base de conocimi"(div) × "Tú decides cuándo entrar al Portal de la"(p)；"Nivel 4: Agente con base de conocimiento"(span) × "🎉 Rescate completo — ¿qué sigue?"(h2#completion-title)；"Nivel 4: Agente con base de conocimiento"(span) × "Tú decides cuándo entrar al Portal de la"(p)
  - 按鈕矮於 44px：button#lang-en.lang-btn h=25 "EN"；button#lang-zh.lang-btn h=25 "中"；button#lang-es.lang-btn.active h=25 "ES"；button h=21 "← Menú"；button#tier-basic.diff-btn.active h=36 "Lógica pura"；button#tier-challenge.diff-btn h=36 "Incertidumbre"
- 12 6×6 耐力（從救援完成選單進入）（截圖 ../level4/es390-problem-12-board6-menu.png）
  - 文字疊在一起："Safe(1,2)"(div) × "🔍 Encadenamiento hacia atrás"(div.info-title)；"Safe(1,2)"(div) × "Encadenamiento hacia atrás"(span)
  - 按鈕矮於 44px：button#lang-en.lang-btn h=25 "EN"；button#lang-zh.lang-btn h=25 "中"；button#lang-es.lang-btn.active h=25 "ES"；button h=21 "← Menú"；button#tier-basic.diff-btn h=36 "Lógica pura"；button#tier-challenge.diff-btn h=36 "Incertidumbre"
- 13 6×6：找到家庭（截圖 ../level4/es390-problem-13-board6-found.png）
  - 文字疊在一起："Murmur(4,4)"(div) × "🔍 Encadenamiento hacia atrás"(div.info-title)；"Murmur(4,4)"(div) × "Encadenamiento hacia atrás"(span)；"✗"(span) × "no es un hecho conocido y ninguna regla "(span)；"↳ NoMurmur(6,4)? ✗ no es un hecho conoci"(div) × "NotDangerx,y ∧ NotRumorx,y ∧ NotBarrierx"(div.formula-box.mono)
  - 按鈕矮於 44px：button#lang-en.lang-btn h=25 "EN"；button#lang-zh.lang-btn h=25 "中"；button#lang-es.lang-btn.active h=25 "ES"；button h=21 "← Menú"；button#tier-basic.diff-btn h=36 "Lógica pura"；button#tier-challenge.diff-btn h=36 "Incertidumbre"
- 14 6×6 救援完成選單（截圖 ../level4/es390-problem-14-complete-menu-6.png）
  - 文字疊在一起："🏕️ Nivel 4: Agente con base de conocimi"(div) × "🎉 Rescate completo — ¿qué sigue?"(h2#completion-title)；"🏕️ Nivel 4: Agente con base de conocimi"(div) × "Tú decides cuándo entrar al Portal de la"(p)；"Nivel 4: Agente con base de conocimiento"(span) × "🎉 Rescate completo — ¿qué sigue?"(h2#completion-title)；"Nivel 4: Agente con base de conocimiento"(span) × "Tú decides cuándo entrar al Portal de la"(p)
  - 按鈕矮於 44px：button#lang-en.lang-btn h=25 "EN"；button#lang-zh.lang-btn h=25 "中"；button#lang-es.lang-btn.active h=25 "ES"；button h=21 "← Menú"；button#tier-basic.diff-btn h=36 "Lógica pura"；button#tier-challenge.diff-btn h=36 "Incertidumbre"
- 15 靜心之門：剛進來（截圖 ../level4/es390-problem-15-portico-start.png）
  - 文字疊在一起："EN"(button#lang-en.lang-btn) × "Portal de la Serenidad"(h2.text-3xl.font-bold)；"中"(button#lang-zh.lang-btn) × "Portal de la Serenidad"(h2.text-3xl.font-bold)；"ES"(button#lang-es.lang-btn.active) × "Portal de la Serenidad"(h2.text-3xl.font-bold)
  - 按鈕矮於 44px：button#lang-en.lang-btn h=25 "EN"；button#lang-zh.lang-btn h=25 "中"；button#lang-es.lang-btn.active h=25 "ES"；button.btn.btn-secondary h=43 "🏠 Inicio"；button.btn.btn-secondary h=43 "⬅️ Nivel anterior"；button.btn.btn-secondary h=43 "← Volver al Nivel 4"
  - 沒翻譯候選：英文？「「There is no one on earth I cannot love, trust, an」 p.text-lg.font-bold
- 16 靜心之門：三次呼吸結束（截圖 ../level4/es390-problem-16-portico-end.png）
  - 文字疊在一起："EN"(button#lang-en.lang-btn) × "Portal de la Serenidad"(h2.text-3xl.font-bold)；"中"(button#lang-zh.lang-btn) × "Portal de la Serenidad"(h2.text-3xl.font-bold)；"ES"(button#lang-es.lang-btn.active) × "Portal de la Serenidad"(h2.text-3xl.font-bold)
  - 按鈕矮於 44px：button#lang-en.lang-btn h=25 "EN"；button#lang-zh.lang-btn h=25 "中"；button#lang-es.lang-btn.active h=25 "ES"；button.btn.btn-secondary h=43 "🏠 Inicio"；button.btn.btn-secondary h=43 "⬅️ Nivel anterior"；button.btn.btn-secondary h=43 "← Volver al Nivel 4"
  - 沒翻譯候選：英文？「「There is no one on earth I cannot love, trust, an」 p.text-lg.font-bold
- 載入失敗：
  - /assets/audio/exploration_music.mp3 net::ERR_ABORTED
  - /assets/audio/meditation.mp3 net::ERR_ABORTED
  - /feedback/?level=4&lang=es net::ERR_ABORTED

### zh 412

- 01 剛載入（還沒按語言）
  - 按鈕矮於 44px：button#lang-en.lang-btn h=25 "EN"；button#lang-zh.lang-btn.active h=25 "中"；button#lang-es.lang-btn h=25 "ES"；button h=21 "← 選單"；button#tier-basic.diff-btn.active h=36 "純邏輯"；button#tier-challenge.diff-btn h=36 "不確定"
- 02 4×4 地圖起點（0 枚金幣，6×6 上鎖）
  - 按鈕矮於 44px：button#lang-en.lang-btn h=25 "EN"；button#lang-zh.lang-btn.active h=25 "中"；button#lang-es.lang-btn h=25 "ES"；button h=21 "← 選單"；button#tier-basic.diff-btn.active h=36 "純邏輯"；button#tier-challenge.diff-btn h=36 "不確定"
- 03 按難度列的「6×6 耐力」：上鎖提示
  - 按鈕矮於 44px：button#lang-en.lang-btn h=25 "EN"；button#lang-zh.lang-btn.active h=25 "中"；button#lang-es.lang-btn h=25 "ES"；button h=21 "← 選單"；button#tier-basic.diff-btn.active h=36 "純邏輯"；button#tier-challenge.diff-btn h=36 "不確定"
- 04 證明視窗：問 (1,2) 安全嗎（歸結＋反向／前向鏈結）（截圖 ../level4/zh412-problem-04-proof-modal.png）
  - 文字疊在一起："🏕️ 第四關：知識庫代理人"(div) × "安全 ⇔ ¬P ∧ ¬W ∧ ¬L（P 危險、W 謠言源、L 語言障礙；課本的 "(div)；"第四關：知識庫代理人"(span) × "安全 ⇔ ¬P ∧ ¬W ∧ ¬L（P 危險、W 謠言源、L 語言障礙；課本的 "(div)；"安全地探索 RV Park，尋找需要幫助的家庭"(div) × "安全 ⇔ ¬P ∧ ¬W ∧ ¬L（P 危險、W 謠言源、L 語言障礙；課本的 "(div)；"0"(div#steps-display.stat-value) × "¬P 沒有危險：Horn 前向鏈結 ✓ · 消解法（反證） ✓"(div)
  - 按鈕矮於 44px：button#lang-en.lang-btn h=25 "EN"；button#lang-zh.lang-btn.active h=25 "中"；button#lang-es.lang-btn h=25 "ES"；button h=21 "← 選單"；button#tier-basic.diff-btn.active h=36 "純邏輯"；button#tier-challenge.diff-btn h=36 "不確定"
- 05 走第一步之後（截圖 ../level4/zh412-problem-05-move1.png）
  - 文字疊在一起："BC_Proved(2,2)"(div) × "🔍 反向鏈結"(div.info-title)；"BC_Proved(2,2)"(div) × "反向鏈結"(span)
  - 按鈕矮於 44px：button#lang-en.lang-btn h=25 "EN"；button#lang-zh.lang-btn.active h=25 "中"；button#lang-es.lang-btn h=25 "ES"；button h=21 "← 選單"；button#tier-basic.diff-btn.active h=36 "純邏輯"；button#tier-challenge.diff-btn h=36 "不確定"
- 06 找到家庭（第二階段：護送回 (1,1)）（截圖 ../level4/zh412-problem-06-family-found.png）
  - 文字疊在一起："BC_Proved(2,4)"(div) × "🔍 反向鏈結"(div.info-title)；"BC_Proved(2,4)"(div) × "反向鏈結"(span)
  - 按鈕矮於 44px：button#lang-en.lang-btn h=25 "EN"；button#lang-zh.lang-btn.active h=25 "中"；button#lang-es.lang-btn h=25 "ES"；button h=21 "← 選單"；button#tier-basic.diff-btn.active h=36 "純邏輯"；button#tier-challenge.diff-btn h=36 "不確定"
- 07 救援完成選單（這次拿到第 1 枚金幣，6×6 仍上鎖）（截圖 ../level4/zh412-problem-07-complete-menu-locked.png）
  - 文字疊在一起："安全地探索 RV Park，尋找需要幫助的家庭"(div) × "🎉 救援完成——接下來做什麼？"(h2#completion-title)；"步數"(span) × "🎉 救援完成——接下來做什麼？"(h2#completion-title)；"6"(div#steps-display.stat-value) × "🎉 救援完成——接下來做什麼？"(h2#completion-title)；"家庭"(span) × "🎉 救援完成——接下來做什麼？"(h2#completion-title)
  - 按鈕矮於 44px：button#lang-en.lang-btn h=25 "EN"；button#lang-zh.lang-btn.active h=25 "中"；button#lang-es.lang-btn h=25 "ES"；button h=21 "← 選單"；button#tier-basic.diff-btn.active h=36 "純邏輯"；button#tier-challenge.diff-btn h=36 "不確定"
- 08 在救援完成選單按「6×6 耐力挑戰」（上鎖）之後（截圖 ../level4/zh412-problem-08-menu-endurance-locked.png）
  - 文字疊在一起："BC_Proved(2,4)"(div) × "🔍 反向鏈結"(div.info-title)；"BC_Proved(2,4)"(div) × "反向鏈結"(span)；"開 ⚖️ 消解法再點一格，可以把兩種鏈結和消解法放在一起比。"(div) × "NotDangerx,y ∧ NotRumorx,y ∧ NotBarrierx"(div.formula-box.mono)；"開 ⚖️ 消解法再點一格，可以把兩種鏈結和消解法放在一起比。"(div) × "x,y"(sub)
  - 按鈕矮於 44px：button#lang-en.lang-btn h=25 "EN"；button#lang-zh.lang-btn.active h=25 "中"；button#lang-es.lang-btn h=25 "ES"；button h=21 "← 選單"；button#tier-basic.diff-btn.active h=36 "純邏輯"；button#tier-challenge.diff-btn h=36 "不確定"
- 09 重新載入：4 枚金幣，難度列的 6×6 不再上鎖
  - 按鈕矮於 44px：button#lang-en.lang-btn h=25 "EN"；button#lang-zh.lang-btn.active h=25 "中"；button#lang-es.lang-btn h=25 "ES"；button h=21 "← 選單"；button#tier-basic.diff-btn.active h=36 "純邏輯"；button#tier-challenge.diff-btn h=36 "不確定"
- 10 6×6 耐力（從難度列進入）
  - 按鈕矮於 44px：button#lang-en.lang-btn h=25 "EN"；button#lang-zh.lang-btn.active h=25 "中"；button#lang-es.lang-btn h=25 "ES"；button h=21 "← 選單"；button#tier-basic.diff-btn h=36 "純邏輯"；button#tier-challenge.diff-btn h=36 "不確定"
- 11 救援完成選單（4 枚金幣，6×6 已開）（截圖 ../level4/zh412-problem-11-complete-menu-unlocked.png）
  - 文字疊在一起："安全地探索 RV Park，尋找需要幫助的家庭"(div) × "🎉 救援完成——接下來做什麼？"(h2#completion-title)；"步數"(span) × "🎉 救援完成——接下來做什麼？"(h2#completion-title)；"10"(div#steps-display.stat-value) × "🎉 救援完成——接下來做什麼？"(h2#completion-title)；"家庭"(span) × "🎉 救援完成——接下來做什麼？"(h2#completion-title)
  - 按鈕矮於 44px：button#lang-en.lang-btn h=25 "EN"；button#lang-zh.lang-btn.active h=25 "中"；button#lang-es.lang-btn h=25 "ES"；button h=21 "← 選單"；button#tier-basic.diff-btn.active h=36 "純邏輯"；button#tier-challenge.diff-btn h=36 "不確定"
- 12 6×6 耐力（從救援完成選單進入）（截圖 ../level4/zh412-problem-12-board6-menu.png）
  - 文字疊在一起："Safe(1,2)"(div) × "🔍 反向鏈結"(div.info-title)；"Safe(1,2)"(div) × "反向鏈結"(span)
  - 按鈕矮於 44px：button#lang-en.lang-btn h=25 "EN"；button#lang-zh.lang-btn.active h=25 "中"；button#lang-es.lang-btn h=25 "ES"；button h=21 "← 選單"；button#tier-basic.diff-btn h=36 "純邏輯"；button#tier-challenge.diff-btn h=36 "不確定"
- 13 6×6：找到家庭（截圖 ../level4/zh412-problem-13-board6-found.png）
  - 文字疊在一起："Murmur(4,4)"(div) × "🔍 反向鏈結"(div.info-title)；"Murmur(4,4)"(div) × "反向鏈結"(span)；"↳ NoMurmur(5,5)? ✗ 不是已知事實，也沒有規則推得出"(div) × "NotDangerx,y ∧ NotRumorx,y ∧ NotBarrierx"(div.formula-box.mono)；"↳ NoMurmur(5,5)? ✗ 不是已知事實，也沒有規則推得出"(div) × "x,y"(sub)
  - 按鈕矮於 44px：button#lang-en.lang-btn h=25 "EN"；button#lang-zh.lang-btn.active h=25 "中"；button#lang-es.lang-btn h=25 "ES"；button h=21 "← 選單"；button#tier-basic.diff-btn h=36 "純邏輯"；button#tier-challenge.diff-btn h=36 "不確定"
- 14 6×6 救援完成選單（截圖 ../level4/zh412-problem-14-complete-menu-6.png）
  - 文字疊在一起："安全地探索 RV Park，尋找需要幫助的家庭"(div) × "🎉 救援完成——接下來做什麼？"(h2#completion-title)；"步數"(span) × "🎉 救援完成——接下來做什麼？"(h2#completion-title)；"12"(div#steps-display.stat-value) × "🎉 救援完成——接下來做什麼？"(h2#completion-title)；"家庭"(span) × "🎉 救援完成——接下來做什麼？"(h2#completion-title)
  - 按鈕矮於 44px：button#lang-en.lang-btn h=25 "EN"；button#lang-zh.lang-btn.active h=25 "中"；button#lang-es.lang-btn h=25 "ES"；button h=21 "← 選單"；button#tier-basic.diff-btn h=36 "純邏輯"；button#tier-challenge.diff-btn h=36 "不確定"
- 15 靜心之門：剛進來（截圖 ../level4/zh412-problem-15-portico-start.png）
  - 文字疊在一起："EN"(button#lang-en.lang-btn) × "靜心之門"(h2.text-3xl.font-bold)；"中"(button#lang-zh.lang-btn.active) × "靜心之門"(h2.text-3xl.font-bold)；"ES"(button#lang-es.lang-btn) × "靜心之門"(h2.text-3xl.font-bold)
  - 按鈕矮於 44px：button#lang-en.lang-btn h=25 "EN"；button#lang-zh.lang-btn.active h=25 "中"；button#lang-es.lang-btn h=25 "ES"；button.btn.btn-secondary h=43 "🏠 主頁"；button.btn.btn-secondary h=43 "⬅️ 上一關"；button.btn.btn-secondary h=43 "← 返回第四關"
  - 沒翻譯候選：英文「There is no one on earth I cannot love, trust, and」 p.text-sm.text-white/90
- 16 靜心之門：三次呼吸結束（截圖 ../level4/zh412-problem-16-portico-end.png）
  - 文字疊在一起："EN"(button#lang-en.lang-btn) × "靜心之門"(h2.text-3xl.font-bold)；"中"(button#lang-zh.lang-btn.active) × "靜心之門"(h2.text-3xl.font-bold)；"ES"(button#lang-es.lang-btn) × "靜心之門"(h2.text-3xl.font-bold)
  - 按鈕矮於 44px：button#lang-en.lang-btn h=25 "EN"；button#lang-zh.lang-btn.active h=25 "中"；button#lang-es.lang-btn h=25 "ES"；button.btn.btn-secondary h=43 "🏠 主頁"；button.btn.btn-secondary h=43 "⬅️ 上一關"；button.btn.btn-secondary h=43 "← 返回第四關"
  - 沒翻譯候選：英文「There is no one on earth I cannot love, trust, and」 p.text-sm.text-white/90
- 載入失敗：
  - /assets/audio/exploration_music.mp3 net::ERR_ABORTED
  - /assets/audio/meditation.mp3 net::ERR_ABORTED
  - /feedback/?level=4&lang=zh net::ERR_ABORTED

### en 412

- 01 剛載入（還沒按語言）
  - 按鈕矮於 44px：button#lang-en.lang-btn h=25 "EN"；button#lang-zh.lang-btn.active h=25 "中"；button#lang-es.lang-btn h=25 "ES"；button h=21 "← 選單"；button#tier-basic.diff-btn.active h=36 "純邏輯"；button#tier-challenge.diff-btn h=36 "不確定"
  - 沒翻譯候選：中文「選單」 span；中文「第四關：知識庫代理人」 span；中文「安全地探索 RV Park，尋找需要幫助的家庭」 div；中文「① 找到家庭」 span；中文「② 護送回起點 (1,1)」 span；中文「步數」 span
- 02 4×4 地圖起點（0 枚金幣，6×6 上鎖）
  - 按鈕矮於 44px：button#lang-en.lang-btn.active h=25 "EN"；button#lang-zh.lang-btn h=25 "中"；button#lang-es.lang-btn h=25 "ES"；button h=21 "← Menu"；button#tier-basic.diff-btn.active h=36 "Pure Logic"；button#tier-challenge.diff-btn h=36 "Uncertainty"
- 03 按難度列的「6×6 耐力」：上鎖提示
  - 按鈕矮於 44px：button#lang-en.lang-btn.active h=25 "EN"；button#lang-zh.lang-btn h=25 "中"；button#lang-es.lang-btn h=25 "ES"；button h=21 "← Menu"；button#tier-basic.diff-btn.active h=36 "Pure Logic"；button#tier-challenge.diff-btn h=36 "Uncertainty"
- 04 證明視窗：問 (1,2) 安全嗎（歸結＋反向／前向鏈結）（截圖 ../level4/en412-problem-04-proof-modal.png）
  - 文字疊在一起："🏕️ Level 4: KB-Agent"(div) × "Safe ⇔ ¬P ∧ ¬W ∧ ¬L (P = danger, W = rum"(div)；"Level 4: KB-Agent"(span) × "Safe ⇔ ¬P ∧ ¬W ∧ ¬L (P = danger, W = rum"(div)；"Navigate safely to find displaced famili"(div) × "Safe ⇔ ¬P ∧ ¬W ∧ ¬L (P = danger, W = rum"(div)；"🔍 ① Find the family"(span#m-stage1) × "Resolution · AIMA §7.5"(div#res-title)
  - 按鈕矮於 44px：button#lang-en.lang-btn.active h=25 "EN"；button#lang-zh.lang-btn h=25 "中"；button#lang-es.lang-btn h=25 "ES"；button h=21 "← Menu"；button#tier-basic.diff-btn.active h=36 "Pure Logic"；button#tier-challenge.diff-btn h=36 "Uncertainty"
- 05 走第一步之後（截圖 ../level4/en412-problem-05-move1.png）
  - 文字疊在一起："BC_Proved(2,2)"(div) × "🔍 Backward Chaining"(div.info-title)；"BC_Proved(2,2)"(div) × "Backward Chaining"(span)
  - 按鈕矮於 44px：button#lang-en.lang-btn.active h=25 "EN"；button#lang-zh.lang-btn h=25 "中"；button#lang-es.lang-btn h=25 "ES"；button h=21 "← Menu"；button#tier-basic.diff-btn.active h=36 "Pure Logic"；button#tier-challenge.diff-btn h=36 "Uncertainty"
- 06 找到家庭（第二階段：護送回 (1,1)）（截圖 ../level4/en412-problem-06-family-found.png）
  - 文字疊在一起："BC_Proved(2,4)"(div) × "🔍 Backward Chaining"(div.info-title)；"BC_Proved(2,4)"(div) × "Backward Chaining"(span)；"Turn on ⚖️ Resolution and tap a cell to "(div) × "NotDangerx,y ∧ NotRumorx,y ∧ NotBarrierx"(div.formula-box.mono)；"Turn on ⚖️ Resolution and tap a cell to "(div) × "x,y"(sub)
  - 按鈕矮於 44px：button#lang-en.lang-btn.active h=25 "EN"；button#lang-zh.lang-btn h=25 "中"；button#lang-es.lang-btn h=25 "ES"；button h=21 "← Menu"；button#tier-basic.diff-btn.active h=36 "Pure Logic"；button#tier-challenge.diff-btn h=36 "Uncertainty"
- 07 救援完成選單（這次拿到第 1 枚金幣，6×6 仍上鎖）（截圖 ../level4/en412-problem-07-complete-menu-locked.png）
  - 文字疊在一起："🏕️ Level 4: KB-Agent"(div) × "🎉 Rescue complete — what next?"(h2#completion-title)；"Level 4: KB-Agent"(span) × "🎉 Rescue complete — what next?"(h2#completion-title)；"Navigate safely to find displaced famili"(div) × "🎉 Rescue complete — what next?"(h2#completion-title)；"Steps"(span) × "You decide when to enter Ataraxy Portico"(p)
  - 按鈕矮於 44px：button#lang-en.lang-btn.active h=25 "EN"；button#lang-zh.lang-btn h=25 "中"；button#lang-es.lang-btn h=25 "ES"；button h=21 "← Menu"；button#tier-basic.diff-btn.active h=36 "Pure Logic"；button#tier-challenge.diff-btn h=36 "Uncertainty"
- 08 在救援完成選單按「6×6 耐力挑戰」（上鎖）之後（截圖 ../level4/en412-problem-08-menu-endurance-locked.png）
  - 文字疊在一起："BC_Proved(2,4)"(div) × "🔍 Backward Chaining"(div.info-title)；"BC_Proved(2,4)"(div) × "Backward Chaining"(span)；"Turn on ⚖️ Resolution and tap a cell to "(div) × "NotDangerx,y ∧ NotRumorx,y ∧ NotBarrierx"(div.formula-box.mono)；"Turn on ⚖️ Resolution and tap a cell to "(div) × "x,y"(sub)
  - 按鈕矮於 44px：button#lang-en.lang-btn.active h=25 "EN"；button#lang-zh.lang-btn h=25 "中"；button#lang-es.lang-btn h=25 "ES"；button h=21 "← Menu"；button#tier-basic.diff-btn.active h=36 "Pure Logic"；button#tier-challenge.diff-btn h=36 "Uncertainty"
- 09 重新載入：4 枚金幣，難度列的 6×6 不再上鎖
  - 按鈕矮於 44px：button#lang-en.lang-btn.active h=25 "EN"；button#lang-zh.lang-btn h=25 "中"；button#lang-es.lang-btn h=25 "ES"；button h=21 "← Menu"；button#tier-basic.diff-btn.active h=36 "Pure Logic"；button#tier-challenge.diff-btn h=36 "Uncertainty"
- 10 6×6 耐力（從難度列進入）
  - 按鈕矮於 44px：button#lang-en.lang-btn.active h=25 "EN"；button#lang-zh.lang-btn h=25 "中"；button#lang-es.lang-btn h=25 "ES"；button h=21 "← Menu"；button#tier-basic.diff-btn h=36 "Pure Logic"；button#tier-challenge.diff-btn h=36 "Uncertainty"
- 11 救援完成選單（4 枚金幣，6×6 已開）（截圖 ../level4/en412-problem-11-complete-menu-unlocked.png）
  - 文字疊在一起："🏕️ Level 4: KB-Agent"(div) × "🎉 Rescue complete — what next?"(h2#completion-title)；"Level 4: KB-Agent"(span) × "🎉 Rescue complete — what next?"(h2#completion-title)；"Navigate safely to find displaced famili"(div) × "🎉 Rescue complete — what next?"(h2#completion-title)；"Steps"(span) × "You decide when to enter Ataraxy Portico"(p)
  - 按鈕矮於 44px：button#lang-en.lang-btn.active h=25 "EN"；button#lang-zh.lang-btn h=25 "中"；button#lang-es.lang-btn h=25 "ES"；button h=21 "← Menu"；button#tier-basic.diff-btn.active h=36 "Pure Logic"；button#tier-challenge.diff-btn h=36 "Uncertainty"
- 12 6×6 耐力（從救援完成選單進入）（截圖 ../level4/en412-problem-12-board6-menu.png）
  - 文字疊在一起："Safe(1,2)"(div) × "🔍 Backward Chaining"(div.info-title)；"Safe(1,2)"(div) × "Backward Chaining"(span)
  - 按鈕矮於 44px：button#lang-en.lang-btn.active h=25 "EN"；button#lang-zh.lang-btn h=25 "中"；button#lang-es.lang-btn h=25 "ES"；button h=21 "← Menu"；button#tier-basic.diff-btn h=36 "Pure Logic"；button#tier-challenge.diff-btn h=36 "Uncertainty"
- 13 6×6：找到家庭（截圖 ../level4/en412-problem-13-board6-found.png）
  - 文字疊在一起："Murmur(4,4)"(div) × "🔍 Backward Chaining"(div.info-title)；"Murmur(4,4)"(div) × "Backward Chaining"(span)；"↳ NoMurmur(5,5)? ✗ not a known fact, and"(div) × "NotDangerx,y ∧ NotRumorx,y ∧ NotBarrierx"(div.formula-box.mono)；"↳ NoMurmur(5,5)? ✗ not a known fact, and"(div) × "x,y"(sub)
  - 按鈕矮於 44px：button#lang-en.lang-btn.active h=25 "EN"；button#lang-zh.lang-btn h=25 "中"；button#lang-es.lang-btn h=25 "ES"；button h=21 "← Menu"；button#tier-basic.diff-btn h=36 "Pure Logic"；button#tier-challenge.diff-btn h=36 "Uncertainty"
- 14 6×6 救援完成選單（截圖 ../level4/en412-problem-14-complete-menu-6.png）
  - 文字疊在一起："🏕️ Level 4: KB-Agent"(div) × "🎉 Rescue complete — what next?"(h2#completion-title)；"Level 4: KB-Agent"(span) × "🎉 Rescue complete — what next?"(h2#completion-title)；"Navigate safely to find displaced famili"(div) × "🎉 Rescue complete — what next?"(h2#completion-title)；"Steps"(span) × "You decide when to enter Ataraxy Portico"(p)
  - 按鈕矮於 44px：button#lang-en.lang-btn.active h=25 "EN"；button#lang-zh.lang-btn h=25 "中"；button#lang-es.lang-btn h=25 "ES"；button h=21 "← Menu"；button#tier-basic.diff-btn h=36 "Pure Logic"；button#tier-challenge.diff-btn h=36 "Uncertainty"
- 15 靜心之門：剛進來（截圖 ../level4/en412-problem-15-portico-start.png）
  - 文字疊在一起："EN"(button#lang-en.lang-btn.active) × "Ataraxy Portico"(h2.text-3xl.font-bold)；"中"(button#lang-zh.lang-btn) × "Ataraxy Portico"(h2.text-3xl.font-bold)；"ES"(button#lang-es.lang-btn) × "Ataraxy Portico"(h2.text-3xl.font-bold)
  - 按鈕矮於 44px：button#lang-en.lang-btn.active h=25 "EN"；button#lang-zh.lang-btn h=25 "中"；button#lang-es.lang-btn h=25 "ES"；button.btn.btn-secondary h=43 "🏠 Home"；button.btn.btn-secondary h=43 "⬅️ Prev Level"；button.btn.btn-secondary h=43 "← Back to Level 4"
- 16 靜心之門：三次呼吸結束（截圖 ../level4/en412-problem-16-portico-end.png）
  - 文字疊在一起："EN"(button#lang-en.lang-btn.active) × "Ataraxy Portico"(h2.text-3xl.font-bold)；"中"(button#lang-zh.lang-btn) × "Ataraxy Portico"(h2.text-3xl.font-bold)；"ES"(button#lang-es.lang-btn) × "Ataraxy Portico"(h2.text-3xl.font-bold)
  - 按鈕矮於 44px：button#lang-en.lang-btn.active h=25 "EN"；button#lang-zh.lang-btn h=25 "中"；button#lang-es.lang-btn h=25 "ES"；button.btn.btn-secondary h=43 "🏠 Home"；button.btn.btn-secondary h=43 "⬅️ Prev Level"；button.btn.btn-secondary h=43 "← Back to Level 4"
- 載入失敗：
  - /assets/audio/exploration_music.mp3 net::ERR_ABORTED
  - /assets/audio/meditation.mp3 net::ERR_ABORTED
  - /feedback/?level=4&lang=en net::ERR_ABORTED

### es 412

- 01 剛載入（還沒按語言）
  - 按鈕矮於 44px：button#lang-en.lang-btn h=25 "EN"；button#lang-zh.lang-btn.active h=25 "中"；button#lang-es.lang-btn h=25 "ES"；button h=21 "← 選單"；button#tier-basic.diff-btn.active h=36 "純邏輯"；button#tier-challenge.diff-btn h=36 "不確定"
  - 沒翻譯候選：中文「選單」 span；中文「第四關：知識庫代理人」 span；中文「安全地探索 RV Park，尋找需要幫助的家庭」 div；中文「① 找到家庭」 span；中文「② 護送回起點 (1,1)」 span；中文「步數」 span
- 02 4×4 地圖起點（0 枚金幣，6×6 上鎖）
  - 按鈕矮於 44px：button#lang-en.lang-btn h=25 "EN"；button#lang-zh.lang-btn h=25 "中"；button#lang-es.lang-btn.active h=25 "ES"；button h=21 "← Menú"；button#tier-basic.diff-btn.active h=36 "Lógica pura"；button#tier-challenge.diff-btn h=36 "Incertidumbre"
- 03 按難度列的「6×6 耐力」：上鎖提示
  - 按鈕矮於 44px：button#lang-en.lang-btn h=25 "EN"；button#lang-zh.lang-btn h=25 "中"；button#lang-es.lang-btn.active h=25 "ES"；button h=21 "← Menú"；button#tier-basic.diff-btn.active h=36 "Lógica pura"；button#tier-challenge.diff-btn h=36 "Incertidumbre"
- 04 證明視窗：問 (1,2) 安全嗎（歸結＋反向／前向鏈結）（截圖 ../level4/es412-problem-04-proof-modal.png）
  - 文字疊在一起："🏕️ Nivel 4: Agente con base de conocimi"(div) × "Segura ⇔ ¬P ∧ ¬W ∧ ¬L (P = peligro, W = "(div)；"🏕️ Nivel 4: Agente con base de conocimi"(div) × "cláusulas en la KB：8"(div)；"Nivel 4: Agente con base de conocimiento"(span) × "Segura ⇔ ¬P ∧ ¬W ∧ ¬L (P = peligro, W = "(div)；"Navega con cuidado para encontrar famili"(div) × "¬P sin peligro：Encadenamiento hacia adel"(div)
  - 按鈕矮於 44px：button#lang-en.lang-btn h=25 "EN"；button#lang-zh.lang-btn h=25 "中"；button#lang-es.lang-btn.active h=25 "ES"；button h=21 "← Menú"；button#tier-basic.diff-btn.active h=36 "Lógica pura"；button#tier-challenge.diff-btn h=36 "Incertidumbre"
- 05 走第一步之後（截圖 ../level4/es412-problem-05-move1.png）
  - 文字疊在一起："BC_Proved(2,2)"(div) × "🔍 Encadenamiento hacia atrás"(div.info-title)；"BC_Proved(2,2)"(div) × "Encadenamiento hacia atrás"(span)
  - 按鈕矮於 44px：button#lang-en.lang-btn h=25 "EN"；button#lang-zh.lang-btn h=25 "中"；button#lang-es.lang-btn.active h=25 "ES"；button h=21 "← Menú"；button#tier-basic.diff-btn.active h=36 "Lógica pura"；button#tier-challenge.diff-btn h=36 "Incertidumbre"
- 06 找到家庭（第二階段：護送回 (1,1)）（截圖 ../level4/es412-problem-06-family-found.png）
  - 文字疊在一起："BC_Proved(2,4)"(div) × "🔍 Encadenamiento hacia atrás"(div.info-title)；"BC_Proved(2,4)"(div) × "Encadenamiento hacia atrás"(span)；"Activa ⚖️ Resolución y toca una casilla "(div) × "NotDangerx,y ∧ NotRumorx,y ∧ NotBarrierx"(div.formula-box.mono)；"Activa ⚖️ Resolución y toca una casilla "(div) × "x,y"(sub)
  - 按鈕矮於 44px：button#lang-en.lang-btn h=25 "EN"；button#lang-zh.lang-btn h=25 "中"；button#lang-es.lang-btn.active h=25 "ES"；button h=21 "← Menú"；button#tier-basic.diff-btn.active h=36 "Lógica pura"；button#tier-challenge.diff-btn h=36 "Incertidumbre"
- 07 救援完成選單（這次拿到第 1 枚金幣，6×6 仍上鎖）（截圖 ../level4/es412-problem-07-complete-menu-locked.png）
  - 文字疊在一起："🏕️ Nivel 4: Agente con base de conocimi"(div) × "🎉 Rescate completo — ¿qué sigue?"(h2#completion-title)；"🏕️ Nivel 4: Agente con base de conocimi"(div) × "Tú decides cuándo entrar al Portal de la"(p)；"Nivel 4: Agente con base de conocimiento"(span) × "🎉 Rescate completo — ¿qué sigue?"(h2#completion-title)；"Nivel 4: Agente con base de conocimiento"(span) × "Tú decides cuándo entrar al Portal de la"(p)
  - 按鈕矮於 44px：button#lang-en.lang-btn h=25 "EN"；button#lang-zh.lang-btn h=25 "中"；button#lang-es.lang-btn.active h=25 "ES"；button h=21 "← Menú"；button#tier-basic.diff-btn.active h=36 "Lógica pura"；button#tier-challenge.diff-btn h=36 "Incertidumbre"
- 08 在救援完成選單按「6×6 耐力挑戰」（上鎖）之後（截圖 ../level4/es412-problem-08-menu-endurance-locked.png）
  - 文字疊在一起："BC_Proved(2,4)"(div) × "🔍 Encadenamiento hacia atrás"(div.info-title)；"BC_Proved(2,4)"(div) × "Encadenamiento hacia atrás"(span)；"✗"(span) × "no es un hecho conocido y ninguna regla "(span)；"✗"(span) × "no es un hecho conocido y ninguna regla "(span)
  - 按鈕矮於 44px：button#lang-en.lang-btn h=25 "EN"；button#lang-zh.lang-btn h=25 "中"；button#lang-es.lang-btn.active h=25 "ES"；button h=21 "← Menú"；button#tier-basic.diff-btn.active h=36 "Lógica pura"；button#tier-challenge.diff-btn h=36 "Incertidumbre"
- 09 重新載入：4 枚金幣，難度列的 6×6 不再上鎖
  - 按鈕矮於 44px：button#lang-en.lang-btn h=25 "EN"；button#lang-zh.lang-btn h=25 "中"；button#lang-es.lang-btn.active h=25 "ES"；button h=21 "← Menú"；button#tier-basic.diff-btn.active h=36 "Lógica pura"；button#tier-challenge.diff-btn h=36 "Incertidumbre"
- 10 6×6 耐力（從難度列進入）
  - 按鈕矮於 44px：button#lang-en.lang-btn h=25 "EN"；button#lang-zh.lang-btn h=25 "中"；button#lang-es.lang-btn.active h=25 "ES"；button h=21 "← Menú"；button#tier-basic.diff-btn h=36 "Lógica pura"；button#tier-challenge.diff-btn h=36 "Incertidumbre"
- 11 救援完成選單（4 枚金幣，6×6 已開）（截圖 ../level4/es412-problem-11-complete-menu-unlocked.png）
  - 文字疊在一起："🏕️ Nivel 4: Agente con base de conocimi"(div) × "🎉 Rescate completo — ¿qué sigue?"(h2#completion-title)；"🏕️ Nivel 4: Agente con base de conocimi"(div) × "Tú decides cuándo entrar al Portal de la"(p)；"Nivel 4: Agente con base de conocimiento"(span) × "🎉 Rescate completo — ¿qué sigue?"(h2#completion-title)；"Nivel 4: Agente con base de conocimiento"(span) × "Tú decides cuándo entrar al Portal de la"(p)
  - 按鈕矮於 44px：button#lang-en.lang-btn h=25 "EN"；button#lang-zh.lang-btn h=25 "中"；button#lang-es.lang-btn.active h=25 "ES"；button h=21 "← Menú"；button#tier-basic.diff-btn.active h=36 "Lógica pura"；button#tier-challenge.diff-btn h=36 "Incertidumbre"
- 12 6×6 耐力（從救援完成選單進入）（截圖 ../level4/es412-problem-12-board6-menu.png）
  - 文字疊在一起："Safe(1,2)"(div) × "🔍 Encadenamiento hacia atrás"(div.info-title)；"Safe(1,2)"(div) × "Encadenamiento hacia atrás"(span)
  - 按鈕矮於 44px：button#lang-en.lang-btn h=25 "EN"；button#lang-zh.lang-btn h=25 "中"；button#lang-es.lang-btn.active h=25 "ES"；button h=21 "← Menú"；button#tier-basic.diff-btn h=36 "Lógica pura"；button#tier-challenge.diff-btn h=36 "Incertidumbre"
- 13 6×6：找到家庭（截圖 ../level4/es412-problem-13-board6-found.png）
  - 文字疊在一起："Murmur(4,4)"(div) × "🔍 Encadenamiento hacia atrás"(div.info-title)；"Murmur(4,4)"(div) × "Encadenamiento hacia atrás"(span)；"✗"(span) × "no es un hecho conocido y ninguna regla "(span)；"↳ NoMurmur(6,4)? ✗ no es un hecho conoci"(div) × "NotDangerx,y ∧ NotRumorx,y ∧ NotBarrierx"(div.formula-box.mono)
  - 按鈕矮於 44px：button#lang-en.lang-btn h=25 "EN"；button#lang-zh.lang-btn h=25 "中"；button#lang-es.lang-btn.active h=25 "ES"；button h=21 "← Menú"；button#tier-basic.diff-btn h=36 "Lógica pura"；button#tier-challenge.diff-btn h=36 "Incertidumbre"
- 14 6×6 救援完成選單（截圖 ../level4/es412-problem-14-complete-menu-6.png）
  - 文字疊在一起："🏕️ Nivel 4: Agente con base de conocimi"(div) × "🎉 Rescate completo — ¿qué sigue?"(h2#completion-title)；"🏕️ Nivel 4: Agente con base de conocimi"(div) × "Tú decides cuándo entrar al Portal de la"(p)；"Nivel 4: Agente con base de conocimiento"(span) × "🎉 Rescate completo — ¿qué sigue?"(h2#completion-title)；"Nivel 4: Agente con base de conocimiento"(span) × "Tú decides cuándo entrar al Portal de la"(p)
  - 按鈕矮於 44px：button#lang-en.lang-btn h=25 "EN"；button#lang-zh.lang-btn h=25 "中"；button#lang-es.lang-btn.active h=25 "ES"；button h=21 "← Menú"；button#tier-basic.diff-btn h=36 "Lógica pura"；button#tier-challenge.diff-btn h=36 "Incertidumbre"
- 15 靜心之門：剛進來（截圖 ../level4/es412-problem-15-portico-start.png）
  - 文字疊在一起："EN"(button#lang-en.lang-btn) × "Portal de la Serenidad"(h2.text-3xl.font-bold)；"中"(button#lang-zh.lang-btn) × "Portal de la Serenidad"(h2.text-3xl.font-bold)；"ES"(button#lang-es.lang-btn.active) × "Portal de la Serenidad"(h2.text-3xl.font-bold)
  - 按鈕矮於 44px：button#lang-en.lang-btn h=25 "EN"；button#lang-zh.lang-btn h=25 "中"；button#lang-es.lang-btn.active h=25 "ES"；button.btn.btn-secondary h=43 "🏠 Inicio"；button.btn.btn-secondary h=43 "⬅️ Nivel anterior"；button.btn.btn-secondary h=43 "← Volver al Nivel 4"
  - 沒翻譯候選：英文？「「There is no one on earth I cannot love, trust, an」 p.text-lg.font-bold
- 16 靜心之門：三次呼吸結束（截圖 ../level4/es412-problem-16-portico-end.png）
  - 文字疊在一起："EN"(button#lang-en.lang-btn) × "Portal de la Serenidad"(h2.text-3xl.font-bold)；"中"(button#lang-zh.lang-btn) × "Portal de la Serenidad"(h2.text-3xl.font-bold)；"ES"(button#lang-es.lang-btn.active) × "Portal de la Serenidad"(h2.text-3xl.font-bold)
  - 按鈕矮於 44px：button#lang-en.lang-btn h=25 "EN"；button#lang-zh.lang-btn h=25 "中"；button#lang-es.lang-btn.active h=25 "ES"；button.btn.btn-secondary h=43 "🏠 Inicio"；button.btn.btn-secondary h=43 "⬅️ Nivel anterior"；button.btn.btn-secondary h=43 "← Volver al Nivel 4"
  - 沒翻譯候選：英文？「「There is no one on earth I cannot love, trust, an」 p.text-lg.font-bold
- 載入失敗：
  - /assets/audio/exploration_music.mp3 net::ERR_ABORTED
  - /assets/audio/meditation.mp3 net::ERR_ABORTED
  - /feedback/?level=4&lang=es net::ERR_ABORTED


## 走查時記下的事

（第四關走查 12/29，driver：/home/user/hb/walk/L4.cjs；六次都跑完，三語畫面序號一致，各 16 個畫面）

走法：亂數固定。路線由走查程式依世界裡危險、障礙、謠言源的位置算好再一格一格點（只為走到每個畫面，不是玩家推理的走法），每一步都是真的點格子，沒有一格點了沒反應。
- 第一段 0 枚金幣：難度列「6×6 · 耐力」上鎖提示 → 歸結證明視窗 → 4×4 救援（6 步，拿到第四關那 1 枚）→ 救援完成選單（6×6 仍上鎖）→ 在選單按上鎖的 6×6。
- 第二段：在 localStorage 的 jok_progress 另外設第二、三、五關的金幣，加上第四關剛拿的共 4 枚（門檻 GATE_ENDURANCE = 4），重新載入。難度列 6×6 → 6×6 地圖；回 4×4 救援（10 步）→ 選單的 6×6 → 6×6 救援（12 步）→ 靜心之門 → 「前往第五關 →」到 /level5/index.html。

實玩看到的事：
1. 卡住的畫面：救援完成選單裡按上鎖的「🧭 6×6 耐力挑戰」，選單會先關掉、再顯示「集滿 4 枚開啟，目前 1 枚」。這時家庭已護送回 (1,1)，世界是「已完成」狀態，畫面上沒有任何鈕能再打開救援完成選單或進靜心之門（靜心之門只從那個選單進），只能按「新世界／重置」重玩一次再救援。三種語言、兩種寬度都一樣（08 號畫面）。
2. 第四關不讀首頁存的語言（jok-lang），每次都以中文開場；英文、西文要再按語言鈕（01 號畫面英文、西文都是中文）。
3. 靜心之門畫面：語言鈕（畫面上方置中）蓋住標題「靜心之門／Ataraxy Portico／Portal de la Serenidad」，390、412 三種語言都量到。
4. 按鈕矮於 44px：語言鈕 25px、「← 選單」21px、難度鈕 36px、靜心之門的「主頁／上一關」43px。
5. 「文字疊在一起」其餘都是誤報：救援完成選單、證明視窗是蓋在畫面上的彈窗；知識庫、反向鏈結的捲動框（max-height 130px、overflow auto）裡被捲掉的字。
6. 沒有 console 錯誤。exploration_music.mp3、meditation.mp3 記為 ERR_ABORTED，是媒體預載被中止；網址直接抓回 200。/feedback/ 的 ERR_ABORTED 是走查程式自己抓護照連結造成的（HTTP 200）。
7. 金幣數字：第一段救援後 1 枚、鎖住；設好 4 枚重新載入後，難度列和選單兩個入口的 🔒 都消失，兩個入口都實際進到 6×6（GRID_SIZE = 6）。

只列不改（內容）：
- 「直接點格行動」面板的靜思語，英文版標「(unofficial translation)」，西文版先列英文非官方譯文再列西文非官方譯文；要不要這樣標由明暺定。
- 靜心之門靜思語：中文版下行是英文、西文版上行是英文原句、下行是西文「(traducción no oficial)」，照 12/13 定案，非錯誤。
