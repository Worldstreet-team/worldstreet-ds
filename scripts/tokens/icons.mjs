// checks the icon rules in tokens/README.md (Icons) across components/, app/ and lib/
import { readFileSync, readdirSync, statSync } from "node:fs";

const OTHER_LIBRARIES = ["lucide-react", "react-icons", "@heroicons/react", "@tabler/icons-react", "@radix-ui/react-icons"];
const WEIGHTS = ["regular", "duotone", "fill", "light", "bold", "thin"];

function files(dir, out = []) {
  for (const name of readdirSync(dir)) {
    const path = `${dir}/${name}`;
    if (statSync(path).isDirectory()) files(path, out);
    else if (/\.(tsx|ts)$/.test(name)) out.push(path);
  }
  return out;
}

export function icons(root) {
  function checks() {
    const results = [];
    const test = (label, pass, detail) => results.push({ label, pass, detail });
    const all = ["components", "app", "lib"].flatMap((d) => files(`${root}${d}`));
    const other = [], untyped = [], thin = [], boldLarge = [], thinXs = [], lightSmall = [], stroke = [], duotoneGlyph = [];
    let tags = 0;
    for (const file of all) {
      const src = readFileSync(file, "utf8");
      const rel = file.slice(root.length);
      for (const lib of OTHER_LIBRARIES) if (src.includes(`"${lib}"`) || src.includes(`'${lib}'`)) other.push(`${rel} (${lib})`);
      const names = [...src.matchAll(/import\s*\{([^}]*)\}\s*from\s*["']@phosphor-icons\/react(?:\/ssr)?["']/g)]
        .flatMap((m) => m[1].split(",").map((s) => s.trim()).filter((s) => s && !s.startsWith("type ")));
      for (const name of names) {
        for (const m of src.matchAll(new RegExp(`<${name}\\b((?:[^>"'{}]|"[^"]*"|'[^']*'|\\{[^{}]*\\})*)/?>`, "g"))) {
          tags++;
          const attrs = m[1];
          const at = `${rel}: <${name}>`;
          const weight = attrs.match(/weight=(?:"(\w+)"|\{([^}]*)\})/);
          if (!weight) { untyped.push(at); continue; }
          const used = weight[1] ? [weight[1]] : WEIGHTS.filter((w) => weight[2].includes(`"${w}"`) || weight[2].includes(`'${w}'`));
          const xs = /size-glyph-xs\b/.test(attrs);
          const glyph = /size-glyph-(xs|sm)\b/.test(attrs);
          if (/strokeWidth/.test(attrs)) stroke.push(at);
          if (used.includes("thin")) thin.push(at);
          if (used.includes("bold") && !xs) boldLarge.push(at);
          if (xs && used.some((w) => ["regular", "duotone", "light"].includes(w))) thinXs.push(at);
          if (glyph && used.some((w) => ["duotone", "light"].includes(w))) duotoneGlyph.push(at);
          if (used.includes("light") && !/size-icon-(lg|xl|2xl)\b/.test(attrs)) lightSmall.push(at);
        }
      }
    }
    // phosphor draws on a 256 grid: thin 8, light 12, regular and duotone 16, bold 24 units
    test("no other icon library is imported (phosphor only)", other.length === 0, other.join(", "));
    test(`every phosphor icon sets a weight (${tags} tags)`, untyped.length === 0, untyped.join(", "));
    test("no strokeWidth on phosphor icons (the weight sets the stroke)", stroke.length === 0, stroke.join(", "));
    test("no thin weight", thin.length === 0, thin.join(", "));
    test("12px glyphs are bold or fill (regular would be a 0.75px stroke)", thinXs.length === 0, thinXs.join(", "));
    test("bold is only used at 12px (size-glyph-xs)", boldLarge.length === 0, boldLarge.join(", "));
    test("glyph sizes (under 20px) are never duotone or light", duotoneGlyph.length === 0, duotoneGlyph.join(", "));
    test("light is only used at 32px and up (size-icon-lg and larger)", lightSmall.length === 0, lightSmall.join(", "));
    return results;
  }
  return { outputs: {}, checks };
}
