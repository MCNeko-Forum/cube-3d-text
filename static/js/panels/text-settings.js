// 原生文字设置面板：复刻 TextSettingsPanel.tsx（组合器）。
// 组合内容输入、字体选择、位置控件、8 个数值字段、材质/overlay 折叠区。
import { gLang } from '../i18n/index.js';
import { appEvents } from '../core/events.js';
import { mountFontSelector } from './font-selector.js';
import { mountPositionControl } from './position-control.js';
import { mountMaterialPanel } from './material-panel.js';
import { mountMaterialPresets } from './material-presets.js';
import { mountBlockTexturePanel } from './block-texture-panel.js';
import { mountOverlayPanel } from './overlay-panel.js';

const NUMBER_FIELDS = [
  { labelKey: 'upDownRotate', field: 'rotY', min: -90, max: 90, step: 1, empty: 0 },
  { labelKey: 'leftRightRotate', field: 'rotX', min: -180, max: 180, step: 1, empty: 0 },
  { labelKey: 'planeRotate', field: 'rotZ', min: -180, max: 180, step: 1, empty: 0 },
  { labelKey: 'fontSize', field: 'size', min: 1, max: 20, step: 0.1, empty: 1 },
  { labelKey: 'spacing', field: 'letterSpacing', min: 0, max: 5, step: 0.1, empty: 0 },
  { labelKey: 'spacingWidth', field: 'spacingWidth', min: -0.2, max: 1, step: 0.05, empty: 0 },
  { labelKey: 'thickness', field: 'depth', min: 1, max: 10, step: 1, empty: 1 },
  { labelKey: 'outlineSize', field: 'outlineWidth', min: 0, max: 1, step: 0.05, empty: 0 },
];

