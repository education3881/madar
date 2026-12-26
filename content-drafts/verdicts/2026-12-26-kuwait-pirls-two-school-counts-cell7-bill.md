# Cell 7 — `2026-12-26-kuwait-pirls-two-school-counts`

**Hero still, og card, the pair placed HELD, and all four flip-sensitive bills measured on a
flags-flipped tree and PAID.** Written by the SECOND content run of the 2026-12-26 Dubai day, which
opened 18:57 +04 and is killed 21:56 +04 — **wholly inside the Dubai day and more than two hours short
of its midnight**, so this run had no midnight judgment available to it and could not have banked a
flip for 12-27 even had the board wanted one.

## Why this cell and not a flip

The day's floor was met at 03:5x +04 by the first content run, which served Edition 09's seventh and
reached the founder directive's target. **2026-12-27 is the window's last day and three Edition 09 rows
stand at 7 of 8 against it**, with row 8 pre-flighted green on a real worktree by the daily run hours
earlier. A second flip today serves a redundant piece on a covered day and buys no day.

**So the one open cell on the whole board was this one**, and no other scheduled run could close it:
every Edition 09 row and every Edition 10 row owes nothing but its flag, and S2 owes only its flag. S3
was the only row with a cell in it.

## The still

`web/public/stills/2026-12-26-kuwait-pirls-two-school-counts.svg`, 38,863 bytes, 356 `<line>` elements.
**It is generated and not typed**: one geometry module is the single source of truth and both the SVG
and the raster are emitted from it, so the drawing holds the finding rather than describing it.

Two rows of short vertical strokes, every stroke in both rows identical at 120 × 2.4 pixels on a pitch
of 6 measured centre to centre. **The upper row has 178 strokes** — the programme page's figure. **The
lower row has 173** — the news item's. Both begin at x = 69 and share the one pitch, so for every n
from 1 to 173 the nth lower stroke stands directly beneath the nth upper one, and the upper row is
longer by **exactly five strokes** at its right-hand end. Those five are the only colour on the page
and **nothing stands beneath any of them**. Under the upper row runs one unbroken rule 1,068 pixels
long with no division anywhere, because the page it stands for gives one number and no breakdown.
Under the lower row runs a rule 1,038 pixels long carrying three ticks at x = 714, 858 and 1,002, which
cut that row into runs of **108, 24, 24 and 17** — the news item's own itemisation, whose four runs sum
to exactly the 173 strokes they sit under.

**The five extra strokes carry the same stroke-width as every other stroke, 2.4, and that is deliberate
rather than incidental**: the finding is five schools against 173, and drawing the accent heavier would
have made a school in the upper row a different unit from a school in the lower one.

**TWENTY-SIX CLAIMS IN THE `<desc>` WERE READ BACK OUT OF THE FILE'S OWN `<line>` ELEMENTS BY A SECOND
SCRIPT THAT DOES NOT IMPORT THE GEOMETRY, AND ALL TWENTY-SIX AGREE.** The second script re-derives the
counts, the pitch, the alignment for all 173 pairs, the orange set, the two rule lengths, the tick
positions and the four runs from the parsed attributes. *This is the class the 12-02 Georgia gate named
and the 12-05, 12-06, 12-09 and 12-10 gates each met again: an asset's description is the only served
prose in this pipeline no editorial cell is pointed at. The cheapest answer is to make every sentence in
it assertable and then assert it.*

## The card

`web/public/og/2026-12-26-kuwait-pirls-two-school-counts.png`, 1,627 bytes, 1200 × 600, 8-bit paletted
with a three-entry palette — paper, ink composited over paper at the stylesheet's own 0.9, and orange.
Rasterised from the same geometry module, so the card cannot disagree with the still about what it draws.

**It was measured rather than eyeballed, and both numbers were derived before they were read off the
raster**: ink 88,056 pixels and orange 1,210. The orange derives exactly — 5 strokes × 2 columns × 121
rows = 1,210. The ink derives exactly too once the overlap is counted: 346 strokes × 2 × 121, plus
2 × 1,069 and 2 × 1,039 for the two rules, plus 3 × 2 × 19 for the ticks, **less the 6 pixels where the
three ticks sit on the lower rule's own second row** = 88,056. *A derivation that lands to the pixel only
after the overlap is subtracted is a derivation; one that lands before it is a coincidence.*

## The pair, placed HELD

Both files moved from `content-drafts/drafts/` into the content collections in the same commit as their
assets. **That ordering is the 12-25 cell 7's finding executed rather than quoted**: the held-asset hook
reads the hold through the content collection, so assets on disk beside a pair still sitting in
`content-drafts` are served from `dist` at guessable URLs. Checked here rather than assumed —
`qa_held_assets` CLEAN at 15 held slugs and 87 approved, both new asset stems absent from `dist`, both
present in `public/`, and the slug occurs **zero** times in `dist`.

## The per-language self-citation, which is cell 4's own handed item

