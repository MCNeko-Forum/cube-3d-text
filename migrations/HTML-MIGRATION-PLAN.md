# Cube 3D Text 普通 HTML 化计划

## 完全零构建原生重写阶段

- 用户决策：不保留 Vite/React 运行时兼容层，项目根目录原样上传即可运行。
- 静态壳：`index.html` 不再引用 `vite-entry-*.js/css`，加载本地 MDUI CSS/JS、图标字体、`app.css`、i18n、`app.js` 与 `app-shell.js`。
- 原生控制器：`static/js/app-shell.js` 接管文字/材质/相机、标签页、预设、导入导出、截图、恢复工作区、自动保存与 render 模式 API。
- 原生核心模块：`workspace.js`、`presets.js`、`preset-materials.js`、`title-render.js`、`material-loader.js`、`static-url.js`、`skill-docs.js` 已移植；i18n 补全 `de`。
- 构建脚本：移除 `vite.config.ts`、`vite-entry.html`、`scripts/copy-dist-assets.mjs` 与 Vite 产物；`package.json` 的 `build` 改为无 Vite 打包脚本。
- 子路径：保留 `/static/js/clarity.js` 站点根共享脚本；`scripts/build-subdir.mjs` 复制完整 `static/assets` 且不破坏 clarity 路径。
- 部署路径：线上为仓库根目录直传，纹理与叠加预览实际位于 `public/materials`、`public/overlay-preview`；运行时统一改为按 `public/...` 相对 `baseURI` 解析，`build-subdir.mjs` 也输出 `public/` 结构，避免子路径下 404 拿到 HTML 导致材质解析失败。
- 滚动与字体：右侧设置面板滚到底后允许滚动链带动整页（`overscroll-behavior-y: auto`）；远程字体表拆到 `scene/remote-fonts.js`，字体下拉与加载器共用，恢复喵块体、思源黑体、YurukaStd 等 11 个可选字体。
- 语言按钮：改用 MDUI Tooltip 并移除 `title` 属性，避免原生提示与组件提示同时出现；`data-i18n-param-name="current"` 会解析成当前语言名并随语言切换更新。
- 工具栏响应式：`app-shell.js` 按按钮实际换行情况写入 `data-label-mode`，完整文字 → 简短文字 → 单图标逐级缩略，窗口尺寸和语言切换都会重新测量。
- 首屏闪字修复：与参考项目一致，`mdui.global.js` 在 `head` 同步加载，组件在首次渲染前完成升级，菜单/对话框文字不再整段闪出；`i18n.js` 支持 `data-i18n-param-*`，静态标签不会先显示 `文字{index}`。
- 加载优化：所有词典补 `de: Deutsch`；CSS/JS 统一放到 `head`，i18n 与模块并行预加载；`three.core.js`/`three.module.js` 压缩到约 766KB；叠加纹理与 GLTF/OBJ/STL 导出器改为按需加载；默认字体先加载 `static/assets/font-lite` 常用字子集快速出字，再后台加载完整字体静默重绘；完整字体 JSON 写入 Cache Storage；图标字体加 `data-icon-font`，未就绪前隐藏图标文字避免连字闪烁。
- 样式对齐线上：顶栏只保留语言与相机按钮；右栏为「标签 → 删除当前文字 → 设置面板」，移除画布下方按钮行；叠加效果默认收起；MDUI 主色使用静态 `#ff9800` 配色变量（与 React 版 `setColorScheme` 结果一致，避免 WebKit tooltip 异常）；`build-subdir.mjs` 补回 `static/css` 复制。
- 验证：`npm test` 15/15 通过；`npx playwright test --reporter=list --workers=1` 三浏览器 36/36 通过；WebKit overlay 预览用例改为等待画面实际变化，且全局等待 `cubeScene` 挂载；`tests/theme.test.ts` 改为校验原生 i18n JSON；`node scripts/build-subdir.mjs` 重新生成部署目录，`clarity.js` 保持 `/static/js/clarity.js`，部署 HTML 无 Vite/React bundle 引用。

## 目标与边界

目标是把当前 Vite + React + TypeScript 项目改造成参考仓库 `D:\repos\mc-skin-wallpapers-creator` 那种普通静态站点：

- 根目录直接放 `index.html`，浏览器访问真实 HTML 外壳。
- 逻辑放在 `static/js/`，样式放在 `static/css/`，静态资源放在 `static/` 下。
- 本地开发只跑 `node server.js`，由 Express 直接服务仓库根目录，不再启动 Vite dev server。
- 保留 mkcert HTTPS 和 HTTP 自动跳转 HTTPS。
- 不使用构建步骤、不使用打包器、不使用 import map、不使用 module worker，按 Chrome 85 / Firefox 79 / Safari 14.1 的基线设计。

这里的“普通 HTML”采用严格定义：源码不再依赖 Vite、TSX/JSX 编译或 React 运行时，浏览器可直接执行 `static/js` 中的原生 ES 模块。若只想继续用 React/TSX 并输出静态文件，则只是“预构建静态 dist”，不符合本计划目标，可作为回退路线保留。

## 参考仓库结构

`D:\repos\mc-skin-wallpapers-creator` 的关键形态：

- `package.json` 只有 `express` 依赖和 `dev: node server.js`，没有 Vite、Rollup、TypeScript 构建。
- 根 `index.html` 直接写 MDUI 组件和页面结构。
- `head` 通过 CDN 加载 MDUI CSS / JS：
  - `https://cdn.jsdmirror.com/npm/mdui@2.1.4/mdui.css`
  - `https://cdn.jsdmirror.com/npm/mdui@2.1.4/mdui.global.js`
- `static/js/app.js` 是原生 ES 模块入口，内部以相对路径 import 多个模块。
- `server.js` 用 `express.static(root)` 服务真实文件，并在本地用 mkcert 启动 HTTPS；HTTP 端口 301 到 HTTPS。

本项目的 HTML 化应复用这个外壳模式，而不是把 Vite 打出来的 `dist/index.html` 当成源码。

