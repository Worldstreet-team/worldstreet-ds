import { readFileSync } from "node:fs";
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
// spacing steps come from tokens/spacing.tokens.json; anything else is off the 8px grid
const spaceSteps = Object.keys(
  JSON.parse(readFileSync(new URL("./tokens/spacing.tokens.json", import.meta.url), "utf8")).ws.space,
).join("|");
const spaceUtil = "(p[xytrblse]?|m[xytrblse]?|gap(-[xy])?|space-[xy]|inset(-[xy])?|top|left|right|bottom|start|end|scroll-[mp][xytrblse]?)";
const rawSpace = `/(^|[\\s:!"'\`(])-?${spaceUtil}-([0-9]+\\.[0-9]+|(?!(${spaceSteps})(?![0-9.]))[0-9]+|\\[-?[0-9.]+(px|rem)\\])(?=[\\s"'\`)]|$)/`;
const spaceMessage =
  "This spacing step is off the WorldStreet 8px grid. Use an allowed step (0-6, 8, 10, 12, 14, 16, 20, 24, 28, 32, 40, 48, 56, 64), px for a 1px border offset, or a role (p-card, px-control-x, gap-stack-md, py-section, px-gutter). See tokens/spacing.tokens.json.";
// size steps follow the rule in tokens/sizing.tokens.json (step n = n x 4px)
const sizeRule = JSON.parse(readFileSync(new URL("./tokens/sizing.tokens.json", import.meta.url), "utf8")).$extensions["ws.size"].rule;
const sizeSteps = [];
for (let n = 1; n <= 512; n++) {
  const px = n * 4;
  if (sizeRule.some((r, i) => px > (i ? sizeRule[i - 1].maxPx : 0) && (r.maxPx === null || px <= r.maxPx) && px % r.multiplePx === 0)) sizeSteps.push(n);
}
const sizeUtil = "(w|h|size|min-w|min-h|max-w|max-h)";
const rawSize = `/(^|[\\s:!"'\`(])${sizeUtil}-((?!0\\.5(?![0-9]))[0-9]+\\.[0-9]+|(?!(0|${sizeSteps.join("|")})(?![0-9.]))[0-9]+|\\[[0-9.]+(px|rem)\\])(?=[\\s"'\`)]|$)/`;
const sizeMessage =
  "This size is off the WorldStreet 8px grid. Use a named size (h-control-md, size-icon-sm, size-avatar-md, w-sidebar, max-w-sheet) or a step that follows the rule: multiples of 4px up to 64px, 8px up to 256px, 32px above. px and 0.5 are for strokes only. See tokens/sizing.tokens.json.";

// radii come from tokens/radius.tokens.json; arbitrary lengths and hand-written pills are off the scale
const rawRadius = `/(^|[\\s:!"'\`(])rounded(-(t|b|l|r|s|e|tl|tr|bl|br|ss|se|es|ee))?-\\[[0-9.]+(px|rem|%)\\](?=[\\s"'\`)]|$)/`;
const pillLiteral = "/^['\"]?(50%|9{3,}(px)?)['\"]?$/";
const radiusMessage =
  "Use a WorldStreet radius: a role (rounded-control, rounded-panel, rounded-card, rounded-dialog, rounded-pill) or a step (rounded-xs to rounded-3xl, rounded-full). See tokens/radius.tokens.json.";
// widths are 0, 1 or 2px (tokens/border.tokens.json); focus is drawn once by base css
const rawWidth = `/(^|[\\s:!"'\`(])(border(-[xytrblse])?|ring|inset-ring|outline|divide-[xy])-([3-9]|[1-9][0-9]+|\\[[0-9.]+(px|rem)\\])(?=[\\s"'\`)]|$)/`;
const widthMessage = "Border, ring and outline widths are 0, 1 (the default) or 2px. See tokens/border.tokens.json.";
const handFocus = `/(^|[\\s"'\`])((group-|peer-)?focus(-visible|-within)?:(ring|outline|shadow-focus)|outline-(none|hidden))(?=[-\\s"'\`]|$)/`;
const focusMessage =
  "Don't draw or hide focus by hand. Every :focus-visible element gets the WorldStreet ring from base CSS; use focus-ring-inset inside an overflow-hidden parent. See tokens/border.tokens.json.";
// line-control (3:1) is for fields, checkboxes and radios; a labelled pill (button, chip) uses line
const pillControlBorder = `/^(?=.*(^|\\s)rounded-pill(\\s|$))(?=.*(^|\\s)px-)(?=.*(border|inset-ring)-line-control(\\s|$))/`;
// cards are outlined, not filled; floating layers (popover, menu, dialog, toast) keep a surface
const filledCard = `/^(?=.*(^|\\s)rounded-card(\\s|$))(?=.*(^|\\s)bg-(surface-(default|hover)|card)(\\s|$))/`;
const filledCardMessage =
  "Cards are outlined, not filled: use rounded-card with border-line-subtle (or inset-ring-line-subtle) and no bg-surface-*. Keep a fill for floating layers (bg-popover / bg-surface-elevated) and for state. See tokens/README.md.";
const pillBorderMessage =
  "Buttons and chips are identified by their label, so their outline is decorative: use border-line (or inset-ring-line). border-line-control is for fields, checkboxes and radios. See tokens/README.md.";

