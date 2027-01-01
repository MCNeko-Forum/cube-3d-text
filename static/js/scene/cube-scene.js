import * as THREE from '../vendor/three/three.module.js';
import { OrbitControls } from '../vendor/three/OrbitControls.js';
import { createSpacedTextGeometry, createSpacedTextGeometryOutline, createTextShapes2D } from './text-geometry.js';
import { createCubeMaterial, createMeshBasicMaterialFromOption } from './text-material.js';
import { loadFonts, getFontFallbacks } from './font-bridge.js';
import { renderTitlePng } from './render-title-png.js';
import { gLang } from '../i18n/index.js';

// 叠加纹理体积较大，默认没有叠加效果时按需加载，减少首屏流量。
let builtinOverlayRenderers = [];
let overlayRenderersPromise = null;
function loadOverlayRenderers() {
  if (!overlayRenderersPromise) {
    overlayRenderersPromise = import('./overlay.js').then(module => module.builtinOverlayRenderers);
  }
  return overlayRenderersPromise;
}

const CAMERA_CONSTANTS = {
  referenceFOV: 75,
  referenceDistance: 55,
  frustumSize: 30,
  farMultiplier: 3,
  minFar: 2000,
};

function isOrthographic(options) {
  return options.cameraType === 'orthographic' || options.fov === 0;
}

// 计算场景中可见内容投影到屏幕的包围盒（对齐 ThreeCanvas.computeScreenBoundingBox）。
function computeScreenBoundingBox(scene, camera, renderer) {
  const box = new THREE.Box3().setFromObject(scene);
  if (box.isEmpty()) return null;
  const corners = [];
  for (const x of [box.min.x, box.max.x]) {
    for (const y of [box.min.y, box.max.y]) {
      for (const z of [box.min.z, box.max.z]) corners.push(new THREE.Vector3(x, y, z));
    }
  }
  const size = renderer.getSize(new THREE.Vector2());
  const positions = corners.map(corner => {
    const ndc = corner.clone().project(camera);
    return { x: (ndc.x + 1) * 0.5 * size.width, y: (-ndc.y + 1) * 0.5 * size.height };
  });
  const xs = positions.map(p => p.x);
  const ys = positions.map(p => p.y);
  const minX = Math.max(Math.floor(Math.min(...xs)), 0);
  const maxX = Math.min(Math.ceil(Math.max(...xs)), size.width);
  const minY = Math.max(Math.floor(Math.min(...ys)), 0);
  const maxY = Math.min(Math.ceil(Math.max(...ys)), size.height);
  if (maxX <= minX || maxY <= minY) return null;
  return { minX, minY, width: maxX - minX, height: maxY - minY };
}

function calculateCameraDistance(fov, isOrtho) {
  if (isOrtho) return CAMERA_CONSTANTS.referenceDistance;
  return CAMERA_CONSTANTS.referenceDistance * CAMERA_CONSTANTS.referenceFOV / fov;
}

function configureCamera(camera, size, options) {
  const { fov, cameraType = 'perspective', zoom = 1, userZoomFactor = 1 } = options;
  if (isOrthographic(options)) {
    const aspect = size.width / size.height;
    camera.left = -CAMERA_CONSTANTS.frustumSize * aspect;
    camera.right = CAMERA_CONSTANTS.frustumSize * aspect;
    camera.top = CAMERA_CONSTANTS.frustumSize;
    camera.bottom = -CAMERA_CONSTANTS.frustumSize;
    camera.near = 0.1;
    camera.far = CAMERA_CONSTANTS.minFar;
    camera.zoom = zoom * userZoomFactor;
    camera.updateProjectionMatrix();
    return;
  }
  camera.fov = fov;
  camera.near = 0.1;
  const currentDistance = camera.position.length() || 1;
  const targetDistance = (CAMERA_CONSTANTS.referenceDistance * CAMERA_CONSTANTS.referenceFOV / fov) / userZoomFactor;
  camera.position.multiplyScalar(targetDistance / currentDistance);
  camera.far = Math.max(targetDistance * CAMERA_CONSTANTS.farMultiplier, CAMERA_CONSTANTS.minFar);
  camera.updateProjectionMatrix();
}

