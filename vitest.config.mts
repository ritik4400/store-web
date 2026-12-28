import { fileURLToPath } from "node:url";
import { defineConfig } from "vitest/config";

export default defineConfig({
  resolve: { alias: { "@": fileURLToPath(new URL("./src", import.meta.url)) } },
  // Browser tests live in tests/e2e and run with Playwright, not here.
  test: { include: ["src/**/*.test.ts"] },
});