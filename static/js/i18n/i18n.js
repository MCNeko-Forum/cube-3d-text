/* 静态 i18n：JSON 词典加载、界面文案绑定与语言切换（普通脚本，全局 API） */
// 同域工具共享语言记录：Path=/ 且无 Domain，兼容各工具历史 Cookie。
window.LANGUAGE_ORDER = ['zh_hans', 'zh_meme', 'zh_hant', 'yue', 'lzh', 'lzh_hans', 'ja', 'ko', 'en_us', 'ru', 'id', 'de'];
window.LOCALES = {
  zh_hans: 'zh-CN', zh_meme: 'zh-CN', zh_hant: 'zh-TW', yue: 'yue-Hant-HK',
  lzh: 'lzh-Hant', lzh_hans: 'lzh-Hans', ja: 'ja-JP',
  ko: 'ko-KR', en_us: 'en-US', de: 'de-DE', ru: 'ru-RU', id: 'id-ID',
};
const LANGUAGE_ORDER = window.LANGUAGE_ORDER;
const LOCALES = window.LOCALES;
const DERIVED_LANGUAGES = { lzh_hans: 'lzh' };
const LANGUAGE_COOKIE = 'mcnekoLanguage';
const LANGUAGE_COOKIE_SECONDS = 60 * 60 * 24 * 365;
const LEGACY_LANGUAGE_COOKIES = ['wallpaperLanguage', 'achievementLanguage', 'langKeyLanguage', 'skinpackLanguage'];
const LANGUAGE_SYNC_KEY = 'mcnekoLanguageSync';
const LEGACY_LANGUAGE_ALIASES = {
  zh_cn: 'zh_hans', zh_meme: 'zh_meme', zh_hant: 'zh_hant', lzh_hant: 'lzh',
  ja_jp: 'ja', ko_kr: 'ko', en_us: 'en_us', de_de: 'de', ru_ru: 'ru', id_id: 'id',
};
const I18N_BASE = 'static/js/i18n/';
// Open Graph 的 og:locale 取值，与壁纸生成器的 SEO 规则一致
const OG_LOCALES = {
  zh_hans: 'zh_CN', zh_meme: 'zh_CN', zh_hant: 'zh_TW', yue: 'yue_HK',
  lzh: 'lzh', lzh_hans: 'lzh_Hans', ja: 'ja_JP', ko: 'ko_KR',
  en_us: 'en_US', ru: 'ru_RU', id: 'id_ID', de: 'de_DE'
};

let currentLang = '';
const dictionaries = new Map();
const languageListeners = new Set();
let languageTicket = 0;
let sharedLanguageBaseline = '';

const hasOwn = (object, key) => Object.prototype.hasOwnProperty.call(object, key);
const isLanguage = code => hasOwn(LOCALES, code);
const sourceLanguage = code => DERIVED_LANGUAGES[code] || code;
const currentLanguage = () => currentLang;
const getLanguageCodes = () => LANGUAGE_ORDER.slice();

function normalizeLanguage(code) {
  if (typeof code !== 'string') return '';
  const canon = code.trim().replace(/-/g, '_').toLowerCase();
  return LANGUAGE_ORDER.find(item => item.toLowerCase() === canon) || LEGACY_LANGUAGE_ALIASES[canon] || '';
}

// 缺键回退简体中文，再回退键名；参数缺失时保留 {name}，任何情况都不抛错。
function t(key, params = {}) {
  let text = dictionaries.get(currentLang)?.[key];
  if (typeof text !== 'string') text = dictionaries.get('zh_hans')?.[key];
  if (typeof text !== 'string') text = key;
  return text.replace(/\{(\w+)\}/g, (match, name) => (name in params ? String(params[name]) : match));
}

function matchLanguageTag(tags) {
  for (const tag of tags || []) {
    const [languageTag, ...rest] = String(tag).toLowerCase().split('-').filter(Boolean);
    if (languageTag === 'yue' || (languageTag === 'zh' && rest.includes('yue'))) return 'yue';
    if (languageTag === 'zh' && rest.includes('meme')) return 'zh_meme';
    if (languageTag === 'lzh') return 'lzh';
    if (languageTag === 'ja') return 'ja';
    if (languageTag === 'ko') return 'ko';
    if (languageTag === 'en') return 'en_us';
    if (languageTag === 'de') return 'de';
    if (languageTag === 'ru') return 'ru';
    if (languageTag === 'id' || languageTag === 'in') return 'id';
    if (languageTag === 'zh') return rest.includes('hant') || rest.some(part => ['tw', 'hk', 'mo'].includes(part)) ? 'zh_hant' : 'zh_hans';
  }
  return '';
}

function readNavigatorLanguage() {
  return matchLanguageTag(navigator.languages?.length ? navigator.languages : [navigator.language || '']) || 'en_us';
}

