import { appEvents } from './events.js';

export function createStore(initialState = {}) {
  let state = { ...initialState };
  return {
    getState: () => state,
    setState(patch) {
      const next = typeof patch === 'function' ? patch(state) : patch;
      if (!next) return;
      state = { ...state, ...next };
      appEvents.emit('state:change', state);
    },
    subscribe(listener) { return appEvents.on('state:change', listener); },
  };
}

export const appStore = createStore({
  language: document.documentElement.lang || 'en_us',
  texts: [],
  globalFontId: 'Minecraft Ten',
  scene: {},
});
