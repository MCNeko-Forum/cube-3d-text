// 生成原版方块纹理清单：static/data/blocks.json
// 用法：node scripts/build-block-catalog.mjs [资源包版本，默认 1.21.11]
import fs from 'node:fs';
import path from 'node:path';
import { buildBlockCatalog } from '../static/js/panels/block-texture-data.js';

const version = process.argv[2] || '1.21.11';
const base = `https://cdn.jsdmirror.com/gh/InventivetalentDev/minecraft-assets@${version}/assets/minecraft`;
const root = path.resolve(import.meta.dirname, '..');
const target = path.join(root, 'static', 'data', 'blocks.json');

async function fetchJson(url) {
  const response = await fetch(url);
  if (!response.ok) throw new Error(`${url}: HTTP ${response.status}`);
  return response.json();
}

const [list, enUs, zhCn] = await Promise.all([
  fetchJson(`${base}/textures/block/_list.json`),
  fetchJson(`${base}/lang/en_us.json`),
  fetchJson(`${base}/lang/zh_cn.json`),
]);

const files = Array.isArray(list.files) ? list.files : [];
const textures = files
  .filter(file => file.endsWith('.png'))
  .map(file => file.slice(0, -4));
const animated = new Set(
  files
    .filter(file => file.endsWith('.png.mcmeta'))
    .map(file => file.replace(/\.png\.mcmeta$/, ''))
);

const blocks = buildBlockCatalog(enUs, zhCn, 'zh_hans', new Set(textures))
  .map(block => ({
    id: block.id,
    name: block.name,
    nameEn: block.nameEn,
    nameZh: block.name,
    texture: block.texture,
    animated: animated.has(block.texture),
  }))
  .sort((a, b) => a.id.localeCompare(b.id));

const output = {
  version,
  textures: [...new Set(textures)].sort(),
  animatedTextures: [...animated].sort(),
  blocks,
};

fs.mkdirSync(path.dirname(target), { recursive: true });
fs.writeFileSync(target, `${JSON.stringify(output, null, 2)}\n`, 'utf8');
console.log(`wrote ${path.relative(root, target)}: ${blocks.length} blocks, ${textures.length} textures`);
