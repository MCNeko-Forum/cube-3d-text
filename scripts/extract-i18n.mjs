import { mkdir, readFile, unlink, writeFile } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const source = resolve(root, 'src', 'language.tsx');
const destination = resolve(root, 'static', 'js', 'i18n');

const text = await readFile(source, 'utf8');
const startMarker = 'export const languageConfig: Readonly<LanguageConfig> = {';
const start = text.indexOf(startMarker);
if (start < 0) throw new Error('languageConfig start marker not found');

const bodyStart = start + 'export const languageConfig: Readonly<LanguageConfig> = '.length;
const end = text.indexOf('\n};', bodyStart);
if (end < 0) throw new Error('languageConfig end marker not found');

const objectSource = text.slice(bodyStart, end + 3);
const languageConfig = Function(`return ${objectSource}`)();

const readTable = (name, source) => {
  const match = source.match(new RegExp(`const ${name} = "([^"]*)"`));
  if (!match) throw new Error(`${name} not found in ${source}`);
  return match[1];
};
const T2S_SOURCE = readTable('T2S_SOURCE', text);
const T2S_TARGET = readTable('T2S_TARGET', text);
if (T2S_SOURCE.length !== T2S_TARGET.length) throw new Error('T2S table length mismatch');
const extraMatch = text.match(/const T2S_MAP: Record<string, string> = (\{[^}]*\})/);
if (!extraMatch) throw new Error('T2S_MAP not found');
const T2S_EXTRA = JSON.parse(extraMatch[1]);

const TRADITIONAL_TO_SIMPLIFIED = { ...T2S_EXTRA };
for (let i = 0; i < T2S_SOURCE.length; i++) TRADITIONAL_TO_SIMPLIFIED[T2S_SOURCE[i]] = T2S_TARGET[i];
const toSimplified = value => [...String(value ?? '')].map(ch => TRADITIONAL_TO_SIMPLIFIED[ch] || ch).join('');

const codes = ['zh_hans', 'zh_meme', 'zh_hant', 'yue', 'lzh', 'ja', 'ko', 'en_us', 'ru', 'id', 'de'];
const allKeys = new Set();
const dictionaries = new Map();

function flatten(value, prefix = '', result = {}) {
  for (const [key, child] of Object.entries(value)) {
    const path = prefix ? `${prefix}.${key}` : key;
    if (child && typeof child === 'object' && !Array.isArray(child)) flatten(child, path, result);
    else result[path] = child;
  }
  return result;
}

for (const code of codes) {
  if (!languageConfig[code]) throw new Error(`Missing language dictionary: ${code}`);
  const dictionary = flatten(languageConfig[code]);
  for (const key of Object.keys(dictionary)) allKeys.add(key);
  dictionaries.set(code, dictionary);
}

const base = dictionaries.get('zh_hans');
for (const dictionary of dictionaries.values()) {
  for (const key of allKeys) if (!(key in dictionary)) dictionary[key] = base[key];
}

const lzhHans = {};
for (const [key, value] of Object.entries(dictionaries.get('lzh'))) {
  lzhHans[key] = typeof value === 'string' ? toSimplified(value) : value;
}
dictionaries.set('lzh_hans', lzhHans);

await mkdir(destination, { recursive: true });
for (const [code, dictionary] of dictionaries) {
  const ordered = Object.fromEntries([...allKeys].sort().map(key => [key, dictionary[key]]));
  await writeFile(resolve(destination, `${code}.json`), `${JSON.stringify(ordered, null, 2)}\n`);
}
await unlink(resolve(destination, 'dictionaries.js')).catch(() => {});
console.log(`Generated ${dictionaries.size} JSON dictionaries (${allKeys.size} keys)`);
