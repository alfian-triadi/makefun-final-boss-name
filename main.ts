import { mkdirSync, writeFileSync } from "node:fs";

// Final boss name for the make.fun "Name the Final Boss" competition.
// "Vhalgor" is an invented name (no existing character or franchise), and
// "the Unmade" frames the boss as something that was never fully created —
// a fitting epithet for a final boss that exists outside the world's rules.
// One original name, nothing else.
const name = "Vhalgor, the Unmade";

// Guard: the deliverable must be exactly one boss name — 1–60 characters
// and 1–3 words, with no stray whitespace or extra lines.
const trimmed = name.trim();
const words = trimmed.split(/\s+/);
if (trimmed.length < 1 || trimmed.length > 60) {
  throw new Error(`boss name must be 1-60 characters, got ${trimmed.length}`);
}
if (words.length < 1 || words.length > 3) {
  throw new Error(`boss name must be 1-3 words, got ${words.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", trimmed, "utf8");
