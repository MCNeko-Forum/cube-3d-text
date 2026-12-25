---
name: cube-3d-text
description: 使用 Cube 3D Text 网页制作透明背景的 3D 文字 PNG 标题图。适用于 Minecraft 风格立体文字标题。
---

# Cube 3D Text PNG 标题图

Cube 3D Text 是纯浏览器端的 3D 文字渲染器。脚本化的入口是 `mode=render` 页面：它隐藏全部界面、不读取也不写入本地工作区，只暴露 `window.cube3DText`。打开 `https://www.mcneko.com/tools/3dtext/?mode=render`（镜像：`https://3dt.easecation.net/?mode=render`；自行部署的副本可能位于子路径，例如 `https://host/tools/3dtext/?mode=render`），等待 `window.cube3DText` 出现。该页面看起来是空白的，这是正常现象。

使用能在网页中执行 JavaScript 并读取下载文件（或返回的 blob）的浏览器工具；若普通页面求值只读，改用该工具的 DevTools/CDP 执行入口。

## 清单在线读取，不要写死

`await window.cube3DText.getCapabilities()` 是实时的权威数据源：

- `fonts`：`fontId` 可接受的全部字体 ID；`fontDetails[id]` 为 `{ source: "builtin" | "remote", licence: "open" | "restricted", scripts? }`。内置字体会额外给出 `scripts`（`latin`、`han`、`kana`、`hangul` 字形覆盖）；远程字体从第三方 CDN 加载，只给出 source 和 licence。请选能覆盖所写文字的字体，`licence: "restricted"` 的字体商用受限。
- `materialPresets`：`[{ id, kind: "gradient" | "texture" | "color", colors }]`，`id` 即 `presetId`。
- `blockCatalog`：`{ version, count, url, textureBaseUrl }`，对应原版 Minecraft 方块。`fetch(blockCatalog.url)` 返回 `{ version, textures, animatedTextures, blocks: [{ id, name, nameEn, nameZh, texture, animated }] }`，`blocks[].id` 即 `blockId`。
- `defaults`：`{ width, height, padding, fontId, presetId }`（1200、600、0.08、`Fusion Pixel 10px`、`gradient_blue`）。

## 渲染

在页面上下文中一次提交整张标题图；调用会在渲染完成后返回，并触发名为 `cube-3d-text.png` 的透明 PNG 下载：

```js
await window.cube3DText.renderTitle({
  version: 1,
  width: 1200,
  height: 600,
  lines: [{ text: "我的世界", presetId: "gradient_blue" }]
})
// => { width: 1200, height: 600, fileName: "cube-3d-text.png", downloadUrl: "blob:..." }
```

规格字段：
- `version` 必须为 `1`；`width`、`height` 为整数 256-4096（总像素不超过 8,000,000）；`padding` 0-0.4（0.08）。
- `lines`：1-6 项，`text` 必填（1-80 个字符）。每行可选：`fontId`（取自 `fonts`）、`presetId`（取自 `materialPresets`，默认 `gradient_blue`）、`blockId`（取自 `blockCatalog`，用该方块贴图替换六个面，轮廓仍沿用 `presetId`）、`blockDensity` 0.1-16（1，贴图重复密度）、`size` 1-50（10）、`depth` 0.1-20（3）、`outlineWidth` 0-3（0.4）、`letterSpacing` 0-5（1）、`x` / `y` / `z` -100-100、`rotX` / `rotY` / `rotZ` -180-180（单位为度）。括号内为默认值。
- 省略 `y` 时自动纵向排列（行高为 `size * 1.25`）；其余省略的坐标默认为 0。固定的透视相机会按行内容和 `padding` 自动取景。

接收文件并查看图片。若浏览器工具未捕获下载事件，立即在同一标签页 `fetch(downloadUrl)`：该 blob 地址会在下一次 `renderTitle` 调用时失效。同一时间只能有一个渲染任务（`A title render is already in progress`），每次调用都要 `await`。参数校验错误会指明字段，例如 `spec.lines[0].fontId is not an available font`、`spec.lines[0].blockId is not an available vanilla block`、`spec.lines[0].presetId is not an available material preset`。

限制：输出始终是指定尺寸的透明 PNG。相机、背景色、叠加效果和用户自己上传的字体只在交互界面（同一站点去掉 `mode=render`）中提供。渲染需要联网：内置字体来自 `static.easecation.net`，远程字体来自各自的 CDN，方块贴图来自 `blockCatalog.textureBaseUrl`。加载失败时 `renderTitle` 会在约 35 秒后以 `Timed out waiting for the scene to be ready`（字体）或 `Timed out waiting for the textures to load`（贴图）拒绝。仅在需要调整时修改数据再调用，不要逐个点击滑块，也不要用固定延时猜测完成状态。若浏览器工具无法执行页面 JavaScript 或读取下载文件/blob，应明确告知用户这一限制。
