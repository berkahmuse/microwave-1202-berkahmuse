// The Microwave's Best Excuse — one line, in the appliance's own voice.
// The joke: it quit heating long ago; the spin is pure workplace theatre
// performed for the fridge, the only coworker watching.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const excuse =
  "I stopped heating years ago — I only keep spinning so the fridge thinks I still have a job.";

mkdirSync("/output", { recursive: true });
if (excuse.length > 280 || excuse.includes("\n")) {
  throw new Error("excuse breaks the 280-char one-line gate");
}
writeFileSync("/output/entry.txt", excuse, "utf8");
if (readFileSync("/output/entry.txt", "utf8") !== excuse) {
  throw new Error("entry.txt readback mismatch");
}
console.log(`entry.txt: ${excuse.length} chars, readback ok`);