The pair cites this publication's `2026-12-02-gcc-three-ministries-none-of-eleven-tables` as the piece
that produced it. **The Arabic edition carried the ENGLISH url from cell 4 until this cell** — the
settled house rule of 2026-11-27 is per-language — and the repair makes the two editions' `sources[]`
url sets differ, which `qa_pair_frontmatter` fails unless the pair is declared inside the gate's own
source. Repaired, declared, and the gate re-run: **CLEAN, 102 pairs at 88 approved and 14 held, 9 of 9
declarations used.**

**Both urls were FETCHED from this desk before the declaration claiming they answer was written** — 200
at 92,034 bytes (en) and 200 at 124,841 bytes (ar) — and the cited pair is `approved: true` in both
editions, counted in the source files. **So unlike the 12-14 pair, whose identical defect was found at
its own cell 7, this row carries no ordering constraint at all**: nothing in its `sources[]` waits on a
held slug.

*It is the second consecutive row to arrive at cell 7 with the Jordan shape in it. Twice now the
composing cell has mirrored the English annotation's url set rather than applied the rule, and both
times the gate that would have caught it is scoped to the approved corpus and therefore silent while the
pair is held. The defect is cheap in exactly the window in which nothing can see it.*

## The bills, measured on a flags-flipped tree

Measured by flipping both flags in the working tree and building, four times, paying one bill between
builds. **The handed item was "every flip-sensitive bill must be measured on a flags-flipped tree at
cell 7 and not carried from any earlier reading", and the reason it was handed is that cell 6 changed
both bodies.** Three of the four came back owing, and they came back owing one at a time because the
build-job chain is an `&&` chain: a bill is invisible until the bill before it is paid.

| bill | first reading | paid |
|---|---|---|
| `qa_claim_registers --check` | **FAIL, 8 cited registers with no row** | `--emit` asked 8, answered 8, **661 rows now on file across 176 approved pieces** |
| `qa_citation_identity --check` | **FAIL, 8 registers supplying a quoted identity token with no row** | `--emit` asked them and wrote **522 registers** on file |
| `qa_annotation_figures` | **FAIL, 78 annotation quantities** | **28 provenance rows hand-written**, the register's own UNTRACED count unmoved at 228 |
| `qa_emitted_dates` | **FAIL, 2 findings, both editions** | *not a flip cost — see below* |

**THE ANNOTATION BILL IS 78 QUANTITIES IN 28 DISTINCT TOKENS AND NOT ONE OF THE 28 IS A FIGURE ABOUT
EDUCATION.** Eight are byte lengths of a served document, nine are character counts of served text, five
are counts of character positions inside one hidden form field, four are counts of paths on the
ministry's own register, one is the seconds inside a clock stamp and one is `256` read out of `SHA-256`.
**Every figure this piece makes a claim WITH — 178, 173, 108, 24, 24, 17, 449, 55 and 5,620 — is printed
in its own body**, where the Verifier's trace axes reach it. *#114's measured yield over this pair is
zero of 28, which is the lowest of any piece this operation has priced and is a property of the subject:
a piece whose finding is that one register states one number two ways spends its annotation on how the
register was read.*

**THE CLAIM-REGISTER SWEEP RETURNED ONE ROW WORTH READING IN THE OUTPUT RATHER THAN IN THE ARITHMETIC.**
`https://www.moe.edu.kw/Pages/ThisPageDoesNotExistMadar` is now on the register as `walled-no-snapshot`
and is printed under *"registers with NO snapshot that we cannot read either — every claim resting on one
of these alone is now unfalsifiable"*. **It is the 404 control, a path constructed at this desk, and the
only claim resting on it is that it returns 404** — which the row itself records at `"status": 404`. *The
instrument is right about the property and the property is the point of the citation; a control path
cannot have a snapshot and a publication that cites its own controls will keep putting them in this
bucket.*

## The fourth gate, which is NOT a flip cost — and it would have been reported as one

`qa_emitted_dates` limb 2 red on both editions: *dateModified 2026-12-20 is BEFORE datePublished
2026-12-26 — a page cannot be modified before it exists.* **2026-12-20 is the newest CHROME file's commit
date.** `sitemapLastmod` resolves a page's date as the maximum of its own content file's last commit and
the newest chrome file's, and an **uncommitted** content file has no last commit at all, so the maximum
collapses to the chrome term.

**So the red is a property of measuring on an uncommitted tree and not of flipping a flag**, and a cell 7
that reported it as a flip cost would have handed the flipping run a bill that does not exist. *The
four flip-sensitive bills this edition's record names are three bills and one artefact of the method
used to find them.* **PROVED, on a detached worktree at the commit this verdict is
in** — the one tree where the pair has git provenance and the flags can be flipped without touching the
branch. `TZ=Asia/Dubai git log -1 --date=short-local` returns **2026-12-26** for the content file, and on
the flipped worktree build both editions emit `"dateModified":"2026-12-26"` against
`"datePublished":"2026-12-26"` and the sitemap carries `lastmod=2026-12-26T15:25:02.000Z` for both new
URLs. **`qa_emitted_dates` is green there and the whole build is exit 0.** *The gate was right, the tree
was wrong, and the only way to tell those apart was to commit.*

## State after this cell

