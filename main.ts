// ETH Tomorrow: Sharpest Price Call Wins $3
// Entry: a short, deterministic ETH forecast for 6 Dec 2026.
// Writes the forecast text to $OUTPUT_DIR/entry.txt (default /output).
// No network, no randomness, no file reads - fully deterministic.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry = `ETH closes tomorrow at $1,262.

ETH lost $1,300 - the round number that anchored it all week - late in Friday's session, flipping support to resistance. The dip-buyers who defended that level are now trapped longs, and stop orders cluster just below $1,300: each push lower triggers forced selling that feeds the next leg down toward the $1,250 liquidity pocket, with no fresh bid stepping in above $1,300.

Invalidation: a 4-hour close back above $1,320. A reclaim of $1,300 would show the break was a fake-out, not a cascade.`;

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
