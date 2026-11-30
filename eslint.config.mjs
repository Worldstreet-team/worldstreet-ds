import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const rawColor = "/#[0-9a-fA-F]{3,8}\\b|rgba?\\(|hsla?\\(|-(neutral|gray)-[0-9]/";
const colorMessage =
  "Use a WorldStreet color token (bg-canvas, text-fg-muted, bg-brand-solid, bg-gold-500 ...) instead of a raw color. See tokens/color.tokens.json.";
const rawType = "/(text|leading|tracking)-\\[-?[0-9.]+(px|rem|em)?\\]|font-\\[[0-9]/";
// tailwind's default names are off the 4px type scale; new shadcn components still ship them
const staleType = "/\\b(text-(xs|sm|base|lg|[2-9]?xl)|font-(bold|extrabold|black)|leading-(relaxed|tight|snug|normal|loose))\\b/";
const staleMessage =
  "This Tailwind default is not in the WorldStreet type scale. Use a type-* style, a size step (text-12, text-14, text-16 ...) or font-semibold. See tokens/README.md.";
const typeMessage =
  "Use a WorldStreet type style (type-body, type-label, type-caption ...) or a scale step (text-14) instead of an arbitrary value. See tokens/typography.tokens.json.";

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  {
    files: ["app/**/*.{ts,tsx}", "components/**/*.{ts,tsx}"],
    rules: {
      // warn until existing components are migrated, then switch to error
      "no-restricted-syntax": [
        "warn",
        { selector: `Literal[value=${rawColor}]`, message: colorMessage },
        { selector: `TemplateElement[value.raw=${rawColor}]`, message: colorMessage },
        { selector: `Literal[value=${rawType}]`, message: typeMessage },
        { selector: `TemplateElement[value.raw=${rawType}]`, message: typeMessage },
        { selector: `Literal[value=${staleType}]`, message: staleMessage },
        { selector: `TemplateElement[value.raw=${staleType}]`, message: staleMessage },
      ],
    },
  },
  // Override default ignores of eslint-config-next.
  globalIgnores([
    // Default ignores of eslint-config-next:
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
  ]),
]);

export default eslintConfig;
