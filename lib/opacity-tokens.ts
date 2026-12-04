import opacity from "@/tokens/opacity.tokens.json";
import color from "@/tokens/color.tokens.json";
import { contrast, hexOf } from "@/lib/color-tokens";

type Theme = "dark" | "light";
const roles: string[] = opacity.$extensions["ws.opacity"].roles;
const set = opacity.opacity as Record<string, { $value: number; $description: string }>;
const themes = color.theme as unknown as Record<Theme, Record<string, { $value: string; $extensions?: { "ws.alpha": number } }>>;

export const OPACITIES = roles.map((name) => ({ name, utility: `opacity-${name}`, value: set[name].$value, use: set[name].$description }));

export const SCRIMS = (["dark", "light"] as const).map((theme) => ({
  theme,
  color: themes[theme].scrim.$value.replace(/^\{ws\.color\.(.+)\.(\d+)\}$/, "$1-$2").replace("#000000", "black"),
  alpha: themes[theme].scrim.$extensions!["ws.alpha"],
}));

// why text is never faded: the three text colors against the canvas
export const TEXT_CONTRAST = (["dark", "light"] as const).flatMap((theme) =>
  ["text-primary", "text-secondary", "text-muted"].map((token) => ({ theme, token, ratio: contrast(hexOf(theme, token), hexOf(theme, "bg-canvas")) })),
);

// mirrors the checks in scripts/tokens/opacity.mjs
export const CHECKS = [
  { rule: "Every role is between 0 and 1", detail: OPACITIES.map((o) => `${o.name} ${o.value}`).join(", "), passed: OPACITIES.filter((o) => o.value > 0 && o.value < 1).length, total: OPACITIES.length },
  { rule: "Both themes have a translucent scrim", detail: SCRIMS.map((s) => `${s.theme} ${s.color} ${Math.round(s.alpha * 100)}%`).join(", "), passed: SCRIMS.filter((s) => s.alpha > 0 && s.alpha < 1).length, total: SCRIMS.length },
  { rule: "Text colors are at least 4.5:1 on the canvas", detail: "WCAG 2.2 SC 1.4.3, both themes", passed: TEXT_CONTRAST.filter((c) => c.ratio >= 4.5).length, total: TEXT_CONTRAST.length },
];