function groupByNormal(geometry) {
  const position = geometry.getAttribute('position');
  const normal = geometry.getAttribute('normal');
  if (!position || !normal) return;
  const groups = [];
  for (let i = 0; i < position.count; i += 3) {
    const nx = normal.getX(i), ny = normal.getY(i), nz = normal.getZ(i);
    let materialIndex = 4;
    if (Math.abs(nx) > 0.8) materialIndex = nx > 0 ? 0 : 1;
    else if (Math.abs(ny) > 0.5) materialIndex = ny > 0 ? 2 : 3;
    groups.push({ start: i, count: 3, materialIndex });
  }
  while (geometry.groups.length) geometry.groups.pop();
  for (const g of groups) geometry.addGroup(g.start, g.count, g.materialIndex);
}

function findOverlayRenderer(overlay) {
  if (!overlay) return null;
  const name = typeof overlay === 'string' ? overlay : overlay.name;
  if (typeof overlay === 'function') return overlay;
  const info = builtinOverlayRenderers.find(item => item.name === name);
  return info?.renderer || overlay?.renderer || null;
}

// 复刻 React OverlayHelper：把叠加效果画到 canvas 纹理，贴在文字正面。
function createOverlayMaterial({ overlay, content, font, letterSpacing, spacingWidth, boundingBox }) {
  const renderer = findOverlayRenderer(overlay);
  if (!renderer || !content || !font) return null;
  const width = Math.max(1, Math.round((boundingBox.max.x - boundingBox.min.x) * 200));
  const height = 200;
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;

  const { shapes, totalWidth, totalHeight } = createTextShapes2D({ text: content, font, letterSpacing, spacingWidth });
  if (!shapes.length) return null;
  const scale = Math.min(width / totalWidth, height / totalHeight);
  ctx.save();
  ctx.translate(width / 2, height / 2);
  ctx.scale(scale, -scale);
  ctx.translate(-totalWidth / 2, -totalHeight / 2);
  renderer(ctx, shapes, width / scale, height / scale);
  ctx.restore();

  const texture = new THREE.CanvasTexture(canvas);
  texture.needsUpdate = true;
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  texture.magFilter = THREE.NearestFilter;
  texture.minFilter = THREE.NearestFilter;
  texture.colorSpace = THREE.SRGBColorSpace;
  const material = new THREE.MeshBasicMaterial({
    map: texture,
    transparent: true,
    opacity: 1,
    side: THREE.FrontSide,
    blending: THREE.NormalBlending,
  });
  const cubeMaterials = Array(6).fill(null).map(() => new THREE.MeshBasicMaterial({
    color: 0x000000,
    transparent: true,
    opacity: 0,
    side: THREE.FrontSide,
  }));
  cubeMaterials[4] = material;
  return cubeMaterials;
}