// shadows are roles from tokens/shadow.tokens.json; autofill needs its inset fill
const rawShadow = `/(^|[\\s"'\`])(?!autofill:|dark:autofill:)([^\\s"'\`]*:)?(shadow-(2xs|xs|sm|md|lg|xl|2xl|black|white|\\[[^\\s]*)|\\[filter:drop-shadow[^\\s]*|drop-shadow-(xs|sm|md|lg|xl|2xl|\\[[^\\s]*))(?=[\\s"'\`]|$)/`;
const shadowMessage =
  "Use a WorldStreet shadow role (shadow-raised, shadow-overlay, shadow-modal, shadow-none; drop-shadow-overlay or drop-shadow-modal when clipped), only on floating layers. See tokens/shadow.tokens.json.";
const filledShadowCard = `/^(?=.*(^|\\s)rounded-card(\\s|$))(?=.*(^|\\s)shadow-(raised|overlay|modal)(\\s|$))/`;

// opacity is for states (tokens/opacity.tokens.json); text hierarchy uses color tokens.
// arbitrary opacity-[n] is the escape hatch for artwork
const rawOpacity = `/(^|[\\s"'\`:])opacity-(?!(0|100)(?![0-9]))[0-9]+(?=[\\s"'\`]|$)/`;
const fadedText = `/(^|[\\s"'\`:])text-(fg[a-z-]*|foreground|muted-foreground|black|white|current|zinc-[0-9]+|\\[#[0-9a-fA-F]+\\])\\/[0-9]+(?=[\\s"'\`]|$)/`;
const rawScrim = `/^(?=.*(^|\\s)fixed(\\s|$))(?=.*(^|\\s)inset-0(\\s|$))(?=.*(^|\\s|:)bg-black\\/)/`;
const opacityMessage =
  "Use a WorldStreet opacity: opacity-disabled, opacity-dim, opacity-0 or opacity-100. Quieter text uses text-fg-secondary or text-fg-muted; overlays use bg-scrim. See tokens/opacity.tokens.json.";

// motion is roles from tokens/motion.tokens.json
const rawMotion = `/(^|[\\s"'\`:])(duration-([1-9][0-9]*|\\[[^\\s]+\\])|ease-(out|in|\\[[^\\s]+\\])|transition-all)(?=[\\s"'\`]|$)/`;
const motionMessage =
  "Use a WorldStreet motion role: duration-fast, -standard, -slow or -considered; ease-standard, ease-exit, ease-in-out or ease-linear; name the properties instead of transition-all. See tokens/motion.tokens.json.";

// page layers are roles from tokens/z-index.tokens.json; numbers are for order inside a component
const rawZ = `/(^|[\\s"'\`:])-?z-(([4-9]|[1-9][0-9]+)|\\[[^\\s]+\\])(?=[\\s"'\`]|$)/`;
const zMessage =
  "Use a WorldStreet layer (z-header, z-floating, z-overlay, z-popover, z-toast, z-tooltip, z-skip) on page layers, or -1 to 3 inside a component. See tokens/z-index.tokens.json.";

// screen widths are the prefixes from tokens/breakpoint.tokens.json, written mobile-first
const rawBreakpoint = `/(^|[\\s"'\`:])((min|max)-\\[[^\\s]+\\]|max-(sm|md|lg|xl|2xl)):/`;
const breakpointMessage =
  "Use a WorldStreet breakpoint prefix (sm, md, lg, xl, 2xl), written upward, or a container query (@sm:) inside a component. See tokens/breakpoint.tokens.json.";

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
        { selector: `Literal[value=${rawSpace}]`, message: spaceMessage },
        { selector: `TemplateElement[value.raw=${rawSpace}]`, message: spaceMessage },
        { selector: `Literal[value=${rawSize}]`, message: sizeMessage },
        { selector: `TemplateElement[value.raw=${rawSize}]`, message: sizeMessage },
        { selector: `Literal[value=${rawRadius}]`, message: radiusMessage },
        { selector: `TemplateElement[value.raw=${rawRadius}]`, message: radiusMessage },
        { selector: `Property[key.name='borderRadius'] > Literal[raw=${pillLiteral}]`, message: radiusMessage },
        { selector: `Literal[value=${rawWidth}]`, message: widthMessage },
        { selector: `TemplateElement[value.raw=${rawWidth}]`, message: widthMessage },
        { selector: `Literal[value=${handFocus}]`, message: focusMessage },
        { selector: `TemplateElement[value.raw=${handFocus}]`, message: focusMessage },
        { selector: `Literal[value=${pillControlBorder}]`, message: pillBorderMessage },
        { selector: `Literal[value=${filledCard}]`, message: filledCardMessage },
        { selector: `Literal[value=${rawShadow}]`, message: shadowMessage },
        { selector: `TemplateElement[value.raw=${rawShadow}]`, message: shadowMessage },
        { selector: `Literal[value=${filledShadowCard}]`, message: shadowMessage },
        { selector: `Literal[value=${rawOpacity}]`, message: opacityMessage },
        { selector: `TemplateElement[value.raw=${rawOpacity}]`, message: opacityMessage },
        { selector: `Literal[value=${fadedText}]`, message: opacityMessage },
        { selector: `TemplateElement[value.raw=${fadedText}]`, message: opacityMessage },
        { selector: `Literal[value=${rawScrim}]`, message: opacityMessage },
        { selector: `Literal[value=${rawMotion}]`, message: motionMessage },
        { selector: `TemplateElement[value.raw=${rawMotion}]`, message: motionMessage },
        { selector: `Literal[value=${rawZ}]`, message: zMessage },
        { selector: `TemplateElement[value.raw=${rawZ}]`, message: zMessage },
        { selector: `Literal[value=${rawBreakpoint}]`, message: breakpointMessage },
        { selector: `TemplateElement[value.raw=${rawBreakpoint}]`, message: breakpointMessage },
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
