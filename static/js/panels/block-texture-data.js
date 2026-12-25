// 原版方块纹理数据层：本地方块清单、语言文件、贴图候选规则与缓存。
// 贴图与语言文件均来自 minecraft-assets@26.4.1，CDN 已确认允许跨域读取。
import { staticUrl } from '../core/static-url.js';

const MC_VERSION = '26.4.1';
const MC_ASSETS_BASE =
  `https://cdn.jsdmirror.com/gh/InventivetalentDev/minecraft-assets@${MC_VERSION}/assets/minecraft`;
const LANG_BASE = `${MC_ASSETS_BASE}/lang/`;
const CACHE_NAME = `mc-assets@${MC_VERSION}`;
const LOCAL_BLOCKS_URL = staticUrl('static/data/blocks.json');
const BLOCK_KEY_PREFIX = 'block.minecraft.';

export const BLOCK_TEXTURE_BASE = `${MC_ASSETS_BASE}/textures/block/`;

// 在线方块清单地址：脚本渲染 API 的 getCapabilities().blockCatalog.url 也指向这里。
export const BLOCK_CATALOG_URL = LOCAL_BLOCKS_URL;

export const BLOCK_FACES = ['front', 'back', 'up', 'down', 'left', 'right'];

// 与参考项目 mc-achievement-generator 的 MC_LANGUAGES 完全一致：
// 梗体对接 Teahouse-Studios/mcwzh-meme-resourcepack，粤语复用 zh_tw，简体文言由 lzh 逐字转换。
const MC_LANG_FILES = {
  zh_hans: 'zh_cn',
  zh_meme: 'zh_cn',
  zh_hant: 'zh_tw',
  yue: 'zh_tw',
  lzh: 'lzh',
  lzh_hans: 'lzh',
  ja: 'ja_jp',
  ko: 'ko_kr',
  en_us: 'en_us',
  ru: 'ru_ru',
  id: 'id_id',
  de: 'de_de',
};
// 梗体中文方块名对接 Teahouse-Studios/mcwzh-meme-resourcepack（CC BY-SA 4.0），
// 按 commit 固定版本；叠加 lang_sfw 模块（适合公开场合的替换），加载失败时回退原版 zh_cn
const MC_MEME_LANGUAGE_URL =
  'https://cdn.jsdmirror.com/gh/Teahouse-Studios/mcwzh-meme-resourcepack@5364f1ed1cf4c8c584862fa8a9641f1000463867/modules/meme_resourcepack/assets/minecraft/lang/zh_meme.json';
const MC_MEME_SFW_URL =
  'https://cdn.jsdmirror.com/gh/Teahouse-Studios/mcwzh-meme-resourcepack@5364f1ed1cf4c8c584862fa8a9641f1000463867/modules/lang_sfw/add.json';

const DERIVED_LANGUAGES = { lzh_hans: 'lzh' };

const CHINESE_LANGUAGES = new Set([
  'zh_hans', 'zh_meme', 'zh_hant', 'yue', 'lzh', 'lzh_hans',
]);

const SORT_LOCALES = {
  zh_hans: 'zh-CN',
  zh_meme: 'zh-CN',
  zh_hant: 'zh-TW',
  yue: 'zh-HK',
  lzh: 'zh-CN',
  lzh_hans: 'zh-CN',
  ja: 'ja-JP',
  ko: 'ko-KR',
  en_us: 'en-US',
  de: 'de-DE',
  ru: 'ru-RU',
  id: 'id-ID',
};

const SIDE_FACES = new Set(['front', 'back', 'left', 'right']);

