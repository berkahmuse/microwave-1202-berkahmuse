// The Microwave's Best Excuse — one line, in the appliance's own voice.
// The joke: it quit heating long ago; the spin is pure workplace theatre
// performed for the fridge, the only coworker watching.
import { mkdirSync, writeFileSync } from "node:fs";

const excuse =
  "I stopped heating years ago — I only keep spinning so the fridge thinks I still have a job.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", excuse, "utf8");
console.log(`entry.txt: ${excuse.length} chars`);
