// 极薄 ES module 适配层：全局 i18n.js 为唯一实现，原生模块继续从这里导入。
const native = () => window;

export const LANGUAGE_CODES = native().LANGUAGE_ORDER.slice();

export function initLanguage() {
  return native().languageReady.then(() => ({
    getLanguage: native().currentLanguage,
    setLanguage: native().setLanguage,
    gLang: native().t,
  }));
}

export function getLanguage() { return native().currentLanguage(); }
export function setLanguage(code, options) { return native().setLanguage(code, options); }
export function gLang(path, params) { return native().t(path, params); }
export function onLanguageChange(listener) { return native().onLanguageChange(listener); }
export function currentLanguage() { return native().currentLanguage(); }
export function saveLanguageCookie(code) { return native().saveLanguageCookie(code); }
export function readLanguageCookie() { return native().readLanguageCookie(); }
export function normalizeLanguage(code) { return native().normalizeLanguage(code); }
