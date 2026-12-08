// ai-shorts-formula — writes one repeatable AI Shorts formula to /output/entry.txt.
//
// The formula locks the three things that decide whether a 30-second faceless
// Short holds a viewer: the first-two-seconds hook, the caption system, and
// the retention beat map — applied beat by beat to the example Short
// "I Let My AI Farm a Testnet While I Slept", with the tool chain and exact
// settings needed to rerun it tomorrow.
//
// Node 22.18+ runs this file as-is (type stripping). Standard library only,
// no network, no environment reads, fully deterministic: the same bytes out
// on every run.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

// The formula. 279 characters, inside the competition's 1-280 gate.
// HOOK: exact 0-2 s template (frame, first line, open loop).
// CAPTIONS: word-by-word, font, highlight rule, placement.
// BEATS: the example Short's beats, a named 15 s re-hook, and a payoff
// that hands tomorrow's Short its question (the series carry).
// Tool chain + exact settings close it out so it reruns tomorrow.
const FORMULA =
  "HOOK 0-2s: alarm 06:00, balance up overnight — 'My AI traded while I slept.' " +
  "CAPTIONS: word-by-word Anton, yellow on numbers, lower third. " +
  "BEATS: 02:00/03:30/05:00 one line each; re-hook 15s 'it broke'; " +
  "payoff: balance now + tomorrow's question. CapCut+TTS, 1.5s cuts, 1080x1920.";

const OUTPUT_PATH = "/output/entry.txt";
const MIN_CHARS = 1;
const MAX_CHARS = 280;

function main(): void {
  const text = FORMULA;

  // Gate: the entry must be 1-280 characters and not only whitespace.
  if (text.length < MIN_CHARS || text.length > MAX_CHARS) {
    throw new Error(
      `formula is ${text.length} characters, outside the ${MIN_CHARS}-${MAX_CHARS} gate`,
    );
  }
  if (text.trim().length === 0) {
    throw new Error("formula is only whitespace");
  }

  // Guard: every part the judge's brief requires must be present, so a
  // typo can never silently ship a formula missing a lock.
  const requiredParts = [
    "HOOK 0-2s:", // hook template: opening frame, first line, open loop
    "CAPTIONS:", // caption system: mode, font, highlight rule, placement
    "BEATS:", // retention map: beats, named re-hook, payoff
    "re-hook", // named re-hook point
    "payoff:", // ending that pays off the loop into the next Short
    "CapCut", // tool chain: caption + cut tool
    "1.5s cuts", // exact cut setting
    "1080x1920", // exact frame setting
  ];
  for (const part of requiredParts) {
    if (!text.includes(part)) {
      throw new Error(`formula is missing required part: ${part}`);
    }
  }

  // Guard: the text must survive a UTF-8 round trip unchanged, so the
  // scorer's character count (not a byte count) is what we validated.
  const roundTripped = new TextDecoder("utf-8", { fatal: true }).decode(
    new TextEncoder().encode(text),
  );
  if (roundTripped !== text) {
    throw new Error("formula is not clean UTF-8 text");
  }

  mkdirSync("/output", { recursive: true });
  writeFileSync(OUTPUT_PATH, text, "utf8");

  // Read it back and confirm the written bytes are exactly the formula.
  const written = readFileSync(OUTPUT_PATH, "utf8");
  if (written !== text) {
    throw new Error("read-back mismatch: /output/entry.txt differs from the formula");
  }
}

main();
