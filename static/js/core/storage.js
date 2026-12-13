export function createJsonStorage(key, fallback) {
  return {
    read() {
      try {
        const raw = localStorage.getItem(key);
        return raw === null ? fallback : JSON.parse(raw);
      } catch { return fallback; }
    },
    write(value) {
      try { localStorage.setItem(key, JSON.stringify(value)); } catch { /* ignore */ }
    },
    remove() {
      try { localStorage.removeItem(key); } catch { /* ignore */ }
    },
  };
}

export const workspaceStorage = createJsonStorage('workspace', null);
export const customFontsStorage = createJsonStorage('customFonts', {});
