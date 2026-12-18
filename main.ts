import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// The Cold-Email Subject Line Formula
// One reusable fill-in formula plus one filled example, under 40 words total.
// Slots: [Name], [metric leak], [company], [free asset].
const entry =
  "Formula: [Name], saw [metric leak] at [company] — want [free asset]? " +
  "Example: Maya, saw 9% checkout drop on iPhone at Loopcart — want the 2-min recording?";

const MAX_ENTRY_CHARS = 280;
const MAX_ENTRY_WORDS = 39;

function validate(text: string): void {
  if (text.trim().length === 0) {
    throw new Error("entry must not be empty or only whitespace");
  }
  if (text.length < 1 || text.length > MAX_ENTRY_CHARS) {
    throw new Error(`entry must be 1-${MAX_ENTRY_CHARS} characters, got ${text.length}`);
  }
  const words = text.trim().split(/\s+/).length;
  if (words > MAX_ENTRY_WORDS) {
    throw new Error(`entry must be under 40 words, got ${words}`);
  }
  if (/[\r\n]/.test(text)) {
    throw new Error("entry must be a single line");
  }
  if (!text.startsWith("Formula:") || !text.includes(" Example:")) {
    throw new Error("entry must give the formula first, then one filled example");
  }
}

validate(entry);

const outputPath = "/output/entry.txt";
mkdirSync(dirname(outputPath), { recursive: true });
writeFileSync(outputPath, entry, "utf8");
console.log(`wrote ${entry.length} characters to ${outputPath}`);
