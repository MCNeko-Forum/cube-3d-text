import { appStore } from '../core/store.js';
import { appEvents } from '../core/events.js';
import { materialLoader } from '../core/material-loader.js';
import { materialGradientMediumYellow, materialGradientLightBlue } from '../core/preset-materials.js';
import { WORKSPACE_PRESETS, buildPresetTexts, loadPresetMaterial } from '../core/presets.js';
import {
  exportWorkspace,
  importWorkspaceFromFile,
  loadWorkspaceFromLocalStorage,
  saveWorkspaceToLocalStorage,
} from '../core/workspace.js';
import { loadSkillDocs } from '../core/skill-docs.js';
import { builtinFontsMap, builtinFontsTextureYOffset } from '../scene/fonts.js';
import { remoteFontsMap } from '../scene/remote-fonts.js';

const CJK_FONT_ID = 'Fusion Pixel 10px';
const LATIN_FONT_ID = 'Minecraft Ten';
const LANGUAGE_DEFAULT_FONT_IDS = {
  zh_hans: CJK_FONT_ID, zh_meme: CJK_FONT_ID, zh_hant: CJK_FONT_ID,
  yue: CJK_FONT_ID, lzh: CJK_FONT_ID, lzh_hans: CJK_FONT_ID,
  ja: CJK_FONT_ID, ko: CJK_FONT_ID,
  en_us: LATIN_FONT_ID, ru: LATIN_FONT_ID, id: LATIN_FONT_ID,
};
const CAMERA_STORAGE_KEY = 'cameraOptions';
const CAMERA_DEFAULTS = { fov: 75, cameraType: 'perspective', zoom: 1, userZoomFactor: 1 };
const OUTPUT_FORMATS = ['json', 'glb', 'gltf', 'obj', 'stl'];

const query = selector => document.querySelector(selector);
const lang = (key, params, language = controller.language) => window.cubeApp?.gLang?.(key, params, language) ?? key;
const message = {
  success: text => window.cubeApp?.message?.success?.(text),
  error: text => window.cubeApp?.message?.error?.(text),
  warning: text => window.cubeApp?.message?.warning?.(text),
};
const defaultFontFor = language => LANGUAGE_DEFAULT_FONT_IDS[language] ?? LATIN_FONT_ID;
const clone = value => JSON.parse(JSON.stringify(value));
const element = (tag, className, text) => {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
};
const setI18nText = (node, key) => {
  node.setAttribute('data-i18n', key);
  node.textContent = lang(key);
  return node;
};

function makeTextOptions(index) {
  return {
    size: index === 0 ? 10 : 5,
    depth: index === 0 ? 5 : 3,
    x: 0, y: index === 0 ? 8 : -4, z: 0,
    rotY: 0, rotX: 0, rotZ: 0,
    materials: index === 0 ? clone(materialGradientMediumYellow) : clone(materialGradientLightBlue),
    outlineWidth: index === 0 ? 0.4 : 0.5,
    letterSpacing: index === 0 ? 1 : 1.5,
    spacingWidth: 0.2,
  };
}

function buildDefaultTexts(language = controller.language) {
  return [0, 1].map(index => ({
    content: lang(index === 0 ? 'defaultText1' : 'defaultText2', undefined, language),
    opts: makeTextOptions(index),
    position: [0, 0, 0],
    rotation: [0, 0, 0],
  }));
}

function readCameraOptions() {
  try {
    const stored = JSON.parse(localStorage.getItem(CAMERA_STORAGE_KEY) || 'null');
    return stored && typeof stored === 'object' ? { ...CAMERA_DEFAULTS, ...stored } : { ...CAMERA_DEFAULTS };
  } catch {
    return { ...CAMERA_DEFAULTS };
  }
}

function getCustomFonts() {
  try {
    const stored = JSON.parse(localStorage.getItem('customFonts') || '{}');
    return stored && typeof stored === 'object' && !Array.isArray(stored) ? stored : {};
  } catch {
    return {};
  }
}

function allFonts() {
  return { ...builtinFontsMap, ...remoteFontsMap, ...getCustomFonts() };
}

const FONT_FILE_PATTERN = /\.(ttf|otf|woff2?)$/i;

const isCustomFontName = fontName => Object.prototype.hasOwnProperty.call(getCustomFonts(), fontName);

function isHttpFontUrl(value) {
  try {
    const url = new URL(value);
    return url.protocol === 'http:' || url.protocol === 'https:';
  } catch {
    return false;
  }
}

// 外链字体没有单独的命名字段，从地址里取一个可读名字（family 参数 / 文件名 / 主机名）。
function fontNameFromUrl(value) {
  try {
    const url = new URL(value);
    const family = url.searchParams.get('family');
    if (family) return family.split(':')[0].replace(/\+/g, ' ').trim();
    const segments = url.pathname.split('/').filter(Boolean);
    const last = segments.length ? decodeURIComponent(segments[segments.length - 1]) : '';
    const base = last.replace(/\.[a-z0-9]+$/i, '').trim();
    if (base && !/^(result|index|style|css2?|fonts?|font)$/i.test(base)) return base;
    return url.hostname;
  } catch {
    return '';
  }
}

const fontNameFromFile = file => String(file?.name || '').replace(/\.[^.]+$/, '').trim();

