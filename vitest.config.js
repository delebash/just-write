// SPDX-License-Identifier: MIT
// Renderer tests use the same kit dependencies as the Quasar build.
import { resolve } from "node:path";
import vue from "@vitejs/plugin-vue";
import { defineConfig } from "vitest/config";
import { rendererUnitTestConfig } from "../just-core/scripts/lib/renderer-config.js";

const root = import.meta.dirname;

export default defineConfig(rendererUnitTestConfig({
  root,
  kitUi: resolve(root, "../just-core/packages/ui"),
  vue,
  aliases: { "#phone": resolve(root, "src/phone/none.js") },
  testOptions: {
    include: ["src/**/*.test.js", "bench/harness/**/*.test.js", "scripts/**/*.test.js"],
    setupFiles: ["src/i18n/vitest.setup.js"],
  },
}));
