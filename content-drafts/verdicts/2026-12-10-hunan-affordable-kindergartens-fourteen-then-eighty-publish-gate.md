# Publish gate — cell 8 · `2026-12-06-hunan-affordable-kindergartens-fourteen-then-eighty`

**2026-12-10 (Asia/Dubai), morning content run. SHIPPED. Edition 07's FOURTH.**
*Fourteen refusals, then eighty out of a hundred* / «أربعةَ عشرَ رفضًا، ثمّ ثمانون من مئة»

Edition 07 row 4. Seven cells were closed on 2026-12-06 across two runs; this run closed the eighth.
The row was taken off the board one day ahead of its own tag, which is the prescribed order and not a
choice: *a tag is not a deadline*, and the opening flip of 2026-12-08 spent two rows because the registry
move has a floor of two, so every row after it moves up a day.

## 1. The eight cells, read from disk rather than from the prose beside them

| cell | state |
|---|---|
| 1 Editor's brief | `content-drafts/briefs/2026-12-06-hunan-affordable-kindergartens-fourteen-then-eighty-brief.md` |
| 2 EN draft | 1,717 words at hand-off, 1,831 after cell 3 |
| 3 Editor five-test verdict | PASS, four corrections applied in-run |
| 4 AR composition | 1,503 words, composed not translated, 47 CJK spans against the English's 48 |
| 5 Arabic Editor's gate | APPROVED, four repairs — three Arabic, one English |
| 6 Verifier | FAIL WITH ITEMS, six corrections applied in-run and RE-VERIFIED |
| 7 Still + og card | assets on disk, bill measured, PAID and PROVED on a flags-flipped tree |
| 8 the flag | **this verdict** |

## 2. THE ASSET PROSE WAS ASSERTED AGAINST THE DRAWING AGAIN, AND ONE CLAIM FAILED

Cell 7 asserted thirty claims of the `desc` against the finished SVG and repaired the one that failed.
This cell re-ran that assertion from the served bytes — because the class has now been found at cell 8 on
five pieces in eight days, and because cell 7's own thirty did **not** include the `aria-label`.

**Thirty-one geometric claims of the `desc` and both `hero.alt` fields reproduce exactly**, parsed out of
the file: 36 `<line>` elements and **0 `<text>`**; three colours; fourteen uprights at a pitch of **69.0**
with every height **56.0** and a span of 897; the bracket spanning uprights **2 to 8**, seven consecutive;
the scored row **900 px at 9 px to the point**; four ticks at 168 / 303 / 438 / 744 giving widths of
18 / 135 / 135 / 306 / 306 px, which are **2 / 15 / 15 / 34 / 34 points summing to 100**; twelve orange
segments worth **4 3 3 3 4 3 2 3 5 5 5 4 = 44 points = 396 px = 44.0%** of the line in **six** contiguous
blocks; the hairline at **x = 870, exactly 80 points**, crossing both scored rows (y 302 → 478 spans both
330 and 450) and leaving **180 px = 20 points** of margin; all three rows sharing the origin x = 150 and
the two scored rows one scale.

**THE ONE FAILURE IS IN THE `aria-label`, WHICH IS THE FIRST STRING A SCREEN READER ANNOUNCES AND THE ONE
PIECE OF THIS ASSET'S PROSE NO EARLIER CELL HAD READ.** It said the hundred points are
*divided into five unequal categories*. The five categories are **2, 15, 15, 34, 34 — three distinct
widths, not five** — so two pairs are equal and the adjective asserts a pairwise distinctness the drawing
refuses. Repaired to **`divided into five categories of three different widths`**, which carries the
measurement instead of the adjective. **The drawing was NOT changed**: its division is exact to the point.