function readLanguageParam() {
  let value = '';
  try { value = (new URLSearchParams(location.search).get('lang') || '').trim(); } catch { return ''; }
  if (!value) return '';
  if (isLanguage(value)) return value;
  const normalized = value.toLowerCase().replace(/-/g, '_');
  if (isLanguage(normalized)) return normalized;
  return matchLanguageTag([value]);
}

function saveLanguageCookie(code) {
  document.cookie = `${LANGUAGE_COOKIE}=${encodeURIComponent(code)}; Max-Age=${LANGUAGE_COOKIE_SECONDS}; Path=/; SameSite=Lax; Secure`;
  sharedLanguageBaseline = code;
  try { localStorage.setItem(LANGUAGE_SYNC_KEY, `${code}:${Date.now()}`); } catch { /* ignore */ }
}

function readLanguageCookie() {
  try {
    const cookies = document.cookie.split('; ');
    const valueOf = name => {
      const part = cookies.find(item => item.startsWith(`${name}=`));
      try { return part ? decodeURIComponent(part.slice(name.length + 1)) : ''; } catch { return ''; }
    };
    const shared = normalizeLanguage(valueOf(LANGUAGE_COOKIE));
    if (isLanguage(shared)) return shared;
    for (const name of LEGACY_LANGUAGE_COOKIES) {
      const code = normalizeLanguage(valueOf(name));
      if (isLanguage(code)) {
        try { saveLanguageCookie(code); } catch { /* ignore */ }
        return code;
      }
    }
    return '';
  } catch { return ''; }
}

function syncLanguageParam(code) {
  try {
    const url = new URL(location.href);
    if (url.searchParams.get('lang') === code) return;
    url.searchParams.set('lang', code);
    history.replaceState(history.state, '', url);
  } catch { /* ignore */ }
}

function applyDocumentState(code) {
  document.documentElement.lang = LOCALES[code] || 'en-US';
  document.documentElement.dataset.fontLang = code;
  applySeo();
  bindStaticText();
  syncLanguageParam(code);
}

const SITE_TITLE_SUFFIX = ' - Minecraft(我的世界)MCNeko中文论坛';

function applySeo() {
  const title = t('seo.title');
  const description = t('seo.description');
  const keywords = t('seo.keywords');
  const fullTitle = (title && title !== 'seo.title') ? title + SITE_TITLE_SUFFIX : '';
  if (fullTitle) document.title = fullTitle;
  const setMeta = (selector, attr, value, key) => {
    if (!value || value === key) return;
    let meta = document.head.querySelector(selector);
    if (!meta) {
      meta = document.createElement('meta');
      meta.setAttribute(attr, key);
      document.head.append(meta);
    }
    meta.setAttribute('content', value);
  };
  setMeta('meta[name="description"]', 'name', description, 'description');
  setMeta('meta[name="keywords"]', 'name', keywords, 'keywords');
  setMeta('meta[property="og:title"]', 'property', fullTitle || title, 'og:title');
  setMeta('meta[property="og:description"]', 'property', description, 'og:description');
  setMeta('meta[property="og:site_name"]', 'property', title, 'og:site_name');
  setMeta('meta[property="og:locale"]', 'property', OG_LOCALES[currentLang], 'og:locale');
  setMeta('meta[name="twitter:title"]', 'name', fullTitle || title, 'twitter:title');
  setMeta('meta[name="twitter:description"]', 'name', description, 'twitter:description');
  const structured = document.getElementById('structuredData');
  if (structured) {
    try {
      const data = JSON.parse(structured.textContent);
      data.name = title;
      data.description = description;
      structured.textContent = JSON.stringify(data);
    } catch { /* JSON-LD 解析失败时保留静态内容 */ }
  }
}

// 同时支持本项目的 data-i18n-attr 与参考项目的 data-i18n-* 属性。
function readParams(element) {
  const params = {};
  for (const attr of element.attributes) {
    if (attr.name.startsWith('data-i18n-param-')) {
      const key = attr.name.slice('data-i18n-param-'.length);
      const value = attr.value;
      // name=current 表示当前语言；其它语言代码也换成当前语言下的显示名。
      params[key] = value === 'current' ? t(currentLang) : isLanguage(value) ? t(value) : value;
    }
  }
  return params;
}

function bindStaticText(root = document) {
  for (const element of root.querySelectorAll('[data-i18n]')) {
    const key = element.getAttribute('data-i18n');
    if (!key) continue;
    const params = readParams(element);
    const attr = element.getAttribute('data-i18n-attr');
    if (attr) element.setAttribute(attr, t(key, params));
    else element.textContent = t(key, params);
  }
  // 含标签的文案（例如页脚署名里的链接）按 HTML 写入，避免显示成纯文本
  for (const element of root.querySelectorAll('[data-i18n-html]')) {
    element.innerHTML = t(element.getAttribute('data-i18n-html'), readParams(element));
  }
  for (const property of ['aria-label', 'title', 'content', 'label', 'headline', 'helper', 'placeholder']) {
    for (const element of root.querySelectorAll(`[data-i18n-${property}]`)) {
      const text = t(element.getAttribute(`data-i18n-${property}`), readParams(element));
      if (property.startsWith('aria-') || !(property in element)) element.setAttribute(property, text);
      else element[property] = text;
    }
  }
}