// 这些方块六个面不能只靠文件名规则，需要单独指定。
const BLOCK_FACE_EXCEPTIONS = {
  grass_block: { up: 'grass_block_top', down: 'dirt', side: 'grass_block_side' },
  mycelium: { up: 'mycelium_top', down: 'dirt', side: 'mycelium_side' },
  podzol: { up: 'podzol_top', down: 'dirt', side: 'podzol_side' },
  dirt_path: { up: 'dirt_path_top', down: 'dirt', side: 'dirt_path_side' },
  farmland: { up: 'farmland', down: 'dirt', side: 'dirt' },
  crafting_table: {
    up: 'crafting_table_top', down: 'oak_planks',
    side: 'crafting_table_side', front: 'crafting_table_front',
  },
  furnace: { up: 'furnace_top', down: 'furnace_top', side: 'furnace_side', front: 'furnace_front' },
  carved_pumpkin: { up: 'pumpkin_top', down: 'pumpkin_top', side: 'pumpkin_side', front: 'carved_pumpkin' },
  jack_o_lantern: { up: 'pumpkin_top', down: 'pumpkin_top', side: 'pumpkin_side', front: 'jack_o_lantern' },
  bookshelf: { up: 'oak_planks', down: 'oak_planks', side: 'bookshelf' },
  beehive: { up: 'beehive_end', down: 'beehive_end', side: 'beehive_side', front: 'beehive_front' },
  bee_nest: { up: 'bee_nest_top', down: 'bee_nest_top', side: 'bee_nest_side', front: 'bee_nest_front' },
  sticky_piston: { up: 'piston_top_sticky', down: 'piston_bottom', side: 'piston_side' },
  hopper: { up: 'hopper_top', down: 'hopper_outside', side: 'hopper_outside' },
  cartography_table: { up: 'cartography_table_top', down: 'birch_planks', side: 'cartography_table_side1' },
  fletching_table: { up: 'fletching_table_top', down: 'birch_planks', side: 'fletching_table_side' },
  smithing_table: { up: 'smithing_table_top', down: 'smithing_table_bottom', side: 'smithing_table_side' },
  loom: { up: 'loom_top', down: 'loom_bottom', side: 'loom_side', front: 'loom_front' },
  barrel: { up: 'barrel_top', down: 'barrel_bottom', side: 'barrel_side' },
  composter: { up: 'composter_top', down: 'composter_bottom', side: 'composter_side' },
  cauldron: { up: 'cauldron_top', down: 'cauldron_bottom', side: 'cauldron_side' },
  observer: {
    up: 'observer_top', down: 'observer_top',
    side: 'observer_side', front: 'observer_front', back: 'observer_back',
  },
  piston: { up: 'piston_top', down: 'piston_bottom', side: 'piston_side' },
  dispenser: { up: 'dispenser_top', down: 'dispenser_top', side: 'dispenser_side', front: 'dispenser_front' },
  dropper: { up: 'dropper_top', down: 'dropper_top', side: 'dropper_side', front: 'dropper_front' },
  bamboo_block: { up: 'bamboo_block_top', down: 'bamboo_block_top', side: 'bamboo_block' },
  dried_kelp_block: { up: 'dried_kelp_top', down: 'dried_kelp_bottom', side: 'dried_kelp_side' },
  infested_deepslate: { up: 'deepslate_top', down: 'deepslate_top', side: 'deepslate' },
};

// 台阶、楼梯、墙、栅栏等共用基础方块贴图。
const VARIANT_PATTERN =
  /^(.+)_(wall_hanging_sign|hanging_sign|wall_sign|pressure_plate|fence_gate|stairs|slab|wall|fence|button|sign)$/;

const WOOD_TYPES = new Set([
  'oak', 'spruce', 'birch', 'jungle', 'acacia', 'dark_oak',
  'mangrove', 'cherry', 'bamboo', 'crimson', 'warped', 'pale_oak', 'poplar',
]);

const BASE_TEXTURE_ALIASES = {
  quartz: ['quartz_block_side', 'quartz_block_top', 'quartz_block'],
  purpur: ['purpur_block'],
};

