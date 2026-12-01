import tokens from "@/tokens/border.tokens.json";
import { contrast, hexOf } from "@/lib/color-tokens";

type Dimension = { value: number; unit: string };
const cfg = tokens.$extensions["ws.border"];
const widths = tokens.border.width as Record<string, { $value: Dimension; $description: string }>;
const focus = tokens.border.focus as { width: { $value: string }; offset: { $value: Dimension } };

const TAILWIND: Record<string, string> = { none: "border-0", hairline: "border", strong: "border-2" };

export const WIDTHS = Object.entries(widths).map(([name, t]) => ({ name, px: t.$value.value, use: t.$description, utility: TAILWIND[name] }));
export const ALLOWED_PX: number[] = cfg.allowedPx;
export const MIN_FOCUS_PX: number = cfg.minFocusPx;

const widthRef = focus.width.$value.match(/^\{border\.width\.([a-z]+)\}$/)![1];
export const FOCUS = {
  widthName: widthRef,
  widthPx: widths[widthRef].$value.value,
  offsetPx: focus.offset.$value.value,
  colorToken: cfg.focusColor as string,
};

// the focus ring against every surface it can sit on; mirrors the color checks in build.mjs
const SURFACES = ["bg-canvas", "surface-default", "surface-elevated"] as const;
export const FOCUS_CONTRAST = (["dark", "light"] as const).flatMap((theme) =>
  SURFACES.map((surface) => {
    const ratio = contrast(hexOf(theme, FOCUS.colorToken), hexOf(theme, surface));
    return { theme, surface, ring: hexOf(theme, FOCUS.colorToken), bg: hexOf(theme, surface), ratio, pass: ratio >= 3 };
  }),
);

// mirrors the checks in scripts/tokens/border.mjs
export const CHECKS = [
  { rule: `Widths are exactly ${ALLOWED_PX.join(", ")}px`, detail: WIDTHS.map((w) => `${w.name} ${w.px}px`).join(", "), passed: JSON.stringify(WIDTHS.map((w) => w.px)) === JSON.stringify(ALLOWED_PX) ? 1 : 0, total: 1 },
  { rule: `Focus width is at least ${MIN_FOCUS_PX}px`, detail: "WCAG 2.2 SC 2.4.13, Focus Appearance", passed: FOCUS.widthPx >= MIN_FOCUS_PX ? 1 : 0, total: 1 },
  { rule: "Focus ring is at least 3:1 on every surface", detail: "WCAG 2.2 SC 1.4.11, both themes", passed: FOCUS_CONTRAST.filter((c) => c.pass).length, total: FOCUS_CONTRAST.length },
];