// 重名时追加序号，避免覆盖内置/远程字体；同一自定义字体再次添加时复用原名字。
function uniqueCustomFontName(base, source) {
  const fonts = allFonts();
  const custom = getCustomFonts();
  const trimmed = String(base || '').trim() || lang('customFont.namePlaceHolder');
  let candidate = trimmed;
  for (let index = 2; fonts[candidate]; index += 1) {
    const existing = custom[candidate];
    const sameFont = source
      ? existing === source
      : typeof existing === 'string' && existing.startsWith('custom:');
    if (sameFont) break;
    candidate = `${trimmed} (${index})`;
  }
  return candidate;
}

function normalizeWorkspaceData(data) {
  if (!data || !Array.isArray(data.texts)) return null;
  return {
    fontId: typeof data.fontId === 'string' ? data.fontId : defaultFontFor(controller.language),
    texts: data.texts.map(text => ({
      content: text.content,
      ...(text.fontId ? { fontId: text.fontId } : {}),
      opts: text.opts,
      position: text.position || [0, 0, 0],
      rotation: text.rotation || [0, 0, 0],
    })),
  };
}

function saveWorkspace(workspace) {
  try {
    saveWorkspaceToLocalStorage(workspace, window.cubeApp.message);
    localStorage.setItem(CAMERA_STORAGE_KEY, JSON.stringify(controller.cameraOptions));
  } catch { /* ignore quota and privacy errors */ }
}

const controller = {
  texts: [],
  language: window.cubeApp?.getLanguage?.() || 'zh_hans',
  cameraOptions: readCameraOptions(),
  globalFontId: defaultFontFor(window.cubeApp?.getLanguage?.() || 'zh_hans'),
  selectedIndex: 0,
  dirty: false,
  fontDirty: false,
  lastDefaultLanguage: window.cubeApp?.getLanguage?.() || 'zh_hans',
  scene: null,
  settingsHandle: null,
  fontAxes: {},
  cameraHandle: null,
  renderOverlayHidden: false,
  skillDocs: {},
  applyingPresetId: null,
  activePresetId: null,
  renderOverlay: null,
  autosaveReady: false,
  lastWorkshop: null,
  saveTimer: 0,
  materialState: materialLoader.getState(),
  renderMode: new URLSearchParams(location.search).get('mode') === 'render',
};

function effectiveTexts() {
  const fonts = allFonts();
  let changed = false;
  const normalized = controller.texts.map(text => {
    if (!text.fontId || fonts[text.fontId]) return text;
    changed = true;
    const copy = { ...text };
    delete copy.fontId;
    return copy;
  });
  return changed ? normalized : controller.texts;
}

function effectiveFontId() {
  return allFonts()[controller.globalFontId] ? controller.globalFontId : defaultFontFor(controller.language);
}

function syncStore() {
  appStore.setState({
    texts: effectiveTexts(),
    globalFontId: effectiveFontId(),
    cameraOptions: controller.cameraOptions,
  });
}

function scheduleSave() {
  if (controller.renderMode || !controller.autosaveReady) return;
  clearTimeout(controller.saveTimer);
  controller.saveTimer = setTimeout(() => {
    saveWorkspace({ fontId: effectiveFontId(), texts: effectiveTexts() });
  }, 250);
}

async function pushTexts() {
  if (controller.renderMode) return;
  syncStore();
  scheduleSave();
  let overlay = controller.renderOverlay || query('#canvas-rendering');
  if (!overlay || !overlay.isConnected) {
    const host = query('#canvas-host');
    overlay = element('div', 'canvas-rendering');
    overlay.id = 'canvas-rendering';
    overlay.setAttribute('role', 'status');
    overlay.setAttribute('aria-live', 'polite');
    overlay.append(element('mdui-circular-progress', 'canvas-rendering-spinner'));
    overlay.append(element('span', '', lang('rendering')));
    host?.parentElement?.append(overlay);
  }
  controller.renderOverlay = overlay;
  overlay.hidden = false;
  try {
    await controller.scene?.setTexts(effectiveTexts(), effectiveFontId(), {
      globalTextureYOffset: builtinFontsTextureYOffset[effectiveFontId()] ?? 0,
      onUnsupportedChars(chars) {
        message.warning(lang('customFont.unsupportedChars', { chars: chars.join(' ') }));
      },
      onLoadingChange(loading) {
        overlay.hidden = !loading;
        if (!loading && overlay.isConnected) overlay.remove();
        if (!loading && controller.renderOverlay === overlay) controller.renderOverlay = null;
        controller.renderOverlayHidden = !loading;
      },
      onAxesLoaded(axes) {
        controller.fontAxes = { ...controller.fontAxes, ...axes };
        controller.settingsHandle?.setState?.({ fontAxes: controller.fontAxes });
      },
    });
  } catch (error) {
    console.error('[cube-shell] 文字渲染失败', error);
    overlay.hidden = true;
    if (overlay.isConnected) overlay.remove();
    if (controller.renderOverlay === overlay) controller.renderOverlay = null;
    controller.renderOverlayHidden = true;
  }
}

