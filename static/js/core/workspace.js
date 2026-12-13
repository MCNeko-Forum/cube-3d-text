// 原生工作区导入导出：移植 src/utils/workspaceIO.ts，支持 /tools/3dtext/ 子路径。
import { builtinOverlayRenderers } from '../scene/overlay.js';
import { isTextMaterials } from '../scene/material-serializer.js';

export const CURRENT_WORKSPACE_VERSION = 1;

const workspaceNumberFields = [
  'size', 'depth', 'x', 'y', 'z', 'rotY', 'rotX', 'rotZ',
  'outlineWidth', 'letterSpacing', 'spacingWidth',
];

export function generateValidFileName(workspace) {
  const allText = workspace.texts.map(text => text.content).join('-');
  if (!allText.trim()) return 'cube-3d-text-project';
  const fileName = allText
    .trim()
    .replace(/[\r\n]+/g, '-')
    .replace(/[\\/:*?"<>|]/g, '')
    .replace(/\s+/g, '-')
    .replace(/^[.-]+|[.-]+$/g, '')
    .substring(0, 30)
    .replace(/[.-]+$/g, '');
  const windowsReservedName = /^(con|prn|aux|nul|com[1-9]|lpt[1-9])(?:\..*)?$/i;
  return fileName && !windowsReservedName.test(fileName) ? fileName : 'cube-3d-text-project';
}

export function workspaceReplacer(key, value) {
  if (key === 'overlay' && value && typeof value === 'object' && 'name' in value) return value.name;
  return value;
}

function restoreOverlayField(opts) {
  if (!opts.overlay) return;
  let overlayName;
  if (typeof opts.overlay === 'string') overlayName = opts.overlay;
  else if (typeof opts.overlay === 'object' && 'name' in opts.overlay) overlayName = opts.overlay.name;
  if (overlayName) {
    const found = builtinOverlayRenderers.find(item => item.name === overlayName);
    if (found) opts.overlay = found;
    else {
      console.warn(`未找到预设 overlay: ${overlayName}`);
      opts.overlay = undefined;
    }
  } else opts.overlay = undefined;
}

const versionUpgraders = {
  0: oldData => {
    for (const text of oldData.texts) {
      if (!text.opts.z) text.opts.z = 0;
      restoreOverlayField(text.opts);
    }
    return oldData;
  },
};

function isWorkspaceData(value) {
  if (!value || typeof value !== 'object') return false;
  const workspace = value;
  if (typeof workspace.fontId !== 'string' || !Array.isArray(workspace.texts)) return false;
  return workspace.texts.every(textValue => {
    if (!textValue || typeof textValue !== 'object') return false;
    const text = textValue;
    if (typeof text.content !== 'string' ||
        (text.fontId !== undefined && typeof text.fontId !== 'string') ||
        !text.opts || typeof text.opts !== 'object') return false;
    const opts = text.opts;
    return workspaceNumberFields.every(field => typeof opts[field] === 'number' && Number.isFinite(opts[field])) &&
      isTextMaterials(opts.materials);
  });
}

export function upgradeToLatest(jsonData, messageApi = null) {
  try {
    const data = JSON.parse(jsonData);
    let currentVersion;
    let workspaceData;
    if (data && typeof data === 'object' && 'version' in data && 'data' in data) {
      const version = data.version;
      if (!Number.isInteger(version) || version < 0) throw new Error('Invalid workspace version');
      if (version > CURRENT_WORKSPACE_VERSION) throw new Error(`Unsupported workspace version: ${version}`);
      currentVersion = version;
      workspaceData = data.data;
    } else {
      currentVersion = 0;
      workspaceData = data;
    }
    if (currentVersion === CURRENT_WORKSPACE_VERSION) {
      if (!isWorkspaceData(workspaceData)) throw new Error('Invalid workspace data structure');
      workspaceData.texts.forEach(text => restoreOverlayField(text.opts));
      return workspaceData;
    }
    while (currentVersion < CURRENT_WORKSPACE_VERSION) {
      if (versionUpgraders[currentVersion]) {
        workspaceData = versionUpgraders[currentVersion](workspaceData);
        currentVersion += 1;
      } else {
        const warnMsg = `找不到从版本 ${currentVersion} 升级到 ${currentVersion + 1} 的转换函数`;
        console.warn(warnMsg);
        messageApi?.warning(warnMsg);
        break;
      }
    }
    if (!isWorkspaceData(workspaceData)) throw new Error('Invalid workspace data structure');
    return workspaceData;
  } catch (error) {
    messageApi?.error('无效的JSON数据格式' + error);
    throw error;
  }
}

export function importWorkspaceFromFile(file, messageApi = null, gLang = null) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = event => {
      try {
        const workspace = upgradeToLatest(event.target?.result, messageApi);
        resolve(workspace);
        messageApi?.success(gLang?.('projectImportSuccess') || 'Project imported successfully');
      } catch (error) {
        messageApi?.error(gLang?.('importProjectFailed') || 'Failed to import file');
        reject(error);
      }
    };
    reader.onerror = () => {
      const errorMsg = gLang?.('readProjectFileFailed') || 'Failed to read file';
      messageApi?.error(errorMsg);
      reject(new Error(errorMsg));
    };
    reader.readAsText(file);
  });
}

export function exportWorkspace(workspace) {
  const versionedData = { version: CURRENT_WORKSPACE_VERSION, data: workspace };
  const blob = new Blob([JSON.stringify(versionedData, workspaceReplacer, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `${generateValidFileName(workspace)}.json`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

export function saveWorkspaceToLocalStorage(workspace, messageApi = null) {
  try {
    const versionedData = { version: CURRENT_WORKSPACE_VERSION, data: workspace };
    localStorage.setItem('workspace', JSON.stringify(versionedData, workspaceReplacer));
  } catch (error) {
    console.error('保存工作区到本地存储失败', error);
    messageApi?.error('保存工作区到本地存储失败');
  }
}

export function loadWorkspaceFromLocalStorage(messageApi = null) {
  const workspaceStr = localStorage.getItem('workspace');
  if (!workspaceStr) return null;
  try {
    return upgradeToLatest(workspaceStr, messageApi);
  } catch (error) {
    console.error('加载本地工作区失败', error);
    localStorage.removeItem('workspace');
    messageApi?.error('加载本地工作区失败');
    return null;
  }
}
