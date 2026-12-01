// Last Words at 1 Percent — the phone's own farewell as its battery hits 1%.
// Writes one line (1-200 chars) to /output/entry.txt, deterministic.
// Angle: a veteran phone's deathbed confession — no charger-begging, no
// promises to be good; the punchline is the case, a true phone detail.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "1%. I survived 4,000 charges, three drops and one toilet — and I'm dying with one secret: the case was a lie. I never liked it.";

// Gate guard: the sealed scorer requires 1-200 non-blank UTF-8 characters.
if (ENTRY.length < 1 || ENTRY.length > 200 || ENTRY.trim().length === 0) {
  throw new Error(`entry length ${ENTRY.length} outside 1-200`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, ENTRY, "utf8");
