import { GLYPHS, ICONS } from "@/lib/sizing-tokens";

// @worldstreet/icons draws on a 24-unit grid with a 2-unit line, so the line at a size is 2 / 24 * size
export const GRID = 24;
export const STROKE_UNITS = 2;
export const MIN_STROKE_PX = 1;

export type IconStyle = "Duotone" | "Filled";

export const STYLES: { style: IconStyle; use: string }[] = [
  { style: "Duotone", use: "The default. A line over a soft shape, for every icon at rest." },
  { style: "Filled", use: "Selected or on: active nav item, saved heart, rated star, stop." },
];

// icons (objects) and glyphs (marks inside controls) in one list, smallest first
export const SIZES = [
  ...GLYPHS.map((g) => ({ ...g, kind: "glyph" as const, style: null as string | null })),
  ...ICONS.map((i) => ({ ...i, kind: "icon" as const })),
];

export const MATRIX = SIZES.map((s) => ({ ...s, units: STROKE_UNITS, stroke: (STROKE_UNITS / GRID) * s.px }));

export const CHECKS = [
  {
    rule: `Every size draws a line of at least ${MIN_STROKE_PX}px`,
    detail: `${STROKE_UNITS} / ${GRID} × size`,
    passed: MATRIX.filter((r) => r.stroke >= MIN_STROKE_PX).length,
    total: MATRIX.length,
  },
];
