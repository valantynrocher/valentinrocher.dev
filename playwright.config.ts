import { defineConfig } from "@playwright/test";

const baseURL = "http://127.0.0.1:3210";
export default defineConfig({
  testDir: "tests/browser",
  use: { baseURL, trace: "retain-on-failure" },
  projects: [
    { name: "desktop", use: { viewport: { width: 1440, height: 960 } } },
    {
      name: "mobile",
      use: {
        viewport: { width: 390, height: 844 },
        reducedMotion: "reduce",
        isMobile: true,
        hasTouch: true,
      },
    },
  ],
  webServer: { command: "pnpm start --hostname 127.0.0.1 --port 3210", url: `${baseURL}/fr` },
});