function updateLanguageMenu() {
  const apply = () => {
    const menu = document.querySelector('.language-menu');
    if (menu) {
      // mdui-menu 在打开时会用内部 selected 重建显示，value/selected 都要同步。
      if (menu.value !== currentLang) menu.value = currentLang;
      if (menu.getAttribute('value') !== currentLang) menu.setAttribute('value', currentLang);
    }
    for (const item of document.querySelectorAll('.language-menu mdui-menu-item')) {
      const selected = item.getAttribute('value') === currentLang;
      if (item.selected !== selected) item.selected = selected;
    }
  };
  apply();
  // 打开下拉时 mdui 会重新读取内部状态，下一帧再同步一次确保显示即时更新。
  requestAnimationFrame(apply);
}

function bindLanguageMenu() {
  const menu = document.querySelector('.language-menu');
  menu?.addEventListener('change', async () => {
    const code = menu.value;
    if (!code || code === currentLang) return;
    if (await setLanguage(code) === false) menu.value = currentLang;
  });
  // 打开菜单前同步，避免显示上一次的语言。
  menu?.addEventListener('click', updateLanguageMenu, true);
}

function onLanguageChange(listener) { languageListeners.add(listener); return () => languageListeners.delete(listener); }

const convertStrings = value => Array.isArray(value)
  ? value.map(convertStrings)
  : value && typeof value === 'object'
    ? Object.fromEntries(Object.entries(value).map(([key, text]) => [key, convertStrings(text)]))
    : typeof value === 'string' ? toSimplified(value) : value;

async function loadDictionary(code) {
  const response = await fetch(new URL(`${I18N_BASE}${sourceLanguage(code)}.json`, document.baseURI));
  if (!response.ok) throw new Error(`HTTP ${response.status}`);
  const dictionary = await response.json();
  return DERIVED_LANGUAGES[code] ? convertStrings(dictionary) : dictionary;
}

async function setLanguage(code, options = {}) {
  const next = normalizeLanguage(code);
  if (!next) return false;
  if (next === currentLang) return true;
  const ticket = ++languageTicket;
  // 保证简体中文词典存在，t() 的缺键回退才能生效。
  const fallback = next !== 'zh_hans' && !dictionaries.has('zh_hans')
    ? loadDictionary('zh_hans')
      .then(dictionary => { dictionaries.set('zh_hans', dictionary); })
      .catch(() => {})
    : Promise.resolve();
  try {
    if (!dictionaries.has(next)) dictionaries.set(next, await loadDictionary(next));
  } catch {
    await fallback;
    return false;
  }
  await fallback;
  if (ticket !== languageTicket) return false;
  currentLang = next;
  applyDocumentState(next);
  updateLanguageMenu();
  try { localStorage.setItem('language', next); } catch { /* ignore */ }
  window.dispatchEvent(new CustomEvent('cube-language:change', { detail: next, source: 'native' }));
  // 原生面板通过 appEvents 'language:change' 订阅文案刷新；必须在这里补发。
  window.cubeApp?.events?.emit?.('language:change', next);
  for (const listener of languageListeners) {
    try { listener(next); } catch { /* ignore */ }
  }
  return true;
}

// 跟随其它标签页的切换；apply 只刷新本页，不回写 Cookie 或广播，避免来回弹。
function watchSharedLanguage(apply) {
  sharedLanguageBaseline = readLanguageCookie();
  const follow = code => {
    if (!isLanguage(code) || code === currentLanguage()) return;
    sharedLanguageBaseline = code;
    Promise.resolve(apply(code)).catch(() => {});
  };
  window.addEventListener('storage', event => {
    if (event.key === LANGUAGE_SYNC_KEY && event.newValue) follow(String(event.newValue).split(':')[0]);
  });
  const recheck = () => {
    const code = readLanguageCookie();
    if (code && code !== sharedLanguageBaseline) follow(code);
  };
  document.addEventListener('visibilitychange', () => { if (!document.hidden) recheck(); });
  window.addEventListener('focus', recheck);
}

const languageReady = (async () => {
  const initial = readLanguageParam() || readLanguageCookie() || localStorage.getItem('language') || readNavigatorLanguage();
  try { await setLanguage(initial); }
  catch { try { await setLanguage('zh_hans'); } catch { /* ignore */ } }
  watchSharedLanguage(setLanguage);
  bindLanguageMenu();
})();

Object.assign(window, {
  t, setLanguage, onLanguageChange, currentLanguage, languageReady,
  saveLanguageCookie, readLanguageCookie, normalizeLanguage, matchLanguageTag, getLanguageCodes,
});
