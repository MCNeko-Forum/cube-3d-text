import fs from 'node:fs';
import path from 'node:path';

const root = path.resolve(import.meta.dirname, '..');
const target = path.join(root, 'deploy', 'tools', '3dtext');
const PREFIX = '/tools/3dtext';

const textFiles = new Set(['.html', '.js', '.mjs', '.css', '.json', '.svg', '.txt']);

// 把写死的站点根绝对路径改为子目录前缀；外链 https:// 不受影响。
function rewrite(text) {
  // clarity.js 是站点根共享脚本，保持 /static/js/clarity.js 原样。
  const clarityMarker = '\0CLARITY_JS\0';
  return text
    .replaceAll('/static/js/clarity.js', clarityMarker)
    .replace(/(["'`(])\/md\//g, `$1${PREFIX}/static/md/`)
    .replace(/(["'(])\.\/static\//g, `$1${PREFIX}/static/`)
    .replace(
      /(["'`(])\/(static|font|materials|overlay-preview|icon)(?=[/"'`)\s,;]|$)/g,
      (all, lead, name) => `${lead}${PREFIX}/${name}`,
    )
    // 兼容历史链接：把 noscript 里的工具链接固定为站点级路径
    .replace(/href="\.\.\/(\s+data-i18n="moreTools")/, 'href="/tools/"$1')
    .replaceAll(clarityMarker, '/static/js/clarity.js');
}
function copy(from, to) {
  const stat = fs.statSync(from);
  if (stat.isDirectory()) {
    fs.mkdirSync(to, { recursive: true });
    for (const name of fs.readdirSync(from)) copy(path.join(from, name), path.join(to, name));
    return;
  }
  fs.mkdirSync(path.dirname(to), { recursive: true });
  const ext = path.extname(from).toLowerCase();
  const isFontJson = from.includes(`${path.sep}font${path.sep}`) && ext === '.json';
  if (textFiles.has(ext) && !isFontJson) {
    fs.writeFileSync(to, rewrite(fs.readFileSync(from, 'utf8')));
  } else {
    fs.copyFileSync(from, to);
  }
}

fs.rmSync(target, { recursive: true, force: true });

copy(path.join(root, 'index.html'), path.join(target, 'index.html'));
// 与仓库根目录部署保持一致：静态素材放在 public/ 下，页面按 baseURI 相对解析。
copy(path.join(root, 'public'), path.join(target, 'public'));
copy(path.join(root, 'static', 'js'), path.join(target, 'static', 'js'));
copy(path.join(root, 'static', 'css'), path.join(target, 'static', 'css'));
copy(path.join(root, 'static', 'md'), path.join(target, 'static', 'md'));

const data = path.join(root, 'static', 'data');
if (fs.existsSync(data)) copy(data, path.join(target, 'static', 'data'));

const assets = path.join(root, 'static', 'assets');
if (fs.existsSync(assets)) copy(assets, path.join(target, 'static', 'assets'));

copy(path.join(root, '.static-assets', 'font'), path.join(target, 'font'));

let count = 0;
let bytes = 0;
const walk = (dir) => {
  for (const name of fs.readdirSync(dir)) {
    const full = path.join(dir, name);
    const stat = fs.statSync(full);
    if (stat.isDirectory()) walk(full);
    else { count += 1; bytes += stat.size; }
  }
};
walk(target);
console.log(`deployed ${count} files, ${(bytes / 1048576).toFixed(1)} MiB -> ${target}`);
