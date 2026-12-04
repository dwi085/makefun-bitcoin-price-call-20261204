// Bitcoin Price Call: One Number, One Case
// Writes a single BTC/USD forecast for 21:00 WIB (14:00 UTC) 5 December 2026
// to /output/entry.txt. Deterministic, no network at run time: the price call
// and its reasoning are constants fixed at build time from live market data
// checked on 4 Dec 2026 (BTC ~$52,600, Finnhub/Binance snapshot 03:31 UTC,
// after a -10.5% flush from ~$59,600 to a ~$50,900 low on NSA quantum-warning
// headlines, with $2.6B of liquidations).

import { mkdirSync, writeFileSync } from "node:fs";

const OUT_DIR = "/output";
const OUT_FILE = "/output/entry.txt";

// The forecast: $54,200 is the 38% retracement of the $59,600 -> $50,900
// flush. Buyers held the $50,900 low and price steadied near $52,600, so a
// partial bounce toward the retracement level is the base case; the stated
// risk is fresh quantum headlines breaking $50,900 toward $49,500.
const ENTRY =
  "BTC/USD $54,200 at 21:00 WIB 5 Dec 2026. " +
  "The NSA quantum-warning flush cut BTC 10.5% in a day " +
  "($59,600 to $50,900, $2.6B liquidated); buyers held $50,900 and price " +
  "steadied near $52,600, so a 38% retracement of the drop is $54,200. " +
  "Risk: headlines break $50,900 toward $49,500.";

// Gate self-check (mirrors the sealed scorer: 1-280 chars, not only
// whitespace, and the entry must carry a specific price, the target time,
// and reasoning). Fail loudly instead of writing a bad entry.
if (ENTRY.length < 1 || ENTRY.length > 280 || ENTRY.trim().length === 0) {
  throw new Error(`entry is ${ENTRY.length} characters, outside the 1-280 gate`);
}
for (const must of ["$54,200", "21:00 WIB 5 Dec 2026", "38% retracement"]) {
  if (!ENTRY.includes(must)) {
    throw new Error(`entry is missing required element: ${must}`);
  }
}

mkdirSync(OUT_DIR, { recursive: true });
writeFileSync(OUT_FILE, ENTRY, "utf8");
console.log(`wrote ${OUT_FILE} (${ENTRY.length} characters)`);
