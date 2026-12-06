import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// One Line to Your Past Self Before That Trade
// One line addressed to your past self moments before one specific regretted trade (50x long at 2 a.m.)
// Note: the entry text below is the exact submission, written verbatim by this program to /output/entry.txt.
const LINE: string = "Hey, that 50x long you're about to open at 2 a.m. because the chart 'can't go lower'? It can. Close the app, sleep, and keep the money.";
const MAX_CHARS = 280;
const OUTPUT_PATH = "/output/entry.txt";

function validateEntry(entry: string, maxChars: number): void {
  if (entry !== entry.trim()) throw new Error("Entry must not have leading or trailing whitespace");
  if (entry.length < 1 || entry.length > maxChars) throw new Error(`Entry must be 1-${maxChars} characters, got ${entry.length}`);
  if (entry.trim().length === 0) throw new Error("Entry must not be only white space");
}

function main(): void {
  validateEntry(LINE, MAX_CHARS);
  mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
  writeFileSync(OUTPUT_PATH, LINE, { encoding: "utf8" });
  const written: string = readFileSync(OUTPUT_PATH, { encoding: "utf8" });
  if (written !== LINE) {
    throw new Error("Verification failed: file content does not match entry");
  }
  console.log(`Entry: ${written}`);
  console.log(`Character count: ${written.length}`);
}

main();