function updatePanelState() {
  const text = controller.texts[controller.selectedIndex];
  if (!text) return;
  controller.settingsHandle?.setState?.({
    text: text.content,
    textOptions: text.opts,
    fontId: text.fontId ?? null,
    globalFontId: effectiveFontId(),
    fontsMap: allFonts(),
    fontAxes: controller.fontAxes || {},
    materials: text.opts?.materials,
    materialCollections: controller.materialState.collections,
    loadedMaterials: controller.materialState.loadedMaterials,
    materialsLoading: controller.materialState.isLoading,
    materialsError: controller.materialState.error,
  });
}

// 自定义字体增删后把最新字体表同步给文字面板与相机面板。
function refreshFontsState() {
  const fontsMap = allFonts();
  const text = controller.texts[controller.selectedIndex];
  controller.settingsHandle?.setState?.({
    fontsMap,
    fontId: text?.fontId ?? null,
    globalFontId: effectiveFontId(),
  });
  controller.cameraHandle?.setState?.({ fontsMap, selectedFont: effectiveFontId() });
}

function addLinkFont(rawUrl) {
  const url = String(rawUrl || '').trim();
  if (!isHttpFontUrl(url)) {
    message.error(lang('customFont.invalidUrl'));
    return undefined;
  }
  const fonts = getCustomFonts();
  const name = uniqueCustomFontName(fontNameFromUrl(url), url);
  fonts[name] = url;
  try {
    localStorage.setItem('customFonts', JSON.stringify(fonts));
  } catch {
    message.error(lang('customFont.failed'));
    return undefined;
  }
  refreshFontsState();
  message.success(lang('customFont.success'));
  return name;
}

async function uploadFont(file) {
  if (!file || !FONT_FILE_PATTERN.test(file.name || '')) {
    message.error(lang('customFont.failed'));
    return undefined;
  }
  try {
    const { convertFontFileToJson, storeCustomFontData } = await import('../scene/font-bridge.js');
    const json = await convertFontFileToJson(file);
    const name = uniqueCustomFontName(fontNameFromFile(file), '');
    const fontKey = `font-${name}`;
    await storeCustomFontData(fontKey, json);
    const fonts = getCustomFonts();
    fonts[name] = `custom:${fontKey}`;
    localStorage.setItem('customFonts', JSON.stringify(fonts));
    refreshFontsState();
    message.success(lang('customFont.success'));
    return name;
  } catch (error) {
    console.error('[cube-shell] 字体文件解析失败', error);
    message.error(lang('customFont.failed'));
    return undefined;
  }
}

function deleteFont(fontName) {
  const fonts = getCustomFonts();
  if (!Object.prototype.hasOwnProperty.call(fonts, fontName)) return;
  const source = fonts[fontName];
  delete fonts[fontName];
  try { localStorage.setItem('customFonts', JSON.stringify(fonts)); } catch { /* ignore */ }
  // 设备字体同时存在 IndexedDB 里，一起清理。
  if (typeof source === 'string' && source.startsWith('custom:')) {
    const fontKey = source.slice('custom:'.length);
    void import('../scene/font-bridge.js')
      .then(({ removeCustomFontData }) => removeCustomFontData(fontKey))
      .catch(error => console.error('[cube-shell] 自定义字体清理失败', error));
  }
  for (const text of controller.texts) {
    if (text.fontId === fontName) delete text.fontId;
  }
  if (controller.globalFontId === fontName) controller.globalFontId = defaultFontFor(controller.language);
  refreshFontsState();
  pushTexts();
  scheduleSave();
}

function renderTabs() {
  const tabs = query('#mobile-tabs');
  if (!tabs) return;
  const key = String(controller.selectedIndex + 1);
  // 不能整体重建 <mdui-tab>：mdui-tabs 只在 value 变化时才重新匹配激活项，
  // 重建子节点会让它记录的 activeKey 指向已移除的元素；value 又没变化时
  // 选中态（含指示条）就会丢失。这里复用已有节点，只更新文字并增减数量。
  const addTab = tabs.querySelector(':scope > mdui-tab.tab-add-text');
  const addPanel = tabs.querySelector(':scope > mdui-tab-panel[value="add"]');
  const textTabs = [...tabs.querySelectorAll(':scope > mdui-tab:not(.tab-add-text)')];
  const textPanels = [...tabs.querySelectorAll(':scope > mdui-tab-panel:not([value="add"])')];

  for (let index = textTabs.length - 1; index >= controller.texts.length; index -= 1) {
    textTabs[index].remove();
    textPanels[index]?.remove();
  }
  controller.texts.forEach((text, index) => {
    let tab = textTabs[index];
    if (!tab) {
      tab = element('mdui-tab', null);
      tab.setAttribute('value', String(index + 1));
      tab.append(element('span', 'tab-label'));
      tabs.insertBefore(tab, addTab ?? addPanel ?? null);
    }
    let label = tab.querySelector('.tab-label');
    if (!label) {
      label = element('span', 'tab-label');
      tab.append(label);
    }
    // 静态模板里的 label 带 data-i18n，切语言时会被写回「文字N」；改由这里按内容刷新。
    label.removeAttribute('data-i18n');
    label.removeAttribute('data-i18n-param-index');
    const title = text.content || lang('textPanelTitle');
    if (label.textContent !== title) label.textContent = title;

    if (!textPanels[index]) {
      const panel = element('mdui-tab-panel');
      panel.setAttribute('slot', 'panel');
      panel.setAttribute('value', String(index + 1));
      panel.id = `text-panel-${index + 1}`;
      tabs.insertBefore(panel, addPanel ?? null);
    }
  });

  let add = addTab;
  if (!add) {
    add = element('mdui-tab', 'tab-add-text');
    add.setAttribute('value', 'add');
    tabs.insertBefore(add, addPanel ?? null);
  }
  setI18nText(add, 'addTextShort');
  if (!addPanel) {
    const panel = element('mdui-tab-panel');
    panel.setAttribute('slot', 'panel');
    panel.setAttribute('value', 'add');
    panel.id = 'text-panel-add';
    tabs.append(panel);
  }
  tabs.value = key;
}

