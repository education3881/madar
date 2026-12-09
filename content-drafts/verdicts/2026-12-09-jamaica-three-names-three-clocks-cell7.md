# Cell 7 — hero still, share card, pair placed, flip bill measured AND PAID

**`2026-12-09-jamaica-three-names-three-clocks`** · Edition 08, row 2 · Designer and Web Developer,
**2026-12-09 (Asia/Dubai), EVENING content run.**

**The row stands at 7 of 8 and owes nothing but its flag, which may not move before Monday 2026-12-14.**

---

## 1. The frontmatter diff, done by parsing rather than by reading

| field | EN | AR | result |
|---|---|---|---|
| `date` | 2026-12-09 | 2026-12-09 | **match** |
| `country` | Jamaica | Jamaica | **match** |
| `region` | LatAm-Caribbean | LatAm-Caribbean | **match** |
| `level` | K-12 | K-12 | **match** |
| `themes` | government-led programs, access | the same two, same order | **match** |
| `type` | curated | curated | **match** |
| `edition` | 8 | 8 | **match** |
| `related` | five slugs | the same five, same order | **match** |
| `contains_composites` | false | false | **match** |
| `approved` | false | false | **match** |

**All ten match.** The cross-link pair is reciprocal and both halves equal the slug
(`arabicVersion` / `englishVersion`). The **five source URLs are identical and in the same order**.
`title` and `dek` differ, as they must. **And the Arabic `dek` is 198 of 200** — it was 204 until cell 6,
which is the item that would have failed Astro's own collection validation upstream of all forty gates.

## 2. THE VOCABULARY COST WAS PAID HERE AND THE GATE FOUND IT HERE, WHICH IS TWO CELLS EARLIER THAN USUAL

`web/src/lib/i18n-geo.ts` held no Arabic for this country, and placing the pair turned **`qa_geo_fields`
red at exactly two rows** — `EN` and `AR`, *country not in display map: Jamaica* — on a build whose other
eleven build-job gates were green. One line closed it: **`Jamaica: 'جامايكا'`**, the form the piece's own
Arabic body already uses **twelve** times, inserted after `Iraq` in the map's alphabetical run.

*This is the Iraq flip's cost of 2026-12-02 met one cell earlier. That flip red `qa_ar_language` at cell 8
because nothing before cell 8 builds the Arabic page — but `qa_geo_fields` reads the SOURCE pieces, held
ones included, so it fires the moment the pair enters the collection.* **A vocabulary debt is visible at
cell 7 to whichever gate reads sources rather than `dist`, and this row's was named in writing by cell 6
before the build was run.** The two themes needed nothing: `government-led programs` and `access` are both
already in the corpus.

## 3. The hero still — six marks above a rule and eight below it, and no orange crosses

`web/public/stills/2026-12-09-jamaica-three-names-three-clocks.svg`, 3,670 bytes.

The piece's finding is a division by **function**, so the drawing is a division by **side of a line**:

| element | geometry | what it is |
|---|---|---|
| five faint verticals | x = 180, 390, 600, 810, 1020 — spacing **210**, y 120 → 480 | the five pages |
| one ink rule | y = 200, x 150 → 1050, length **900** | the boundary between chrome and body; it passes through all five verticals and overhangs the outer two by 30 each |
| **six orange ticks**, y = 150, 28 tall | x = 172, 188 (over the first vertical), 390, 600, 810, 1020 | the masthead form's **six** occurrences — front page 2, the four interior pages 1 each — **all above the rule** |
| **two ink ticks**, y = 290, 28 tall | x = 172, 188 | the second form's two occurrences, both in the front page's own news prose |
| **six ink ticks**, y = 380, 28 tall | x = 172, 188 · 374, 390, 406 · 600 | the third form in the bodies: front **2**, *About the Ministry* **3**, *External Exam Results* **1** |

**Every mark in the drawing is one of the piece's own verified counts**, and the two rightmost verticals —
*Grade 4* and the `/minister/` target — carry an orange tick above the rule and **nothing whatever below
it**, which is cell 6's structural finding rendered: on those two pages the masthead form is the only form
present at all.

**EVERY CLAIM IN THE `<desc>` AND IN BOTH `hero.alt` FIELDS WAS CHECKED AGAINST THE FILE'S OWN COORDINATES
BY SCRIPT AFTER THE FILE WAS WRITTEN — THIRTY-ONE CHECKS, THIRTY-ONE TRUE.** The verticals and their
spacing, the rule's length and its two overhangs, each tick's height and row centre, which vertical each
tick stands over, that every tick is the **same** 28 pixels so only colour and side distinguish them, that
no orange mark lies below the rule and no ink tick above it, that the fourth and fifth verticals carry
orange and no ink, that the orange stroke is heavier, that there are two stroke colours and one fill, and
that the file contains no `<text>` and renders no numeral.

**AND A SECOND CHECK WENT THE OTHER WAY, WHICH IS THE ONE ROW I ACTUALLY NEEDS:** every numeral in all four
asset-prose artefacts — the `<desc>`, the `aria-label`, the English `hero.alt` and the Arabic `hero.alt` —
was extracted and resolved against the file's own coordinate set plus four derived quantities. **Zero
unverified numerals in four artefacts.** *Row I says read the prose against the SVG, never against the
brief; the assertable form of that is to let the file's coordinates be the only vocabulary the prose may
use.*

