# Cube 3D Text 迁移到 MDUI + Google 字体图标：调查报告

> 状态：仅调查，未修改任何源码或配置。  
> 目标：把当前 React 19 + antd 6 的界面层替换为 MDUI 2 Web Components + Google 字体图标；Three.js 3D 生成、截图、导出、工作区数据尽量保持不变。  
> 新增规则：**尽量全部使用 MDUI 组件和 Google 字体图标**；**页面需要完全照搬 `D:\repos\mc-skin-wallpapers-creator`**（布局、结构、组件风格、图标风格、**配色**、交互样式、可访问性写法均以该参考项目为准）。

## 1. 结论摘要

这次不是“换几行 import”，而是一次**界面层重构 + 页面复刻**：当前 UI 深度依赖 antd 的受控组件、命令式 `message`、主题 token、Splitter 布局、Form/Upload/ColorPicker，以及大量 `ant-*` 样式选择器。MDUI 是 Web Components，能覆盖 Button/Dialog/Snackbar/Slider/Select/Tabs/Collapse 等基础件，但没有项目当前使用的 Splitter、ColorPicker、Upload、SplitButton、Alert 与完整 Form 的等价物；不过参考项目 `D:\repos\mc-skin-wallpapers-creator` 已给出一套“尽量 MDUI 化 + Google 字体图标 + 固定响应式布局”的可照搬范式，可作为目标页面结构。

建议分阶段做，先建立“MDUI 基础设施 + 参考项目样式骨架 + 兼容层”，再逐块替换。优先保护以下非 UI 能力：3D 文字几何生成、材质图片/渐变、截图透明背景、导出 glb/obj/stl、工作区 JSON 导入导出、`?mode=render` 自动化接口。

**新规则优先级高于原映射建议**：
- UI 控件优先选用 MDUI；没有 MDUI 等价物时，优先参考项目的原生元素/自建部件写法，而不是引入 antd 或另一套组件库。
- 图标优先用 Google Material Symbols/Material Icons 字体（`span.material-symbols-outlined` 或 MDUI 支持的字体图标写法），不要保留 antd 图标。
- 页面视觉与结构以参考项目为准：固定顶部栏、主内容区、两栏 workspace、MDUI card panel、底部 footer、dialog、tooltip、dropdown/menu、collapse、status 文本、进度状态等样式都照搬。
- **配色也必须与参考项目一致**：默认深色模式、MDUI design tokens、`#ff9800` 主色、surface/on-surface/outline/error/primary/tertiary 的颜色用法都照搬；不要保留 antd 主题色或原项目自定义浅色/深色配色。

## 2. 当前 UI 架构与依赖

### 2.1 依赖与入口

- `package.json:18-30`：直接列出 `antd`、`@ant-design/happy-work-theme`；`@ant-design/icons` 被源码 import，但未在 `package.json` 顶层声明，应由 `antd` 依赖带入，迁移时要确认可安全移除。React 19、TypeScript 6、Vite 8。
- `src/App.tsx:3-39`：主界面从 antd 引入 `Splitter / Alert / Button / Collapse / ConfigProvider / Dropdown / Flex / Space / Typography / Tabs / Card / Popover / Modal / Tooltip`，以及 15 个 `*Outlined` 图标和 `HappyProvider`。
- `src/App.tsx:39`：引入 `antd/dist/reset.css`。
- `src/main.tsx`：应用根只挂 `LanguageProvider` 和 `App`，没有 UI 库全局 Provider；主题 ConfigProvider 在 `App.tsx:798` 附近。

### 2.2 antd 使用规模（按 Grep 统计）

共 14 个 `src/tests` 文件出现 antd 相关直接引用，约 366 处组件/图标/主题相关命中。重点文件：

| 文件 | 命中数 | 说明 |
|---|---:|---|
| `src/App.tsx` | 138 | 主布局、工具栏、弹窗、导出菜单、主题、语言菜单、恢复草稿提示 |
| `src/components/TextSettingsPanel.tsx` | 60 | 文字设置表单、滑块、输入、Segmented、Collapse |
| `src/components/TextSettingsMaterialPanel.tsx` | 69 | 七面材质编辑、图片上传、渐变/颜色、导入导出、消息 |
| `src/components/TextSettingsMaterialPresets.tsx` | 27 | 预设卡片、加载/错误态、ConfigProvider 动态主色 |
| `src/components/FontSelector.tsx` | 19 | 字体 Select、Tag、Tooltip、删除按钮 |
| `src/components/Position3DControl.tsx` | 7 | XYZ 输入 + 拖拽前缀 + `theme.useToken()` |
| `src/utils/theme.ts` | 7 | antd 主题算法与 token |
| `tests/theme.test.ts` | 4 | 主题 token 与 `.ant-*` CSS 断言 |

