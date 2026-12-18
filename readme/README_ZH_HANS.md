# Cube 3D Text

[English](../README.md) | **简体中文** | [梗体中文](README_ZH_MEME.md) | [繁體中文](README_ZH_HANT.md) | [粵語](README_YUE.md) | [日本語](README_JA.md) | [한국어](README_KO.md) | [Русский](README_RU.md) | [Bahasa Indonesia](README_ID.md) | [Deutsch](README_DE.md)

[如何贡献纹理？](../CONTRIBUTING.md)

这是一个在线制作 **Minecraft** 风格立体文字的工具，使用 **React** + **Three.js** 编写。
它支持多种功能和特性，帮助你快速生成各种 3D 文字效果。

**在线体验地址：[Cube 3D Text](https://3dtext.easecation.net/)**

![Cube 3D Text](../preview.png)

## 功能介绍

- **多种字体支持**：包括中文字体（任意语言），方便制作本地化标题或 Logo（请注意字体版权问题）
- **自由调整文字**：支持对文字的上下位置、大小、间距、旋转进行实时调整
- **基于反向法向的描边效果**：通过膨胀和建模算法，实现视觉上的描边效果，并可在 Minecraft 游戏中实际渲染和使用
- **实时预览与视角拖拽**：可通过鼠标在 3D 场景中拖拽、缩放，实时查看效果
- **一键截图导出**：只需点击「截图」按钮，自动生成带透明背景或其他背景的 PNG 图片
- **多种材质配色预设**：内置多种颜色、渐变和贴图材质，可一键切换
- **支持贴图纹理**：可以在文字表面应用自定义纹理贴图
- **面级别自定义**：对文字的每个面可单独设置纯色、渐变或贴图，灵活度更高

## 开发计划

- [x] 支持灵活添加和删除文字行
- [x] 在本地创建和保存材质模板
- [x] 导出为标准 3D 模型文件
- [ ] 导出为 Minecraft 基岩版 mesh 格式
- [x] 启用前面描边（内阴影）效果

## 项目结构

- **原生静态页面**：`index.html` + `static/js` 原生 ES 模块，运行时无需构建
- **Three.js 渲染**：使用 Three.js 负责 3D 模型、材质、灯光、阴影及相机等渲染逻辑
- **MDUI**：本地全局脚本提供对话框、按钮、输入框和消息条
- **CSS/Style**：`static/css` 中的普通 CSS
- **Scripts**：
  - `dev`：启动本地 HTTPS 服务器（`node server.js`）
  - `build`：复制项目到 `deploy/tools/3dtext/`，用于子目录部署
  - `lint`：运行 ESLint 检查代码风格
  - `test` / `test:e2e`：运行单元测试和 Playwright 测试

## 快速开始

### 1. 克隆仓库并安装依赖（使用 yarn）

```bash
git clone https://github.com/EaseCation/cube-3d-text.git
cd cube-3d-text
yarn
```

### 2. 启动本地服务器

```bash
yarn dev
```

此时会启动 HTTPS 服务器，端口为 9668，HTTP 9667 会自动跳转到 HTTPS。
在浏览器中打开 https://localhost:9668 即可，不依赖 Vite 或打包器。

### 3. 部署

```bash
yarn build
```

该命令会把项目复制到 `deploy/tools/3dtext/`。也可以直接把仓库根目录上传到静态服务器，页面无需构建产物即可运行。

## 技术栈

- 原生 HTML / CSS / ES Modules
- Three.js：3D 渲染、建模、灯光、相机控制等
- MDUI 2：UI 控件和消息条
- TypeScript 仅用于测试和工具脚本，不参与运行时

如在使用或开发过程中遇到问题，欢迎在 Issue 中提出，感谢你的使用与支持！

## 许可证

MIT License
