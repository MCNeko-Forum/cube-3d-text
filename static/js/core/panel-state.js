// 面板共享状态总线：原生面板与 React 兼容层通过它读写应用状态。
// 参考 mc-skin-wallpapers-creator 的 core/state.js 风格：集中状态，避免 DOM 散落修改。
import { appEvents } from './events.js';

let state = {
  texts: [],
  selectedTextIndex: 0,
  globalFontId: 'Minecraft Ten',
  fontsMap: {},
  cameraOptions: { fov: 75, cameraType: 'perspective', zoom: 1, userZoomFactor: 1 },
  renderRevision: 0,
};

export const getState = () => state;

export function setState(patch) {
  const next = typeof patch === 'function' ? patch(state) : patch;
  if (!next) return;
  state = { ...state, ...next };
  appEvents.emit('panel:state', state);
}

export function subscribe(listener) {
  return appEvents.on('panel:state', listener);
}

function updateText(index, patch) {
  setState(prev => {
    const texts = prev.texts.slice();
    texts[index] = { ...texts[index], ...(typeof patch === 'function' ? patch(texts[index]) : patch) };
    return { texts };
  });
}

export const actions = {
  setTextContent(index, content) { updateText(index, { content }); },
  setTextOptions(index, patch) {
    updateText(index, prev => ({ opts: { ...prev.opts, ...patch } }));
  },
  setTextOverlay(index, overlay) { this.setTextOptions(index, { overlay }); },
  setTextPosition(index, x, y, z) { this.setTextOptions(index, { x, y, z }); },
  setCameraOptions(patch) {
    setState(prev => ({ cameraOptions: { ...prev.cameraOptions, ...patch } }));
  },
  setSelectedTextIndex(index) { setState({ selectedTextIndex: index }); },
  addText(text) {
    setState(prev => ({ texts: [...prev.texts, text], selectedTextIndex: prev.texts.length }));
  },
  removeText(index) {
    setState(prev => {
      const texts = prev.texts.slice();
      texts.splice(index, 1);
      return { texts, selectedTextIndex: Math.min(prev.selectedTextIndex, Math.max(0, texts.length - 1)) };
    });
  },
  markRender() { setState(prev => ({ renderRevision: prev.renderRevision + 1 })); },
};

export function syncFromReact(reactState) {
  setState(reactState);
}
