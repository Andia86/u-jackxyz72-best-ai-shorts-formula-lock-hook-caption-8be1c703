// Entry for "Best AI Shorts Formula (Lock, Hook, Caption)":
// a timed 30-second short formula, hook to payoff:
// cold open, loop question, caption lock, re-hook, fix, tally, loop back.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  '0-2s: phone 3:07AM by lit terminal; text+VO "I slept. My AI kept clicking." Loop: on what? Caps: 1 word, Montserrat 900, 60% down, yellow nums = proof. 7s re-hook "tx 41 failed", 15s fix, 23s tally, 28s back to 3:07 CapCut 9:16 30fps; ElevenLabs 1.1x.';

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, line, "utf8");
