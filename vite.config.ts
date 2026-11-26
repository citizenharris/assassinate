import { defineConfig } from "vitest/config";
import pkg from "./package.json";

export default defineConfig({
  base: "./",
  define: {
    __APP_VERSION__: JSON.stringify(pkg.version),
  },
  build: {
    outDir: "dist",
  },
  test: {
    environment: "node",
    globals: false,
    include: ["tests/*.test.ts"],
  },
});
