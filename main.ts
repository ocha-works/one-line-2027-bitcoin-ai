// One honest, checkable line about Bitcoin and AI agents in 2027.
// The claim pairs custody with use: an agent may end up holding a real
// bitcoin reserve while still doing almost none of its everyday paying
// in BTC, because working capital wants a stable unit of account.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const prediction =
  "40% chance: by 31 Dec 2027 an AI agent will hold at least 10 BTC no human can move, yet under 5% of agent-to-agent payments will use BTC—agents will save in bitcoin, spend in stablecoins.";

function checkGate(text: string): void {
  // Count code points, not UTF-16 units, so the em dash counts once
  // the same way a character-based gate would count it.
  const characters = [...text].length;
  if (text.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
  if (text !== text.trim()) {
    throw new Error("entry must not carry leading or trailing space");
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  if (characters < 1 || characters > 200) {
    throw new Error(`entry must be 1-200 characters, got ${characters}`);
  }
}

checkGate(prediction);

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "out";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), prediction + "\n", "utf8");
console.log(`wrote ${prediction.length} characters to ${join(outputDir, "entry.txt")}`);