广义 Grep（包含 `Text/Flex/Space/Select/Menu` 等同名普通文本）在 11 个 TSX 文件约 350 处命中，在 3 个 TS 文件约 16 处命中；实际 antd 组件数需以 import 与 JSX 标签为准。

## 3. 需要修改的位置

### 3.1 依赖与全局样式入口

- `package.json`
  - 新增：`mdui`、`@mdui/icons`（若使用 `@mdui/icons` 本地独立图标组件）；若使用 `<mdui-icon name="...">` + Google Fonts，则需在 `index.html` 引入图标字体 CSS。
  - 移除（确认无残留后）：`antd`、`@ant-design/icons`、`@ant-design/happy-work-theme`。
  - 更新 `yarn.lock`。
- `index.html`
  - 若选 Google Material Icons 字体方案，加入 `https://fonts.googleapis.com/icon?family=Material+Icons`（或 Outlined/Rounded/Sharp/TwoTone 之一）的 `<link>`。
  - 要考虑 CSP：`style-src` / `font-src` 需要允许 `fonts.googleapis.com` 和 `fonts.gstatic.com`。
- `src/main.tsx`
  - 引入 `mdui/mdui.css` 与所需组件/图标注册。
  - 如使用独立 `@mdui/icons`，按需 `import '@mdui/icons/xxx.js'`。
- `src/App.tsx:39`
  - 删除 `antd/dist/reset.css`，换成 MDUI 全局样式；自己补齐基础 reset（当前 `src/index.css:35-49` 只覆盖 box-sizing、body margin、字体、高度）。

### 3.2 主界面 `src/App.tsx`

| 区域 | 当前实现 | MDUI 替换方向 / 注意 |
|---|---|---|
| `App.tsx:360-375` 镜像提醒 Modal | antd `Modal` + ok/cancel | `<mdui-dialog>`；保留“立即前往”和“7 天不再提示”语义，事件需 `ref.addEventListener('click/close')` 或按钮点击处理 |
| `App.tsx:376-401` AI Skill Modal | antd `Modal` + 自定义 footer + 复制按钮 | `<mdui-dialog>` + 自定义 action 按钮；保留复制成功/失败 message、<pre> 排版、E2E 的 dialog role/name/Close 按钮 |
| `App.tsx:402-430` 移动端相机设置 Popover | antd `Popover` + `ConfigProvider` 覆盖 Form 间距 | `<mdui-dropdown>` + `<mdui-menu>` 或直接固定浮层；MDUI 无完全等价 Popover，需要自绘定位 |
| `App.tsx:432-783` 主 Splitter 布局 | antd `Splitter` + `Splitter.Panel` 横/竖切换 | **MDUI 无 Splitter**，需自研可拖拽分栏或改用固定/响应式布局；保留桌面 300/250/500 宽度、移动 50%/200 行为 |
| `App.tsx:441-549` 文本列表 | `Flex` + `Collapse` + 删除按钮 + 添加按钮 | `<mdui-collapse>/<mdui-collapse-item>` + 自写 header 删除按钮；保留 activeKey 与删除后 index 重排逻辑 |
| `App.tsx:563-611` 顶部工具栏 | `Tooltip / Button / Dropdown.Button` | `<mdui-tooltip> / <mdui-button> / <mdui-dropdown> + <mdui-menu>`；截图拆分按钮需自建组合按钮；保留 `aria-label` |
| `App.tsx:615-685` 底部工具栏 | 主题、GitHub、导入、语言菜单 | `<mdui-button-icon>`/`<mdui-button>`/`<mdui-menu>`；语言 `selectable/defaultSelectedKeys` 要改成 MDUI menu 选中态管理 |
| `App.tsx:687-724` 恢复草稿 Alert | antd `Alert` + action + closable | MDUI 无 Alert；自写提示条或 `<mdui-snackbar>`，但当前要求“持续显示 + 操作按钮 + 关闭”，snackbar 不一定合适 |
| `App.tsx:727-783` 移动 Tabs + Cards | antd 可编辑 Tabs + Card | `<mdui-tabs>/<mdui-tab>`；MDUI 无内置可删除 Tab，需要在 tab 内自放删除按钮；Card 改 `<mdui-card>` |

### 3.3 设置面板与工具组件