// 这些方块没有与 ID 同名的贴图，需要显式指定一个代表贴图。
const PRIMARY_TEXTURE_ALIASES = {
  sticky_piston: ['piston_top_sticky', 'piston_side', 'piston_bottom'],
  // 26.4 起柱子类贴图拆成了 _top / _side，用侧面当代表贴图。
  calcite_pillar: ['calcite_pillar_side', 'calcite_pillar_top'],
  purpur_pillar: ['purpur_pillar_side', 'purpur_pillar_top'],
  quartz_pillar: ['quartz_pillar_side', 'quartz_pillar_top'],
  grindstone: ['grindstone_side', 'grindstone_round', 'grindstone_pivot'],
  bamboo: ['bamboo_stalk', 'bamboo_small_leaves', 'bamboo_singleleaf'],
  campfire: ['campfire_log', 'campfire_fire'],
  soul_campfire: ['soul_campfire_log_lit', 'soul_campfire_fire'],
  moss_carpet: ['moss_block'],
  pale_moss_carpet: ['pale_moss_block'],
  sniffer_egg: ['sniffer_egg_not_cracked_top', 'sniffer_egg_not_cracked_north'],
  dried_ghast: ['dried_ghast_hydration_0_top', 'dried_ghast_hydration_0_tentacles'],
  wheat: ['wheat_stage7'],
  carrots: ['carrots_stage3'],
  potatoes: ['potatoes_stage3'],
  beetroots: ['beetroots_stage3'],
  nether_wart: ['nether_wart_stage2'],
  sweet_berry_bush: ['sweet_berry_bush_stage3'],
  cocoa: ['cocoa_stage2'],
  pitcher_crop: ['pitcher_crop_top', 'pitcher_crop_bottom'],
  torchflower_crop: ['torchflower_crop_stage1'],
  bamboo_sapling: ['bamboo_stage0'],
  // 涂蜡铜系列沿用未涂蜡的铜贴图。
  waxed_copper_block: ['copper_block'],
  waxed_cut_copper: ['cut_copper'],
  waxed_chiseled_copper: ['chiseled_copper'],
  waxed_copper_bulb: ['copper_bulb'],
  waxed_copper_grate: ['copper_grate'],
  waxed_exposed_copper: ['exposed_copper'],
  waxed_exposed_cut_copper: ['exposed_cut_copper'],
  waxed_exposed_chiseled_copper: ['exposed_chiseled_copper'],
  waxed_exposed_copper_bulb: ['exposed_copper_bulb'],
  waxed_exposed_copper_grate: ['exposed_copper_grate'],
  waxed_oxidized_copper: ['oxidized_copper'],
  waxed_oxidized_cut_copper: ['oxidized_cut_copper'],
  waxed_oxidized_chiseled_copper: ['oxidized_chiseled_copper'],
  waxed_oxidized_copper_bulb: ['oxidized_copper_bulb'],
  waxed_oxidized_copper_grate: ['oxidized_copper_grate'],
  waxed_weathered_copper: ['weathered_copper'],
  waxed_weathered_cut_copper: ['weathered_cut_copper'],
  waxed_weathered_chiseled_copper: ['weathered_chiseled_copper'],
  waxed_weathered_copper_bulb: ['weathered_copper_bulb'],
  waxed_weathered_copper_grate: ['weathered_copper_grate'],
  // 贴图名与方块 ID 不一致的完整方块。
  snow_block: ['snow'],
  magma_block: ['magma'],
  smooth_quartz: ['quartz_block_bottom'],
  smooth_sandstone: ['sandstone_top'],
  smooth_red_sandstone: ['red_sandstone_top'],
  dried_kelp_block: ['dried_kelp_side', 'dried_kelp_top', 'dried_kelp_bottom'],
  frosted_ice: ['frosted_ice_0'],
  brittle_ice: ['brittle_ice_0'],
  suspicious_sand: ['suspicious_sand_0'],
  suspicious_gravel: ['suspicious_gravel_0'],
  infested_cobblestone: ['cobblestone'],
  infested_stone: ['stone'],
  infested_stone_bricks: ['stone_bricks'],
  infested_mossy_stone_bricks: ['mossy_stone_bricks'],
  infested_cracked_stone_bricks: ['cracked_stone_bricks'],
  infested_chiseled_stone_bricks: ['chiseled_stone_bricks'],
  infested_deepslate: ['deepslate'],
};

// 这些方块在资源包里没有独立方块贴图（横幅、床、头颅等使用实体贴图），
// 提前过滤可以少发很多无效请求，也让网格更干净。
const SKIP_IDS = new Set(['air', 'cave_air', 'void_air', 'moving_piston', 'piston_head', 'bubble_column', 'light']);
const SKIP_PREFIXES = ['potted_', 'test_block_'];
const SKIP_SUFFIXES = ['_banner', '_wall_banner', '_bed', '_head', '_skull', '_wall_head', '_wall_skull'];