## 现状盘点

当前项目关键文件：

- 构建与入口：`package.json`、`vite.config.ts`、`index.html`、`server.js`、`src/main.tsx`
- UI：`src/App.tsx`、`src/language.tsx`、`src/components/*`、`src/contexts/*`
- 3D：`src/components/ThreeCanvas.tsx`、`src/components/ThreeScene.tsx`、`src/components/Text3D.tsx`
- 工具：`src/utils/*`，包括字体、几何、材质、序列化、导出、渲染标题等
- Vite 专属写法：
  - `src/utils/remoteFonts.ts`：`import FontWorker from "./fontWorker?worker"`
  - `src/App.tsx`：`SKILL.md?raw`、`zh-CN.md?raw`、`ja-JP.md?raw`
  - `src/main.tsx`：直接 import `mdui/mdui.css`、`mdui`、`./index.css`
  - 所有 TS/TSX 与裸包名 import 依赖 Vite 解析和编译
- 静态资源：`public/icon`、`public/materials`、`public/overlay-preview`
- 资料文件：`skills/cube-3d-text/SKILL.md` 及多语言版本、根目录散落的说明文档

当前代码规模约 41 个源文件、约 1 万行 TS/TSX。严格改成原生 HTML/JS 不是简单配置调整，而是按模块逐步重写。

## 推荐目标项目结构

建议迁移后结构如下：

```text
cube-3d-text/
  index.html
  404.html（可选，与参考仓库一致）
  server.js
  package.json
  static/
    css/
      style.css
    js/
      app.js
      core/
        state.js
        events.js
        i18n.js
        storage.js
      scene/
        scene.js
        camera.js
        text-geometry.js
        export.js
      ui/
        panels.js
        font-selector.js
        material-panel.js
        color-picker.js
      worker/
        font-worker.js
      vendor/
        three.module.js
        opentype.js
        localforage.min.js
        woff-lib.js
        clipper-lib.js
        three-csg-ts.js
        exporters/
    md/
      SKILL.md
      zh-CN.md
      ja-JP.md
    icon/
    materials/
    overlay-preview/
  migrations/
    HTML-MIGRATION-PLAN.md
```

目录映射原则：

- `src/components/*` 按职责拆到 `static/js/ui/` 和 `static/js/scene/`。
- `src/contexts/*` 不再使用 React Context，改成 `static/js/core/state.js` 中的普通状态对象、发布订阅和 DOM 更新函数。
- `src/language.tsx` 改造成 `static/js/core/i18n.js` 和 JSON 词典；保留 `data-i18n` 标记，由 JS 统一替换文本。
- `src/utils/*` 逐个去掉 TS 类型和 Vite 专属导入，改为原生 ES 模块。
- `public/materials`、`public/overlay-preview`、`public/icon` 原样移动到 `static/` 对应目录。
- `skills/cube-3d-text/SKILL.md` 及多语言版本复制到 `static/md/`，由 `fetch` 加载。
- `fontWorker.ts` 改为无 import 的 classic worker；如需复用打包后的第三方代码，先将 `woff-lib` 和 `ttfConverter` 相关逻辑预置为 worker 可加载的 IIFE/内联脚本。

## 依赖替换方案

| 当前依赖/写法 | 迁移方案 | 说明 |
| --- | --- | --- |
| React 19 + `createRoot` | 删除，改原生 DOM 渲染 | React 19 没有适合本方案的 UMD 构建；保留 React 基本仍需 JSX 编译和打包 |
| TSX/JSX | 原生 HTML 模板 + `document.createElement` | 大面板可先写好静态 HTML，JS 只负责显隐、值和事件 |
| Vite | 删除 dev/build 相关脚本 | `package.json` 只保留 Express 和测试脚本 |
| `?raw` markdown | `fetch('./static/md/xxx.md')` | 与语言切换、复制技能文本逻辑对接 |
| `?worker` | `new Worker('./static/js/worker/font-worker.js')` | 使用 classic worker，避免 module worker 兼容问题 |
| `mdui/mdui.css` + `import 'mdui'` | HTML `<link>` + `<script src="mdui.global.js">` | 参考仓库模式，组件在业务脚本前定义 |
| `setColorScheme` / `snackbar` | 全局 `mdui.setColorScheme` / `mdui.snackbar` | `mdui.global.js` 暴露全局对象 |
| `@react-three/fiber` / `drei` | 原生 Three.js 场景 | 用 `THREE.WebGLRenderer`、`Scene`、`PerspectiveCamera`、`OrbitControls` 等替代 |
| `three-stdlib` exporters | 本地 vendor 模块或 `three/examples/jsm` 副本 | 避免运行时裸模块导入 |
| `opentype.js` / `woff-lib` / `clipper-lib` | 下载预构建浏览器版到 `static/js/vendor/` | 不用 CDN 的裸模块入口 |
| `localforage` | vendor UMD 或原生 IndexedDB | 若只需少量缓存，优先原生 IndexedDB |
| TypeScript 类型 | 删除类型注解，转为 JSDoc（可选） | 浏览器不直接执行 TS |
| CSS import | HTML `<link rel="stylesheet">` | 参考仓库放在 `head` 中 |

## 本地服务器改造

`server.js` 当前服务 `dist`，应改为参考仓库模式：

1. `app.use(express.static(root))` 直接服务仓库根目录。
2. 根路径 `/` 和 `/index.html` 返回真实根 `index.html`。
3. 保留 `/static/**`、`/materials/**`、`/overlay-preview/**` 等实际目录路径，或统一迁到 `/static/**` 后只服务真实文件。
4. 保留 mkcert 路径：
   - `D:\mkcert\localhost.pem`
   - `D:\mkcert\localhost-key.pem`
5. HTTP/HTTPS 端口保持接近且避开禁用端口；当前 `9667/9668` 可保留，若需对齐参考仓库也可使用 `5172/5173`。
6. HTTP 服务始终 301 到 HTTPS，`/__playwright_ready` 保持返回 200。

