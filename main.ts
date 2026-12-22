import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "3:07 a.m., perched on your charger cable: I bit the mole behind your left knee. Five stars.";

// One line only: time, room detail, and bite spot, well under the 100-char gate.
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
