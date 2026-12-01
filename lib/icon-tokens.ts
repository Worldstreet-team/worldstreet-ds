import { GLYPHS, ICONS } from "@/lib/sizing-tokens";

// Phosphor draws every icon on a 256-unit grid. Stroke width in units per weight;
// the stroke at a size is units / 256 * size. Fill has no stroke.
export const GRID = 256;
export const STROKE_UNITS = { thin: 8, light: 12, regular: 16, duotone: 16, bold: 24 } as const;
export const MIN_STROKE_PX = 1;
export const DUOTONE_OPACITY = 0.2;

export type Weight = "duotone" | "regular" | "fill" | "bold" | "light";

export const WEIGHTS: { weight: Weight; use: string; where: string }[] = [
  { weight: "duotone", use: "Default. Objects: nav, list rows, menus, headings, cards, empty states.", where: "Icons, 20px and up" },
  { weight: "regular", use: "Glyphs with no inner area: carets, ×, check, plus, minus, arrows, dots.", where: "16px and up" },
  { weight: "fill", use: "Selected or on: active nav item, saved heart, rated star, stop.", where: "Any size" },
  { weight: "bold", use: "Every 12px glyph, so the stroke stays at least 1px.", where: "12px glyphs only" },
  { weight: "light", use: "Large feature icons beside Manrope display type.", where: "Marketing, 32px and up" },
];

// icons (objects) and glyphs (marks inside controls) in one list, smallest first
export const SIZES = [
  ...GLYPHS.map((g) => ({ ...g, kind: "glyph" as const, style: null as string | null })),
  ...ICONS.map((i) => ({ ...i, kind: "icon" as const })),
];

// which weights each size allows
const ALLOWED: Record<string, Weight[]> = {
  "size-glyph-xs": ["bold", "fill"],
  "size-glyph-sm": ["regular", "fill"],
  "size-icon-sm": ["duotone", "regular", "fill"],
  "size-icon-md": ["duotone", "regular", "fill"],
  "size-icon-lg": ["duotone", "regular", "fill", "light"],
  "size-icon-xl": ["duotone", "regular", "fill", "light"],
  "size-icon-2xl": ["duotone", "regular", "fill", "light"],
};

export const strokePx = (weight: Weight, size: number) =>
  weight === "fill" ? null : (STROKE_UNITS[weight] / GRID) * size;

export const MATRIX = SIZES.map((s) => ({
  ...s,
  weights: (["bold", "light", "regular", "duotone"] as const).map((w) => ({
    weight: w,
    stroke: strokePx(w, s.px)!,
    allowed: (ALLOWED[s.utility] ?? []).includes(w),
  })),
}));

const allowedCells = MATRIX.flatMap((r) => r.weights.filter((w) => w.allowed));
export const CHECKS = [
  {
    rule: `Every allowed weight draws a stroke of at least ${MIN_STROKE_PX}px`,
    detail: "units / 256 × size, for each size and weight the rules allow",
    passed: allowedCells.filter((c) => c.stroke >= MIN_STROKE_PX).length,
    total: allowedCells.length,
  },
  {
    rule: "Every icon and glyph size has an allowed weight list",
    detail: "sizes in tokens/sizing.tokens.json",
    passed: SIZES.filter((s) => ALLOWED[s.utility]).length,
    total: SIZES.length,
  },
  {
    rule: "Duotone is only allowed at icon sizes (20px and up)",
    detail: "glyphs are marks inside controls; the 20% layer needs room",
    passed: MATRIX.filter((r) => r.kind === "icon" || !r.weights.find((w) => w.weight === "duotone")!.allowed).length,
    total: MATRIX.length,
  },
];
