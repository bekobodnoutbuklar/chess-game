import { mkdir, writeFile } from "node:fs/promises";
import { join } from "node:path";

const outDir = join(process.cwd(), "public", "pieces");
await mkdir(outDir, { recursive: true });

const colors = {
  w: { fill: "#f8fafc", stroke: "#111827", detail: "#111827" },
  b: { fill: "#111827", stroke: "#e5e7eb", detail: "#e5e7eb" },
};

const base = (c) => `
  <ellipse cx="32" cy="55" rx="19" ry="5" fill="${c.fill}" stroke="${c.stroke}" stroke-width="2"/>
  <rect x="17" y="49" width="30" height="6" rx="3" fill="${c.fill}" stroke="${c.stroke}" stroke-width="2"/>
`;

const bodies = {
  p: (c) => `
    <circle cx="32" cy="19" r="7" fill="${c.fill}" stroke="${c.stroke}" stroke-width="2"/>
    <path d="M24 28 Q32 23 40 28 L43 48 H21 Z" fill="${c.fill}" stroke="${c.stroke}" stroke-width="2"/>
    ${base(c)}
  `,
  r: (c) => `
    <path d="M18 13 H24 V19 H28 V13 H36 V19 H40 V13 H46 V28 H18 Z" fill="${c.fill}" stroke="${c.stroke}" stroke-width="2"/>
    <path d="M22 28 H42 L40 48 H24 Z" fill="${c.fill}" stroke="${c.stroke}" stroke-width="2"/>
    ${base(c)}
  `,
  n: (c) => `
    <path d="M20 48 C20 38 24 32 30 28 L26 22 L32 18 L36 24 C44 26 47 34 45 48 Z" fill="${c.fill}" stroke="${c.stroke}" stroke-width="2"/>
    <path d="M30 28 L36 24" fill="none" stroke="${c.stroke}" stroke-width="2" stroke-linecap="round"/>
    <circle cx="35" cy="27" r="1.8" fill="${c.detail}"/>
    ${base(c)}
  `,
  b: (c) => `
    <circle cx="32" cy="14" r="5" fill="${c.fill}" stroke="${c.stroke}" stroke-width="2"/>
    <path d="M32 9 C40 17 42 25 38 32 H26 C22 25 24 17 32 9 Z" fill="${c.fill}" stroke="${c.stroke}" stroke-width="2"/>
    <path d="M32 16 L36 24" fill="none" stroke="${c.detail}" stroke-width="2" stroke-linecap="round"/>
    <path d="M24 32 H40 L42 48 H22 Z" fill="${c.fill}" stroke="${c.stroke}" stroke-width="2"/>
    ${base(c)}
  `,
  q: (c) => `
    <path d="M18 17 L24 30 L28 15 L32 28 L36 15 L40 30 L46 17 L42 38 H22 Z" fill="${c.fill}" stroke="${c.stroke}" stroke-width="2"/>
    <circle cx="18" cy="16" r="2.5" fill="${c.fill}" stroke="${c.stroke}" stroke-width="1.5"/>
    <circle cx="28" cy="14" r="2.5" fill="${c.fill}" stroke="${c.stroke}" stroke-width="1.5"/>
    <circle cx="36" cy="14" r="2.5" fill="${c.fill}" stroke="${c.stroke}" stroke-width="1.5"/>
    <circle cx="46" cy="16" r="2.5" fill="${c.fill}" stroke="${c.stroke}" stroke-width="1.5"/>
    <path d="M24 38 H40 L42 48 H22 Z" fill="${c.fill}" stroke="${c.stroke}" stroke-width="2"/>
    ${base(c)}
  `,
  k: (c) => `
    <path d="M32 7 V18 M27 12 H37" fill="none" stroke="${c.stroke}" stroke-width="3" stroke-linecap="round"/>
    <path d="M19 20 H45 L41 35 H23 Z" fill="${c.fill}" stroke="${c.stroke}" stroke-width="2"/>
    <path d="M24 35 H40 L42 48 H22 Z" fill="${c.fill}" stroke="${c.stroke}" stroke-width="2"/>
    ${base(c)}
  `,
};

for (const [color, c] of Object.entries(colors)) {
  for (const [piece, body] of Object.entries(bodies)) {
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" role="img" aria-label="${color}${piece}">${body(c)}</svg>`;
    await writeFile(join(outDir, `${color}${piece}.svg`), svg, "utf8");
  }
}

console.log("Generated 12 chess piece SVGs.");