import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry: string =
  "Monday ate my alarm: my cat sat on my phone at 6:59, snoozed it with one paw, then demanded breakfast like she had just saved me from a house fire.";

const outputDir: string = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

if (entry.includes("\n") || entry !== entry.trim()
    || entry.length < 1 || entry.length > 160) {
  throw new Error(`Entry must be one line of at most 160 characters; got ${entry.length}.`);
}

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), entry + "\n", "utf8");
console.log(entry);
console.error(`Character count: ${entry.length} (limit 160, one line).`);
