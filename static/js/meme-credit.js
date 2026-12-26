// 梗体中文署名提示：当前语言为 zh_meme 时在底栏显示翻译来源，切走时隐藏。
// 链接为 nofollow，全部由 JS 动态创建，不改 index.html。
// i18n.js 是普通脚本，把 onLanguageChange / currentLanguage 挂到了 window，
// 还会派发 'cube-language:change' 事件，这里走事件监听。
(function() {
  'use strict';
  const ID = 'memeCredit';

  function createCredit() {
    const line = document.createElement('div');
    line.id = ID;
    line.className = 'footer-links';
    const anchor = document.createElement('a');
    anchor.href = 'https://meme.teahouse.team';
    anchor.target = '_blank';
    anchor.rel = 'nofollow noopener';
    anchor.textContent = '梗体中文翻译来自 https://meme.teahouse.team';
    line.appendChild(anchor);
    return line;
  }

  function update(code) {
    const footer = document.querySelector('.site-footer');
    if (!footer) return;
    let element = document.getElementById(ID);
    if (!element) {
      element = createCredit();
      footer.appendChild(element);
    }
    element.hidden = code !== 'zh_meme';
  }

  function current() {
    try { return window.currentLanguage ? window.currentLanguage() : 'zh_hans'; } catch { return 'zh_hans'; }
  }

  // 事件兜底：语言应用成功后 i18n.js 会派发 'cube-language:change'
  window.addEventListener('cube-language:change', event => update(event.detail));

  function start() {
    update(current());
    // 首屏语言是异步初始化的，ready 后再按实际语言补一次
    if (window.languageReady && typeof window.languageReady.then === 'function') {
      window.languageReady.then(() => update(current())).catch(() => {});
    }
    // 事件触发前 i18n.js 可能还没加载，再用它的监听 API 挂一道
    if (typeof window.onLanguageChange === 'function') window.onLanguageChange(update);
  }

  if (typeof window.onLanguageChange === 'function') start();
  else document.addEventListener('DOMContentLoaded', start);
})();
