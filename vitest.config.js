import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    include: ["tests/**/*.test.js"],
    environment: "node",
    // describe/it/expect are globals. Importing them from "vitest" breaks on Windows when a
    // shell reports the drive letter in lower case (Git Bash: /e/...): two copies get loaded.
    globals: true,
  },
});