function shouldSkipBlock(id) {
  if (!id) return true;
  if (SKIP_IDS.has(id)) return true;
  if (id.startsWith('banner.')) return true;
  if (SKIP_PREFIXES.some(prefix => id.startsWith(prefix))) return true;
  if (SKIP_SUFFIXES.some(suffix => id.endsWith(suffix))) return true;
  if (isIncompleteBlock(id)) return true;
  return false;
}

// 不完整方块（非完整方块）只占整格的一部分：台阶、楼梯、墙、栅栏、门、告示牌、
// 蜡烛、植物等。它们贴到完整正方体上不是缺一块就是重复基础方块的贴图，直接剔除。
const INCOMPLETE_SUFFIXES = [
  '_slab', '_stairs', '_wall', '_fence', '_fence_gate', '_pressure_plate', '_button',
  '_door', '_trapdoor', '_sign', '_pane', '_carpet', '_sapling', '_torch',
  '_candle', '_shelf', '_bars', '_chain', '_rod', '_plant', '_vines', '_coral',
  '_fan', '_bud', '_cluster', '_tulip', '_bush', '_grass', '_rail', '_crop',
  '_dripleaf', '_eyeblossom', '_fungus', '_mushroom', '_egg', '_anvil', '_bluet',
  '_orchid', '_litter', '_valley', '_pad', '_propagule', '_sprouts', '_wart',
  '_daisy', '_petals', '_shrub', '_clump', '_vein', '_pickle', '_campfire',
  '_fire', '_blossom', '_hook', '_rose', '_moss', '_crystal', '_fern',
  '_stand', '_frame', '_pot', '_portal', '_wire', '_shrieker', '_cane',
  '_dandelion', '_azalea', '_flower',
];

// 后缀规则覆盖不到的不完整方块：单独的植物、容器、红石元件等。
// 注意 crimson_stem / warped_stem 等是完整方块，所以茎类只在这里单独列出植物部分。
const INCOMPLETE_IDS = new Set([
  'allium', 'anvil', 'azalea', 'bamboo', 'beetroots', 'bell', 'bush', 'cake',
  'calibrated_sculk_sensor', 'campfire', 'candle', 'carrots', 'cauldron', 'cobweb',
  'cocoa', 'comparator', 'composter', 'conduit', 'cornflower', 'dandelion',
  'daylight_detector', 'dirt_path', 'dried_ghast', 'enchanting_table', 'farmland',
  'fern', 'fire', 'frogspawn', 'glow_lichen', 'grindstone', 'heavy_core', 'hopper',
  'icicle', 'kelp', 'ladder', 'lantern', 'lava', 'lectern', 'lever', 'lilac',
  'peony', 'poppy', 'potatoes', 'rail', 'repeater', 'scaffolding', 'sculk_sensor',
  'seagrass', 'snow', 'stonecutter', 'sunflower', 'tall_seagrass', 'torch',
  'torchflower', 'tripwire', 'vine', 'water', 'wheat', 'wildflowers',
  'attached_melon_stem', 'attached_pumpkin_stem', 'big_dripleaf_stem', 'melon_stem',
  'mushroom_stem', 'pumpkin_stem',
  'crimson_roots', 'hanging_roots', 'mangrove_roots', 'warped_roots',
  'copper_lantern', 'exposed_copper_lantern', 'oxidized_copper_lantern',
  'soul_lantern', 'weathered_copper_lantern',
]);

export function isIncompleteBlock(id) {
  if (!id) return true;
  if (INCOMPLETE_IDS.has(id)) return true;
  return INCOMPLETE_SUFFIXES.some(suffix => id.endsWith(suffix));
}

// 台阶/楼梯/墙等变体没有独立贴图时，把基础方块的六面映射借过来。
function canonicalBaseId(base) {
  if (!base || WOOD_TYPES.has(base)) return '';
  if (base.endsWith('_brick') || base.endsWith('_tile')) return `${base}s`;
  if (base === 'quartz') return 'quartz_block';
  if (base === 'purpur') return 'purpur_block';
  return base;
}

