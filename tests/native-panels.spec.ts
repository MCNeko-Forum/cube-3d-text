import { expect, test } from "@playwright/test";

type CubeScene = {
  camera?: { type?: string; fov?: number };
  getDebugState?: () => Record<string, unknown>;
};

test.describe("native panels", () => {
  test.beforeEach(async ({ page }) => {
    await page.addInitScript(() => localStorage.setItem("language", "zh_hans"));
    await page.goto("/");
    await expect(page.locator(".native-text-settings .settings-stack")).toBeVisible();
    // 场景是异步挂载的，面板先出现不代表 cubeScene 已就绪。
    await expect(page.locator(".native-canvas canvas")).toHaveCount(1);
    await expect.poll(() => page.evaluate(() => Boolean(window.cubeScene))).toBe(true);
  });

  const setInput = async (page: import("@playwright/test").Page, selector: string, nth: number, value: string) => {
    // MDUI 把真实 input 渲染在 shadow DOM 中，Playwright locator 会自动穿透 open shadow root。
    const input = page.locator(selector).nth(nth);
    await input.fill(value);
  };

  test("text field input updates the selected text through native wrapper", async ({ page }) => {
    const selector = ".native-text-settings mdui-text-field input";
    const original = await page.locator(selector).first().inputValue();
    await setInput(page, selector, 0, "原生面板 E2E");
    await expect(page.locator(selector).first()).toHaveValue("原生面板 E2E");
    expect(original).not.toBe("原生面板 E2E");

    // 数值字段也是 mdui-text-field，真实 input 在 shadow DOM 里。
    const numberSelector = ".native-text-settings .numeric-row mdui-text-field input";
    await setInput(page, numberSelector, 1, "30");
    await expect(page.locator(numberSelector).nth(1)).toHaveValue("30");
  });

  test("position and collapse sections remain interactive", async ({ page }) => {
    const selector = ".native-text-settings .position-row input";
    await setInput(page, selector, 0, "12.3");
    await expect(page.locator(selector).first()).toHaveValue("12.3");

    // 纹理折叠区默认展开，测试点击可见的 overlay 折叠按钮。
    const headers = page.locator(".native-text-settings .section-collapse-header:visible");
    const before = await headers.first().getAttribute("aria-expanded");
    await headers.first().click();
    await expect(headers.first()).not.toHaveAttribute("aria-expanded", before ?? "");
  });

  test("landscape preview has no scrollbars and canvas fits container", async ({ page }) => {
    await page.setViewportSize({ width: 900, height: 500 });
    await page.locator(".native-canvas canvas").waitFor({ state: "attached" });
    await page.waitForTimeout(500);
    const metrics = await page.evaluate(() => {
      const wrap = document.querySelector(".canvas-wrap")!;
      const canvas = wrap.querySelector("canvas")!;
      const wr = wrap.getBoundingClientRect();
      const cr = canvas.getBoundingClientRect();
      return {
        scrollW: wrap.scrollWidth, clientW: wrap.clientWidth,
        scrollH: wrap.scrollHeight, clientH: wrap.clientHeight,
        overflow: getComputedStyle(wrap).overflow,
        wrapW: wr.width, wrapH: wr.height, canvasW: cr.width, canvasH: cr.height,
      };
    });
    expect(metrics.overflow).toBe("hidden");
    expect(metrics.scrollW).toBeLessThanOrEqual(metrics.clientW + 1);
    expect(metrics.scrollH).toBeLessThanOrEqual(metrics.clientH + 1);
    expect(Math.abs(metrics.canvasW - metrics.wrapW)).toBeLessThan(2);
    expect(Math.abs(metrics.canvasH - metrics.wrapH)).toBeLessThan(2);
  });

  test("texture preset and overlay selection state stays in sync", async ({ page }) => {
    await page.locator(".preset-grid .preset-item").first().waitFor();
    const checkIndex = () => page.evaluate(() => [...document.querySelectorAll(".preset-item")]
      .findIndex(el => el.querySelector(".preset-check")));
    await page.locator(".preset-grid .preset-item").nth(0).click();
    await expect.poll(checkIndex).toBe(0);
    await page.locator(".preset-grid .preset-item").nth(2).click();
    await expect.poll(checkIndex).toBe(2);

    const headers = page.locator(".native-text-settings .section-collapse-header:visible");
    for (let i = 0; i < await headers.count(); i++) {
      if (await headers.nth(i).getAttribute("aria-expanded") === "false") await headers.nth(i).click();
      await page.waitForTimeout(100);
    }
    // 展开折叠（含叠加效果）不能把材质预设打回"加载中"状态。
    await expect(page.locator(".preset-grid .preset-item")).toHaveCount(19);
    expect(await page.getByText(/加载材质中|Loading materials/).count()).toBe(0);
    const overlayButtons = page.locator(".overlay-grid mdui-button");
    await page.locator(".native-canvas canvas").waitFor({ state: "attached" });
    const snapshot = () => page.evaluate(() => {
      const canvas = document.querySelector(".native-canvas canvas") as HTMLCanvasElement;
      return canvas?.toDataURL?.("image/png") || "";
    });
    // 叠加效果必须真正改变 3D 预览。以点击前的画面为基线轮询，
    // 慢浏览器渲染完成前不会误判，也不依赖内部渲染版本号。
    const clickAndWaitPaint = async (button: import("@playwright/test").Locator) => {
      const before = await snapshot();
      await button.click();
      await expect.poll(snapshot, { timeout: 15000 }).not.toBe(before);
      return snapshot();
    };
    const afterTopHighlight = await clickAndWaitPaint(overlayButtons.nth(1));
    await expect(overlayButtons.nth(1)).toHaveAttribute("variant", "filled");
    const afterBottomHighlight = await clickAndWaitPaint(overlayButtons.nth(2));
    await expect(overlayButtons.nth(2)).toHaveAttribute("variant", "filled");
    await expect(overlayButtons.nth(1)).toHaveAttribute("variant", "outlined");
    expect(afterTopHighlight).not.toBe(afterBottomHighlight);
  });

  test("camera dialog FOV 0 switches to orthographic camera", async ({ page }) => {
    await page.evaluate(() => {
      const btn = [...document.querySelectorAll("mdui-button")].find((b) =>
        /场景|camera/i.test(b.getAttribute("aria-label") || b.title || "")
      ) as HTMLElement | undefined;
      if (!btn) throw new Error("camera settings button not found");
      btn.click();
    });
    await expect(page.locator(".native-camera-settings mdui-slider")).toBeVisible();

    // 排除隐藏的 file input，精确定位 FOV 数值框内的 input。
    await setInput(page, ".native-camera-settings .numeric-input input", 0, "0");
    await expect(page.locator(".native-camera-settings")).toContainText(/正交|orthographic/i);

    const debug = await page.evaluate(() => {
      const scene = (window as Window & { cubeScene?: CubeScene }).cubeScene;
      return scene?.camera?.type ?? scene?.getDebugState?.()?.cameraType;
    });
    expect(debug === undefined || /orthographic/i.test(String(debug))).toBeTruthy();
  });

  test("native scene runtime is mounted with canvas", async ({ page }) => {
    await expect(page.locator(".canvas-wrap canvas")).toHaveCount(1);
    const api = await page.evaluate(() => Object.keys(window.cubePanelApi || {}));
    expect(api).toEqual(expect.arrayContaining([
      "mountOverlayPanel",
      "mountColorPicker",
      "mountFontSelector",
      "mountPositionControl",
      "mountCameraSettingsPanel",
      "mountMaterialPanel",
      "mountMaterialPresets",
      "mountTextSettingsPanel",
    ]));
  });

  test("default subtitle is positioned below the main title", async ({ page }) => {
    const positions = await page.evaluate(async () => {
      type Scene = {
        textGroup: { children: { position: { x: number; y: number; z: number } }[] };
        waitForReady: (opts?: Record<string, unknown>) => Promise<boolean>;
      };
      const scene = (window as Window & { cubeScene?: Scene }).cubeScene;
      if (!scene) throw new Error("cubeScene not found");
      await scene.waitForReady();
      return scene.textGroup.children.map(child => child.position.y);
    });
    expect(positions.length).toBe(2);
    expect(positions[0]).toBe(8);
    expect(positions[1]).toBe(-4);
  });

  test("rendering overlay shows on font switch and clears when done", async ({ page }) => {
    await expect(page.locator(".canvas-rendering")).toHaveCount(0, { timeout: 15000 });
    const select = page.locator(".font-selector mdui-select").first();
    const before = await select.evaluate(el => (el as HTMLElement & { value: string }).value);
    const target = await select.evaluate((el, beforeVal: string) => {
      const selectEl = el as HTMLElement & { value: string };
      const items = [...selectEl.querySelectorAll('mdui-menu-item')];
      const other = items.find(i => i.getAttribute('value') !== beforeVal && i.getAttribute('value') !== 'global');
      const val = other?.getAttribute('value');
      if (val) { selectEl.value = val; selectEl.dispatchEvent(new Event('change', { bubbles: true })); }
      return val;
    }, before);
    expect(target).toBeTruthy();
    await expect(page.locator(".canvas-rendering")).toBeVisible({ timeout: 3000 });
    await expect(page.locator(".canvas-rendering")).toHaveCount(0, { timeout: 15000 });
  });
});
