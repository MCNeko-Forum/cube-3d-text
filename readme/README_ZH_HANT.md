# Cube 3D Text

[English](../README.md) | [简体中文](README_ZH_HANS.md) | [梗体中文](README_ZH_MEME.md) | **繁體中文** | [粵語](README_YUE.md) | [日本語](README_JA.md) | [한국어](README_KO.md) | [Русский](README_RU.md) | [Bahasa Indonesia](README_ID.md) | [Deutsch](README_DE.md)

[如何貢獻貼圖？](../CONTRIBUTING.md)

這是一個線上製作 **Minecraft** 風格立體文字的工具，使用 **React** + **Three.js** 編寫。
它支援多種功能與特性，幫助你快速產生各種 3D 文字效果。

**線上體驗：[Cube 3D Text](https://3dtext.easecation.net/)**

![Cube 3D Text](../preview.png)

## 功能介紹

- **多種字體支援**：包含中文字體（任意語言），方便製作在地化標題或 Logo（請注意字體版權問題）
- **自由調整文字**：支援對文字上下位置、大小、間距、旋轉進行即時調整
- **基於反向法線的描邊效果**：透過膨脹與建模演算法實現視覺上的描邊效果，並可在 Minecraft 遊戲中實際渲染與使用
- **即時預覽與視角拖曳**：可用滑鼠在 3D 場景中拖曳、縮放，即時查看效果
- **一鍵截圖匯出**：只需點擊「截圖」按鈕，自動產生透明背景或其他背景的 PNG 圖片
- **多種材質配色預設**：內建多種顏色、漸層與貼圖材質，可一鍵切換
- **支援貼圖紋理**：可於文字表面套用自訂紋理貼圖
- **面層級自訂**：可對文字的每個面單獨設定純色、漸層或貼圖，彈性更高

## 開發計畫

- [x] 支援靈活新增與刪除文字行
- [x] 在本機建立與儲存材質範本
- [x] 匯出為標準 3D 模型檔案
- [ ] 匯出為 Minecraft 基岩版 mesh 格式
- [x] 啟用前面描邊（內陰影）效果

## 專案結構

- **原生靜態頁面**：`index.html` + `static/js` 原生 ES 模組，執行時無需建置
- **Three.js 渲染**：使用 Three.js 負責 3D 模型、材質、燈光、陰影及相機等渲染邏輯
- **MDUI**：本機全域腳本提供對話框、按鈕、輸入框與訊息條
- **CSS/樣式**：`static/css` 中的一般 CSS
- **Scripts**：
  - `dev`：啟動本機 HTTPS 伺服器（`node server.js`）
  - `build`：複製專案到 `deploy/tools/3dtext/`，用於子目錄部署
  - `lint`：執行 ESLint 檢查程式碼風格
  - `test` / `test:e2e`：執行單元測試與 Playwright 測試

## 快速開始

### 1. 複製儲存庫並安裝相依套件（使用 yarn）

```bash
git clone https://github.com/EaseCation/cube-3d-text.git
cd cube-3d-text
yarn
```

### 2. 啟動本機伺服器

```bash
yarn dev
```

此時會啟動 HTTPS 伺服器，連接埠為 9668，HTTP 9667 會自動重新導向至 HTTPS。
在瀏覽器中開啟 https://localhost:9668 即可，不依賴 Vite 或打包器。

### 3. 部署

```bash
yarn build
```

此命令會將專案複製到 `deploy/tools/3dtext/`。也可以直接將儲存庫根目錄上傳到靜態伺服器，頁面無需建置產物即可執行。

## 技術棧

- 原生 HTML / CSS / ES Modules
- Three.js：3D 渲染、建模、燈光、相機控制等
- MDUI 2：UI 控制項與訊息條
- TypeScript 僅用於測試與工具腳本，不參與執行階段

如在使用或開發過程中遇到問題，歡迎在 Issue 中提出，感謝你的使用與支持！

## 授權條款

MIT License
