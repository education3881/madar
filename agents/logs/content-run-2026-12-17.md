# Content run — 2026-12-17 (Asia/Dubai)

**Opened 2026-12-17 01:04:47Z = 05:04 +04. NOTHING SHIPPED AND THAT WAS THE DECISION, NOT THE OUTCOME.**
The day's floor was met and SERVED before this run opened: the run before it flipped
**`2026-12-10-costa-rica-twenty-two-series-seven-last-years`** across the Dubai midnight, commit `6bdc030`,
derived with the prescribed form — `TZ=Asia/Dubai git log -S'approved: true' --diff-filter=AM
--date=short-local` returns **2026-12-17** — and both of its URLs were fetched **200** from this desk with
the live sitemap at **240** `<loc>`, exactly the 238 → 240 that flip predicted. State verified in the run's
first three minutes: `qa_prior_publication --observe` returned `astro-pages.yml` run **49896624910** on
`cae1ae1ac1c4`, conclusion **success**, the origin serving the tip of `origin/main`, **strand 0** — which
answers the deploy conclusion the 12-16 runs left owed, and it was asked early because the agent step's
`gh api` credential dies at 62 minutes.

**AND A SECOND SHIP TODAY WOULD HAVE STRANDED A DAY.** Edition 08 stands at **three rows at 7 of 8 against
the three remaining window days, 18 to 20 December** — three rows, three days, one each, **zero margin**,
with the Dominican Republic row naming 2026-12-20 in its own record and Colombia declared the spare.
Edition 09 holds **seven rows at 7 of 8 with their flags fenced to 2026-12-21**, the day its window opens.
*There is no row on this board whose flip buys a floor, and every row whose flip is possible spends a day
somebody else is already covered by.* **So this run spent itself on DEPTH, and it spent it on the thinnest
front: Edition 10, which opens 28 December and must flip TWO pieces in one commit** because
`qa_selector_coverage` limb 1 reds when the `current` edition holds exactly one approved piece and limb 2
when it holds none. Four commits, one at the close of each unit of work (#96). `qa_register_shape` CLEAN
before each of the two ledger commits.

**WHAT MOVED A CELL, in the order it was done:**

**1. Edition 09 row 7, `2026-12-15-alwaleed-mustaqbal-four-totals`, CELL 7 — 6 of 8 → 7 of 8**
(`e2e0689`, `963f580`). The still drawn and **27 prose clauses asserted against coordinates re-parsed out of
the written SVG, 0 failed**; the card rendered at 1,098 bytes and opened; the pair placed held with
`qa_pair_frontmatter` CLEAN. **The #114 bill measured at 191 quantities, 157 in body, 34 owing in 21
distinct tokens, all 21 paid** — register 1,393 → 1,414 — and **the yield is 0 of 21, the first piece in
this operation's record to return no #114 yield at all**: six document byte lengths, five sitemap byte
lengths, six served-character counts, two differences, a header delta and an HTTP status. Three real
quotation defects repaired, all in the EN annotation with the body correct in every case, where the register
writes curly and this desk had written straight — **and the counter-control is what stops the repair becoming
a new defect: the same host uses BOTH conventions**, `"Mustaqbal III Project"` and `"Mustaqbal – Phase II"`
being straight-only, tested both ways, with one sentence carrying both. **The whole flip commit was then
BUILT on a worktree, which no cell 7 of this operation had done before**: with the four rails written it is
**exit 0 on all forty gates and the sitemap moves 240 → 246**, at exactly the +6 the facet bars in
`web/src/lib/taxonomy.ts` predicted before any sitemap was read; **without them `qa_body_links` reds with
exactly `[en]` and `[ar]`, *no piece points at it*** — the one gate no cell 7 can pre-pay, measured rather
than reasoned about.

**2. Two ledger rows where the table and the status cell beside it disagreed** (`1614022`). Edition 09 row 5,
`2026-12-14-dubai-cares-framework-only-one-is-searchable`, read **7 of 8** in its status cell with the
**Verifier and Still+og columns EMPTY**; the verdict, the cell-7 bill, the still, the card and the placed
pair are all on disk, so the prose was right and the table was silent, and both records were restored from
the files. Edition 10 row 3's Arabic-gate record sat **one column to the right, in the Verifier column**, so
**the table said cell 6 was closed when no verification verdict existed on disk at all.** Moved into its own
column and the Verifier reset. **`qa_register_shape` was CLEAN before and after both repairs**, which is the
finding: it checks a table's SHAPE and not its SENSE, and a record in the wrong column is well-formed. A
contiguity scan of all five edition tables now reports zero gaps.

**3. Edition 10 row 3, `2026-12-16-abu-dhabi-nursery-seats-two-announcements`, CELL 6 — 5 of 8 → 6 of 8**
(`6b70350`). Verdict:
`content-drafts/verdicts/2026-12-17-abu-dhabi-nursery-seats-two-announcements-verification.md`. **PASS,
RETURNED WITH ITEMS. Every figure in both bodies reproduces at a second desk** — five byte lengths, four
served-character counts, 347 entries and 343 distinct and 4 duplicates and 0 missing `<lastmod>`, the four
`<lastmod>` values, the four dates, three derived quantities, the four breadcrumb claims, the percentage
enumeration, the four string counts and the tatweel count. **THE OPEN QUESTION CELL 3 LEFT IS CLOSED AND
NONE OF ITS THREE OPTIONS IS THE ANSWER:** all **112** declared English news addresses swept, one fetch
each, zero errors — **39 of 112, 35%, carry a breadcrumb whose visible text is not their own headline, drawn
from 16 DISTINCT wrong headlines** (one on 14 pages, one on 7, one on 4), running from sitemap index 0 to
111 so the defect is not confined to the newest, with the `href` correct on all 112. One sentence carrying
that bound was composed into the English body and composed into the Arabic.

**4. Edition 10 row 2, `2026-12-16-adek-five-test-pages`, CELL 4 — 3 of 8 → 4 of 8** (`923e248`, `459d047`).
The Arabic edition composed, not translated, twelve source entries, dek 178/200, **all 17 distinct guillemet
spans checked against bytes fetched at this cell and 17 of 17 literal.** Three desks now stand over this
row's four closed cells, which is the widest spread any row of this edition has had at this point.

---

**THE RUN'S FINDING, AND IT IS A FRONTMATTER KEY NO READER EVER SEES.** Both live Edition 10 rows carried
`publisher`, `read` and `note` in their `sources[]` entries beside `title` and `url`.
**`web/src/content.config.ts` declares `sources` as `z.array(z.object({ title, url }))` and
`web/src/pages/articles/[...slug].astro` renders `s.title` and `s.url` and nothing else**, so every byte of
`note` would have been dropped — **silently, on a GREEN build**, because Zod strips unknown keys rather than
failing on them. English notes of 893, 654, 912, 1,055 and 324 characters sat against titles of 71, 54, 71,
48 and 62: the provenance was almost entirely in the discarded key. **Row 2 carried it across all twelve of
its entries**, with titles as short as 8 and 9 characters. **No approved piece in this corpus uses `note:`**,
swept. Repaired by folding all three keys into `title` in all three files, 44 folds, proved on copies first
— body byte-identical, every note's text present in the output, the URL list unchanged and in order,
`title` and `url` the only keys left, and every file parsing as YAML afterwards.

*No gate could have caught it.* Every citation instrument this operation owns — `qa_claim_registers`,
`qa_citation_identity`, `qa_annotation_figures` — reads `sources[]` and takes `title` and `url` as **given**;
not one of them asks whether a key it does not read exists. And a held piece is not in the collection, so
**not even the schema had seen these files.** #163's family with the instrument blind on the INPUT side
rather than the output side.

**AND IT HAD ALREADY FALSIFIED A MEASUREMENT.** Row 3's #114 bill read **45 quantities and 10 owing, all ten
on the ARABIC side and ZERO on the English**, because `qa_annotation_figures.annotations()` reads `title:`
values only and the English notes were invisible to the bill for the same reason they were invisible to the
reader. After the fold: **93 quantities, 74 in body, 19 owing, and still exactly 10 DISTINCT.** *The English
side's apparent zero was the defect, not a clean sheet, and the fold doubles the occurrence count while
adding no new token.*

**THREE MORE DEFECTS WERE FOUND BY READING REGISTERS THIS RUN HAD NO NEED TO RE-FETCH.** A straight
apostrophe where the register writes `Abu Dhabi’s`, U+2019, with no ASCII apostrophe anywhere in that string
— **the third register this week in that class.** The two 1,671-character Arabic documents measured **three
places and six character positions** apart, where both bodies said *three characters* and named *the title,
the heading and the breadcrumb*: «الخاصة» against «العامة» is **two letters and not three**, the three
differing places in SERVED text are the `h1`, the last breadcrumb item and the navigation title beside it,
and the `<title>` elements differ the same way OUTSIDE served text — **so the enumeration mixed a served
site with an unserved one**, and the cause of the apparent three is that each document carries BOTH words in
its left-hand navigation. And both bodies quoted the error page as *Page Not Found. This page you were
looking for doesn’t exist.* when the register serves **two elements, no full stop between them, and
`doesn't` with a STRAIGHT apostrophe** — the document holds exactly one curly apostrophe and one straight
one, and this is the straight one. **FOURTH REGISTER THIS WEEK IN THE CURLY/STRAIGHT CLASS AND THE FIRST IN
THE OPPOSITE DIRECTION.** *The lesson is not that registers write curly. It is that an apostrophe is a
quoted character and has to be read off the bytes in whichever direction they run.*

**ONE MEASUREMENT ABOUT THE RUN ITSELF.** `run_envelope.py` read the full envelope at **2.4 minutes** and
again at **50 minutes**, both times successfully; `qa_prior_publication --observe` answered at minute 3.
Every API-dependent read was done in the first three minutes by rule and not by habit.

**WHAT IS NEXT.** **Edition 08's last three days are covered with zero margin** — three rows at 7 of 8 for
18, 19 and 20 December, one each, the Dominican Republic row naming its own date and Colombia the declared
spare — so a run that flips a fourth Edition 08 row strands a day, and **a run that spends one of their rail
targets strands it just as surely.** **Edition 09 is seven rows at 7 of 8 for its seven days, fenced to
2026-12-21**; its row 7 now owes nothing but its flag, and its flip is measured, paid, proved and **built**.
**Edition 10 is the thin front: it opens 28 December and must flip TWO pieces in ONE commit**, and of its
three rows one is parked at 2 of 8, row 2 stands at 4 of 8 owing cells 5 to 8, and row 3 stands at 6 of 8
owing cells 7 and 8. **Row 2's cell 5 is owed to a desk that is not this one and its cell 6 to a run that is
none of cells 2's, 3's or 4's; row 3's cell 7 must re-measure the #114 bill against the PLACED pair** rather
than against the drafts, because a draft's hand-off section is not served (the 2026-12-02 Brunei lesson), and
its still's `desc` must carry no edition ordinal, which is decided at cell 8 by whatever flips in between.

---

## Addendum — the run went on, and Edition 10 row 3 reached 7 of 8

*(The "what is next" paragraph above named row 3's cell 7 as owed. This run then did it, which makes that
paragraph's last sentence stale by its own hand — the fourth time this operation has recorded a forward
question and answered it inside the same run, and the cheap repair is this block rather than a rewrite.)*

**5. Edition 10 row 3, `2026-12-16-abu-dhabi-nursery-seats-two-announcements`, CELL 7 — 6 of 8 → 7 of 8**
(`f14e368`, `e4f1781`). Bill:
`content-drafts/verdicts/2026-12-17-abu-dhabi-nursery-seats-two-announcements-cell7-bill.md`.

**The still is the piece's finding drawn rather than captioned:** two long rules at one height with **160
pixels of clear page between them that nothing crosses**, two date uprights under each with the **second of
each pair orange** — the second and different date the index publishes for each announcement — and below
each a block at **one rule to the thousand seats, four under the left and twelve under the right.** 4,070
bytes, 20 ink lines and 2 orange, no `<text>`. **27 prose clauses were asserted against coordinates re-parsed
out of the written file and the first run failed one:** the `desc` claimed the right block is *exactly three
times the left block's count and exactly three times its height*, and the count is three times while **the
height cannot be** — a stack of *n* rules spans *n − 1* gaps, eleven pitches against three. Repaired in the
prose with the arithmetic stated, **the drawing untouched because the drawing was right**, re-asserted at 27
and 0 failed. *Seventh asset-prose defect in a fortnight and the FIRST caught by an assertion written before
the file was read back rather than by a cell looking at a finished asset.*

**The #114 bill re-measured against the PLACED pair, and the draft reading was one row short.** 93
quantities, 73 in body, **20 owing in 10 distinct tokens**, against 19 owing on the drafts. The difference is
`0640`, which the English draft carried inside its hand-off section — never served — **the 2026-12-02 Brunei
lesson reproduced exactly**, and found at a cell with slack because cell 6 had said in writing that this cell
must re-measure rather than carry the number. Ten rows written, register **1,414 → 1,424**, and **the yield
is 0 of 10**, the second consecutive piece to return no #114 yield at all.

**Both citation gates were measured on a flags-flipped worktree and paid there** — `qa_claim_registers
--check` red at **five registers with no row**, every one cited by this pair and by no approved piece —
with the control on the real tree CLEAN at **487 and 359** and the proof on the flipped tree CLEAN at
**492 and 364**, so the piece adds exactly five to each.

**The page cost was derived before any sitemap was read and landed exactly: +2.** 38 facets before and 38
after, nothing crossing a bar in either direction — `country/United Arab Emirates` already exists because
**the approved corpus holds four UAE pieces**, and the total moving 77 → 78 does not move the topic ceiling
because `n < total/2` is `n ≤ 38` at both. The flipped tree's sitemap holds **242** against the origin's
**240**.

**And the whole flip commit was BUILT — the second cell 7 in this operation's record to do it, both of them
today.** `npm run build` exit 0 with 26 green assertions, `npm run gates` CLEAN on **all twelve** build-job
gates including `qa_body_links`, with the four reciprocal rails written in both editions. **So the rail
arithmetic is executed and not predicted:** inbound at the slug is **0**, the four targets stand at room 1,
2, 1 and 1 with demand from other held rows of 0, 1, 0 and 0, and **the flip may write at most four and must
write at least one, with Hunan's second slot belonging to the Panama row.** Those rooms are a reading of
2026-12-17 and **the flag may not move before 2026-12-28**, so cell 8 re-counts.

**One claim in the SIBLING row's hand-off was falsified by that tally and is recorded rather than repaired,
being unserved prose:** `2026-12-16-adek-five-test-pages`'s cell-3 hand-off calls
`2026-05-27-uae-madrasa-tiktok` *the only approved UAE piece in the corpus*, and there are **four**. *A
geography's coverage is derivable in one command and was asserted from memory — the Iraq lesson at a second
desk, five weeks on.*

**SO THE BOARD CLOSES BETTER THAN THE PARAGRAPH ABOVE LEFT IT.** Edition 10 now holds **one row at 7 of 8
owing nothing but its flag, with its flip cost measured, paid, proved and built**, and one at 4 of 8 owing
cells 5 to 8. **The registry row's floor of TWO still binds**: Edition 10 cannot open on 28 December with one
piece, so **the edition's remaining need is a SECOND row at 7 of 8 by then**, which is row 2's four open
cells over eleven days and roughly thirty runs. **Row 2's cell 5 is owed to a desk that is not this one and
its cell 6 to a run that is none of cells 2's, 3's or 4's.**

**Six commits, one at the close of each unit of work. `qa_register_shape` CLEAN before each of the three
ledger commits. Nothing shipped, which was the decision and not the outcome.**
