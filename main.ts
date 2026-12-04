import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const text =
  "SOL closes tomorrow near $128: steady spot ETF inflows and a short squeeze above $124 should carry it, but a daily close back under $121 invalidates the bounce and opens $114.";

if (text.length < 1 || text.length > 300 || text.trim().length === 0) {
  throw new Error("entry text out of gate bounds");
}

const out = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(out, { recursive: true });
writeFileSync(join(out, "entry.txt"), text + "\n", "utf8");
