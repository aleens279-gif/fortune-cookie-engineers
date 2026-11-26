// Fortune Cookie Funnies for Engineers — writes one line to /output/entry.txt
// Gate: 112 chars (max 120), one line, no trailing newline. Verified by running node main.ts.
// Twist: a one-character fix that costs three days of explanation.
import { mkdirSync, writeFileSync } from "node:fs";

const PARTS = [
  "You will soon fix a bug",
  "by changing one character,",
  "then spend three days",
  "explaining why that",
  "character mattered.",
];

const LINE = PARTS.join(" ");

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
