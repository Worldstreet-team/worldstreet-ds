import tokens from "@/tokens/color.tokens.json";

type Primitive = {
  $type: "color";
  $value: { colorSpace: string; components: number[]; hex: string };
};
type Semantic = { $type: "color"; $value: string; $extensions?: { "ws.mix"?: { into: string; amount: number } } };
type Theme = "dark" | "light";

const ramps = tokens.ws.color as Record<string, Record<string, Primitive>>;
const themes = tokens.theme as unknown as Record<Theme, Record<string, Semantic>>;

export const STEPS = tokens.$extensions["ws.ramps"].steps;

export const RAMP_ROLES: Record<string, string> = {
  gold: "House brand, Crypto, WorldStore",
  zinc: "Neutrals",
  emerald: "Success, gain",
  red: "Error, loss",
  amber: "Warning",
  blue: "Info",
  violet: "Processing",
  orange: "Dispute",
  sky: "Forex",
  rose: "VSion",
  mint: "WorldHealth",
  coral: "WorldWork",
  cyan: "WorldMeet",
  magenta: "Studio",
  lime: "Arcade",
  purple: "Prediction",
  cobalt: "WorldSpace",
  aqua: "Xtream",
  green: "Academy",
  leaf: "Tap",
  orchid: "Movie",
  azure: "E-Embassy",
};

type PlatformMeta = { label: string; ramp: string; tone: "bright" | "deep"; on: string };

export const PLATFORMS = Object.entries(tokens.ws.platform).map(([id, token]) => {
  const meta = token.$extensions["ws.platform"] as PlatformMeta;
  const hex = token.$value.hex;
  const on = meta.tone === "deep" ? "#FFFFFF" : ramps.zinc["950"].$value.hex;
  return { id, ...meta, hex, onHex: on, onRatio: contrast(on, hex) };
});

export type Swatch = {
  name: string;
  step: string;
  hex: string;
  oklch: string;
  cssVar: string;
};

export const palette = Object.entries(ramps).map(([name, ramp]) => ({
  name,
  role: RAMP_ROLES[name] ?? "",
  swatches: STEPS.map((step): Swatch => {
    const { components, hex } = ramp[step].$value;
    const [l, c, h] = components;
    return {
      name,
      step,
      hex,
      oklch: `oklch(${l.toFixed(3)} ${c.toFixed(3)} ${h.toFixed(1)})`,
      cssVar: `--color-${name}-${step}`,
    };
  }),
}));

// mirrors utilName in scripts/tokens/build.mjs
export function utilityName(token: string) {
  const fixed: Record<string, string> = {
    "bg-canvas": "canvas",
    "bg-subtle": "canvas-subtle",
    "text-primary": "fg",
    "border-default": "line",
    "focus-ring": "focus",
  };
  if (fixed[token]) return fixed[token];
  if (token.startsWith("text-")) return `fg-${token.slice(5)}`;
  if (token.startsWith("border-")) return `line-${token.slice(7)}`;
  return token;
}

export function primitiveOf(theme: Theme, token: string) {
  const value = themes[theme][token]?.$value ?? "";
  const match = value.match(/^\{ws\.color\.([a-z]+)\.(\d+)\}$/);
  return match ? `${match[1]}-${match[2]}` : "white";
}

const resolve = (value: string) => {
  const match = value.match(/^\{ws\.color\.([a-z]+)\.(\d+)\}$/);
  return match ? ramps[match[1]][match[2]].$value.hex : value.toUpperCase();
};

export function hexOf(theme: Theme, token: string) {
  const entry = themes[theme][token];
  const base = resolve(entry?.$value ?? "");
  const mix = entry?.$extensions?.["ws.mix"];
  if (!mix) return base;
  const rgb = (hex: string) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));
  const [a, b] = [rgb(base), rgb(resolve(mix.into))];
  return `#${a.map((c, i) => Math.round(c * mix.amount + b[i] * (1 - mix.amount)).toString(16).padStart(2, "0")).join("")}`.toUpperCase();
}

// a declaration, not a const: PLATFORMS above calls contrast() while this module loads
function toLinear(c: number) {
  return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
}

