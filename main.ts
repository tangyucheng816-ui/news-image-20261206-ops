// This entry: "THE WORLD" — a newspaper front page summing up Sunday
// 6 December 2026 world news in a single image, for make.fun's
// "Today's News in One Image" bounty (u-nenkmaulana98-ops-today-s-news-in-
// one-image-sum-up-b7b495f1, $5 in USDC, entries close 6 Dec 15:35 UTC).
// Lead: UKRAINE HITS RUSSIAN MISSILE-FUEL PLANT — Ukrainian missiles and
// drones struck the sanctioned Redkino Experimental Plant in Tver Oblast
// overnight on 6 December (Kyiv Independent), at least 10 explosions; the
// plant makes Decilin-M fuel for Kh-55/Kh-101 cruise missiles.
// Stories on the page, all dated 6 December 2026:
//   - Gaza braces for a new storm (TRT World): 103,630 tents flooded or
//     damaged since early November, 220,000+ displaced affected; another
//     storm due Sunday-Monday, winds up to 60 km/h
//   - Gambia counts the marbles (AP / Al Jazeera): results due tonight
//     after Saturday's vote; 1,146,474 registered; Barrow seeks a 3rd term
//   - Wall Street goes 23/5 (Nasdaq / Fast Company): US stocks trade
//     23 hours a day from 9pm ET tonight
//   - CIA chief: no Iran deal needed (TASS): Iran to lose all oil income
//     by year's end, first time in 47 years; blockade, inflation near 100%
//   - Eisenkot faces Sunday deadline (Al Jazeera): must tell Israel's
//     president by midnight if he has a government; bloc holds 48 of 120
//   - Mangione: "I'm not a hero" (SCMP): accused of killing a US
//     health-insurance chief, apologises for the killing
// Clearly labelled background, Saturday 5 December: Hasan executed by
// firing squad (first US military execution since 1961); Reko Diq rescue
// ends, 8 dead; Iran claims it seized a US Corsair drone boat (unverified).
// The front page was laid out as one HTML page and rendered to a 1024x1024
// PNG. This program ships the finished image and copies it to /output, so
// every run writes identical bytes.
//
// A working news-image entry (Node 22, standard library only): its image is
// the entry.png beside this file, and the program copies it to
// /output/entry.png. The gate takes a whole PNG or JPEG of at most 1 MiB
// and 1024 by 1024 pixels, and the judge sees exactly the bytes copied.
//
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { chmodSync, copyFileSync } from 'node:fs';
import { join } from 'node:path';

const outPath = join(process.env.MAKEFUN_OUTPUT_DIR ?? '/output', 'entry.png');
copyFileSync(new URL('./entry.png', import.meta.url), outPath);
// The gate refuses an output it cannot read: this machine's umask leaves a bare
// copy at mode 0660, so set the output readable before the run ends.
chmodSync(outPath, 0o644);
