/**
 * Writes placeholder bottle SVGs to public/images/bottles/<id>.svg.
 * One generic silhouette (faceted glass body, plain cap, blank label) with
 * each product's liquid colour. Replace with the owner's cut-out WebP images
 * later and update the image paths in src/config/products.ts.
 *
 * Run: npm run bottles
 */
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { products } from "../src/config/products.ts";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const outDir = join(root, "public", "images", "bottles");
mkdirSync(outDir, { recursive: true });

/** Mix a #rrggbb colour with black (amount < 0) or white (amount > 0). */
function shade(hex: string, amount: number) {
  const n = parseInt(hex.slice(1), 16);
  const target = amount < 0 ? 0 : 255;
  const t = Math.abs(amount);
  const ch = (v: number) => Math.round(v + (target - v) * t).toString(16).padStart(2, "0");
  return `#${ch((n >> 16) & 255)}${ch((n >> 8) & 255)}${ch(n & 255)}`;
}

function bottleSvg(liquid: string) {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 300" width="400" height="600">
  <defs>
    <linearGradient id="glass" x1="0" x2="1" y1="0" y2="0">
      <stop offset="0" stop-color="#ffffff" stop-opacity="0.55"/>
      <stop offset="0.3" stop-color="#ffffff" stop-opacity="0.12"/>
      <stop offset="0.7" stop-color="#ffffff" stop-opacity="0.08"/>
      <stop offset="1" stop-color="#ffffff" stop-opacity="0.45"/>
    </linearGradient>
    <linearGradient id="liquid" x1="0" x2="1" y1="0" y2="0">
      <stop offset="0" stop-color="${shade(liquid, -0.35)}"/>
      <stop offset="0.28" stop-color="${liquid}"/>
      <stop offset="0.5" stop-color="${shade(liquid, 0.22)}"/>
      <stop offset="0.75" stop-color="${liquid}"/>
      <stop offset="1" stop-color="${shade(liquid, -0.4)}"/>
    </linearGradient>
    <linearGradient id="depth" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stop-color="#ffffff" stop-opacity="0.18"/>
      <stop offset="1" stop-color="#000000" stop-opacity="0.18"/>
    </linearGradient>
    <linearGradient id="cap" x1="0" x2="1" y1="0" y2="0">
      <stop offset="0" stop-color="#0f0d0a"/>
      <stop offset="0.35" stop-color="#4a463c"/>
      <stop offset="0.55" stop-color="#2a2620"/>
      <stop offset="1" stop-color="#0f0d0a"/>
    </linearGradient>
  </defs>
  <!-- cap -->
  <rect x="68" y="22" width="64" height="66" fill="url(#cap)"/>
  <rect x="68" y="22" width="64" height="5" fill="#ffffff" fill-opacity="0.12"/>
  <!-- neck -->
  <rect x="84" y="88" width="32" height="18" fill="#d9d3c4" fill-opacity="0.7"/>
  <rect x="84" y="88" width="32" height="18" fill="url(#glass)"/>
  <!-- faceted glass body -->
  <path d="M56 106 H144 L166 128 V264 L146 284 H54 L34 264 V128 Z" fill="#e6e0d2" fill-opacity="0.55" stroke="#15130f" stroke-opacity="0.28" stroke-width="1"/>
  <!-- liquid -->
  <path d="M60 136 H140 L156 150 V260 L142 274 H58 L44 260 V150 Z" fill="url(#liquid)"/>
  <path d="M60 136 H140 L156 150 V260 L142 274 H58 L44 260 V150 Z" fill="url(#depth)"/>
  <!-- facet edges -->
  <path d="M56 106 L56 284 M144 106 L144 284 M34 128 H166 M34 264 H166" stroke="#ffffff" stroke-opacity="0.35" stroke-width="1" fill="none"/>
  <!-- glass sheen -->
  <path d="M56 106 H144 L166 128 V264 L146 284 H54 L34 264 V128 Z" fill="url(#glass)"/>
  <rect x="62" y="140" width="7" height="122" fill="#ffffff" fill-opacity="0.4"/>
  <rect x="136" y="150" width="3" height="104" fill="#ffffff" fill-opacity="0.25"/>
  <!-- plain label, no text -->
  <rect x="76" y="186" width="48" height="44" fill="#f5f1e8" fill-opacity="0.9"/>
  <rect x="76" y="186" width="48" height="44" fill="none" stroke="#15130f" stroke-opacity="0.2"/>
</svg>
`;
}

for (const p of products) {
  writeFileSync(join(outDir, `${p.id}.svg`), bottleSvg(p.liquid));
  console.log(`wrote ${p.id}.svg (${p.liquid})`);
}