**The raster share card** is `web/public/og/2026-12-09-jamaica-three-names-three-clocks.png`,
**1200 × 600, 1,469 bytes**, rendered from the still by `web/scripts/make-og-card.mjs` and its dimensions
read back out of the PNG header rather than assumed.

## 4. The pair placed, HELD, and proved to contribute no bytes

Both files are in the collection with `approved: false` and a `hero:` block carrying `src`, `alt` and
`caption` (`سكون · The Still · Jamaica` / `سكون · الصورةُ الساكنة · جامايكا`).

**Served bodies: English 1,705 words, Arabic 1,517 — equal to the drafts' own recorded figures to the
word**, because the extraction took the published body and nothing else. *The Argentina row carried two
different word counts for one body and neither was the served one; this row's placement was done by
extracting the segment, so the number in the draft is the number on the page.*

**Control — the held build:** `npm run build` **exit 0**, all twelve build-job gates green,
**`qa_held_assets` CLEAN**, sitemap **210** URLs and **211** served documents — *unchanged from before the
pair was placed*. Jamaican bytes in `dist`: **0 pages, 0 stills, 0 og cards**, with both assets present on
disk under `public/`, which is standing assertion 12's requirement in both directions.

## 5. The flip bill: MEASURED, PAID, AND PROVED, in that order

**Measured** by importing `qa_annotation_figures` and replacing only its `read_corpus`, so the two readings
cannot disagree about method:

| | approved corpus today | with this held pair flipped | this piece |
|---|---|---|---|
| documents | 132 | 134 | **+2** |
| annotation quantities | 5,943 | 6,065 | **+122** |

Of the 122, **51 are in the piece's own body** and **71 owe provenance in 27 distinct tokens**, with
**zero** already in the register.

**Paid**, as 27 hand-written rows in `agents/stats/annotation-figures.json` (1,005 → 1,032 entries), each
located in its own annotation context first:

| class | tokens | n |
|---|---|---|
| byte lengths of somebody else's documents | 202,769 · 203,136 · 155,000 · 155,002 · 155,063 · 110,114 · 110,130 · 110,146 · 106,633 · 106,964 · 107,018 · 112,309 · 112,534 · 112,539 · 112,655 · 5,008 | **16** |
| differences between two byte lengths | 367 · 385 | 2 |
| HTTP status codes | 200 · 301 | 2 |
| fragments of timestamps, cut by #114's digit boundary | 08 · 33 · 38 · 39 · 51 | 5 |
| this desk's own method figure | 32 | 1 |
| this publication's own ruling numbers | 167 | 1 |
| **figures about education** | — | **ZERO** |

**NOT ONE OF THE TWENTY-SEVEN IS A FIGURE ABOUT EDUCATION, AND THAT IS THE FIRST ZERO IN SIX MEASURED
PIECES.** It is not luck and it is not thrift: **the brief forbade any figure about Jamaican attainment and
forbade opening the 2021 results file**, so the piece's subject is a register's account of itself and its
annotation's numerals are all about documents. *#114's yield is a function of the SUBJECT, not of the
annotation's length — this piece's 27 untraced tokens are the largest class this edition has written and
the only one that says nothing about a child.*

**AND ONE ROW WAS WRONG ON ITS FIRST WRITING, CAUGHT INSIDE THE MINUTE, AND IS WORTH MORE THAN THE
TWENTY-SIX THAT WERE RIGHT.** The row for **385** attributed it to the `/minister/` entry and derived it by
subtracting two numbers that are not on this register. It belongs to **Grade 4**: 107,018 − 106,633 = 385.
Caught by recomputing **all four** spreads from the annotations' own readings — *About* 63, *External Exam
Results* 32, *Grade 4* **385**, `/minister/` 121, front page 0 — **which makes the arithmetic the row's own
control, because 385 is the only one of the four the word *widest* can attach to.** *A provenance row
composed from a pattern instead of read is the exact defect the register exists to prevent, and it was
produced by the desk writing the register. The repair is in the row, with its cause.*

**Proved** on a flags-flipped scratch tree:

| gate | flags flipped, register paid |
|---|---|
| `qa_annotation_figures` | **OK** |
| `qa_claim_registers --check` | exit **1** before the emit, five URLs uncovered |
| `qa_citation_identity --check` | exit **1** before the emit, five URLs uncovered |

The two reds are the structural blindness a flip always meets — a register keyed to the approved corpus
cannot hold an observation about a piece that is not in it — and **the network `--emit` halves are blind to
a held piece in exactly the same way**, so both were run **from the flipped tree** and the resulting
registers copied back.

**`qa_claim_registers --emit`: all five Jamaican registers now carry a dated row and ALL FIVE HOLD AN
ARCHIVE SNAPSHOT** — the front page's dated **2026-12-08**, the day before this piece's readings, and the
others 2026-10-30, 2026-09-17, 2026-08-18 and 2026-05-11. **None is `walled-no-snapshot`.** *Every claim in
this piece is re-openable by a third party, which is the property #111 exists to assert and which four of
this corpus's registers cannot offer.*

