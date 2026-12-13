// 原生材质加载器：移植 src/utils/materialLoader.ts，静态资源按页面 baseURI 解析。
import { deserializeMaterial } from '../scene/material-serializer.js';
import { staticUrl } from './static-url.js';

export class MaterialLoader {
  constructor(baseUrl = staticUrl('public/materials')) {
    this.baseUrl = baseUrl;
    this.state = { isLoading: false, collections: [], loadedMaterials: new Map() };
    this.indexLoadPromise = null;
    this.materialLoadPromises = new Map();
    this.pendingCount = 0;
  }

  getState() {
    return this.state;
  }

  async loadIndex() {
    if (this.state.collections.length > 0 && !this.indexLoadPromise) return this.state.collections;
    if (this.indexLoadPromise) return this.indexLoadPromise;
    try {
      this.pendingCount += 1;
      this.state.isLoading = true;
      this.state.error = undefined;
      this.indexLoadPromise = fetch(`${this.baseUrl}/index.json`)
        .then(response => {
          if (!response.ok) throw new Error(`无法加载材质索引: ${response.statusText}`);
          return response.json();
        })
        .then(collections => {
          this.state.collections = collections;
          return collections;
        })
        .finally(() => {
          this.indexLoadPromise = null;
          this.pendingCount -= 1;
          this.state.isLoading = this.pendingCount > 0 || this.materialLoadPromises.size > 0;
        });
      return this.indexLoadPromise;
    } catch (error) {
      this.state.error = `加载材质索引失败: ${error.message}`;
      this.indexLoadPromise = null;
      this.pendingCount -= 1;
      this.state.isLoading = this.pendingCount > 0 || this.materialLoadPromises.size > 0;
      throw error;
    }
  }

  async loadMaterial(id) {
    if (this.state.loadedMaterials.has(id)) return this.state.loadedMaterials.get(id);
    if (this.materialLoadPromises.has(id)) return this.materialLoadPromises.get(id);
    try {
      this.pendingCount += 1;
      this.state.isLoading = true;
      this.state.error = undefined;
      const loadPromise = fetch(`${this.baseUrl}/${id}.json`)
        .then(response => {
          if (!response.ok) throw new Error(`无法加载材质: ${response.statusText}`);
          return response.json();
        })
        .then(serializedData => {
          const material = deserializeMaterial(serializedData);
          this.state.loadedMaterials.set(id, material);
          return material;
        })
        .finally(() => {
          this.materialLoadPromises.delete(id);
          this.pendingCount -= 1;
          this.state.isLoading = this.pendingCount > 0 || this.materialLoadPromises.size > 0;
        });
      this.materialLoadPromises.set(id, loadPromise);
      return loadPromise;
    } catch (error) {
      this.state.error = `加载材质失败: ${error.message}`;
      this.materialLoadPromises.delete(id);
      this.pendingCount -= 1;
      this.state.isLoading = this.pendingCount > 0 || this.materialLoadPromises.size > 0;
      throw error;
    }
  }

  async loadAllMaterials() {
    try {
      let collections = this.state.collections;
      if (collections.length === 0) collections = await this.loadIndex();
      const unloadedCollections = collections.filter(id => !this.state.loadedMaterials.has(id));
      if (unloadedCollections.length === 0) return this.state.loadedMaterials;
      await Promise.all(unloadedCollections.map(collection => this.loadMaterial(collection)));
      return this.state.loadedMaterials;
    } catch (error) {
      this.state.error = `加载所有材质失败: ${error.message}`;
      throw error;
    }
  }

  clearCache() {
    this.state.loadedMaterials.clear();
    this.materialLoadPromises.clear();
    this.indexLoadPromise = null;
    this.pendingCount = 0;
  }
}

export const materialLoader = new MaterialLoader();

export async function ensurePresetMaterialsExported() {
  try {
    if (materialLoader.getState().collections.length > 0) return true;
    await materialLoader.loadIndex();
    return true;
  } catch (error) {
    console.warn('预设材质可能尚未导出到JSON:', error);
    return false;
  }
}
