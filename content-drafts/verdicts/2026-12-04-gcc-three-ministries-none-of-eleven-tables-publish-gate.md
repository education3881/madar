# Publish gate — `2026-12-02-gcc-three-ministries-none-of-eleven-tables` · cell 8 · 2026-12-04

**Edition 06's FOURTEENTH piece, and the FIRST piece served on 2026-12-04.** The flag was the only cell it
owed. It was held deliberately by the 2026-12-03 morning content run — on a day the Kurdistan row had
already met the floor — **and this gate is the second consecutive execution of a ship banked one day
ahead.** Kurdistan was held on 12-02 to cover 12-03; this was held on 12-03 to cover 12-04. *Two days
running, a gate-ready piece covered the next morning rather than a commission, and the only reason that
was available is that a previous run wrote the hold down in the artefact the next run reads first.*

**ZERO RED GATES on the first build with the flags already flipped, and this is the FOURTH consecutive
flip to manage it.** Georgia, Iraq and Kurdistan were the first three. The cause is the same in all four
and it is not luck: **the bill was measured at cell 6, paid at cell 7 and PROVED on a flags-flipped
scratch tree before the flag was anywhere near moving.** The experiment that Brunei ran in the negative
on 12-02 — three red gates on a bill two artefacts called pre-paid — has now been run four times in the
affirmative and the result is not in doubt.

## A. The eight cells

| Cell | Artefact | Date |
|---|---|---|
| 1 Editor's brief | `content-drafts/briefs/2026-12-02-gcc-three-of-six-none-of-eleven-brief.md` — commissioned because the board was ONE deep against a floor of three | 2026-12-02 |
| 2 EN draft | `content-drafts/drafts/2026-12-02-gcc-three-ministries-none-of-eleven-tables.md` | 2026-12-02 |
| 3 Editor's five-test verdict | `content-drafts/verdicts/2026-12-02-gcc-three-ministries-none-of-eleven-tables.md` — **PASS with two repairs in-run, the first of which cost the piece its TITLE and its SLUG** | 2026-12-02 |
| 4 AR composition | `content-drafts/drafts/2026-12-02-gcc-three-ministries-none-of-eleven-tables-ar.md` — 1,646 words, ratio 0.93 | 2026-12-02 |
| 5 Arabic Editor's gate | `content-drafts/verdicts/ar/2026-12-02-gcc-three-ministries-none-of-eleven-tables-arabic-gate.md` — **APPROVED with three corrections, the first being this piece's own chrome lesson turned on its own count** | 2026-12-02 |
| 6 Verifier | `content-drafts/verdicts/2026-12-02-gcc-three-ministries-none-of-eleven-tables-verification.md` — **PASS with three corrections and one addition**; Oman's read population widened from 862 to 1,265 pages | 2026-12-03 |
| 7 Still + og card + pair placed held + **bill measured, paid and proved** | `web/public/stills/`, `web/public/og/`, `web/src/content/**` at `approved: false` | 2026-12-03 |
| 8 The flag | **this document** | 2026-12-04 |

## B. The five standing checks

1. **Editor, Arabic and Verifier verdicts on file** — all three. The one to name at this gate is **cell 6's
   third correction, because it reversed this desk's own first probe**: the claim that the OECD is named
   twice across the 1,265 Oman pages read was CONFIRMED after a first sweep at this operation said ONCE
   and was wrong, the Arabic twin writing `منظمة التعاون والتطوير الاقتصادي` — `التطوير` where the
   standard name carries `التنمية`, and the words in a different order — so a sweep for the standard
   rendering reports it absent. *An absence found by one spelling of a name is an absence of that
   spelling.* Cell 6 also RE-DERIVED the eleven-table presence count independently at a second desk from
   the same capture and agreed with the draft on all eleven systems, which remains the strongest control
   this edition has produced; and it took three wrong instruments to get there, the first of which
   contradicted a SERVED piece and was wrong rather than the piece.

