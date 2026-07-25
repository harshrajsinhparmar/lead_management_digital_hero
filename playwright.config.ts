import { defineConfig, devices } from "@playwright/test";
import { E2E_BASE_URL, getE2eEnv } from "./e2e/env";

const baseURL = E2E_BASE_URL;

export default defineConfig({
  testDir: "./e2e",
  globalSetup: "./e2e/global-setup.ts",
  fullyParallel: false,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: 1,
  timeout: 60_000,
  reporter: [["list"], ["html", { open: "never" }]],
  use: {
    baseURL,
    trace: "on-first-retry",
  },
  projects: [
    {
      name: "chromium",
      use: { ...devices["Desktop Chrome"] },
    },
  ],
  webServer: {
    command: `npm run dev -- -p ${process.env.PLAYWRIGHT_PORT ?? "3099"}`,
    url: baseURL,
    reuseExistingServer: false,
    timeout: 120_000,
    env: getE2eEnv(),
  },
});