| 文件 | 当前 antd | 替换重点 |
|---|---|---|
| `src/components/ColorPickerPopover.tsx` | `ColorPicker` | MDUI 无颜色选择器；需用原生 `<input type="color">` 或第三方轻量 picker 自建 Popover；保留 `onChange(color.toCssString())` |
| `src/components/FontSelector.tsx` | `Select / Button / Tooltip / Tag / Typography` + `DeleteOutlined` | `<mdui-select>/<mdui-menu-item>`、`<mdui-tooltip>`、`<mdui-chip>`；许可 Tooltip 需要继续支持 HTML 链接（`dangerouslySetInnerHTML`）；自定义字体删除需 `stopPropagation` |
| `src/components/Position3DControl.tsx` | `Input` ×3、`Flex`、`theme.useToken` | `<mdui-text-field type="number">` + 自定义拖拽前缀；重点是保留数字草稿态、blur 提交、正则过滤、step/min/max、触摸禁滚、震动反馈 |
| `src/components/SceneAndCameraSettingsPanel.tsx` | `Form.Item / Slider` | 可去掉 antd Form，用 label + `<mdui-select>` + `<mdui-slider>`；FOV 0 表示正交相机的逻辑不能丢 |
| `src/components/TextSettingsPanel.tsx` | `Form.Item / Input / Slider / InputNumber / Segmented / Flex / Collapse` | 这是最大表单；MDUI 有 Slider/SegmentedButtonGroup/TextField/Collapse，但 InputNumber 无等价，需数字输入封装；保持 props 回填和 onChange 合并 |
| `src/components/TextSettingsMaterialPanel.tsx` | `Form / Select / Slider / Collapse / Upload / Button / Modal / Input / Tooltip / message` + 2 图标 | 图片上传需改为隐藏 `<input type="file">` + FileReader；Modal → dialog；静态 `message.success/error` → snackbar 服务；七面材质模式缓存/默认值必须保持 |
| `src/components/TextSettingsMaterialPresets.tsx` | `Card / Spin / Alert / Button / Flex / ConfigProvider / Typography` + `CheckSquareTwoTone / ReloadOutlined` | `<mdui-card>/<mdui-linear-progress>/<mdui-button>/<mdui-icon>`；动态 `colorPrimary` 改为 CSS 变量 `--mdui-color-primary` 或组件 CSS 属性；保留选中态双色勾效果 |
| `src/components/TextSettingsOverlayPanel.tsx` | `Card / Button / Flex` | `<mdui-card>/<mdui-button>`，保留覆盖预览图和受控选择 |
| `src/contexts/MessageContext.tsx` | `message.useMessage()` + `MessageInstance` | 改为 MDUI `snackbar()` 函数服务；调用方期待 `success/error/warning/open({content,key,duration})`，需写兼容适配器 |
| `src/utils/theme.ts` | `antdTheme`、`ThemeConfig`、组件 token | 改为 MDUI `setTheme()` / CSS 变量；`applyTheme` 仍写 `document.documentElement.dataset.theme` 兼容现有测试/截图逻辑 |
| `src/utils/workspaceIO.ts` | `MessageInstance` 类型 | 改为自定义 `MessageApi` 类型 |
| `tests/theme.test.ts` | `antdTheme.getDesignToken`、`.ant-collapse.settings-card` 断言 | 改为检查 MDUI CSS 变量/对比度与 `.mdui-collapse` 选择器；保留主题持久化、workspace 不被污染、截图透明等测试意图 |

## 4. MDUI 组件映射与缺口

### 4.1 可较直接替换

MDUI MCP 列出的可用组件包括：`mdui-button`、`mdui-button-icon`、`mdui-card`、`mdui-checkbox`、`mdui-chip`、`mdui-collapse`、`mdui-collapse-item`、`mdui-dialog`、`mdui-divider`、`mdui-dropdown`、`mdui-icon`、`mdui-layout*`、`mdui-menu`、`mdui-menu-item`、`mdui-progress`、`mdui-radio*`、`mdui-select`、`mdui-slider`、`mdui-snackbar`、`mdui-switch`、`mdui-tabs`、`mdui-tab`、`mdui-tab-panel`、`mdui-text-field`、`mdui-tooltip`、`mdui-top-app-bar`。

对应文档（MDUI MCP / 官网）：
- React 集成：https://www.mdui.org/docs/2/frameworks/react
- 安装与按需导入：https://www.mdui.org/docs/2/getting-started/installation
- 图标库：https://www.mdui.org/docs/2/libraries/icons
- `<mdui-icon>` + Material Icons 字体：https://www.mdui.org/docs/2/components/icon
- 深色模式：https://www.mdui.org/docs/2/styles/dark-mode
- 设计令牌：https://www.mdui.org/docs/2/styles/design-tokens

### 4.2 无直接等价 / 需要自建

| 当前 antd 能力 | MDUI 状态 | 建议 |
|---|---|---|
| `Splitter` / `Splitter.Panel` | 无 | 自研拖拽分隔条，或简化为响应式固定布局 |
| `ColorPicker` | 无 | 原生 color input 或第三方 picker |
| `Upload` | 无等价上传控件 | 隐藏 file input + FileReader（项目已有类似代码可抽公共组件） |
| `Dropdown.Button` | 无 split button | `<mdui-button>` + `<mdui-dropdown>` 组合 |
| `Alert` | 无 | 自写Banner，或评估 snackbar 是否满足 |
| `Form` / `Form.Item` | 无等价表单系统 | 改为普通 label+控件，保留本地状态校验 |
| `Spin` | 有 linear/circular progress | 用 `mdui-linear-progress` |
| `Tag` | 有 `mdui-chip` | 视觉/点击行为需复测 |
| `theme.getDesignToken` / ConfigProvider 动态 token | MDUI 用 CSS 变量 / `setColorScheme` / `setTheme` | 改成 CSS 变量动态覆盖 |

