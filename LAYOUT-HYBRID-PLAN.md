# Cube 3D Text 布局融合计划

> 文档状态：方案草案  
> 日期：2026-11-26  
> 本次范围：只做计划与文档编写，**不修改任何代码** ฅ(´・ω・`)ฅ

## 1. 背景与目标

当前项目 `cube-3d-text` 已经完成 antd → MDUI 2 的迁移，并接入 Google Material Symbols Outlined、参考项目配色与参考项目式启动方式。之前的布局方向偏向“完全照搬” `D:\repos\mc-skin-wallpapers-creator`，但当前项目本身是 **3D 文字生成器**，与参考项目的 **MC 皮肤壁纸生成器** 在业务结构上不同。

本次计划的目标是把两者结合：

- **参考项目提供外壳布局语言**：sticky 顶栏、页面标题区、两栏 workspace、卡片面板、深色 MDUI 配色、页脚、对话框样式、响应式规则。
- **当前项目保留业务内核**：3D 预览、文字/字体/材质/位置/相机设置、截图导出、工作区导入导出、AI Skill、语言菜单、`?mode=render` 自动化渲染 API。
- **不做全盘复制**：不引入参考项目的皮肤模板目录、模板筛选、皮肤选择、人物选择等与本项目的无关业务。

一句话：**用参考项目的“壳”，装 cube-3d-text 的“魂”。**

---

## 2. 对照分析

| 维度 | 当前项目 `cube-3d-text` | 参考项目 `mc-skin-wallpapers-creator` | 融合策略 |
| --- | --- | --- | --- |
| 页面定位 | 单页 3D 文字编辑器 | 模板首页 + 编辑器双状态 | 保留当前项目的单页编辑器定位，不引入模板首页状态机 |
| 顶栏 | 已有相机、AI、语言、GitHub 等操作 | `mdui-top-app-bar.topbar` + brand + spacer + actions | 顶栏只保留语言菜单；相机、AI、GitHub 等操作移到页脚 |
| 页面结构 | `main.page` + `intro` + `workspace` + footer | 同样有 `main.page`、`intro`、`workspace`、`site-footer` | 继续沿用这一外壳，并补全参考项目的层级感与状态提示；页脚承接顶部迁移来的操作 |
| 页脚 | 当前为简单说明链接 | 使用 `.site-footer`，用 `|` 分隔“使用方法 / 更新日志 / QQ群组 / 更多工具”等 | 采用原站 `footer-link`、`footer-sep` 模式，把迁移来的操作用 `|` 分隔 |
| 工作区 | 左侧 3D 预览，右侧设置 | 左侧预览/工具，右侧导出/信息 | 保持两栏 grid；左侧以 3D stage 为核心，右侧按业务分组 |
| 卡片风格 | `mdui-card.panel` / `settings-card` | `.panel` / `.stage` 统一大圆角卡片 | 统一 `.panel` / `.stage` 类名与 token 用法 |
| 预览区 | ThreeCanvas + 工具栏 | canvas stage + zoom controls + fullscreen + hint | 吸收 stage 的状态提示、工具栏、全屏感；3D 渲染逻辑不动 |
| 设置区 | 文字、材质、位置、相机等面板较多 | 右侧导出面板 + collapse 信息区 | 用 collapse / tabs 组织当前项目的设置，减少纵向堆叠 |
| 对话框 | AI Skill、材质预设等弹窗 | 多个 MDUI dialog，带全屏/关闭配置 | 统一 dialog 样式、关闭行为、可访问性属性 |
| 配色 | 已使用参考深色与 `#ff9800` | 固定深色 + MDUI color tokens + `#ff9800` | 保持现状，后续布局只使用 token，不写死颜色 |
| 图标 | Material Symbols Outlined | Material Symbols Outlined | 保持现状，所有新增操作优先使用 Material Symbols |
| 响应式 | 1050px 缩右栏，720px 单列 | 同样断点思路 | 保持并完善窄屏顶栏、tabs、dialog 全屏策略 |
| 自动化 | `?mode=render` API 对外 | 无对应需求 | 必须保留，布局改动不能影响 render API 与截图尺寸 |

---

## 3. 融合后的信息架构

### 3.1 总体页面树草案

```text
html.lang="zh-CN".mdui-theme-dark
└─ body
   └─ #root
      ├─ mdui-top-app-bar.topbar
      │  ├─ .brand                  // Cube 3D Text
      │  ├─ .bar-spacer
      │  └─ .topbar-actions
      │     └─ 语言菜单
      │
      ├─ main.page
      │  ├─ .intro
      │  │  ├─ .eyebrow
      │  │  ├─ h1
      │  │  ├─ 描述文本
      │  │  └─ 快捷操作：重置 / 导入 / 导出
      │  │
      │  ├─ .status                 // 可选：错误、渲染状态、工作区提示
      │  │
      │  └─ section.workspace
      │     ├─ .preview-column
      │     │  ├─ mdui-card.panel.stage
      │     │  │  ├─ .stage-head
      │     │  │  ├─ .canvas-toolbar
      │     │  │  ├─ .canvas-wrap
      │     │  │  │  └─ ThreeCanvas / canvas
      │     │  │  ├─ .render-loading / hint[role=status]
      │     │  │  └─ 可选：zoom / fullscreen 控件
      │     │  │
      │     │  └─ mdui-card.panel   // 输出设置或预览辅助信息
      │     │
      │     └─ aside.right
      │        ├─ mdui-tabs.mobile-tabs
      │        ├─ 文字设置面板
      │        ├─ 字体 / 材质 / 叠层设置面板
      │        ├─ 位置与相机设置面板
      │        └─ 工作区与导出面板
      │
      └─ footer.site-footer
         ├─ 项目声明 / 简短说明
         ├─ footer-link：截图 / 相机
         ├─ footer-sep："|"
         ├─ footer-link：AI Skill
         ├─ footer-sep："|"
         ├─ footer-link：GitHub
         └─ footer-sep / 其它已有页脚链接按需保留
```

### 3.2 顶栏与页脚融合方案

顶栏现在只保留语言菜单，其余动作下沉到页脚：

- `.brand` 使用主色、粗体、可省略溢出。
- `.bar-spacer` 把语言菜单推到右侧。
- `.topbar-actions` 只放语言菜单，固定 flex，不换行。
- 相机、AI Skill、GitHub 等从顶栏移除，放入页脚。
- 顶栏不再需要保留原来的“相机 → AI → 语言 → GitHub”顺序；语言成为唯一顶部动作。
- 语言菜单仍保留 `role="button"`、`title` 与必要 `aria-label`，避免窄屏 E2E 断言失败。

页脚采用原站 `site-footer` 的分隔写法：

```html
<footer class="site-footer">
  <span>简短说明</span><br>
  <button class="footer-link" type="button">截图</button>
  <span class="footer-sep" aria-hidden="true">|</span>
  <button class="footer-link" type="button">AI Skill</button>
  <span class="footer-sep" aria-hidden="true">|</span>
  <a class="footer-link" href="..." rel="noreferrer">GitHub</a>
</footer>
```

约束：

- 分隔符使用独立的 `<span class="footer-sep" aria-hidden="true">|</span>`，与原站一致。
- 页脚操作使用 `footer-link` 样式，保持继承颜色和文字下划线。
- 迁移到页脚后，这些动作仍要保留原有功能、可访问性名称和 E2E 可定位性。
- 页脚在 720px 原站档下允许换行，列表项之间仍用 `|` 分隔。

### 3.3 Intro 融合方案

参考项目的 intro 是“页面身份 + 简短说明 + 主操作”的区域。当前项目已有 `.intro`，后续融合方向：

- 保留简短标题和说明，说明本项目用于“生成 3D 立体文字 PNG”。
- 把工作区级别操作放在 intro 或紧邻位置：新建/重置、导入工作区、导出工作区。
- 不引入参考项目的模板搜索、筛选、随机模板等与本项目无关内容。

### 3.4 Workspace 融合方案

保持参考项目的两栏 grid：

```css
.workspace {
  display: grid;
  grid-template-columns: minmax(0, 1fr) 280px;
  gap: 22px;
  align-items: start;
}
```

融合原则：

- **左栏 `.preview-column`**：只放与预览强相关的内容，核心是 3D stage。
- **右栏 `.right`**：承载当前项目全部业务设置，作为“工具箱”。
- 右侧面板不做无限纵向堆叠，优先使用：
  - `mdui-collapse`：适合“文字基础 / 材质 / 相机 / 工作区信息”这种可展开配置；
  - `mdui-tabs`：移动端或空间不足时切换“预览 / 设置 / 导出”。
- 参考项目的 `.panel h2`、`.settings-stack`、`.setting-row` 风格可作为统一内部排版规范。

### 3.5 Stage 融合方案

参考项目的 stage 包含状态提示、canvas 容器、zoom/fullscreen 等体验细节。当前项目应选择性吸收：

- 保留：
  - `.stage` 作为大卡片；
  - `.stage-head` 显示标题和状态；
  - `.canvas-wrap` 统一背景、圆角、滚动行为；
  - `.canvas-toolbar` 放置相机/截图/视图相关操作；
  - `hint[role=status]` 显示加载、纹理准备、错误提示。
- 选择性加入：
  - 全屏预览入口；
  - 缩放提示；
  - 渲染 loading 态。
- 不改变：
  - ThreeCanvas 挂载方式；
  - 透明背景截图逻辑；
  - 截图像素尺寸与 `TITLE_DEFAULTS`；
  - `?mode=render` 下读取 canvas 的时机。

### 3.6 右侧设置区融合方案

当前项目设置能力较多，建议按用户任务重新分组：

1. **文字内容**
   - 文本行
   - 字体选择
   - 字号/字重/行距等基础参数
2. **外观**
   - 材质预设
   - 颜色/渐变/纹理
   - overlay 叠层
3. **空间与相机**
   - 3D 位置控制
   - 相机 FOV / 视角
   - 光照/场景相关设置
4. **输出与工作区**
   - 截图尺寸
   - 透明背景
   - 导出 PNG
   - 导出/导入工作区 JSON
   - 重置

移动端可用 `mdui-tabs` 切换这些分组，桌面端用两栏与 collapse 组合。

### 3.7 Footer 与 Dialog 融合方案

- Footer 继续采用 `.site-footer`，文案保持简洁。
- 顶栏迁移来的相机、AI Skill、GitHub 等操作统一作为 `.footer-link` 放进 `footer.site-footer`。
- 不同项目之间使用 `<span class="footer-sep" aria-hidden="true">|</span>` 分隔，方式与参考项目一致。
- 页脚链接在 720px 以下允许换行，但保持 DOM 中 `|` 分隔关系和可访问性。
- Dialog 统一 MDUI 2 写法：
  - 使用 `ref` 控制 `open`；
  - `close-on-esc`、`close-on-overlay-click` 使用连字符属性；
  - 移动端可考虑 `fullscreen`；
  - 关闭按钮补 `aria-label="Close"` 与合适 `role`。
- AI Skill 弹窗保留 Markdown 内容样式 `.skill-markdown`。

### 3.8 原站分辨率布局规则映射

参考项目的响应式规则非常明确，后续本项目应直接沿用，而不是自行新增 `1200px`、`480px` 之类额外档位：

```css
/* 原站默认 / 宽屏 */
.topbar { min-height: 72px; gap: 16px; padding: 16px 34px; }
.brand { font-size: 23px; }
.page { padding: 36px 34px; }
.workspace { grid-template-columns: minmax(0, 1fr) 280px; gap: 22px; }
.panel, .stage { padding: 18px; }

/* 原站 @media (max-width: 1050px) */
.workspace { grid-template-columns: minmax(0, 1fr) 250px; }

/* 原站 @media (max-width: 720px) */
html { zoom: .94; }
.topbar { min-height: 56px; gap: 10px; padding: 10px 12px; }
.brand { font-size: 18px; }
.topbar icon-only 按钮 { 36px; icon 20px; }
.page { padding: 16px 12px; }
.site-footer { padding: 14px 12px; font-size: 12px; }
.intro { flex-wrap: wrap; }
.intro > div { flex: 1 1 100%; }
.intro h1 { font-size: 26px; }
.save / 主操作 { margin-left: auto; }
.workspace { grid-template-columns: minmax(0, 1fr); gap: 12px; }
.preview-column { gap: 12px; }
.panel, .stage { padding: 12px; }
.panel h2 { margin-bottom: 10px; }
.canvas-wrap { min-height: 180px; }
.hint { margin: 10px; }
.zoom-hint { margin: 5px 10px 0; }
.status { margin-top: 8px; }
```

因此本项目后续只采用原站的两档断点：

| 原站档位 | 本项目应用方式 |
| --- | --- |
| 默认 / `>1050px` | 顶栏 72px；页面 padding 36/34；workspace 左栏自适应 + 右栏 280px；panel/stage 18px |
| `<=1050px` | 只改 workspace 右栏为 250px；其余保持默认 |
| `<=720px` | 整页 `zoom: .94`；顶栏 56px；页面 padding 16/12；workspace 单列；panel/stage 12px；顶栏图标按钮 36px、图标 20px；intro 文字块与按钮换行；footer 14/12 且 12px |

### 3.9 原站规则下的当前项目实测

本轮通过 ego-browser 在本地 HTTPS 页面 `https://localhost:9668/` 做了只读审计，验证当前项目的实际 DOM 是否按上述原站规则生效：

| 视口 | innerWidth / 文档宽度 | 两栏状态 | 与参考规则的对应 |
| --- | --- | --- | --- |
| 1920×1080 | 1745 / 1732 | `1361.85px 280px` | 默认档，右栏 280px，正常 |
| 1440×900 | 1309 / 1295 | `925.48px 280px` | 默认档，右栏 280px，正常 |
| 1024×768 | 931 / 917 | `577.30px 250px` | 正确触发 1050px 断点，右栏 250px |
| 720×1280 | 655 / 641 | 单列 `657.82px` | 正确触发 720px 单列 |
| 390×844 | 355 / 430 | 单列 `338.67px` | 仍触发 720px 单列，但出现横向溢出 |

720px 档下当前项目已经具备原站的这些规则：

- `html.zoom` 为 `.94`
- `.topbar` 高 56px
- `.page` padding 缩小
- `.workspace` 单列
- `.mobile-tabs` 可见
- `.site-footer` 缩小

但 390px 下仍有横向溢出，溢出源不是断点策略本身，而是本项目顶栏内容比原站更多：

- 实测时 `.topbar-actions` 宽约 `385px`，右边缘到 `430px`
- 实测时一个非 icon-only 的 `mdui-button` 宽约 `195px`
- 实测时 `.brand` 被挤压到 `0px`

按新方案，顶栏只保留语言菜单，因此上述顶栏溢出问题在结构上会被消除，不需要新增断点。后续实施时应确认：

1. 顶栏只有 `.brand`、`.bar-spacer`、语言菜单。
2. 顶栏按钮全部按原站 720px 规则处理：36px 图标按钮、20px 图标、品牌 `min-width:0` + ellipsis。
3. 相机、AI Skill、GitHub 已迁移到页脚，不再出现在 `.topbar-actions` 里。
4. 不新增 `480px` 断点；所有更窄屏幕仍沿用原站 720px 档。
5. 若页脚在极窄屏换行，仍保持 `footer-link` 与 `footer-sep` 的 `|` 分隔结构。

验收覆盖：

- 1920×1080
- 1440×900
- 1024×768
- 720×1280
- 390×844

并将“符合原站档位规则且无横向溢出”作为硬性验收项。

### 3.10 验收时的 DOM 断言建议

后续验证不只是看截图，还应直接断言关键 CSS 与 DOM 结构：

```js
const expected = {
  wide: { columns: "minmax(0, 1fr) 280px", topbarHeight: 72, pagePadding: "36px 34px" },
  tablet: { columns: "minmax(0, 1fr) 250px" },
  mobile: { columns: "minmax(0, 1fr)", topbarHeight: 56, pagePadding: "16px 12px", zoom: "0.94" },
};
```

重点断言：

- `getComputedStyle(workspace).gridTemplateColumns` 对应两栏或单列；
- `getComputedStyle(topbar).minHeight` / 实际高度；
- `getComputedStyle(page).padding`；
- `getComputedStyle(html).zoom`；
- `.topbar-actions` 只包含语言菜单，不再包含相机、AI、GitHub；
- `.site-footer .footer-link` 包含迁移来的相机、AI Skill、GitHub；
- `.site-footer .footer-sep` 使用 `|` 且 `aria-hidden="true"`；
- `document.documentElement.scrollWidth <= window.innerWidth`。

这样能保证后续布局确实按原站分辨率规则来，而不是只是“看起来差不多”。

---

## 4. 明确保留的当前项目能力

布局融合不能破坏以下功能：

- `?mode=render` 自动渲染模式；
- `Cube3DTextAPI`：
  - `getCapabilities()`
  - `renderTitle(spec)`
- 并发锁与 canvas 就绪等待逻辑；
- `TITLE_DEFAULTS`：
  ```ts
  {
    width: 1200,
    height: 600,
    padding: 0.08,
    fontId: "Fusion Pixel 10px",
    presetId: "gradient_blue",
  }
  ```
- PNG objectURL 下载与文件名 `cube-3d-text.png`；
- 透明背景截图；
- 工作区 JSON 导出、升级、导入、localStorage 保存/加载；
- AI Skill 弹窗；
- 语言菜单；
- 相机截图入口；
- 页脚操作：`footer-link` + `footer-sep` 的 `|` 分隔结构；
- 字体加载与 Material Symbols；
- 深色主题与 `#ff9800` 主色；
- HTTPS/HTTP 参考项目式启动方式。

---

## 5. 分阶段实施计划

> 以下为后续获得确认后才执行的计划，本次不做。

### 阶段 0：基线保护

- 运行并记录当前基线：
  - `corepack yarn build`
  - `corepack yarn lint`
  - `corepack yarn test`
  - `corepack yarn test:e2e`
- 记录关键页面截图：桌面、窄屏、AI Skill 弹窗、语言菜单、render 模式。
- 确认当前端口配置仍为：
  - HTTP `9667`
  - HTTPS `9668`

### 阶段 1：外壳骨架对齐

涉及文件：

- `src/App.tsx`
- `src/index.css`

工作内容：

- 确认 `mdui-top-app-bar.topbar`、`.brand`、`.bar-spacer`、`.topbar-actions` 结构完整。
- `.topbar-actions` 只保留语言菜单，相机、AI Skill、GitHub 等动作移到 `footer.site-footer`。
- 页脚按原站结构增加 `.footer-link` 与 `.footer-sep`，使用 `|` 分隔不同项目。
- 确认 `main.page`、`.intro`、`.status`、`section.workspace`、`footer.site-footer` 层级。
- 把页脚动作的可访问性属性固定下来。
- 统一 `.panel`、`.stage`、`.settings-card` 的 padding / radius / token 用法。

验收：

- 桌面布局与参考项目的“壳”观感一致；
- 顶栏只有品牌和语言菜单，不换行、不溢出；
- 页脚包含迁移来的操作，并用 `|` 正确分隔；
- 页脚贴近底部。

### 阶段 2：Stage 区域融合

涉及文件：

- `src/App.tsx`
- `src/components/ThreeCanvas.tsx` 及视图相关组件（仅必要时）

工作内容：

- 整理 `.stage-head`、`.canvas-toolbar`、`.canvas-wrap`、hint/status 的层级。
- 吸收参考项目的 loading/hint/fullscreen 视觉模式。
- 确保 CSS 不改变 canvas 内部尺寸计算和透明背景截图。

验收：

- 3D 文字正常显示；
- 截图按钮可导出 PNG；
- render 模式尺寸正确；
- 纹理未就绪、canvas 未就绪时有清晰状态提示。

### 阶段 3：右侧工具箱重组

涉及文件：

- `src/App.tsx`
- 相关设置面板组件

工作内容：

- 按“文字 → 外观 → 空间与相机 → 输出与工作区”分组。
- 桌面端使用 collapse / panel；移动端使用 tabs。
- 避免把所有设置铺成超长页面。
- 继续尽量使用 MDUI 组件。

验收：

- 所有原设置项都可访问；
- 移动端 tabs 切换正常；
- collapse 展开状态同步正常；
- 不丢失任何工作区字段。

### 阶段 4：Dialog 与响应式收尾

涉及文件：

- `src/App.tsx`
- 弹窗相关组件
- `src/index.css`

工作内容：

- 统一 dialog 的打开/关闭方式、ESC/遮罩配置、全屏策略。
- 完善原站 1050px 右栏缩窄、720px 单列规则。
- 检查语言菜单在窄屏的尺寸与间距。
- 检查页脚 `|` 分隔在窄屏换行时的可读性。
- 检查 Material Symbols 是否都能正确显示。

验收：

- 按原站规则，720px 以下单列且无横向溢出；
- 390px 下顶栏只有品牌和语言菜单，品牌标题不被挤压到 0 宽；
- 页脚操作在 390px 下可换行，`|` 分隔仍清晰；
- 1920×1080、1440×900、1024×768、720×1280、390×844 全部通过；
- dialog 在窄屏可用；
- 按钮 icon 不变成文字乱码；
- E2E 选择器仍可定位。

### 阶段 5：全量回归

- 重新运行 build、lint、unit test、E2E。
- 浏览器冒烟：
  - 主页；
  - 深色主题；
  - 两栏布局；
  - 页脚相机入口；
  - 页脚 AI Skill；
  - 顶栏语言菜单；
  - GitHub 页脚链接；
  - 导出 PNG；
  - `?mode=render` API。
- 确认 HTTP 自动跳转 HTTPS，HTTPS 使用 mkcert 证书正常。

---

## 6. 风险与坑点

### 6.1 MDUI + React 坑

- Web Components 不要自闭合：使用 `<mdui-button></mdui-button>`。
- TSX 使用 `className`，不要用 `class`。
- boolean 属性“存在即 true”，不要写 `open="false"`。
- `mdui-collapse` 非手风琴模式下 `value` 是数组，需要通过 JS 属性设置。
- `mdui-slider.value` 是 number；`mdui-select.value` 是 string / string[]。
- React 中事件名和原生自定义事件不完全一致，必要时用 `ref + addEventListener`。
- 不直接修改 useState 返回值，必要时用 `useRef` 保存 MDUI 元素。

### 6.2 渲染与截图坑

- `.canvas-wrap` 的 padding / min-height / overflow 变化可能影响 canvas 可视尺寸，但不应该改变渲染像素尺寸。
- `html { zoom: .94; }` 会让 `innerWidth` 与 DOM 实际布局宽度不完全一致；用它做小屏压缩时要同时验证 `scrollWidth`、`clientWidth` 和可视截图。
- 390px 视口下顶栏原本四个操作并排会溢出；新方案把除语言外的动作移到页脚，实施时要确认 `.topbar-actions` 不再包含这些动作。
- 透明背景截图逻辑必须保留。
- `?mode=render` 下 canvas 可能异步挂载，必须保留等待逻辑。
- 纹理 `map.image` 的 ready 判断不要回退到旧逻辑，否则会出现 `texturesReady=false`。
- 导出文件名保持 `cube-3d-text.png`。

### 6.3 E2E 与可访问性坑

- 顶栏动作顺序已被 E2E 适配；若 E2E 依赖顶栏里的相机/AI/GitHub，需要同步改为从页脚定位，而不是从 `.topbar-actions` 定位。
- 相机按钮、AI 按钮、语言按钮继续保留 `role="button"`、`title`。
- dialog 关闭按钮保留 `aria-label="Close"`。
- 不要删除现有可被测试定位的 class / text / role。
- 如必须改 DOM，优先新增稳定属性，不要直接删旧定位点。

### 6.4 启动与测试环境坑

- 本地测试必须使用 HTTPS：
  - `D:\mkcert\localhost.pem`
  - `D:\mkcert\localhost-key.pem`
- HTTP 需要跳转 HTTPS。
- 不要用 `8443`、`8080`、`8888`、`80`、`443`。
- HTTP 与 HTTPS 端口保持接近，当前为 `9667` / `9668`。
- Playwright 就绪探针 `/__playwright_ready` 需要保留。

### 6.5 浏览器兼容坑

最低支持：

- Chrome 85
- Firefox 79
- Safari 14.1
- IE11 非必须

注意事项：

- 优先使用 grid / flex / CSS variables / sticky，这些目标浏览器可用。
- 避免使用 `:has()`、container queries 等较新能力作为核心布局。
- `backdrop-filter` 如继续使用，建议保留 `-webkit-` 前缀或提供普通背景回退。
- 移动端 `html { zoom: .94; }` 来自参考项目，非标准但 Chromium 可用；后续如调整需评估 Safari/Firefox 表现。

---

## 7. 验收标准

完成后续实施后，应满足：

1. 页面采用参考项目式外壳：sticky topbar、intro、两栏 workspace、site-footer；顶栏只保留语言，页脚用 `|` 分隔迁移来的操作。
2. 保留当前项目全部 3D 文字业务能力。
3. 默认深色主题，配色 tokens 与 `#ff9800` 主色一致。
4. 所有新增/复用图标为 Google Material Symbols Outlined。
5. 尽量使用 MDUI 2 组件，不重新引入 antd。
6. 桌面端与移动端布局均无横向溢出，并覆盖 1920×1080、1440×900、1024×768、720×1280、390×844。
7. `?mode=render` API 正常，截图尺寸、透明背景、文件名正确。
8. build、lint、unit test、E2E 全部通过。
9. HTTPS 本地开发环境正常，HTTP 自动跳转 HTTPS。
10. 本次计划文档编写完成后，代码保持原样。

---

## 8. 本次结论

推荐采用：

> **参考项目布局骨架 + 当前项目业务面板 + MDUI 组件规范 + 当前渲染自动化能力**

不推荐：

- 直接复制参考项目的模板首页；
- 把皮肤相关业务塞进当前项目；
- 为布局好看而改 ThreeCanvas 的渲染/截图逻辑；
- 未确认就调整用户指定端口。

下一步在用户确认本计划后，再进入代码修改阶段。现在只写文档，不动代码，乖巧等待指令 ⊙▽⊙
