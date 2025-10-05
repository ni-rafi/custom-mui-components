import path from "node:path";

import react from "@vitejs/plugin-react";
import svgr from "vite-plugin-svgr";
import { defineConfig } from "vitest/config";

export default defineConfig(({ mode }) => {
  const isProduction = mode === "production";

  return {
    plugins: [react(), svgr()],
    resolve: {
      alias: {
        "@": path.resolve(__dirname, "./src"),
      },
    },
    server: {
      port: 3000,
      host: true,
      strictPort: true,
    },
    preview: {
      port: 3000,
      strictPort: true,
    },
    build: {
      outDir: "build",
      sourcemap: !isProduction,
    },
    test: {
      globals: true,
      environment: "jsdom",
      setupFiles: "./src/test/setup.ts",
      testTimeout: 10000,
      coverage: {
        provider: "v8",
        reporter: ["text", "json", "html"],
        all: true,
        include: ["src/**/*.{ts,tsx}"],
        exclude: [
          "**/*.d.ts",
          "**/*.test.{ts,tsx}",
          "**/test-utils/**",
          "**/__mocks__/**",
          "**/features/gallery/**",
        ],
      },
    },
  };
});
