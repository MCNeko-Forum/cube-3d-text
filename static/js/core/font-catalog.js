// 脚本渲染可用的字体清单：内置字体 + 远程字体（交互界面里用户自定义的字体不参与脚本渲染）。
// getCapabilities() 按这里的结果返回字体列表，技能文档不再写死字体名单。
import { builtinFontsMap, builtinFontsLicence } from '../scene/fonts.js';
import { remoteFontsMap } from '../scene/remote-fonts.js';

// 内置字体的字形覆盖，按 .static-assets/font 下的字体 JSON 实测。
// latin=拉丁字母，han=汉字，kana=日文假名，hangul=谚文。远程字体覆盖随上游变化，不在这里声明。
const BUILTIN_SCRIPTS = {
  'Fusion Pixel 10px': ['latin', 'han', 'kana', 'hangul'],
  'Fusion Pixel 8px': ['latin', 'han', 'kana', 'hangul'],
  '汉仪力量黑(简)': ['latin', 'han', 'kana'],
  '锐字太空历险像素简': ['latin', 'han'],
  'Minecraft Ten': ['latin'],
};

// 站点给字体标的许可证标签：开放许可证（SIL OFL）或限制商用。
function licenceOf(fontId) {
  const tag = builtinFontsLicence[fontId]?.tag;
  if (tag === 'fontLicence.sil') return 'open';
  if (tag === 'fontLicence.netease') return 'restricted';
  return 'unknown';
}

export function getFontCatalog() {
  const catalog = {};
  const add = (fontId, source) => {
    if (!fontId || fontId in catalog) return;
    const detail = { source, licence: licenceOf(fontId) };
    const scripts = BUILTIN_SCRIPTS[fontId];
    if (scripts) detail.scripts = scripts;
    catalog[fontId] = detail;
  };
  for (const fontId of Object.keys(builtinFontsMap)) add(fontId, 'builtin');
  for (const fontId of Object.keys(remoteFontsMap)) add(fontId, 'remote');
  return catalog;
}
