// 原生字体选择器：复刻 FontSelector.tsx 的核心行为。
// mdui-select 的选中文本缓存在 shadow DOM，语言切换后需要重建并重新赋值。
import { getFontDisplayName, builtinFontsLicence } from '../scene/fonts.js';
import { gLang } from '../i18n/index.js';
import { appEvents } from '../core/events.js';

const FONT_FILE_ACCEPT = '.ttf,.otf,.woff,.woff2,font/ttf,font/otf,font/woff,font/woff2';

export function mountFontSelector(element, options = {}) {
  const container = typeof element === 'string' ? document.querySelector(element) : element;
  if (!container) return null;
  let value = options.value || '';
  let fontsMap = options.fontsMap || {};
  const onChange = options.onChange || (() => {});
  const onUploadClick = options.onUploadClick;
  const onDeleteFont = options.onDeleteFont;
  const onAddLinkFont = options.onAddLinkFont;
  const onAddLocalFont = options.onAddLocalFont;
  const isCustomFont = typeof options.isCustomFont === 'function' ? options.isCustomFont : null;
  const showUploadButton = options.showUploadButton !== false;
  const allowGlobalFont = options.allowGlobalFont === true;
  let globalFontId = options.globalFontId;
  let disposed = false;
  let languageOff = null;
  let mountedSelect = null;
  let metaRoot = null;
  let optionKeys = '';
  let linkField = null;
  let fileInput = null;
  let linkPending = false;

  const currentValue = () => value;

  const hideLinkField = () => { if (linkField) linkField.hidden = true; };

  const renderMeta = root => {
    if (!root) return;
    const licenceInfo = value !== 'global' ? builtinFontsLicence[value] : undefined;
    const fontSource = fontsMap[value];
    const fontSourceStr = typeof fontSource === 'string' ? fontSource : '';
    const canDelete = Boolean(onDeleteFont)
      && (isCustomFont ? isCustomFont(value) : fontSourceStr.startsWith('custom:'));
    const existing = root.querySelector('.font-selector-meta');
    // 语言或字体变化时原位更新，避免反复销毁 mdui-tooltip 触发 WebKit 内部异常。
    if (existing && licenceInfo && !canDelete && existing.dataset.kind === 'licence') {
      const chip = existing.querySelector('.font-license-chip');
      if (chip) {
        chip.className = `font-license-chip font-license-${licenceInfo.tagColor}`;
        chip.textContent = gLang(licenceInfo.tag);
      }
      const content = existing.querySelector('[slot="content"]');
      if (content) content.innerHTML = gLang(licenceInfo.tagTooltip);
      return;
    }
    existing?.remove();
    if (!licenceInfo && !canDelete) return;
    const meta = document.createElement('span');
    meta.className = 'font-selector-meta';
    meta.dataset.kind = licenceInfo ? 'licence' : 'custom';
    if (licenceInfo) {
      const tooltip = document.createElement('mdui-tooltip');
      tooltip.setAttribute('variant', 'rich');
      tooltip.setAttribute('placement', 'top');
      // MDUI tooltip 内部 popup 尚未创建时若被 hover/focus 会抛错，等渲染完成再启用。
      tooltip.disabled = true;
      const chip = document.createElement('span');
      chip.className = `font-license-chip font-license-${licenceInfo.tagColor}`;
      chip.textContent = gLang(licenceInfo.tag);
      const content = document.createElement('span');
      content.setAttribute('slot', 'content');
      content.innerHTML = gLang(licenceInfo.tagTooltip);
      tooltip.append(chip, content);
      customElements.whenDefined('mdui-tooltip')
        .then(() => tooltip.updateComplete)
        .then(() => { if (tooltip.isConnected) tooltip.disabled = false; })
        .catch(() => {});
      meta.append(tooltip);
    }
    if (canDelete) {
      const del = document.createElement('mdui-button-icon');
      del.setAttribute('aria-label', gLang('deleteFont'));
      const icon = document.createElement('span');
      icon.className = 'material-symbols-outlined';
      icon.setAttribute('slot', 'icon');
      icon.setAttribute('aria-hidden', 'true');
      icon.textContent = 'delete';
      del.append(icon);
      del.addEventListener('click', () => onDeleteFont?.(value));
      meta.append(del);
    }
    root.append(meta);
    metaRoot = meta;
  };

  // 添加字体成功后选中它：重新渲染过的下拉也要用最新的 mountedSelect。
  const selectFont = name => {
    value = name;
    if (mountedSelect) mountedSelect.value = value;
    onChange(value);
    renderMeta(container.querySelector('.font-selector'));
  };

  // 下拉里的操作入口：没有 value，mdui-select 不会把它当成可选字体。
  const actionItem = (action, labelKey) => {
    const item = document.createElement('mdui-menu-item');
    item.dataset.fontAction = action;
    item.dataset.i18nKey = labelKey;
    const main = document.createElement('span');
    main.className = 'font-option-main';
    main.textContent = gLang(labelKey);
    item.append(main);
    return item;
  };

  const render = () => {
    if (disposed) return;
    container.replaceChildren();
    const root = document.createElement('span');
    root.className = 'font-selector';

    const select = document.createElement('mdui-select');
    mountedSelect = select;
    select.setAttribute('variant', 'outlined');
    select.style.width = '100%';
    const names = Object.keys(fontsMap);
    optionKeys = names.join('\u0000');
    const optionValue = name => name;
    if (allowGlobalFont && globalFontId) {
      const item = document.createElement('mdui-menu-item');
      item.setAttribute('value', 'global');
      const main = document.createElement('span');
      main.className = 'font-option-main';
      const globalLabel = document.createElement('span');
      globalLabel.className = 'font-global-label';
      globalLabel.textContent = gLang('useGlobalFont');
      main.append(globalLabel);
      item.append(main);
      select.append(item);
    }
    for (const name of names) {
      const item = document.createElement('mdui-menu-item');
      item.setAttribute('value', optionValue(name));
      const main = document.createElement('span');
      main.className = 'font-option-main';
      main.textContent = getFontDisplayName(name, gLang);
      item.append(main);
      select.append(item);
    }
    if (onAddLinkFont) {
      const item = actionItem('link', 'fontLink');
      item.addEventListener('click', event => {
        // 阻止 mdui-menu 点击项时把焦点抢回菜单项，否则刚显示的地址框会立刻失焦。
        event.stopPropagation();
        const dropdown = select.shadowRoot?.querySelector('mdui-dropdown');
        if (dropdown) dropdown.open = false;
        if (!linkField) return;
        linkField.hidden = false;
        requestAnimationFrame(() => linkField.focus?.());
      });
      select.append(item);
    }
    if (onAddLocalFont) {
      const item = actionItem('local', 'fontLocal');
      item.addEventListener('click', () => {
        hideLinkField();
        fileInput?.click();
      });
      select.append(item);
    }
    root.append(select);

    // 自定义外链字体：地址输入框，回车或失焦后添加并选中。
    linkField = document.createElement('mdui-text-field');
    linkField.className = 'font-link-field';
    linkField.setAttribute('variant', 'outlined');
    linkField.setAttribute('label', gLang('fontUrl'));
    linkField.setAttribute('placeholder', 'https://example.com/font.woff2');
    linkField.setAttribute('data-i18n', 'fontUrl');
    linkField.setAttribute('data-i18n-attr', 'label');
    linkField.hidden = true;
    linkField.addEventListener('change', async () => {
      const field = linkField;
      const url = String(field?.value || '').trim();
      if (!url || !onAddLinkFont || linkPending) return;
      linkPending = true;
      try {
        const name = await onAddLinkFont(url);
        if (typeof name === 'string' && name) {
          field.value = '';
          field.hidden = true;
          selectFont(name);
        }
      } finally {
        linkPending = false;
      }
    });
    root.append(linkField);

    // 选择设备上的字体：读取本地字体文件，交给外部转换并加入字体列表。
    fileInput = document.createElement('input');
    fileInput.type = 'file';
    fileInput.hidden = true;
    fileInput.accept = FONT_FILE_ACCEPT;
    fileInput.addEventListener('change', async () => {
      const input = fileInput;
      const file = input?.files?.[0];
      if (input) input.value = '';
      if (!file || !onAddLocalFont) return;
      const name = await onAddLocalFont(file);
      if (typeof name === 'string' && name) selectFont(name);
    });
    root.append(fileInput);

    container.append(root);

    // mdui-select 在连接 DOM 后才初始化 shadow DOM，value 必须后置，否则选中项为空。
    const applyValue = () => {
      if (mountedSelect !== select || disposed) return;
      select.value = currentValue();
    };
    applyValue();
    requestAnimationFrame(applyValue);

    select.addEventListener('change', event => {
      const next = event.target?.value;
      if (typeof next === 'string') {
        value = next;
        onChange(next);
        renderMeta(root);
        hideLinkField();
      }
      // 单选后立即收起下拉。
      const dropdown = select.shadowRoot?.querySelector('mdui-dropdown');
      if (dropdown) dropdown.open = false;
    });

    renderMeta(root);

    if (showUploadButton && onUploadClick) {
      const upload = document.createElement('mdui-button');
      upload.setAttribute('full-width', '');
      upload.setAttribute('variant', 'outlined');
      upload.style.marginTop = '8px';
      upload.textContent = gLang('customFont.upload');
      upload.addEventListener('click', () => onUploadClick());
      root.append(upload);
    }
  };

  render();
  languageOff = appEvents.on?.('language:change', () => {
    const select = container.querySelector('mdui-select');
    if (!select) return;
    // 更新 light DOM 菜单项文本（按 value 精确匹配，global 选项会占一位导致索引错位）。
    for (const item of select.querySelectorAll('mdui-menu-item')) {
      const main = item.querySelector('.font-option-main');
      if (!main) continue;
      if (item.dataset.fontAction) {
        main.textContent = gLang(item.dataset.i18nKey);
        continue;
      }
      const name = item.getAttribute('value');
      if (name === 'global') {
        const globalLabel = main.querySelector('.font-global-label') || main;
        globalLabel.textContent = gLang('useGlobalFont');
      } else if (name) {
        main.textContent = getFontDisplayName(name, gLang);
      }
    }
    if (linkField) linkField.setAttribute('label', gLang('fontUrl'));
    // mdui-select 把选中文本缓存在 shadow DOM 的 trigger input 里，直接同步为新语言文本。
    let displayText = '';
    for (const item of select.querySelectorAll('mdui-menu-item')) {
      if (item.getAttribute('value') === value) {
        displayText = item.querySelector('.font-option-main')?.textContent?.trim()
          || item.textContent?.trim() || '';
        break;
      }
    }
    const triggerInput = select.shadowRoot?.querySelector('mdui-text-field')?.shadowRoot?.querySelector('input');
    if (triggerInput && displayText) triggerInput.value = displayText;
    if (metaRoot) {
      const chip = metaRoot.querySelector('.font-license-chip');
      const content = metaRoot.querySelector('[slot="content"]');
      const licenceInfo = value !== 'global' ? builtinFontsLicence[value] : undefined;
      if (chip && licenceInfo) chip.textContent = gLang(licenceInfo.tag);
      if (content && licenceInfo) content.innerHTML = gLang(licenceInfo.tagTooltip);
    }
  });

  return {
    render,
    setValue(next) {
      if (next === value) return;
      value = next || '';
      if (mountedSelect) mountedSelect.value = value;
      renderMeta(container.querySelector('.font-selector'));
      if (!mountedSelect) render();
    },
    setOptions(next = {}) {
      const fontsChanged = next.fontsMap && Object.keys(next.fontsMap).join('\u0000') !== optionKeys;
      if (next.fontsMap) fontsMap = next.fontsMap;
      if (next.globalFontId !== undefined) globalFontId = next.globalFontId;
      if (fontsChanged) render();
    },
    dispose() { disposed = true; languageOff?.(); container.replaceChildren(); },
  };
}

export default mountFontSelector;