function renderCameraState() {
  const root = query('.native-camera-settings');
  if (!root) return;
  const orthographic = (controller.cameraOptions.fov ?? 75) === 0;
  root.querySelectorAll('[data-i18n="orthographic"],[data-i18n="perspective"]').forEach(node => {
    const key = orthographic ? 'orthographic' : 'perspective';
    node.setAttribute('data-i18n', key);
    node.textContent = lang(key);
  });
}

function refreshAll() {
  renderTabs();
  pushTexts();
  updatePanelState();
  renderCameraState();
}

function selectText(index) {
  if (index < 0 || index >= controller.texts.length) return;
  if (controller.selectedIndex === index) {
    updatePanelState();
    return;
  }
  controller.selectedIndex = index;
  updatePanelState();
}

function addText() {
  const nextIndex = controller.texts.length;
  const opts = makeTextOptions(1);
  // 与原版一致：新文字按已有数量向下错开，保证各自独占一行。
  opts.y = nextIndex * -6;
  controller.texts.push({
    content: 'New Text',
    opts,
    position: [0, 0, 0],
    rotation: [0, 0, 0],
  });
  controller.dirty = true;
  controller.selectedIndex = nextIndex;
  refreshAll();
}

function removeCurrentText() {
  if (controller.texts.length === 0) return;
  controller.texts.splice(controller.selectedIndex, 1);
  controller.dirty = true;
  if (controller.texts.length === 0) {
    controller.texts.push({ content: '', opts: makeTextOptions(0), position: [0, 0, 0], rotation: [0, 0, 0] });
    controller.selectedIndex = 0;
  } else {
    controller.selectedIndex = Math.min(controller.selectedIndex, controller.texts.length - 1);
  }
  refreshAll();
}

function setupTabs() {
  const tabs = query('#mobile-tabs');
  tabs?.addEventListener('change', event => {
    if (event.target !== tabs) return;
    const value = String(tabs.value);
    if (value === 'add') {
      addText();
      return;
    }
    const index = Number(value) - 1;
    if (Number.isInteger(index)) selectText(index);
  });

  const openDeleteDialog = () => {
    const dialog = query('#delete-dialog');
    if (dialog && !dialog.open) dialog.open = true;
  };

  query('#delete-text-button')?.addEventListener('click', openDeleteDialog);
  query('#delete-cancel-button')?.addEventListener('click', () => {
    const dialog = query('#delete-dialog');
    if (dialog) dialog.open = false;
  });
  query('#delete-confirm-button')?.addEventListener('click', () => {
    const dialog = query('#delete-dialog');
    if (dialog) dialog.open = false;
    removeCurrentText();
  });
}

async function setupSettingsPanel() {
  const host = query('#text-settings-host');
  if (host) host.classList.add('native-text-settings');
  if (!host || !window.cubePanelApi?.mountTextSettingsPanel) return;
  const text = controller.texts[controller.selectedIndex];
  if (!text) return;
  controller.settingsHandle = await window.cubePanelApi.mountTextSettingsPanel(host, {
    text: text.content,
    textOptions: text.opts,
    fontId: text.fontId,
    globalFontId: effectiveFontId(),
    fontsMap: allFonts(),
    fontAxes: controller.fontAxes || {},
    showUploadButton: false,
    onAddLinkFont: addLinkFont,
    onAddLocalFont: uploadFont,
    isCustomFont: isCustomFontName,
    deleteFont,
    onTextChange(next) {
      const current = controller.texts[controller.selectedIndex];
      if (!current || current.content === next) return;
      current.content = next;
      controller.dirty = true;
      controller.activePresetId = null;
      renderTabs();
      pushTexts();
      scheduleSave();
    },
    onTextOptionsChange(next) {
      const current = controller.texts[controller.selectedIndex];
      if (!current) return;
      current.opts = next;
      controller.dirty = true;
      controller.activePresetId = null;
      controller.settingsHandle?.setState?.({ materials: next.materials, overlay: next.overlay });
      const buttonIndex = next.overlay === undefined || next.overlay === null
        ? 0
        : (['overlay.highlightTop', 'overlay.highlightBottom', 'overlay.highlightTopBottom', 'overlay.highlightInnerStroke', 'overlay.highlightInnerHighlight', 'overlay.highlightShine', 'overlay.highlightGlass'].indexOf(next.overlay?.name || next.overlay) + 1);
      if (buttonIndex >= 0) {
        [...document.querySelectorAll('.overlay-grid mdui-button')].forEach((button, index) => {
          button.setAttribute('variant', index === buttonIndex ? 'filled' : 'outlined');
        });
      }
      pushTexts();
      scheduleSave();
    },
    onFontChange(next) {
      const current = controller.texts[controller.selectedIndex];
      if (!current) return;
      if (next) current.fontId = next;
      else delete current.fontId;
      // 切换字体后字重滑块按新字体的可变轴显隐。
      controller.settingsHandle?.setState?.({ fontId: next ?? null, fontAxes: controller.fontAxes || {} });
      controller.dirty = true;
      controller.activePresetId = null;
      pushTexts();
      scheduleSave();
    },
    loadMaterials: () => loadMaterials(),
    materialCollections: controller.materialState.collections,
    loadedMaterials: controller.materialState.loadedMaterials,
    materialsLoading: controller.materialState.isLoading,
    materialsError: controller.materialState.error,
  });
}

