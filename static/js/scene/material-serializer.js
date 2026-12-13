// src/utils/materialSerializer.ts
var MaterialVersion = /* @__PURE__ */ ((MaterialVersion2) => {
  MaterialVersion2[MaterialVersion2["V1"] = 1] = "V1";
  MaterialVersion2[MaterialVersion2["LATEST"] = 1 /* V1 */] = "LATEST";
  return MaterialVersion2;
})(MaterialVersion || {});
var materialFaces = [
  "front",
  "back",
  "up",
  "down",
  "left",
  "right",
  "outline"
];
var isFiniteNumber = (value) => typeof value === "number" && Number.isFinite(value);
var isMaterialOption = (value) => {
  if (!value || typeof value !== "object" || !("mode" in value)) return false;
  const option = value;
  switch (option.mode) {
    case "color":
      return typeof option.color === "string";
    case "gradient":
      return typeof option.colorGradualStart === "string" && typeof option.colorGradualEnd === "string" && isFiniteNumber(option.repeat) && isFiniteNumber(option.offset);
    case "image":
      return typeof option.image === "string" && isFiniteNumber(option.repeatX) && isFiniteNumber(option.repeatY) && isFiniteNumber(option.offsetX) && isFiniteNumber(option.offsetY);
    default:
      return false;
  }
};
var isTextMaterials = (value) => {
  if (!value || typeof value !== "object") return false;
  const material = value;
  return materialFaces.every((face) => isMaterialOption(material[face]));
};
var isSerializedMaterial = (value) => {
  if (!value || typeof value !== "object") return false;
  const serialized = value;
  return serialized.version === 1 /* LATEST */ && isTextMaterials(serialized.material);
};
async function imageToBase64(imageUrl) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = "Anonymous";
    img.onload = () => {
      const canvas = document.createElement("canvas");
      canvas.width = img.width;
      canvas.height = img.height;
      const ctx = canvas.getContext("2d");
      if (!ctx) {
        reject(new Error("\u65E0\u6CD5\u521B\u5EFAcanvas\u4E0A\u4E0B\u6587"));
        return;
      }
      ctx.drawImage(img, 0, 0);
      const dataURL = canvas.toDataURL("image/png");
      resolve(dataURL);
    };
    img.onerror = () => {
      reject(new Error(`\u56FE\u7247\u52A0\u8F7D\u5931\u8D25: ${imageUrl}`));
    };
    img.src = imageUrl;
  });
}
async function serializeMaterial(material) {
  const serializedMaterial = JSON.parse(JSON.stringify(material));
  for (const face of Object.keys(serializedMaterial)) {
    const materialOption = serializedMaterial[face];
    if (materialOption.mode === "image") {
      const imageOption = materialOption;
      if (typeof imageOption.image === "string" && imageOption.image.startsWith("data:image")) {
        continue;
      }
      try {
        const base64Image = await imageToBase64(imageOption.image);
        imageOption.image = base64Image;
      } catch (error) {
        console.error(`\u65E0\u6CD5\u8F6C\u6362\u56FE\u7247 ${face}:`, error);
      }
    }
  }
  return {
    version: 1 /* LATEST */,
    material: serializedMaterial
  };
}
function deserializeMaterial(serializedData) {
  const upgradedData = upgradeMaterialToLatest(serializedData);
  return upgradedData.material;
}
function upgradeMaterialToLatest(serializedData) {
  const data = { ...serializedData };
  switch (data.version) {
    case 1 /* V1 */:
      break;
    // 如果添加新版本，则在这里添加升级逻辑
    // case MaterialVersion.V2:
    //   data = upgradeFromV2ToV3(data);
    //   break;
    default:
      throw new Error(`\u4E0D\u652F\u6301\u7684\u6750\u8D28\u6570\u636E\u7248\u672C: ${data.version}`);
  }
  return data;
}
export {
  MaterialVersion,
  deserializeMaterial,
  imageToBase64,
  isSerializedMaterial,
  isTextMaterials,
  serializeMaterial,
  upgradeMaterialToLatest
};
