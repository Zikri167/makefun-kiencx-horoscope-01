import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// One deterministic line: Scorpio the investigator hunts an author, and
// git blame — which names authors — points back at the reader's past self.
const entry =
  "Scorpio: you will spend Thursday hunting the author of that haunted module, and git blame will end at your desk, dated three years ago.";

// Fail loudly rather than write an entry the 1–159 character gate refuses.
if (entry.length < 1 || entry.length > 159 || entry.trim() === "") {
  throw new Error(`entry out of gate: ${entry.length} characters`);
}

const OUTPUT_PATH = "/output/entry.txt";
mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
writeFileSync(OUTPUT_PATH, entry, "utf8");