async function setupCameraPanel() {
  const body = query('#camera-dialog-body');
  if (!body || !window.cubePanelApi?.mountCameraSettingsPanel) return;
  const root = body.closest('.native-camera-settings, .settings-card, mdui-card') || body;
  root.classList.add('native-camera-settings');
  controller.cameraHandle = await window.cubePanelApi.mountCameraSettingsPanel(body, {
    cameraOptions: controller.cameraOptions,
    fontsMap: allFonts(),
    selectedFont: effectiveFontId(),
    setCameraOptions(next) {
      controller.cameraOptions = { ...controller.cameraOptions, ...next };
      controller.scene?.setCameraOptions(controller.cameraOptions);
      syncStore();
      scheduleSave();
      renderCameraState();
    },
    setSelectedFont(next) {
      if (!next || controller.globalFontId === next) return;
      controller.globalFontId = next;
      controller.fontDirty = true;
      controller.settingsHandle?.setState?.({ globalFontId: next });
      controller.cameraHandle?.setState?.({ selectedFont: next });
      pushTexts();
    },
    uploadFont,
    deleteFont,
    onAddLinkFont: addLinkFont,
    isCustomFont: isCustomFontName,
  });
}

async function loadMaterials() {
  try {
    await materialLoader.loadAllMaterials();
    controller.materialState = materialLoader.getState();
    controller.settingsHandle?.setState?.({
      materialCollections: controller.materialState.collections,
      loadedMaterials: controller.materialState.loadedMaterials,
      materialsLoading: false,
      materialsError: controller.materialState.error,
    });
  } catch (error) {
    console.error('[cube-shell] 材质加载失败', error);
    controller.materialState = materialLoader.getState();
    controller.settingsHandle?.setState?.({ materialsLoading: false, materialsError: controller.materialState.error });
  }
}

function setupToolbar() {
  const openDialog = selector => {
    const dialog = query(selector);
    if (dialog && !dialog.open) dialog.open = true;
  };
  query('#camera-settings-button')?.addEventListener('click', () => openDialog('#camera-dialog'));
  query('#camera-dialog-ok')?.addEventListener('click', () => {
    const dialog = query('#camera-dialog');
    if (dialog) dialog.open = false;
  });
  query('#camera-dialog-close')?.addEventListener('click', () => {
    const dialog = query('#camera-dialog');
    if (dialog) dialog.open = false;
  });

  const fileInput = query('#project-file-input');
  const openProject = () => fileInput?.click();
  query('#open-project-button')?.addEventListener('click', openProject);
  fileInput?.addEventListener('change', async () => {
    const file = fileInput.files?.[0];
    fileInput.value = '';
    if (!file) return;
    try {
      const workspace = normalizeWorkspaceData(await importWorkspaceFromFile(file, window.cubeApp.message, lang));
      if (!workspace) throw new Error('Invalid workspace');
      applyWorkspace(workspace);
    } catch (error) {
      console.error('[cube-shell] 导入工程失败', error);
    }
  });

  query('#screenshot-button')?.addEventListener('click', () => controller.scene?.takeScreenshot());
  query('#reset-camera-button')?.addEventListener('click', () => controller.scene?.resetCamera());

  const exportMenu = query('#export-menu');
  exportMenu?.addEventListener('click', event => {
    const target = event.target instanceof Element
      ? event.target.closest('mdui-menu-item')
      : null;
    const value = target?.getAttribute('value') ?? event.target?.getAttribute?.('value') ?? exportMenu?.value;
    if (!OUTPUT_FORMATS.includes(value)) return;
    if (value === 'json') {
      exportWorkspace({ fontId: effectiveFontId(), texts: effectiveTexts() });
      message.success(lang('projectExportSuccess'));
      return;
    }
    void controller.scene?.exportScene(value);
  });
  const dropdown = exportMenu?.closest('mdui-dropdown');
  dropdown?.addEventListener('click', () => setTimeout(() => window.dispatchEvent(new Event('scroll')), 500));
}