**7 of 8. Owes only its flag.**

**For cell 8, in writing. The rail bill is MEASURED HERE AND IS NOT PAYABLE HERE**, because a reciprocal
rail is written in the flip commit or after it and `qa_body_links`'s inbound limb reds exactly at the
flip. Counted from disk at this cell over all four targets, every one of them `approved: true` in both
editions and **not one of the four railing back** (inbound at the new slug: **0**):

| target | its own rails | room to the cap of six |
|---|---|---|
| `2026-12-02-gcc-three-ministries-none-of-eleven-tables` | 6 | **0** |
| `2026-05-28-kuwait-ccet-arabic-tests` | 6 | **0** |
| `2026-12-15-alwaleed-mustaqbal-four-totals` | 4 | 2 |
| `2026-12-12-sierra-leone-eight-counters-no-year` | 4 | 2 |

**So TWO of the four are permissible under the cap of six and the other two are reachable only by
exercising the 2026-12-20 split cap**, which lets a reciprocal written back at cell 8 take a target past
six to at most eight while a piece's own rails stay at six. **Two is twice the inbound limb's minimum**,
so the flipping run needs the split cap for nothing. *The two at the cap are the two pieces nearest this
one in subject — the GCC piece that produced it and this publication's only other Kuwait piece — which is
what a cap does on a board that has covered a geography twice: the most apt target is the most spent one.*
**A rail cap is a property of the board on the day**, so cell 8 re-counts this rather than quoting it. Second, the
three paid bills are paid on disk and the flipping run owes a re-measurement rather than a re-payment,
because the corpus will have moved under them. Third, **the two superseded character counts, 8,509 and
155,141, are named as superseded in both annotations**, so a sweep that finds either anywhere else in
this repository is finding an artefact no cell of this row has reached.


## THE WHOLE FLIP, PRE-FLIGHTED ON A REAL WORKTREE AFTER THIS VERDICT WAS COMMITTED

The pair flipped in both editions at `1c6eafd` on a detached worktree, with the **two** reciprocal rails
the cap of six permits written in both editions. **Build exit 0, zero FAIL and zero REFUSED, 42 ok.**
Nothing of it reached `main`; the worktree is removed.

| | measured on the worktree |
|---|---|
| sitemap | **266 → 268**, exactly the **+2** predicted |
| `dist/browse` | **41 → 41**, exactly the **0** predicted, nothing gained and nothing lost |
| the three bills | **ALL FREE**: `qa_annotation_figures` OK over **10,454** quantities on 88 approved pieces, `qa_claim_registers --check` CLEAN at **572** distinct registers, `qa_citation_identity --check` CLEAN at **439** distinct registers over 2,394 tokens — **zero further provenance rows hand-written**, because this cell paid them before the build |
| the rails | `2026-12-15-alwaleed-mustaqbal-four-totals` 4 → 5 and `2026-12-12-sierra-leone-eight-counters-no-year` 4 → 5, both editions; the two at the cap of six **declined**, which is free bookkeeping. **The split cap was NOT exercised** |
| inbound | **0 → 2**, twice the limb's minimum, **asserted on the served artefact**: each of the four rendered target documents serves the slug exactly once and each related-reading block carries **5** `related__link`s where it carried 4 |
| the BITE | **RED AT EXACTLY TWO ROWS**, `[en]` and `[ar]`, *no piece points at it*, with both rails removed from both editions and everything else identical — **and the injection is asserted to have changed the artefact**, the sitemap still reading 268 so the pages exist and only the inbound edge is gone. Control green either side |
| registry | **NOT TOUCHED.** This row carries no `edition:` field at all, so no registry row can move for it |
| held pieces still invisible | **14 held rows after the flip, ZERO reaching `dist`**, counted |

**AND THE FACET MODEL FAILED ITS OWN POPULATION CHECK BEFORE IT PASSED — WHICH IS TODAY'S DAILY-RUN
LESSON RECURRING TWELVE HOURS LATER IN A DIFFERENT PART OF THE SAME MODEL.** The model was validated
against the control build's own `dist/browse` before it was asked to predict anything, and it answered
**41 of 41, name for name, zero in either direction** — while counting **86 approved pieces against the
gates' 87**. The facet set was right and the population was wrong, because `pieces()` cut each
frontmatter at the first occurrence of the SUBSTRING `---`, and
`2026-07-07-netherlands-doorstroomtoets` carries a ministry URL whose own slug ends
`...schooljaar-2025---2026-vastgesteld` — a triple hyphen inside a path, nine lines above that file's
`approved:` field. **Dropping that piece changed no facet, because its region, both its countries and all
three of its themes sit above the bars on other pieces anyway.** Parser repaired to split on `---` LINES;
re-validated at 87 pieces and 41 of 41, and only then asked about the flip.

*The 12-26 daily run found its model right in the delta and wrong in both absolutes. This one found its
model right in the ANSWER and wrong in the POPULATION. Both errors cancelled, both would have passed a
check of the answer, and both were found only by validating the instrument against something it did not
produce. A model that agrees with the artefact can still be reading a different corpus.*
