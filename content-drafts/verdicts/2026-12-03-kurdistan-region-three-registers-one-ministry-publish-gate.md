# Publish gate — `2026-12-01-kurdistan-region-three-registers-one-ministry` · cell 8 · 2026-12-03

**Edition 06's THIRTEENTH piece, and the FIRST piece served on 2026-12-03.** The flag was the only cell it
owed. It was held deliberately, twice on 2026-12-02, by two runs that had already met that day's floor three
times over — a fourth ship on 12-02 would have left this board **empty** this morning. *A ship withheld on a
day already met is a ship banked for the day that follows, and it is the only form of banking the directive
permits: the piece was gate-ready and the day was covered, so the cost of waiting was zero and the cost of
not waiting was a dark 12-03.*

**ZERO RED GATES, and this is the second consecutive flip to manage it.** Georgia on 12-02 was the first,
Iraq the second, and this is the third — three in a row, after a stretch in which four of five flips red two
or three gates each. The cause is the same in all three and it is not luck: **the bill was measured at cell
6, paid at cell 7 and PROVED on a flags-flipped scratch tree before the flag was anywhere near moving.**

## A. The eight cells

| Cell | Artefact | Date |
|---|---|---|
| 1 Editor's brief | `content-drafts/briefs/2026-12-01-kurdistan-region-three-registers-one-ministry-brief.md` — commissioned out of the Iraq row's own cell 4, not out of a slate or a door sweep | 2026-12-01 |
| 2 EN draft | `content-drafts/drafts/2026-12-01-kurdistan-region-three-registers-one-ministry.md` | 2026-12-01 |
| 3 Editor's five-test verdict | `content-drafts/verdicts/2026-12-01-kurdistan-region-three-registers-one-ministry.md` — **PASS with two repairs in-run** | 2026-12-01 |
| 4 AR composition | `content-drafts/drafts/2026-12-01-kurdistan-region-three-registers-one-ministry-ar.md` | 2026-12-01 |
| 5 Arabic Editor's gate | `content-drafts/verdicts/ar/2026-12-01-kurdistan-region-three-registers-one-ministry-arabic-gate.md` — **APPROVED WITH NO CORRECTION REQUIRED, the first such gate in Edition 06**, `34 of 34` quoted spans verified verbatim at a second desk | 2026-12-02 |
| 6 Verifier | `content-drafts/verdicts/2026-12-01-kurdistan-region-three-registers-one-ministry-verification.md` — **PASS with two corrections**, both applied in-run, plus one addition and one flip cost measured | 2026-12-02 |
| 7 Still + og card + pair placed held + **bill paid and proved** | `web/public/stills/`, `web/public/og/`, `web/src/content/**` at `approved: false` | 2026-12-02 |
| 8 The flag | **this document** | 2026-12-03 |

## B. The five standing checks

1. **Editor, Arabic and Verifier verdicts on file** — all three, and the Arabic gate is the one to name:
   **APPROVED WITH NO CORRECTION REQUIRED**, the only such gate this edition has produced in thirteen
   pieces. It verified `34 of 34` quoted spans a day after compose, across all three language trees and the
   search endpoint, with three register byte counts reproducing to the digit — and it found a **third
   orthographic variant the composer had not claimed**, the Kurdish tree writing its own government's name
   with U+06A9 KEHEH in one place and U+0643 KAF in another. That was handed to the Editor as a scope
   question and **not edited into the body**, which is the right disposal: the piece reports an
   inconsistency in the Arabic tree, and a second one in the Kurdish tree is either a new section or a new
   row, not a widened sentence.

2. **Hero still and share card on disk, and LOOKED AT rather than assumed** (the 2026-08-18 rule). Both
   were re-read independently at this gate, and the still's geometry was **re-derived by arithmetic from the
   dates the register prints rather than trusted**:

   - `web/public/stills/…svg` — **3,427 bytes, 19 `<line>` elements, ZERO `<text>`**, `viewBox="0 0 1200 600"`,
     one kiln-orange reference.
   - The declared scale is 1 January 2022 → 1 January 2027 over x 160 → 1040, which is **880 px for 1,826
     days, 0.481927 px per day.** Every one of the **seven ticks** was recomputed from that scale and every
     one lands where the file puts it: Kurdish `2026-04-10 → 911.81`, `2025-12-22 → 859.28`,
     `2025-09-08 → 808.67`; Arabic `2022-10-23 → 302.17`, `2022-10-18 → 299.76`, `2022-04-11 → 208.19`;
     English `2022-05-16 → 225.06`. The orange upright stands **686.75 px** to the right of the English
     rule's only tick, which is the dek's *2026, 2022 and 2022* drawn to scale. **A drawing that declares
     its scale can be checked by arithmetic, and this one was, at a desk that did not draw it.**
   - `web/public/og/…png` — **1,491 bytes**, 1200×600, bit depth 4, colour type 3, **five chunks (IHDR,
     PLTE, pHYs, IDAT, IEND) and every CRC correct**, a 16-entry palette holding the exact paper-cream
     `(250,250,247)` and the orange quantised to `(216,79,42)`, one unit off `#D94F2A` in red — recorded at
     cell 7 against the population (15 of 58 served cards carry the accent exactly) and not chased here.