function setupInputBlurOnOutsidePointer() {
  // 移动端触摸 mdui-slider 等控件时，浏览器不会把焦点从文字输入框移走
  // （slider 内部是 <label> 包 <input type="range">，触摸只触发点击、不切换焦点），
  // 输入框会一直保持选中态、软键盘收不起来。这里在输入框外按下指针时主动失焦。
  document.addEventListener('pointerdown', event => {
    const active = document.activeElement;
    if (!active || active === document.body) return;
    const tag = active.localName;
    if (tag !== 'mdui-text-field' && tag !== 'input' && tag !== 'textarea') return;
    if (active === event.target || active.contains(event.target)) return;
    active.blur();
  }, true);
}

// 移动端软键盘弹出后视口只剩一半高度，整块吸顶的预览区（≈400px）会把聚焦的输入框整个盖住，
// 浏览器把它滚进可视区后反而落在预览区后面，看起来就是“输入框跑到看不见的地方”。
// 这里在编辑期间给 body 加 is-editing（app.css 据此把预览区压成小缩略图），并把输入框滚到真正的可视区中间；
// 软键盘收起（焦点可能还留在输入框里）或视口变化时立刻恢复原状并校正位置。
function setupMobileKeyboardReveal() {
  const media = window.matchMedia('(max-width: 720px)');
  const KEYBOARD_MIN_HEIGHT = 80; // 软键盘至少占这么高；地址栏伸缩这种几十像素的变化不算
  const NON_TEXT_INPUT_TYPES = new Set(['range', 'file', 'color', 'checkbox', 'radio', 'button', 'submit', 'reset', 'hidden', 'image']);
  const isEditable = el => {
    if (!(el instanceof Element)) return false;
    if (el.localName === 'input') return !NON_TEXT_INPUT_TYPES.has(el.type);
    return el.matches('mdui-text-field, textarea, [contenteditable="true"], [contenteditable=""]');
  };
  const activeEditable = () => (isEditable(document.activeElement) ? document.activeElement : null);
  const viewHeight = () => window.visualViewport?.height ?? window.innerHeight;

  // 没有软键盘时的可视高度基线：键盘弹出后可视高度明显小于它，收起后回到它。
  // 用它判断“键盘还开着没”而不是只看焦点——点系统键盘的收起按钮时焦点仍留在输入框上。
  let restingHeight = viewHeight();
  window.addEventListener('orientationchange', () => {
    setTimeout(() => { restingHeight = viewHeight(); }, 400);
  });

  // 让 el 完整落在可视区里：可视区取 visualViewport（有软键盘时比 innerHeight 小），
  // 顶部还要让开顶栏和仍处于吸顶状态的预览区，否则滚进去也还是被它们盖着。
  const reveal = el => {
    if (!isEditable(el)) return;
    const rect = el.getBoundingClientRect();
    if (!rect.height) return;
    const viewport = window.visualViewport;
    const viewTop = viewport?.offsetTop ?? 0;
    const viewBottom = viewTop + (viewport?.height ?? window.innerHeight);
    const topbar = query('.topbar');
    const preview = query('.preview-column');
    let obstructBottom = topbar ? topbar.getBoundingClientRect().bottom : 0;
    if (preview && getComputedStyle(preview).position === 'sticky') {
      obstructBottom = Math.max(obstructBottom, preview.getBoundingClientRect().bottom);
    }
    const safeTop = Math.max(viewTop, obstructBottom) + 8;
    const safeBottom = viewBottom - 8;
    if (rect.top >= safeTop && rect.bottom <= safeBottom) return;
    const space = safeBottom - safeTop;
    const targetTop = space > rect.height ? safeTop + (space - rect.height) / 2 : safeTop;
    window.scrollBy(0, rect.top - targetTop);
  };

  let frame = 0;
  const scheduleReveal = el => {
    cancelAnimationFrame(frame);
    frame = requestAnimationFrame(() => reveal(el ?? activeEditable()));
  };

  let editing = false;
  let keyboardSeen = false; // 本次聚焦是否真的观察到软键盘弹出
  let lastEditing = null;
  const syncEditing = () => {
    const el = activeEditable();
    const shrunk = viewHeight() < restingHeight - KEYBOARD_MIN_HEIGHT;
    if (shrunk) keyboardSeen = true;
    // 键盘收起（可视高度回到基线）后即使焦点还在输入框里，也立刻退出编辑态；
    // 个别观察不到视口变化的浏览器，仍沿用“聚焦即编辑态”。
    const next = media.matches && !!el && (!keyboardSeen || shrunk);
    const stopped = editing && !next;
    if (next) lastEditing = el;
    editing = next;
    document.body.classList.toggle('is-editing', next);
    return { el: next ? el : null, stopped };
  };
  const settle = () => {
    const { el, stopped } = syncEditing();
    if (el) scheduleReveal(el);
    // 预览区恢复原尺寸后，别让刚编辑的输入框正好被它盖住
    else if (stopped && lastEditing) scheduleReveal(lastEditing);
  };

  document.addEventListener('focusin', () => {
    keyboardSeen = false;
    settle();
  });
  document.addEventListener('focusout', () => {
    // focusout 触发时 activeElement 还没切完，下一帧再看是否真的离开了输入框
    requestAnimationFrame(() => {
      keyboardSeen = false;
      settle();
    });
  });
  const onViewportChange = () => {
    const height = viewHeight();
    if (height > restingHeight) restingHeight = height;
    settle();
  };
  window.addEventListener('resize', onViewportChange);
  window.visualViewport?.addEventListener('resize', onViewportChange);
}

