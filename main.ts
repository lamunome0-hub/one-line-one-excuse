import { mkdirSync, writeFileSync } from "node:fs";

// Variant C: the stock "more polish" excuse, turned back on itself —
// the polish itself is what stopped the game from shipping.
const ENTRY = "We polished the game so hard it saw its own reflection, got stage fright, and now refuses to leave the studio until it feels pretty enough to be played.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
