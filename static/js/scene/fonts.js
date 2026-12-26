// cube-static-assets.json
var cube_static_assets_default = {
  schemaVersion: 1,
  bucket: "ec-static-assets",
  region: "cn-hangzhou",
  objectPrefix: "cube-3d-text/fonts",
  baseUrl: "https://static.easecation.net/cube-3d-text/fonts",
  fileCount: 7,
  totalBytes: 41468104,
  treeSha256: "509f3208c66412a1b774eb51ec2016d3f06e216e5d9b57462a1fd52ed8190a90",
  files: {
    "/font/Fusion_Pixel_10px_Proportional_zh_hans_Regular.json": {
      object: "objects/8ef60f0c5defae081894cb2ee33b5afe94295bd549923083cf617a5b5b6b7a63.json",
      size: 14021e3,
      sha256: "8ef60f0c5defae081894cb2ee33b5afe94295bd549923083cf617a5b5b6b7a63"
    },
    "/font/Fusion_Pixel_8px_Proportional_zh_hans_Regular.json": {
      object: "objects/4cb8e28dbed80a782fd2125d423b0e1b184268bb820525aabd881d23ea4b789a.json",
      size: 10264505,
      sha256: "4cb8e28dbed80a782fd2125d423b0e1b184268bb820525aabd881d23ea4b789a"
    },
    "/font/HYLiLiangHeiJ_Regular.json": {
      object: "objects/ad1bf36435ddfb866f9bb1733a2c9138fc682241849d60e105e98839764ef315.json",
      size: 4988009,
      sha256: "ad1bf36435ddfb866f9bb1733a2c9138fc682241849d60e105e98839764ef315"
    },
    "/font/Minecraft_Ten_Regular.json": {
      object: "objects/93a7de6f5dca907f368beaf5d32d536c812e59c93be4d8d79eb24a5a8a7eb5cb.json",
      size: 127608,
      sha256: "93a7de6f5dca907f368beaf5d32d536c812e59c93be4d8d79eb24a5a8a7eb5cb"
    },
    "/font/REEJI-TaikoMagicGB-Flash_Regular.json": {
      object: "objects/c25581a55b9572e64e4173678fd152908649c8d96c74f21321d26e7ea239a122.json",
      size: 3279675,
      sha256: "c25581a55b9572e64e4173678fd152908649c8d96c74f21321d26e7ea239a122"
    },
    "/font/Smiley_Sans_Oblique_Regular.json": {
      object: "objects/8bbfddb4cc83a83c8c5b4f363d87b1ff32c74f0d7222044b633c47d2eb711c37.json",
      size: 8759063,
      sha256: "8bbfddb4cc83a83c8c5b4f363d87b1ff32c74f0d7222044b633c47d2eb711c37"
    },
    "/font/Unifont_ASCII_Regular.json": {
      object: "objects/cc5122f2094ab1e46b88306831476e166d0d3d326d76a0e33179d0865d61c775.json",
      size: 28244,
      sha256: "cc5122f2094ab1e46b88306831476e166d0d3d326d76a0e33179d0865d61c775"
    }
  }
};

