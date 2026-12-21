// Text From Dad — one line a dad fires back at his kid.
//
// The brief: at most 160 characters, unmistakable dad humor,
// bluntness or unsolicited advice, landing in a single text with
// no second line needed. So the program validates hard, then
// writes exactly one line to entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

interface EntryRules {
  maxChars: number;
  maxWords: number;
}

// The gate is 160 characters; hold the line a little under it so
// it still reads like a text, not a paragraph wearing a costume.
const RULES: EntryRules = { maxChars: 160, maxWords: 30 };

// The line. A dad does not say "drive safe" — he has already been
// out in the driveway checking the car, and the inspection report
// doubles as the life advice nobody asked for. The twist is that
// the one thing running low is the one thing he cannot top off.
const line =
  "I checked your car: gas full, oil fine, tires good. Only thing running low is your life choices, and I can't top those off for you.";

function measure(text: string): { chars: number; words: number } {
  return {
    chars: text.length,
    words: text.trim() === "" ? 0 : text.trim().split(/\s+/).length,
  };
}

function enforceRules(text: string, rules: EntryRules): void {
  const { chars, words } = measure(text);
  if (chars === 0 || text.trim() === "") throw new Error("entry is empty");
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry must be exactly one line");
  }
  if (chars > rules.maxChars) throw new Error(`too many chars: ${chars}`);
  if (words > rules.maxWords) throw new Error(`too many words: ${words}`);
}

const entry = line.trim().replace(/\s+/g, " ");
enforceRules(entry, RULES);
if (!entry.endsWith(".")) throw new Error("dad ends with a full stop");
if (entry.includes("  ")) throw new Error("entry has double spacing");
// The joke needs both halves: the driveway inspection report and
// the one gauge dad cannot refill. If either goes missing in an
// edit, refuse to write anything at all.
for (const marker of ["gas full, oil fine, tires good", "running low is your life choices"]) {
  if (!entry.includes(marker)) {
    throw new Error(`entry lost its twist: missing "${marker}"`);
  }
}
// No throat-clearing, no emoji, no "lol": a real dad typed this
// with one thumb and meant every word of it.
if (/[\u{1F300}-\u{1FAFF}]/u.test(entry)) throw new Error("dad does not emoji");
if (/\blol\b/i.test(entry)) throw new Error("dad does not lol");

const dir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(dir, { recursive: true });
writeFileSync(join(dir, "entry.txt"), entry + "\n", "utf8");

const stats = measure(entry);
console.log(`dad has spoken: ${stats.chars} chars, ${stats.words} words`);
