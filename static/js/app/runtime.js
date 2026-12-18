import { initLanguage, getLanguage, setLanguage as i18nSetLanguage, gLang, LANGUAGE_CODES } from '../i18n/index.js';
import { appStore } from '../core/store.js';
import { appMessage } from '../core/message.js';
import { appEvents } from '../core/events.js';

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

console.info('[cube-app] native runtime ready', getLanguage());
