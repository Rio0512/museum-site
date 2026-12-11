import js from "@eslint/js";
import globals from "globals";

export default [
  { ignores: ["node_modules/", "screenshot-maquette/"] },
  js.configs.recommended,
  {
    files: ["js/**/*.js"],
    languageOptions: {
      ecmaVersion: "latest",
      sourceType: "script",
      globals: { ...globals.browser },
    },
  },
];
