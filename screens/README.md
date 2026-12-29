# JOK 八關走查（交接板 12/29 08:55 乙、丙段）

截圖和文字表的版本：候選分支 claude/jok-candidate 的 64e1afc（遊戲程式等於 d9dd5de，甲段做完後）。
走查之後，可直接修的問題修在候選分支 e681f80 到 684435f（每關一個 commit），這個分支的截圖是修正前的樣子。

- 每關一個資料夾：home、level1 … level8。每個資料夾的 index.md 列出每張圖是哪個畫面、怎麼走到的，以及量到的問題和走查筆記。
- 截圖：中文 zh-NN-…png、英文 en-NN-…png，寬 390，整頁。西文 390 和三種語言 412 只自動量測，量到問題的畫面才截圖，檔名是 <語言><寬>-problem-NN-…png。
- TEXT_home.md、TEXT_levelN.md：從瀏覽器取出的畫面文字，照畫面順序，中｜英｜西三欄。
- CLAIMS.md：每一句教科書章節、演算法名稱、公式說明，和程式實際算的對照（丙 1）。
- NUMBERS.md：畫面上每個數字是即時計算還是寫死（丙 2）。
- ENGLISH.md：不自然的英文、用錯的術語、中英意思不一致，附建議（丙 3）。

## 丁段之後（交接板 12/29 11:30）
- 改後截圖：每個資料夾裡 zh-after-NN-…png、en-after-NN-…png（寬 390，畫面編號和改前一樣），西文 390 量到問題的畫面是 es390-after-problem-…png。每關的 index_after.md 列出每張改後圖，並標出這一輪改到字的畫面。
- 改後截圖拍的是丁段各關的修改（含走查修正的八個 commit）。之後又改了兩處英文，截圖上還是舊字：結尾回饋卡那一句（八關同一份，c5a9197）、第一關「Your turn」和「Master challenge」兩句拿掉破折號（80df3c7）。
- REVIEW_FOR_MEI.md：這一輪改過的中文，改前｜改後｜在哪，照關卡排。

## 戊段之後（交接板 12/29 15:20）
- 改後截圖第二輪：第一、二、四、五、六、七、八關的 zh-after2-NN-…png、en-after2-NN-…png（寬 390），各關 index_after2.md。第八關另有兩張只拍螢幕的 zh/en-after2-13-act2-done-viewport.png，證明底部列原本真的蓋住按鈕。
- 截圖之後第八關又改了一處：中文旁白兩句之間不再多一個空格（20eec4f），截圖上還有那個空格。
- REVIEW_FOR_MEI.md 最上面加了戊段；CHANGES_WU.md 是戊段中英西完整對照。