const minecraftLanguages = new Map();
const derivedMinecraftLanguages = new Map();
const probePromises = new Map();
const normalizedTextures = new Map();
const primaryPromises = new Map();
const facePromises = new Map();
let localCatalogPromise = null;
let localCatalogMeta = { version: '', count: 0 };
let textureInfo = { names: new Set(), animated: new Set() };

function prettify(id) {
  return id
    .split('_')
    .filter(Boolean)
    .map(word => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');
}

export function textureUrl(textureName) {
  return `${BLOCK_TEXTURE_BASE}${textureName}.png`;
}

const convertStrings = value => Array.isArray(value)
  ? value.map(convertStrings)
  : value && typeof value === 'object'
    ? Object.fromEntries(Object.entries(value).map(([key, text]) => [key, convertStrings(text)]))
    : typeof value === 'string' && typeof toSimplified === 'function'
      ? toSimplified(value)
      : value;

async function fetchJson(url) {
  let cache = null;
  if (typeof caches !== 'undefined') {
    try {
      cache = await caches.open(CACHE_NAME);
    } catch {
      cache = null;
    }
  }
  if (cache) {
    try {
      const cached = await cache.match(url);
      if (cached) return await cached.json();
    } catch {
      /* 缓存损坏时继续走网络 */
    }
  }
  const response = await fetch(url);
  if (!response.ok) throw new Error(`HTTP ${response.status}`);
  if (cache) {
    try {
      await cache.put(url, response.clone());
    } catch {
      /* 缓存写入失败不影响使用 */
    }
  }
  return response.json();
}

// 与参考项目同名同行为：按工具语言映射到 Minecraft 语言文件，并按文件缓存。
function loadMinecraftLanguage(language) {
  const code = MC_LANG_FILES[language] || 'en_us';
  // 梗体中文与简体中文共用 zh_cn 作为回退，但缓存键要独立，避免互相覆盖
  const cacheKey = language === 'zh_meme' ? 'zh_meme' : code;
  if (!minecraftLanguages.has(cacheKey)) {
    const request =
      language === 'zh_meme'
        ? Promise.all([
            fetchJson(MC_MEME_LANGUAGE_URL),
            fetchJson(MC_MEME_SFW_URL).catch(() => ({})),
          ]).then(([meme, sfw]) => ({ ...meme, ...sfw }))
            .catch(() => fetchJson(`${LANG_BASE}zh_cn.json`).catch(() => ({})))
        : fetchJson(`${LANG_BASE}${code}.json`).catch(() => ({}));
    minecraftLanguages.set(cacheKey, request);
  }
  const data = minecraftLanguages.get(cacheKey);
  if (!DERIVED_LANGUAGES[language]) return data;
  if (!derivedMinecraftLanguages.has(language)) {
    derivedMinecraftLanguages.set(
      language,
      data.then(dictionary => convertStrings(dictionary))
    );
  }
  return derivedMinecraftLanguages.get(language);
}

export function buildBlockCatalog(enUsDictionary, currentDictionary, language = 'en_us', textureNames = null) {
  const enUs = enUsDictionary || {};
  const current = currentDictionary || enUs;
  const blocks = [];
  for (const key of Object.keys(enUs)) {
    if (!key.startsWith(BLOCK_KEY_PREFIX)) continue;
    const id = key.slice(BLOCK_KEY_PREFIX.length);
    if (shouldSkipBlock(id)) continue;
    const texture = textureNames
      ? primaryTextureCandidates(id).find(name => textureNames.has(name))
      : '';
    if (textureNames && !texture) continue;
    const enName = enUs[key];
    const localized = current[key];
    const block = {
      id,
      name: localized || enName || prettify(id),
      nameEn: enName || prettify(id),
    };
    if (texture) block.texture = texture;
    blocks.push(block);
  }
  const locale = SORT_LOCALES[language] || 'en-US';
  blocks.sort((a, b) => a.name.localeCompare(b.name, locale));
  return blocks;
}

export function isChineseLanguage(language) {
  return CHINESE_LANGUAGES.has(language);
}

// 本地清单优先：与参考项目的 items.json 一样，列表不依赖 CDN，打开即可渲染。
export function loadLocalCatalog() {
  if (!localCatalogPromise) {
    localCatalogPromise = fetch(LOCAL_BLOCKS_URL)
      .then(response => {
        if (!response.ok) throw new Error(`HTTP ${response.status}`);
        return response.json();
      })
      .then(data => {
        const blocks = Array.isArray(data?.blocks) ? data.blocks : [];
        localCatalogMeta = {
          version: typeof data?.version === 'string' ? data.version : '',
          count: blocks.length,
        };
        textureInfo = {
          names: new Set(Array.isArray(data?.textures) ? data.textures : []),
          animated: new Set(Array.isArray(data?.animatedTextures) ? data.animatedTextures : []),
        };
        return blocks;
      })
      .catch(error => {
        localCatalogPromise = null;
        throw error;
      });
  }
  return localCatalogPromise;
}

// 在线清单的元信息：脚本渲染 API 用它告诉调用方去哪里读取方块列表。
export function getBlockCatalogMeta() {
  return {
    version: localCatalogMeta.version,
    count: localCatalogMeta.count,
    url: LOCAL_BLOCKS_URL,
    textureBaseUrl: BLOCK_TEXTURE_BASE,
  };
}

// 与参考项目一致：每次语言切换都加载对应 Minecraft 语言文件；失败时返回空对象。
export function loadLocalizedNames(language) {
  return loadMinecraftLanguage(language);
}

export function blockDisplayName(block, dictionary, language) {
  const localized = dictionary?.[`${BLOCK_KEY_PREFIX}${block.id}`]
    || dictionary?.[`item.minecraft.${block.id}`];
  if (localized) return localized;
  if (isChineseLanguage(language)) {
    return block.nameZh || block.name || block.nameEn || block.id;
  }
  return block.nameEn || block.name || block.id;
}

export function primaryTextureCandidates(id) {
  const candidates = [];
  const add = value => {
    if (value && !candidates.includes(value)) candidates.push(value);
  };

  const aliases = PRIMARY_TEXTURE_ALIASES[id];
  if (aliases) aliases.forEach(add);

  // 先处理明确的变体映射，让最可能的贴图排在最前面，减少无效请求。
  if (id.endsWith('_door')) {
    add(`${id}_top`);
    add(`${id}_bottom`);
  } else if (id.endsWith('_carpet')) {
    add(`${id.slice(0, -7)}_wool`);
  } else if (id.endsWith('_pane')) {
    add(id.slice(0, -5));
  } else if (id.endsWith('_wall_torch')) {
    add(id.replace(/_wall_torch$/, '_torch'));
  } else if (id === 'wall_torch') {
    add('torch');
  } else if (id.endsWith('_wood')) {
    add(`${id.slice(0, -5)}_log`);
  } else if (id.endsWith('_hyphae')) {
    add(`${id.slice(0, -7)}_stem`);
  } else {
    const variant = VARIANT_PATTERN.exec(id);
    if (variant) {
      const base = variant[1];
      if (base.endsWith('_brick') || base.endsWith('_tile')) {
        add(`${base}s`);
      } else if (WOOD_TYPES.has(base)) {
        add(`${base}_planks`);
      } else if (BASE_TEXTURE_ALIASES[base]) {
        BASE_TEXTURE_ALIASES[base].forEach(add);
      }
      add(base);
    }
  }

  add(id);
  if (id === 'water') add('water_still');
  if (id === 'lava') add('lava_still');
  if (id === 'fire') add('fire_0');
  if (id === 'soul_fire') add('soul_fire_0');
  if (id === 'redstone_wire') add('redstone_dust_dot');

  add(`${id}_top`);
  add(`${id}_side`);
  add(`${id}_front`);
  add(`${id}_bottom`);
  return candidates;
}

export function faceTextureCandidates(id, face) {
  const candidates = [];
  const add = value => {
    if (value && !candidates.includes(value)) candidates.push(value);
  };

  const exception = BLOCK_FACE_EXCEPTIONS[id];
  if (exception) {
    const override = exception[face] || (SIDE_FACES.has(face) ? exception.side : null);
    if (override) add(override);
  }

  if (id.endsWith('_log') || id.endsWith('_stem')) {
    if (face === 'up' || face === 'down') add(`${id}_top`);
    else add(id);
  }

  const variant = VARIANT_PATTERN.exec(id);
  if (variant) {
    const baseId = canonicalBaseId(variant[1]);
    if (baseId) {
      for (const candidate of faceTextureCandidates(baseId, face)) add(candidate);
    }
  }

  if (face === 'up') {
    add(`${id}_top`);
    add(id);
  } else if (face === 'down') {
    add(`${id}_bottom`);
    add(`${id}_top`);
    add(id);
  } else if (face === 'front') {
    add(`${id}_front`);
    add(`${id}_side`);
    add(id);
  } else if (face === 'back') {
    add(`${id}_back`);
    add(`${id}_side`);
    add(id);
  } else {
    add(`${id}_side`);
    add(id);
  }
  return candidates;
}

function probeTexture(textureName) {
  const url = textureUrl(textureName);
  if (!probePromises.has(url)) {
    const promise = new Promise(resolve => {
      if (typeof Image === 'undefined') {
        resolve(null);
        return;
      }
      const image = new Image();
      let settled = false;
      let timer = null;
      const finish = ok => {
        if (settled) return;
        settled = true;
        if (timer) clearTimeout(timer);
        resolve(ok ? image : null);
      };
      image.crossOrigin = 'anonymous';
      image.decoding = 'async';
      image.onload = () => finish(true);
      image.onerror = () => finish(false);
      timer = setTimeout(() => finish(false), 5000);
      image.src = url;
    });
    probePromises.set(url, promise);
  }
  return probePromises.get(url);
}

function normalizeTexture(textureName) {
  if (normalizedTextures.has(textureName)) return normalizedTextures.get(textureName);
  let promise;
  if (!textureInfo.animated.has(textureName)) {
    // 普通静态贴图直接用 CDN URL，不需要任何网络探测。
    promise = Promise.resolve({ url: textureUrl(textureName), textureName });
  } else {
    // 动画贴图是 16×N 的竖条，只取第一帧，避免在面上显示成多层。
    promise = probeTexture(textureName).then(image => {
      if (!image) return { url: textureUrl(textureName), textureName };
      try {
        const width = image.naturalWidth || image.width || 0;
        const height = image.naturalHeight || image.height || 0;
        if (width > 0 && height > width) {
          const canvas = document.createElement('canvas');
          canvas.width = width;
          canvas.height = width;
          const context = canvas.getContext('2d');
          if (context) {
            context.drawImage(image, 0, 0, width, width, 0, 0, width, width);
            return {
              url: canvas.toDataURL('image/png'),
              textureName,
              cropped: true,
            };
          }
        }
      } catch {
        /* 跨域或 canvas 失败时保留原始 URL */
      }
      return { url: textureUrl(textureName), textureName };
    });
  }
  normalizedTextures.set(textureName, promise);
  return promise;
}

function pickPrimaryTextureName(id) {
  return primaryTextureCandidates(id).find(name => textureInfo.names.has(name)) || '';
}

async function resolvePrimary(id) {
  await loadLocalCatalog();
  const textureName = pickPrimaryTextureName(id);
  if (!textureName) return null;
  return normalizeTexture(textureName);
}

export function resolvePrimaryTexture(id) {
  if (!primaryPromises.has(id)) {
    const promise = resolvePrimary(id).catch(() => null);
    primaryPromises.set(id, promise);
  }
  return primaryPromises.get(id);
}

async function resolveFaces(id) {
  await loadLocalCatalog();
  const primaryName = pickPrimaryTextureName(id);
  if (!primaryName) return null;
  const faces = {};
  await Promise.all(BLOCK_FACES.map(async face => {
    const textureName = faceTextureCandidates(id, face)
      .find(candidate => textureInfo.names.has(candidate)) || primaryName;
    faces[face] = await normalizeTexture(textureName);
  }));
  return { primary: await normalizeTexture(primaryName), faces };
}

export function resolveFaceTextures(id) {
  if (!facePromises.has(id)) {
    const promise = resolveFaces(id).catch(() => null);
    facePromises.set(id, promise);
  }
  return facePromises.get(id);
}
