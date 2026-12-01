// checks the hover rules in tokens/README.md (Hover): gray, never the brand tint, and visible on the surface it sits on
import { readFileSync, readdirSync, statSync } from "node:fs";
import { contrast } from "./color-math.mjs";

// hover fill -> the surface it is used on; each pair must be visibly different in every theme
const PAIRS = [
  { hover: "surface-hover", on: "bg-canvas", where: "page and cards" },
  { hover: "surface-strong", on: "surface-elevated", where: "menus, selects, sheets, popovers" },
];
const MIN_STEP = 1.2;

function files(dir, out = []) {
  for (const name of readdirSync(dir)) {
    const path = `${dir}/${name}`;
    if (statSync(path).isDirectory()) files(path, out);
    else if (/\.(tsx|ts)$/.test(name)) out.push(path);
  }
  return out;
}

export function hover(root) {
  const color = JSON.parse(readFileSync(`${root}tokens/color.tokens.json`, "utf8"));
  const ramps = color.ws.color;
  const hexOf = (v) => {
    if (v.startsWith("#")) return v.toUpperCase();
    const m = v.match(/^\{ws\.color\.([a-z]+)\.(\d+)\}$/);
    return ramps[m[1]][m[2]].$value.hex;
  };

  function checks() {
    const results = [];
    const test = (label, pass, detail) => results.push({ label, pass, detail });
    for (const [theme, set] of Object.entries(color.theme))
      for (const p of PAIRS) {
        const ratio = contrast(hexOf(set[p.hover].$value), hexOf(set[p.on].$value));
        test(`${theme}: ${p.hover} on ${p.on} (${p.where}) is at least ${MIN_STEP}:1`, ratio >= MIN_STEP, `${ratio.toFixed(2)}:1`);
      }
    // the brand tint marks state (selected, current), never hover or keyboard highlight
    const gold = [];
    for (const file of ["components", "app"].flatMap((d) => files(`${root}${d}`))) {
      const src = readFileSync(file, "utf8");
      for (const m of src.matchAll(/(?:hover|data-\[highlighted\]|focus|data-\[state=open\]):(?:bg|text)-brand-(?:bg-subtle|text)\b/g))
        gold.push(`${file.slice(root.length)}: ${m[0]}`);
    }
    test("no hover or highlight uses the brand tint", gold.length === 0, gold.join(", "));
    return results;
  }
  return { outputs: {}, checks };
}
