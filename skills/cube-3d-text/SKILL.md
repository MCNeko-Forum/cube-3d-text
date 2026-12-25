---
name: cube-3d-text
description: Create transparent PNG 3D text titles with the Cube 3D Text web app. Use when a user asks for a Minecraft-style 3D text title image or transparent-background 3D lettering PNG.
---

# Cube 3D Text PNG titles

Cube 3D Text is a browser-only 3D text renderer. The scripted path is the `mode=render` page: it hides all UI, neither reads nor writes the saved workspace, and only exposes `window.cube3DText`. Open `https://www.mcneko.com/tools/3dtext/?mode=render` (mirror: `https://3dt.easecation.net/?mode=render`; a self-deployed copy may live under a sub-path such as `https://host/tools/3dtext/?mode=render`) and wait until `window.cube3DText` exists. An empty-looking page there is expected.

Use a browser tool that can execute JavaScript in the page and read the downloaded file (or the returned blob). If plain page evaluation is read-only, use its DevTools/CDP execution entry.

## Read the lists online, never hardcode them

`await window.cube3DText.getCapabilities()` is the live source of truth:

- `fonts` — every id `fontId` accepts; `fontDetails[id]` = `{ source: "builtin" | "remote", licence: "open" | "restricted", scripts? }`. Built-in fonts also report `scripts` (`latin`, `han`, `kana`, `hangul`); remote fonts load from third-party CDNs and only report source and licence. Pick a font that covers the text, and mind `licence: "restricted"` for commercial use.
- `materialPresets` — `[{ id, kind: "gradient" | "texture" | "color", colors }]`; use `id` as `presetId`.
- `blockCatalog` — `{ version, count, url, textureBaseUrl }` for vanilla Minecraft blocks. `fetch(blockCatalog.url)` returns `{ version, textures, animatedTextures, blocks: [{ id, name, nameEn, nameZh, texture, animated }] }`; use `blocks[].id` as `blockId`.
- `defaults` — `{ width, height, padding, fontId, presetId }` (1200, 600, 0.08, `Fusion Pixel 10px`, `gradient_blue`).

## Render

Send the whole title in one page-context call; it resolves after rendering and starts a transparent PNG download named `cube-3d-text.png`:

```js
await window.cube3DText.renderTitle({
  version: 1,
  width: 1200,
  height: 600,
  lines: [{ text: "Your title", presetId: "gradient_blue" }]
})
// => { width: 1200, height: 600, fileName: "cube-3d-text.png", downloadUrl: "blob:..." }
```

Spec fields:
- `version` must be `1`; `width`/`height` are integers 256-4096 (at most 8,000,000 pixels in total); `padding` 0-0.4 (0.08).
- `lines`: 1-6 items, `text` required (1-80 chars). Optional per line: `fontId` (from `fonts`), `presetId` (from `materialPresets`, default `gradient_blue`), `blockId` (from `blockCatalog`, replaces the six faces with that block's textures while the outline still comes from `presetId`), `blockDensity` 0.1-16 (1, texture repeats), `size` 1-50 (10), `depth` 0.1-20 (3), `outlineWidth` 0-3 (0.4), `letterSpacing` 0-5 (1), `x`/`y`/`z` -100-100, `rotX`/`rotY`/`rotZ` -180-180 (degrees). Numbers in parentheses are defaults.
- Omit `y` to stack lines automatically (line height `size * 1.25`); other omitted positions are 0. A fixed perspective camera fits the lines and padding into the frame.

Capture the download and inspect the image. If the browser tool misses download events, `fetch(downloadUrl)` in the same tab right away: the blob URL is revoked by the next `renderTitle` call. Only one render runs at a time (`A title render is already in progress`), so `await` every call. Validation errors name the field, e.g. `spec.lines[0].fontId is not an available font`, `spec.lines[0].blockId is not an available vanilla block`, `spec.lines[0].presetId is not an available material preset`.

Limits: the output is always a transparent PNG at exactly the requested size; camera, background colour, overlay effects and user-uploaded fonts exist only in the interactive UI (same site without `mode=render`). Rendering needs network access: built-in fonts come from `static.easecation.net`, remote fonts from their CDNs, block textures from `blockCatalog.textureBaseUrl`. When they cannot load, `renderTitle` rejects after roughly 35 s with `Timed out waiting for the scene to be ready` (fonts) or `Timed out waiting for the textures to load` (textures). Revise the spec and call again only when needed; do not click sliders or use fixed sleep delays. If the browser tool cannot execute page JavaScript or read downloads/blobs, report that limitation to the user.