export class CubeScene {
  constructor(container, options = {}) {
    this.container = container;
    this.options = options;
    // 用户缩放回写回调（300ms debounce 由 UserZoomTracker 语义对齐）
    this.onUserZoomChange = options.onUserZoomChange || null;
    // 空场景/导出失败提示回调
    this.onNotice = options.onNotice || null;
    this.scene = new THREE.Scene();
    this.scene.background = null;
    this.renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, preserveDrawingBuffer: true });
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    this.renderer.setClearColor(0x000000, 0);
    this.renderer.toneMapping = THREE.NoToneMapping;
    this.renderer.toneMappingExposure = 1;
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    container.appendChild(this.renderer.domElement);

    this.cameraOptions = { fov: 75, cameraType: 'perspective', zoom: 1, userZoomFactor: 1, ...(options.camera || {}) };
    this.camera = this.createCamera();
    this.controls = new OrbitControls(this.camera, this.renderer.domElement);
    this.controls.enableDamping = false;
    this.controls.dampingFactor = 0;
    // 保存初始状态，供 resetCamera 恢复（对齐原版 orbit.reset()）。
    this.controls.saveState();
    this.zoomTimer = null;
    this.zoomChangeHandler = () => {
      if (!this.onUserZoomChange) return;
      clearTimeout(this.zoomTimer);
      this.zoomTimer = setTimeout(() => {
        const { fov = 75, cameraType = 'perspective', zoom = 1, userZoomFactor = 1 } = this.cameraOptions;
        let factor;
        if (cameraType === 'orthographic' || fov === 0) {
          if (this.camera.isOrthographicCamera) factor = this.camera.zoom / (zoom || 1);
        } else if (this.camera.isPerspectiveCamera) {
          const distance = Math.sqrt(
            this.camera.position.x ** 2 + this.camera.position.y ** 2 + this.camera.position.z ** 2
          );
          if (distance > 0) factor = calculateCameraDistance(fov, false) / distance;
        }
        if (typeof factor === 'number' && Math.abs(factor - (userZoomFactor || 1)) > 0.01) {
          this.onUserZoomChange({ ...this.cameraOptions, userZoomFactor: factor });
        }
      }, 300);
    };
    this.controls.addEventListener('change', this.zoomChangeHandler);

    this.textGroup = new THREE.Group();
    this.textGroup.userData = { renderRevision: 0, fontsReady: false };
    this.scene.add(this.textGroup);
    this.fonts = new Map();
    this.meshes = new Map();
    this.running = false;
    this.renderRevision = 0;
    this.fontsReady = false;
    this.loadToken = 0;

    this.resizeObserver = new ResizeObserver(() => this.resize());
    this.resizeObserver.observe(container);
    this.resize();
    this.start();
  }

  createCamera() {
    const { width, height } = this.size();
    const aspect = width / height || 1;
    let camera;
    if (isOrthographic(this.cameraOptions)) {
      camera = new THREE.OrthographicCamera(-30 * aspect, 30 * aspect, 30, -30, 0.1, 2000);
      camera.zoom = (this.cameraOptions.zoom || 1) * (this.cameraOptions.userZoomFactor || 1);
    } else {
      const fov = this.cameraOptions.fov || 75;
      camera = new THREE.PerspectiveCamera(fov, aspect, 0.1, 2000);
      const distance = calculateCameraDistance(fov, false);
      camera.position.set(0, -20 * distance / 55, 50 * distance / 55);
    }
    configureCamera(camera, this.size(), this.cameraOptions);
    camera.lookAt(0, 0, 0);
    return camera;
  }

  size() {
    const rect = this.container.getBoundingClientRect();
    return { width: Math.max(1, rect.width || this.container.clientWidth), height: Math.max(1, rect.height || this.container.clientHeight) };
  }

  resize() {
    const { width, height } = this.size();
    this.renderer.setSize(width, height, false);
    // setSize 第三个参数为 false 时不会更新 canvas 的 CSS 尺寸，
    // 高 DPI / 横屏下 canvas 显示尺寸会等于 drawing buffer 而大于容器，产生滚动条。
    const canvas = this.renderer.domElement;
    canvas.style.width = '100%';
    canvas.style.height = '100%';
    canvas.style.display = 'block';
    if (this.camera.isPerspectiveCamera) {
      this.camera.aspect = width / height;
    }
    configureCamera(this.camera, { width, height }, this.cameraOptions);
  }

  setCameraOptions(options) {
    const switching = isOrthographic(options) !== isOrthographic(this.cameraOptions);
    this.cameraOptions = { ...this.cameraOptions, ...options };
    if (switching) {
      const old = this.camera;
      this.camera = this.createCamera();
      this.controls.object = this.camera;
      old?.clearViewOffset?.();
    } else {
      configureCamera(this.camera, this.size(), this.cameraOptions);
    }
  }

  resetCamera() {
    this.controls.reset();
    const old = this.camera;
    this.camera = this.createCamera();
    this.controls.object = this.camera;
    this.controls.target.set(0, 0, 0);
    this.controls.update();
    this.controls.saveState();
    old?.clearViewOffset?.();
    // 与原版一致：重置 userZoomFactor，外部相机状态同步。
    if (this.onUserZoomChange) {
      this.onUserZoomChange({ ...this.cameraOptions, userZoomFactor: 1 });
    }
  }

  setFont(fontId, font) {
    this.fonts.set(fontId, font);
  }

  clearTexts() {
    for (const mesh of this.meshes.values()) {
      this.textGroup.remove(mesh);
      mesh.traverse(obj => {
        if (obj.geometry) obj.geometry.dispose();
        if (obj.material) {
          const materials = Array.isArray(obj.material) ? obj.material : [obj.material];
          for (const m of materials) {
            m.map?.dispose?.();
            m.dispose();
          }
        }
      });
    }
    this.meshes.clear();
  }

  async setTexts(texts, globalFontId, options = {}) {
    const token = ++this.loadToken;
    const onLoadingChange = options.onLoadingChange;
    const silent = options.silent === true;
    const useLite = options.lite !== false;
    this.lastRender = { texts, globalFontId, options };

    const neededChars = new Set(texts.flatMap(t => [...(t.content || '')]).filter(ch => !/\s/.test(ch)));
    const fontIds = [...new Set(texts.map(t => t.fontId || globalFontId).filter(Boolean))];
    // 各字体请求的字重集合（仅远程可变字体生效，font-bridge 内部会过滤）。
    const weightsByFont = {};
    for (const t of texts) {
      const fid = t.fontId || globalFontId;
      const w = Number(t.opts?.fontWeight);
      if (!fid || !Number.isFinite(w) || w <= 0) continue;
      (weightsByFont[fid] ||= []).push(w);
    }
    // 与迁移前 ThreeScene 一致：只有"切换字体集合"才算 immediate，首次挂载不闪遮罩。
    const idKey = [...fontIds].sort().join('|');
    const fontChanged = this.prevFontIdKey !== undefined && this.prevFontIdKey !== idKey;
    this.prevFontIdKey = idKey;
    if (!silent) onLoadingChange?.(true, fontChanged);

    this.fontsReady = false;
    this.textGroup.userData.fontsReady = false;

    let usedLite = false;
    const loaded = await loadFonts({
      fontIds,
      neededChars,
      weightsByFont,
      lite: useLite,
      onLite() { usedLite = true; },
      onProgress: options.onProgress,
      onFontFull: (fontId, font) => {
        this.fonts.set(fontId, font);
        this.handleFontUpgrade();
      },
    });
    // 旧批次作废：不关闭遮罩，交给最新批次收起。
    if (token !== this.loadToken) return;
    for (const [id, font] of Object.entries(loaded.fonts)) this.fonts.set(id, font);
    // 字体可变轴信息回调：面板据此显示/隐藏字重滑块。
    if (loaded.axes && Object.keys(loaded.axes).length > 0) options.onAxesLoaded?.(loaded.axes);

    // 让"渲染中"遮罩先绘制出来，再开始阻塞主线程的几何体构建。
    // 后台标签页 rAF 不触发，超时兜底避免永久卡在"渲染中"。
    await new Promise(resolve => {
      let done = false;
      const finish = () => { if (!done) { done = true; resolve(); } };
      requestAnimationFrame(() => requestAnimationFrame(finish));
      setTimeout(finish, 120);
    });
    if (token !== this.loadToken) return;

    if (texts.some(item => item.opts?.overlay)) {
      builtinOverlayRenderers = await loadOverlayRenderers();
      if (token !== this.loadToken) return;
    }

    this.clearTexts();
    const globalTextureYOffset = options.globalTextureYOffset || 0;
    const unsupportedChars = new Set();

    for (let i = 0; i < texts.length; i++) {
      const item = texts[i];
      const fontId = item.fontId || globalFontId;
      const opts = item.opts;
      // 指定字重时优先取 fontId#weight 变体（远程可变字体），否则用默认轮廓。
      const requestedWeight = Number(opts.fontWeight);
      const weightKey = Number.isFinite(requestedWeight) && requestedWeight > 0 ? `${fontId}#${requestedWeight}` : null;
      const font = this.fonts.get(weightKey) || this.fonts.get(fontId);
      if (!font) continue;
      // 主字体缺字时用配置的回退字体（Minecraft 原版 / Monocraft / Unifont ASCII → 当前语言的 Unifont 区域字形）。
      // 每次渲染都重新解析，语言切换后立即生效，无需重载字体。
      const fallbackId = getFontFallbacks()[fontId];
      const fallbackFont = fallbackId ? this.fonts.get(fallbackId) : null;
      const geometry = createSpacedTextGeometry({
        text: item.content,
        font,
        fallbackFont,
        spacingWidth: opts.spacingWidth,
        size: opts.size,
        height: opts.depth,
        curveSegments: 12,
        bevelEnabled: false,
        letterSpacing: opts.letterSpacing,
        suppressUnsupportedWarning: usedLite,
      });
      for (const ch of geometry.userData.unsupportedChars || []) unsupportedChars.add(ch);
      groupByNormal(geometry);
      geometry.computeBoundingBox();
      const materials = createCubeMaterial(opts.materials, geometry.boundingBox, globalTextureYOffset);
      const mesh = new THREE.Mesh(geometry, materials);
      mesh.renderOrder = 2;

      const group = new THREE.Group();
      // 与迁移前 R3F 的 ThreeScene 保持一致：位置由 opts.x/y/z 决定。
      // 旧的 item.position 字段恒为 [0,0,0]，会覆盖默认 y=8/-4 导致主副标题重合。
      group.position.set(opts.x ?? 0, opts.y ?? 0, opts.z ?? 0);
      // 与迁移前 R3F 的 ThreeScene 一致：面板里的旋转是角度，需要换成弧度；
      // 且 x 轴对应 rotY（上下旋转）、y 轴对应 rotX（左右旋转）。
      const DEG = Math.PI / 180;
      group.rotation.set((opts.rotY || 0) * DEG, (opts.rotX || 0) * DEG, (opts.rotZ || 0) * DEG);

      if (opts.outlineWidth > 0) {
        const outlineGeom = createSpacedTextGeometryOutline({
          text: item.content,
          font,
          fallbackFont,
          spacingWidth: opts.spacingWidth,
          size: opts.size,
          height: opts.depth,
          outlineWidth: opts.outlineWidth,
          curveSegments: 12,
          bevelEnabled: false,
          letterSpacing: opts.letterSpacing,
        });
        const outlineMat = createMeshBasicMaterialFromOption(opts.materials.outline, false, [1, 1], [1, 1], [0, 0], { side: THREE.BackSide, depthTest: false });
        const outlineMesh = new THREE.Mesh(outlineGeom, outlineMat);
        outlineMesh.renderOrder = 1;
        group.add(outlineMesh);
      }
      // 叠加效果：与 React OverlayHelper 一致，克隆正面 mesh 贴 canvas 纹理。
      if (opts.overlay && item.content) {
        const overlayMaterials = createOverlayMaterial({
          overlay: opts.overlay,
          content: item.content,
          font,
          letterSpacing: opts.letterSpacing,
          spacingWidth: opts.spacingWidth,
          boundingBox: geometry.boundingBox,
        });
        if (overlayMaterials) {
          const overlayMesh = new THREE.Mesh(geometry.clone(), overlayMaterials);
          overlayMesh.renderOrder = 3;
          group.add(overlayMesh);
        }
      }
      group.add(mesh);
      this.textGroup.add(group);
      this.meshes.set(i, group);
    }

    this.fontsReady = true;
    this.textGroup.userData.fontsReady = true;
    this.renderRevision++;
    this.textGroup.userData.renderRevision = this.renderRevision;

    if (token === this.loadToken && unsupportedChars.size > 0 && !usedLite) {
      options.onUnsupportedChars?.([...unsupportedChars]);
    }

    // 几何体在渲染阶段才真正绘制，等两帧再收起"渲染中"，避免闪出未完成画面。
    // 后台标签页 rAF 不触发，超时兜底确保遮罩一定会收起。
    await new Promise(resolve => {
      let done = false;
      const finish = () => { if (!done) { done = true; resolve(); } };
      requestAnimationFrame(() => requestAnimationFrame(finish));
      setTimeout(finish, 120);
    });
    if (token === this.loadToken && !silent) onLoadingChange?.(false, false);
  }

  // 完整字体在后台加载完成后静默重绘，不显示遮罩。
  handleFontUpgrade() {
    if (this.upgrading) {
      this.upgradeQueued = true;
      return;
    }
    const last = this.lastRender;
    if (!last) return;
    // 轻量字体先渲染时若完整字体很快返回，首次渲染可能来不及收起遮罩，这里补一次。
    last.options.onLoadingChange?.(false, false);
    this.upgrading = true;
    this.setTexts(last.texts, last.globalFontId, { ...last.options, silent: true, lite: false })
      .catch(error => console.error('[cube-scene] font upgrade re-render failed', error))
      .finally(() => {
        this.upgrading = false;
        if (this.upgradeQueued) {
          this.upgradeQueued = false;
          this.handleFontUpgrade();
        }
      });
  }

  start() {
    if (this.running) return;
    this.running = true;
    const loop = () => {
      if (!this.running) return;
      this.controls.update();
      this.renderer.render(this.scene, this.camera);
      requestAnimationFrame(loop);
    };
    requestAnimationFrame(loop);
  }

  stop() {
    this.running = false;
    clearTimeout(this.zoomTimer);
    this.resizeObserver.disconnect();
    this.controls.removeEventListener('change', this.zoomChangeHandler);
    this.controls.dispose();
    // 清理几何体/材质/贴图，避免反复挂载泄漏。
    this.clearTexts();
    this.scene.traverse(obj => {
      if (obj.geometry) obj.geometry.dispose();
      const mats = Array.isArray(obj.material) ? obj.material : (obj.material ? [obj.material] : []);
      for (const mat of mats) {
        for (const value of Object.values(mat)) {
          if (value && value.isTexture) value.dispose();
        }
        mat.dispose();
      }
    });
    this.renderer.dispose();
    this.renderer.domElement.remove();
  }

  takeScreenshot() {
    this.renderer.render(this.scene, this.camera);
    const bounding = computeScreenBoundingBox(this.scene, this.camera, this.renderer);
    if (!bounding) {
      this.onNotice?.('warning', gLang('sceneEmptyCannotScreenshot'));
      return;
    }
    const dpr = this.renderer.getPixelRatio();
    const minX = Math.floor(bounding.minX * dpr);
    const minY = Math.floor(bounding.minY * dpr);
    const width = Math.floor(bounding.width * dpr);
    const height = Math.floor(bounding.height * dpr);
    const fullDataURL = this.renderer.domElement.toDataURL('image/png');
    const img = new Image();
    img.onload = () => {
      const cropped = document.createElement('canvas');
      cropped.width = width;
      cropped.height = height;
      cropped.getContext('2d').drawImage(img, minX, minY, width, height, 0, 0, width, height);
      const link = document.createElement('a');
      link.download = 'screenshot.png';
      link.href = cropped.toDataURL('image/png');
      link.click();
    };
    img.src = fullDataURL;
  }

  async waitForReady({ revision, lineCount, timeout = 20000 } = {}) {
    const start = Date.now();
    while (Date.now() - start < timeout) {
      const ready = this.fontsReady
        && this.meshes.size === (lineCount ?? this.meshes.size)
        && (revision === undefined || this.renderRevision >= revision);
      if (ready) return true;
      await new Promise(resolve => setTimeout(resolve, 100));
    }
    return false;
  }

  // 图片材质（原版方块贴图、贴图预设）由 TextureLoader 异步加载。
  // 一次性渲染前要等它们就绪，否则会拍到还没贴上图的空面。
  texturesReady() {
    for (const group of this.meshes.values()) {
      let loaded = true;
      group.traverse(node => {
        if (!loaded || !node.material) return;
        for (const material of Array.isArray(node.material) ? node.material : [node.material]) {
          if (material.map && !material.map.image) loaded = false;
        }
      });
      if (!loaded) return false;
    }
    return true;
  }

  async waitForTextures({ timeout = 15000 } = {}) {
    const start = Date.now();
    while (Date.now() - start < timeout) {
      if (this.texturesReady()) return true;
      await new Promise(resolve => setTimeout(resolve, 100));
    }
    return false;
  }

  async renderPng({ revision, lineCount, width, height, padding = 0.05 } = {}) {
    const ready = await this.waitForReady({ revision, lineCount });
    if (!ready) throw new Error('Timed out waiting for the scene to be ready');
    const textured = await this.waitForTextures();
    if (!textured) throw new Error('Timed out waiting for the textures to load');
    const blob = await renderTitlePng(this.renderer, this.scene, this.textGroup, width, height, padding);
    return blob;
  }

  async exportScene(format) {
    if (this.meshes.size === 0) {
      this.onNotice?.('warning', gLang('sceneEmptyCannotScreenshot'));
      return;
    }
    const object = this.textGroup;
    try {
      if (format === 'glb' || format === 'gltf') {
        const { GLTFExporter } = await import('../vendor/three/GLTFExporter.js');
        const exporter = new GLTFExporter();
        const data = await exporter.parseAsync(object, { binary: format === 'glb', embedImages: true, onlyVisible: true });
        const blob = format === 'glb' ? new Blob([data], { type: 'model/gltf-binary' }) : new Blob([JSON.stringify(data, null, 2)], { type: 'model/gltf+json' });
        this.downloadBlob(blob, `scene.${format === 'glb' ? 'glb' : 'gltf'}`);
      } else if (format === 'obj') {
        const { OBJExporter } = await import('../vendor/three/OBJExporter.js');
        const data = new OBJExporter().parse(object);
        this.downloadBlob(new Blob([data], { type: 'text/plain' }), 'scene.obj');
      } else if (format === 'stl') {
        const { STLExporter } = await import('../vendor/three/STLExporter.js');
        const data = new STLExporter().parse(object, { binary: false });
        this.downloadBlob(new Blob([data], { type: 'text/plain' }), 'scene.stl');
      }
    } catch (error) {
      console.error('Failed to export scene:', error);
      this.onNotice?.('error', gLang('exportFailed'));
    }
  }

  downloadBlob(blob, filename) {
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    link.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }
}

export function mountCubeScene(container, options) {
  const scene = new CubeScene(container, options);
  window.cubeScene = scene;
  return scene;
}