*The lesson is where the defect was, not that there was one. Cell 7 parsed the `desc` and compared thirty
claims; the `aria-label` says the same thing in fewer words and was never in the population. An assertion
that names its operand protects that operand and is silent about its neighbour (#163), and the neighbour
here is the string that reaches the readers who cannot see the drawing at all.*

The `desc` also gained one number it already had the right to: it said the orange falls *in scattered
blocks* where both `hero.alt` fields say *in six scattered blocks*. Six is measured above. That is a
strengthening and not a defect repair, and it makes the three descriptions of one drawing agree.

**THE SAME ADJECTIVE IS ON THREE SERVED STILLS AND ONE OF THEM IS WRONG.** Swept with `grep` over all
stills: `unequal` occurs in four files, this one and three already served.
**`2026-11-27-thailand-pisa-2025-fourth-list` says *nine thin uprights of unequal height* and its nine
heights are 36, 84, 84, 100, 104, 116, 128, 144, 176 — nine uprights at EIGHT distinct heights.** That is
a DEFECT in a served artefact of exactly the class this cell found, and it is handed to the daily run
rather than repaired here, because a content run ships pieces.
`2026-05-31-indonesia-permen-13-coding-ai` is clean on its own claim — its horizontal rules sit at
y 120 / 300 / 450 / 572, intervals of 180 / 150 / 122, pairwise unequal.
`2026-07-04-kenya-cbe-grade10-pathways` **was not verified**: it carries zero `<line>` elements and draws
with paths, which this cell's parser does not read. *An instrument's silence is not evidence.*

## 3. The og card, validated by reading it back

**973 bytes**, 1200×600, bit depth 4, colour type 3. IHDR, PLTE, IDAT and IEND present, **every CRC
recomputed and correct**, IDAT decompressing to exactly **360,600** bytes, which is the 600 rows ×
(1 + 1200×4/8) the header predicts. Four palette entries — `#FAFAF7`, `#0E1B2C`, `#D94F2A` and the axis
tint `#DBDDDD`, re-derived here as **ink at 13 per cent over paper** (0.13·14 + 0.87·250 = 219.3 → DB;
0.13·27 + 0.87·250 = 221.0 → DD; 0.13·44 + 0.87·247 = 220.6 → DD) rather than taken from the bill.

## 4. The rails: three written, two declined at the cap, and the arithmetic re-counted from disk

Counted before the flip, over both editions, with the twin limb's requirement checked rather than assumed
— **EN and AR rail counts identical on all five targets, and all five `approved: true`**:

| target | own rails before | room | this flip |
|---|---|---|---|
| `2026-05-26-bahrain-bqa-public-grades` | 4 | 2 | **written, 4 → 5** |
| `2026-09-27-rwanda-teacher-certification` | 5 | 1 | **written, 5 → 6 (to the cap)** |
| `2026-07-06-morocco-ecoles-pionnieres` | 2 | 4 | **written, 2 → 3** |
| `2026-10-23-bahrain-bqa-five-cycles` | 6 | 0 | declined at the cap |
| `2026-06-20-oman-school-performance-ratings` | 6 | 0 | declined at the cap |

That reproduces the 12-09 simulation exactly — *Bahrain public grades 2, Rwanda 1, Morocco 4, two declined
at the cap* — so the pre-paid arithmetic survived three ships and a day. `qa_body_links`'s inbound limb is
paid three times over against a minimum of one. **`web/src/lib/editions.ts` was NOT touched**: Edition 07's
registry row moved on 2026-12-08 with its first two pieces, and an `edition: 7` piece shipping inside the
same week moves no registry row.

**AND NOTHING IS STRANDED, CHECKED BY SWEEPING EVERY HELD ROW AFTER THIS FLIP RATHER THAN BY TRUSTING THE
SIMULATION.** Rwanda goes to the cap, which is the slot `2026-12-07-china-preschool-records-thirteen-grounds`
loses; that row keeps **two** permissible targets, India PARAKH at room 3 and Bahrain public grades at room
1. Every other Edition 07 held row keeps three or more.

**THE SWEEP ALSO FOUND A ROW WITH ZERO PERMISSIBLE TARGETS, AND IT IS NOT THIS BOARD'S DOING.**
`2026-12-09-brazil-alfabetiza-four-dead-links`, Edition 08 row 3, at 7 of 8 and not flippable before
2026-12-14, names three targets and **all three carry six rails of their own**:
`2026-06-25-brazil-crianca-alfabetizada`, `2026-11-28-uruguay-pisa-2025-own-account` and
`2026-12-05-hong-kong-enrolment-one-level-crosses`. **Its own cell-6 note reads *two permissible targets
against a minimum of one*, and the figures it reasoned from are INBOUND counts** — 8, 5 and 3, how many
pieces point AT each target. **The quantity that decides whether a reciprocal rail can be written is the
target's OWN `related:` length**, because that is the list the rail is appended to, and the cap of six
binds it. On that quantity the room is **0, 0 and 0**. None of today's three targets is one of its three,
so this flip neither caused the condition nor worsened it; what this flip did is measure it four days
early. *Two numbers on one edge, outbound and inbound, and the one that governs the cap is the one the
note did not use.* Recorded on the row so the run that flips it on or after 12-14 meets the bill rather
than the gate. The cap of six is a practice and **no gate enforces it**, so the repair is an editorial
call — exceed it on one target, or swap a rail — and it is that run's to make.

## 5. The build: EXIT 0 ON THE FIRST ATTEMPT WITH THE FLAGS ALREADY FLIPPED

`cd web && npm run build` → **exit 0, all forty gates green**, `CLEAN build_job_gates — all 12`, on the
first build of the flipped-and-railed tree. A **control** build of the same commit with the flags false was
run first and is also exit 0 on all forty, so the comparison below is a measurement and not an assumption.

| | control | flipped | delta |
|---|---|---|---|
| sitemap URLs (`dist/sitemap-0.xml`) | 210 | **212** | **+2** |
| EN feed items | 66 | 67 | +1 |
| AR feed items | 66 | 67 | +1 |
| approved slugs | 66 | 67 | +1 |
| held slugs | 8 | 7 | −1 |
| `qa_claim_registers` | — | 448 distinct registers in 134 approved pieces | — |
| `qa_citation_identity` | — | 320 quotation-bearing registers | — |

Both URLs are in the sitemap, EN and AR, each carrying the other as an `hreflang` alternate.

### THE CELL-7 PREDICTION WAS RIGHT ON FOUR DELTAS AND WRONG ON THE FIFTH, AND THE CLASS WAS ALREADY ON THIS LEDGER FROM THE OTHER SIDE

The bill of 2026-12-06 predicted *the sitemap 196 to 200 URLs, held slugs 5 to 4, approved slugs 62 to 63,
approved article pages 124 to 126, each feed 63 items*. Every absolute is stale, which the 12-09 gate
established — four pieces shipped in between. **What this flip adds is that one DELTA did not reproduce:
the bill's sitemap delta is +4 and the measured delta is +2**, while the feed, approved-slug and held-slug
deltas land exactly.

The bill was **internally inconsistent by those same two**: its own next clause predicts approved article
pages 124 to 126, which is **+2** pages for +4 URLs. So the two extra URLs were never attributable to this
piece's own pages, and the measurement names which two URLs arrived — this piece's EN and AR article pages,
both read out of the sitemap, and nothing else.

**THE MECHANISM IS A FACET BAR AND IT WAS READ FROM THE CODE RATHER THAN INFERRED FROM THE CORPUS.**
`web/src/lib/taxonomy.ts:109-114` keeps a facet page on three different rules: `region` at `n >= 1`,
`country` at `n >= 2` counting `country` **plus** `countries[]`, and `topic` at `n >= 2 && n < total / 2`,
the upper bound strict and commented in the file as *a tag above half the corpus is a beat, not a theme*.
Applied to this piece's own facets across the flip, **not one of them crosses a bar**: China goes 2 to 3
approved, `ECE access` 2 to 3, `government-led programs` 59 to 60 and `access` 44 to 45 (both suppressed
above the half bar either side of the flip), Asia 16 to 17 against a bar of one. Twelve topic pages,
fifteen country pages and seven region pages stand before and after. **So the +2 is the two article pages
and the delta is complete.**

**THIS IS THE SECOND INSTANCE OF THE CLASS AND THE LEDGER ALREADY HELD THE FIRST, IN THE OPPOSITE
DIRECTION.** The 12-07 Palestine flip cost **six** sitemap URLs against a predicted four, because the
corpus crossing 63 approved pieces **restored** a topic page the piece had nothing to do with, and that
gate wrote the conclusion down: *a flip's cost is a property of the board on the day.* Today the same
mechanism runs the other way — a facet page this piece needs **already existed**, bought by the two China
pieces that shipped on 12-08 and 12-09, so the predicted cost over-states. *One instance showed the delta
can be larger than the piece; this one shows it can be smaller. Between them the quantity is bracketed:
a cell 7 may promise the piece's own two pages, its own two feed items and its own flag, and may not
promise a count of URLs, because that count is the board's.* **That is the rail-cap lesson at one more
remove** — a rail cap is a property of the board on the day, and so is a facet bar — and it is why the
12-09 gate's rule needs the narrower operand rather than a correction: *record the delta* is right, and
*record the delta of what the piece itself emits* is right and survives a ship in between.

### AND THE INSTRUMENT THAT MEASURED THE FACET POPULATIONS WAS WRONG ONCE, BY A SERIALIZATION

The first tally of the theme populations read `themes:` only as an inline `[a, b, c]` list and reported
`curriculum` at 1, with `national identity` and `sustainability` **absent from the corpus altogether** —
against a sitemap that serves a `browse/topic/` page for all three. **Six approved files write `themes:`
as a YAML block list**, and a regex anchored on the bracket is silent about every one of them. Corrected
by reading both serializations: the three sit at 2, 2 and 2, which is the bar exactly, and the tally then
agrees with the twelve topic pages the build emits. *#57 on this operation's own measuring: a count summed
over one serialization and labelled with the population's name. The check that caught it is the cheap one
— the tally has to equal the pages the build actually wrote, and it did not.*

## 6. The clocks

The flag commit is dated **2026-12-09** in UTC and **2026-12-10** in Asia/Dubai, and the published date is
the Dubai one, per the amendment of 2026-12-04. Derived with the prescribed form and its control:

```
TZ=Asia/Dubai git log -S'approved: true' --diff-filter=AM --date=short-local --format='%h %ad' -- <file>
```

returns 12-10; the same command without `-local` returns 12-09, so the **flag** is doing the work and not
the `TZ`. **This is the fifth ship on which the two clocks disagree and the second in Edition 07.**

## 7. Verdict

**SHIP.** Eight cells filled, all forty gates green on the first flipped build, three reciprocal rails
written and two declined at the cap with the declines recorded, nothing stranded, one defect found and
repaired in an unserved asset's served prose, and one defect in a served asset handed on with its
measurement.

Edition 07 stands at **4 of 6** with three days of window left and four rows at 7 of 8 behind it, so the
floor is already covered twice over and the plan's target of seven is reachable. **The floor of one piece a
day is met for the sixteenth consecutive day.**
