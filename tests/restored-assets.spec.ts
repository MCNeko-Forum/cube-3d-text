import { test, expect } from "@playwright/test";

type CubeWindow = Window & {
  mdui?: { snackbar?: (...args: unknown[]) => unknown };
  cubeApp: {
    message: { success: (text: string) => void };
    getLanguage: () => string;
    setLanguage: (code: string) => void;
  };
};

test("restored assets: icons, snackbar, i18n, materials", async ({ page }) => {
  const errors: string[] = [];
  page.on("pageerror", e => errors.push(String(e.message)));
  page.on("console", m => { if (m.type() === "error") errors.push(m.text()); });

  await page.goto("/?lang=zh_hans", { waitUntil: "load" });
  await expect(page.locator(".native-text-settings .settings-stack")).toBeVisible();

  // 1. mdui.global.js 已加载，图标字体 link 存在
  const assets = await page.evaluate(() => ({
    mdui: typeof (window as CubeWindow).mdui?.snackbar === "function",
    iconLink: Boolean(document.querySelector("link[data-icon-font]")),
    iconFontLoaded: document.fonts ? document.fonts.check('24px "Material Symbols Outlined"') : null,
    iconNodes: document.querySelectorAll(".material-symbols-outlined").length,
  }));
  console.log("assets", assets);
  // icon-font.js 在字体加载失败时会移除原始 link 并重试，所以不能要求 link 一直在 DOM。
  // 真正要保证的是：图标字体可用、页面上有图标节点。
  expect(assets.mdui).toBeTruthy();
  expect(assets.iconFontLoaded).toBeTruthy();
  expect(assets.iconNodes).toBeGreaterThan(0);

  // 2. 原生消息条
  const snackbar = await page.evaluate(() => {
    (window as CubeWindow).cubeApp.message.success("测试消息条");
    return Boolean(document.querySelector("mdui-snackbar"));
  });
  console.log("snackbar", snackbar);
  expect(snackbar).toBeTruthy();

  // 3. 多语言：React 切换后原生 i18n 跟随
  const before = await page.evaluate(() => (window as CubeWindow).cubeApp.getLanguage());
  await page.evaluate(() => (window as CubeWindow).cubeApp.setLanguage("en_us"));
  await page.waitForTimeout(200);
  const after = await page.evaluate(() => ({
    native: (window as CubeWindow).cubeApp.getLanguage(),
    htmlLang: document.documentElement.lang,
    dataFontLang: document.documentElement.dataset.fontLang,
    url: location.search,
  }));
  console.log("i18n", { before, after });
  expect(after.native).toBe("en_us");
  expect(after.htmlLang).toBe("en-US");

  // 4. 材质索引可加载
  const materials = await page.evaluate(async () => {
    const res = await fetch("/materials/index.json");
    return { ok: res.ok, status: res.status };
  });
  console.log("materials", materials);
  expect(materials.ok).toBeTruthy();

  console.log("errors", errors);
  // 第三方字体 CDN 的 Cookie/SameSite 提示属于外部噪声，不代表本站脚本出错。
  expect(errors.filter(e => !/favicon|net::ERR|Could not resolve hostname|cookie/i.test(e))).toEqual([]);
});

test("unsupported character snackbar appears", async ({ page }) => {
  await page.goto("/?lang=zh_hans", { waitUntil: "load" });
  await page.locator(".native-canvas canvas").waitFor({ state: "attached", timeout: 15000 });
  await expect(page.locator(".canvas-rendering")).toHaveCount(0, { timeout: 15000 });
  const content = page.locator(".content-field input").first();
  await content.fill("😀");
  await content.blur();
  await expect(page.locator("mdui-snackbar").filter({ hasText: /不支持字符|方块占位/ })).toBeVisible({ timeout: 5000 });
});