// src/utils/fonts.ts
var fontUrl = (filename) => `${cube_static_assets_default.baseUrl}/${cube_static_assets_default.files[filename].object}`;
var builtinFontsMap = {
  "\u6C49\u4EEA\u529B\u91CF\u9ED1(\u7B80)": fontUrl("/font/HYLiLiangHeiJ_Regular.json"),
  "\u9510\u5B57\u592A\u7A7A\u5386\u9669\u50CF\u7D20\u7B80": fontUrl("/font/REEJI-TaikoMagicGB-Flash_Regular.json"),
  "Minecraft Ten": fontUrl("/font/Minecraft_Ten_Regular.json"),
  "Fusion Pixel 8px": fontUrl("/font/Fusion_Pixel_8px_Proportional_zh_hans_Regular.json"),
  "Fusion Pixel 10px": fontUrl("/font/Fusion_Pixel_10px_Proportional_zh_hans_Regular.json")
};
var builtinFontsTextureYOffset = {
  "\u6C49\u4EEA\u529B\u91CF\u9ED1(\u7B80)": 0,
  "\u9510\u5B57\u592A\u7A7A\u5386\u9669\u50CF\u7D20\u7B80": 0,
  "Fusion Pixel 8px": 0,
  "Fusion Pixel 10px": 0
};
var fontNameTranslationKeys = {
  "\u6C49\u4EEA\u529B\u91CF\u9ED1(\u7B80)": "fontNames.hanyiLiLiangHei",
  "\u9510\u5B57\u592A\u7A7A\u5386\u9669\u50CF\u7D20\u7B80": "fontNames.reejiTaikoMagic",
  "Minecraft Ten": "fontNames.minecraftTen",
  "Fusion Pixel 8px": "fontNames.fusionPixel8",
  "Fusion Pixel 10px": "fontNames.fusionPixel10",
  "\u5F97\u610F\u9ED1": "fontNames.smileySans",
  "Unifont ASCII": "fontNames.unifontAscii",
  "\u55B5\u5757\u4F53": "fontNames.nyanBlock",
  "Fusion Pixel 12px": "fontNames.fusionPixel12",
  "\u601D\u6E90\u9ED1\u4F53 SC": "fontNames.sourceHanSans",
  "\u7AD9\u9177\u5FEB\u4E50\u4F53": "fontNames.zcoolKuaile",
  "\u601D\u6E90\u5B8B\u4F53": "fontNames.sourceHanSerif",
  "\u732B\u5543\u4EC0\u9526\u9ED1": "fontNames.maokenAssorted",
  "\u6E38\u8DA3\u4F53": "fontNames.childFunSans",
  "\u5FEB\u53BB\u5199\u4F5C\u4E1A CJK": "fontNames.cefCjk",
  "\u971E\u9E5C\u6587\u6977 TC": "fontNames.lxgwWenKai",
  "Monocraft": "fontNames.monocraft",
  "Jigmo": "fontNames.jigmo",
  "Minecraft\uFF08\u539F\u7248\u5B57\u4F53\uFF09": "fontNames.minecraft",
  "\u5B57\u9B42\u7126\u7EFF\u732B\u4F53": "fontNames.zihunJiaolv",
  "Dela Gothic One": "fontNames.delaGothic",
  "Unbounded Sans": "fontNames.unboundedSans",
  "\u9992\u5934\u9ED1\u4F53": "fontNames.mantouSans",
  "\u6296\u97F3\u7F8E\u597D\u4F53": "fontNames.douyinSans"
};
var getFontDisplayName = (fontName, gLang) => {
  const key = fontNameTranslationKeys[fontName];
  return key ? gLang(key) : fontName;
};
var builtinFontsLicence = {
  "Minecraft\uFF08\u539F\u7248\u5B57\u4F53\uFF09": {
    tagColor: "success",
    tag: "fontLicence.sil",
    tagTooltip: "fontLicence.remoteMinecraftTooltip"
  },
  "\u601D\u6E90\u9ED1\u4F53 SC": {
    tagColor: "success",
    tag: "fontLicence.sil",
    tagTooltip: "fontLicence.sourceHanTooltip"
  },
  "Fusion Pixel 12px": {
    tagColor: "success",
    tag: "fontLicence.sil",
    tagTooltip: "fontLicence.fusionPixelTooltip"
  },
  "\u55B5\u5757\u4F53": {
    tagColor: "success",
    tag: "fontLicence.sil",
    tagTooltip: "fontLicence.nyanTooltip"
  },
  "\u6C49\u4EEA\u529B\u91CF\u9ED1(\u7B80)": {
    tagColor: "orange",
    tag: "fontLicence.netease",
    tagTooltip: "fontLicence.hanyiTooltip"
  },
  "\u9510\u5B57\u592A\u7A7A\u5386\u9669\u50CF\u7D20\u7B80": {
    tagColor: "orange",
    tag: "fontLicence.netease",
    tagTooltip: "fontLicence.ruiziTooltip"
  },
  "Minecraft Ten": {
    tagColor: "success",
    tag: "fontLicence.sil",
    tagTooltip: "fontLicence.minecraftTenTooltip"
  },
  "Fusion Pixel 8px": {
    tagColor: "success",
    tag: "fontLicence.sil",
    tagTooltip: "fontLicence.fusionPixelTooltip"
  },
  "Fusion Pixel 10px": {
    tagColor: "success",
    tag: "fontLicence.sil",
    tagTooltip: "fontLicence.fusionPixelTooltip"
  },
  "\u5F97\u610F\u9ED1": {
    tagColor: "success",
    tag: "fontLicence.sil",
    tagTooltip: "fontLicence.smileyTooltip"
  },
  "Unifont ASCII": {
    tagColor: "success",
    tag: "fontLicence.sil",
    tagTooltip: "fontLicence.unifontTooltip"
  },
  "\u601D\u6E90\u5B8B\u4F53": {
    tagColor: "success",
    tag: "fontLicence.sil",
    tagTooltip: "fontLicence.notoSerifTooltip"
  },
  "\u7AD9\u9177\u5FEB\u4E50\u4F53": {
    tagColor: "success",
    tag: "fontLicence.sil",
    tagTooltip: "fontLicence.zcoolTooltip"
  },
  "\u6E38\u8DA3\u4F53": {
    tagColor: "success",
    tag: "fontLicence.sil",
    tagTooltip: "fontLicence.qingkeTooltip"
  },
  "\u5FEB\u53BB\u5199\u4F5C\u4E1A CJK": {
    tagColor: "success",
    tag: "fontLicence.sil",
    tagTooltip: "fontLicence.cefTooltip"
  },
  "\u732B\u5543\u4EC0\u9526\u9ED1": {
    tagColor: "success",
    tag: "fontLicence.sil",
    tagTooltip: "fontLicence.maokenTooltip"
  },
  "\u971E\u9E5C\u6587\u6977 TC": {
    tagColor: "success",
    tag: "fontLicence.sil",
    tagTooltip: "fontLicence.wenkaiTooltip"
  },
  "Monocraft": {
    tagColor: "success",
    tag: "fontLicence.sil",
    tagTooltip: "fontLicence.monocraftTooltip"
  },
  "Jigmo": {
    tagColor: "success",
    tag: "fontLicence.sil",
    tagTooltip: "fontLicence.jigmoTooltip"
  },
  "YurukaStd": {
    tagColor: "orange",
    tag: "fontLicence.netease",
    tagTooltip: "fontLicence.yurukaTooltip"
  },
  "\u5B57\u9B42\u7126\u7EFF\u732B\u4F53": {
    tagColor: "success",
    tag: "fontLicence.sil",
    tagTooltip: "fontLicence.zihunTooltip"
  },
  "Dela Gothic One": {
    tagColor: "success",
    tag: "fontLicence.sil",
    tagTooltip: "fontLicence.delagothicTooltip"
  },
  "Unbounded Sans": {
    tagColor: "success",
    tag: "fontLicence.sil",
    tagTooltip: "fontLicence.unboundedTooltip"
  },
  "\u9992\u5934\u9ED1\u4F53": {
    tagColor: "success",
    tag: "fontLicence.sil",
    tagTooltip: "fontLicence.mantouTooltip"
  },
  "\u6296\u97F3\u7F8E\u597D\u4F53": {
    tagColor: "success",
    tag: "fontLicence.sil",
    tagTooltip: "fontLicence.douyinTooltip"
  }
};
export {
  builtinFontsLicence,
  builtinFontsMap,
  builtinFontsTextureYOffset,
  fontNameTranslationKeys,
  getFontDisplayName
};
