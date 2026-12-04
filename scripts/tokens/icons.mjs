// checks the icon rules in tokens/README.md (Icons) across components/, app/ and lib/
import { readFileSync, readdirSync, statSync } from "node:fs";

const OTHER_LIBRARIES = ["@phosphor-icons/react", "lucide-react", "react-icons", "@heroicons/react", "@tabler/icons-react", "@radix-ui/react-icons"];
const WEIGHTS = ["Outline", "Filled"];
// a plain Star is fine for ratings; these are the sparkle and magic family
const SPARKLE = /Sparkle|Magic|Wand|^Stars\d*$/;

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
    const other = [], unaliased = [], badWeight = [], thinXs = [], strokeElsewhere = [], sparkles = [];
    let tags = 0;
    for (const file of all) {
      const src = readFileSync(file, "utf8");
      const rel = file.slice(root.length);
      // only real import statements, not the import shown inside a docs string
      for (const lib of OTHER_LIBRARIES) if (new RegExp(`^(import|\\} from)[^\\n]*["']${lib}(/[^"']*)?["']`, "m").test(src)) other.push(`${rel} (${lib})`);
      const names = [...src.matchAll(/^import\s*\{([^}]*)\}\s*from\s*["']reicon-react["']/gm)]
        .flatMap((m) => m[1].split(",").map((s) => s.trim()).filter((s) => s && !s.startsWith("type ")));
      // the gallery passes icons around as values, so it imports them by their own names
      const gallery = rel.endsWith("IconGallery.tsx");
      for (const spec of names) {
        const [, name, local] = spec.match(/^(\w+)(?: as (\w+))?$/) ?? [];
        if (SPARKLE.test(name ?? "")) sparkles.push(`${rel}: ${name}`);
        // reicon names like Card, Link and Search collide with components, so every import is aliased
        if (!gallery && local !== `${name}Icon`) unaliased.push(`${rel}: ${spec}`);
        for (const m of src.matchAll(new RegExp(`<${local ?? name}\\b((?:[^>"'{}]|"[^"]*"|'[^']*'|\\{(?:[^{}]|\\{[^{}]*\\})*\\})*)/?>`, "g"))) {
          tags++;
          const attrs = m[1];
          const at = `${rel}: <${local ?? name}>`;
          const weight = attrs.match(/weight=(?:"(\w+)"|\{([^}]*)\})/);
          const used = !weight ? [] : weight[1] ? [weight[1]] : [...weight[2].matchAll(/["'](\w+)["']/g)].map((q) => q[1]);
          if (used.some((w) => !WEIGHTS.includes(w))) badWeight.push(at);
          const xs = /size-glyph-xs\b/.test(attrs);
          const stroke = /strokeWidth=\{2\}/.test(attrs);
          if (xs && !stroke && !used.includes("Filled")) thinXs.push(at);
          if (/strokeWidth/.test(attrs) && !(xs && stroke)) strokeElsewhere.push(at);
        }
      }
    }
    test("no other icon library is imported (reicon only)", other.length === 0, other.join(", "));
    test("no sparkle or magic icons, AI features included", sparkles.length === 0, sparkles.join(", "));
    test("every reicon import is aliased as <Name>Icon", unaliased.length === 0, unaliased.join(", "));
    test(`weights are only ${WEIGHTS.join(" or ")} (${tags} tags)`, badWeight.length === 0, badWeight.join(", "));
    test("12px outline glyphs set strokeWidth={2} (1.5 would draw 0.75px)", thinXs.length === 0, thinXs.join(", "));
    test("strokeWidth is only used for 12px glyphs", strokeElsewhere.length === 0, strokeElsewhere.join(", "));
    return results;
  }
  return { outputs: {}, checks };
}
