---
name: cube-3d-text
description: Cube 3D Text の Web アプリで、透明背景の 3D テキスト PNG タイトル画像を作成します。Minecraft 風の立体文字タイトルに使用します。
---

# Cube 3D Text PNG タイトル

Cube 3D Text はブラウザーだけで動く 3D テキストレンダラーです。スクリプト向けの入口は `mode=render` ページで、UI をすべて隠し、ローカルの作業データの読み書きも行わず、`window.cube3DText` だけを公開します。`https://www.mcneko.com/tools/3dtext/?mode=render`（ミラー：`https://3dt.easecation.net/?mode=render`、自前デプロイの場合は `https://host/tools/3dtext/?mode=render` のようなサブパス）を開き、`window.cube3DText` が使えるまで待ちます。このページが真っ白に見えるのは正常です。

ページ内で JavaScript を実行し、ダウンロードされたファイル（または返された blob）を読み取れるブラウザーツールを使用します。通常のページ評価が読み取り専用なら、DevTools/CDP の実行機能を使います。

## 一覧はオンラインで取得し、書き込まない

`await window.cube3DText.getCapabilities()` が最新の正しい情報源です：

- `fonts`：`fontId` に指定できるフォント ID の一覧。`fontDetails[id]` は `{ source: "builtin" | "remote", licence: "open" | "restricted", scripts? }`。内蔵フォントは `scripts`（`latin`、`han`、`kana`、`hangul` の字形対応）も返します。リモートフォントは第三者の CDN から読み込み、source と licence だけを返します。書いた文字を収録したフォントを選び、`licence: "restricted"` は商用利用に制限がある点に注意してください。
- `materialPresets`：`[{ id, kind: "gradient" | "texture" | "color", colors }]`。`id` が `presetId` です。
- `blockCatalog`：`{ version, count, url, textureBaseUrl }`（バニラの Minecraft ブロック）。`fetch(blockCatalog.url)` は `{ version, textures, animatedTextures, blocks: [{ id, name, nameEn, nameZh, texture, animated }] }` を返し、`blocks[].id` が `blockId` です。
- `defaults`：`{ width, height, padding, fontId, presetId }`（1200、600、0.08、`Fusion Pixel 10px`、`gradient_blue`）。

## レンダリング

タイトル全体をページ内で一度に送信します。呼び出しはレンダリング完了後に解決し、`cube-3d-text.png` という名前の透明 PNG のダウンロードを開始します。

```js
await window.cube3DText.renderTitle({
  version: 1,
  width: 1200,
  height: 600,
  lines: [{ text: "タイトル", presetId: "gradient_blue" }]
})
// => { width: 1200, height: 600, fileName: "cube-3d-text.png", downloadUrl: "blob:..." }
```

仕様フィールド：
- `version` は `1` である必要があります。`width`、`height` は整数 256-4096（合計 8,000,000 ピクセルまで）。`padding` は 0-0.4（0.08）。
- `lines`：1-6 項目、`text` は必須（1-80 文字）。各行の省略可能項目：`fontId`（`fonts` から）、`presetId`（`materialPresets` から、既定 `gradient_blue`）、`blockId`（`blockCatalog` から。そのブロックのテクスチャで 6 面を置き換え、輪郭は `presetId` のまま）、`blockDensity` 0.1-16（1、テクスチャの繰り返し密度）、`size` 1-50（10）、`depth` 0.1-20（3）、`outlineWidth` 0-3（0.4）、`letterSpacing` 0-5（1）、`x` / `y` / `z` -100-100、`rotX` / `rotY` / `rotZ` -180-180（度単位）。括弧内は既定値です。
- `y` を省略すると行が自動で縦に並びます（行の高さは `size * 1.25`）。その他の省略した座標は 0 です。固定の透視カメラが行と `padding` に合わせて自動で画角を調整します。

ファイルを受け取り、画像を確認します。ブラウザーツールがダウンロードを検出できない場合は、同じタブですぐに `fetch(downloadUrl)` してください。blob URL は次の `renderTitle` 呼び出しで無効になります。同時に実行できるレンダリングは 1 つだけで、実行中は `A title render is already in progress` で拒否されるため、必ず `await` します。検証エラーは `spec.lines[0].fontId is not an available font`、`spec.lines[0].blockId is not an available vanilla block`、`spec.lines[0].presetId is not an available material preset` のようにフィールド名を示します。

制限：出力は常に指定サイズの透明 PNG です。カメラ、背景色、オーバーレイ効果、ユーザーがアップロードしたフォントは操作画面（同じサイトで `mode=render` を外す）でのみ利用できます。レンダリングにはネットワーク接続が必要です：内蔵フォントは `static.easecation.net`、リモートフォントは各 CDN、ブロックテクスチャは `blockCatalog.textureBaseUrl` から読み込みます。読み込めない場合、`renderTitle` は約 35 秒後に `Timed out waiting for the scene to be ready`（フォント）または `Timed out waiting for the textures to load`（テクスチャ）で拒否されます。調整が必要な場合だけデータを変更して再実行し、スライダーを順番に操作したり、固定時間の待機で完了を推測したりしないでください。ブラウザーツールがページ内 JavaScript の実行やダウンロード/blob の取得に対応しない場合は、その制限をユーザーに伝えてください。
