# 原版方块纹理标签页 · 实现计划

> 目标资源包版本：Minecraft Java `1.21.11`
> 运行时代码：`static/js`（`index.html` 实际加载的原生 ES Module；`src/` 下的 React 版本不参与运行）
> 参考项目：`D:\repos\mc-achievement-generator`

---

## 1. 结论

**可以实现，且不需要改动材质数据结构。**

建议做成「纹理」折叠区里的第三个标签页：

```
纹理
├─ 内置        （现有材质预设）
├─ 自定义      （现有六面 color / gradient / image 配置）
└─ 原版方块    （新增）
   ├─ 搜索框
   ├─ 选中后出现的控制条：预览 + 六面选择 + 纹理密度
   └─ 方块纹理网格（懒加载）
```

一次点击方块纹理直接应用到全部六个面（`outline` 不变），不再提供服务「应用到」面选择。纹理密度放在主设置区的「描边大小」下面，只有当前材质含方块贴图时出现，一个滑块同时控制 `repeatX` / `repeatY`。

**最终采用的加载机制**（与参考项目 `items.json` + `item-cdn-map.js` 的思路一致）：

- 构建期读取 `minecraft-assets@1.21.11` 的 `textures/block/_list.json` 和语言文件，生成 **本地** `static/data/blocks.json`；
- 打开标签页时先加载本地方块清单并立即渲染，不再等待整批贴图校验；
- 贴图按卡片逐个加载，网络失败只影响那一张图，不会让整个列表变成 0 个；
- 非中文/英文语言仍会在后台拉取对应语言文件更新名称，失败时保留本地中文/英文名。

> 补充：资源包里其实有 `assets/minecraft/textures/block/_list.json` 目录清单文件，实测可直接从 CDN 读取（29 KB），所以不需要在运行时探测贴图是否存在。

---

## 2. 现状分析

### 2.1 纹理区的现有结构

- [`static/js/panels/text-settings.js:207-247`](static/js/panels/text-settings.js)：纹理折叠区里创建 `mdui-tabs`，当前只有 `preset`（内置）和 `custom`（自定义）两个标签页。
- [`static/js/panels/material-panel.js:168-187`](static/js/panels/material-panel.js)：`image` 模式下的四个拖动条，分别是 `repeatX`、`repeatY`、`offsetX`、`offsetY`。
- [`static/js/scene/text-material.js:54-66`](static/js/scene/text-material.js)：`image` 模式的贴图实际参数：
  - `texture.wrapS/wrapT = RepeatWrapping`
  - `texture.repeat.set(repeatX * repeatScale[0], repeatY * repeatScale[1])`
  - `texture.offset.set(...)`
  - `NearestFilter`，因此方块像素图会保持硬边，不会糊。
- [`static/js/scene/text-material.js:71-92`](static/js/scene/text-material.js)：`createCubeMaterial` 会按字块宽高比给不同面乘上 `repeatScale`，所以只要 `repeatX === repeatY`，世界空间里的贴图就是方形平铺。
- [`static/js/scene/cube-scene.js:371`](static/js/scene/cube-scene.js)：每段文字用 `createCubeMaterial(opts.materials, ...)` 生成六面材质；`outline` 独立处理。
- [`static/js/scene/material-serializer.js:41-85`](static/js/scene/material-serializer.js)：导出材质时会把非 base64 的图片 URL 转成 base64；CDN 支持 CORS，所以方块贴图也能正常导出。

### 2.2 运行形态

- [`index.html:23-26`](index.html) 只加载 `static/js/i18n/*`、`static/js/app.js`、`static/js/app-shell.js`。
- [`static/js/app.js:42-75`](static/js/app.js) 通过 `window.cubePanelApi` 按需挂载面板。
- [`static/js/app-shell.js:348-405`](static/js/app-shell.js) 把文字、材质状态传给 `mountTextSettingsPanel`。
- 因此**本次只改 `static/js`、`static/css` 和 i18n JSON**，不修改 `src/` 下的 React 版本。

### 2.3 参考项目的选择界面

- `D:\repos\mc-achievement-generator\index.html:116-128`：搜索框 + 结果区 + 当前选择。
- `D:\repos\mc-achievement-generator\static\js\items.js:8-9,117-207`：
  - `PAGE_SIZE = 120`
  - `IntersectionObserver` 滚动到底部附近再渲染下一批
  - chip 里放 20px 贴图，`image-rendering: pixelated`
