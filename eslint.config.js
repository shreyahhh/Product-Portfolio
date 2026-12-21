import js from "@eslint/js";
import globals from "globals";
import prettier from "eslint-config-prettier";

export default [
  { ignores: ["dist/", "coverage/", "node_modules/", ".playwright-mcp/"] },
  js.configs.recommended,
  {
    rules: {
      eqeqeq: ["error", "always"],
      "no-var": "error",
      "prefer-const": "error",
      "no-unused-vars": ["error", { argsIgnorePattern: "^_" }],
    },
  },
  {
    // code that runs in the browser
    files: ["src/**/*.js"],
    languageOptions: { globals: globals.browser },
  },
  {
    // tooling that runs in Node
    files: ["*.js", "config/**/*.js"],
    languageOptions: { globals: globals.node },
  },
  {
    // tests run in Node, with Vitest's globals (see vitest.config.js)
    files: ["tests/**/*.js"],
    languageOptions: { globals: { ...globals.node, ...globals.vitest } },
  },
  // must come last: switches off rules that would fight Prettier
  prettier,
];