## 5. 图标迁移清单

### 5.1 两种方案

1. **Google Material Icons 字体 CSS + `<mdui-icon name="...">`**
   - 在 `index.html` 引入 `https://fonts.googleapis.com/icon?family=Material+Icons`（或选 Outlined 统一风格）。
   - `<mdui-icon>` 的 `name` 属性是 Material Icons 名称；例如 `delete`、`photo_camera`、`settings` 等。
   - 优点：改起来集中；缺点：运行时依赖 Google Fonts 网络，国内/CSP/离线存在风险。
2. **`@mdui/icons` 独立图标组件**
   - 安装 `@mdui/icons`，按需 `import '@mdui/icons/delete.js'`，使用 `<mdui-icon-delete></mdui-icon-delete>`。
   - 优点：本地打包、体积可控、不受 Google Fonts 运行时影响；缺点：每个图标要单独导入，图标名需核对。

用户要求“Google 字体图标”，默认按方案 1；但报告建议保留方案 2 作为可用性备选。

### 5.2 当前图标语义映射（需在使用时核对具体 code）

MDUI MCP 的 `list_icon_codes` 支持按名称查询；迁移时逐个校验 code。当前源码图标来自 `src/App.tsx:20-36`、`FontSelector.tsx:3`、`TextSettingsMaterialPanel.tsx:3`、`TextSettingsMaterialPresets.tsx:9`：

| 当前图标 | 建议 Material Icons 名称（待实测校验） | 用途 |
|---|---|---|
| `AppstoreOutlined` | `apps` / `grid_view` | GLB 导出 |
| `BookOutlined` | `menu_book` | OBJ 导出 |
| `CameraOutlined` | `photo_camera` | 截图 |
| `CompassOutlined` | `explore` | STL 导出 |
| `DeleteOutlined` | `delete` | 删除文字/字体 |
| `GlobalOutlined` | `language` | 语言 |
| `PlusOutlined` | `add` | 添加文字 |
| `ReloadOutlined` | `refresh` | 重置相机/重载预设 |
| `SettingOutlined` | `settings` | 相机设置 |
| `GithubOutlined` | GitHub 无官方 Material Icon，建议保留 SVG/link 文本 | GitHub 仓库 |
| `FileTextOutlined` | `description` | JSON / 导入项目 |
| `MoonOutlined` | `dark_mode` | 深色模式 |
| `SunOutlined` | `light_mode` | 浅色模式 |
| `RobotOutlined` | `smart_toy` | AI Skill |
| `CopyOutlined` | `content_copy` | 复制 Skill |
| `UploadOutlined` | `file_upload` | 上传图片 |
| `ShareAltOutlined` | `share` | 材质分享 |
| `CheckSquareTwoTone` | `check_box` + CSS 动态颜色 | 预设选中 |
| `ReloadOutlined` | `refresh` | 重试 |

> 坑：Google Material Icons 的字体变体名称后缀是 CSS 类/字体族约定，例如 `material-icons-outlined`；`<mdui-icon>` 文档要求 `name` 使用“图标名 + 变体后缀”（Filled 无需后缀）。如果混用 Filled 与 Outlined，必须保证对应 CSS 已加载，并在 name 中写 `delete--outlined` 这类值。

## 6. React 19 + MDUI Web Components 的关键坑

1. **自定义事件不能用 React `onChange` 直接接**
   - MDUI 官方文档明确要求：React 中使用 mdui 事件，用 `ref` 获取元素后 `addEventListener('change'/'input'/'click')`。
   - 为此建议封装一套 React 适配组件，例如 `MduiSlider`、`MduiSelect`、`MduiTextField`，内部统一注册事件并清理监听。
2. **TSX 类型声明**
   - 在 `.d.ts` 中加入 `/// <reference types="mdui/jsx.zh-cn.d.ts" />`（或对应英文类型声明），否则 `<mdui-button>` 等标签 TypeScript 不认。
   - 注意项目已有 `src/vite-env.d.ts`，可追加引用或新建声明文件（只有确实需要时）。
3. **Web Components 不能自闭合**
   - 必须写 `<mdui-button></mdui-button>`，不要 `<mdui-button />`。
4. **boolean 属性语义**
   - MDUI 的 boolean 属性“存在即 true”；在 React 中建议显式传 `open={open ? '' : undefined}` 或通过 ref 设置 JS 属性，避免 `open="false"` 被当成 true。
