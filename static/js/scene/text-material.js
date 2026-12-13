// src/utils/textMaterial.ts
import * as THREE from "../vendor/three/three.module.js";
var createGradientTexture = (colorGradualStart, colorGradualEnd, repeat, offset) => {
  const size = 512;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const context = canvas.getContext("2d");
  const gradient = context.createLinearGradient(0, 0, 0, size);
  gradient.addColorStop(0, colorGradualStart);
  gradient.addColorStop(1, colorGradualEnd);
  context.fillStyle = gradient;
  context.fillRect(0, 0, size, size);
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.needsUpdate = true;
  texture.repeat.set(1, repeat);
  texture.wrapS = THREE.ClampToEdgeWrapping;
  texture.wrapT = THREE.ClampToEdgeWrapping;
  texture.offset.set(0, offset);
  return texture;
};
var createMeshStandardMaterialFromOption = (option, reverseGradient = false, extra = {}) => {
  const roughness = 1;
  if (option.mode == "color") {
    return new THREE.MeshStandardMaterial({ color: option.color, roughness, ...extra });
  } else if (option.mode == "gradient") {
    return new THREE.MeshStandardMaterial({ map: createGradientTexture(
      reverseGradient ? option.colorGradualEnd : option.colorGradualStart,
      reverseGradient ? option.colorGradualStart : option.colorGradualEnd,
      option.repeat,
      option.offset
    ), roughness, ...extra });
  } else {
    return new THREE.MeshStandardMaterial({ color: "#FF0000", roughness, ...extra });
  }
};
function createLinePointMaterial() {
  return new THREE.MeshBasicMaterial({
    color: 16711680,
    wireframe: true
  });
}
var createMeshBasicMaterialFromOption = (option, reverseGradient = false, repeatScale = [1, 1], offsetScale = [1, 1], extraOffset = [0, 0], extra = {}) => {
  if (option.mode == "color") {
    return new THREE.MeshBasicMaterial({ color: option.color, ...extra });
  } else if (option.mode == "gradient") {
    return new THREE.MeshBasicMaterial({ map: createGradientTexture(
      reverseGradient ? option.colorGradualEnd : option.colorGradualStart,
      reverseGradient ? option.colorGradualStart : option.colorGradualEnd,
      option.repeat * repeatScale[1],
      option.offset * offsetScale[1] + extraOffset[1]
    ), ...extra });
  } else if (option.mode === "image") {
    const texture = new THREE.TextureLoader().load(option.image);
    texture.wrapS = THREE.RepeatWrapping;
    texture.wrapT = THREE.RepeatWrapping;
    texture.repeat.set(option.repeatX * repeatScale[0], (reverseGradient ? -option.repeatY : option.repeatY) * repeatScale[1]);
    texture.offset.set(option.offsetX * offsetScale[0] + extraOffset[0], (reverseGradient ? 1 - option.offsetY : option.offsetY) * offsetScale[1] + extraOffset[1]);
    texture.minFilter = THREE.NearestFilter;
    texture.magFilter = THREE.NearestFilter;
    texture.colorSpace = THREE.SRGBColorSpace;
    // 原版方块贴图（玻璃、树叶、铁栏杆等）带透明像素，需要开启透明与裁剪。
    const isBlockTexture = option.blockTexture === true
      || (typeof option.image === "string" && option.image.includes("/textures/block/"));
    return new THREE.MeshBasicMaterial({
      map: texture,
      transparent: isBlockTexture,
      alphaTest: isBlockTexture ? 0.01 : 0,
      ...extra
    });
  } else {
    return new THREE.MeshBasicMaterial({ color: "#FF0000", ...extra });
  }
};
var createCubeMaterial = (materials, boundingBox, globalTextureYOffset) => {
  const totalWidth = boundingBox.max.x - boundingBox.min.x;
  const totalHeight = boundingBox.max.y - boundingBox.min.y;
  const totalDepth = boundingBox.max.z - boundingBox.min.z;
  const repeatFront = [totalWidth / totalHeight, 1];
  const repeatUpDown = [totalHeight / totalDepth, 1];
  const repeatSide = [totalHeight / totalDepth, 1];
  const offsetSide = [0, globalTextureYOffset];
  return [
    createMeshBasicMaterialFromOption(materials.right, false, repeatSide, [1, 1], offsetSide),
    // 右面
    createMeshBasicMaterialFromOption(materials.left, false, repeatSide, [1, 1], offsetSide),
    // 左面
    createMeshBasicMaterialFromOption(materials.up, false, repeatUpDown, [1, 1]),
    // 上面
    createMeshBasicMaterialFromOption(materials.down, false, repeatUpDown, [1, 1]),
    // 下面
    createMeshBasicMaterialFromOption(materials.front, false, repeatFront, [1, 1], offsetSide),
    // 前面
    createMeshBasicMaterialFromOption(materials.back, false, repeatFront, [1, 1], offsetSide)
    // 后面
  ];
};
export {
  createCubeMaterial,
  createLinePointMaterial,
  createMeshBasicMaterialFromOption,
  createMeshStandardMaterialFromOption
};
