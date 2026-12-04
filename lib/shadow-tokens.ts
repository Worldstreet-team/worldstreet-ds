import tokens from "@/tokens/shadow.tokens.json";

type Dimension = { value: number; unit: string };
type Shadow = {
  $value: { color: { alpha: number }; offsetX: Dimension; offsetY: Dimension; blur: Dimension; spread: Dimension };
  $description: string;
};

const cfg = tokens.$extensions["ws.shadow"];
const themes = tokens.theme as unknown as Record<"dark" | "light", Record<string, Shadow>>;

export const GRID_PX: number = cfg.gridPx;

export const SHADOWS = cfg.roles.map((name) => {
  const v = themes.dark[name].$value;
  return {
    name,
    utility: `shadow-${name}`,
    use: themes.dark[name].$description,
    y: v.offsetY.value,
    blur: v.blur.value,
    spread: v.spread.value,
    dark: v.color.alpha,
    light: themes.light[name].$value.color.alpha,
  };
});

const all = Object.values(themes).flatMap((set) => Object.values(set));
const onGrid = all.filter((s) => [s.$value.offsetX, s.$value.offsetY, s.$value.blur, s.$value.spread].every((d) => d.value % GRID_PX === 0));

// mirrors the checks in scripts/tokens/shadow.mjs
export const CHECKS = [
  { rule: `Every value is on the ${GRID_PX}px grid`, detail: "Offsets, blur and spread, both themes", passed: onGrid.length, total: all.length },
  {
    rule: "Offset and blur ascend",
    detail: SHADOWS.map((s) => `${s.name} ${s.y}/${s.blur}`).join(", "),
    passed: SHADOWS.every((s, i) => i === 0 || (s.y > SHADOWS[i - 1].y && s.blur > SHADOWS[i - 1].blur)) ? 1 : 0,
    total: 1,
  },
  {
    rule: "Every role exists in both themes",
    detail: cfg.roles.join(", "),
    passed: cfg.roles.filter((r) => themes.dark[r] && themes.light[r]).length,
    total: cfg.roles.length,
  },
];