5. **属性名与事件名**
   - 例如 `mdui-collapse` 非手风琴模式下 `value` 是数组，只能通过 JS 属性设置；`mdui-slider` 的 `value` 是 number；`mdui-select.value` 是 string/string[]。封装适配层时要统一到现有 React state 类型。
6. **z-index / overlay**
   - antd 的 dropdown/modal/message 自带 portal 和层级管理；MDUI dialog/snackbar 也有浮层，但自定义 Popover/Splitter 需自行处理层级、点击外部关闭、滚动定位。
7. **a11y 与 E2E**
   - 现有 E2E 使用 `getByRole('button', { name })`、`getByRole('dialog')`、Close 按钮文本；换成 MDUI 后必须继续提供可访问名称和关闭按钮文本，否则 `tests/title-render.spec.ts:101-131` 会失败。

## 7. 主题、样式与截图风险

### 7.1 主题迁移

当前 `src/utils/theme.ts`：
- `getInitialTheme()` 读 localStorage 与 `prefers-color-scheme`。
- `applyTheme()` 写 `document.documentElement.dataset.theme`、`style.colorScheme`、localStorage。
- `createAppThemeConfig()` 返回 antd `ThemeConfig`。

MDUI 深色模式通过 `<html class="mdui-theme-dark">` 或 `mdui-theme-auto` 切换；因此 `applyTheme()` 需要同时/改为切换 class，并通过 CSS 变量对齐原 `--app-background`、`--card-background`、`--stage-tile-*` 等。注意 `tests/theme.test.ts:167-180` 断言 `data-theme` 与 `colorScheme`，不要轻易移除。

### 7.2 样式回归

- `index.css:69` 有 `.ant-collapse.settings-card`；迁移后需改为 `.mdui-collapse.settings-card` 或自定义类。
- 删除 `antd/dist/reset.css` 后，Input/Button/表单间距/字体、焦点样式可能变化；需要补 reset 和视觉回归。
- `TextSettingsMaterialPresets.tsx:104-108` 用 antd `ConfigProvider` 动态给每个按钮设 `colorPrimary`；MDUI 可用 CSS 变量局部覆盖，但要注意不影响全局主题。

### 7.3 截图透明背景

`tests/theme.test.ts:251-267` 明确断言：
- canvas `alpha: true`
- `preserveDrawingBuffer: true`
- canvas style background transparent
- scene background null
- canvas 源码不含 `data-theme/ThemeMode/themeMode`
- workspace 类型不含主题字段

迁移 UI 时不要把 MDUI 主题变量/背景写到 ThreeCanvas 或工作区数据里，否则会破坏透明 PNG 与测试。

## 8. 构建、浏览器兼容与本地运行约束

### 8.1 Vite target

`vite.config.ts:5-7` 当前无 `build.target`。Vite 8 默认面向现代浏览器，无法保证 Chrome 85 / Firefox 79 / Safari 14.1。迁移前应显式设置 `build.target`，并接受必要的降级/转译；IE11 基本可放弃（MDUI2 Web Components/Lit 不支持）。

### 8.2 浏览器能力

- `customElements` 在 Chrome 85 / FF79 / Safari14.1 可用。
- 但 MDUI2 基于 Web Components/Lit3，官方通常只保证较新浏览器；老浏览器上的 CSS `:has`、颜色函数、shadow DOM 细节、表单控件行为需实际回归。
- Material Icons 字体 CSS 本身兼容性问题不大，但网络/CSP 风险较大。

### 8.3 本地 HTTPS / 端口规则

用户项目规则要求本地测试启用 HTTPS：
- `D:\mkcert\localhost.pem`
- `D:\mkcert\localhost-key.pem`
- HTTP 自动转 HTTPS
- 不使用 8443/8080/8888/80/443；HTTP/HTTPS 端口接近

当前 `vite.config.ts` 只有 `server.port = 3000`，`playwright.config.ts:6-13` 是 `http://127.0.0.1:4179`。实施阶段若要本地验证，需要配置 HTTPS 与 HTTP→HTTPS 中间件，并把 E2E baseURL/webServer 同步到新端口；但本次调查未改动。

## 9. 测试影响清单

| 测试 | 影响 | 处理建议 |
|---|---|---|
| `tests/theme.test.ts:1-203` | 直接 import antd theme 并断言 token 对比度 | 改为读取 MDUI CSS 变量/计算样式；保留对比度目标 |
| `tests/theme.test.ts:226-249` | 断言 CSS 变量和 `.ant-collapse.settings-card` | 改选择器，保留变量集合与暗色 non-black stage 断言 |
| `tests/theme.test.ts:251-267` | 截图透明与主题隔离 | 原则上不改逻辑；确保 UI 主题不进入 canvas/workspace |
| `tests/title-render.spec.ts:101-131` | 按钮名称、dialog role、Close 文本、窄屏位置 | MDUI dialog/button 需要提供等价 ARIA；复测窄屏布局 |
| `tests/title-render.spec.ts:31-99` | render 模式 PNG 导出 | UI 迁移不应影响；作为回归保护 |
| `tests/export-regression.test.ts`、`font-compatibility.test.ts` | 主要验证数据/字体逻辑 | 低风险，仍需跑全量测试 |
| `yarn test:e2e` | 先 `static-assets:pull`，依赖远端静态资源 | 实施阶段注意网络/CDN 可复现性 |

