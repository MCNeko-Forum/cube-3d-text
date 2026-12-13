// 原生 DOM / MDUI 工具，参考 mc-skin-wallpapers-creator 的 core/dom.js。
export const $ = (id, root = document) => root.getElementById(id);
export const $$ = (selector, root = document) => Array.from(root.querySelectorAll(selector));

export function el(tag, attrs = {}, children = []) {
  const node = document.createElement(tag);
  for (const [key, value] of Object.entries(attrs)) {
    if (key === 'class') node.className = value;
    else if (key === 'text') node.textContent = value;
    else if (key === 'html') node.innerHTML = value;
    else if (key === 'style' && typeof value === 'object') Object.assign(node.style, value);
    else if (key.startsWith('on') && typeof value === 'function') {
      node.addEventListener(key.slice(2).toLowerCase(), value);
    } else if (value === true) node.setAttribute(key, '');
    else if (value !== false && value != null) node.setAttribute(key, String(value));
  }
  for (const child of [].concat(children)) {
    if (child == null) continue;
    node.append(child.nodeType ? child : document.createTextNode(String(child)));
  }
  return node;
}

// 切换 MDUI 按钮的 filled/outlined 状态（原生面板单选按钮用）。
export function setVariant(node, selected) {
  if (!node) return;
  node.setAttribute('variant', selected ? 'filled' : 'outlined');
}

// 语言文本绑定：data-i18n 属性在语言切换时自动更新。
export function bindI18n(node, key) {
  if (node && key) node.setAttribute('data-i18n', key);
  return node;
}