- `D:\repos\mc-achievement-generator\static\css\items.css:1-7`：同样的懒加载列表样式。
- `D:\repos\mc-achievement-generator\scripts\download-textures.js:31,95-110`：通过逐个 HEAD 请求探测资源包贴图是否存在，可作为方块贴图校验思路的参考。

---

## 3. 交互设计

### 3.1 新标签页

在 `text-settings.js` 的标签页数组里增加：

```js
['preset', 'builtin'],
['custom', 'custom'],
['block', 'vanillaBlock'], // 新增
```

对应新增一个 `mdui-tab-panel value="block"`，挂载新面板 `mountBlockTexturePanel`。

### 3.2 面板布局

```
┌──────────────────────────────────────────────┐
│ 搜索方块                                      │
│ [ 石头 / stone / stone ................ ] [x] │
├──────────────────────────────────────────────┤
│ 选中方块后出现：                               │
│ ┌──────┐  草方块                              │
│ │ 预览 │  grass_block                         │
│ │64×64 │                                       │
│ └──────┘                                       │
├──────────────────────────────────────────────┤
│ 方块网格（懒加载，120 个/批）                  │
│ ┌────┐ ┌────┐ ┌────┐ ┌────┐                  │
│ │贴图│ │贴图│ │贴图│ │贴图│                  │
│ │石头│ │泥土│ │草方│ │木板│                  │
│ └────┘ └────┘ └────┘ └────┘                  │
└──────────────────────────────────────────────┘
```

- 预览：64×64，透明棋盘格背景，`image-rendering: pixelated`。
- 不再提供「应用到」面选择；点击方块直接应用到全部六个面。
- 纹理密度不放在这个标签页里，而是放在主设置区「描边大小」下面；只有当前材质含方块贴图时出现。
- 搜索匹配：中文名、英文名、方块 ID 三者任意包含即可。
- 网格滚动容器建议 `max-height: 320px`（与预设网格一致），内部滚动。

### 3.3 点击方块纹理后的行为

点击方块后直接对六个面（front / back / up / down / left / right）执行：

```js
materials[face] = {
  mode: 'image',
  image: resolvedTextureForFace, // 六面智能映射或主贴图
  repeatX: density,
  repeatY: density,
  offsetX: 0,
  offsetY: 0,
  blockTexture: true,
};
```

- `outline` 不变。
- 密度取当前材质里已有的方块贴图密度；没有就用 `1.0`。
- `blockTexture: true` 是可选标记，用来让主设置区识别「这个面正在使用方块贴图」，从而显示纹理密度滑块，并在动画贴图 data URL 情况下也能识别。
- 主设置区的纹理密度滑块会更新所有 `blockTexture` 面的 `repeatX/repeatY`，不会误改手动设置的颜色/渐变/自定义图片面。
- 选中卡片显示边框/勾选态；再次点击同一张会重新应用（用于刷新纹理）。

### 3.4 六面纹理策略

按以下顺序解析每个面的贴图 URL，找到第一个能真实加载的就使用；全部失败时回退主贴图：

| 面 | 候选顺序 |
| --- | --- |
| `up` | `<id>_top` → `<id>` |
| `down` | `<id>_bottom` → `<id>_top` → `<id>` |
| `front` | `<id>_front` → `<id>_side` → `<id>` |
| `back` | `<id>_back` → `<id>_side` → `<id>` |
| `left` / `right` | `<id>_side` → `<id>` |

常见方块的例外表（按需补充，未列出的走通用规则）：

