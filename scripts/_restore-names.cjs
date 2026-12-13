// Restore swept game names in cube-3d-text src/language.tsx (reverse of Minecraft sweep), keep yue as English.
const fs = require('fs');
const path = 'src/language.tsx';
const src = fs.readFileSync(path, 'utf8');

// language block ranges (1-based line numbers from grep): name -> [start, end]
const blocks = {
  zh_hans: [17, 240], zh_hant: [241, 464], zh_meme: [465, 688], yue: [689, 912],
  lzh: [913, 1136], ko: [1361, 1584], ru: [1585, 1809],
  id: [1809, 2032], en_us: [2033, 2256], de: [2257, 2480], ja: [2481, 2704]
};
const names = {
  zh_hans: '我的世界', zh_hant: '當個創世神', zh_meme: '我的世界', lzh: '礦藝',
  ja: 'マインクラフト', ko: '마인크래프트'
  // yue, ru, id, en_us, de keep Minecraft
};

const lines = src.split('\n');

// Patterns: replace "Minecraft" -> name ONLY in swept-value contexts per block.
// Swept contexts (from diff evidence): value strings of title/description/keywords/defaultText1/minecraft keys
// and hanyiTooltip/ruiziTooltip 《...》游戏 references. Legit stays: "Minecraft Ten", minecraftTen*, remoteMinecraft*, fontstruct URLs, "Minecraft3D" (title), "Minecraft风格/風格".
// Simplify: within block, for keys title, description, keywords, defaultText1, minecraft, hanyiTooltip, ruiziTooltip:
//   replace all "Minecraft" tokens that are NOT part of "Minecraft Ten" with lang name; for keywords key only replace tokens equal to "Minecraft" surrounded by commas/start.
// BUT zh_hans title currently "Minecraft3D标题生成器" -> "我的世界3D标题生成器" ✓ via generic replace.
// ja block HEAD used マインクラフト ✓.
// zh_meme: HEAD? meme used 我的世界 per task note.

const keyRe = /^(\s*)("?(title|description|keywords|defaultText1|minecraft|hanyiTooltip|ruiziTooltip)"?\s*:)/;

let changed = 0;
for (const [lang, [s, e]] of Object.entries(blocks)) {
  const name = names[lang];
  if (!name) continue;
  for (let i = s - 1; i < e; i++) {
    let line = lines[i];
    const m = line.match(keyRe);
    if (!m) continue;
    let nl = line.replace(/Minecraft(?! Ten)/g, name);
    if (nl !== line) { lines[i] = nl; changed++; }
  }
}
fs.writeFileSync(path, lines.join('\n'));
console.log('lines changed:', changed);
