import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    // Lets a test load a second copy of Hono (vi.resetModules() doesn't reload the dependencies that aren't inlined)
    server: { deps: { inline: ["hono"] } },
  },
});
