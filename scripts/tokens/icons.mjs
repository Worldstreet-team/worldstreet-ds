// checks the icon rules in tokens/README.md (Icons) across components/, app/ and lib/
import { readFileSync, readdirSync, statSync } from "node:fs";

const LIBRARY = "@worldstreet/icons";
const OTHER_LIBRARIES = ["reicon-react", "@phosphor-icons/react", "lucide-react", "react-icons", "@heroicons/react", "@tabler/icons-react", "@radix-ui/react-icons"];
// reicon and phosphor props; this set fills with data-filled and never changes its line
const FOREIGN_PROPS = /\b(weight|strokeWidth)=/;
// a plain Star is fine for ratings; these are the sparkle and magic family
const SPARKLE = /Sparkle|Magic|Wand|^Stars\d*Icon$/;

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
    const other = [], renamed = [], foreign = [], sparkles = [], unlabelled = [];
    let tags = 0;
    for (const file of all) {
      const src = readFileSync(file, "utf8");
      const rel = file.slice(root.length);
      // only real import statements, not the import shown inside a docs string
      for (const lib of OTHER_LIBRARIES) if (new RegExp(`^(import|\\} from)[^\\n]*["']${lib}(/[^"']*)?["']`, "m").test(src)) other.push(`${rel} (${lib})`);
      const names = [...src.matchAll(new RegExp(`^import\\s*\\{([^}]*)\\}\\s*from\\s*["']${LIBRARY}["']`, "gm"))]
        .flatMap((m) => m[1].split(",").map((s) => s.trim()).filter((s) => s && !s.startsWith("type ")));
      for (const spec of names) {
        const [, name, local] = spec.match(/^(\w+)(?: as (\w+))?$/) ?? [];
        if (SPARKLE.test(name ?? "")) sparkles.push(`${rel}: ${name}`);
        // every export already ends in Icon, so a second name only hides which icon it is
        if (local) renamed.push(`${rel}: ${spec}`);
        for (const m of src.matchAll(new RegExp(`<${local ?? name}\\b((?:[^>"'{}]|"[^"]*"|'[^']*'|\\{(?:[^{}]|\\{[^{}]*\\})*\\})*)/?>`, "g"))) {
          tags++;
          if (FOREIGN_PROPS.test(m[1])) foreign.push(`${rel}: <${local ?? name}>`);
          // the icon sets aria-hidden unless it gets label, so aria-label alone is never read
          if (/\baria-label=/.test(m[1])) unlabelled.push(`${rel}: <${local ?? name}>`);
        }
      }
    }
    test(`no other icon library is imported (${LIBRARY} only)`, other.length === 0, other.join(", "));
    test("no sparkle or magic icons, AI features included", sparkles.length === 0, sparkles.join(", "));
    test("icons are imported under their own <Name>Icon name", renamed.length === 0, renamed.join(", "));
    test(`no weight or strokeWidth on an icon; selected is data-filled (${tags} tags)`, foreign.length === 0, foreign.join(", "));
    test("a named icon uses label, not aria-label", unlabelled.length === 0, unlabelled.join(", "));
    return results;
  }
  return { outputs: {}, checks };
}