export function mountTextSettingsPanel(element, options = {}) {
  const container = typeof element === 'string' ? document.querySelector(element) : element;
  if (!container) return null;
  let text = options.text || '';
  let textOptions = options.textOptions || {};
  let fontId = options.fontId;
  const globalFontId = options.globalFontId;
  const onTextChange = options.onTextChange || (() => {});
  const onTextOptionsChange = options.onTextOptionsChange || (() => {});
  const onFontChange = options.onFontChange || (() => {});
  let materialType = 'preset';
  const textureOpen = options.textureOpen !== false;
  const overlayOpen = options.overlayOpen === true;
  let disposed = false;
  const handles = [];
  let materialPresetsHandle = null;
  let materialPanelHandle = null;
  let blockTextureHandle = null;
  let overlayHandle = null;
  // 折叠区重新渲染会重新挂载面板，方块标签页的选中项需要由外层保留。
  let blockSelectedId = options.blockSelectedId || null;
  let blockDensityField = null;
  let blockDensitySlider = null;
  let blockDensityInput = null;
  let fontAxes = options.fontAxes || {};
  let weightField = null;
  let weightSlider = null;
  let weightInput = null;
  let fontSelectorHandle = null;
  let posHandle = null;
  let contentField = null;
  let languageOff = null;
  // 材质/字体状态来自外部 setState，render() 必须用最新值，否则展开折叠会退回 mount 时的"加载中"。
  let materialCollections = options.materialCollections;
  let loadedMaterials = options.loadedMaterials;
  let materialsLoading = options.materialsLoading;
  let materialsError = options.materialsError;
  let fontsMap = options.fontsMap;

  const patchOptions = patch => { textOptions = { ...textOptions, ...patch }; onTextOptionsChange(textOptions); };
  const displayFontValue = () => fontId || 'global';
  // 当前生效字体的可变轴（单字体优先，回落到全局字体）。
  const activeWghtAxis = () => {
    const active = fontId || globalFontId;
    const axes = fontAxes[active];
    return Array.isArray(axes) ? axes.find(a => a.tag === 'wght') : null;
  };
  const clampWeight = value => {
    const axis = activeWghtAxis();
    const min = axis?.min ?? 100;
    const max = axis?.max ?? 900;
    if (!Number.isFinite(value)) return axis?.default ?? 400;
    return Math.round(Math.min(Math.max(value, min), max));
  };
  const syncWeightRow = () => {
    if (!weightField) return;
    const visible = Boolean(activeWghtAxis());
    weightField.hidden = !visible;
    if (!visible) return;
    const value = clampWeight(Number(textOptions.fontWeight));
    if (weightSlider) weightSlider.value = String(value);
    if (weightInput && !weightInput.matches(':focus-within')) weightInput.value = String(value);
  };
  const setWeight = value => {
    patchOptions({ fontWeight: clampWeight(value) });
  };

  const blockFaces = ['front', 'back', 'up', 'down', 'left', 'right'];
  const isBlockMaterial = material => Boolean(
    material?.mode === 'image'
    && (material.blockTexture === true
      || (typeof material.image === 'string' && material.image.includes('/textures/block/')))
  );
  const clampBlockDensity = value => {
    if (!Number.isFinite(value)) return 1;
    return Number(Math.min(Math.max(value, 0.1), 16).toFixed(1));
  };
  const getBlockDensity = () => {
    const materials = textOptions.materials || {};
    for (const face of blockFaces) {
      const material = materials[face];
      if (isBlockMaterial(material) && Number.isFinite(material.repeatX)) {
        return clampBlockDensity(material.repeatX);
      }
    }
    return 1;
  };
  const syncBlockDensityRow = () => {
    if (!blockDensityField) return;
    const materials = textOptions.materials || {};
    const visible = blockFaces.some(face => isBlockMaterial(materials[face]));
    blockDensityField.hidden = !visible;
    if (!visible) return;
    const value = getBlockDensity();
    if (blockDensitySlider) blockDensitySlider.value = String(value);
    // 用户正在输入时不要回写，避免把 "1." 这类中间态覆盖掉。
    if (blockDensityInput && !blockDensityInput.matches(':focus-within')) {
      blockDensityInput.value = String(value);
    }
  };
  const setBlockDensity = value => {
    const density = clampBlockDensity(value);
    const materials = { ...(textOptions.materials || {}) };
    let changed = false;
    for (const face of blockFaces) {
      const material = materials[face];
      if (!isBlockMaterial(material)) continue;
      if (material.repeatX === density && material.repeatY === density) continue;
      materials[face] = { ...material, repeatX: density, repeatY: density };
      changed = true;
    }
    if (changed) patchOptions({ materials });
  };

  const i18nText = (node, key) => {
    node.setAttribute('data-i18n', key);
    node.textContent = gLang(key);
    return node;
  };

  // 折叠区直接用 mdui Collapse 组件：内容常驻 DOM，展开/收起动画和状态都交给组件。
  const collapse = (titleKey, open, bodyBuilder) => {
    const wrap = document.createElement('mdui-collapse');
    wrap.className = 'section-collapse';
    const item = document.createElement('mdui-collapse-item');
    item.setAttribute('value', titleKey);
    const header = document.createElement('div');
    header.className = 'section-collapse-header';
    header.setAttribute('slot', 'header');
    header.setAttribute('aria-expanded', String(open));
    const chevron = document.createElement('span');
    chevron.className = 'material-symbols-outlined section-chevron';
    chevron.textContent = open ? 'expand_more' : 'chevron_right';
    const title = i18nText(document.createElement('span'), titleKey);
    title.className = 'section-collapse-title';
    header.append(chevron, title);
    item.append(header);
    const body = document.createElement('div');
    body.className = 'section-collapse-body';
    bodyBuilder(body);
    item.append(body);
    wrap.append(item);
    wrap.value = open ? [titleKey] : [];
    wrap.addEventListener('change', e => {
      if (e.target !== wrap) return;
      const values = Array.isArray(wrap.value) ? wrap.value : [wrap.value];
      const expanded = values.includes(titleKey);
      chevron.textContent = expanded ? 'expand_more' : 'chevron_right';
      header.setAttribute('aria-expanded', String(expanded));
    });
    return wrap;
  };

  const render = () => {
    if (disposed) return;
    while (handles.length) handles.pop().dispose?.();
    materialPresetsHandle = null;
    materialPanelHandle = null;
    blockTextureHandle = null;
    blockDensityField = null;
    blockDensitySlider = null;
    blockDensityInput = null;
    overlayHandle = null;
    fontSelectorHandle = null;
    posHandle = null;
    contentField = null;
    container.replaceChildren();
    const stack = document.createElement('div');
    stack.className = 'settings-stack';

    // 内容输入：mdui-text-field 自己渲染 input，不能塞 light DOM <input>。
    contentField = document.createElement('mdui-text-field');
    contentField.className = 'content-field';
    contentField.setAttribute('variant', 'outlined');
    contentField.setAttribute('label', gLang('content'));
    contentField.setAttribute('data-i18n-attr', 'label');
    contentField.setAttribute('data-i18n', 'content');
    contentField.value = text;
    contentField.addEventListener('input', e => {
      const next = e.target?.value;
      if (typeof next === 'string') { text = next; onTextChange(text); }
    });
    stack.append(contentField);

    // 字体
    const fontField = document.createElement('div');
    fontField.className = 'settings-field';
    const fontLabel = i18nText(document.createElement('label'), 'textFont');
    fontLabel.className = 'setting-label';
    const fontHost = document.createElement('span');
    fontField.append(fontLabel, fontHost);
    fontSelectorHandle = mountFontSelector(fontHost, {
      value: displayFontValue(),
      fontsMap,
      onChange: value => { fontId = value === 'global' ? undefined : value; onFontChange(fontId); },
      builtinFontsMap: options.builtinFontsMap,
      builtinFontsLicence: options.builtinFontsLicence,
      showUploadButton: false,
      onDeleteFont: options.deleteFont,
      onAddLinkFont: options.onAddLinkFont,
      onAddLocalFont: options.onAddLocalFont,
      isCustomFont: options.isCustomFont,
      allowGlobalFont: true,
      globalFontId,
    });
    handles.push(fontSelectorHandle);
    stack.append(fontField);

    // 位置
    const posField = document.createElement('div');
    posField.className = 'settings-field';
    const posLabel = i18nText(document.createElement('label'), 'position3D');
    posLabel.className = 'setting-label';
    const posHost = document.createElement('div');
    posField.append(posLabel, posHost);
    posHandle = mountPositionControl(posHost, {
      x: textOptions.x, y: textOptions.y, z: textOptions.z,
      onPositionChange: p => patchOptions({ x: p.x, y: p.y, z: p.z }),
      xRange: [-50, 50], yRange: [-20, 20], zRange: [-20, 20], step: 0.1,
    });
    handles.push(posHandle);
    stack.append(posField);

    // 8 个数值字段：mdui-slider + mdui-text-field（不用游离的原生 input）
    for (const f of NUMBER_FIELDS) {
      const row = document.createElement('div');
      row.className = 'settings-field setting-row numeric-row';
      const label = i18nText(document.createElement('span'), f.labelKey);
      label.className = 'setting-label numeric-label';
      const slider = document.createElement('mdui-slider');
      slider.setAttribute('min', String(f.min));
      slider.setAttribute('max', String(f.max));
      slider.setAttribute('step', String(f.step));
      slider.value = String(textOptions[f.field] ?? f.empty);
      const input = document.createElement('mdui-text-field');
      input.className = 'numeric-input';
      input.setAttribute('type', 'number');
      input.setAttribute('variant', 'outlined');
      input.setAttribute('min', String(f.min));
      input.setAttribute('max', String(f.max));
      input.setAttribute('step', String(f.step));
      input.value = String(textOptions[f.field] ?? f.empty);
      // 与 mdui-slider 内部的 fixValue 一致：夹到 min/max 并按 step 对齐。
      const precision = String(f.step).split('.')[1]?.length || 0;
      const fixValue = num => {
        const clamped = Math.min(Math.max(num, f.min), f.max);
        let fixed = f.min + Math.round((clamped - f.min) / f.step) * f.step;
        if (fixed > f.max) fixed -= f.step;
        return Number(fixed.toFixed(6));
      };
      const format = num => String(Number(num.toFixed(precision)));
      const applyValue = num => {
        const fixed = fixValue(num);
        slider.value = String(fixed);
        input.value = format(fixed);
        patchOptions({ [f.field]: fixed });
        return fixed;
      };
      // 拖动条 → 输入框（实时回写，避免只改滑块不改数字）。
      slider.addEventListener('input', e => {
        const num = Number(e.target?.value);
        if (Number.isFinite(num)) applyValue(num);
      });
      // 输入框 → 拖动条（输入过程中的空值、负号等中间态先不打断）。
      input.addEventListener('input', e => {
        const raw = e.target?.value;
        if (typeof raw !== 'string' || raw === '' || raw === '-' || raw === '.') return;
        const num = Number(raw);
        if (!Number.isFinite(num)) return;
        const fixed = fixValue(num);
        slider.value = String(fixed);
        patchOptions({ [f.field]: fixed });
      });
      // 失焦时把输入框规范化为滑块允许的值（例如超范围或非法小数）。
      input.addEventListener('focusout', () => {
        const num = Number(slider.value);
        if (!Number.isFinite(num)) return;
        input.value = format(num);
        patchOptions({ [f.field]: num });
      });
      row.append(label, slider, input);
      stack.append(row);
    }

    // 纹理密度：仅当材质里有方块贴图时显示，位置紧跟在描边大小下面。
    blockDensityField = document.createElement('div');
    blockDensityField.className = 'settings-field setting-row numeric-row block-density-row';
    blockDensityField.hidden = true;
    const densityLabel = i18nText(document.createElement('span'), 'textureDensity');
    densityLabel.className = 'setting-label numeric-label';
    blockDensitySlider = document.createElement('mdui-slider');
    blockDensitySlider.setAttribute('min', '0.1');
    blockDensitySlider.setAttribute('max', '16');
    blockDensitySlider.setAttribute('step', '0.1');
    blockDensityInput = document.createElement('mdui-text-field');
    blockDensityInput.className = 'numeric-input';
    blockDensityInput.setAttribute('type', 'number');
    blockDensityInput.setAttribute('variant', 'outlined');
    blockDensityInput.setAttribute('min', '0.1');
    blockDensityInput.setAttribute('max', '16');
    blockDensityInput.setAttribute('step', '0.1');
    const syncDensityInputs = () => {
      const density = getBlockDensity();
      blockDensitySlider.value = String(density);
      blockDensityInput.value = String(density);
    };
    blockDensitySlider.addEventListener('input', e => {
      const num = Number(e.target?.value);
      if (!Number.isFinite(num)) return;
      setBlockDensity(num);
      syncDensityInputs();
    });
    blockDensityInput.addEventListener('input', e => {
      const raw = e.target?.value;
      if (typeof raw !== 'string' || raw === '' || raw === '-' || raw === '.') return;
      const num = Number(raw);
      if (!Number.isFinite(num)) return;
      setBlockDensity(num);
      blockDensitySlider.value = String(clampBlockDensity(num));
    });
    blockDensityInput.addEventListener('focusout', syncDensityInputs);
    blockDensityField.append(densityLabel, blockDensitySlider, blockDensityInput);
    stack.append(blockDensityField);
    syncBlockDensityRow();

    // 字重：仅当前字体是带 wght 轴的可变字体时显示。
    weightField = document.createElement('div');
    weightField.className = 'settings-field setting-row numeric-row font-weight-row';
    weightField.hidden = true;
    const weightLabel = i18nText(document.createElement('span'), 'fontWeight');
    weightLabel.className = 'setting-label numeric-label';
    weightSlider = document.createElement('mdui-slider');
    const axis0 = activeWghtAxis();
    weightSlider.setAttribute('min', String(axis0?.min ?? 100));
    weightSlider.setAttribute('max', String(axis0?.max ?? 900));
    weightSlider.setAttribute('step', '1');
    weightInput = document.createElement('mdui-text-field');
    weightInput.className = 'numeric-input';
    weightInput.setAttribute('type', 'number');
    weightInput.setAttribute('variant', 'outlined');
    const syncWeightInputs = () => {
      const value = clampWeight(Number(textOptions.fontWeight));
      weightSlider.value = String(value);
      weightInput.value = String(value);
    };
    weightSlider.addEventListener('input', e => {
      const num = Number(e.target?.value);
      if (!Number.isFinite(num)) return;
      setWeight(num);
      syncWeightInputs();
    });
    weightInput.addEventListener('input', e => {
      const raw = e.target?.value;
      if (typeof raw !== 'string' || raw === '' || raw === '-') return;
      const num = Number(raw);
      if (!Number.isFinite(num)) return;
      setWeight(num);
      weightSlider.value = String(clampWeight(num));
    });
    weightInput.addEventListener('focusout', syncWeightInputs);
    weightField.append(weightLabel, weightSlider, weightInput);
    stack.append(weightField);
    syncWeightRow();

    // 材质折叠
    stack.append(collapse('texture', textureOpen,
      body => {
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
        const presetPanel = document.createElement('mdui-tab-panel');
        presetPanel.setAttribute('slot', 'panel');
        presetPanel.setAttribute('value', 'preset');
        const customPanel = document.createElement('mdui-tab-panel');
        customPanel.setAttribute('slot', 'panel');
        customPanel.setAttribute('value', 'custom');
        const blockPanel = document.createElement('mdui-tab-panel');
        blockPanel.setAttribute('slot', 'panel');
        blockPanel.setAttribute('value', 'block');
        materialPresetsHandle = mountMaterialPresets(presetPanel, {
          materials: textOptions.materials,
          onMaterialsChange: m => patchOptions({ materials: m }),
          collections: materialCollections,
          loadedMaterials,
          isLoading: materialsLoading,
          error: materialsError,
          loadMaterials: options.loadMaterials,
        });
        handles.push(materialPresetsHandle);
        materialPanelHandle = mountMaterialPanel(customPanel, {
          materials: textOptions.materials,
          onMaterialsChange: m => patchOptions({ materials: m }),
        });
        handles.push(materialPanelHandle);
        blockTextureHandle = mountBlockTexturePanel(blockPanel, {
          materials: textOptions.materials,
          onMaterialsChange: m => patchOptions({ materials: m }),
          active: materialType === 'block',
          selectedId: blockSelectedId,
          onStateChange: state => {
            if ('selectedId' in state) blockSelectedId = state.selectedId;
          },
        });
        handles.push(blockTextureHandle);
        tabs.append(presetPanel, customPanel, blockPanel);
        tabs.addEventListener('change', e => {
          if (e.target.localName !== 'mdui-tabs') return;
          materialType = e.target.value;
          if (materialType === 'block') blockTextureHandle?.setActive?.(true);
        });
        body.append(tabs);
      }));

    // overlay 折叠
    stack.append(collapse('overlay.title', overlayOpen,
      body => {
        // 面板随设置面板一起挂载，展开时直接可见，不用再等动态 import。
        overlayHandle = mountOverlayPanel(body, {
          overlay: textOptions.overlay,
          onChange: o => patchOptions({ overlay: o }),
        });
        if (overlayHandle) handles.push(overlayHandle);
      }));

    // 通用 data-i18n 属性更新（例如 mdui-text-field 的 label 属性）。
    for (const node of container.querySelectorAll('[data-i18n-attr]')) {
      const attr = node.getAttribute('data-i18n-attr');
      node.setAttribute(attr, gLang(node.getAttribute('data-i18n')));
    }

    container.append(stack);
  };
  render();

  // 语言切换由 i18n 的全局 data-i18n 监听器就地更新，避免重建 MDUI 组件触发生命周期错误。

  return {
    render,
    setOptions(next = {}) {
      if (next.fontsMap || next.globalFontId !== undefined) {
        if (next.fontsMap) fontsMap = next.fontsMap;
        fontSelectorHandle?.setOptions?.({ fontsMap: next.fontsMap, globalFontId: next.globalFontId });
      }
    },
    setState(next) {
      // 只就地更新受控输入，避免重建 MDUI 组件触发异步 inputRef 访问错误。
      if (next.text !== undefined) {
        text = next.text;
        if (contentField) contentField.value = text;
      }
      if (next.materials !== undefined) {
        textOptions = { ...textOptions, materials: next.materials };
        materialPresetsHandle?.setState?.({ materials: next.materials });
        materialPanelHandle?.setMaterials?.(next.materials);
        blockTextureHandle?.setMaterials?.(next.materials);
        syncBlockDensityRow();
      }
      if (next.textOptions) {
        textOptions = next.textOptions;
        posHandle?.setValues?.({ x: textOptions.x, y: textOptions.y, z: textOptions.z });
        for (const f of NUMBER_FIELDS) {
          const row = container.querySelectorAll('.numeric-row')[NUMBER_FIELDS.indexOf(f)];
          const slider = row?.querySelector('mdui-slider');
          const input = row?.querySelector('mdui-text-field');
          const value = String(textOptions[f.field] ?? f.empty);
          if (slider && slider.value !== value) slider.value = value;
          if (input && input.value !== value) input.value = value;
        }
        // 关键：把当前材质/叠加效果同步给子面板，否则选中态（勾/filled）会停留在旧值。
        materialPresetsHandle?.setState?.({ materials: textOptions.materials });
        materialPanelHandle?.setMaterials?.(textOptions.materials);
        blockTextureHandle?.setMaterials?.(textOptions.materials);
        syncBlockDensityRow();
        if (textOptions.overlay !== undefined) overlayHandle?.setOverlay?.(textOptions.overlay);
        syncWeightRow();
      }
      if (next.fontId !== undefined) {
        // null 表示该文字未单独指定字体，应回落到“使用全局字体”。
        fontId = next.fontId || undefined;
        fontSelectorHandle?.setValue?.(displayFontValue());
        syncWeightRow();
      }
      if (next.fontAxes) {
        fontAxes = next.fontAxes;
        syncWeightRow();
      }
      if (next.fontsMap || next.globalFontId !== undefined) {
        if (next.fontsMap) fontsMap = next.fontsMap;
        fontSelectorHandle?.setOptions?.({
          fontsMap,
          globalFontId: next.globalFontId,
        });
      }
      if (next.materials !== undefined || next.materialCollections || next.loadedMaterials || next.materialsLoading !== undefined || next.materialsError !== undefined) {
        if (next.materials !== undefined) textOptions = { ...textOptions, materials: next.materials };
        if (next.materialCollections) materialCollections = next.materialCollections;
        if (next.loadedMaterials) loadedMaterials = next.loadedMaterials;
        if (next.materialsLoading !== undefined) materialsLoading = next.materialsLoading;
        if (next.materialsError !== undefined) materialsError = next.materialsError;
        materialPresetsHandle?.setState?.({
          materials: textOptions.materials,
          materialCollections,
          loadedMaterials,
          isLoading: materialsLoading,
          error: materialsError,
        });
      }
    },
    dispose() { disposed = true; languageOff?.(); while (handles.length) handles.pop().dispose?.(); container.replaceChildren(); },
  };
}

export default mountTextSettingsPanel;
