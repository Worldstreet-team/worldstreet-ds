import { GLYPHS, ICONS } from "@/lib/sizing-tokens";

// reicon draws on a 24-unit grid with a 1.5-unit line, so the line at a size is 1.5 / 24 * size
export const GRID = 24;
export const STROKE_UNITS = 1.5;
export const GLYPH_XS_STROKE_UNITS = 2;
export const MIN_STROKE_PX = 1;

export type Weight = "Outline" | "Filled";

export const WEIGHTS: { weight: Weight; use: string }[] = [
  { weight: "Outline", use: "The default. Every icon at rest." },
  { weight: "Filled", use: "Selected or on: active nav item, saved heart, rated star, stop." },
];

// icons (objects) and glyphs (marks inside controls) in one list, smallest first
export const SIZES = [
  ...GLYPHS.map((g) => ({ ...g, kind: "glyph" as const, style: null as string | null })),
  ...ICONS.map((i) => ({ ...i, kind: "icon" as const })),
];

export const MATRIX = SIZES.map((s) => {
  const units = s.utility === "size-glyph-xs" ? GLYPH_XS_STROKE_UNITS : STROKE_UNITS;
  return { ...s, units, stroke: (units / GRID) * s.px };
});

export const CHECKS = [
  {
    rule: `Every size draws a line of at least ${MIN_STROKE_PX}px`,
    detail: `units / ${GRID} × size; 12px glyphs use strokeWidth ${GLYPH_XS_STROKE_UNITS}`,
    passed: MATRIX.filter((r) => r.stroke >= MIN_STROKE_PX).length,
    total: MATRIX.length,
  },
];
