// One honest line, in the wallet's own voice — the morning after payday.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "I'm down to $2.83 and a bus token because at 12:04 a.m. you bought $240 'investment' sneakers, then paid $61 to rush-ship socks for shoes still in the box.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), entry + "\n", "utf8");
