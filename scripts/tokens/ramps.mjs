// regenerates the primitive ramps in tokens/color.tokens.json from the anchors in its $extensions
import { readFileSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { hexToOklch, fitChroma, oklchToHex, round } from "./color-math.mjs";

const file = fileURLToPath(new URL("../../tokens/color.tokens.json", import.meta.url));
const doc = JSON.parse(readFileSync(file, "utf8"));
const cfg = doc.$extensions["ws.ramps"];
const { steps, envelope } = cfg;
const [hiL, loL] = cfg.lightness;
const anchorIndex = steps.indexOf(cfg.anchorStep);
const ups = steps.slice(0, anchorIndex);
const downs = steps.slice(anchorIndex + 1);

const token = (L, C, H, hex) => ({
  $type: "color",
  $value: { colorSpace: "oklch", components: [L, C, H], hex },
});

for (const [name, ramp] of Object.entries(cfg.ramps)) {
  const [L0, C0, H0] = hexToOklch(ramp.anchor);
  const ladder = {};
  ups.forEach((s, i) => (ladder[s] = hiL - (hiL - L0) * (i / ups.length) ** 1.15));
  downs.forEach((s, i) => (ladder[s] = L0 - (L0 - loL) * ((i + 1) / downs.length) ** 0.95));
  const out = {};
  for (const s of steps) {
    const t = steps.indexOf(s) - anchorIndex;
    let L = ladder[s];
    let H =
      (H0 + (t < 0 ? (ramp.drift[0] * -t) / anchorIndex : (ramp.drift[1] * t) / downs.length) + 360) % 360;
    let C = ramp.neutral ? C0 * (0.5 + 0.5 * envelope[s]) : C0 * envelope[s] * ramp.chroma;
    if (s === cfg.anchorStep) [L, C, H] = [L0, C0, H0];
    C = fitChroma(L, C, H);
    out[s] = token(round(L, 4), round(C, 4), round(H, 2), oklchToHex(L, C, H));
  }
  for (const [s, [L, C]] of Object.entries(ramp.fixed ?? {})) {
    const [, c0, h] = out[s].$value.components;
    const c = C ?? c0;
    out[s] = token(L, c, h, oklchToHex(L, c, h));
  }
  doc.ws.color[name] = out;
}

// a platform's identity is the 500 of its ramp
for (const p of Object.values(doc.ws.platform)) p.$value = doc.ws.color[p.$extensions["ws.platform"].ramp][cfg.anchorStep].$value;

writeFileSync(file,JSON.stringify(doc, null, 2) + "\n");
console.log(`ramps: wrote ${Object.keys(cfg.ramps).length} ramps to tokens/color.tokens.json`);