function luminance(hex: string) {
  const [r, g, b] = [1, 3, 5].map((i) =>
    toLinear(parseInt(hex.slice(i, i + 2), 16) / 255),
  );
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

export function contrast(a: string, b: string) {
  const [x, y] = [luminance(a), luminance(b)].sort((p, q) => q - p);
  return (x + 0.05) / (y + 0.05);
}

export type SemanticGroup = {
  title: string;
  description: string;
  tokens: string[];
};

export const STATUS = ["success", "error", "warning", "info", "processing", "dispute"];
export const STATUS_ROLES = ["default", "text", "bg-subtle", "bg-hover", "border", "solid", "on-solid"];

export const SEMANTIC_GROUPS: SemanticGroup[] = [
  {
    title: "Background",
    description: "The page and quiet wells behind content.",
    tokens: ["bg-canvas", "bg-subtle"],
  },
  {
    title: "Surface",
    description: "Cards, inputs, menus and their hover states.",
    tokens: ["surface-default", "surface-hover", "surface-elevated", "surface-strong"],
  },
  {
    title: "Text",
    description: "Four levels of emphasis. Disabled is exempt from contrast rules.",
    tokens: ["text-primary", "text-secondary", "text-muted", "text-disabled"],
  },
  {
    title: "Border",
    description: "Subtle and default are decorative. Control marks anything a user types into or toggles.",
    tokens: ["border-subtle", "border-default", "border-control"],
  },
  {
    title: "Brand",
    description: "Gold for primary actions and highlights. Text on gold is always dark.",
    tokens: ["brand-solid", "brand-solid-hover", "brand-on-solid", "brand-text", "brand-bg-subtle", "brand-border"],
  },
  {
    title: "Inverse",
    description: "The neutral accent for actions that should not be gold: near white on dark, near black on light.",
    tokens: ["inverse-solid", "inverse-solid-hover", "inverse-on-solid"],
  },
  {
    title: "Focus",
    description: "The keyboard focus ring.",
    tokens: ["focus-ring"],
  },
  {
    title: "Charts",
    description: "Categorical series colors. Each clears 3:1 against the canvas.",
    tokens: ["chart-1", "chart-2", "chart-3", "chart-4", "chart-5", "chart-6"],
  },
];

export type ContrastRow = {
  pair: string;
  min: number;
  dark: number;
  light: number;
};

const pair = (fg: string, bg: string, min: number): ContrastRow => ({
  pair: `${fg} on ${bg}`,
  min,
  dark: contrast(hexOf("dark", fg), hexOf("dark", bg)),
  light: contrast(hexOf("light", fg), hexOf("light", bg)),
});

export const CONTRAST: ContrastRow[] = [
  ...["text-primary", "text-secondary", "text-muted", "brand-text"].flatMap((fg) =>
    ["bg-canvas", "surface-default", "surface-elevated"].map((bg) => pair(fg, bg, 4.5)),
  ),
  pair("brand-on-solid", "brand-solid", 4.5),
  pair("brand-on-solid", "brand-solid-hover", 4.5),
  pair("inverse-on-solid", "inverse-solid", 4.5),
  pair("inverse-on-solid", "inverse-solid-hover", 4.5),
  pair("inverse-solid", "bg-canvas", 3),
  pair("inverse-solid", "surface-default", 3),
  ...STATUS.flatMap((s) => [
    pair(`${s}-text`, "bg-canvas", 4.5),
    pair(`${s}-text`, `${s}-bg-subtle`, 4.5),
    pair(`${s}-on-solid`, `${s}-solid`, 4.5),
    pair(`${s}-default`, "bg-canvas", 3),
  ]),
  ...["bg-canvas", "surface-default"].flatMap((bg) => [
    pair("border-control", bg, 3),
    pair("focus-ring", bg, 3),
  ]),
  ...[1, 2, 3, 4, 5, 6].map((i) => pair(`chart-${i}`, "bg-canvas", 3)),
];

export const TOKEN_COUNT = {
  primitives: Object.keys(ramps).length * STEPS.length,
  semantic: Object.keys(themes.dark).length + 14,
};