// 工具按钮按实际可用宽度逐级缩略：完整文字 → 简短文字 → 单图标。
function setupToolbarLabelMode() {
  const toolbar = query('#canvas-toolbar');
  const group = toolbar?.querySelector('.canvas-toolbar-group');
  if (!toolbar || !group) return;
  const apply = () => {
    let chosen = 'icon';
    for (const mode of ['full', 'short', 'icon']) {
      toolbar.dataset.labelMode = mode;
      const buttons = [...group.querySelectorAll('mdui-button')];
      const rows = new Set(buttons.map(button => Math.round(button.getBoundingClientRect().top)));
      if (rows.size <= 1) { chosen = mode; break; }
    }
    toolbar.dataset.labelMode = chosen;
  };
  let frame = 0;
  const schedule = () => {
    cancelAnimationFrame(frame);
    frame = requestAnimationFrame(apply);
  };
  apply();
  new ResizeObserver(schedule).observe(group);
  window.addEventListener('resize', schedule);
  window.addEventListener('cube-language:change', schedule);
}

function setupRestoreBanner() {
  const banner = query('#restore-banner');
  if (controller.renderMode) {
    banner?.setAttribute('hidden', '');
    return;
  }
  if (!banner) return;
  controller.lastWorkshop = normalizeWorkspaceData(loadWorkspaceFromLocalStorage(window.cubeApp.message));
  const show = Boolean(controller.lastWorkshop);
  banner.hidden = !show;
  if (show) {
    const count = controller.lastWorkshop.texts.length;
    const text = query('#restore-banner-message');
    if (text) text.textContent = lang('lastSaved.message', { count });
  }
  query('#restore-banner-close')?.addEventListener('click', () => { banner.hidden = true; });
  query('#restore-banner-delete')?.addEventListener('click', () => {
    localStorage.removeItem('workspace');
    controller.lastWorkshop = null;
    banner.hidden = true;
  });
  query('#restore-banner-apply')?.addEventListener('click', () => {
    if (controller.lastWorkshop) applyWorkspace(controller.lastWorkshop);
    controller.lastWorkshop = null;
    banner.hidden = true;
  });
}

function applyWorkspace(workspace) {
  controller.texts = workspace.texts.map(text => clone(text));
  controller.globalFontId = workspace.fontId;
  controller.fontDirty = true;
  controller.dirty = true;
  controller.selectedIndex = 0;
  refreshAll();
  if (controller.cameraHandle?.setCameraOptions) controller.cameraHandle.setCameraOptions(controller.cameraOptions);
  controller.cameraHandle?.setState?.({ cameraOptions: controller.cameraOptions });
}

async function setupPresets() {
  query('#preset-button')?.addEventListener('click', () => {
    const dialog = query('#preset-dialog');
    if (dialog && !dialog.open) dialog.open = true;
  });
  query('#preset-cancel-button')?.addEventListener('click', () => {
    const dialog = query('#preset-dialog');
    if (dialog) dialog.open = false;
  });
  const grid = query('#preset-grid');
  if (!grid) return;
  grid.replaceChildren();
  for (const preset of WORKSPACE_PRESETS) {
    const card = element('div', 'preset-item workspace-preset-card');
    card.setAttribute('variant', 'outlined');
    card.setAttribute('clickable', '');
    card.dataset.presetId = preset.id;
    const preview = element('div', 'workspace-preset-preview');
    preview.style.background = `linear-gradient(180deg, ${preset.preview[0]}, ${preset.preview[1]})`;
    preview.append(element('span', 'workspace-preset-preview-text', preset.lines[0].content));
    const check = element('span', 'preset-check material-symbols-outlined', 'check');
    const meta = element('div', 'workspace-preset-meta');
    meta.append(setI18nText(element('span', 'workspace-preset-name'), preset.nameKey));
    if (preset.id === controller.activePresetId) meta.append(check);
    const progress = element('mdui-circular-progress');
    progress.hidden = true;
    meta.append(progress);
    card.append(preview, meta);
    card.addEventListener('click', () => void applyPreset(preset, card, progress));
    grid.append(card);
  }
}

async function applyPreset(preset, card, progress) {
  if (controller.applyingPresetId) return;
  controller.applyingPresetId = preset.id;
  progress.hidden = false;
  const grid = query('#preset-grid');
  const cards = grid ? grid.querySelectorAll('.preset-item') : [];
  const targetIndex = [...cards].indexOf(card);
  cards.forEach((item, index) => {
    const meta = item.querySelector('.workspace-preset-meta');
    const oldCheck = item.querySelector('.preset-check');
    if (oldCheck) oldCheck.remove();
    if (index === targetIndex && meta) meta.append(element('span', 'preset-check material-symbols-outlined', 'check'));
  });
  try {
    const materials = await loadPresetMaterial(preset);
    controller.texts = buildPresetTexts(preset, materials).map(text => clone(text));
    controller.globalFontId = preset.fontId;
    controller.dirty = true;
    controller.fontDirty = true;
    controller.selectedIndex = 0;
    controller.activePresetId = preset.id;
    refreshAll();
    const dialog = query('#preset-dialog');
    if (dialog) dialog.open = false;
    message.success(lang('presets.applied'));
  } catch (error) {
    console.error('[cube-shell] 应用预设失败', error);
    message.error(lang('presets.failed'));
    const oldCheck = card.querySelector('.preset-check');
    if (oldCheck) oldCheck.remove();
  } finally {
    controller.applyingPresetId = null;
    progress.hidden = true;
    card.setAttribute('variant', 'outlined');
  }
}

