import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTypeScript from "eslint-config-next/typescript";

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTypeScript,
  {
    files: ["**/*.ts", "**/*.tsx"],
    rules: {
      "@typescript-eslint/no-unused-vars": [
        "error",
        {
          "argsIgnorePattern": "^_",
          "varsIgnorePattern": "^_",
          "caughtErrorsIgnorePattern": "^_"
        }
      ],
      // React 19's compiler-oriented rules reveal existing technical debt.
      // Keep them visible without making the framework upgrade itself fail.
      "react-hooks/error-boundaries": "warn",
      "react-hooks/preserve-manual-memoization": "warn",
      "react-hooks/refs": "warn",
      "react-hooks/set-state-in-effect": "warn",
      "react-hooks/static-components": "warn",
    }
  },
  {
    files: ["app/emails/**/*.tsx", "app/emails/**/*.ts"],
    rules: {
      "react/no-inline-styles": "off",
    },
  },
  globalIgnores([
    "docs/**",
    "scripts/**",
    "public/sw.js",
  ]),
]);

export default eslintConfig;
