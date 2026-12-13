import { initLanguage, getLanguage, setLanguage as i18nSetLanguage, gLang, LANGUAGE_CODES } from './i18n/index.js';
import { appStore } from './core/store.js';
import { appMessage } from './core/message.js';
import { appEvents } from './core/events.js';

// 阶段 4：原生 Three.js 场景支持（按需加载，不阻塞首屏）
window.cubeSceneApi = {
  mount: async (container, options) => {
    const { mountCubeScene } = await import('./scene/cube-scene.js');
    return mountCubeScene(container, options);
  },
};

function setLanguage(code, options) {
  return i18nSetLanguage(code, options);
}

const i18n = initLanguage();
i18n.catch(error => console.error('[cube-app] i18n init failed', error));
appStore.setState({ language: getLanguage() });
appEvents.on('language:change', code => {
  const current = getLanguage();
  if (current !== code && current === appStore.getState().language) {
    // 原生切换尚未完成词典加载时先同步 Store，避免界面等待 fetch。
    appStore.setState({ language: code });
  }
});

// 暴露给渐进迁移阶段使用：原生模块与 React bundle 可共存调试。
window.cubeApp = {
  i18n,
  LANGUAGE_CODES,
  getLanguage,
  setLanguage,
  gLang,
  store: appStore,
  message: appMessage,
  events: appEvents,
};

// 阶段 5：原生面板控制器（按需加载）
window.cubePanelApi = {
  mountOverlayPanel: async (element, options) => {
    const { mountOverlayPanel } = await import('./panels/overlay-panel.js');
    return mountOverlayPanel(element, options);
  },
  mountColorPicker: async (element, options) => {
    const { mountColorPicker } = await import('./panels/color-picker.js');
    return mountColorPicker(element, options);
  },
  mountFontSelector: async (element, options) => {
    const { mountFontSelector } = await import('./panels/font-selector.js');
    return mountFontSelector(element, options);
  },
  mountPositionControl: async (element, options) => {
    const { mountPositionControl } = await import('./panels/position-control.js');
    return mountPositionControl(element, options);
  },
  mountCameraSettingsPanel: async (element, options) => {
    const { mountCameraSettingsPanel } = await import('./panels/camera-settings.js');
    return mountCameraSettingsPanel(element, options);
  },
  mountMaterialPanel: async (element, options) => {
    const { mountMaterialPanel } = await import('./panels/material-panel.js');
    return mountMaterialPanel(element, options);
  },
  mountMaterialPresets: async (element, options) => {
    const { mountMaterialPresets } = await import('./panels/material-presets.js');
    return mountMaterialPresets(element, options);
  },
  mountTextSettingsPanel: async (element, options) => {
    const { mountTextSettingsPanel } = await import('./panels/text-settings.js');
    return mountTextSettingsPanel(element, options);
  },
};

console.info('[cube-app] native runtime ready', getLanguage());
