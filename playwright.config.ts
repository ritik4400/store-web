import { defineConfig, devices } from "@playwright/test";

const APP = "http://localhost:3100";
const API = "http://localhost:5055";

export default defineConfig({
  testDir: "tests/e2e",
  // The stub API keeps data in memory, so tests run one at a time.
  workers: 1,
  use: { baseURL: APP, trace: "retain-on-failure" },
  projects: [{ name: "chromium", use: { ...devices["Desktop Chrome"] } }],
  webServer: [
    { command: "node tests/e2e/stub-api.mjs", url: `${API}/api/categories`, reuseExistingServer: false },
    {
      command: "npm run build && npm start -- -p 3100",
      url: APP,
      // Overrides .env.local, so tests never touch your real API.
      env: { API_URL: API, SITE_URL: APP },
      reuseExistingServer: false,
      timeout: 180_000,
    },
  ],
});