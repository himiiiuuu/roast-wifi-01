import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// A no-mercy roast of our own Wi-Fi: full bars and zero courage, streaming
// fine in the hallway and dying the moment you sit down — a router with
// stage fright and a grudge. Concrete, specific, one line: the bars lie,
// the hallway works, the chair is where the signal goes to die.
// The gate needs 1-180 characters of UTF-8 text, one line.
const line =
  "Our Wi-Fi has full bars and zero courage: it streams fine in the hallway, then dies the moment I sit down, like a router with stage fright and a grudge.";

if (line.length < 1 || line.length > 180) {
  throw new Error(`entry must be 1-180 characters, got ${line.length}`);
}
if (/[\r\n]/.test(line)) {
  throw new Error("entry must be a single line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "out";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
