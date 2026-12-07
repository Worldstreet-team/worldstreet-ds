// keeps the registry installable: every item brings the foundation, and block data files have unique names
import { existsSync, readFileSync } from "node:fs";

const FOUNDATION = "https://raw.githubusercontent.com/Worldstreet-team/worldstreet-ds/main/public/r/foundation.json";

export function registry(root) {
  function checks() {
    const results = [];
    const test = (label, pass, detail) => results.push({ label, pass, detail });
    const { items } = JSON.parse(readFileSync(`${root}registry.json`, "utf8"));
    const without = items.filter((i) => !["foundation", "utils"].includes(i.name) && !i.registryDependencies?.includes(FOUNDATION));
    test("every item depends on the foundation", without.length === 0, without.map((i) => i.name).join(", "));
    // a bare name resolves to shadcn's own registry, which would replace the worldstreet cn helper
    const bare = items.filter((i) => i.registryDependencies?.some((d) => !d.startsWith("http")));
    test("no bare registry dependency", bare.length === 0, bare.map((i) => i.name).join(", "));
    // the cli matches imports by file name, so two files called data get crossed
    const paths = items.flatMap((i) => i.files.map((f) => f.path));
    const data = paths.filter((p) => /\/data\.tsx?$/.test(p));
    test("no block file is called data", data.length === 0, data.join(", "));
    const missing = paths.filter((p) => !existsSync(`${root}${p}`));
    test("every registry file exists", missing.length === 0, missing.join(", "));
    const foundation = items.find((i) => i.name === "foundation");
    const shipped = new Set(foundation.files.map((f) => f.path));
    const entry = readFileSync(`${root}foundation/index.css`, "utf8");
    const site = readFileSync(`${root}app/worldstreet.css`, "utf8");
    const imports = (css) => [...css.matchAll(/@import "\.\/([\w-]+)\.css"/g)].map((m) => m[1]);
    test("installed projects import the same styles as the site", JSON.stringify(imports(entry)) === JSON.stringify(imports(site)), imports(entry).join(" "));
    test("every imported style ships in the foundation", imports(entry).every((n) => shipped.has(`app/${n}.css`)));
    return results;
  }
  return { outputs: {}, checks };
}
