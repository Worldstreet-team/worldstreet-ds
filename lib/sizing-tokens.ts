import tokens from "@/tokens/sizing.tokens.json";
import typography from "@/tokens/typography.tokens.json";

type Dimension = { value: number; unit: string };
type SizeToken = {
  $type: "dimension";
  $value: Dimension;
  $description: string;
  $extensions?: { "ws.coarse"?: Dimension; "ws.surface"?: { marketing: Dimension }; "ws.mobile"?: Dimension };
};

const px = (d: Dimension) => d.value * (d.unit === "rem" ? 16 : 1);
const cfg = tokens.$extensions["ws.size"];
const doc = tokens as unknown as {
  control: Record<string, SizeToken>;
  icon: Record<string, SizeToken>;
  glyph: Record<string, SizeToken>;
  avatar: Record<string, SizeToken>;
  indicator: Record<string, SizeToken>;
  target: SizeToken;
  shell: Record<string, SizeToken>;
};

export const RULE = cfg.rule as { maxPx: number | null; multiplePx: number }[];
export const EXCEPTIONS: { step: string; px: number; reason: string }[] = cfg.exceptions;
export const MIN_TARGET_PX: number = cfg.minTargetPx;
export const COARSE_TARGET_PX: number = cfg.coarseTargetPx;
export const MOBILE_BELOW_PX = px(cfg.mobileBelow);
export const ICON_OFFSET_PX: number = cfg.iconRule.lineHeightMinusPx;

// mirrors the scale rule in scripts/tokens/sizing.mjs
export const isValid = (v: number) =>
  RULE.some((r, i) => v > (i ? (RULE[i - 1].maxPx ?? 0) : 0) && (r.maxPx === null || v <= r.maxPx) && v % r.multiplePx === 0);

const entry = (name: string, t: SizeToken) => ({
  name,
  px: px(t.$value),
  coarsePx: t.$extensions?.["ws.coarse"] ? px(t.$extensions["ws.coarse"]) : null,
  use: t.$description,
});

export const CONTROLS = Object.entries(doc.control).map(([k, t]) => ({ ...entry(k, t), height: `h-control-${k}`, square: `size-control-${k}` }));
export const AVATARS = Object.entries(doc.avatar).map(([k, t]) => ({ ...entry(k, t), utility: `size-avatar-${k}` }));
export const INDICATORS = Object.entries(doc.indicator).map(([k, t]) => ({ ...entry(k, t), utility: `size-indicator-${k}` }));
export const TARGET = { ...entry("target", doc.target), utility: "min-h-target min-w-target" };

const appStyles = typography.surface.app as unknown as Record<string, { $extensions: { "ws.type": { lineHeightPx: number } }; $value: { fontSize: string } }>;
const pairs = cfg.iconRule.pairs as Record<string, string>;
export const MIN_ICON_PX: number = cfg.iconRule.minIconPx;
export const GLYPHS = Object.entries(doc.glyph).map(([k, t]) => ({ ...entry(k, t), utility: `size-glyph-${k}` }));
export const ICONS = Object.entries(doc.icon).map(([k, t]) => {
  const style = pairs[k] ?? null;
  return {
    ...entry(k, t),
    utility: `size-icon-${k}`,
    style,
    lineHeightPx: style ? appStyles[style].$extensions["ws.type"].lineHeightPx : null,
  };
});

const header = doc.shell.header;
export const SHELL = {
  header: { app: px(header.$value), marketing: px(header.$extensions!["ws.surface"]!.marketing), mobile: px(header.$extensions!["ws.mobile"]!) },
  sidebar: px(doc.shell.sidebar.$value),
  rail: px(doc.shell.rail.$value),
  sheet: px(doc.shell.sheet.$value),
  use: Object.fromEntries(Object.entries(doc.shell).map(([k, t]) => [k, t.$description])),
};

// the css variables the coarse-pointer media query overrides, so a preview can simulate touch
export const COARSE_VARS: Record<string, string> = Object.fromEntries([
  ...CONTROLS.filter((c) => c.coarsePx).flatMap((c) => [
    [`--height-control-${c.name}`, `${c.coarsePx! / 16}rem`],
    [`--size-control-${c.name}`, `${c.coarsePx! / 16}rem`],
  ]),
  ["--height-target", `${TARGET.coarsePx! / 16}rem`],
  ["--min-width-target", `${TARGET.coarsePx! / 16}rem`],
]);

// mirrors the checks in scripts/tokens/sizing.mjs
const all = [...CONTROLS, ...ICONS, ...AVATARS, ...INDICATORS, TARGET, { px: SHELL.header.app }, { px: SHELL.header.marketing }, { px: SHELL.sidebar }, { px: SHELL.rail }, { px: SHELL.sheet }];
export const CHECKS = [
  { rule: "Every size follows the scale rule", detail: "Touch values included", passed: all.filter((s) => isValid(s.px)).length, total: all.length },
  { rule: `Every control is at least ${MIN_TARGET_PX}px`, detail: "WCAG 2.2 SC 2.5.8", passed: CONTROLS.filter((c) => c.px >= MIN_TARGET_PX).length, total: CONTROLS.length },
  {
    rule: `Every control is at least ${COARSE_TARGET_PX}px on touch`,
    detail: "WCAG 2.2 SC 2.5.5, on pointer: coarse",
    passed: CONTROLS.filter((c) => (c.coarsePx ?? c.px) >= COARSE_TARGET_PX).length,
    total: CONTROLS.length,
  },
  {
    rule: ICON_OFFSET_PX ? `Each icon is its text's line height minus ${ICON_OFFSET_PX}px` : "Each paired icon is its text's line height",
    detail: "Paired type styles, app surface",
    passed: ICONS.filter((i) => i.lineHeightPx !== null && i.lineHeightPx - ICON_OFFSET_PX === i.px).length,
    total: ICONS.filter((i) => i.style).length,
  },
  {
    rule: "Avatars xs to lg match control heights",
    detail: "So an avatar sits in a row of controls",
    passed: ["xs", "sm", "md", "lg"].filter((k) => AVATARS.find((a) => a.name === k)!.px === CONTROLS.find((c) => c.name === k)!.px).length,
    total: 4,
  },
];