| 方块 ID | up | down | 四个侧面 | front |
| --- | --- | --- | --- | --- |
| `grass_block` | `grass_block_top` | `dirt` | `grass_block_side` | 同侧面 |
| `mycelium` | `mycelium_top` | `dirt` | `mycelium_side` | 同侧面 |
| `podzol` | `podzol_top` | `dirt` | `podzol_side` | 同侧面 |
| `dirt_path` | `dirt_path_top` | `dirt` | `dirt_path_side` | 同侧面 |
| `farmland` | `farmland` | `dirt` | `dirt` | `dirt` |
| `oak_log` / `*_log` | `<wood>_log_top` | `<wood>_log_top` | `<wood>_log` | 同侧面 |
| `stripped_*_log` | `stripped_*_log_top` | `stripped_*_log_top` | `stripped_*_log` | 同侧面 |
| `sandstone` | `sandstone_top` | `sandstone_bottom` | `sandstone` | 同侧面 |
| `red_sandstone` | `red_sandstone_top` | `red_sandstone_bottom` | `red_sandstone` | 同侧面 |
| `quartz_block` | `quartz_block_top` | `quartz_block_bottom` | `quartz_block_side` | 同侧面 |
| `smooth_quartz` | `smooth_quartz_top` | `smooth_quartz_bottom` | `smooth_quartz` | 同侧面 |
| `crafting_table` | `crafting_table_top` | `oak_planks` | `crafting_table_side` | `crafting_table_front` |
| `furnace` | `furnace_top` | `furnace_top` | `furnace_side` | `furnace_front` |
| `pumpkin` | `pumpkin_top` | `pumpkin_top` | `pumpkin_side` | `pumpkin_side` |
| `carved_pumpkin` | `pumpkin_top` | `pumpkin_top` | `pumpkin_side` | `carved_pumpkin` |
| `jack_o_lantern` | `pumpkin_top` | `pumpkin_top` | `pumpkin_side` | `jack_o_lantern` |
| `melon` | `melon_top` | `melon_top` | `melon_side` | 同侧面 |
| `hay_block` | `hay_block_top` | `hay_block_top` | `hay_block_side` | 同侧面 |
| `bone_block` | `bone_block_top` | `bone_block_top` | `bone_block_side` | 同侧面 |
| `bookshelf` | `oak_planks` | `oak_planks` | `bookshelf` | 同侧面 |
| `barrel` | `barrel_top` | `barrel_bottom` | `barrel_side` | 同侧面 |
| `beehive` / `bee_nest` | `beehive_end` / `bee_nest_top` | 同上 | `beehive_side` / `bee_nest_side` | `beehive_front` / `bee_nest_front` |
| `observer` | `observer_top` | `observer_top` | `observer_side` | `observer_front` |
| `piston` | `piston_top` | `piston_bottom` | `piston_side` | 同侧面 |

说明：

- 例外表只影响“自动六面”效果，不影响手动勾选。即使用例表写错，某个候选 404 后也会自动回退，不会把材质弄坏。
- `grass_block` 等带生物群系着色的贴图，工具里显示的是资源包原始灰度图；游戏内会按群系染色。这是预期限制，不在本次范围内做染色。
- 水、岩浆、火等动画贴图是竖条帧序列，直接当普通贴图会显示成多条。处理方式见 4.5。

### 3.5 纹理密度的含义与位置

纹理密度滑块位于主设置区「描边大小」下面，只有当前材质里有 `blockTexture` 面时显示；它不在方块标签页的工具栏里。

`repeat` 就是 Three.js 贴图的重复次数。现有 `createCubeMaterial` 已经处理了宽高比：

```js
repeatFront = [totalWidth / totalHeight, 1];
```

所以当 `density = 1` 时：

- 每个字块的一个面大致显示一张完整的 16×16 方块贴图；
- `density = 4` 时显示 4×4 张；
- 因为 `repeatX === repeatY`，世界空间里平铺出来的方块仍然是正方形，不会被拉成长条。

不建议把密度做成 `0.005` 这种极端值：16×16 的方块贴图会被放大到非常糊，虽然 `NearestFilter` 会保持像素硬边，但会看到巨大的单像素块。范围 `0.1 ~ 16` 足够。

---

## 4. 数据来源与加载

### 4.1 CDN 常量

```js
const MC_VERSION = '1.21.11';
const ASSETS_BASE =
  `https://cdn.jsdmirror.com/gh/InventivetalentDev/minecraft-assets@${MC_VERSION}/assets/minecraft`;