禁止继续让 `server.js` 依赖 `dist`：普通 HTML 化后 `dist` 不再参与运行。

## 分阶段实施步骤

### 阶段 0：建立可对照基线

1. 保留当前 Vite 版本可运行，记录现有功能和截图。
2. 用当前版本跑一次构建与 E2E，确认基线。
3. 在 `migrations/HTML-MIGRATION-PLAN.md` 记录改造范围，不立即改业务代码。

### 阶段 1：服务器与外壳

1. 修改 `server.js` 为直接服务仓库根目录。
2. 新增根 `index.html` 外壳，加载 CDN MDUI、本地样式、原生 ES 模块入口。
3. 配置 `package.json` 的 `dev` 为 `node server.js`，移除 Vite 专属构建依赖的计划项。
4. 验证 HTTPS 首页能打开，MDUI 组件已定义，控制台无裸模块 import 错误。

### 阶段 2：基础运行时

1. 建立 `static/js/core/state.js`、`events.js`、`i18n.js`、`storage.js`。
2. 将 `language.tsx` 的词典拆成 JSON，保留现有语言代码：`zh_hans`、`zh_meme`、`zh_hant`、`yue`、`lzh`、`ja`、`ko`、`en_us`、`ru`、`id`。
3. 将 `MessageContext` 的 snackbar/消息能力改为全局 `mdui.snackbar` 封装。
4. 将工作区保存/读取、导入导出从 `workspaceIO.ts` 改为普通模块。

### 阶段 3：静态资源和 Worker

1. 将 `public` 资源迁到 `static/`，同步所有 URL。
2. 将技能 Markdown 迁到 `static/md/`，替换三个 `?raw` import 为 fetch。
3. 将 `fontWorker.ts` 改为 `static/js/worker/font-worker.js`，使用 classic worker。
4. 将 `remoteFonts.ts` 改为普通模块，内部通过 `new Worker(...)` 创建字体转换 worker。
5. 验证远程字体解析、缓存、按需下载和错误提示。

### 阶段 4：Three.js 场景原生化

1. 用 `THREE.WebGLRenderer` 替换 Canvas 内的 R3F 渲染循环。
2. 用 `OrbitControls` 替换 drei 的相机控制。
3. 用现有 `textGeometry.ts` / `offsetShape.ts` / `textMaterial.ts` 逻辑重构为纯函数模块。
4. 用 Three.js exporters 替换 R3F 侧导出的 GLB/GLTF/OBJ/STL。
5. 验证截图导出、透明背景、材质预览、相机设置。

### 阶段 5：面板和交互重写

1. 按现有 `TextSettingsPanel`、`TextSettingsMaterialPanel`、`TextSettingsOverlayPanel`、`SceneAndCameraSettingsPanel`、`FontSelector`、`Position3DControl` 逐一转成 HTML 模板 + JS 控制器。
2. 使用 MDUI Web Components 重构按钮、滑块、选择框、对话框、菜单、Snackbar。
3. 所有状态读写集中在 `state.js`，避免 DOM 直接散落修改业务状态。
4. 验证导入/导出工作区、预设、材质、纹理上传、复制技能文本。

### 阶段 6：兼容与回归

1. Chrome 85、Firefox 79、Safari 14.1 验证 ESM、Worker、Canvas、WebGL、Clipboard、`URL.createObjectURL`。
2. 不使用 import map、top-level await、module worker；如必须使用新 API，提供降级。
3. 更新 Playwright 配置，从访问 Vite dev server 改为访问 `https://localhost:9668`。
4. 跑 `npm test` 与 E2E，补齐迁移后缺失的断言。
5. 删除 Vite 配置、TS 配置、`src`、旧 `dist` 内容；保留迁移前备份直到验收通过。

## 验收标准

- 根目录 `index.html` 是真实页面，不引用 `dist/assets/*`。
- 本地执行 `node server.js` 后，HTTPS 正常打开，HTTP 自动跳 HTTPS。
- 浏览器直接请求 `static/js/app.js` 可读，所有模块路径为相对路径或同源绝对路径。
- 无 `?raw`、`?worker`、裸包名 import、TSX 文件参与运行。
- 核心功能不回退：字体选择、3D 文字预览、材质/贴图、相机控制、PNG 截图、JSON 工作区导入导出、GLB/GLTF/OBJ/STL 导出、技能文本复制。
- 三项目标浏览器可运行；IE11 不作为必须目标。
- 测试通过：`npm test`、`npm run lint`（若保留 ESLint 配置）、Playwright E2E。

## 风险与回退

1. **工作量风险**：约 1 万行 TSX 不能用配置转换完成，R3F 场景和面板状态是最大工作量。
2. **视觉回退风险**：MDUI React 版与 Web Component 版 API 不同，需要逐项核对；涉及 MDUI 时使用 MCP `mdui` 查询组件用法。
3. **Worker 依赖风险**：`woff-lib`、`ttfConverter`、`clipper-lib` 需准备浏览器可直接加载的副本，classic worker 不能依赖 Vite 打包。
4. **浏览器兼容风险**：Safari 14.1 对部分 ESM/Worker/Clipboard API 支持有限，必要时提供 `execCommand('copy')` 降级。
5. **SSL 本地测试风险**：mkcert 证书路径固定，换机器需要重新生成或调整配置；不能使用禁用端口。
6. **回退策略**：每阶段单独提交，旧 Vite 版本保留到阶段 6 验收后再删；若某阶段阻塞，可回到“预构建静态 dist”路线，即保留源码构建但部署普通静态文件。

## 建议执行顺序

优先做阶段 0、1、3，因为服务器外壳、静态资源和 Worker 的改动风险最低；随后做阶段 2；最后集中处理阶段 4、5。阶段 4 和 5 是主要重写工程，应在每个模块完成后立即用浏览器验证，不要一次性全量替换。

## 当前实施进度（2026-11-28）

