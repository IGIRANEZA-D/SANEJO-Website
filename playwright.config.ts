import { defineConfig, devices } from "@playwright/test";
export default defineConfig({
  testDir: "./tests", timeout: 45_000, fullyParallel: false, workers: 1,
  reporter: "list", outputDir: "test-results",
  use: { baseURL: "http://127.0.0.1:3000", ...devices["Desktop Chrome"], trace: "retain-on-failure" },
  webServer: { command: "npm.cmd run start", url: "http://127.0.0.1:3000", reuseExistingServer: !process.env.CI, timeout: 300_000 },
});