## 10. 参考项目 `mc-skin-wallpapers-creator` 页面调查

参考项目是一个原生 HTML/CSS/JS + MDUI 2 的静态/Express 混合项目，没有 React 构建链；它的页面实现可直接作为本项目目标 UI 的复刻蓝本。

### 10.1 技术入口与资源加载

- `index.html:1-2`：`html lang="zh-CN" class="mdui-theme-dark"`，参考项目固定深色主题。
- `index.html:12-17`：预连接 `cdn.jsdmirror.com`、`fonts.googleapis.com`、`fonts.gstatic.com`；加载 `mdui@2.1.4/mdui.css`；加载 Google `Material Symbols Outlined` 字体 CSS，URL 为 `https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:FILL@0..1&display=swap`，使用 `media="print" onload="this.media='all'"` 做非阻塞加载，并通过 `static/js/icon-font.js` 做降级/加载监控。
- `index.html:18-19`：本地 `static/css/style.css`、`static/css/fonts.css`；`style.css` 里大量使用 `rgb(var(--mdui-color-*))`，即直接消费 MDUI design tokens。
- `index.html:28-31`：通过 CDN 的 `mdui.global.js` 注册 Web Components，`app.js` 为 ES module 入口。
- `static/css/style.css:408-409`：`mdui-button:not(:defined)` 有未升级兜底样式，`[hidden] { display: none !important; }` 明确覆盖 Web Components 默认 display。

### 10.2 页面骨架

参考项目页面分为三层：

1. `<mdui-top-app-bar class="topbar">`
   - 左侧返回按钮、品牌标题；
   - 右侧搜索、语言 dropdown/menu；
   - 图标按钮统一是 `<mdui-button variant="text" icon-only>` + `<mdui-tooltip>` + `<span class="material-symbols-outlined">图标名</span>`；
   - 所有按钮有 `aria-label` 和 `data-i18n-aria-label`。
2. `<main class="page">`
   - `.intro`：eyebrow、h1、说明文字、右侧主操作按钮；
   - 首页模板列表：搜索框、排序 dropdown、checkbox 搜索范围、`mdui-card.filters` 筛选、随机模板按钮、模板网格、分页；
   - 编辑器工作区 `<section id="editor" class="workspace">`：左侧 `.preview-column`，右侧 `.right`；
   - 其他 section：相关模板、更新日志、noscript。
3. `<footer class="site-footer">` + 多个 `<mdui-dialog>`。

### 10.3 核心 workspace 结构

`index.html:98-168` 的编辑器工作区是本项目最该照搬的部分：

- 外层：`<section id="editor" class="workspace">`。
- 左列：`<aside class="preview-column">`
  - 提示卡：`<mdui-card class="skin-select-hint" role="note">` + info 图标 + 文案。
  - 预览卡：`<mdui-card variant="outlined" class="stage">`
    - `.stage-head`：标题 + 尺寸/状态；
    - `.canvas-wrap > .preview-surface`：canvas 与交互热点；
    - loading 遮罩：`<mdui-circular-progress>` + 状态文字；
    - 全屏退出按钮；
    - 缩放工具：checkbox、缩小/放大/重置按钮、数字输入 `%`、提示文字；
    - 底部 `role="status" aria-live="polite"` 状态行。
  - 模板效果卡：`<mdui-card variant="outlined" class="panel">`
  - 人物选择卡：`<mdui-card variant="outlined" class="panel person-selector">`
  - 上传面板：`<mdui-collapse>` + `<mdui-collapse-item>`，header 用 `<span slot="header">` 自定义。
- 右列：`<aside class="right">`
  - 导出卡：`<mdui-card variant="outlined" class="panel">`
  - 两个 `<mdui-select>`：图片格式、导出分辨率；
  - 主操作按钮：`mdui-button variant="filled" full-width`，按钮内放 `<span class="material-symbols-outlined">download/share/fullscreen</span>`；
  - 警告区：`.status.export-warning` + warning 图标；
  - `<mdui-divider>`；
  - 许可信息；
  - `<mdui-collapse>` 原站模板与许可；
  - 分享链接 `<mdui-text-field readonly>` + end-icon content_copy。

