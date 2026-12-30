import { existsSync } from "node:fs";
import { defineConfig, devices } from "@playwright/test";

const systemChromium = "/usr/bin/chromium-browser";
const hasSystemChromium = existsSync(systemChromium);

export default defineConfig({
  testDir: "./tests/e2e",
  fullyParallel: true,
  retries: 0,
  reporter: "list",
  expect: {
    timeout: 10_000,
  },
  use: {
    baseURL: "http://localhost:3000",
    trace: "retain-on-failure",
    screenshot: "only-on-failure",
    launchOptions: {
      executablePath: hasSystemChromium ? systemChromium : undefined,
      args: hasSystemChromium ? ["--no-sandbox", "--disable-dev-shm-usage"] : [],
    },
  },
  webServer: {
    command: "NODE_ENV=production pnpm build && NODE_ENV=production pnpm start --hostname 0.0.0.0",
    url: "http://localhost:3000",
    reuseExistingServer: process.env.PW_REUSE_SERVER === "true",
    timeout: 300_000,
    stdout: "pipe",
    stderr: "pipe",
  },
  projects: [
    {
      name: "chromium",
      use: { ...devices["Desktop Chrome"] },
    },
  ],
});
