import { fileURLToPath } from "node:url";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vitest/config";

const root = fileURLToPath(new URL(".", import.meta.url));

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: { "@": root },
  },
  test: {
    environment: "jsdom",
    setupFiles: ["./setupTests.ts"],
    coverage: {
      provider: "v8",
      include: [
        "lib/permissions.ts",
        "lib/post-validate.ts",
        "lib/format.ts",
        "components/PostForm.tsx",
      ],
      reporter: ["text", "html", "json-summary"],
      thresholds: {
        perFile: true,
        lines: 70,
      },
    },
  },
});