## 6. And the gate that reads our own quotations found eight absences, and SEVEN of them were ours

`qa_citation_identity --emit`, run from the flipped tree, read **44 identity tokens across the five
Jamaican registers and found 36**: `confirmed` on *Grade 4* only, `partial` on the other four. **Every one
of the eight misses was examined, and NOT ONE is a quotation of text the register does not serve.** They
fall in two classes, and seven of the eight are a defect in our own punctuation rather than in our
evidence.

**(a) STRINGS THE ANNOTATION QUOTES IN ORDER TO SAY THEY ARE NOT THERE.** The front page's
`December 8, 2026`, stated at **ZERO** against `December, 8 2026` three times — which is this piece's own
finding. The second name form on *About the Ministry*, stated at **ZERO**. `Dana Morris Dixon` on the
`/minister/` target — *occurs ZERO times here, counted*. *A citation instrument has no way to express a
reported absence: it matches a quoted span against the served bytes and reports a miss, so a piece whose
finding IS an absence reads as a piece with fabricated quotations.*

**(b) URLS AND PATHS THAT ARE NOT QUOTATIONS AT ALL** — `https://moey.gov.jm/minister/` and three of the
seven 404 paths — written with quotation marks in the **English** annotation where the **Arabic** had
already written them in backticks. *Cell 4 moved ten such spans and these survived, so the asymmetry was
not a decision; it was an unfinished sweep.*

**REPAIRED IN BOTH EDITIONS, AND THE RULE IS ONE SENTENCE: A STRING YOU ARE COUNTING IS A LITERAL, NOT A
QUOTATION.** Eighteen spans in the English annotation moved from quotation marks to backticks — every URL,
every path and every string followed by its own count — plus four name-form counts done explicitly; then
**five spans in the Arabic**, where the same counted strings sat inside guillemets. *The English repair
alone took the absences from eight to four and left the pair inconsistent, which is how the Arabic half
was found: the four survivors were all living in the edition that had taught the operation this rule in
the first place, having backticked its paths before the English did.*

**Re-emitted after each repair, so the arithmetic is observed and not predicted:**

| reading | tokens read | found | absent | register states |
|---|---|---|---|---|
| as drafted | 44 | 36 | **8** | 1 `confirmed`, 4 `partial` |
| after the English repair | 40 | 36 | **4** | 1 `confirmed`, 4 `partial` |
| **after the Arabic repair** | **34** | **33** | **1** | **4 `confirmed`, 1 `partial`** |

**The ten tokens that left the population were never identity claims**, which is why losing them raises the
confirmation rate rather than lowering it: four of the five Jamaican registers are now `confirmed`, and
**the single remaining absence is the rotating-content paragraph on *External Exam Results***. That one
stays in quotation marks, because it *is* a quotation of text the register served in one reading — and the
register row recording it absent today is **informative rather than wrong**: it is this piece's central
finding about per-request furniture, written into the operation's own evidence file by an instrument that
did not know it was making it.

*#163's family once more, in the direction that costs a claim nothing and costs the record something: an
instrument's miss is not evidence of a defect when the instrument cannot represent what the prose is doing.
The Argentina row met this class twelve hours earlier from the other side, where the same gate read this
desk's own Arabic commentary as a quotation of a register.*

## 7. What cell 8 inherits

1. **THE FLAG MAY NOT MOVE BEFORE MONDAY 2026-12-14**, and Edition 08's registry row has a floor of **two**
   approved pieces — `qa_selector_coverage` limb 1 reds at exactly one and limb 2 at zero — so this row and
   row 1 flip **together or inside that day**. Row 1's flip is also the one that writes
   `web/src/lib/editions.ts`, being the first piece OF the edition.
2. **THE RECIPROCAL RAIL IS A DUTY AND NOT A PERMISSION.** `qa_body_links`'s inbound limb fails any approved
   piece with `inbound == 0`, so at least one of this row's five targets must rail back in the flip commit.
   **The cap must be RE-READ FROM DISK ON THE DAY** — a rail cap is a property of the board on the day and
   not of a piece, and four of this row's five targets were measured with room at cell 1 on a board that has
   shipped three pieces since.
3. **The bill is paid and proved and the prediction is a DELTA, not an absolute.** This piece adds
   **+2 documents and +122 annotation quantities**. The absolutes behind those deltas — 134 and 6,065 — are
   predictions about every other run's work too and will be stale by 12-14; the deltas are properties of the
   piece. *The China row's cell 8 of 2026-12-09 got all three deltas exactly right and all five absolutes
   wrong, for exactly this reason.*
4. **The vocabulary debt is already paid** (`Jamaica: 'جامايكا'`), so `qa_geo_fields` and `qa_ar_language`
   have nothing to find here.
5. **Row I at cell 8: the `<desc>` and both `hero.alt` fields are verified against the SVG's coordinates
   and carry no edition ordinal**, which is the one operand an asset cannot hold because it is not decided
   until the flip. Nothing in the asset prose needs to change at cell 8.
