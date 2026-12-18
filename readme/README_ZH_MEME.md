# Cube 3D Text

[English](../README.md) | [简体中文](README_ZH_HANS.md) | **梗体中文** | [繁體中文](README_ZH_HANT.md) | [粵語](README_YUE.md) | [日本語](README_JA.md) | [한국어](README_KO.md) | [Русский](README_RU.md) | [Bahasa Indonesia](README_ID.md) | [Deutsch](README_DE.md)

[怎么贡献纹理？](../CONTRIBUTING.md)

这是一个在线整 **Minecraft** 风格立体文字的工具，用 **React** + **Three.js** 写的。
功能多得一批，帮你光速整出各种 3D 文字效果。

**在线试玩：[Cube 3D Text](https://3dtext.easecation.net/)**

![Cube 3D Text](../preview.png)

## 功能介绍

- **支持各种字体**：包括中文字体（啥语言都行），整本地化标题或者 Logo 贼方便（记得注意字体版权哈）
- **文字随便调**：上下位置、大小、间距、旋转都能实时调
- **反向法线描边**：用膨胀和建模算法搞出描边效果，在 Minecraft 里也能正常渲染和使用
- **实时预览 & 视角拖拽**：鼠标在 3D 场景里拖一拖、缩一缩，效果立马看见
- **一键截图导出**：点一下「截图」，自动生成透明背景或者其他背景的 PNG 图片
- **多种材质配色预设**：内置一堆颜色、渐变和贴图材质，一键切换
- **支持贴图纹理**：文字表面能贴自定义纹理
- **按面自定义**：文字每个面都能单独设纯色、渐变或者贴图，自由度直接拉满

## 开发计划

- [x] 支持灵活添加和删除文字行
- [x] 本地创建和保存材质模板
- [x] 导出为标准 3D 模型文件
- [ ] 导出为 Minecraft 基岩版 mesh 格式
- [x] 启用前面描边（内阴影）效果

## 项目结构

- **原生静态页面**：`index.html` + `static/js` 原生 ES 模块，运行时不用构建
- **Three.js 渲染**：用 Three.js 负责 3D 模型、材质、灯光、阴影和相机这些渲染逻辑
- **MDUI**：本地全局脚本提供对话框、按钮、输入框和消息条
- **CSS/样式**：`static/css` 里的普通 CSS
- **Scripts**：
  - `dev`：启动本地 HTTPS 服务器（`node server.js`）
  - `build`：把项目复制到 `deploy/tools/3dtext/`，用来子目录部署
  - `lint`：跑 ESLint 检查代码风格
  - `test` / `test:e2e`：跑单元测试和 Playwright 测试

## 快速开始

### 1. 克隆仓库并装依赖（用 yarn）

```bash
git clone https://github.com/EaseCation/cube-3d-text.git
cd cube-3d-text
yarn
```

### 2. 启动本地服务器

```bash
yarn dev
```

会启动 HTTPS 服务器，端口 9668，HTTP 9667 自动跳到 HTTPS。
浏览器打开 https://localhost:9668 就行，不依赖 Vite 或者打包器。

### 3. 部署

```bash
yarn build
```

把整个项目复制到 `deploy/tools/3dtext/`。也可以直接把仓库根目录上传到静态服务器，页面不用构建产物就能跑。

## 技术栈

- 原生 HTML / CSS / ES Modules
- Three.js：3D 渲染、建模、灯光、相机控制等
- MDUI 2：UI 控件和消息条
- TypeScript 只用来写测试和工具脚本，不参与运行时

用着或者开发时遇到啥问题，欢迎开 Issue，感谢支持！

## 许可证

MIT License
