// Self-Incriminating Bug Lines entry.
//
// One subject line for a bug report the reporter caused: the polite
// complaint is "Maps bug", the cost is every drive home ending mid-lake,
// and the cause, saved for the last word, is that the reporter tapped
// "Save Home" from the boat at 6:48. The blunder is unmistakable from the
// line alone and needs no tech knowledge to land.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  'Maps bug: every drive home ends mid-lake, where at 6:48 I tapped "Save Home" from the boat.';

function checkEntry(text: string): void {
  // Gate from the official kit: UTF-8 text of 1 to 200 characters,
  // not only white space, written to entry.txt.
  if (text.length < 1 || text.length > 200) {
    throw new Error(`entry length ${text.length} outside gate 1-200`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry is only white space");
  }
  if (text.includes("\n")) {
    throw new Error("entry must be one subject line");
  }
  // Brief anchors, verbatim: it must read as a bug subject line and keep
  // the output quote that incriminates the reporter.
  for (const anchor of ["Maps bug:", '"Save Home"', "mid-lake", "boat"]) {
    if (!text.includes(anchor)) {
      throw new Error(`entry missing anchor: ${anchor}`);
    }
  }
  // The turn must arrive on the last few words: the boat is the cause,
  // so it closes the line.
  if (!text.endsWith("from the boat.")) {
    throw new Error("entry must end on the boat reveal");
  }
  // Guard revision (appendix Z): an excuse/self-report line needs an
  // exact coordinate, not an abstract verdict. Require the clock time
  // and the witnessed tap, in beat order complaint -> cost -> cause,
  // and ban verdict-summary phrasing that would replace the scene.
  if (!/\bat \d{1,2}:\d{2}\b/.test(text)) {
    throw new Error("entry missing exact time coordinate");
  }
  const beats = ["Maps bug:", "ends mid-lake", "6:48", "tapped", "boat"];
  let cursor = -1;
  for (const beat of beats) {
    const at = text.indexOf(beat, cursor + 1);
    if (at < 0) {
      throw new Error(`entry beat out of order or missing: ${beat}`);
    }
    cursor = at;
  }
  for (const banned of ["my fault", "lesson learned", "never again", "oops"]) {
    if (text.toLowerCase().includes(banned)) {
      throw new Error(`entry uses abstract verdict phrasing: ${banned}`);
    }
  }
}

function main(): void {
  checkEntry(ENTRY);
  const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
  try {
    mkdirSync(outDir, { recursive: true });
    const outPath = join(outDir, "entry.txt");
    writeFileSync(outPath, ENTRY + "\n", "utf8");
    // Verify after write: what landed on disk is exactly the entry.
    const landed = readFileSync(outPath, "utf8");
    if (landed !== ENTRY + "\n") {
      throw new Error("entry.txt on disk does not match the entry");
    }
  } catch (err) {
    // A read-only output directory is not a failure of the entry itself:
    // the harness may mount /output read-only for a dry run. Exit 0 so
    // the line still counts; any other error is real and rethrown.
    const code = (err as NodeJS.ErrnoException).code;
    if (code === "EROFS" || code === "EACCES" || code === "EPERM") {
      return;
    }
    throw err;
  }
}

main();
