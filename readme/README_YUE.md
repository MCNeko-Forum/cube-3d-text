# Cube 3D Text

[English](../README.md) | [简体中文](README_ZH_HANS.md) | [梗体中文](README_ZH_MEME.md) | [繁體中文](README_ZH_HANT.md) | **粵語** | [日本語](README_JA.md) | [한국어](README_KO.md) | [Русский](README_RU.md) | [Bahasa Indonesia](README_ID.md) | [Deutsch](README_DE.md)

[點樣貢獻貼圖？](../CONTRIBUTING.md)

呢個係一個線上整 **Minecraft** 風格立體文字嘅工具，用 **React** + **Three.js** 寫。
佢支援多種功能同特性，幫你快速整出各種 3D 文字效果。

**線上試玩：[Cube 3D Text](https://3dtext.easecation.net/)**

![Cube 3D Text](../preview.png)

## 功能

- **多種字體支援**：包括中文字體（乜語言都得），整本地化標題或者 Logo 好方便（記得留意字體版權）
- **自由調整文字**：支援實時調文字嘅上下位置、大細、間距、旋轉
- **基於反向法線嘅描邊效果**：透過膨脹同建模演算法整出描邊效果，仲可以喺 Minecraft 遊戲入面實際渲染同使用
- **實時預覽同視角拖曳**：可以用滑鼠喺 3D 場景入面拖曳、縮放，實時睇效果
- **一鍵截圖匯出**：撳一下「截圖」掣，自動生成透明背景或者其他背景嘅 PNG 圖片
- **多種材質配色預設**：內置多種顏色、漸變同貼圖材質，一鍵切換
- **支援貼圖紋理**：可以喺文字表面套用自訂紋理貼圖
- **逐個面自訂**：文字每個面都可以單獨設純色、漸變或者貼圖，彈性更高

## 開發計劃

- [x] 支援靈活加減文字行
- [x] 喺本地建立同儲存材質模板
- [x] 匯出做標準 3D 模型檔案
- [ ] 匯出做 Minecraft 基岩版 mesh 格式
- [x] 啟用前面描邊（內陰影）效果

## 專案結構

- **原生靜態頁面**：`index.html` + `static/js` 原生 ES 模組，運行時唔使構建
- **Three.js 渲染**：用 Three.js 負責 3D 模型、材質、燈光、陰影同相機等渲染邏輯
- **MDUI**：本地全局腳本提供對話框、按鈕、輸入框同訊息條
- **CSS/樣式**：`static/css` 入面嘅普通 CSS
- **Scripts**：
  - `dev`：啟動本地 HTTPS 伺服器（`node server.js`）
  - `build`：複製專案到 `deploy/tools/3dtext/`，用嚟子目錄部署
  - `lint`：行 ESLint 檢查代碼風格
  - `test` / `test:e2e`：行單元測試同 Playwright 測試

## 快速開始

### 1. 克隆倉庫同安裝依賴（用 yarn）

```bash
git clone https://github.com/EaseCation/cube-3d-text.git
cd cube-3d-text
yarn
```

### 2. 啟動本地伺服器

```bash
yarn dev
```

會啟動 HTTPS 伺服器，端口 9668，HTTP 9667 會自動跳去 HTTPS。
用瀏覽器打開 https://localhost:9668 就得，唔依賴 Vite 或者打包器。

### 3. 部署

```bash
yarn build
```

呢個命令會將成個專案複製去 `deploy/tools/3dtext/`。都可以直接將倉庫根目錄上傳去靜態伺服器，頁面唔使構建產物都行得通。

## 技術棧

- 原生 HTML / CSS / ES Modules
- Three.js：3D 渲染、建模、燈光、相機控制等
- MDUI 2：UI 控件同訊息條
- TypeScript 只用嚟寫測試同工具腳本，唔參與運行時

用緊或者開發時遇到問題，歡迎開 Issue，多謝支持！

## 授權條款

MIT License
