// 原生颜色选择器：复刻 ColorPickerPopover.tsx。
// 使用 <input type="color">，保持和 React 版一致的 DOM 结构。
import { gLang } from '../i18n/index.js';
import { appEvents } from '../core/events.js';
export function mountColorPicker(element, options = {}) {
  const container = typeof element === 'string' ? document.querySelector(element) : element;
  if (!container) return null;
  let color = options.color || '#ffffff';
  const onChange = options.onChange || (() => {});
  const label = options.label || '';
  let disposed = false;
  let languageOff = null;

  const resolveLabel = () => {
    if (!label) return '';
    return label.includes('.') ? gLang(label) : label;
  };

  const render = () => {
    if (disposed) return;
    container.replaceChildren();
    const field = document.createElement('label');
    field.className = 'color-field';
    if (label) field.setAttribute('aria-label', resolveLabel());
    const input = document.createElement('input');
    input.type = 'color';
    input.value = color;
    input.addEventListener('input', event => {
      color = event.target.value;
      onChange(color);
    });
    field.append(input);
    container.append(field);
  };

  render();

  return {
    render,
    setColor(next) { if (next && next !== color) { color = next; render(); } },
    dispose() { disposed = true; languageOff?.(); container.replaceChildren(); },
  };
}

export default mountColorPicker;