- **阶段 0 已完成**：确认当前 Vite + React + TSX 基线，记录迁移计划和回退路线。
- **阶段 1 已完成**：`server.js` 改为直接服务仓库根目录；根 `index.html` 成为真实 HTML 外壳；`build` 后自动把 Vite 产物同步到 `static/assets` 并更新 HTML 引用。HTTPS 9668 / HTTP 9667 跳转、mkcert、页面渲染均已验证。
- **阶段 3 已完成（关键项）**：
  - 技能文档从 `?raw` 导入改为 `fetch('/md/...')`，新增 `src/utils/skillDocs.ts`，构建脚本复制 markdown 到 `static/md/`。
  - 字体 worker 从 Vite `?worker` 改为独立 classic worker：构建脚本用 esbuild 把 `src/utils/fontWorker.ts` 打成 `static/assets/font-worker.js`，`src/utils/remoteFonts.ts` 改用 `new Worker('/static/assets/font-worker.js')`。
  - `server.js` 增加 `/static` 与 `/md` 静态路由。
  - 已验证首页 200、页面正常渲染、控制台无错误、worker 与 markdown 均可访问。
- **阶段 2 基础运行时已完成**：从 `src/language.tsx` 自动生成原生词典 `static/js/i18n/dictionaries.js`；新增 `static/js/i18n/index.js`（语言检测、Cookie/localStorage/URL 同步、翻译函数、语言切换事件）、`static/js/core/events.js`、`static/js/core/store.js`、`static/js/core/storage.js`、`static/js/core/message.js` 和入口 `static/js/app.js`。入口已在根 `index.html` 加载，`window.cubeApp` 暴露 i18n/store/message/events 供渐进迁移使用；`build` 脚本已接入词典自动生成。浏览器验证：原生模块加载成功，语言从 `yue` 切换到 `en_us` 后，`aiSkill.title` 翻译、`html.lang`、`data-font-lang` 和 store 状态均正确更新。
- **阶段 4 基础场景已完成（原生化能力就绪）**：
  - 新增 `scripts/build-three-vendor.mjs`：把 three 核心作为无依赖 ESM 复制到 `static/js/vendor/three/three.module.js`（含 `three.core.js`），把 addons（OrbitControls、BufferGeometryUtils、FontLoader、GLTF/OBJ/STLExporter）及纯逻辑工具（textGeometry、textMaterial、offsetShape、renderTitlePng，原 TypeScript 源码）用 esbuild 打包成 ESM，并把裸模块 `three` / `three/examples/jsm/...` 重写为静态路径；已纳入 `build`。
  - 新增 `static/js/scene/cube-scene.js`：原生 `CubeScene` 类，复刻 R3F 场景的相机配置（perspective/orthographic、FOV/zoom/userZoomFactor）、OrbitControls、按法线分组的六面材质、几何生成与描边、渲染循环、截图、GLB/GLTF/OBJ/STL 导出；通过 `window.cubeSceneApi.mount()` 按需加载。
  - 为避免 Vite 扫描原生模块，`index.html` 改为运行时动态插入 `/static/js/app.js`。
  - 浏览器验证：`cube-scene.js` 成功加载，`CubeScene` 挂载成功并生成 WebGL canvas，控制台无模块解析错误。
- **阶段 4 场景接线已完成**：
  - 关键修复：阶段 1 把根 `index.html` 改成引用构建产物后，`vite build` 误把旧 bundle 当入口，导致阶段 2 起 `src/` 修改未被编译。新增专用构建入口 `vite-entry.html`（引用 `/src/main.tsx`），`vite.config.ts` 的 `rollupOptions.input` 指向它；`scripts/copy-dist-assets.mjs` 改为匹配 `vite-entry-*` 产物并同步 HTML 引用。修复后构建从 462 个模块编译，bundle 由 2.2MB 降到 1.2MB（R3F 已移除）。
  - 新增 `src/native/fontBridge.ts`：把 ThreeScene hooks 版字体逻辑抽成纯函数（内置/远程/自定义字体、CSS 字体子集、缓存），打包为 `static/js/scene/font-bridge.js`。
  - `CubeScene` 补齐异步 `setTexts`（内置字体加载、globalTextureYOffset、loadToken 竞态保护）、`clearTexts`、`waitForReady`、`renderPng`（复用 `renderTitlePng`）。
  - 新增 `src/components/NativeCanvas.tsx`：React 兼容层，接口对齐 `ThreeCanvasHandle`（takeScreenshot/resetCamera/exportScene/renderPng），内部等待 `window.cubeSceneApi` 就绪后挂载原生场景；`App.tsx` 已把 `<ThreeCanvas>` 换成 `<NativeCanvas>`，只需改 import。
  - 浏览器验证：页面自动挂载原生场景，2 个文字网格、字体就绪、1 个 WebGL canvas、无控制台错误；`renderPng` 返回 `image/png` 7633 bytes；正交/透视相机切换与 reset 正常。
- **阶段 5 基础 + 首个面板已完成**：
  - 新增 `static/js/core/panel-state.js`（集中状态总线 + actions）和 `static/js/core/dom.js`（`$`、`el`、`setVariant`、`bindI18n` 等原生 DOM 工具，参考 mc-skin-wallpapers-creator）。
  - 新增 `static/js/panels/overlay-panel.js`：原生 overlay 选择面板，复刻 `TextSettingsOverlayPanel.tsx`，通过 `mountOverlayPanel(el, { overlay, onChange })` 驱动，支持 `setOverlay`/`dispose`/语言重渲染。
  - 新增 `static/js/app.js` 的 `window.cubePanelApi.mountOverlayPanel()` 按需加载入口。
  - 新增 React 兼容层 `src/components/NativeOverlayPanel.tsx`，`TextSettingsPanel.tsx` 已把 `<TextSettingsOverlayPanel>` 换成 `<NativeOverlayPanel>`。
  - `scripts/build-three-vendor.mjs` 增加 `src/utils/overlay.ts` 打包，供原生面板共享内置 overlay 列表。
  - 浏览器验证：面板渲染 8 个按钮（无 + 7 种效果），默认"无"为 filled，点击正确回调 `overlay.highlightTop`，`setOverlay` 正确切换选中态。
  - 剩余面板（文字设置、材质、Position3DControl、相机设置）已在后续批次完成，见下方记录。
