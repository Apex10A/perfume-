/**
 * Writes placeholder bottle SVGs into public/images/bottles/.
 * One original, generic silhouette for every scent; only the liquid colour changes.
 * Run with: npm run bottles
 *
 * When real cut-out photos arrive, drop them in the same folder and update
 * the image paths in src/config/products.ts. This script is then no longer needed.
 */
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { discoverySet, products, vialImage } from "../src/config/products.ts";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const outDir = join(root, "public", "images", "bottles");
mkdirSync(outDir, { recursive: true });

const gold = `
    <linearGradient id="gold" x1="0" x2="1" y1="0" y2="0">
      <stop offset="0" stop-color="#8a6424"/>
      <stop offset=".35" stop-color="#e9c578"/>
      <stop offset=".55" stop-color="#c9973f"/>
      <stop offset="1" stop-color="#6e4e1a"/>
    </linearGradient>`;

/** Full-size bottle: 400 x 600 viewBox, transparent background. */
function bottleSvg(liquid: string, label: string) {
  // Chamfered body: a faceted rectangle with cut corners.
  const body = "120,206 280,206 326,252 326,522 280,568 120,568 74,522 74,252";
  const inner = "134,226 266,226 304,264 304,510 266,548 134,548 96,510 96,264";
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 600" role="img" aria-label="${label}">
  <defs>${gold}
    <linearGradient id="liquid" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stop-color="${liquid}" stop-opacity=".78"/>
      <stop offset="1" stop-color="${liquid}" stop-opacity="1"/>
    </linearGradient>
    <linearGradient id="shade" x1="0" x2="1" y1="0" y2="0">
      <stop offset="0" stop-color="#000" stop-opacity=".35"/>
      <stop offset=".3" stop-color="#000" stop-opacity="0"/>
      <stop offset=".75" stop-color="#000" stop-opacity="0"/>
      <stop offset="1" stop-color="#000" stop-opacity=".45"/>
    </linearGradient>
    <clipPath id="body"><polygon points="${body}"/></clipPath>
  </defs>

  <!-- glass -->
  <polygon points="${body}" fill="#ffffff" fill-opacity=".08"/>
  <!-- liquid -->
  <g clip-path="url(#body)">
    <rect x="60" y="262" width="280" height="320" fill="url(#liquid)"/>
    <rect x="60" y="262" width="280" height="6" fill="#fff" fill-opacity=".25"/>
    <rect x="60" y="200" width="280" height="380" fill="url(#shade)"/>
  </g>
  <!-- facets -->
  <polygon points="${inner}" fill="none" stroke="#fff" stroke-opacity=".22" stroke-width="2"/>
  <g stroke="#fff" stroke-opacity=".16" stroke-width="2">
    <line x1="120" y1="206" x2="134" y2="226"/><line x1="280" y1="206" x2="266" y2="226"/>
    <line x1="326" y1="252" x2="304" y2="264"/><line x1="326" y1="522" x2="304" y2="510"/>
    <line x1="280" y1="568" x2="266" y2="548"/><line x1="120" y1="568" x2="134" y2="548"/>
    <line x1="74" y1="522" x2="96" y2="510"/><line x1="74" y1="252" x2="96" y2="264"/>
  </g>
  <polygon points="${body}" fill="none" stroke="#fff" stroke-opacity=".45" stroke-width="2.5"/>
  <!-- highlights -->
  <path d="M106 262 L106 500" stroke="#fff" stroke-opacity=".5" stroke-width="7" stroke-linecap="round"/>
  <path d="M122 270 L122 330" stroke="#fff" stroke-opacity=".3" stroke-width="3" stroke-linecap="round"/>
  <!-- plain label, no text -->
  <rect x="146" y="372" width="108" height="78" rx="3" fill="#f3e9d7" fill-opacity=".92"/>
  <rect x="152" y="378" width="96" height="66" rx="2" fill="none" stroke="#c9973f" stroke-width="1.5"/>

  <!-- neck + collar -->
  <rect x="172" y="176" width="56" height="32" fill="url(#gold)"/>
  <rect x="164" y="170" width="72" height="10" rx="2" fill="url(#gold)"/>
  <!-- cap -->
  <path d="M152 170 L152 74 Q152 54 172 54 L228 54 Q248 54 248 74 L248 170 Z" fill="url(#gold)"/>
  <rect x="152" y="138" width="96" height="6" fill="#5a3f14" fill-opacity=".45"/>
  <path d="M168 66 L168 158" stroke="#fff" stroke-opacity=".45" stroke-width="5" stroke-linecap="round"/>
</svg>
`;
}

/** Small decant vial: 120 x 400 viewBox. */
function vialSvg(liquid: string, label: string) {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 400" role="img" aria-label="${label}">
  <defs>${gold}
    <clipPath id="tube"><rect x="34" y="118" width="52" height="262" rx="26"/></clipPath>
  </defs>
  <rect x="34" y="118" width="52" height="262" rx="26" fill="#fff" fill-opacity=".1"/>
  <g clip-path="url(#tube)">
    <rect x="30" y="170" width="60" height="220" fill="${liquid}"/>
    <rect x="30" y="170" width="60" height="4" fill="#fff" fill-opacity=".3"/>
  </g>
  <rect x="34" y="118" width="52" height="262" rx="26" fill="none" stroke="#fff" stroke-opacity=".5" stroke-width="2"/>
  <path d="M46 140 L46 350" stroke="#fff" stroke-opacity=".45" stroke-width="5" stroke-linecap="round"/>
  <rect x="30" y="20" width="60" height="104" rx="8" fill="url(#gold)"/>
  <rect x="30" y="96" width="60" height="5" fill="#5a3f14" fill-opacity=".45"/>
  <path d="M42 32 L42 90" stroke="#fff" stroke-opacity=".45" stroke-width="4" stroke-linecap="round"/>
</svg>
`;
}

for (const p of products) {
  const file = join(root, "public", p.images.bottle);
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, bottleSvg(p.liquid, p.images.alt));
  console.log("wrote", p.images.bottle);
}

// Neutral gold vial for the discovery set, plus one per included scent for the fan.
writeFileSync(join(root, "public", discoverySet.images.vial), vialSvg("#c9973f", discoverySet.images.alt));
console.log("wrote", discoverySet.images.vial);
for (const id of discoverySet.includes) {
  const p = products.find((x) => x.id === id)!;
  const path = vialImage(id);
  writeFileSync(join(root, "public", path), vialSvg(p.liquid, `Sample vial of ${p.name}`));
  console.log("wrote", path);
}