3. **`npm run build` exit 0, and on the FIRST attempt with the flags already flipped** (the binding earned
   by the UAE flip: the gates that matter at cell 8 cannot see cell 7). All 28 postbuild assertions plus
   **all 12 build-job gates** green locally, so the local gate set is the deploy's gate set.

   The three flip-sensitive gates came back at exactly the numbers the cell-7 scratch tree predicted:

   ```
   OK    qa_annotation_figures   4,309 annotation quantities over 59 approved pieces
   CLEAN qa_claim_registers      405 cited registers, every one with a dated observation
   CLEAN qa_citation_identity    283 quotation-bearing registers, every one with a dated reading
   ```

   **405 and 283 are the Iraq flip's own two totals, unmoved**, because this piece's five `gov.krd` URLs
   were swept by Iraq's cell-7 emits hours earlier. *Two pieces from one register pay that bill once and the
   second inherits it* — the only flip of this edition to cost the archive gates nothing at all.

4. **Held-slug leak: the assertion is INVERTED, per the 2026-08-09 rule, because the corpus state changed.**
   `grep -rl '^approved: false' web/src/content/articles{,-ar}` returns **0 files** — there is no held piece
   left in the collection, so the held-mode sweep would now pass vacuously and was replaced by the positive
   checks it never ran:

   ```
   dist/articles/2026-12-01-kurdistan-region-three-registers-one-ministry      built
   dist/ar/articles/2026-12-01-kurdistan-region-three-registers-one-ministry   built
   dist/stills/…svg · dist/og/…png                                            served
   sitemap: both URLs present, each with the other as its hreflang alternate
   feeds:   3 occurrences in dist/rss.xml and 3 in dist/ar/rss.xml
   qa_census: served 181 · sitemap 180 · article pages 118 · approved 118 / held 0
   ```

5. **Reciprocal rails derived at cell 8 from this piece's OWN FINAL `related:`** (the 2026-11-27 amendment),
   not from cell 1's list. Five rails, all five shipped. **ONE edge written and FOUR declined at the cap:**

   | Target | Its rails | Edge |
   |---|---|---|
   | `2026-12-01-iraq-pisa-2025-one-table-of-fourteen` | 5 → 6 | **written, both editions** |
   | `2026-05-28-iraq-mosul-library` | 6 | declined at the cap |
   | `2026-11-26-jordan-pisa-2025-counts-from-2022` | 6 | declined at the cap |
   | `2026-11-28-mongolia-pisa-2025-second-cycle` | 6 | declined at the cap |
   | `2026-11-27-uzbekistan-pisa-2025-only-in-students` | 6 | declined at the cap |

   **The Mosul decline is the interesting one and it is one day old.** The 12-01 ledger recorded that the
   Mosul library's `related:` stood *at 5 of 6 and can take the reciprocal* — and it is at 6 this morning,
   because the **Iraq PISA piece took that sixth slot when it shipped on 12-02.** The note was true when it
   was written and the thing that falsified it was this operation's own next ship. *A statement about spare
   capacity in another piece's rails is a statement about work in flight, and it goes stale at the speed of
   the work — the 12-02 lesson, met here in a table instead of a clause.*

## C. What this flip cost, counted

**Nothing at the gates, and the bill was 13 rows paid the day before.** 61 annotation quantities in 24
distinct tokens, 13 owing provenance, all 13 written by hand with the register and clause each was read
from — verified present on disk at this gate by reading
`agents/stats/annotation-figures.json` rather than by quoting the sentence that said so. **Exactly ONE of
the 13 is a figure about education and it is the register's own**, inside a headline quoted verbatim. Over
four pieces classified this way, #114's yield is **11 of 97, 11.3%**.

*The Brunei flip of 12-02 cost three red gates on a bill two artefacts called pre-paid; Georgia, Iraq and
now this one cost zero on bills that were measured, paid and tested in that order. The edition has run the
experiment three times in the affirmative and once in the negative, and the result is not in doubt.*

## D. One thing the register does that this gate will not hide

The network `--emit` reads `https://gov.krd/moe-en/` as **`partial`**: three of its four quoted tokens are
in the served bytes and the fourth, `Sorry, you have been blocked`, is not — because it is the Cloudflare
interstitial this register serves to an **unnamed** client, quoted in the annotation beside the 403 that
carries it, while the instrument fetched the 200. **No edit was made to turn that row green.** A
citation-identity row is keyed by URL and the whole subject of this piece is that one address serves more
than one document. The `--check` half, which is what gates, asserts coverage and is CLEAN.

## E. Verdict

**SHIP.** All eight cells closed, build green on the first attempt with the flags flipped, every gate green,
held count zero, both pages and both assets served, sitemap and feeds carrying the pair, one reciprocal rail
written and four declined at the cap with the declines recorded.

*Edition 06: thirteen of six. Day eight of the directive's floor, met on all eight.*
