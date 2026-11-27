import { fileURLToPath } from "node:url";
import { defineConfig } from "vitest/config";

/**
 * Unit and component tests (npm test). Components render in jsdom; files that
 * test server code opt into the node environment with a
 * `// @vitest-environment node` comment. Tests never call the Claude API or Redis.
 */
export default defineConfig({
  resolve: {
    alias: { "@": fileURLToPath(new URL("./src", import.meta.url)) },
  },
  oxc: { jsx: { runtime: "automatic" } },
  test: {
    environment: "jsdom",
    include: ["tests/**/*.test.{ts,tsx}"],
    setupFiles: ["tests/setup.ts"],
    restoreMocks: true,
    unstubEnvs: true,
    unstubGlobals: true,
  },
});
