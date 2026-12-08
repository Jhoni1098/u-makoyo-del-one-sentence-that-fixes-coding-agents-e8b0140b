// One Sentence That Fixes Coding Agents.
// Writes a single paste-ready system-prompt line to /output/entry.txt
// and validates it against the competition gate before finishing.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "Ship the smallest change that makes the failing test pass; name what each extra line is for before you add it.";

const MAX_CHARS = 200;

function fail(message) {
  console.error(`ERROR: ${message}`);
  process.exit(1);
}

if (ENTRY.length === 0) fail("entry is empty");
if (ENTRY.length > MAX_CHARS) {
  fail(`entry is ${ENTRY.length} characters, over the ${MAX_CHARS} limit`);
}
if (ENTRY.trim() !== ENTRY) fail("entry has leading or trailing whitespace");
if (/\n|\r/.test(ENTRY)) fail("entry must be a single line");
if (!ENTRY.endsWith(".")) fail("entry must end with a full stop");
if (ENTRY.slice(0, -1).includes(".")) {
  fail("entry must be one sentence, not several");
}
if (/  /.test(ENTRY)) fail("entry contains a double space");

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
console.log(`Wrote ${ENTRY.length}-character entry to /output/entry.txt`);
