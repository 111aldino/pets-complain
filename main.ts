import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const text = `She bought me a heated orthopedic bed for my "senior joints," then got offended I sleep in its shipping box like I pay rent there.`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), text, "utf8");
