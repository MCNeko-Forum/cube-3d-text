export function createMessageApi() {
  const instances = new Map();
  const normalize = value => {
    if (typeof value === 'string') return value;
    if (value && typeof value === 'object') {
      if ('content' in value) return normalize(value.content);
      if ('message' in value) return normalize(value.message);
    }
    return value == null ? '' : String(value);
  };
  const durationMs = value => {
    const seconds = typeof value === 'number' && Number.isFinite(value) ? value : 3;
    return Math.max(0, seconds * 1000);
  };
  const open = options => {
    let content = '';
    let key;
    let duration;
    if (typeof options === 'string') content = options;
    else if (options && typeof options === 'object') {
      content = normalize(options);
      key = options.key;
      duration = options.duration;
    }
    if (key !== undefined && instances.has(key)) instances.get(key).open = false;
    const instance = window.mdui?.snackbar?.({
      message: content,
      autoCloseDelay: durationMs(duration),
      onClosed: () => { if (key !== undefined) instances.delete(key); },
    });
    if (!instance) {
      console.info('[message]', content);
      return;
    }
    if (key !== undefined) instances.set(key, instance);
  };
  return {
    open,
    success: content => open({ content }),
    error: content => open({ content }),
    warning: content => open({ content }),
    info: content => open({ content }),
    loading: content => open({ content, duration: 0 }),
    destroy: key => {
      if (key === undefined) {
        instances.forEach(instance => { instance.open = false; });
        instances.clear();
        return;
      }
      const instance = instances.get(key);
      if (instance) instance.open = false;
      instances.delete(key);
    },
  };
}

export const appMessage = createMessageApi();
