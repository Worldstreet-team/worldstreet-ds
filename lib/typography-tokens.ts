import tokens from "@/tokens/typography.tokens.json";

type Dimension = { value: number; unit: string };
type Leaf<T> = { $type: string; $value: T; $description?: string };
type StyleExt = {
  lineHeightPx: number;
  mobile?: { fontSize: string; lineHeight: number; lineHeightPx: number };
  numeric?: string;
  transform?: string;
};
type StyleToken = {
  $type: "typography";
  $description: string;
  $value: { fontFamily: string; fontSize: string; fontWeight: string; lineHeight: number; letterSpacing: string };
  $extensions: { "ws.type": StyleExt };
};

export const SURFACES = ["app", "marketing"] as const;
export type Surface = (typeof SURFACES)[number];

const font = tokens.ws.font as unknown as {
  family: Record<string, Leaf<string[]> & { $description: string }>;
  size: Record<string, Leaf<Dimension> & { $extensions: { "ws.leading": number; "ws.step"?: number; "ws.exception"?: string } }>;
  weight: Record<string, Leaf<number>>;
  tracking: Record<string, Leaf<Dimension>>;
};
const surfaces = tokens.surface as unknown as Record<Surface, Record<string, StyleToken>>;
const cfg = tokens.$extensions["ws.type"];

export const SCALE = cfg.scale;
export const EXCEPTIONS: number[] = cfg.scale.exceptions.map((e) => e.px);
export const MAX_WEIGHT: number = cfg.maxWeight;
export const READING_STYLES: string[] = cfg.readingStyles;
export const READING_MIN_LINE_HEIGHT: number = cfg.readingMinLineHeight;
export const MIN_SIZE_PX: number = cfg.minSizePx;
export const MOBILE_BELOW_PX = cfg.mobileBelow.value * 16;

const key = (ref: string) => ref.match(/^\{ws\.font\.[a-z]+\.([a-z0-9-]+)\}$/)?.[1] ?? ref;
const px = (ref: string) => font.size[key(ref)].$value.value * 16;

export const FAMILIES = Object.entries(font.family).map(([name, t]) => ({
  name,
  primary: t.$value[0],
  stack: t.$value,
  description: t.$description,
  cssVar: `--ws-font-family-${name}`,
}));

export const SIZES = Object.entries(font.size).map(([name, t]) => {
  const sizePx = t.$value.value * 16;
  const step = t.$extensions["ws.step"] ?? null;
  return {
    name,
    rem: t.$value.value,
    px: sizePx,
    linePx: t.$extensions["ws.leading"],
    step,
    exact: step === null ? null : +(SCALE.base * SCALE.ratio ** step).toFixed(2),
    exception: t.$extensions["ws.exception"] ?? null,
    utility: `text-${name}`,
  };
});

export const WEIGHTS = Object.entries(font.weight).map(([name, t]) => ({
  name,
  value: t.$value,
  utility: `font-${name}`,
}));

export const TRACKING = Object.entries(font.tracking).map(([name, t]) => ({
  name,
  value: `${t.$value.value}${t.$value.unit}`,
  utility: `tracking-${name}`,
}));

export type ResolvedStyle = {
  familyName: string;
  px: number;
  linePx: number;
  mobile: { px: number; linePx: number } | null;
  weight: number;
  tracking: string;
  numeric: boolean;
  uppercase: boolean;
};

function resolve(style: StyleToken): ResolvedStyle {
  const v = style.$value;
  const x = style.$extensions["ws.type"];
  const tr = font.tracking[key(v.letterSpacing)].$value;
  return {
    familyName: font.family[key(v.fontFamily)].$value[0],
    px: px(v.fontSize),
    linePx: x.lineHeightPx,
    mobile: x.mobile ? { px: px(x.mobile.fontSize), linePx: x.mobile.lineHeightPx } : null,
    weight: font.weight[key(v.fontWeight)].$value,
    tracking: `${tr.value}${tr.unit}`,
    numeric: x.numeric === "tabular-nums",
    uppercase: x.transform === "uppercase",
  };
}

export const STYLES = Object.keys(surfaces.app).map((name) => ({
  name,
  utility: `type-${name}`,
  use: surfaces.app[name].$description,
  app: resolve(surfaces.app[name]),
  marketing: resolve(surfaces.marketing[name]),
}));

// every size and line height a style can render at, desktop and mobile
const variants = (s: ResolvedStyle) => [{ px: s.px, linePx: s.linePx }, ...(s.mobile ? [s.mobile] : [])];

// mirrors the checks in scripts/tokens/typography.mjs
export const ACCESS_RULES = [
  {
    rule: `Every line height is a multiple of ${SCALE.grid}px`,
    detail: "Desktop and mobile, both surfaces",
    test: (name: string, s: ResolvedStyle) => variants(s).every((v) => v.linePx % SCALE.grid === 0),
    applies: () => true,
  },
  {
    rule: `Every size is a multiple of ${SCALE.grid}px, except ${EXCEPTIONS.map((px) => `${px}px`).join(", ")}`,
    detail: "The exception is for dense interface text",
    test: (name: string, s: ResolvedStyle) => variants(s).every((v) => v.px % SCALE.grid === 0 || EXCEPTIONS.includes(v.px)),
    applies: () => true,
  },
  {
    rule: "Reading text is at least 16px",
    detail: READING_STYLES.map((s) => `type-${s}`).join(", "),
    test: (name: string, s: ResolvedStyle) => variants(s).every((v) => v.px >= 16),
    applies: (name: string) => READING_STYLES.includes(name),
  },
  {
    rule: `Reading text has line height of at least ${READING_MIN_LINE_HEIGHT}`,
    detail: "WCAG 1.4.8 recommends 1.5 for paragraphs",
    test: (name: string, s: ResolvedStyle) => variants(s).every((v) => v.linePx / v.px >= READING_MIN_LINE_HEIGHT),
    applies: (name: string) => READING_STYLES.includes(name),
  },
  {
    rule: `Nothing is under ${MIN_SIZE_PX}px`,
    detail: "Every style, both surfaces",
    test: (name: string, s: ResolvedStyle) => variants(s).every((v) => v.px >= MIN_SIZE_PX),
    applies: () => true,
  },
  {
    rule: `No weight above ${MAX_WEIGHT}`,
    detail: WEIGHTS.map((w) => `${w.value} ${w.name}`).join(", "),
    test: (name: string, s: ResolvedStyle) => s.weight <= MAX_WEIGHT,
    applies: () => true,
  },
].map((r) => {
  const rows = STYLES.filter((s) => r.applies(s.name)).flatMap((s) => SURFACES.map((surface) => r.test(s.name, s[surface])));
  return { rule: r.rule, detail: r.detail, passed: rows.filter(Boolean).length, total: rows.length };
});

export const fmtStyle = (s: ResolvedStyle) =>
  s.mobile ? `${s.px}/${s.linePx}, ${s.mobile.px}/${s.mobile.linePx} mobile` : `${s.px}/${s.linePx}`;