- **阶段 5 第二批完成（颜色选择器 + 字体选择器）**：
  - 新增 `static/js/panels/color-picker.js`（复刻 ColorPickerPopover，原生 `<input type=color>`）与 `static/js/panels/font-selector.js`（复刻 FontSelector，用 `mdui-select` + `mdui-menu-item`，保留许可徽标/删除/上传按钮）。
  - `scripts/build-three-vendor.mjs` 增加 `src/utils/fonts.ts` 打包，供原生字体选择器共享 `getFontDisplayName` 与许可信息。
  - `window.cubePanelApi` 增加 `mountColorPicker` / `mountFontSelector`。
  - 新增 React 兼容层 `src/components/NativeColorPicker.tsx`、`src/components/NativeFontSelector.tsx`；`TextSettingsMaterialPanel.tsx`（3 处 ColorPicker）、`TextSettingsPanel.tsx` 与 `SceneAndCameraSettingsPanel.tsx`（FontSelector）均已替换。
  - 浏览器验证：颜色选择器显示 `#ff0000`、选择回调 `#00ff00`、`setColor` 切到 `#0000ff` 正常；字体选择器渲染 2 个菜单项、选中 `Minecraft Ten`、切换回调 `Test Font`、`setValue` 回切正常。
- **阶段 5 剩余面板已完成（位置 / 相机 / 材质 / 文字设置组合器）**：
  - 新增 `static/js/panels/position-control.js`：原生三轴位置控件，支持数字输入与前缀拖拽（`deltaY * 0.1`，按 step 取整、按轴范围 clamp）；兼容 `onPositionChange` 与 `onChange`。
  - 新增 `static/js/panels/camera-settings.js`：原生字体卡片 + FOV 滑杆/数字输入；FOV 输入为 `0` 时切换为正交相机，非 0 为透视相机，并保留 zoom。
  - 新增 `static/js/panels/material-panel.js`：原生七面材质主面板，支持颜色/渐变/图片模式、JSON 导入导出与分享链接序列化。
  - 新增 `static/js/panels/material-presets.js`：原生材质预设网格，支持加载/选中/错误态。
  - 新增 `static/js/panels/text-settings.js`：原生文字设置组合器，整合文本输入、字体选择、位置控件、8 个数值字段、材质 tabs 与 overlay 折叠区。
  - `scripts/build-three-vendor.mjs` 增加 `materialSerializer.ts` 打包，供原生材质面板共享序列化逻辑。
  - `window.cubePanelApi` 补齐 `mountPositionControl` / `mountCameraSettingsPanel` / `mountMaterialPanel` / `mountMaterialPresets` / `mountTextSettingsPanel`。
  - 新增 React 兼容层 `src/components/NativeCameraSettingsPanel.tsx`、`src/components/NativeTextSettingsPanel.tsx`，内部用 `useFonts()` / `useMaterials()` 获取依赖；`App.tsx` 已把 `<SceneAndCameraSettingsPanel>` 和 `<TextSettingsPanel>` 替换为原生 wrapper。
  - 关键修复：所有 Native wrapper 对 `cubePanelApi` 的读取改为循环重新读取全局对象，并对 `async` mount 入口 `await` 返回值，避免 React 侧把 Promise 当 handle 导致 `setState`/`dispose` 报错。
  - 浏览器验证：`https://localhost:9668/` 下原生文字设置面板正常挂载（29 个 input、字体/位置/材质/overlay 区块齐全）；文字输入、数值字段、位置输入与折叠区回写正常；相机对话框原生面板挂载正常，FOV 改成 0 后提示与场景切换为正交；控制台无报错。`npm run build` 通过。
- **阶段 6 已完成（多浏览器兼容与 E2E 回归）**：
  - 兼容修复：`src/index.css` / `src/App.tsx` 将 `mdui-card:has(.canvas-toolbar)` 换成显式 `.stage-card` class，去掉 Safari 14.1 不支持的 `:has()`；静态扫描确认无其它目标浏览器不支持的 JS/CSS 语法。
  - `playwright.config.ts` 加入 chromium / firefox / webkit 三个 projects，统一 `?lang=` 语言参数、`timeout: 60s`、`workers: 2` 以稳定 WebKit。
  - 新增 `tests/native-panels.spec.ts`：覆盖原生文字输入/数值回写、位置输入与折叠区、相机 FOV=0 切正交、canvas 与 `cubePanelApi` 挂载，三浏览器均通过。
  - 修复标题渲染跨浏览器差异：`src/utils/renderTitlePng.ts` 在渲染前显式 `updateMatrixWorld(true)` 并临时把 renderer 的 pixelRatio 设为 1、锁定目标尺寸，修复 WebKit 下文字放大/裁切；`src/components/NativeCanvas.tsx` 的 `renderPng` 支持同步传入 texts/font，避免状态竞态；`App.tsx` 渲染标题时传入 prepared 数据。
  - 调整 `tests/title-render.spec.ts`：用 `?lang=` 替代 localStorage，非 Chromium 不申请剪贴板权限、用 dispatchEvent 规避 WebKit shadow DOM 点击超时，MDUI dialog 直接设置 `open=false`。
  - 验证：`npm run build` 通过；`npx playwright test --reporter=list` 在三浏览器共 **18 passed**，另含 12 个 node 单测全部通过。
