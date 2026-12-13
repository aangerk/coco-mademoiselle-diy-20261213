import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY = `Inspired-by Coco Mademoiselle — Sunday Citrus Rose (10 ml)
Kit: 1 tsp vodka, small jar, teaspoon, coffee filter, 10 ml dark spray bottle.
Top: 6 drops orange oil + 4 drops bergamot oil.
Heart: 3 drops rose oil + 3 drops jasmine oil + 2 drops lychee cordial*.
Base: 2 drops patchouli + 2 drops vetiver + 1 drop vanilla + 2 drops white musk.
1) Vodka in jar. Add base, heart, top; swirl 10 sec.
2) Rest 2 hrs, sniff; add 1 drop rose or orange if wanted.
3) Filter into bottle. Spray skin/cloth; lasts 4-6 hrs, deepens overnight.
*Lychee cordial is my twist: juicy lift, no fresh fruit. Original inspired-by blend — tune drops, keep ratios.`;

function selfCheck(text: string): void {
  const chars = [...text].length;
  if (chars < 1 || chars > 800) {
    throw new Error(`gate failed: ${chars} chars outside 1-800`);
  }
  if (!text.trim()) throw new Error("gate failed: whitespace only");
  const need = ["orange", "bergamot", "rose", "jasmine", "lychee", "patchouli", "vetiver", "vanilla", "musk"];
  const low = text.toLowerCase();
  for (const n of need) {
    if (!low.includes(n)) throw new Error(`missing public note: ${n}`);
  }
  if (!text.includes("Inspired-by")) throw new Error("missing inspired-by framing");
  for (const s of ["1)", "2)", "3)", "drops"]) {
    if (!low.includes(s)) throw new Error(`missing beginner step/quantity marker: ${s}`);
  }
}

selfCheck(ENTRY);

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