const BLOCK_TEXTURE_BASE = `${ASSETS_BASE}/textures/block/`;
const LANG_BASE = `${ASSETS_BASE}/lang/`;
```

名称语言文件映射（工具语言 → Minecraft 语言文件）：

与参考项目 `mc-achievement-generator/static/js/i18n/i18n.js` 的 `MC_LANGUAGES` 完全一致：

| 工具语言 | MC 语言文件 |
| --- | --- |
| `zh_hans` / `zh_meme` | `zh_cn.json` |
| `zh_hant` / `yue` | `zh_tw.json` |
| `lzh` / `lzh_hans` | `lzh.json`（`lzh_hans` 逐字转简体） |
| `ja` | `ja_jp.json` |
| `ko` | `ko_kr.json` |
| `en_us` | `en_us.json` |
| `de` | `de_de.json` |
| `ru` | `ru_ru.json` |
| `id` | `id_id.json` |

加载逻辑也照搬参考项目：`loadMinecraftLanguage(language)` 按 MC 文件名缓存；`lzh_hans` 用 `toSimplified` 做逐字转换；名称优先取 `block.minecraft.<id>`，再取 `item.minecraft.<id>`。

### 4.2 实测结果

| 项目 | 结果 |
| --- | --- |
| `textures/block/stone.png` | `200`，`image/png` |
| `textures/block/` 目录 | `403 Forbidden`，不能列目录 |
| `data.jsdelivr.com` 文件索引 | 当前网络不可达 / 403 |
| `lang/zh_cn.json` | `200`，约 490 KB，含 1854 个 `block.minecraft.*` 键 |
| `lang/en_us.json` | `200`，约 490 KB |
| 跨域头 | `Access-Control-Allow-Origin: *`、`Cross-Origin-Resource-Policy: cross-origin` |
| 贴图缓存头 | `Cache-Control: max-age=31536000`（一年） |
| 语言文件缓存头 | `Cache-Control: public, max-age=300, stale-while-revalidate=86400`（约 5 分钟） |

结论：**贴图、语言文件和 `_list.json` 都能跨域读取；目录路径本身 403，但资源包自带的 `textures/block/_list.json` 返回 200，可直接拿到完整文件清单。**

### 4.3 最终加载流程

1. **构建期**读取 `_list.json` 和中英文语言文件，生成 `static/data/blocks.json`：
   - `textures`：1111 个方块贴图文件名；
   - `animatedTextures`：99 个动画贴图名；
   - `blocks`：887 个能解析到主贴图的方块，每条包含 `id / name / nameEn / nameZh / texture / animated`。
2. **运行时**先 `fetch('static/data/blocks.json')`，拿到清单后立即渲染，不等待任何贴图校验。
3. 每批渲染 120 个，`IntersectionObserver` 滚动到底部再渲染下一批（参考 `items.js`）。
4. 卡片图片逐个加载；`img.onerror` 只隐藏当前图片，名称和卡片仍然保留，不会让整个列表变成 0 个。
5. 六面贴图解析直接用本地 `textures` 集合查表，不再对每张候选图发请求。
6. 动画贴图只在实际预览/选中时加载并裁出第一帧。
7. 非中文/英文语言在后台加载对应 MC 语言文件更新名称；失败时保留本地中文/英文名。
8. 语言文件用 Cache Storage 缓存；本地 `blocks.json` 用普通 HTTP 缓存，方便构建后立即生效。

对应脚本：`scripts/build-block-catalog.mjs`，可执行 `npm run build:blocks` 重新生成；默认版本 `1.21.11`，也可以传入其他资源包版本。

### 4.4 主贴图解析规则

方块 ID 与贴图文件名并不总是一一对应，需要一组可解释的候选规则：

```
1. <id>
2. 台阶 / 楼梯 / 墙 / 栅栏 / 栅栏门 / 按钮 / 压力板 / 告示牌 / 悬挂告示牌：
   去掉后缀后尝试
   - <base>_planks        （木质类）
   - <base>
   - 若 base 以 _brick 结尾，尝试 <base>s
   - 若 base 以 _tile 结尾，尝试 <base>s
