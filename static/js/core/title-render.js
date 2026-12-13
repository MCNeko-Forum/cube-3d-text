// 原生标题渲染 API：移植 src/utils/titleRender.ts，并直接复用已移植的原生场景。
import { builtinFontsMap, builtinFontsTextureYOffset } from '../scene/fonts.js';
import { materialLoader } from './material-loader.js';

export const TITLE_DEFAULTS = {
  width: 1200,
  height: 600,
  padding: 0.08,
  fontId: 'Fusion Pixel 10px',
  presetId: 'gradient_blue',
};

let rendering = false;
let renderScenePromise = null;
let lastRenderUrl = null;

function objectAt(value, path) {
  if (!value || typeof value !== 'object' || Array.isArray(value)) throw new Error(`${path} must be an object`);
  return value;
}

function numberAt(value, path, fallback, min, max) {
  if (value === undefined) return fallback;
  if (typeof value !== 'number' || !Number.isFinite(value) || value < min || value > max) {
    throw new Error(`${path} must be a number between ${min} and ${max}`);
  }
  return value;
}

export async function getCapabilities() {
  const presets = await materialLoader.loadAllMaterials();
  return {
    version: 1,
    fonts: Object.keys(builtinFontsMap),
    materialPresets: [...presets].map(([id, material]) => {
      const colors = [material.front, material.up, material.outline].flatMap(face => {
        if (face.mode === 'color') return [face.color];
        if (face.mode === 'gradient') return [face.colorGradualStart, face.colorGradualEnd];
        return [];
      });
      return {
        id,
        kind: material.front.mode === 'image' ? 'texture' : material.front.mode,
        colors: [...new Set(colors)].slice(0, 4),
      };
    }),
    defaults: TITLE_DEFAULTS,
  };
}

export async function prepareTitle(spec) {
  const input = objectAt(spec, 'spec');
  if (input.version !== 1) throw new Error('spec.version must be 1');
  const width = numberAt(input.width, 'spec.width', TITLE_DEFAULTS.width, 256, 4096);
  const height = numberAt(input.height, 'spec.height', TITLE_DEFAULTS.height, 256, 4096);
  if (!Number.isInteger(width) || !Number.isInteger(height) || width * height > 8_000_000) {
    throw new Error('spec dimensions must be whole pixels and at most 8 megapixels');
  }
  const padding = numberAt(input.padding, 'spec.padding', TITLE_DEFAULTS.padding, 0, 0.4);
  if (!Array.isArray(input.lines) || input.lines.length < 1 || input.lines.length > 6) {
    throw new Error('spec.lines must contain 1 to 6 lines');
  }

  const presets = await materialLoader.loadIndex();
  const lines = input.lines.map((raw, index) => {
    const line = objectAt(raw, `spec.lines[${index}]`);
    if (typeof line.text !== 'string' || !line.text.trim() || line.text.length > 80) {
      throw new Error(`spec.lines[${index}].text must contain 1 to 80 characters`);
    }
    const fontId = line.fontId === undefined ? TITLE_DEFAULTS.fontId : line.fontId;
    const presetId = line.presetId === undefined ? TITLE_DEFAULTS.presetId : line.presetId;
    if (typeof fontId !== 'string' || !(fontId in builtinFontsMap)) {
      throw new Error(`spec.lines[${index}].fontId is not an available built-in font`);
    }
    if (typeof presetId !== 'string' || !presets.includes(presetId)) {
      throw new Error(`spec.lines[${index}].presetId is not an available material preset`);
    }
    return {
      text: line.text,
      fontId,
      presetId,
      size: numberAt(line.size, `spec.lines[${index}].size`, 10, 1, 50),
      depth: numberAt(line.depth, `spec.lines[${index}].depth`, 3, 0.1, 20),
      outlineWidth: numberAt(line.outlineWidth, `spec.lines[${index}].outlineWidth`, 0.4, 0, 3),
      letterSpacing: numberAt(line.letterSpacing, `spec.lines[${index}].letterSpacing`, 1, 0, 5),
      x: numberAt(line.x, `spec.lines[${index}].x`, 0, -100, 100),
      y: line.y === undefined ? undefined : numberAt(line.y, `spec.lines[${index}].y`, 0, -100, 100),
      z: numberAt(line.z, `spec.lines[${index}].z`, 0, -100, 100),
      rotX: numberAt(line.rotX, `spec.lines[${index}].rotX`, 0, -180, 180),
      rotY: numberAt(line.rotY, `spec.lines[${index}].rotY`, 0, -180, 180),
      rotZ: numberAt(line.rotZ, `spec.lines[${index}].rotZ`, 0, -180, 180),
    };
  });

  const uniquePresets = [...new Set(lines.map(line => line.presetId))];
  const materials = new Map(await Promise.all(
    uniquePresets.map(async id => [id, await materialLoader.loadMaterial(id)])
  ));
  const totalHeight = lines.reduce((sum, line) => sum + line.size * 1.25, 0);
  let cursor = totalHeight / 2;
  const texts = lines.map(line => {
    const y = line.y ?? cursor - line.size * 0.625;
    cursor -= line.size * 1.25;
    return {
      content: line.text,
      fontId: line.fontId,
      opts: {
        size: line.size,
        depth: line.depth,
        outlineWidth: line.outlineWidth,
        letterSpacing: line.letterSpacing,
        spacingWidth: 0.2,
        x: line.x,
        y,
        z: line.z,
        rotX: line.rotX,
        rotY: line.rotY,
        rotZ: line.rotZ,
        materials: materials.get(line.presetId),
      },
      position: [0, 0, 0],
      rotation: [0, 0, 0],
    };
  });
  return { width, height, padding, texts };
}

function getRenderScene() {
  if (!renderScenePromise) {
    renderScenePromise = (async () => {
      const container = document.createElement('div');
      container.style.cssText = 'position:fixed;left:-10000px;top:0;width:1200px;height:600px;opacity:0;pointer-events:none;';
      document.body.appendChild(container);
      const { mountCubeScene } = await import('../scene/cube-scene.js');
      return mountCubeScene(container, {});
    })();
  }
  return renderScenePromise;
}

export async function renderTitle(spec) {
  if (rendering) throw new Error('A title render is already in progress');
  rendering = true;
  try {
    const prepared = await prepareTitle(spec);
    const scene = await getRenderScene();
    await scene.setTexts(prepared.texts, TITLE_DEFAULTS.fontId, {
      globalTextureYOffset: builtinFontsTextureYOffset[TITLE_DEFAULTS.fontId] ?? 0,
      lite: false,
    });
    await scene.waitForReady({ lineCount: prepared.texts.length, timeout: 15000 });
    const blob = await scene.renderPng({
      revision: scene.renderRevision,
      lineCount: prepared.texts.length,
      width: prepared.width,
      height: prepared.height,
      padding: prepared.padding,
    });
    const fileName = 'cube-3d-text.png';
    const downloadUrl = URL.createObjectURL(blob);
    if (lastRenderUrl) URL.revokeObjectURL(lastRenderUrl);
    lastRenderUrl = downloadUrl;
    const link = document.createElement('a');
    link.href = downloadUrl;
    link.download = fileName;
    link.click();
    return { width: prepared.width, height: prepared.height, fileName, downloadUrl };
  } finally {
    rendering = false;
  }
}

export const getTitleCapabilities = getCapabilities;

if (typeof window !== 'undefined') {
  window.cube3DText = { getCapabilities, renderTitle };
}
