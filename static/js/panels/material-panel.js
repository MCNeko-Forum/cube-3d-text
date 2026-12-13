// 原生材质主面板：对齐 TextSettingsMaterialPanel.tsx 的结构与类名。
// 六面（front/back/up/down/left/right/outline）的 color/gradient/image 配置 + 导入导出。
import { gLang } from '../i18n/index.js';
import { appEvents } from '../core/events.js';
import { mountColorPicker } from './color-picker.js';
import { serializeMaterial, deserializeMaterial, isSerializedMaterial } from '../scene/material-serializer.js';
import { appMessage } from '../core/message.js';

const faces = ['front', 'back', 'up', 'down', 'left', 'right', 'outline'];
const FACE_LABEL_KEY = { front: 'front', back: 'back', up: 'up', down: 'down', left: 'left', right: 'right', outline: 'outline' };

export function mountMaterialPanel(element, options = {}) {
  const container = typeof element === 'string' ? document.querySelector(element) : element;
  if (!container) return null;
  let materials = options.materials || {};
  const onChange = options.onMaterialsChange || (() => {});
  const configs = {};
  for (const f of faces) configs[f] = {};
  let openFace = options.openFace || null;
  let activeImageFace = null;
  let disposed = false;
  let languageOff = null;
  let colorHandles = [];

  const i18nText = (node, key) => {
    node.setAttribute('data-i18n', key);
    node.textContent = gLang(key);
    return node;
  };
  const faceLabel = face => gLang(FACE_LABEL_KEY[face]);
  const optionChange = (face, patch) => {
    materials = { ...materials, [face]: { ...materials[face], ...patch } };
    onChange(materials);
  };

  const slider = (labelKey, min, max, step, value, onValue) => {
    const field = document.createElement('div');
    field.className = 'face-field';
    field.append(i18nText(document.createElement('span'), labelKey));
    const row = document.createElement('div');
    row.className = 'setting-row numeric-row';
    const range = document.createElement('mdui-slider');
    range.setAttribute('min', String(min)); range.setAttribute('max', String(max)); range.setAttribute('step', String(step));
    range.value = String(value);
    const numeric = document.createElement('mdui-text-field');
    numeric.className = 'numeric-input';
    numeric.setAttribute('type', 'number');
    numeric.setAttribute('variant', 'outlined');
    numeric.setAttribute('min', String(min)); numeric.setAttribute('max', String(max)); numeric.setAttribute('step', String(step));
    numeric.value = String(value);
    range.addEventListener('input', e => {
      const num = Number(e.target.value);
      numeric.value = String(num);
      onValue(num);
    });
    numeric.addEventListener('input', e => {
      const raw = e.target?.value;
      if (typeof raw !== 'string' || raw === '') return;
      const num = Number(raw);
      if (!Number.isFinite(num)) return;
      range.value = String(num);
      onValue(num);
    });
    row.append(range, numeric);
    field.append(row);
    return field;
  };

  const swatchStyle = face => {
    const opt = materials[face];
    if (!opt) return '';
    if (opt.mode === 'color') return opt.color;
    if (opt.mode === 'gradient') return `linear-gradient(135deg, ${opt.colorGradualStart}, ${opt.colorGradualEnd})`;
    return opt.image || '';
  };

  const buildFace = face => {
    const opt = materials[face] || { mode: 'color', color: '#ffffff' };
    const open = openFace === face;
    const wrap = document.createElement('div');
    wrap.className = `section-collapse material-face ${open ? 'open' : ''}`;
    const header = document.createElement('button');
    header.type = 'button';
    header.className = 'section-collapse-header';
    header.setAttribute('aria-expanded', String(open));
    const chevron = document.createElement('span');
    chevron.className = 'material-symbols-outlined section-chevron';
    chevron.textContent = open ? 'expand_more' : 'chevron_right';
    const title = document.createElement('span');
    title.className = 'section-collapse-title';
    title.setAttribute('data-i18n', FACE_LABEL_KEY[face]);
    title.textContent = faceLabel(face);
    header.append(chevron, title);
    const swatch = swatchStyle(face);
    if (swatch) {
      const preview = document.createElement('span');
      preview.className = 'face-swatch';
      if (swatch.startsWith('linear-gradient(')) preview.style.background = swatch;
      else if (swatch.startsWith('data:') || swatch.startsWith('http')) preview.style.backgroundImage = `url("${swatch}")`;
      else preview.style.backgroundColor = swatch;
      header.append(preview);
    }
    header.addEventListener('click', () => { openFace = open ? null : face; render(); });
    wrap.append(header);

    if (open) {
      const body = document.createElement('div');
      body.className = 'section-collapse-body';

      const modeField = document.createElement('div');
      modeField.className = 'face-field';
      modeField.append(i18nText(document.createElement('span'), 'mode'));
      const modeSelect = document.createElement('mdui-select');
      modeSelect.setAttribute('variant', 'outlined');
      for (const mode of ['color', 'gradient', 'image']) {
        const item = document.createElement('mdui-menu-item');
        item.setAttribute('value', mode);
        i18nText(item, mode);
        modeSelect.append(item);
      }
      modeSelect.value = opt.mode;
      requestAnimationFrame(() => { if (!disposed) modeSelect.value = opt.mode; });
      modeSelect.addEventListener('change', e => {
        const mode = e.target.value;
        configs[face][opt.mode] = opt;
        let next;
        if (configs[face][mode]) next = configs[face][mode];
        else if (mode === 'gradient') next = { mode: 'gradient', colorGradualStart: '#ffffff', colorGradualEnd: '#000000', repeat: 1, offset: 0 };
        else if (mode === 'image') next = { mode: 'image', image: '', repeatX: 0.1, repeatY: 0.1, offsetX: 0, offsetY: 0 };
        else next = { mode: 'color', color: '#ffffff' };
        optionChange(face, next);
        render();
      });
      modeField.append(modeSelect);
      body.append(modeField);

      if (opt.mode === 'color') {
        const field = document.createElement('div');
        field.className = 'face-field';
        field.append(i18nText(document.createElement('span'), 'color'));
        const host = document.createElement('span');
        field.append(host);
        body.append(field);
        colorHandles.push(mountColorPicker(host, {
          color: opt.color || '#ffffff',
          label: gLang('selectColor', { side: faceLabel(face) }),
          onChange: color => optionChange(face, { color }),
        }));
      } else if (opt.mode === 'gradient') {
        const field = document.createElement('div');
        field.className = 'face-field';
        field.append(i18nText(document.createElement('span'), 'color'));
        const row = document.createElement('div');
        row.className = 'color-row';
        for (const key of ['colorGradualStart', 'colorGradualEnd']) {
          const host = document.createElement('span');
          row.append(host);
          colorHandles.push(mountColorPicker(host, {
            color: opt[key] || '#ffffff',
            label: gLang(key === 'colorGradualStart' ? 'selectColorStart' : 'selectColorEnd', { side: faceLabel(face) }),
            onChange: color => optionChange(face, { [key]: color }),
          }));
        }
        field.append(row);
        body.append(field);
        body.append(slider('repeat', 0.1, 10, 0.1, opt.repeat ?? 1, value => optionChange(face, { repeat: value })));
        body.append(slider('offset', 0, 10, 0.1, opt.offset ?? 0, value => optionChange(face, { offset: value })));
      } else if (opt.mode === 'image') {
        const field = document.createElement('div');
        field.className = 'image-upload-row';
        const upload = i18nText(document.createElement('mdui-button'), 'uploadImage');
        upload.setAttribute('variant', 'outlined');
        upload.addEventListener('click', () => { activeImageFace = face; imageInput.click(); });
        field.append(upload);
        if (opt.image) {
          const preview = document.createElement('img');
          preview.className = 'image-preview';
          preview.src = opt.image;
          preview.alt = gLang('image');
          field.append(preview);
        }
        body.append(field);
        body.append(slider('repeat', 0.005, 2, 0.005, opt.repeatX ?? 0.1, value => optionChange(face, { repeatX: value })));
        body.append(slider('repeat', 0.005, 2, 0.005, opt.repeatY ?? 0.1, value => optionChange(face, { repeatY: value })));
        body.append(slider('offset', 0, 10, 0.01, opt.offsetX ?? 0, value => optionChange(face, { offsetX: value })));
        body.append(slider('offset', 0, 10, 0.01, opt.offsetY ?? 0, value => optionChange(face, { offsetY: value })));
      }
      wrap.append(body);
    }
    return wrap;
  };

  let exportData = null;

  // 导出文件名对话框（挂在 body，避免 render 丢失）。
  const exportDialog = document.createElement('mdui-dialog');
  exportDialog.setAttribute('headline', gLang('exportFileName'));
  exportDialog.setAttribute('data-i18n', 'exportFileName');
  exportDialog.setAttribute('data-i18n-attr', 'headline');
  exportDialog.setAttribute('close-on-esc', '');
  exportDialog.setAttribute('close-on-overlay-click', '');
  const exportField = document.createElement('mdui-text-field');
  exportField.setAttribute('variant', 'outlined');
  exportField.value = 'material';
  const exportCancel = document.createElement('mdui-button');
  exportCancel.setAttribute('variant', 'text');
  exportCancel.setAttribute('slot', 'action');
  i18nText(exportCancel, 'cancel');
  exportCancel.addEventListener('click', () => { exportDialog.open = false; });
  const exportConfirm = document.createElement('mdui-button');
  exportConfirm.setAttribute('variant', 'filled');
  exportConfirm.setAttribute('slot', 'action');
  i18nText(exportConfirm, 'confirm');
  exportConfirm.addEventListener('click', () => {
    if (!exportData) return;
    try {
      const blob = new Blob([JSON.stringify(exportData, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      const name = (exportField.value || '').trim() || 'material';
      a.download = name.toLowerCase().endsWith('.json') ? name : `${name}.json`;
      document.body.append(a); a.click(); a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
      exportDialog.open = false;
      appMessage.success(gLang('exportMaterialSuccess'));
    } catch (error) {
      appMessage.error(gLang('exportMaterialFailed', { error: String(error) }));
    }
  });
  exportDialog.append(exportField, exportCancel, exportConfirm);
  if (!exportDialog.isConnected) document.body.append(exportDialog);

  const buildActions = importInput => {
    const actions = document.createElement('div');
    actions.className = 'material-actions';
    const exportBtn = i18nText(document.createElement('mdui-button'), 'exportMaterial');
    exportBtn.setAttribute('variant', 'outlined');
    exportBtn.addEventListener('click', async () => {
      try {
        exportData = await serializeMaterial(materials);
        exportField.value = 'material';
        exportDialog.open = true;
      } catch (error) {
        appMessage.error(gLang('exportMaterialFailed', { error: String(error) }));
      }
    });
    const importBtn = i18nText(document.createElement('mdui-button'), 'importMaterial');
    importBtn.setAttribute('variant', 'outlined');
    importBtn.addEventListener('click', () => importInput.click());
    const shareBtn = i18nText(document.createElement('mdui-button'), 'shareMaterial');
    shareBtn.setAttribute('variant', 'outlined');
    shareBtn.addEventListener('click', async () => {
      try {
        const serialized = await serializeMaterial(materials);
        const encoded = encodeURIComponent(JSON.stringify(serialized));
        const url = `https://easecation.github.io/cube-3d-text/#material=${encoded}`;
        await navigator.clipboard.writeText(url);
        appMessage.success(gLang('shareMaterialSuccess'));
      } catch (error) {
        appMessage.error(gLang('shareMaterialFailed', { error: String(error) }));
      }
    });
    actions.append(exportBtn, importBtn, shareBtn);
    return actions;
  };

  const imageInput = document.createElement('input');
  imageInput.type = 'file';
  imageInput.accept = 'image/*';
  imageInput.hidden = true;
  imageInput.addEventListener('change', () => {
    const file = imageInput.files?.[0];
    if (file && activeImageFace) {
      let fallbackUrl = '';
      try { fallbackUrl = URL.createObjectURL(file); } catch { fallbackUrl = ''; }
      const reader = new FileReader();
      reader.onload = e => optionChange(activeImageFace, { image: String(e.target?.result || fallbackUrl) });
      reader.onerror = () => optionChange(activeImageFace, { image: fallbackUrl });
      reader.readAsDataURL(file);
    }
    imageInput.value = '';
  });

  const render = () => {
    if (disposed) return;
    colorHandles.forEach(h => h.dispose?.());
    colorHandles = [];
    container.replaceChildren();
    const importInput = document.createElement('input');
    importInput.type = 'file';
    importInput.accept = '.json';
    importInput.hidden = true;
    importInput.addEventListener('change', async () => {
      const file = importInput.files?.[0];
      if (!file) return;
      try {
        const data = JSON.parse(await file.text());
        if (!isSerializedMaterial(data)) {
          appMessage.error(gLang('invalidMaterialFile'));
          return;
        }
        materials = deserializeMaterial(data);
        onChange(materials);
        appMessage.success(gLang('importMaterialSuccess'));
        render();
      } catch (error) {
        appMessage.error(gLang('importMaterialFailed', { error: String(error) }));
      } finally {
        importInput.value = '';
      }
    });
    container.append(buildActions(importInput), importInput);
    for (const face of faces) container.append(buildFace(face));
    // 图片 input 保持在 DOM 中，避免每次 render 后丢失最近一次点击状态。
    if (!imageInput.isConnected) document.body.append(imageInput);
  };

  render();
  languageOff = appEvents.on?.('language:change', render);

  return {
    render,
    setMaterials(next) { materials = next; render(); },
    dispose() {
      disposed = true;
      languageOff?.();
      colorHandles.forEach(h => h.dispose?.());
      imageInput.remove();
      exportDialog.remove();
      container.replaceChildren();
    },
  };
}

export default mountMaterialPanel;