- **迁移后缺失资源恢复已完成**：
  - 修复首页资源：`index.html` 重新加载 Google Material Symbols 图标字体（`link[data-icon-font]`），并新增 `/static/js/icon-font.js` 做加载检测与自动重试。
  - 修复 MDUI 冲突：不再加载 `mdui.global.js`，避免与 React bundle 内已注册的 MDUI custom elements 重复 `define` 导致页面 crash；改为在 `src/main.tsx` 把 bundle 内的 `snackbar` 暴露到 `window.mdui.snackbar`，原生 `static/js/core/message.js` 可直接复用。
  - 修复多语言桥接：`src/language.tsx` 的 `setLanguageSafe` 在 React 切换语言时同步调用 `window.cubeApp.setLanguage(code)`，让原生 i18n、消息条和面板语言一起更新。
  - 新增 `tests/restored-assets.spec.ts`：三浏览器验证图标字体 link/节点、`window.mdui.snackbar`、`cubeApp.message.success` 生成 `mdui-snackbar`、React/原生语言同步、`/materials/index.json` 可加载、控制台无报错。
  - 验证：`npm run build` 通过；`npx playwright test tests/restored-assets.spec.ts --reporter=list --workers=1` 三浏览器 3/3 通过；`npx playwright test --reporter=list` 全量回归三浏览器 **21 passed**，另含 12 个 node 单测全部通过。

- **迁移后原生面板缺陷修复已完成**：
  - 位置字母不显示/空框：MDUI `mdui-text-field` 的真实 input 在 shadow DOM，light DOM `<input>` 不会被使用。位置控件改为 `value` + shadow `input` 事件，X/Y/Z 字母放进 `slot="prefix"` 的 `.drag-axis`；内容框和 8 个数值框也改用 `mdui-text-field`，并补回前缀拖拽 title 的多语言更新。
  - 位置输入 blur 后 MDUI `setTextareaHeight()` 读 undefined：`text-settings.setState` 在外部状态变化时整体 `render()`，MDUI 组件在 `updateComplete` 等待期间被移除导致内部 `inputRef` 失效。改为就地更新受控字段（`content-field.value`、位置 `setValues`、数值 slider/input），不再整体重建 MDUI 组件。
  - 字体选择无效：根因是 `displayFontValue` 是 mount 时的常量，用户选中字体后 React 回写 `setState` 又把值重置为 `global`。改为 `displayFontValue()` 动态读取最新 `fontId`；`mdui-select.value` 挂载后再赋值并 `requestAnimationFrame` 重设；关闭 shadow 内 `mdui-dropdown`，避免菜单残留。
  - 切换语言文字不刷新：i18n 全局监听从 `[data-i18n]` 扩展到 `[data-i18n-attr]`（文字和 label 属性都更新）。字体选项就地刷新时按 `value` 精确匹配，修正了 `global` 选项占用一位导致字体名整体错位一行的 bug。
  - 内置纹理不显示/加载慢：`NativeTextSettingsPanel` 用 refs 保存材质/字体最新状态，async mount 完成后 `setMounted` 重新同步；`material-presets.setState` 兼容 `collections/materialCollections`、`loadedMaterials` 与 `isLoading` 等键名；加载态显示 `mdui-circular-progress`，错误态支持重试。浏览器验证 `/materials/*` 全部 200，19 个预设卡片稳定出现，约 1.6 秒完成。
  - 自定义纹理样式：原生材质面板按 React 版类名/结构重写（`.material-actions`、`.section-collapse.material-face`、`.face-field`、`.face-swatch`、`.color-row`、`.image-upload-row`、`.image-preview`），6 个面 + 描边、颜色/渐变/图片模式、JSON 导入导出齐全，页面截图确认样式正常。
  - "字符不支持"消息条丢失：原生 `cube-scene.js` 从移植起没有把几何体 `userData.unsupportedChars` 传出到 React 层（迁移前由 Text3D 读取并弹条）。修复：`setTexts` 收集所有几何体的 `unsupportedChars`，通过新增 `onUnsupportedChars` 回调传出；`NativeCanvas.tsx` 用 `appMessage.warning(gLang('customFont.unsupportedChars', { chars }))` 弹条，并复刻原版"同一组字符只提示一次、清空后重置"的去重逻辑（`lastUnsupportedRef`），mount 与 effect 两处 setTexts 都接入。新增 e2e 断言（输入 😀 后消息条出现），三浏览器全过。
  - 全角空格显示方块：`src/utils/textGeometry.ts` 与原生 `static/js/scene/text-geometry.js` 的几何体生成只把普通空格 `" "` 当空格，全角空格 U+3000、`\u00A0` 等 Unicode 空白会走字形查找→缺失→占位方块分支。修复：新增 `isWhitespaceChar(char) = /\s/.test(char)`，三处几何体函数（3D/outline/2D）统一用它判断空白，宽度按 spacingWidth 计、不生成占位几何体；字体加载的 `neededChars`/`fontLoadKey` 也过滤空白字符，避免无谓的"字体不支持"警告。新增 node 单测（普通空格 vs 全角空格宽度/顶点数一致、且明显少于方块占位符）。
  - "渲染中"转圈遮罩丢失：`static/js/scene/cube-scene.js` 从移植起就缺少迁移前 ThreeScene 的 `onLoadingChange` 通知链，NativeCanvas 也没有遮罩 DOM。修复：`cube-scene.js` 的 `setTexts` 开头按字体集合是否变化判断 `fontChanged`（首次挂载不闪），调 `onLoadingChange(true, fontChanged)`；字体加载后、几何体构建前插两帧 rAF 让遮罩先绘制；构建完成后再等两帧才 `onLoadingChange(false)`，用 `loadToken` 让旧批次不误关遮罩。`NativeCanvas.tsx` 复刻 ThreeCanvas 的 200ms debounce（切字体 immediate 立即显示），渲染 `.canvas-rendering` 遮罩（复用现有 CSS + 多语言 key `rendering`），卸载时清理 timer。测试新增断言（切字体时遮罩出现、加载完消失），三浏览器全过。
  - 横屏预览出现滚动条：根因是 `renderer.setSize(width, height, false)` 第三参数为 false 时不更新 canvas 的 CSS 尺寸，canvas 显示尺寸退回 drawing buffer（容器尺寸 × devicePixelRatio），高 DPI / 横屏下大于容器，配合 `.canvas-wrap { overflow: auto }` 就出现横竖滚动条。修复：`cube-scene.js` 的 `resize()` 里显式设 `canvas.style.width/height = '100%'`、CSS 的 `.canvas-wrap` 改 `overflow: hidden` 并让 canvas 100% 填充；测试新增横屏断言（scrollWidth/Height ≤ clientWidth/Height、canvas 尺寸贴合容器），三浏览器全过。
  - 展开叠加效果折叠区导致纹理显示"加载材质中..."：展开折叠会整体 `render()`，而 render 用的是 mount 时的 `options.materialsLoading/materialCollections/loadedMaterials/materialsError/fontsMap` 快照，材质异步加载完成后的最新状态只在 `setState/setOptions` 里转发给子面板，没保存进变量。修复：在 text-settings.js 用可变变量保存这些状态，`render()` 用最新值，`setState/setOptions` 同步更新变量；测试新增断言（展开折叠后仍 19 个预设、无"加载中"文案），三浏览器全过。
  - 叠加效果预览不变化：选了叠加效果后选中态正常但 3D 预览没变化。根因是原生 `static/js/scene/cube-scene.js` 从移植起就缺失 React `OverlayHelper` 的渲染逻辑——React 版靠 `createTextShapes2D` + `builtinOverlayRenderers` 的 renderer 把叠加画到 canvas 纹理贴在文字正面，原生场景根本没实现。修复：在 cube-scene.js 新增 `findOverlayRenderer` + `createOverlayMaterial`，用 `document.createElement('canvas')` 画叠加、`THREE.CanvasTexture` 做贴图，clone 文字 geometry 的正面 mesh 贴叠加材质（`renderOrder=3`，material index 4 与 React 一致）；`setTexts` 在 `opts.overlay && item.content` 时生成 overlayMesh。测试新增 canvas `toDataURL` 快照对比断言（顶部高亮 vs 底部高亮），三浏览器全过。
  - 纹理预设勾/叠加效果选中态不更新：用户选红色渐变后颜色变了但勾还停在旧预设、叠加效果点不动。根因是 `text-settings.setState` 收到新的 `textOptions` 后只同步了位置/数值/字体/材质集合，没有把 `materials` 和 `overlay` 转发给子面板，导致业务值已变但子面板内部选中态仍是旧值。修复：保存 `materialPanelHandle`/`overlayHandle` 引用，`setState` 中把 `textOptions.materials` 转给 `materialPresets.setState` 与 `materialPanel.setMaterials`，把 `textOptions.overlay` 转给 `overlayPanel.setOverlay`；测试新增 `texture preset and overlay selection state stays in sync` 断言三浏览器全过。
  - 测试适配：`tests/native-panels.spec.ts` 的 `setInput` 改用 Playwright locator 穿透 MDUI shadow DOM；折叠区用 `:visible` 选择可见项；相机 FOV 定位 `.numeric-input input`，排除隐藏的 file input。
  - 测试稳健性：`restored-assets.spec.ts` 原先强制要求 `link[data-icon-font]` 一直在 DOM，但 `icon-font.js` 在字体加载失败时会移除原始 link 重试（webkit 偶发），导致假失败。改为检查真正目标：`iconFontLoaded` 为真且 `iconNodes > 0`。
  - 验证：`npm run build` 通过；删除临时诊断 `tests/diag-native.spec.ts`；完整回归 `npx playwright test --reporter=list --workers=2` 35 passed + 1 个 webkit 叠加快照项因并发资源竞争偶发失败（单 worker 重跑 `tests/native-panels.spec.ts --grep "texture preset and overlay"` 通过，确认假失败）；另有 15 个 node 单测全部通过；专项诊断确认切语言后无残留中文、无 pageerror，材质面展开切语言也正常。

