import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Your Fridge's Worst Advice: one line of terrible advice a smart
// home device gives its owner, 280 characters or fewer.
const entry =
  "That yoghurt expired three Tuesdays ago, but expiry dates are a suggestion and you are braver than the label. Eat it standing up, like a scientist.";

// No trailing newline: the gate counts every character, and the advice
// has to fit in one line with nothing extra attached.
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
console.log(`Wrote entry (${entry.length} chars) to ${join(outDir, "entry.txt")}`);