本项目可映射为：
- `.stage` → 替换当前 `ThreeCanvas` 外层，保留 3D 预览区；
- `.preview-column` → 当前左侧文本列表/字体/材质设置；
- `.right` → 导出格式、截图、主题/语言、导入导出、技能说明；
- `.panel` → 当前各个设置面板；
- `.status/role=status/aria-live` → 当前 message/snackbar 之外的持久状态显示。

### 10.4 样式系统与配色（必须照搬）

`static/css/style.css` 的关键规则：

- `:root`：`font-family: "Microsoft YaHei", sans-serif; color-scheme: dark; color: rgb(var(--mdui-color-on-background, 230, 225, 229)); background: rgb(var(--mdui-color-background, 28, 27, 31));`。
- 主色：`mdui.setColorScheme('#ff9800')` 在 `static/js/core/dom.js:11`、`static/js/external-links.js:35`、`static/js/feedback/feedback.js:1481`、`static/js/lens/lens.js:1875` 等多处被调用，参考项目的橙色主色是全局约定。
- 常用色 token：`--mdui-color-on-background`、`--mdui-color-background`、`--mdui-color-on-surface`、`--mdui-color-surface`、`--mdui-color-on-surface-variant`、`--mdui-color-surface-container-high`、`--mdui-color-surface-container-highest`、`--mdui-color-outline-variant`、`--mdui-color-primary`、`--mdui-color-on-primary`、`--mdui-color-tertiary`、`--mdui-color-error`。
- `body`：`margin: 0; min-height: 100vh; display: flex; flex-direction: column;`。
- `.topbar`：`position: sticky; top: 0; z-index: 30; min-height: 72px; border-bottom; background: rgb(var(--mdui-color-surface)); display: flex; padding: 16px 34px;`
- `.page`：`width: 100%; padding: 36px 34px;`
- `.workspace`：`display: grid; grid-template-columns: minmax(0, 1fr) 280px; gap: 22px; align-items: start;`
- `.panel, .stage`：宽 100%、padding 18px、`--shape-corner: var(--mdui-shape-corner-large)`。
- `.page-loading`：固定遮罩，含 `mdui-circular-progress`。
- `mdui-divider`：block + margin。
- 响应式：
  - `@media (max-width: 1050px)`：workspace 改为 `minmax(0, 1fr) 250px`；
  - `@media (max-width: 720px)`：`html { zoom: .94; }`，topbar 缩到 56px，workspace 单列，按钮/面板 padding 缩小，dialog panel 宽度受限，canvas min-height 180px。
- `prefers-reduced-motion`：多处关闭动画。
- 图标细节：按钮内图标用 `.material-symbols-outlined`，并针对 share/fullscreen 做字号微调；inline-flex 居中；像素字体文字上提 1px。

### 10.5 MDUI 组件用法清单（参考项目已实践）

参考项目实际使用：`mdui-top-app-bar`、`mdui-button`、`mdui-tooltip`、`mdui-dropdown`、`mdui-menu`、`mdui-menu-item`、`mdui-select`、`mdui-text-field`、`mdui-checkbox`、`mdui-switch`、`mdui-card`、`mdui-collapse`、`mdui-collapse-item`、`mdui-dialog`、`mdui-circular-progress`、`mdui-divider`、Material Symbols 文本图标。

典型模式：
- icon-only 按钮：`<mdui-button variant="text" icon-only aria-label="..."><mdui-tooltip content="..."><span class="material-symbols-outlined">...</span></mdui-tooltip></mdui-button>`；
- dropdown：`<mdui-dropdown><mdui-button slot="trigger" ...>` + `<mdui-menu><mdui-menu-item value="...">`；
- dialog：用 `slot="close"` 放自定义关闭按钮，用 `slot="action"` 放取消/确认按钮；
- collapse：用 `<span slot="header">` 自定义 header 和箭头；通过 JS 监听 change 事件；
- status：普通 `<p class="status" role="status" aria-live="polite">`。

### 10.6 国际化/可访问性模式

- 所有可本地化文本用 `data-i18n`、`data-i18n-label`、`data-i18n-content`、`data-i18n-aria-label`、`data-i18n-headline` 等属性，启动后用 `static/js/i18n/i18n.js` 填充。
- 图标通常加 `aria-hidden="true"`；纯图标按钮必须带 `aria-label`。
- 加载/结果/错误用 `role="status"` 或 `role="alert"`，并配 `aria-live="polite"`。
- `[hidden]` 需要 `display: none !important` 兜底，否则 Web Components 会被自身 display 覆盖。

### 10.7 对迁移计划的影响

