// 阶段 5：原生面板控制器（按需加载）
window.cubePanelApi = {
  mountOverlayPanel: async (element, options) => {
    const { mountOverlayPanel } = await import('../panels/overlay-panel.js');
    return mountOverlayPanel(element, options);
  },
  mountColorPicker: async (element, options) => {
    const { mountColorPicker } = await import('../panels/color-picker.js');
    return mountColorPicker(element, options);
  },
  mountFontSelector: async (element, options) => {
    const { mountFontSelector } = await import('../panels/font-selector.js');
    return mountFontSelector(element, options);
  },
  mountPositionControl: async (element, options) => {
    const { mountPositionControl } = await import('../panels/position-control.js');
    return mountPositionControl(element, options);
  },
  mountCameraSettingsPanel: async (element, options) => {
    const { mountCameraSettingsPanel } = await import('../panels/camera-settings.js');
    return mountCameraSettingsPanel(element, options);
  },
  mountMaterialPanel: async (element, options) => {
    const { mountMaterialPanel } = await import('../panels/material-panel.js');
    return mountMaterialPanel(element, options);
  },
  mountMaterialPresets: async (element, options) => {
    const { mountMaterialPresets } = await import('../panels/material-presets.js');
    return mountMaterialPresets(element, options);
  },
  mountTextSettingsPanel: async (element, options) => {
    const { mountTextSettingsPanel } = await import('../panels/text-settings.js');
    return mountTextSettingsPanel(element, options);
  },
};