function setupSkillDialog() {
  void loadSkillDocs().then(docs => { controller.skillDocs = docs || {}; });
  const content = query('#skill-content');
  const show = () => {
    if (content) content.textContent = controller.skillDocs[controller.language] || controller.skillDocs.en_us || '';
    const dialog = query('#skill-dialog');
    if (dialog && !dialog.open) dialog.open = true;
  };
  query('#skill-button')?.addEventListener('click', show);
  query('#skill-close-button')?.addEventListener('click', () => {
    const dialog = query('#skill-dialog');
    if (dialog) dialog.open = false;
  });
  query('#skill-copy-button')?.addEventListener('click', async () => {
    const text = content?.textContent || '';
    try {
      await navigator.clipboard.writeText(text);
      message.success(lang('aiSkill.copySuccess'));
    } catch {
      message.error(lang('aiSkill.copyFailed'));
    }
  });
}

function setupMirrorNotice() {
  if (controller.renderMode) return;
  const host = location.hostname;
  if (!host.endsWith('github.io') && host !== '3dtext.easecation.net') return;
  if (navigator.language?.toLowerCase().includes('zh')) return;
  const until = Number(localStorage.getItem('hideChinaMirrorAlertUntil') || 0);
  if (until > Date.now()) return;
  const dialog = query('#mirror-dialog');
  if (dialog && !dialog.open) dialog.open = true;
  query('#mirror-hide-button')?.addEventListener('click', () => {
    localStorage.setItem('hideChinaMirrorAlertUntil', String(Date.now() + 7 * 24 * 60 * 60 * 1000));
    if (dialog) dialog.open = false;
  });
  query('#mirror-goto-button')?.addEventListener('click', () => {
    localStorage.setItem('hideChinaMirrorAlertUntil', String(Date.now() + 7 * 24 * 60 * 60 * 1000));
    window.location.href = 'https://3dt.easecation.net';
  });
}

function setupLanguageSync() {
  window.addEventListener('cube-language:change', event => {
    const code = event.detail;
    if (!code) return;
    controller.language = code;
    if (!controller.dirty) {
      controller.texts = buildDefaultTexts(code);
      controller.dirty = false;
      refreshAll();
    }
    if (!controller.fontDirty) {
      controller.globalFontId = defaultFontFor(code);
      controller.settingsHandle?.setState?.({ globalFontId: controller.globalFontId });
      pushTexts();
    }
    controller.lastDefaultLanguage = code;
    const restoreMessage = query('#restore-banner-message');
    if (restoreMessage && controller.lastWorkshop) {
      const count = controller.lastWorkshop.texts.length;
      restoreMessage.textContent = lang('lastSaved.message', { count });
    }
    const tabs = query('#mobile-tabs');
    if (tabs) tabs.value = String(controller.selectedIndex + 1);
    const skillContent = query('#skill-content');
    if (skillContent && query('#skill-dialog')?.open) {
      skillContent.textContent = controller.skillDocs[code] || controller.skillDocs.en_us || '';
    }
  });
}

async function mountScene() {
  const host = query('#canvas-host');
  if (!host || !window.cubeSceneApi?.mount) return;
  host.classList.add('native-canvas');
  controller.scene = await window.cubeSceneApi.mount(host, {
    camera: controller.cameraOptions,
    onUserZoomChange(next) {
      controller.cameraOptions = { ...controller.cameraOptions, ...next };
      syncStore();
      scheduleSave();
    },
    onNotice(type, text) {
      if (type === 'success') message.success(text);
      else if (type === 'error') message.error(text);
      else message.warning(text);
    },
  });
  syncStore();
  await pushTexts();
}

async function init() {
  if (!window.cubeApp?.i18n) return;
  try { await window.cubeApp.i18n; } catch (error) { console.error('[cube-shell] i18n 初始化失败', error); }
  if (controller.renderMode) {
    document.body.classList.add('render-mode');
    query('#restore-banner')?.remove();
    await import('../core/title-render.js');
    return;
  }
  document.body.classList.remove('render-mode');
  controller.language = window.cubeApp.getLanguage();
  controller.texts = buildDefaultTexts();
  controller.globalFontId = defaultFontFor(controller.language);
  syncStore();
  setupRestoreBanner();
  setupTabs();
  setupToolbar();
  setupToolbarLabelMode();
  setupInputBlurOnOutsidePointer();
  setupMobileKeyboardReveal();
  await Promise.all([
    setupSettingsPanel(),
    setupPresets(),
    setupSkillDialog(),
    loadMaterials(),
  ]);
  setupMirrorNotice();
  setupLanguageSync();
  await mountScene();
  await setupCameraPanel();
  renderTabs();
  updatePanelState();
  appEvents.emit('state:change', appStore.getState());
  controller.autosaveReady = true;
}

void init();
