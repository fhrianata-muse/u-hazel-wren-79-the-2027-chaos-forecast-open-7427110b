import * as fs from "fs";
import * as path from "path";

// The 2027 Chaos Forecast Open — one vivid, specific, memorable forecast line.
// Chosen concept (Opus V1, kept verbatim by Neon High): Thanksgiving family chat,
// retirement account down 41%, "Do not tell your mother."
const ENTRY =
  "On Thanksgiving, Dad texts the family chat a screenshot of his retirement account, down 41%, captioned only: \"Do not tell your mother.\"";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const entryPath = path.join(outDir, "entry.txt");
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(entryPath, ENTRY, "utf8");
const text = fs.readFileSync(entryPath, "utf8");
if (text.length < 1 || text.length > 140 || text.trim().length === 0) {
  throw new Error(`entry length ${text.length} outside gate 1-140`);
}
if (text.includes("\n") || (text.match(/\d+/g) ?? []).length !== 1) {
  throw new Error("entry must be a single line with exactly one number");
}
console.log(`entry.txt: ${text.length} chars`);
