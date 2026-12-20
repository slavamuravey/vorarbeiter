import js from "@eslint/js";
import prettierConfig from "eslint-config-prettier";
import prettierPlugin from "eslint-plugin-prettier";
import importSort from "eslint-plugin-simple-import-sort";
import globals from "globals";
import tseslint from "typescript-eslint";

export default tseslint.config(
  {
    ignores: ["dist", "es", "coverage", ".idea"]
  },
  js.configs.recommended,
  ...tseslint.configs.recommended,
  {
    languageOptions: {
      globals: {
        ...globals.browser,
        ...globals.node
      }
    }
  },
  prettierConfig,
  {
    plugins: {
      prettier: prettierPlugin,
      "simple-import-sort": importSort
    },
    rules: {
      "prettier/prettier": [
        "error",
        {
          trailingComma: "none",
          printWidth: 120,
          arrowParens: "avoid",
          endOfLine: "auto"
        }
      ],
      "simple-import-sort/imports": "error",
      curly: ["error", "all"],
      "no-param-reassign": ["error", { props: true }]
    }
  }
);