3. <id>_carpet        → <id 去掉 _carpet>_wool
4. <id>_door          → <id>_top → <id>_bottom
5. <id>_pane          → <id 去掉 _pane>
6. water              → water_still
7. lava               → lava_still
8. fire               → fire_0
9. soul_fire          → soul_fire_0
10. 最后才尝试 <id>_top → <id>_side → <id>_front → <id>_bottom
```

示例：

| 方块 ID | 最终主贴图 |
| --- | --- |
| `stone` | `stone.png` |
| `oak_stairs` | `oak_planks.png` |
| `stone_brick_stairs` | `stone_bricks.png` |
| `oak_door` | `oak_door_top.png` |
| `white_carpet` | `white_wool.png` |
| `glass_pane` | `glass.png` |
| `grass_block` | `grass_block_top.png` |
| `crafting_table` | `crafting_table_top.png` |

本地清单只收录能解析到主贴图的方块；规则表主要用于六面映射，找不到对应变体时回退主贴图。后续可以通过两种方式提高覆盖率：

- 在规则表里补充后缀；
- 或者生成一个只含 `id → 文件名` 的小映射（类似参考项目的 `item-cdn-map.js`），名称仍然运行时拉取。

### 4.5 动画贴图与非 16×16 贴图

- 水、岩浆、火、营火等贴图是 `16 × N` 的竖条帧序列。
- 在 `normalizeBlockTexture(url)` 里加载图片后判断：
  - 高度 === 宽度：直接使用 CDN URL；
  - 高度 !== 宽度：用 canvas 裁出顶部 `width × width` 的第一帧，返回 `data:image/png;base64,...`。
- 这样材质里最终存的是第一帧，场景和导出都不会出现“千层饼”。
- 16×16 的普通方块贴图保持 URL，不额外占内存。
- 裁剪后的 data URL 体积很小（通常几百字节），可以放在内存 Map 中缓存。

### 4.6 透明贴图

玻璃、树叶、铁栏杆等带透明像素。现有 `image` 材质没有开启透明，方块纹理如果完全沿用会看起来是实心的。

建议在 `createMeshBasicMaterialFromOption` 的 `image` 分支里做一个小判断：

```js
const isBlockTexture = option.image.includes('/textures/block/');
return new THREE.MeshBasicMaterial({
  map: texture,
  transparent: isBlockTexture,
  alphaTest: isBlockTexture ? 0.01 : 0,
  ...extra,
});
```

- 只对 CDN 方块贴图开启，避免影响用户自定义图片。
- 需要验证玻璃、树叶、铁栏杆的显示效果和排序；必要时只开 `alphaTest` 不开 `transparent`。
- 如果不做这一项，功能仍可用，只是玻璃会变成不透明。

---

## 5. 代码改动清单

### 5.1 新增文件

#### `static/js/panels/block-texture-data.js`

纯数据层，方便单测：

```js
export const MC_VERSION = '1.21.11';
export const BLOCK_TEXTURE_BASE = '...';
export const LANG_BASE = '...';

export function buildBlockCatalog(enUsDict, currentDict) { ... }
export function primaryTextureCandidates(id) { ... }
export function faceTextureCandidates(id, face) { ... }
export async function loadLanguage(code) { ... }
export async function resolvePrimaryTexture(id) { ... }
export async function resolveFaceTextures(id) { ... }
export async function normalizeBlockTexture(url) { ... }
```

职责：

- 语言文件请求与缓存；
- 方块目录构建；
- 贴图候选规则；
- 本地 `blocks.json` 加载与语言名增强；
- 动画贴图第一帧裁剪。

#### `static/js/panels/block-texture-panel.js`

UI 层：

```js
export function mountBlockTexturePanel(element, options = {}) { ... }
```

`options`：

```js
{
  materials,          // 当前 TextMaterials
  onMaterialsChange,  // 与现有面板一致
  activeFaces,        // 可选：外部记住的勾选面
  density,            // 可选：外部记住的密度
}
```

返回值：

```js
{
  render,
  setMaterials(materials),
  setActive(active), // 标签页切到 block 时才真正加载数据
  dispose,
}
```

### 5.2 修改文件

| 文件 | 改动 |
| --- | --- |
| `static/js/panels/text-settings.js` | 增加第三个标签页，挂载 `mountBlockTexturePanel`；标签切换时调用 `setActive` |
| `static/css/app.css` | 新增方块网格、控制条、面选择按钮、棋盘格预览等样式 |
| `static/js/i18n/zh_hans.json` | 新增文案键 |
| `static/js/i18n/en_us.json` | 新增英文文案键（其他语言缺键会自动回退 `zh_hans`，见 `i18n.js:40-46`） |
| `tests/native-panels.spec.ts` | 增加标签页与选择流程的 E2E |
| `tests/block-texture-data.test.ts` | 新增纯函数单测（可选但推荐） |

### 5.3 不需要修改

- `static/js/scene/text-material.js`：除非要做 4.6 的透明贴图；`repeatX/repeatY` 已经满足密度需求。
- `static/js/scene/cube-scene.js`：材质由 `opts.materials` 驱动，无需改场景逻辑。
- `static/js/scene/material-serializer.js`：CORS 已满足，导出会自动把 URL 转 base64。
- `index.html`：标签页由 JS 动态创建，不需要改静态结构。
- `src/`：当前运行时不加载 React 版本，本次不同步修改。

---

## 6. 状态与数据模型

### 6.1 不新增材质字段

方块纹理最终就是现有的 `image` 模式：

```json
{
  "mode": "image",
  "image": "https://cdn.jsdmirror.com/gh/InventivetalentDev/minecraft-assets@1.21.11/assets/minecraft/textures/block/stone.png",
  "repeatX": 1,
  "repeatY": 1,
  "offsetX": 0,
  "offsetY": 0
}
```

好处：

- 旧的材质导入/导出、分享链接、GLB 导出全部兼容；
- 不需要升级 `materialSerializer` 版本；
- 用户之后切到「自定义」标签页，还能继续微调重复和偏移。

### 6.2 面板内部状态

```js
let selectedId = null;          // 当前选中的方块 ID
let catalog = [];               // { id, name, nameEn, texture, animated }
let renderedCount = 0;
```

折叠区重新展开时 `text-settings.js` 会重新挂载面板，只需把 `selectedId` 通过 `options` 传回。

### 6.3 密度更新逻辑

密度滑块在主设置区，由 `text-settings.js` 维护：

```js
const blockFaces = ['front', 'back', 'up', 'down', 'left', 'right'];
const isBlockMaterial = material => Boolean(
  material?.mode === 'image'
  && (material.blockTexture === true || material.image?.includes('/textures/block/'))
);

