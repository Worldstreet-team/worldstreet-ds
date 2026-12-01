import tokens from "@/tokens/spacing.tokens.json";

type Dimension = { value: number; unit: string };
type RoleToken = { $type: "dimension"; $value: string; $description: string; $extensions?: { "ws.responsive"?: Record<string, string> } };

export const SURFACES = ["app", "marketing"] as const;
export type Surface = (typeof SURFACES)[number];

const cfg = tokens.$extensions["ws.space"];
const space = tokens.ws.space as Record<string, { $value: Dimension }>;
const surfaces = tokens.surface as unknown as Record<Surface, Record<string, RoleToken>>;
const remPx = (d: Dimension) => d.value * (d.unit === "rem" ? 16 : 1);

export const BASE_PX = remPx(cfg.base);
export const RULE: { maxPx: number; multiplePx: number }[] = cfg.rule;
export const EXCEPTIONS: { step: string; px: number; reason: string }[] = cfg.exceptions;
export const MIN_TARGET_PX: number = cfg.minTargetPx;
export const COARSE_TARGET_PX: number = cfg.coarseTargetPx;
export const BREAKPOINTS = Object.entries(cfg.breakpoints).map(([name, d]) => ({ name, px: remPx(d as Dimension) }));
export const MAX_PX = RULE[RULE.length - 1].maxPx;

const bandOf = (px: number) => RULE.findIndex((r, i) => px > (i ? RULE[i - 1].maxPx : 0) && px <= r.maxPx);

// mirrors the scale rule in scripts/tokens/spacing.mjs
export const isValid = (px: number) => px === 0 || (bandOf(px) >= 0 && px % RULE[bandOf(px)].multiplePx === 0);

export const SCALE = Object.entries(space).map(([step, t]) => {
  const px = remPx(t.$value);
  const band = bandOf(px);
  return {
    step,
    px,
    rem: t.$value.value,
    band,
    multiple: band >= 0 ? RULE[band].multiplePx : null,
    halfStep: px % 8 !== 0,
    utility: `p-${step}`,
  };
});

const VALID = SCALE.map((s) => s.px);

// nearest valid value; a tie goes to the multiple of 8, then the larger; non-zero never becomes 0
export function roundToStep(input: number): { px: number; step: string } {
  const a = Math.abs(input);
  if (a > 0 && a < 2) return { px: 1, step: "px" };
  let best = a === 0 ? 0 : VALID[1];
  for (const v of VALID) {
    if (a !== 0 && v === 0) continue;
    const d = Math.abs(v - a);
    const db = Math.abs(best - a);
    const v8 = v % 8 === 0;
    const b8 = best % 8 === 0;
    if (d < db || (d === db && (v8 && !b8 || (v8 === b8 && v > best)))) best = v;
  }
  return { px: best, step: String(best / BASE_PX) };
}

const stepOf = (ref: string) => ref.match(/^\{ws\.space\.(\d+)\}$/)?.[1] ?? ref;
const pxOf = (ref: string) => remPx(space[stepOf(ref)].$value);

export type RoleValue = { base: number; at: { breakpoint: string; minPx: number; px: number }[] };

const resolve = (t: RoleToken): RoleValue => ({
  base: pxOf(t.$value),
  at: Object.entries(t.$extensions?.["ws.responsive"] ?? {}).map(([bp, ref]) => ({
    breakpoint: bp,
    minPx: BREAKPOINTS.find((b) => b.name === bp)!.px,
    px: pxOf(ref),
  })),
});

export const ROLES = Object.keys(surfaces.app).map((name) => ({
  name,
  use: surfaces.app[name].$description,
  cssVar: `--ws-space-${name}`,
  app: resolve(surfaces.app[name]),
  marketing: resolve(surfaces.marketing[name]),
}));
export const role = (name: string) => ROLES.find((r) => r.name === name)!;

// the value a role has at a viewport width
export const valueAt = (v: RoleValue, width: number) =>
  v.at.filter((a) => width >= a.minPx).reduce((px, a) => a.px, v.base);

export const CONTAINERS = Object.entries(tokens.container).map(([name, t]) => ({
  name,
  px: remPx(t.$value as Dimension),
  use: t.$description,
  utility: `max-w-${name}`,
}));

export const fmtRole = (v: RoleValue) =>
  [String(v.base), ...v.at.map((a) => `${a.px} from ${a.minPx}`)].join(", ");

// the proximity ladder: each level of grouping is at least minRatio x the level inside it
const prox = cfg.proximity as { minRatio: number; ladder: string[]; exceptions: Record<string, string> };
export const PROXIMITY_MIN_RATIO = prox.minRatio;
export const PROXIMITY = SURFACES.flatMap((surface) =>
  prox.ladder.map((name, i) => {
    const px = role(name)[surface].base;
    const inner = i ? role(prox.ladder[i - 1])[surface].base : null;
    const ratio = inner ? px / inner : null;
    const exception = prox.exceptions[name] ?? null;
    return { surface, name, px, ratio, exception, pass: ratio === null || (exception ? px > inner! : ratio >= prox.minRatio) };
  }),
);

// mirrors the checks in scripts/tokens/spacing.mjs
export const CHECKS = [
  {
    rule: `Each proximity level is at least ${prox.minRatio}× the level inside it`,
    detail: `${prox.ladder.join(" → ")}, both surfaces; exceptions must still be larger`,
    passed: PROXIMITY.filter((p) => p.ratio !== null && p.pass).length,
    total: PROXIMITY.filter((p) => p.ratio !== null).length,
  },
  {
    rule: "Primitives are exactly the values the scale rule allows",
    detail: `${SCALE.length} values from 0 to ${MAX_PX}px`,
    passed: (() => {
      const expected: number[] = [];
      for (let px = 0; px <= MAX_PX; px++) if (isValid(px)) expected.push(px);
      return JSON.stringify(expected) === JSON.stringify(VALID) ? 1 : 0;
    })(),
    total: 1,
  },
  {
    rule: `Every step equals step × ${BASE_PX}px`,
    detail: `--spacing stays ${cfg.base.value}${cfg.base.unit}, so leading-<n> keeps working`,
    passed: SCALE.filter((s) => s.px === Number(s.step) * BASE_PX).length,
    total: SCALE.length,
  },
  {
    rule: "Every role value is on the scale",
    detail: "Both surfaces, every breakpoint",
    passed: ROLES.flatMap((r) => SURFACES.flatMap((s) => [r[s].base, ...r[s].at.map((a) => a.px)])).filter(isValid).length,
    total: ROLES.flatMap((r) => SURFACES.flatMap((s) => [r[s].base, ...r[s].at.map((a) => a.px)])).length,
  },
  {
    rule: "Every container is a multiple of 8px",
    detail: CONTAINERS.map((c) => `${c.name} ${c.px}px`).join(", "),
    passed: CONTAINERS.filter((c) => c.px % 8 === 0).length,
    total: CONTAINERS.length,
  },
];
