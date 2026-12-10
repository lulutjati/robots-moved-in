// The Robots Moved In: One-Line Joke
// Writes a single-line joke about robots quietly taking over everyday life.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const joke =
  "I knew the robots had moved in when my vacuum started leaving one corner dirty every day — even robots understand job security.";

if (joke.length < 1 || joke.length > 240 || joke.includes("\n")) {
  throw new Error(`gate check failed: ${joke.length} chars`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), joke, "utf8");
console.log(`wrote ${joke.length} chars to ${join(outDir, "entry.txt")}`);