function setBlockDensity(nextDensity) {
  const density = clamp(nextDensity);
  const next = { ...textOptions.materials };
  for (const face of blockFaces) {
    if (!isBlockMaterial(next[face])) continue;
    next[face] = { ...next[face], repeatX: density, repeatY: density };
  }
  patchOptions({ materials: next });
}
```

只改 `blockTexture` 面，不碰用户手动设置的颜色/渐变/自定义图片面。

---

## 7. UI / CSS 规范

新增类名建议：

```css
.block-texture-panel { display: grid; gap: 12px; }
.block-texture-search { width: 100%; }
.block-texture-toolbar { display: grid; gap: 10px; padding: 12px; border: 1px solid ...; border-radius: 12px; }
.block-texture-preview { width: 64px; height: 64px; image-rendering: pixelated; background: checkerboard; }
.block-texture-faces { display: flex; flex-wrap: wrap; gap: 6px; }
.block-texture-face[aria-pressed="true"] { ... }
.block-texture-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(76px, 1fr));
  gap: 8px;
  max-height: 320px;
  overflow: auto;
}
.block-texture-item { width: auto; min-width: 0; ... }
.block-texture-thumb { width: 48px; height: 48px; image-rendering: pixelated; object-fit: contain; }
.block-texture-name { max-width: 100%; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.block-texture-sentinel { grid-column: 1 / -1; height: 1px; }
```

细节：

- 棋盘格背景用 CSS `repeating-conic-gradient` 或小尺寸渐变实现，避免额外图片。
- 卡片 `title` 同时显示中文名和 ID，方便排查。
- 搜索框使用 `mdui-text-field`，带 `clearable`。
- 网格用 `auto-fill + minmax` 自适应列数，卡片会拉伸填满整行，避免固定宽度留下大块空白。
- 网格懒加载哨兵：`grid-column: 1 / -1; height: 1px;`。
- 浏览器下限 Chrome 85 / Firefox 79 / Safari 14.1：
  - 不使用 `:has()`、`aspect-ratio`、`structuredClone`、`Array.prototype.at`；
  - `IntersectionObserver`、`flex gap`、`image-rendering: pixelated` 都在支持范围内。

---

## 8. i18n 文案

至少新增到 `zh_hans.json` 和 `en_us.json`：

| 键 | 简体中文 | English |
| --- | --- | --- |
| `vanillaBlock` | 原版方块 | Vanilla Blocks |
| `searchBlock` | 搜索方块 | Search blocks |
| `blockSearchPlaceholder` | 石头 / stone / stone_bricks | stone / Stone / stone_bricks |
| `applyToFaces` | 应用到 | Apply to |
| `allFaces` | 全部面 | All faces |
| `clearFaces` | 清空 | Clear |
| `textureDensity` | 纹理密度 | Texture density |
| `resetDensity` | 重置密度 | Reset density |
| `loadingBlocks` | 正在加载方块纹理… | Loading block textures… |
| `blocksLoadFailed` | 方块纹理加载失败，请检查网络 | Failed to load block textures |
| `noMatchingBlocks` | 没有匹配的方块 | No matching blocks |
| `blockTexturePreview` | 方块纹理预览 | Block texture preview |

其他语言缺键会自动回退 `zh_hans`（`i18n.js:40-46`），不需要一次性补齐 13 种语言。

---

## 9. 测试与验收

### 9.1 单元测试

`tests/block-texture-data.test.ts`：

- `buildBlockCatalog`：给定中英文 fixture，验证 ID 去重、名称回退、排序。
- `primaryTextureCandidates`：验证 `oak_stairs`、`stone_brick_stairs`、`oak_door`、`white_carpet`、`glass_pane`、`water` 的候选顺序。
- `faceTextureCandidates`：验证 `grass_block`、`oak_log`、`crafting_table`、`furnace` 的六面映射。
- 纯函数不依赖 DOM，可以直接用 `tsx --test` 跑。

### 9.2 E2E

`tests/native-panels.spec.ts` 增加：

1. 打开「纹理」→ 点击「原版方块」标签。
2. 等待 `.block-texture-grid` 出现，搜索 `stone` 或 `石头`。
3. 点击第一张方块卡片，断言：
   - `.block-texture-toolbar` 出现；
   - 六个面按钮默认都是 `aria-pressed="true"`；
   - `window.cubeScene.meshes` 里对应材质的 `map.image.currentSrc` 包含 `/textures/block/`。
4. 取消勾选「上面」，换一张纹理，断言只有未勾选面的材质变化。
5. 拖动纹理密度，断言材质 `repeat.x === repeat.y === 新密度`。
6. 切换语言，断言方块名称变化且网格不重建贴图请求（可通过 `validated` 缓存间接验证）。

### 9.3 手动验收

- [ ] 内置 / 自定义 / 原版方块三个标签可切换。
- [ ] 中文名、英文名、ID 都能搜到。
- [ ] 石头、草方块、橡木原木、工作台、熔炉显示正确的六面纹理。
- [ ] 密度 0.5 / 1 / 4 / 8 下贴图清晰、方形、无拉伸。
- [ ] 只勾选部分面时，其他面不被覆盖。
- [ ] 玻璃/树叶透明效果（如果实现 4.6）。
- [ ] 导出 PNG 正常。
- [ ] 导出 GLB 后纹理包含在内。
- [ ] 导出材质 JSON → 刷新 → 导入，纹理和密度保持。
- [ ] 切换语言后方块名称更新。
- [ ] CDN 断网/失败时显示错误提示和重试按钮。
- [ ] 移动端窄屏下控制条和网格可正常换行。

### 9.4 命令

```bash
yarn dev          # https://localhost:9668（HTTP 9667 按主机名跳转）
yarn lint
yarn test
yarn test:e2e
```

---

## 10. 分阶段实施

### 阶段 1：MVP

- 新增第三个标签页；
- 本地 `blocks.json` 清单 + 搜索 + 懒加载网格；
- 点击后直接六面统一应用；
- 纹理密度滑块放在主设置区「描边大小」下面，同时控制 `repeatX/repeatY`。

### 阶段 2：六面智能纹理

- 加入 3.4 的通用规则和例外表；
- 点击一个方块即可得到顶面/侧面/正面不同纹理；
- 透明贴图处理（4.6）；
- 动画贴图裁剪（4.5）。

### 阶段 3：覆盖率与性能优化（按需）

- 如果规则推导的缺失率较高，增加脚本生成 `id → 文件名` 小映射（名称仍运行时读取）；
- 用 Cache Storage 缓存语言文件，支持弱网；
- 对语言文件做版本化缓存和过期清理。

---

## 11. 风险与备选方案

| 风险 | 影响 | 缓解 |
| --- | --- | --- |
| CDN 目录路径不可列 | 不能直接枚举贴图 | 构建期读取资源包自带的 `_list.json`，生成本地清单 |
| 某些方块没有同名贴图 | 网格出现破图 | 构建期用候选规则过滤，只保留有主贴图的方块 |
| 1.21.11 新增/删除方块 | 列表与游戏不一致 | ID 来自语言文件，随资源包版本自动更新 |
| 语言文件约 490 KB，HTTP 缓存仅 5 分钟 | 首次进入稍慢，跨会话可能重复请求 | 标签页激活时才加载 + Cache Storage 版本化缓存 |
| 1854 个方块键 | 首屏压力 | 每批 120 个，滚动再加载 |
| CDN 偶发 403/429 | 个别图片失败 | `onerror` 隐藏 + 重试一次；不阻塞整个列表 |
| 动画贴图变成竖条 | 水/岩浆/火显示异常 | 裁剪第一帧（4.5） |
| 透明贴图变实心 | 玻璃/树叶效果差 | 对方块贴图开启 `transparent/alphaTest`（4.6） |
| 生物群系着色丢失 | 草/树叶偏灰 | 说明限制；后续可加群系染色选项 |
| 分享链接过长 | URL 超长 | 方块贴图仅 16×16，base64 很小；仍建议分享前提示 |
| 弱网/离线 | 无法加载 | 错误态 + 重试；可选 Cache Storage |

---

## 12. 参考实现片段

标签页注册（`text-settings.js`）：

```js
const tabs = document.createElement('mdui-tabs');
tabs.setAttribute('value', materialType);
tabs.setAttribute('variant', 'secondary');
for (const [value, key] of [
  ['preset', 'builtin'],
  ['custom', 'custom'],
  ['block', 'vanillaBlock'],
]) {
  const tab = document.createElement('mdui-tab');
  tab.setAttribute('value', value);
  i18nText(tab, key);
  tabs.append(tab);
}
```

面板挂载：

```js
blockPanel = mountBlockTexturePanel(blockPanelHost, {
  materials: textOptions.materials,
  onMaterialsChange: m => patchOptions({ materials: m }),
  density: savedDensity,
  activeFaces: savedFaces,
});
```

懒加载哨兵：

```js
const sentinel = document.createElement('div');
sentinel.className = 'block-texture-sentinel';
sentinel.setAttribute('aria-hidden', 'true');
grid.append(sentinel);

const observer = new IntersectionObserver(entries => {
  if (entries.some(entry => entry.isIntersecting)) renderNextBatch();
}, { root: grid, rootMargin: '0px 0px 240px 0px' });
observer.observe(sentinel);
```

---

## 13. 最终建议

- **建议先做阶段 1 + 阶段 2 的核心部分**：第三个标签页、搜索、懒加载、六面勾选、密度滑块、常见方块六面映射。
- 数据层保持“语言文件运行时拉取”的方案，符合你选择的方向；如果实测发现某些常用方块缺失，再补一个只含文件名的静态映射，不影响名称的运行时加载。
- 不修改材质 schema，不做数据库迁移，所有改动集中在 `static/js/panels`、`static/css/app.css` 和 i18n JSON，风险可控。

---

## 14. 实现状态（2026-12-07）

已完成：

- [x] 第三个「原版方块」标签页，接入 `text-settings.js`
- [x] 新增 `scripts/build-block-catalog.mjs` / `npm run build:blocks`，从 `_list.json` + 语言文件生成 `static/data/blocks.json`（887 个有效方块、1111 个贴图名、99 个动画贴图）
- [x] 打开标签页先加载本地清单并立即渲染，不再等待整批贴图校验
- [x] 搜索（中文名 / 英文名 / ID）、120 个/批的懒加载网格
- [x] 卡片贴图逐个加载，单张失败只隐藏该图片
- [x] 一次点击直接应用全部六个面，不再提供「应用到」面选择
- [x] 常见方块六面映射（草方块、原木、工作台、熔炉、砂岩楼梯、石英楼梯等）
- [x] 纹理密度滑块移到主设置区「描边大小」下面，仅当前材质含方块贴图时显示
- [x] 玻璃、树叶等方块贴图开启透明与 alpha 裁剪
- [x] 动画贴图裁出第一帧（水、岩浆等）
- [x] 名称语言加载照搬参考项目 `MC_LANGUAGES`：`zh_meme→zh_cn`、`yue→zh_tw`、`lzh_hans→lzh` 逐字转简体，其余加载对应 MC 语言文件
- [x] 13 个语言文件补齐文案
- [x] `tests/block-texture-data.test.ts` 单元测试，`npm test` 全部通过
- [x] `npm run build` 构建通过

已知限制：

- `blocks.json` 基于 `minecraft-assets@1.21.11` 生成；切换资源包版本时需要重新生成。
- 草方块、树叶等贴图在游戏内会按生物群系染色，本工具显示资源包原始灰度贴图。
- 水、岩浆等动画贴图需要先加载原图再裁第一帧，选中后会有短暂的应用延迟。