2. **Hero still and share card on disk, and LOOKED AT rather than assumed** (the 2026-08-18 rule). Both
   were re-read independently at this gate, and **the still's geometry was re-derived by arithmetic from
   the finding rather than trusted**:

   - `web/public/stills/…svg` — **6,471 bytes, 48 `<line>` elements, ZERO `<text>`**,
     `viewBox="0 0 1200 600"`, exactly one kiln-orange reference.
   - The 48 lines partition exactly: **11 hairlines + 30 ticks + 1 orange bracket + 6 horizontal rules.**
     The eleven hairlines stand at x = 200, 284, 368, 452, 536, 620, 704, 788, 872, 956, 1040 — **every
     gap 84 px, with no exception**, which is the declared equal interval checked rather than described.
   - **The ticks were tested against the finding and they carry it.** All three upper rules (y = 150, 215,
     280) carry ten ticks at the identical ten x values, and the one hairline all three leave bare is
     **x = 536, the FIFTH from the left.** The eleven per-system tables in their own order are I.2.1,
     I.2.3, I.2.4, I.2.6, I.2.7, I.2.8, I.2.9, I.2.10, I.2.11, I.2.12, I.2.13 — so the fifth is **I.2.7**,
     which is the one table of the eleven that Qatar, the United Arab Emirates and Saudi Arabia are each
     absent from. *The drawing's bare hairline is the finding's own index, and it is in the right place by
     arithmetic and not by assertion.* The three lower rules (y = 370, 435, 500) carry **no tick at any
     of the eleven**, which is Bahrain, Oman and Kuwait at zero.
   - The orange upright runs x = 156, y = 370 → 500, bracketing exactly the three empty rules and nothing
     else.
   - **The `desc` carries no edition ordinal**, which is the Georgia lesson of 12-02 honoured by
     construction rather than repaired: this asset was drawn at cell 7 when the piece's ordinal was not
     yet decided, and it does not claim one.
   - `web/public/og/…png` — **1,580 bytes**, 1200×600, bit depth 4, colour type 3, **five chunks (IHDR,
     PLTE, pHYs, IDAT, IEND) and every CRC correct**, an 11-entry palette holding the paper-cream
     `(250,250,247)` and the accent `(217,79,42)` — **`#D94F2A` EXACTLY, with no quantisation error at
     all**, where the Kurdistan card of 12-03 sat one unit off in red.

3. **`npm run build` exit 0, and on the FIRST attempt with the flags already flipped** (the binding earned
   by the UAE flip: the gates that matter at cell 8 cannot see cell 7). All 28 postbuild assertions plus
   **all 12 build-job gates** green locally, so the local gate set is the deploy's gate set.

   The three flip-sensitive gates came back at exactly the numbers the cell-7 scratch tree predicted:

   ```
   OK    qa_annotation_figures   4,515 annotation quantities over 60 approved pieces (120 files)
   CLEAN qa_claim_registers      416 cited registers, every one with a dated observation
   CLEAN qa_citation_identity    293 quotation-bearing registers, 1,041 tokens, every one with a dated reading
   ```

   **416 and 293 are cell 7's two predictions, to the digit.** The largest bill this edition has measured
   paid nothing at the gate because it was paid two cells earlier and tested there.

4. **Held-slug leak: the assertion is INVERTED, per the 2026-08-09 rule, because the corpus state changed.**
   `grep -rl '^approved: false' web/src/content/articles{,-ar}` returns **0 files** — this was the last
   held piece in the collection, so the held-mode sweep would now pass vacuously and was replaced by the
   positive checks it never ran:

   ```
   dist/articles/2026-12-02-gcc-three-ministries-none-of-eleven-tables      built
   dist/ar/articles/2026-12-02-gcc-three-ministries-none-of-eleven-tables   built
   dist/stills/…svg · dist/og/…png                                          served
   sitemap: both URLs present in dist/sitemap-0.xml, each the other's hreflang alternate
   feeds:   3 occurrences in dist/rss.xml and 3 in dist/ar/rss.xml
   qa_census: served 191 · sitemap 190 · article pages 120 · approved 120 / held 0
   ```

