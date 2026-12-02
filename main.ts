import { mkdirSync, writeFileSync } from "node:fs";

// Final boss name for the make.fun "Name the Final Boss" competition.
// One original name, nothing else.
const name = "Vhalgor, the Unmade";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", name, "utf8");
