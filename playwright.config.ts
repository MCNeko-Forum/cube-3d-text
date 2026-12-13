import { defineConfig, devices } from "@playwright/test";

const HTTPS_PORT = 9668;
const HTTP_PORT = 9667;

export default defineConfig({
  testDir: "./tests",
  timeout: 60_000,
  workers: 2,
  use: {
    baseURL: `https://localhost:${HTTPS_PORT}`,
    acceptDownloads: true,
    ignoreHTTPSErrors: true,
  },
  projects: [
    {
      name: "chromium",
      use: {
        ...devices["Desktop Chrome"],
        launchOptions: { args: ["--enable-webgl", "--enable-unsafe-swiftshader"] },
      },
    },
    {
      name: "firefox",
      use: { ...devices["Desktop Firefox"] },
    },
    {
      name: "webkit",
      use: { ...devices["Desktop Safari"] },
    },
  ],
  webServer: {
    command: "node server.js",
    url: `http://localhost:${HTTP_PORT}/__playwright_ready`,
    timeout: 120000,
    reuseExistingServer: true,
  },
});
