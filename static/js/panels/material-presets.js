// 原生材质预设面板：对齐 TextSettingsMaterialPresets.tsx（预览图 + 状态）。
import { gLang } from '../i18n/index.js';
import { appEvents } from '../core/events.js';

export function mountMaterialPresets(element, options = {}) {
  const container = typeof element === 'string' ? document.querySelector(element) : element;
  if (!container) return null;
  let materials = options.materials || {};
  const onChange = options.onMaterialsChange || (() => {});
  let collections = options.collections || [];
  let loadedMaterials = options.loadedMaterials || new Map();
  let isLoading = options.isLoading === true;
  let error = options.error || '';
  const loadMaterials = options.loadMaterials || (() => {});
  let disposed = false;
  let languageOff = null;

  const i18nText = (node, key) => {
    node.setAttribute('data-i18n', key);
    node.textContent = gLang(key);
    return node;
  };

  const previewStyle = material => {
    const style = {};
    if (!material?.front) return style;
    if (material.front.mode === 'color') style.backgroundColor = material.front.color;
    else if (material.front.mode === 'gradient') {
      style.background = `linear-gradient(180deg, ${material.front.colorGradualStart}, ${material.front.colorGradualEnd})`;
    } else if (material.front.mode === 'image' && typeof material.front.image === 'string') {
      style.backgroundImage = `url(${material.front.image})`;
      style.backgroundSize = 'auto 100%';
      style.imageRendering = 'pixelated';
    }
    return style;
  };

  const iconColor = material => {
    if (!material?.down) return 'white';
    if (material.down.mode === 'color') return material.down.color;
    if (material.down.mode === 'gradient') return material.down.colorGradualEnd;
    return 'white';
  };

  const setState = next => {
    if (next.materials !== undefined) materials = next.materials;
    if (next.collections) collections = next.collections;
    if (next.materialCollections) collections = next.materialCollections;
    if (next.loadedMaterials) loadedMaterials = next.loadedMaterials;
    if (next.isLoading !== undefined) isLoading = next.isLoading;
    if (next.error !== undefined) error = next.error;
    render();
  };

  const render = () => {
    if (disposed) return;
    container.replaceChildren();
    if (isLoading) {
      const state = document.createElement('div');
      state.className = 'preset-state';
      state.append(document.createElement('mdui-circular-progress'), i18nText(document.createElement('span'), 'loadingMaterials'));
      container.append(state);
      return;
    }
    if (error) {
      const state = document.createElement('div');
      state.className = 'preset-state';
      const message = i18nText(document.createElement('span'), 'loadingNotice');
      message.className = 'preset-error';
      const retry = i18nText(document.createElement('mdui-button'), 'retryLoad');
      retry.setAttribute('variant', 'outlined');
      retry.addEventListener('click', () => void loadMaterials());
      state.append(message, retry);
      container.append(state);
      return;
    }

    const grid = document.createElement('div');
    grid.className = 'preset-grid';
    for (const id of collections) {
      const material = loadedMaterials.get(id);
      if (!material) continue;
      const selected = JSON.stringify(material) === JSON.stringify(materials);
      const card = document.createElement('mdui-card');
      card.setAttribute('variant', selected ? 'filled' : 'outlined');
      card.setAttribute('clickable', '');
      card.className = 'preset-item';
      card.title = id;
      const style = previewStyle(material);
      Object.assign(card.style, style);
      if (selected) card.style.borderColor = iconColor(material);
      if (selected) {
        const check = document.createElement('span');
        check.className = 'material-symbols-outlined preset-check';
        check.textContent = 'check_circle';
        check.style.color = iconColor(material);
        card.append(check);
      }
      card.addEventListener('click', () => onChange(JSON.parse(JSON.stringify(material))));
      grid.append(card);
    }
    container.append(grid);
  };

  render();
  languageOff = appEvents.on?.('language:change', render);

  return {
    render,
    setState,
    dispose() { disposed = true; languageOff?.(); container.replaceChildren(); },
  };
}

export default mountMaterialPresets;
