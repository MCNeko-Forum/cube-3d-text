// 原版方块纹理标签页：搜索、懒加载网格、预览与选择。
// 选中方块后直接应用到全部六个面；纹理密度由主设置区控制。
import { gLang, currentLanguage } from '../i18n/index.js';
import { appEvents } from '../core/events.js';
import {
  BLOCK_FACES,
  blockDisplayName,
  loadLocalCatalog,
  loadLocalizedNames,
  resolvePrimaryTexture,
  resolveFaceTextures,
  textureUrl,
} from './block-texture-data.js';

const PAGE_SIZE = 120;
const DENSITY_MIN = 0.1;
const DENSITY_MAX = 16;

const clampDensity = value => {
  if (!Number.isFinite(value)) return 1;
  const clamped = Math.min(Math.max(value, DENSITY_MIN), DENSITY_MAX);
  return Number(clamped.toFixed(1));
};

const i18nText = (node, key) => {
  node.setAttribute('data-i18n', key);
  node.textContent = gLang(key);
  return node;
};

const isBlockMaterial = material => Boolean(
  material?.mode === 'image'
  && (material.blockTexture === true
    || (typeof material.image === 'string' && material.image.includes('/textures/block/')))
);

// .../textures/block/slime_block.png → slime_block
const blockTextureNameFromUrl = url => {
  if (typeof url !== 'string') return '';
  const match = /\/textures\/block\/([^/?#]+)\.png(?:[?#]|$)/.exec(url);
  return match ? match[1] : '';
};

export function mountBlockTexturePanel(element, options = {}) {
  const container = typeof element === 'string' ? document.querySelector(element) : element;
  if (!container) return null;

  let materials = options.materials || {};
  const onChange = options.onMaterialsChange || (() => {});
  const onStateChange = options.onStateChange || (() => {});
  let selectedId = options.selectedId || null;
  let active = options.active === true;
  let disposed = false;
  let languageOff = null;

  let catalog = [];
  let resultList = [];
  let renderedCount = 0;
  let loadingCatalog = false;
  let loadError = '';
  let query = '';
  let selectionToken = 0;
  let previewToken = 0;
  // 本面板应用过的贴图 URL → 方块 ID：动画贴图会被裁成 data URL，只能靠这张表认回来。
  const appliedUrlIds = new Map();
  let searchTimer = null;
  let observer = null;
  let sentinel = null;
  let searchField = null;
  let statusEl = null;
  let toolbarEl = null;
  let previewEl = null;
  let previewNameEl = null;
  let previewIdEl = null;
  let gridEl = null;

  const notifyState = () => {
    onStateChange({ selectedId });
  };

  // 密度取当前材质里第一个方块贴图的 repeatX；没有就用 1。
  const currentBlockDensity = () => {
    for (const face of BLOCK_FACES) {
      const material = materials[face];
      if (isBlockMaterial(material) && Number.isFinite(material.repeatX)) {
        return clampDensity(material.repeatX);
      }
    }
    return 1;
  };

  const setStatus = (text, state = '') => {
    if (!statusEl) return;
    statusEl.replaceChildren();
    statusEl.dataset.state = state;
    statusEl.textContent = text || '';
  };

  const showLoadError = () => {
    if (!statusEl) return;
    statusEl.replaceChildren();
    statusEl.dataset.state = 'error';
    const message = document.createElement('span');
    message.textContent = gLang('blocksLoadFailed');
    const retry = document.createElement('mdui-button');
    retry.setAttribute('variant', 'text');
    i18nText(retry, 'retryLoad');
    retry.addEventListener('click', () => { void loadCatalog(); });
    statusEl.append(message, retry);
  };

  const updateCountStatus = () => {
    if (loadingCatalog) return;
    if (loadError) return;
    if (!catalog.length) {
      setStatus('');
      return;
    }
    if (!resultList.length) {
      setStatus(gLang('noMatchingBlocks'));
      return;
    }
    const shown = gridEl ? gridEl.querySelectorAll('.block-texture-item').length : 0;
    if (shown < resultList.length) {
      setStatus(gLang('blockCount', { shown, total: resultList.length }));
    } else {
      setStatus(gLang('blockCountAll', { total: resultList.length }));
    }
  };

  const updateSelectedCard = () => {
    if (!gridEl) return;
    for (const card of gridEl.querySelectorAll('.block-texture-item')) {
      card.setAttribute('aria-pressed', String(card.dataset.blockId === selectedId));
    }
  };

  const updatePreview = (item, primary) => {
    if (!previewEl) return;
    const url = primary?.url || (item?.texture ? textureUrl(item.texture) : '');
    if (url) previewEl.src = url;
    previewEl.alt = item?.name || selectedId || '';
    if (previewNameEl) previewNameEl.textContent = item?.name || selectedId || '';
    if (previewIdEl) previewIdEl.textContent = item?.id || '';
  };

  const updateToolbar = async () => {
    if (!toolbarEl) return;
    if (!selectedId) {
      toolbarEl.hidden = true;
      return;
    }
    toolbarEl.hidden = false;
    const id = selectedId;
    const item = catalog.find(entry => entry.id === id);
    updatePreview(item, null);
    const token = ++previewToken;
    const primary = await resolvePrimaryTexture(id);
    if (disposed || token !== previewToken || selectedId !== id) return;
    updatePreview(item, primary);
  };

  // 从材质里的方块贴图反推是哪个方块：先认本面板应用过的 URL，再按贴图文件名回查清单。
  const deriveBlockId = images => {
    for (const image of images) {
      const known = appliedUrlIds.get(image);
      if (known) return known;
    }
    for (const image of images) {
      const name = blockTextureNameFromUrl(image);
      if (!name) continue;
      const hit = catalog.find(block => block.texture === name || block.id === name);
      if (hit) return hit.id;
    }
    return null;
  };

  // 真实来源是材质：换文字、选内置预设后方块贴图不在了，红框不能还停在上一段文字的选中项。
  const syncSelection = () => {
    const images = BLOCK_FACES
      .map(face => materials[face])
      .filter(isBlockMaterial)
      .map(material => material.image);
    const next = images.length ? deriveBlockId(images) : null;
    if (next === selectedId) return;
    selectedId = next;
    updateSelectedCard();
    void updateToolbar();
    notifyState();
  };

  const selectBlock = async item => {
    const token = ++selectionToken;
    selectedId = item.id;
    updateSelectedCard();
    if (toolbarEl) toolbarEl.hidden = false;
    updatePreview(item, null);
    notifyState();
    setStatus(gLang('applyingBlock'));

    const resolved = await resolveFaceTextures(item.id);
    if (disposed || token !== selectionToken) return;
    if (!resolved) {
      setStatus(gLang('blockApplyFailed'), 'error');
      return;
    }

    updatePreview(item, resolved.primary);
    const density = currentBlockDensity();
    const next = { ...materials };
    for (const face of BLOCK_FACES) {
      const texture = resolved.faces?.[face] || resolved.primary;
      if (!texture) continue;
      next[face] = {
        mode: 'image',
        image: texture.url,
        repeatX: density,
        repeatY: density,
        offsetX: 0,
        offsetY: 0,
        blockTexture: true,
      };
      appliedUrlIds.set(texture.url, item.id);
    }
    materials = next;
    onChange(next);
    updateSelectedCard();
    updateCountStatus();
  };

  const createCard = item => {
    const card = document.createElement('button');
    card.type = 'button';
    card.className = 'block-texture-item';
    card.dataset.blockId = item.id;
    card.title = `${item.name} (${item.id})`;
    card.setAttribute('aria-pressed', String(item.id === selectedId));

    const image = document.createElement('img');
    image.className = 'block-texture-thumb';
    image.src = textureUrl(item.texture);
    image.alt = item.name;
    image.draggable = false;
    image.loading = 'lazy';
    image.addEventListener('error', () => {
      // 本地清单已确认贴图存在；这里只处理网络异常，名称仍然保留。
      image.style.visibility = 'hidden';
      card.classList.add('is-missing');
    }, { once: true });
    if (item.animated) {
      resolvePrimaryTexture(item.id).then(result => {
        if (!disposed && result?.url && image.isConnected) image.src = result.url;
      }).catch(() => {});
    }

    const name = document.createElement('span');
    name.className = 'block-texture-name';
    name.textContent = item.name;

    card.append(image, name);
    card.addEventListener('click', () => { void selectBlock(item); });
    return card;
  };

  const shouldLoadMore = () => {
    if (!sentinel || sentinel.hidden || !gridEl) return false;
    const gridRect = gridEl.getBoundingClientRect();
    const sentinelRect = sentinel.getBoundingClientRect();
    return sentinelRect.top <= gridRect.bottom + 240;
  };

  const renderNextBatch = () => {
    if (disposed || renderedCount >= resultList.length) {
      if (renderedCount >= resultList.length && sentinel) sentinel.hidden = true;
      return;
    }
    const end = Math.min(resultList.length, renderedCount + PAGE_SIZE);
    const fragment = document.createDocumentFragment();
    for (let index = renderedCount; index < end; index += 1) {
      fragment.append(createCard(resultList[index]));
    }
    renderedCount = end;
    gridEl.insertBefore(fragment, sentinel);
    updateCountStatus();
    if (renderedCount >= resultList.length) {
      sentinel.hidden = true;
      return;
    }
    if (shouldLoadMore()) requestAnimationFrame(renderNextBatch);
  };

  const renderResults = () => {
    if (!gridEl) return;
    observer?.disconnect();
    gridEl.replaceChildren();
    renderedCount = 0;
    sentinel = document.createElement('div');
    sentinel.className = 'block-texture-sentinel';
    sentinel.setAttribute('aria-hidden', 'true');
    gridEl.append(sentinel);
    if (!resultList.length) {
      sentinel.hidden = true;
      updateCountStatus();
      return;
    }
    observer = new IntersectionObserver(entries => {
      if (entries.some(entry => entry.isIntersecting)) renderNextBatch();
    }, { root: gridEl, rootMargin: '0px 0px 240px 0px' });
    observer.observe(sentinel);
    renderNextBatch();
  };

  const applyFilter = () => {
    const keyword = query.trim().toLowerCase();
    resultList = keyword
      ? catalog.filter(item =>
        `${item.name} ${item.nameEn} ${item.id}`.toLowerCase().includes(keyword))
      : catalog.slice();
    renderResults();
    updateCountStatus();
  };

  // 只更新名称，不重建网格，避免语言文件晚到时把滚动位置和已渲染卡片冲掉。
  const applyNames = (dictionary, language) => {
    if (!catalog.length) return;
    const byId = new Map();
    catalog = catalog.map(block => {
      const next = { ...block, name: blockDisplayName(block, dictionary, language) };
      byId.set(next.id, next);
      return next;
    });
    if (query.trim()) {
      applyFilter();
      void updateToolbar();
      return;
    }
    resultList = resultList.map(item => byId.get(item.id) || item);
    for (const card of gridEl.querySelectorAll('.block-texture-item')) {
      const item = byId.get(card.dataset.blockId);
      if (!item) continue;
      const name = card.querySelector('.block-texture-name');
      if (name) name.textContent = item.name;
      card.title = `${item.name} (${item.id})`;
    }
    updateCountStatus();
    void updateToolbar();
  };

  const localizeCatalog = async language => {
    const dictionary = await loadLocalizedNames(language);
    if (!dictionary || disposed || language !== currentLanguage()) return;
    applyNames(dictionary, language);
  };

  const loadCatalog = async () => {
    if (disposed || loadingCatalog) return;
    loadingCatalog = true;
    loadError = '';
    setStatus(gLang('loadingBlocks'), 'loading');
    try {
      const blocks = await loadLocalCatalog();
      if (disposed) return;
      const language = currentLanguage();
      catalog = blocks.map(block => ({
        ...block,
        name: blockDisplayName(block, null, language),
        nameEn: block.nameEn || block.id,
      }));
      loadingCatalog = false;
      syncSelection();
      applyFilter();
      void updateToolbar();
      void localizeCatalog(language);
    } catch (error) {
      if (disposed) return;
      loadingCatalog = false;
      loadError = error?.message || 'load failed';
      showLoadError();
    }
  };

  const buildToolbar = () => {
    toolbarEl = document.createElement('div');
    toolbarEl.className = 'block-texture-toolbar';
    toolbarEl.hidden = true;

    const current = document.createElement('div');
    current.className = 'block-texture-current';
    previewEl = document.createElement('img');
    previewEl.className = 'block-texture-preview';
    previewEl.alt = '';
    const meta = document.createElement('div');
    meta.className = 'block-texture-current-meta';
    previewNameEl = document.createElement('span');
    previewNameEl.className = 'block-texture-current-name';
    previewIdEl = document.createElement('span');
    previewIdEl.className = 'block-texture-current-id';
    meta.append(previewNameEl, previewIdEl);
    current.append(previewEl, meta);
    toolbarEl.append(current);
    return toolbarEl;
  };

  const buildSkeleton = () => {
    container.replaceChildren();
    const root = document.createElement('div');
    root.className = 'block-texture-panel';

    searchField = document.createElement('mdui-text-field');
    searchField.className = 'block-texture-search';
    searchField.setAttribute('variant', 'outlined');
    searchField.setAttribute('clearable', '');
    searchField.setAttribute('label', gLang('searchBlock'));
    searchField.setAttribute('data-i18n-label', 'searchBlock');
    searchField.setAttribute('placeholder', gLang('blockSearchPlaceholder'));
    searchField.setAttribute('data-i18n-placeholder', 'blockSearchPlaceholder');
    searchField.value = query;
    const icon = document.createElement('span');
    icon.className = 'material-symbols-outlined';
    icon.setAttribute('slot', 'icon');
    icon.textContent = 'search';
    searchField.append(icon);
    searchField.addEventListener('input', event => {
      query = event.target?.value || '';
      if (searchTimer) clearTimeout(searchTimer);
      searchTimer = setTimeout(() => {
        searchTimer = null;
        applyFilter();
      }, 120);
    });

    statusEl = document.createElement('div');
    statusEl.className = 'block-texture-status';
    statusEl.setAttribute('role', 'status');
    statusEl.setAttribute('aria-live', 'polite');

    gridEl = document.createElement('div');
    gridEl.className = 'block-texture-grid';

    root.append(searchField, statusEl, buildToolbar(), gridEl);
    container.append(root);
  };

  const handleLanguageChange = () => {
    if (disposed) return;
    if (!catalog.length) {
      if (active && !loadingCatalog) void loadCatalog();
      return;
    }
    const language = currentLanguage();
    applyNames(null, language);
    void localizeCatalog(language);
  };

  buildSkeleton();
  languageOff = appEvents.on?.('language:change', handleLanguageChange);
  if (active) void loadCatalog();

  return {
    render() {
      if (disposed) return;
      applyFilter();
      void updateToolbar();
    },
    setActive(next) {
      active = next === true;
      if (active && !catalog.length && !loadingCatalog) void loadCatalog();
    },
    setMaterials(next) {
      materials = next || materials;
      if (catalog.length) syncSelection();
      updateSelectedCard();
    },
    dispose() {
      disposed = true;
      languageOff?.();
      observer?.disconnect();
      if (searchTimer) clearTimeout(searchTimer);
      container.replaceChildren();
    },
  };
}

export default mountBlockTexturePanel;
