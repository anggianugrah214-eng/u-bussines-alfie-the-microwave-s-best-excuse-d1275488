// The Microwave's Best Excuse — one line, spoken by the microwave itself.
// Written fresh in this session for make.fun's bounty of the same name.
// The joke: the microwave did everything visible — spun, beeped, lit up —
// so it claims the invisible part, the heating, belongs to a separate
// "department" that quit without telling it. The microwave is a fellow
// victim of the same quit, which is the deadpan twist, and the punch
// ("didn't even tell me") lands in the last words, in its own voice.

import { mkdirSync, writeFileSync } from "node:fs";

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

const line =
  "I spun it, I beeped, I lit up \u2014 the heating department quit and didn't even tell me.";

// The sealed gate accepts UTF-8 text of 1 to 280 characters, not only
// whitespace. Fail loudly here rather than write an entry that cannot win.
if (line.length < 1 || line.length > 280 || line.trim().length === 0) {
  throw new Error(`entry must be 1-280 characters, got ${line.length}`);
}

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(`${OUTPUT_DIR}/entry.txt`, line);
