// 原生相机/场景设置面板：复刻 SceneAndCameraSettingsPanel.tsx。
// 包含字体选择卡片 + FOV 滑杆/输入；依赖全部通过 options 注入。
import { gLang } from '../i18n/index.js';
import { appEvents } from '../core/events.js';
import { mountFontSelector } from './font-selector.js';

export function mountCameraSettingsPanel(element, options = {}) {
  const container = typeof element === 'string' ? document.querySelector(element) : element;
  if (!container) return null;
  let cameraOptions = options.cameraOptions || { fov: 75, cameraType: 'perspective', zoom: 1 };
  let fontsMap = options.fontsMap;
  let selectedFont = options.selectedFont;
  const setCameraOptions = options.setCameraOptions || (() => {});
  let disposed = false;
  let fontHandle = null;
  let languageOff = null;
  let currentFov = null;
  let fovDraft = null;

  const fovValue = () => cameraOptions.fov ?? 45;

  const handleFovChange = raw => {
    fovDraft = raw;
    const fov = raw === '' ? 0 : Number(raw);
    if (!Number.isFinite(fov)) return;
    cameraOptions = {
      ...cameraOptions,
      fov,
      cameraType: fov === 0 ? 'orthographic' : 'perspective',
      zoom: cameraOptions.zoom || 1,
    };
    setCameraOptions(cameraOptions);
    currentFov = fovValue();
  };

  const i18nText = (node, key) => {
    node.setAttribute('data-i18n', key);
    node.textContent = gLang(key);
    return node;
  };

  const render = () => {
    if (disposed) return;
    container.replaceChildren();
    currentFov = fovValue();

    // 字体卡片
    const fontCard = document.createElement('mdui-card');
    fontCard.setAttribute('variant', 'outlined');
    fontCard.className = 'settings-card';
    const fontTitle = document.createElement('div');
    fontTitle.className = 'section-title-row';
    fontTitle.append(i18nText(document.createElement('span'), 'font'));
    fontCard.append(fontTitle);

    const fontHost = document.createElement('span');
    fontCard.append(fontHost);
    const fileInput = document.createElement('input');
    fileInput.type = 'file';
    fileInput.accept = '.ttf,.otf,.woff,.woff2,font/ttf,font/otf,font/woff,font/woff2';
    fileInput.hidden = true;
    fileInput.addEventListener('change', async () => {
      const file = fileInput.files?.[0];
      if (!file || !/\.(ttf|otf|woff2?)$/i.test(file.name)) {
        fileInput.value = '';
        return;
      }
      try {
        const name = await options.uploadFont?.(file);
        if (name) options.setSelectedFont?.(name);
      } catch (e) { console.error(e); }
      finally { fileInput.value = ''; }
    });
    fontCard.append(fileInput);
    container.append(fontCard);

    fontHandle?.dispose?.();
    fontHandle = mountFontSelector(fontHost, {
      value: selectedFont,
      fontsMap,
      onChange: options.setSelectedFont,
      onUploadClick: () => fileInput.click(),
      onDeleteFont: options.deleteFont,
      onAddLinkFont: options.onAddLinkFont,
      onAddLocalFont: options.uploadFont,
      isCustomFont: options.isCustomFont,
      showUploadButton: true,
    });
    fontCard.append(fontHost);

    // 相机卡片
    const cameraCard = document.createElement('mdui-card');
    cameraCard.setAttribute('variant', 'outlined');
    cameraCard.className = 'settings-card';
    cameraCard.append(i18nText(document.createElement('span'), 'camera'));

    const row = document.createElement('div');
    row.className = 'setting-row';
    const slider = document.createElement('mdui-slider');
    slider.setAttribute('min', '0');
    slider.setAttribute('max', '120');
    slider.setAttribute('step', '1');
    slider.value = String(currentFov);
    slider.addEventListener('input', e => handleFovChange(String(e.target.value)));
    const numeric = document.createElement('mdui-text-field');
    numeric.className = 'numeric-input';
    numeric.setAttribute('type', 'number');
    numeric.setAttribute('variant', 'outlined');
    numeric.setAttribute('min', '0');
    numeric.setAttribute('max', '120');
    numeric.setAttribute('step', '1');
    numeric.value = fovDraft != null && currentFov === Number(fovDraft) ? fovDraft : String(currentFov);
    numeric.addEventListener('input', e => handleFovChange(String(e.target?.value ?? '')));
    numeric.addEventListener('blur', () => {
      if (fovDraft != null && !Number.isFinite(Number(fovDraft))) fovDraft = null;
      numeric.value = String(fovValue());
    });
    row.append(slider, numeric);
    cameraCard.append(row);

    const hint = document.createElement('span');
    hint.className = 'field-hint';
    hint.setAttribute('data-i18n', cameraOptions.cameraType === 'orthographic' || fovValue() === 0 ? 'orthographic' : 'perspective');
    hint.textContent = gLang(hint.getAttribute('data-i18n'));
    cameraCard.append(hint);
    container.append(cameraCard);
  };

  render();
  languageOff = appEvents.on?.('language:change', render);

  return {
    render,
    setCameraOptions(next) { cameraOptions = { ...cameraOptions, ...next }; render(); },
    setState(next = {}) {
      if (next.fontsMap) {
        fontsMap = next.fontsMap;
        fontHandle?.setOptions?.({ fontsMap });
      }
      if (next.selectedFont !== undefined) {
        selectedFont = next.selectedFont;
        fontHandle?.setValue?.(selectedFont);
      }
    },
    dispose() { disposed = true; languageOff?.(); fontHandle?.dispose?.(); container.replaceChildren(); },
  };
}

export default mountCameraSettingsPanel;
