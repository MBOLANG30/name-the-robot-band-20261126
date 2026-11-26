// Name the Robot Band — make.fun entry (u-motasimfuad-name-the-robot-band-1ffc6a74).
// Writes one funny robot-band name plus its hit-song line to entry.txt.
// The line was picked by judging 10 self-written candidates head-to-head.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "DJ Roomba and the Dust Bunnies \u2014 hit single 'Suck It Up' cleaned up the charts, then ate the drummer.";

function main(): void {
  // Gate: the sealed scorer needs UTF-8 text of 1 to 200 characters,
  // not only white space, on a single line. Keep the check strict here.
  if (LINE.length < 1 || LINE.length > 199) {
    throw new Error(`entry length ${LINE.length} is outside 1-199 characters`);
  }
  if (LINE.trim().length === 0) {
    throw new Error("entry must not be blank");
  }
  if (LINE.includes("\n") || LINE.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
  // Never delete the output folder itself (the grader mounts it);
  // only create it if missing and write the file inside it.
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, LINE, "utf8");
  // Read back and re-check: the file on disk must be exactly the gated line.
  const written = readFileSync(outPath, "utf8");
  if (written !== LINE) {
    throw new Error("entry.txt on disk does not match the gated line");
  }
}

main();