- 当前报告第 3.2 节的 “Splitter” 不应再作为替换目标；应改为照搬 `.workspace` 的两栏 `grid` 布局 + 1050/720 响应式断点，不再做可拖拽分栏。
- 当前报告第 3.3 节的各设置面板应改成参考项目的 `.panel` card 风格：标题 `h2`，控件用 MDUI `mdui-select/mdui-text-field/mdui-slider/mdui-checkbox/mdui-switch`，状态/警告用 `.status`。
- 顶部/底部工具栏改为参考项目的 `.topbar` + `.site-footer` 模式；删除当前 antd Tooltip/Dropdown/Alert 的写法，改 MDUI tooltip/dropdown/menu + 状态区。
- 导出区改为参考项目右侧 `.right` export card：全宽 MDUI 按钮、格式/分辨率 select、warning、divider、分享/来源 collapse。
- 主预览区改为参考项目 `.stage` card：stage-head、canvas-wrap、canvas、loading overlay、zoom controls/status；ThreeCanvas 的交互仍保留，但外壳复刻。
- 视觉主题建议跟参考项目一致：`html class="mdui-theme-dark"` 固定深色；若仍保留用户主题切换，也必须以 MDUI class/token 切换实现，并保留现有测试不污染截图。
- 图标推荐跟参考项目一致使用 **Material Symbols Outlined**（`family=Material+Symbols+Outlined:FILL@0..1`），而不是原先建议的 Material Icons Filled；需统一 Google 字体 CSS 和图标名后缀。

## 11. 建议实施顺序（先不要开始改）

1. **建基础层**
   - 安装 `mdui`、图标方案相关依赖；按参考项目引入 Google `Material Symbols Outlined` 字体 CSS 和非阻塞加载/降级脚本。
   - 在入口引入 `mdui/mdui.css` 和所需组件；添加 TSX 类型声明。
   - 把参考项目 `static/css/style.css` 的 `.topbar/.page/.workspace/.preview-column/.right/.stage/.panel/.status` 样式骨架抽成项目 CSS（按 React className 适配）。
   - 写 React 适配层/工具：`useMduiEvent`、`MduiSnackbar` MessageApi 兼容、数字输入/滑块/选择封装；MDUI 没有的部件一律自建，不重新引入 antd。
2. **迁移主题**
   - 参考项目固定 `mdui-theme-dark` + `color-scheme: dark` + `mdui.setColorScheme('#ff9800')`；本项目配色必须照搬，不要保留 antd 主题色。
   - 若仍保留主题切换，也只能作为额外功能，且必须用 MDUI class/token 切换；默认仍应是参考项目深色 `#ff9800` 配色。
   - 保留 `data-theme/colorScheme/localStorage` 兼容现有测试与截图隔离要求。
   - 更新主题测试。
3. **迁移低风险叶子组件**
   - `ColorPickerPopover`、`FontSelector`、`TextSettingsOverlayPanel`、`TextSettingsMaterialPresets`、`SceneAndCameraSettingsPanel`。
4. **迁移复杂表单**
   - `Position3DControl`、`TextSettingsPanel`、`TextSettingsMaterialPanel`。
5. **迁移主界面**
   - 照搬参考项目 `.topbar + .page + .workspace + .site-footer + mdui-dialog` 页面骨架。
   - 把当前 Splitter 替换为 `.workspace` 两栏 grid，不保留可拖拽分隔条（除非用户额外要求）。
   - 迁移 Modal、Dropdown、Alert、Tabs；全部用 MDUI 或自建 status/panel 样式。
6. **收尾**
   - 删除 antd 依赖与 `antd/dist/reset.css`。
   - 全量跑 `yarn lint`、`yarn test`、`yarn test:e2e`、`yarn build`。
   - 做 Chrome 85 / Firefox 79 / Safari 14.1 手工回归；默认浏览器可用最新 Chromium 先跑通。

## 12. 改之前需要确认的决策

- 图标方案：用户规则已要求 Google 字体图标，且参考项目使用 `Material Symbols Outlined`；默认按参考项目执行，不再作为待确认项。仅在网络/CSP 不允许时再讨论本地字体/本地图标兜底。
- Material 图标变体：按参考项目统一 `Material Symbols Outlined:FILL@0..1`，不再讨论 Filled/Outlined 二选一。
- 是否保留 antd 作为过渡依赖：按新规则“尽量全用 MDUI”，默认不保留；若极少数复杂交互无法复刻，需先列明并征得用户同意。
- Splitter 是否必须保留“可拖拽调整比例”：按“页面完全照搬参考项目”，默认不保留，改成参考项目 `.workspace` 两栏 grid + 响应式断点。
- 旧浏览器兼容目标是否严格执行 Chrome 85 / Firefox 79 / Safari 14.1？若执行，需要调整 Vite target 并跑真实浏览器回归。
- 参考项目固定 `mdui-theme-dark` + `color-scheme: dark` + `#ff9800` 主色；本项目必须按参考项目配色执行。当前项目已有主题切换与 theme 测试，默认应删除/停用旧主题切换，或至少保证默认配色与参考项目完全一致；如要保留旧主题切换，需先确认。