### 迁移后原生实现差异补齐（对照 React 原版）

- 用户要求：对比 React 原版与原生静态实现，除「全局/工具链」里的最低浏览器要求外全部补齐；主题切换、工作区持久化、自定义字体生命周期、构建脚本同步策略、离线依赖等全局项不实现。
- 场景侧（`static/js/scene/cube-scene.js`）：
  - OrbitControls 缩放后 300ms debounce 回写 `userZoomFactor`（`onUserZoomChange`），`resetCamera()` 先 `controls.reset()` 再重建相机并同步外部状态；`createCamera` 恢复完整 PerspectiveCamera，并按 `referenceDistance × referenceFOV / fov` 计算距离。
  - `takeScreenshot()` 用 `computeScreenBoundingBox()` 裁剪内容区域，空场景弹 `sceneEmptyCannotScreenshot` 警告，下载名固定 `screenshot.png`；`exportScene()` 空场景判断 + try/catch，失败弹 `exportFailed`。
  - `stop()` 清 zoom debounce timer、移除 controls change 监听并 dispose controls、clearTexts、dispose geometry/material/texture、renderer.dispose、移除 canvas。
  - 描边几何体 `bevelEnabled=false` 对齐原版 Text3D。
  - 字体加载进度：`src/native/fontBridge.ts` 在 custom/http/builtin loader 里发 `onProgress('font loading'/'font success', type, key)`；`NativeCanvas.tsx` 加载超过 1 秒才提示成功/失败，并用同一 key 覆盖。
  - `renderPng` 的临时 `setTexts` 也接入 `onLoadingChange`/`onUnsupportedChars`/`onProgress`；临时 fallback 字体（`ThreeScene` 的 `isTemporaryFallback`）场景用 `suppressUnsupportedWarning` 语义抑制缺字提示。
- 面板侧：
  - `static/js/panels/material-panel.js`：图片模式四个滑杆标签改成 `repeat/repeat/offset/offset`；补回导出文件名 `mdui-dialog`（headline、esc/遮罩关闭、取消/确认、`data-i18n-attr`），挂到 body 并在 dispose 移除；补回分享按钮（序列化后生成 `#material=` 链接写剪贴板，成功/失败消息条）；图片上传加 Object URL 回退。
  - `static/js/panels/font-selector.js`：许可徽标包 `mdui-tooltip variant=rich`，`slot=content` 用 `gLang(tagTooltip)` 渲染富文本，语言切换同步刷新 chip 和 tooltip 内容。
  - `static/js/panels/camera-settings.js`：`showUploadButton` 从 false 改为 true，恢复相机面板的 `.ttf` 字体上传入口（与原版 `SceneAndCameraSettingsPanel` 一致）。
