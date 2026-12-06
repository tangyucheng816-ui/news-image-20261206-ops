// This entry: "THE WORLD" — a newspaper front page summing up Sunday
// 6 December 2026 world news in a single image, EVENING EDITION, for
// make.fun's "Today's News in One Image" bounty (u-nenkmaulana98-ops-today-
// s-news-in-one-image-sum-up-b7b495f1, $5 in USDC, entries close 6 Dec
// 15:35 UTC). Rebuilt fresh in this evening session from the morning
// edition: same lead, updated with the day's developments.
// Lead: UKRAINE HITS RUSSIAN MISSILE-FUEL PLANT — Ukrainian missiles and
// drones struck the sanctioned Redkino Experimental Plant in Tver Oblast
// overnight on 6 December (Kyiv Independent), at least 10 explosions; the
// plant makes Decilin-M fuel for Kh-55/Kh-101 cruise missiles. Tver's
// governor said the fire was put out and no one was hurt (Reuters);
// Russia said its defences downed 417 drones across 13 regions.
// Stories on the page, all dated 6 December 2026:
//   - Israel kills Hamas military chief (AP / Reuters / Al Jazeera):
//     Nafez Sabih, fifth chief of the wing since October 2023, killed in
//     a pre-dawn Gaza City strike; six dead including two children
//   - Barrow leads as Gambia counts (3News / Seneweb): 21 of 53
//     constituencies declared, Barrow 110,759 votes (55.6%) to Darboe's
//     55,547; final result expected tonight after Saturday's marble vote
//   - Five tankers ablaze in Hormuz (Gulf News / Times of Israel):
//     IRGC says five tankers hit by explosions and fire; UKMTO confirms
//     vessels struck off Fujairah; the claims are unverified
//   - Gaza braces for a new storm (Anadolu / Al Quds): Civil Defence
//     took 3,537 distress calls since Wednesday; 12 camps fully flooded
//     Friday night; another storm due Sunday-Monday, winds up to 60 km/h
//   - Wall Street goes 23/5 (Nasdaq / Fast Company): US stocks trade
//     23 hours a day from 9pm ET tonight
//   - Eisenkot: "I have a government" (Al Jazeera / Times of Israel):
//     six lawmakers defect to Yashar, level with Likud on 27 seats;
//     Eisenkot expected to tell President Herzog tonight he has formed
//     a government, without seeking an extension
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
