// 原生 overlay 选择面板：复刻 TextSettingsOverlayPanel.tsx 的行为。
// 通过 mountOverlayPanel(element, { overlay, onChange }) 驱动，便于 React 兼容层接入。
import { $ } from '../core/dom.js';
import { gLang } from '../i18n/index.js';
import { appEvents } from '../core/events.js';
import { builtinOverlayRenderers } from '../scene/overlay.js';

export function findOverlayByName(name) {
  if (!name) return undefined;
  return builtinOverlayRenderers.find(info => info.name === name);
}

export function mountOverlayPanel(element, options = {}) {
  const container = typeof element === 'string' ? $(element) : element;
  if (!container) return null;
  let overlay = options.overlay;
  const onChange = options.onChange || (() => {});
  let languageOff = null;

  const currentName = () => (typeof overlay === 'string' ? overlay : overlay?.name);

  const render = () => {
    container.replaceChildren();
    const grid = document.createElement('div');
    grid.className = 'overlay-grid';

    const addOption = (label, value, preview) => {
      const btn = document.createElement('mdui-button');
      btn.setAttribute('full-width', '');
      btn.setAttribute('variant', value === currentName() ? 'filled' : 'outlined');
      if (preview) {
        const span = document.createElement('span');
        span.className = 'overlay-option';
        const img = document.createElement('img');
        img.src = preview;
        img.alt = label;
        img.style.height = '40px';
        img.style.width = 'auto';
        img.style.objectFit = 'contain';
        const text = document.createElement('span');
        text.className = 'overlay-option-label';
        text.setAttribute('data-i18n', label);
        text.textContent = gLang(label);
        span.append(img, text);
        btn.append(span);
      } else {
        btn.setAttribute('data-i18n', label);
        btn.textContent = gLang(label);
      }
      btn.addEventListener('click', () => onChange(value ? findOverlayByName(value) : undefined));
      grid.append(btn);
    };

    addOption('overlay.none', undefined, null);
    for (const info of builtinOverlayRenderers) addOption(info.name, info.name, info.preview);
    container.append(grid);
  };

  render();

  return {
    render,
    setOverlay(next) { overlay = next; render(); },
    dispose() { languageOff?.(); container.replaceChildren(); },
  };
}

export { mountOverlayPanel as mountOverlay };
