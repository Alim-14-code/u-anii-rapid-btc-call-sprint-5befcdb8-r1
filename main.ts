// Rapid BTC Call Sprint — writes one committed BTC price call to entry.txt.
// Read: after the sharp drop below $46,000 (BTC down ~13% in a day, ~19% in a
// week), the $44,500 flush liquidated the leveraged longs — that wipe-out is
// the signal, not the noise. Spot buyers stepping in under $45,000 point to a
// fast snap-back toward $48,000 within 48 hours: one single, checkable sentence.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Bitcoin snaps back to $48,000 within 48 hours: the $44,500 flush just liquidated the leveraged longs, and spot buyers are already stepping in under $45,000.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });

// Self-gate: the gate scorer requires UTF-8 text of 1-160 chars, not only
// whitespace. A call that is too long, empty, or blank fails the gate and is
// never judged, so refuse to write it instead of shipping a bad artifact.
const len = [...ENTRY].length;
if (len < 1 || len > 160 || ENTRY.trim().length === 0) {
  console.error(`entry invalid: ${len} chars`);
  process.exit(1);
}

writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
console.log(`wrote entry.txt (${ENTRY.length} chars)`);