5. **Reciprocal rails derived at cell 8 from this piece's OWN FINAL `related:`** (the 2026-11-27
   amendment), not from cell 1's list. Five rails, all five shipped. **ONE edge written and FOUR declined
   at the cap of six:**

   | Target | Its rails | Edge |
   |---|---|---|
   | `2026-11-26-uae-pisa-2025-all-three-lists` | 5 → 6 | **written, both editions** |
   | `2026-11-26-qatar-pisa-2025-two-of-three` | 6 | declined at the cap |
   | `2026-11-27-saudi-pisa-2025-two-clocks-disagree` | 6 | declined at the cap |
   | `2026-12-01-iraq-pisa-2025-one-table-of-fourteen` | 6 | declined at the cap |
   | `2026-11-28-mongolia-pisa-2025-second-cycle` | 6 | declined at the cap |

   **The UAE edge is the one worth naming, because the piece it joins is one of the three systems this
   piece reports as PRESENT.** The rail now runs both ways between a piece about three Gulf systems with
   ten rows each and a piece about three Gulf systems with none, which is the comparison the body makes
   reachable in one click from either end.

## C. What this flip cost, counted — and the bill is 27% boundary artefact

**Nothing at the gates. The bill was 206 annotation quantities in 76 distinct tokens with 56 owing
provenance, all 56 written by hand on 2026-12-03 — the largest bill this edition has measured — and
verified present at this gate by READING `agents/stats/annotation-figures.json` rather than by quoting the
sentence that said so.** That is the Brunei lesson of 12-02 applied in the affirmative for the third
consecutive flip: 56 rows keyed to this slug, counted in the register.

**#114's yield on this piece is 3 of 56.** Exactly three of the untraced quantities are figures about
education: **10** (rows among the eleven per-system tables held by each of Qatar, the UAE and Saudi
Arabia), **84** (the education systems Table I.2.7 leaves out, derived as 91 minus its own 7), and **91**
(the data rows in Table I.2.1, which is the chapter's own population of systems). Over five pieces
classified this way the yield is now **14 of 153, 9.2%** — down from 11 of 97, 11.3%, over four.

**And this bill says something the four before it could not, because it is three times their size: 15 of
the 56 rows — 26.8% — are declared NOT A QUANTITY, and 13 of those 15 are one artefact of #114's own digit
boundary.** They are the fragments `2.1`, `2.2`, `2.3`, `2.4`, `2.5`, `2.6`, `2.8`, `2.9`, `2.10`, `2.11`,
`2.12`, `2.13` and `2.14`, cut out of the table identifiers `I.2.1` … `I.2.14` by a boundary that reads a
digit as the start of a number; the other two are the path segments `163` and `615` inside
`home.moe.gov.om/ar/pages/163/show/615`. **The absence from that list is the sharp part: `2.7` is NOT
there**, because `I.2.7` occurs once in each of the two bodies — this piece names in prose the one table
its three present systems are missing from — so that fragment is in-body and owes nothing. *The boundary
charged this piece for thirteen of the chapter's fourteen table names and let the fourteenth through, and
the one it let through is the one the piece's finding turns on. #114's boundary is exact and it is not a
classifier; a bill of 56 on a piece whose spine is a table census is a quarter made of the table census's
own labels, and the register now says so in each row's own words.*

## D. One thing this gate will not hide

**This piece's own sweep is bounded by a declared set and the body says so in prose, not in a hedge.**
1,449 register pages were read across three ministries and PISA is named on none of them — Bahrain 145 of
148 declared, Kuwait 39 of 43, Oman 1,265 of 15,726 — and the Oman remainder is **14,461 `topics`
news-archive items that were not read**, narrowed at cell 6 from a looser earlier bound and reconciled to
the ministry's own sitemap as 862 + 379 + 24 + 14,461 = 15,726. Three further instruments are cited here
**as instruments that do not work**, so that no absence claim rests on them: Bahrain's search box answers
200 at an identical length to `PISA`, `TIMSS`, `education` and the nonsense string `zzqqxx`; the Bahrain
sitemap declares not one URL in the English tree although a complete English tree is served; and three of
its 148 declared URLs 302 to a page that redirects to itself until the client gives up. *A control query
that had to succeed and did not is the reason all three are notes rather than published claims.*

## E. Verdict

**SHIP.** All eight cells closed, build green on the first attempt with the flags flipped, every one of
the 40 gating assertions green, held count zero, both pages and both assets served, sitemap and feeds
carrying the pair, one reciprocal rail written and four declined at the cap with the declines recorded.

*Edition 06: fourteen of six. Day nine of the directive's floor, met on all nine.*