- 最低浏览器兼容（唯一实现的全局项）：Vite 8 默认 `baseline-widely-available` 目标是 chrome111/firefox114/safari16.4，高于要求。已在 `vite.config.ts` 显式设 `build.target: ['chrome85','firefox79','safari14.1']`；动态 `import()` 本身 Chrome 63/Firefox 68/Safari 11.1 已支持，无需额外降级。
- 验证：`npm run build` 通过（构建产物 `vite-entry-BAQknlR_.js` / `vite-entry-B1ict2Lj.css`）；`npx tsx --test tests/*.test.ts` 15/15 通过；删除临时 `tests/diag-native.spec.ts`；`npx playwright test --reporter=list --workers=2` 三浏览器 36/36 全部通过。

### 已修复问题

- **副标题默认位置与主标题相同**：旧 R3F 场景用 `opts.x/y/z` 定位，原生场景 `static/js/scene/cube-scene.js` 却优先使用恒为 `[0,0,0]` 的 `item.position`，覆盖了 `opts.y=8/-4` 的默认值。已改为与 R3F 一致，只读取 `opts.x/y/z`，并在 `tests/native-panels.spec.ts` 增加默认 y 坐标断言（主标题 8、副标题 -4）防回归。

### 标题与 SEO 多语言化

- 用户要求：标题改为「Minecraft3D标题生成器」，key 用 `seo` 前缀，做好多语言和 SEO 优化。
- `src/language.tsx`：11 种语言各加 `seo.title`/`seo.description`/`seo.keywords`（lzh_hans 由 lzh 简转派生，共 12 份词典）；提取脚本 `flatten` 自动展开为 `seo.title` 等扁平 key。
- `static/js/i18n/i18n.js`：`applyDocumentState()` 调 `applySeo()`，随语言更新 `document.title`、`meta[name=description]`、`meta[name=keywords]`、`meta[property=og:title]`、`meta[property=og:description]`，meta 不存在时自动创建。
- `index.html`：初始 `<title>` 从「Cube 3D 文字生成器」改为「Minecraft3D标题生成器」，补初始 description/keywords/OG meta 供首屏与爬虫抓取。
- 验证：构建通过（bundle `vite-entry-D6UZEr62.js`）；12 份词典 203 key；专项诊断确认 zh_hans/en_us/ja/lzh_hans 标题与 meta 随语言正确切换；单测 15/15、E2E 36/36 全过。

### 部署子路径黑屏修复

- 用户实际部署：直接打包 `D:\repos\cube-3d-text` 项目根目录并上传到 `https://www.mcneko.com/tools/3dtext/`，所以页面运行在子路径，项目里的 `public/`、`static/` 都原样位于该子路径下。
- 根因：旧 HTML 和部分运行时代码写死站点根绝对路径（`/static/...`、`/materials/...`、`/overlay-preview/...`、`/md/...`、`/vite.svg`）；线上会错误请求域名根目录而非 `/tools/3dtext/`，导致 bundle 与场景运行时没挂载，页面空白/黑屏。
- `index.html`：favicon、CSS、JS bundle 改为 `./` 相对路径；原生入口用 `new URL('static/js/app.js', document.baseURI).href`；`noscript` 的「更多工具」改 `../`。
- `cube-scene.js` 与 `build-three-vendor.mjs`：three 核心、addons、场景工具模块全部改为相对 `../vendor/three/...`、`./three.module.js` 等，避免根绝对路径。
- `remoteFonts.ts` / `font-bridge.js`：字体 worker 用 `new URL('static/assets/font-worker.js', document.baseURI).href`。
- 新增 `src/utils/staticUrl.ts`：统一按 `document.baseURI` 解析本地资源，并在无 DOM 的 Node 测试环境返回原路径。
- `src/utils/materialLoader.ts`：材质目录从 `/materials` 改为 `staticUrl('public/materials')`，匹配“上传项目根目录时 public/ 原样保留”的线上结构。
- `src/utils/overlay.ts`：叠加预览图改为 `staticUrl('public/overlay-preview/...')`。
- `src/utils/skillDocs.ts`：技能文档改为 `staticUrl('static/md/...')`。
- `src/App.tsx`：「更多工具」链接改为基于 `document.baseURI` 的上一级目录。
- `scripts/copy-dist-assets.mjs`、`scripts/build-subdir.mjs`：同步相对路径方案；`build-subdir.mjs` 不再把已经相对化的资源错误重写成站点根前缀。
- 验证：
  - 线上探测确认 `/tools/3dtext/public/materials/index.json`、`/tools/3dtext/public/overlay-preview/glass.png`、`/tools/3dtext/static/...` 为 200，`/tools/3dtext/materials/...`、`/tools/3dtext/overlay-preview/...`、`/tools/3dtext/vite.svg` 为 404。
  - `npm run build` 通过，bundle 更新为 `vite-entry-CG3DWt0r.js`，其中包含的资源路径均为 `public/materials`、`public/overlay-preview`、`static/md`。
  - `npx tsx --test tests/*.test.ts`：15/15 通过。
  - `npx playwright test --reporter=list --workers=2`：35/36 通过；唯一 chromium 缺字消息条超时在单 worker 复跑中三浏览器全过，属于已知并发假失败。
  - 本地 HTTPS `https://localhost:9670/tools/3dtext/` 子路径回归：`#root` 正常挂载 8 个子节点，canvas、场景 API、面板 API 均存在；64 个本地资源请求无 4xx，材质、叠加预览图、Markdown 文档、i18n 词典、字体 worker 主动探测均为 200。

### 已知问题（待最后修复）

- （无）

当前仍属于“普通 HTML 外壳 + 预构建静态资源”的过渡形态；完全去掉 React/TSX/构建还需要阶段 2、4、5。
