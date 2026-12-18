# Cube 3D Text

**English** | [简体中文](readme/README_ZH_HANS.md) | [梗体中文](readme/README_ZH_MEME.md) | [繁體中文](readme/README_ZH_HANT.md) | [粵語](readme/README_YUE.md) | [日本語](readme/README_JA.md) | [한국어](readme/README_KO.md) | [Русский](readme/README_RU.md) | [Bahasa Indonesia](readme/README_ID.md) | [Deutsch](readme/README_DE.md)

[How to contribute textures?](./CONTRIBUTING.md)

This is an online tool for creating **Minecraft**-style 3D text, built with **React** + **Three.js**.
It offers multiple features that help quickly generate various 3D text effects.

**Live Demo: [Cube 3D Text](https://3dtext.easecation.net/)**

![Cube 3D Text](./preview.png)

## Features

- **Various Font Support**: Including Chinese fonts (any language), convenient for creating localized titles or logos (please mind font licensing)
- **Flexible Text Adjustment**: Real-time control of vertical positioning, size, spacing, and rotation
- **Outline Effect Based on Inverted Normals**: Uses expansion and modeling algorithms to achieve an outline look, which can also be realistically rendered and used in Minecraft
- **Real-time Preview & Camera Control**: Drag and zoom the 3D scene with the mouse to view the results in real time
- **One-click Screenshot**: Easily generate PNG images with transparent or other backgrounds at the click of a button
- **Multiple Material Presets**: Includes a variety of color, gradient, and texture presets that can be switched in one click
- **Texture Mapping Support**: Custom textures can be applied to the text surfaces
- **Face-level Customization**: Set solid colors, gradients, or textures separately for each face of the text for greater flexibility

## Development Plan

- [x] Allow flexible addition and removal of text lines
- [x] Local creation and saving of material templates
- [x] Export to standard 3D model files
- [ ] Export to Minecraft Bedrock Edition mesh format
- [x] Enable front outline (inner shadow) effects

## Project Structure

- **Native static shell**: Plain `index.html` plus native ES modules in `static/js`, no build step required
- **Three.js Rendering**: Responsible for 3D modeling, materials, lighting, shadows, and camera logic
- **MDUI**: Local global script for dialogs, buttons, fields and snackbars
- **CSS/Style**: Plain CSS in `static/css`
- **Scripts**:
  - `dev`: Starts the local HTTPS server (`node server.js`)
  - `build`: Copies the project into `deploy/tools/3dtext/` for subdirectory deployment
  - `lint`: Runs ESLint for code style checks
  - `test` / `test:e2e`: Runs unit and Playwright tests

## Quick Start

### 1. Clone the repo and install dependencies (using yarn)

```bash
git clone https://github.com/EaseCation/cube-3d-text.git
cd cube-3d-text
yarn
```

### 2. Start the local server

```bash
yarn dev
```

This starts an HTTPS server on port 9668 (HTTP on 9667 redirects to HTTPS).
Open https://localhost:9668 in a browser. No Vite dev server or bundler is involved.

### 3. Deploy

```bash
yarn build
```

This copies the whole project into `deploy/tools/3dtext/`. You can also upload the repository root directly to a static server; the pages run as-is with no build output.

## Tech Stack

- Native HTML / CSS / ES Modules
- Three.js: 3D rendering, modeling, lighting, camera control, etc.
- MDUI 2: UI components and snackbars
- TypeScript is only used by test files and tooling, not by the running app

If any issues arise during use or development, feel free to open an Issue. Thank you for your support!

## License

MIT License
