// 技能说明文档按语言加载为 Markdown 字符串对象，使用 baseURI 支持子路径部署。
import { staticUrl } from './static-url.js';

const SKILL_URLS = {
    zh_hans: staticUrl('static/md/zh-CN.md'),
    en_us: staticUrl('static/md/SKILL.md'),
    ja: staticUrl('static/md/ja-JP.md'),
};

export async function loadSkillDocs() {
    const entries = await Promise.all(
        Object.entries(SKILL_URLS).map(async ([lang, url]) => {
            try {
                const response = await fetch(url);
                return [lang, response.ok ? await response.text() : ''];
            } catch {
                return [lang, ''];
            }
        })
    );
    return Object.fromEntries(entries);
}
