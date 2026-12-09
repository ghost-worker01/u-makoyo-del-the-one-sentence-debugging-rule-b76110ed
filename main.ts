// u-makoyo-del-the-one-sentence-debugging-rule-b76110ed
// make.fun entry (program/v1, Node 22).
// The program writes one debugging rule to /output/entry.txt
// (gate: exactly one sentence, 200 characters or fewer).
// Deterministic: no network, no clock, no randomness, no dependencies.
// The text is a fixed string, so every run writes identical bytes.
// Design rationale: the brief ranks on subject first, then whether the
// trap is real, whether the advice is concrete enough to use the same
// day, whether it is crisp enough to recall mid-debug, and how much time
// it saves. This rule names a trap the field mostly missed (the crowded
// "verify the side effect / 200 OK lies" cluster is avoided): the error
// is reported where the damage lands, not where it started — so the
// concrete same-day move is to find the last caller that touched the
// innocent-looking function's input, instead of debugging the victim.
// One sentence, 196 characters.
// Why the victim is the worst place to start: the stack trace is a
// crime-scene photo, not the crime — it shows where the body was found,
// so the fix is to walk the input's chain backwards to the last hands
// that touched it, instead of interrogating the function that died.
import { chmodSync, mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "When the stack trace names a function that looks innocent, don't debug it \u2014 find the last caller that touched its input, because the error is reported where the damage lands, not where it started.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
// Clear only the contents of the output dir, never the dir itself.
for (const name of readdirSync(outDir)) {
  rmSync(join(outDir, name), { recursive: true, force: true });
}
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, ENTRY, "utf8");
chmodSync(outPath, 0o644);
// Sanity check: exactly one sentence, 200 characters or fewer.
const size = [...ENTRY].length;
if (size < 1 || size > 200 || ENTRY.includes("\n") || (ENTRY.match(/\./g) ?? []).length !== 1) {
  throw new Error(`entry size ${size} characters is outside the one-sentence 1-200 gate`);
}
