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

---

# Second content run of the same Dubai day — opened 2026-12-17 15:09:32Z = 19:09 +04

**NOTHING SHIPPED AND THAT WAS THE DECISION, NOT THE OUTCOME — for the second time today and for the same
reason, re-derived rather than carried.** The day's floor was met and served before either run opened. Read
at the top of this run with `qa_prior_publication --observe` and `run_envelope.py`: the origin serves the tip,
**strand 0**, and **Edition 08 stands at three rows at 7 of 8 against its three remaining window days, 18 to
20 December, one each, zero margin**, with **Edition 09's seven rows fenced to 2026-12-21** and **Edition
10's flags fenced to 2026-12-28.** *There is no row on this board whose flip buys a day, and every flip that
is possible spends a day somebody else already covers.* So this run spent itself on Edition 10, which opens
28 December and must flip **two** pieces in one commit. **Five commits, one at the close of each cell (#96).
`qa_register_shape` CLEAN before every ledger commit.**

**WHAT MOVED A CELL, in the order it was done:**

**1. Edition 10 row 2, `2026-12-16-adek-five-test-pages`, CELL 6 — 5 of 8 → 6 of 8** (`ab47f76`). Verdict:
`content-drafts/verdicts/2026-12-17-adek-five-test-pages-verification.md`. **PASS, RETURNED WITH ITEMS. NINE
ITEMS, ALL REPAIRED IN-RUN IN BOTH EDITIONS.** **The worst of them is an enumeration that does not add up to
its own total**: four artefacts said the `2026-08-06` group of six is two English-only addresses plus *three*
real policy pages in both languages, which is eight, and **the Editor's own verdict had certified that
enumeration as *enumerated and matching*.** It is **two**. *#57/#70 at a cell that had already passed a cell
built to catch it.* **Three absolutes did not reproduce and all three were repaired to the relation they
actually hold**: nineteen sentences became *36 nodes, 36 sentences, 28 distinct*; *eighteen figures* became
16 occurrences of 13 distinct under three tokenisations and **zero** under a fourth; and **the 6,887-byte
difference measured 6,995**, with six anchor choices tried (6,995 · 6,964 · 7,013 · 6,940 · 7,083 · 6,999)
and none of them 6,887 against a document byte-identical on refetch. **The ten-probe instrument was retired
for a population test** — the real Arabic nursery page carries 18 text nodes of 40 characters or more, a
furniture control carries 1, three of the twins carry 0, two carry exactly 1 each and it is verbatim from the
real page, and **2 of the 18 appear anywhere in the test tree** — and **the whole 343-document register was
swept to answer one sentence**: the role sentence occurs in the served text of **exactly 1 of 343** and the
raw markup of **exactly 1 of 343**. *An absolute that will not reproduce is not a figure, and a probe list is
not a population.*

**2. Edition 10 row 2, CELL 7 — 6 of 8 → 7 of 8** (`5b4248d`, `6d75a69`). Bill:
`content-drafts/verdicts/2026-12-17-adek-five-test-pages-cell7-bill.md`. The still at 4,441 bytes, 17 ink
lines and 2 orange, no `<text>`, with **40 prose clauses asserted against coordinates re-parsed out of the
written file and 0 failed on the first run**; the card at 708 bytes. **The #114 bill: 185 quantities, 152 in
body, 33 owing in 24 distinct tokens, all 24 paid**, register 1,424 → 1,448, **yield 0 of 24 — the third
consecutive piece to return none** — and one of the 24 is `443`, the TCP port inside the register's own
redirect target, the third *not a quantity at all* in this corpus after `#777` and `0640`. Both citation
gates were paid on a real worktree with both flags flipped: control CLEAN at **487 and 359**, flipped and
unpaid **FAIL at 12 registers with no row** in each, flipped and paid **CLEAN at 500 and 372**, and the pair
cites 13 distinct registers of which only 12 owed a row, the thirteenth having been swept by row 3 one day
earlier. **The page cost was derived from `taxonomy.ts`'s own facet bars before any sitemap was read and
landed exactly: +2**, 38 facets before and after.

**AND THE FLIPPED BUILD RED A GATE NO CELL 7 OF THIS OPERATION HAD SEEN: `qa_chrome_links`, not
`qa_body_links`.** *2 pointer(s) leave the base path /madar*, one per edition, both
`-> /Education-System/NurseriesTest`. **The body had reproduced the register's own anchor inside a code span,
and the renderer escapes `<` and leaves the rest literal**, so both served pages carried
`href="/Education-System/NurseriesTest"` — a quoted tag serving its own href. Repaired in four places by
describing the tag instead of reproducing it, all three values still quoted and literal. **The annotation's
copy was HALF-escaped** — literal opening tag, escaped closing tag — *which is why cell 5's sweep of 38 raw
tags counted it as escaped and passed it.*

**3. Edition 10 row 4, `2026-12-17-adek-nursery-slug-school-page`, CELL 3 — 2 of 8 → 3 of 8** (`9f846e5`).
Verdict: `content-drafts/verdicts/2026-12-17-adek-nursery-slug-school-page-editor.md`. **PASS, RETURNED WITH
ITEMS. NINE ITEMS, ALL REPAIRED IN-RUN.** **FOUR OF THE NINE ARE THE BRIEF'S FOUR OPEN QUESTIONS AND ALL FOUR
WERE ANSWERED WITH ZERO NEW REQUESTS TO THE REGISTER**, out of the 343-document sweep row 2 had taken hours
earlier in this same run. *A population read once in an edition is an instrument every later row of that
edition owns, and the drafter had no way to know it existed.* **Item 1 is a counting defect in the body's own
central sentence** — *The difference is three words*, where the two slugs are twelve tokens against ten and
the single contiguous run between them is **`Abu Dhabi`, two words.** **Item 2 doubles the finding**:
`twitter:title` is present on all four documents and identical to each one's `og:title`, so the borrowed
title sits in **two** elements of the head and not one. **Item 4 is the biggest and it is a CONTROL** — of the
**224 declared news addresses**, exactly **two** pairs stand in this piece's relation, and **the other pair
keeps its promise** in both languages and in all four title channels. **Item 5 is exact where the draft was
cautious**: the English inspection article's opening paragraph is **279 characters served word for word at
another declared address**, the department's own School Break Camps article, **and it is the sixth run of
text in both documents, each one's own opening paragraph.** **Item 9 was found while re-reading for length**:
the closing said the band counts *are quoted here only as the content a mis-promised address delivers*, and
**ruling 1 permits that quotation while the body never took it** — zero band counts anywhere, searched — so
the fence was repaired from narrowly observed to untouched. The annotation went **5 entries to 12**, twelve
distinct URLs, **zero raw tags inside `sources[]`**, and the body **1,429 → 1,899 words**, a 349-word
overrun taken deliberately: three compressions were made and **a fourth was refused, the closing section,
every paragraph of which is a ruling fence.**

**ONE MEASUREMENT ABOUT THE RUN ITSELF, AND IT IS THE SECOND IN-RUN OBSERVATION OF THE CREDENTIAL DEATH.**
`run_envelope.py` read the full envelope at **minute 0.6** and returned
`CANNOT MEASURE — gh api exit 1: gh: Bad credentials (HTTP 401)` at **minute 68.5**, while `git push`
continued to authenticate and carried five commits to `origin` after it. *The API-dependent reads were done
in the first minute by rule; what a run loses in its second hour is observation and not production.*

**WHAT IS NEXT.** **Edition 10 now holds TWO rows at 7 of 8 — rows 2 and 3 — which is the registry row's
floor of two met with eleven days to spare**, both with their flip costs measured, paid, proved and built,
both fenced to 2026-12-28, and **row 2's reciprocal rails must be re-counted at cell 8 because a rail cap is
a property of the board on the day.** Row 4 stands at 3 of 8 owing cells 4 to 8, **its cell 6 owed to a run
that is none of cells 2's, 3's or 4's** (2026-09-06), and row 5 at 1 of 8. **The edition's floor is six and
it has five rows, one of them parked**, so one more commission is owed before 28 December — and the slate
ranked four candidates behind this row's.

---

## Addendum — the run went on, and two more cells moved

*(The "what is next" paragraph above named row 4's cells 4 to 8 and row 5 at 1 of 8. This run then closed one
of each, which makes that paragraph stale by its own hand — and the cheap repair is this block rather than a
rewrite.)*

**4. Edition 10 row 4, `2026-12-17-adek-nursery-slug-school-page`, CELL 4 — 3 of 8 → 4 of 8** (`7ec7420`,
`db0d51c`). The Arabic composed, not translated: **1,467 body words against the English's 1,899, because cell
3 forbade padding to match in writing.** Dek 182/200, title 56/100, twelve source entries, twelve distinct
URLs, zero raw tags inside `sources[]` in both editions.

**ITS OWN QUOTATION CHECK CAUGHT A SPLICED SPAN IN THIS DESK'S FRESH ARABIC, IN THE PIECE'S SHARPEST FINDING,
TWICE.** All **21 guillemet spans across frontmatter and body in 12 distinct strings** were checked against
the bytes, and the register's list of six inspection domains opens «إنجازات الطلبة» where the quotation jumped
to the second item and **quoted the rest as though contiguous.** Repaired in body and annotation by ending the
quotation at the register's own colon and naming the first and last items separately, each verbatim, with the
six stated as counted. *This is the class row 2's Arabic gate met from the other side on 2026-12-17 — a span
that drops a register's own words to fit a lead-in — and it recurred one row later in the same run, which is
why the check is a script and not an eye.* **Every one of the 15 spans that claims to quote a register is
literal; the other six are two occurrences each of «مخيم», «صيف» and «عطلة», which the piece declares occur
zero times and which must therefore be absent.**

**AND THE COUNT IN THAT LEDGER CELL WAS ITSELF WRONG FOR ONE MINUTE** — written as *18 of 21 are LITERAL*,
corrected to *21 spans in 12 distinct strings, every one of the 15 that claims to quote a register is
literal*, because three absent strings appearing in both the annotation and the body are six rows and not
three. *A count of spans is a count, and the first draft of the sentence announcing the check got it wrong in
the same breath.*

**One refinement the English edition does not have:** of the six occurrences of «معايير» in that document,
**one is inside the framework's own name**, «إطار معايير الرقابة والتقييم المدرسية الموحدة في دولة الإمارات»,
which lets ruling 9's fence be written in the register's own words rather than translated into them. **And
`contains_composites: false` was added to the English draft at this cell**, where row 2 carried its absence to
cell 7 and red `qa_pair_frontmatter` on it eight hours earlier — *the same run's own defect, closed one row
later at the cell that can still reach it cheaply.* The pair agrees before it reaches the gate: date, country,
region, level, type, edition, themes, rails and `contains_composites` identical, and the **twelve source URLs
identical as a set and in order**, which is #42 pre-paid two cells early.

**5. Edition 10 row 5, `2026-12-17-adek-index-two-clocks-one-register`, CELL 2 — 1 of 8 → 2 of 8**
(`f2faebf`). **1,450 body words inside the house range, dek 187/200 and title 58/100 counted at the cell that
wrote them**, five source entries, zero raw tags in `sources[]`, `contains_composites` present from the first
writing.

**EVERY FIGURE IN THE BRIEF WAS RE-DERIVED FROM THE FILE RATHER THAN CARRIED, AND TWO OF THEM ARE WRONG.** The
brief says eight of the ten Arabic-newer cases are public-holiday pages: **seven** are, and the eighth it
counted is a news item at **75 days**, outside the 5-to-28-day band it was grouped into, so the cases that are
not holiday pages are **three**. And the brief says eight single-page utility paths disagree at 100% on a
denominator of one each: **eleven** segments hold exactly one shared path and **eight of the eleven**
disagree. *The eight was right and its denominator was missing, which is the difference between a count and a
rate — and it is the brief's own ruling 10 turned on the brief.* **Everything else reproduced to the digit:**
347, 343, zero undated, 171 / 170 / 170, **55**, gaps 1 / 187 / 2,535, 40, 26, **45 against 10**, the four
deepest gaps in order, 60 and 56 distinct dates, **2022-07-18 on 55 English paths and 47 Arabic**, and
**2019-09-18 on 9 Arabic paths and none in English.**

**RULING 8 WAS DISCHARGED BY FETCHING AND NOT BY INFERRING, AND IT NARROWED THE FINDING:** `/en/Services`
answers **302 in 209 bytes** titled *Object moved* and hands the reader to `tamm.abudhabi`, and
`/ar-AE/Services`, **which the index does not declare, answers the same way** — 302 in 212 bytes, to the same
address with the Arabic locale segment, **the three bytes between them being the length of `ar-AE` against
`en`.** *So the Arabic does not lack the section, the Arabic index lacks the entry, and the English entry it
does carry points at no page of the department's own.* Rulings 4 and 5 were checked by search and not by
memory: `Saff` zero, `NurseriesTest` zero, `og:title` zero, and `/500` not printed at all although it sits in
this row's own gap list at 1,861 days.

**6. The row 5 brief amended where this run falsified it** (`767af3c`), both corrections written beside the
figures they replace with the superseded readings quoted. *The ledger had recorded "whether the brief needs
amending" as a question for cell 3; the cell that raised it answered it in two edits instead, because a
recorded question that costs two edits is a chore handed over rather than a judgment.*

**AND ONE OF THIS RUN'S OWN SENTENCES WAS CAUGHT BEFORE IT WAS SERVED:** the row 5 draft's annotation first
printed `c 2026` where the front page serves `© 2026 Abu Dhabi Government. All rights reserved` — the week's
curly/straight class with a different character in it, repaired against the bytes at the cell that wrote it.

---

## Addendum 2 — the run commissioned a sixth row and drafted it

**7. Edition 10 row 6, `2026-12-17-adek-parent-survey-no-figure`, COMMISSIONED — nothing → 1 of 8**
(`ccfbbfb`). Brief: `content-drafts/briefs/2026-12-17-adek-parent-survey-no-figure-brief.md`. Slate candidate
**H**, ranked **seventh of nine** — **and it was ranked seventh for a cost this run did not have to pay.** The
slate's own fence demanded *a sweep of the sitemap's other 171 English paths for a published result before the
body says the result is not published* and called H *the candidate most likely to fail Test 1*. **That sweep
was already on disk**, row 2 having fetched all 343 declared addresses at this desk earlier in this same run,
so the expensive half was free and **it was executed at cell 1 rather than deferred to cell 2.** *A
candidate's rank is a statement about what it would cost the run that takes it, and this one was re-priced by
a sweep somebody else had already paid for.*

**CANDIDATE G, RANKED FIFTH, WAS PASSED OVER ON A CONDITION WRITTEN INTO THE SLATE RATHER THAN ON A
PREFERENCE** — it must be commissioned by a run that has it as its **first** job, per the 2026-12-04 tone
condition, and this run was at its fifth cell. *The 2026-12-04 Palestinian Authority precedent working as
designed: a commissioning condition that names the position in the run, not the quality of the finding.*

**THE FINDING, AND THE SWEEP TURNED AN ABSENCE INTO A LOCATION.** The department runs an annual survey of
parents; its page describes the survey in full and gives no number of any kind — **English 1,336 served
characters whose only digits are `10` in a form-validation message and `2026` in the copyright line, Arabic
901 served characters with no numeral whatsoever.** Across the 343 declared addresses, **three name the
survey and exactly one publishes figures from a survey of Abu Dhabi's parents: a news item the index dates
2020-07-26 in both editions**, carrying eighteen percentages and opening *63% of Abu Dhabi parents participate
in ADEK school reopening survey, with 45% backing a return to school for the 2020/21 Academic Year.* **And the
two editions of that one item do not name the instrument the same thing** — the English calls it a *school
reopening survey* and the string `Parent Survey` occurs **zero** times in it, while the Arabic calls it
«استبيان أولياء الأمور», the programme page's own name for the annual instrument. **Whether they are one
instrument or two is not something either document says, and ruling 3 forbids the row from deciding it** —
the only ruling in that brief whose breach would make the piece false rather than merely wide.

**TWO OF THE FOUR OPEN QUESTIONS WERE ANSWERED AT CELL 1 RATHER THAN HANDED OVER:** `SoD` occurs in the served
text of **exactly one of the 343 declared addresses, this page, once** — unexpanded on the whole register and
not merely on its own page — and the Arabic news twin measures 142,060 bytes, 6,767 served characters and
eighteen percentages, the same count as the English. *The brief said for four minutes that cell 2 owed that
byte length; the cell that wrote it measured it instead.*

**RAILS PRICED AGAINST DISK, AND THE BOARD IS NEARLY FULL: of 77 approved targets ONE has a margin of 2 and
SEVEN have a margin of 1.** Three provisional targets were named, each exactly satisfiable and each at margin
0 after this row's claim, and **a fourth was declined with a reason rather than for want of a candidate** —
`2026-07-07-gaza-education-continuity` is the only target with margin 2 left and spending it would cost the
edition its last slack with rows still owed before 28 December. *The 2026-12-12 doctrine read in the other
direction: a rail not written at all is a payment too.*

**8. Edition 10 row 6, CELL 2 — 1 of 8 → 2 of 8** (`cad6995`). 1,173 body words, five source entries, three
rails, zero raw tags in `sources[]`, and **the dek over the cap at 215/200, flagged at compose with three
counted replacements (190, 154, 179) for the Editor to choose.**

**AND THE HAND-OFF'S OWN FIRST DRAFT ASSERTED 212, 195, 147 AND 182 AND WAS WRONG ON ALL FOUR, PLUS A BODY
LENGTH OF 1,250 AGAINST 1,173.** Caught by running the count instead of reading the sentence — in the same run
that had already corrected a span count inside row 4's own announcement of a span check. **Two count defects
in one run, both of them inside a sentence written to report a count.** *That has stopped being a coincidence
and become this run's signature: the number in a claim about numbers is the one nobody re-reads.*

**THE PIECE CARRIES ITS OWN CONTROL AND IT IS THE REASON THE SWEEP IS NOT REPORTED AS THE ANSWER.** Naming the
survey is one test and carrying a parent's figure is another, so the second was run separately: **four of the
343 documents carry a percentage within 120 characters of a word for parents, and reading all four leaves ONE
address in two editions** — the other two being an Arabic item whose 90% is an examination result with a
clause about parents choosing a school nearby, and an English item whose percentages are vaccination rates
with *in response to parents' interest in vaccinating their children* beside them. *A proximity search returns
four and an attribution test returns one, and the difference between those two numbers is why the first was
not published as the finding.*

**Ruling 9's second clause was discharged and asserted** — `href` zero, `<a ` zero, `</a>` zero in the body,
which is row 2's cell-7 `qa_chrome_links` red paid for in advance one row later — **ruling 2 checked by
counting** (six percent signs, the 63% and 45% twice each plus the control's 90%, and not one of the 2020
item's other sixteen), and **ruling 5 checked by search** (`55` does not occur, so row 5's distribution is not
retold).

---

## THE CLOSE

**SEVEN CELLS MOVED AND NOTHING SHIPPED, AND THE SECOND HALF OF THAT IS THE DECISION RATHER THAN THE OUTCOME.**
The day's floor was met and served before this run opened, Edition 08's three remaining window days are
covered by exactly three rows at 7 of 8, Edition 09's seven rows are fenced to 2026-12-21 and every Edition 10
flag is fenced to 2026-12-28. *There was no flip on this board whose cost was a day somebody is not already
covered by.*

**Edition 10 closes the day with FIVE LIVE ROWS AND ONE PARKED: two at 7 of 8 owing nothing but their flags,
one at 4 of 8, two at 2 of 8.** The registry row's floor of two is met with eleven days to spare and both of
those rows' flip costs are measured, paid, proved and built.

**WHAT IS NEXT, AND THE FIRST ITEM IS AN ARITHMETIC THIS RUN DID NOT SOLVE.** The directive's floor is **six
pieces an edition**, row 1 is parked to 28 December and may not clear, and **five live rows cannot ship six
pieces.** So **a seventh row is owed**, and the slate's remaining candidates each carry a condition: **F**
collides with row 4's own documents, **G** must be the first job of its run, **B** is part-anchored with
values owed from a publication this desk has not read, and **I** is conditional. *None of those is a reason
not to commission; they are the reasons the commission needs a run with its first hour, which this one no
longer had.* **Three cells are owed to desks that are not this one** — row 4's Arabic gate, and the Editor's
verdict on rows 5 and 6 — and **row 6's cell 6 is owed to a run that is neither its drafter's nor its
briefer's**, which is the same run twice over here.

**FOURTEEN commits, one at the close of each unit of work, NINE of them touching the ledger and
`qa_register_shape` CLEAN before every one of the nine. Nothing shipped, which was the decision and not the
outcome.**

*(**THIS PARAGRAPH AND THE ONE ABOVE IT WERE WRONG ON THREE COUNTS WHEN THEY WERE WRITTEN** — *eight cells*,
*eleven commits* and *six ledger commits*, against a measured **seven, fourteen and nine**. Derived with
`git log --oneline 6fef731..HEAD` and the same command with `-- content-drafts/_STANDING_LEDGER.md`; the cells
are the numbered items above, of which item 6 is a brief amendment and not a cell. **That is the THIRD count
defect of this run and the third inside a sentence written to report a count**, after row 4's span check
announced as *18 of 21* and row 6's hand-off asserting four dek lengths and a body length that were all wrong.
*The run named the pattern twice and then committed it a third time in its own closing paragraph, which is the
strongest form the lesson has: a closing count is written at the moment there is nothing left to check it
against except the thing it counts.*)*
