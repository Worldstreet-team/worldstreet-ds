import tokens from "@/tokens/radius.tokens.json";

type Dimension = { value: number; unit: string };
type Leaf = { $type: "dimension"; $value: Dimension; $description?: string; $extensions?: { "ws.css"?: string } };
type Role = { $type: "dimension"; $value: string; $description: string };

const cfg = tokens.$extensions["ws.radius"];
const prim = tokens.radius as unknown as Record<string, Leaf>;
const roles = tokens.role as unknown as Record<string, Role>;
const px = (d: Dimension) => d.value * (d.unit === "rem" ? 16 : 1);
const refOf = (v: string) => v.match(/^\{radius\.([a-z0-9]+)\}$/)![1];

export const NESTED_MIN_PX: number = cfg.nestedMinPx;
export const RULE = cfg.rule as { maxHalfStepPx: number; multiplePx: number; extraPx: number[] };
export const SHADCN_ALIAS: string = cfg.shadcnAlias;

export const PRIMITIVES = Object.entries(prim).map(([name, t]) => ({
  name,
  px: name === "full" ? null : px(t.$value),
  cssVar: `--radius-${name}`,
  utility: `rounded-${name}`,
}));
// numeric steps only, for the nested rule
const STEPS = PRIMITIVES.filter((p) => p.px !== null) as { name: string; px: number }[];

export const ROLES = Object.entries(roles).map(([name, t]) => {
  const target = refOf(t.$value);
  return {
    name,
    use: t.$description,
    primitive: target,
    px: PRIMITIVES.find((p) => p.name === target)!.px,
    cssVar: `--radius-${name}`,
    utility: `rounded-${name}`,
  };
});
export const role = (name: string) => ROLES.find((r) => r.name === name)!;

// mirrors the nested rule in scripts/tokens/radius.mjs: max(outer - inset, min), rounded down to the scale
export function nestedRadius(outerPx: number, insetPx: number) {
  const want = Math.max(outerPx - insetPx, NESTED_MIN_PX);
  const step = [...STEPS].reverse().find((s) => s.px <= want)!;
  return { exact: outerPx - insetPx, px: step.px, name: step.name };
}

export const NESTED = cfg.nested.map((n: { outer: string; insetPx: number; inner: string; example: string }) => {
  const outer = role(n.outer);
  const result = nestedRadius(outer.px!, n.insetPx);
  return { ...n, outerPx: outer.px!, innerPx: result.px, pass: result.name === n.inner };
});

const values = STEPS.map((s) => s.px);
const expected: number[] = [];
for (let v = 0; v <= Math.max(RULE.maxHalfStepPx, ...RULE.extraPx); v++)
  if (v === 0 || (v <= RULE.maxHalfStepPx && v % RULE.multiplePx === 0) || RULE.extraPx.includes(v)) expected.push(v);

// mirrors the checks in scripts/tokens/radius.mjs
export const CHECKS = [
  { rule: "Primitives are exactly the values the rule allows", detail: `${expected.join(", ")}px and full`, passed: JSON.stringify(values) === JSON.stringify(expected) ? 1 : 0, total: 1 },
  { rule: "Every role points at a different primitive", detail: ROLES.map((r) => `${r.name} → ${r.primitive}`).join(", "), passed: new Set(ROLES.map((r) => r.primitive)).size, total: ROLES.length },
  { rule: "Every nested pair follows the rule", detail: `max(outer − inset, ${NESTED_MIN_PX}px), rounded down`, passed: NESTED.filter((n) => n.pass).length, total: NESTED.length },
];
