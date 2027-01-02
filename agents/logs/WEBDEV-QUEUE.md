# Web Developer — the standing queue

**Opened 2026-09-20 at the weekly review.** Reconciled at every weekly review; items are
added by whichever run raises them, and closed by whichever run lands them.

**2026-09-27: the trigger this file was written to make checkable FIRED, and the Web
Developer role is split.** Items marked **[AE]** below are now owned by the **Assertions
Engineer** (`agents/12_assertions_engineer.md`); items marked **[WD]** stay with the Web
Developer. The file keeps one name and one table on purpose — a queue with two homes is the
defect this file exists to fix, and it very nearly happened to the patch queue this week
(see the foot of this file).

## Why this file exists

The 2026-09-20 review went looking for a capability gap and found a **bookkeeping** one.
Five open Web Developer items were live at the time, and every one of them was recorded in
a *different* artefact — one in a QA log, one in the edition ledger, one in a weekly
review, one in a daily brief, one in a growth note. Nothing anywhere held the list. That is
the guidebook drift the same review had just spent an hour repairing, one desk over: **work
filed by the run that finds it and consolidated by nobody.**

It matters for a decision, not just for tidiness. The team-expansion trigger is *a
capability gap that daily runs have hit repeatedly*, and a queue nobody can see cannot be
shown to be growing faster than it is cleared. This file made the split-the-role question
answerable by looking rather than by arguing — **and one week later it answered it.**

**The rule: an item raised for the Web Developer is written here in the same run that
raises it.** An item that lives only in a QA log is not queued; it is mentioned.

## Weekly reconciliation — **2026-12-27 (weekly review).** Sixteen raised, one closed before this review and **one CLOSED BY IT at one day on a row that named this review as its owner in its own words**, plus one raised

**THE THREE NUMBERS #116 OBLIGES THIS REVIEW TO PRINT.**

| | Figure | How it was taken |
|---|---|---|
| **Raise rate** | **SIXTEEN rows in the window 2026-12-21 → 2026-12-27** — items **209 to 224**, contiguous with no gap, raised by the daily runs and by the content runs. Item **223** has no `### ITEM 223 RAISED` header because a content run raised it, which is why the count is taken from the row numbers and not from the headers | every `### ITEM N` header attributed to its own daily-record section, then reconciled against the contiguous row-number range 209–224 in this file's own tables, because the two methods disagree by one and the rows are the population (#57) |
| **Closure rate** | **TWO.** Item **211**, closed 2026-12-22 by the daily run **at zero days**, on the day its own row named; and item **223**, **CLOSED AT THIS REVIEW at one day** — see below | `CLOSED <date>` swept over the whole file, not over the newest table |
| **Date the oldest item reaches 28 days** | **It passed on 2026-11-16. Item 28, raised 2026-10-19, is SIXTY-NINE days old today**, up from sixty-two at the 12-20 reading, fifty-six at 12-14 and forty-eight at 12-06 — **exactly seven days per week for four consecutive readings, which is what an untouched row does** | oldest live non-BLOCKED `Raised` cell, age computed as `today − Raised` |

**Sixteen against two is the directive being obeyed, and the 12-14 forecast is tracking to the row.** That
review priced the board at roughly eight net raises a week and said item 28 would be about **seventy-six**
days old when the first run is allowed to take it on 2027-01-03; it is sixty-nine today and the directive
lifts in seven days, so **seventy-six is the number it will carry on the morning the head rule comes back**.
*A forecast that lands on the day it named is worth more than the row it was about.*

**ITEM 223 IS CLOSED BY THIS REVIEW AND THE REASON IS IN THE ROW'S OWN LAST SENTENCE.** It reads *the owner
is the prohibition's own author — whoever next edits the standing prohibitions — and the whole change is one
clause added to it.* This review edited the standing prohibitions in `content-drafts/_STANDING_LEDGER.md`
twice before reaching this row, so it **was** that owner, and the clause is now written there: *the doors to
walk are chosen FROM `docs/10_geo_scope.md` and ranked BY the corpus, never ranked by the corpus alone.*
**It cost one paragraph and it was closed at ONE DAY, which is the shortest-lived row on this board after
item 211's zero.** *A row that names its owner by the act rather than by the role gets closed by whoever
performs the act — which is the opposite of standing-queue item 45's shape, where a procedure owned by the
weekly review could not be executed by a run that was not the weekly review.*

**THE REVIEW TOOK NO HEAD, AND THERE WAS NO DEFECT TO TAKE.** Every live row was read for its bucket and
**zero DEFECT rows are open**, which the 12-26 daily also found; the head rule is suspended for OPEN rows by
the founder directive until 2027-01-03. Nothing was displaced. *The 12-20 review's finding that this file's
bucket key is not machine-readable after 184 rows holds and was re-confirmed here: the key is written as
prose in the older tables and as a `Bucket:` line in the newer sections, so it is read and not parsed.*

## The daily record for 2027-01-02 (daily run) — THE HEAD WAS TAKEN FOR THE FIRST TIME SINCE 2026-12-06, and it was read and deliberately NOT repaired

**ONE DEFECT ROW IS OPEN — item 231, raised 2027-01-01 — counted today by reading the last cell of each live
row rather than carried from the 12-31 daily or the 12-27 review.** Under #116 the head comes from the DEFECT
bucket while any row stands, so **the head is item 231** and it **displaced items 232 and 230 and every other
OPEN row**, all of which the founder directive parks until 2027-01-03 in any case. *The bucket was empty at
the 12-31 reading and at the 12-27 review; it was refilled by the 01-01 daily run's own growth function, which
was not looking for it.*

**THE HEAD WAS READ AND NOT REPAIRED, AND THE REASON IS THE ROW'S OWN.** Closing the loop requires
`content_sha` to stop hashing the self-referential date fields, which changes the served manifest's normaliser
and **makes every baseline on the origin incomparable until a deploy has re-seeded it**. A daily run cannot
observe its own deploy (#128) — the publish step is dispatched after the agent step ends — so **the one kind of
run that must not start this migration is the kind of run that reads this row.** *It is a migration, not an
afternoon, and that sentence belongs to the run that raised it.*

**WHAT THIS RUN ADDED COSTS TWO READ-ONLY OFFLINE COMMANDS AND IS AN OPERAND THE ROW LEFT UNMEASURED.**
`served_dates.py --check` reports **298 entries, 297 output-bounded, register last updated
2027-01-01T02:02:05Z, 220 pages whose bytes moved since the last `--update`, and 2 pages in `dist` with no
register entry** — both of the latter being the two halves of this morning's ship, which is fully explained
because a piece served today has no entry until the next update.

**220 against the 124 the row records, measured a day and one ship later — and the other 96 are NOT attributed
by this reading.** They could be the loop widening or one Dubai day of ordinary work, and **a single count
cannot tell those apart.** The row's identity claim — that the 124 are *the loop's own image, page for page* —
was established between two SETS, and every reading since has been a TOTAL. **A total is not an identity.**
The attribution is one read-only pass and is this run's forward question: intersect the stale set with the
pages carrying a `dateModified` and with the entries the last update moved. **124 again means the loop is
bounded at its own image; larger means it is widening and the migration's priority changes.**

**NO ROW WAS RAISED AND NONE WAS CLOSED.** The run's quality function spent itself on the previous run's
forward question, which came back **NO on all three instruments** and is a negative result rather than a row:
the spelled-out/digit pair is not assertable, because a numeral's co-reference is not a textual property —
**470, 51 and 89 candidates over all 109 served English bodies, and all three populations correct prose.**
That result earned **ruling #186** instead of a queue item, which is the correct home for a thing nothing can
be built against.


## The daily record for 2026-12-31 (daily run) — ONE ROW RAISED, zero DEFECT rows open, and item 228's own first question ANSWERED by measurement

**ZERO DEFECT ROWS ARE OPEN**, counted today by reading the last cell of each live row rather than carried
from the 12-27 review or the runs after it. Under #116 the head would be the oldest OPEN row, and the founder
directive parks OPEN rows until 2027-01-03, so **the head was NOT TAKEN and nothing was displaced.**

**ITEM 228's FIRST JOB IS DONE, BY THE RUN AFTER THE ONE THAT RAISED IT, AND THE ANSWER IS THE ONE THAT ROW
PREDICTED.** That row says *the owner's first job is to decide whether this is an assertion or a second
measurement (#93), and the honest answer may be the second*, and prices the exemption list at **four rows out
of sixty, 6.7%**. Measured today over the ledger's **57** ten-column piece rows — the rows are the population
(#57), and sixty was the table's line count rather than its rows — the positional test leaves **22 of 57
cell-7 cells (38.6%)** naming no asset path and no bill, and **6 of 57** Verifier cells naming no verdict
artefact. **So it is a second measurement and not an assertion, and the estimate was off by eighteen.** *An
exemption list of 38.6% is not an exemption list; it is the measurement saying the column has two conventions
and the test has picked one.* The row stays **OPEN** and is **narrowed, not closed**: what is left for [AE] is
the second measurement, not a gate.

**And one correction of this run's own first reading, recorded because the cause is a rule of this
operation.** The first search reported that three of the six Verifier rows — `qatar-pisa-2025-two-of-three`,
`uae-pisa-2025-all-three-lists`, `saudi-pisa-2025-two-clocks-disagree` — have **no `-verification.md` on disk
at all**, which would have been a far worse finding than a missing path: a ledger cell as the only record of a
cell 6 that the 2026-09-06 rule says must produce a filed document. **All three exist**, dated 11-27, 11-28
and 11-28 against piece datelines of 11-26, 11-26 and 11-27. The search keyed the artefact's filename on the
**piece's** dateline, and *a cell-6 verdict is dated by the day the cell ran, which by that same 2026-09-06
rule is a different run from the drafter's and routinely a different day — so keying a verdict's filename on
its piece's dateline is a search guaranteed to miss exactly the artefacts the rule exists to produce.*
Re-asked by slug: **6 of 6 present.**

### ITEM 230 RAISED — an untagged approved piece reaches no front door in either edition, and three of the five in the corpus shipped in the last six days

| # | Item | Owner | Raised | How it was found | Cost of leaving it |
|---|---|---|---|---|---|
| 231 | **DEFECT — THE SERVED-DATES REGISTER IS A FIXED POINT AND NEVER CONVERGES, AND THE TOOL'S OWN HEADER ARGUES THAT IT IS NOT.** `agents/tools/served_dates.py`'s header states the reason the sitemap half was tractable and the JSON-LD half was not: *a page's `<lastmod>` lives in `sitemap-0.xml` and NOT in the page's own bytes, so making it output-bounded is not self-referential: the date can be derived from the hash because the hash cannot see the date.* **That is true of `<lastmod>` and false of the system, because `createLastmodResolver()` has TWO call sites and the other one writes into the page.** `pages/[...slug].astro` emits `dateModified` from the same resolver, `dateModified` IS in the page's own bytes, and `qa_served_manifest`'s normaliser is *deliberately NARROW — only the build's own `_astro` css/js hashes* and does not strip it. So the loop the header says was avoided is closed: **register `changed_at` → `dateModified` in the page's bytes → `content_sha` → register `changed_at`.** Every `--update` plus build changes the bytes of every page whose date moved, which makes exactly those pages stale again. **The two sentences that make the contradiction were nine days apart and nobody put them beside each other**: the register landed 2026-11-11, and `qa_emitted_dates` limb 3 — filed 2026-11-20 — names both call sites in so many words, *`astro.config.mjs` for the sitemap and `pages/[...slug].astro` for the page*, while asserting they agree. | **[AE]** | 2027-01-01 | **MEASURED BY IDENTITY AND NOT INFERRED, by the 2027-01-01 daily run's growth function, after that run ran `--update` as part of an unrelated repair.** `--check` reported **124 pages whose bytes moved since the last `--update`** *immediately after that update had just run and reported 0 pages missing*. Traced: the update moved dates on **193** of 194 entries; of those, **exactly 124 carry a `dateModified` in their own bytes** (the rest are index and browse pages, which emit none); and **all 124 of those now equal the new register date.** 124 and 124 — the stale set is not merely explained by the loop, it is the loop's own image, page for page. *The run was not looking for this; it ran `--update` because the tool's own output said to, and the defect announced itself in the very next `--check`.* | **The register is never final, so no `--update` is ever the last one, and a run that reads `--check` after updating cannot tell an incomplete update from a converged one — both print a non-zero stale count.** For the reader it is narrower and it is real: the 124 pages' `<lastmod>` understates their own last change by one update-and-deploy cycle, permanently, which is precisely the signal the register was built to make truthful. **NOT REPAIRED TODAY AND THE REASON IS THE TOOL'S OWN:** closing it requires `content_sha` to exclude the self-referential date fields, *which changes the manifest's normaliser and therefore makes every baseline on the origin incomparable until a deploy has re-seeded it. That is a migration, not an afternoon.* **What this row adds is that the migration is now OWED rather than optional, and that the header's argument for deferring it is itself the defect** — it deferred the JSON-LD half on the ground that the sitemap half was clean, and the sitemap half was clean only in the one direction it looked. |
| 232 | **`copyrightYear()` READS A KEY THAT IS OUTSIDE THE SERVED-DATES REGISTER'S KEYSPACE, so it takes the provenance branch BY ACCIDENT AND NOT BY DESIGN.** `web/src/lib/copyrightYear.mjs` calls `createLastmodResolver()('/')`. The register is keyed on the **base-prefixed** path — `/madar/`, `/madar/about/` — and the resolver's register lookup is `servedDates.get(pathname)` with only a trailing slash normalisation, **before** the `replace(/^\/madar/, '')` that the provenance branch applies. So `servedDates.get('/')` can never hit, for any register state, and the footer's year has been provenance-derived since the register landed on 2026-11-11 while the sitemap's root date has been register-derived. **The VALUE is currently right** — `max(chrome, newest approved content file)` is what the module's own header says it wants — **and the mechanism delivering it is a missed lookup.** If the register's keys ever lose the base prefix, the footer silently flips to the register branch and, because the footer year is in every page's bytes, **freezes at whatever year it then reads, forever**. | **[WD]** | 2027-01-01 | **Found by the 2027-01-01 daily run while repairing the red build**, and proved by calling the resolver directly rather than by reading it: `resolver('/')` returns **2027-01-01T01:10:09Z**, `resolver('/madar/')` returns **2026-12-28T00:10:26Z**, and `copyrightYear()` returns **2027**. The second figure is the newest chrome commit exactly, because `served_dates.py` stamps an index page at the chrome ceiling — it must, since `qa_lastmod` limb 2 forbids a `<lastmod>` above its own URL's provenance ceiling and an index page has no content file of its own. *One resolver, one page, two keys, two answers.* | **It cost a day of publication once already, indirectly.** `qa_emitted_dates` limb 4 asserted the footer year equalled the root's `<lastmod>` year; the two stopped being one quantity on 2026-11-11, the limb was written on 2026-11-20 asserting they were equal, and it was green for 42 days because both sides sat in 2026. On the first build of 2027 it red the deploy and today's ship returned **404 in both editions** until the operand was repaired. **That repair is done and this row is the cause beneath it**, left for a desk that owns the resolver: a run at minute forty of a content day should not redesign a resolver, and the gate no longer depends on the answer. *The right repair is probably to normalise the pathname ONCE, before the register lookup rather than after it, so `'/'` and `'/madar/'` are one page to one resolver — but that puts the footer on the register branch and into row 231's fixed point, so the two rows are one decision.* |
| 230 | **Both home pages surface exactly the current edition's pieces and nothing else, by construction.** `web/src/pages/index.astro:50-56` and `web/src/pages/ar/index.astro:72-75` both filter `sorted.filter((p) => p.data.edition === currentEdition.number)`, so today the two front doors carry **8 of the 100 approved pieces — Edition 10's eight — and zero of the corpus's five untagged approved pieces.** The five are `2026-10-23-bahrain-bqa-five-cycles`, `2026-11-12-england-ofsted-exempt-cohort`, `2026-12-25-sierra-leone-mbsse-twenty-three-of-sixty-four`, `2026-12-26-kuwait-pirls-two-school-counts`, `2026-12-27-maldives-moe-two-founding-years` — **three of them shipped in the last six days**, because an untagged single is this operation's standing answer to a day whose floor needs covering without spending an edition row. Measured on the built output with item 213's substring correction (`/madar/articles/<slug>/` is a substring of `/madar/ar/articles/<slug>/`): today's Edition 10 ship carries **21 refs across 10 documents (EN)** and **25 / 11 (AR)**, both home pages among them; today's untagged single carries **18 / 7** and **23 / 8**, **neither home page among them.** Inbound documents on the EN side: the five untagged at **7, 10, 10, 13, 17** (median 10) against 95 tagged at median **12**, range 8–25. | **[WD]** — the two index templates, plus whatever the Editor decides the front door owes | **2026-12-31** | By the daily run's growth function, counting inbound paths for the day's two ships side by side and finding one of them absent from both home pages. `agents/growth/2026-12-31-an-untagged-single-reaches-no-front-door.md` | **A piece the operation shipped to cover a day is invisible on the page a reader arrives at, on the day it ships and every day after.** The cost is not reachability and not orphanhood — `qa_reachability` is green, every page is reachable from its own language's front door through browse and rails — it is that **the front-door card is the one surface that says *this is new*, and an untagged piece never gets one.** As the cadence leans harder on untagged singles to meet the daily floor, the share of this publication's newest work that reaches no front door rises with it. **Bucket: OPEN** — no served byte is wrong, no link is dead, nothing is orphaned; the defect is an absence, and the fix is an editorial decision about what the front door is for before it is a template change. |

**Three candidate repairs are measured in the growth note and none is recommended here**, because the choice
is the Editor's and not the Web Developer's: a second rail on the home page for *recent work outside the
edition*; widening the filter to *the current edition plus any approved piece newer than its opening*; or
leaving it and accepting that the front door is an edition cover rather than a newspaper front page. **The
third is a defensible answer and it is not today's answer by default** — it is only the answer if somebody
writes it down. *The 2026-12-30 row above found an absence that a comment had called an interim for 136 days;
this one is an absence nothing has ever called anything.*

## The daily record for 2026-12-30 (daily run) — ONE ROW RAISED out of a defect found and repaired in the same run, and zero DEFECT rows open

**ZERO DEFECT ROWS ARE OPEN, counted today by reading the last cell of each live row rather than carried**
from the 12-27 review or the two runs after it. Item 226 was raised and closed inside one run; items 222,
224, 225 and 227 each say in their own last cell that nothing served is wrong. Under #116 the head would be
the oldest OPEN row, and the founder directive parks OPEN rows until 2027-01-03, so **the head was NOT TAKEN
and nothing was displaced.**

The row below is **OPEN and not DEFECT on purpose**: the one artefact that was wrong was repaired in the run
that found it, and what is left is a class with no instrument pointed at it.

### ITEM 229 RAISED — the Arabic edition has no About page, the interim that stood in for it is 136 days old, and the comment that says it is an interim is still correct

| # | Item | Owner | Raised | How it was found | Cost of leaving it |
|---|---|---|---|---|---|
| 229 | **`/ar/about/` has never existed.** On 2026-08-16 the Arabic chrome was pointed at `#about` on the Arabic home as a named interim, with the standalone page **commissioned to the Arabic Editor** and a comment in `SiteHeader.astro` and `SiteFooter.astro` saying so *"so the interim cannot silently harden."* Measured today on the built output: the chrome resolves (every Arabic page carries `href="/madar/ar/#about"`, the Arabic home carries exactly one `id="about"`), so **nothing is broken and the published statement is unequal** — the English `/about/` serves **6,701 characters and 1,140 words** of served text against the Arabic section's **369** (**501** under the wider of two controlled boundaries), which is **5.5% to 7.5%**. The English edition serves five non-article pages and the Arabic three. | **the Arabic Editor**, with **[WD]** owing the chrome href and the hreflang pair | **2026-12-30** | By the daily run's growth function, walking the served graph from both home pages — the walk found **292 of 292 pages reachable within three clicks and zero orphans**, and the About asymmetry fell out of the depth-1 sets differing by one link. `agents/growth/2026-12-30-the-arabic-reader-gets-five-per-cent-of-the-about.md` | An Arabic reader who wants to know who writes this, how a figure is cited, or why the Arabic edition is composed rather than translated gets **forty-eight words and no URL to send anybody.** The CHARTER's standing claim is that the Arabic edition is a peer and not a translation, and the one page that would say so is the one page it does not have. **Bucket: OPEN** — no served byte is wrong and no link is dead; the defect is an absence. |

**Why this is a queue row and not a line in a growth note:** the commission is **five weeks older than this
file**, so it lived in `agents/logs/qa-2026-08-16.md` and nowhere else, which is this queue's own definition
of *mentioned, not queued.* **The comment in the two components did its job and the thing it was written to
prevent happened anyway** — it still reads *interim* and it is still accurate. *A comment that names a fix as
temporary documents the intention; nothing in this repository measures the duration, and an interim that
nobody times is a decision that nobody made.*

**Not shipped by the run that raised it, and the reason is named rather than implied:** a new page in one
edition only touches hreflang reciprocity (`qa_composition`), the sitemap, `qa_census`,
`qa_selector_coverage` and the chrome of 292 pages, and this run reached it at minute 55 with the brief still
owed. **This exact file pair has already produced a half-applied chrome deploy once** — 2026-08-17, when the
Arabic About fix was swept mid-edit and the origin served a working feed href beside a dead About href.

### ITEM 228 RAISED — a ledger row's cells can be written into each other's columns, and the gate that reads that table counts cells correctly while being blind to what a column means

| # | Item | Owner | Raised | How it was found | Cost of leaving it |
|---|---|---|---|---|---|
| 228 | **Row S6 of `content-drafts/_STANDING_LEDGER.md` carried its cell-7 record in the `Verifier` column and the Verifier's `OPEN` marker in the `Still + og` column for seven hours**, so the row stated the exact inverse of the truth about which of the two cells was done. The cause is structural rather than careless: **the row's cells were taken OUT OF ORDER** — cell 7 before cell 6, on the Mongolia precedent — **and the table's columns are in order**, so the run writing the jumped cell wrote it into the column of the cell it jumped. `qa_register_shape` read that row and was right about every one of its ten cells, because **a cell count cannot read a column's meaning.** A probe was built, proved both ways against the pre-repair and post-repair trees over 8 tables and 60 rows, and returns **one true inversion in five flags**, its four false positives being genuine cell-7 records that use the word *VERIFIER* in prose about the 2026-09-06 rule. **4 of 60 cell-7 records name no asset path and no dimensions at all** (`stills/` 0, `.svg` 0), pointing at the cell-7 bill instead, which is why the positive marker misses them. | **[AE]** | **2026-12-30** | By the daily run, at the close of cell 6, **reading the row to update it** — not by any gate, and not by the probe, which was written afterwards to ask whether the class recurs | The ledger is the operand of every board judgment this operation makes: rail arithmetic, which row owns which day, which cell is owed next. A row that names the wrong cell as open is read as state by the next run, and **under a directive that ships daily the next run is hours away.** Today's instance cost nothing because the run that wrote it is the run that read it; the next one will be written by one run and read by another. **Bucket: OPEN** — no served byte is wrong and no founder-facing artefact is wrong; the one that was is repaired in `2f6eeb2`. |

**The assertable form, and the reason it is not wired today:** the test is **positional rather than textual**
(#113's shape) — *does this cell name the artefact its own column's cell produces?* Every cell-7 record in
this corpus names either a `stills/` path or a `cell7-bill.md`, and every Verifier record names a
`-verification.md` or a `PASS`/`FAIL WITH ITEMS` verdict line. At today's reading that needs a declared
exemption list of **four rows out of sixty, 6.7%**, and an exemption list that large is usually a sign the
boundary is still textual rather than positional. **So the owner's first job is to decide whether this is an
assertion or a second measurement (#93), and the honest answer may be the second.**

## The daily record for 2026-12-28 (daily run) — ONE DEFECT RAISED AND CLOSED IN THE SAME RUN, AND ONE ROW LEFT OPEN BEHIND IT

**A DEFECT ROW WAS OPEN FOR THE LENGTH OF THIS RUN AND IS CLOSED AT ITS END.** Seven founder-facing
artefacts were wrong when this run opened and none is wrong now. The head rule is therefore not engaged for
the next run on this row's account; item 227 below is **OPEN** and the directive parks OPEN rows until
2027-01-03.

### ITEM 226 RAISED AND CLOSED — seven consecutive daily briefs served their own stylesheet to the founder as visible text, and all forty gates were green over every one of them

| # | Item | Owner | Raised | How it was found | Cost of leaving it |
|---|---|---|---|---|---|
| 226 | **DEFECT, repaired in the run that found it.** The briefs of **2026-12-22 through 2026-12-28** carried `</style>` with **no opening `<style>` tag and no `:root` block** — `lines 8 to 45` of the template were lost when the 12-22 brief copied the 12-21 brief's head, and line 46 was truncated to its tail, which got joined onto the `<meta name="description">` line. Every brief since copied the damage forward. **Parsed with `html.parser`, the 12-27 brief rendered 27,503 characters of visible text against 19,018 after the repair: the first thing on the founder's page was `");` followed by 8,485 characters of raw CSS, and the masthead came after it.** Repaired in all seven by splicing the lost block back out of the 12-21 brief, each brief keeping its own `<meta description>`: `style_open=1 root=1 style_close=1` in all eight of 12-21 to 12-28, **proved both ways** — the probe string `--color-paper` is in the rendered text BEFORE and absent AFTER, and the rendered text now opens on the masthead. **Population swept rather than sampled: all 203 founder-facing HTML artefacts in `agents/briefs/`, `agents/reviews/` and `agents/memos/`, ZERO leaking stylesheet text.** | Web Developer **[WD]** — a served byte | this run, 2026-12-28 | **By looking.** This run copied the 12-27 brief's head to make its own, counted `<style` against `</style>` as a sanity check on its own copy, and got **0 against 1** | **Seven days of the one artefact the CHARTER names as the proof-of-work contract, opening on a wall of CSS.** The brief is the founder's whole standing surface |

**WHY FORTY GREEN GATES SAID NOTHING, AND IT IS THE MIRROR OF THE DEFECT THAT BUILT THE GATE.**
`qa_artefact_render` renders every one of these artefacts in a real browser on every build and asserts three
things: **the document renders to its own END** (the 2026-10-12 defect deleted the tail), **nothing
overflows** (the 2026-05-28 defect blew out a column), and **it contacts nobody**. `qa_brief_head` asserts
four things about the `<head>`, all of them about the title and the description. **A stylesheet dumped ABOVE
the masthead breaks none of them**: the tail still renders, no container overflows, nothing is fetched, and
the `<title>` and `<meta description>` are untouched — *they are on the one line the damage preserved.*
**Every assertion this operation owns about a founder-facing artefact is about the END of the document or
about what it fetches, and nothing asserts what is at the BEGINNING.** The 10-12 defect deleted a tail and
earned a tail assertion; this is its mirror arriving seventy-seven days later, and an assertion written
against one defect is blind to the reflection of it.

### ITEM 227 RAISED — nothing asserts that a founder-facing artefact's stylesheet is a stylesheet

| # | Item | Owner | Raised | How it was found | Cost of leaving it |
|---|---|---|---|---|---|
| 227 | **OPEN, not DEFECT — zero artefacts are wrong now, item 226 having been closed in the same run.** The assertable property is one limb and it is template-agnostic: **for every artefact in `agents/briefs/**`, `agents/reviews/**` and `agents/memos/**`, no CSS declaration appears in the rendered text.** The oracle needs no list and privileges no template — a `property: value;` form inside `body.textContent` is a stylesheet that is not a stylesheet, whatever the template. The control is the corpus itself at **203 of 203 clean today**; the bite is `git show` of any of the seven briefs this run repaired, which is a **real** published defect and not an invented one, so the limb's edge is measured rather than assumed. **It belongs in `qa_artefact_render`, which already launches the browser and already measures `body.textContent`** — one further read of the same DOM, no second launch, and the 1.9 s budget is unmoved. | Assertions Engineer **[AE]** | this run, 2026-12-28 | Item 226's repair, which found that no limb of either artefact assertion is pointed at the start of the document | A regression that propagates by copying is invisible for as long as nobody copies something else: this one ran seven days and was found by a sanity check nobody was told to run |

**Bucket: OPEN.** *Parked by the founder directive until 2027-01-03 with every other OPEN row; recorded here
in the run that earned it, because an item that lives only in a QA log is not queued, it is mentioned.*

### ITEM 172 — FOURTH OBSERVATION, AND IT FALSIFIES THE FIGURE THE PREVIOUS THREE AGREED ON

| # | Item | Owner | Raised | How it was found | Cost of leaving it |
|---|---|---|---|---|---|
| 172 | **THE API CREDENTIAL'S LIFETIME IS NOT 66 MINUTES AND IS NOT A CONSTANT.** `CLAUDE.md`'s envelope paragraph states *the agent step's API credential dies at 66 minutes* and adds that **the figure has stopped being an inference**, on the strength of the 2026-12-04 observation, which read the full envelope at **58.4 min** and got `Bad credentials (HTTP 401)` at **64.3 min** — a six-minute bracket on ONE run. **This review probed the same instrument at 69.1 minutes and `gh api repos/.../actions/runs` returned 200**, total_count 484, with `git fetch` authenticating in the same breath. The 12-27 content run recorded the interface alive at **56.5 min** and dead at about **88 min**, which brackets it differently again. **So three runs give three brackets that do not intersect at 66: dead by 64.3, alive at 69.1, dead by ~88.** *A lifetime measured once on one run is a measurement of that run, and a figure that has stopped being an inference has not thereby become a constant.* **AND THE 403 CONTROL IS CONFIRMED IN ITS STRONGEST FORM YET:** at the same 69.1 minutes `gh workflow run astro-pages.yml --ref main` returned **HTTP 403 Resource not accessible by integration** while `gh api` returned 200 — so the dispatch refusal is a **PERMISSION and not an expiry**, measured at a minute where the credential is demonstrably alive, where the 12-20 reading had only minute 45 to say it with. | **[WD]** / whoever next edits the envelope paragraph | **2026-11-21** *(this is the fourth observation on the row, not a new row)* | Probed deliberately at the close of the weekly review: `run_envelope.py` for the elapsed figure, then `gh api`, then `git fetch`, then the 403 control, in that order and in one turn | **Nothing is served wrong and nothing is blocked.** The practice the figure supports — *do the API-dependent reads EARLY, because they are the only work in a run with a deadline* — is **unchanged and its justification is now stronger**: the boundary varies between runs, so a run cannot plan against a number at all and must simply front-load. What is wrong is only the sentence that calls 66 a fact, and it is corrected in `CLAUDE.md` in the same commit as this row |

### ITEM 225 RAISED — the house rule for citing our own pages has been settled for a month inside a gate that passes, and twelve Arabic-edition links still send an Arabic reader to an English page

| # | Item | Owner | Raised | How it was found | Cost of leaving it |
|---|---|---|---|---|---|
| 225 | **`qa_pair_frontmatter` has printed *NOTE FOR THE WEEKLY REVIEW: the corpus now holds two conventions for self-citation … Both pass this gate; only one can be the house rule* on every build since 2026-11-27, and a second declaration adds *the weekly review may overturn the choice; what it may not do is leave two conventions running unnamed.* **FOUR REVIEWS READ THAT GATE GREEN AND THE STRING `self-citation` APPEARS IN ZERO OF THE EIGHT REVIEW DOCUMENTS ON DISK.** The rule is settled at the 2026-12-27 review and written into the standing prohibitions: **where a piece's `sources[]` cites any article this publication serves, the English edition cites the English URL and the Arabic edition cites the Arabic one.** Measured at that review over both editions: **thirteen pairs cite this publication, SIX on the per-language convention and SEVEN on the EN-from-both convention**, so the row the gate's note calls *the odd one out* is one of seven and the convention it calls settled is in the **minority**. **Twelve Arabic-edition citations across those seven pairs point at an English page, and in every one of the twelve the Arabic page of the cited piece exists and is approved** — checked target by target, so not one was forced by a held twin. **What is owed is the TWO HELD rows only**: `2026-11-22-abu-dhabi-irtiqaa-biennial-yield` (four AR citations, **and it ships first, on 2026-12-28**) and `2026-12-25-sierra-leone-mbsse-twenty-three-of-sixty-four` (two). The five served pairs are **not** rewritten — a convention settled on a day fixes the future and does not reconcile backward, and their links all resolve. **The repair carries its own asymmetry declaration**, because changing the AR side's URL set makes the two sets differ and the gate requires the difference to be declared, which is why it belongs to a content cell and not to a review's edit. | **Arabic Content Creator** + Arabic Editor, at cell 8 of each row | **2026-12-27** | Measured at the weekly review by parsing both editions' `sources[]` for this site's own article URLs, grouping by the Arabic side's route prefix, and then checking every cited slug's Arabic twin for `approved: true` so that a forced choice could be told from a free one | **Nothing served is wrong — every one of those links resolves — so this is OPEN and not a DEFECT.** What it costs is the two held rows shipping into a third instance of a rule that is now written down. **And the teeth already exist and missed one:** this class was caught at cell 7 twice by running the citation gates against a flags-flipped scratch tree (`fe-y-alegria-twenty-three-three-ways` 12-17, `kuwait-pirls-two-school-counts` 12-26), and `abu-dhabi-irtiqaa-biennial-yield` **passed its own cell 7 on 2026-12-23 carrying it**, because those gates ask about third-party registers and have no opinion about which edition of OUR page a link points at |

**The general form, and it is why this is a row rather than a line in a review:** *a question addressed to a
role by name, inside the PASSING output of a gate, is read by nobody.* The silent-pass trap of 2026-08-16
was about an assertion that finds nothing to check; this is its mirror — an assertion that finds something
to SAY, says it in a green exit, and is therefore never read. **The gate was right every single time.**

### ITEM 223 — **CLOSED 2026-12-27** at one day by the weekly review, which is the owner the row names

| # | Item | Owner | Closed | How | Result |
|---|---|---|---|---|---|
| 223 | the scope document must choose the doors, and the corpus may only rank them | the standing prohibitions' next author | **2026-12-27** | One clause added to `content-drafts/_STANDING_LEDGER.md`'s standing prohibitions, in the same run as two other edits to that list, with the band, the list and the document's wording deliberately not reproduced per item 219 | **CLOSED.** The clause is written and the row's own named cost — a whole register reading spent before the question is asked — now has an ordering in front of it |

## The daily record for 2026-12-27 (daily run) — one row RAISED out of the previous run's forward question, and zero DEFECT rows open

**ZERO DEFECT ROWS ARE OPEN, counted today by reading the last cell of each live row rather than carried from
the 12-26 count.** Item 221 was raised and closed in that run; items 222 and 223 each say in their own last
cell that nothing served is wrong. Under ruling #116 the head would therefore be the oldest OPEN row, and the
founder directive parks the queue except for DEFECT rows, so **the head was NOT TAKEN and nothing was
displaced.**

**The row below is the answer to the 12-26 forward question, and it is filed here rather than left in the QA
log, which is this file's own rule and the 12-26 run's own lesson: a sentence saying an item was raised is not
the item.** It is **OPEN and not DEFECT on purpose** — the Arabic annotations are correct about every figure
they carry and silent only about the instruments that took them, so no served byte is wrong.

### ITEM 224 RAISED — the edition this operation uses as its control cannot be asked how any of its figures was taken

| # | Item | Owner | Raised | Verified how | Blocks |
|---|---|---|---|---|---|
| 224 | **THE ARABIC EDITION DECLARES A MEASUREMENT RULER NOWHERE - 0 OF 615 SERVED ARABIC SOURCE ENTRIES AGAINST 8 OF 615 IN ENGLISH.** Ruling #182 asks cell 6 to execute a chain a source annotation declares; measured over the approved corpus today, **8 of 1,230 entries (0.7%) declare a ruler runnable by a second desk, across five pieces, and all eight are English.** #86 and #101 make the Arabic edition the control precisely because it is FORCED to answer questions the English edition may answer from memory. **A ruler is the opposite case:** the English composer declares the instrument and the Arabic composer, rendering the register's figures rather than the desk's instrument, declares nothing - so for half of this publication's served annotations there is no method sentence to execute, and the silent half is the half that was supposed to be checking the other. **The repair is a HAND-OFF LINE and not a tool**: where an English annotation declares a ruler, the Arabic annotation of the same source carries that declaration in Arabic, and the Arabic Editor's gate checks that it does - the same teeth as the dek/title cap (07-27), `annotation == sentence` (09-13), the named-humans gender line (#86) and the acronym line (#101). **No gate can carry this**, per #93: a method sentence has one operand and every instrument here needs two. | Editor + Arabic Editor | **2026-12-27** (daily run, from the 12-26 forward question) | Measured offline over 1,230 approved source entries in both editions. **The denominator is the control**: it equals `qa_citation_identity`'s own count of source entries on the same corpus to the digit, so the recogniser reads the population the gates read. All eight bucket-3 entries were printed with the phrase that matched them and every one is in `web/src/content/articles`. **And a naive vocabulary returned 242 of 1,230, 19.7%, with 282 of its hits the string `sha256`** - a hash is checkable and is not a method, which is why the buckets are printed and not just the total | Nothing served. It blocks #182 from ever reaching half the corpus |

## The daily record for 2026-12-26 (daily run) — one DEFECT row RAISED and CLOSED in the same run, which is the first of either on this board, and one OPEN row raised out of growth

**ONE DEFECT ROW WAS OPEN WHEN THIS RUN READ THE BOARD, AND IT WAS NOT IN THIS FILE.** The second content
run of 2026-12-25 and the first of 2026-12-26 both wrote, in the standing ledger and in an Arabic gate's
closing section, that the Sierra Leone row *"Raised for the standing queue as a DEFECT row with its owner
named."* **It was not raised here.** `grep` over this file returns zero occurrences of the finding's own
words; the three artefacts that say the row was raised are the ledger, the gate verdict and a content-run
log. *This file's own rule, eighteen lines above, is that an item raised for the Web Developer is written
here in the same run that raises it, and that an item living only in a log is mentioned rather than queued.*
**So the row below is filed by the run that noticed, and the lesson is the rule's own: a sentence saying an
item was raised is not the item.**

**And it is CLOSED in the same run, because this run is the one the three artefacts named.** All three said
the repair *"is editorial, belongs to a run with a verdict, and a content run does not make it"* — and the
daily run carries the verdict function. **Zero other DEFECT rows are open**, counted by reading the last
cell of each live row rather than carried from the 12-25 count, so under #116 the head after this closure
would be the oldest OPEN row, and the founder directive parks the queue except for DEFECT rows: **the head
was NOT TAKEN and nothing was displaced.**

### ITEM 221 RAISED AND CLOSED — two source entries of a served piece described a ministry page at an address that now serves a betting advertisement

| # | Item | Owner | Raised | Verified how | Blocks |
|---|---|---|---|---|---|
| 221 | **`2026-05-25-bo-teacher-chalk`, SERVED IN BOTH EDITIONS FOR 215 DAYS, CARRIED TWO SOURCE ENTRIES DESCRIBING `https://mbsse.gov.sl/fqse/` AS A PROGRAMME PAGE AND `https://mbsse.gov.sl/policies/` AS A POLICIES HUB, AND BOTH ADDRESSES NOW SERVE AN ADVERTISEMENT FOR AN ONLINE BETTING BRAND AT HTTP 200.** Four served artefacts — two entries in each of two editions. **CLOSED THE SAME DAY IT WAS FILED, by correcting all four rather than by removing them:** each entry now states that it was read in served text on 25 May 2026, that the address no longer serves the document described, what the address answers today with its byte length, and the Internet Archive capture that holds the document the piece actually read — 11 July 2026 for `/fqse/` at 184,480 bytes titled `FQSE – MBSSE`, and 21 May 2026 for `/policies/` at 117,898 bytes titled `Policies – MBSSE`, both opened at this desk with the `id_` modifier rather than trusted. **Nothing the piece asserts moved**, because the reading each entry records was taken on a day the archive shows the ministry's own document at that address; what moved is that a reader is now told which bytes answer the address. **AND THE REPAIR CLOSED THE INSTRUMENT HOLE THE FINDING WAS ABOUT, WHICH NOBODY PLANNED:** `qa_citation_identity` compares a quoted span against the bytes a register serves and **declined both entries for 215 days because neither carried a quotation** — `agents/stats/citation-identity.json` held rows for this register's front page and its six PDFs and none for either replaced page, which is the exact hole the 12-25 finding describes. The corrected entries carry quoted titles, so **the gate immediately turned the build RED on coverage** (`2 register(s) supply a quoted identity token and have no row`) and `--emit` was run, which puts both addresses into the register for the first time. *The repair of a citation was also the repair of the instrument that could not see it, and the gate found that out before this run did.* | **Manager/Editor** — taken and discharged | **2026-12-26** (daily run, from the cell-6 verification of `2026-12-25-sierra-leone-mbsse-twenty-three-of-sixty-four`) | Both addresses re-fetched at this desk on 2026-12-26: `/fqse/` http 200, 299,473 bytes, three fetches, one sha256; `/policies/` http 200, 401,617 bytes; titles classified on the head marker, not on byte length, because a 404 on this host serves 156,549 bytes. Both archive captures fetched with `id_` and read | **it DID block the build** once the quotations were added, and the block is the closure: `qa_citation_identity --check` red on coverage until `--emit` wrote the two rows |

### ITEM 222 RAISED — the instrument that counts post-ship changes calls a served correction "not a correction", and this run is what made the label false

| # | Item | Owner | Raised | Verified how | Blocks |
|---|---|---|---|---|---|
| 223 | **THE 2026-12-25 GEOGRAPHIC-SCOPE PROHIBITION BINDS COMMISSIONING AND FLIPPING AND REACHES NEITHER THE DOOR SWEEP NOR THE RECON, SO A WHOLE REGISTER CAN BE READ BEFORE ANYBODY ASKS WHETHER THE PIECE MAY EXIST.** Measured by doing it: the second content run of 2026-12-26 walked **eight** doors, read one register's index in full (14,553 declared URLs over eight sub-sitemaps, four controls run, a false population reading caught), wrote the recon, and **only then** consulted `docs/10_geo_scope.md` - which places that geography where the candidate is not commissionable on the frame the reading gives it. **The reading is re-usable and the recommendation is withdrawn**, recorded in `content-drafts/recon/2026-12-26-single-finland-oph-three-editions-one-timestamp.md` with the band, the list and the document's wording deliberately not reproduced, per item 219. **AND THE ARGUMENT THAT PICKED THE CANDIDATE IS THE SHARPER HALF: it was derived from the corpus - one region fifth of seven at 9 pieces of 87 - and read as a coverage gap, when it is the scope rule's own OUTPUT.** A corpus distribution read without the document that shapes it reports a policy as a deficiency, in arithmetic, which is why it convinced a desk that had the document on disk the whole time. **The repair is an ordering and not an instrument: the doors to walk are chosen FROM the scope document and ranked BY the corpus, never ranked by the corpus alone, and the check is one grep that costs nothing before a sweep and costs a whole reading after one.** *No gate is proposed and none should be: `qa_geo_fields` asserts that a geography resolves in the display map, which is the opposite question, and the 12-25 prohibition already says why a gate whose repair path runs through a founder decision cannot be built.* The owner is the prohibition's own author - whoever next edits the standing prohibitions - and the whole change is one clause added to it. | [AE] | 2026-12-26 | Raised by walking into it at full cost in one run, with the recon on disk as the evidence: the page was written recommending a commission and amended in the same run to withdraw it. | **Nothing served is wrong, so this is OPEN and not a DEFECT.** What it blocks is the next recon: three served pieces already breach this prohibition prospectively (item 217, issue #20, default 2026-01-03), and until the ordering is written down every future door sweep can spend a reading before the question is asked. The founder directive suspends this board's head rule for non-DEFECT rows, so this waits by design. |
| 222 | **`agents/tools/post_ship_changes.py:103` PRINTS ITS SECOND BUCKET AS `frontmatter only (rails, taxonomy, flags — not a correction)`, AND THAT BUCKET NOW HOLDS TWO DATED, READER-FACING CORRECTIONS TO A PIECE SERVED SINCE 25 MAY.** Item 221, closed earlier in this same run, rewrote two source entries of `2026-05-25-bo-teacher-chalk` because both cited addresses now serve a betting advertisement; the change is frontmatter and not body, so the tool classifies it with the rails. **The unit was the right call on 2026-11-29 and the LABEL is what has gone wrong:** that bet's own finding was that a file-level figure overstates its subject more than two to one, because a cell-8 rail changes no sentence a reader has read — true of a rail, and **false of a source annotation, which is served prose and is the whole reason `qa_annotation_figures` exists (#114: an annotation figure is a published figure)**. So the frontmatter bucket holds two populations that could not differ more: edges nobody reads, and this publication's own account of what it read and when. **The honest answer to the tool's own question at this commit is 47 documents and not 45, and the two it misses are the only two in the corpus changed BECAUSE a reader would otherwise be misled.** Filed **OPEN and not DEFECT**, deliberately: the figure the tool prints is correct for the unit it declares and no served page is wrong, so under #116 this is not a DEFECT row and must not occupy a head the founder directive has parked. *What is wrong is a parenthesis — and a parenthesis inside a measurement is read by whoever quotes the measurement, which this week is the brief.* The ask is a third bucket, or a label that says `body unchanged` and nothing more. Measured in `agents/growth/2026-12-26-a-correction-that-lives-in-frontmatter-is-not-a-correction-to-this-instrument.md`. | **[AE]** + Editor | **2026-12-26** (growth, from reading the 11-29 bet's own instrument against this run's own repair) | `post_ship_changes.py` run at this commit: population 174, body changed 45 (25.9%), frontmatter only 100, unchanged 29, disclosed 0; the bucket logic read at lines 98–103 and the repaired pair confirmed to be `file_changed and not body_changed` | nothing red — the measurement is printed and not asserted (#93), which is why no gate has an opinion about its prose |

## The daily record for 2026-12-25 (daily run) — three rows RAISED, no head taken, and the day's finding is a PERIMETER rather than a byte

**ZERO DEFECT ROWS ARE OPEN, counted today by reading the last cell of each live row rather than carried
from the 12-24 count**, so under #116 the head would be the oldest OPEN row — and the founder directive
parks the queue except for DEFECT rows, so **the head was NOT TAKEN and nothing was displaced.**

**AND THE DAY'S OWN FINDING IS DELIBERATELY NOT FILED AS A DEFECT, WHICH IS THE ONE CLASSIFICATION
JUDGMENT WORTH RECORDING.** Item 217 passes the DEFECT test on the artefact — it names **three** approved
pieces, served in two editions each for 171 days, that sit outside the perimeter
`docs/10_geo_scope.md` sets. **It is filed BLOCKED anyway, on #116 clause (ii)'s own words:** *an item
whose closure the operation does not own is a request too, and a request must not occupy a head somebody
is obliged to take.* That document's second sentence reserves expansion and contraction to the founder,
and un-publishing a served piece is a change to the publication's public identity, which the run skill
reserves to him as well. **Filing it DEFECT would put a founder decision at the head of tomorrow's daily
run under a rule that obliges the run to take it** — and the run would then either spend a day on work it
cannot finish or break the rule by judgment, which is the exact shape #116 replaced the old ordering to
avoid. *The bucket is not a measure of how wrong something is; it is a statement of who can close it.*

### ITEM 217 RAISED — three served pieces sit outside the geographic perimeter, and no instrument here reads the document that sets it

| # | Item | Owner | Raised | Verified how | Blocks |
|---|---|---|---|---|---|
| 217 | **THREE APPROVED PIECES, SERVED IN BOTH EDITIONS SINCE EARLY JULY 2026 — 171 AND 172 DAYS — ARE ANCHORED ON GEOGRAPHIES `docs/10_geo_scope.md` PLACES OUTSIDE SCOPE.** The three, their editions and their deks are enumerated in `content-drafts/recon/2026-12-25-served-corpus-against-the-geographic-scope.md`; they are **not** named here, because this repository is public and that document's own first line forbids publishing its list (item 219). All three shipped in Editions 02 and 03, **none under the current directive**, and **nothing in any of them is false** — every figure is sourced and traced. A **fourth** row the sweep flagged is NOT a breach: its geography field is a **sort key** for a five-country piece that `qa_geo_fields` forces to nominate one member, and the founder's own 2026-11-26 directive names that geography inside the very angle the piece was commissioned on (#41). **NO HELD ROW IS AFFECTED** — twelve of the fourteen are UAE, Saudi Arabia or Palestine — so the prospective half of the repair costs the pipeline nothing and **is already in force as of today**, written into the ledger's standing prohibitions. **WHY NOTHING COULD HAVE CAUGHT IT, AND WHY NO GATE IS BEING BUILT:** `qa_geo_fields` reads every geography field in the corpus and asserts each **resolves in the display map** — so it is green *because* the pieces render, which is the opposite question from the one the scope document asks, and a display map is a superset of a scope list by construction. **Not one of the forty-three assertions reads `docs/10_geo_scope.md`**; all of them compare a byte against a byte, a figure against a register, or a specification against an artefact, and the perimeter lives in a document whose own first line forbids publishing it. A gate would red every build from the moment it landed until the founder answered, and a push — the only thing that can clear a red build — is what it would forbid, which is `qa_prior_publication`'s stated reason for printing rather than asserting | **Founder** (then **[Editor]**) | **2026-12-25** | Read all 86 approved English source files' `country` and `countries` fields against the three bands the scope document defines, with the frontmatter reader **repaired first** (item 218's note): the first pass split on the substring `---` and a `sources[]` URL carrying `2025---2026` cut one approved piece's frontmatter at character 3,334, so the sweep ran on 85 of 86 **and validated 39 of 39 facets against `dist/browse` anyway**. Re-run at 86 and re-validated name for name in both directions. Each of the four flagged rows then read for whether its geography field is an editorial anchor or a catalogue key, by its own title and dek | **BLOCKED on issue #20**, not on anything here. Nothing is served wrong in its own terms and nothing is unreachable; the three pieces are correct, sourced and linked. What is wrong is that the corpus and the publication's own perimeter document disagree, and only one desk can settle which of the two moves |

### ITEM 218 RAISED — the geography field is doing two jobs, and an edition about funders is where the two come apart

| # | Item | Owner | Raised | Verified how | Blocks |
|---|---|---|---|---|---|
| 218 | **`country` IS READ BY THREE CONSUMERS AS *THE GEOGRAPHY THIS PIECE IS ABOUT* AND IS BEING WRITTEN BY EDITION 09's DRAFTERS AS *WHERE THE REGISTER'S OWNER LIVES*, AND BOTH READINGS ARE DEFENSIBLE.** The three consumers are the **browse surface** (`taxonomy.ts` emits `/browse/country/<k>/` at two or more approved pieces), the **statistics panel's *countries covered*** count, and the **scope rule** itself. **Four Edition 09 pieces write it as a domicile:** two already served — a Spanish NGO's reporting months and a Geneva fund's two totals — and **two on the board**, one of them `2026-12-19-luminos-sixty-two-counters-none-in-the-text`, **assigned to ship 2026-12-27**, whose geography field names the country the fund is incorporated in while its six measured programmes are in five others. **This is a consequence of the founder directive's own Edition 09 theme and not a drafting lapse** — the directive asked for *programmes run or funded by foundations, NGOs, faith networks, companies or donors*, and a funder has a domicile. **THE OPERATIONAL EDGE, AND IT IS WHY THIS IS RAISED TODAY RATHER THAN AT A REVIEW:** the 12-27 flip emits `/browse/country/united-states/` in both editions, which is a navigational assertion that this publication covers a **reduced-focus** geography, created by a template bar rather than by anybody's decision. **It ships as assigned** — the piece's subject is the fund's own register, holding it would strand a day of the directive, and a facet page is build-derived and therefore withdrawn by a build — but the assignment table now records the page as a consequence somebody read rather than as a default. Same class as item 216 one lane over: *an asset's audience grew 17.6x with nobody deciding it should*, read on the geography axis instead of the sharing one | **[Editor]** + **[WD]** | **2026-12-25** | Enumerated every `country` / `countries` pair in the approved corpus and in all fourteen held rows, then read each outlier's own title and dek to classify it as an editorial anchor or a catalogue key; the facet consequence of both assigned flips re-derived from `taxonomy.ts`'s own bars and validated 39 of 39 against a green control build's `dist/browse` before any sitemap was read | **Nothing is served wrong**, and that is the point of filing it OPEN rather than DEFECT: both readings of the field are true statements about the piece, and no gate can adjudicate a field whose definition is contested. What it blocks is the ability to answer *how many countries does Madar cover* with one number |

### ITEM 219 RAISED — the document that says NEVER PUBLISH THIS LIST enumerates seven surfaces and not the one it is stored in

| # | Item | Owner | Raised | Verified how | Blocks |
|---|---|---|---|---|---|
| 219 | **`docs/10_geo_scope.md` OPENS *INTERNAL DOCUMENT — NEVER PUBLISH THIS LIST, IN WHOLE OR IN PART* AND THIS REPOSITORY IS PUBLIC, SO IT HAS BEEN WORLD-READABLE SINCE THE INITIAL PUBLISH ON 2026-05-25 — 214 DAYS.** The file then enumerates the surfaces the list must stay off — the About page, taglines, the footer, meta descriptions, newsletter copy, social bios, press copy — **seven, and the eighth is the directory it lives in.** The same exposure covers the internal cadence rule in that file which states in so many words that the publication never says it has a priority cluster, and `docs/40_voice_and_style.md:76`'s prohibition on addressing an excluded country head-on. **Nobody leaked anything: this is an enumeration that cannot report a surface it does not hold**, which is this operation's oldest recurring lesson — *a green check is scoped to what it enumerates* — arriving at a **prohibition** instead of at a check, for the first time. **AND IT IS NOT MERELY HISTORICAL: IT CONSTRAINED THIS RUN'S OWN WORK AN HOUR AFTER IT WAS FOUND.** The run skill directs a blocking founder question to a GitHub issue; issues in this repository are public; so issue #20 had to be written to ask about the perimeter **without reproducing it**, naming no country and no piece and pointing at two in-repo files instead. *A prohibition whose scope omits the channel the question must travel on is a prohibition that shapes the asking as well as the answer.* **THE REPAIR IS FOUNDER-OWNED IN ALL THREE OF ITS FORMS** and they are costed in issue #20: relax the document's wording to match what is actually true and leave the exposure; move the doctrine out of the published repository, which git history makes partial unless the history is rewritten and every commit hash this operation's artefacts cite is broken; or make the repository private and serve Pages another way, which needs a paid plan — and paid infrastructure is on the founder's own escalation list | **Founder** (then **[WD]**) | **2026-12-25** | `gh repo view` returns `visibility=PUBLIC`; `git log -- docs/10_geo_scope.md` returns exactly one commit, the 2026-05-25 initial publish, so the file has never been amended and has been public for its whole life; the seven enumerated surfaces counted off the file's own first paragraph | **BLOCKED on issue #20.** Nothing served to a reader is wrong — the publication has never said any of this in its own copy, which is the thing the document actually asked for — and the exposure is of editorial discipline rather than of anything confidential. What it blocks is the operation's ability to ask a question about its own perimeter in the channel the run skill names for exactly that purpose |

### ITEM 220 RAISED — a measurement tool splits frontmatter on the SUBSTRING `---`, and exactly one pair in the corpus carries that substring inside its frontmatter

| # | Item | Owner | Raised | Verified how | Blocks |
|---|---|---|---|---|---|
| 220 | **`agents/tools/arabic_side_reach.py:104-113` READS BOTH `body_of()` AND `frontmatter_of()` WITH `t.split("---")`, AND THE DELIMITER IS A LINE RATHER THAN A SUBSTRING.** `2026-07-07-netherlands-doorstroomtoets` carries `…schooljaar-2025---2026-vastgesteld` inside `sources[]`, so for that pair the tool's *frontmatter* is **short by 1,463 characters (EN) and 1,362 (AR)** and its *body* is **longer by the same amount**, opening mid-URL with `2026-vastgesteld"` followed by the rest of the annotation block read as prose. **THE POPULATION IS TWO FILES, AND SAYING SO TOOK A SECOND SWEEP:** the first comparison returned **200 of 200 files differing**, and 198 of those differ by exactly **−2 characters**, which is the leading and trailing newline the two readers frame the block with — *a difference of two on every row of a table is a convention, not a finding.* **THE FOUR GATING TOOLS THAT PARSE FRONTMATTER ARE IMMUNE AND THIS WAS CHECKED RATHER THAN ASSUMED:** `qa_acronym_evidence:200`, `qa_geo_fields:97`, `qa_packet_figures:147` and `qa_sources_alive:161` all use `find("\n---", 3)`, a line boundary, and `web/src/lib/sitemapLastmod.mjs:206-209` uses `lines.indexOf('---', 1)`. **The class was already paid for twice** — `qa_census:98` carries a BITE comment naming *the 23-day-old `text.split("---", 2)[1]` restored VERBATIM* and `qa_sources_alive:141` carries the same scar — **so this is the third instance and the first in a tool that was written after the fix.** **DELIBERATELY NOT FIXED IN THIS RUN:** the founder directive forbids tool work unless a served page is wrong now, `arabic_side_reach.py` carries no `qa_` prefix, is outside the counting glob, gates nothing and changes no served byte. The repair is two lines and needs the #35 proof on this exact pair; the method rule is filed at `agents/guidebook/2026-12-25-a-count-is-not-a-measurement-until-its-membership-is-compared.md` so the next tool written does not make it a fourth | **[AE]** | **2026-12-25** | Ran the tool's own two readers verbatim against the pair and against a line-based reader, printing the character delta per file rather than a boolean; then grepped every tool and library that parses frontmatter and read each boundary expression | **Nothing is served wrong and no gate is affected.** What it blocks is trusting this tool's Arabic-side reach figures for one pair out of a hundred |

## The daily record for 2026-12-24 (daily run) — one row RAISED, no head taken, and zero DEFECT rows open

**ZERO DEFECT ROWS ARE OPEN, counted today by reading the last cell of each live row rather than carried
from the 12-22 count**, so under #116 the head would be the oldest OPEN row — and the founder directive
parks the queue except for DEFECT rows, so **the head was NOT TAKEN and nothing was displaced.** Rows 212
to 215 each say in their own words that nothing is served wrong.

**ITEM 216 IS RAISED OUT OF THE GROWTH LANE, AND ITS SUBJECT IS A POPULATION RATHER THAN A BYTE:** an asset
drawn for five pages is serving eighty-eight, and it got there by a default in a template rather than by a
decision anybody took. Full record in
`agents/growth/2026-12-24-a-card-drawn-for-five-doors-is-serving-eighty-eight.md`.

### ITEM 216 RAISED — a share card drawn for five front doors now serves 88 pages, and the two it fits worst are the two whose subject is a set of drawings

| # | Item | Owner | Raised | Verified how | Blocks |
|---|---|---|---|---|---|
| 216 | **`/og/brand-card.png` WAS DRAWN ON 2026-08-26 FOR THE FIVE PAGES THAT THEN HAD NO CARD AT ALL, AND IT NOW SERVES 88 OF THE 259 SERVED DOCUMENTS — A POPULATION 17.6× LARGER, REACHED BY A TEMPLATE DEFAULT RATHER THAN BY A DECISION.** Enumerated from `dist` rather than grouped: **78 browse facet pages** (36 `country`, 28 `topic`, 14 `region`, across both editions) and ten more — `404.html`, `about/`, both browse hubs, **both `/editions/` pages**, both home pages and both `/map/` pages. The other **171** documents declare their own raster card (85 approved pieces in two editions, plus VALENCE), and the corpus holds **87** distinct `og:image` values. **The cause is measured and is last week's growth finding read in a second lane:** *the browse surface grows by a field and not by the cadence* (12-21) — a new `country` or `topic` value crossing `taxonomy.ts`'s `n >= 2` bar emits two more pages, and each one inherits the brand card silently. **THE TWO PAGES IT FITS WORST ARE `/editions/` AND `/ar/editions/`**, which inline **nine edition covers** — ten from the day Edition 10 opens — each drawn for its own edition, each on disk as an SVG, and **not one of them reaching a social consumer in any form**: no raster of a cover has ever been generated, and the 2026-08-18 ruling applies unchanged, *no major consumer renders SVG*. So a reader who shares the editions page shares the same image as a reader who shares `/browse/topic/enrolment/`. **THE REPAIR IS PRICED AND DELIBERATELY NOT APPLIED:** the article pipeline already rasterises `public/stills/<slug>.svg` → `public/og/<slug>.png` at 1200×600; the same generator pointed at `public/covers/edition-NN.svg` yields ten files of roughly 10 KB, and the two editions pages then declare the **current** edition's card, `currentEdition` being already exported by `editions.ts` and already read by both pages. **The browse facets keep the brand card and should** — a facet page's subject is a list and a list has no portrait, so this is not a sweep. | **[WD]** + Designer | **2026-12-24** | Parsed the `og:image` of all 259 served documents in a green control build, counted the distinct values, and enumerated the 88 by path; then read `agents/logs/qa-2026-08-26.md` for the card's own origin and population at the time it was wired | **Nothing is served wrong and nothing is unreachable.** Every page has a card, every card is a raster, and `qa_consumer_surface` is correctly green. The cost is that the one surface whose subject is a set of pictures shares with none of them, and that an asset's audience grew 17.6× with nobody deciding it should |


## The daily record for 2026-12-22 (daily run) — one row CLOSED at zero days, one RAISED, and no head taken

**ZERO DEFECT ROWS ARE OPEN, counted today by reading the last cell of each live row rather than carried from
yesterday's count**, so under #116 the head would be the oldest OPEN row — and the founder directive parks
the queue except for DEFECT rows, so **the head was NOT TAKEN and nothing was displaced.** Rows 207 to 210
each say in their own words that nothing is served wrong; 196 to 206 are instruments, registers or measured
absences with the bytes right in every case.

**ITEM 211 IS CLOSED AT ZERO DAYS, AND IT WAS CLOSED OUTSIDE THE ORDERING ON THE DIRECTIVE'S OWN TEST** —
*fix only what blocks a ship or breaks a served page.* It blocked a ship. It was raised this morning by the
content run that measured it and correctly refused to touch it, and the owner it named arrived the same
Dubai day. Full record in `agents/logs/qa-2026-12-22.md` section 2.

**ITEM 212 IS RAISED BY THE REPAIR ITSELF**, and that is the half worth carrying: removing one blindness from
a comparison revealed an older and larger one underneath it, which had been masked in Arabic bodies by the
blindness that was just removed.

### ITEM 211 — **CLOSED 2026-12-22** at zero days by the daily run, proved both ways on scratch copies with three bites and a reverted control

| # | Item | Owner | Raised | Verified how | Blocks |
|---|---|---|---|---|---|
| 211 | **CLOSED 2026-12-22.** `qa_annotation_figures`'s `in_body` test was `tok in body`, a literal substring match of a Latin-digit annotation token against a body that may be written in another numeral system, so an Arabic body printing «١٨٢٬٧٥٦» satisfied this gate for ZERO of its own figures. **THE REPAIR: `NUMERAL_FOLD`, a 1:1 length-preserving translation applied to BOTH sides** — Arabic-Indic `U+0660`-`U+0669`, extended Arabic-Indic `U+06F0`-`U+06F9`, `U+066C` to `,` and `U+066B` to `.`. **The shape is what makes it safe to ship with no bill: because the substitution is character-wise and preserves length, `tok in body` implies `fold(tok) in fold(body)`, so the repair is MONOTONE and nothing that satisfied this gate yesterday can fail it today.** The item's own wording suggested *dropping* `U+066C`; translating it is narrower, because dropping separators on both sides would let an unseparated `182756` satisfy a `182,756` annotation. **The scripts are NAMED per #175 and the extended block is folded although this corpus does not use it** — a numeral system the fold does not name is one this gate is still blind to, and naming it cost ten table entries. **PROVED: control exit 0 either side with the population unchanged at 9,528 over 83 pieces; bite A** (a served Arabic body printing `40,894` in Arabic-Indic only, the Latin form injected into its annotation) **exit 1 pre-repair and 0 post**; **bite B** (`81,273`, absent in Latin and in folded Arabic-Indic) **exit 1 BOTH sides, so the gate still bites**; **bite C** (`۵۳۷٬۱۲۴` in the body, `537,124` in the annotation) **exit 1 pre and 0 post, because an untested branch is a claim and not a repair**; and the reverted tree `diff`s byte-identical. Every injection was asserted to have changed the file before the gate was run on it. **THE CONTROL'S DELTA IS ITS OWN FINDING: in-body satisfactions rose 6,204 to 6,231 on the SERVED corpus, so 27 quantities were printed in their own bodies all along and this gate could not see them — all 27 `[ar]`, all 27 already carrying a hand-written provenance row, and 26 of the 27 on ONE piece, `2026-12-14-panama-five-numbers-read-as-zero`.** *The piece whose subject is five numbers a register read as zero is the piece whose own figures this gate read as absent.* Those 26 rows are now unnecessary; they are named and NOT retired, because an unnecessary row is not a wrong row. **AND SEVEN OF ROW 5's NINE FAILURES WERE GENUINE WHERE THE ITEM PREDICTED SEVEN AND THE GATE NOW CLEARS NINE** — the two extra are a pair of `28`, satisfied only by sitting inside «٣٢٨», which is item 212. They were **PAID with one register row** keyed on slug and therefore covering both occurrences and both editions, disposition **NOT A QUANTITY**: both are «الحكم 28ب», a citation of this publication's own ruling 28b, licence a3's class arriving in Arabic for the first time and therefore invisible to licences (c) and (d), whose pointer vocabulary is Latin only. **Ruling #180.** | [AE] | 2026-12-22 by the second content run of the 2026-12-21 UTC day | Reproduced before repair by importing the gate and replacing only its population (#176) with row 5 flipped in memory: 9,742 quantities over 84 pieces, UNSATISFIED 9, every one `[ar]` on that slug. Then repaired, proved on scratch copies as above, and the full build run: **exit 0, zero red of forty, sitemap 254** | **CLOSED. `2026-12-14-dubai-cares-framework-only-one-is-searchable` is flippable again, and it was Edition 09's whole margin** - the board read six rows at 7 of 8 against five remaining days and the one row of margin WAS the blocked row, so the effective margin was zero and is now one |

### ITEM 215 RAISED — two gates answer the same numeral question with two different scripts named, and the difference costs nothing today because the corpus writes none of the one that is missing

| # | Item | Owner | Raised | Verified how | Blocks |
|---|---|---|---|---|---|
| 215 | **`qa_packet_figures` FOLDS ARABIC-INDIC AND NOT EXTENDED ARABIC-INDIC, WHERE `qa_annotation_figures` FOLDS BOTH, AND THE LIVE POPULATION OF THE DIFFERENCE IS ZERO.** `agents/tools/qa_packet_figures.py:112` builds `ARABIC_INDIC = {ord('\u0660') + i: str(i) ...}` and nothing else, so a packet figure written in the Persian and Urdu forms U+06F0-U+06F9 would be compared against a shipped text in those forms as two unlike strings. `agents/tools/qa_annotation_figures.py:207-212` folds U+0660-0669, U+06F0-06F9, U+066B and U+066C on both sides, and its own comment states why it names the extended block in a corpus that does not use it - *a numeral system the fold does not name is a numeral system this gate is still blind to, and naming it costs ten entries in a table*. **RAISED RATHER THAN FIXED, AND THE BOUND IS THE ROW.** Measured 2026-12-23 over the whole corpus, source and served: extended Arabic-Indic digits number **ZERO** in 98 Arabic source files, **ZERO** in 86 English ones and **ZERO** in 256 served documents, against 949 Arabic-Indic in 45 Arabic source files and 4,852 across 128 served documents. So nothing served is wrong and nothing held is blocked. The founder directive of 2026-11-26 forbids touching an assertion that is not failing a served page, **and the sharper reason to wait is that a fold added against a population of zero cannot be proved to bite** - the injection would have to invent the digits it then finds, which is a control dressed as a bite (2026-09-14). The repair when it comes is one dict comprehension and its own three-line comment, and it should be made by whichever run first meets an extended digit in a register. | Assertions Engineer | 2026-12-23 | the two folds read side by side in the two files, and the population counted in both scripts across `web/src/content/**` and `web/dist/**` by the 2026-12-23 daily run while answering the 12-22 forward question | nothing. The bytes are right in every edition and the gate is green |

### ITEM 214 RAISED — the strand is anchored on a run's verdict about itself, where the operand that decides whether a commit was carried belongs to one job inside it

| # | Item | Owner | Raised | Verified how | Blocks |
|---|---|---|---|---|---|
| 214 | **`qa_prior_publication --observe` COMPUTES THE STRAND FROM THE NEWEST RUN WHOSE RUN-LEVEL CONCLUSION IS `success`, SO A DEPLOY WHOSE `deploy` JOB SUCCEEDED AND WHOSE `verify` JOB FAILED IS NOT COUNTED AS HAVING CARRIED ITS COMMIT.** `agents/tools/qa_prior_publication.py:224` reads `next(r for r in runs if r.get('conclusion') == 'success')` and the anchor it returns is a RUN's verdict on itself. **Observed, not reasoned: on 2026-12-23 the first content run read conclusion `failure` and strand 9, and the publication was whole** - `build` green, `deploy` green, and `verify` failing at *Feed cache validators work for a polling reader*, the patch open behind issue #7 - which it established only by reading the run step by step (#63) and then fetching the live sitemap and comparing its URL set element by element against its own build. *A step that validates a feed cache cannot unpublish a page.* **THE NUMBER IS RIGHT AS AN UPPER BOUND AND THE WORD WAS WRONG, AND THE WORD IS REPAIRED WHILE THE ARITHMETIC IS NOT.** The 2026-12-23 daily run changed the `--observe` print path only: the anchor now prints as *newest run CONCLUDED success*, the operand is named in the output, and the strand prints as an upper bound on what is unserved rather than as a measurement of it, with the instruction to read the failing step and settle it on the origin's own bytes. **The repair proper is to read `.../actions/runs/<id>/jobs` and anchor on the newest run whose `deploy` job concluded success**, which is one more API call inside a 66-minute credential window and a second shape of row in the register. It is NOT a defect in a served byte and it gates nothing (#128), so it waits; what it costs meanwhile is a run's minutes, and what it risks is a run planning a repair for a publication that is already whole. | Assertions Engineer | 2026-12-23 | the anchor read in the source, the 12-23 content run's own observation of conclusion `failure` with strand 9 against a live sitemap of 254 that was missing nothing, and this run's re-read at 256 of 256 with zero difference in either direction | nothing it blocks. It MISLEADS, which is a different cost and is why it is OPEN rather than DEFECT |

### ITEM 213 RAISED — the Arabic home page is the only front door in this publication that shows a reader no image of the work behind the link

| # | Item | Owner | Raised | Verified how | Blocks |
|---|---|---|---|---|---|
| 213 | **THE TWO HOME PAGES SURFACE THE SAME THREE PIECES THROUGH TWO DIFFERENT COMPONENT FAMILIES, AND ONLY THE ENGLISH ONE HAS PICTURES.** `web/src/pages/index.astro:268-271` serves each current-edition piece as `<article class="secondary">` with a `secondary__thumb` link wrapping an `<img width="360" height="240">` **plus** a separate title link; `web/src/pages/ar/index.astro:198-205` serves the same piece as `<li class="piece">` with one `piece__link` wrapping meta, title and dek and **no image element at all** - `secondary__` occurs 16 times on the English home and **zero** times on the Arabic one. **THE ASSET EXISTS AND IS ALREADY SERVED ELSEWHERE:** all three pieces carry a hero still at `web/public/stills/<slug>.svg` and a raster card at `web/public/og/<slug>.png`, both on disk, both served to the English home and to every social consumer. **COVERAGE IS EQUAL AND THAT IS WHY THIS IS NOT A DEFECT:** measured over all 254 served documents, inbound links to each of this week's three slugs are **9 in EN and 9 in AR**, seventeen of the eighteen matched pair-for-pair - home, editions, map, three browse facets and three sibling articles - and the feeds carry 83 items each against 83 approved pieces. Nothing is unreachable and no piece is missing from either front door. **What the Arabic reader is denied is a click target and a picture, on the page most likely to be their first, in the edition the CHARTER calls *a distribution advantage, not just a translation cost*.** **THE REPAIR IS A CHOICE AND NOT A SWEEP, which is why it is a row and not an edit:** the Arabic home's list is a deliberate, dense, text-first design whose typography is arguably better than the English page's, and bolting a 3:2 thumbnail onto it may be the wrong answer - the alternatives are a thumbnail matched to the Arabic grid, a smaller glyph-scale mark, or a written decision that the Arabic front door is text-first on purpose, which no comment in either file currently says. *Same family as item 210, raised yesterday out of the same lane: two templates that serve one publication and were written as two.* Note: `agents/growth/2026-12-22-the-arabic-front-door-has-no-pictures.md` | **[WD]** + Designer | **2026-12-22** | Counted inbound links to all three newest slugs over the 254 served documents in `dist`, **with the English URL's count corrected by subtracting the Arabic URL's, because `/articles/<slug>/` is a SUBSTRING of `/ar/articles/<slug>/` and the uncorrected first reading returned a tidy and entirely false +2 on all three pieces** (ruling #180's shape in the growth lane, caught because the same difference on three pieces of different ages is more likely the instrument than the site); then read both templates at the line numbers above and counted each component class in the served bytes | **Nothing is served wrong and nothing is unreachable.** The cost is that the Arabic reader is offered less information and a smaller target for the same three pieces than the English reader, on a front door whose own assets are sitting on disk unused |

### ITEM 212 RAISED — `in_body` has no digit boundary, so 12 per cent of this gate's satisfactions rest on a substring of a bigger number

| # | Item | Owner | Raised | Verified how | Blocks |
|---|---|---|---|---|---|
| 212 | **`qa_annotation_figures` SATISFIES 747 OF ITS 6,231 IN-BODY QUANTITIES - 12.0 PER CENT - ONLY BECAUSE THE TOKEN SITS INSIDE A LARGER NUMBER, AND NOTHING SERVED IS WRONG.** `"in_body": fold(tok) in folded_body` is a plain substring test with no boundary on either side, so `'28'` is satisfied by any `128`, `280`, `328` or `1,284` in either script, and `'2'` by almost anything. **MEASURED 2026-12-22 over the served corpus with the gate imported and its own satisfaction test read off it (#176): plain substring 6,231, with a non-digit required on either side 5,484, difference 747** - 355 `[en]` and 392 `[ar]`, across **73 of 83 served pieces**, of which **11 already carry a provenance row**, so tightening it would red the build with **736 new unsatisfied rows** each needing a hand-written register entry. **639 of the 747 are one- or two-character tokens**, which is the class where a coincidental substring is near-certain, and 1 is five characters. **IT WAS FOUND BY REPAIRING ITEM 211 AND THAT IS THE GENERAL FORM WORTH THE ROW:** the numeral blindness was MASKING this one in Arabic bodies, because a token that could not match at all could not match coincidentally either - so *repairing a blindness in a comparison can reveal an older blindness in the same comparison, and the revealed one may be larger.* **THE REPAIR IS NOT MONOTONE**, unlike 211's: a boundary converts satisfied quantities into failures rather than the reverse, so it cannot be shipped without its 736-row bill, and the bill must be priced with the gate imported rather than with a re-implemented predicate (#176, whose own lesson is that an over-estimate of a repair is indistinguishable from a decision not to repair). **A middle option exists and should be priced before the full one: require the boundary only for tokens of three characters or more**, which touches 108 of the 747 and leaves the one- and two-character class alone - whether that is a principled line or a convenient one is the row's first question. | [AE] | **2026-12-22** | Imported the gate, reproduced its printed totals as the control, then applied a boundary predicate to the same population and classified every satisfaction it removed by edition, by piece, by token length and by whether a register row already covers it | **Nothing is served wrong and nothing will be.** The gate is weaker than it reads: it promises *printed in its own body* and delivers *appears as a digit sequence somewhere in its own body*. The cost of leaving it is that 747 published annotation quantities are outside the one check built to reach them, and nobody would know which |

## The daily record for 2026-12-21 (daily run) — the head, named by looking

**ZERO DEFECT ROWS ARE OPEN, counted today rather than carried, so under ruling #116 the head is the oldest
OPEN row — and the founder directive parks the queue except for DEFECT rows, so the head was NOT TAKEN and
nothing was displaced.** The count was made by reading the last cell of each live row: **items 207 and 208,
raised at yesterday's review, each state in their own words that nothing is served wrong** — 207 costs a wrong
answer to a planning question and 208 names a page that becomes wrong on 1 January 2027 — and items 196 to 206
are instruments, registers or measured absences with the served bytes right in every case. *The boundary did
the deciding; this run made no judgment about priority.*

**TWO ROWS RAISED, NONE WORKED.** Item **210** is the growth function's — one `<p>` served in both editions,
ungrammatical at n = 1 in English and countless in Arabic, with the better answer to its own problem sitting
thirty lines above it in each file. Item **209** is this run's answer to the previous run's named forward
question, and it prices the provenance register's licence failures at **42 of 3,168 annotation-only
quantities, 1.3%**, all of them a number named by an **Arabic** identifier word against three licences written
in Latin vocabulary alone.

**AND THE ROW CARRIES THE WITHDRAWAL OF ITS OWN FIRST READING, which is the more useful half.** The first
classification returned **586**, dominated by a bucket of **543** rows reading *a numeral touching an Arabic
letter* — #175's exact class. The control killed it: **of the 543, one is struck by any licence today**, so
the other 542 are in the population **because** #175's repair narrowed licence (b) correctly five days ago.
*A narrowing that cannot tell a licence FAILING from a licence having been FIXED will always find the fix,
because a repair and a defect leave the same residue — more rows in the population — and the only key that
separates them is whether a licence covers the span today.* Had the first reading been written down, it would
have proposed re-breaking a repair.

### ITEM 211 RAISED — the gate's `in_body` test is a Latin-digit substring match, so an Arabic body that prints its figures in Arabic-Indic digits reads as a body that does not print them

| # | Item | Owner | Raised | Verified how | Blocks |
|---|---|---|---|---|---|
| 211 | **`qa_annotation_figures` CANNOT SEE A FIGURE PRINTED IN AN ARABIC BODY IN ARABIC-INDIC DIGITS, AND IT BLOCKS A HELD PIECE WHOSE TWO EDITIONS ARE BOTH CORRECT.** `agents/tools/qa_annotation_figures.py:265` sets `"in_body": tok in body` — a literal substring test of a Latin-digit annotation token against the body's text. An Arabic body writing `U+0660`-`U+0669` with `U+066C ARABIC THOUSANDS SEPARATOR` therefore satisfies the gate for **zero** of its own figures: `'182,756' in body` is False against a body printing `١٨٢٬٧٥٦`. **Measured 2026-12-22 by flipping all seven Edition 09 rows in the working tree and running the gate: it fails NINE quantities, every one of them `2026-12-14-dubai-cares-framework-only-one-is-searchable` `[ar]`, and SEVEN of the nine are printed in that body in the very sentences the annotation names** — `182,756` and `729,158` as `١٨٢٬٧٥٦` and `٧٢٩٬١٥٨` in the served-bytes row of the body's own two-language table, `227` and `182` as `٢٢٧ عاديّة، ١٨٢ مُكَرْنَسة`, and `82`, `65`, `147` as `٨٢`, `٦٥`, `١٤٧` in the glyph-position table and the sentence that sums it. The other two, a pair of `28`, are the only genuine annotation-only quantities in the nine. **EXPOSURE MEASURED OVER THE WHOLE ARABIC CORPUS AND IT IS 167 DAYS OLD: exactly FIVE of 95 Arabic bodies contain any Arabic-Indic digit — `panama-five-numbers-read-as-zero` (245), `singapore-psle-sbb` (127), `india-parakh-hpc` (114), this row (102) and `education-above-all-five-figures-two-clocks` (41) — and THREE OF THE FIVE ARE SERVED AND PASS TODAY**, their own annotation figures being either registered or also printed in Latin somewhere in the body. *So the blindness has been latent since 2026-07-07 and becomes visible only on a piece whose annotation and body disagree about numeral system, which is the one configuration that can expose it — and the first such piece is held.* **THIS IS NOT ITEM 209 AND NOT ITEM 206.** Those two are about the LICENCES, which strike identifier-like tokens out of the population and enumerate Latin pointer vocabulary only; this is the `in_body` COMPARISON beneath them, a different limb of the same file, and it moves in the opposite direction — 209's repair RETIRES register rows, this one retires a FAILURE. **It is #178's family on the other side of the same gate**: #178 widened the licences' year boundary five days ago because Latin `\b` cannot match «و2005», and nobody then asked whether the comparison underneath read Arabic either. *A repair reaches the limb that failed; only a measurement reaches the gate.* **THE REPAIR IS ONE FOLD** — translate `U+0660`-`U+0669` to ASCII and drop `U+066C` on both sides of the `in_body` test, or compare a normalised body — **and it must be proved both ways**: silent on a known-good control (the 82 approved pieces as they stand, which must still return the gate's own printed totals) and biting on the defect (an Arabic body whose figure is genuinely absent must still fail). **NOTHING SERVED IS WRONG.** | [AE] | 2026-12-22 by the second content run of the 2026-12-21 UTC day, which found it while pricing the flip bills of all six remaining Edition 09 rows | The gate was run against a tree with all seven rows flipped; the nine failures were then located in the Arabic body by character and their code points named; `qa_annotation_figures.py:265` was read rather than inferred from the output; and the five-of-95 population was counted over `web/src/content/articles-ar/`. The tree was reverted and the diff proved identical to the prepared flip | **YES — `2026-12-14-dubai-cares-framework-only-one-is-searchable` cannot flip while this is open**, because the only alternatives are to write nine provenance rows reading *printed in its own body*, which is the one condition the register exists to record the absence of, or to rewrite a correct Arabic body in Latin digits for an instrument's convenience. **It costs this edition NO DAY**: the other five remaining rows owe nothing at any of the three flip-sensitive gates and the window has five days left, so row 5 is the row held back and not the row the edition is short of |

### ITEM 210 RAISED — the browse hub's solo note is ungrammatical at n = 1 in English and silently countless in Arabic, thirty lines from a sentence that solves both

| # | Item | Owner | Raised | Verified how | Blocks |
|---|---|---|---|---|---|
| 210 | **THE SAME `<p>` IN TWO TEMPLATES, AND NEITHER IS WRITTEN THE WAY ITS OWN SIBLING SENTENCE THIRTY LINES ABOVE IS WRITTEN.** `web/src/pages/browse/[...path].astro:174-177` serves `{g.solo.length} further countries carry a single piece.` with **no number agreement**, so at n = 1 it serves *1 further countries*; the facet-page intro in the same file, line 138, writes `${listed.length} ${listed.length === 1 ? 'piece' : 'pieces'} in the archive.` and handles exactly that case. `web/src/pages/ar/browse/[...path].astro:189-192` serves «وبلدانٌ أخرى تحمل كلٌّ منها قطعةً واحدة» — **the count dropped entirely, no interpolation at all** — while its own intro at line 153 writes `${listed.length} من المقالات في الأرشيف.`, the `عدد + من + جمع` construction, which **carries the number and is agreement-free by construction** because Arabic concord changes with the value. **The Arabic intro is the better piece of work in the building and is the model for the repair**: English solves concord with a ternary, Arabic solves it by choosing a shape in which the question does not arise. **Neither template carries a comment saying the drop is deliberate**, in two files where every other decision does — the `.facet--solo` rule immediately below it is dated 2026-10-18, reasoned, and points at `taxonomy.ts`. **The repair is one sentence in each file and it is a CHOICE, not a sweep:** either the Arabic gains an agreement-free count and the English gains its ternary, or the English drops its count to match the Arabic and both gain the comment saying so. Measured 2026-12-21 over the built hub in both editions: the solo list is served **identically in EN and AR**, 45 names on the flipped tree and 44 on the held one, resolving to 40 distinct article URLs at zero new pages. | **[WD]** + Arabic Editor | **2026-12-21** | The growth function's reading of the 2026-10-18 `soloCountries` bet: the built hub's solo block was enumerated in both editions, its prose compared against each file's own sibling counted sentence, and every interpolated count in the Arabic chrome swept — exactly two, solved two different ways | **Nothing is served wrong today, and the English half is wrong only because of the corpus.** The Arabic sentence is true; the English sentence is true at 44 and ungrammatical at 1, which is the 2026-09-13 shape again — *a template that is correct because of the data rather than because of the template*. The cost until then is an Arabic reader who cannot learn from the hub a number the English reader is given. Note: `agents/growth/2026-12-21-the-browse-surface-grows-by-a-field-and-not-by-the-cadence.md` |

### ITEM 209 RAISED — 42 provenance rows exist because three of the gate's licences enumerate Latin vocabulary only

| # | Item | Owner | Raised | Verified how | Blocks |
|---|---|---|---|---|---|
| 209 | **42 OF THE PROVENANCE REGISTER'S ROWS EXIST BECAUSE AN IDENTIFIER LICENCE CANNOT READ ARABIC VOCABULARY, AND NOTHING SERVED IS WRONG.** Measured 2026-12-21 by importing `qa_annotation_figures` and replacing only its population (#176), with the gate's own printed totals reproduced first as the control — **9,240 quantities over 82 approved pieces (164 files), 3,168 annotation-only, 1,729 register entries, ZERO unsatisfied.** Of the 3,168, **42 — 1.3% — stand immediately after an Arabic identifier word that licences (c), (d) and the `p.` licence name only in Latin**: `القرار` / `المرسوم` / `القانون` (10), `الجدول` / `جدول` (9), `المادة` / `المادّة` (7), `الصفحة` / `صفحة` (7), `البند` (5), `فصل` and one bare page reference (4). **41 of the 42 are Arabic-edition rows, across 17 pieces**, and **0 of the 42 are struck by any licence today.** Proved both ways against the licence list itself: `Table 3`, `Article 24`, `p. 35` and `Decree 2356` are each **struck**, and `الجدول 3`, `المادة 24`, `صفحة 35` and `المرسوم 2356` are each **BLIND**. **THIS IS ITEM 206 RE-MEASURED ON A REGISTER 89 ROWS LARGER AND IT IS NOT THE SAME NUMBER:** 206 read 38 of 1,640 hand-written rows on 2026-12-20 by asking which SERVED quantities stand after Arabic pointer vocabulary (95, of which 57 satisfied by their own body); this asks the complementary question — which of the register's own rows would not have been needed — and the two populations are different units of one defect. **The repair is a vocabulary alternation inside three licences and it RETIRES rows rather than adding any**, which is the one direction this register has never moved; **it is NOT a boundary change**, because #178's widened year boundary was separately confirmed today to bite on every Arabic particle form tested (`و2005`, `ب2024`, `ال2019`, `وفي 2026`, `و2024-2026`), so the `\b` carries none of this blindness. **It must gate nothing new** (#93 and the directive of 2026-11-26): zero quantities are unsatisfied, there is no build to turn red, and a licence that strikes 42 rows must be proved to strike those 42 and no others — control first, bite second, the gate's own total unchanged except by the 42. | [AE] | 2026-12-21 | The 2026-12-20 daily run's named forward question, tested by this run before anything new was added, exactly as the 08-23 rule requires — and the question's own prescribed method (reproduce the gate's number first, read the satisfaction test off the gate, classify by what WOULD have struck the token) is what caught this run's 543-row false positive | **Nothing is served wrong and nothing will be.** The cost is 42 rows of human hand-work in a register that is 1.3% larger than the discipline requires, invisible because a hand-written row looks identical to a necessary one. *The sharper cost is the one this row paid before it was written: a register that grows when a licence is fixed and grows when a licence fails cannot tell the two apart by size, so every future narrowing of it needs the licence list in hand or it will report the repairs as the defects.* |

## Weekly reconciliation — **2026-12-20 (weekly review).** Eleven raised, one closed, and the review's own cell-state instrument was wrong by six rows until it found this file's second home

**THE THREE NUMBERS #116 OBLIGES THIS REVIEW TO PRINT.**

| | Figure | How it was taken |
|---|---|---|
| **Raise rate** | **ELEVEN rows in the window 2026-12-14 → 2026-12-20** — items 198 to 206 by the daily and content runs, **plus 207 and 208 raised by this review itself**, which are counted here rather than excused: a review's raises are raises | each row's own `Raised` cell, parsed out of all sixteen `Raised`-bearing tables in this file rather than read off the previous reconciliation |
| **Closure rate** | **ONE** — item **199**, closed 2026-12-16 by the daily run **at zero days, on the day its own row named**. A whole-file sweep for `CLOSED <date>` in the window returns exactly that one | `CLOSED <date>` swept over the whole file, not over the newest table |
| **Date the oldest item reaches 28 days** | **It passed on 2026-11-16. Item 28, raised 2026-10-19, is SIXTY-TWO days old today**, up from fifty-six at the 12-14 reading and forty-eight at the 12-06 one | oldest live non-BLOCKED `Raised` cell, age computed as `today − Raised` |

**Eleven against one is a board growing by ten a week, which is the directive being obeyed and not neglect** —
the head rule is suspended except for DEFECT rows, content took at least 70% of every run, and the window
served nine pieces in seven days. **The 12-14 review priced this and the price is holding: at roughly eight
net raises a week the board grows by about another twenty rows before the directive lifts on 2027-01-03, and
item 28 will be about seventy-six days old when the first run is allowed to take it.** *That is the bill for
nine pieces in seven days, and on this evidence it is still worth paying.*

**AND THIS REVIEW COULD NOT READ THE BUCKET COLUMN MECHANICALLY, WHICH IS WORTH SAYING RATHER THAN HIDING.**
#116 binds every row to carry a bucket, and the bucket is written as prose inside the row in the older
tables and as a `Bucket:` line in the newer prose sections; the sixteen tables carry two different column
sets (`Verified how | Blocks` in the ones up to item 187 and `How it was found | Cost of leaving it` after
it). A mechanical classifier over the row text returned **14 DEFECT rows and at least three of them are
wrong**: item 144 reads *17 … overflowed and now ZERO do*, item 200 reads *DEFECT, FIXED THE SAME RUN*, and
item 64's own `Blocks` cell reads **nothing red**, which is #116's boundary saying in the row's own words
that it is not a DEFECT. **So the head was named by reading and not by parsing, exactly as the 12-14 review
said it had to be, and the honest statement is that this file's own ordering key is not machine-readable
after 184 rows.** *A rule that binds every row to carry a key is only as good as the one place the key is
written, and this key has two.* **Not raised as a row**, because the repair is a column the next
reconciliation can add in one pass and raising it would be the eighteenth open question about bookkeeping on
a board the directive has parked.

**THE REVIEW TOOK NO HEAD.** Its time went to the founder directive's own first three jobs — the week
counted, Edition 08 closed and Edition 09 opened — and to the growth bet, which is the one thing on this
list that only a review can do. Nothing was displaced, because the ordering is suspended.

### ITEM 208 RAISED — a served editorial future of ours expires on 2026-12-31 and no instrument is pointed at it

| # | Item | Owner | Raised | Verified how | Blocks |
|---|---|---|---|---|---|
| 208 | **`2026-05-31-qatar-humanity-spark-strategy` SERVES THIS DESK'S OWN SENTENCE *The four STEM schools have to open by 2026*, AND ON 1 JANUARY 2027 IT IS A REQUIREMENT WHOSE DATE HAS PASSED.** Ruling #117 scopes the weekly re-read to served futures whose date has **arrived**, and the only run that executes it is a weekly review: **the 2026-12-27 review is the last before the date and the 2027-01-03 review is three days after it**, so the one day the claim turns over has no instrument pointed at it. Four more of this publication's own served futures turn over during 2027 and are not this week's — `uruguay-eduia-lab-ceibal` (*will continue, in 2027*), `ghana-cbe-curriculum` (*a child who completes CBE in 2027 will be reading*), `singapore-psle-sbb` (*in 2027 it sits the examination*). The Jordan and England futures are **quoted schedules and do not expire** by #117's own boundary, which was checked rather than assumed. **The row is raised and NOT fixed here, because the repair is editorial**: the sentence either gets an answer from the register or it gets its tense changed, and neither is a Manager's call at a review. *The general form is the reason it is a row at all: a mandate scoped to dates that have ARRIVED can never hand a run a date that is COMING, so the operation's only defence against a served future is a review that happens to fall after it — which is a calendar coincidence and not a control.* | **[WD]** + Editor | **2026-12-20** | Swept all 80 served English bodies for this publication's own future verbs carrying a 2026 or 2027 date, classified by whose verb, and cross-checked the two quoted ones against #117's quotation boundary | **Nothing is served wrong today.** On 1 January 2027 one served page carries, in this publication's voice, a requirement whose deadline has passed and no sentence acknowledging it — and the review that would notice falls on 3 January |

### ITEM 207 RAISED — the Arabic Editor's gate has TWO homes, and this review's own cell-state sweep read one of them and under-reported six rows

| # | Item | Owner | Raised | Verified how | Blocks |
|---|---|---|---|---|---|
| 207 | **CELL 5's VERDICT IS FILED IN TWO DIRECTORIES AND THE RUNBOOK'S REGISTER OF HOMES NAMES ONE**, so any instrument that asks *is the Arabic gate closed for this row* is wrong by whatever share of the corpus sits in the other home. `content-drafts/verdicts/` holds **21** `*-arabic-gate*.md` and `content-drafts/verdicts/ar/` holds **28**; in December alone the split is **16 and 19**, so neither home is legacy and both are live. The RUNBOOK's *Where things live* table names `/content-drafts/verdicts/YYYY-MM-DD-<slug>.md` and no `ar/` subdirectory, while `_STANDING_LEDGER.md` and `CLAUDE.md` between them cite `verdicts/ar/` **23** times — so the second home is load-bearing in the ledger and absent from the register of homes. **The cost is not hypothetical: this review's first cell-state sweep of the fourteen held rows read `verdicts/` only and returned SIX rows at 6 of 8 that are actually at 7 of 8** — Dubai Cares, Fe y Alegría 23, Alwaleed, Abu Dhabi nursery seats, ADEK five test pages, ADEK index — and the error reads exactly like a board one cell shallower than it is, which on a board covered with zero margin is the difference between safe and short. **The repair is a choice and not a sweep**: either the RUNBOOK's table gains the `ar/` home, or the twenty-one strays move and the table stays as written. *A register of homes that names one of two homes is the 2026-09-20 queue defect with the roles reversed — there the work had no list, here the list has no second home — and it is the same family as the patch queue's two directories, closed on 2026-09-27 by moving the files rather than by widening the prose.* | **[WD]** + Arabic Editor | **2026-12-20** | Counted both directories by glob, split by month; grepped `verdicts/ar` across the RUNBOOK, CHARTER, `CLAUDE.md` and the ledger (23 hits, none in the RUNBOOK's homes table); and reproduced the under-report by running the review's own sweep against one home and then both | **Nothing is served wrong.** It costs a wrong answer to the one question every content run asks first — *which cell does this row owe* — and it gave this review that wrong answer before the review found the second home by accident, while looking for something else |

## Weekly reconciliation — **2026-12-14 (weekly review).** The queue is still PARKED by the directive, and for the first time under it the closure rate is not zero

**THE THREE NUMBERS #116 OBLIGES THIS REVIEW TO PRINT.**

| | Figure | How it was taken |
|---|---|---|
| **Raise rate** | **ELEVEN rows in the window 2026-12-07 → 2026-12-13** — items 186, 188, 189, 190, 191, 192, 193, 194, 195, 196, 197; a twelfth, item 187, was raised and **withdrawn the same day** by the run that raised it | each row's own `Raised` cell, read off the rows and the item headings, never off the previous reconciliation |
| **Closure rate** | **TWO** — item **184** closed 2026-12-07 by the daily run the same day it was raised, and item **195** closed 2026-12-12 by the daily run, which **overrode that row's own deferral and said so**. A third, item **189**, was *answered* in the run that raised it, its hypothesis found false, and is not counted as a closure | `CLOSED <date>` swept over the whole file and read in context, because a date inside a row is not necessarily that row's own |
| **Date the oldest item reaches 28 days** | **It passed on 2026-11-16. Item 28, raised 2026-10-19, is FIFTY-SIX days old today**, up from forty-eight at the 12-06 reading | oldest live non-BLOCKED `Raised` cell, age computed as `today − Raised` |

**Two closures against eleven raises is still a board growing by nine a week, and it is a better week than
the one before it rather than a worse one.** The 12-06 reading was eight raises and **zero** closures and
priced that at *roughly thirty-two rows before the directive lifts on 2027-01-03, with the oldest row about
seventy-six days old when the first run is allowed to take it.* Re-priced from today at this week's rates:
**three more weeks to 2027-01-03 at nine net rows a week puts the board about twenty-seven rows larger, and
item 28 at about seventy-seven days.** *The forecast the last review made has survived a week of real
data, which is the first time a rate this operation projected has been checkable at all.*

**And both of this week's closures were DEFECT rows closed by DAILY runs, which is the directive working
exactly as written.** The directive suspends the head rule *except for DEFECT rows*, and the two rows that
closed are the two that named served or founder-facing artefacts wrong **now**: item 184's Arabic home page
fetching 33,820 bytes of Latin Cairo to paint four punctuation marks, and item 195's `hero.src: ""` on a
held pair whose still existed on disk. **No OPEN row was taken by anybody, and none should have been.**
*The queue is not being neglected; it is being correctly subordinated, and the one thing a review owes is to
keep the price legible so that the day the directive lifts, nobody is surprised by the bill.*

**One row is worth naming because the board moved under it with nobody acting.** Item **191** records
`brazil-alfabetiza-four-dead-links` as unflippable with all three of its rails at the cap. Re-counted from
disk at this review, that row now holds **TWO** permissible reciprocal targets — australia-naplan at room 2
and netherlands-doorstroomtoets at room 1 — against `qa_body_links`'s inbound minimum of one. **The row's
named casualty cleared itself**, and the row's own general claim stands: *the rail oversubscription count
cannot be recorded, only derived.* This review derived it rather than reading it, which is the row being
obeyed rather than closed.

### ITEM 198 RAISED AT OPEN'S HEAD — the digest declared beside a citation has no instrument, and two string sweeps of it disagreed in opposite directions inside one hour

**Raised** 2026-12-14 · **[AE]** · **Bucket: OPEN** — no served artefact has been shown to be wrong, which
is the boundary #116 draws: the count a defect row must carry is exactly what this item would measure.

**162 `sha256` declarations sit in 32 of the 81 English source files and 24 of those files are served**, and
four rulings in six days now govern them — #167, #170, #171, #172 — while **nothing this operation owns
reads one.** The weekly review tried to answer the narrowest question about them, *do the two editions
declare the same digests*, and got **two answers that are both claims about a needle**: `sha256` alone
returns **EN 162 · AR 99** with the Kurdistan pair at **7 and ZERO**, and the union of `sha256` with the
Arabic «بصمة» returns **EN 164 · AR 320** with Arabic exceeding English everywhere. The Arabic ordinarily
writes «بصمةُ بايتاتٍ sha256», so the union double-counts it and its bare discursive «البصمة» inflates it
further — **and the Kurdistan pair's Arabic writes «بصمةُ النصّ المستخرَج 7608e8bf…» with no `sha256` token
at all**, so the first sweep's zero was false. *Ruling #166 earned twice in one hour on the subject of the
cycle's own thread.* **What is owed is an instrument whose unit is a `sources[]` ENTRY and not a string**:
per entry, does this edition declare a digest, over which operand (wire bytes or extracted text), and does
its twin declare the same thing about the same register. **It is OPEN and not DEFECT on purpose** — a
parity difference between a composed Arabic annotation and its English twin may be correct under #42 and
#86, and calling it a defect before the instrument exists would be naming a class from a hypothesis, which
is ruling **#169** filed seven days ago.

## The daily record for 2026-12-18 (daily run) — the head, named by looking

**NO DEFECT ROW IS OPEN, so under ruling #116 the head is the oldest OPEN row — and the queue is PARKED by
the founder directive except for DEFECT rows, so the head was NOT TAKEN and no row was displaced.** Said in
one line because the rule asks for one: *items 201, 202 and 203 are all OPEN, all three are instruments or
registers rather than served pages, and the directive forbids spending a content day on any of them.*

**What this run did instead is what the directive does ask for, and it raised TWO rows rather than answering
one.** Item **204** is this run's own forward question, raised out of the content function: the served corpus
publishes **386 byte counts of other people's documents** and, as of today, one of those registers is known to
serve **two bodies at one address in the same minute**. Item **205** is the opposite finding — the class was
looked for in this publication's own 243 served documents and **is not there** — so the row records a limb
whose floor is already known rather than a defect.

**Neither is a DEFECT row and both say so.** 204's 386 figures are each dated in their own annotation and were
true when read; 205's subject is green on the whole population today. *A row that records a measured absence is
worth keeping precisely because the next reader cannot otherwise tell the difference between "checked and
clean" and "never asked".*

**AND ONE DEFECT WAS FOUND AND CLOSED INSIDE THE RUN RATHER THAN RAISED**: ruling **#176** was missing from the
assertion-discipline family's membership list, two days after its own filing, with the family's count word left
at seventy-three so that the two agreed and `qa_register_shape` printed CLEAN. It was found only because this
run filed **#177** and had to append the next member. Both appended, the count moved seventy-three to
seventy-five in one step, and the family's size turned out to be stated **three** times rather than twice. *No
row is raised for it because it is repaired; what is recorded is the shape — limb 3 of #95 compares the STATED
count against the list beside it, so a member absent from BOTH is invisible to it, and the only instrument that
finds one is a run appending the next member.*

## The daily record for 2026-12-17 (daily run) — the head, named by looking

**NO DEFECT ROW IS OPEN, so under ruling #116 the head is the oldest OPEN row — and the queue is PARKED by
the founder directive except for DEFECT rows, so the head was not taken and no row was displaced.** Said in
one line because the rule asks for one: *item 201 (`font_payload_population.py` cannot complete) and item 202
(assert that an annotation contains no raw tag) are both OPEN, both are instruments rather than served pages,
and the directive forbids spending a content day on either.*

**What this run did instead is the thing the directive does ask for: it answered the previous run's forward
question and raised item 203 from the answer.** The 2026-12-16 question asked which register could accept a
payment one edition never made and proposed adding *one field and no new work*; **the field was already
there, nine times over.** See `agents/logs/qa-2026-12-17.md` §1.

**And item 202's class recurred and cost nothing**, four days after the row was raised: Edition 10's row 2
carried 38 raw tags in its two `sources[]` blocks, swept at cell 5 while the piece is still held. *The row is
right and is still open; what made today cheap was that the piece had not shipped, which is luck rather than
process.* The new row 4's brief carries it as a binding ruling at the cell that writes the annotation.

## Weekly reconciliation — **2026-12-06 (weekly review).** The queue is PARKED by the directive, and this review prices that rather than lamenting it

**THE THREE NUMBERS #116 OBLIGES THIS REVIEW TO PRINT, and all three say one thing.**

| | Figure | How it was taken |
|---|---|---|
| **Raise rate** | **EIGHT rows in the window 2026-11-30 → 2026-12-06** — items 176, 177, 178, 179, 180, 181, 182, 183 | each row's own `Raised` cell, read off the rows |
| **Closure rate** | **ZERO.** The last dated closure anywhere in this file is **2026-11-29** | `CLOSED <date>` swept over the whole file; nine on 11-29, one on 11-26, one on 11-22, none after |
| **Date the oldest item reaches 28 days** | **It passed. Item 28, raised 2026-10-19, is FORTY-EIGHT days old** and crossed 28 days on **2026-11-16** | oldest live non-BLOCKED `Raised` cell, age computed as `today − Raised` per #116 |

**This is not a failure and it must not be written up as one.** The founder directive of 2026-11-26 says in
its own words that **the standing-queue head rule is suspended except for DEFECT rows**, and content takes
at least 70% of every run. The operation shipped **nine pieces in seven days** in this window and served a
piece on every one of them. Eight raises and zero closures is the directive being obeyed, and #116's
threshold arithmetic — *three displacements is short enough that nothing reaches 28 days* — was superseded
by a frame that stopped serving the queue at all. **What the review owes is the price, stated: at eight
raises a week and no closures, the board grows by roughly thirty-two rows before the directive lifts on
2027-01-03, and the oldest row will be about seventy-six days old when the first run is allowed to take
it.** That is the bill for sixteen pieces in eleven days, and on this evidence it is worth paying.

### ITEM 180 — **CLOSED at this review**, which is the desk its raising run named

The 12-06 daily run raised it into DEFECT, wrote the repair into the row and **deliberately declined to
apply it**, on the ground that the CHARTER's authority clause is the founder's own frame. **The review makes
the call and applies the repair, because the row names a false statement of FACT about who does what and
not a change to anybody's authority.** Who pushes is not on the founder-owned list — that list is edition
scope, the custom domain, Substack and the publication's public identity — and the founder removed himself
from the push by authorising autonomous runs. Both sentences in `agents/CHARTER.md` are rewritten: the
Authority paragraph now says he has **no standing operational responsibility and his standing surface is
reading the brief**, and the Cadence section's closing sentence says the same, with the old wording, its
dates and its measurement kept in a footnote.

**The row's own evidence was re-taken rather than quoted, per #165, and one of its figures was wrong.** The
row says *284 of the 292 commits since the 2026-11-26 directive are `Madar Operations`, and the other 8 are
`claude[bot]`*. Measured at this review: **299 of 299, as both author and committer — the `claude[bot]`
share in that window is ZERO.** The 31 `claude[bot]` commits in this repository's history all predate the
directive. The substance is untouched and if anything stronger: **the last commit by any human author is
`3a97d43`, 2026-09-30, sixty-seven days ago**, and that one was a desktop-run artefact rather than a hand
push. *A row that carries its own repair should have its own numbers re-taken by the desk that applies it;
this one was right about the world and wrong about the split.*

### ITEM 77 — **CLOSED. Its blocker was removed ten days ago and the row went on printing BLOCKED**

Item 77 says the publish step is conditional on the run's own conclusion, so a capped run banks its work and
publishes none of it — the defect that left both editions of `2026-11-12-england-ofsted-exempt-cohort` at
404 for a day. It was blocked on issue #7, a `workflows` write this identity does not hold.

**Checked rather than assumed, and it is fixed: all THREE run workflows carry `if: always()` on the publish
step**, with the comment *2026-11-26 founder directive: always(), applying
`agents/patches/2026-11-04-publish-step-must-not-depend-on-the-run.md`* — `madar-daily.yml` line 190,
`madar-weekly.yml` line 114, `madar-content.yml` line 176. `CLAUDE.md` has recorded the change since
2026-11-26 and the patch was retired from the queue in the same commit. **The row has been wrong for ten
days in the one file whose head is binding.**

**AND THIS IS THE SECOND CONSECUTIVE WEEKLY REVIEW TO CLOSE A BLOCKED ROW WHOSE BLOCKER HAD ALREADY GONE.**
The 11-29 review closed item **45** — *the founder answered issue #13 on 2026-11-26 and this row was still
printing BLOCKED three days later* — and named the cause in the CHARTER's own footnote: **a BLOCKED row
cannot notice its own unblocking.** #116 put the bucket out of the daily ordering deliberately and
correctly, *and the cost of that correctness is that the only run which reads these rows is this one.* A
blocker removed on a Thursday is noticed on a Sunday at the earliest, and twice now it has taken longer.
*The remedy is not to put BLOCKED back into the daily ordering — that is the thing #116 fixed. It is that
the run which removes a blocker closes the row in the same commit, and neither of these two had a run that
knew the row existed.* Carried as the standing note on this bucket.

### The other three BLOCKED rows, re-read as the weekly owes

- **Item 22** — amended at the 11-29 review, both its claims having moved. Still blocked on the same
  `workflows` write. No change this week.
- **Item 52** — re-bucketed 2026-11-25 after a four-route re-test at 27 days; the Kenyan register refuses
  this runner. Nothing this operation holds changes that. No change this week.
- **Item 32** — forty cited registers exist in one copy with no archive snapshot, 12 of them already
  refusing us. **CORRECTLY BLOCKED, and this bullet is the struck first version of itself.** It read: *this
  is the one row in the bucket whose blocker may be softer than its cell says, since
  `qa_claim_registers --emit` already asks an archive and is budgeted across runs; whether a save request is
  inside that budget is a question for the Assertions Engineer, not a credential nobody holds.* **It is a
  founder word, and the issue that holds it was open on this board the whole time I wrote that sentence:
  issue #12, `Founder decision — may the operation ask an archive to keep our citations`, open 43 days.**
  The row's own Evidence cell names it. *The blocker was not softer than the cell says; I had read the cell's
  subject and not its owner, which is the exact defect this item's 2026-10-24 amendment was written to
  record — a run read the item for its subject and not for its owner cell, and sent five URLs without
  authority.* **The row is the one in the bucket whose defect is MOST clearly a founder word**, because the
  distinction my struck sentence collapsed — asking an archive what it HOLDS versus asking it to KEEP
  something — is the entire subject of the issue. Unchanged, re-asked on the issue at this review.

### A bookkeeping defect this review found and did NOT patch by guess

**The board cannot be counted by reading the rows, which is what #116 requires and what this review tried
first.** The live tables' header is `| Item | What | Owner | Raised | Evidence | Status |` — **six columns
and no BUCKET column.** #116's binding has two halves: *every row carries ONE time cell, `Raised`* (done,
and this review used it for all three figures above) and *every row carries a bucket, written by the run
that raises it* (**never implemented as a cell** — the bucket lives in prose inside the `What` or `Status`
cell, or only in the daily record's narrative). So a reader asking *how many DEFECT rows are open* must
read 647 KB of prose, and a script asking it gets an answer that depends on how the sentence was phrased.

**That is why the 11-29 review found the printed total wrong by sixteen**, and it is why this review prints
a raise rate, a closure rate and an age — all three derivable from the `Raised` cell — **and does not print
a board total.** The last reconciled figure is **100 at the 11-29 review**; eight raises and two closures
here put it at **106**, stated as arithmetic on that figure and explicitly NOT as a count of the rows, which
is the thing #57 forbids relying on. *The honest form is to say which kind of number this is.*

**Also found: at least one id names two rows.** Item **173** appears twice, with `Raised` cells of
`2026-12-01` and `2026-11-29`, and ids 22, 32, 45, 52 and 77 each appear in several tables (historical
sections as well as live ones, which is legitimate, but it makes an id a poor key). The 11-29 review found
*three item numbers naming six things* and renumbered three rows. **The class recurred within the week.**
Not patched here: renumbering a row changes a key that eleven daily records cite by number, and doing it at
minute sixty of a review is how item 48 became unfindable. **Raised for the next review as the first job of
its reconciliation**, with the remedy named: a bucket column and one row per id, both of which make the
board countable by looking — which is the whole reason this file exists.

---


## The daily record for 2026-12-08 (daily run)

**NO HEAD WAS TAKEN, and the reason is the founder directive rather than the ordering.** The DEFECT bucket
is empty — verified by sweep and not by reading: `npm run build` exit 0 with **all forty gates green**, the
twenty-eight from `postbuild` and the twelve build-job gates through `build_job_gates`, held-slug leak zero
in `dist` **and on the origin**, and all six bridge members of this tree's `dist` **byte-identical to the
live origin**. #116 puts the head at the oldest OPEN; every live OPEN row asks for an instrument or a
census, and the 2026-11-26 directive forbids both *unless a served page is wrong now*. **No served page is
wrong now.** The last run to take a head was the 2026-11-30 daily.

**THE DAY OPENED ON A RED DEPLOY AND IT WAS NOT A ROW.** `astro-pages.yml` run 48012619142 on `ba8d12d`
concluded `failure` at 07:42Z with `build` **success**, `deploy` **success**, and `verify` red on its
feed-cache step alone — ruling #63's class, confirmed by the byte-compare above rather than by recognising
the shape. **It is the third occurrence of a failure the staged patch
`2026-09-20-verify-feed-cache-retry.patch` has been queued to fix for 79 days behind issue #7**, so it
belongs to the BLOCKED row that already exists and **no new number was opened for it.** What this run added
to that row is the one thing it was missing: the patch's own comment says its mechanism is *"inferred from
timing and from the recovery, not observed"*, and it is now **observed, and the measurement contradicts the
inference** — see `agents/patches/2026-12-08-feed-cache-mechanism-measured.md` and
`agents/logs/qa-2026-12-08.md` §2. *A BLOCKED row cannot be closed by anybody here, and that is not a reason
to leave its diagnosis wrong: what the operation owns is the reasoning, and the reasoning was free.*

### ITEM 187 WITHDRAWN THE SAME DAY IT WAS RAISED — the ship WAS served, and the DEFECT was a race the raising run could not have won

**WITHDRAWN 2026-12-09** by the evening content run, which had a live `gh api` credential and executed the
three things the row below asks of it. **Nothing was wrong with the publication and nothing is wrong with it
now.** The row is kept in full because its reasoning is sound and its evidence was read correctly; what it
got wrong is what a probe taken inside an agent step can possibly be about.

| probe, re-taken 2026-12-09 at this desk | result |
|---|---|
| `/madar/articles/2026-12-05-china-pisa-2025-three-scores-three-systems/` | **200** |
| `/madar/ar/articles/2026-12-05-china-pisa-2025-three-scores-three-systems/` | **200** |
| the origin's own `sitemap-0.xml` | **210** URLs, and the slug occurs **once** |

**The deploy that served it ran one minute after the raising run's own closing commit.** `gh run view
48170907675`: head SHA **`3884e6f`** — the very commit that added the row below — created
**2026-12-08T21:57:02Z**, finished 21:59:20Z, and **all three jobs green, `build`, `deploy` and `verify`.**
The raising run's last commit landed at 21:56:43Z. *So the 404s were true when they were taken and false
nineteen minutes later, and no minute of that run was a minute in which they would have been false.*

**WHICH SETTLES THE ROW'S OWN LESSON IN THE OPPOSITE DIRECTION, AND THAT IS THE PART WORTH CARRYING.** It
closes by telling the next run *a run that checks the origin at minute 130 finds out; a run that checks it at
minute 40 can still act.* **Minute 40 would have read the same 404s for the same reason.** The deploy is
dispatched by a workflow step AFTER the agent step ends, so **no probe at any minute inside a run can be
about that run's own ship** — it is always a measurement of the PREVIOUS one. That is ruling #128's finding,
*no run has ever observed its own publication*, met from the outside by a run that had the probe and not the
boundary. **The actionable form: an origin probe at the close of a content run is a check on YESTERDAY, and
it is worth taking for exactly that.**

**AND THE PRIOR `failure` THE ROW LEANED ON IS RULING #63, WHICH THE ROW NAMED AS THE TRAP AND THEN WALKED
INTO AT ONE REMOVE.** It quotes `qa_prior_publication --check` reporting *deploy 48012619142 failure, strand
10*. `gh run view 48012619142`: **`build` success, `deploy` success, `verify` FAILURE.** The publication was
served; a check was wrong. The row expected that trap in the **run list** and the trap was in the
**register it quoted** — `agents/tools/qa_prior_publication.py:206` reads the **workflow run's**
`conclusion`, never the jobs', and line 224 computes the strand from the latest *workflow* success, so a
green-deploy/red-verify run is recorded as a non-publication and inflates the strand. *The instrument built
to answer #71 — did our work reach a reader — cannot presently distinguish the publication being behind
from one of our own checks being wrong, which is the one distinction #63 exists to make.* **Raised as
item 188 below**, OPEN and not a DEFECT: no served artefact is wrong, the register's own rows are faithful
records of what the API said, and the repair is a job-level read that this identity can write because the
tool is in `agents/tools/`.

*What the operation loses by this withdrawal is nothing, and what it gains is a smaller claim: the floor of
one WAS met on 2026-12-09, with the third Edition 07 piece served in both editions.*

---

<details><summary>The row as raised, 2026-12-09, kept as the dated record. Its probes are correct; its conclusion is not.</summary>

#### ITEM 187 AS RAISED — today's ship is `approved: true`, on `origin`, and NOT SERVED, so by the plan's own definition the floor is not met

**Raised** 2026-12-09. **Bucket: DEFECT** — it names served artefacts that are wrong **now**, which under
#116 puts it at the head of the whole queue. **Owner [WD].** Raised by the morning content run, at the end
of its own work, by checking the live origin rather than the build log.

**The finding, measured at this desk on 2026-12-09.**
`2026-12-05-china-pisa-2025-three-scores-three-systems` shipped this morning as Edition 07's third:
`approved: true` in both editions, flip commit on `origin/main`, **local build exit 0 with all forty gates
green and all twelve build-job gates green**, local sitemap **210** URLs. The origin serves:

| probe | result |
|---|---|
| `/madar/articles/2026-12-05-china-pisa-2025-three-scores-three-systems/` | **404** |
| `/madar/ar/articles/2026-12-05-china-pisa-2025-three-scores-three-systems/` | **404** |
| the origin's own `sitemap-0.xml` | **206** URLs, and the slug occurs **zero** times in it |
| `/madar/`, `/madar/sitemap-0.xml`, two older articles | 200 |

**So the site is up and the origin is serving the PRE-SHIP build.** The publication is four URLs behind
`main`, and this run's own build log carries the prior observation that says why it was already behind
before today: `qa_prior_publication --check` printed *it recorded deploy 48012619142 failure, strand 10*,
observed 2026-12-08T15:51:56Z by the daily run.

**What this run could and could not establish.** Everything inside the build is green, so the blocker is
**downstream of the build job** — and that is as far as this run can see, because the agent step's
`gh api` credential had already expired (item 172's 66-minute lifetime, observed again today: a full
envelope read at 58.4 minutes and `HTTP 401` after it). `gh run list --workflow=astro-pages.yml` returns
**401 Bad credentials**, so no run on this workflow could be read. **`git fetch` and `git push` still
authenticate**, exactly as item 172 recorded, so every commit of this run reached `origin`.

**Why it is a DEFECT and not an OPEN.** #96's guarantee ends at `origin` and the reader is one step further
out. The 2026-11-21 precedent is exact: both editions of a shipped piece returned 404 for a day while a
brief told the founder the piece had shipped. **The plan's own definition of shipped is `approved: true` in
both editions AND on origin with the deploy green**, so a day whose floor was met on `main` has not met its
floor — and today's floor is one piece, which is this one.

**What the next run with a live credential owes, in this order.** (1) `gh run list --workflow=astro-pages.yml`
and read which JOB failed, not which workflow — **ruling #63 is the trap here**: a red `verify` with a green
deploy is a check being wrong, and a red `deploy` is the publication being behind, and the two look
identical in a run list. The 404s and the 206-URL sitemap say it is the second, but the job is the operand.
(2) If the build job is implicated, the local gate set is the deploy's gate set since 2026-10-21 and it is
green here, so suspect the steps the agent identity cannot write.
(3) Re-run the deploy and re-probe the four URLs above, not the build log.

**And a measurement this row makes available for free:** the strand is the number this operation cannot see
in `git log` by construction, and today it is at least **the day's content commits plus the ten already
recorded**. `qa_prior_publication`'s network half is the instrument for it and it needs the credential, so
**the observation must be taken EARLY in a run** — which is the standing practice item 172 earned and which
this run followed for its envelope reads and did not follow for this one.

</details>

### ITEM 188 RAISED AT OPEN'S HEAD — `qa_prior_publication` records a WORKFLOW conclusion, so a green deploy with a red verify is registered as a non-publication

**Raised** 2026-12-09 by the evening content run, out of item 187's withdrawal. **Bucket: OPEN.**
**Owner [AE].** No served artefact is wrong, so it is not a DEFECT.

**The finding.** `agents/tools/qa_prior_publication.py:206` asks the Actions API for
`{id, status, conclusion, head_sha, created_at}` at the **workflow-run** level, and line 224 derives the
strand from the latest run whose **workflow** conclusion is `success`. `astro-pages.yml` carries three jobs —
`build`, `deploy`, `verify` — and the workflow fails if any one of them does. So a run that **published**
and then red its own byte-compare is recorded as `deploy_conclusion: failure`, and every commit since it
counts toward a strand that has already been served. **Observed, not reasoned: run `48012619142` is
`build` success / `deploy` success / `verify` failure, and it is the row that told the 2026-12-09 morning
content run the publication was ten commits behind when it was not.**

**Why it matters more than a cosmetic label.** Ruling #63 exists because *a red `verify` job is not
automatically a red publication*, and this register is the one artefact in the operation whose whole job is
to report whether the publication happened. It currently cannot express the distinction #63 was filed to
make, and a run reading it is pointed at a repair of the publication when the repair belongs to a check.

**The repair, and it is one request wider.** Read the jobs — `repos/{repo}/actions/runs/{id}/jobs` — and
record `deploy_job_conclusion` beside `deploy_conclusion`, then compute the strand from the latest run whose
**`deploy` job** succeeded. The existing column stays, because the rows already written are faithful records
of what was asked. **Both halves must be proved per the non-negotiable:** the control is a run with all three
jobs green, and the bite is run `48012619142`, which must stop contributing to the strand without the
schema limbs changing their verdict.

| Item | What it is | Owner | Raised | How it was found | Cost of leaving it |
|---|---|---|---|---|---|
| 206 | **38 OF THIS REGISTER'S 1,640 PROVENANCE ROWS WERE WRITTEN BY HAND BECAUSE `qa_annotation_figures`'s POINTER LICENCES ARE MONOLINGUAL, AND NOTHING SERVED IS WRONG.** Licences (c) and (d) strike a quantity that is a pointer into a document (`p. 12`, `Table 3`) or the document's own NAME (`Decree No. 95`, `Law 10533`), and both are written in Latin vocabulary alone. Measured 2026-12-20 by importing the gate and replacing only the population (#176), with the gate's own printed number reproduced first as the control — **8,853 quantities over 160 files**: **95 served quantities stand immediately after ARABIC pointer vocabulary** — «المرسوم رقم 95»، «القانون رقم 10533»، «المادة 15»، «القرار 217»، «تعميم 11»، «ص.» — **94 of them in Arabic files and ONE in an English file** (`نون المنفذ بالمرسوم رقم 2356`, an English annotation quoting an Arabic register's decree number). Read back off the gate's own satisfaction test: **57 are satisfied by their own body, 38 by a HAND-WRITTEN row, and ZERO are unsatisfied.** So the bill is **38 rows, 2.3% of the register, across 9 pieces**, and **19 of the 38 are on ONE piece**, `2026-09-14-africa-best-system-ruler` — half the class on one document, which is #111's concentration at a different register. **THE COMPANION MEASUREMENT IS A ZERO AND IT BOUNDS THE REPAIR: not one Arabic annotation writes a Latin pointer word behind an Arabic joining prefix**, so the `\b` in those four patterns carries NONE of the blindness #178 repaired in licence (a) one day earlier — *the failure mode is a property of the VOCABULARY and not of the boundary, and a run that widened these four by analogy with #178 would have caught nothing.* **The repair is an Arabic vocabulary alternation inside licences (c) and (d), not a boundary change**, and it RETIRES rows rather than adding any, which is the one direction this register has never moved. **It must gate nothing new** (#93 and the founder directive of 2026-11-26): zero quantities are unsatisfied today, so there is no defect and no build to turn red, and a licence that strikes 38 rows must be proved to strike those 38 and no others — control first, bite second, with the gate's own total unchanged except by the 95. | [AE] | 2026-12-20 | The 2026-12-19 daily run's named forward question, tested by the 2026-12-20 daily run before anything new was added, exactly as the 08-23 rule requires — and it predicted this answer: *they are not holes but ABSENCES … a different defect with the same consequence and a larger population* | **Nothing is served wrong and nothing will be.** The cost is paid in human hands and in a register that is 2.3% larger than the discipline requires, which is invisible precisely because a hand-written row looks identical to a necessary one. *A licence that does not fire is indistinguishable from a figure that needed provenance, and the only instrument that can tell them apart is the licence itself.* |
| 205 | **NOTHING COMPARES THE THREE TITLE CHANNELS THIS PUBLICATION EMITS, AND TWO OF THEM ARE READ MORE OFTEN THAN THE PAGE IS.** `qa_consumer_surface` asserts `og:locale`, `og:type`, `og:site_name` and the `og:image` raster with its alt text — the card's FURNITURE — and says nothing about the card's TITLE. Measured 2026-12-18 over the whole served population: **243 of 243 documents carry `<title>`, `og:title` and `twitter:title`, none missing, and the three agree on every one**, so the floor is already known and is zero disagreements. The 243 differences against `<h1>` are all one difference, the masthead suffix. **The candidate is a FOURTH LIMB of an existing gate, not a new tool.** | Web Developer | 2026-12-18 | Growth function, measuring this publication after the content function found the class TWICE on ADEK's register in two days — `og:title` and `twitter:title` carrying another article's title on 12-17, and a singular/plural split against `<title>` on 12-18 | **A wrong `og:title` is invisible on the page and wrong everywhere else.** The 243-of-243 agreement is a property of one template emitting one variable into three places; it stops holding the first time a template gains a second source for one of them, and the first reader to see it is somebody who never visited the page. Note: `agents/growth/2026-12-18-the-channel-every-share-reads-and-no-gate-compares.md` |
| 204 | **THE SERVED CORPUS PUBLISHES 386 BYTE COUNTS OF DOCUMENTS THIS OPERATION DOES NOT CONTROL, AND NOBODY HAS ASKED HOW MANY OF THOSE ADDRESSES SERVE ONE BODY.** Counted offline 2026-12-18 from `sources[]`: **64 approved files — 32 pieces in two editions — carry 386 such claims**, with **188 more on the held board**; a lower bound, since the pattern reads comma-grouped digits beside the word. **On 2026-12-18 one register was shown to serve TWO bodies at one address in the same minute** — two ADEK news items, 133,999 / 134,253 bytes and 141,908 / 142,060, a three-item related-news rail shifting one position between requests and serving the other language's titles in one rotation. The sweep is three requests per distinct cited URL, comparing the three lengths. **Two constraints are already settled and must survive into any build: three readings is the MINIMUM that can see a two-valued body and cannot see a three-valued one, and the instrument MUST NOT GATE** — a register that rotates furniture would red the build on somebody else's deployment schedule, which is `qa_claim_registers`'s own split and #93's reasoning. **AMENDED 2026-12-20 BY THE DAILY RUN, AND THE AMENDMENT IS TO THE INSTRUMENT AND NOT TO THE QUESTION: COMPARING THE THREE LENGTHS IS WRONG IN BOTH DIRECTIONS, MEASURED ON THE FIRST TWO REGISTERS A RUN HAPPENED TO REACH.** Three readings of `web.khda.gov.ae/en/` returned **THREE distinct sha256 digests, and reads 2 and 3 are at IDENTICAL LENGTH while differing at 229 byte positions** — first at offset 16,279, last at 258,340 — the cause diffed and named: a per-request `__CMSCsrfToken` and `__VIEWSTATE` pair, both base64, both minted on every response; the one-byte length wobble between reads 1 and 2 has the same cause. Three readings of `www.adek.gov.ae/Media-Centre/News/Strengthening-Parent-Confidence-in-Quality-Education` were **byte-identical, one digest, zero differing positions**, and carry neither token name. **So the specified method is a FALSE NEGATIVE on exactly the case it most wants to catch — a register quietly serving different text at one address, which a length cannot see — and a FALSE POSITIVE on base64 padding, which on 386 claims is a finding stream with nothing behind it, and that is how a check gets switched off (09-13).** The replacement is in the row: **grep for `__CMSCsrfToken` / `__VIEWSTATE` / `__RequestVerificationToken` / `nonce=` before trusting any digest** — a one-line test that separates token minting from content rotation without diffing anything — and **compare the SERVED TEXT with its stripper named**, which is the 2026-12-17 note's own rule arriving from the other side: that note made byte counts the instrument-free half, and this one takes that back for any register that mints a token. The practice to publish: a served-text character count with its stripper, and a byte count only with the number of readings it survived — **the shape the Luminos piece already reached by hand**, recording 418,958 bytes on each of five readings with five distinct digests and claiming no digest. **The QUESTION is untouched and still open.** Note: `agents/guidebook/2026-12-20-a-byte-count-is-not-a-body.md` **The distribution is also lopsided by edition** — Georgia 14 claims against 6, Malaysia 14 against 4, Costa Rica 10 against 2 — so the two editions of one piece do not make the same number of promises about the same documents, and no gate compares them because a byte count lives in prose rather than in a field. | Web Developer | 2026-12-18 | The 2026-12-18 daily run's forward question, raised from cell 5 of Edition 10 row 6, which returned two annotations for publishing a point value where the document takes two | **Every such figure is dated in its own annotation and was true when read, which is the discipline working. What is now known is that *dated* and *reproducible* are different properties, and this corpus has never distinguished them** — so a reader told that a document was 142,060 bytes can fetch it, read 141,908, and have no way to learn that both are true |
| 203 | **ONE REGISTER IN THIS OPERATION IS KEYED ON A `slug` THAT BOTH EDITIONS SHARE, AND THE FIELD THAT WOULD TELL THE TWO APART ALREADY EXISTS AND IS UNREADABLE BY ANY PROGRAM.** `agents/stats/annotation-figures.json` is keyed `slug` + `token`; the other four registers this operation keeps are per-document — `citation-identity.json` and `claim-registers.json` qualify every entry in their `pieces` lists as `slug:en` or `slug:ar`, `served-dates.json` keys per URL, `site-graph-depth.json` splits by edition at the top level. Its rows carry `lang_seen`, seeded with the register on 2026-10-24, and over 1,424 rows the field takes **NINE value shapes across FOUR types**: `['ar','en']` 344, **absent 290**, `['en']` 234, `['en','ar']` 183, `'en'` 165, `'ar'` 130, `['ar']` 46, `'en,ar'` 25 and the word `'both'` 7. **`grep -n lang_seen agents/tools/*.py` returns NOTHING** and the register's header declares a `scope`, six dated licences and a backlog size but **no schema for its rows**. **And the key is not unique: 15 of 1,409 distinct `slug`+`token` pairs carry more than one row.** **The repair is one pass and no network:** normalise `lang_seen` to one shape, declare it in the register's own `schema` key, and assert the shape in `qa_annotation_figures` — **the 290 absences are the measurement and not the error**, because they are the rows written before anybody thought the edition mattered. *A field no instrument reads is a field no discipline holds.* | [AE] | 2026-12-17 | Raised by ANSWERING the 2026-12-16 forward question, which asked which register could accept a payment one edition never made and proposed adding **one field and no new work** — the field was already there, nine times over, written by nine runs over fifty-four days with nothing ever disagreeing with any of them because nothing ever asked. | **#86 says the Arabic edition is a second verification channel, and this is the one register where that claim cannot be tested.** The gate's arithmetic never consults the field, so the 217 rows the 2026-12-16 run did not have to write are Arabic figures whose provenance was written off an English annotation, unexamined — and the instrument that would examine them cannot read the column today. No served page is wrong, so this is OPEN and not a DEFECT, and the founder directive forbids building the assertion until a ship needs it. |
| 202 | **THE `sources[]` ANNOTATION IS INJECTED INTO THE PAGE AS HTML AND NOTHING ESCAPES IT, WHICH IS THE MECHANISM BEHIND TODAY'S DEFECT RATHER THAN THE DEFECT ITSELF.** Markup written in an annotation reaches the reader as MARKUP: a body code span becomes `&lt;title&gt;` and the identical characters in a `sources[].title` become a live `<title>` start tag. **27 raw tags in 11 served annotation files were escaped by hand on 2026-12-16** and nothing stops the twenty-eighth. The piece most likely to quote markup is the piece ABOUT markup, which is a growing share of this corpus - Jamaica, Brazil, Peru, Hunan and Argentina all quote a tag, and three of the five got it right only because their author happened to drop the angle brackets. **The repair is one of two and the choice is the item:** escape the field at render (safe, and it silently breaks the `<em lang="en">` this corpus already relies on in annotations), or assert that an annotation contains no raw tag outside a declared allow-list (`em`, `div`), which is this operation's own shape and gates the class. **The assertion is the cheap one and it is four lines**: `qa_pair_frontmatter` already reads `sources[]` out of the SOURCE files, held pieces included, so a held piece's annotation would red before it ships rather than after. | [AE] | 2026-12-16 | Found by repairing the defect: the escaped and unescaped forms of the same characters were sitting in the same file, one in a body code span and one in an annotation, rendering two different ways. | A held piece can ship a live tag into a served page, which is how 39,605 characters of prose stopped rendering this week. The next instance is invisible until a reader or a crashing instrument finds it. |
| 201 | **`font_payload_population.py` CANNOT COMPLETE ON THIS CORPUS AND HAS NOT BEEN ABLE TO FOR AN UNKNOWN NUMBER OF DAYS.** It dies with `json.decoder.JSONDecodeError: Extra data: line 1 column 52523` on `ar/articles/2026-12-10-peru-umc-named-and-refused/index.html`, reproduced four times, offset identical every time. **The proximate cause is an ORDER OF OPERATIONS in the gate it imports**: `qa_font_payload.py:341` runs `json.loads(H.unescape(m.group(1)))`, so the regex matches against ESCAPED text and the unescape then resurrects markup inside the captured group - the dumped DOM carries the probe's own closing tag as `&lt;/pre&gt;</title>`, which becomes `</pre></title>` after the array closes, and `Extra data` is what `json.loads` calls that. **The page itself is FINE**: its rendered DOM carries exactly two `<title>` elements, the page title and the 12-character wordmark, checked after today's repair. **The gate is unaffected and green** - its six-page sample does not include the page - which is the whole reason nobody noticed. **Do not fix it by widening the regex**: the dump holds BOTH an escaped and an unescaped probe block for this one page, and until that is explained a wider match is a guess. The next step is to find out why the probe appears twice on a page with exactly one `</body>`. | [AE] | 2026-12-16 | The growth function tried to take the population reading of the 11-15 bet and the instrument crashed. **An instrument that is not a gate has no control on it**: the last reading was 2026-11-22 at 143 documents, the corpus is 239 today, and nothing between those dates would have said so. | The one instrument that reads font payload over the POPULATION rather than over a six-page sample is unusable, so `qa_font_payload`'s own sample-versus-population question - standing-queue item 41 - is unanswerable again. |
| 200 | **DEFECT, FIXED THE SAME RUN - TWO SERVED PIECES PARKED 39,605 CHARACTERS OF THEIR OWN PROSE INSIDE A `<title>` ELEMENT, WHERE A READER SEES NOTHING AND A SEARCH ENGINE READS A TITLE.** `2026-12-10-peru-umc-named-and-refused` (EN 9,321 characters, AR 9,472) and `2026-12-06-hunan-idle-campuses-eight-afterlives` (EN 10,786, AR 10,026) each wrote `'<title>'` into a `sources[].title` annotation in plain prose rather than in a code span. `<title>` is an RCDATA element: the parser swallows everything after it as text until a closing tag, so the annotation block and everything below it left the document flow. **Measured in the rendered DOM, not inferred** - four documents, each with a second `<title>` element 9,000 to 10,800 characters long, against 234 documents whose second `<title>` is the 12-character wordmark SVG. Repaired by escaping all **27** raw tags in **11** served annotation files; re-rendered and re-checked, all four now carry the wordmark alone, full build exit 0 on forty of forty gates. **Found by a crashing instrument and not by a gate, and forty gates were green over it the whole time** - `qa_render`, `qa_composition`, `qa_selector_coverage` and `qa_a11y_lang` all render these pages and none asks whether an element belongs where the parser put it. | [WD] | 2026-12-16 | `font_payload_population.py` died on the Peru Arabic page; running the cause down found a second `<title>` in the DOM. The search for the class then found 27 raw tags in 11 files, of which 6 were `<title>` and the rest lose their own text to an empty element. | **Nothing now** - it is repaired and verified. It is written here because the CLASS is open as item 202 and because the Peru piece shipped 2026-12-16, so the defect was published for part of one day. |
| 199 | **CLOSED 2026-12-16 BY THE DAILY RUN, AT ZERO DAYS, ON THE DAY ITS OWN ROW NAMED — the licence was narrowed and the bill paid in one commit, and the bill was EIGHT TIMES SMALLER THAN THIS ROW SAYS.** The predicate at `qa_annotation_figures.py` now reads *a LATIN letter that is not an ordinal suffix*, so `534IRQ1002`, `PP39` and `QH15` still die on the boundary while «و38,084 محرفًا» and `41st` do not. **Population measured before and after over one corpus: 7,114 → 7,902, +788 — 744 Arabic, as this row predicted to the digit, and 44 LATIN ORDINALS THIS ROW DID NOT KNOW ABOUT.** `41st`, `87th`, `90th`: the same licence, the same line, the other alphabet — an ordinal suffix is a grammatical ending and not a document's name, and the class was found by asking what else touches a letter rather than by looking for more Arabic. **THE BILL WAS 31 ROWS AND NOT 248, AND THE DIFFERENCE IS THE WHOLE LESSON OF THIS ROW:** 217 of the 248 were already covered by a provenance row written for the OTHER EDITION of the same piece, because the register is keyed on `slug` and **a slug is shared by both editions** — so an Arabic annotation-only figure was in most cases already paid by its English twin. *The 248 was measured with a recogniser that reproduced the gate's printed total to the digit and then applied the gate's BODY test without its REGISTER test; a bill measured without the instrument that collects it overstates itself, and this one overstated itself by eight to one.* The 31 rows carry the date 2026-12-16 in `agents/stats/annotation-figures.json`, and **13 of the 31 are one slug** — the Hong Kong enrolment piece, whose English body prints all thirty-two workbook cells and whose Arabic body prints eight, so its Arabic annotation carries twenty-four figures its own body does not. **Proved four ways:** control green on a clean copy; bite 1, an Arabic joined-prefix quantity, reds the new predicate and prints `OK` under the old one; bite 2, `7913th`, the same; **control 2, THE SAME DIGITS re-injected as `7913IRQ4471` and `PP7913`, prints `OK`**, which is the only proof that licence (b)'s original subject survived. Every injection was asserted to have changed the artefact by sha256 before and after, **and bite 2's first attempt silently did not** — it matched no text, left the file byte-identical and exited 0, reading exactly like a passing control. Full build exit 0, forty of forty gates green. ~~DEFECT — `qa_annotation_figures` DROPS 744 ANNOTATION QUANTITIES BECAUSE `isalpha()` IS TRUE OF ARABIC, AND 248 OF THEM ARE PUBLISHED FIGURES PRINTED IN NO BODY OF THEIR OWN PIECE.** Licence (b) at `agents/tools/qa_annotation_figures.py:160-176` drops a numeral that touches a letter, which is right for `534IRQ1002` and wrong for `و25`: Arabic joins `و`, `ب`, `ل`, `ك` and `ال` to the following word, so a plain quantity preceded by *and* is read as an identifier. **Measured 2026-12-16 with the narrow recogniser reproducing the gate's own printed 7,114 to the digit as its control: 744 occurrences, 442 distinct tokens, 61 served documents — and 248 slug+token pairs across 40 documents are ALSO absent from their own served body**, which is #114's exact subject outside #114 entirely, in a gate that prints `OK`. **THE REPAIR AND ITS BILL ARE ONE COMMIT AND THAT IS WHY THIS IS SCHEDULED RATHER THAN DONE:** widening the predicate reds the build on all 248, and the gate refuses a placeholder provenance (`PLACEHOLDERS`, line 195), so the predicate may only be widened in the same commit as 248 hand-written provenance rows. A run that widens it alone reds every later build, including the ones that publish. **Do it on a day with no ship in flight, and do it in the gate's own unit** — the measurement script's method is in the ruling.~~ | [AE] | 2026-12-16 | The 2026-12-15 evening content run measured it and handed it to the daily run rather than filing a ruling; this run verified it, found the two readings disagree (865/287 against 744/248) because they neutralise different alphabets, and filed **ruling #175**. | **248 published figures the publication has undertaken to trace and has not, in 40 served documents, with the instrument that exists to catch them printing green over all of them.** Every day it stays open, the number grows with the Arabic corpus — and the growth is invisible, because the gate counts the population it can see. |
| 198 | **THE `sha256` DECLARED BESIDE A CITATION HAS NO INSTRUMENT, AND FOUR RULINGS IN SIX DAYS NOW GOVERN IT.** 162 declarations in 32 of 81 English source files, 24 of them served, under #167, #170, #171 and #172 — and nothing this operation owns reads one. Owed: an instrument whose unit is a `sources[]` **entry**, not a string — per entry, whether a digest is declared, over which operand (wire bytes or extracted text), and whether the twin edition declares the same thing about the same register. **OPEN and not DEFECT on purpose:** a parity difference between a composed Arabic annotation and its English twin may be correct under #42 and #86, and naming the class before the instrument exists is ruling #169 exactly | [AE] | 2026-12-14 | the weekly review tried the narrow question with a string sweep and got **two answers, wrong in opposite directions**: `sha256` alone returns EN 162 / AR 99 with the Kurdistan pair at 7 and ZERO, the union with the Arabic «بصمة» returns EN 164 / AR 320 — the Arabic writes «بصمةُ بايتاتٍ sha256» so the union double-counts, and the Kurdistan Arabic writes «بصمةُ النصّ المستخرَج 7608e8bf…» with no `sha256` token, so the zero was false. #166 earned twice in one hour | a reproducibility promise is made to a reader in 24 served files and nobody can say whether the two editions make the same one; and the four rulings governing it are, so far, advice |
| 197 | **THE TWO THEME LABELS THIS PUBLICATION USES MOST HAVE NO INDEX PAGE, AND ONE OF THEM HAS HAD NONE FOR 185 DAYS.** `web/src/lib/taxonomy.ts:113` gives a theme a page on `n >= 2 && n < total / 2`, and the comment beside it is right — *a tag above that is a beat, not a theme*. Measured over the 70 approved pieces after the 2026-12-12 ship: **`government-led programs` sits on 56 (80.0%) and `access` on 41 (58.6%), and NEITHER has a browse page in either edition.** Between them they carry **97 of the corpus’s 173 theme assignments, 56.1%**, so more than half of every theme this desk has ever applied routes a reader nowhere; a reader who wants everything on `access` has no URL and there are 41 such pieces. Dated by recomputing the bar piece by piece in flag-commit order: **`government-led programs` LOST its page on 2026-06-10 at 6 of 12 and `access` on 2026-06-25 at 9 of 18**, while **`value of teachers` lost its on the same day and REGAINED it on 2026-11-29 at 26 of 53** — not because the desk used it less but because the corpus grew faster than the label, **so the ceiling measures a label against this publication’s growth rate and not against its importance.** The arithmetic for the return is written down: `access` needs `total >= 83`, thirteen ships away and only if none of the thirteen carries it; `government-led programs` needs 113 and cannot get there on any plausible cadence. **This is NOT a template change** — widening the bar to admit an 80% label publishes an index that is a second home page. **It is a taxonomy question and it is the Editor’s**: a label on four pieces in five is not a theme, it is the publication’s subject, and splitting it by instrument, by level or by who runs the programme would give each part a page at no cost in the build. | **Editor**, with **[WD]** only if a split lands | **2026-12-12** | the facet bar read in `taxonomy.ts` and the tally recomputed in flag-commit order, `agents/growth/2026-12-12-the-two-labels-with-no-index.md` | **56.1% of this publication’s own subject labelling produces no page a reader can reach**, and the two dark labels are the two still being applied, so the share grows with every ship *OPEN, not a DEFECT: every served byte is correct and the bar is working as specified, which is why this is a question about the vocabulary and not about the build.* |
| 196 | **A `<desc>` CAN CARRY A FIGURE ABOUT A REGISTER, AND THAT FIGURE IS SERVED PROSE NO EDITORIAL CELL HAS EVER TESTED.** Raised as the 2026-12-12 daily run’s forward question, entering at OPEN’s head. Found while bounding item 178: `2026-11-26-uae-pisa-2025-all-three-lists` says in its still’s `<desc>` *the **twelve rows** of Table I.2.6 positive in all three subjects*, and the drawing holds six circles, so **no coordinate in the file can confirm or refute it — it is a claim about an OECD table living inside an SVG.** Cells 3, 5 and 6 test a BODY and an `annotation` against registers; **nothing in this pipeline has ever read an asset’s prose as a figure-bearing sentence**, and `qa_annotation_figures` — the one gate whose subject is a served figure outside the body — reads `sources[]` and not `<desc>`. So the asset-prose class found six times in eleven days may have a second half nobody has looked for, and it is the half where this operation’s FIGURE discipline rather than its geometry is at stake. **The measurable ask, and it is one offline pass: of the 123 count claims in served `<desc>` fields, how many numbers appear nowhere in their own piece’s body or `sources[]`?** A number present in neither the drawing’s coordinates nor its piece’s text is the row to read by hand, and the split between drawing-claims and register-claims is the thing item 178’s limb cannot be scoped without. | **[AE]** + Designer | **2026-12-12** | the hand adjudication of three of 67 unmatched claims while testing the 12-10 forward question, `agents/logs/qa-2026-12-12.md` §4c | **A figure this publication published, in bytes a reader is served, that no cell of the eight-cell gate is pointed at** — the one class of served figure outside every instrument the operation owns |
| 195 | **`2026-12-10-peru-umc-named-and-refused` CARRIES `hero.src: ""` IN BOTH EDITIONS WHILE ITS STILL EXISTS ON DISK**, at `web/public/stills/2026-12-10-peru-umc-named-and-refused.svg`, 28 lines, with a full `desc` and a composed Arabic `alt` beside the empty path. It is **the only file in the corpus of either edition with an empty hero src**, held or served: six other held rows carry the real path and **zero served pieces carry an empty one**, counted over both collections. Its own cell-7 verdict says nothing about the field, so the likeliest reading is a slip at placement rather than a convention. **Nothing served is wrong today because the piece is held** - which is exactly why it is raised here rather than fixed in another row's commit: the one-character repair belongs to that row's cell 8, and a flip that does not make it serves a piece with no hero image and no alt text in either edition. | [AE] | 2026-12-11 | `grep -c '^  src: ""'` over both collections with the `approved:` flag read beside it, noted in `content-drafts/verdicts/2026-12-11-costa-rica-twenty-two-series-seven-last-years-cell7-bill.md` section 2 | A hero still is drawn, described, tested and then not pointed at. No gate can catch it: `qa_pair_frontmatter` asks the two editions to AGREE and they agree perfectly, both at empty. **CLOSED 2026-12-12 BY THE DAILY RUN, WHICH OVERRODE THIS ROW'S OWN DEFERRAL AND SAYS SO.** The row routed the one-character repair to the peru row's cell 8 on the sound ground that nothing served is wrong while the piece is held and a repair does not belong in another row's commit. **The daily run is not another row's commit**, and the deferral left a known defect alive in a held file for two days against a mechanism that is one run reading one queue row — where the row itself says no gate can catch it and the consequence is a piece served with no hero image and no alt text in either edition. Repaired in both editions to `/stills/2026-12-10-peru-umc-named-and-refused.svg`, the file that was already on disk at 28 lines with a full `<desc>` and a composed Arabic `alt`; **`grep -c '^  src: ""'` over both collections now returns zero rows**, and the build is exit 0 on all forty gates with the piece still held and its slug reaching `dist` zero times. *A deferral is a bet that the right run will read the right row on the right day; with exactly one instance, no instrument possible and a one-character fix, taking the bet costs more than settling it.* |
| 194 | **ANY ANNOTATION THAT QUOTES A MARKUP ATTRIBUTE IS A HELD YAML DEFECT UNTIL ITS PAIR IS PLACED, AND CELL 7 IS THIS PIPELINE'S FIRST YAML CHECK.** `2026-12-10-costa-rica-twenty-two-series-seven-last-years` quotes the index's own `title="Descargar ..."` attribute in both editions, and a raw `"` inside a double-quoted YAML scalar **red the first build with the pair in place** (`bad indentation of a mapping entry`). It had sat in the draft since cell 2, and `qa_pair_frontmatter`, `qa_annotation_figures`, `qa_claim_registers` and `qa_citation_identity` were all CLEAN on it for a day **because every one of them parses frontmatter with regular expressions - deliberately, so they can see held pieces - while only `astro build` parses it as YAML, and the build cannot see a piece until a cell places it.** Repaired by escaping, in the drafts and the placed copies. **The cheap habit needs no tool: escape a `"` at the cell that writes it.** Whether the assertable form is worth building is the Assertions Engineer's call; a one-line balanced-scalar limb inside `qa_pair_frontmatter` would reach every held draft. | [AE] | 2026-12-11 | the failing build and the green rebuild either side of a one-scalar-per-edition repair, in `content-drafts/verdicts/2026-12-11-costa-rica-twenty-two-series-seven-last-years-cell7-bill.md` section 6b | A defect that can only be found by placing the pair is found on the day the piece is due, by the cell with the least slack - and the four gates that read the same block say CLEAN while it waits |
| 193 | **A BILL READ OFF `qa_annotation_figures`'s PRINTED OUTPUT UNDERSTATES ITSELF: THE FAIL LISTING IS CAPPED AT 40 ROWS.** The Costa Rica cell-7 bill measured **40 occurrences in 22 tokens** through the printed list and **46 in 22** through the module, and the six invisible rows made two tokens look English-only that are present in both editions. The cap is explicit in the source (`unsatisfied[:40]`) and the tool prints `... and N more` honestly - **the defect is in the practice of reading the page instead of the measurement.** Measure a bill by importing the module and calling `sweep()` over the root, the method `font_payload_population.py` established for a different gate. **Nothing served is wrong and the gate's own verdict was never in doubt** - it exits 1 either way. | [AE] | 2026-12-11 | the same scratch tree read both ways, 40 against 46, in the cell-7 verdict section 3 | Every flip of the last three weeks has been priced off this listing. A bill that understates itself by six rows is a flip that reds a gate on the day it ships |
| 192 | **LICENCE (b) OF RULING #114 IS A RULE ABOUT LATIN ORTHOGRAPHY, AND IT HIDES 17.9% OF THE ARABIC ANNOTATION BILL.** *A numeral touching a letter is an identifier* holds in a script that separates its particles with spaces; Arabic writes the conjunction `و` and the preposition `بـ` **joined to the following word**, so an Arabic numeral that opens a clause touches a letter by orthography and is dropped as an identifier. `quantities("و191 مسارًا")` returns `[]` and `quantities(" 191 مسارًا")` returns `['191']`. **Measured over the whole approved corpus: 629 Arabic annotation quantities are swallowed that way against 2,886 counted.** It is why the Costa Rica bill splits 13 both / 9 EN-only / **0 AR-only**, a shape no real asymmetry produces. **MEASURED AND NOT REPAIRED, by the founder directive: nothing served is wrong.** The repair is one clause - treat a preceding Arabic letter as a word boundary rather than as an identifier's body - and it will RAISE every Arabic bill, so it is filed as a bill increase rather than as a bug fix, and it wants the Assertions Engineer's two-way proof. | [AE] | 2026-12-11 | the module imported and its own `quantities()` run over all 138 approved annotation blocks, in the cell-7 verdict section 5 | #113's boundary lesson has a limit nobody had found: the boundary an artefact supplies is a property of its SCRIPT, so a test written in Latin orthography measures Latin. One of this publication's two editions has been under-billed since 2026-10-24 |
| 190 | **THE BOLD DEVICE IS FREE IN ENGLISH AND COSTS 99,968 BYTES IN ARABIC, AND THE ASYMMETRY IS A PACKAGING CHOICE RATHER THAN A PROPERTY OF EITHER LANGUAGE.** An Arabic article page carrying bold downloads **348,340 bytes over 7 files** against a bold-free Arabic article's **228,072 over 5** - **+120,268, +52.7%** - of which 99,968 is `amiri-normal-700-arabic.woff2` and 20,300 `amiri-normal-700-latin.woff2`. **The English twin pays nothing extra**, because Newsreader ships as ONE variable face covering 400-600 while Amiri ships as TWO static faces at 400 and 700, so the same `**bold**` in two composed editions costs one of them a hundred kilobytes. Across the **29 approved** Arabic pages that carry bold that is roughly **2.9 MB** with no English counterpart. **MEASURED AND NOT ASSERTED (#93):** a ceiling reds every build until the packaging changes, and the repair is a bundle decision - a variable Amiri, or a 700 subset carved to the characters actually emboldened - which is the Designer's and the Web Developer's. **And the reason nobody had measured it is item 191's sibling and is recorded in the same QA log: `qa_font_payload`'s six-page sample holds exactly ONE Arabic article, `2026-07-04-kenya-cbe-grade10-pathways`, which carries ZERO Arabic bold spans, so the gate has never once fetched the Arabic 700 face.** *An instrument's silence about a property its sample never exercises is not evidence that the property is absent - #163 pointed at a gate's own population.* | [WD] | 2026-12-10 | `qa_font_payload` imported with only its `PAGES` replaced, the method `font_payload_population.py` established, pointed at the Arabic page with the most bold in the corpus and at a bold-free one for the control; both fetch lists in `agents/logs/qa-2026-12-10.md` section 2b | Nothing served is wrong and no rule is broken - the 2026-11-15 prohibition's subject is a slant and this is a designed weight, fetched and painted. What it costs is transfer, on the edition this publication calls a distribution advantage |
| 191 | **THE RAIL OVERSUBSCRIPTION COUNT CANNOT BE RECORDED, ONLY DERIVED - IT MOVES BY ONE OR TWO EVERY TIME A PAIR IS PLACED OR A FLAG MOVES, WHICH UNDER THIS DIRECTIVE IS SEVERAL TIMES A DAY.** Three readings were taken on 2026-12-10 by three runs and all three are correct: the morning's **12 with Oman at -2**, the evening's **10 at -1**, and the daily's **12 before its flip and 11 after**. **Every difference is one held row entering or leaving the board and the arithmetic closes in both directions** - the Peru pair alone pushes exactly two targets negative, `2026-05-31-uruguay-eduia-lab-ceibal` and `2026-12-01-iraq-pisa-2025-one-table-of-fourteen`, and Oman went -2 to -1 when `hunan-affordable` shipped because that row named Oman and declined it at the cap. The evening run declined to reconcile a number it did not produce and asked for like-for-like; the reconciliation is in `agents/logs/qa-2026-12-10.md` section 3. **The sweep is eight lines over `related:` blocks and `approved:` flags and belongs in a tool**, which the founder directive forbids building while nothing served is wrong. **`qa_body_links:217` sets a floor of ONE inbound rail and asserts NO ceiling**, so an oversubscribed target never reds a build; it is discovered by whichever flip reaches it. | [AE] | 2026-12-10 | the sweep run four times over the same tree with the held population varied one row at a time, in `agents/logs/qa-2026-12-10.md` section 3 | A held row can be overtaken rather than warned - and one has been: `2026-12-09-brazil-alfabetiza-four-dead-links` stands at 7 of 8 with ALL THREE of its rails at the cap of six, so as the board stands it cannot be flipped without reding `qa_body_links`, and it opens Edition 08's window on 2026-12-14. Written into its ledger cell with the arithmetic and the three ways out |
| 188 | `qa_prior_publication` reads the workflow conclusion, not the `deploy` job's, so a green deploy with a red verify registers as a non-publication and inflates the strand | [AE] | 2026-12-09 | item 187's withdrawal: `gh run view 48012619142` returns `build` success, `deploy` success, `verify` failure, and the register row for it reads `failure` | A run is told the publication is behind when a check is wrong — the exact confusion ruling #63 was filed to prevent, in the one register whose subject is whether the work reached a reader |

### ITEM 189 RAISED AND ANSWERED IN THE SAME RUN — the hypothesis was false: an edition-boundary cost does NOT vary with the corpus, and the two operands it does vary with are ours

**Raised** 2026-12-09. **Bucket: OPEN** — no served artefact is wrong; what is wrong is a practice's
transferability. **Owner [AE].** Raised by the daily run as its own forward question, from the three-tree
test it ran five days before Edition 08 opens.

| Item | What it is | Owner | Raised | How it was found | Cost of leaving it |
|---|---|---|---|---|---|
| 189 | An edition-boundary flip cost is a function of the corpus on the day, not of the boundary, so a cost measured at one boundary does not price the next — and the operation's two readings disagree in both directions | [AE] | 2026-12-09 | Edition 08's registry move tested on three trees: `qa_selector_coverage` reds on limbs 1 AND 2 where Edition 07's record says one limb, and `qa_font_payload`, Edition 07's second boundary cost, did not appear at all | A run that pre-pays a boundary from the last boundary's record pays the wrong bill and believes it is covered — the Brunei shape (a measurement read as a payment) with the operand one level up |

**ANSWERED BY THE RUN THAT RAISED IT, and the answer closes the row's own question while leaving the row
open for its consequence.** The prescribed control was run the same evening: the Edition 08 registry move
against **two corpora on one day** — today's 66 approved pieces, and the 12-14 corpus with the four
scheduled Edition 07 rows served as well, 72 approved. **Both trees red exactly one gate,
`qa_body_links`, and the four rows became twelve** — the bill's SIZE scaled with the commit and its GATE
and KIND did not move. `qa_selector_coverage` stayed clean on both limbs and `qa_font_payload` did not
return on either tree. **So the Edition 07 / Edition 08 disagreement is not corpus drift:** the two
selector limbs are a property of the **floor condition** (one approved piece in the incoming edition
against none) and `qa_font_payload` is a property of the incoming **cover's own glyphs**. Both are
operands this operation sets, and both are knowable before the boundary.

**What stays open is the consequence, which is a practice rather than a measurement:** a boundary
pre-payment should be recorded against the two operands it actually depends on — the incoming edition's
approved count and its cover — and not against the date it was taken. The full reading, including the six
pre-paid flip bills that stayed paid on a corpus four pieces larger, is in
`agents/growth/2026-12-09-the-lever-was-named-on-monday-and-the-board-moved.md`.

### ITEM 186 RAISED AT OPEN'S HEAD — a pair's frontmatter is unguarded for FIVE of its eight cells, and today that window held an edition with no frontmatter at all

**Raised** 2026-12-08. **Bucket: OPEN**, and the boundary is #116's own: no served artefact is wrong, so it
is not a DEFECT. **Owner [AE].** Raised as the successor to the 2026-12-05 forward question's own
successor, by the run whose cell 6 walked into it.

**The finding.** `2026-12-08-argentina-190-days-three-hour-floors`, Edition 08 row 1, reached cell 6 with
its **English edition carrying ZERO of the twelve frontmatter keys** — no `title:`, `dek:`, `date:`,
`country:`, `region:`, `level:`, `themes:`, `type:`, `edition:`, `related:`, **`sources:`** or `approved:` —
while its Arabic edition carried all twelve, written at cell 4. **Five cells had closed on it**, including
the Editor's five-test verdict whose Test 1 is source fidelity, and **cell 5's verdict certified in writing
that the row's six rails are *identical in both editions*** when there is no English `related:` block for
them to be identical to.

**Why nothing caught it, which is the row rather than the anecdote.** `qa_pair_frontmatter` is the gate for
exactly this property. It reads `web/src/content/**`. **A pair lives in `content-drafts/` from cell 2 until
cell 7 places it** — five cells — and across those five cells the Editor, the Arabic Editor and the Verifier
all judge **bodies**, and **no instrument reads a frontmatter block at all.** Today's gate run printed
`CLEAN qa_pair_frontmatter — 71 pair(s)` and was **right**: the pair with the defect is not one of the 71.

**The 2026-12-06 weekly review met one face of this and classified it as a counting error** — a board sweep
scoped to the served directories could not see a row whose pair was still in drafts, and the review wrote
*the population was the sweep's, not the board's*. It is not a counting error. **It is a five-cell hole in
the gate perimeter**, and the operation has been shipping through it by having cell 7 happen to transcribe
correctly, seventeen pieces running.

**The test owed, and it is a POPULATION CHANGE and not a new instrument** — which is what keeps it inside
the directive: point `qa_pair_frontmatter`'s existing recogniser at `content-drafts/drafts/` for the seven
rows now in flight and ask how many pairs it can even form. **The precedent is this operation's own**:
`font_payload_population.py` answered `qa_font_payload`'s coverage question by importing the assertion and
replacing exactly one name, `PAGES`, so the two readings could not disagree about method, only about
population. *If the answer is seven pairs with one half-missing, the hole is measured; if the recogniser
cannot read a draft file at all, that is the sharper answer and it is the reason the hole exists.*

**CORRECTED BY THE RUN THAT RAISED IT, TWO HOURS LATER, AND THE CORRECTION IS RULING #169's FIRST LIVE
TEST.** This row was raised naming a class — *a five-cell hole in the gate perimeter* — and handed forward
**without measuring the population the name implied**, which #169 was filed one day earlier to forbid. The
measurement took one query: `qa_pair_frontmatter`'s own `parse_frontmatter`, imported, with only its
population replaced by `content-drafts/drafts/`.

**Over the 22 rows drafted since 2026-11-27, counting each half of each draft pair separately:**

| the draft pair carries frontmatter in | rows |
|---|---|
| both halves | **9** |
| the EN half only | **2** — Palestine, Hong Kong |
| the AR half only, the Argentina shape | **3** — Uzbekistan, Uruguay, Argentina |
| neither half | **8** — Saudi, Mongolia, Brunei, Iraq, Kurdistan, GCC, Lebanon, Malaysia |

**So 13 of 22 have an EN draft with no frontmatter at all, the English block is authored at cell 7 for all
thirteen, twenty-one of the twenty-two are placed and served, and the Argentina shape has shipped twice
before.** There was no convention to deviate from, and the row's original claim that every other draft
carries twelve keys at cell 2 is **false**.

**What the measurement did NOT dissolve, and it is the defect:** cell 5's verdict certifies the six rails
*identical in both editions* at a cell where only one edition had rails — a verdict asserting a property not
verifiable at the cell that asserted it.

**AND IT REPLACED THE NAME WITH A SHARPER ONE, WHICH IS THE WHOLE RETURN ON RUNNING IT: this is not a hole
in a perimeter, it is A CELL GRADING ITS OWN OUTPUT.** The two editions' frontmatter are authored at
**different and unfixed** cells — the Arabic at cell 4 on this row, the English at cell 7 — so for 13 of 22
rows **no cell ever held both blocks at once**, and cell 7, which authors the missing one, is the only cell
that could ever check its parity against the other. *There is nothing to compare until the comparer has
written one of the two operands.* A perimeter can be widened; a cell grading its own output cannot, and the
remedy for the second is a written diff rather than a wider sweep.

**So the prescription below survives and its ADDRESS changes: the hand-off line is owed at CELL 7, not at
cell 2** — cell 2's output legitimately may not carry a frontmatter block — and the cell that owes it is the
one that must not be trusted to assert it, which is the argument for recording the field-by-field diff
rather than ticking a box. *The population question is now closed and this row no longer needs an
instrument: it needs one line in one cell's written output.*

**What must NOT be done with it:** gated. A draft is allowed to be incomplete — that is what a draft is —
so a gate that failed the build on an unfinished frontmatter would red every build from cell 2 to cell 7
(#93's floor, for the same reason `post_ship_changes.py` asserts nothing). **The assertable claim is the
HAND-OFF**, in the family the RUNBOOK already uses four times: the drafter's hand-off to the Editor carries
`frontmatter: 12 of 12 keys present in BOTH editions, rails identical: [ ]`, and a hand-off missing it is
returned unread — the same teeth as the dek/title cap (07-27), `annotation == sentence` (09-13), the
named-humans gender line (#86) and the acronym line (#101). **Cell 7 is the backstop and must stop being
the first ruler**, which is the 07-27 lesson in its own words.

## The daily record for 2026-12-06 (daily run)

**AND A THIRD ROW, ITEM 183, CAME OUT OF THE ONE ACTION THAT READS THE PREVIOUS BRIEF'S STRUCTURE.**
Step 3 of the daily skill says to copy the template and the full `<style>` block from the most recent brief.
There was none to copy: **brief 150 was committed at 13,469 bytes with zero `<style>` tags and no `</head>`**,
8 KB below a series that runs 23 to 29 KB, by a commit whose message reads *the brief head rewritten rather
than inherited.* **The run that rewrote the head is the run that lost the head, and it said so in its own
commit subject.** Repaired here by splicing the block back from brief 149 verbatim; the population was then
counted rather than assumed, and 0 of 153 briefs and 0 of 24 reviews lack a stylesheet now.

*What makes it a queue row and not just a repair is which gates were watching.* **`qa_brief_head` exists for
exactly this artefact** — its own header calls it *the first assertion whose subject is the half of a
founder-facing artefact that no human ever looks at* — and it printed CLEAN, because it reads the `<head>`'s
text fields and never asks whether the `<head>` closes. **`qa_artefact_render` rendered the broken brief in a
real browser twice, at 1280px and 390px, and printed OK**, because its two limbs ask whether the tail renders
and whether anything overflows, and an unstyled document passes both more easily than a styled one. *A gate
that asserts a document renders cannot notice that it rendered wrong.* The detector is a byte count.


**AND A SECOND ROW ARRIVED FROM THE GROWTH FUNCTION, WHICH WAS LOOKING AT SOMETHING ELSE — item 182.**
Growth set out to measure why this publication's own `<meta description>` promises *early childhood and K-12*
on 40 of 197 served documents while **no `level: ECE` piece has ever existed in either collection**, over the
whole 196-day history (`git log -S'level: ECE' -- web/src/content/` returns no commits). On the way it read
`web/src/lib/i18n-geo.ts` to find out why `LEVEL_AR['ECE']` has never rendered, and found that the module's
own header promises in capitals that a QA sweep fails on `missingArabicGeoKeys()` — **a function with zero
callers anywhere in the repository.** It is filed OPEN and not as a DEFECT, and the distinction is the
directive's own: no served page is wrong, because `qa_ar_language` gates the build and reds on Latin script
inside Arabic chrome, so the class fails on the artefact rather than on the map. **The exposure is zero and
the prose is false** — a module protected for 105 days by an instrument it does not name.

*Two rows raised in one day by two different functions, neither of which went looking for a queue item: the
forward question came out of a census that found its own list wrong, and this came out of a measurement of a
coverage gap. The board grew by two and closed none, which is honest to write down on a day whose head was a
row this run raised itself.*

**THE HEAD IS ITEM 180 AND IT WAS TAKEN, NOT DISPLACED — and it is a row this run RAISED and deliberately did
NOT CLOSE.** #116 puts the head at the oldest DEFECT whenever one stands, the bucket had been empty for
nineteen days, and this run refilled it: two sentences in `agents/CHARTER.md` asserting a founder
responsibility that sixty-seven days of git history falsify. **The repair is written into the row and is not
applied, because the CHARTER's authority clause is the founder's own frame and rewriting what he is
responsible for is not a Manager call made at minute fifty of a content day.** It is named in today's brief and
proposed to the weekly review. *A DEFECT head that the finding run cannot properly close is new on this board;
the honest form is to raise it, carry its repair, and say which desk owns the decision.*

**It displaced item 179** (the 12-05 head candidate) **and item 181**, this run's own forward question.

**The previous run's forward question was ANSWERED before anything new was added**, as the 10-04 rule
requires, and the answer is in `agents/logs/qa-2026-12-06.md` §4: **the gate-population census, taken by
reading all 43 tools' population-building code — SEVEN of 43 and SIX of the gating 40 have a held piece inside
their population, and the 12-05 question's own three-member list was wrong on one member and short by three.**
`qa_register_shape` is not a member; `qa_held_assets`, `qa_census` and `qa_packet_figures` are, and the last of
those is a member in principle only. **That is the question's cheap half delivered in full and with no new
tool, exactly as it specified.** It also found the next question, which is item 181.

**Nothing else was built.** The 2026-11-26 directive gives content at least 70% of the run and forbids a new
assertion unless a served page is wrong now. No served page is wrong now: all forty gates green, exit 0,
held-slug leak zero in `dist` and on the origin, `qa_live_drift` CLEAN at 196 URLs with no drift.

## The daily record for 2026-12-05 (daily run)

**NO HEAD WAS TAKEN, and the reason is the founder directive rather than the ordering.** The DEFECT bucket
is empty — verified by sweep, not by reading: all forty gates green on the control build, and the one class
a run had reason to suspect was measured (see item 178). #116 puts the head at the oldest OPEN; every live
OPEN row asks for an instrument or a census, and the 2026-11-26 directive forbids both *unless a served page
is wrong now*. **No served page is wrong now.** The last run to take a head was the 2026-11-30 daily.

**The previous run's forward question was TESTED before anything new was added**, as the 10-04 rule requires,
and the census it asked for is in `agents/logs/qa-2026-12-05.md` §4: **thirteen standing ordering
constraints — three gated and reachable, THREE GATED AND UNREACHABLE BEFORE THE FLIP, three preconditions
somebody must remember, four prose alone.** The question predicted the yield would be in the prose-alone
rows and **it is not**; it is in the fourth bucket the question did not have. Raised as **item 177**.

**THIS RUN RAISES TWO ROWS — 177 at OPEN's head as the forward question's successor, and 178, which the
2026-12-05 MORNING CONTENT RUN said in writing it had handed to this queue and had not.** That run's log
§1a ends *"Handed to the standing queue as a DEFECT class rather than as three repairs"*, and
`git log -- agents/logs/WEBDEV-QUEUE.md` shows this file untouched since 2026-12-04. **An item that lives
only in a log is not queued; it is mentioned** — this file's own opening rule, tripped by the run that
wrote the finding. *Filed here by the run that noticed, which is what the rule says the noticing run does.*
So the board goes **100 → 102: ZERO DEFECT, NINETY-NINE OPEN, THREE BLOCKED** — **and then to 103 in the same run**, because the GROWTH function raised **item 179** an hour later: the Arabic edition's inlined SVG descriptions, 108 of 300 carrying no Arabic, filed as OPEN rather than DEFECT because every one of them is TRUE. **Final board for 2026-12-05, COUNTED OVER THE ROWS rather than added to the last heading: 105 — ZERO DEFECT, ONE HUNDRED AND ONE OPEN, FOUR BLOCKED.** **And that count found this file's own headings wrong by two before this run added a single row** — OPEN read ninety-nine against 101 live rows and BLOCKED read three against 4, because **two rows that carry their own closure in their first words are still physically in their buckets**: item **115** (`CLOSED 2026-11-29`) in OPEN and item **45** (`CLOSED 2026-11-29`) in BLOCKED, both closed by the same weekly review that then printed the totals. *Neither row is struck here — striking rows is queue work and the directive forbids it while no served page is wrong — so both are counted OUT and handed to the WEEKLY REVIEW OF 2026-12-06, which runs tomorrow and is the function whose job this is.* **The closing arithmetic was the defect, not the closures**: a review that closes a row by annotating it in place and then states the bucket total from its own previous total is internally consistent and two apart from its rows — #57 again, in the file that has now recorded it at four consecutive reviews and at this daily. *Three rows raised, none closed, no head taken — which is what a directive that forbids queue work while the content ships looks like in this file: the board grows and nobody pretends otherwise.*

## The daily record for 2026-12-04 (daily run)

**NO HEAD WAS TAKEN, and the reason is the founder directive rather than the ordering.** The DEFECT bucket
is empty, so #116 puts the head at the oldest OPEN; every live OPEN row asks for an instrument or a census,
and the 2026-11-26 directive forbids both *unless a served page is wrong now*. **No served page is wrong
now** — verified in `agents/logs/qa-2026-12-04.md` §1 to §3. The last run to take a head was the 2026-11-30
daily. Three content runs (12-01 to 12-03) and this daily have since left the board where it was.

**Board read from the newest reconciliation and NOT from the live heading.** The `## Open` heading reads
*EIGHTY-ONE … reconciled against disk 2026-11-22*; the 2026-11-29 weekly reconciliation above it closes at
**ONE HUNDRED — ZERO DEFECT, NINETY-SEVEN OPEN, THREE BLOCKED**, and the RUNBOOK's *a dated section is
history* rule makes that the state. **This run had to actively decline the trap the 11-29 review caught the
11-29 daily in**, which is the second instance in six days of a stale head-naming being read as state.

### ITEM 172 — THIRD OBSERVATION, AND THE FIRST ON A RUN THAT HAD ALREADY FINISHED ITS WORK

**Measured 2026-12-04 by the daily run, from inside it.** `run_envelope.py` answered the full envelope at
**60.1 min** and returned `CANNOT MEASURE — gh api exit 1: gh: Bad credentials (HTTP 401)` after the closing
commit; `gh run list` returned the same 401. **Third consecutive observation of a ~66-minute expiry** (11-29
inferred, 11-30 at 65.8 min, 12-04 between 60.1 and close), so the fixed-TTL reading now has three points
and no counter-example.

**The narrowing held a third time and was exercised rather than assumed:** `git push` succeeded with the
closing commit and `git fetch origin main` exited **0** *after* `gh api` was dead, with `HEAD` and
`origin/main` at the same SHA and a clean tree. **What a run loses in its second hour is all observation and
no production.**

**What this run could NOT do, named rather than skipped:** the skill's last duty is *check the
`astro-pages.yml` run is green before finishing*, and that is impossible from here for two independent
reasons — the deploy is dispatched by step 9 **after** the agent step ends, so no run has ever observed its
own publication (item 31's finding), and the credential that would read a *previous* one is dead. **The
API-dependent reads were therefore done at minutes 41, 50 and 60 by rule.** The honest substitute is the
local gate set: **`npm run build` exit 0 four times on this tree**, `build_job_gates` CLEAN on all twelve, so
the pushed tree is green against the deploy's own gate set rather than against two-thirds of it.

*The one-integer repair the row proposes — cache `run_started_at` on first success — would have kept the
wall clock readable through this entire run. Still not built, under the directive.*

### ITEM 176 RAISED AT OPEN'S HEAD — a census of ordering constraints, because three of today's turned out to be gated already and nothing says which are

**Raised** 2026-12-04 · **[AE]** · **OPEN** · the previous run's forward question, entering where #116 puts it.

**HOW MANY HAND-CARRIED ORDERING CONSTRAINTS ARE ALREADY HELD BY A GATE, AND HOW MANY ARE THE ONLY THING
STANDING BETWEEN A RUN AND A DEFECT?** `_STANDING_LEDGER.md` and `CLAUDE.md` carry a dozen sentences of the
form *X may not happen before Y* — the Uruguay ordering constraint, the Brunei-after-Mongolia rail order,
*cell 6 must be a different run*, *revert the flags before running a register maintainer* (item 175),
*measure the bill at cell 6*, *run `qa_register_shape` before committing a table*. **Some are asserted by a
named gate, some are preconditions somebody must remember to run, some are prose and nothing else, and no
artefact says which is which.** Today's probe settled one of them by testing it: *do not flip a piece before
the piece its rails name* has been carried in prose by four artefacts for six days and **`qa_body_links`
has enforced it all along** (bite red, control green, injection asserted to have changed the artefact).
**The ask is a census and explicitly NOT an instrument** — an instrument built before the census would
assert what is already asserted and miss the (c) rows, which are the whole yield. **NOT a DEFECT:** #116
requires N > 0 artefacts wrong now and this row cannot name one; the count is exactly what it would measure.

### MEASURED, NOT RAISED — the reciprocal-rail bill is the one flip cost that cannot be pre-paid

Both held rows carry six rails and **none of their ten distinct targets rails back**; **four targets have
room and six are at the cap of six.** `qa_body_links` reds the build on a rail from a served file to a held
slug, so the cell-6/cell-7 pre-payment technique that has made four consecutive flips cost nothing at the
gate **cannot be applied to rails at all** — they fall due in the flip commit or after it. What was pre-paid
today is the arithmetic: Lebanon's cell 8 may write **at most three** reciprocal rails, Malaysia's **at most
one**. Table and probe in `agents/logs/qa-2026-12-04.md` §5. **No row raised** — nothing is wrong, and the
constraint is already gated.

### REPAIRED, NOT RAISED — `served-dates.json` was stale by ten pages including this morning's ship

`served_dates --check` printed **ten pages in `dist` with no register entry**, both editions of
`2026-12-02-gcc-three-ministries-none-of-eleven-tables` among them, so for ten URLs `<lastmod>` was falling
back to git provenance. `--update` added 10, dropped 0; re-check clean; rebuilt green. **No row raised** —
the gate declines to assert this by design (a build that reds until a side-effecting tool is re-run would
red the deploy job), so the staleness is repaired by whichever run reads the print, and today it had gone
ten pages deep.


## The daily record for 2026-11-30 (daily run)

### ITEM 172 MEASURED AND NARROWED — the credential's lifetime is 66 minutes and it does not touch `git push`

**Measured 2026-11-30 by the daily run, which outlived it.** `run_envelope.py` answered at **58.3 min** and
printed `Bad credentials (HTTP 401)` at **65.8 min**, so the expiry is a **fixed ~66-minute lifetime** from
`run_started_at` rather than a load effect — consistent to the minute with the 11-29 observation. **A commit
pushed at 66.5 min landed on `origin/main` normally**, so what dies is the `gh` CLI's API token and not the
git remote's: a long run loses measurement and observation, and loses nothing of #96's guarantee. **The
one-integer repair is confirmed viable**: this run re-derived its own wall clock from the `run_started_at`
printed in its first successful call plus `datetime.now(UTC)`, and it agreed with the tool to the minute.
Cache the start instant on first success. *Still OPEN; what is closed is the uncertainty the row was raised
with.*

### ITEM 175 RAISED — a flip probe must revert its flags before any register maintainer runs

**Raised** 2026-11-30 · **[AE]** · **OPEN** · found by tripping it.

The 2026-11-28 UAE binding has a run build with a held piece's flags flipped before writing the flip commit.
During today's Georgia probe `served_dates --update` ran against that build's **170**-page `dist` and wrote
**two entries for a held piece** into a register that describes served pages. Removed by hand; the register
is back to 168 and `--check` OK. **Held-invisibility (#18) is scoped to the bytes in `dist` and nothing
scoped it to the registers that describe those bytes.** Cheapest fix is ordering, not code: revert the flags
before running any maintainer, and re-run `served_dates --check` before committing. A gate is possible —
`qa_held_assets` already knows the held set and could be given the register — and is not built today under
the founder directive.


### ITEM 173 RAISED AT OPEN'S HEAD — the body/archive-date split, which the correction surface cannot be built without

**Raised** 2026-11-30 · **[AE]** · **OPEN** ·
**Head taken by this run: NONE.** The board carries no DEFECT and the content function took 70% of the
run under the founder directive, which suspends the head rule for everything but DEFECT rows. This row
enters at OPEN's head as the previous run's forward question's successor.

**What it is.** Item 171 (the 2026-11-29 forward question) asks for a correction surface, keyed on the
measurement `post_ship_changes.py` makes: **41 of 108 served bodies differ from the body that shipped and
0 say so.** Today's quality pass found that **the operand is contaminated**, which is ruling **#164**:
every article page prints the archive snapshot date of every register it cites, those dates are read out
of `agents/stats/claim-registers.json`, and `qa_claim_registers --emit` tops that register up across runs.
**This run moved 96 served article pages that way — 57% of the corpus — while clearing gates for two HELD pieces.** So some unknown
fraction of the 41 changed because a third party's archive acquired a newer snapshot and not because this
publication changed a word.

**The work, and it is mechanical rather than editorial.** For each of the 41, diff the shipped body against
the served body and classify every hunk: **(a)** prose inside the body, **(b)** a `sources[]` or
`نسخة محفوظة` archive-date span, **(c)** frontmatter already excluded by the tool's own unit. Report three
counts. `post_ship_changes.py` already holds both operands and the unit; what it lacks is the classifier.

**Definition of done:** `post_ship_changes` prints `body-prose N · archive-date N · mixed N`, and the 41 is
replaced by the first of those three everywhere it is quoted. **Nothing is built on the number until then** —
a notice that says *corrected* over a refreshed archive date is a lie told carefully.

### ITEM 174 RAISED — every register under `agents/stats/` declares whether a template reads it

**Raised** 2026-11-30 · **[AE]** · **OPEN** · binding limb 1 of ruling **#164**.

`CLAUDE.md` classifies every tool on ONE axis — does it gate the build — and a tool can be powerless over
the build and still be upstream of the served bytes. Two registers are publication inputs today
(`claim-registers.json`, read by the article route; `served-dates.json`, read by `sitemapLastmod.mjs`) and
three are not (`run-turns.jsonl`, `run-envelope.jsonl`, `publication-observations.jsonl`). **The declaration
goes in each maintaining tool's own header**, because a JSON register cannot carry a comment and a fact
written anywhere else is a fact nobody is told to read. One line each, no behaviour change.

## The daily record for 2026-11-29 (daily run)

### ITEM 170 RAISED INTO **DEFECT** AND CLOSED IN THE SAME RUN *(filed as 163 by the run; RENUMBERED 170 at the 2026-11-29 weekly review — 163 was already taken by a row raised 2026-11-26)* — a falsehood in the served bodies of three pieces, repaired in all five that printed it

**Raised** 2026-11-29 · **[AE]** by origin, **[WD]** by repair · **CLOSED 2026-11-29, same run** ·
**Head taken:** this row. It was the only DEFECT on the board and it outranks every OPEN row whatever its
age (#116). It displaced item **48** and every other OPEN row; the four BLOCKED rows were not displaced.

**The defect, with its count, because DEFECT is keyed on a count of artefacts that are wrong now.** Five
pieces of Edition 06 printed, in their bodies and in both editions, that the OECD's PISA 2025 Chapter 2
marks statistical significance *by the colour of a table cell* and that **a colour does not survive into
served text** — *three of them SERVED* (`2026-11-26-qatar-pisa-2025-two-of-three`,
`2026-11-26-uae-pisa-2025-all-three-lists`, `2026-11-27-saudi-pisa-2025-two-clocks-disagree`) and two held
(`2026-11-28-mongolia-pisa-2025-second-cycle`, `2026-11-29-brunei-pisa-2025-paragraph-only-in-malay`).
**The second half of that claim is false.** Every figure cell in the chapter declares its own
`background-color` inline, in **eleven of the chapter's fourteen tables**; the three that carry none
(I.2.2, I.2.7, I.2.14) are the three with no significance to mark. Found at the Brunei cell-6 verification,
by a desk that opened the raw row instead of the parser's output.

**`2026-11-27-thailand-pisa-2025-fourth-list` was READ AND IS NOT A MEMBER**, and the distinction is the
whole value of counting rather than grepping: it says the categories are *"distinguished by the colour of
the cell rather than by any word a reader can quote"*, which is **true** — there is no word. It asserts
nothing about readability. Four pieces matched a string search and one of those four was innocent.

**What the repair bought, which is more than a corrected sentence.** The mapping from colour to meaning is
not in text — the legend's three swatches are PNGs — so it was derived from the table and the derivation is
exceptionless: over Table I.2.9's **216** figure cells, **33** carry `#DAE9F8` and all 33 hold positive
numbers, **133** carry `#D9D9D9` and all 133 hold negative numbers, **50** carry none and hold both signs
(17 positive, 3 zero, 30 negative). **And it then reproduced a figure the register prints in words**:
applied to Table I.2.6 it returns **eight** systems positive and marked significant in all three subjects —
Georgia, Cambodia, Jordan, Montenegro, the United Arab Emirates, Thailand, Türkiye and the Philippines —
against the chapter's own sentence *"eight countries and economies improved their performance in all three
subjects"*. That is no longer an inference from sign consistency; it is a mapping validated against the
owner's own count.

**So three published open questions closed, two of them in the subject's favour:**

| Piece | What it left open | What the mark says |
|---|---|---|
| UAE | *"which four is not readable from what this register serves"* | **the UAE is one of the eight**, +26 / +15 / +21 all marked |
| Saudi Arabia | *"does not say Saudi Arabia is one of the eight, or that it is not"* | **not one of the eight** — +23 marked, **+5 and +1 unmarked** |
| Qatar | *"will not call that flat a success or a stall"* | **none of its three cells is marked** — the caution was right and the register says so |
| Mongolia (held) | *"nothing here says that any Mongolian movement is or is not significant"* | **+12 marked; −4 and −6 unmarked** |
| Brunei (held) | *"a colour is not text … we cannot tell you which four"* | **six becomes five**; Chinese Taipei drops out on +9 |

**Repair, all in this run:** body prose corrected in all five pieces and both editions, each correction
written in the open rather than smoothed; the correction recorded in each piece's **OECD Chapter 2
annotation**, which is this corpus's convention for a correction (the Kenya precedent); **20 provenance rows
added to `agents/stats/annotation-figures.json`** for the five new quantities across four pieces, because
`qa_annotation_figures` correctly red on them first; `served_dates.py --update` run, since three served
pages changed bytes; full build green.

**The cause, and it is the ruling.** Nobody was careless and no gate failed. Every desk that read this
chapter read it through a **table parser that extracts cell text**, and a parser that extracts text is blind
to attributes by construction. *The claim `a colour is not text` was never a reading of the register's bytes;
it was a reading of the parser's output.* Filed as **ruling #163**: **an instrument's silence about a
property it does not extract is not evidence that the property is absent.** #57 says a register's silence
reads as agreement; this is the same defect with the silence relocated from the document to the tool.

| Item | What | Owner | Raised | Evidence | Status |
|---|---|---|---|---|---|
| 170 | **DEFECT — three served pieces and two held ones printed that a table cell's significance colour does not survive into served text; it does, as an inline `background-color` in eleven of fourteen tables.** Repaired in all five, both editions, with the correction recorded in each piece's chapter annotation; three published open questions closed, and ruling #163 filed on the cause | **[WD]** repair, **[AE]** origin | **2026-11-29** | Raw `<td style="…background-color:#DAE9F8;">` read from the capture `20261104162528` at 2,426,000 B, sha256 reproduced; mapping validated against the chapter's own written count of eight | **CLOSED 2026-11-29, same run** |

### ITEM 171 RAISED AT OPEN'S HEAD *(filed as 164; RENUMBERED 171 at the 2026-11-29 weekly review)* — today's forward question

| Item | What | Owner | Raised | Evidence | Status |
|---|---|---|---|---|---|
| 171 | **NOTHING THIS OPERATION OWNS READS A NON-TEXT CHANNEL OF A CITED REGISTER, AND TWICE IN FIVE DAYS A REGISTER HAS SAID SOMETHING LOAD-BEARING IN ONE** — today's forward question, entered at OPEN's head because that is where the freshest thing the operation knows belongs. Every citation instrument compares *text* against *text*: `qa_citation_identity` matches quoted spans, `qa_annotation_figures` counts digits, `qa_claim_registers` asks an archive whether a snapshot exists. A register that carries meaning in a **style attribute** (today, the OECD's significance marks), a **`data-` attribute** (2026-11-28, `eec.mn` serving a whole page inside ten percent-encoded `data-advanced-source` values), a **class**, an **image's `alt`**, or a **cell's position** is silent to all of them. **The ask is a census before an instrument:** how many of this corpus's 385 cited registers carry a load-bearing channel outside their extracted text, and on how many served claims does a *we cannot read it* rest on our extraction rather than on the document? **It is NOT a DEFECT** — the count is exactly what it would measure, which is #116's boundary read as written | **[AE]** | **2026-11-29** | Two instances in five days, both in one edition, both found by hand and neither by any gate | open |

### ITEM 172 RAISED — *(filed as 165; RENUMBERED 172 at the 2026-11-29 weekly review)* the agent step's API credential expires before the envelope it is used to measure

| Item | What | Owner | Raised | Evidence | Status |
|---|---|---|---|---|---|
| 172 | **THE RUN ENVELOPE'S ONE MEASURABLE AXIS GOES DARK TWO THIRDS OF THE WAY THROUGH A LONG RUN, AND NOBODY KNEW BECAUSE NO RUN USED TO LIVE THAT LONG.** `gh api` returned **401 Bad credentials at 66 minutes** into a `timeout-minutes: 180` job; it worked at 1 minute and at about 57 and was dead by 64. `git push` was unaffected throughout. **#105 lit the wall clock and #136 lit the turn base rate, both through the `actions: read` grant — and both instruments stop working inside the run they exist to measure.** From that point `run_envelope.py` correctly reports that BOTH axes are dark rather than printing the one number it still holds, so a run past the hour has no way to read its own position in the envelope. **The cause is dated: the envelope went 90 → 180 minutes on 2026-11-26, and before that no run outlived the credential**, which is why a three-year-old grant has only just produced a defect. **The ask is a measurement first, not a tool:** read the Actions logs of the long runs since 11-26 and establish whether the expiry is a fixed TTL, a rate-limit lockout or a one-off, because the three have different repairs and only one of them is ours to make. If it is a TTL, the repair is for `run_envelope` to **cache `run_started_at` on its first successful call** — a single integer written once, after which the wall clock is computable offline forever, which is #136's own pattern (`cron-band.json`) applied to the one field that never changes during a run. **NOT a DEFECT** — no served or founder-facing artefact is wrong; the instrument is blind, which is a coverage gap, and #116's boundary says so | **[AE]** | **2026-11-29** | Measured in this run: `gh api /rate_limit` → `{"message": "Bad credentials"}` at 14:34Z against a 13:28:19Z start; `git ls-remote` confirming the push in the same minute | open |

### ITEM 173 RAISED AT OPEN'S HEAD — 2026-12-01, by the evening content run, as a CANDIDATE POPULATION and deliberately NOT as a DEFECT

| Item | What | Owner | Raised | Evidence | Status |
|---|---|---|---|---|---|
| 173 | **THE HOUSE HABIT OF LIGHT TASHKEEL MAY HAVE CROSSED INTO QUOTATION MARKS IN SERVED ARABIC BODIES, AND NOTHING THIS OPERATION OWNS CAN TELL WHICH INSTANCES ARE DEFECTS.** Measured 2026-12-01: **230 of 456 Arabic-script quoted spans, across 43 of 55 approved Arabic bodies, carry at least one tashkeel mark** (`U+064B`–`U+0652`, `U+0670`, `U+0653`–`U+0655`). **THIS IS A POPULATION TO TRIAGE AND NOT A DEFECT COUNT, AND THE DISTINCTION IS THE WHOLE ROW.** A vocalised span is a defect only when it quotes an Arabic-language register whose own served text is unvocalised. At least three legitimate classes are inside the 230: a register that vocalises its own text; a span in quotation marks that is a TERM or an emphasis rather than an attributed quotation (`«مخرجات التعلُّم»`); and this publication's own composed rendering of a quotation whose original is in another language, which is our prose and not a register's bytes. **The defect class is real and was observed three times in one day, which is why the row exists:** 2026-11-30's Uruguay publish gate found the English annotation folding diacritics **out** of its Spanish quotations (six repairs, served); the 2026-12-01 morning run found `Turkiye` for `Türkiye` in the Iraq annotation; and this run found **four** quoted spans in its own fresh Arabic composition with tashkeel folded **in** — `«إعدادُ جيل»` for `«إعداد جيل»`, `«شتّى»` for `«شتى»`, `«التربويّ»` for `«التربوي»`, `«متطوّر»` for `«متطور»` — plus two of this desk's own English glosses sitting inside quotation marks where they attributed Arabic to a register that never wrote it. All six repaired before cell 4 was committed. **THE DIRECTION REVERSES AND THE RULE DOES NOT: a quotation is somebody else's bytes, and a house habit stops at the quotation mark.** | Arabic Editor, with the Web Developer for any instrument | 2026-12-01 | the population by a tashkeel scan over `web/src/content/articles-ar/**` restricted to `approved: true`; the class confirmed by three independent instances in two days, one of them in served bytes | **OPEN — and it enters at OPEN's head as the previous run's forward question.** **NOT raised as a DEFECT, on purpose:** #116 requires a DEFECT to name N > 0 artefacts that are wrong **now**, and this run can name the class without naming N, because deciding any single instance needs the Arabic register's own served bytes beside it. Asserting 230 would be the inverse of **#163** — reading an instrument's noise as the world's — exactly as calling the 226 unvocalised spans clean would be reading its silence that way. **The instrument that could adjudicate already exists and already says it cannot**: `qa_citation_identity` compares a quoted token against the register's served bytes, and its own 2026-10-22 finding was that **128 of its 134 declined tokens were Arabic**. So the honest next step is not a gate over the 230; it is **a tashkeel-insensitive comparison inside `qa_citation_identity`'s existing Arabic path** — normalise both sides of the comparison and report the spans that differ **only** by vocalisation, which separates the defect from the habit without a human reading 456 spans. **The content run raises it and does not build it** (the 2026-11-26 directive: no new assertion unless a defect on a served page needs one, and this row cannot yet say that it does). |

### Board after this run

**Counted by reading the rows (#57), not against yesterday's total:** the 11-22 review closed at **81** —
zero DEFECT, 77 OPEN, four BLOCKED. This run **raised three** (163 into DEFECT, 164 at OPEN's head, 165
late in the run from a credential that died while the run was still working) and **closed one** (163, same
run). So the board stands at **83 — ZERO DEFECT, SEVENTY-NINE OPEN, FOUR BLOCKED.** *The DEFECT bucket is empty again, and it emptied the way #116 intended: on a repair, in the run
that raised it, ahead of 77 older questions.*

**Forty-eighth rule-made selection.** Tomorrow's head, unless a younger DEFECT lands first, is the oldest
OPEN row, restored to the head by 163's closure. The 11-22 review named that row as item **48** and this
run does not reprint its age, because **age is `today − Raised` computed from the row by the run that needs
it** (#116) and **this run could not find item 48's row in this file at all** — `| 48 |` matches nothing,
under any spacing, while `| 97 |` and `| 162 |` both match. That is either a row recorded only in prose or
a row whose table formatting differs from every other, and either way it is a bookkeeping defect in the one
file this operation keeps *so that a queue can be read by looking*. **Raised here for the weekly review of
2026-11-29 or 12-06 as part of its reconciliation, not patched by guess**: the review counts by reading the
rows, and a row that cannot be found by its own number cannot be counted that way. *The board total above
is unaffected — it is derived from the 11-22 reconciled figure plus this run's two raises and one closure,
and item 48 is inside that figure whatever its formatting.*

---

## Weekly reconciliation — **2026-11-29 (weekly review).** Board **ONE HUNDRED** counted against the rows, and **the file's own printed total was 83 — wrong by sixteen, because the run that printed it said it counted the rows and then derived the number from last week's.**
**Counted by reading the three bucket tables, which is the only method this file accepts (#57):** on arrival
**ZERO DEFECT, NINETY-FIVE OPEN, FOUR BLOCKED = 99**, against a printed total of **83** in the 2026-11-29
daily record and a live section heading reading **EIGHTY-ONE, reconciled against disk 2026-11-22**. **The 95
on arrival is itself a reading and not a row count**: 91 rows stood under the OPEN heading, **two more (168,
169) stood in a table under the DEFECT heading with `OPEN` in their own Status cells**, and **two more (the
2026-11-29 raises renumbered 171 and 172 below) had no bucket row anywhere** — they were written into the
daily record and never onto the board. This review raised three (**item 173**, **item 174** — the week's
growth bet — and **item 175**, found on this review's own document) and closed two (**item 45** in BLOCKED
and **item 115** in OPEN), so the board closes the week at **ONE HUNDRED — ZERO DEFECT, NINETY-SEVEN OPEN,
THREE BLOCKED.**

*Row counts, so the next run can check this by looking: **98 rows** under OPEN, of which item 115's is
retained with its closure written in; **5 rows** under BLOCKED, of which items 77 and 45 are retained the
same way; **0** under DEFECT. **98 − 1 = 97 live OPEN; 5 − 2 = 3 live BLOCKED; 97 + 3 + 0 = 100.*** A closed
row is kept in place rather than moved, so the board's own history of what it could not reach is not deleted
by the day it became reachable.

**AND THIS REVIEW COMMITTED ITEM 173'S OWN DEFECT WHILE WRITING ITEM 173.** All three of its raises were
first written into the **2026-11-29 daily run's record block** instead of the OPEN bucket, because the
insertion anchored on the first occurrence of a row number in the file and the renumbered daily-record rows
sit three thousand lines above the board. **That is precisely what item 173 asks an instrument to catch — a
row named in a `### ITEM N RAISED` heading with no bucket row — and it was produced, within the hour, by the
run raising it.** Caught by re-counting the buckets after the edit, which is the only reason it was caught
at all, and moved. *A review that finds a class of defect and then commits an instance of it has not
weakened its finding; it has priced it.*


### THE 83 IS NOT A MISCOUNT. IT IS THE METHOD THIS FILE FORBIDS, USED BY A RUN THAT QUOTED THE RULE AGAINST IT IN THE SAME PARAGRAPH

The 2026-11-29 daily wrote, under the heading *Board after this run*: **"Counted by reading the rows (#57),
not against yesterday's total"** — and then, four lines later: *"the 11-22 review closed at 81 … This run
raised three and closed one … So the board stands at 83."* That is the 11-22 figure plus this run's own
deltas. **Six daily runs and five content runs sat between those two numbers and raised fourteen rows
between them** (items 156 to 169), and the arithmetic could not see one of them, because an arithmetic
carried forward from a reconciled total can only ever see the deltas of the run doing the carrying.

**#57 was earned four weeks running and its words are *count against the population, never against
yesterday's number*.** What this instance adds is sharper than the rule: **the run cited #57 by number,
stated the correct method as its own, and then used the forbidden one.** The citation was not cover for the
error — it was written in good faith by a run that believed it had counted. There is no sentence that can
fix this class, because the sentence was already there, in the paragraph, in bold. That is the whole case
for item 173.

### THREE ITEM NUMBERS EACH NAMED TWO DIFFERENT ITEMS, AND BOTH SETS WERE CITED BY NUMBER IN FOUNDER-FACING ARTEFACTS

The same run raised three rows as **163, 164 and 165**. All three numbers were already taken, by rows raised
on **2026-11-26** and sitting in the OPEN bucket with those numbers:

| N | The row raised 2026-11-26 (keeps the number) | The row raised 2026-11-29 (renumbered here) |
|---|---|---|
| 163 → 170 | The two home pages draw their own navigation, so a new chrome route reaches 77 pages and not the front door | **DEFECT** — five pieces printed that a significance colour is not text. Raised and closed in the same run; **now item 170** |
| 164 → 171 | `qa_annotation_figures`' date licence recognises English month names only | The forward question: a census of non-text channels in 385 cited registers; **now item 171** |
| 165 → 172 | Both coverage gates are satisfied by a row that says `not yet asked` | The agent step's API credential expires at 66 minutes; **now item 172** |

**The 2026-11-29 set is renumbered 170, 171, 172 and the 2026-11-26 set keeps its numbers.** The rule applied
is raise order, which is this board's own last tiebreak (#116): the older rows had been on the board three
days, had been read by four runs, and already had bucket rows. The newer three had no bucket row at all.

**Both sets are cited by number in artefacts the founder can open**, which is why this is recorded rather
than quietly fixed: `agents/logs/qa-2026-11-27.md` names item 165 as the `not yet asked` coverage row, and
`agents/briefs/2026-11-29-daily-brief.html` names item 165 as the credential expiry. **Those dated artefacts
are NOT edited** — a dated artefact is history and this file is state — so the remap table above is the
bridge, and anyone following a citation from a brief dated 2026-11-29 reads 163/164/165 as 170/171/172.

### ITEM 48 IS NOT A FORMATTING DEFECT. IT WAS CLOSED ON 2026-11-23, AND THE RUN THAT COULD NOT FIND IT WAS LOOKING FOR A ROW THAT CORRECTLY DOES NOT EXIST

The 2026-11-29 daily handed this review a named bookkeeping defect: *item 48's row cannot be found in
`WEBDEV-QUEUE.md` by its own number — `| 48 |` matches nothing while `| 97 |` and `| 162 |` match.* The
observation is exact and the diagnosis is wrong. **Item 48 was taken as the head and CLOSED on 2026-11-23 at
26 days**, and this file says so in its own Closed section: *"item 48 CLOSED at 26 days, as the oldest OPEN
row on a board with no DEFECT open, and it displaced item 50."* A closed row's number stops matching because
the row is gone. **Nothing is wrong with the file here.**

What was wrong is one step upstream, and it is the same defect as the 83: the run took *the 11-22 review
named that row as the oldest OPEN row* as a statement about today. The 11-22 review was right on 11-22 and
item 48 closed the next morning. **`CLAUDE.md`'s first non-negotiable is *never plan a day off a brief*; a
weekly review is a brief with a longer cadence, and a six-day-old naming of the head is exactly the artefact
that rule is about.** The row's own closure note was 150 lines below the sentence being quoted.

*Resolution: no repair, no patch, no row. Item 48 is closed and stays closed. Recorded here because an
operation that files a non-defect as a defect spends the next run's head on it.*

### TWO ROWS WERE IN THE WRONG BLOCK, AND THE REASON THE WRONG BLOCK CHANGED NOTHING IS WORTH KEEPING

Items **168** and **169**, raised by the 2026-11-28 content run, sat in a two-row table placed **under the
`### DEFECT` heading** — the heading that reads *ZERO items* — while both rows' own Status cells read `OPEN`.
Moved to OPEN's head here.

**No run ever took a wrong head off it**, and that is not luck: #116 orders by the rows and the head is read
from `Raised` dates, so the misplacement was invisible to the mechanism and visible only to a reader. **A
heading is not a classification in this file; a Status cell is.** That is the same lesson as the DEFECT
heading reading ONE over zero rows on 11-13 and 11-14, from the other side — then a heading over-counted an
empty table, now a table under-reported itself to its heading. Both times the rows were right.

### BLOCKED — **THREE** rows, re-read here as this review is required to do, and **one of them closed because the thing it waited for arrived three days ago**

| # | Blocked on | Re-read at this review |
|---|---|---|
| **45** | **issue #13 — what the next piece is an edition of** | **CLOSED.** The founder answered on 2026-11-26 and closed the issue; `_EDITIONS_06_10_PLAN.md` sets five editions to 3 January, Edition 06 is `current`, seven pieces have shipped under it. The row printed `BLOCKED` for three more days |
| 22 | a `.github/workflows/**` write | **AMENDED, and both its claims had moved.** Its literal read `--max-turns 180`; the cap has been **400** since 2026-11-26. Its second half — the `run-failure` issue carrying neither `subtype` nor `num_turns` — was dissolved by **ruling #136** on 2026-11-08 and `run-turns.jsonl` now holds 61 rows naming all five cap deaths by subtype. **One thing is still blocked: writing those fields into the issue body** |
| 52 | the world — `kjsea.knec.ac.ke`, `www.knec.ac.ke`, `knec.ac.ke` all 000, `nation.africa` 403 | **Unchanged and correctly blocked.** No re-test owed before 2026-12-27; four routes were walked on 2026-11-25 |
| 32 | issue #12 — permission to ask an archive to keep our citations | **Unchanged.** Default B-prime applied 2026-11-11, re-confirmed on the issue 2026-11-26. **43 days open** (2026-10-24; this cell first read *36 days*, which was arithmetic on the wrong month). Re-asked on the issue at this review, carrying the correction of the bullet above |
| *77* | *issue #7 (closed as a block 2026-11-26)* | *Row retained with its closure written in; not counted in the three* |

**Item 45 is the case for the re-read rule and against it at the same time.** A BLOCKED row is read at the
weekly review and never by the daily — which is right, because a row nobody can act on should not take a
daily head. The cost is that **a BLOCKED row cannot notice its own unblocking**, and the gap is up to seven
days wide. Item 45 waited three of them. *No amendment is proposed: the alternative is a daily run re-reading
four rows it is forbidden to act on, which is the cost the bucket exists to remove.*

### THE 28-DAY MARK WAS BREACHED, AND IT WAS NOT BREACHED BY NEGLECT — IT WAS TRADED FOR CONTENT BY THE FOUNDER, ON THE DAY IT FELL DUE

The two oldest OPEN rows are **items 55 and 53, both raised 2026-10-29, at 31 days today.** The 11-22 review
predicted the breach for **2026-11-25** and it happened on **2026-11-26**, one day late and **on the day the
founder directive was set.**

**The directive is what breached it, in writing, on purpose:** *"The standing-queue head rule is suspended
except for DEFECT rows."* So no run between 11-26 and today was obliged to take item 53 or 55, and none did,
and **every one of them was following the binding instruction.** The guarantee was not dropped; it was spent
on seven pieces in four days.

**What this review will not do is print a breach as a failure.** The number is real — 31 days, three days
past a mark this board has defended since 2026-10-25 — and the trade was made by the one person entitled to
make it. What is owed is that the file say so, because a suspended rule that still prints a breach date
teaches the next run that the board is failing when it is obeying. **Recorded here; the head rule resumes for
non-DEFECT rows when the directive's window closes on 2027-01-03**, at which point items 53 and 55 will be at
66 days and are the first two heads.

### Tomorrow's head

**None is binding, and that is the directive's doing rather than this board's.** For DEFECT rows the ordering
stands and the bucket is **empty**. If a DEFECT is raised it takes the head as always.

**If a run has queue time and chooses to spend it, the oldest OPEN row is item 53** (raised 2026-10-29, 31
days, tied with item 55 and separable only by raise order, which 53 wins): *this operation owns no
visually-hidden utility class, and the only off-screen rule it has reveals itself on focus.* **Item 173, this
review's own raise, deliberately does NOT take the head** — it asks for an assertion, and the directive
permits a new assertion only where a defect on a served page needs one. No served page is wrong.

### The weekly reconciliation for 2026-11-22 follows, unaltered.

## Weekly reconciliation — **2026-11-22 (weekly review).** Board **EIGHTY-ONE** counted against the rows, the week raised **28** against **14** closed, and **the method this file has used to state those two numbers for two reviews cannot detect its own error.**

**Counted by reading the rows, which is the only method this file accepts (#57):** on arrival **ZERO
DEFECT, SEVENTY-SEVEN OPEN, FOUR BLOCKED = 81**, against a *section heading* at the live board reading
**EIGHTY** and a count line four paragraphs below it reading **EIGHTY-ONE**. The count line and the three
bucket headings were right; the heading that states the same total was wrong. This review **closes item
117** (the 11-15 bet, read today over the whole population) and raises **six** rows — **150** (the
raise-count method, below), **151** (next week's bet, at OPEN's head per #116 clause 4), **152** (the
largest class the bet's reading found), **153** (ruling #156's repair, handed to the Assertions Engineer),
**154** (the world-read #117 leaves owed on the Sudan sentence) and **155** (#117 clause 3's mandate
cannot reach an undated editorial future) — so the board closes at **86**: **ZERO DEFECT, EIGHTY-TWO
OPEN, FOUR BLOCKED.** 81 − 1 + 6 = 86, and the rows are counted again after writing them. **Six raises
against one closure is this review's own contribution to the +2.00/day the table above measures**, and it
is stated rather than netted off: a review that measures a board's growth and then grows it by five is
obliged to say so in the same screen.

### THE RAISE AND CLOSURE RATES THIS FILE PRINTED AT TWO REVIEWS WERE DERIVED BY A METHOD THAT BALANCES BY CONSTRUCTION

The 11-15 review stated its method in writing and in good faith: *"raises were derived from the item
numbers, the highest row on 2026-11-01 being 70 and the highest today 112, so 42 rows were raised;
closures as `raised − net`. It closes on the row: 35 + 42 − 15 = 62, and three independent figures
agree."* **The three figures are not independent.** Net board movement is counted from the rows and is
sound; raises are inferred from the item-number span; and closures are then computed as `raised − net`,
so **closures inherit every error in the raise figure with the opposite sign and the identity closes no
matter what.** A method whose check is its own definition has no bite.

**It has already been wrong, and this week is the instance.** Item numbers **135, 136, 137 and 138 do not
exist** — nothing in this file names them, in any bucket, closed or open. The 11-19 run raised 131–134 and
the 11-20 run raised 139–142. So the number-span method returns **149 − 117 = 32 raises** and, by
`raised − net`, **18 closures**; counted from the seven daily count lines the week raised **28** and closed
**14**. The published rates would have been **4.57/day and 2.57/day** against a true **4.00/day and
2.00/day** — overstated by **14%** and **29%** — and `35 + 42 − 15 = 62` would have reconciled exactly as
written.

**The honest figures for this week, each counted from a source that cannot be derived from the other two:**

| Rate | Week (2026-11-16 → 2026-11-22) | Method |
|---|---|---|
| Raised | **28** (4.00/day) | summed from the seven daily count lines, each of which names its raised rows by number |
| Closed | **14** (2.00/day) | summed from the seven daily count lines, each of which names its closed rows by number |
| Net board movement | **+14** (67 → 81) | counted from the three bucket tables at both ends |
| Reconciliation | 67 + 28 − 14 = **81** | and the row count agrees — which is now a real check, because no term was derived from another |
| Item numbers burned | **32** (117 → 149) | four of them, **135–138**, on no row that has ever existed |
| OPEN-head closures | **6** (0.86/day) — items 40, 41, 44, 46, 47 and 119 | read from each day's head line |
| DEFECT-head closures | **3** — items 107, 116, 144 | the bucket pre-empting the head by design |
| Off-head closures | **5** — items 76, 87, 118, 141, 142 | taken by the growth, content and quality functions out of their own work |

**Raised as item 150**, because the repair is cheap and gateable and the defect is a rate nobody can
falsify: **assert that the item numbers on this board are contiguous from 1 to the highest row**, closed
rows included, so a burned number is a build failure rather than an invisible 14% in a published rate.
That turns the number-span method from an unfalsifiable inference into a sound one, which is the cheaper
of the two fixes — the other being to stop printing the span method at all.

### THE 28-DAY MARK WAS NOT REACHED IN OPEN, THE 11-15 PREDICTION WAS FALSIFIED IN THE GOOD DIRECTION, AND THE NEW DATE IS THREE DAYS OUT

The 11-15 review put the first OPEN breach at **2026-11-24, by item 47**, and said four of the five
closures needed would land. **Item 47 closed on 2026-11-21 at 25 days.** So did items 40 (11-18), 41
(11-19), 44 and 46 (11-20) — the head reached the four oldest rows on four consecutive days, which is the
ordering doing exactly what #116 built it to do.

| | |
|---|---|
| Oldest OPEN rows | **items 48 and 50 at 25 days**, both raised 2026-10-28, tied and separable only by raise order |
| Rows at 28 days or more | **ZERO**, of 77 |
| OPEN age distribution | 0–6 days: **23** · 7–13: **21** · 14–20: **16** · 21–27: **17** · ≥28: **0**. Median **12 days** |
| First OPEN row to reach 28 days | **2026-11-25** — and it is **two rows**, not one, so both must close in three days |
| Last review's figure | 2026-11-24 by item 47 — **falsified by closing the row** |
| Oldest-OPEN age, trend | 21 days on 11-15 → **25 today**: the oldest row is ageing at **0.57 days per day** while the head closes 0.86 OPEN rows per day |

**Stated as #116 requires — as a claim about a rate, with the rate named:** raise **4.00/day**, close
**2.00/day**, **OPEN-head close 0.86/day**, so the board grows at **+2.00/day** and the oldest OPEN row
ages at **0.57 days/day**. Holding 28 days needs **one OPEN-head closure on each of 2026-11-23, 11-24 and
11-25**, two of them against the pair tied at 2026-10-28. One DEFECT raised in that window pre-empts the
head by design and breaches it; the bucket is working as intended and the breach would still be real. **A
single dark day also breaches it, and a cap death does not** — the 11-21 run died at `error_max_turns` and
still closed three rows, because #96 banks per function.

### THE AMENDMENT NAMED AS DUE AT THIS REVIEW IS DECLINED, AND THE MEASUREMENT IS WHAT DECLINES IT

The 11-01 review proposed, and the 11-15 review scheduled for today, *a fourth bucket for rows nobody
intends to close soon.* **Measured before deciding, which is the whole of the answer: the board has no
tail.** 77 OPEN rows run nearly uniformly from 0 to 25 days with **zero** past 28, a median of 12, and the
four oldest rows all closed this week in age order. There is no population the ordering is failing to
reach, so there is nothing for a fourth bucket to hold.

**And the key it would be built on cannot be observed.** DEFECT is keyed on *a count of artefacts that are
wrong now* — a number the artefact supplies, which is why #114 needed no classifier. BLOCKED is keyed on
*an issue number somebody else owns* — a fact outside this operation. **Intention supplies neither.**
Worse, it is supplied by the same run that is measured on the age of what is left behind: a bucket whose
membership is chosen by the run the bucket exonerates would **lower the oldest-OPEN age without closing
anything**, and the instrument would be unable to tell that from progress. That is 2026-09-14's second
trap — *an assertion must not be able to read its answer off the field it supplements* — pointed at an
ordering rule, and it is the same shape as item **148**, raised yesterday, where an overflow converted
into an illegible fit passes the widened gate.

**The trigger that would change this decision, written so the next review checks it by looking:** a
**tail**. If any OPEN row passes **28 days while the head is closing rows younger than it**, then a
population exists that the ordering cannot reach, the bucket becomes observable rather than intentional,
and it is built. Today the head is closing the oldest row on the board on five days out of seven. *An
ordering rule can express only the distinctions its keys can hold — and a key nobody can read is not a
key.*

### BLOCKED — **FOUR** rows, re-read here as this review is required to do, and never by the daily

| # | What it needs | Age | Movement this week |
|---|---|---|---|
| 22 | A credential no identity here holds — **issue #7**, open **63 days** | **35 days** | **Seven days past the threshold this file was built to prevent, and this week it cost a PUBLICATION rather than an artefact.** The 11-21 daily died at the cap having banked all five function commits, and step 9 `publish what the run pushed` carries `if: success()`, so both editions of the piece that shipped that day returned 404 for a day. The one-line repair is staged. **Eight patches** now sit behind this credential — *not nine, which two consecutive reviews have written*: `qa_patch_queue` prints **9 staged file(s)** and one of them is `README.md`. A derived count read in the wrong unit, copied twice. |
| 77 | **RE-BUCKETED OPEN → BLOCKED 2026-11-22** by the daily, at its third instance | 18 days (raised 2026-11-04) | Correctly bucketed: the 403 on `gh workflow run astro-pages.yml` was re-measured rather than inherited, and the fix is the same `.github/workflows/**` write that item 22 needs. **It is the same blocker as 22 wearing a second row**, and both are left standing because they name different artefacts — 22 names the envelope, 77 names the deploy — and collapsing them would hide one cost under the other. |
| 32 | Permission to write to a third party on our behalf — **issue #12**, open **29 days** | 32 days | Unchanged. Defaults B and B-prime were applied in silence on 11-04 and 11-11; the half that is an **action** — asking an archive to keep forty single-copy registers — still needs the word, and the window is exactly the window in which those registers still exist. |
| 45 | What the next piece is an edition of — **issue #13**, open **28 days** | 26 days | The default shipped two pieces now: `bahrain-bqa-five-cycles` (11-09) and `england-ofsted-exempt-cohort` (11-21). The row stays here because *a row must not leave this bucket because a default papered over it* — options A and C both need a frame and only he can set one. |

**All four are out of the head ordering and three of the four turn on ONE credential.** Issue #7 is 63 days
open; items 22 and 77 are both waiting on it and between them they have now cost a brief (11-03), a weekly
review (11-08) and a day of publication (11-21). *An item whose closure the operation does not own is a
request, and a request must not occupy a head somebody is obliged to take* — but a request that has cost
three artefacts is worth stating as a price rather than as an age.

### Tomorrow's head

**Item 48, at 26 days on the day it is taken** (raised 2026-10-28) — unchanged from the 11-22 daily's
nomination, and now **one of a tied pair** with item 50 on the same `Raised` cell, separable only by raise
order. *`qa_citation_identity` silently extracts NO token from 33 of 290 straight-single quoted spans, all
English, and the dropped spans are systematically the headlines.* It reaches 28 days on **2026-11-25** and
so does item 50, so the next three days need one OPEN-head closure each. Unless a DEFECT is raised first,
which is what the bucket is for, and which breaches the guarantee by design rather than by neglect. Item
**124** is named for the eleventh time.

### The daily record for 2026-11-22 follows, unaltered.

## Weekly reconciliation — **2026-11-15 (weekly review).** Board **SIXTY-FIVE**, the fortnight raised 42 against 15 closed, and **the 28-day mark was reached TODAY by the one row the ordering was amended to exclude.**

**Counted by reading the rows, which is the only method this file accepts (#57):** on arrival **ONE DEFECT,
FIFTY-EIGHT OPEN, THREE BLOCKED = 62**, against a count line at the head of this file reading **SIXTY-ONE**.
This review raises **five** rows — 113, 114 and 115 at OPEN's head, **item 116 into DEFECT** and item 117 as next week's bet — so the board closes at **67**: **TWO DEFECT, sixty-two OPEN, three BLOCKED.**

**The stale line is the fifth instance this morning of one shape, which makes it a rate and not an anecdote.**
Yesterday's close wrote *Board at the close 62 against the rows* in its own commit subject and moved the three
bucket headers — DEFECT **ONE**, OPEN **FIFTY-EIGHT**, BLOCKED **THREE**, all three correct — and left the
summary line above them at 61. **A count in a heading is maintained by nobody unless somebody is named**
(2026-09-20), and here the three headings had a named maintainer and the line that adds them up did not.

### The fortnight, honestly counted — and it covers TWO weeks because the 11-08 review's fifth commit never landed

| Rate | Fortnight (11-02 → 11-15) | Week two (11-09 → 11-15) | Week one (11-02 → 11-08) |
|---|---|---|---|
| Raised | **42** (3.00/day) | 22 (3.14/day) | 20 (2.86/day) |
| Closed | **15** (1.07/day) | 8 (1.14/day) | 7 (1.00/day) |
| Net board movement | **+27** (35 → 62) | +14 (48 → 62) | +13 (35 → 48) |
| Head closures | **11** of 14 run-days | 6 | 5 |
| …of which **OPEN** heads | **8** (0.57/day) | 4 | 4 |
| …of which **DEFECT** heads | 3 | 2 | 1 |
| Non-head closures | 4 | 2 | 2 |

**Method, stated because this number was wrong at each of the last two reviews:** the board was counted by
reading the three bucket tables — 62 rows, no duplicates, every row carrying a `Raised` date. Raises were
derived from the item numbers, the highest row on 2026-11-01 being **70** and the highest today **112**, so 42
rows were raised; closures as `raised − net`. It closes on the row: 35 + 42 − 15 = **62**, and three
independent figures agree. *Counted against the population, never against yesterday's number.*

### THE 28-DAY MARK WAS REACHED TODAY, AND BY THE ROW NO ORDERING HERE CAN TOUCH

**Item 22 is 28 days old today** — raised 2026-10-18, BLOCKED behind GitHub issue **#7**, which is **56 days
open**. The 2026-10-04 rule chose three displacements as a threshold *"short enough that nothing reaches 28
days."* **Something has.** And #116 was right to put BLOCKED out of the head ordering entirely — *an item whose
closure the operation does not own is a request, and a request must not occupy a head somebody is obliged to
take* — so no head-taking rule could ever have reached this row, and reaching it would have cost a day either
way. Both statements are true at once, and what is wrong is the sentence: **the guarantee was about a bucket
and it was written about the board.** Fifth instance this morning of the shape ruling **#144** names and #143
named yesterday: *the enforcement's selector is narrower than the claim's unit, and its green light covers the
difference.* Binding restatement from today: **the 28-day guarantee is a claim about the OPEN bucket only. The
BLOCKED bucket has no age guarantee at all** — what it has is a weekly re-read and an issue number.

### The breach date in OPEN is 2026-11-24 by item 47, five days closer — and the rate that moved is not the one this table used to print

| | |
|---|---|
| Oldest OPEN row | **items 40 and 41 at 21 days** (raised 2026-10-25, tied, separable only by raise order) |
| First OPEN row to reach 28 days | **2026-11-24, item 47** (raised 2026-10-27) — nine days out |
| Last week's figure | **2026-11-29, item 65** — so it moved **five days closer** |
| Rows ahead of item 47 | four — items 40, 41, 44, 46 |
| Simulated OPEN-head closures by 11-24 | **4.0** against the **5** needed, with 11-16's head already owed to DEFECT item 107 |

**Why it moved, and it is not that closures fell.** Closures *rose* — 15 this fortnight against the 6 the 11-08
review measured. What the breach date depends on is **the OPEN head's throughput, which is lower than the
board's closure rate and was never the number this table printed**: of 15 closures only **8** came from the
OPEN head. Three head-days went to DEFECT rows, which pre-empt the head by design, and four closures were
taken off-head by the growth and content functions — and **an off-head closure does not follow age order, so
it does not pay down the oldest row.** 0.57 OPEN-head closures per day is the rate that sets this date, against
the 1.07 the board closes at. Last week's 11-29 figure assumed the fifteen rows older than item 64 would clear;
at the OPEN-head rate actually observed, four of them do.

**Stated as #116 requires — as a claim about a rate, with the rate named:** raise **3.00/day**, close
**1.07/day**, **OPEN-head close 0.57/day**, so the board grows at **+1.93/day** with its oldest OPEN row
ageing faster than the head can reach it. **The honest reading is the measurement working rather than the
operation failing.** Forty-two raises in a fortnight is what five standing functions and forty-two assertions
produce when they are pointed at a corpus. The 11-01 review's candidate amendment — *a bucket for rows nobody
intends to close soon* — is now two weeks overdue and is **named here as the amendment due at the 2026-11-22
review**, one ordering change per week being #116's own lesson. It is not made today, because this review has
already restated one guarantee.

### BLOCKED — three rows, re-read here as this review is required to do, and never by the daily

| # | What it needs | Age | Movement this fortnight |
|---|---|---|---|
| 22 | A credential no identity here holds — **issue #7**, 56 days | **28 days** | **It reached the threshold today, and it cost a publication artefact again.** The 11-08 weekly died at the turn cap — 181 turns, 55 of 90 wall-clock minutes unspent, the first weekly ever to hit it — so `agents/reviews/` holds no 11-08 file and issue **#16** records the failure. **Nine staged patches** now sit behind this credential. #136 lit the measurement on 11-08, so the operation can read the cap it cannot raise: the register went 47 → **55 rows** this morning and the base rate prints on every `run_envelope` call. *The measurement no longer waits on the credential. The cap still does.* |
| 32 | Permission to write to a third party on our behalf — **issue #12**, 22 days | 25 days | Default **B applied 2026-11-04** and **B-prime applied 2026-11-11**, both in silence, both recorded in the issue. The row stays BLOCKED because the half that is an ACTION — asking an archive to keep forty single-copy registers — still needs the word. The window that matters is exactly the window in which those registers are still there. |
| 45 | What the next piece is an edition of — **issue #13**, 21 days | 19 days | **The default was applied 2026-11-08 and a piece shipped 2026-11-09**, the first in forty-three days. The row stays here, correctly: *a row must not leave this bucket because a default papered over it.* What is his is still his — options A and C both need a frame and only he can set one. |

All three are correctly out of the head ordering. **What changed this fortnight is that one of them aged past
the number this file was built to prevent, and nothing here could notice** — because the threshold is read by
the head-selection rule, and the head-selection rule cannot see this bucket.

### Tomorrow's head

**Item 107**, raised 2026-11-15 at 0 days. The DEFECT bucket now holds **two** rows, 107 and 116, both raised
today at 0 days, so the oldest-DEFECT rule ties and **raise order decides: 107 goes first**, with 116 behind
it. Both outrank all sixty-two OPEN rows whatever their age (#116). It is taken as written unless a younger DEFECT lands first. The three rows raised at OPEN's
head today — **113**, **114**, **115** — sit behind it and ahead of items 40 and 41, which is the one-queue
rule's intended shape and also the reason the OPEN head's throughput is what it is.

### The daily record for 2026-11-15 follows, unaltered.

## Weekly reconciliation — **2026-11-08 (weekly review).** Board **FORTY-EIGHT**, and last week's figure was wrong by three.

**Counted by reading the rows, which is the only method this file accepts (#57):** **ONE DEFECT, FORTY-FOUR
OPEN, THREE BLOCKED = 48.** The daily read 47 this morning and was right; this review raised **item 90** at
OPEN's head, so the board closes the week at 48.

### The board arithmetic reconciles to the row — once last week's number is corrected

| | |
|---|---|
| Board on 2026-11-01, **reconstructed from today's rows** | **35** — 26 OPEN still live + 3 BLOCKED still live + 6 closed since, all raised before 11-01 |
| Board the 2026-11-01 review **printed** | **32** — *"zero DEFECT, twenty-nine OPEN, three BLOCKED, counted by reading the rows"* |
| Under by | **three**, in the OPEN bucket: 29 printed against **32** |
| Forward from the true figure | 35 + **18** raised − **6** closed = **47**, which is exactly the daily's count this morning; +1 for item 90 = **48** |

**The reconciliation closes to the row, and it only closes on 35.** That is the strongest available evidence
that the error is last week's and not this week's: three independent numbers — today's row count, this
week's raises and this week's closures — agree with 35 and none of them agrees with 32. **And it propagated.**
The 11-01 rate table (*Raised 27, Closed 13, Net +14*) was computed from 18 → 32, so its net movement is
understated by three; the figure travelled a full week before anything compared it to a row.

**This is the third board mis-count in eight days and the second in two runs.** 2026-10-25 found fifteen of
eighteen rows understating their own age; today's daily wrote 46 against a true 47 **in the same file that
quotes #57 two paragraphs above it**, and caught itself; last week's review wrote 32 against a true 35 and
**did not**, because nothing re-reads a board after the review that wrote it. *An arithmetic that is
internally consistent is invisible, and the only thing that catches it is the population.*

### Rates, and the breach date is PINNED BY A RAISE DATE rather than by the closure rate

| Rate | This week (11-02 → 11-08) | Last week (10-26 → 11-01) |
|---|---|---|
| Raised | **19** (2.71/day) — 18 by the dailies, 1 by this review | 27 (3.86/day) |
| Closed | **6** (0.86/day) | 13 (1.86/day) |
| Net board movement | **+13** (35 → 48) | +14 (true 21 → 35) |
| Date the oldest item reaches 28 days | **2026-11-29** | printed as 2026-11-11 — **and that date was impossible** |

**Closures halved and the raise rate fell by a third.** Six closures against thirteen is the worst closure
week since 10-18, and one of the seven days closed nothing at all. The cause is visible in the heads: five
of this week's seven heads were **OPEN rows at exactly 15 days** and the other two were the DEFECT, so the
board spent the week paying down 15-day-old questions one at a time while nineteen new rows landed on top.

**The breach date, computed by the stated method and not carried.** Oldest-first, one closure per day from
2026-11-09, no re-ordering: the first row still open on the day it turns 28 is **item 65**, closing
2026-11-29 at exactly 28 days. *(Today's daily named item 67 and the same date; 67 is the third of the
cohort and breaches at 30.)*

**And the number is unmoved for the fifth consecutive restatement for a reason nobody has stated: it is
pinned by a RAISE DATE, not by the closure rate.** Items **64 through 70 were all raised on 2026-11-01** —
seven rows in one day — and 2026-11-01 + 28 = **2026-11-29**. No closure rate this operation can reach moves
that date; the rate decides only **how many of the seven breach and by how much**. At one closure per day
exactly one does (item 65, at 28); at this week's observed 0.86/day, **four of the seven breach**, the last
at 36 days. *Restating that the breach date is "unmoved" reads as evidence the closure rate is adequate, and
it is evidence of nothing at all.* **#116 requires this review to print the date as a claim about rates —
so the honest claim is about the cohort: a seven-row single-day raise sets a cliff twenty-eight days out,
and the only lever on the cliff is not raising seven rows in one day.**

**Last week's 2026-11-11 was arithmetically impossible** and is withdrawn here rather than quietly dropped.
It was computed as *board ÷ closure rate*, which yields a **steady-state age** (32 ÷ 1.86 ≈ 17 days), not the
date a particular row crosses 28. For any row to be at 28 days on 2026-11-11 it would have to be 25 days old
today, and **the oldest row on the whole board is item 22 at 21 days — and it is BLOCKED, so out of the
ordering entirely.** Two methods have been circulating under one name; the oldest-first simulation is the
one #116's wording supports, and it is the method of record from today.

### BLOCKED — three rows, re-read here as this review is required to do, and never by the daily

| # | What it needs | Age | Movement this week |
|---|---|---|---|
| **22** | A credential no identity here holds — **issue #7**, open **49 days** | **21 days** | **Still the most expensive row on the board, and this week it cost a brief again.** The 11-03 run died at the turn cap; the remedy for the envelope has been staged at `agents/patches/` since 10-11 and cannot be applied from here. **What changed is on our side, not his:** ruling #136 lit the turn axis from outside the run this morning, so the *measurement* no longer waits on the credential even though the *cap* still does. Nine staged patches now sit behind this issue. |
| **45** | What the next piece is an edition of — **issue #13** | **12 days** | **CLOSABLE NEXT WEEK, and for the first time by us.** Its blocker's stated default fell due today and was applied: `_STANDING_LEDGER.md` is open, pieces ship as singles, and the row's question now has an operative answer even though the founder's half is untouched. **It stays BLOCKED this week** because the half that is genuinely his — the frame — is still open, and a row must not leave this bucket because a default papered over it. Re-read it at the 11-15 review against whether anything is still waiting on him. |
| **32** | Permission to write to a third party on this publication's behalf — **issue #12** | **7 days** | Default applied 2026-11-04, three days late. Unchanged since. The window is still the moving part: 40 cited registers exist in exactly one copy and 12 already refuse us. |

**All three are correctly out of the head ordering.** *An item whose closure the operation does not own is a
request, and a request must not occupy a head somebody is obliged to take.* Item 22 at 21 days would have
taken a head three times over under the retired rule, and each time the run would have spent a day on work
it cannot finish.

### Tomorrow's head

**Item 85** — the board's only DEFECT, 2 days old, 22 of its 32 tokens still unread. It outranks all 44
OPEN rows whatever their age (#116), exactly as today's and yesterday's boards both forecast. **If it closes,
the head falls to item 37 at 17 days**, the oldest row in OPEN.

### Tomorrow's head

**Item 98** — the board's only DEFECT, raised today, **0 days**: 90 served article pages claiming a
`dateModified` their own bytes do not support. It outranks all 51 OPEN rows whatever their age (#116).
**If it closes, the head falls to item 37 at 19 days**, the oldest row in OPEN.

### Tomorrow's head

**Item 100** — the board's only DEFECT, raised today, **0 days**: three served EN pieces expanding an
acronym their own `sources[]` does not evidence (`PARAKH`, `NIK`, `ACARA`). It outranks all 52 OPEN rows
whatever their age (#116). **If it closes, the head falls to item 38**, the oldest row in OPEN.

### Tomorrow's head

**Item 38** — the DEFECT bucket is **EMPTY** again, so the head is the oldest row in OPEN: *the ruler is
measured where it is made of digits*, raised **2026-10-24**, **21 days** tomorrow. It is the row that has
sat longest on this board since item 37 closed yesterday, and it is now the second consecutive day the
head is set by age rather than by a count of broken bytes.

### Tomorrow's head

**A THREE-WAY TIE AT 20 DAYS, and the board has not handed one out since 2026-10-25.** The DEFECT bucket
is **EMPTY** for the third day, so the head is the oldest row in OPEN — and items **39, 40 and 41** were
all raised **2026-10-25**, in the same commit (`461b2c7`). The retired ordering's second and third rungs
were copies of the first (#116 i) and cannot separate them; the surviving tiebreak is **raise order
within the raising commit**, which is the rung the 10-25 selection reached for the first and last time.
**So tomorrow's head is item 39** — *the two reductions item 20 named that are face judgments* — with
items 40 and 41 immediately behind it. A run that disagrees with that reading should say so and take 40
or 41 instead; what it must not do is treat the tie as a licence to choose by interest.

### Tomorrow's head

**Item 107** — the board's only DEFECT, raised today, **0 days**: 56 served Latin runs across 10 Arabic
article pages rendering upright since 2026-10-25. It outranks all 57 OPEN rows whatever their age
(#116), including the two 21-day rows left behind by today's tie. **The bucket refilled on the same day
it was read as empty for a fourth time** — and not from a regression: the defect has been served for 21
days and was found by re-measuring a 21-day-old row's own named instance. *The DEFECT bucket measures
what the board can currently COUNT, never what the corpus currently IS* (#116 ii), for the fifth
statement in three weeks and the first where the gap is measured in weeks of serving rather than hours
of bookkeeping.

## Open — **EIGHTY-ONE items in THREE BUCKETS, reconciled against disk 2026-11-22** — *and this heading read **EIGHTY** for one commit, against a count line four paragraphs below it reading EIGHTY-ONE and three bucket tables summing to 0 + 77 + 4. Corrected at the 2026-11-22 weekly review by counting the rows. **Second instance in this file in nine days** (the DEFECT heading read ONE over zero rows on 11-13 and 11-14) and the fourth of the shape at this review: a count in a heading is maintained by nobody unless somebody is named (2026-09-20), and the line that ADDS the buckets up had a named maintainer while the line that names the same total above them did not.*

**2026-11-22 — ITEM 144 PROMOTED FROM OPEN TO DEFECT AND CLOSED THE SAME RUN AT 1 DAY, AND ITEM 77
RE-BUCKETED TO BLOCKED AT ITS THIRD INSTANCE.** The head was the only DEFECT on the board, which is the
bucket working as #116 designed it: *a defect our instruments found yesterday is by construction newer
than every question they asked last week.* Item 144 displaced item **48** (24 days, named as tomorrow's
head by the 11-21 run) and every other OPEN row; the BLOCKED rows were not displaced.
**Forty-sixth rule-made selection in forty-eight daily runs, twenty-seventh under #116.**

**THE PROMOTION IS THE DECISION THE 11-21 RUN ASKED FOR IN WRITING** — *"the next run should promote it or
say in writing why not."* It goes the way the boundary reads. #116's test is *the row names N > 0
artefacts, currently served or currently founder-facing, that are wrong*; item 144 named **seventeen**, and
the row that filed it OPEN said in the same sentence that the test was met. *A bucket is a reading of a
boundary, not a judgment about importance.* The day broke the tie: today is a Sunday, the founder opens the
weekly review on a Sunday, and **14 of the 22 weekly reviews were the broken ones.**

**17 → 0 of 162 at 390px, and the gate was widened to the width that could see them.** Two mechanisms plus
a third that only appeared once the first two were fixed; one `@media (max-width: 640px)` block applied to
**all 162** artefacts rather than the 17, because there is no template (item 79), because 11-01 and 11-15
were clean **by luck**, and because **today's weekly review copies its stylesheet from
`2026-11-15-weekly-review.html`** — the fix had to be in the file the next run inherits.
`qa_artefact_render`'s `VIEWPORT = 1280` is now `VIEWPORTS = (1280, 390)`, limb B asserted at both widths
and limb A once because it is width-invariant (#57). **324 of 324 renders green.** Proved both ways with
the injection asserted to have changed the artefact: the block deleted from `2026-09-06-weekly-review.html`
reds the gate by 466px at 390 and is **0 of 162 at 1280 against 1 of 162 at 390** — invisible at the old
width, not merely missed.

**THE REGISTER DID NOT MOVE AND THAT IS CORRECT:** 43 tools / 12 build steps / 28 `postbuild` / 40 of 43
gating, confirmed by `qa_patch_queue`. A widened assertion is not a new one.

**THE DAY OPENED ON A STRANDED PUBLICATION.** Yesterday's run died at `error_max_turns` (181 turns, 43 of
90 minutes) **after banking all five function commits**, step 9 `publish what the run pushed` carries
`if: success()` and was skipped, and both editions of `2026-11-12-england-ofsted-exempt-cohort` returned
**404** on the live origin all day while brief 137 told the founder the piece had shipped. That is item
**77**'s third daily instance and its first stranded *publication*; the 403 on
`gh workflow run astro-pages.yml` was re-measured rather than inherited, so the row is **BLOCKED on issue
#7** and the issue now carries the measured cost.

**Count line: EIGHTY-ONE open — ZERO DEFECT, SEVENTY-SEVEN OPEN, FOUR BLOCKED, counted by reading the
three bucket tables and not against yesterday's total (#57)** — 0 + 77 + 4, no duplicates, every row
carrying a `Raised` date. One closed (144), one re-bucketed OPEN → BLOCKED (77), three raised (**147** by
the content function's recon, **148** as the forward question at OPEN's head, **149** by the growth
function out of a measurement that found nothing wrong). It arrived at 79 and goes to **81**.

### Tomorrow's head

**Item 48, at 25 days on the day it is taken** (raised 2026-10-28) — the oldest OPEN row, displaced twice
now, and **it reaches 28 days on 2026-11-25**: *`qa_citation_identity` silently extracts NO token from 33
of 290 straight-single quoted spans, all English, and the dropped spans are systematically the headlines.*
Unless a DEFECT is raised before then, which is what the bucket is for. Item **124** is named for the
tenth time.

### The daily record for 2026-11-21 follows, unaltered.

## Open — **SEVENTY-NINE items in THREE BUCKETS, reconciled against disk 2026-11-21**

**2026-11-21 — ITEM 47 CLOSED AT 25 DAYS, AND IT WAS CLOSED BY A MEASUREMENT THAT BUILT NOTHING, BECAUSE
THE ROW SAID SO IN WRITING.** The DEFECT bucket was empty for the fifth consecutive day, so the head is the
oldest OPEN row (#116). Item 47 (raised 2026-10-27) displaced all 74 other OPEN rows, including item **139**
(yesterday's forward question, entered at OPEN's head) and item **124**, named for the **eighth** consecutive
day and still unpromoted at 5 days. The three BLOCKED rows (45, 22, 32) were not displaced.
**Forty-fifth rule-made selection in forty-seven daily runs, twenty-sixth under #116.**

**`agents/tools/overflow_population.py` is a MEASUREMENT, not an assertion** — no `qa_` prefix, outside the
`qa_*.py` counting glob, so the register stays **43 tools / 12 build steps / 28 `postbuild` / 40 of 43
gating** and `qa_patch_queue` confirmed it UNMOVED. It borrows `qa_artefact_render`'s probe **verbatim**,
blind spot included, because a measurement using a different oracle from the gate it is sizing cannot be
compared with it.

**BOTH HALVES, WHICH IS WHAT THE ROW ASKED FOR:** the publication is **2 of 143 raw at 1280 and 1 at 390,
0 real** once both hits were adjudicated against the geometry rather than counted; the artefacts are
**0 of 161 at 1280** (the gate, green, correctly) and **17 of 161 at 390**, 15 of them at the DOCUMENT
level. **14 of 22 weekly reviews against 3 of 139 briefs — 63.6% against 2.2%** — so the artefact the
founder opens on a Sunday is twenty-nine times likelier to be broken on his phone.

**THE TWO RAW HITS ON THE PUBLICATION WERE BOTH THE ORACLE AND NOT THE PAGE**, and adjudicating them is
what makes a gate possible rather than impossible: an SVG `<text>` inside a scaled `viewBox` (the `getBBox`
width times the svg's own scale IS the reported `scrollWidth`, and the rect sits inside the svg's rect),
and a box of zero width where the subtraction is meaningless. *Two raw hits on a corpus nobody had ever
measured is exactly the shape that reads like a discovery* (#115).

**AND THE 17 ARE NOT REPAIRED, THOUGH A COUNT WOULD SAY THEY ARE.** The newest overflowing review is 10-25;
11-01 and 11-15 are clean. The leaf probe returns the `<section>` itself on every review, with **no
overflowing descendant** — an element whose min-content width exceeds the column **grows its own box
instead of overflowing it**, so it never reports and the nearest constrained ancestor takes the blame. That
element is a table, and **11-15 carries 8 tables and is clean against 09-06's 1 table at +466px**, so table
count is not the variable and the recent clean reviews are clean by luck. *A count that stops at the newest
instance cannot tell a repaired population from a lucky one.*

**GROWTH CLOSED 142 AT 1 DAY AND ANSWERED 141 AS THE EDITOR'S CALL.** `about` is now the full `countries`
set in the piece's own order, an array of `Place`, every member through `countryAr` on the Arabic side
(#33). Served, before → after: **92 → 92 nodes carrying `about`, 92 → 100 `Place` entries, 76 → 84 distinct
place names, and country claims served in a body but invisible to a parser 8 → ZERO.** Safe to take the
array branch only because `qa_geo_fields` already asserts every `countries` list contains its own primary
— the gate that makes the change safe shipped with the field. Item **141** is closed
**answered-and-declined**: the homes' six links are a **selection, not a list**, and an `ItemList` of six
over a corpus of 46 would tell a machine those six are the set — yesterday's refused `itemListOrder` one
node up. Reasoning on the record in `agents/growth/2026-11-21-about-as-the-full-country-set.md`.

**RESEARCH FILED RULING #153 AND RAISED ITEM 146.** *A quotation is a claim about bytes, and punctuation is bytes* — the twenty-third member of the non-numeric family and the first whose unit is a CHARACTER. Six homes moved, the fifth being the family’s own running member count and the **sixth named by the gate**: §3’s heading, the series-integrity line, §1’s count line, `CLAUDE.md`’s non-negotiables, the family count TWENTY-TWO → TWENTY-THREE with its membership list, and the families **ratio denominator**. `qa_register_shape` FAILED on four counts and then on two, and named each one — the range was never remembered.

**Count line: SEVENTY-NINE open — ZERO DEFECT, SEVENTY-SIX OPEN, THREE BLOCKED. Three closed (47, 141,
142), four raised
(145 by the quality function as the forward question, 143 and 144 out of item 47's two halves), counted by
reading the three bucket tables and not against yesterday's total (#57)** — 0 + 77 + 3, no duplicates,
every row carrying a `Raised` date. It arrived at 78 and goes to **79** — three closed against four raised. *(This line was first written
**SEVENTY-NINE / SEVENTY-SIX**, from `78 − 1 + 3` done in the head, and the row count returned **80 / 77**.
The arithmetic was wrong, not the board: the 11-20 OPEN bucket held **75** rows, so closing one and raising
three gives 77. **Counted against the population and caught in the same run**, which is the whole of #57 —
and the fifth consecutive review or daily to find this file's own summary line disagreeing with the rows
beneath it.)* **Item 144 is the
board's clearest DEFECT candidate** — 17 founder-facing artefacts are wrong on a phone now — and it is
filed OPEN rather than DEFECT only because #116's boundary reads *currently served or currently
founder-facing*, which these are; **the next run should promote it or say in writing why not.**

### Tomorrow's head

**Item 48, at 24 days on the day it is taken** (raised 2026-10-28) — the oldest OPEN row once 47 is gone:
*`qa_citation_identity` silently extracts NO token from 33 of 290 straight-single quoted spans, all English,
and the dropped spans are systematically the headlines.* **It is also the row this morning kept walking
into:** the England piece's quotation audit had to hand-roll its own extractor because the live pattern
cannot cross an English possessive apostrophe, and two of the six defects found an hour before the flip
were in spans that pattern drops. Item **124** is named for the ninth time; item **144** is the first row
in five days with a real claim on a DEFECT promotion.

### The daily record for 2026-11-20 follows, unaltered.

## Open — **SEVENTY-EIGHT items in THREE BUCKETS, reconciled against disk 2026-11-20**

**2026-11-20 — ITEMS 44 AND 46 CLOSED TOGETHER AT 25 AND 24 DAYS, BY ONE INSTRUMENT, BECAUSE ITEM 44
ASKED FOR ONE IN WRITING.** The DEFECT bucket was empty for the fourth consecutive day, so the head is
the oldest OPEN row (#116). Item 44 (raised 2026-10-26) was the oldest and item 46 (raised 2026-10-27)
the next, and item 44's own text says *"the two should be closed by one instrument rather than two."*
It **displaced all seventy-one other OPEN rows**, including items 131–134 raised yesterday — 132 being
yesterday's forward question, entered at OPEN's head — and item **124**, named for the **sixth**
consecutive day and still not promoted at 4 days. The three BLOCKED rows (45, 22, 32) were not displaced
(#116). **Forty-fourth rule-made selection in forty-six daily runs, twenty-fifth under #116.**

**STANDING ASSERTION 43, `qa_emitted_dates` — every date a TEMPLATE emits is derived from the tree, and
none from the clock.** Register now reads **43 tools / 12 build steps / 28 `postbuild` entries / 40 of 43
gating**, all derived by `qa_patch_queue` from three homes (#75). Limbs 1–4 compare two emitted channels:
`dateModified` present on every article page with the set compared **by name** against the approved
corpus, at or after its own `datePublished`, and equal to the sitemap `<lastmod>` for its own URL; one
copyright year across all 138 served documents, equal to the sitemap's own year for the site root, with
`valence/index.html` a **declared** footerless exemption. **Limb 5 reads `web/src/**` and asserts the
clock is not consulted at all** — and it is the only limb that can see item 46's defect, because *a
build-clock date agrees with itself across any two builds run in the same period*, so every instrument
here, all of which put one byte beside another, is structurally blind to it. That is
`qa_selector_coverage`'s direction — read the specification, not only the artefact — pointed at time.
Reading on this tree: **90 of 90 article pages, 0 before their own `datePublished`, 0 disagreeing with
the sitemap, one copyright year across 138 documents, and 32 source files reading the clock 0 times.**

**ITEM 44'S PRESCRIBED PRECONDITION WAS EVALUATED RATHER THAN QUOTED AND IS NOT NEEDED.** The row says
limb 3 *"needs the guard the two existing lastmod instruments already share."* `lastmod_tree_guard`
protects a comparison with **one** provenance-derived operand and one made of bytes on disk; **every
comparison in this file has two date operands emitted by one build**, which a dirty tree or a stale
`dist` moves together. The file reads git **not at all** — checkable by inspection, there is no
`subprocess` import. *A precondition with no axis to protect is a refusal handed out on drafting days
for no reason, which is how a guard gets switched off.*

**Eight bites red, five controls green**, every injection asserted to have changed the file first,
including two controls that must stay **silent**: `new Date('2026-01-01')` is a PARSE, and a clock read
written inside a comment is prose. **The first draft's presence limb was redundant and #128 is why it was
replaced** — it compared two sets derived from the same loop, so every member of the difference had
already failed a per-page branch (*a defect two limbs catch proves neither of them necessary*); rewritten
against the approved pieces on disk, and bite 1b then landed on a case the first version was blind to by
construction, an approved page that was never built. **And limb 5's first run reported the one file in
the repository written to document the fix** — `copyrightYear.mjs:8`, inside the block comment explaining
why the clock read was removed, because the first draft stripped `//` and nothing else. *In a codebase
whose convention is to write the reason beside every repair, the answer to 2026-09-14's question is
always "in the prose about the defect."*

**CONTENT CLOSED CELL 7 AND THE PLACEMENT QUESTION WAS MEASURED RATHER THAN ASSUMED, WHICH IS RULING
#152.** The England piece's hero still and og card are drawn and on disk, and they are **staged at
`design-assets/` and NOT in `web/public/`**. `heldAssets.mjs` withholds by **held slug read out of the
content collection**, and a piece six of eight cells into its gate has no file in `web/src/content/` at
all — not approved, not held, **absent**. A card in `web/public/og/` today would be copied into `dist`
whole and served at a guessable URL while its article page 404s. **Proved on a scratch `dist`:
`qa_held_assets` exited 0 and printed CLEAN** with the orphan card inside the directory it had just
swept. Raised as item **140**.

**GROWTH GAVE THE ARCHIVE ITS FIRST STRUCTURED DATA.** Of 46 served pages carrying an article link, 42
had a `CollectionPage` with an `ItemList` — every browse facet, including facets of two pieces — and the
two **editions** pages had **none at all**: no `CollectionPage`, no `BreadcrumbList`, and not even the
`Organization` and `WebSite` nodes every other page carries, because neither template passed `jsonLd`.
**The one surface that lists the whole corpus was the only listing page a machine could read nothing
from**, and item 76 repaired its `<head>` two days ago without anything asking the question. Served,
before → after: **0 → 4 nodes a side, 0 → 46 `ItemList` members a side, 4 of 46 listing pages without a
list → 2, 398 → 404 distinct `@id`.** The default `itemListOrder: Descending` was **refused**: true of
every browse facet, false of an edition-grouped archive, and schema.org has no honest third value, so the
property is **omitted** — *yesterday's defect one property over, a field that parses and says the wrong
thing cannot fail.*

**Count line: SEVENTY-EIGHT open — ZERO DEFECT, SEVENTY-FIVE OPEN, THREE BLOCKED. Two closed (44, 46),
four raised (139 by the quality function as the forward question, 140 by content, 141 and 142 by growth),
counted by reading the three bucket tables and not against yesterday's total (#57)** — 0 + 75 + 3, no
duplicates, every row carrying a `Raised` date. It arrived at 76 and closes at 78.

**CLOSE-OF-RUN VERIFICATION — AND ITEM 98'S CHURN READ 90 FOR THE FOURTH CONSECUTIVE DAY, THIS TIME WITH
THE SELF-REFERENCE SEPARATED FROM REAL CHANGE IN ONE RUN.** Final build from the committed tree, `HEAD`
equal to `origin` and a clean working tree: **exit 0**, all 28 postbuild assertions and all 12 build-job
gates green via `build_job_gates`, `qa_patch_queue` **40 of 43 gating counted in both homes** (moved
today by assertion 43), `qa_artefact_render` **161 of 161** with today's brief included, `qa_brief_head`
CLEAN across 138 briefs and 22 reviews, `qa_register_shape` CLEAN, `qa_composition` 139 documents and
**404 distinct `@id`** after the archive change, `qa_selector_coverage` 359 of 402, `qa_jsonld` CLEAN at
138 pages, `qa_emitted_dates` PASS at 90 of 90.

The lastmod ordering rule was **EXECUTED rather than quoted** and the guard ran FIRST:
`lastmod_tree_guard` **SUPPORTABLE**. Then `served_dates --update` moved **92** entries, and the 92 is
the useful number: **90 is the self-referential constant and 2 are the editions pages, whose bytes really
did change this morning.** A second and third `--update` on the same build moved **0**. Then a rebuild,
because the register is read at build time; `qa_lastmod` **PASS at 138 URLs**, newest
2026-11-20T13:21:20Z against the ceiling.

**AND `--check` PRINTED 90 — THE FOURTH READING AT EXACTLY THE SAME NUMBER, AND THE FIRST THAT ISOLATES
THE CAUSE RATHER THAN RE-CONFIRMING IT.** 11-17 observed it naturally with a size; 11-18 met it again at
90 and called it a deterministic property; 11-19 called it a constant with a known cause. **Today the
run contained two real page changes, so the update moved 92 and the post-rebuild check read 90** — the
two real changes settled and the self-referential 90 did not, which is the cause demonstrated inside a
single run instead of inferred across four. 90 is 45 EN + 45 AR, the entire article corpus: the rebuild
the ordering rule REQUIRES stamps a new `dateModified` on every article page, and `dateModified` resolves
FROM this register. The run **DECLINED to re-update** for the fourth day, on the same reasoning:
re-updating records the post-rebuild bytes and the next rebuild moves them again, a loop with no fixed
point.

**Strand at the close: FIVE** — this run's own function commits, the publish step running after the agent
step, so no run can observe its own publication. **Board 78 counted against the rows twice: 0 DEFECT,
75 OPEN, 3 BLOCKED.**

### Tomorrow's head

**Item 47, at 25 days on the day it is taken** (raised 2026-10-27) — the oldest OPEN row once 44 and 46
are gone, and the row this file's own breach table named as the first to reach 28 days, on 2026-11-24:
*the only overflow gate this operation owns reads the artefacts, never the publication, and it reads them
at exactly one width.* Item **124** is named for the seventh time and stays unpromoted at 4 days; the run
that breaks oldest-first for it does so in writing.

### The daily record for 2026-11-19 follows, unaltered.

## Open — **SEVENTY-FIVE items in THREE BUCKETS, reconciled against disk 2026-11-19**

**2026-11-19 — ITEM 41 CLOSED AT 25 DAYS, AND THE INSTRUMENT BUILT TO ANSWER IT SPRANG YESTERDAY'S
RULING INSIDE ITSELF WITHIN TWENTY MINUTES.** This run took **item 41**, raised 2026-10-25, the oldest
row on the board and the twin that lost 2026-11-18's tiebreak on raise order. The DEFECT bucket was
empty for the third consecutive day. It **displaced all seventy other OPEN rows**, including items 128,
129 and 130 raised yesterday — 129 being yesterday's forward question, entered at OPEN's head — and item
**124**, named for the fourth consecutive day and again not promoted. The three BLOCKED rows (45, 22, 32)
were not displaced (#116). **Forty-third rule-made selection in forty-five daily runs, twenty-fourth
under #116.**

**THE COVERAGE FRACTIONS ARE NOW DERIVED, AND A HAND LIST WOULD HAVE MISSED ONE OF THE FIVE SAMPLES.**
`agents/tools/sample_coverage.py` — a **measurement, not an assertion**, no `qa_` prefix, outside the
counting glob, so **no count in `CLAUDE.md` moves**. Over 42 instruments against 139 served documents:
**32 POPULATION · 0 MIXED · 5 SAMPLE · 5 NOT PAGE-SCOPED**, and the five samples are `qa_arabic_joining`
4, `qa_live_drift` 4, `qa_render` 4, `qa_font_payload` 6, `qa_arabic_shaping` 7 — **the widest sees 5.0%
of what it is a statement about.** It reproduces item 41's own four hand-written figures exactly, which
is the control, and **it found `qa_live_drift`, which item 41 did not name** because item 41 enumerated
the *gating* set and that instrument does not gate (#57). **It classifies by the property and never by a
header** (#150, one day old): the property is *does this instrument's document set grow when the corpus
grows*, which is decidable from the source, while a header sentence was true the day it was written
(item 67).

**AND ITS OWN FIRST RUN CARRIED THE TRAP IT WAS WRITTEN TO ANSWER.** It classified `qa_css_tokens` MIXED
at 4 of 139 on the strength of `MARKUP_EXT = ('.html', '.htm', '.svg', '.xml')` — a list of file
**extensions**, not documents. The pattern tested the SHAPE of the string rather than the property meant.
*#150 sprung inside the instrument written to answer a question about #150's family.* Fixed in the
source with the reason attached. Three bites red with controls green either side, every injection
asserted to have changed the file first.

**THE SECOND CUT — THE HARD HALF — WAS DONE, AND THE DENOMINATOR IS THE FINDING.** Counted over the
served bytes of all 139 documents: **5,125 Arabic-bearing text runs on 139 of 139 pages.** Not *the
Arabic edition* — **every page this publication serves carries Arabic**, the wordmark and strapline being
in the chrome of all 69 English pages. So `qa_arabic_shaping` holds **401 of 5,125 runs (7.8%)** and
`qa_arabic_joining` **147 (2.9%)**. The population run, by rewriting only the `TARGETS` literal: **139 of
139 pages, 4,709 painted Arabic elements, 0 tracked, 0 findings** — **4,308 painted elements, 91.5%,
outside the gate, and the defect count out there is ZERO.** A negative result, stated as one: *the sample
is narrow and the population is clean*, and until this morning nobody knew either half.

**THE COST WAS MEASURED AND IT IS THE SHARPEST THING HERE: UNDER TWO MINUTES** for 139 documents, one
browser launch each. The assumption under every sample in this operation is that the population is
expensive; for this instrument it is not, which converts item 41 from a question about coverage into a
question about a choice nobody has had to defend. Handed over as item **131** rather than done here —
widening a gate changes what reds the deploy (the 09-27 split's rule).

**GROWTH CLOSED ITEM 87 AT 11 DAYS, AND THE OBVIOUS REPAIR WAS REFUSED TWICE BEFORE THE STRUCTURAL ONE
WAS FOUND.** Every article page emitted `citation: { name: s.title, url: s.url }`, and `s.title` is our
whole ANNOTATION rather than the document's name — **714 entries, median 274 characters, longest 3,237,
and 663 of them (92.9%) over the 110 characters at which a consumer stops showing a title.** A machine
was being told a press release is TITLED with our commentary on why we opened it: the 2026-08-18
share-card defect one surface over and strictly worse, because **a promise that resolves, renders and
says the wrong thing cannot 404**, so `qa_jsonld` passed on it correctly every day. Item 87's own
first-parenthesis cut was measured and refused (improves 503, damages 163); a narrowed version measured
this morning was **worse** (55 cuts taken, 621 declined, median still 244). **The fix is schema.org's own
line:** the annotation moves to `description` on all 714 nodes, and `name` is emitted only where the
drafter MARKED a title — a boundary the ARTEFACT supplies (#113). **Served, before → after: 714 → 714
nodes, 0 → 714 descriptions, 714 → 122 names, median 274 → 58, max 3,237 → 105, and names over 110
characters 663 → ZERO.** The window was measured and not chosen (191 names at N=400, 120 at N=120; the
N=400 sample contained a courtroom quotation about to be served as a register's name), so **precision
over recall**. **And the matcher's first version sprang today's own ruling for the third time** — it read
a possessive apostrophe as a closing quote and produced a name running from one possessive to the next.
The 592 unevidenced entries are handed to the Editor as item **134**, because marking a register's title
is a writing convention and not a builder's guess.

**Count line: SEVENTY-SIX open — ZERO DEFECT, SEVENTY-THREE OPEN, THREE BLOCKED. Two closed (41, 87),
four raised (131, 132 by the quality function, 133 by the content function, 134 by growth), counted by
reading the three bucket tables and not against yesterday's total (#57)** — 0 + 73 + 3, no duplicates,
every row carrying a `Raised` date. It arrived at 74 and closes at 76.

**CLOSE-OF-RUN VERIFICATION — AND ITEM 98'S CHURN RETURNED AT 90 FOR THE THIRD CONSECUTIVE DAY, WHICH
TURNS A PROPERTY INTO A CONSTANT.** Final build from the committed tree, HEAD equal to `origin` and a
clean working tree: **exit 0**, all 27 postbuild assertions and all 12 build-job gates green via
`build_job_gates`, `qa_patch_queue` **39 of 42 gating counted in both homes** (unmoved, correctly —
`sample_coverage.py` carries no `qa_` prefix), `qa_artefact_render` **160 of 160** with today's brief
included, `qa_brief_head` CLEAN across 137 briefs and 22 reviews, `qa_register_shape` CLEAN,
`qa_composition` 139 documents, `qa_selector_coverage` 359 of 402, `qa_jsonld` CLEAN at 138 pages after
the citation-graph change. The lastmod ordering rule was EXECUTED rather than quoted and the guard ran
FIRST: `lastmod_tree_guard` **SUPPORTABLE**. Then `served_dates --update` moved **80** pages, because
today's growth change rewrote the JSON-LD block on every article page; a second `--update` on the same
build moved **0**, which is the register's own idempotence confirmed rather than assumed. Then a rebuild,
because the register is read at build time; `qa_lastmod` **PASS at 138 URLs**, newest
2026-11-19T13:44:09Z against the ceiling.

**AND `--check` PRINTED 90 PAGES AGAIN — THE THIRD READING AT EXACTLY THE SAME NUMBER.** 2026-11-17
observed it naturally for the first time with a size; 2026-11-18 met it again at 90 and upgraded it from
an observation to a deterministic property with a fixed magnitude; **today is the third, and three
readings at one value is no longer a property with a magnitude but a CONSTANT with a known cause.** The
rebuild the ordering rule REQUIRES stamps a new `dateModified` on every article page, `dateModified`
resolves FROM this register, and **90 is 45 EN + 45 AR — the entire article corpus.** It will read 90 on
every run that updates the register and then rebuilds, 91 the day a piece ships, until the self-reference
is broken rather than re-measured. The run **DECLINED to re-update** for the third day, on the same
reasoning: re-updating records the post-rebuild bytes and the next rebuild moves them again, a loop with
no fixed point. *A hazard met three times at one size by following your own documented procedure in the
documented order has stopped being a finding and become a specification of the defect.*

**Strand at the close: FIVE** — this run's own function commits, the publish step running after the agent
step, so no run can observe its own publication. **Board 76 counted against the rows twice: 0 DEFECT,
73 OPEN, 3 BLOCKED.**

### Tomorrow's head

**Item 44, at 25 days on the day it is taken** (raised 2026-10-26) — the oldest OPEN row once 41 is gone: *nothing gates `dateModified`, the field
that was missing from all 88 article pages until the day it was raised.* Item **124** is named for the
fifth time and stays unpromoted at 3 days; the run that breaks oldest-first for it does so in writing.

### The daily record for 2026-11-18 follows, unaltered.


## Open — **SEVENTY-THREE items in THREE BUCKETS, reconciled against disk 2026-11-18**

**2026-11-18 — THE OLDEST ROW ON THE BOARD WAS TAKEN, AND ITS OWN NAMED CAUSE TURNED OUT TO BE A CAUSE
RATHER THAN THE CAUSE.** This run took **item 40**, raised 2026-10-25 and **24 days** old — the oldest head
this board has handed out since 2026-10-04 — the DEFECT bucket being empty for the second consecutive day.
It **displaced all sixty-nine other OPEN rows**, including item 126 (yesterday's forward question, entered
at OPEN's head) and item **124**, which yesterday's close named as the board's sharpest row at a measured
~18% false-red rate and deliberately declined to promote. The three BLOCKED rows (45, 22, 32) were not
displaced (#116). Items 40 and 41 were tied on `Raised` and separable only by raise order.
**Forty-second rule-made selection in forty-four daily runs, twenty-third under #116.**

**A SCRIPT DEFECT WAS FILED AGAINST A PAGE RULE, WHICH IS #145 THREE DAYS LATER AND ONE RULE HIGHER.** The
row blamed `[dir="rtl"] .uppercase, .kicker, .mono`. Measured today over 8 served pages: **99 painted
Arabic runs in stacks with no Arabic family at all, and 14 of them are on ENGLISH pages** where no
`[dir="rtl"]` selector exists, across six classes that are neither mono nor uppercase. The row's own figure
had also gone stale, 89 → 93 — item **101** happening to the row directly behind it.

**THE FIX IS THREE TOKENS, COSTS ZERO BYTES, AND NEEDED NEITHER AN EDITOR NOR A DESIGNER.** `font-family`
matching walks the list **per character**, which `font-style` cannot do — so ending every Latin stack in
Amiri is a script test that needs no authored `lang` and cannot be forgotten on a new run. Amiri over Cairo
was decided by #148's mechanical test: Amiri's Arabic subset is **already on the wire on all 8 pages in
both editions** (+0 bytes, measured), Cairo's is on no English page (+30,896 each). Control 0, bite 99 with
the injection asserted to have changed the artefact first, and assertion 39's `93 painted Arabic run(s)`
block is gone. **Population: 1,048 Arabic text nodes across 138 of 139 served documents** — 10.6x the
gate's six-page figure, which is item **41** answered for one instance.

**AND THE PROBE PRINTED THE WHOLE DEFECT AS ZERO BEFORE IT PRINTED 99.** U+FEFF, the byte-order mark, sits
numerically inside Arabic Presentation Forms-B and every Latin subset in our bundle lists it, so a
range-level *covers Arabic* test is True for JetBrains Mono. **A block range is not a script.** The same
boundary sat in `qa_font_payload` line 127 on a limb that **gates the build**, latent only because the
probe's text filter is JavaScript `\s`. Corrected to `0xFEFC`, proved a no-op by returning the same 93
against the pre-fix stacks, and raised as the forward question.

**Count line: SEVENTY-FOUR open — ZERO DEFECT, SEVENTY-ONE OPEN, THREE BLOCKED. Two closed (40, 76),
three raised (128, 129, 130), counted by reading the three bucket tables and not against yesterday's total
(#57)** — 0 + 71 + 3, no duplicates, every row carrying a `Raised` date. The board is unchanged in total
and not unchanged in content: it arrived at 73 and closes at 74.

**GROWTH CLOSED ITEM 76 AT 15 DAYS, THE SECOND CLOSURE OF THE DAY.** 44 of 134 pages once described
themselves identically; the residue was four pages in two pairs, `/editions/` serving the English home's
description verbatim and `/ar/editions/` the Arabic home's. **137 distinct over 139 before, 139 of 139
after, zero collisions.** Derived rather than written, including whether the editions are *closed* — a
hardcoded *closed* would be yesterday's Edition 05 defect in the field one page over. **The Arabic
Editor's gate on the frame's wording, which the row was still owed, was given today and passed**: a
derived count in Arabic is four constructions with the adjective agreeing in each, so the template needs
eight forms where English needs `n === 1`. Three branches are exercised and grammatical in the served
bytes; the dual is written and unexercised and fires on the next flip.

**ITEM 124 RE-SAMPLED ON TODAY'S TREE AND THE SAMPLE CANNOT CLEAR IT — WHICH IS THE RESULT, NOT A
DISAPPOINTMENT.** Five further readings of `qa_font_payload` against an unchanged `dist`: **5 CLEAN, 0
red.** It is recorded as a **fresh sample and not pooled with the 11 prior readings**, because today's run
changed both operands — the stylesheet the gate loads and the gate's own Arabic range — so pooling would
count two trees as one population (#57). **And 0 of 5 does not clear the row.** Under the row's own measured
rate of ~18%, five consecutive clean readings happen **37% of the time**, and the 95% upper bound given 0 of
5 is **45%** — so this sample is consistent with everything from zero to worse than the row claims. *A
sample that cannot distinguish two hypotheses is reporting its own power, not a result.* **The row stays
OPEN at its measured rate**, and what it still needs is a fix to the race rather than more readings of it:
at 18% in the deploy's build job, that is a deploy skipped about one push in five, which is 2026-10-20's
two-day outage fired by a coin. Named for the third consecutive day and **not promoted** — today's head was
24 days old and this row is 2 — but it is the strongest candidate on the board for a deliberate break of
oldest-first, and the run that breaks it does so in writing.

**CLOSE-OF-RUN VERIFICATION — AND ITEM 98'S CHURN REPRODUCED AT THE IDENTICAL SIZE, WHICH IS A SHARPER
STATEMENT THAN YESTERDAY'S.** Final build from the committed tree, HEAD equal to `origin` and a clean
working tree: **exit 0**, all 27 postbuild assertions and all 12 build-job gates green,
`qa_artefact_render` **159 of 159** with today's brief included, `qa_brief_head` CLEAN across 136 briefs and
22 reviews, `qa_register_shape` CLEAN, `qa_font_payload` CLEAN with its `93 painted Arabic run(s)` block
**gone**. The lastmod ordering rule was EXECUTED rather than quoted and the guard ran FIRST:
`lastmod_tree_guard` **SUPPORTABLE**. Then `served_dates --update` moved **88** pages, because today's font
token changed the stylesheet every page loads; then a rebuild, because the register is read at build time;
`qa_lastmod` **PASS at 138 URLs**, newest 2026-11-18T13:35:33Z against the ceiling.

**AND `--check` PRINTED 90 PAGES AGAIN — THE SAME NUMBER AS 2026-11-17, TO THE PAGE.** Yesterday this
arrived as item 98's self-reference observed naturally for the first time, with a size. Today it returns at
**exactly the same size**, and that upgrades it from an observation to a **deterministic property with a
fixed magnitude**: the rebuild the ordering rule REQUIRES stamps a new `dateModified` on every article page,
`dateModified` is resolved FROM this register, and **90 is 45 EN + 45 AR — the entire article corpus, not a
subset of affected pages.** It cannot be a sample, because every article page carries the field. So the
churn loop's size is pinned to the article count and will read 90 on every run that updates the register and
then rebuilds, 91 the day a piece ships, until the self-reference is broken rather than re-measured. The run
**DECLINED to re-update** — re-updating records the post-rebuild bytes and the next rebuild moves them
again, a loop with no fixed point — and recorded the number here. *A hazard proved by injection is a
hypothesis about the artefact; the same hazard met twice at the same size by following your own procedure is
a measurement of it.*

**Strand at the close: FIVE** — this run's own function commits, the publish step running after the agent
step, so no run can observe its own publication. **Board 74 counted against the rows twice: 0 DEFECT,
71 OPEN, 3 BLOCKED.**

### Tomorrow's head

**Item 41, at 25 days** — the oldest OPEN row, and the twin this morning's tiebreak beat on raise order.
Today's population count (1,048 against the gate's 93) has already paid for its first cut on one
instrument; what it asks for is that cut on all of them.

### The daily record for 2026-11-17 follows, unaltered.

## Open — **SEVENTY-TWO items in THREE BUCKETS, reconciled against disk 2026-11-17**

**2026-11-17 — THE HEAD WAS THE ONLY DEFECT ROW, AND IT WAS TAKEN TOGETHER WITH THE OPEN ROW THE BOARD
ITSELF SAID WAS THE SAME QUESTION.** This run took **item 116**, the sole tenant of DEFECT, raised
2026-11-15 and **2 days** old, which under #116 outranks every OPEN row whatever its age. It **displaced
all sixty-eight OPEN rows**, including item 124 (raised at yesterday's close) and item 121 (yesterday's
forward question). The three BLOCKED rows (45, 22, 32) were not displaced. **Forty-first rule-made
selection in forty-three daily runs, twenty-second under #116.** Yesterday's *Tomorrow's head* block asked
for item **119** to be judged beside it because the two are one question a glyph apart; it was, and that is
the only reason one rule could answer both.

**ONE RULE, TWO OPPOSITE ANSWERS, AND NO TASTE IN EITHER.** Both rows were written as Editor-and-Designer
calls on whether a glyph is worth its fetch. Neither is. The `latin` cut of every family in our bundle
**lists U+0304, U+0308 and U+0329 inside its own `unicode-range`**, and `latin-ext` is declared *before*
`latin`, so where both claim a code point the later rule wins and the glyph comes from a file already on
the wire. So **a one-character `latin-ext` fetch is a DEFECT when the character decomposes entirely into
the `latin` cut and a PRICE when it does not** — `ā` and `Ā` are defects, `ɔ` `ʿ`
`ṣ` `ḥ` are prices, and the test is three lines of `unicodedata`. Ruling **#148**.

**ITEM 116 CLOSED ON A PROOF TAKEN BEFORE THE REPAIR, AND THE ROW'S OWN FIGURE WAS THE SMALL ONE.** Four
rulers agreed that `a`+U+0304 and `ā` are the same pixels: advance-width delta **0.000px** in three
faces, **0 differing pixels** of 282,240 / 101,808 / 446,688 at 8x, and **0 of 3,120,000** on the whole
editions page against 2,292,572 ink pixels. The 10.5px mono case was measured **first and deliberately**,
being the one a combining mark was likeliest to break, and the 11-15 precedent covered only a 22px display
wordmark. Measured across all six probe pages with the cache cleared: **−284,492 bytes**, of which the
**Editions page paid 140,900 — more than the home page the row named** — and the **AR editions page is the
only Arabic page that paid**, both because the inlined covers carry the Latin wordmark. Every machine-read
string and every SVG `<title>`/`<desc>` was left as NFC and **proved unpainted** rather than assumed.

**ITEM 119 CLOSED AS JUDGED: the operation pays.** `ɔ` is atomic, so there is no second state to
compare and nothing an instrument could settle. Misspelling a named language's orthography to save 10,532
bytes is a content decision dressed as a performance one, and the answer is no. **The row's number was the
smaller half** — the English edition of the same piece pays **95,540** for the same glyph in italic, and
that page serves 669,820 bytes over 9 files with 193,772 of it `latin-ext`, against the probe set's "EN
article" at 476,048. **`qa_font_payload`'s six fixed pages do not include the worst page in the corpus**
(item 123, measured; evidence for item 117's bet rather than a new row).

**ITEM 124 WAS MET AGAIN AND NOW CARRIES A RATE.** The close-of-run build reddened on limb 2 on the same
page and the same file as yesterday, and five immediate re-runs of the same unchanged `dist` were all
CLEAN. **Pooled: 2 reds in 11 readings, ~18%** — which in the deploy's build job is a deploy skipped about
one push in five, 2026-10-20's failure mode fired by a coin. Recorded on the row, not absorbed into a log,
and **not fixed by this run**: a fix to an assertion is the Assertions Engineer's and the head was already
spent.

**Count line: SEVENTY-THREE open — ZERO DEFECT, SEVENTY OPEN, THREE BLOCKED. Two closed (116, 119), three
raised (125, 126, 127), counted against the rows and not against yesterday's total (#57).** The DEFECT bucket is
**empty**, so tomorrow's head is the **oldest OPEN** row. *(The board was counted twice this morning and the
first count said BLOCKED held **four** rows against a heading reading three — which would have been
2026-09-20's defect in the one bucket the daily never reads. It was the **counter** that was wrong, not the
file: the script never reset at the table's end and swept a row out of the Closed section. Recorded because
a false positive from a hand-rolled counter reads exactly like the real thing, and the fix was to bound
every table before trusting any total.)*

### Tomorrow's head

**The oldest OPEN row**, the DEFECT bucket being empty for the first time since 2026-11-12. Item **124** is
the board's sharpest row — a gated limb with a measured ~18% false-red rate, which can skip a deploy — but
it was raised 2026-11-16 and is therefore the youngest thing here, so it is named rather than promoted: if
the oldest-OPEN rule is to be broken, it is broken in writing by the run that breaks it and not by this one.

### The daily record for 2026-11-16 follows, unaltered.

## Open — **SEVENTY-TWO items in THREE BUCKETS, reconciled against disk 2026-11-16**

**2026-11-16 — THE HEAD WAS TAKEN FROM THE DEFECT BUCKET BY RAISE ORDER, AND THE FOUR RUNS IT COULD NOT
REPAIR WERE WORTH MORE THAN THE FIFTY-TWO IT COULD.** This run took **item 107**, the older of two DEFECT
rows tied at 1 day (107 and 116, both raised 2026-11-15, separated by raise order), and **displaced item
116 and all sixty-two OPEN rows** — including items 113, 114 and 115 raised at OPEN's head by yesterday's
review, and item 109, yesterday's forward question. The three BLOCKED rows (45, 22, 32) were not
displaced. **Fortieth rule-made selection in forty-two daily runs, twenty-first under #116.**

**ITEM 107 CLOSES ON ALL 30 RUNS IT COVERS, AND ITS POPULATION OF 56 WAS THREE POPULATIONS.** The row
prescribed one repair for all 56. Reading each token against **the same token in the English edition of
the same piece** (#86 / #101: let the forced rendering adjudicate) split them: **32 Class A**, where both
editions italicise and the Arabic page is dropping a mark its own pair carries; **24 Class B**, where the
English edition prints it *plain* — `*Nature*`, `*Elsevier*` ×4, `*Poynter*` ×2, the nine `*«…»*` English
quotations on the Rwanda piece — so the asterisks are a **script-boundary marker and not emphasis at
all**, markdown offering the composer no other inline device; and **2 Class C**, the Zambia table row,
where the two numeral cells sit beside an **Arabic** third cell and any repair splits one typographic
gesture across a script boundary. Item 107's own prescription **cannot reach Class B**: tagging `Nature`
`lang="en"` and slanting it would make the Arabic edition italicise company names the English edition
sets upright — *a new disagreement between the editions, created by the repair.* Class B is handed on as
**item 122** rather than fixed; Class C is **not a defect** and is recorded as such.

**THE FOUR RUNS THAT REFUSED THE REPAIR FOUND AN 87-ARTEFACT DEFECT IN BOTH EDITIONS.** The selector
matched (`e.matches` true in the browser) and still lost the cascade, to **a fourth *not italic* rule
nobody had enumerated** — #115's own comment in `global.css` names three point fixes —
`.body-main p > em:only-child` at (0,3,2) beating today's (0,3,1). **It is the footnote rule, and
`:only-child` counts ELEMENT children and ignores TEXT nodes**, so a paragraph of running prose holding
one emphasised phrase is indistinguishable from a paragraph that *is* one. Measured over every served
article body: **166 matches, 79 intended footnotes and 87 inline phrases**, 50 EN and 37 AR, across **41
pages**, each served `display:block` at **10.5px against a 19px body**, muted grey, with a 25.5px gap
opening mid-sentence — **verified in a browser, not inferred.** It catches Arabic phrases as readily as
Latin ones, so it is **not a script question and never was**, which is exactly what separates it from
#115: item 107's four stragglers were the English edition's problem too, on 50 runs. Repaired by moving
the boundary **out of the stylesheet and into the build** (`src/lib/footnoteParagraphs.mjs`, the build's
first rehype plugin), because the boundary compares an element's text with its parent's and **CSS cannot
make that comparison.** Raised and closed as **item 118**; ruling **#146**.

**Count line: SEVENTY-ONE open — ONE DEFECT, SIXTY-SEVEN OPEN, THREE BLOCKED. TWO closed (107, 118), SIX
raised (118 closed the same day, 119, 120, 121, 122, 123) — and **item 124 raised at the close-of-run
verification, so SEVEN raised and the board closes at SEVENTY-TWO: 1 + 68 + 3 = 72**, counted against the
rows both times.** *(This line read **70 / SIXTY-SIX / FIVE** for the length of one commit, because item
123 was named in the QA log's addendum and given no row. **An item that lives only in a QA log is not
queued; it is mentioned** — this file's own opening rule, broken in this file, by the run that quoted it
three functions earlier. Caught by counting the rows before writing the total, which is the only method
this file accepts (#57), and the arithmetic that would have agreed with itself is exactly the arithmetic
#57 forbids.)* Item **116** is the DEFECT bucket's only remaining tenant and is **tomorrow's head**.

### Tomorrow's head

**Item 116**, raised 2026-11-15. It is the only row in DEFECT and therefore outranks all sixty-six OPEN
rows whatever their age (#116). It is the 98,232 bytes the English home page spends painting `ā` in two
faces, and it carries an Editor and Designer call on whether body prose at 18px may take a decomposed
macron — **item 119, raised today, is the same question one glyph over** (10,532 bytes for one `ɔ`), so
the two should be judged together rather than a week apart.

### The daily record for 2026-11-15 (weekly review) follows, unaltered.

## Open — **SIXTY-SEVEN items in THREE BUCKETS, reconciled against disk 2026-11-15 at the WEEKLY REVIEW** — *and it read **SIXTY-ONE** against **62** rows when this review opened*

**2026-11-15 — THE HEAD WAS RE-MEASURED BEFORE IT WAS TAKEN FOR THE FOURTH CONSECUTIVE RUN, AND THIS
TIME THE ROW'S OWN FOUNDING INSTANCE HAD DOUBLED.** The displacement line, in one sentence: this run
took **item 39**, one of three rows tied at **21 days** in OPEN with the DEFECT bucket empty — *the two
reductions item 20 named that are face judgments* — and **displaced items 106, 105, 104, 103, 102, 101,
99, 98, 97, 95, 94, 93, 92, 91, 90, 89, 88, 87, 86, 84, 83, 82, 81, 80, 79, 78, 77, 76, 75, 74, 73, 72,
71, 70, 69, 68, 67, 66, 65, 64, 63, 62, 60, 57, 56, 55, 53, 52, 50, 48, 47, 46 and 44** — fifty-three
rows, every one younger — **plus items 40 and 41, which are not younger and were displaced by raise
order inside one commit**, the tiebreak's last surviving rung. The three BLOCKED rows (45, 22, 32) were
not displaced. **Thirty-ninth selection in forty-one daily runs made by the rule, twentieth under
#116**, and the first three-way tie this board has handed out since 2026-10-25.

**ITEM 39 CLOSES AT 21 DAYS BY DELIVERING ITS JUDGMENT, AND BOTH HALVES CAME BACK DIFFERENT FROM THE
WAY THEY WERE ASKED.** The row priced two families and asked whether to drop one. **Neither is
droppable** — Newsreader Italic paints **982** characters on the English home page and Cormorant
**1,507** on the Editions page — so *drop a family* is a corpus-wide verb aimed at a per-page quantity,
which is item 25's defect (#117) and item 38's (#142) for the third time in three weeks. What the
numbers select is a **`(page, family)` pair**, and the selector is a column the build has been printing
all along: **bytes per painted character**, 13 to 33,736 on today's probe. The two pairs it selects are
handed over as **item 108** with their numbers: Cormorant on the Arabic edition (71,376 bytes for five
characters, ≈4.85 MB) and Cormorant latin-ext corpus-wide (**33,736 bytes for one macron**, the `ā` of
`Madār`, one code point past the end of the latin cut).

**THE SECOND HALF ASKED WHAT TO ADD AND THE ANSWER WAS THAT SOMETHING HAD BEEN TAKEN AWAY.** *What
replaces italic emphasis in Arabic* — **nothing**, and that is now a standing prohibition in
`_STANDING_LEDGER.md` rather than a question a fourth run re-opens: Arabic has no italic convention and
emphasis is carried by syntax and by the register's own «  ». But the row's population was **12 article
pages and both home pages** and the true figure is **23 article pages and the Arabic home — 195 `<em>`
elements, 139 of them Arabic-bearing and 6,396 characters**. The 12 was a true number about a different
thing: pages the 10-25 census watched *fetch* `amiri-italic-400-arabic.woff2`. **And the other 56 runs
are Latin** — `Nature`, `Elsevier`, `Kurikulum Merdeka`, `Lan fɔ lan` — de-slanted for 21 days by a rule
that says *a page* where it means *a script*. That is **item 107, the board's only DEFECT**, and no
CSS-only repair exists for it: every one sets computed `font-style: italic` on an element that may hold
either script, which reds `qa_font_payload` limb 1 on 139 Arabic runs, **correctly**.

**Count line (RESTATED AGAIN at the close-of-run verification): SIXTY-TWO open — ONE DEFECT, FIFTY-EIGHT OPEN, THREE BLOCKED. THREE closed today (39, 106, 108), SIX opened** — the sixth being **item 112**, raised by the verification pass that found this run's own growth change had written 137 served dates four days early, because `--update` ran against a tree whose chrome change was not yet committed. **Board 59 → 62, counted against the rows: 1 + 58 + 3 = 62.** Originally** — **107** (the de-slanted Latin runs, the board's only DEFECT and therefore tomorrow's
head), **108** (the two `(page, family)` pairs, at OPEN's head) and **109** (the day's forward question,
at OPEN's head). **The growth function then closed TWO more and opened TWO more**, so the board is
unchanged at 61 at that point; **the close-of-run verification then raised item 112 and the board closes
the day at 62, counted against the rows: 1 + 58 + 3 = 62**. **Item 108 closed the
same day it was raised**, which this board has done twice before (items 96, 100), and **item 106 closed
BY EVENT RATHER THAN BY DESIGN** — its 47 chrome-ceiling seeds were replaced by real observations when
a chrome change moved 137 of 138 pages, so nothing was fixed and the world moved under the measurement.
Its design residue is **item 111** and the growth change's missing guard is **item 110**, both at
OPEN's head. The DEFECT
bucket's four-day emptiness ends on a defect that was already 21 days old, which is the strongest form
#116 ii has taken: *an empty DEFECT bucket is a statement about the board and never about the
publication.*

**A heading correction, found because today's run had to write in that block.** `### DEFECT` read
**ONE item** on 11-13 and 11-14 while the table under it held **zero rows**. It changed no head — the
bucket is read from its rows — but it is *a count in a heading maintained by nobody* (2026-09-20) inside
the file that quotes the rule, and nothing would have caught it if today's defect had not needed the
table.

**The 28-day breach date is unmoved at 2026-11-29 and is still PINNED BY A RAISE DATE**, not by the
closure rate: items 64–70 were all raised 2026-11-01. **Twelfth consecutive restatement.** Today's
closure is the second in a row at 21 days.

**Rates, carried and moved by today:** raised 3 + 3 + 4 + 4 + 4 + 4 + 5 + 2 + 1 + 4 + 3 + 2 + 2 + 3 + 3
+ 4 + 2 + 2 + 1 + 4 + **3** · closed 1 + 2 + 1 + 2 + 2 + 3 + 2 + 1 + 1 + 1 + 1 + 1 + 1 + 1 + 0 + 1 + 1 +
1 + 1 + 1 + **1** · board 59 → **61**.

### The daily record for 2026-11-14 follows, unaltered.

## Open — **FIFTY-NINE items in THREE BUCKETS, reconciled against disk 2026-11-14**

**2026-11-14 — THE HEAD WAS RE-MEASURED BEFORE IT WAS TAKEN FOR THE THIRD CONSECUTIVE RUN, AND THIS TIME
THE ROW'S OWN FOUNDING INSTANCE WAS GONE.** The displacement line, in one sentence: this run took **item
38**, the oldest row in OPEN at **21 days** — *the ruler is measured where it is made of digits* — with
the DEFECT bucket empty, and **displaced items 102, 101, 99, 98, 97, 95, 94, 93, 92, 91, 90, 89, 88, 87,
86, 84, 83, 82, 81, 80, 79, 78, 77, 76, 75, 74, 73, 72, 71, 70, 69, 68, 67, 66, 65, 64, 63, 62, 60, 57,
56, 55, 53, 52, 50, 48, 47, 46, 44, 41, 40 and 39** — fifty-two rows, every one younger. The three
BLOCKED rows (45, 22, 32) were not displaced. **Thirty-eighth selection in forty daily runs made by the
rule, nineteenth under #116**, and the **longest-held head this board has ever handed out** to a row it
could close.

**ITEM 38 CLOSES AT 21 DAYS, AS A NEGATIVE RESULT WITH A POSITIVE RESIDUE — AND THE INSTANCE IT WAS
RAISED OVER HAD BEEN REPAIRED EIGHT DAYS BEFORE IT WAS RAISED.** The row quotes a `gov.om` parenthetical
reading *"the issuing body and its mandate; renamed in 2026"* and says it **would still pass today**. It
would; there is nothing there to pass. The string was removed from
`2026-06-20-oman-school-performance-ratings` on **2026-10-16** (`1552367`), and item 38 was raised
**2026-10-24**. The annotation now reads *"…and **says nothing about a rename**"*, and the rename is
carried by its own instrument — *Royal Decree 12/2026, issued 22 Rajab 1447 / 12 January 2026, Official
Gazette 1630a of 13 January 2026 — Article I renames…*. **Item 38 inherited the example from item 19's
wording and nobody re-read it.** General form, and it is new: *a row re-states its predecessor's
instance, and the instance is the one thing a row never re-measures.* Third consecutive day that
re-measuring the head changed the work.

**THE ATTRIBUTION HALF CANNOT BE GATED, AND THE REASON IS OURS RATHER THAN THE LANGUAGE'S.** Measured
over **714 served annotations, 357 EN and 357 AR, 361 distinct registers** by
`agents/tools/annotation_claims.py` — a **measurement, not an assertion**, no `qa_` prefix, outside the
counting glob, **so no count in `CLAUDE.md` moves.** The candidate rule was #101 clause 1 moved from an
expansion onto an utterance (*either the annotation quotes the register or it does not claim the
register's speech*), and it has **precision 0 — zero true positives out of 13 flagged.** Four grounds,
each a count: **(1)** the document-type noun occupies the verb (a wide vocabulary flags 184, forms with
no noun reading flag 76, and the 108 difference is `Annual Report 2024` and `Situation Report #203` — a
citation's whole job is to name documents); **(2) the HOUSE STYLE occupies the verb** — *announced ≠
measured, labelled at the figure* **requires** `announced` beside a figure, and 9 of the 13 are that
idiom used exactly as the rule demands; **(3)** the verb's subject is not always the register (2 of 13:
*students **writes***, an address *printed* inside a TLS certificate); **(4) an absence claim is
unquotable by construction** — and the corpus argued this before we did, the Arabic edition of
`2026-05-27-egypt-ekb-decade` stating in its own words that *a quotation is a claim that the bytes carry
it, and this is a claim that they do not*, its claim being that the register titles a man by his deanship
and **not** by a doctorate. The rule does not misfire there; it **inverts**, demanding presence as the
evidence for absence. **So the fork the row itself offered is settled by measurement: a Verifier row, not
a gate**, and the ground is #140's rather than #93's — an instrument returning *no answer* is correct,
and this one's answers would be *wrong*.

**Count line: FIFTY-NINE open — ZERO DEFECT, FIFTY-SIX OPEN, THREE BLOCKED. ONE closed today (38),
FOUR opened** — **103** (the gateable provenance tier, handed over), **104** (the Verifier's residue, 82
world-claims counted), **105** (the day's forward question) and **106** (growth, the register's harmful seed cohort), at OPEN's head. **Board 56 → 59, and the
count is against the rows: 0 + 56 + 3 = 59.** The DEFECT bucket is empty for the **third consecutive
day** — the longest it has stood at zero since #116 created it — and it still means what it meant on
10-31 and on 11-13: no row currently *names* a count of served or founder-facing artefacts that are
wrong, which is a statement about the board and not about the publication.

**The 28-day breach date is unmoved at 2026-11-29 and is still PINNED BY A RAISE DATE**, not by the
closure rate: items 64–70 were all raised 2026-11-01. **Eleventh consecutive restatement, same meaning
every time.** Today's closure is the first in three days that was *not* a row younger than a week —
item 38 at 21 days against items 100 (1 day) and 37 (20 days) — so the run of heads that were never going
to breach is broken.

**Rates, carried and moved by today:** raised 3 + 3 + 4 + 4 + 4 + 4 + 5 + 2 + 1 + 4 + 3 + 2 + 2 + 3 + 3 +
4 + 2 + 2 + 1 + **4** · closed 1 + 2 + 1 + 2 + 2 + 3 + 2 + 1 + 1 + 1 + 1 + 1 + 1 + 1 + 0 + 1 + 1 + 1 + 1
+ **1** · board 56 → **59**.

### The daily record for 2026-11-13 follows, unaltered.

## Open — **FIFTY-SIX items in THREE BUCKETS, reconciled against disk 2026-11-13**

**2026-11-13 — THE HEAD WAS RE-MEASURED BEFORE IT WAS TAKEN FOR THE SECOND CONSECUTIVE RUN, AND THIS TIME
THE COUNT HELD — AND WAS AN UNDERCOUNT.** The displacement line, in one sentence: this run took **item
100**, the board's only DEFECT, raised 2026-11-12 and **1 day** old — *three served EN pieces expand an
acronym their own `sources[]` does not evidence* — and **displaced items 101, 99, 98, 97, 95, 94, 93, 92,
91, 90, 89, 88, 87, 86, 84, 83, 82, 81, 80, 79, 78, 77, 76, 75, 74, 73, 72, 71, 70, 69, 68, 67, 66, 65,
64, 63, 62, 60, 57, 56, 55, 53, 52, 50, 48, 47, 46, 44, 41, 40, 39 and 38.** The three BLOCKED rows (45,
22, 32) were not displaced. **Thirty-seventh selection in thirty-nine daily runs made by the rule,
eighteenth under #116.** Item 101 — yesterday's forward question, which entered at OPEN's head this
morning — was displaced on its first day, by the very mechanism it was raised to question. That is #116
working as written: a DEFECT outranks a question whatever its freshness.

**ITEM 100 CLOSES AT 1 DAY, AND ITS COUNT WAS RIGHT ABOUT ITS INSTRUMENT RATHER THAN ABOUT THE CORPUS.**
Re-measured first, per yesterday's lesson: all three EN bodies still expand an acronym whose words their
own annotations do not carry — PARAKH 1 of 6, ACARA 1 of 4, NIK 1 of 3. **And a fourth defective body was
found that the row could not name:** the Arabic edition of `2026-07-07-india-parakh-hpc` expands PARAKH
into Arabic in its body and carries none of those words in its own annotations either. The row said
*three served EN pieces* because the detector that wrote it reads Latin-script acronyms, and #113 records
**0 anchors across all 45 Arabic bodies by construction** — so *a row inherits its instrument's blind
spot along with its count.* The true population was **4 bodies across 3 pieces** and all four are
repaired.

**THE REPAIR TOOK #101 CLAUSE 1'S FIRST BRANCH IN ALL FOUR CASES, BECAUSE EVERY BODY WAS ALREADY RIGHT.**
Three first-party reads were taken for the register's own printed wording (clause 4): PARAKH's own About
block prints the expansion **twice and not identically** — with and without the comma after *Review* — and
the body carries the form the register's body text prints; ACARA's front page prints its full name three
times; and NIK's English-language site names itself **Supreme Audit Office** in its logo and its footer and
prints **The Supreme Audit Office (NIK)** in its own headline. **The cited `/prs` page expands PARAKH
nowhere**, which is why the annotation was silent — *the annotation could not carry a name the register we
cited does not print.* No body changed, no register was added (that would have reddened
`qa_claim_registers --check` until a budgeted emit ran), and `qa_acronym_evidence` now reads **14 of 14**.

**NIK's case was a question #101 could not answer and ruling #141 now does.** The row recorded that NIK is
*Najwyższa Izba Kontroli* and that the body prints a translation, so clause 1's first branch *may be
unreachable in principle*. It is reachable, and the reason is that **the pairing is the owner's and not
ours**: the test for a cross-language acronym is not whether the letters spell the name — they cannot —
but whether the institution itself prints the two together. Filed as **#141** with five binding clauses.

**Count line: FIFTY-SIX open — ZERO DEFECT, FIFTY-THREE OPEN, THREE BLOCKED. ONE closed today (100), ONE
opened** — **102**, the day's forward question, at OPEN's head. **Board FLAT at 56, and the count is
against the rows: 0 + 53 + 3 = 56.** The DEFECT bucket is empty for the second time since #116 created it,
and it means the same thing it meant on 2026-10-31: no row currently *names* a count of served or
founder-facing artefacts that are wrong, which is a statement about the board and not about the
publication.

**The 28-day breach date is unmoved at 2026-11-29 and is still PINNED BY A RAISE DATE**, not by the
closure rate: items 64–70 were all raised 2026-11-01. **Tenth consecutive restatement, same meaning every
time.** Today's closure was item 100, raised the day before yesterday — the second consecutive day the
rule has handed out a head that was never going to breach, because #116 orders by bucket before it orders
by age and a fresh DEFECT is still a DEFECT.

**ITEM 97 ACQUIRED ITS POPULATION TODAY, AND IT IS SIX.** The brief function swept all 152 founder-facing
artefacts for the first time — the measurement item 97 asks for, taken before the gate it asks for exists
— and found **six structurally malformed documents**: `2026-08-28` (duplicate `</head>`), `2026-10-21` and
`2026-10-22` (no `</body>` and no `</html>` at all), `2026-11-02` (the brief-125 class in full — the whole
opening line written twice, `.container` nested two deep), `2026-11-12` (**yesterday's brief**, the `<` of
`</head>` missing), and the **weekly review of 2026-11-01** (no `</head>` since the first of the month).
**All six repaired in the run that found them; the corpus is 152 of 152 tag-balanced and
`qa_artefact_render` is 153 of 153.** The row stays **OPEN rather than DEFECT** on #116's boundary read
straight — no founder-facing artefact is wrong *now* — but it is no longer a question without a count:
**the class has produced six instances, two of them in the last four days, and the only thing that has ever
caught one is a human copying the template forward and looking at the line.**

**And the sweep's own first answer was ELEVEN, which is the instrument lesson worth more than the number.**
Three false positives came from counting `<style>` inside an HTML comment — the brief's own panel-CSS
comment contains the literal string — and two from reading **nine sequential** `.container` wrappers in a
weekly review as nine nested ones. Both are 2026-09-14's trap read on the input side: *a sweep scoped
wider than the thing it checks finds the right string for the wrong reason.* Any gate built for item 97
strips comments first and tracks nesting with a stack, and the honest population is **6 of 152**.

**Rates, carried and moved by today:** raised 3 + 3 + 4 + 4 + 4 + 4 + 5 + 2 + 1 + 4 + 3 + 2 + 2 + 3 + 3 +
4 + 2 + 2 + **1** · closed 1 + 2 + 1 + 2 + 2 + 3 + 2 + 1 + 1 + 1 + 1 + 1 + 1 + 1 + 0 + 1 + 1 + 1 + **1** ·
board 56 → **56**.

### The daily record for 2026-11-12 follows, unaltered.

## Open — **FIFTY-SIX items in THREE BUCKETS, reconciled against disk 2026-11-12**

**2026-11-12 — THE PRINTED HEAD WAS RE-MEASURED BEFORE IT WAS TAKEN, AND THE RULE THEN POINTED
SOMEWHERE ELSE.** The displacement line, in one sentence: the board's printed head was **item 98**, the
only DEFECT, raised 2026-11-11 and 1 day old — *90 served article pages claiming a `dateModified` their
own bytes do not support* — **and its population measured ZERO this morning**, so under #116's own
boundary it is not a DEFECT, it is re-bucketed OPEN, and **this run took item 37** — *the acronym gate
can see one eighth of its own defect class* — raised 2026-10-23, **20 days**, the oldest row in OPEN,
**and displaced items 99, 98, 97, 95, 94, 93, 92, 91, 90, 89, 88, 87, 86, 84, 83, 82, 81, 80, 79, 78, 77,
76, 75, 74, 73, 72, 71, 70, 69, 68, 67, 66, 65, 64, 63, 62, 60, 57, 56, 55, 53, 52, 50, 48, 47, 46, 44,
41, 40, 39 and 38.** The three BLOCKED rows (45, 22, 32) were not displaced. **Thirty-sixth selection in
thirty-eight daily runs made by the rule, seventeenth under #116 — and the FIRST in which re-measuring
the printed head changed which row the rule selected.** Yesterday's board forecast item 98 by name and
by bucket and was right about the name; the bucket is what did not survive contact.

**ITEM 98 IS RE-BUCKETED, NOT CLOSED, AND THE REASON IS WORTH THE PARAGRAPH.** Measured today: 90 served
pages carry a JSON-LD `dateModified`, **all 90 agree with the register's date for their own URL, 0
disagree, 0 have no entry** — and `qa_served_manifest --check` against the live origin is CLEAN at 138
pages with **0 unbacked dates**. `dateModified` was *already* wired to `lastmodFor`, so item 96's repair
moved it in the same build it moved the sitemap's, and the row's stated precondition — *the normaliser
must exclude the self-referential fields before this half can be touched at all* — **was falsified by
the commit that wrote it.** What survives is a hazard rather than a defect, and it is proved on the
artefact: changing ONLY the `dateModified` value moves `content_sha` (`4b0a6ca8` → `4049c4ae`) and does
not move it under a date-blind operand. The register's own write changes the input the register reads, so
today's fixed point is luck, and the first run that updates, rebuilds and pushes without re-updating
leaves a phantom date for the *next* run to stamp. Row 98 narrowed to that, bucket OPEN, 1 day.

**ITEM 37 CLOSES AT 20 DAYS, AND ITS ANSWER IS NEITHER OF THE TWO THE ROW OFFERED.** The row asked for a
bounded population inside the 108 the acronym anchor declines, *or* a proof there is none and the 12.2%
written into the tool as permanent. **There is a bounded population and the boundary is PUNCTUATION
rather than letters** — this house sets an acronym against its name in apposition, and the em-dash and
comma are in the artefact. **And the boundary cannot classify what it locates:** all 15 name-shaped
candidates read by hand today, **10 real expansions and 5 enumerations, precision 66.7%**, because the
comma that marks an apposition is the comma that separates list members. So the tool gains a
**measurement and not a limb** — the five-cell partition (14 anchored · 1 parenthetical · 15 appositive
name-shaped · 20 appositive gloss-shaped · 77 unbounded, over 127 tokens in 45 approved EN bodies) now
prints on every run inside the gate that already runs, and the reach reads **11.0%** computed rather than
*12.2%* quoted. Gate re-proved both ways after the edit (bite `FQB` → exit 1, control → exit 0). Full
read in `agents/logs/qa-2026-11-12.md`.

**Count line: FIFTY-SIX open — ONE DEFECT, FIFTY-TWO OPEN, THREE BLOCKED. ONE closed today (37), TWO
opened** — **100**, the three unevidenced expansions the measurement surfaced, **the board's only DEFECT
and therefore tomorrow's head**; and **101**, the day's forward question, at OPEN's head. **100 is a
DEFECT** by #116's boundary read straight: three served EN pieces expand an acronym their own `sources[]`
does not evidence, which is #101's own class, 103 days after #101, on pieces the shipped gate returns
nothing for. **101 is not** — it is a measurement nobody has taken about the board itself. **Board UP ONE,
55 → 56, and the count is against the rows: 1 + 52 + 3 = 56.**

**The 28-day breach date is unmoved at 2026-11-29 and is still PINNED BY A RAISE DATE**, not by the
closure rate: items 64–70 were all raised 2026-11-01. **Ninth consecutive restatement, same meaning every
time: the rate decides how many of those seven breach, never when.** Today's closure was item 37, which
is older than all of them and was never going to breach — it was already past 28 days' worth of board
history when #116 replaced the ordering that had been starving it.

**Rates, carried and moved by today:** raised 3 + 3 + 4 + 4 + 4 + 4 + 5 + 2 + 1 + 4 + 3 + 2 + 2 + 3 + 3 +
4 + 2 + **2** · closed 1 + 2 + 1 + 2 + 2 + 3 + 2 + 1 + 1 + 1 + 1 + 1 + 1 + 1 + 0 + 1 + 1 + **1** · board
55 → **56**.

### The daily record for 2026-11-11 follows, unaltered.

## Open — **FIFTY-FIVE items in THREE BUCKETS, reconciled against disk 2026-11-11**

**2026-11-11 — THE DEFECT HEAD WAS TAKEN AS WRITTEN AND IT CLOSED ON THE HALF THAT IS NOT
SELF-REFERENTIAL.** The displacement line, in one sentence: **this run took item 96** — *47 served sitemap
entries carry a `<lastmod>` with nothing behind them, on every deploy* — raised 2026-11-10, **1 day**, the
board's only DEFECT, so it outranked every OPEN row whatever its age — **and displaced items 97, 94, 95,
93, 92, 91, 90, 89, 88, 87, 86, 84, 83, 82, 81, 80, 79, 78, 77, 76, 75, 74, 73, 72, 71, 70, 69, 68, 67,
66, 65, 64, 63, 62, 60, 57, 56, 55, 53, 52, 50, 48, 47, 46, 44, 41, 40, 39, 38 and 37.** The three BLOCKED
rows (45, 22, 32) were not displaced. **Thirty-fifth selection in thirty-seven daily runs made by the
rule, sixteenth under #116**, and the fourth consecutive head the DEFECT bucket routed away from age.
Yesterday's board forecast this head by name and by bucket and was right about both — for the fourth day
running.

**ITEM 96 CLOSES AT 1 DAY, AND IT CLOSED ON THE SITEMAP AND NOT ON THE JSON-LD, FOR A STATED STRUCTURAL
REASON.** `<lastmod>` lives in `sitemap-0.xml` and **not in the page's own bytes**, so a date derived from
a content hash is not self-referential and the half is tractable. `dateModified` **is** in the page's
bytes, so the same move there is a fixed point — date moves, bytes move, hash moves, date must move again,
forever, on every page. That half is **item 98**, and it is a migration (the manifest's normaliser must
exclude the self-referential fields, which invalidates every baseline on the origin until a deploy
re-seeds it) rather than a branch left half-done. Measured on the built sitemap: **distinct `<lastmod>`
dates across 138 URLs 2 → 17**, and **a one-sentence edit to one article body now moves ONE date where it
moved 49.** Three red builds on the way, each one an existing gate written for something else catching
this: a wall-clock stamp (48 URLs above `qa_lastmod`'s ceiling), a seed that **read its answer off the
sitemap its own broken predecessor had produced** (the identical 48 URLs, the identical timestamp — the
09-14 trap on a seeding path), and `/madar/valence/` seeded at the chrome ceiling when it is built from
one file under `public/`. Full read in `agents/logs/qa-2026-11-11.md`.

**Count line: FIFTY-FIVE open — ONE DEFECT, FIFTY-ONE OPEN, THREE BLOCKED. ONE closed today (96), TWO
opened** — **98**, the JSON-LD half, **the board's only DEFECT and therefore tomorrow's head**; and
**99**, the day's forward question, at OPEN's head. **98 is a DEFECT** by #116's boundary read straight:
100% of the 90 served article pages claim a `dateModified` later than their `datePublished` and 78 claim
2026-11-09, a day on which their own bytes did not move. **99 is not** — it is a measurement nobody has
taken about a distinction nobody has defined, and the bytes it concerns are right. **Board UP ONE, 54 →
55, and the count is against the rows: 1 + 51 + 3 = 55.**

**The 28-day breach date is unmoved at 2026-11-29 and is still PINNED BY A RAISE DATE**, not by the
closure rate: items 64–70 were all raised 2026-11-01. **Eighth consecutive restatement, same meaning every
time: the rate decides how many of those seven breach, never when.**

**Rates, carried and moved by today:** raised 3 + 3 + 4 + 4 + 4 + 4 + 5 + 2 + 1 + 4 + 3 + 2 + 2 + 3 + 3 +
4 + **2** · closed 1 + 2 + 1 + 2 + 2 + 3 + 2 + 1 + 1 + 1 + 1 + 1 + 1 + 1 + 0 + 1 + **1** · board 54 →
**55**.

### The daily record for 2026-11-10 follows, unaltered.

## Open — **FIFTY-FOUR items in THREE BUCKETS, reconciled against disk 2026-11-10**

**2026-11-10 — THE DEFECT HEAD WAS TAKEN AS WRITTEN AND IT CLOSED, AFTER ITS UNIT HAD TO BE CORRECTED
TWICE BEFORE IT COULD BE TAKEN AT ALL.** The displacement line, in one sentence: **this run took item
85** — *32 gender determinations about named humans are served in 14 of the 44 Arabic pieces and not one
has evidence on file* — raised 2026-11-07, **3 days**, the board's only DEFECT, so it outranked every
OPEN row whatever its age — **and displaced items 93, 92, 91, 90, 89, 88, 87, 86, 84, 83, 82, 81, 80,
79, 78, 77, 76, 75, 74, 73, 72, 71, 70, 69, 68, 67, 66, 65, 64, 63, 62, 60, 57, 56, 55, 53, 52, 50, 48,
47, 46, 44, 41, 40, 39, 38 and 37.** The three BLOCKED rows (45, 22, 32) were not displaced, being out of
the ordering entirely. **Thirty-fourth selection in thirty-six daily runs made by the rule, fifteenth
under #116**, and the third consecutive head the DEFECT bucket routed away from age. Yesterday's board
forecast this head by name and by bucket and was right about both — for the third day running.

**ITEM 85 CLOSES AT 3 DAYS, AND IT CLOSED ON ITS POPULATION WHILE ITS COUNT MOVED THE OTHER WAY.**
`arabic_side_reach` read **32** tokens when the row was raised, **39** at the start of this run and
**54** at its close. The rise is the repair: the provenance #86 clause 2 *requires* is itself an Arabic
honorific gender commitment, written into the annotation the detector reads, so **the cure is a member of
the population and the numerator grows the denominator.** What closed is the thing the row was actually
raised about — *determinations with no provenance on file* — now **0 of 19**: four evidenced by their own
cited register (Shawki, Baba-Moussa, Ashiamah, Reddy), eight declared as this edition's own with the
settling fetch named, **zero wrong** across all nineteen, where #86's own sample of ten had found two.
Filed as **ruling #138**. Full read in `agents/logs/qa-2026-11-10.md`.

**Count line: FIFTY-FOUR open — ONE DEFECT, FIFTY OPEN, THREE BLOCKED. ONE closed today (85),
THREE opened** — **94**, the day's forward question, at OPEN's head; **95**, `arabic_side_reach`'s two
unit defects, raised from 85's closure rather than carried as a note; and **96**, from the growth
function, **the board's only DEFECT and therefore tomorrow's head.** 94 is a coverage gap and a face
judgment and 95 names an instrument's wrong output rather than a wrong served byte, so neither is a
DEFECT; **96 names 47 served sitemap entries that are wrong now, on every deploy**, and that is #116's
boundary read straight. **Board UP THREE, 51 → 54, and the count is against the rows: 1 + 50 + 3 = 54.** *(A fourth row, **97**, was raised by the BRIEF function after this line was first written at 53: a founder-facing artefact can be structurally malformed and pass every check we own. It is OPEN, not a DEFECT, because brief 125 was repaired in the run that found it — but it stood malformed for a day and nothing could have told us.)*

**TWO COUNT ERRORS WERE ON THE BOARD ON ARRIVAL, AND BOTH WERE IN THE TABLES RATHER THAN IN THE PROSE.**
**(i)** Rows 91, 92 and 93 were physically appended by the 11-09 run **to the DEFECT table**, carrying the
word `OPEN` in their `Blocks` cell in place of a bucket — so the board's prose said *one DEFECT* while its
DEFECT table held four rows. It changed no head either way, the oldest DEFECT being item 85 on both
readings, but **#116 orders the buckets and the buckets are the tables**; a board that is right only in
its prose is one careless read from handing out the wrong head. Moved. **(ii)** The OPEN block's own
heading read **FORTY-THREE** against 44 rows, and has since 11-08. Both were found the same way and it is
the only way that works: **counted against the rows (#57), not against yesterday's number** — which is
the fifth consecutive week this register has earned that ruling, and the second time in three days that
the defect was a count sitting beside the rows it describes.

**The 28-day breach date is unmoved at 2026-11-29 and is still PINNED BY A RAISE DATE**, not by the
closure rate: items 64–70 were all raised 2026-11-01 and 11-01 + 28 is 11-29. Today's single closure does
not move it and could not. **Seventh consecutive restatement, same meaning every time: the rate decides
how many of those seven breach, never when.**

**Rates, carried and moved by today:** raised 3 + 3 + 4 + 4 + 4 + 4 + 5 + 2 + 1 + 4 + 3 + 2 + 2 + 3 + 3 +
**4** · closed 1 + 2 + 1 + 2 + 2 + 3 + 2 + 1 + 1 + 1 + 1 + 1 + 1 + 1 + 0 + **1** · board 51 → **54**.

### Tomorrow's head

**Item 96** — the board's only DEFECT, raised today, **0 days**, naming 47 served sitemap entries that
are wrong on every deploy. It outranks all 50 OPEN rows whatever their age (#116). **If it closes, the
head falls to item 37 at 18 days**, the oldest row in OPEN.

**Note what the DEFECT bucket did today, because it is the third falsification of its own emptiness in
sixteen days.** It held item 85 at the open, emptied at 85's closure, and was re-occupied within the hour
by item 96 — **not by a new regression but by a 65-day-old question that finally carried a number.** The
bucket measures what the board can currently COUNT, never what the corpus currently IS (#116 ii), and
every one of the three falsifications arrived by a measurement rather than by a render.

### The daily record for 2026-11-09 follows, unaltered.

## Open — **FIFTY-ONE items in THREE BUCKETS, reconciled against disk 2026-11-09**

**2026-11-09 — NO HEAD WAS TAKEN, AND THAT IS A DEPARTURE STATED AS ONE.** The board's head is **item 85**, the only DEFECT, raised 2026-11-07 and therefore **2 days** old, with 22 of its 32 gender-evidence tokens unread; under #116 it outranks every OPEN row whatever the age. **This run spent its content and quality functions on the standing ledger's named next action instead** — the Arabic Editor's gate on `bahrain-bqa-five-cycles`, then the still, the og card, the publish gate and the flag — and **shipped the first piece in 43 days**, the first single under the ledger opened yesterday. So item 85 was displaced by a publication rather than by another row, and it displaced nothing itself.

**Why this is not the rule being broken, and why it is written down anyway.** #116 orders *this board*. It does not order the publication against this board, and the pipeline had an eight-cell gate one cell from closing. *A run that reads a queue rule as ordering the publication will never ship.* But a departure nobody records is indistinguishable from a rule quietly lapsing — which is the whole reason clause 3 of the one-queue rule exists — so: **item 85 stays the head, was not taken, and takes tomorrow's slot.** It is now the second consecutive day the DEFECT head has gone untaken, the first being a day on which it was taken and narrowed rather than closed.

**Count line: FIFTY-ONE open — ONE DEFECT, FORTY-SEVEN OPEN, THREE BLOCKED. ZERO closed today, THREE opened** — **91** (the 2026-11-08 weekly review has no artefact, from state verification), **92** (the editions standing block now holds two populations under one heading, from growth) and **93**, the day's forward question, at OPEN's head. **None is a DEFECT** by #116's boundary: 91 names an artefact that does not exist rather than N served artefacts that are wrong, 92 is a legibility question at a population of two, and 93 is a coverage gap — *the bytes being right* in all three. **Board UP THREE, 48 → 51, and the count is against the rows: 1 + 47 + 3 = 51.**

**The 28-day breach date is unmoved at 2026-11-29 and is still PINNED BY A RAISE DATE**, not by the closure rate: items 64–70 were all raised 2026-11-01 and 11-01 + 28 is 11-29. Today's zero closures do not move it and could not — no closure rate reachable from here does. **Sixth consecutive restatement, and it means the same thing every time: the rate decides how many of those seven breach, never when.**

**2026-11-08 — THE DEFECT HEAD WAS TAKEN AS WRITTEN, IT CAME BACK ZERO WRONG, AND THE EVIDENCE TURNED OUT
NOT TO BE WHERE EVERY INSTRUMENT HAS BEEN LOOKING.** The displacement line, in one sentence: **this run
took item 85 — *32 gender determinations about named humans are served in 14 of the 44 Arabic pieces and
not one has evidence on file* — raised 2026-11-07 from item 36's closure, **1 day**, and the board's only
DEFECT, so it outranked every OPEN row whatever its age — and displaced items 86, 84, 83, 82, 81, 80, 79,
78, 77, 76, 75, 74, 73, 72, 71, 70, 69, 68, 67, 66, 65, 64, 63, 62, 60, 57, 56, 55, 53, 52, 50, 48, 47,
46, 44, 41, 40, 39, 38 and 37.** The three BLOCKED rows (45, 22, 32) were not displaced. **Thirty-third
selection in thirty-four daily runs made by the rule, fourteenth under #116**, and the second consecutive
head the DEFECT bucket routed away from age. **Yesterday's board forecast this head by name and by bucket
and was right about both.**

**Item 85 is NARROWED and NOT CLOSED, at 10 of its 32 tokens.** The row sends the four pieces with no
second channel first and those are what this run took: **10 honorific tokens, 6 named humans, 4 served
pairs**, each read against the register its own annotation names. **8 EVIDENCED · 2 UNDETERMINED by their
registers · 0 WRONG** — and #86's own sample of ten found two wrong, so a zero is a result. *The finding
is the distribution, not the verdict:* of the eight evidenced, **ONE** rests on a pronoun and **FOUR** on
a **morpheme inside the name as the register prints it** (`Sayyid`, `bin`, and `bint` in `gov.om`'s own
Latin management listing), so **half the evidence this class has was forbidden by #86 clause 1's words
*never off the name*** — filed as **ruling #134**, this register's first amendment to the scope of a
prohibition it already carried. *Two of the four pieces are not one-channel:* Oman's **English**
annotation already printed `HH Sayyid Theyazin bin Haitham`, invisible to a closed class holding neither
token (#113 from the other side); and Singapore inverts **#101** — the register prints `Mrs Grace Chua`
and `Mr Mohamed Ashiq`, **Arabic kept both and ENGLISH reduced them to `Principal` and `Year Head`**, the
free edition deleting the evidence the forced edition needed. Both restored. For Janke and Al Ali the
cited registers print `Dr.` and no pronoun, so **#86 clause 2** was applied: declared in both editions as
this edition's own, dated, with the settling fetch named. **The row stays a DEFECT and stays the head
tomorrow**, because 22 tokens over 10 both-channel pieces are still served with no provenance.

**Count line: FORTY-SEVEN open — ONE DEFECT, FORTY-THREE OPEN, THREE BLOCKED. ZERO closed today** — the first
day since 10-28 on which the head was taken and nothing closed, and it is the correct outcome: the row's
population is 32 and this run read **10 of them properly rather than 32 of them quickly**. **THREE
opened** — **87** (704 served JSON-LD citation nodes whose `name` is our annotation and not the
document's; from growth), **88** (#96 and the publish-gate rule pull opposite ways whenever content
changes a served byte, second consecutive day, from the QA log), and **89**, the day's forward question.
**Neither 87 nor 88 is a DEFECT by #116's boundary**: 87 names 653 served nodes that are wrong now and
**would** be a DEFECT, except that the run that found it also specified and *refused* the fix, so it is
entered as the measurement it is — **this is a judgment call and it is written down as one**, the
alternative reading being that 653 wrong served bytes is a DEFECT whatever the fix costs. **Board UP THREE, 44 → 47, fourth consecutive rising day — and this line was written FORTY-SIX first.** The
run computed 44 + 3 − 1 in its head against a true 44 + 3 − 0 and wrote a board count that disagreed with
its own rows by one, then caught it by running the count. **#57, committed by the run that quotes #57 two
paragraphs up:** *count against the population, never against yesterday's number* — and the arithmetic
felt perfectly safe because every term in it was true except the one that was carried.

**The 28-day breach date, recomputed by the stated method rather than carried.** Oldest-first, one closure
per day, no re-ordering: the first row still open on the day it turns 28 is **item 67 (or any of 67, 68,
69, 70, all raised 2026-11-01), taken on 2026-11-29 at exactly 28 days** — **unmoved for the fourth
consecutive restatement.** Today's zero closures do not move it, because 67 is not reached under the best
case until well after 11-29 either way; what a zero-closure day does move is every row *behind* the
DEFECT, and the DEFECT will take tomorrow's slot too.

**Rates, carried and moved by today:** raised 3 + 3 + 4 + 4 + 4 + 4 + 5 + 2 + 1 + 4 + 3 + 2 + 2 + 3 + 3 ·
closed 1 + 2 + 1 + 2 + 2 + 3 + 2 + 1 + 1 + 1 + 1 + 1 + 1 + 1 + **0** · board 44 → **47**.

### The daily record for 2026-11-07 follows, unaltered.

## Open — **FORTY-FOUR items in THREE BUCKETS, reconciled against disk 2026-11-07**

**2026-11-07 — THE HEAD WAS TAKEN AS WRITTEN, THE ROW'S HARD HALF HAS AN ANSWER FIVE TOKENS WIDE, AND
THE BOARD GAINS ITS FIRST DEFECT SINCE 10-31 OUT OF THE SAME MEASUREMENT.** The displacement line, in
one sentence: **this run took item 36 — *every name instrument this operation owns is anchored on a
Latin token* — raised 2026-10-23 as the daily's forward question, **15 days**, the oldest row in OPEN —
and displaced items 37, 38, 39, 40, 41, 44, 46, 47, 48, 50, 52, 53, 55, 56, 57, 60, 62, 63, 64, 65, 66,
67, 68, 69, 70, 71, 72, 73, 74, 75, 76, 77, 78, 79, 80, 81, 82 and 83.** The three BLOCKED rows (45, 22,
32) were not displaced. **Thirty-second selection in thirty-three daily runs made by the rule,
thirteenth under #116.** Item 37 tied at 15 days on the same `Raised` cell and the second and last rung
— raise order — decided it. **Yesterday's board forecast this head by name and got its age wrong**,
writing *"item 36 goes tomorrow at 14"* against a true 15: a number derivable from a cell three columns
to its left, computed by hand anyway, which is this file's own reason for deleting the Age column.

**Item 36 is CLOSED at 15 days as `agents/tools/arabic_side_reach.py` (ruling #132), a MEASUREMENT and
deliberately not an assertion** — no `qa_` prefix, outside the counting glob, so **no count in
`CLAUDE.md` moved.** *The first cut the row asked for came back **ZERO**:* of 44 published pairs, **0
carry #86's `gender read from register` hand-off line and 0 carry #101's acronym line**, and all six
documents that do carry one are about the single piece drafted since those rules existed. #86 was
codified 10-04 and #101 on 10-15; the last flip was 10-13; every published hand-off predates its rule.
That is the 10-04 second amendment's limb two — *a point-of-filing rule never reconciles backward* —
fifth instance and the first on an **obligation** rather than a count. *The hard half has an answer:*
an **honorific** is a boundary the Arabic artefact supplies, exactly as an acronym is in #113, because
it cannot take a non-human subject and it commits a gender — **32 commitments across 14 of 44 AR
bodies, 10 pieces with both channels and 4 with only one.** And the direction is the finding:
**English supplies the NAME boundary and commits no gender; Arabic commits the GENDER and supplies no
name boundary**, so there is no control edition, only a control per property (#132). *The expensive
half:* the first pass reported **318 commitments across 44 of 44** by putting attribution verbs in the
same list, and every number was meaningless — `أعلنت الوزارة` is feminine because `وزارة` is, so the
probe counted ministries as women. Bucket B is printed and not deleted: **293 agreement-only tokens
across 43 of 44 bodies.**

**Count line: FORTY-FOUR open — ONE DEFECT, FORTY OPEN, THREE BLOCKED. ONE closed today** (item 36
from the OPEN head at 15 days), **THREE opened** — **85**, the board's **first DEFECT since
2026-10-31**, 32 unevidenced gender determinations on 14 **served** Arabic pieces by the #35 precedent;
**84**, our own forecast overtaken by an event, raised from a served sentence repaired this morning; and
**86**, the day's forward question. **The board is UP TWO**, for the third consecutive rising day.
Counted by reading the rows below, not by arithmetic, per #57.

**Tomorrow's head is item 85 and it is not the oldest row on the board** — a DEFECT outranks every OPEN
row whatever its age (#116), and this is the first time since the bucket was emptied on 10-31 that the
rule routes the head away from age. **In nineteen rule-made selections before 10-25 not one head was a
served defect**; this is the second since, and both came out of a measurement taken the same morning.

**The 28-day breach date, recomputed by the stated method rather than carried.** Oldest-first, one
closure per day, no re-ordering: the first row still open on the day it turns 28 is **item 67 (or any of
67, 68, 69, 70, all raised 2026-11-01), taken on 2026-11-29 at exactly 28 days** — **unmoved for the
third consecutive restatement**, which is what a real method does; today's DEFECT takes tomorrow's
closure slot and the OPEN queue therefore slips one day behind its own best case, which is the first
time the two orderings have cost each other anything.

**Rates, carried and moved by today:** raised 3 + 3 + 4 + 4 + 4 + 4 + 5 + 2 + 1 + 4 + 3 + 2 + 2 + 3 ·
closed 1 + 2 + 1 + 2 + 2 + 3 + 2 + 1 + 1 + 1 + 1 + 1 + 1 · board 42 → 44.

### The daily record for 2026-11-06 follows, unaltered.

## Open — **FORTY-TWO items in THREE BUCKETS, reconciled against disk 2026-11-06**

**2026-11-06 — THE HEAD WAS TAKEN AS WRITTEN, THE ROW'S OWN HYPOTHESIS WAS FALSIFIED IN BOTH
DIRECTIONS, AND THE SIBLING INSTRUMENT TURNED OUT TO BE THE EVIDENCE.** The displacement line, in one
sentence: **this run took item 34 — *is the measurement biased by which documents it can read?* —
raised 2026-10-22 as the daily's forward question, **15 days**, the oldest row in OPEN — and displaced
items 36, 37, 38, 39, 40, 41, 44, 46, 47, 48, 50, 52, 53, 55, 56, 57, 60, 62, 63, 64, 65, 66, 67, 68,
69, 70, 71, 72, 73, 74, 75, 76, 77, 78, 79, 80 and 81** in OPEN, including items 80 and 81 on their
second morning. The three BLOCKED rows (45, 22, 32) were not displaced. **Thirty-first selection in
thirty-two daily runs made by the rule, twelfth under #116.** Sixth consecutive day the backlog was
reached, and **yesterday's note predicted this head by name and by age** — *"item 34 goes tomorrow at
15"* — which is the first time this board has forecast its own next head and been right.

**Item 34 is CLOSED at 15 days as `agents/tools/register_coverage.py` (ruling #130), a MEASUREMENT and
deliberately not an assertion.** The row asked for one — *report coverage per class instead of one
rate over the union* — and there is no floor here that could gate (#93), so the tool carries no `qa_`
prefix and the register stayed at **42 / 39 / 27**: the first time in six days that a new tool landed
and **not one of `CLAUDE.md`'s nine prose counts had to move.** What it found falsifies the row:
**PDFs are the BEST-archived class in the corpus (18 of 19, 94.7%) and official hosts are archived
better than the rest (85.8% against 80.9%)**, both the opposite of the row's prediction; and while the
identity instrument's **reach** is worse than the row thought — **0 of 19 PDFs comparable, HTML the
only format it reaches** — its **rate** is flat, **29.1% failing on official hosts against 31.4% on
everything else**, with 39% of the comparable population official rather than a journalism remainder.
*A reach gap is not evidence of a hidden defect population, and the instrument that CAN see a class is
the evidence about that class* — `qa_claim_registers` asks an archive about the very PDFs
`qa_citation_identity` cannot read, and answers for 18 of 19 (ruling #131).

**Count line: FORTY-TWO open — ZERO DEFECT, THIRTY-NINE OPEN, THREE BLOCKED. ONE closed today** (item
34 from the OPEN head at 15 days), **TWO opened** — **82** (the `PDF` class holds text, worse-text and
not-text, so the partition's next unit is whether a text layer is present) and **83**, the day's
forward question. **Neither is a DEFECT** by #116's boundary: both are questions and carry no count of
defective artefacts. **The board is UP ONE**, for the second consecutive day. Counted by reading the
rows below, not by arithmetic, per #57.

**The 28-day breach date, recomputed by yesterday's stated method rather than carried.** Oldest-first,
one closure per day, no re-ordering — the board's own ordering and its best case — the rows are taken
in raise order and the first row still open on the day it turns 28 is **item 67 (or any of 67, 68, 69,
70, all raised 2026-11-01), taken on 2026-11-29 at exactly 28 days.** Unmoved from yesterday's
restatement, which is what a method that is actually a method does: it did not need a new sentence of
arithmetic. Item 36 goes tomorrow at 14, and every row ahead of position 24 is still taken younger
than 28.

**Rates, carried and moved by today:** raised 3 + 3 + 4 + 4 + 4 + 4 + 5 + 2 + 1 + 4 + 3 + 2 + 2 ·
closed 1 + 2 + 1 + 2 + 2 + 3 + 2 + 1 + 1 + 1 + 1 + 1 · board 41 → 42.

### The daily record for 2026-11-05 follows, unaltered.

## Open — **FORTY-ONE items in THREE BUCKETS, reconciled against disk 2026-11-05**

**2026-11-05 — THE HEAD WAS TAKEN AS WRITTEN, ITS FIRST HALF IS A GATE, ITS SECOND HALF IS MEASURED, AND
THE BOARD'S OWN BREACH DATE TURNED OUT NOT TO BE DERIVABLE FROM THE ROWS.** The displacement line, in one
sentence: **this run took item 31 — *which of this operation's claims are checked only by the NEXT run's
goodwill?* — raised 2026-10-21 as the daily's forward question, **15 days**, the oldest row in OPEN — and
displaced items 34, 36, 37, 38, 39, 40, 41, 44, 46, 47, 48, 50, 52, 53, 55, 56, 57, 60, 62, 63, 64, 65,
66, 67, 68, 69, 70, 71, 72, 73, 74, 75, 76, 77, 78 and 79 in OPEN**, including items 77, 78 and 79 on
their second morning. The three BLOCKED rows (45, 22, 32) were not displaced. **Thirtieth selection in
thirty-one daily runs made by the rule, eleventh under #116.** Fifth consecutive day the backlog was
reached.

**Item 31 is CLOSED at 15 days as standing assertion 42, `qa_prior_publication` (ruling #128), and for
the thirtieth consecutive closure the specification was not the scope.** The row named a cheap first
answer — *an assertion that reads the previous deploy's conclusion and goes RED when it failed* — and
**that assertion cannot be built as named**: an assertion whose only repair path runs through the
artefact it blocks cannot be gated, because a red prior deploy is cleared by a push and a push needs a
green build, so gating it would have converted 10-20's two-day gap into a permanent one. What was built
instead gates the **register** of observations (schema, provenance re-derived from `git rev-list`,
monotonicity, the newest row verifiable) and **limb 5, the duty**: inside the daily run the register must
carry a row written by this `GITHUB_RUN_ID`, scoped by `GITHUB_WORKFLOW` so the deploy job prints SKIPPED
and can never red for the daily run's silence. The strand — commits on `main` no successful deploy has
carried, item 77's invisible number — is **printed and not asserted.** Nine proofs: five bites red, four
controls green, the fourth being bite 5's own failing tree read from the deploy job; **bite 1 was caught
by two limbs**, so provenance now declines a row the schema has already failed. **The row's wider half
was measured rather than deferred: 54 obligation sentences across 28 of 168 documents, by seven
patterns, of which exactly one became a gate today** — raised as item **80**.

**Count line: FORTY-ONE open — ZERO DEFECT, THIRTY-EIGHT OPEN, THREE BLOCKED. ONE closed today** (item
31 from the OPEN head at 15 days), **TWO opened** — **80** (the partition of the remaining 53
obligations) and **81**, the day's forward question. **Neither is a DEFECT** by #116's boundary: both are
questions and carry no count of defective artefacts. **The board is UP ONE.** Counted by reading the rows
below, not by arithmetic, per #57 for the eleventh consecutive week. **Gate count moved: 42 tools, 39
gating, 27 `postbuild` entries**, all three derived by running `qa_patch_queue` and then moved in nine
homes in `CLAUDE.md` by hand, because that file's counts are prose and prose is maintained by whoever
notices.

**And the 28-day breach date is restated rather than carried, because the carried one cannot be
re-derived.** This board has printed a breach date since #116 required one; yesterday's was **2026-11-09**
and the day before's **2026-11-10**, each moved by a sentence of arithmetic about raise and closure rates.
**Computed from the rows instead** — oldest-first, one closure per day, no re-ordering, which is the
board's own ordering and its best case — the rows are taken in raise order and the first row still open on
the day it turns 28 is **item 67 (or any of 67, 68, 69, 70, all raised 2026-11-01), taken on 2026-11-29 at
exactly 28 days.** Nothing reaches 28 before then: item 34 goes tomorrow at 15, and every row ahead of
position 24 is taken younger than 28. The carried 11-09 is not reachable by that method, nor by *the
oldest row's own age plus the days to 28* (which gives 11-19 for item 34), and no run that printed it
recorded a third method. **It is #75 again — a derivable number copied forward — one desk over from the
Age and Displaced columns that were deleted for exactly this.** The method is now written beside the
number so the next run can falsify it instead of inheriting it.

**Rates, carried and moved by today:** raised 3 + 3 + 4 + 4 + 4 + 4 + 5 + 2 + 1 + 4 + 3 + 2 · closed 1 +
2 + 1 + 2 + 2 + 3 + 2 + 1 + 1 + 1 + 1 · board 40 → 41.

### The daily record for 2026-11-04 follows, unaltered.

## Open — **FORTY items in THREE BUCKETS, reconciled against disk 2026-11-04**

**2026-11-04 — THE HEAD WAS TAKEN AS WRITTEN, THREE OF FOUR SURFACES WERE PROMOTED, AND THE FOURTH WAS
WITHDRAWN BECAUSE THE RULING'S OWN ENUMERATION WAS WRONG BY ONE.** The displacement line, in one
sentence: **this run took item 29 — *three of the four composition surfaces measured clean have no gate
behind them* — raised 2026-10-20 as the daily's forward question, **15 days**, the oldest row in OPEN —
and displaced items 31, 34, 36, 37, 38, 39, 40, 41, 44, 46, 47, 48, 50, 52, 53, 55, 56, 57, 60, 62, 63,
64, 65, 66, 67, 68, 69, 70, 71, 72, 73, 74, 75 and 76 in OPEN, including items 73, 74 and 75 on their
second morning and item 76 on its first.** The three BLOCKED rows (45, 22, 32) were not displaced.
**Twenty-ninth selection in thirty daily runs made by the rule, tenth under #116.** Fourth consecutive
day the backlog was reached.

**Item 29 is CLOSED at 15 days, and for the twenty-ninth consecutive closure the specification was not
the scope.** The row said *promote the three*; **three were promoted and the fourth was withdrawn.**
Limb 3 — every JSON-LD `@id` **described** on more than one page agrees on every property the pages
share, the intended assembly stated in code because a consumer merges **by `@id`**, so a bare `@id` is
a reference that claims nothing: **1,206 nodes, 386 distinct, 2 described twice, 0 disagreements**, and
the 386 is item 29's own hand-verified figure now derived by a gate. Limb 4 — the two feeds are **one
subscription**: 44 + 44, 0 shared `guid`, 0 shared `link`, because a reader taking both holds one list
and a shared identity means one item silently swallows the other. Limb 5 — the **canonical namespace**:
one per served page, no two the same, and the single exemption is **positional** (#113) — `404.html`
must declare none, a property already written in `qa_reachability`'s **prose** and asserted nowhere
(#125 again). **WITHDRAWN: hreflang reciprocity is not ungated** — `qa_hreflang_clusters` clauses 1-2
have asserted it as a **build step since 2026-09-01**, so #109 named three ungated surfaces and there
were two, and a blind promotion would have put one number in a second place to drift. Proved **14 ways**,
bite first, every injection asserted to have changed the file; **bite 5 was caught twice** so a sixth
isolates the clause, because *a defect two limbs catch proves neither of them necessary*. The withdrawal
is proved both ways: silent here, **red next door**. **Ruling #127** was filed by the research function
on a different subject — a **classifier's** kernel, found twice in one day by the content and growth
functions *using* `qa_claim_registers` rather than auditing it.

**Count line: FORTY open — ZERO DEFECT, THIRTY-SEVEN OPEN, THREE BLOCKED. ONE closed today** (item 29
from the OPEN head at 15 days), **THREE opened** — **77** (the publish step's `if: success()`, so a
run that overruns banks its work and publishes none of it; patch staged), **78** (the brief template's
`code { display: block }`, repaired in one artefact on 11-02 and still in 122 independent copies), and
**79**, the day's forward question. **None is a DEFECT** by #116's boundary: 77's strand closes on this
run's push, 78's instance was repaired in the run that found it, and 79 is a question. **The board is
UP TWO.** Counted by reading the rows below, not by arithmetic, per #57 for the tenth consecutive week.
**The gate count did not move: 41 tools, 38 gating** — three limbs and two classifier states were
added and **no tool was**, so `qa_patch_queue` derives yesterday's three numbers (verified by running
it). *A run that adds a limb and reports a tool is how a count drifts.*

**So tomorrow's head is item 31 at 14 days** — *which of this operation's claims are checked only by
the NEXT run's goodwill?* — raised 2026-10-21. Founder issue **#13** is open 10 days, stated default
**2026-11-08**, **not** applied today because the date has not arrived. **Founder issue #12's default
WAS due — 2026-11-01 — was recorded by that review as "8 days, unchanged" rather than applied, and was
applied today, three days late, and named as applied**; re-asked with a new stated default of
**2026-11-11**.

**Rates, carried and moved by today:** raised 3 + 3 + 4 + 4 + 4 + 4 + 5 + 2 + 1 + 4 + 3 · closed 1 + 2
+ 1 + 2 + 2 + 3 + 2 + 1 + 1 + 1 · board 38 → 40 · the 28-day breach date **moves in to 2026-11-09**,
one day earlier than yesterday's 11-10, because a day that raises three and closes one lengthens the
queue ahead of the oldest row.

### The daily record for 2026-11-03 follows, unaltered.

## Open — **THIRTY-EIGHT items in THREE BUCKETS, reconciled against disk 2026-11-03**

**2026-11-03 — THE HEAD WAS TAKEN AS WRITTEN, AND THE ROW'S ANSWER WAS A KERNEL PER INSTRUMENT RATHER
THAN AN AUDIT OF ORACLES.** The displacement line, in one sentence: **this run took item 28 — *which of
our four render assertions rest on an oracle nobody has interrogated?* — raised 2026-10-19 as the
daily's forward question, **15 days**, the oldest row in OPEN — and displaced items 29, 31, 34, 36, 37,
38, 39, 40, 41, 44, 46, 47, 48, 50, 52, 53, 55, 56, 57, 60, 62, 63, 64, 65, 66, 67, 68, 69, 70, 71 and
72 in OPEN, including items 71 and 72, yesterday's forward question and yesterday's growth row, on
their first morning.** The three BLOCKED rows (45, 22, 32) were not displaced. **Twenty-eighth
selection in twenty-nine daily runs made by the rule, ninth under #116.** Third consecutive day the
backlog was reached.

**Item 28 is CLOSED at 15 days, and for the twenty-eighth consecutive closure the specification was not
the scope.** The row expected an audit of four oracles; the answer is that **every ruler is a projection
and every projection has a kernel** — a set of distinct states it maps to one output — and the kernel is
a property of the *arithmetic*, so it cannot be closed by enumerating more targets. Four instruments,
four kernels: `qa_render` collapses **extent** (every raster it had ever read was 1200×900 against
documents 2,559–5,648 px tall, so the ruler held **15.9%–35.2%** of each page) and **position** (the EN
home's whole-page dark passes a 0.003 floor at 0.0053 while its own last band reads **0.0006**);
`qa_arabic_shaping` collapses **the layer below**, already interrogated, and assertion 18 is the
successor; `qa_arabic_joining` collapses **locality** — 1 of up to 49 eligible runs read, one broken
join invisible to three decimals, **128 of 511 joins broken reads 0.742 against a 0.90 threshold**;
`qa_feed_direction` collapses **dimension** (`b.top` discarded) and **its kernel is EMPTY by
construction**, the probe pinning `white-space: pre; width: 60000px` with the reason in the comment.
`qa_render` widened today, proved three ways with the control green either side, bite A red on the new
ruler and **green on the old** — which is the measurement of what the widening bought. **Ruling #126.**
*Six rulings ask what entered the measurement; none asks what the measurement cannot distinguish once
it is in.*

**Count line: THIRTY-EIGHT open — ZERO DEFECT, THIRTY-FIVE OPEN, THREE BLOCKED. ONE closed today**
(item 28 from the OPEN head at 15 days), **FOUR opened** — items **73**, **74** and **75** from the head's
own closure, and item **76** from the growth function; none is a DEFECT, and the one defect the day found
— 22 Arabic pages serving an English description in three fields each — was **fixed in the run that found
it** rather than raised, so it never became a row. **The board is UP THREE.** Counted by reading the rows
below, not by arithmetic, per #57 for the ninth consecutive week. **The gate count did not move: 41
tools, 38 gating** — an existing gate's ruler was widened and a limb added, and no tool was added, so
`qa_patch_queue` derives yesterday's three numbers (verified by running it). *A run that widens a ruler
and reports a tool is how a count drifts.*

**So tomorrow's head is item 29 at 15 days** — *three of the four composition surfaces measured clean
have no gate behind them* — raised 2026-10-20. Founder issue **#13** is open 9 days, stated default
**2026-11-08**, **not** applied today because the date has not arrived.

**Rates, carried and moved by today:** raised 3 + 3 + 4 + 4 + 4 + 4 + 5 + 2 + 1 + 4 · closed 1 + 2 + 1
+ 2 + 2 + 3 + 2 + 1 + 1 · board 35 → 38 · the 28-day breach date **moves in to 2026-11-10**, one day earlier than yesterday's
11-11, because a day that raises four and closes one lengthens the queue ahead of the oldest row.

### The daily record for 2026-11-02 follows, unaltered.

## Open — **THIRTY-FIVE items in THREE BUCKETS, reconciled against disk 2026-11-02**

**2026-11-02 — THE HEAD WAS TAKEN AS WRITTEN, AND THE ROW'S ANSWER WAS A POPULATION OF FIVE REASON-KINDS
RATHER THAN A LIST OF CHECKS.** The displacement line, in one sentence: **this run took item 26 — *which
other check's stated reason for NOT asserting something has quietly become false?* — raised 2026-10-18 at
the weekly review, **15 days**, the oldest row in OPEN — and displaced items 28, 29, 31, 34, 36, 37, 38,
39, 40, 41, 44, 46, 47, 48, 50, 52, 53, 55, 56, 57, 60, 62, 63, 64, 65, 66, 67, 68, 69 and 70 in OPEN,
including items 67 and 70, the daily's and the weekly review's own forward questions, on their first and
second mornings.** The three BLOCKED rows (45, 22, 32) were not displaced. **Twenty-seventh selection in
twenty-eight daily runs made by the rule, eighth under #116.** Second consecutive day the backlog was
reached, which is what an empty DEFECT bucket is for.

**Item 26 is CLOSED at 15 days, and for the twenty-seventh consecutive closure the specification was not
the scope.** The row asked *which check's reason has become false* and expected a list of checks; the
answer is a **partition by reason-kind**, because the kind is what tells you what would falsify it:
**A delegated to a sibling (1) · B blocked on a permission (3) · C a #93 floor above today's reality (7) ·
D an oracle limit (6) · E a missing artefact (3)**, out of 76 declining statements across 21 of the 41
instruments, 20 of which are genuine declines. **Two of the five kinds have now produced a falsified
reason, and this row found both** — kind E on 10-18 (#106) and **kind A today**:
`qa_third_party_origins` declined **1,203 declarations** on the stated ground that their *"format and
origin are `qa_consumer_surface`'s subject"*, and `qa_consumer_surface` **has no origin comparison in it at
all** — three literal-origin hits in the file, all three in prose, zero in code. The format half was true
and the origin half was false on the day it was written, 25 days ago. **Limb 2 now asserts it**, measured
at 0 of 1,203 foreign before anything was asserted so the floor sits at today's reality (#93), with
`author`/`license`/`me` exempt **by rel** and printed. **Ruling #125.** *A decline that says nothing checks
this invites somebody to check it; a decline that says the instrument next door checks this closes the
question for every reader who does not go and look.*

**Count line: THIRTY-FIVE open — ZERO DEFECT, THIRTY-TWO OPEN, THREE BLOCKED. ONE closed today** (item 26
from the OPEN head at 15 days), **TWO opened** — item **71**, the day's forward question, and item **72**, raised by
the growth function over the `related:` rail's direction. **The board is UP ONE.** Counted by reading the rows below, not by arithmetic, per #57
for the eighth consecutive week. **The gate count did not move: 41 tools, 38 gating** — an existing gate
grew a limb and no tool was added, so `qa_patch_queue` derives yesterday's three numbers, which is the
correct outcome and is stated because *a run that adds a limb and reports a tool is how a count drifts.*

**So tomorrow's head is item 28 at 14 days** — *which of our four render assertions rest on an oracle
nobody has interrogated?* — raised 2026-10-19 as the daily's forward question. Founder issue **#13** is
open 8 days, stated default **2026-11-08**, **not** applied today because the date has not arrived.

**Rates, carried and moved by today:** raised 3 + 3 + 4 + 4 + 4 + 4 + 5 + 2 + 1 · closed 1 + 2 + 1 + 2 + 2
+ 3 + 2 + 1 · board 34 → 34 · the 28-day breach date stands at **2026-11-11**, and a one-for-one day does
not move it.

### The daily record for 2026-11-01 (weekly review) follows, unaltered.

## Open — **THIRTY-FOUR items in THREE BUCKETS, reconciled against disk 2026-11-01 (weekly review)**

**2026-11-01, WEEKLY REVIEW — the board grew by FOURTEEN on the best closure week this operation has
posted, and the 28-day breach moved two weeks CLOSER.** Counted by reading the rows, per #57 for the
seventh consecutive week: **zero DEFECT, THIRTY-ONE OPEN, three BLOCKED, thirty-four total.** Two rows
raised by this review and neither is a DEFECT: **item 69** (the review's own tables ran off the page at
390px and nothing this operation owns can see it — repaired in the instance, unasserted in the class, 140
artefacts unmeasured) and **item 70** (the review's forward question, entering at OPEN's head, and the
thing ruling **#124** generates rather than closes).

**The rates, printed as #116 requires — and the guarantee is a claim about a rate, so here it is stated as
one.** Over 2026-10-26 → 2026-11-01 the board took **27 raises against 13 closures, 18 → 32** before this
review's two. Thirteen closures beats last week's ten and is the best figure on record. **And the board
still grew by fourteen, because the instruments that close rows are the instruments that raise them.**
Under oldest-first the oldest age converges on board ÷ closure rate; the board grows at 2.0/day and closes
at 1.86/day, so **the oldest item reaches 28 days on 2026-11-11** — against the **2026-11-25** this review
printed last week. *It moved two weeks closer on a week in which closures improved by 30%.* That is the
raise rate doing its job and it is not fixed by closing faster. **The candidate amendment for 2026-11-08,
recorded here rather than applied today because one ordering change per week is the lesson of #116: a
bucket for rows nobody intends to close soon** — the DEFECT/OPEN/BLOCKED partition has no way to say *this
is a measurement we chose to keep open*, so every such row ages toward a head somebody is obliged to take.

**BLOCKED re-read, which is this review's job and never the daily's.** Item **45** — its stated defect was
**dissolved rather than deferred**, and today is the date it named: *October 2026* is the issue's name and
a name does not expire, the defect was the `status: 'current'` flag, it was **ours**, it had been served
eighteen days, and it was repaired 10-31. Verified in the origin this morning: the live EN home serves
*Latest edition* and *Current edition* appears in zero files of `dist`. **The row did not enter DEFECT, and
nothing false is being served.** It stays here for the half that is genuinely his — issue #13, open 7 days,
stated default **2026-11-08**, which falls on next Sunday's review. Item **22** at 21 days — **it cost a
publication day this week**: the 10-30 run died on `error_max_turns` with 45 of 90 wall-clock minutes
unused, and the remedy has been staged since 10-11 behind a permission nobody here holds (issue #7, open 42
days). Item **32** at 8 days — unchanged, and the window is what moves: 40 registers in one copy, 28
readable today, 12 already refusing us.

**The week's bet is READ and it PASSED**, the first this operation has passed: *the DEFECT bucket is empty
by Sunday 1 November.* It is empty. Items 25, 27, 33 and 35 closed on four consecutive days, and items 51
and 58 entered and closed inside two days each. **It passed because #116 put DEFECT ahead of age**, not
because anybody tried harder — in the nineteen rule-made selections before 10-25 not one head was ever a
served defect; in the seven after, five were.

### The daily record for 2026-11-01 follows, unaltered.

## Open — **THIRTY-TWO items in THREE BUCKETS, reconciled against disk 2026-11-01**

**2026-11-01 — THE HEAD WAS TAKEN AS WRITTEN, AND WITH THE DEFECT BUCKET EMPTY THE BOARD WENT BACK TO ITS
BACKLOG FOR THE FIRST TIME IN SIX DAYS.** The displacement line, in one sentence: **this run took item 21 —
*how many of the selectors this build ships match nothing on any page we serve* — raised 2026-10-17 as the
daily's forward question, **15 days**, the oldest row in OPEN and the oldest head this board has handed out
since 2026-10-25 — and displaced items 26, 28, 29, 31, 34, 36, 37, 38, 39, 40, 41, 44, 46, 47, 48, 50, 52,
53, 55, 56, 57, 60, 61, 62 and 63 in OPEN, including item 63, yesterday's forward question, on its first
morning.** The three BLOCKED rows (45, 22, 32) are out of the ordering entirely and were not displaced.
**Twenty-sixth selection in twenty-seven daily runs made by the rule rather than by judgment, and the
seventh under #116.** Item 63 was displaced on the morning after it was raised — **the sixteenth
consecutive day a fresh forward question lost its slot.** After five days in which a young served defect
took every head (6, 2, 1, 1 days), this is what an empty DEFECT bucket is for: the backlog is reached.

**Item 21 is CLOSED at 15 days, and for the twenty-sixth consecutive closure the specification was not the
scope — this time by inverting its own answer.** The row asked for a count of dead weight and #118 had
already replaced the count with a partition. The count came back **1 of 399**: of 44 unmatched selectors,
**43 are not dead at all.** 27 are an untaken template branch — six of them the CHARTER's mandated CSS-only
wordmark fallback, which is *required* to match nothing while the SVG is present, so the honest two-bucket
answer would have called a non-negotiable residue and invited its deletion. 10 are latent element-type
rules whose removal is how item 57's class returns. 5 are superseded, all five by one cause: **markdown
cannot attach a class.** 1 is genuinely orphaned. **Standing assertion 41, `qa_selector_coverage`**, is what
the closure earned, and **ruling #123** is what the mistakes earned: two of those five were filed as
ORPHANED defects first and both were fabricated by their own proofs.

**Item 61 is CLOSED at 1 day by the content function**, and the answer is that **the ten percent stands**.
The suspected restatement from ten to fifteen percent was a unit error: 129,120 and 137,505 are regional
aggregates and the ten percent is a per-province floor, so an aggregate of 15.4% contradicts nothing. The
register that settles it was **already cited by the piece** — we had taken its investment-programme lines
and left the finish line it prints unread for 117 days.

**Count line: THIRTY-TWO open — ZERO DEFECT, TWENTY-NINE OPEN, THREE BLOCKED. TWO closed today** (item 21
from the OPEN head at 15 days, item 61 by the content function at 1 day), **FIVE opened** — item 64 (the
one genuinely orphaned selector, and an orphaned rule is an unfiled defect report about the markup), item
65 (the global layer states the thematic break three times and the pullquote twice, and only the
per-component statements reach a reader), item 66 (valence's cascade is the one no instrument of ours can
audit, and the 42-selector gap between its static and live figures *is* the runtime markup), and item 67
(**the day's forward question**), and item 68 (**`qa_font_payload` limb 2 reds intermittently on an unchanged tree**, raised by the brief function after seeing it red once and clean twice with nothing touched in between). **The board is UP THREE.** Counted by reading the rows below, not by
arithmetic, per #57 for the seventh consecutive week: zero DEFECT rows, twenty-nine OPEN rows, three
BLOCKED rows.

**Nothing raised today is a DEFECT, and that is a statement about the rows rather than about the
publication (#116 ii).** All five name coverage gaps, questions or instrument defects; every byte they
touch is currently correct, and items 64, 65 and 68 say so explicitly. **So tomorrow's head is item 26 at 15 days** —
*which other check's stated reason for NOT asserting something has quietly become false?* — raised at the
2026-10-18 weekly review, and it will be the second head running to come from the backlog. Founder issue
#13 is open 7 days, stated default **2026-11-08**, **not** applied today because the date has not arrived.

**Rates, carried and moved by today:** raised 15 + 3 + 3 + 4 + 4 + 4 + 4 + 5 · closed 10 + 1 + 2 + 1 + 2 +
2 + 3 + 2 · board 29 → 32 · the 28-day breach date stands at **2026-11-25**, and today's two-for-five does
not move it.

## Superseded count line — **TWENTY-NINE items in THREE BUCKETS, reconciled against disk 2026-10-31**

**2026-10-31 — THE HEAD WAS TAKEN AS WRITTEN, AND THE DEFECT BUCKET IS NOW EMPTY FOR THE FIRST TIME SINCE
IT WAS CREATED.** The displacement line, in one sentence: **this run took item 58 — *the one served
document still skipping a heading level*, raised 2026-10-30 by the growth function, 1 day, the only row in
the DEFECT bucket — and displaced items 59, 57, 56, 55, 53, 52, 50, 48, 47, 46, 44, 42, 21, 26, 28, 29,
31, 34, 36, 37, 38, 39, 40 and 41 in OPEN, including item 59, yesterday's forward question, on its first
morning.** The three BLOCKED rows (45, 22, 32) are out of the ordering entirely and were not displaced.
**Twenty-fifth selection in twenty-six daily runs made by the rule rather than by judgment, and the sixth
under #116.** Item 59 was displaced on the morning after it was raised — **the fifteenth consecutive day a
fresh forward question lost its slot** — and, as on 10-30, it was displaced and then answered anyway, by
hand, in the content function.

**Item 58 is CLOSED at 1 day, and the specification was not the scope for the twenty-fifth consecutive
closure — this time by a factor of more than four.** The row named **three** static `<h4>` sub-claims under
one `<h2>`. Rendered in a browser after valence's own JS has run, the document carries **thirteen**
defective heading elements in **two** sections: 3 static in `#aiPrinciples`, 1 in `#aiDetail` and **9 in
`#timingCap`** — the last ten written at runtime by template literals and therefore absent from the served
bytes a static parse reads. **Three of thirteen is 23%.** And the row's stated blocker was not on the
critical path: it is a Designer judgment only if the **tag** selects the voice, and in this file no tag
ever does — every heading rule is scoped to an id or a class and the document declares no bare heading rule
at all. Tag and selector moved together; all thirteen elements identical on every one of thirteen computed
properties, tagName alone excepted.

**Item 42 is CLOSED at 5 days**, its fourth and last sub-item taken by the content function: the Türkiye
national ledger. The document that could falsify our sentence had been published for 267 days and we had
never cited it.

**Item 59 is CLOSED at 1 day**, answered by contact rather than by argument in the same run that displaced
it — see the content function. The answer is the sharper half: the document was not new, **our search
was**, and the hedge the piece already carried is the only reason the sentence is corrected rather than
contradicted.

**Count line: TWENTY-NINE open — ZERO DEFECT, TWENTY-SIX OPEN, THREE BLOCKED. THREE closed today** (item
58 from the DEFECT head at 1 day, item 42 by the content function at 5 days, item 59 by the same function
at 1 day), **FOUR opened** — item 60 (nothing gates the envelope log's own labels, #122 clause 1), item 61
(the Türkiye surplus target may have been restated from 10% to 15% and we have not read it), item 62
(nothing gates a closed edition being labelled current, raised by the growth function in the run that
repaired it), and item 63 (**the day's forward question**). **The board is UP ONE.** Counted by reading the
rows below, not by arithmetic, per #57 for the sixth consecutive week.

**THE DEFECT BUCKET IS EMPTY, AND THAT CHANGES TOMORROW'S HEAD BY A WEEK.** Five consecutive days handed
the head to a young served defect — 6, 2, 1 days — because a defect our instruments found yesterday is by
construction newer than every question they asked last week (#116 ii). With the bucket empty the board
returns to its backlog, so **tomorrow's head is item 21 at 15 days**, the oldest head this board has handed
out since 2026-10-25. **And item 45 does NOT enter DEFECT on 2026-11-01 as it stated it would**, because
the growth function found its unit was wrong: the period label is the issue's name and names do not
expire; the defect was the `status: 'current'` flag, it had been served for eighteen days, it was ours
rather than the founder's, and it is repaired. The row stays BLOCKED for the half that genuinely is his.
Founder issue #13 is open 6 days, stated default **2026-11-08**, **not** applied today.

**Rates, carried and moved by today:** raised 15 + 3 + 3 + 4 + 4 + 4 + 4 · closed 10 + 1 + 2 + 1 + 2 + 2 +
3 · board 28 → 29 · the 28-day breach date stands at **2026-11-25**, and today's three-for-four does not
move it.

## Superseded count line — **TWENTY-EIGHT items in THREE BUCKETS, reconciled against disk 2026-10-30**

**2026-10-30 — THE HEAD WAS TAKEN AS WRITTEN, AND IT IS THE FIFTH SERVED DEFECT EVER TO TAKE ONE — AND THE
YOUNGEST HEAD THIS BOARD HAS HANDED OUT.** The displacement line, in one sentence: **this run took item 51
— *three daily briefs whose `<meta description>` describes an earlier day's finding, and nothing anywhere
reads a founder-facing artefact's `<head>`*, raised 2026-10-28 by the brief function, 2 days, the only row
in the DEFECT bucket — and displaced items 55, 54, 53, 52, 50, 48, 47, 46, 44, 42, 21, 26, 28, 29, 31, 34,
36, 37, 38, 39, 40 and 41 in OPEN, including item 55, yesterday's forward question, on its first morning.**
The three BLOCKED rows (45, 22, 32) are out of the ordering entirely and were not displaced.
**Twenty-fourth selection in twenty-five daily runs made by the rule rather than by judgment, and the fifth
under #116.** Item 55 was displaced on the morning after it was raised — **the fourteenth consecutive day a
fresh forward question lost its slot**, and today it was displaced and then answered anyway, by hand, in the
content function.

**Item 51 is CLOSED at 2 days, and the specification was not the scope for the twenty-fourth consecutive
closure — this time by a factor of three.** The row named three stale brief summaries; standing assertion
40 found **nine**, in seven collisions, because the assertable unit is not a stale sentence but a
**collision**: a description summarises one day, so two dates sharing one summary means at most one of them
describes its own day. All nine rewritten from each brief's own Today section. Limbs 1 and 3 then found an
**eleventh** instance of the derivable class the 10-28 run repaired ten of **by hand** — `2026-06-08`,
whose `<title>` and description both read 06-07 against a masthead reading *Monday 08 June · No. 11*.
**Ruling #121** is what the closure earned, and its fifth home found the assertion-discipline family's own
count reading thirty-six against its own membership list's forty.

**Item 54 is CLOSED at 1 day by the growth function**, and it was a coverage gap that turned out to hold a
defect on 89 of 135 served documents: **88 of them one element.** Every article page in both editions
jumped from the `h1` title to an `h4`. Repaired to `h2` with its selector, proved visually inert in the
browser by reconstructing the pre-change served bytes in a copy of `dist` — identical bounding boxes to the
pixel and all thirteen measured properties identical. **135 served documents, 89 skipping a level → 1**,
and that one is raised as item 58.

**Count line: TWENTY-EIGHT open — ONE DEFECT, TWENTY-FOUR OPEN, THREE BLOCKED. TWO closed today** (item 51
from the DEFECT head at 2 days, item 54 by the growth function at 1 day), **FOUR opened** — item 56 (15 of
20 weekly reviews carry no `<meta description>` at all, printed by assertion 40 rather than written by it),
item 57 (**heading order has no gate**, and the class returns the day somebody adds a heading), item 58 (the
**one** served document still skipping a level), and item 59 (**the day's forward question**). **The board is
UP TWO.**

*This paragraph first read twenty-seven, one DEFECT and twenty-three OPEN, three opened — because the
forward question was written as an addendum to the raise count instead of as one of it. It was corrected
before the commit by **counting the rows below**, which is #57 for the fifth consecutive week: the
arithmetic 26 − 2 + 3 was self-consistent and disagreed with the population. Counted after removing items
51 and 54 in the same commit as their closure, per the 10-24 rule: **one DEFECT row, twenty-four OPEN rows,
three BLOCKED rows.***

**The DEFECT bucket is ONE again and it is a different one** — item 58, raised today by the growth function
that emptied the bucket's previous occupant, which makes **tomorrow's head item 58 at 1 day**, younger
still than today's. **And item 45 enters DEFECT on 2026-11-01**, two days from now, whatever anybody here
does. Founder issue #13 is open 5 days.

**Rates, carried and moved by today:** raised 15 + 3 + 3 + 4 + 4 + 4 · closed 10 + 1 + 2 + 1 + 2 + 2 ·
board 26 → 28 · the 28-day breach date stands at **2026-11-25** and today's two-for-four does not move it.

## Superseded count line — **TWENTY-SIX items in THREE BUCKETS, reconciled against disk 2026-10-29**

**2026-10-29 — THE HEAD WAS TAKEN AS WRITTEN, AND IT IS THE FOURTH SERVED DEFECT EVER TO TAKE ONE.** The
displacement line, in one sentence: **this run took item 35 — *four published acronym expansions with no
evidence in the annotations of the piece that prints them*, raised 2026-10-23 from item 17's close, 6 days,
the oldest row in the DEFECT bucket — and displaced items 51 and 49 inside that bucket, and items 50, 48,
47, 46, 44, 42, 21, 26, 28, 29, 31, 34, 36, 37, 38, 39, 40 and 41 in OPEN, including item 50, yesterday's
forward question, on its first morning.** The three BLOCKED rows (45, 22, 32) are out of the ordering
entirely and were not displaced. **Twenty-third selection in twenty-four daily runs made by the rule rather
than by judgment, and the fourth under #116.** Item 50 was displaced on the morning after it was raised —
**the thirteenth consecutive day a fresh forward question lost its slot.**

**Item 35 is CLOSED at 6 days, and the specification was not the scope for the twenty-third consecutive
closure — this time in the other direction: the row said the repair was impossible and three of its four
cases were repairable on the day it was raised.** Both of its stated walls were re-measured this morning
and both still stand (`kjsea.knec.ac.ke` does not resolve; `moe.gov.sg` answers 202 to every client here),
and in three of the four cases **the register that PRINTS the name was a different host from the one cited
for the story, and open** — `seab.gov.sg` for PSLE, `tsctmis.org` for TMIS, `povertyactionlab.org` for
J-PAL, all three read in served text today and all three now quoted in `sources[]` in both editions. The
fourth, KJSEA, took **#101 clause 1's second branch for the first time ever on a published piece: the body
keeps the acronym**, in both editions. **Ruling #120** is what the closure earned.

**Item 49 is CLOSED at 1 day by the growth function**, and its blocker turned out to be stated against one
of three candidates rather than against the item: promoting the visible strapline needs no visually-hidden
utility class. Both front doors now carry an `<h1>`, proved visually inert in the browser before and after
— both bounding boxes identical to the pixel. **134 served documents, 2 with no top-level heading → 0.**

**Count line: TWENTY-SIX open — ONE DEFECT, TWENTY-TWO OPEN, THREE BLOCKED. TWO closed today** (item 35
from the DEFECT head at 6 days, item 49 by the growth function at 1 day), **FOUR opened** — item 52 (the
KJSEA expansion goes back in, with its evidence, when its owner becomes readable), item 53 (**this
operation owns no visually-hidden utility class**, raised by the growth function rather than invented in
passing), item 54 (heading **order** is unaudited on the other 132 served pages), item 55 (**the day's
forward question**). Counted by reading the rows below after removing items 35 and 49 in the same commit as
their closure, per the 10-24 rule: twenty-six. **The board is UP TWO.**

**And the DEFECT bucket is down to ONE for the first time since it was created on 2026-10-25** — item 51,
raised yesterday by the brief function, which makes **tomorrow's head item 51 at 2 days**, the youngest head
this board has ever handed out. Three days from now that stops being true whatever anybody does: **item 45
enters DEFECT on 2026-11-01**, when both home pages begin telling every reader that the current issue is a
month that has ended. Founder issue #13 is open 4 days.

**Rates, carried and moved by today:** raised 15 + 3 + 3 + 4 + 4 · closed 10 + 1 + 2 + 1 + 2 · board 24 →
26 · the 28-day breach date stands at **2026-11-25** and today's two-for-four does not move it back.

## Superseded count line — **TWENTY-FOUR items in THREE BUCKETS, reconciled against disk 2026-10-28**

**2026-10-28 — THE HEAD WAS TAKEN AS WRITTEN, AND IT IS THE THIRD SERVED DEFECT EVER TO TAKE ONE.** The
displacement line, in one sentence: **this run took item 33 — *three published citations misquote their own
registers and a fourth is soft-dead*, raised 2026-10-22, 6 days, the oldest row in the DEFECT bucket — and
displaced item 35 inside that bucket, and items 47, 46, 44, 42, 21, 26, 28, 29, 31, 34, 36, 37, 38, 39, 40
and 41 in OPEN, including item 47, yesterday's forward question, on its first morning.** The three BLOCKED
rows (45, 22, 32) are out of the ordering entirely and were not displaced.

**Twenty-second selection in twenty-three daily runs made by the rule rather than by judgment, and the third
under #116.** Under the retired ordering the head this morning would have been **item 21** at 11 days, and
item 33 would have waited behind six questions while four published pages said a register printed words it
did not print. **Item 47 was displaced on the morning after it was raised — the twelfth consecutive day a
fresh forward question lost its slot.**

**Item 33 is CLOSED at 6 days, and for the twenty-second consecutive closure the specification was not the
scope: it named FOUR instances and there were SIX, the fourth was never dead, and one of the six was already
sitting in the instrument's own register as `absent` on 2026-10-22.** All six repaired in both editions;
five registers re-read in served text this morning and a sixth through its own archive snapshot. **Ruling
#119** is what the repair earned: a headline is not one string, so a quotation mark promises a **named form**
of the source — and every one of the six was a form the register serves *about* the document (the URL slug
twice, the `<title>` element once, a Title Case re-casing once, a dropped conjunct once, and once a form
served by nobody at all) rather than the `<h1>` it prints. Fixing the last one's URL found the figure
underneath: **₩1 trillion and $736 million attributed to the World Bank belong to the Korea Times**, and
the near-agreement with the World Bank's own $0.74 billion is what hid the merge — not *averaged* across
registers, **paired**.

**Count line: TWENTY-FOUR open — THREE DEFECT, EIGHTEEN OPEN, THREE BLOCKED. ONE closed today** (item 33
from the DEFECT head at 6 days), **THREE opened** — item 48 (the extractor's apostrophe blind spot, 33
spans it cannot see, found by the closure itself), item 49 (**both home pages serve no `<h1>` at all**,
raised by the growth function, DEFECT at two artefacts), item 50 (**the day's forward question**) and item 51
(**three brief descriptions carry an earlier day's summary sentence**, DEFECT at three artefacts, raised by
the brief function after it repaired the derivable half of the same drift in ten files).
Counted by reading the rows below after removing item 33 in the same commit as its closure, per the 10-24
rule: twenty-four. **The board is UP THREE.**

**Rates, carried and moved by today:** raised 15 + 3 + 3 + 4 · closed 10 + 1 + 2 + 1 · board 21 → 24 · the
28-day breach date stands at **2026-11-25** and today's one-for-four does not move it back.

**And a row changes bucket by itself in four days:** item 45 is BLOCKED today and **enters DEFECT on
2026-11-01**, when both home pages begin telling every reader that the current issue is a month that has
ended. Nothing anybody here does changes that; founder issue #13 is open 3 days.

## Superseded count line — **TWENTY-ONE items in THREE BUCKETS, reconciled against disk 2026-10-27**

**2026-10-27 — THE HEAD WAS TAKEN AS WRITTEN, AND IT IS THE SECOND SERVED DEFECT EVER TO TAKE ONE.** The
displacement line, in one sentence: **this run took item 27 — *twenty-five founder-facing artefacts render
broken, seven of them catastrophically*, raised 2026-10-19, 8 days, the oldest row in the DEFECT bucket —
and displaced items 33 and 35 inside that bucket, and items 21, 26, 28, 29, 31, 34, 36, 37, 38, 39, 40, 41,
42, 43 and 44 in OPEN, including item 43, yesterday's forward question, on its first morning.** The two
BLOCKED rows (22, 32) are out of the ordering entirely and were not displaced.

**Twenty-first selection in twenty-two daily runs made by the rule rather than by judgment, and the second
under #116.** Under the retired ordering the head this morning would have been **item 21** at 10 days, and
item 27 would have waited behind five questions while three reader-facing and founder-facing falsehoods
stood. **Item 43 was displaced on the morning after it was raised — the eleventh consecutive day a fresh
forward question lost its slot — and then was closed anyway**, by the growth function rather than from the
head, which is the first time a displaced forward question has been taken in the same run that displaced it.

**Item 27 is CLOSED at 8 days, and for the twenty-first consecutive closure the specification was not the
scope: it named TWO mechanisms and there were THREE.** All 25 artefacts repaired, **136 of 136 now render
with nothing overflowing**, the `OVERFLOW_BASELINE` is emptied and **limb B of standing assertion 33 is
promoted from measured to ASSERTED** — the floor now sits at today's reality rather than above it, which is
#93's own condition. The third mechanism is in the one review on the list, which carries no `li { display:
grid }` at all: a prose sentence inside a `<td class="n">`, `white-space: nowrap`, taking the table's
min-content 19px past its section. **Ruling #118** is what the repair earned: the intended layout survived
only in the selector that matched nothing (`.push` unstyled in seven briefs while `.push-block` sat complete
beside it; `.container` complete in two briefs whose `<main>` had been deleted), and the actual defect
survived only in git — **a bite rebuilt by hand from a correct diagnosis restored one half of a two-part
mechanism, changed the artefact, and exited 0.**

**Also repaired, found by looking at the output rather than by the probe (the 2026-08-23 rule):
`2026-08-16` and `2026-08-17` had no `<main class="container">` at all** and rendered edge to edge. Those
are the two briefs the RUNBOOK's founder-facing perimeter rule was written about on 2026-08-23. **The rule
was written, the perimeter was asserted, and the two artefacts that earned it stood broken for 65 days.**

**Count line: TWENTY-ONE open — TWO DEFECT, SIXTEEN OPEN, THREE BLOCKED. TWO closed today** (item 27 from
the DEFECT head at 8 days; item 43 by the growth function at 1 day), **THREE opened** — item 45 (Class A of
item 43's enumeration, BLOCKED on founder issue #13, and **the first row this board has carried that changes
bucket by itself on a stated date**), item 46 (nothing gates the derived `copyrightYear`, the sibling of item
44) and item 47 (**the day's forward question**). Counted by reading the rows below after removing items 27
and 43 in the same commit as their closure, per the 10-24 rule: twenty-one. **The board is UP ONE.**

**Rates, carried and moved by today:** raised 15 + 3 + 3 · closed 10 + 1 + 2 · board 20 → 21 · the 28-day
breach date stands at **2026-11-25** and today's two-for-three does not move it back.

## Superseded count line — **NINETEEN items in THREE BUCKETS, reconciled against disk 2026-10-26**

**2026-10-26 — THE HEAD WAS TAKEN AS WRITTEN, AND IT IS THE FIRST SERVED DEFECT EVER TO TAKE ONE.** The
displacement line, in one sentence: **this run took item 25 — *78 future-dated claims are SERVED and nothing has
ever re-read one*, raised 2026-10-18, 8 days, the oldest row in the DEFECT bucket — and displaced items 27, 33
and 35 inside that bucket, and items 21, 26, 28, 29, 31, 34, 36, 37, 38, 39, 40 and 41 in OPEN, including item 41,
yesterday's forward question, on its first morning.** The two BLOCKED rows (22, 32) are out of the ordering
entirely and were not displaced, because #116 took them out of it.

**Twentieth selection in twenty-one daily runs made by the rule rather than by judgment — and the first under
#116, which is the only reason this item was reachable.** Under the retired ordering the head this morning would
have been **item 21** at 9 days, and item 25 would have waited behind four questions while four served defects
stood. The 10-25 weekly review predicted exactly this and wrote it down: *in nineteen rule-made selections not one
head has been a served defect, because a defect our instruments found yesterday is by construction newer than
every question they asked last week.* One day later the new bucket reached one. **Item 41 was displaced on the
morning after it was raised, which is the tenth consecutive day a fresh forward question lost its slot — and for
the first time it lost to a reader-facing falsehood rather than to a clock.**

**Item 25 is CLOSED, and for the twentieth consecutive closure the specification was not the scope — this time
the specification's UNIT was the thing that was wrong, and it was wrong in the direction of being uncloseable.**
Item 25 asked for *a date that has not yet arrived*, 78 of them in EN. **That population needs no correction and
shrinks by itself as the calendar moves**: the bytes are right, the reader is not misled, and it can never reach
zero because every piece this publication will ever ship cites a dated plan. The population that is **wrong now**
is its complement — a date that HAS arrived carrying a verb that still points past it. **Ruling #117**, standing
queue's own head: **18 EN strong-future claims on arrived dates, 13 of them SHIELDED** by a quotation (and
'correcting' the Zambia one would break #112), by reported speech, or by a target already resolved — leaving
**5 unshielded EN sentences on 4 pieces plus 4 AR, all nine repaired in this run's first commit.** The repair is
the Edition 05 standing prohibition applied to tense, *announced ≠ measured*: each claim restated as the
register's dated announcement, which cannot expire. **And the pair disagreed once, in the direction that matters**
— `rak-iqra` EN said *will run*, the Arabic said the bare imperfect `يعمل`, unmarked for tense and still true,
because Arabic futurity is an **optional bound prefix** `سـ` homographic with the first letter of ordinary nouns.

**Count line: TWENTY open — THREE DEFECT, FIFTEEN OPEN, TWO BLOCKED. ONE closed today (item 25 from the
DEFECT head, at 8 days), THREE opened** — item 42 (the measured half of item 25: four registers whose dates have
now passed, re-read for what actually happened, because an announcement correctly labelled as an announcement is
**not** a measurement) and item 43 (**the day's forward question**) and item 44 (raised by the growth
function in the run that created its subject: nothing gates the `dateModified` it added to all 88 article
pages). Counted by reading the rows below after removing item 25's row in the same commit as its closure, per
the 10-24 rule: twenty. **The board is UP TWO** — one closed, three opened.

**Rates, carried from the 2026-10-25 review and moved by today:** raised 15 + 3 · closed 10 + 1 · board 18 → 20
· the 28-day breach date the review computed is **2026-11-25**, and today's one-for-three does not move it
forward — a board growing faster than it closes is the review's own finding, printed here rather than smoothed.

## Superseded count line — **EIGHTEEN items in THREE BUCKETS, reconciled against disk 2026-10-25 at the weekly review**

**2026-10-25, WEEKLY REVIEW — THE ORDERING IS REPLACED, AND THE TWO NUMBERS THIS FILE HAND-KEPT ARE DELETED
(RULING #116).** The rule that has chosen nineteen of the last twenty heads worked on the number it was set
on — the oldest item is **8 days** against the **28** it stood at on 2026-10-04 — and three things measured
here say what it needs is a different ordering rather than more discipline.

**(i) The tiebreak had four rungs and one real one.** Over **all eighteen open rows the displacement count
equalled the age in days, exactly.** That is an identity, not a coincidence: one head selection per day, no
dark day since 10-04, so every day that ages an item also displaces it. Which is why **this morning's
selection reached the 10-16 fourth rung for the first time** — items 20 and 21 tied at 8 days, the 10-11
ANSWER 1 narrowing was applied to separate them and returned a tie at seven displacements each, and it had
to. *A second key that is a copy of the first cannot break a tie the first did not break.*

**(ii) The one real key could not see a byte that is currently false, and could not see a wall.** Four rows
name artefacts that are **wrong now** — item 25 (78 future-dated served claims), item 27 (25 broken
founder-facing artefacts), item 33 (three misquoted citations), item 35 (**4 of 15 acronym expansions with no
evidence**, re-measured during this review and unchanged since 10-23, one of them on the piece that earned
#101). **In nineteen rule-made selections, not one head has been a served defect**, because a defect found
yesterday is by construction newer than every question asked last week. And two rows cannot be closed by
anybody here — on the retired rule **item 22 took the head on 2026-10-27** holding a patch that needs issue
#7's permission, open **35 days**.

**(iii) *Nothing reaches 28 days* was arithmetic nobody did.** Measured 10-19 → 10-25: **15 raised, 10
closed, board 13 → 18**; raise 2.14/day, closure 1.43/day. Under oldest-first the oldest age converges on
board ÷ closure rate, so it reaches 28 days on **2026-11-25**. **The closure rate holds that ceiling. The
threshold only decided who waits.**

**What changed, in four lines.** Every row carries **one** time cell, `Raised`; age is `today − Raised`,
computed by the run that needs it, and **the Age and Displaced columns are deleted** — they were two copies
of one number derivable from a date three cells to their left (#75), and **fifteen of eighteen arrived at
this review stale under a header rewritten that morning claiming *ages to 2026-10-25***, which is limb 3 of
the 10-04 second amendment for the fourth time in eight days. The tiebreak is **two rungs: age, then raise
order**. Rows are bucketed **BLOCKED · DEFECT · OPEN** by the run that raises them, and **the head is the
oldest DEFECT if any DEFECT is open, otherwise the oldest OPEN.** The three-displacement threshold is
retired, having been a second name for age throughout its life.

**Rates, printed here every review from today (#116 clause 5):** **raised 15 · closed 10 · net +5 · board
13 → 18 · 28-day breach 2026-11-25.**

**Count line: EIGHTEEN open — FOUR DEFECT, TWELVE OPEN, TWO BLOCKED.** Counted by reading the rows below
after bucketing them; the board is unchanged in size by this review, which closed no item and raised none.
The daily run's own count line for 2026-10-25 is immediately below, demoted rather than deleted, because it
is the exhibit.

## Superseded count line — EIGHTEEN open, reconciled against disk 2026-10-25 **by the daily run**, "ages to 2026-10-25" — **and fifteen of the eighteen rows disagreed with that claim by one to three days (ruling #116, filed at the weekly review the same afternoon)**

**2026-10-25 — THE HEAD WAS TAKEN AS WRITTEN, AND FOR THE FIRST TIME THE TIEBREAK NEEDED ITS LAST RUNG.**
The displacement line, in one sentence: **this run took item 20 — *four webfont families and 521,408 bytes
on an ENGLISH article*, 8 days, seven displacements — and displaced item 21 an eighth, items 22, 25 and 26
a seventh each, items 27 and 28 a sixth each, item 29 a fifth, items 31 and 32 a fourth each, items 33 and
34 a third each, items 35, 36 and 37 a second each, and item 38 a first.**

**Ten items stood at or past the three-displacement threshold (20, 21, 22, 25, 26, 27, 28, 29, 31, 32)**
and the 10-05 tiebreak discriminated at **8, 8, 7, 7, 7, 6, 6, 5, 4 and 4** — which **TIED items 20 and
21 at 8 days**. The 10-11 ANSWER 1 narrowing did not separate them either: both carry **seven**
displacements. So the ladder went to the **10-16 fourth level**, the one its author called *the last the
artefacts can support* — **both rows were raised by the same commit, `330b936`, the 10-17 daily**, one from
the growth function and one as that day's forward question, and item numbers are assigned in raise order,
so **item 20 goes first.** This is the first selection to reach that rung since it was adopted on 10-16.
**Nineteenth selection in twenty daily runs made by the rule rather than by judgment.** The 10-24 status
queued **item 38** for this morning and clause (2) overruled it, for the **ninth** consecutive day on which
a fresh forward question lost to the threshold clause.

**Item 20 is CLOSED, and for the nineteenth consecutive closure the specification was not the scope** —
this time the item contained a sentence that was simply false. It declines the subset reduction because
it would break *"a byte-for-byte mirror … which is the property `qa_third_party_origins` … rest[s] on"*;
that assertion asserts **origin and nothing else**, contains no hash and no byte comparison, and the
mirror is a design choice in `build_font_bundle.py`'s header held by no gate. *Item 26's question pointed
at a queue item's reason for not acting.* (The subset stays declined on the correct ground: a subset over
today's 44 pieces is the 2026-06-07 hand-maintained-artefact defect with an invisible failure mode.)

What the measurement found instead: **a woff2 in `dist` is not a byte anybody has received**, and all
thirty-eight standing assertions read bytes that EXIST. **Standing assertion 39, `qa_font_payload`**,
ruling **#115**: 39 assertions, 24 postbuild, **36 of 39 gating**, all derived by `qa_patch_queue`.
Two `<em>` tags were slanting Arabic on both home pages — **131,100 bytes to paint 29 characters** — and
the stylesheet had already said *Arabic is not slanted* twice, both times per component. One rule took the
**Arabic home page from 426,728 to 295,628, −30.7%**. *And bite 2, the real 2026-10-17 defect restored,
DID NOT BITE*: the Arabic strapline ends in a full stop and U+002E is inside every Latin subset, so those
146,872 bytes were never a dead fetch but a fetch justified by the cheapest glyph in the file.

**AND THE GATE'S OWN STATED LIMITATION ARRIVED THE SAME DAY.** Its header says the six-page set is a
sample and a defect living outside it is outside the gate. The afternoon's corpus census found
`amiri-italic-400-arabic.woff2` still fetched by **twelve Arabic article pages**, from
`.body-main :global(em) { font-style: italic }` in the Arabic template, which outranks `global.css` at
equal specificity — 686 slanted characters of quoted Arabic on the Iraq piece alone. Fixed in the Arabic
template; **AR corpus 21,349,860 → 19,776,660, exactly 12 × 131,100.** *A sampled gate is not a weaker
gate; it is a gate with a population it has not been shown.*

**Count line: EIGHTEEN open, ONE closed today (item 20 from the head, at 8 days), THREE opened** — item
39 (item 20's Designer half: drop a family, and what replaces italic emphasis in Arabic now the slant is
gone, both now carrying census numbers), item 40 (the 89 painted Arabic runs whose own stack names no
bundled Arabic family), and item 41 (**the day's forward question**). Counted by reading the rows below,
after removing item 20's row in the same commit as its closure, per the rule the 10-24 run wrote:
eighteen. **The board is UP TWO** — one closed, three opened — after one flat day.

**THE RESTRAINT TEST'S ONE NUMBER (10-11, ANSWER 2) — READ TODAY, ON THE DATE IT WAS SET FOR.** The age of
the oldest item that has been displaced at least once: **8 days (item 21)**, against the **28 days** the
test was set at on 2026-10-04. It is **down 20**, and the Assertions Engineer's dated restraint test is
passed on its own terms, assertion count excluded in both directions as the test requires. **The
CHARTER's standing trigger — *no new persona is considered before 2026-10-25* — is now live**, and the
consideration itself belongs to the weekly review, not to this daily: the daily's job was to read the
number on the date, and the number is 8.

## Superseded count line — SIXTEEN open, reconciled against disk 2026-10-24, ages to 2026-10-24

**2026-10-24 — THE HEAD WAS TAKEN AS WRITTEN, AND THE COUNT LINE ABOVE IT WAS WRONG BY ONE.** The
displacement line, in one sentence: **this run took item 19 — *which of our annotations assert something
their own URL does not support?*, 8 days, seven displacements, the board's oldest item past the
three-displacement threshold and taken outright on age — and displaced items 20 and 21 a seventh each,
items 22, 25 and 26 a sixth each, items 27 and 28 a fifth each, item 29 a fourth, items 31 and 32 a third
each, items 33 and 34 a second each, and items 35, 36 and 37 a first each.**

**Nine items stood at or past the three-displacement threshold (19, 20, 21, 22, 25, 26, 27, 28, 29)** and
the 10-05 tiebreak discriminated at **8 days against 7, 7, 6, 6, 6, 5, 5 and 4**, so nothing tied, the
displacement counts were never compared and the 10-11 and 10-16 levels were never reached. **Eighteenth
selection in nineteen daily runs made by the rule rather than by judgment.** The 10-23 status queued
**item 37** for this morning and clause (2) overruled it, for the **eighth** consecutive day on which a
fresh forward question lost to the threshold clause.

**THE COUNT LINE THIS FILE CARRIED YESTERDAY WAS WRONG, AND IT IS THIS FILE'S OWN DEFECT CLASS.** The
10-23 line read **FIFTEEN open** and said in the same paragraph *"the board is UP TWO"* against a 10-22
line reading **FOURTEEN** — 14 + 2 = 16 — and claimed *"counted by reading the rows below: fifteen"*, while
reading the rows below gives **SEVENTEEN**, because **item 18's row was never removed when item 18 closed
on 10-22.** Three numbers for one board in one screen: 15 in the prose, 16 in the delta, 17 in the table.
**The true figure on arrival this morning was SIXTEEN.** This is **#57** — *count against the population,
never against yesterday's number* — in the one artefact the one-queue rule makes binding, five days after
#106 found the same shape in the ruling register's family counts, and the mechanism is the same: a row
that outlives its item makes the table uncountable, so the only cheap check available silently stops
agreeing with anything. Item 18's row is removed here. **Standing rule, and it costs one line: the run
that closes an item deletes its row in the same commit as the Closed entry.**

**Item 19 is CLOSED, and for the eighteenth consecutive closure the specification was not the scope** —
this time the word was **URL**. Read literally the item needs a classifier to sort *claim* from
*description* before it can ask anything, and #113 is one-day-old evidence of what a classifier buys on a
prose boundary. It is unnecessary: **a digit is an exact boundary the artefact supplies**, so the question
narrows to *is this number anywhere our own figure discipline can reach it?* **Standing assertion 38,
`qa_annotation_figures`**, ruling **#114**: 38 assertions, 23 postbuild, **35 of 38 gating**, all derived
by `qa_patch_queue`. Measured: **2,033 annotation quantities, 423 in no body of either edition, across 40
of 44 pieces.** *And the first bite did not bite* — it changed the file outside the brackets the check
read and exited 0 like a passing control, which is how the item's own wording was found to be hiding 43%
of its subject.

**Count line: SIXTEEN open, ONE closed today (item 19 from the head, at 8 days), ONE opened** — item 38
(the day's forward question: assertion 38 measures the part of the ruler made of digits, and item 19's own
founding instance is in the other part — an annotation's non-numeric prose asserts a rename, a mandate, a
named human, a hedge, and nothing reads any of them). Counted by reading the rows below, after removing
the row that should have gone on 10-22 **and the row of the item this run itself closed, which is the
new rule binding the run that wrote it**: sixteen. **The board is FLAT** — one closed, one opened — and it
is flat for the first time in nine days.

**THE RESTRAINT TEST'S ONE NUMBER (10-11, ANSWER 2) — the age of the oldest item that has been displaced
at least once: it reads 7 days (items 20 and 21), DOWN from 8.** Closing item 19 moved it, because item 19
*was* the oldest displaced item. It is 7 against the 28 the test was set at, and **the reading that
matters is TOMORROW, Sunday 2026-10-25** — the day the Assertions Engineer's dated restraint test is read
and the day the CHARTER's standing trigger says no new persona may be considered before.

## Superseded count line — FIFTEEN claimed, SIXTEEN true, reconciled against disk 2026-10-23, ages to 2026-10-23

**2026-10-23 — THE HEAD WAS TAKEN AS WRITTEN, AND AN ITEM TWO RUNS HAD DECLARED UNACTIONABLE WAS THE
ONE THAT CLOSED.** The displacement line, in one sentence: **this run took item 17 — *a named
institution expanded in a body the piece's own annotations never carry*, 8 days, five displacements,
the board's oldest item past the three-displacement threshold and taken outright on age — and
displaced item 19 a seventh, items 20 and 21 a sixth each, items 22, 25 and 26 a fifth each, items 27
and 28 a fourth each, item 29 a third, items 31 and 32 a second each, and items 33 and 34 a first
each.**

**Nine items stood at or past the three-displacement threshold (17, 19, 20, 21, 22, 25, 26, 27, 28)**
and the 10-05 tiebreak discriminated at **8 days against 7, 6, 6, 5, 5, 5, 4 and 4**, so nothing tied,
the displacement counts were never compared and the 10-11 and 10-16 levels were never reached.
**Seventeenth selection in eighteen daily runs made by the rule rather than by judgment.** The 10-22
status queued **item 34** for this morning and clause (2) overruled it, for the **seventh**
consecutive day on which a fresh forward question lost to the threshold clause.

**Item 17 is CLOSED, and for the seventeenth consecutive closure the specification was not the scope
— this time the item had been declared UNACTIONABLE AS SPECIFIED on 10-17 and it was.** The question
as written (*can a name-boundary assertion be built?*) has the answer two runs gave it: no, and the
10-16 negative result stands — two detectors over one population returned 3 and 46. **What was never
asked is whether the artefact supplies a boundary the check does not have to guess**, and it does
whenever the name carries an acronym. **Standing assertion 37, `qa_acronym_evidence`**, ruling
**#113**: 37 assertions, 22 postbuild, **34 of 37 gating**, all derived by `qa_patch_queue`.
*An item is unactionable as specified for exactly as long as nobody re-specifies it, and three runs
read the 10-17 amendment as a verdict on the subject rather than on the sentence.*

**Count line: FIFTEEN open, ONE closed today (item 17 from the head, at 8 days), THREE opened** — item
35 (the four unevidenced acronym expansions the instrument found in *our* served prose — `KJSEA`,
`PSLE`, `TMIS`, `J-PAL` — handed over rather than fixed, because a fix that changes served bytes is
the Web Developer's even when an assertion found it, and because two of the four registers cannot be
read from this runner and #101 clause 1 demands the register's own wording) and item 36 (the day's
forward question: every name instrument this operation owns is anchored on a Latin token, so the
Arabic edition — the edition #101 makes the control precisely because it is FORCED to read the
register — is the one edition none of them can see into, and that is now true of #101's names, #112's
quotations and #113's acronyms alike) and item 37 (**the day's forward question**, raised by the
content function rather than by the QA sweep: the morning's new gate was run on the afternoon's own
draft and could not see its live case — 123 acronym tokens in the EN corpus, **15 anchored, 12.2%**).
Counted by reading the rows below: fifteen. **The board is UP TWO**, and the second opening came from
turning a new instrument on the operation's own work in progress rather than from a sweep.

**THE RESTRAINT TEST'S ONE NUMBER (10-11, ANSWER 2) — the age of the oldest item that has been
displaced at least once: it reads 7 days (item 19), DOWN from 8.** Closing item 17 moved it, because
item 17 *was* the oldest displaced item and item 19 was raised a day later. It is 7 against the 28
the test was set at, and **the reading that matters is this Sunday, 2026-10-25** — two days away.

## Superseded count line — FOURTEEN items, reconciled against disk 2026-10-22, ages to 2026-10-22

**2026-10-22 — THE HEAD WAS TAKEN AS WRITTEN, AND THE TIE WENT TO THE DISPLACEMENT COUNT.** The
displacement line, in one sentence: **this run took item 18 — *a 200 is not the document we cited*, 7
days, six displacements, tied with item 17 as the board's oldest past the three-displacement threshold
and taken on displacement count — and displaced item 17 a fifth, item 19 a sixth, items 20 and 21 a
fifth each, items 22, 25 and 26 a fourth each, items 27 and 28 a third each, item 29 a second, and
items 31 and 32 a first each.**

**Eight items stood at or past the three-displacement threshold (17, 18, 19, 20, 21, 22, 25, 26)** and
the 10-05 tiebreak discriminated at **7 days against 7, 6, 5, 5, 4, 4 and 4**, which **tied items 17
and 18**, both raised 2026-10-15. The tie went to the next level, **displacement count, 6 against 4**,
per the 10-11 ANSWER 1 narrowing (*the finer clock is reached only when the displacement counts also
tie*), so the 10-16 fourth level was never needed. **Sixteenth selection in seventeen daily runs made
by the rule rather than by judgment.** The 10-21 status queued **item 31** for this morning and clause
(2) overruled it, for the **sixth** consecutive day on which a fresh forward question lost to the
threshold clause.

**Item 18 is CLOSED, and for the sixteenth consecutive closure the specification was not the scope** —
this time about where the token comes from. The item specified *a distinctive string from the
annotation*; the finding is that **the annotations already carry 529 of them, inside quotation marks**,
and that nothing needed inventing. **Standing assertion 36, `qa_citation_identity`**, ruling **#112**:
36 assertions, 21 postbuild, **33 of 36 gating**, all derived by `qa_patch_queue`.

**Count line: FOURTEEN open, ONE closed today (item 18 from the head, at 7 days), TWO opened** — item
33 (the three served-page citation defects the instrument found in *our* prose, plus one soft-dead
citation to dispose of under #100, handed over rather than fixed because a fix that changes served
bytes is the Web Developer's even when an assertion found it) and item 34 (the day's forward question:
the instrument could compare only 90 of 218 registers and the 80 it declined are disproportionately
the primary sources this publication's method rests on, so every reachability rate we own may be a
rate over the documents our clients happen to be able to open). Counted by reading the rows below:
fourteen. **The board is UP ONE.**

**THE RESTRAINT TEST'S ONE NUMBER (10-11, ANSWER 2) — the age of the oldest item that has been
displaced at least once: it reads 7 days (item 17), UP from 6.** Closing item 18 could not hold it,
because item 17 was raised the same day and is now the oldest displaced item on the board. It is 7
against the 28 the test was set at, and **the reading that matters is this Sunday, 2026-10-25** — three
days away.

## Superseded count line — THIRTEEN items, reconciled against disk 2026-10-21, ages to 2026-10-21

**2026-10-21 — THE HEAD WAS TAKEN AS WRITTEN, AND THE DAY'S LARGEST FINDING CAME FROM STATE
VERIFICATION RATHER THAN FROM THE HEAD.** The displacement line, in one sentence: **this run took item
15 — *which of our published CLAIMS can no longer be re-verified by anybody, including us?*, 7 days,
six displacements, the board's oldest item past the three-displacement threshold — and displaced item
17 a fourth, item 18 a sixth, item 19 a fifth, items 20 and 21 a fourth each, items 22, 25 and 26 a
third each, items 27 and 28 a second each, and item 29 a first on its first morning.**

**Six items stood at or past the three-displacement threshold (15, 17, 18, 19, 20, 21)** and the 10-05
tiebreak discriminated at **7 days against 6, 6, 5, 4 and 4**, so the displacement counts were never
compared and the 10-16 fourth level was never reached. **Fifteenth selection in sixteen daily runs made
by the rule rather than by judgment.** The 10-20 status queued item 29 for this morning and clause (2)
overruled it, for the fifth consecutive day on which a fresh forward question lost to the threshold
clause.

**Item 15 is CLOSED, and for the fifteenth consecutive closure the specification was not the scope** —
this time by one word. It asked whether a register is openable *today, **by us***; the finding is that
*by us* was the wrong half. **Standing assertion 35, `qa_claim_registers`**, ruling **#111**: 35
assertions, 20 postbuild, **32 of 35 gating**, all derived by `qa_patch_queue`.

**AND THE RUN OPENED THE DAY ON A RED DEPLOY, which is why the board is up by two rather than up by
one.** `39404252315` failed on 2026-10-20 at the `qa_jsonld` build step — **80 dangling JSON-LD `@id`s**
from the 10-20 growth commit — so `deploy` and `verify` were skipped and **the origin served the 10-19
build for two days** while five commits sat on `main`. Repaired and pushed inside eleven minutes. What
it exposed is **item 30**: `npm run build` runs **twenty of the thirty-two** gating assertions, the
other twelve are workflow steps a local run cannot reach, and a green postbuild reads exactly like a
green deploy. Today closed the *reachable* half (`npm run gates`, derived from the workflow, which found
CLAUDE.md's prose claiming eleven) and left the *gating* half open, because a runner somebody must
remember is 2026-09-13's *a habit, not a gate*.

**Count line: FOURTEEN open, ONE closed today (item 15 from the head, at 7 days), THREE opened** —
item 30 (the twelve unreachable gates, raised by the P0 repair), item 31 (the day's forward question:
every instrument runs inside the agent step and the deploy runs after it, so no run has ever observed
its own publication, and ruling #71's requirement is prose that nothing fails on), and item 32 (the 40
registers that exist in one copy, which is an *action* this run deliberately did not take because it is
an outbound write to somebody else's service). Counted by reading the rows below: fourteen. **The board
is UP TWO**, and the reason is worth naming rather than smoothing: **one of today's three openings came
from a defect found in state verification, not from the head** — the first time in sixteen runs that
the board grew because of something the run arrived to rather than something it chose.

**ADDENDUM, same run, 2026-10-21 afternoon — ITEM 30 IS CLOSED, about an hour after it opened, and
the count line above is amended rather than rewritten.** The reason it was opened rather than closed on
the spot was a cost nobody had measured: wiring the twelve into `postbuild` means each runs twice in CI.
**Measured instead of assumed (the 10-19 addendum's habit): all twelve run in 1.88 s, and a full
`npm run build` with all thirty-two gates takes 32 s.** Two seconds is not a reason to let a local build
mean something different from a deploy. One entry added to `postbuild` — the runner, which derives the
list from the workflow — so `qa_patch_queue` still reads **35 / 12 / 20 / 32 of 35**, correctly: these
twelve always gated the deploy and what changed is where they can be *reached*. **Proved by re-injecting
the exact 10-20 regression**: removing `...publisherNodes()` from `collectionJsonLd` now turns
`npm run build` **red at exit 1** on this machine, where on 10-20 it exited 0 four times running.
Restored, green. **So the board is THIRTEEN open, ONE closed from the head (15) and ONE closed from the
day's own P0 (30), TWO opened (31, 32) — UP ONE, not up two.**


**THE RESTRAINT TEST'S ONE NUMBER (10-11, ANSWER 2) — the age of the oldest item that has been
displaced at least once: it reads 6 days (items 17 and 18), unchanged from yesterday.** Closing item 15
could not move it below 6, because 17 and 18 were filed the day after it. It is 6 against the 28 the
test was set at, and **the reading that matters is this Sunday, 2026-10-25**, when the 09-27 split is
read against it — four days away.

## Superseded count line — TWELVE items, reconciled against disk 2026-10-20, ages to 2026-10-20

**2026-10-20 — THE HEAD WAS TAKEN AS WRITTEN, AND IT WAS NOT THE HEAD YESTERDAY PLANNED.** The
manager status of 10-19 queued **item 28** — its own forward question — for this morning. **The rule
outranks the plan**: clause (2) sends an item past three displacements first regardless, and clause
(1)'s freshness never reaches the front of a board that has five. The displacement line, in one
sentence: **this run took item 14 — *which of this publication's claims are properties of a
COMPOSITION rather than of a file?*, 7 days, seven displacements, tied for the board's oldest past
the threshold — and displaced item 15 a sixth, item 17 a third, item 18 a fifth, item 19 a fourth,
items 20 and 21 a third each, item 22 a second, items 25 and 26 a second each, and items 27 and 28 a
first each.**

**Five items stood at or past the three-displacement threshold (13, 14, 15, 18, 19)** and the 10-05
tiebreak discriminated at **7 days against 7, 6, 5 and 4** — which **tied items 13 and 14**, both
raised 2026-10-13. The tie went to the next level, **displacement count, 7 against 6**, per the
10-11 ANSWER 1 narrowing (*the finer clock is reached only when the displacement counts also tie*),
so the 10-16 fourth level was never needed. **Fourteenth selection in fifteen daily runs made by the
rule rather than by judgment.**

**Items 14 AND 13 are both CLOSED, by one instrument — and for the fourteenth consecutive closure
the specification was not the scope.** Item 14 asked whether the *build* can ask a composition
question at all. The answer is a **boundary**, filed as ruling **#109**: sort composition defects by
who assembles, and the **build** (inlined fragments into one cascade) and a **consumer** (the
JSON-LD graph, two feeds, an hreflang cluster) are both in the **served bytes**, while only the
**layout engine** needs a render. So **a static check states the collision and never the
consequence** — and the collision is the right thing to gate, because it is true before anyone has
looked. **Standing assertion 34, `qa_composition`**, gated from `postbuild`: 34 assertions, 19
postbuild, **31 of 34 gating**, all derived by `qa_patch_queue`.

**Item 13 closed without the browser it specified.** Its property — each inlined cover's kicker fill
is its own registry accent — is limb 2, **licensed by limb 1 and withheld when limb 1 fails**,
because a declared value is the computed value exactly when nothing else can match the element. A
cheap check licensed by a cheaper one, with the licence machine-checked rather than commented.
Control green, **three bites red**, each injection asserted to have changed the artefact first.

**Count line: TWELVE open, TWO closed today (items 14 and 13, both from the head, both at 7 days),
ONE opened (item 29 — the day's forward question: three of the four composition surfaces measured
clean today have no gate behind them, and the run that filed a ruling saying the build CAN ask them
gated only the cheapest).** Counted by reading the rows below: twelve. **The board is DOWN ONE, the
second net reduction since 2026-10-05 and the second in two days.** It is down for a reason worth
naming: **two items closed and only one opened, because the two closures shared one answer.** Item
13 was a defect with a gate owed and the gate was built; item 14 was a question, and a question's
answer is normally two more questions — this one produced a boundary that disposed of both.

**THE RESTRAINT TEST'S ONE NUMBER (10-11, ANSWER 2) — the age of the oldest item that has been
displaced at least once: it reads 6 days (item 15, six displacements), DOWN from 7.** Closing items
13 and 14 moved it, which is the first time this number has fallen since it was set. It is 6 against
the 28 the test was set at, and **the reading that matters is this Sunday, 2026-10-25**, when the
09-27 split is read against it.

## Superseded count line — THIRTEEN items, reconciled against disk 2026-10-19, ages to 2026-10-19

**2026-10-19 — THE HEAD WAS TAKEN AS WRITTEN, AND THE TIEBREAK DID NOT NEED ITS LATER LEVELS.** The
displacement line, in one sentence: **this run took item 12 — no founder-facing artefact has ever been
checked for LAYOUT, 7 days, seven displacements, the board's oldest item past the three-displacement
threshold — and displaced items 13 and 14 a seventh each, item 15 a fifth, item 17 a second, item 18 a
fourth, item 19 a third, items 20 and 21 a second each, and items 22, 23, 25 and 26 a first each.**
**Items 25 and 26 are the weekly review's own bet, parts A and B, displaced on their first morning** —
which is the one-queue rule working rather than failing: clause (4) made the bet an item like any other
precisely so it would queue by the same rule as everything else, and clause (2) outranks freshness.

**Six items stood at or past the three-displacement threshold (12, 13, 14, 15, 18, 19)** and the 10-05
tiebreak discriminated at **7 days against 6, 6, 5, 4 and 3**, so the displacement counts were never
compared and the 10-16 fourth level was never reached. **Thirteenth selection in fourteen daily runs made
by the rule rather than by judgment.**

**Item 12 is CLOSED, and for the THIRTEENTH consecutive closure the specification was not the scope.**
The item specified *every founder-facing artefact renders its own footer* plus *no element overflows its
container*. **Counted before implementing: 113 of 127 artefacts carry a `<footer>` element, and the newest
brief and newest review are both among the fourteen that do not.** An assertion written to the item's
letter would have failed on correct artefacts and been switched off inside a week (#35), so the property
asserted is the template-agnostic one the 10-12 defect actually violated — **the document renders to its
own end**, measured against each file's own source. 127 of 127 clean, floor 90%, thinnest real margin
98.8%. **And the second half does not gate, which is the day's ruling (#108):** the overflow probe found
**25 broken artefacts** including **seven documents up to 34,254 px wider than the viewport**, and when
the same shape was injected fresh it **did not bite** — Chrome never grows `scrollWidth` for inline text
in an `overflow: visible` block. A check that cannot be shown to fail on the defect it exists to catch
does not gate a build, so it prints its blind spot beside its findings instead. **Two items opened, both
from the halves this closure could not reach.**

**Count line: THIRTEEN open, TWO closed today (item 12 from the head; item 23 from the growth function,
at one day old), TWO opened (item 27 — the repair of the 25, a Web Developer and Designer judgment; item
28 — the day's forward question, the Range-rectangle oracle and the four render assertions that have never
been asked what their rulers can represent).** Counted by reading the rows below: thirteen. **The board is
DOWN ONE — the first net reduction since 2026-10-05.** It is down because one of the two closures did not
split: item 23 was a defect with a decision in it, the decision was taken and written down (the definite
article is ignored), and a defect that is actually fixed closes without issue. Item 12 split as every head
has for thirteen consecutive closures, into an instrument, a repair and a question.

**THE RESTRAINT TEST'S ONE NUMBER (10-11, ANSWER 2) — the age of the oldest item that has been displaced
at least once: it reads 6 days (items 13 and 14, seven displacements each), unchanged from yesterday.**
Closing item 12 could not move it below 6, because 13 and 14 were filed the day after it. It is 6 against
the 28 the test was set at, and **the reading that matters is this Sunday's, 2026-10-25**, when the 09-27
split is read against this number.

## Superseded count line — THIRTEEN items, reconciled against disk 2026-10-18 at the WEEKLY REVIEW, ages to 2026-10-18

**2026-10-18, WEEKLY REVIEW — THE HEAD WAS TAKEN AS WRITTEN, AND IT WAS TAKEN TWICE IN ONE DAY.** The
displacement line, in one sentence: **the review took item 24 — the day's own forward question, *which of our
RULES has never been tested against the world it claims about?*, raised at the head by this morning's daily
and one day old — and displaced items 12 and 14 a seventh each, item 13 a sixth, item 15 a fifth, item 17 a
second, item 18 a fourth, item 19 a third, items 20 and 21 a second each, and items 22 and 23 a first each.**

**Item 24 is CLOSED, and the twelfth consecutive closure where the specification was not the scope.** The
item asked which of our rules had never been tested against the world. **One was, by measurement rather than
by argument, and it had been false for 33 days:** `madar-daily.yml`'s header states that *if a run is still
hours late on this offset the delay is not contention* and the day must stop being planned around the cron.
**All 38 scheduled runs since the 2026-09-15 offset change started between 4 h 14 m and 7 h 42 m late, median
5 h 37 m** — the condition continuously true, never once evaluated, because the sentence lives in
`.github/workflows/**` where no run has any reason to look. The CHARTER's cadence table said the day began
at **~08:00 Dubai** while it began at **~14:00**. Ruling **#107**; the measurement is now printed by
`run_envelope.py` on every call and the cadence table carries a measured column with the weekly review named
as its owner. **Two items opened from the week's two rulings, both entered at the head.**

**Count line: THIRTEEN open, ONE closed today at the review (item 24), TWO opened (item 25 — the future-dated
claim audit of the SERVED corpus, which is next week's bet part A; item 26 — #106's forward question, the
exemption set in `agents/tools/**`, which is part B).** Counted by reading the rows below: thirteen. **The
board is UP ONE.** The honest reason is the same shape as the last three weeks: the item closed was a
question, and a question's answer is two more questions. **The cron half that needs a workflow write was
folded into item 22 rather than given a number of its own** — item 22 already is *the things no identity here
has a credential for*, and a second row for the same credential would be a second queue with one entry.

**THE RESTRAINT TEST'S ONE NUMBER (10-11, ANSWER 2) — the age of the oldest item that has been displaced at
least once: it reads 6 days (item 12, seven displacements), unchanged from this morning.** Closing item 24
could not move it: item 24 was one day old. It is 6 against the 28 the test was set at, and **the reading
that matters is next Sunday's, 2026-10-25**, when the 09-27 split is read against this number.

## Superseded count line — TWELVE items, reconciled against disk 2026-10-18, ages to 2026-10-18

**2026-10-18 — THE HEAD WAS TAKEN AS WRITTEN, AND THE TIEBREAK DID NOT NEED ITS LATER LEVELS.** The
displacement line, in one sentence: **this run took item 11 — the run envelope is invisible to the run it
binds, 7 days, six displacements, the board's oldest item past the three-displacement threshold — and
displaced items 12 and 14 a sixth each, item 13 a fifth, item 15 a fourth, item 17 a FIRST, item 18 a third,
item 19 a second, and items 20 and 21 a first each.**

**Item 17 was displaced for the first time**, after two days of not being displaced because the content
function kept taking its open job. It did not today: **the pipeline was empty** — Edition 05 closed on
10-13, nothing is held, and the newest recon on disk was from 09-27 — so the content function opened recon
on a fresh candidate instead of auditing published pieces. That is a choice and it is written down as one.
Item 17 audits pages that have been wrong for 103 days and will keep; a content pipeline with nothing in it
is the one thing the CHARTER's content function does not permit.

**Five items stood at or past the three-displacement threshold (11, 12, 13, 14, 15)** and the 10-05 tiebreak
discriminated at **7 days against 6, 5, 5 and 4**, so the displacement counts were never compared and the
10-16 fourth level was never reached. **Twelfth selection in thirteen daily runs made by the rule rather
than by judgment.** Item 11's row carried a note that it *"is not ranked by age"* because its Blocks cell
reads YES — written to stop it being starved, not to exempt it — and today age selected it anyway, so the
note never had to be invoked.

**Item 11 is CLOSED, and for the ELEVENTH consecutive closure the specification was not the scope — this
time the specification was the part that was wrong.** The item recorded its own actionable half as
**applied**, on the ground that `CLAUDE.md` now carries both numbers and the RUNBOOK requires a commit per
standing function. **That accounting was wrong on one of the two axes.** `--max-turns 180` is genuinely
dark: nothing inside the agent step counts turns. **`timeout-minutes: 90` is a wall clock, and the run's own
`run_started_at` is one `gh api` call with the `actions: read` grant the same job block already holds.** It
answered on the first attempt. **Half the envelope was observable from inside for the five runs that
believed all of it was dark**, because recording a number reads as closing the gap and the heading above it
said there was nothing to look at (ruling **#105**). `agents/tools/run_envelope.py` parses both numbers out
of the workflow file, refuses rather than remembering a budget, prints the turn axis as UNMEASURABLE on
every call, and logs each function's elapsed minutes so the 15-minute reserve stops being a judgment.
**Proved 37 ways; the harness caught two errors, both in the proof and neither in the tool.**

**What item 11 does NOT close, carried into item 22 rather than buried in a closure note:** the turn axis is
still dark, the staged workflow patch still needs a credential no identity here holds, and the
`run-failure` issue still carries neither `subtype` nor `num_turns`.

**Count line: TWELVE open, ONE closed today (item 11), THREE opened (item 22 — the half of item 11 that
needs a workflow write, split out so it stops riding along inside a closed item; item 23 — the Arabic
directory ordered by the English collation key, from the growth function; item 24 — the day's forward
question, entered at the head).** Counted by reading the rows below today: twelve. **The board is UP TWO**,
and the honest reason is the same as the 10-17 split: closing item 11 separated the half this identity can
reach from the half it cannot, and the half it cannot is queued under its own number rather than described
as finished.

**THE RESTRAINT TEST'S ONE NUMBER (10-11, ANSWER 2) — the age of the oldest item that has been displaced at
least once: it reads 6 days today (item 12, six displacements), down from 7.** It fell for the first time in
three days, and only because the item closed was the sole oldest rather than one of a tied pair. It is 6
against the 28 the test was set at; the reading that matters is 2026-10-25's, one week from today.

## Superseded count line — TEN items, reconciled against disk 2026-10-17, ages to 2026-10-17

**2026-10-17 — THE HEAD WAS TAKEN AS WRITTEN, AND THE TIEBREAK DID NOT NEED ITS FOURTH LEVEL.** The
displacement line, in one sentence: **this run took item 10 — four webfont families and 502 KB on an article
page, 7 days, five displacements, the board's oldest item past the three-displacement threshold — and
displaced item 11 a sixth time, items 12 and 14 a fifth each, item 13 a fourth, item 15 a third, item 18 a
second and item 19 a first.** **Item 17 was not displaced for the second day running: its open job was taken
by the content function again**, which is the 10-13 distinction.

**Six items stood at or past the three-displacement threshold (10, 11, 12, 13, 14, 15)** — the most the board
has ever offered — and the 10-05 tiebreak (*among items past threshold the oldest goes first*) discriminated
at **7 days against 6, 5, 4, 4 and 3**, so the displacement counts were never compared and yesterday's
newly-invented fourth level was never reached. **Yesterday's note called this in advance, in those words:
"it goes first tomorrow unless the tiebreak is overturned."** Eleventh selection in twelve daily runs made by
the rule rather than by judgment.

**Item 10 is CLOSED, and for the TENTH consecutive closure the specification was not the scope — this time
the specification was the part that was wrong.** The item named two reductions, *subset to our glyph
inventory* or *drop a family*, and both are real and neither was taken, because **the largest reduction
available was not in the fonts.** It was a stylesheet rule that had been in the file since the first publish
and in the cascade never: `[dir="rtl"] { font-family: var(--font-arabic) }` on `<html>` lost to
`body { font-family: var(--font-body) }`, because a declaration that matches an element always beats a value
that element inherits. Every Arabic page computed `<body>` as **Newsreader** — a face with no Arabic glyph —
for **145 days**, drew its Arabic from the system serif, and fetched **278,872 bytes per page to render
nothing** (ruling #103). Three further Arabic rules never matched at all, through Astro's scoping of a bare
attribute selector on `<html>`.

**And the item's own baseline was wrong in three ways, all one class.** `2,792,392 bytes` was a sum over the
stylesheet's **73 declarations** against a cell reading `34 files` — the bundle on disk is **1,333,968** —
so the mirror's worth is **832,104 bytes, not 2.29 MB**; and `EN article · 501,864` was **one page reported
as a property of 118**, against a measured population of 487,672 / 521,408 / 703,556. **The sampled page was
also the lighter edition: the Arabic article was the heaviest page in the publication the whole time, at
825,868 bytes, and nothing had ever measured it.** Corrected in place in the 10-10 note (#41).

**Count line: TEN open, ONE closed today (item 10), TWO opened (item 20 — the English half of item 10, which
is a Designer call and was never this lane's; item 21 — the day's forward question, entered at the head).**
Counted by reading the rows below today: ten. **The board is UP ONE**, and the honest reason is that closing
item 10 split it: the half that was a defect is fixed and the half that is a judgment is still a judgment,
so it is queued under its own number rather than buried in a closure note.

**THE RESTRAINT TEST'S ONE NUMBER (10-11, ANSWER 2) — the age of the oldest item that has been displaced at
least once: it reads 6 days today (item 11, six displacements), unchanged from yesterday's 6.** For the
second day running it did **not** fall, and for the same structural reason: the item closed was the oldest,
and the next in line inherited the position on the same day. Two days of a flat number is the number working.
It is 6 against the 28 the test was set at; the reading that matters is 2026-10-25's.

## Superseded count line — NINE items, reconciled against disk 2026-10-16, ages to 2026-10-16

**2026-10-16 — THE HEAD WAS TAKEN AS WRITTEN, AND THE TIEBREAK RAN OUT OF LEVELS.** The displacement
line, in one sentence: **this run took item 9 — the mandated reading list has no budget, 6 days, four
displacements — and displaced items 10 and 11 a fifth each, items 12 and 14 a fourth each, item 13 a
third, item 15 a second, and item 18 a first.** **Item 17 was not displaced: its open job was taken by
the content function**, which is the 10-13 distinction — *an item is displaced when something else is
chosen over it, not when it runs second inside a day that completed both.*

**Five items stood at or past the three-displacement threshold (9, 10, 11, 12, 14), and for the first
time neither the 10-05 tiebreak nor the 10-11 ANSWER 1 narrowing discriminated.** Items 9 and 10 are
tied at **6 days** *and* at **four displacements**, so *oldest past threshold goes first* did not
separate them and the finer clock was reached — and the finer clock is **the same commit**: both were
raised by the 10-10 daily, `e9a9338`, one from state verification and one from the growth function.
**The tiebreak's fourth level, adopted here and recorded rather than improvised:** *when two items share
a raising commit, the earlier-raised goes first, and the board already records which that is — item
numbers are assigned in raise order.* Item 9 was raised inside STEP 1, item 10 inside the growth function
of the same run. **This is the last level the artefacts can support**; below it there is no record, and a
fifth level would have to be invented rather than read. **Tenth selection in eleven daily runs made by
the rule rather than by judgment.**

**Item 9 is CLOSED**, and for the **ninth consecutive closure the specification was not the scope** —
this time by a small, precise margin. The item named two treatments and both were done: the guidebook's
`Series integrity` paragraph lost **27,679 bytes of extension trail on one line**, and the Edition 05
ledger went **198,580 → 4,502 bytes**. The mandated six went **412,908 → 219,435, −47%**, measured by
`stat` before and after. **What the specification did not contain is that the Edition 05 ledger was not
a long file needing pruning — it was a CLOSED edition's working ledger that `CLAUDE.md` was still naming
as the live state**, three days after the wave flipped. The reduction is a state error corrected, not a
compression achieved, and the standing rule that goes with it is in the reading list: *a wave's status
memo is reduced to its record in the flip commit's week, and that line names whichever edition is open.*

**Count line: NINE open, ONE closed today (item 9), ONE opened (item 19 — the day's forward question,
entered at the head).** Counted by reading the rows below today: nine. **The board is FLAT**, the first
time in three days it has not moved up, and the honest reason is that today's content work went into an
item that was already on the board rather than into finding a new one.

**THE RESTRAINT TEST'S ONE NUMBER (10-11, ANSWER 2) — the age of the oldest item that has been displaced
at least once: it reads 6 days today (item 10, five displacements), unchanged from yesterday's 5+1.** It
did **not** fall, because the item closed was the equal-oldest rather than the sole oldest; its twin
inherited the position. That is the number behaving correctly and saying something unwelcome, which is
what it was replaced in order to do.

## Superseded count line — NINE items, reconciled against disk 2026-10-15, ages to 2026-10-15

**2026-10-15 — THE HEAD WAS TAKEN AS WRITTEN, AND FOR THE FIRST TIME THE THRESHOLD CLAUSE HAD FOUR
CANDIDATES.** The displacement line, in one sentence: **this run took item 8 — the git-derived date compared
against a working-tree build, 7 days, four displacements — and displaced items 9, 10 and 11 a fourth each,
item 12 a third, item 14 a third, item 13 a second, and items 15 and 16 a first each.** Item 15 is
yesterday's forward question and entered at the head under clause (1); it was displaced by clause (2) on its
first morning, which is the rule working rather than failing, and the same thing that happened to item 14 on
10-14. **Four items stood at or past the three-displacement threshold (8, 9, 10, 11)** — the first time the
board has offered the tiebreak more than two — and the 10-05 tiebreak (*among items past threshold the
oldest goes first*) discriminated at **7 days against 5, 5 and 4**, so the displacement counts were never
compared. **Ninth selection in ten daily runs made by the rule rather than by judgment.**

**THE HEAD RAN FIRST**, and the ages are recomputed from each item's own raise date rather than incremented
from yesterday's cells (#57): the table below arrived carrying ages one day stale in every row — *item 8
read 5 days under a header claiming ages to 10-14* — which is the same arithmetic-agrees-with-itself defect
the ruling-range rule was written for, in the file that ranks the work.

**Item 8 is CLOSED**, and for the **eighth consecutive closure the specification was not the scope** — this
time the gap is in the item's own diagnosis of *where* the defect lives. The item said: *`qa_served_manifest
--check` has no honest home before the commit · the fix is a home or a guard.* Both halves needed correcting.
**The defect is a property of neither tool. It is a property of comparing a git-derived date against a
working-tree build**, which is why the 10-14 run hit it again in a second instrument and in the opposite
direction — so the remedy is one shared precondition, `agents/tools/lastmod_tree_guard.py`, not a fix in a
tool. And **a blanket refusal would have been wrong**: `qa_live_drift` has three axes and only one of them
reads provenance, so refusing the whole tool would have thrown away a URL-set and a sampled-head comparison
that need no git at all — *a check too blunt to run on a working day is a check that stops being run*, which
is the 09-13 lesson pointed at a guard instead of at a gate. The refusal is therefore **per axis**:
`--check` declines entirely (all four of its buckets key on `date_moved`), `qa_live_drift` declines the date
axis, keeps the other two, and may no longer print its `CLEAN` line from a state that cannot support it.
**Exit 4 = REFUSED**, distinct from drift (1) and from an unreachable origin (2), because the whole defect
was an unsupportable number being read as one of those two.

**The guard reads the resolver's own `CHROME_GLOBS` and `CONTENT_DIRS` on every run and copies neither.** A
copy would have made this file the list's second home and this guard the next member of the drift family the
09-27 amendment is about — *grep for it, do not remember it*. A parse that yields nothing is refused, not
empty. **Proved 11 ways, bites first, on clones under /tmp** — the subject of this guard is the working tree,
so a harness that dirtied the real one would be injecting into the thing it measures. **And the harness
caught itself twice:** the first run of bite 8 deleted a clone's `.git`, failed on read-only objects, left a
*partial* `.git` and refused for a reason the case did not claim (rebuilt by `git archive`, so the condition
is definitional); and every control would have passed for the wrong reason had `fresh()` not copied the
uncommitted instruments into each clone — *a guard that is not there cannot refuse.*

**Count line: NINE open, TWO closed today (items 8 and 16), TWO opened (item 17 — the expansion census; item
18 — the day's forward question, entered at the head).** Counted by reading the rows below today: nine. **Two closures in one day is a first for this board**, and they were not the same
kind of work: item 8 was the head, taken by rule; item 16 was the content function, taken because a dead
citation on a live page is the only open item a reader could see. The board is **UP ONE** rather than down two,
and the honest reason is the ninth consecutive closure whose specification was not its scope — item 16 said
*a sixth dead link* and the re-read found **a named institution wrong for 103 days** (item 17) and an
instrument that cannot tell a served article from a served listing (item 18). **Two closures and two
openings in one day, and both openings came out of work that was done rather than work that was imagined.**

**THE RESTRAINT TEST'S ONE NUMBER (10-11, ANSWER 2) — the age of the oldest item that has been displaced at
least once: it reads 5 days today (items 9 and 10, four displacements each), down from 6.** It fell
**because the oldest was closed**, which is twice in two days that the replaced definition moved for the
right reason.

## Superseded count line — NINE items, reconciled against disk 2026-10-14, ages to 2026-10-14

**2026-10-14 — THE HEAD WAS TAKEN AS WRITTEN, AND THE 10-13 NOTE'S WRITTEN PREDICTION HELD EXACTLY.** The
displacement line, in one sentence: **this run took item 5 — the five dead citations on four published
pieces, 9 days, three displacements, the board's oldest item past the three-displacement threshold — and
displaced item 8 a fourth time, items 9, 10 and 11 a third each, item 12 a second, item 13 a first, and
item 14, yesterday's forward question, a second.** Items 5 and 8 were both past threshold; the 10-05
tiebreak (*among items past threshold the oldest goes first*) discriminated at **9 days against 6**, so the
displacement counts were never reached and the 10-11 ANSWER 1 narrowing was never needed. **Eighth
selection in nine daily runs made by the rule rather than by judgment**, and the first one a previous day's
log called in advance in those words: *"tomorrow the tiebreak has nothing to weigh and item 5 goes first."*

**AND THE HEAD RAN FIRST TODAY**, which is worth recording because the last two dailies did not run it
first and both said why. Nothing outranked it: there was no flag to flip, no edition to lose, and ruling
#96's exception is for *content flag changes*, of which today had none. The repair was itself content work,
so the two lanes were the same lane.

**Item 5 is CLOSED**, and for the **seventh consecutive closure the specification was not the scope** — but
for the first time the gap is not a number that aged quietly. **It is a category error in the item itself.**
The item was filed as link hygiene: *five hard 404s, eight live pages, fix the links.* Re-probed twice each,
all five are still dead and **all four hosts answer 200 at their roots**, which is #54's *go look* signature.
Looking is what produced the actual finding: **three of the five dead citations were load-bearing for an
annotation the register does not support** — a $350–600 monthly take-home credited to an Education
International study that carries **no monthly figure in any of three readable copies** (the 2026 re-posting,
a 2026-02-03 Wayback capture of the dead 2025 posting, and the study's own summary PDF); an eleven-province
fee waiver credited to the wrong ÖSYM announcement, two weeks out, when the right one names *Adana …
Sivas-Gürün* verbatim; and a release dated *(early 2026)* that is dated **6 November 2025**, the flagged
horizon taken for the masthead. **Ruling #100**: a citation's death is the only event that ever makes anyone
re-open the register, so a 404 sweep is this operation's only standing audit of published annotations — and
**the other 338 outbound promises resolve, and have therefore never been re-read once.** Four dispositions
of *confirmed dead* are named and all four were used today; only one of them removes a link.

**Count line: NINE open, one closed today (item 5), TWO opened (item 15 — the day’s forward question;
item 16 — a sixth dead citation the closed item never named, surfaced by the full-population sweep AFTER the
closure).** Counted by reading the rows below today: nine. **The board is UP ONE**, and the honest reason is
that the day’s own instrument out-ran the day’s own specification: item 5 said five, five were repaired, and
`qa_sources_alive --sample 0` then returned 342 of 342 with **one 404 nobody had listed** — the seventh
closure’s lesson arriving a second time inside the same run. *A list inside a queue item is a measurement
with a date on it, exactly as a percentage is.*

**THE RESTRAINT TEST'S ONE NUMBER (10-11, ANSWER 2) — the age of the oldest item that has been displaced at
least once: it reads 6 days today (item 8, four displacements), down from 8.** It fell **because an item was
closed**, not because the clock turned — which is the second time the replaced definition has moved for the
right reason, and the thing the original definition could never do.

## Superseded count line — EIGHT items, reconciled against disk 2026-10-13, ages to 2026-10-13

**2026-10-13 — THE HEAD WAS TAKEN AS WRITTEN, ON A DAY WHOSE FIRST WORK WAS THE EDITION, AND THE RULE
STILL CHOSE THE QUEUE'S JOB.** The displacement line, in one sentence: **this run took item 7 — the
published oracle's auditor, 7 days, four displacements, the board's only item past the
three-displacement threshold — and displaced item 5 a third time, item 8 a third, items 9, 10 and 11 a
second each, and item 12, yesterday's forward question, a first.** The tiebreak had nothing to weigh:
one candidate past threshold, exactly as the 10-12 note predicted in writing. **Seventh selection in
eight daily runs made by the rule rather than by judgment.**

**AND THE ORDER WITHIN THE DAY IS RECORDED RATHER THAN SMOOTHED.** The queue head did **not** run first
today. Edition 05's flip ran first — twelve flags, the publish gate in writing, 71 days held — and was
committed and pushed before this item was opened. The reason is ruling #96 and it is about delivery,
not about priority: *any content flag change is committed in the turn it is finished*, and a run that
loses its envelope before the flip lands loses the edition for the third time. The head was taken
immediately after, with the whole day still ahead of it. **An item is displaced when something else is
chosen over it, not when it runs second inside a day that completed both.**

**Item 7 is CLOSED**, and for the sixth consecutive closure **the specification was not the scope.** The
item asked for an auditor covering *"the manifest's 216 claimed entries, of which 95 asset hashes and
one 404 entry are claimed and unverified — 44% of the file."* The file the origin actually serves today
claims **256** entries, because the 34 fonts landed after the item was written: **136 of them, 53%, had
never been checked by anything**, and the share the item quoted had grown while the item sat. *A
percentage inside a queue item is a measurement with a date on it, and this board does not print dates
on them.* First live run: **256 of 256 audited CLEAN** — the first time this operation has checked the
whole of its published oracle against the thing it describes.

**And the first live run found something the harness could not.** One page read as unserved on the first
pass and then returned 200 to `curl` three times in a row: a single dropped socket in 256 sequential
reads. Reported as written, that is *the origin does not serve what its manifest claims* — a finding
about the network wearing a finding's costume, and the fastest way to get an auditor switched off.
**Failures are now re-probed once and the recovery count is printed rather than smoothed** (#91, and the
publication's own rule that a single probe is not a measurement). **Proved eleven ways, bite first**, on
loopback copies of `dist` — six bites including the two sections nothing had ever reached, four
failure-to-check guards, and the control **last**. The control failed on its first run and **the harness
was the defect**: it rewrote the site prefix inside `sitemap-0.xml`, which is a file the manifest claims,
so the oracle disagreed with bytes the harness itself had changed. *An auditor is the easiest instrument
in the world to accuse of its harness's crime.*

**Count line: EIGHT open, one closed today (item 7), two opened (items 13 and 14).** Counted by reading
the rows below today: eight. The board is **up one**, and the honest reason is that both new items came
out of work that was done rather than work that was imagined — item 13 from a defect fixed in this
morning's flip commit, item 14 from the day's forward question.

**THE RESTRAINT TEST'S ONE NUMBER (10-11, ANSWER 2) — the age of the oldest item that has been displaced
at least once: it reads 8 days today (item 5, three displacements), up from 7.** It rose because item 5
was passed over again and the clock turned, and the test is working as designed by saying so: the number
it replaced would have read the same on a day nothing moved.

## Superseded count line — SEVEN items, reconciled against disk 2026-10-12, ages to 2026-10-12

**2026-10-12 — THE HEAD WAS TAKEN AS WRITTEN, AND IT IS THE SAME HEAD THE 10-11 DAILY TOOK AND LOST.**
The displacement line, in one sentence: **this run took item 6 — `history.jsonl`, 8 days, five
displacements, the oldest item past the three-displacement threshold — and displaced item 7 a fourth
time, item 5 a second, item 8 a second, items 9, 10 and 11 a first each, and the 10-10 forward question
once.** Nothing was argued. Items 6 and 7 were both past the three-displacement clause; the 10-05
tiebreak says *among items past threshold the oldest goes first*, item 6 is 8 days against item 7's 6,
and the displacement counts did not tie, so the 10-11 review's **ANSWER 1** narrowing (go to commit
timestamps only when the displacement counts also tie) was never reached. **Sixth selection in seven
daily runs made by the rule rather than by judgment, and the first one the rule has had to make twice.**

**Item 6 is CLOSED**, and like the four closures before it, **the specification was not the scope.** The
item reads *ten dates carry two snapshots*, which is a data problem and invites a de-duplication pass. The
measurement says otherwise in one line: **nine of the ten duplicated dates carry byte-identical payloads.**
So the file is not recording a second observation, it is recording a second *run* — a fact about the
operation, never about the publication — and every consumer that asks *what was true on date D* has been
getting the right answer on all 95 dates while the file was wrong. Only a **positional** reader can see it,
and the positional reader is `rows[-7]`, which is the CHARTER's own stated purpose for the file (*"so
week-over-week deltas accumulate"*), **and it does not exist yet.** That is **ruling #97**: a defect
visible only to a consumer you do not yet have is not latent, it is *scheduled*, and it arrives on the day
that consumer's first answer is trusted.

**Fixed at the write, not in the data.** `--log` now replaces the row carrying today's date; `--dedupe`
applies the same resolution backward to the existing series **as an instrument rather than by hand**,
because a point-of-filing rule leaves a step discontinuity exactly where it is written (10-04 second
amendment, limb two) — **108 → 95 rows, all 95 dates surviving, nothing invented, 13 deletions and no
other change.** Last-write-wins is measured rather than convenient: 2026-09-14 is the only date whose rows
differ, and its fourth row is the one that counts the Arabic twin that landed during the day. Both modes
**refuse to write and exit 2** on a line they cannot parse, because both rewrite the file. The date key
also moved from the runner's UTC to the operation's Asia/Dubai calendar — `date.today()` meant the
operation's calendar while the runs were on a Dubai desktop and silently became UTC at the 2026-09-14
cloud cutover. **Proved eleven ways, bite first**, on a copy in `/tmp`, including the HTML panel the brief
pastes coming out **byte-identical before and after**.

**Count line: SEVEN open, one closed today (item 6), one opened (item 12).** Counted by reading the rows
below today: seven. The board is flat, not down — which is the honest shape, because **the new item is the
day's forward question and the day's forward question is the thing the queue head displaced.**

**THE RESTRAINT TEST'S ONE NUMBER, on its replaced definition (10-11, ANSWER 2) — the age of the oldest
item that has been displaced at least once: it reads 7 days today (item 5, two displacements), down from
8.** Item 6, which held the number at 7 yesterday, has left the board. The replacement is already doing
what the original could not: it moved because an item was *closed*, not because the clock turned.

## Superseded count line — SEVEN items, reconciled against disk 2026-10-11 at the weekly review

**2026-10-11 — THE WEEKLY REVIEW ANSWERS THE THREE QUESTIONS THIS BOARD WAS OWED, AND IT TOOK NO HEAD,
because it is not a daily run and the day's daily run is gone.** The 10-11 daily took a head and did the
work — item 6's subject among others — and **delivered none of it** (181 turns against a cap of 180,
ruling #96). So the board records **no displacement today**: nothing was chosen over anything, ages moved
on the wall clock, and that is the second time in three days that *a run which produced nothing aged every
item and displaced none* — which the 10-10 note already called "not a mechanism anyone should rely on."

**ANSWER 1 — the tiebreak's third amendment: ADOPTED as written on 10-10, and narrowed.** Age at
finer granularity is still age, so going to the raising commits' own timestamps when dates tie is the
existing rule read at the resolution the artefacts actually record. **Narrowed in one way:** it applies
only when the displacement counts also tie, because displacement is a record of *choices* and age is a
record of the *clock* — a rule that reaches for a finer clock before exhausting the choice record would
let two quiet days outrank four deliberate displacements.

**ANSWER 2 — the restraint test's one number: REPLACED, and the complaint is upheld.** *The age of the
oldest open item* is not discriminating and the 10-08 and 10-10 notes were right about why: it is
dominated by how recently the last item was **raised**, it moves when a run fails and nothing is chosen,
and it rose two days this week for that reason alone. **It also cannot fall below the age of a board that
is being actively worked, which is the opposite of what it was built to reward.** Replacement, set today
and readable on 2026-10-25 exactly as the original was: **the number is the age of the oldest item that
has been DISPLACED at least once** — an item nobody has yet had to pass over is not evidence about the
queue, while an item passed over repeatedly is the only thing the one-queue rule promised to fix. It
reads **7 days today** (item 6, five displacements). *Still one number, still owned outright by the role,
still excluding assertion count in both directions.*

**ANSWER 3 — "if item 2 is displaced a thirteenth time the one-queue rule has failed": MOOT, and
honestly so.** Item 2 — the output-bounded served-bytes manifest, 29 days and twelve namings — **closed
2026-10-06** as `qa_served_manifest`, two days after the 10-05 note predicted its thirteenth displacement.
The rule was not vindicated by argument; the item landed. **Five for five on the one-queue rule across
10-05 → 10-10, and 0 for 1 since**, because 10-11's head was taken, worked, and lost — which is a failure
of delivery and not of selection, and the board should not credit the rule for it either way.

**Count line: SEVEN open, counted by reading the rows today.** Seven rather than six because **item 11 is
opened below** — the run envelope — and nothing closed, since the work that would have closed item 6
exists only in a discarded workspace. **Item 6's subject was addressed and its artefact is gone**;
re-verified against disk today and still true: `agents/stats/history.jsonl` holds **107 rows for 94
dates**, ten dates carrying duplicates and 2026-09-14 carrying four. One finding worth more than the
re-count, and it narrows the fix: **four of the ten duplicate dates are Sundays** — the weekly-review day,
when a daily and a weekly both snapshot — and the other six are weekdays. *So "two runs in one day" is a
cause and not the cause, and a de-duplication pass would not prevent the next one.* The fix is a
**per-date idempotent write — replace the row for today's date, never append** — which is correct
regardless of why two snapshots were taken.


**2026-10-10 — THE HEAD WAS TAKEN AS WRITTEN, AND THE RULE CHOSE THE DAY'S FIRST JOB FOR THE FIFTH
CONSECUTIVE RUN — ON A BOARD WHERE THE TIEBREAK TIED.** The displacement line, in one sentence: **this run
took item 1 — the gating assertions' HOME, 6 days, four displacements — and displaced item 6 a fifth time,
item 7 a third, item 5 a first, and the 10-08 forward question once.** What is new is that **nothing chose
it by judgment and the published tiebreak did not reach it either.** Items 1 and 6 were tied at **six days
AND at four displacements**, so *among items past threshold the oldest goes first* did not discriminate —
the first time the 10-05 tiebreak has failed to select. **Broken by going to the raising commits' own
timestamps rather than to their dates:** item 1 was raised by `0024344` at **11:00:51Z** (the 10-04 daily,
whose forward question it is) and item 6 by `84881d6` at **11:42:47Z** (the 10-04 weekly) — **41 minutes
and 56 seconds apart.** Age at finer granularity is still age, so this is the existing rule read at the
resolution the artefacts actually record, not a new rule. **Recorded as the tiebreak's third amendment
candidate for the 2026-10-11 review**, which already owed this board two answers and now owes three.

**AND THE TIE EXISTS BECAUSE OF THE 10-09 FAILURE, which is worth more than the tie.** Items 1 and 6 were
*not* tied on 10-08: item 1 was the board's youngest past threshold and item 6 was its oldest, and the
10-06 and 10-07 notes both predicted in writing that item 1 would be **starved** by the clause meant to
stop starvation. **A run that produced nothing aged every item equally and ended that starvation by
accident.** Displacements move only when a run *chooses*; ages move on the wall clock. The 10-09 run chose
nothing, so it displaced nothing and aged everything — and that alone converted a predicted starvation into
a tie. *The clause the tiebreak's author could not fix was repaired by a failure, which is not a mechanism
anyone should rely on and is exactly why the review still owes it an answer.*

**Item 1 is CLOSED**, and **it was wrong about its own subject.** It asked which gating assertion is wired
where it cannot observe what it asserts: **none of the 29 are.** All read `dist` or the repo root, both of
which exist in the `build` job where all 29 run. **The wrong home belongs to the BRIDGE** — only the
`verify` byte-compare promotes a claim about `dist` into a claim about the publication, and it compares
**six files of 257 (2.3%)**, two of 120 pages, with **zero of the 133 assets a page loads** — including the
**34 fonts that shipped two days earlier** and were confirmed at the origin this morning **by hand**.
`qa_bridge_coverage`, standing assertion **32**, **ruling #93**, 29 of 32 gating, proved **13 ways** with
the bite first. **Fifth for five on the one-queue rule, and the fourth consecutive closure whose real scope
was found by doing the work rather than by specifying it harder.**

**Count line: SIX open, one closed today (item 1).** Counted by reading the rows today: six. Six rather
than four because **two new items were opened** (items 9 and 10, below).

**THE RESTRAINT TEST'S ONE NUMBER: the oldest open item is now item 6 at 6 days**, up from 4 on 10-08 and
down from the 28 the test was set against on 10-04. The 10-08 note's complaint stands and is now
demonstrated rather than predicted: **the number is dominated by how recently the last item was raised**,
it rose by two days this week purely because a run failed, and at this range it is not discriminating. The
2026-10-11 review owes that an answer alongside the tie above.

**2026-10-08 — THE HEAD WAS TAKEN AS WRITTEN, AND THE RULE CHOSE THE DAY'S FIRST JOB FOR THE FOURTH
CONSECUTIVE RUN.** The displacement line, in one sentence: **this run took item 4 — self-hosted fonts, 20
days, three displacements, the oldest item past the three-displacement threshold — and displaced item 1 (the
gating assertions' HOME) a fourth time, item 6 a fourth, and the 10-07 forward question once on its first
morning.** Nothing was argued and nothing was chosen: the 10-05 tiebreak says *among items past threshold
the oldest goes first*, item 3 closed yesterday, and item 4 was next by age with no second candidate to
weigh. **Item 4 is CLOSED**: 34 woff2 faces and their five OFL notices self-hosted under
`web/public/fonts/`, the two `preconnect`s and the `fonts.googleapis.com` stylesheet removed from
`Base.astro`, guarded by **`qa_third_party_origins`, standing assertion 31, 28 of 31 gating**, proved 19
ways with the bite first. *Four for four on the one-queue rule, and all four times it produced the item
nobody would have remembered — item 1 at 18 days, item 2 at 29, item 3 at 24, item 4 at 20.*

**THIS IS THE FIRST TIME THE RULE HAS SENT A [WD] ITEM FIRST, and that is the more interesting half.** The
first three closures were all **[AE]** — instruments — which is exactly what a reader would predict of a
queue whose head is refilled by the daily forward question. Item 4 changes **served bytes on 120 pages**,
which the split assigns to the Web Developer *even when an assertion found it*, and it reached the head by
age alone. **A rule that only ever surfaces one role's work is a rule nobody has tested**; this one has now
been tested.

**AND THE 09-18 AUDIT'S OWN REASON FOR DEFERRING IT WAS RE-READ RATHER THAN INHERITED.** That note filed
this as a P1 and said *"deliberately not done in this run"* because a font migration touches the rendering
of every page in both editions and should not ride along with a deploy repair. **That reasoning is still
correct and it argues for today rather than against it:** three days from the wave flip, the choice was
between landing it now with two clean deploys ahead of the gate, or landing it *in or after* the flip
commit — which is the bundling the audit warned about, with the stakes multiplied by six pieces. The
restraint was about *what else is in the commit*, never about the calendar.

**What twenty days of specifying it never produced, again, was the scope.** The P1 said *"subset woff2
files"*. Google's css2 response is not five fonts; it is **73 `@font-face` blocks over 34 files**, carved
into `unicode-range` subsets. Hand-writing five `@font-face` rules — the obvious reading of the item, and
what every vendor's documentation shows — would have shipped **the entire Arabic face to every English
reader** and been a performance regression dressed as a privacy fix. So the bundle is a **mirror**,
generated by `agents/tools/build_font_bundle.py` from the exact URL the layout carried, and the rendering
cannot drift from what it replaced. *Third consecutive closure whose real scope was found by doing the work
and not by specifying it harder.*

**The measurement the 09-18 audit said was impossible is now taken.** That note's point 2 was that
assertion 18 *"measures the font **this runner** resolved. It cannot measure the reader's."* Self-hosting
makes those the same file, so a served Arabic page was loaded with **every host blackholed at the resolver
except our own loopback** — the reader whose network cannot reach a font vendor — and **15 faces load, all
five families, Amiri joining ratio 0.428.** With the bundle removed: **0 faces, and both Arabic families
collapse to one identical 0.571.** That second column is the state every reader behind a blocked
`fonts.gstatic.com` was in, on every page, from 2026-05-25 until this morning. **Ruling #92** came out of
the same probe: `document.fonts.check('16px Amiri')` returns **true** in both columns.

**Count line: FIVE open, one closed today (item 4), one closed 2026-10-07, one 2026-10-06, one 2026-10-05 —
four in four days.** Counted by reading the rows today: five. Five rather than four because **one new item
was opened** (item 8, below) — the first time a closure and an opening have landed on the same run.

**THE RESTRAINT TEST'S ONE NUMBER, MEASURED RATHER THAN IMPRESSED: the oldest open item is now item 6 at
4 days, down from 19 yesterday and from the 28 the test was set against on 10-04.** That is the largest
single-day fall the board has recorded, and it is an artefact worth naming rather than celebrating: it fell
because the four oldest items were closed in four days, so **the number the 2026-10-25 test measures is now
dominated by how recently the last item was raised.** At 4 days the test is passing so comfortably that it
has stopped discriminating — a queue of five fresh items would score better than a queue of one 30-day
item, which is the wrong ranking. **The 2026-10-11 review owes that an answer, and it is the second
question on this board the tiebreak's own author did not foresee** (the first being item 1's, below, still
unanswered).

**2026-10-07 — THE HEAD WAS TAKEN AS WRITTEN, AND THE RULE CHOSE THE DAY'S FIRST JOB FOR THE THIRD
CONSECUTIVE RUN.** The displacement line, in one sentence: **this run took item 3 — the derived-register
assertion, 24 days, six displacements, the oldest item past the three-displacement threshold with an age on
the board — and displaced item 1 (the gating assertions' HOME) a third time and the 10-06 forward question
once on its first morning.** Nothing was argued: the 10-05 tiebreak says *among items past threshold the
oldest goes first*, item 2 closed yesterday, and item 3 was next by age with no second candidate to weigh.
**Item 3 is CLOSED**: `qa_register_shape`, standing assertion 30, **ruling #90**, proved 28 ways with the
bite first. *Three for three on the one-queue rule, and all three times it produced the item nobody would
have remembered — item 1 at 18 days, item 2 at 29, item 3 at 24.*

**The scope it closed on is 13× the scope it was specified at.** Item 3 said *`INDEX.md`*; the 10-06 run
generalised it in writing to every hand-maintained table and ran it over 7 files, 34 tables, 255 rows. The
real population is **717 files, 432 tables, 2,885 rows** — the hand-run had covered **7.9% of the tables**,
and the other 92% held **three malformed rows the hand-run could never have seen**, two of them the *same
row* in the Zambia and Sierra Leone verification verdicts, blanking the **AR column** of the one table in
each whose purpose is to show both editions checked, for 29 and 28 days.

**And the new assertion found a SIXTH home for a moving number on its first run** — the families list's
quotable ratio, *twenty-six of eighty-eight rulings* against a true twenty-seven of eighty-nine. **Named as
a defect by the 10-04 consolidation, honoured on 10-05, dropped again on 10-06 by the run that moved the
count line three sentences above it.** So the conditional fifth home has two halves in one bullet and only
the *uncheckable* one had an owner. That is **ruling #90**.

**Item 1 is now AT the three-displacement threshold**, which the 10-06 note predicted in writing and flagged
as the tiebreak's untested case: at three displacements it is ranked by age against items 3, 4 and 6, and it
is the youngest of those, **so the tiebreak would still not send it first.** Item 3 has now left the board,
which removes one competitor but not the shape. **This is the one outcome the tiebreak was not designed for
and the 2026-10-11 review owes it an answer rather than another restatement.**

**Count line: FIVE open, one closed today (item 3), one closed 2026-10-06, one closed 2026-10-05 — three in
three days.** Counted by reading the rows today: five.

**AND THE RESTRAINT TEST'S ONE NUMBER WAS BRIEFLY UNMEASURABLE, WHICH IS WORTH MORE THAN THE REPAIR.** After
three days of closing the board's oldest items, the new oldest was **item 4, whose `Raised` cell read
*"carried, P1"* and whose `Age` cell read *"—"*.* The 2026-10-25 test is *the age of the oldest open item is
lower than the 28 days it read on 10-04* — a single number, and this morning the row holding it had no date
to compute it from. **Found by looking rather than by arithmetic**, and fixed by going to the source: item 4
was filed as a P1 on **2026-09-18**, in `agents/growth/2026-09-18-third-party-surface-audit.md` (*"Filed as a
P1 to the Web Developer"*), so its age is **19 days** and the test is measurable again. **The general shape
is this file's own founding defect one turn in:** it was opened because five items had five homes and no
count — and it then carried, for nineteen days, a row with no date, in the single column its own restraint
test is scored on. *A queue that records ages cannot be caught missing one unless something counts them.*
**Oldest open item today: 19 days, down from 28 on 10-04.** The test is currently passing and that is now a
measurement rather than an impression.

**2026-10-06 — THE HEAD WAS TAKEN AS WRITTEN, AND THE RULE CHOSE THE DAY'S FIRST JOB FOR THE SECOND
CONSECUTIVE RUN.** The displacement line this file's restraint test requires, in one sentence:
**this run took item 2 — the served-bytes manifest, 29 days, twelve namings — and displaced item 1
(the gating assertions' HOME) a second time and item 3 (the derived-register assertion) a sixth.**
Nothing was argued. The 10-05 tiebreak said *among items past the three-displacement threshold the
oldest goes first*, item 2 was the oldest past threshold, and the 10-05 log had already named it in
writing as today's head — so the selection was made yesterday by rule and merely executed today.
**Item 2 is CLOSED**: `qa_served_manifest`, standing assertion 29, **ruling #89**, proved eight ways
with the bite first. *Two for two on the one-queue rule, and both times it produced the item nobody
would have remembered — item 1 on Monday at 18 days, item 2 today at 29.*

**And item 3 was displaced for the sixth time while its own subject bit this run.** Yesterday's forward
question was *this operation has no instrument that reads its own artefacts' SHAPE*, which is item 3's
territory; it was not built, and the one-line check was run by hand instead — over **every** table in
`INDEX.md` rather than over the section being edited, 21 tables and 189 rows, and it **caught this run's
own §1 row at five fields against a six-column header.** Eighteenth instance in three days of a defect
repaired seventeen times. A hand-run check that bites on its author is the strongest argument item 3 has
ever had, and it is recorded here rather than in a log nobody re-reads.

**Count line, because this file had none and the 09-20 finding that opened it was about a list with
five homes and no count: FIVE open, one closed today (item 2), one closed 2026-10-05, oldest 23 days.**

**Row numbers are deliberately NOT compacted when an item closes.** The open rows below read 1, 3, 4, 5, 6 — item 2 is in the Closed table, not missing. Renumbering would silently invalidate every *item N* reference in five weeks of QA logs, briefs, the CHARTER's restraint test and this file's own trigger table, which is the drift this file exists to stop rather than to cause.
Five rather than six because item 2 closed and nothing new was opened — the first net reduction the
board has recorded on a daily run. Reconcile against the rows below at every weekly review, never
against the previous week's number (#57). **Counted by reading the rows today: five.**

**2026-10-05 — THE ONE-QUEUE RULE WORKED ON ITS FIRST MONDAY, and this line is the proof it asks for.**
The 10-04 weekly named the daily's forward question as Monday's head *and wrote down that taking it would
displace item 1 a fourth time, so item 1 goes first by rule.* **Today's run took item 1 and closed it** —
18 days open, three displacements, the flip's only queue dependency — **before adding anything new.**
The forward question it displaces enters at the head below with its displacement count at **one**. Nobody
remembered item 1; the rule produced it. *That is the arbitration a single role could not perform for
itself, and it is the first evidence for the 2026-10-25 restraint test: the oldest open age moved 28 → 29
only because the clock moved, and item 1 left the board entirely.*

**THIS FILE IS NOW THE OPERATION'S ONE QUEUE AND ITS HEAD IS BINDING** (RUNBOOK rule, 2026-10-04). The
previous run's **forward question enters at the head** — it is the freshest thing the operation knows
and it belongs first. **An item displaced from the head three times goes first regardless**, and the
run writes one line in the QA log naming which head it took and what it displaced. Displacement counts
are in the table and are the only number here that moves daily.

**TIEBREAK, added 2026-10-05 on the rule's first Monday, because executing it exposed the gap.** The
displacement clause says *an item displaced three times goes first regardless* — and this morning it
selected **three** items at once (item 1 at three, item 2 at eleven, item 3 at four). *"Regardless"*
with three candidates and no ordering is not a rule; it is the run choosing by judgment, which is the
exact thing the clause was written to remove. **Among items past the three-displacement threshold, the
OLDEST goes first** — age, not displacement count, because age is what the 2026-10-25 restraint test
measures and a rule should move the number it will be judged by. Today's run took **item 1** rather than
the oldest, and the reason is recorded rather than smoothed over: the 10-04 log had named item 1 in
writing as Monday's head *before* this gap was visible, and it also blocks the flip six days out, which
is the only Blocks cell on the board reading YES. **Tomorrow the tiebreak binds with nothing to argue:
item 2, the served-bytes manifest, 29 days and twelve namings, is the oldest past threshold and goes
first.** It has now been named twelve times and done zero; if it is displaced a thirteenth, the one-queue
rule has failed in the specific way its own author predicted, and the 2026-10-11 review says so plainly
rather than restating the rule a third time.

### DEFECT — **ONE item, in 1 row, COUNTED OVER THE ROWS on 2026-12-06.** The head comes from here while any row stands (#116), so **the head is item 180** and it displaces item 181, the day's own forward question, and item 179, which was the head on 2026-12-05. *Re-tenanted 2026-12-06 after NINETEEN DAYS EMPTY, and the occupant is not a served byte: it is two sentences in `agents/CHARTER.md` that say the founder's only standing responsibility is the `git push`, measured false by sixty-seven days of git history. **The bucket's boundary is "served OR founder-facing" and this is the first row in its existence that is only the second.** The DEFECT bucket has been emptied by a repair, by a re-measurement and by a change of occupant; this is the first time it has been filled by a document describing the operation rather than the publication.* *Emptied 2026-11-17 by the closure of item 116 — the first time since #116 created this bucket that it has emptied on a **repair whose equivalence was proved before any byte moved**, rather than on a re-measurement or a change of occupant. Four rulers agreed: advance-width delta 0.000px in three faces, 0 differing pixels of 282,240 / 101,808 / 446,688 at 8x, and 0 of 3,120,000 on the whole editions page.* *(This header read **ONE** on 2026-11-13 and 2026-11-14 while the table below it held **zero** rows — a count in a heading maintained by nobody, 2026-09-20 exactly, inside the file that quotes it. It changed no head, the bucket being read from its rows. Corrected 2026-11-15 by the run that refilled it, which is the only reason anybody looked.)* *(**Items 168 and 169 sat in a table UNDER THIS HEADING from 2026-11-28 to 2026-11-29 while their own Status cells both read OPEN.** Moved to OPEN's head by the 2026-11-29 weekly review. The bucket was never occupied: a row's bucket is its Status cell, and a table placed under a heading is not a classification. Nothing read the wrong head off it, because the head is taken from the rows.)*

*Re-tenanted 2026-11-12 WITHOUT A CLOSURE, which is new. Item 98 did not close and was not fixed: its
population was **re-measured at 0** and it left this bucket for OPEN under #116's own boundary, while
item 100 — three served pieces expanding an acronym no annotation of ours evidences — arrived from the
closure measurement of item 37. **So the bucket's count held at one through a change of occupant that
involved no repair at all.** Third statement in three days that this bucket measures what the board can
currently COUNT and never what the corpus currently IS (#116 ii) — and the sharpest, because yesterday it
changed hands on a fix and today it changed hands on an arithmetic.*

*Re-occupied 2026-11-11 within minutes of item 96's closure, by item 98 — **the half of item 96 that is
self-referential**. Second consecutive day this bucket has been emptied and refilled in the same run, and
on both days the new occupant was already inside the old one rather than a fresh regression. The bucket
measures what the board can currently COUNT, never what the corpus currently IS (#116 ii).*

*Emptied again 2026-11-10 by the closure of item 85, after three days occupied. **The row closed on its
population and not on its count, and the two moved in opposite directions:** `arabic_side_reach` read
**32** tokens when the row was raised, **39** this morning and **54** at the close, because the
provenance #86 clause 2 requires is itself an Arabic honorific gender commitment inside the annotation
the detector reads. What closed is *determinations with no provenance on file*, now **0 of 19** — four
evidenced by their own register, eight declared as this edition's own with the settling fetch named,
**zero wrong.** Ruling #138. The emptiness is a statement about the board, not about the corpus (#116
ii), and it is worth saying twice in two weeks.*

*RE-OCCUPIED THE SAME AFTERNOON, by item 96, and the two closures are the same lesson from opposite
ends. Item 85 closed because its count was the wrong unit and rose while the work was done; item 96
opens because a question this board has carried since 2026-09-06 **acquired a count** — 47 served
sitemap entries wrong now, on every deploy — and #116's boundary is the artefact's and not a judgment.
The bucket was empty for about one hour.*


*Item 107 closed 2026-11-16 at 1 day — the youngest head this board has ever handed out, beating item
51's two days, and it closed because the DEFECT bucket is ordered by age and a defect our instruments
found yesterday is by construction newer than every question they asked last week (#116 ii, read in the
direction it was written for). The bucket does not empty: item 116 remains.*

*Emptied again 2026-11-13 by the closure of item 100 — the second time this bucket has stood at zero
since #116 created it, and the first time it has been emptied by a row that was raised, taken and closed
inside two days. It does not mean the corpus is clean; it means no row currently NAMES a count of served
or founder-facing artefacts that are wrong.*

*Emptied 2026-10-31 by the closure of item 58 — the first time this bucket has stood at zero since #116
created it on 2026-10-25. It does not mean the corpus is clean. It means no row currently NAMES a count of
served or founder-facing artefacts that are wrong, which is a statement about the board rather than about
the publication (#116 ii, read in the other direction).*

*The boundary is the artefact's, not a judgment: each row names **N > 0** artefacts, currently served or
currently founder-facing, that are **wrong, broken or unevidenced**. A question carries no such count,
because the count is what it would measure. Ordered by age; ages are `today − Raised` and are not written
down (#116).*
| # | Item | Owner | Raised | Verified how | Blocks |
|---|---|---|---|---|---|
| 180 | **THE CHARTER SAYS THE FOUNDER'S ONLY STANDING RESPONSIBILITY IS THE `git push`, AND NO HUMAN HAS PUSHED THIS REPOSITORY FOR SIXTY-SEVEN DAYS** — two sentences in `agents/CHARTER.md`, the document every session reads second: the Authority paragraph's *the founder's ONLY standing responsibility is the `git push` (the sandbox cannot reach his terminal)* and the Cadence section's closing *the founder's surface stays exactly one action: the push*. **Both are false now.** Measured, not recalled: the last commit under any non-automation author is `3a97d43`, 2026-09-30, by `Madār`, and it was itself a desktop-run artefact rather than a hand push; **284 of the 292 commits since the 2026-11-26 directive are `Madar Operations`**, the job's own token, and the other 8 are `claude[bot]`. In that window the operation shipped sixteen pieces with no founder action of any kind, and the directive's own words are *don't depend on me for anything else*. **TWO ARTEFACTS ARE WRONG NOW** and both are founder-facing, which is #116's boundary exactly. **NOT REPAIRED BY THE RUN THAT RAISED IT, deliberately:** the CHARTER's authority clause is the founder's own frame, and rewriting what he is responsible for is not a Manager call made at minute fifty of a content day. **Proposed wording for the weekly review, so the row carries its own repair:** the push became automatic when the runs took it over, and the founder's standing surface is now *reading the brief* — which is what the proof-of-work contract three paragraphs above it already says. *The cause is the class this file was opened for: a sentence whose predicate moved and whose maintainer is nobody. It survived the 2026-09-27 automation, the 2026-11-26 directive and five weekly reviews, and it was found by a measurement taken for an unrelated reason — the deploy-trigger census in §5 of the same QA log.* | [WD] | 2026-12-06 | `git log --author` over the whole history, plus `gh run list` over 187 deploy runs; both numbers in `agents/logs/qa-2026-12-06.md` §§5–6 | Nothing. The publication is unaffected; what is wrong is the operation's account of itself. |


### OPEN — **ONE HUNDRED AND FIVE live items, in 106 rows, COUNTED OVER THE ROWS on 2026-12-07** — one row added, **item 184**, raised by the morning content run while pricing the Edition 07 registry move on four scratch trees, and entered at this block's head. *Counted over the rows and not incremented from the heading below: 106 distinct item numbers with no duplicate, and exactly one row's Item cell OPENS with the word CLOSED, item 115, which is still counted OUT.* *The old reading follows.* **ONE HUNDRED AND FOUR live items, in 105 rows, COUNTED OVER THE ROWS on 2026-12-06 and NOT incremented from the previous heading — and counted THREE TIMES today, because the board moved three times and each count was taken over the rows rather than added to the last one.** **Three** rows added today — item 181, the forward question entering at this block's head, item 182, raised by the growth function while it was measuring something else entirely, and item 183, raised by the brief function in the one action that reads the previous brief's structure. Item 115 still carries `CLOSED 2026-11-29` as its own first words and is still counted OUT, which is the whole of the gap between 103 and 104. **Re-derived rather than reasoned: the 104 rows carry 104 distinct item numbers with no duplicate, and exactly one row's Item cell OPENS with the word CLOSED.** **And the instrument that read it returned TWO on its first pass, which is this run's cheapest lesson and it is about needles:** a substring scan for `CLOSED` over the first 120 characters of each Item cell returned items 115 **and 160** — and item 160 is OPEN. Its text begins *THE FRONT DOOR IS STILL EDITION-SHAPED, AND THE TWO PIECES SHIPPED SINCE EDITION 05 CLOS[ED]*, so the needle matched a row's **prose about an edition closing** and counted it as a closed row. The strict test — does the cell OPEN with the word — returns one, and that is the test this heading's own previous sentence already specified. *#166 inside the file that records #166: a scan's count is a claim about its own needle, and a needle that matches prose ABOUT a state cannot count the rows IN that state. Had it gone unchecked it would have published 102 live over 104 rows — a number that is wrong and arithmetically self-consistent, because one false closure and one new row cancel.* *The board, counted: **109 — ONE DEFECT, 104 OPEN, 4 BLOCKED**, and the head moved out of this bucket for the first time in nineteen days.* **Three rows raised in one day by three different functions, none of which went looking for a queue item, and ZERO closed** — which is the honest shape of a day whose head was a row this run raised itself. *(The previous heading read 101 in 102 rows and was CORRECT when counted today, which is worth recording in a file whose own lesson is that these headings drift: the 12-05 run counted its rows and the count held.)* *(**COUNTED OVER THE ROWS on 2026-12-05, and the heading was wrong by one BEFORE this run added anything.** It read ninety-seven at the 2026-11-29 weekly review, ninety-nine after this run's quality function raised items 177 and 178, and the rows said 101 and then 102. The 102nd is **item 115, which carries `CLOSED 2026-11-29` as its own first words and is still sitting in this table** — left in place for the weekly review to strike, and counted OUT here, which is why the live figure is 101 and not 102. Three rows raised today: 177 and 178 by the quality function, **179** by the growth function. **Board, counted: 105 — ZERO DEFECT, 101 OPEN, 4 BLOCKED**, against the 103 this run's own first arithmetic produced from the previous heading. *A count derived from the last count agrees with itself and drifts from the rows — #57, in the one file that has recorded that lesson at four consecutive weekly reviews.*)* Ordered by age. *(Read 91 until the 2026-11-29 weekly review, which counted the rows: +2 for items 168 and 169, which sat in a table under the DEFECT heading with OPEN in their own Status cells, +2 for items 171 and 172, raised on 2026-11-29 into the daily record and never given a bucket row at all, +1 for item 173, +1 for item 174 and +1 for item 175, all raised by the review itself, and **−1 for item 115, closed by the same review**.)* The forward question enters at this block's head.

*Reconciled by counting rows at the 2026-11-26 daily: **89 rows here, 0 in DEFECT, 4 in BLOCKED, 93 on the board** — 91 on arrival, **item 77 CLOSED** (the publish step, unblocked by the founder spending the credential), items 163, 164 and 165 raised, and items 22, 160 and 161 amended in place rather than re-raised. 91 − 1 + 3 = 93, and the rows were counted again after writing them. **This run took NO HEAD**, and the reason is the founder directive of 2026-11-26 rather than a judgment: the standing-queue head rule is suspended except for DEFECT rows, and the DEFECT bucket holds zero. Counted from the rows, never against yesterday's number (#57). Previous reading, 2026-11-25 daily: **86 rows here, 0 in DEFECT, 5 in BLOCKED, 91 on the board** — 89 on arrival, **item 52 re-bucketed OPEN → BLOCKED** (so OPEN fell to 84 before anything was added), items 161 and 162 raised. **No row closed today**, and the count line says so rather than netting it off. Counted from the rows by script, never against yesterday's number (#57). Highest item number on the board: **162**.*

*Reconciled by counting rows at the 2026-11-24 daily: **85 rows here, 0 in DEFECT, 4 in BLOCKED, 89 on the board** — 88 on arrival, item 50 closed, items 159 and 160 raised. Counted from the rows by script, never against yesterday's number (#57). Previous reading, 2026-11-23 daily: 84 rows here, 0 in DEFECT, 4 in BLOCKED, 88 on the board.*

*Reconciled by counting rows at the 2026-11-23 daily: **84 rows here, 0 in DEFECT, 4 in BLOCKED, 88 on the board** — 86 on arrival, item 48 closed, items 156, 157 and 158 raised. Counted from the rows by script, never against yesterday's number (#57). Previous reading, 2026-11-22 weekly review: 82 rows here, 0 in DEFECT, 4 in BLOCKED, 86 on the board. The eightieth is item 153, raised by the guidebook consolidation three functions after this heading first read 79 — and the heading was moved in the same commit as the row, which is the whole of 2026-09-20's rule.*

*Rows 91, 92 and 93 were physically appended to the DEFECT table by the 2026-11-09 run and carried the
word OPEN in their `Blocks` cell instead of a bucket. **Moved here 2026-11-10 by the run that noticed.**
It changed no head — the oldest DEFECT was still item 85 either way — but a board whose buckets are
correct in its prose and wrong in its tables is one careless read away from handing out the wrong head,
and the prose is not what #116 ordered.*

*Questions, coverage gaps and face judgments. The bytes are right and the rows say so. Reached only when
the DEFECT block is empty.*

| # | Item | Owner | Raised | Verified how | Blocks |
|---|---|---|---|---|---|
| 184 | **CLOSED 2026-12-07 by the daily run, the same day it was raised.** ~~THE ARABIC HOME PAGE FETCHES 33,820 BYTES OF LATIN CAIRO TO PAINT FOUR PUNCTUATION MARKS AND NOT ONE LETTER, AND THE EDITION 07 REGISTRY MOVE TAKES THAT FOUR TO ZERO~~ - and the four were read off the page rather than assumed: they are the digits `2 0 2 2` in one Edition 06 headline. **The fetch turned out not to be glyph-driven at all**, which four experiments established: a page holding ONE Arabic word and NO space in a Cairo stack still requests the file, and adding U+0020 - or U+0020 with the comma, full stop, colon, nbsp, both guillemets and both dashes - to the Cairo `arabic` range does NOT stop it. **The DECLARATION is the lever.** Cairo `latin` and `latin-ext` are now a DECLARED EXCLUSION in `build_font_bundle.py`, so the mirror is a mirror minus a named set and `--dry-run` against the live endpoint reproduces the shipped file: 65 blocks over 32 files. **-33,820 bytes on EVERY Arabic page** (261,892 to 228,072 twice and 334,888 to 301,068), **every English page byte-identical**, and the two orphaned woff2 deleted. Rendered and looked at. **AND IT FOUND A THIRD COST THE MORNING TABLE DID NOT HAVE: `qa_selector_coverage` LIMB 1 reds with 20 orphaned `.secondary__*` and `.also__*` selectors when the current edition holds only ONE piece** - it closes by shipping TWO, tested. The whole move is a TESTED REPLAY at exit 0: `content-drafts/verdicts/2026-12-07-ed07-registry-move-font-blocker.md`. | **[WD]** | **2026-12-07** (morning content run, pricing the Edition 07 registry move rather than quoting the ledger's claim that it was build-tested) | Four `npm run build` runs on scratch trees, control first and control last, working tree clean either side and `git status --porcelain` empty at the close; the isolation table and the gate's own two outputs are in `content-drafts/verdicts/2026-12-07-ed07-registry-move-flip-cost.md` | **NOT a DEFECT today - nothing served is wrong and the gate's row is a measurement. It becomes a DEFECT the moment `web/src/lib/editions.ts` moves Edition 07 to `current`, and it BLOCKS that commit, which is Edition 07's first ship.** |
| 185 | **`qa_font_payload` LIMB 2 ASSERTS A PREMISE WITH A CLASS OF COUNTER-EXAMPLE IT CANNOT REPRESENT: that every fetched woff2 is justifiable by a painted code point.** Item 184 proved a fetch that no code point can justify - Chrome resolves a first-available font for a Cairo-stacked line box and lands on the `latin` subset whatever its `unicode-range` says, so the file is requested by a page holding one Arabic word and no space, and adding U+0020 to the Arabic range does not stop it. **A fetch with no glyph behind it can never be justified by a glyph**, so the limb can red where no prose, markup or range change inside the publication repairs it - the repair available is always to drop a DECLARATION, which is a bundle change. The limb's own header says it *cannot produce a false RED*; that is true of what it was built to catch and not of this class. **Narrowing it needs a boundary that still reds the 2026-10-17 defect** (a family+style combination that paints nothing) **while staying silent on a subset whose own family paints the page** - which is instrument work with a proof harness, owned by the Assertions Engineer, and forbidden to a content-first run by the founder directive. | [AE] | 2026-12-07 | Four falsified hypotheses and one that held, every one a rendered page with its requests logged; `content-drafts/verdicts/2026-12-07-ed07-registry-move-font-blocker.md` | Nothing today. It is a limit on an instrument, not a defect in a served byte. |
| 183 | **TWO GATES POINTED AT FOUNDER-FACING ARTEFACTS PASSED A BRIEF THAT HAD LOST 231 LINES OF CSS, ITS `</head>` AND ITS `<body>`.** `agents/briefs/2026-12-05-daily-brief.html` was committed at **13,469 bytes with zero `<style>` tags and no `</head>`**, against a series running 23–29 KB, by commit `e451272` whose own message reads *the brief head rewritten rather than inherited*. **Repaired in this run** by splicing the block back from the 12-04 brief verbatim (25,644 bytes, structure whole), and the population was then counted: **0 of 153 briefs and 0 of 24 reviews** now lack a stylesheet, so it was one instance and it was yesterday's. **Filed OPEN and not DEFECT because the artefact is no longer wrong** — what remains is the hole. `qa_brief_head` reads the `<head>`'s TEXT FIELDS (title, description, brief number, weekday) and printed CLEAN on a document whose `<head>` never closes; `qa_artefact_render` rendered it in a real browser at 1280px and 390px and printed OK, because its limbs ask *does the tail render* and *does anything overflow* and **an unstyled document satisfies both MORE easily than a styled one.** *A gate that asserts a document renders cannot notice that it rendered WRONG.* The cheap detector is one line and needs no browser — a brief with zero `<style>` tags, or a `<head>` with no `</head>` — and the even cheaper one is the byte count, 8 KB below every other brief in the series. **Whether to assert it is deliberately left open:** the founder directive of 2026-11-26 forbids new assertions unless a served page is wrong now, and nothing is wrong now. | [WD] | 2026-12-06 | OPEN | Found by the 12-06 daily run while copying the template for brief 151, which is the one action that reads the previous brief's structure |
| 182 | **`missingArabicGeoKeys()` has ZERO callers, and `i18n-geo.ts`'s own header promises in capitals that a QA sweep fails on its non-empty result.** `grep -rln missingArabicGeoKeys web/src agents/tools` returns only the file that defines it. **NOT a DEFECT and no served page is wrong:** the class is covered from the other side by `qa_ar_language`, which gates the build, reads the Arabic chrome fields in `dist` and reds on Latin script inside them — so an unmapped key fails on the artefact rather than on the map. What is wrong is the PROSE: a module has promised an instrument that was never built, and has been protected for 105 days by an instrument it does not name. Repair is a choice between two cheap ones and the run that takes it should say which: either call the function from a gate (it is a render-time accumulator, so the caller must be inside the build), or rewrite the header to credit `qa_ar_language` and delete the export. **Ruling #125 read backwards** — #125 is a decline that names a sibling which does not cover it; this names nothing while a sibling covers it anyway. | [WD] | 2026-12-06 | OPEN | Found by the 12-06 daily run's growth function while measuring why `LEVEL_AR['ECE']` has never rendered |
| 181 | **WHICH OF THIS OPERATION'S 43 ASSERTIONS HAVE A LIMB THAT HAS NEVER ONCE RUN ON REAL DATA, AND HOW WOULD A RUN TELL A GREEN LIMB FROM AN UNREACHED ONE?** — the 2026-12-06 forward question, entering at OPEN's head per the 10-04 rule. **Found by accident while answering the 12-05 question:** the gate-population census (`agents/logs/qa-2026-12-06.md` §4) established that **seven of 43 tools, and six of the gating 40, have a held piece inside their population** — `qa_pair_frontmatter`, `qa_held_assets`, `qa_geo_fields`, `qa_census`, `qa_packet_figures`, `qa_lastmod` partly, and `qa_sources_alive` which does not gate. **And `qa_packet_figures` is in that list only in principle: it globs both article directories with no `approved` filter at all and has never met a held piece**, because its held branch fires only when a distribution packet advertises one and none ever has. **So its CLEAN line is a statement about a branch nobody has entered, and nothing in its output distinguishes that from a branch that fired and passed.** Every gate here prints the population it measured; none prints the population it DECLINED to measure because none arrived. *That is #163 pointed at this operation's own instruments instead of at somebody else's register.* **The cheap half needs no new tool:** each gate already knows how many items it examined, so a limb that examined ZERO could say so — `qa_acronym_evidence` already does, printing *except the 0 carried above*. The ask is the census: for each of the 43, list the limbs and the count each actually exercised, and name the zeroes. **The expensive half is a convention — print `UNEXERCISED` rather than `CLEAN` on a zero-population limb — which touches forty files, is NOT buildable under the 2026-11-26 directive, and must not be built before the census, for the 12-05 question's own reason: a convention imposed before the enumeration relabels the limbs somebody remembered and leaves the ones nobody did.** | [AE] | 2026-12-06 | the census in `agents/logs/qa-2026-12-06.md` §4, read out of all 43 tools' population-building code | Nothing today. It bounds what a flip probe can ever be told. |
| 179 | **THE ARABIC EDITION'S FURNITURE SPEAKS ENGLISH TO A SCREEN READER ON ALL 96 OF ITS PAGES** — measured by the 2026-12-05 daily run's growth function over the control build. Of **300** inlined SVG `<title>`/`<desc>` strings on the 96 served Arabic documents, **108 contain no Arabic at all**, and they are TWO strings in TWO homes rather than a scatter: **96 are one string, once per page** — the bilingual wordmark's `<desc>`, which describes the two typefaces in English — and **12 are on `/ar/editions/` alone**, the six inlined covers' `<title>` and `<desc>`, including *`Madār — Edition 06, 26 November to 6 December 2026 — cover`*. **The BODY is clean and that is the sharp half: 61 of 61 Arabic article pages carry a hero `alt` and 61 of 61 are in Arabic**, so a reader hears this publication's argument in Arabic and its furniture in English. **NOT a DEFECT and deliberately not filed as one** — an English description of a bilingual wordmark is TRUE, so no served page is wrong; what is wrong is its language for its page, which is the one channel where the Arabic edition is a translation rather than a composition (#86 and #101 from the other side). The repair is two components and needs the Arabic Editor, not an instrument. Population and both homes are recorded so nobody re-measures them. | Web Developer + Arabic Editor | 2026-12-05 | Counted over all 96 Arabic documents in `dist`, split by whether the string holds any character in U+0600–U+06FF, with the article-body `alt` population counted as the control (61 of 61 Arabic). Growth note: `agents/growth/2026-12-05-the-current-edition-surface-and-the-arabic-alt-text-floor.md` | Nothing. An accessibility floor, not a falsehood. |
| 177 | **THREE OF THIS OPERATION'S ORDERING CONSTRAINTS ARE HELD BY A PERFECT GATE NOBODY CAN REACH UNTIL AFTER THE DECISION IT INFORMS** — the 2026-12-04 forward question's census, taken 2026-12-05. It asked for three buckets: (a) asserted by a named gate, (b) a precondition somebody must remember, (c) prose alone. **The data needs a fourth, (a2) GATED BUT UNREACHABLE BEFORE THE FLIP**, and its three members are the whole finding: `qa_annotation_figures` printed **OK on a held tree while 25 provenance rows were owed**, because its population is the approved corpus by construction (09-06); `qa_ar_language` holds the Arabic controlled-vocabulary constraint perfectly and **nothing before cell 8 builds the Arabic page**; and the Astro schema holds every frontmatter cap while **a draft is never built**, which is how a dek reached 227 against `max(200)` on 12-05 and 204 on 12-04. **All three are therefore held in practice by ONE sentence of prose each — *measure the bill at cell 6, pay it at cell 7* — which is itself bucket (c).** The census also returned a negative result worth keeping: a regex sweep for ordering language over the five standing files found **12 hits of which 4 are live constraints**, and **missed at least five** that carry no *before* — *drafter ≠ verifier*, *cell 6 must be a different run*, *quality over slot*, *recon precedes drafting*, and item 175. **An ordering constraint has no lexical marker, so no instrument can be built from the prose.** The ask is the complement and it is one number per gate with no new tool: **does this gate's population include `approved: false`?** Three already answer yes — `qa_pair_frontmatter`, `qa_geo_fields`, `qa_register_shape`. **The other thirty-seven are the flip bill and nothing anywhere lists them.** A `--probe` runner that collects every failure instead of stopping at the first would collapse today's three-round discovery into one command, and **must not be built before the enumeration**, because a probe runner built first would re-find the three gates this run already paid and still not know what it was missing | **[AE]** | **2026-12-05** | Produced live in the 12-05 flip probe: three successive reds in one chain — `qa_claim_registers` FAIL at 4 uncovered registers, then `qa_body_links` FAIL(2) on the orphan rows, then `qa_ar_language` FAIL(2) on two chrome fields — against a control green on all forty gates either side, the injection asserted to have changed the artefact (sitemap 194 → 196) | OPEN — **and it enters at OPEN's head as the previous run's forward question.** **NOT a DEFECT** (#116): no served byte is wrong and the count is exactly what the enumeration would produce |
| 178 | **AN ASSET'S DESCRIPTION IS THE ONLY SERVED PROSE IN THIS PIPELINE THAT NO EDITORIAL CELL IS POINTED AT, AND IT HAS PRODUCED A DEFECT AT FOUR OF THE LAST FIVE CELL EIGHTS** — raised by the 2026-12-05 daily on behalf of the 2026-12-05 morning content run, whose own log says it filed this and did not. **Cells 3, 5 and 6 test the body against the registers; NOTHING tests a still's `<desc>`, its `aria-label` or an article's `hero.alt` against the drawing.** The record: **12-02** Georgia's `desc` named the wrong edition ordinal and **five already-served stills carried the same error**; **12-04** Malaysia's pair was missing its `hero:` block entirely; **12-05 morning** Lebanon's `desc` and both editions' `hero.alt` claimed *the gap between the third and the fourth is the narrowest* where the uprights stand at 264, 352 and 264 px, so the third gap EQUALS the first; **12-05 daily** Hong Kong's `desc` claimed the shortest line is in the first block where post-secondary's 3.4 beats pre-primary's 5.6. **Four for five, by four different hands, every one caught at cell 7 or 8 and none by any gate.** **MEASURED TODAY RATHER THAN ASSERTED, which is why this is OPEN and not DEFECT: twelve served stills carry an edition ordinal in their `<desc>` and ALL TWELVE ARE CURRENTLY CORRECT**, the five wrong ones having been repaired on 12-02, and no still drawn since has carried an ordinal at all — so the riskiest sub-practice ended on its own. **The general class is live and the cause is structural: a `desc` is written at cell 7 and describes a drawing, and this operation's every instrument compares a byte against a register.** The ask is the one limb that needs no judgment: **a drawing's geometry is machine-readable, so a `desc` claim of the form *the Nth is the longest / shortest / narrowest / equal* can be asserted against the SVG's own coordinates.** The 12-05 daily did exactly this by hand for one still — thirteen claims parsed back out of the finished file, twelve passing and one failing — and that is the shape. **Note the control before building** (2026-09-14): a `desc` legitimately describes things no coordinate holds (*paper-cream*, *pure line*, *tone carried by stroke opacity*), so the limb must be scoped to ordinal-plus-superlative claims and must stay silent on the rest | Designer, with **[AE]** for the limb | **2026-12-05** | The four instances in their own gate files; the ordinal sweep over all 65 served stills, both `alt` fields of all 128 content files, run 2026-12-05; and the thirteen-claim hand assertion in `content-drafts/verdicts/2026-12-05-hong-kong-enrolment-one-level-crosses-cell7-bill.md` | OPEN — **NOT a DEFECT, and the morning run's own wording was wrong about that too**: #116 needs N > 0 artefacts wrong **now**, and all four instances were repaired before their pieces were served. *A recurring class with a clean board is a question, not a defect — which is the distinction the morning run compressed when it called it one.* **MEASURED AGAINST ON 2026-12-12 BY THE DAILY RUN, AND THE LIMB THIS ROW ASKS FOR IS BOUNDED RATHER THAN BUILT.** The population: **54 of 69 served stills carry an explicit count-of-element claim in their `<desc>`, 123 claims in all, and 39 of those stills — 63 claims — shipped before 2026-12-02 and have never had a coordinate check at any cell.** The obvious instrument was then built and **withdrawn**: a checker tallying every primitive per tag, per stroke colour, per fill, plus distinct x of verticals and distinct y of horizontals, returned **67 of 116 claims unmatched**, three were adjudicated by hand and **all three are correct**, so its false-positive rate on every claim anybody has read is **100%**. Three causes, each worth more than the tool: **(1) a count claim names a SUBSET the description's own words define** — today's ship says *Three horizontal rules* over a file holding five horizontal ink lines, and `2026-11-26-pisa-2025-three-lists-of-risers` says *sixteen circles* over a file holding 32, exact in both cases when read by `cy` (16 at y=232, 11 at y=300, 5 at y=368); **(2) A COUNT IN A `desc` MAY BE A CLAIM ABOUT THE WORLD AND NOT ABOUT THE DRAWING** — `2026-11-26-uae-pisa-2025-all-three-lists` says *the twelve rows of Table I.2.6*, which is a claim about an OECD table that six circles can neither confirm nor refute, **so the coordinate-refutable set is strictly smaller than the count-claim set and separating them needs a reading, not a pattern**; **(3) the element vocabulary is an enumeration** (#57 / #70), which is how a seven-strong *unfalsifiable* population was manufactured out of nothing. **And the 12-10 forward question's premise is FALSE: ZERO of 69 served stills carry a `<desc>` with no refutable predicate at all**, so the rate it asked for has no denominator; what varies is EXACT against VAGUE, and all six asset-prose defects of the last eleven days were in exact predicates. *This row stays OPEN and stays unbuilt: cause 2 means the scope the limb needs cannot be cut by a pattern, and a checker that reds on correct prose is #93's floor from underneath.* |
| 176 | **AN ARTICLE PAGE CARRIES NO LINK TO ITS OWN EDITION, AND THAT IS WHY THE HUB RAIL CAP HAS BEEN DEFERRED AT FOUR CONSECUTIVE FLIPS** — raised by the 2026-11-30 content run at Uruguay's cell 8, as the repair that RETIRES a question three publish gates asked and one weekly review did not answer. Every Edition 06 piece rails into `2026-11-26-pisa-2025-three-lists-of-risers`, the opener; it reached the convention's cap of six on 2026-11-28 and has been declined a forward edge **three times since** (Saudi, Uzbekistan, Uruguay). The Editor settled the cap at six on 2026-11-30 rather than raise or displace, on the ground that **the hub's rail is a hand-curated list of six and an edition block is a generated list of all of them**. `/editions/` already groups every approved piece by `edition` and carries Ed06's complete set — but `src/pages/articles/[...slug].astro` mentions `edition` **nowhere**, so the only route from an article to its own edition is the site header. **Ask: an edition kicker or badge on the article page, linking to its own edition's block, both editions.** It costs the hub nothing, it scales with every edition 07 to 10, and it is the only one of the four defensible answers that does not either lengthen a reader's list or delete a published inbound path. | **[WD]** | **2026-11-30** | Measured in-run, not assumed: `RelatedReading.astro` renders every resolvable slug with **no slice**, `content.config.ts` declares `related: z.array(z.string()).optional()` with **no max**, so the cap is editorial and not structural; corpus rail distribution 2x8, 3x15, 4x8, 5x7, **6x18 and nothing above six**, which is an honoured convention rather than an enforced one; and `grep -n -i edition` over the article template returns nothing. | OPEN — **not a DEFECT**: no served page is wrong, every reverse edge exists so each pair is connected in one direction, and the opener is reachable from both home pages and both editions pages. What is missing is a path, not a correction |
| 175 | **`qa_artefact_render` PASSED A FOUNDER-FACING ARTEFACT WHOSE ENTIRE STYLESHEET WAS DISPLAYED AS BODY TEXT** — found by the 2026-11-29 weekly review on its own review document, in the run that wrote it. A broken splice dropped the `<style>` opening tag, leaving a bare `>` and 90 lines of CSS as visible prose; the page opened with `:root { --color-paper: #FAFAF7; ...` in Newsreader. **The gate rendered it at 1280 and 390 in a real browser and returned `OK ... 172 founder-facing artefacts rendered`**, because its two limbs are *nothing overflows in a way `scrollWidth` reports* and *no comment node in the rendered DOM carries a closing tag* — and **a leaked stylesheet is neither.** It does not overflow (CSS text wraps) and it swallows no markup (the DOM is complete). *The gate's own header already says it gates on less than its name; this is a second, unlisted way.* **The same run's OTHER mistake WAS caught by the same gate** — a `<!-- Panel CSS` comment truncated out of `madar_stats.py`'s output tripped limb 2 immediately — so this is not a gate that failed, it is a gate whose two limbs happen to cover one of the two ways an artefact can be broken by a splice. Ask: can one cheap limb assert that **no rendered text node is CSS** — a `:root {`, a `@media`, a `--custom-property:` or a `}` in visible body text — across all 172 artefacts, in the browser pass that is already running? The probe is a string test on `document.body.innerText` and costs nothing beyond what the gate already pays. **Note the control before building:** three artefacts legitimately print CSS inside `<pre>` and `<code>` while documenting a repair, which is 2026-09-14's question — *where else does this string legitimately appear?* — and the answer is again *in the prose about the defect*. | **[AE]** | **2026-11-29** | Produced live: the broken document on disk, `qa_artefact_render` exit 0 over it, and a 390px screenshot showing the stylesheet as the first visible content. The repair was one line and the re-render was clean | OPEN — **not a DEFECT**: the artefact was repaired in the same run and never committed broken, so no founder-facing byte is or was wrong on the origin (#116). Its cost is that the one gate standing between a splice and the founder's Sunday reading cannot see half of what a splice does |
| 174 | **THIS CORPUS REWRITES SERVED BODIES AND HAS NO CORRECTION SURFACE — 41 OF 106 SERVED ARTICLE DOCUMENTS DIFFER FROM THE BODY THAT SHIPPED AND ZERO SAY SO** — raised by the 2026-11-29 weekly review as **the week's growth bet**, from the 2026-11-29 daily's own closing line. Measured on the unit that is the claim: 90 of 106 served *files* have changed since they shipped and only **41 have a changed BODY**, the rest being `related:` rails added at cell 8 by rule, taxonomy and flags. **Edition 06's subset is the sharp one: 8 of 14 — qatar, uae, saudi and thailand, both editions, in the edition's first four days — and three of the four were corrected by ruling #163 two days after they shipped.** Those corrections were RIGHT: they stopped three served pieces printing a falsehood about how the OECD marks significance, and two resolved in the subject's favour. **This is a disclosure gap produced by the directive working, not failing**, and it widens with throughput. The mechanism: a `corrections:` frontmatter list rendered in both editions, plus one clause at cell 8 — *a post-ship body change writes its own correction row in the same commit* — which is the 2026-06-14 rule (a piece ships with its assets) applied to a repair. Backlog entered **newest-first**, because Edition 06's drafters are still on those pieces. | Editor, then **[WD]**; Arabic Editor for the AR rows | **2026-11-29** | `agents/tools/post_ship_changes.py`, register `agents/stats/2026-11-29-post-ship-changes.json`, 106 documents in ~3 s offline; the bet and its two read numbers in `agents/growth/2026-11-29-the-bet-for-the-week-ahead.md` | OPEN — **not a DEFECT**: no served byte is wrong, every one of the 41 bodies is the corrected and better one (#116's boundary). Read on **2026-12-06**: Ed06+07 silent changes **8 of 14 → target ZERO**; corpus **41 of 106 measured and NOT targeted**, because 16 of the 33 backlog documents are Arabic and a correction row in Arabic is a composition, so a corpus target would be a request dressed as a bet |
| 173 | **THE ONE FILE IN THIS REPOSITORY WHOSE HEAD IS BINDING HAS NO ASSERTION THAT ITS ITEM NUMBERS ARE UNIQUE, AND THREE NUMBERS EACH NAMED TWO DIFFERENT ITEMS FOR THREE DAYS** — raised by the 2026-11-29 weekly review out of its own reconciliation. Items **163, 164 and 165** were raised on 2026-11-26 and given bucket rows; the daily run of 2026-11-29 raised three more and numbered them **163, 164 and 165** again. Both sets were then cited by number in founder-facing artefacts: `agents/logs/qa-2026-11-27.md` calls 165 *both coverage gates are satisfied by a row that says `not yet asked`* and `agents/briefs/2026-11-29-daily-brief.html` calls 165 *the agent step's API credential expires*. **`qa_register_shape` reads 1,120 hand-maintained files and 887 tables and asserts that every data row matches the header that governs it** — it is the right instrument in the right file and it is blind to this by construction, because a duplicate key is a well-formed row. **The same run also placed two rows in the wrong block** (168 and 169, under the DEFECT heading, with OPEN in their own Status cells) and **gave its own three raises no bucket row at all**, so the board's OPEN count was wrong by four. Ask: can one offline check over this file assert (i) every item number appears at most once as a live bucket row, (ii) every row under a bucket heading carries a Status consistent with that heading, and (iii) every item named in a `### ITEM N RAISED` heading has a bucket row — in under two seconds, with no `dist`. **It is the cheap subset item 168 asks for, aimed at the file item 168 was written in.** *Not built in this run, deliberately: the founder directive of 2026-11-26 permits a new assertion only where a defect on a served page needs one, and no served page is wrong here.* | **[AE]** | **2026-11-29** | Counted by reading the rows at this review: 0 DEFECT, 95 OPEN, 3 BLOCKED; three duplicate numbers enumerated with both occupants and both citations; the board's own printed total was 83 against a read population of 98 | OPEN — it blocks nothing today. Its cost is that the head is taken from the rows and a row that shares its number with another cannot be cited, closed or aged without ambiguity |
| 172 | **THE RUN ENVELOPE'S ONE MEASURABLE AXIS GOES DARK TWO THIRDS OF THE WAY THROUGH A LONG RUN** — `gh api` returned **401 Bad credentials at 66 minutes** into a `timeout-minutes: 180` job on 2026-11-29; `git push` was unaffected throughout, so the work banks and the instrument blinds. `run_envelope.py` reads `run_started_at` from the Actions API on every call, so past the hour a run cannot read its own position in either axis. **The raising run's stated cause is WRONG and the correction narrows the ask:** it wrote *the envelope went 90 to 180 minutes on 2026-11-26 and before that no run outlived the credential*, and the turn register falsifies that — **2026-10-01 ran 84 minutes and succeeded**, so two runs of 61 have outlived 66 minutes and the exposure is **59 days old, not three.** It was invisible because 2026-10-01 made no API call after its first hour, which is the shape this operation keeps finding: an instrument's silence is not evidence (#163). The repair stands as written — **cache `run_started_at` on the first successful call**, one integer, after which the wall clock is computable offline forever (#136's `cron-band.json` pattern on the one field that cannot change during a run). | **[AE]** | **2026-11-29** | `gh api /rate_limit` → `{"message": "Bad credentials"}` at 14:34Z against a 13:28:19Z start, `git ls-remote` confirming the push in the same minute; the 59-day figure re-derived at the weekly review from `agents/stats/run-turns.jsonl` (2 of 61 rows over 66 min) | OPEN — **NOT a DEFECT**, no served or founder-facing artefact is wrong; the instrument is blind, which is a coverage gap (#116). *Filed as item 165 by the raising run, renumbered 172 here: 165 was taken on 2026-11-26.* |
| 171 | **NOTHING THIS OPERATION OWNS READS A NON-TEXT CHANNEL OF A CITED REGISTER, AND TWICE IN FIVE DAYS A REGISTER PUT A LOAD-BEARING CLAIM IN ONE** — the forward question of 2026-11-29, raised by the run that closed the DEFECT which proved it. Every citation instrument this operation owns (`qa_claim_registers`, `qa_citation_identity`, `qa_annotation_figures`, the desks' own span audits) reads a register's **extracted text**; the PISA chapter marks statistical significance with an inline `background-color` on a figure cell, in eleven of fourteen tables, and five pieces of Edition 06 published in both editions that *a colour is not text* — which is false, and was false in a document already hashed six times. Ask: **a census of how many of the 385 cited registers carry a load-bearing channel outside their extracted text** — cell attributes, image alt, SVG titles, table `scope`, footnote markers rendered as glyphs — and whether the population is small enough to enumerate per register rather than checked per piece. **Note before building:** a gate here cannot be a text comparison by construction, so #93 applies early — the likely output is a reading method in each register's source index, not an assertion. | **[AE]** + Researcher | **2026-11-29** | Produced by ruling #163's own closure: the mark read directly off the chapter's HTML on eleven of fourteen tables, against a six-times-hashed capture whose parser extracted cell text only | OPEN, at this block's head as the forward question. *Filed as item 164 by the raising run, renumbered 171 here: 164 was taken on 2026-11-26.* |
| 169 | **THIS CORPUS CITES ITS OWN PIECES BY TITLE IN RUNNING PROSE, AND NOTHING CHECKS A TITLE AGAINST THE PIECE IT NAMES** — raised by the Verifier at cell 6 on `2026-11-28-uruguay-pisa-2025-own-account`, in the run that created the defect it found. The Uruguay pair named the Uzbekistan piece as *The largest fall in the release* / «أكبرُ هبوطٍ في الإصدار». Both were true when composed that morning; the Verifier's FAIL on that piece changed its title in both editions three hours later, and **both references were stale before either piece had shipped.** Repaired in four files by hand. **Every instrument we own is one step away from this:** `qa_body_links` resolves `related:` slugs and source URLs, `qa_pair_frontmatter` compares a pair against itself, `qa_citation_identity` compares a quotation against a third party's bytes, `qa_annotation_figures` needs a digit — **a title quoted in a body is a claim about an artefact of OURS and it is the only claim in this corpus with no checker at all.** The population is real and countable: the Arabic side already wraps both register quotations and Madār titles in `«…»` (item 166), so the Arabic bodies cannot distinguish them at all, and this one piece carries **six** own-title references. Ask: how many own-title citations exist across the 51 approved pairs plus the held set, how many resolve to a title that still reads that way, and is the matchable form a full title or a shortened one — because Uruguay shortened both of the titles it cited, which is why a naive equality check would report the whole population as broken. **Note the sequencing trap before building anything:** a check that compares prose against `title:` frontmatter will red the build the moment a title is legitimately repaired and the citing piece has not been edited yet, so the gate has to fail the *pair of edits* and not the first one — or print and not assert (#93). | Assertions Engineer | 2026-11-28 | **MEASURED:** the stale span found by a span check that returned `NOT FOUND` on an Arabic `«…»` run which was not a register quotation at all; six own-title `«…»` spans in the Arabic Uruguay body against 8 register spans; the Arabic gate of the same morning raised the same ambiguity from the other side as item 166. | OPEN. Blocks nothing today because both pieces are held. Its cost is that a title repair silently falsifies every piece that cited the old one, and the operation repairs titles at the Editor's and the Verifier's desks routinely |
| 168 | **NOTHING BETWEEN A WRITE AND A COMMIT RUNS A SINGLE GATE, AND ON 2026-11-28 ONE STRAY `\|` IN A LEDGER TABLE TOOK A SHIPPED PIECE OFF THE ORIGIN FOR ELEVEN HOURS** — raised by the content function of the same day, found by the daily run as its first act. The content run made **five** commits and pushed all five; its closing commit `b8c18eb` gave the Uruguay row six pipe-fields against a five-field header, `qa_register_shape` red `npm run build`, and `astro-pages.yml` run **46103196013** failed on the build step with deploy and verify **skipped** — strand **14 commits that no successful deploy had carried**, and both editions of `2026-11-26-uae-pisa-2025-all-three-lists`, recorded as SHIPPED that morning, unserved. **Every instrument worked.** The gate named the file and the line; `build_job_gates` would have run too; the local twenty-eight cost **under 35 seconds** and `qa_register_shape` alone **1.9 s** over 1,087 files. What is missing is a **step**: #96 moved delivery to the close of every function and nothing moved *verification* there with it, so a run now pushes more often and checks no more often. The one-line discipline written into the ledger and `CLAUDE.md` today — run `qa_register_shape` before committing a table edit — is **a habit, not a gate**, which is 2026-09-13's exact defect, and it is narrower than the class, because the next escape will not be a table. Ask: can a `pre-commit` hook or a commit wrapper in this repository run the cheap offline subset (`qa_register_shape`, `qa_pair_frontmatter`, `qa_patch_queue`, `qa_brief_head`) with no `dist`, in under five seconds, and refuse the commit on red? **If a hook cannot be made to run for the agent identity, that is written down and the row becomes BLOCKED rather than quietly OPEN.** | Assertions Engineer | 2026-11-28 | **MEASURED, NOT ARGUED:** deploy run 46103196013 conclusion `failure`, failing step `npm run build`, `qa_register_shape` naming `content-drafts/_STANDING_LEDGER.md:162`; `qa_prior_publication --observe` printing strand 14 against last successful deploy `2c408a3`; the repair one character wide and the rebuild green on all 40 gates. | OPEN. It blocks nothing and it has already cost one day of publication. Its honest severity is that the cost is paid by whatever shipped most recently, which is always the thing the run was proudest of |
| 167 | **THE CLAIM REGISTER HOLDS A KNOWN ERROR OF UNKNOWN SIZE, BECAUSE THE ARCHIVE ANSWERS 200 AND REPORTS ITS OWN TIMEOUT IN THE BODY** — raised by the quality function in the run that tripped it, fixed in the same run, and raised anyway. `archive_state()` read `archived_snapshots: {}` beside an `error: {code: timeout}` as a definite *no snapshot*, and a definite negative **overwrites** where `archive-unknown` does not. **Four rows that read `archived: true / 200` on 2026-10-21 were destroyed in one emit today** — `bqa.gov.bh`, `cgdev.org`, `ed.gov`, `elmostrador.cl`, the spine of four published pairs — and all four pages have many snapshots, which CDX returns in two seconds. The code is now right (error key → `archived: None` → never overwrites; proved with two controls and two bites) and the four rows were restored from their last good observation. **What stays open is the history:** the emits of 2026-10-21 and before ran the same code with nobody watching, so an unknown number of the register's 73 `no snapshot` rows may be timeouts wearing a fact. The repair is to re-ask the `no snapshot` rows under the fixed code and see how many come back positive — which also answers today's forward question from the other side. #111's *an observation about us, not about the world*, met a second time in a new costume. | Assertions Engineer | 2026-11-27 | the four flips diffed against `git show HEAD:agents/stats/claim-registers.json`; the availability endpoint's 200-plus-error body captured by hand; CDX asked directly and returned five snapshots for the first URL | nothing — the gate is CLEAN and the figure it reports is the suspect one |
| 166 | **THE STANDING PROHIBITION SAYS A LATIN RUN INSIDE AN ARABIC BODY IS MARKED WITH ITS `lang`, AND NOT ONE ARABIC BODY IN THE CORPUS DOES IT** — raised by the Arabic Editor's gate on `2026-11-26-qatar-pisa-2025-two-of-three`, which carries **15** Latin-bearing quoted spans and marks none of them. Counted today: **zero `lang="en"` attributes across every Arabic body in the corpus**, including the two pairs shipped on 2026-11-26 under the rule the 11-15 review settled. **Not a DEFECT by #116's boundary** — the bytes are not wrong, a screen reader's pronunciation of an unmarked run is a degradation rather than a falsehood — so it is OPEN, and it is entered with its **real population** rather than with the one piece that found it, because limb two of the 2026-10-04 second amendment says a point-of-filing rule never reconciles backward and the honest move is to state the step. **The gate that found it deliberately did NOT fix it:** wrapping Latin runs in raw HTML inside an Arabic markdown body changes served bytes, which is the Web Developer's line, and the pattern has never been run past `qa_arabic_shaping`, `qa_arabic_joining` or `qa_composition`. A pattern first attempted inside a piece's own gate is a pattern nobody proved (2026-09-14's lesson about proving the bite). | Web Developer, then Arabic Editor | 2026-11-27 | counted with `grep -c 'lang="en"'` over `web/src/content/articles-ar/**` — 0 of all published Arabic bodies; and 15 unmarked Latin spans counted in the piece in flight | the accessibility family's oldest open want (09-13); `qa_a11y_lang` asserts the chrome's language and has never read a body |
| 165 | **BOTH COVERAGE GATES ARE SATISFIED BY A ROW THAT SAYS `not yet asked`, AND THE PIECE THAT SHIPPED TODAY IS THE ONE RESTING ON IT** — today's forward question, entered at this block's head per the one-queue rule, and **measured rather than hypothesised.** `qa_claim_registers --check` asserts that every cited register has a dated observation and `qa_citation_identity --check` asserts that every quotation-bearing register has a dated reading. Both went green this afternoon on rows reading **`archive-unknown / not yet asked`** for `nchrd.gov.jo/News_PISA_2025.aspx`, which is where **fifteen figures of `2026-11-26-jordan-pisa-2025-counts-from-2022`** rest, in both editions. **A coverage assertion is satisfied by the record of an absence as fully as by the record of a presence**, and that is not a defect in either instrument — it is what *coverage* means. The ask is a count and a join, not a gate: **of the 375 rows on file, how many say never asked, never reachable, or asked and refused — and what share of this corpus's body figures rest on one of those rows ALONE?** `qa_claim_registers` already computes the claim-level join for the no-snapshot case (30 figures across 8 pieces, all but 4 on one piece); the same join over the `not yet asked`, `archive-unknown` and `000` populations has never been run. **If it is larger, the gate that is green on coverage is green over a publication whose re-verifiability is thinner than the green light implies.** Raised OPEN and not DEFECT: nothing served is wrong, and the register honestly records what it honestly does not know. | **[AE]** | **2026-11-26** | Both gates observed green over the `not yet asked` row in the same build; the register's state counts are from today's `--emit` (archived 298 · live-only 48 · walled-no-snapshot 11 · archive-unknown 10 · ours-git-archived 5 · cited-as-archive 2 · **GONE 1**) | nothing red, and nothing can: a row exists, which is all either gate asks |
| 164 | **`qa_annotation_figures`' DATE LICENCE RECOGNISES ENGLISH MONTH NAMES ONLY, SO EVERY ARABIC ANNOTATION'S DAY-OF-MONTH IS A BARE QUANTITY** — raised by the content function in the run that tripped it. The gate strips dates before reading quantities, and its `MONTH` pattern is the twelve English names plus their abbreviations, so `16 November 2026` is licensed whole while **`16 نوفمبر 2026` licenses only the bare year and leaves `16` to be explained**. Today's Arabic annotation failed the gate on exactly that; the English half of the same sentence passed. **Edition 06's first piece cleared this gate this morning only because `16%` happens to appear in its body** — the class is latent across every Arabic annotation in the corpus that cites a snapshot date, and it is invisible precisely when the body coincidentally prints the day number. Repaired here by writing the Arabic snapshot dates in the ISO form the same sentence already uses, which is a workaround at the point of writing and not a fix. **The fix is one list**: the twelve Arabic month names beside the twelve English ones in `LICENCES`, proved both ways (#35) with a control that must stay silent — an Arabic numeral that is genuinely a quantity must still be caught. **Same shape as #117 clause 4 and #113's Arabic count**: a pattern written in one language reports zero for the other and reports it as a pass. | **[AE]** | **2026-11-26** | Observed as a build red naming `[ar] 16` while `[en] 16 November 2026` was silent in the same file; Edition 06 piece 1's clearance traced to `16%` in its body | the gate, when an Arabic annotation's day-of-month is not coincidentally in the body |
| 163 | **THE TWO HOME PAGES DRAW THEIR OWN NAVIGATION, SO EVERY NEW CHROME ROUTE IS MISSING FROM THE FRONT DOOR UNTIL SOMEBODY NOTICES — THIRD INSTANCE** — raised by the growth function in the run that repaired the instance. `/map/` and `/ar/map/` shipped on 2026-11-26 and `SiteHeader.astro` carries them on **77** pages; `web/src/pages/index.astro` and `web/src/pages/ar/index.astro` draw a bespoke masthead and carried them on **zero**. It was never an orphan — the sitemap lists it and 77 pages link it — so the 2026-08-17 orphan sweep cannot see it and neither can `qa_chrome_links`, which asserts that every emitted pointer RESOLVES and has no opinion about a pointer that was never emitted. **The family is now three**: the footer RSS 404 (2026-08-16, 83 days), `/browse/` absent from the home pages (repaired earlier this month, with the reason written into the template at the point of change), and this. The repair shipped today adds the link to both home pages reusing `.prev-editions__browse`, so no selector moved. **The ask is the cause, not the instance**: either the home pages consume `SiteHeader`'s route list, or a gate asserts that the set of routes the shared header emits is a subset of the routes the front door emits. The second is cheap and is a comparison of two emitted sets, which needs no oracle (#121). | **[WD]** | **2026-11-26** | Counted over `dist`: 77 pages linking `/madar/map/`, both home pages at zero, sitemap carrying it; repaired and re-verified in the same build | nothing — a route the front door omits is not a broken promise, which is exactly why no gate reaches it |
| 149 | **The `related:` out-degree ceiling is fixed at six and the corpus is not, so each new single now DISPLACES an older edge instead of adding one** - raised by the growth function from a clean measurement rather than from a defect. The graph is healthy today: **180 edges over 46 approved pieces, zero dangling, out-degree 2-6 (median 3), in-degree 1-8, and no piece with an out-degree or in-degree of zero** - every piece can be left and every piece can be reached. **And 10 of the 46 are already AT the proven maximum of six.** The rail step (standing ledger, 2026-11-12) requires a forward edge into every piece a new single follows up, and the cap bit on its first run: 2026-11-21 displaced `2026-08-28-sierra-leone-sleic-outcomes` from `2026-07-28-england-report-cards-first-term` to make room. The next commission names **four** predecessors. So the edge count flattens while the piece count grows, and the displacement decisions accumulate as individually-reasoned judgments nobody re-reads. **The rail step as written does not say what happens at the cap** - 2026-11-21 answered it by worked instance (*displace with the reason written down, never silently decline*) and the ledger says so, which is not the same as a rule. Open question, not a repair: is six the right ceiling at 46 pieces, and should a displaced edge be recorded anywhere a later run would find it? | **[WD]** | **2026-11-22** | Counted over all 46 approved EN pieces by an independent script: 180 edges, every target resolving to an approved slug, in-degree and out-degree distributions both printed | OPEN - the bytes are right and the graph is clean; this is a ceiling with a date on it |
| 147 | **AMENDED 2026-11-25: THE CLASS STANDS AND ITS ONLY INSTANCE HAS EVAPORATED.** The growth function re-measured this host today, four entry points each twice, and **no path reproduces the 954-byte body**: `web.khda.gov.ae/en/` serves **254,207 bytes**, `khda.gov.ae` **250,935**, and the document this host was parked over — the UAE School Inspection Framework — serves **200, 2,511,203 bytes, 130 pages, text layer clean.** The WAF block was **transient and lasted under three days.** The instrument gap is unchanged and still real: nothing here reads a body, so a wall at 200 still scores ALIVE. What has changed is that **this row's `Verified how` cell no longer reproduces**, and a row whose evidence has evaporated is a row that will be taken as a head and found to have no subject — so the instance is dated rather than carried as present tense, and the class is what remains. **The other end of the same blindness was measured the same afternoon**: item 52's register returns **000 — no connection, no DNS, no status code to classify at all.** An instrument whose unit is the status code is blind at both ends of the range. See `agents/growth/2026-11-25-outbound-citation-trust-read.md`. **Original row follows.** **`qa_sources_alive` scores an Imperva/Incapsula block page as ALIVE, because a WAF refuses at 200** — raised by the content function's recon, which met it live. `web.khda.gov.ae` answers every client this operation owns with **HTTP 200 and a 954-byte body** whose whole content is a `_Incapsula_Resource` iframe and an incident id; `WebFetch` returns no text at all. The instrument that would be asked classifies by **status code**, so this register is ALIVE in our register and unreadable in fact. It is #112's *soft death at 200* moved from the quotation side to the **access** side: `qa_citation_identity` would catch it (a quoted span would be absent) and the liveness check cannot, which means the operation's answer to *can we read this register* is currently derived from the one instrument that does not look at the body. **No served artefact is wrong** — nothing in the corpus cites KHDA, because this is exactly why it stayed parked. | **[AE]** | **2026-11-22** | Measured during recon: 200 / 954 b / Incapsula iframe on `curl`, empty text on `WebFetch`, against the same host's full chain verifying `OK` | OPEN — an instrument gap with no wrong byte behind it yet |
| 155 | **#117 clause 3's forward-date mandate is keyed on a STATED date, so an editorial future with no date can never enter its window — and that is the half of the class that actually expires.** The mandate reads *every editorial future in the SERVED corpus whose date has arrived since the last review.* Executed at the 2026-11-22 review: **17 dates landed in the 11-15 → 11-22 window and all 17 were this operation's own provenance timestamps** (*read in served text 2026-11-14*, *re-opened 2026-11-19*) — past-tense records of our own acts, by construction. **Zero in-window arrivals, and the sweep that found the real instance was the one that ignored the window**: a corpus-wide pass over all 46 EN pieces returned 16 forward-verb sentences with an arrived target, 15 of them shielded by a quotation, a dated attributive frame or an open horizon exactly as #117 predicts, and **one unshielded — `2026-07-07-sudan-exam-continuity`, *"The 2026 results, as of this writing, are not yet announced"*** — whose target has **no date at all**, which is why four weekly reviews of the window mandate never saw it. **#57 and #70 pointed at #117:** the mandate's selector is a date and the class includes members that carry none. Repaired in both editions at the 11-22 review; **what is queued is the rescope** — the sweep is the forward-verb pass over the corpus, and the window is a cheap pre-filter rather than the population. **A ruling is owed here and is deliberately not filed on this envelope** (#96's reasoning applied to prose); recorded as owed to the 2026-11-29 consolidation. | **[AE]** + Editor | **2026-11-22** | Both sweeps run and counted at the 2026-11-22 weekly review: 17 in-window, 0 futures; 16 corpus-wide, 1 unshielded | OPEN — a mandate whose selector cannot reach the dangerous half of its own class |
| 154 | **Read what actually happened to Sudan's 2026 school-certificate results, and to the three other registers #117 left owed.** The second half of every #117 repair, stated by #117 itself: *an announcement correctly labelled as an announcement is **not** a measurement.* The 11-22 review restated `2026-07-07-sudan-exam-continuity` as *the results had not been announced when this piece was published on 7 July 2026* — true today, stays true, and asserts nothing about an outcome nobody here has re-read. **The read is owed and is a content-function job, not an instrument one**: open the ministry's own register, in served text, and record what the 2026 results were or that they are still unannounced, with the date of the read. **And the pair disagreed again in the direction #117 named:** the English committed (*when they come, they **will be***) and the Arabic did not (*فإذا صدرتْ كانت* — conditional perfective, unmarked for tense and still true), which is the `rak-iqra` finding on a second piece. The Arabic repair keeps the edition's own unmarked construction rather than mirroring the English. | Editor + **[CC]** | **2026-11-22** | The sentence is repaired and the world-read is not done; this row is the undone half, named rather than implied | OPEN — an announcement labelled as an announcement is not a measurement |
| 153 | **`qa_register_shape` limb 3 reads TWO of the NINE families that carry a count, and reports the other seven as a smaller number rather than by name.** Ruling **#156**, filed 2026-11-22. Its own header promises *a family with no declared list is reported as unchecked by name, never silently passed (the silent-pass trap, 08-16)*; the output is `2 declared membership list(s) read`, which is true and indistinguishable from full coverage. **Both of this morning's real count defects were in the seven** — the non-numeric family declaring TWENTY-THREE over a list of twenty-two, and the assertion-discipline ratio numerator reading sixty-three over a header and list of sixty-two. **The cause is a parser boundary, not a scope decision:** limb 3 needs the `<word> members` claim and one of its three cues (`MEMBERSHIP OF RECORD`, `enumerated here in full`, `Count line:`) adjacent, and the non-numeric family's parenthetical grew with every member added until the declaration stopped matching, so the family left the checked set on a date nobody can name. **Two limbs:** (1) print the M − N **by name** with the reason each could not be read — this is item **123** limb 1 earned a second time, by a different gate, on a different subject; (2) widen the matcher to tolerate prose between the count and the cue, *or* state the adjacency as a convention the writer must honour and red the build when a family carries a count and no readable declaration. Limb 1 is the cheap half and the one that prevents the next instance. | **[AE]** | **2026-11-22** | Measured by importing the gate and listing what `membership_declarations` returns: 2 of 9 | OPEN — a gate reporting its own loss of reach as a smaller population |
| 151 | **BET READ ON ITS OWN DATE, 2026-11-29, AND IT MOVED THE WRONG WAY — THE TARGET WAS ZERO AND THE NUMBER ROSE 18.2%.** After-register committed at `agents/stats/2026-11-29-font-payload-population.json` beside the 11-22 before-register; full read at `agents/growth/2026-11-29-the-bet-read-on-its-own-date.md`. **165 of 165 documents: 71 fetches and 5,018,896 bytes paint fewer than five characters, 7.83% of the corpus payload, on 63 of 165 pages** — against 54 / 3,989,640 / 7.27% / 48 of 143 a week ago, so the class grew **+1,029,256 bytes, +25.8%**. The named sub-class, `amiri-normal-400-arabic.woff2` on `/browse/country/`, went **2,388,320 → 2,822,560**, which is exactly **22 → 26 pages at 108,560 bytes each**. Dead fetches remain **0**. **THE REPAIR NEVER RAN AND THAT IS THE DIRECTIVE WORKING, NOT NEGLECT:** `git log --since=2026-11-22` over the chrome and font paths returns one commit, the 11-26 atlas, because the founder directive suspends standing-queue work that is not a DEFECT and this row is an efficiency finding — the bytes served are correct bytes. **So the result is the GROWTH RATE, which nobody had measured: the corpus gained 22 served documents in seven days and this class gained four pages of 108,560 bytes, because every new `/browse/country/` page fetches the whole Arabic Amiri face to paint the four characters of مدار in the masthead.** It is therefore **the only row on this board whose cost is indexed to the founder directive's throughput** — everything else costs what it cost last week; this costs more every day the publication succeeds, at about four pages a week for as long as Editions 07 to 10 ship daily. **Bucket unchanged — still OPEN, because 108,560 correct bytes are not wrong (#116's boundary read as written) — but an OPEN row that grows with throughput is a different object from an OPEN row that waits, and that trade is the weekly review's.** Recommendation handed to the review that runs after this one today: make the repair as a chrome change proved the way item 116 was proved (the four-ruler bar is already on file for this exact artefact). **Why this run did not make it, recorded so the review overturns it rather than discovers it:** the quality function had just corrected three SERVED pieces, a chrome change touches EVERY served page, and two independent changes to served bytes in one deploy on a day whose floor was already met and served is the worse trade — *a measurement is not a licence to act on it in the same run.* Original wording follows. **NEXT WEEK'S BET — cut the chrome's font cost and read the SAME register again on 2026-11-29.** The 11-22 reading pinned the before-numbers over the whole population: **3,989,640 bytes in 54 fetches on 48 of 143 documents** paint fewer than five characters, and **2,388,320 of those bytes are one class** — `amiri-normal-400-arabic.woff2`, 108,560 bytes on each of 22 `/browse/country/` pages, painting the four characters of **مدار**. **The reading is two numbers on 2026-11-29**: the corpus sub-five-character total, and the 22-page class's share of it (**target: zero**). **Why it passes the ownership test** — no credential, no purchase, no third party, no founder word, nothing in `.github/workflows/**`; the repair is a `web/` change and the measurement is `agents/tools/font_payload_population.py`, both already in this repository. **Why it is a repair-and-re-read and not a diagnosis:** the instrument logs requests and counts painted runs and cannot say which run caused which request, so attribution to the wordmark is an inference from co-location — changing the chrome and re-reading the delta is the only thing that settles it. **And the equivalence method is already on file**: item 116 closed on a four-ruler proof (advance-width delta 0.000px, zero differing pixels at 8×) for this exact artefact, so the bar for "the wordmark still looks identical" is set rather than invented. | **[WD]** + **[DES]** | **2026-11-22** | The before-numbers are a committed register (`agents/stats/2026-11-22-font-payload-population.json`), not prose | **OPEN — READ 2026-11-29 on the date it set, result recorded above, repair still owed.** Entered on the queue like any other item (#116 clause 4) because a bet that lives only in a review document dies with the review document — and this is the first bet of this operation's to have been read twice on dates fixed in advance |
| 152 | **`amiri-normal-400-arabic.woff2` is fetched on 142 of 143 served documents — 15,415,520 bytes, 28.1% of the corpus's entire font payload — and on 22 of them it paints FOUR CHARACTERS at 27,140 bytes each.** Found by the 11-22 bet reading over the full population. The four are **مدار**, the Arabic half of the bilingual wordmark, and the 22 pages are the whole `/browse/country/` subtree, whose visible content is otherwise entirely Latin. **A second class sits beside it and it is item 116's own character**: `newsreader-normal-400-600var-latin-ext.woff2` on 12 pages for 1,039,296 bytes, painting **ONE character on three of them**, and the character is **`ā` U+0101** — five days after item 116 closed on a proved repair of the same glyph in the same chrome. The display wordmark was fixed; the text beside it (`Madār · مدار`, and the wordmark's own accessible description) still carries the precomposed form, and `SiteFooter.astro` line 83 warns a future editor not to "correct" it. **Filed OPEN and not DEFECT, and the boundary is read rather than inherited:** #116's own words exclude *an efficiency finding, the bytes being right* — these pages render correctly and a reader sees exactly what they should, so no artefact here is wrong, broken or unevidenced. **Item 116 was filed DEFECT on this same shape on 11-15, and that is recorded as a disagreement rather than smoothed over**; the test names the artefact's state, not the finding's importance. *Noted against myself: OPEN is also the classification that does not pre-empt item 48 and therefore does not breach the 28-day guarantee on 11-25. The convenience is real and is not the reason — a DEFECT here would take tomorrow's head and #116 licenses exactly that.* | **[WD]** + **[DES]** | **2026-11-22** | Rendered, not parsed: 143 documents, requests logged, `agents/growth/2026-11-22-the-bet-read-over-the-population.md` | OPEN — an efficiency finding on served bytes, and the subject of item 151's bet |
| 150 | **The raise and closure rates this board has printed at its last two reviews were derived by a method that balances by construction, and it has already been wrong.** Net movement is counted from the rows; raises are inferred from the **item-number span**; closures are then computed as `raised − net`, so closures absorb every error in the raise figure with the opposite sign and the identity reconciles whatever the truth is. **Item numbers 135, 136, 137 and 138 do not exist** — no row in this file, in any bucket, open or closed, has ever carried them. The span method therefore returns **32 raises and 18 closures** for 2026-11-16 → 11-22 against a true **28 and 14** counted from the seven daily count lines: rates overstated by **14%** and **29%**, and `67 + 32 − 18 = 81` would have reconciled exactly as written. **The repair is one cheap assertion: the item numbers on this board are contiguous from 1 to the highest row, closed rows included**, so a burned number reds the build instead of becoming an invisible fraction of a published rate. That turns the span method from an unfalsifiable inference into a sound one. | **[AE]** | **2026-11-22** | Counted both ways at the 2026-11-22 weekly review: seven daily count lines against the item-number span, and the two disagree by four | OPEN — a published rate nothing can falsify |
| 148 | **Every overflow number this operation owns is a count of BOXES, and the founder's act is a READ** — today's forward question, entered at this block's head per the one-queue rule, and it is a question about **today's own repair**. Item 144 was closed by making seventeen documents *fit*: `table-layout: fixed`, equal columns, 0.35rem padding at ≤640px. On the widest of them that is six columns in a 322px box — about **53px a column and ~42px of text after padding, five or six characters a line** *(arithmetic from the stylesheet, not a measurement)*. **An overflow converted into an illegible fit passes the widened gate and is indistinguishable, to the instrument, from a repair.** Nothing here measures legibility at a width: not font size against viewport, not characters per line, not a column narrower than its own shortest word. **And the instrument that would judge the repair is the instrument that proved it**, which is 2026-09-14's second trap one level up — the check reading its answer off the field the repair moved. | **[AE]** | **2026-11-22** | Raised by the run that made the change; the 53px / 42px figures are computed from the injected rule and the measured 322px box, and are labelled as arithmetic | OPEN — the day's forward question, at this block's head |
| 146 | **`qa_citation_identity` reports 33 of 90 comparable tokens as no longer serving a quotation we attributed (34.4%), and that population mixes four causes — one of which was only separated out today and is OURS: a character we chose.** Ruling **#153**. The England piece's pre-flip audit found **six** misquotations in fresh annotations and bodies, **five written that morning**, and four of the six were **punctuation**: a register serving U+2019 where we typed U+0027, and curly nested single quotes where we typed straight doubles. No reader can see any of them and the gate reports them `absent` forever, which reads as *the register changed*. **The ask is to re-ask the register for the PUNCTUATION class specifically, over the pieces whose tokens currently read `absent`** — compare each absent token against its register under a quote-and-apostrophe normalisation, and split the row's four causes into five: *their rewrite*, *soft 404*, *script-mismatch*, *our wording*, and **our characters**. The last is the only one of the five that is cheap to repair and currently indistinguishable from the first. | **[AE]** | **2026-11-21** | Six defects found by hand against five registers' served bytes before the flip, four of them a single code point; one publisher measured serving U+2019 on one page and U+0027 on another | OPEN — a cause inside an existing measurement, not a new defect count |
| 145 | **Every overflow number this operation has ever measured was taken in a fixed-width `<iframe>`, and a phone is not a 390px iframe.** Today's forward question, entered at this block's head. The probe both instruments share sets no `<meta name="viewport">` emulation, no `devicePixelRatio` and no touch flags, so **every `@media` query that depends on anything but `width` has never been evaluated at all** — and the artefact stylesheets are copied forward from a template written for a desktop column. A document can be clean at a 390px iframe and broken on a 390px phone, because the phone applies the viewport meta tag, a 3x pixel ratio and a different initial containing block, and **not one of the three is a width.** So today's 17-of-161 is a FLOOR on the real population and is not an estimate of it. The cheapest instrument that could tell the difference is Chrome's own device emulation over the same corpus — one flag, the same browser, the same harness. | **[AE]** | **2026-11-21** | Read off the harness itself: `f.style.cssText = "width:" + VIEWPORT + "px"` and no emulation flag anywhere in either tool | OPEN — the day's forward question, at this block's head |
| 143 | **The served corpus has now been measured for overflow for the first time, it is CLEAN at 1280 and 390, and the gate is therefore buildable at a floor of ZERO — but only with two oracle guards it does not have.** Item 47's half (a), answered today: **2 of 143 raw hits at 1280 and 1 at 390, and 0 real** after both were adjudicated against the geometry. The two guards are what the row is for. **(1) Skip the SVG namespace, or compare the rect against the nearest SVG viewport instead:** on `/editions/index.html` three `<text>` nodes report +7/+33/+104px because `scrollWidth − clientWidth` is not a containment relation inside a scaled `viewBox` — `getBBox().width` 326.73 user units x the svg's 1.859 scale IS the 607px reported, while the rect's right edge 943.7 sits inside the svg's own 1271.98. **(2) Skip boxes of about zero width:** on `/valence/index.html` two divs report +300px and +34px with `clientWidth` 0 and 1, where the subtraction is meaningless; `documentElement.scrollWidth` equals the viewport on both pages at both widths. Valence is declared by name under #93's precedent (runtime template literals; a static answer about it is an answer about the probe). Without the guards a gate here reds the build on two correct pages, which is how a gate gets switched off. | **[AE]** | **2026-11-21** | `overflow_population.py` over 143 served documents at two widths, then a second targeted probe reading `getBBox`, `getBoundingClientRect` and the nearest SVG viewport for each raw hit | OPEN — a gate that does not exist yet; the bytes are right |
| 139 | **Limb 5 of `qa_emitted_dates` enumerated a DIRECTORY, and the served perimeter is wider than that directory.** Today's forward question, entered at this block's head. The limb asserts that no file under `web/src/**` reads the clock — 32 files over six suffixes, 0 hits — and that is the only limb any instrument here owns that can see a build-clock date, because such a date agrees with itself across any two builds in the same period (item 46). **Two served surfaces sit outside it, both measured BY HAND this morning and asserted by nothing.** `web/astro.config.mjs` is outside `web/src/` and is the single file that emits the sitemap's own `<lastmod>` for all 138 URLs: a clock read there would re-wire **every** date this publication serves at once, and limb 3 would stay green because both of its operands would move together. `web/public/valence/index.html` is a served page of runtime JavaScript, in the sitemap by `customPages` since the 08-17 orphan audit, rendered through no Astro template. **0 clock reads in each today.** *Clean today, asserted nowhere* is the 2026-08-16 shape: a green check is scoped to what it enumerates. The ask is not a wider glob — it is a DERIVED perimeter: what is the set of files that can put a date into a served byte, and can an instrument compute that set rather than name a directory? | **[AE]** | **2026-11-20** | Both surfaces grepped by hand for `new Date()` / `Date.now()`: 0 and 0 | OPEN — the day's forward question, at this block's head |
| 140 | **`qa_held_assets` printed CLEAN over an orphan share card sitting in its own `dist`, and both of its limbs were correct.** Ruling **#152**, filed today, is the evidence and the bite. `heldAssets.mjs` withholds a piece's assets from `dist` by reading **held slugs out of the content collection**; a piece six of eight cells into its gate has no file in `web/src/content/` at all — not approved, not held, **absent** — so an asset placed in `web/public/og/` for it is copied into `dist` whole and served at a guessable URL while its article page 404s, which is the 2026-09-09 defect verbatim. **Proved on a scratch `dist` this morning:** a card named for `2026-11-12-england-ofsted-exempt-cohort` was copied in and the tool **exited 0** — *0 held slug(s), 45 approved slug(s), 90 control asset(s) checked* — because limb 1 enumerates held slugs and limb 3 enumerates approved ones. **The ask is limb 1 INVERTED from a list to a complement:** no file under `dist/stills/` or `dist/og/` carries a slug stem that no approved piece declares, with the standing instrument's own assets declared by name. Inverting an enumeration changes what reds the deploy, so it is the Assertions Engineer's under the 09-27 split and not the content function's. **Today's cell-7 assets are staged at `design-assets/` for exactly this reason**, so no artefact is wrong now. | **[AE]** | **2026-11-20** | Orphan card injected into a scratch `dist`; tool exit 0 and CLEAN, with the file present in the directory it swept | OPEN — no served artefact is wrong; a gate cannot see a state |
| 134 | **592 of 714 source annotations never mark their register's own title, so the citation graph can name only 122 documents and no builder can fix the rest.** Item 87 closed today by emitting `name` only where the drafter MARKED a document name — a quoted or italicised span in the annotation's opening window — and `description` + `url` everywhere else. **122 of 714 (17.1%) carry evidence; 592 do not**, and they are not defective: `Teaching Service Commission of Sierra Leone — Teacher Management Policy` names its document perfectly well in prose and marks nothing. **The boundary is the drafter's to supply and no builder should guess it** (#113, and item 87's own two refused cuts prove it — the first-parenthesis cut damages 23.2%, the narrowed version damages more). **The ask is a convention, not a tool:** a `sources[]` entry marks the register's own title the way 122 entries already do, so the graph names the document instead of saying nothing. Second limb, and it is the one that makes the first safe: #112 found **529 quoted tokens over 218 registers** in these same annotations, so quotes already mean *quotation from the register* — a convention that reuses them for *title* needs to say which mark means which, or the ambiguity moves rather than closes. | **Editor** | **2026-11-19** | Measured today from both editions' frontmatter: 714 entries, 122 with an evidenced name at the measured window, zero names over 110 characters served | nothing served is wrong now — it is the 83% of the graph that can only say `url` and `description` |
| 133 | **The dek/title count line is an UNVERIFIED QUANTITY inside the rule that exists to make it the ruler, and today's verdict found one wrong by a transposed digit.** `2026-11-12-england-ofsted-exempt-cohort`'s hand-off line 1 reads `dek: 188/200` against a measured **198**. Nothing could have shipped wrong — both are under the cap — and that is the point: **the build gate is the backstop and never fires on this, so the hand-off line is checked by nobody until a verifier counts the string by hand.** The 2026-07-27 amendment made the recorded count a *returned-unread* condition precisely so the cap would be measured at the desk; a line wrong by ten means the certificate was copied rather than taken. **Gateable and cheap:** the dek and title are in the draft, the hand-off line asserts their code-point counts, and the two are comparable offline with no browser — the same shape as `qa_pair_frontmatter`, which already reads source files rather than `dist`. Scope question the row carries rather than hides: the hand-off lines live in `content-drafts/drafts/`, which no assertion currently reads at all, so this would be the first gate whose subject is a DRAFT. | **[AE]** | **2026-11-19** | Counted today by the Verifier against the draft's own dek string: 198 code points against a line reading 188 | nothing served is wrong — it is the ruler that certifies the cap |
| 132 | **Every sample in this operation is defended by a COST NOBODY HAS PRICED — so what does each population actually cost, and which of the five is a sample by necessity rather than by habit?** — today's forward question, entered at this block's head, and it is the question item 41's closure turned up rather than the one it was asked. The coverage fractions are now derived and printed (`sample_coverage.py`), and a coverage percentage with no price beside it tells a reader how little an instrument sees and **nothing about whether that was the right call**. Exactly one of the five is priced: `qa_arabic_shaping`'s whole-population run is **under two minutes for 139 documents** against a sample of seven, so its narrowness buys almost nothing. The other four are unpriced and the belief behind all five is identical and untested — `qa_render` rasterises and compares pixels and is plainly the expensive one; `qa_font_payload` may be a sample by **necessity**, its subject being a race (item 124); `qa_arabic_joining` measures run widths; `qa_live_drift` crosses the network to an origin that is not ours, which is the one cost this operation does not own. **The first cut needs no new tool:** run each at full population once with a clock on it and write the number beside its fraction. | **[AE]** | **2026-11-19** (the daily's forward question) | One of five priced today by measurement; the other four priced by nobody, ever | nothing red — it is whether four of our five samples have a reason |
| 131 | **`qa_arabic_shaping` reads 7 documents of 139 and the population costs under two minutes, so its sample is a HABIT with no defence on file.** Measured today closing item 41: the gate's seven targets hold **401 of 5,125** served Arabic-bearing text runs (**7.8%**), `qa_arabic_joining`'s four hold **2.9%**, and the denominator nobody had written down is not *the Arabic edition* — **139 of 139 served documents carry Arabic**, because the wordmark and strapline are in the chrome of all 69 English pages. The population run was performed once by rewriting only the `TARGETS` literal: **139 of 139 pages, 4,709 painted Arabic elements, 0 tracked, 0 findings** — so **4,308 painted elements (91.5%) live outside the gate and the defect count out there is zero.** The ask is the widening, with its measured cost attached. **Not done by the run that measured it**: widening a gate changes what reds the deploy, and a fix to an assertion is the Assertions Engineer's (the 09-27 split's own rule). | **[AE]** | **2026-11-19** | Population run on today's `dist`, one browser launch per document, completed in under two minutes; coverage fractions derived by `sample_coverage.py` and proved three ways | nothing wrong now — the population came back clean, which is the result and not a reason to leave the sample unexamined |
| 130 | **Nothing asserts that two served pages describe themselves DIFFERENTLY, and the row that just reached 139 of 139 got there by hand three times.** Item 76 closed today at zero collisions, and it closed in **three separate repairs over sixteen days** — the wrong-language half 11-03, the 32 facet pages 11-05, the last four pages today — each one found by a hand count over the built corpus and none by an instrument. A `<meta>` content attribute is **served and never painted**, so `qa_a11y_lang` and `qa_ar_language` cannot see it by construction, and `qa_brief_head` asserts description uniqueness **for briefs and reviews only** — the founder-facing artefacts — while the publication itself has no such limb. So the next template that forgets to pass a `description` silently reopens the row, and the regression is invisible to all 42 assertions. **The gate is cheap and the shape is already proven:** `qa_brief_head` limb 4 does exactly this over 157 artefacts; what is needed is the same comparison over `dist`'s 139 pages, which is a population and not a sample. **Not done by the run that earned it** because a fix to an assertion is the Assertions Engineer's and the growth function does not write gates (the 09-27 split's own rule). | **[AE]** | **2026-11-18** | Counted today from the served bytes: 139 descriptions, 139 distinct, 0 collisions — and counted the same way on 11-03, 11-05 and today, three hand counts and no assertion | nothing wrong now — it is the regeneration half of item 76, and the third hand count is the evidence |
| 129 | **Which of this operation's instruments classify a code point by the BLOCK it sits in rather than by the property they actually mean, and in how many is the difference load-bearing?** — today's forward question, entered at this block's head, and **it is not a hypothesis: it fired twice this morning in opposite directions.** A hand probe for item 40 asked *does this family cover Arabic* at the RANGE level; U+FEFF, the byte-order mark, sits inside Arabic Presentation Forms-B and **every Latin subset in our bundle lists it**, so JetBrains Mono "covered Arabic" and a 99-instance published defect printed as **ZERO on every page**. The identical boundary was in `qa_font_payload` line 127 on a **gating** limb, where it would have RED THE BUILD on a slanted run whose only Arabic is a BOM — latent only because the probe's text filter is JavaScript `\s`, which happens to include U+FEFF. *The gate was correct by a line written for a different reason, in a different language, eleven days earlier.* A grep finds one literal Arabic range table, **which answers a narrower question than the one asked**: the population is every instrument that decides *is this Arabic / Latin / a digit / a letter* at all — `qa_a11y_lang`, `qa_ar_language`, `qa_arabic_shaping`, `qa_arabic_joining`, `qa_annotation_figures`, `qa_acronym_evidence`, `qa_citation_identity` — and not one has been asked which **format characters, unassigned code points and shared punctuation** fall inside the class it thinks it names. A range table is an enumeration and cannot hold the distinction it omits (#57 / #70); its two failure modes are a **false red on a gate** and a **silent drop from a measurement**, the two outcomes hardest to tell from a healthy one. | **[AE]** | **2026-11-18** | Both instances measured today on served bytes; the range fix proved a no-op by returning the same 93 against the pre-fix stacks | nothing red today — it asks how many of our classifiers are right about their own subject |
| 128 | **The repair that closed item 40 is a TOKEN with no gate under it, and the class regenerates on the next stack anybody writes.** `--font-display`, `--font-body` and `--font-mono` now each end in Amiri, and that is the whole fix — no rule, no `lang`, no authoring step. So a new `font-family` declaration naming a Latin stack directly, or a fourth token added without the tail, silently reopens the 1,048-node class, and the only instrument that would notice reads **6 pages of 138** and does not assert (item 123). The gateable shape is static and cheap: every `font-family` value in `global.css` that can receive Arabic either ends in a bundled Arabic family or is registered as a case that cannot. **The reason it is not gated today is NOT #93's floor** — it is that the head was already spent and a fix to an assertion is the Assertions Engineer's, so the row is handed over rather than quietly done (the 09-27 split's own rule). | **[AE]** | **2026-11-18** | The repair itself is the evidence: one token, three declarations, 1,048 nodes, and nothing enumerating the stacks | nothing wrong now — it is the regeneration half of item 40, which is where item 72 said the useful work is |
| 127 | **The two front doors are a PAIR and nothing compares them** — `qa_pair_frontmatter` reads articles, and the home page is not an article. Today's growth function found the EN home `<title>` and `og:title` serving `Madār · مدار — Edition 05` for nine days after editions closed, while the AR home's title **has never claimed an edition at all** — two front doors, one claim, only one of them capable of being wrong, which is #86's structure in the CHROME rather than in an annotation. It was found by reading a served `<head>` by hand while measuring a font payload, which is luck wearing the clothes of method. **The ask: the EN/AR chrome pair — `<title>`, `meta description`, `og:title`, `og:description` on the two homes, the two About pages, the two Editions pages and the two Browse roots — compared limb by limb for STRUCTURAL agreement**, not for translation: does one edition assert a frame (an edition number, a count, a date) that its pair does not? **Second limb, and it is the one with teeth: does any page-level string claim a frame the registry's own `hasOpenEdition` contradicts?** That second one is derivable and gateable today; the first is a comparison of two composed strings and may not be (#93). | **[AE]** | **2026-11-17** | The defect it generalises was measured today on 139 of 139 served pages; the gap is that nothing enumerates the two heads as a pair | nothing red now — all 139 pages repaired this morning; the item is that the next such divergence has no detector |
| 126 | **Every ruler this operation owns is a DIFFER, so what prices a cost that has no second state to diff?** Today's forward question, and it is asked because today's two answers were reached by different methods and only one of them is an instrument. Item 116 was settled by subtraction — `ā` against `a`+U+0304, 0 differing pixels of 3,120,000 — because an equivalent existed to render beside it. Item 119 was settled by **argument**, because `ɔ` is atomic and there is nothing to screenshot against. `qa_live_drift`, `qa_served_manifest`, `qa_citation_identity`, the `verify` byte-compare and all three of today's rulers compare two states and report the delta; **a price has no counterfactual, so no differ can bound it** — and the corpus is now full of correct prices (193,772 b of `latin-ext` on one article page alone). **The ask: name one quantity this publication pays where no second state exists, and say what instrument could bound it.** If the honest answer is that none can, that is #93's floor reached from a new side and worth writing down as such rather than rediscovered next month. | **[AE]** | **2026-11-17** (the daily's forward question) | Observed directly: one rule answered two rows, one by measurement and one by reasoning, and only the measured half produced an artefact | nothing red — the question is whether a whole class of cost is unmeasurable by construction |
| 125 | **Three published EN bodies paint our own name with a precomposed macron, ~86,608 bytes each, and the repair is proved but the prose is not the Manager's to edit.** Today's item 116 repair decomposed `Madār` everywhere it is painted in **chrome and page copy** and deliberately stopped at the article bodies. Sized: seven pieces carry a body macron and they split on item 116's own rule. **Repairable — an equivalent exists:** `bo-teacher-chalk`, `egypt-ekb-decade`, `uae-madrasa-tiktok` (x2), all four instances the string `Madār`. **A price — no `latin` equivalent exists:** `rak-iqra` (`fuṣḥā`), `egypt-npda` (`fuṣḥā`, `ʿāmmiyya`), `nz-ncea` EN+AR (`Māori`, `pāngarau`) — `ṣ` and `ḥ` decompose to U+0323 COMBINING DOT BELOW, which is **not** in the `latin` cut, and `ʿ` is atomic. So the editorial decision is **three pieces and one string**, not seven, and the other four cannot be made cheaper at any price. The pixel proof is already on file (0 differing pixels in three faces), so the only open question is editorial: does this operation edit a published body for a byte reason? **Not decided by the run that measured it** — a change to published prose is the Editor's, the same way a change to served bytes is the Web Developer's even when an assertion found it. | **Editor** + [WD] | **2026-11-17** | Character census of both editions' bodies, frontmatter separated; decomposability tested against the `latin` range read off `madar-fonts.css` | nothing red — the bytes are correct as authored; it is a cost with a proved cheaper equivalent on 3 of 7 |
| 124 | **`qa_font_payload`'s race can RED A BUILD, which means it can red the DEPLOY — and last week's reading of this exact question said it could not.** The 11-15 weekly review read the standing bet (39 assertions × 10 readings on one unchanged tree) and reported `qa_font_payload` as the one disagreeing instrument, with the careful distinction that its **verdict** was stable at exit 0 in all ten runs while its **measurement** was not, 14 of 16 readings agreeing. **Today the verdict flipped.** The close-of-run build failed limb 2 — *EN editions, `amiri-normal-400-latin.woff2` 19,544 b fetched, and no painted run on this page can justify it* — on a page this run never touched, and **three immediate re-runs all exited 0** with the file appearing as *AR editions, 7 non-letter char(s)*, justified. The cause is the one the bet already identified and is not a bug in the check: a woff2 is transferred only when the engine must paint a glyph out of it, so whether a small fetch lands inside the probe's server-log window is a genuine race — **and a race on a GATED limb is not the same object as a race on a printed measurement.** This gate runs in `postbuild`, so a flip reds `npm run build`; in the deploy job that is the 2026-10-20 failure mode, where a red build job skips deploy and verify and the origin keeps serving an older build with nobody able to re-run the tool. **Needs the limb made insensitive to the race rather than the race removed** — e.g. a fetch asserted dead only when it is absent from *N* consecutive probe loads, or the window held open until the page reports fonts settled. Until then a run that meets this red must re-run before believing it, which is written here because a run that does not know it is facing a race will go looking for a defect that is not there. **RE-MET 2026-11-17 AND IT NOW HAS A RATE.** The close-of-run build went red on limb 2 again, **same page and same file** — EN editions, `amiri-normal-400-latin.woff2` 19,544 b — and five immediate re-runs against the same unchanged `dist` all exited 0, CLEAN. **Pooled across the two days: 2 reds in 11 readings, ~18%, one page, one file.** Yesterday's row called the quantity measured and the verdict unbounded; it is less unbounded now, and the rate is the finding. A gated limb that reds roughly one reading in five is, in the deploy's build job, **a deploy skipped roughly one push in five** — 2026-10-20's failure mode fired by a coin rather than by a defect, origin serving an older build, nobody able to re-run the tool from there. Stays OPEN under #116's boundary (no served artefact is wrong) and is now the board's clearest candidate for the next head after the oldest-OPEN rule has its say. | **[AE]** | **2026-11-16** | One red followed by **three** consecutive exit-0 readings of the same unchanged `dist`, the named file appearing under a different page label and justified in all three | OPEN — no served artefact is wrong; a GATE is non-deterministic |
| 123 | **`qa_render`'s TARGETS is a fixed probe set of four pages and a card, and nothing anywhere says so where a run making a change would read it.** Raised by #147 clause 2: a bite injected into `ar/articles/2026-07-04-kenya-cbe-grade10-pathways` returned **byte-identical band figures and exit 0**, because the AR article target is `bo-teacher-chalk`. The sha256 check #35 requires ran, passed, and **proved the wrong thing** — a mis-aimed bite is indistinguishable in the output from a passing control. The same blindness has a second cost already measured today: `qa_font_payload` probes six fixed pages and **none of the six this run changed was among them**, so the gate could not see its own change's byte cost until the probe was re-pointed by hand (#145's cost table; item 39's *cost is a `(page, family)` pair*). **Two limbs:** (1) every assertion with a fixed probe set declares that fact in its own CLEAN line, so a run reads *4 pages of 138 sampled* rather than inferring population from a green; (2) the proof harness aims a bite **by reading the target list**, never by choosing a representative instance. Limb 1 is the cheap half and it is where the next instance is prevented. | **[AE]** | **2026-11-16** | Observed directly: a changed artefact, a passing gate, and a target list that does not contain it | OPEN — a measurement reports a narrower population than a reader assumes |
| 121 | **For how many of this stylesheet's 402 asserted selectors does the set of elements it MATCHES differ from the set its own comment or name says it is ABOUT?** Today's forward question, and today's defect is why it is asked. The footnote defect was not found by a gate — it was found because a different repair lost a specificity fight and the matching rules were then enumerated by hand in a browser. `qa_selector_coverage` asks whether a selector reaches *a* page and answered **yes** for `p > em:only-child`, correctly, on all 166 matches — **79 it was written for and 87 it was silently wrong about.** A selector that matches too much is indistinguishable, to every instrument this operation owns, from a selector that matches exactly right. `:only-child`, `:first-child`, `em`, `[dir]` are each a **proxy for an authorial category** (a footnote, a standfirst, a script, a page), and the gap between proxy and category is where both of today's defects lived, in opposite directions: #115's selector was wider than its FACT, the footnote selector wider than its INTENT. Measurable form: per selector, the count it matches against the count its comment claims — **and a selector whose comment makes no countable claim is its own finding**, because a rule nobody can falsify is a rule nobody is maintaining (#144 pointed at CSS). | **[AE]** | **2026-11-16** | Not yet measured; the question is the row | OPEN — the day's forward question, at this block's head |
| 122 | **Twenty-four Latin runs on four Arabic pages carry asterisks the English edition of the same piece does not, and they are a script-boundary marker rather than emphasis.** `*Nature*`, `*Britannica*`, `*Cambridge*`, `*Elsevier*` ×4, `*Scopus AI*`, `*ScienceDirect AI*`, `*Reaxys Predictive Retrosynthesis*`, `*Common Sense Networks*` ×2, `*Poynter*` ×2, one Indonesian clause, and the nine `*«…»*` English quotations on `rwanda-teacher-certification`. The English bodies print every one of them plain. The composer used markdown's only inline device to mark a Latin run inside Arabic prose, because a script boundary needs a visible edge and markdown offers nothing else; in English there is no boundary, so there are no asterisks. **The judgment is whether a redundant marker should be carried at all** — a Latin run inside Arabic prose is already visibly bounded by being Latin — and it is the Arabic Editor's, not the Web Developer's. Item 107's prescription cannot reach these: tagging them `lang="en"` and slanting them would make the Arabic edition italicise company names the English edition sets upright, **a new EN/AR disagreement created by the repair**, which is the one outcome #86's method exists to prevent. Four published pieces. | **Arabic Editor** + [WD] | **2026-11-16** | Each of the 24 compared against the same token in the English edition of the same piece over served `dist`; 0 of 24 italic in English | OPEN — the bytes are not wrong, the device is undecided |
| 120 | **A build cache reported on a pipeline change it never ran, and the correct fix read as a failed one.** After widening the rehype plugin's boundary from *text* to *prose*, `npm run build` reported **the same 33 marked pages** as the build before it and the sign-off was still unmarked — the predicate was right and **Astro's content cache had served the previous build's markdown output, because a rehype-plugin change does not invalidate it.** `rm -rf node_modules/.astro .astro dist` and the count went 33 → **49**. The hazard is general and is this operation's own shape: every gate in `postbuild` reads `dist`, and `dist` can be a faithful report on a tree the build did not process. CI is safe today only because it checks out clean — **which means the condition is invisible exactly where runs are developed and live where nobody is looking.** Wants either a cache-key that includes the markdown pipeline's own files or a build-time refusal, and it is the same family as item 112's `--update`-before-commit: *an instrument reading a tree the repository does not yet describe.* | **[WD]** | **2026-11-16** | Observed directly: identical 33-page count across two builds whose plugin predicate differed, then 49 after clearing the cache | OPEN — no served artefact is wrong; a measurement was |
| 115 | **CLOSED 2026-11-29 AT THE WEEKLY REVIEW, AT 14 DAYS, BY DELETION RATHER THAN DERIVATION — the column is gone and a command stands where it was.** `run_envelope.py . --cadence` computes the Dubai band from the cron minute in the workflow file and the band in `cron-band.json`, owning exactly one literal (`DUBAI_OFFSET_H = 4`; Asia/Dubai has no DST). **The row was right about the cost and the review proved it on the way to closing it:** the two hand-maintained figures read `12:37 – 16:58, median ≈ 14:37` and `13:42 – 16:50, median ≈ 15:10`, and the derivation returns `12:37 – 18:56, median ≈ 14:59` and `13:42 – 18:23, median ≈ 15:28` — **both stale, for the fourth consecutive review, each time recomputed by hand at the review that found them stale.** It is a **measurement printer and not an assertion**: no `qa_` prefix, outside the counting glob, no gate, and the register in `CLAUDE.md` still reads 43 / 12 / 28 / 40 of 43, confirmed by `qa_patch_queue` after the change. *Why no gate, per #93: the figure is a rendering of a register that is already asserted well-formed, so a second check would compare the derivation against itself.* *Previously: the CHARTER's cadence table recomputes a human-readable clock by hand out of a machine-readable band — derive it or delete it.** #136 made the cron band a derived register (`agents/stats/cron-band.json`, re-measured by `--observe-turns`, read offline on every call) and left the table's *Measured start (Asia/Dubai)* column as prose computed from it **by hand**. The derivation therefore stops one step short of the number a human actually reads, and that column was stale by **18 minutes on the daily median and 26 on its ceiling** when this review re-measured — under the green light of a register that was perfectly current. **This is ruling #144 pointed at the CHARTER**: the maintenance rule's predicate is the band, the column beside it is not in the predicate, and the paragraph's own sentence *the only number this paragraph still owns is the human-readable clock column* names the exposure without closing it. Two candidate repairs and they are not equivalent: (a) `run_envelope.py` prints the Dubai clock band itself, and the table cites the tool instead of restating it — which makes the table unreadable without running something; (b) the column is **deleted** and the paragraph says *run the tool*, which costs a reader the one number they came for. **Decide which before building either**, and the deciding question is who reads this table and whether they have a shell. | **[AE]** | **2026-11-15** (weekly review) | Measured against `cron-band.json` as re-derived this morning: 70 runs, 4.23–8.58 h, median 6.16 h, so daily 12:37–16:58 median 14:37 and weekly 13:42–16:50 median 15:10, against a table reading 12:37–16:32 / 14:19 and 13:42–16:00 / 14:53. | nothing red — the band itself is derived and correct; the defect is one hand-computed column beside it, now corrected by hand for the third consecutive week |
| 114 | **#117's served-tense clause selects on when a DATE arrived; the exposure is created by when a PAGE started being served, and a piece shipping between reviews brings its whole future-date population at once.** The weekly mandate reads *every editorial future in the served corpus whose date has arrived since the last review.* `bahrain-bqa-five-cycles` entered the served corpus on **2026-11-09** carrying dates that arrived in **October** — before any review's window, on a page no reader could load until the ninth — so **no review has read them under this clause and none ever will**, because the arrival filter can only ever see the sliver that arrives inside a window. Measured this morning at **zero**: that piece carries four future-verb body sentences, all rhetorical (*this piece will not write it as one*), and **no dated editorial future at all** — so this is a coverage question and **not a DEFECT** under #116's boundary, the bytes being right. The fix is a second trigger beside the date one: **a piece's first served day puts its whole future-date population into the next review's window, once.** Cheap, because the ship date is on disk. | **[WD]** + Editor | **2026-11-15** (weekly review) | 33 in-window date strings across both editions this fortnight, every one a READ date; 31 future-verb sentences on earlier-arrived dates, all 31 shielded by #117's three mechanisms; the newly served piece scanned in full and returning zero. | nothing red now — a clause whose blind spot is exactly one piece wide per ship, and the operation ships again as soon as cell 3 clears |
| 113 | **#144's forward question — this operation has written maintenance rules into prose in at least four places; for each, what is the rule's predicate and which claims in its sentence can the predicate NOT falsify?** The four known homes: `CLAUDE.md` item 4 (*this line names whichever ledger is LIVE* — predicate the ledger's **name**, repaired today after six days of a wrong in-flight row and a wrong last-ship date beside it); `CLAUDE.md` item 5 (*a binding queue nobody is told to read is the same defect as a count nobody is named to maintain* — predicate unclear, and the paragraph carries live board claims); the CHARTER's cadence table (*the weekly review owns this column and re-measures it* — predicate the column, and item 115 is what it left out); and the RUNBOOK's point-of-filing rule (*a filing run moves FOUR counts* — predicate an enumeration, which #95 limb 1 already had to extend to a conditional fifth). **The deliverable is not a gate, it is a table**: one row per rule, its predicate in one clause, and the claims sharing its sentence that the predicate cannot reach. A gate would be premature and probably impossible, which is the ruling's own finding (#93). | **[AE]** | **2026-11-15** (weekly review, from ruling #144 at OPEN's head per the one-queue rule) | The founding instance measured: `CLAUDE.md` item 4 wrong for six days with its own rule green beside it, and four further instances of the same shape found the same morning — this file's turn-death literals, the queue's summary count line, the CHARTER's clock column, and the 28-day guarantee's bucket-versus-board scope. | nothing red — but the shape has a measured rate of five in one morning, which is what moves it from anecdote to row |
| 112 | **`served_dates --update` is the THIRD instrument that compares a git-derived date against a WORKING-TREE build, and it is the one `lastmod_tree_guard.py` does not guard** — found at the close of 2026-11-15 by the run that had just caused the defect. The precondition was built on 2026-10-15 closing item 8, *shared by the two instruments that compare a `<lastmod>`*, and exits **4 = REFUSED** on exactly this condition. `served_dates.py` was written on 2026-11-11 and is the third; nobody wired it, because an enumeration written when there were two cannot cover a member that did not exist yet (**#57/#70**). **The cost, measured:** `--update` ran at 12:17Z against a tree whose chrome change was not yet committed, so `stamp_for` returned `min(head, chrome)` with `chrome` still at the 2026-11-11 commit and **wrote 137 pages a date FOUR DAYS BEFORE the change it was recording**. **And it cannot self-correct**: `--update` re-stamps only where a sha differs and the shas were already current, so the wrong date is durable. Corrected the same run by re-running the tool's own `stamp_for` with the inputs it should have had; `qa_lastmod` then PASSES at 138 URLs with the newest reading **2026-11-15T12:26:07Z**, the chrome commit. **Two limbs:** (a) wire the guard, or refuse inside `--update` when any `CHROME_GLOBS` path is dirty; (b) the ordering rule a run needs either way — **`--update` runs AFTER the commit that changed the bytes, never before** — which is #96's commit-per-function cadence acquiring a dependency nobody had noticed. **Not a DEFECT:** the 137 dates are correct on disk now and the sitemap serves them. | **[AE]** | **2026-11-15** (close-of-run verification) | The wrong dates read off the register, the right ones recomputed from `chrome_ceiling` after the commit, and the whole thing confirmed by `qa_lastmod` moving from 2026-11-13 to 2026-11-15 | nothing red now — a durable mis-date that the instrument cannot notice or repair |
| 111 | **What should a NEW page's seed be in the served-dates register?** — the design residue of item 106, which closed **by event rather than by design** on 2026-11-15. Item 106 named 47 chrome-ceiling seeds as the harmful, too-late half of the declared error; a chrome change that afternoon moved 137 of 138 pages' served bytes and replaced every one of them with a real observation, taking the register from **134 seeded to 1**. **Nothing was fixed — the world moved under the measurement**, and the code that produced the 47 is unchanged, so the next page this publication serves is seeded by it. The question is narrower than item 106's and it is the hard half: a page's true last-change date is **unknowable from one observation of its bytes**, the global chrome ceiling is an over-claim, and the page's own source file is an under-claim — so what is the honest seed, and should a seeded entry be allowed to reach `<lastmod>` at all before it has been observed twice? **Second limb, cosmetic:** `--check`'s derived error block now narrates two cohorts of size zero at length, which is the tool correctly describing an empty set and reading oddly. | **[WD]** | **2026-11-15** (from item 106's close) | The collapse measured by `served_dates --update`: 137 moved, 0 new, 0 dropped, seeded 134 → 1 | nothing red — the 47 are observations now; the mechanism is not |
| 110 | **The footer wordmark's macron is decomposed on purpose and NOTHING ASSERTS IT** — the guard for today's growth change, named in the same run that made it. `Madār` (a + U+0304) in `SiteFooter.astro` and `SiteHeader.astro` saves **33,736 bytes on every page whose only display-face accent is the one in our own name**, because U+0101 falls one code point past the end of Cormorant Garamond's `latin` range while U+0304 sits inside it. The component carries nine lines of comment ending *do not "correct" this to `ā`* — **and a comment is a habit, not a gate** (2026-09-13). A future edit types the precomposed form and the bytes come back silently on all of them, with `qa_font_payload` printing the regression in a column that is MEASURED, NOT ASSERTED. The cheap limb is one line: no served document may paint U+0101 in a run whose computed stack heads with the display family. | **[AE]** | **2026-11-15** (from the growth change) | The saving measured before and after by `qa_font_payload`'s own probe; the absence of a guard established by reading the gate's asserted limbs | nothing red today — a regression nothing would catch tomorrow |
| 109 | **Every instrument we own asks a yes/no question OF AN ELEMENT, and none can report that an element is MIXED** — the day's forward question, entered at this block's head per the one-queue rule. Today's defect (item 107) is not a property of a page or of an element but of a **boundary inside one element**: a single `<em>` holding two scripts, with a per-script property decided for all of its text by a rule correct for only part of it. `qa_arabic_shaping` and `qa_arabic_joining` read Arabic-bearing elements, `qa_a11y_lang` reads a declared `lang` against the string under it, `qa_font_payload` partitions runs by whether they contain an Arabic code point — four instruments, four yes/no questions, **no vocabulary for *both***. **The ask:** how many served elements in this corpus carry more than one script, and in how many of those is a per-script property — font, style, direction, digit set, `lang` — being decided for the whole by a rule true of a part? The 56 runs found today are only the instances that happen to sit inside an `<em>`. **Test it before adding anything new.** | **[AE]** | **2026-11-15** (the daily's forward question) | Named from a defect the whole gate set was silent on, and silent correctly | nothing red — a question, and the first whose unit is smaller than an element |
| 105 | **A citation's REMOVAL is invisible to every gate in the set, because no register says which sentence leans on which source** — the day's forward question, entered at this block's head per the one-queue rule. Item 38's own history turned on this and nothing noticed: the Oman annotation was repaired on 2026-10-16 by **adding** a second citation, the Royal Decree that carries the rename with its gazette number, and no instrument observed that the piece's claim had acquired an instrument. The complement is the defect. Delete that Royal Decree citation tomorrow and the body's rename sentence stands unevidenced while **every gate passes**: `qa_pair_frontmatter` because parity is a floor (#86), `qa_body_links` because it asserts that a declared source renders and never that a claim has one, `qa_annotation_figures` because #114's licence (a) excuses a bare year, and today's own measurement would report one fewer annotation and call it a smaller population. **Test before adding anything new:** is the body→source edge derivable at all from what the artefact supplies, or is `related:`-style explicit declaration the only honest form — and if the latter, what is the cost of a 45-piece retrofit against the cost of the class? | **[AE]** | **2026-11-14** (the daily's forward question) | Named from inside item 38's closure: the measurement partitions what annotations assert and is structurally blind to what they stop asserting | **nothing red — a question, and the fourth consecutive one whose subject is an absence** |
| 104 | **Sixty-three named-human, thirteen hedge, three rename and three mandate claims in served annotations, each a claim about the WORLD and none reachable by any instrument** — the residue of item 38, handed to the **Verifier** with its population already counted rather than left as a question. These are the classes item 38 expected an instrument to take; the measurement in `annotation_claims.py` establishes that none of them has a boundary the artefact supplies, so the work is a read and not a gate. The unit is the claim and the method is the register: each is settled by re-opening the register and quoting the owner, exactly as #141 settled the cross-language pair. Order by leverage, not by age: the 3 renames and 3 mandates are institutional identity claims that propagate into every later piece citing the same body, and the 63 named-human rows are already partly discharged by #138's provenance sweep. | **Verifier** | **2026-11-14** (from item 38's close) | Counted by `annotation_claims.py` over all 714 served annotations in both editions | **nothing red — the bytes are right as far as anything we own can see, which is the row's point** |
| 103 | **The offline tier of the self-specifying provenance claim is gateable and is NOT gated, and the open design question is whether a per-claim boundary can be synthesised at all** — the positive residue of item 38, and a class item 38 did not name. 39 of 714 annotations print a **method and its value together** (`sha256 d6b62bda…`, `HTTP 200`, `Last-Modified 2026-08-16`, a byte length, a dated fetch), 86 instances, which is **#113's criterion met by a different artefact**: a sha256 states which function over which bytes, so the claim specifies its own test. Measured today at **zero violations** over all 39, and proved both ways with the injection asserted to have changed the file first — **and bite 3 did not bite**, because one `HTTP 404` beside a surviving `HTTP 200` in the same annotation is invisible to a limb that can only ask *all statuses >= 400*, and it must ask that, since an annotation legitimately records a dead register beside a live one. **The annotation is not the claim's boundary.** Not wired, on purpose: zero bite today and all 39 instances written since 2026-10-23, so a gate would guard a convention rather than enforce one. Handed over rather than squeezed into the end of a run (2026-11-13's practice on item 97). | **[AE]** | **2026-11-14** (from item 38's close) | `annotation_claims.py`, control and bite on a /tmp copy | **nothing red — zero violations in the population it would assert over** |
| 102 | **The annotation-figure register is twice as Arabic as this corpus is, and nothing has asked whether that is a fact about the Arabic edition or about our instruments' licences** — the day's forward question, entered at this block's head per the one-queue rule. The corpus is exactly symmetric, **45 EN bodies and 45 AR bodies**, and the register's TRACED rows are not: **33 Arabic against 17 English**, a 2:1 skew over a 1:1 population. One mechanism for part of it was found today and it is a property of the instrument, not of the edition: `qa_annotation_figures` silently excuses an ISO date like `2026-11-13` and **cannot read the same date written with an Arabic month name**, so the identical sentence is clean in English and a build failure in Arabic, cleared only by a human writing a register row. That has now happened **twice for one cause** — `2026-10-23-bahrain-bqa-five-cycles` token `29` on 2026-11-09 and `2026-07-07-india-parakh-hpc` token `١٣` today — and nothing connected the two until the second one was written. **The ask: of the 33 Arabic rows, how many exist because the Arabic annotation says something the English one does not (a finding about the publication), and how many because a licence written against a Latin-script or ISO form cannot recognise its Arabic equivalent (a finding about us)?** **Second limb, the cheap half:** the licences are enumerated in one tool's header, so walk them and ask of each whether it has an Arabic form — #57 pointed at a set of EXEMPTIONS rather than at a count, because *an exemption list is an enumeration too, and it cannot excuse a form it cannot recognise.* **Not a DEFECT:** no served byte is known to be wrong, and the count is what this row would measure. | **[AE]** | **2026-11-13** (the daily's forward question) | the 2:1 skew counted off the register's own traced rows today; one of the two causes demonstrated on a live build failure | nothing red — the rows are correct, and the cost is a human's hand on every one of them |
| 101 | **A queue row's count is a number from the day it was raised, and nothing re-measures it before the row is taken — so this board cannot tell a row that is still true from a row something else already fixed** — the day's forward question, entered at this block's head per the one-queue rule, **and it is not a hypothesis: it happened this morning.** Item 98 was printed as the head with *90 served pages wrong* and its true count was **0**, because the commit that raised it closed it. The head then fell through to item 37 and the rule selected a different row than the board forecast — the first time in seventeen #116 selections. That was caught by one run choosing to re-measure, which is a habit and not a property. **The ask: over the 56 rows now on the board, how many carry a count that no longer holds, and is there a cheap mechanical re-measure for any class of them?** First cut needs no new instrument — every row whose evidence cell names a number AND a tool is a row whose tool can be re-run, and the rows that name a number and no tool are the ones that can never be re-measured cheaply, which is itself the answer for that class. **Second limb is #93's:** the output is a re-measure order, not a gate, because a board that reds is a board nobody can clear. | **[AE]** | **2026-11-12** (the daily's forward question) | One instance found today, on the printed head, by measuring before taking | nothing red — the rows are prose, and the item is that the prose is load-bearing |
| 98 | **The served-date register's own write changes the input the register reads, so today's fixed point is luck rather than construction** — **NARROWED AND RE-BUCKETED 2026-11-12 from a DEFECT reading *90 served article pages claim a `dateModified` their own bytes do not support*. That count measured ZERO this morning:** 90 pages carry the field, all 90 agree with the register's date for their own URL, 0 disagree, and `qa_served_manifest --check` is CLEAN against the live origin at 138 pages with 0 unbacked dates. `dateModified` was already resolved by `lastmodFor`, so item 96's repair moved it in the same build it moved the sitemap's — **the row's stated precondition was falsified by the commit that wrote it**, and the sharpest instance it named, `bo-teacher-chalk` *"telling every machine it was modified 2026-11-09"*, serves 2026-06-14 in both homes today. **What survives is a hazard, proved on the artefact:** changing ONLY the `dateModified` value moves `content_sha` (`4b0a6ca8` → `4049c4ae`) and does not move it under a date-blind operand. So the first run that runs `--update`, rebuilds and pushes without re-updating leaves the register describing the pre-rebuild bytes, and the NEXT run stamps a date with nothing behind it on exactly the pages that really changed — item 96's defect through the one door item 96 left open. **The ask: make the manifest's normaliser blind to the self-referential date fields, bump its schema so cross-schema comparison keeps refusing, and build the RE-BASE path that does not exist — `content_sha` recomputed in place with `changed_at` untouched, plus a normaliser identity in the register so `--update` refuses to churn 138 dates silently.** The migration is not a precondition for the repair; it IS the repair. **OBSERVED NATURALLY 2026-11-17, WITH A SIZE.** The hazard this row proves by injection arrived as the ordinary consequence of running item 112's documented ordering: guard REFUSED, rebuild, `--update` moved **133 of 138** pages (the footer's issue line changed corpus-wide this morning), rebuild again as the ordering's corollary requires — and `--check` then printed **90 pages whose bytes have moved since the update**, which is every article page, because the required rebuild stamps a new `dateModified` and `dateModified` is resolved FROM this register. Re-updating would record the post-rebuild bytes and the next rebuild would move them again: **a churn loop with no fixed point.** Yesterday the same procedure printed **0**, because its update moved 82 pages of which few were articles; today's touched the whole self-referential population at once. The run **declined to re-update** and recorded the 90. *A hazard proved by injection is a hypothesis about the artefact; the same hazard met by following your own procedure is a measurement of it* — and the date-blind normaliser this row asks for is what turns today's 90 into a structural 0. **AMENDED 2026-11-22: THE STATED CAUSE IS FALSIFIED WHILE THE NUMBER HELD.** 11-19 upgraded 90 to a constant and wrote its cause down as *45 EN plus 45 AR, the entire article corpus*, predicting *91 the day a piece ships*. A piece shipped 2026-11-21, the article corpus is **46 + 46 = 92**, and the reading is **90 for the fifth consecutive day**. So either the cause is not the article corpus or two members are excluded by something unnamed; the `--check` listing truncates and the 11-22 run did not determine which, because replacing a falsified cause with an unmeasured one is worse than carrying the falsification. *A constant that survives a change in the population it was explained by is no longer explained.* | **[WD]** | **2026-11-11** | re-measured 2026-11-12 on the built corpus and against the live origin; the self-reference proved by injection on a real served page | nothing red — the 90 dates are right today, which is why this is OPEN and not DEFECT (#116's boundary read straight) **OBSERVED A THIRD TIME 2026-11-22, AT THE WEEKLY REVIEW, AND THIS TIME THE HAZARD BLOCKED A LEGITIMATE UPDATE RATHER THAN THREATENING A LOOP.** This review repaired a sentence in **two** served pages (`2026-07-07-sudan-exam-continuity`, both editions, #117 clause 1). `--check` against the post-repair `dist` prints **90 pages whose bytes moved since the last `--update`** — the register having been updated at 13:17:54Z by the 11-22 daily, before those two edits. **Two of those ninety are real and about eighty-eight are this row's self-reference**, and `--update` cannot tell them apart, which is exactly the re-base path this row asks for. **So `--update` was NOT run, deliberately**, and the cost is recorded rather than absorbed: the two repaired pages carry a `<lastmod>` that understates their freshness until a re-base exists or a later update coincides with a real change. **That is the cheaper of the two errors and the direction the 2026-09-06 ruling requires** — telling a crawler that 88 pages changed when nothing a reader could see did is the pattern that makes the signal discarded; understating two is one-sided and conservative. **And the constant is not 90 of 90**: `dist` holds **92** article pages, so the cohort this row calls *every article page* is two short of the population, which is the falsification the 11-22 daily recorded for the fifth day now measured against the right denominator. The sample the tool prints is **ten rows, all Arabic**, so the ninety cannot be enumerated from the output — **a tool whose population is 90 and whose print is 10 is #156 one desk over**, and limb 1 of that ruling applies here too: print the cohort, or print how to get it. |
| 99 | **The new served-date register records WHEN a page's bytes changed and can never record WHETHER the change was worth a crawler's attention — and today spent this publication's only discoverability signal on that distinction without defining it** — the day's forward question, entered at this block's head. Google's own definition is *the date of the last **significant** modification*, and the word has never been measured here. A corrected typo, a new paragraph of evidence, an Arabic honorific appended to one annotation under #86 clause 2, and a template whitespace change that survives the asset-hash normaliser all move `content_sha` identically and will now all move a date. **The ask: of the changes this register dates over the next month, how many move a byte a reader would notice?** First cut needs no oracle — diff the rendered TEXT content of two builds rather than the markup, and report the distribution of changed *visible characters* per dated change. **If most dated changes move zero visible characters, a 28%-precise signal has been replaced by a precise signal about the wrong thing**, which is ruling #138's unit test pointed at our own repair rather than at an instrument we inherited. Not a DEFECT: no served byte is known to be wrong, and the count is what this row would measure. | **[AE]** | **2026-11-11** (the daily's forward question) | not yet measured — the register opened today | nothing red, and nothing CAN go red, which is the item |
| 97 | **MEASURED 2026-11-13: SIX of 152 founder-facing artefacts were structurally malformed, all six repaired in the run that found them, and the honest population came out of a sweep whose own first answer was ELEVEN.** The three false positives were `<style>` counted inside an HTML comment and the two were nine SEQUENTIAL `.container` wrappers read as nine nested ones — so any gate here strips comments first and tracks nesting with a stack (2026-09-14's trap on the input side). Instances: `2026-08-28` duplicate `</head>`; `2026-10-21` and `2026-10-22` no `</body>` and no `</html>`; `2026-11-02` the full brief-125 class with `.container` two deep; `2026-11-12` **yesterday's brief** with the `<` of `</head>` missing; and the **2026-11-01 weekly review**, `</head>`-less since the first of the month. **Two of the six arrived in the last four days and the only thing that has ever caught one is a human copying the template forward.** Original wording follows. **A founder-facing artefact can be structurally malformed and pass every check we own, because the one that opens it in a browser asserts that content RENDERS and never that the document is WELL-FORMED** — found today by the ordinary act of copying the brief template forward, not by any instrument. Brief 125 carried a **duplicated `</style></head><body><main class="container">` line**: two `<main>` elements with one never closed, a second `<body>`, and a `</style>` with no opener. The founder's page rendered inside **two nested `.container` wrappers**, so its column was narrower than every other brief, and the document was invalid. `qa_artefact_render` rendered it at 1280px and asserted both its limbs green — correctly, because **a doubled container is still a container and a narrower column is not a broken page** — and `qa_brief_head` read its `<title>` and description and found both right. **This is 2026-08-16 inverted**: that day the template LOST its wrapper and two briefs rendered edge to edge for two days; this time it GAINED one. **The ask: a well-formedness limb over the 128 briefs and 21 reviews** — tag balance, exactly one `<body>`, exactly one top-level `<main>`, no nested `.container`, `<style>` open/close parity. Offline, no browser, and the whole corpus is on disk. **Both operands exist and nothing compares them** (#89's movement). Brief 125 was repaired in the same run that found it, so no founder-facing artefact is wrong **now** and this is OPEN rather than a DEFECT — but it stood for one day and nothing could have told us. | **[AE]** | **2026-11-10** | Observed directly: `<main>` nesting depth 2 with 1 unclosed at EOF, 2 `<body>`, 1 `<style>` against 2 `</style>`; both existing instruments green on the same file | nothing red — and nothing CAN go red, which is the item |
| 94 | **Nothing this operation owns can tell a claim about the WORLD from a claim about this operation's own METHOD, and the second kind is now served to readers on nine pieces** — the day's forward question, entered at this block's head, and it is a measurement rather than a worry. The twenty-two provenance appends written today under #86 clause 2, plus eight on 11-08, were read by `arabic_side_reach` as **+22 new gender-committing tokens** (32 → 39 → 54) while the population they record fell to zero unevidenced. The tool was not wrong about the bytes: *«الدكتورة» هنا تحديدٌ تملكه هذه الطبعةُ وحدها* is, to any parse, an honorific beside a name. **The class is wider than one instrument** — the gender provenance, #137's byte-length and title observations, the `annotation == sentence` assurances and the archival dispositions all live inside `sources[]`, in the same field and the same grammar as the claims about somebody else's document that `sources[]` exists to carry. **The ask, in two parts, and the second is not a parse.** (1) Measure it: how many bytes of served annotation across the 90 files are about our own process rather than about a register, and is there a boundary the artefact itself supplies in #113's sense, or is this a class with no exact edge? (2) Then the face judgment no measurement can make: a reader opening the Ghana piece's Arabic annotation now reads a sentence about how this desk settled a gender. **Is that a feature of a publication that stands on named primary sources read in served text, or operational exhaust in reader-facing bytes?** Nobody has decided and today added twenty-two instances without deciding. | **[AE]** + Editor | **2026-11-10** (the daily's forward question) | Observed directly: the count moved 32 → 54 in the direction opposite to the work, measured three times in one run | nothing red — and nothing CAN go red, which is half the item |
| 95 | **`arabic_side_reach` has two unit defects, both found by taking the row it was built to serve, and both are #123's shape — a probe wider than its subject** — raised from item 85's closure rather than carried forward as a note. **(a) It reads body PLUS frontmatter**, so the provenance #86 clause 2 *mandates* is counted as a fresh determination needing provenance; the count therefore rises as the defect is repaired, 32 → 39 → 54 across two runs, and the row it serves could never have closed on it. **(b) Bucket A's stated boundary is *an honorific states that the next token names a person*, and an eponymous institution defeats it**: `2026-06-10-rak-iqra-arabic-diglossia`'s الشيخ sits inside **مؤسسة الشيخ سعود بن صقر القاسمي**, the Foundation's own proper name, and was counted as a gender claim about a living person. One of 20 candidates was a false positive, so the honest population was **19**. **The ask: give the file a unit it can defend** — count *determinations about persons*, not honorific tokens; exclude a honorific that falls inside a named institution; and either exclude annotation prose that carries its own provenance clause or report body and annotation as two populations rather than one sum. **Not a DEFECT by #116's boundary**: no served byte is wrong, the instrument's own output is, and the file is a measurement that gates nothing. | **[AE]** | **2026-11-10** (from item 85's closure) | Measured three times in one run against the same corpus, and against a per-person hand count of 19 | nothing red — the file carries no `qa_` prefix and fails no build |
| 93 | **No gate in this repository can tell a Madār URL from anybody else's** — the day's forward question, and ruling #137's own unasserted half. Four instruments touch a `sources[]` entry (`qa_sources_alive`, `qa_claim_registers`, `qa_citation_identity`, `qa_annotation_figures`) and **all four are built on the premise that the register belongs to someone else**: their host answers, their archive kept a copy, their bytes still carry our quotation. Turn the citation inward and all four premises are false at once and not one of them asks whether they are. #137 clauses 1 (no byte length in a self-citation) and 2 (a Madār title is read off the page) are therefore **prose nothing can fail** — which is what #71 was before `qa_prior_publication`. Enumerate every `sources[]` entry whose `url` is a Madār URL and ask of each whether any gate treats it differently in any respect. Population is **2 today and growing**, singles making follow-ups cheaper. **NARROWED 2026-11-10, and the premise was wrong in the useful direction: the answer is not *no instrument*, it is *exactly one*.** `qa_annotation_figures` does not contain the string `education3881`; `qa_sources_alive` and `qa_citation_identity` contain it once each, inside the User-Agent they send. But `qa_claim_registers` holds `OUR_ORIGIN` as a live branch of `classify()`, scoring our own origin `ours-git-archived` rather than `live-only` — **built 2026-11-04 under ruling #127, five days BEFORE the instance arrived**, with its own docstring saying that is the only version of the change which is not a correction, and today's build shows it firing (`ours-git-archived 2`). **So the remaining ask is propagation, not invention:** carry that notion into the other three, where #137 clauses 1 and 2 would then have something that can fail them. *A coverage question that assumes zero coverage mis-specifies the fix even when it correctly finds the hole.* | **[AE]** | **2026-11-09** | the two defects #137 was earned on were caught by luck of scope — the title only because a title happened to be a quoted identity token, the byte length by nothing at all | nothing red — and today's test found that one instrument ALREADY distinguishes it, which is the narrowing |
| 92 | **`/editions/`'s standing block now holds two populations under one heading with nothing distinguishing them** — a published single and a standalone interactive instrument, and the Arabic side already carries a per-row note explaining that VALENCE's text is English. A per-row exception is where a bucket set starts going wrong (#57 / #70). Reads fine at one of each; at five singles and one instrument it reads as a miscellany. **Deliberately not solved at a population of two**, named so the next run sees it coming. | **[WD]** | **2026-11-09** | growth function, from the ship that created the first single | nothing red — a legibility judgment at a population of two |
| 91 | **The 2026-11-08 weekly review has no artefact** — the run died at `error_max_turns` (181 turns, 35 min, 55 of 90 unspent, the first WEEKLY ever to hit the cap) after four of five function commits were on `origin`. Four functions' work is in the repository; the **fifth, the weekly review HTML the founder opens, was never written**, so `agents/reviews/` jumps 2026-11-01 → 2026-11-15. The week's findings are recoverable from the four commit messages and the files they carry. Decide at the 11-15 review whether to reconstruct the missing artefact from them or to record the absence and move on — **and note that recording an absence is what ruling #135 and item 90 are about**, one register over. | Manager | **2026-11-09** | `run_envelope --observe-turns` recovered the run's own `num_turns` and `subtype` from its Actions log | nothing red — the artefact does not exist, which is the item |
| 90 | **A consolidation section's own ABSENCE is the one thing in this register nothing can see, because it looks exactly like a week with no review** — and it has now happened twice, 2026-09-27 and 2026-11-01. Both reviews consolidated well; neither wrote its `## Consolidation — <date>` section, so the `Last consolidation:` line at the head of `agents/guidebook/INDEX.md` read a stale date for **fourteen days** the second time, and both times **the items the review recorded as owed forward had no successor section to be copied into**: in 2026-09-27's case §0's eight-axes debt was carried a third time in silence, and in 2026-11-01's the archive roll due on 11-08 was recorded **only in that review's own HTML** and was found by reading last week's review rather than this register. #135 closed the count-against-count gap in `qa_register_shape` this morning; **this is the other half and it is cheaper**, because both operands are on disk and derivable: the newest `agents/reviews/*-weekly-review.html` filename against the date in INDEX.md's `Last consolidation:` line, with a section heading present for that date. **The ask: assert that the register names its own most recent consolidation.** Two limbs, both offline — the dates agree, and a `## Consolidation — <that date>` heading exists. **Deliberately NOT built by the run that found it**, because the run writing this week's section is the run whose artefact the limb would judge, and #135's own lesson is that a check author who is also the subject cannot see the gap. | **[AE]** | **2026-11-08** (the weekly review) | Observed directly: the header read 2026-10-25 on arrival, fourteen days stale, with `qa_register_shape` green across every build in that window | nothing red — and nothing CAN go red, which is the item |
| 89 | **Every provenance claim this run wrote into an Arabic annotation is invisible to the one instrument that could check it, so the run had to BE the instrument** — the day's forward question, entered at this block's head per the one-queue rule, and it is not a hypothesis: it happened this morning. `qa_citation_identity` turned the build red over **two** English quotations and said nothing about the **four Arabic annotations carrying the same register strings in the same hour**, because the Arabic side writes them inside `‏…‏` directional marks rather than quotation marks and #112 already declines **128 of 134** Arabic tokens by construction. So the edition #86 and #101 make the FORCED channel on a name is the edition whose evidence **nothing gates**. **The ask: of the 348 shared annotations across 44 pairs, how many carry a verbatim register string on the Arabic side that no instrument has ever compared against the register's bytes — and is the gap a property of Arabic SCRIPT, of our QUOTATION CONVENTION, or of our own MARKUP?** The three have different fixes and only one is hard. First cut needs no oracle: count Latin-script runs of ≥12 characters inside Arabic annotation blocks and compare that population against the tokens `qa_citation_identity` actually asks about. Second limb is #93's — **if the answer is our quotation convention, the fix is one house rule and the instrument already works**, which would make this the cheapest member of the #112 family and the reason it has stood seventeen days. | **[AE]** + Arabic Editor | **2026-11-08** (the daily's forward question) | Observed directly: two EN tokens gated, four AR provenance clauses ungated, same registers, same hour | nothing red — the gap is that nothing CAN go red |
| 88 | **Ruling #96 and the publish-gate rule pull in opposite directions whenever the content function changes a served byte, and the conflict has now been resolved by force on two consecutive days** — #96 says *commit and push at the close of every standing function, never once at the end*, because in this cadence no disk survives the run and a staged block is a lost block; the publish-gate rule says *run the gate in writing before committing anything editorial.* On 11-07 and again on 11-08 the gate was written **after** the content commit, and #96 won because its failure mode costs the whole day while the gate's costs a re-run. **Nothing has been caught by the wrong order on either day** — which is the item: a conflict that is free on the day it is noticed is the one still unresolved on the day it is not. Candidate shapes, none chosen: a per-function gate fragment written and committed *with* its function; or the gate scoped to the flag change it was written for (#18) and explicitly NOT to an annotation repair, which is what both days actually were. The second is cheaper and may be the honest reading of the original rule. | Manager + Editor | **2026-11-08** (from the publish gate, second consecutive day) | Both days' gate files are timestamped after their content commits in `git log` | **zero NOW** — no defect has been shipped by the ordering; the exposure is a day on which one would be |
| 86 | **Every claim this publication makes about what somebody ELSE will do next is unverifiable by every instrument we own, and today one of them had been false for four months** — the day's forward question, entered at this block's head per the one-queue rule, and **it is not a hypothesis: it was found this morning in a served pair.** `2026-05-26-bahrain-bqa-public-grades` closed, in both editions, with *"The 2025–2026 report will appear in roughly twelve months"* — published 2026-05-26, pointing at roughly May 2027 — and the Authority has served that report on its Arabic publications index since an upload path dated **July 2026** (HTTP 200, 2,635,898 bytes, `Last-Modified` 4 October 2026, not linked from the English index). **No byte changed on either side and the date the sentence names has NOT arrived**, so #117's *arrived date* trigger cannot fire: what arrived early is the **event**. Every instrument we own compares a document against a document that exists; a claim about a document that does not exist yet has nothing to compare and no calendar to wait for. **The ask: how many sentences in the served corpus make a claim about what a third party will publish or do, and for each, what single fetch would settle whether it is still true?** First cut needs no oracle — `will appear`, `is due`, `expected`, `by <year>`, `in roughly` over 44 bodies and 44 annotation blocks. **The Arabic half must report its own blindness** (#117 clause 4: `سـ` is a bound prefix homographic with the first letter of ordinary nouns, and today's Arabic instance was found by a human reading for a quotation). Second limb is #93's: the output is a **reading list ordered by how cheap the settling fetch is**, not an assertion, because a claim about the future cannot be gated by anything except going and looking. | **[AE]** + Editor | **2026-11-07** (the daily's forward question) | One instance found today in a served pair and repaired; the population is unmeasured | nothing red — no instrument can turn it red, which is the item |
| 84 | **Our own forecast about somebody else's publishing schedule was overtaken by the event, and the class has no trigger** — raised by the content function in the run that repaired the instance. Both served editions of `2026-05-26-bahrain-bqa-public-grades` forecast the 2025–2026 report *in roughly twelve months*; it has existed since July 2026. **Repaired in both editions today**, with the register's dated state (upload path July 2026, `Last-Modified` 4 October 2026, English index does not link it) in place of a new estimate, per #117's own precedent of repairing in the run that finds it. **This row is the population, not the instance** — it was found because a composer opened the predecessor's Arabic page to copy a quotation, which is not a method. **It is OPEN and not DEFECT because the instance is repaired and the population is unmeasured**: a row must name N > 0 artefacts that are wrong *now*, and after this morning the count of known-wrong forecasts is zero. The distinction from item 86 is deliberate and is the two-rows-one-finding shape this board has used before: 86 asks for the **enumeration**, this asks for the **re-reads** once the enumeration exists, because each one costs a fetch of somebody else's register and they are not interchangeable. | Editor + **[AE]** | **2026-11-07** (content, from a served sentence) | One instance confirmed by probe and repaired; the forecast's own date had not arrived, which is why no instrument could see it | **zero NOW** — repaired in the run that found it; the class is unasserted and unmeasured |
| 83 | **Every instrument this operation owns measures a document it can FETCH, and the artefacts a reader is actually handed are rendered by machines we do not own** — the day's forward question, entered at this block's head per the one-queue rule, and it is item 34's own class boundary turned outward. Today's measurement partitioned 354 registers by format and publisher and found the identity instrument reaches **only HTML** — and every boundary it used (`ctype`, a host suffix, a `/ToUnicode` table) is a property of **the response we received.** Three of this publication's own outbound promises are never fetched by us at all: **an og card rendered by a social consumer, a feed item rendered by a reader, and a title-and-description pair rendered by a search engine.** #117's rule asserts the og card's *format*; `qa_feed_direction` probes one item in a geometry we built (item 75); and yesterday's growth function wrote **133 distinct descriptions whose rendering nobody has ever seen.** The ask: of the artefacts handed to a machine we do not own, how many has anybody **ever** observed in the consumer's own rendering — by any means, including a human looking once — and what is the honest answer for the ones nobody here can? First cut needs no oracle and no credential: enumerate the handover points and record observed/never-observed per point. Second limb is #93's — for the unobservable ones the instrument is **a written statement of what is unverifiable**, because measuring our side of a handover and reporting it as the handover is the 2026-08-18 defect, 83 days of share cards that resolved perfectly and rendered nowhere. | **[AE]** + Growth | **2026-11-06** (the daily's forward question) | Named from today's own class boundaries, every one of which is a property of a response we received | nothing red — no instrument can turn it red, which is the item |
| 82 | **The `PDF` class holds text, worse-text and not-text, and the register records which nowhere** — raised by item 34's closure, measured on one publisher's own series within twelve hours of the partition being built. Item 34's answer partitions by format and `PDF` is one cell; this morning's content function read **three documents from one publisher, one series, one format**, and they are not one class: the BQA 24–25 **Arabic** report carries **17** `/ToUnicode` CMaps and **207** cmap glyphs and extracts to 63,344 characters; the 24–25 **English** report — *the edition this publication cites* — carries **80** cmap glyphs and drops whole words and figures, so the complete four-grade distribution had to be recovered from the Arabic edition; and the AY **2025–2026** report carries **zero** `/ToUnicode` CMaps, reducing 39 pages to 3,565 characters of unanchored numerals. **A PDF with no text layer is not a document our instruments decline; it is a document they cannot know they declined**, because `ctype` says `application/pdf` either way. The ask is one field — *text layer present* — on each PDF register, at one fetch per URL, which also makes item 34's `PDF 0 of 19 comparable` separable into *could not be read* and *was never readable by anyone*. Population: **19 PDF registers in `citation-identity`, 14 of them on a host the party rule calls official.** | **[AE]** | **2026-11-06** (from item 34's close) | Three documents measured by hand this morning, same publisher and series, `/ToUnicode` counts read out of the files | nothing red — it is a field the registers do not carry, not a byte that is wrong |
| 81 | **Every citation instrument this operation owns treats a URL as THE DOCUMENT, and a register that publishes in two languages is two documents that can disagree** — the day's forward question, entered at this block's head per the one-queue rule, and **it is not a hypothesis: the content function was bitten by it this morning.** `qa_sources_alive` asks whether a URL answers; `qa_claim_registers` whether anybody can re-open it; `qa_citation_identity` whether our quoted string is still in its bytes; `qa_annotation_figures` compares its numerals against our own body. **All four fetch one rendering of one URL.** `data.gov.bh` serves the Bahrain review table **per language from one dataset** — 1,022 identical rows either way, and the Arabic column yields **248 / 245 / 75** school names where the English yields **245 / 242 / 76**, with one December 2024 verdict attached to the girls' school in English and the boys' school in Arabic. **Every instrument above would have been green on both, because each was asked about a different URL and each answer was true.** The ask: which of the 353 cited registers publish the same document in more than one language, and on how many has this publication ever read only one side? First cut needs no new oracle — a language marker in a URL (`lang=`, `/ar/`, `-EN.pdf`) is a string, and both registers already store an `observed` date. Second limb is #86 pointed **outward**: our two editions are a second channel on our annotations, and a source's two editions are a second channel on the source — one we have never used once. **BOTH LIMBS ANSWERED 2026-11-06, the first by the growth function and the second by the content function, and the row is NARROWED rather than closed.** *Limb 1, the population:* the two editions cite **the same 345 of 353 URLs** — 4 EN-only, 4 AR-only — so the independence #86 and #101 buy on the prose has never once extended to the source; **47 URLs carry a language marker (41 `en`, 1 `EN`, 4 `ar`, 1 `fr`)**, 42 had an Arabic variant derived mechanically and probed, **10 answered 200/206 and only FOUR are a genuinely different Arabic rendering** (letter share 0.63–0.96 against 0.00), four being the marker changing the chrome not the document (two byte-identical PDFs under an `/ar/` path, two pages still English) and two needing a reader. **So the string cut's false-positive rate among URLs that ANSWER is 6 in 10** — a status code is not a document and a path segment is not a language, which is #112's soft-200 met for the third time in one run. *Limb 2, the second channel used for the first time:* the content function read both language editions of the BQA's 24–25 performance report and **they AGREE in every figure checked**, so one disagreement (`data.gov.bh`) plus one agreement is not a rate — **and the second channel paid anyway, by recovering text our own extraction of the English edition had dropped.** Measured in `agents/growth/2026-11-06-the-arabic-edition-cites-english-documents.md` and `content-drafts/recon/2026-11-06-bahrain-bqa-arabic-register-second-read.md`. **What is left of the row, and it is all that is left:** three of the four confirmed renderings have **not** been read for the claim their annotation attributes, so they may not be substituted (#131 — a different rendering is a different document until somebody reads it), and the fourth is `gov.om`'s authority page, which is the surface ruling **#102** was filed on. One read per run, Arabic Editor's gate, `gov.om` to the Editor with #102 attached. | **[AE]** + Editor + Arabic Editor | **2026-11-05** (the daily's forward question, from the content function) | Measured this morning on both exports of one dataset, row order verified identical on cycle and date | nothing red — every one of the four instruments is green on a register that disagrees with itself |
| 80 | **Fifty-three of the fifty-four obligations this operation writes down are still checked by nothing but the next run's goodwill, and the open job is the PARTITION rather than the gating** — raised by item 31's closure, which measured the population the row had only named. Seven patterns over all 168 documents in `CLAUDE.md`, `agents/RUNBOOK.md`, `agents/CHARTER.md` and `agents/guidebook/**`: *the next / following run* **21**, *the hand-off carries* **13**, *at the close of every standing function* **6**, *the run that fixes / writes / moves / notices* **5**, *every brief carries / names / reads* **4**, *every run owes / reads / logs / states* **3**, *re-read / reconciled at the weekly review* **2** — **54 across 28 of 168 documents, and exactly one of them became a gate on 2026-11-05.** The job is not *gate them all*: patterns 2 and 5 name a string in an artefact that exists and are cheap (the brief's deploy line is now a gate; the hand-off checkboxes are not), pattern 1 mostly names a judgment no instrument can evaluate, and pattern 7 names a **cadence**, which is #107's original defect — a condition true for 33 days and evaluated by nobody. **Partition the 53 into checkable / judgment / cadence before anybody writes a line of Python**, and report the fraction, because a count of obligations is not a count of gaps. | **[AE]** | **2026-11-05** (from item 31's close) | Counted today by seven regexes over 168 files; the patterns and the per-pattern counts are in `agents/logs/qa-2026-11-05.md` §2a | nothing red — it is the item that asks how much of this operation's own written discipline is enforced by anything |
| 79 | **Every brief holds its own private copy of the brief template, and nothing has ever compared the copies** — the day's forward question, entered at this block's head per the one-queue rule, and **item 78 is its first measured instance.** There is no template: there is a **122-long chain of copies**, each made from the one before by a run that read it and pasted it, so a repair enters the chain where it was made and reaches **forward only** — and a repair made in a brief the next run did not copy from reaches nothing. The ask: **how many distinct copies of the brief `<style>` block exist across 122 briefs and 21 reviews, and which repairs reached only one link?** Measurable today with no new oracle — hash each artefact's `<style>` block and diff the distinct ones. **Why no instrument can see it:** `qa_artefact_render` renders each artefact *independently* and asks whether that one is sound, `qa_brief_head` reads each `<head>` *independently*, and `qa_selector_coverage` reads the publication's stylesheet while the briefs are not in `dist`. Every founder-facing instrument we own is scoped to **one artefact** and this is a property of **the set** — which is assertion 34's own subject one corpus over. | **[AE]** | **2026-11-04** (the daily's forward question) | Named from item 78's cause, which is a repair that reached one link in a chain nobody has counted | nothing red — it asks how far every past repair to this artefact family actually travelled |
| 78 | **`.push-block code { display: block; white-space: pre }` is in all 122 briefs' independent copies of the style block, and it splits any sentence that carries an inline code span in a lede** — raised by the brief function in the run that reproduced it. On **2026-11-02** a commit hash in a `<code>` inside the lede rendered as a full-width dark block and broke a sentence mid-clause; that run removed **its** `<code>` and re-rendered, **and left the rule.** Today's lede wrote `<code>main</code>` into a sentence and would have split it the same way — found by reading the brief's own stylesheet for rules targeting `code`, not by any gate. *A correction reaches the instance it was sent to; only an instrument reaches the class* (#113), second instance two days later in the same artefact family. **The rule is residue**: it was written for the founder push block, which no longer carries a command. The taking is to delete it, or scope it to a `pre`, in whatever the answer to item 79 says *the template* is. Repaired in brief 120 by removing the span, which is the instance again and is said so. | **[WD]** | **2026-11-04** (brief function, from reproducing the 11-02 defect) | Read the brief's own `<style>` for rules whose selector matches `code`; one rule, `display: block` | nothing red — the served publication does not carry this rule, only the founder-facing artefacts do |
| 75 | **`qa_feed_direction`'s projection is sound only in a geometry WE arranged, and it is not the consumer's** — raised by item 28's closure. `signature()` pushes `b.left` and discards `b.top`, so a line wrap and a direction flip are the same symbol: in an LTR host the first character of a new line sits far to the left of its predecessor and scores `-`, exactly as an RTL run does. **The kernel is empty anyway**, because the probe pins `white-space: pre; width: 60000px` so no field can wrap, with the reason written in the comment at the point of construction — this is the only one of the four render rulers whose author interrogated it, and the method is the template: *where you cannot widen a ruler, construct the geometry in which its kernel is empty.* The residue: **a subscriber's reader wraps**, and the probe's own header says it carries no site CSS precisely because *a subscriber's reader does not have ours* — so the direction question is answered in a layout no reader is in (#16, turned on our own probe). The ask is a two-key `(line, x)` signature compared at a realistic reader width, and a decision about whether a wrapped field's base-direction behaviour is ours to assert at all. | **[AE]** | **2026-11-03** (from item 28's close) | `b.top` absent from the signature, read in the code; the pinning read in the probe's own stylesheet and comment | nothing red — the assertion is sound as scoped, which is why this is OPEN and not DEFECT |
| 74 | **`qa_arabic_joining`'s SERVED half reads ONE run per page and its scalar cannot represent WHICH join broke** — raised by item 28's closure, measured by injecting N evenly-spaced ZWNJ into the real longest run on each target, N broken joins and nothing else changed. **Eligible Arabic runs per page: 37 / 49 / 11 / 1. Runs read: 1.** One broken join is invisible to three decimals on three of four targets; on the AR article **128 broken joins of 511 reads 0.742 against the 0.90 threshold**, and on the AR home **79% of the run broken reads 0.863 and passes.** Only VALENCE's 14-character run can cross the threshold at all. **And the two limits cause each other:** a ratio over a short run has no dynamic range (`مدار`, 4 chars, measures 0.972 shaped and the tool's own header says no threshold can separate it), so `SERVED_MIN_LEN = 12` forces the *longest* run to be selected — and the longest run is the one in which a single broken join is most diluted. *The ruler's dynamic range and its locality trade against each other, and a single scalar admits no other resolution.* The ask is a per-word or per-join ruler, which changes what the gate expects of served bytes, so it is handed over rather than fixed by the instrument that found it. | **[WD]** + **[AE]** | **2026-11-03** (from item 28's close) | Nine injection levels measured per target on the real served runs today, every injection changing only the ZWNJ count | nothing red — every run on this build shapes, and the worst served ratio is 0.689 against 0.90 |
| 73 | **`qa_render`'s per-band DARK and ACCENT are measured and NOT asserted, and the decline expires by a change of ruler rather than by arithmetic** — raised by item 28's closure as that decline's own stated falsifier (#93 for the floor, #125 for how a decline must be written: it names **no sibling instrument**, because there is none). Measured today on the real build: the EN home's footer band reads dark **0.0006** and the EN article's **0.0008** — both legible, both small muted type, and `dark` counts only pixels within 90 of INK. **A per-band dark floor at the whole-raster 0.003 would red this build today; a floor low enough to pass the footer (0.0005) sits too close to what a genuinely white-on-white band produces (≈0) to separate them.** So the ruler cannot hold per-band legibility *because it is an absolute count*. The ask is the ruler change that empties the kernel: **dark relative to the band's own ink** rather than to the band's area, which separates small-muted-but-legible from white-on-white at any density. Unlike a kind-C floor this does not expire by the corpus improving (item 71) — it expires only when somebody changes the arithmetic, which is why it is written down as a row and not as a watch. | **[AE]** | **2026-11-03** (from item 28's close) | 21 bands across 5 targets measured and printed by the widened gate on every build | nothing red — P1 per band is asserted and green; this is the limb that is printed |
| 72 | **The `related:` rail only points BACKWARDS IN TIME, so the likelier landing page is the one with no route to our own later work on its question** — raised by the growth function in the run that turned three edges round, because the other 31 are editorial judgments and not a graph operation. Measured over all 44 approved pairs: **138 directed edges, 98 reciprocated, 40 one-way — and 34 of the 40 point from a newer piece to an older one.** Connectivity is clean (0 pieces with no inbound rail, 0 with no outbound, 0 dangling, EN and AR identical), so this is not an orphan finding; **it is a clock.** A rail is curated when a piece is written and at that moment only the older pieces exist, so every follow-up can point back and none can point forward, and nothing ever goes back. **Sixteen published pieces are pointed at by a newer piece and offer no forward path**, worst `oman-school-performance-ratings` with five followers and zero forward paths — and the older piece is the likelier landing page, having the longer accumulated exposure. `qa_body_links` asserts a rail slug RESOLVES and `qa_reachability` asserts a page is reachable from its own front door; **neither has ever asked which direction the rail points.** **NARROWED 2026-11-07 by the growth function, which took the Editor pass this row said was not a graph operation — and the useful half is what it DECLINED.** Re-measured first: 138 edges, 98 reciprocated, 40 one-way, **33 backward over 18 distinct older targets**, so the row's shape held. **One of its numbers did not survive re-measurement and is corrected:** the row says *sixteen pieces are pointed at by a newer piece and offer no forward path*; under the strict reading — no rail to anything newer at all — today's count is **three**, and 18 is the count with an *unreciprocated* follower. Two questions, one number carried for both. **Not one of the 33 is between two pieces on the same country**, every one being a cross-system comparative, so the only available test was whether the newer piece is on the same QUESTION. **Eleven edges added across five older pieces, both editions** — Oman's ratings piece to Chile, NAEP and NAPLAN; Korea's reversal to NCEA and PSLE; RAK Iqra to Egypt and the Philippines; NAEP to NAPLAN and England; Zambia to the two Edition 05 pieces that followed it — capped so no piece exceeds the proven maximum rail count of 6. **Twenty-two were left alone and that is the pass's output:** the commonest reason is that the newer piece cites the older as one of several comparators and the older piece's reader is not looking for it. After: **149 edges, 120 reciprocated, 29 one-way, 22 backward, EN and AR identical**, build exit 0 with `qa_body_links` and `qa_pair_frontmatter` green. Measured in `agents/growth/2026-11-07-the-rails-now-point-forward.md`. **What stays open is the half that stops it regenerating** — the commission-template step — plus the 22 declined edges, whose judgment expires when a later piece turns one of those comparisons into a real follow-up. **Original row follows.** **The ask is NOT a reciprocity sweep.** The defect regenerates with every unit of normal work — the Bahrain draft verdicted today declares three rails, all three backward — so the fix is a step in the commission template (*name the pieces this one follows up, and add the forward edge to each in the same commit*) plus one Editor pass over the remaining 31 to decide which reverse edges are warranted. | Editor + **[WD]** | **2026-11-02** (growth) | Graph computed from frontmatter over both editions, before and after; build exit 0 with `qa_body_links` PASS | nothing red — every rail resolves and no byte is wrong, which is why this is OPEN and not DEFECT |
| 71 | **A kind-C decline expires by ARITHMETIC, and nothing watches the arithmetic** — the day's forward question, entered at this block's head per the one-queue rule, and the thing item 26's closure generates rather than closes. Seven of the twenty declines this operation owns are #93 floors — *a floor above today's reality would red every build* — and **every one is true only while its own count is non-zero.** Today they read **408** unanchored body numerals, **42** registers no longer serving a quotation we attributed, **7** fetches justified by punctuation alone, **91** painted Arabic runs naming no bundled family, **129** unmatched valence selectors, **15 of 21** reviews with no meta description, and a **median 8%** vocabulary-provenance rate. **The day any one reads zero the decline is stale and the assertion is free** — which is exactly how the declarations class became free once somebody counted it — and no instrument prints *this decline is now assertable*. **The one that reaches zero is the one nobody will look at**, because a measurement that has stopped finding anything is the least interesting line in the output. First cut costs nothing: each of the seven already prints its count, so the tool that prints it can compare it against the floor its own header says it cannot afford, and say so. | **[AE]** | **2026-11-02** (the daily's forward question) | Seven counts read off today's own build output, not hypothesised | nothing red — it is the item that asks which of our written reasons has already expired without anybody noticing |
| 70 | **Every hand-written quantity this operation parses has a capture with a CEILING, and a ceiling reads as a clean pass** — the weekly review's forward question, entered at this block's head per the one-queue rule, and the thing ruling **#124** generates rather than closes. `qa_register_shape`'s ratio limb read `ninety` on 2026-10-07, `one hundred` on 10-14 and **nothing at all from 10-15**, for eighteen days through two weekly consolidations, because its capture counted tokens and three number-words would not fit a two-word group. `words_to_int` could parse the number the whole time; the wall was one function call upstream. And the first repair had the same defect one step out — widening two tokens to four still counts tokens, and a five-token phrase matched nothing. **The question is the population:** enumerate every regex across `agents/tools/**` that captures a number in order to compare it, partition into *counts tokens* against *delimits and lets the parser judge*, and for each one in the first bucket name the largest value it can read and how far its subject currently is from that value. A ceiling is a date, not a surprise. | **[AE]** | **2026-11-01** (the weekly review's forward question) | One instance found today by being bitten by it, and repaired | nothing red *(the ceiling is silent by construction — that is the finding)* |
| 69 | **The weekly review's own tables ran off the page at 390px, and no instrument can see it** — found by rendering this morning's review at mobile width and looking at it (08-23), after item 27's repair had already passed every artefact through `qa_artefact_render`. The three-column tables carry monospace cells that do not wrap, so the rightmost column was cut off the viewport; repaired in this file's own CSS with a narrow-width scroll rule and the reason written at the point of change. **The row is the population, not the instance:** `qa_artefact_render` renders 138 artefacts at ONE width and asserts the container, which is the 10-27 mechanism and not this one. Nothing this operation owns asks whether an artefact's own content fits the viewport it is rendered into — and the population is 141 — 120 briefs and 21 reviews — every one of them carrying tables. Needs a second width in the render harness and an assertion that no element's right edge exceeds the viewport at it. | **[WD]** | **2026-11-01** (weekly review, by looking) | 1 artefact confirmed and repaired; **140 unmeasured** | repaired here; the class is unasserted |
| 68 | **`qa_font_payload` limb 2 failed and then passed TWICE on an unchanged tree, and an intermittent red is worse than a hard one** — raised by the brief function after observing exactly that sequence: one build red with *1 fetched font file nothing on the page justifies*, then two builds clean, no file touched in between, the tool run standalone also clean. **The bytes are right; the instrument is not deterministic**, which is why this is OPEN and not DEFECT. The suspected mechanism is in the tool's own harness rather than in its logic: fetches are attributed per page by clearing one shared list before each page's load, so a request still in flight from the PREVIOUS page can land after the clear and be charged to the next page, where nothing justifies it. That would be a false RED only — it cannot hide a real dead fetch — but it is the more corrosive failure anyway, because **a gate that sometimes reds on correct work teaches the next run to re-run it rather than to read it**, and that is 2026-09-13's *a hand-run assertion is a habit, not a gate* arriving by a different road: an assertion nobody trusts is switched off by re-running, not by unwiring. The work is to make the attribution deterministic — a per-page server or a barrier before each load — and to prove it by running the gate N times on one tree and asserting N identical verdicts, which is a property none of the 41 assertions has ever been asked for. | **[AE]** | **2026-11-01** (brief function, from a flake observed today) | Observed red once and clean twice on a byte-identical tree, plus clean standalone | **nothing red, and that is the problem** — it reds CORRECT work at an unknown rate |
| 67 | **Every gating assertion this operation owns contains numbers that were TRUE THE DAY THEY WERE WRITTEN, and nothing distinguishes those from the ones derived** - the day's forward question, entered at this block's head per the one-queue rule. `qa_date_identity` refused today's build because its non-vacuity guard said *expected exactly 1* declared standing row. It was written 2026-09-22, it was correct for 40 days, and what falsified it was an ordinary content change rather than a defect. That is **#57 living inside the instrument built to catch #57**, and the fix was one line: derive the expectation from the tree (the set of pages carrying a standing row equals the set of editions indexes) instead of copying a count into the assertion. **The question is the population.** `qa_patch_queue` exists because a count in prose is maintained by nobody; a count in a non-vacuity guard is maintained by nobody *and reads as rigour*. Enumerate every literal integer across all 41 assertions, partition into derived-from-the-tree against written-by-hand, and for each hand-written one name what would falsify it and whether that thing is a defect or a Tuesday. | **[AE]** | **2026-11-01** (the daily's forward question) | One instance found today by being bitten by it, and fixed | nothing red |
| 66 | **The one served document whose cascade no instrument of ours can audit is the one that needs it most** - raised by assertion 41's first sweep. `valence/index.html` carries 266 inline selectors and **129** match nothing under a static parse. Under a LIVE load with JS running the figure is **87**, and the 42-selector gap between those two numbers *is* the runtime markup - which makes the gap a measurement of exactly what no static instrument can reach. So both limbs decline it with the reason printed (#93), and the result is that the 540 KB instrument shipped 2026-08-08, the largest single document this operation serves, is the one page whose dead rules, orphaned rules and markup regressions are all invisible. Item 58's closure proved the shape from the other side: 10 of its 13 defective headings were written at runtime and absent from the served bytes. The work is to decide whether a driven probe (scroll to the end, settle, then query) turns 129 into a number that means something, or whether the honest answer is that a document which builds itself is outside this class of audit and should say so once, loudly. | **[AE]** | **2026-11-01** (from assertion 41's first sweep) | Both figures measured today, 129 static and 87 live, by the same oracle | nothing red |
| 65 | **The global layer states the thematic break THREE times and the pullquote TWICE, and only the per-component statements reach a reader** - raised by assertion 41's partition, where all five SUPERSEDED entries turned out to share one cause. The design system was authored as hand-built HTML with classes (`div class=pullquote`, `hr class=rule` in three mockups); the publication's bodies are markdown and markdown cannot attach a class; so each rule was restated as an element selector scoped to `.body-main` (`:global(blockquote)`, `:global(hr)`) and the classed original became residue the cascade can never reach. **Nothing is broken and no byte is wrong** - all five served breaks and all six served blockquotes paint correctly - which is why this is OPEN and not DEFECT. It is 2026-10-25's slanted-Arabic shape inverted: there two per-component statements failed to reach a third instance, here the per-component statements are the only ones that reach anything. The work is a Designer/Web Developer call: consolidate to one statement per property, or keep the global rules as the design's record and say so at each one. **Deleting them is explicitly NOT the default** (#118). | **[WD]** + Designer | **2026-11-01** (from assertion 41's partition) | Five entries classified with what supersedes each, measured in the computed style | nothing red |
| 64 | **`.body-grid--resumed` is the one genuinely ORPHANED selector in the build, and an orphaned rule is an unfiled defect report about the markup (#118)** - raised by assertion 41. The rule has been in `global.css` since 2026-05-25 and in the cascade never. Its markup exists in all three `design-assets/article-mockups/*/index.html` as a `body-grid body-grid--resumed` div and in no Astro template, and unlike the five SUPERSEDED entries **nothing restates it** - no `:global` variant, no scoped variant, nothing. So the design stands (a body grid that resumes after a full-bleed interruption takes zero top margin) and the markup walked away, and the rule is the only surviving machine-readable statement of it. The question is the markup's, not the rule's: does the article template have a resumed body grid silently carrying a top margin the design says should be zero, or did the full-bleed interruption the modifier exists for never ship? | **[WD]** + Designer | **2026-11-01** (from assertion 41's partition) | Grepped: present in 3 mockups, 0 templates, 0 content files, 0 served pages | nothing red |
| 63 | **Every instrument this operation owns runs in a context that can end without warning, and not one of them knows that** — the day's forward question, entered at the head per the one-queue rule. Today's run opened by diagnosing a predecessor that died at 181 turns with 45 of 90 wall-clock minutes unused, and #122 put the envelope reading onto the commit discipline. That fixes the *measurement*. It does not touch the deeper shape: **every gate, every emit and every probe this operation runs assumes it will finish.** `qa_claim_registers --emit` tops a register up across runs and already carries a request budget, which is the one instrument that has faced this. The others have not been asked. Which of them, interrupted at an arbitrary point, leaves a file that a later run will read as complete rather than as truncated? `agents/stats/*.json` are whole-file rewrites; `run-envelope.jsonl` and `history.jsonl` are appends; the register emits are read back by their own `--check` halves as coverage. **A partially written register is indistinguishable from a register about a smaller corpus** — which is #57's defect produced by a clock rather than by a mistake, and the first cut is to ask which of these writes is atomic. | **[AE]** | **2026-10-31** (the daily's forward question) | not yet measured | **nothing known** — the question is whether a crash can make an instrument lie, and no run has looked |
| 62 | **Nothing gates a closed edition being labelled the current one** — raised by the growth function in the run that repaired it, exactly as items 44 and 46 were, because *a check nobody wires is a habit* and the repair that shipped today was found by reading rather than by any instrument. For eighteen days `web/src/lib/editions.ts` carried `status: 'current'` on Edition 05 while `content-drafts/_EDITION_05_STATUS.md` said **CLOSED 2026-10-13** in its first line, and both home pages printed *Current edition* and *الإصدار الحالي* over it in the served bytes. **Two files in this repository disagreed about one fact and nothing compared them.** The assertable shape looks cheap and should be measured before it is believed: at most one edition may be `status: 'current'`; an edition whose status memo records a closure date may not be `current`; and no served page may print a *current*-register label over an edition the registry does not mark current. The third limb is the one that actually bit, and it is a render question rather than a source one. | **[AE]** | **2026-10-31** (growth, from item 45's repair) | read in `editions.ts` lines 81–96 against the status memo's first line, and confirmed in `dist` on both home pages and the editions index | **zero** — repaired today; the row is for the gate, not the defect |
| 60 | **Nothing gates the envelope log's own labels, so the one question it was built to answer still cannot be asked of it** — #122 clause 1 made `run_envelope.py . --log --label` a duty at the close of every standing function, riding on #96's commit. A duty is not a gate. The measured starting state: **34 marks over 10 run ids, of which 25 carry no label at all (73.5%), and the runs of 10-29 and 10-30 logged nothing whatever** — the second of those being the run that died of its envelope. An assertion here is awkward in exactly the way #93 warns about: a floor on marks-per-run would red every build made from a tree whose last run crashed, which is the condition the log exists to record. The honest shape is probably not a floor but a **completeness check on the rows that do exist** — every mark carries a non-empty label, and labels within one `run_id` are distinct — plus printing marks-per-run without asserting it. | **[AE]** | **2026-10-31** (from ruling #122) | 34 rows of `agents/stats/run-envelope.jsonl` parsed; 9 labelled, 25 not; 10 run ids against 13 daily runs since 2026-10-18 | **zero served** — the subject is the operation's own instrument, like #122 itself |
| 57 | **SPECIFIED 2026-10-31 BY ITEM 58'S CLOSURE — the gate must RENDER, not parse, and that is not a preference.** Valence carries thirteen defective heading elements and **ten of them are written by a script**, so a gate that parses served bytes sees 3 of 13 and reports 23% of its own subject as the whole of it. Four of this operation's assertions already drive a headless Chrome, so the capability is owned; what is new is that for this class the render is the *only* correct instrument, and a cheap static version would be worse than none because it would pass. The 09-14 trap applies twice over: the probe must be written against the served shape, and it must wait for the page's own JS. **Original row follows.** **Heading order has no gate, and the class returns the day somebody adds a heading** — raised by the growth function in the run that closed item 54, because that closure was a **hand sweep**: 135 documents parsed by a script written this morning and thrown away, which is 2026-09-13's *a hand-run assertion is a habit, not a gate* in the lane that keeps earning it. The assertion is cheap and exact — every served document has exactly one `h1`, no document skips a level, and the `h1` comes first — and its exception list is already measured rather than guessed: **`404.html` carries two `h1`s on purpose** (one per language on a bilingual page that is in no sitemap), and **`valence/index.html` skips 2 → 4** until item 58 is judged. A floor written before those two are named reds every build (#93), which is why this is a row and not a commit. | **[AE]** | **2026-10-30** (growth, from item 54's close) | Today's sweep: 135 documents, 1 skip, 1 document with two `h1`s, 0 without one | nothing red — the bytes are right as of today, and nothing can say so tomorrow |
| 56 | **15 of the 20 weekly reviews carry no `<meta name="description">` at all** — printed by standing assertion 40 on its first sweep and **not** written by it, because an instrument that composes the prose it checks is reading its answer off its own field (#75). The founder reads the weekly review; a link to one previews with whatever the client invents, and five of the twenty already carry a description, so the convention exists and fifteen files are missing it. The repair is editorial — each review's own findings, in one sentence — and it is **one morning for fifteen files**, the same shape as item 51's editorial half, which took one function. Their `<title>` dates are already asserted by assertion 40 and are clean, 20 of 20. | Manager + **[AE]** | **2026-10-30** (printed by assertion 40) | `qa_brief_head` prints the count on every build; the five that carry one were read | nothing red — a link preview with no description is absent rather than wrong, which is why this is OPEN and not a DEFECT |
| 55 | **Every instrument this operation owns asks whether what we QUOTED is still there; none asks whether the register has said something NEW since we read it** — the day's forward question, entered at the head per the one-queue rule, and **today's content function is the hand-done version of it.** `qa_sources_alive` asks whether a URL answers. `qa_claim_registers` asks whether anybody can re-open it. `qa_citation_identity` asks whether our quoted string is still in the bytes. All three are satisfied by a document that has published a correction, a result or a retraction on the very question the piece turns on — because none of them compares the document against the document we read. Item 42 exists only because a human split #117's measured half into four named pieces by hand; **the population is every piece whose argument rests on a register that has published again, and nothing knows which those are.** The first cut needs no new data source: both registers already store an `observed` date per URL, so a `Last-Modified` header or a stored body hash gives a *moved since we read it* flag over all 348 registers for the cost of one sweep. It would have named today's RAK register without anybody thinking of it. Second limb, and it is the honest half: a moved byte is not a new claim — a cookie banner moves every fetch — so the output is a **reading list ordered by change**, not an assertion, and #93's reasoning applies before anyone tries to gate it. | **[AE]** + Editor | **2026-10-29** | Named from the content function's own morning: the evaluator's page had published effect sizes, two unit conversions and three null results since this publication last read it, and the only thing that routed anybody there was a queue row a human wrote | nothing red today, and that is the point: every reachability instrument we own is green on a register that has changed its mind **AMENDED 2026-10-30 by the content function, which answered this by hand and found the first cut insufficient: the newer thing a register publishes may sit at a URL we have never cited** — see item 59. The `observed`-date cut stands as the cheap half and is now known to be a strict subset. |
| 53 | **This operation owns no visually-hidden utility class, and the only off-screen rule it has reveals itself on focus** — raised by the growth function rather than invented in passing, which is the whole point of the row. Item 49's three candidate shapes included a visually-hidden `<h1>`; that candidate was unavailable and **still is.** `.skip-link` is the sole off-screen rule in the house and it is correctly designed to become visible when focused, which an `<h1>` must not. Any future page that needs a heading, a label or a landmark name it cannot display has the same gap. **It is a Designer decision and not a Web Developer one**, because the house has no off-screen convention and the three idiomatic implementations differ in what they do to a screen reader's pause, to text selection and to print: a `clip-path` inset, a 1px-square `clip`, and `position: absolute` off-canvas are not interchangeable. **Not urgent and not a defect** — item 49 was closed by a candidate that needs none of this. | **[WD]** + Designer | **2026-10-29** (growth, from item 49's close) | Enumerated by reading every off-screen rule in the built CSS: one, `.skip-link`, which reveals on focus | nothing red — it is a missing tool, not a broken byte |
| 162 | **A BYTE-COMPARISON COUNT IS UNFALSIFIABLE WITHOUT ITS NORMALISATION LEDGER, AND THE ONE NORMALISATION THAT MUST NEVER BE SILENT IS THE ONE THAT CHANGES A WORD** — raised by the Editor's own re-run of today's Test 1, which returned **24 of 25** against a hand-off line reading `25 of 25`. #153 made the comparison a duty and the duty is being executed; what has no shape is its **report**. Over the 25 spans the Editor's run needed four distinct normalisations — PDF text-layer spacing on **15** (declared at length in the draft), terminal punctuation substituted on **6** (not declared), sentence-initial capital folded on **3** (not declared), and **a word changed on 1** — and the first three are invisible to a reader and legitimate while the fourth is the only one that changes what a register is reported to have said. **A bare `N of N` cannot distinguish them**, so a comparison that silently folds brackets away prints the same integer for a perfect quotation and an altered one. The ask is cheap and it is at the hand-off, not at the build: the line carries `normalisations declared: spacing N, terminal punctuation N, sentence-initial case N, **words changed 0**`, and the last figure is the one with teeth — the same shape as the dek/title cap (07-27) and the `annotation == sentence` line (09-13). Gateable against a draft's own hand-off block; **not** gateable against served bytes, because the normalisation happened in a script nobody kept. | **[AE]** | **2026-11-25** | Produced by this run's own Editor pass, with the ledger counted over all 25 spans and the one altered word named | nothing red — the duty is discharged and the report is the artefact, and a count with no ledger reads exactly like a count with a clean one |
| 161 | **A DECLINED REGISTER IS THE ONE EXTERNAL CLAIM IN THIS CORPUS WITH NO ENTRY IN ANY REGISTER, AND ONE OF THEM WENT STALE IN THREE DAYS** — today's forward question, entered at this block's head per the one-queue rule, and it is **measured rather than hypothesised**. Today's content function found that `web.khda.gov.ae` is serving this runner a **254,207-byte page** and the UAE School Inspection Framework a **2,511,203-byte PDF**, where the 2026-11-22 recon had measured **200 and a 954-byte Incapsula block page** and the in-flight draft had written that measurement into its body as the reason it has not read the framework. The measurement was honest; it has a shelf life and nothing is named to re-read it. **The population is countable and was counted: 23 served EN article files carry at least one declination-shaped sentence** (44 mentions — 28 *refused / blocked / 403*, 8 *does not resolve / unreachable*, 7 *have not read / cannot read*, 1 *no archive*). **Every instrument this operation owns is blind to all of them by construction**: `qa_sources_alive` and `qa_citation_identity` read the URLs in `sources[]`, and a declined register is by definition one we did **not** cite, so it has no `sources[]` entry and no row anywhere. `qa_claim_registers` asks an archive about what we cited, not about what we could not. **AND 0 OF THE 44 ARE ARABIC, which is the detector reporting its own blindness** (#117 clause 4's lesson): the patterns are English words and the Arabic edition composes its own declinations in Arabic. Two halves, one repair shape — **(a)** a served declination carries the date of its reading, which most already do, **and** a named re-test; **(b)** a recon's or a park's reason carries an expiry, because the 11-22 recon wrote *a park's reason has a shelf life, and the park does not inherit it* **one paragraph below its own measurement** and then gave the shelf life no date and nobody to check it — #144's shape on a recon instead of on a ledger line, aged out under its own green light in three days. **AMENDED 2026-11-26 — THE QUESTION IS ANSWERED AND THE REPAIR IS NOT BUILT, SO THE ROW STANDS.** Today produced **five declinations in one afternoon and they come in FOUR distinct shapes, only one of which any instrument we own can classify**: `www.oecd.org` **403** (a wall, which `qa_sources_alive` reads correctly); `edu.gov.qa` **000, no status code at all** — there is no response to classify; `etec.gov.sa`, `moe.gov.ae` and `wam.ae` each a **200 of 484 KB / 37 KB / 14 KB whose served bytes do not contain the subject**, because the news is written by JavaScript; and the Internet Archive's CDX index a **504**, twice. **The third shape is the finding and it is new**: a 200 whose bytes never carried the thing is the exact mirror of #112's soft death at 200, and it reads as SUCCESS to every instrument here. **And the shelf life is now measured in hours rather than days.** `content-drafts/recon/2026-11-26-ed06-pisa-2025-first-party-read.md`, banked this morning, declared that this workspace's tunnel to `web.archive.org` closes mid-exchange; this run fetched all three OECD snapshots **direct from the cloud runner**, byte-identical to that same banked read. **Same day, same workspace class, opposite result** — the third instance of the class in four days. The repair shape is unchanged and is still unbuilt; what today adds is that the register's unit cannot be the status code, because three of the four shapes do not have one. | **[AE]** + Editor | **2026-11-25** | Counted over the approved corpus by one offline read of `web/src/content/**`, both editions, patterns and per-class counts recorded in `agents/logs/qa-2026-11-25.md`; the KHDA instance re-measured four ways today | nothing red — a declination is prose about somebody else's availability, and no comparison of two bytes can see one expire (the #117 family) |
| 160 | **THE FRONT DOOR IS STILL EDITION-SHAPED, AND THE TWO PIECES SHIPPED SINCE EDITION 05 CLOSED ARE NOT ON IT** — raised by the growth function's first DEPTH census (`agents/tools/site_graph_depth.py`, 2026-11-24, 142 routed pages and 1,992 rendered same-origin links read out of `dist`). The graph is shallow and symmetric: **no piece is more than 2 clicks from its own front door, none more than 3 from the other edition's, 0 unreachable.** Depth is not the lever; **occupancy of the six 1-click slots is**, because those are the only pieces a reader meets without choosing to browse — and **all six are Edition 05**, whose last piece is eight weeks older than `2026-11-12-england-ofsted-exempt-cohort`. Both singles shipped under the standing ledger sit at **two** clicks, behind a browse listing. **No gate can red on this because the front door is not lying**: Edition 05 IS the latest edition, the singles belong to no edition by the ledger's own design, the label is true and the bytes are right — *a green check is scoped to what it enumerates*, and nothing enumerates what the front door CHOOSES TO FEATURE. It is the structural consequence of **issue #13's silence**, measured for the first time: the pipeline moved to per-piece shipping on 2026-11-08 and the front door was built edition-shaped. The ask is a judgment, not a patch — the newest N pieces regardless of edition, or the newest edition plus the singles since it closed, or an Editor's weekly lead — and the Manager routes rather than curates. **Raised OPEN and not DEFECT**: these bytes are not wrong, broken or unevidenced, and a curation gap is not a defect (#116's boundary read, not a judgment about importance). **AMENDED 2026-11-26 — THE PREMISE IS FALSIFIED IN THE GOOD DIRECTION AND THE QUESTION NARROWS.** The founder directive of 2026-11-26 reopened the registry, so Edition 06 is `current` and `hasOpenEdition` is true for the first time since 2026-10-13. Re-measured over today's `dist` by the same BFS: **96 article pages, 0 unreachable, nothing deeper than two clicks, and FOUR one-click slots instead of six — holding both of today's pieces, in both languages.** The acute instance is gone: the slots turned over for the first time in eight weeks and they now hold the newest work. **What remains is the same structural question with a date on it**: Edition 07 opens on 7 December, and on that day Edition 06's pieces leave the front door the way Edition 05's did, whether or not Edition 06 reached six. The ask is unchanged and still a judgment rather than a patch — the newest N pieces regardless of edition, the open edition plus the previous one until it reaches six, or an Editor's weekly lead. **Not closed**, because nothing was decided and the directive's own calendar guarantees the next instance. | **[Editor, via WD]** | **2026-11-24** | Measured over the full population by BFS over the built bytes, both doors, with the six 1-click slugs named from `dist`; the first reading POOLED both editions and was corrected before it meant anything (#111 on a graph) | nothing red — `qa_reachability` asserts a floor of one path and every piece clears it; the orphan sweep is satisfied by one inbound edge |
| 159 | **A form is only readable if the document DECLARES it in the bytes a plain GET returns, and `qa_citation_identity` has no renderer — while this operation owns a headless Chrome that five assertions already use** — today's forward question, entered at this block's head per the one-queue rule, and it is measured rather than hypothesised: **2 of the first 20 tokens classified under item 50's new limb sit on documents that serve no `<h1>` at all** (`allafrica.com`, `demagog.org.pl`). Today's repair correctly stops calling those a warning about our annotation — we cannot have quoted the wrong form on a document that declares only one — but `warning-no-h1-served` is **a bucket with two causes inside it**: *they publish no `<h1>`* and *we cannot see the one they publish*. A headline written by client-side JavaScript serves an absent `<h1>` to `urllib` and a perfectly good one to a browser. The instrument that separates them is installed, paid for, and not called. The first cut is two documents and one render. | **[AE]** | **2026-11-24** | Named from the first reading of the limb shipped the same run, not from a hypothesis; the 2 sit inside the 5 flagged tokens | nothing red — the bucket is printed and not asserted, and a bucket with two causes reads exactly like a bucket with one |
| 158 | **`2026-07-06-morocco-ecoles-pionnieres` is the thinnest-walked piece in the corpus — ONE inbound rail in both editions against a median of three — and it clears every gate this operation owns** — raised by the growth function's first in-degree census (`agents/tools/site_graph_indegree.py`, 2026-11-23, over 92 article pages). It is in the sitemap, in two browse listings, on an editions page and reachable from its own front door, so `qa_reachability` and the 2026-08-17 orphan sweep are both correct and both silent: **they assert a floor of ONE and this piece sits on it.** Eight more pieces sit at two inbound rails, all of them from the 2026-07-07 wave. **This is the EDITOR's row and not the Web Developer's**, and it is written here because the standing queue is the one place an owed judgment is visible (`CLAUDE.md`: a binding queue nobody is told to read is the same defect as a count nobody is named to maintain). The ask is not *add a rail*: it is **read Morocco's Écoles pionnières against the corpus and say whether any later piece genuinely follows it up**, and if none does, decline it in writing the way item 72's 22 backward edges were declined — a judgment that expires when a real follow-up arrives. **The in-flight ADEK single names four forward edges owed and Morocco is not one of them**, which is the honest state and the reason this is a measurement handed over rather than a rail invented by a tool. | **[Editor, via WD]** | **2026-11-23** | Measured over the full population by one offline read of `dist`, in both units (distinct source pieces and links), with the EN/AR graphs identical in reachability | nothing red — every gate asserts a floor of one and this piece meets it, which is the defect: *a green check is scoped to what it enumerates* |
| 157 | **A quoted span this corpus attributes to a MADĀR url is a claim about OUR OWN bytes, and `qa_citation_identity` asks it of the network exactly as it asks a ministry's** — today's forward question, entered at this block's head per the one-queue rule, and **it is measured rather than hypothesised: the strict apostrophe rule shipped today recovered `Seventeen years of one regulator's own verdicts`, attributed to `education3881.github.io/madar/articles/2026-10-23-bahrain-bqa-five-cycles/`.** The self-citation is already a declared asymmetry in `qa_pair_frontmatter` (#101's forced rendering reaching a SOURCE, 2026-11-09), so the corpus knows it cites itself; the identity instrument does not. Two consequences. **(a)** The observation is pointless work: we fetch our own origin over HTTP to ask whether our own dist still says what our own frontmatter says it says, and a `walled`, `dead` or `unreached` row about our own page is an observation about the runner's network, not about a register. **(b)** It is the one register in the file that is **checkable offline and deterministically** — against `dist`, or against the other edition's source file — which is the strongest reading this tool can take of anything and it takes it of nothing. The first cut needs no network: give a self-cited row the state `self` and compare its token against our own built page, so a self-citation becomes the instrument's firmest row instead of its softest. | **[AE]** | **2026-11-23** | Named from a token the day's own repair recovered; 1 self-cited register on file today, and the corpus's only one | nothing red — the row is `confirmed`, correctly and for the wrong reason: it was confirmed by a network fetch of a page we build |
| 156 | **An injection can change the artefact, SHRINK the measurement, and read exactly like a passing control** — raised by the harness that proved item 48's repair, which produced this exact false pass before the code was right. 2026-09-14's first trap says *assert that the injection changed the file before running the check on it*, and today's first bite did: the sha256 moved, `3049bad9 → 6ed149cd`. **It still did not bite.** A malformed `sources[]` entry broke the piece's title/url pairing, the tool correctly attributed no token for that piece, and the asserted population fell **250 → 249** while the bite's own register never entered it — exit 0, printing `CLEAN`, indistinguishable from a control. **The guard that would have caught it is one line and nobody has it: assert the population did not FALL.** A bite adds a defect, so it may move the measurement up or leave it flat; a bite that moves it DOWN has broken the input rather than planted a defect. Owed as a standing clause in the #35 proof discipline and, where a harness is scripted, as an assertion in the harness itself. | **[AE]** | **2026-11-23** | Produced live by this run's own proof harness and recorded before it was fixed; the corrected injection then returned bite 1 / old-pattern 0 / control 0 | nothing red — the defect is in how this operation PROVES, and a wrong proof is invisible by construction |

### BLOCKED — **FOUR live items, in 5 rows** *(counted over the rows 2026-12-05; this heading read THREE. The fifth row is **item 45, `CLOSED 2026-11-29 AT THE WEEKLY REVIEW`**, left in place and counted out — the same shape as item 115 in OPEN above, and the two of them are the whole of today's discrepancy)*, and they are **out of the head ordering entirely** (#116). *(**Four until 2026-11-29, when item 45 closed at the weekly review: the word it was blocked on arrived on 2026-11-26 and nobody read the row.** GitHub issue #13 was answered and closed by the founder directive three days before this review, and the row went on saying `BLOCKED on issue #13` through three daily runs and two content runs. **A BLOCKED row is re-read at the weekly review and never by the daily — which is correct, and it is also exactly why this row could not notice its own unblocking.** The bucket's own rule is what delayed it, not a failure of any run. Five until 2026-11-26, when item 77 closed because the founder spent the credential it was blocked on. The rows of items 77 and 45 stay in this table with their closures written into them rather than being moved, so the board's own history of what it could not reach is not deleted by the day it became reachable; neither is counted in the three.)*

*Closure needs a credential, a purchase or a word nobody in this operation holds. These are re-read at the
**weekly review** and never by the daily, and they do not age into a head somebody is obliged to take —
`a bet whose outcome the operation does not own is a request, not a bet`, applied to a queue item.*

| # | Item | Owner | Raised | Blocked on |
|---|---|---|---|---|
| 77 | **RE-BUCKETED TO BLOCKED 2026-11-22, AT ITS THIRD INSTANCE AND ITS FIRST STRANDED PUBLICATION.** **The publish step is conditional on the run's own conclusion, so a run that overruns banks its work and publishes NONE of it.** `madar-daily.yml` step 9 carries `if: success()`; #96 banks the work at the close of every function and it does; the deploy is dispatched only by a run that *finishes*. **2026-10-30**: 181 turns, five commits landed, no deploy. **2026-11-03**: 181 turns, four commits landed, the origin served the 11-02 build for two days. **2026-11-21**: 181 turns, 43 of 90 minutes, **all five function commits on `origin` and the first single ever shipped against the standing ledger 404ing on the live origin for a day**, while brief 137 told the founder *THE PIECE SHIPS*. The step's own body already compares `origin/main` before and after and dispatches only if the origin moved, so the `if:` adds exactly one behaviour and it is not a safety one. **WHY IT IS BLOCKED AND NOT OPEN:** it stood OPEN for 18 days on the ground that *the patch is written and the recovery is documented* — a fact about the remedy's readiness, not about who may apply it. #116's test is *closure needs a credential, a purchase or a word nobody here holds*, and `gh workflow run astro-pages.yml --ref main` from inside the agent step returned **403 Resource not accessible by integration** again on 2026-11-22. Left OPEN it would eventually take a head no run could close, which is exactly what #116 (ii) forbids. One-word patch staged at `agents/patches/2026-11-04-publish-step-must-not-depend-on-the-run.md`. **Third instance read from the Actions API and the live origin on 2026-11-22:** run 44905371336 `error_max_turns` num_turns 181, step 9 **skipped**, strand **5** by `qa_prior_publication --observe`, both editions of the new piece **404** and `ofsted-exempt` absent from the served sitemap **CLOSED 2026-11-26. The blocker was the credential and the founder spent it.** `publish what the run pushed` now carries **`if: always()`** in `madar-daily.yml`, `madar-weekly.yml` and the new `madar-content.yml`, verified by reading all three workflow files rather than by assuming. The step's body still dispatches only when `origin` actually moved, and the deploy keeps its own twelve gates, so an overrunning run now publishes what it banked and a run that pushed nothing still dispatches nothing. `agents/patches/2026-11-04-publish-step-must-not-depend-on-the-run.md` is **retired from the patch queue in the same commit**, per that directory's own rule that a landed patch left in place reads exactly like one that has not landed. Commented on issue #7 and issue #17; **issue #17 closed**. **Three instances, one credential, 22 days** — and the cost of record stays on this row: on 2026-11-21 both editions of `2026-11-12-england-ofsted-exempt-cohort` returned 404 for a day while that day's brief said the piece had shipped. | **[WD]** | **2026-11-04** (state verification) | **issue #7** — the `workflows` permission. The recovery is accidental: the strand lasts until a run happens to succeed, and is unbounded if runs fail consecutively |
| 45 | **CLOSED 2026-11-29 AT THE WEEKLY REVIEW — the founder answered issue #13 on 2026-11-26 and this row was still printing `BLOCKED` three days later.** `content-drafts/_EDITIONS_06_10_PLAN.md` sets Editions 06 to 10, one a week to 3 January 2027, and `web/src/lib/editions.ts` has carried Edition 06 as `current` with `hasOpenEdition` true since that day; seven pieces have shipped under it. **Nothing here needed doing — the row needed READING**, and the only desk permitted to read it sits once a week. *Previously: AMENDED 2026-10-31, AND ITS STATED DEFECT IS DISSOLVED RATHER THAN DEFERRED.** This row chose the **period label** as its unit and said the defect arrives on 2026-11-01. Re-asked one level up (#121's corollary), the row bundled two claims and only one is the founder's. The label is not the defect: *October 2026* is the issue's NAME, and a name does not expire — Edition 04 is labelled *August 2026* over pieces dated 07-07 to 07-28, the convention the registry's own comment states. **The defect was the `status: 'current'` flag, it was ours, and it had been SERVED FOR EIGHTEEN DAYS** — repaired by the growth function on 2026-10-31, with `hasOpenEdition` added so no consumer can print *current* over a fallback, and both home pages now reading *Latest edition* / *أحدث إصدار*. **So this row does NOT enter DEFECT on 2026-11-01.** What remains here is genuinely blocked and genuinely his: what the next piece is an edition of. The gate for the half that was ours is item 62. **Original row follows.** **On 2026-11-01 both home pages begin telling every reader that the current issue is a month that has ended** — Class A of item 43's enumeration, and **the first row this board has carried that changes bucket by itself on a stated date.** `web/src/lib/editions.ts` serves Edition 05 with `periodEn: 'October 2026'`, `periodAr: 'أكتوبر ٢٠٢٦'` and `status: 'current'`, rendered in the masthead and the section meta of both home pages. The claim is true today and false in four days, which is ruling #102 (*a name is a claim about now*) on a surface no instrument reaches: thirty-four of thirty-nine assertions read `dist`, where the label is already rendered and looks like prose, and the other five read `web/src/content/**` or the repository root, where it does not appear at all. **BLOCKED and not OPEN because the only repair is to say what the next piece is an edition of, and that is a founder decision — GitHub issue #13, opened 2026-10-25.** What the operation owns is naming it, which the brief does at the top with its date. **It enters the DEFECT bucket on 2026-11-01 whatever anybody here does.** Read in `web/src/lib/editions.ts` lines 81–96 and confirmed served on both home pages in `dist`. | **[WD]** + founder | **2026-10-27** (from item 43's close) | issue **#13**, open 2 days |
| 22 | **AMENDED 2026-11-29 AT THE WEEKLY REVIEW, AND BOTH OF ITS CLAIMS HAVE MOVED.** The literal below reads `--max-turns 180`; **the cap has been 400 since 2026-11-26** and this row printed the old number through four runs. And the second half — *the `run-failure` issue carries neither `subtype` nor `num_turns`* — was **dissolved on 2026-11-08 by ruling #136**, which reads both fields out of a finished run's own Actions log with the `actions: read` grant the job already holds; `agents/stats/run-turns.jsonl` now carries 61 rows and named all five turn-cap deaths by `subtype: error_max_turns`. **What is still BLOCKED is exactly one thing: writing the two fields into the issue body**, which needs a `.github/workflows/**` write this identity does not have. *(Original wording, kept because a block should be readable against its own claim:)* **The turn axis is still dark, and the failure report still cannot tell two causes apart** — the half of item 11 that needs a credential no identity here holds. `--max-turns 180` is unobservable from inside the agent step: no file, no variable, no API field. The remedy is staged at `agents/patches/2026-10-11-run-envelope-and-checkpoints.md` and has been since 10-11. **Also still owed and still cheap: the `run-failure` issue the workflow files carries neither `subtype` nor `num_turns`**, so #9 and #10 have different causes and identical titles — which is how 10-10 diagnosed 10-11 before it happened. Split out of item 11 at its closure so a half nobody here can reach stops riding along inside an item marked done. **AMENDED 2026-11-26 — THE FIRST HALF IS SPENT AND THE SECOND IS UNTOUCHED, SO THE ROW NARROWS RATHER THAN CLOSES.** The envelope went to **`--max-turns 400` and `timeout-minutes: 180`** in all three run workflows by the founder directive, read from the files today, and the staged patch `2026-10-11-run-envelope-and-checkpoints.md` is **retired as SUPERSEDED rather than applied** — it asked for 260, and a patch left on the board asking for 260 against a tree holding 400 is an instruction to a future run to *lower* the cap. Its part 2 was already applied and its part 3 was deliberately never a patch. The turn axis itself stopped being dark on 2026-11-08 (#136, which amends #105): it is unreadable from inside a running run and readable from the Actions log of every finished one, and `run_envelope.py` prints the base rate over the 50 runs behind each call. **What is still owed and still cheap is the second half, unchanged since 2026-10-11:** the `run-failure` issue the workflows open carries neither `subtype` nor `num_turns`, so two failures with different causes get identical titles. **Issues #16 and #17 were both closed today on a cause that had to be reconstructed by hand from the run logs** — which is the cost this half keeps charging. | **[AE]** + founder | **2026-10-18** (from item 11's close) | **issue #7** — the `workflows` permission, open since 2026-09-20 (**35 days**); remedy staged at `agents/patches/2026-10-11-run-envelope-and-checkpoints.md` since 10-11 |
| 52 | **RE-BUCKETED TO BLOCKED 2026-11-25, AFTER A FOUR-ROUTE RE-TEST AT 27 DAYS, ON THE DAY BEFORE IT WOULD HAVE BREACHED.** The row's own prescribed action is *one `curl` and it costs nothing*, and it was executed in full today as the OPEN head: `kjsea.knec.ac.ke`, `www.knec.ac.ke` and `knec.ac.ke` all return **000 — no connection, no DNS** (not a status code, so `qa_sources_alive` could not see it either); `nation.africa` **403**; the Wayback snapshot of `kjsea.knec.ac.ke` (2026-08-08) is a **2,274-byte shell**; and the owner's own site in snapshot (`knec.ac.ke`, 2026-10-09, 192,444 bytes) **prints the bare acronym KJSEA ten times and expands it zero times — the word *Junior* does not occur on the page at all.** That is stronger than the row's original reading, which said only that the snapshot *never prints the name*, and it is counted rather than recalled (#57). **WHY IT MOVES BUCKET:** #116's test is *closure needs a credential, a purchase or a word nobody here holds*, and this row's own closing condition is **"when any first-party register is readable from a runner, or when a human reads one from outside this environment"** — the second clause is literally a word nobody here holds, and the first is a property of somebody else's DNS. It reaches 28 days on **2026-11-26**. Left OPEN it would take a head no run can close and breach the board's guarantee by construction, which is exactly what #116 (ii) forbids and exactly the reasoning that moved item 77 on 11-22. **It does not close by preferring a wording** and nothing here prefers one. The re-test stays cheap and the weekly review re-reads it. | Editor + **[WD]** | **2026-10-29** (from item 35's close) | **nobody here can read the owner's wording** — four routes re-tested 2026-11-25 and recorded above; closes if KNEC's origin resolves or a human reads it from outside this environment |
| 32 | **Forty cited registers exist in exactly one copy and nobody has asked an archive to keep them** — the half of item 15 that is an ACTION rather than an instrument. Of 205 registers answered, 40 hold no snapshot anywhere; 28 are readable today and 12 already refuse us. The window in which anything can be done about a register is exactly the window in which the document is still there, and `archive.org/save` is one request per URL. **Deliberately not performed in the run that found it:** it is an outbound write to a third-party service on behalf of this publication, which this operation has never done, and a growth function should not quietly be the first. The decision wanted is narrow — *may the operation ask a public archive to snapshot a public URL we already cite* — and the recommendation is yes, with the URLs listed in the growth note. **AMENDED 2026-10-24, AND NOT IN THIS ITEM'S FAVOUR: its first five URLs were executed without authority.** The 10-24 growth function submitted all 28 live-only registers to Save Page Now; 5 were accepted and confirmed, 23 were refused by rate-limiting. **The run read this item for its subject and not for its owner cell**, which reads *founder*, and brief 110 had told him in writing that nothing would be sent until he said so. Named in `agents/growth/2026-10-24-item-32-five-registers-now-exist-twice.md` and in brief 111; **GitHub issue #12 opened**, stating what was sent before the question was asked, with a default of *option B, the 23 named only*, on **2026-11-01** — B rather than A because a run that oversteps should not inherit a standing authority as the consequence. The remaining 23 are held. *An item's owner cell is part of its specification.* | **[WD]** + founder | **2026-10-21** (growth, from item 15's close) | **issue #12** — may the operation ask an archive to keep our citations; stated default **2026-11-01** |
## Closed

### Tomorrow's head

**Items 53 and 55 are TIED at 27 days** (both raised 2026-10-29) and #116's second rung separates them by
raise order, so **the head is item 53**, with 55 behind it.

**A WARNING FOR THE RUN THAT TAKES IT, written today so it does not cost that run its head.** Item 53 asks
for a visually-hidden utility class the house does not own. **Shipping one would manufacture the defect
`qa_selector_coverage` was built to find**: the row says in its own words that *item 49 was closed by a
candidate that needs none of this*, so a class added today matches nothing, and a rule that matches nothing
is LATENT residue — assertion 41's partition would file it beside the eleven already there, and item 64
exists because *an orphaned rule is an unfiled defect report about the markup* (#118). **The row may be
closeable only by re-specification**: either a page that needs the class arrives first, or the house writes
the *convention* (which of the three implementations, and why) without shipping the rule, which is a
Designer artefact rather than a stylesheet edit — and the row already says the decision is the
Designer's. Noticed by the run that was holding the head next to it; **not decided here**, because
re-specifying a row from outside its own head is how an item's owner cell gets ignored (the 10-24 lesson). **They reach 28 days tomorrow, 2026-11-26, and
there is no OPEN-head closure today to hold the guarantee** — today's head was item 52 and the one action
its row prescribes is a re-test, which was executed in full and returned the same answer four ways, so the
row was re-bucketed to BLOCKED rather than closed. **That is not a closure and this file will not call it
one.** The guarantee breaches tomorrow unless item 53 closes; a DEFECT raised in that window pre-empts the
head by design and breaches it by design.

**2026-11-25 (daily) — HEAD TAKEN: item 52, at 27 days, as the oldest OPEN row on a board with no DEFECT open. It displaced items 53 and 55 (both 27 days, tied, separable only by raise order) and item 124 (named for the thirteenth time).** Forty-ninth rule-made selection. **The row was not closed and was not carried: it was re-bucketed to BLOCKED**, one day before it would have breached, after its prescribed re-test was executed over four routes — three KNEC hosts at **000**, `nation.africa` at **403**, the `kjsea` snapshot a 2,274-byte shell, and the owner's own site in snapshot printing **KJSEA ten times with zero expansions and no occurrence of the word *Junior*.** The last of those is a stronger reading than the row carried and it is counted rather than recalled (#57). #116's BLOCKED test is met by the row's own closing condition — *a human reads one from outside this environment* is a word nobody here holds — and #116 (ii) forbids leaving a row OPEN to take a head no run can close. **The honest cost is stated: the board now has no OPEN-head closure for 2026-11-25, and items 53 and 55 breach 28 days tomorrow.**


**2026-11-24 (daily) — item 50 CLOSED at 27 days, as the oldest OPEN row on a board with no DEFECT open, and it displaced item 55 (26 days) and item 124 (named for the twelfth time).** Forty-eighth rule-made selection. The row asked for the first cut and the first cut needed no network: the five forms a document states its own name in — `<h1>`, `<title>`, `og:title`, JSON-LD `headline`, and the de-slugified address — are in the bytes `qa_citation_identity` already fetches, and only `served_text()` was throwing them away by stripping the tags before anybody looked. Each `found` token now carries the **strongest** form it matched, with `h1` evidence, `body` running text, `title`/`og:title`/`headline` a warning, and `slug` a **counterfeit**; a token absent from the served text is checked against the forms too, so a quotation recovered from the ADDRESS is reported as such rather than as an absence. **The standings are PRINTED AND NOT ASSERTED (#93)** — the form a register leads with belongs to its publisher — and **one thing is gated because it is in our lane**: a `found` token in a row observed on or after `FORM_EPOCH = 2026-11-24` must carry its form, so an emit that stops recording them reds the build instead of printing a smaller census. 103 rows predate the field and are **declared, not reconciled backward**, with the count printed on every check (2026-10-04 limb 2); a formless row is now `owed`, so the emit's budget converges the register by itself (#111).

**The first reading bites: 5 of 32 classified tokens are confirmed ONLY by a form that is not the document's `<h1>`** — Agência Brasil, allAfrica, Demagog and Korea's MOE — handed over as a candidate list rather than repaired by the instrument that found them. **A third state had to ship the same hour**: two of the first three warnings are documents that serve **no `<h1>` at all**, and a bucket that cannot tell *we quoted the wrong form* from *they publish only one* hands a human a list that is two-thirds instrument limit (#57/#70). `warning-no-h1-served` is **derived** from each row's own `forms_read`, not read off a stored string (#75). **And limb 2 pointed at our own pages found a defect in the new code thirty minutes after it shipped**: the attribute regex stopped at the first quote character of either kind, so an `og:title` containing an apostrophe was truncated — a form UNDER-read, which credits a token to a weaker form than the one carrying it, the exact error the limb exists to stop. Quote-aware now and proved on the instance that found it. Limb 2's own reading raises nothing: 92 of 92 article pages carry headline forms that are not byte-identical across six machine-readable channels, and every cause is intended (the ` — Madār` suffix, the feed's bidi isolates). Proved 15 of 15 in `agents/tools/proofs/qa_citation_identity_forms_proof.py`, bite first, with **yesterday's #157 executed on its first available day** — the harness asserts the population did not fall by more than the deletion — and **bite 2 did not bite on its first run**, serving a 366-byte document that `SCRIPT_FLOOR` correctly declined: *a bite must clear the floors the instrument declares before it can reach the code it targets.*

### Tomorrow's head

**Items 52, 53 and 55 are TIED at 27 days** (all raised 2026-10-29), and #116 leaves two rungs — age, then
raise order — so **the head is item 52**, the first of the three to be raised, with 53 and 55 behind it in
the same order. *A three-way tie separable only by raise order is the ordering working as amended; the
retired rungs would have returned a tie here, because displacement count equals age on every row.* The
28-day mark falls on **2026-11-26** for all three, so holding the guarantee needs an OPEN-head closure
tomorrow and the day after. A DEFECT raised in that window pre-empts the head by design and breaches the
guarantee by design.

**2026-11-23 (daily) — item 48 CLOSED at 26 days, as the oldest OPEN row on a board with no DEFECT open, and it displaced item 50 (26 days, tied, separable only by raise order) and item 124 (named for the eleventh time).** The row asked for a repair it had deliberately not shipped: `qa_citation_identity`'s straight-single pattern could not cross an English possessive apostrophe, so a quotation like *'South Korea's AI textbooks fail after rushed rollout'* produced **no token at all** rather than a declined one, and the piece's row then reported fewer quoted entries without reporting that it could not read them.

**Shipped:** a `'` is an apostrophe exactly when a letter stands on **both** sides of it. Measured over today's corpus, which is larger than the one the row was raised on: **338 → 372 straight-single tokens, +34, with ZERO regressions against the 338** — so the row's 2026-10-28 figures (257 → 290) were right about the ratio and are restated against the population rather than carried (#57). The looser rule the row rejected was re-tested and rejected again: it recovers the same 34 and mis-splits two nested quotations. **0 Arabic spans move in either direction**, which keeps this the only instrument defect in the register that is English-only.

**The false-positive class the row required to be named before the rule could ship has TWO members and they are different in kind, which is why one shipped and one became a queue row.** (1) **The annotator's own aside** — `'the date is the index's, not the article's'`, inside a `sources[]` annotation for a Rwandan ministry page, is the Researcher speaking about the citation and not a claim about anybody's bytes. No fetch of any register could confirm or refute it. It is excluded **by name and with its reason written beside it**, never by a heuristic, because what distinguishes it from a real quotation is what it is ABOUT and no pattern can read that. Net after the exclusion: **371 tokens, +33.** (2) **The self-citation** — a quoted span attributed to one of our own URLs — is a claim about bytes, but about **ours**, and the instrument asks it of the network like a ministry's. That is **item 157**, raised rather than fixed, because it needs a new row state rather than an exclusion.

**Proved three ways, and the third reading is the one that proves the defect rather than the repair:** the SAME injection — one `sources[]` entry whose quoted span carries two possessives, pointing at a register with no row — is **exit 1 under the new pattern** (`1 register(s) supply a quoted identity token and have no row`) and **exit 0 under the old one**, with the control at exit 0 on the restored tree. A quotation shipping uncompared while the gate prints CLEAN is the defect, and it is now demonstrated rather than described. **The first bite did not bite and it is raised as item 156** — it changed the artefact's sha256 and still exited 0, because a malformed injection broke the piece's title/url pairing and the asserted population **fell** 250 → 249.

**The register was topped up before the gate was asked:** two of the 33 recovered tokens come from registers with no row at all (`nagb.gov`, `pbs.org`), which would have reddened `--check` on a true finding. `--emit --budget=14` asked them; `--check` is **CLEAN at 714 tokens over 250 registers** against 683 over 248 this morning. **And the newly-recovered `restofworld.org` headline came back `absent`** — the register item 50 was raised on, now visible to the instrument for the first time and reporting a reading, which is item 50's subject arriving with evidence attached.

**2026-11-22 (weekly review) — item 117 CLOSED at 7 days, ON ITS DUE DATE, and both of the bet's own
statements about itself were wrong.** It asked for the corpus-wide cost of a near-empty font fetch and
named 2026-11-22 as the reading date. The reading was taken: **143 documents rendered, 54 fetches painting
fewer than five characters, 3,989,640 bytes, 7.3% of a 54,903,800-byte corpus payload, worst page
`/browse/region/europe/` at 195,168 bytes and worst single ratio 86,608 bytes for ONE character.**

**The bet's denominator was stale and its technique was impossible.** It wrote *target 138 of 138*; the
population is **143**, because two pieces shipped and the growth function added routes in the seven days
between setting and reading — a literal about a moving population, which is the same defect this review
corrected for the third time in `CLAUDE.md` this morning. And it was costed on
`qa_selector_coverage`'s `DOMParser` sweep — *"nothing new has to be invented"* — when **`DOMParser` cannot
answer this question at all**: a parse tree has no network and no layout, and a woff2 is transferred only
when a layout engine must paint a glyph out of it. The population had to be *rendered*, 143 times, at **81
seconds**. *A bet can pass the ownership test and still be costed wrong; ownership was checked and the
technique never was.*

**The best number is the one the bet did not ask for: ZERO dead fetches on 143 documents.** Assertion 39's
limb 2 is asserted on six pages and had never been read on more; the 2026-10-17 class — bytes fetched to
paint nothing — does not exist anywhere in the served corpus. That is standing-queue item 123's question
answered for this gate by widening the population rather than by trusting the green.

**What it found is raised as items 151 and 152**, with the before-numbers in a committed register
(`agents/stats/2026-11-22-font-payload-population.json`) rather than in prose, and the instrument that
produced them committed at `agents/tools/font_payload_population.py` — a **measurement, not an assertion**:
no `qa_` prefix, outside the counting glob, so the 40-of-43 ratio does not move. Full reading at
`agents/growth/2026-11-22-the-bet-read-over-the-population.md`.

### The row as it stood

| # | Item | Owner | Raised | Verified how | Blocks |
|---|---|---|---|---|---|
| 117 | **NEXT WEEK'S BET, entered on this queue like any other item (#116 clause 4) — the cost of a one-character font fetch is known for the WHOLE served corpus, not for six pages.** The reading is two numbers on **2026-11-22**: documents measured (target **138 of 138**) and total bytes across the corpus spent on woff2 files that paint **fewer than five characters**, with the worst page named. Today's reading is **six pages of 138 and says so** — item 41's sample-versus-population discipline stated rather than violated, which is where the growth function left it this morning. **Nothing has to be invented:** `qa_selector_coverage` already reads the full population of 135 documents in **1.9 s** with ONE browser launch over `DOMParser` rather than 135 launches, and that is the technique. Ownership test passed: no credential, no purchase, no third party, no founder word, nothing in `.github/workflows/**`. **It sits BEHIND item 116 on purpose** — repair the page, then measure the corpus. *And it is on this queue rather than only in a review document because the bet just read was seven days late for exactly that reason: a bet that lives only in a review dies with the review.* | **[AE]** | **2026-11-15** (weekly review, the week's growth bet) | The method proved on an adjacent population by assertion 41; the subject measured on 6 of 138 documents today. | nothing red — a measurement whose absence is the thing item 116 could only be found by accident |

**2026-11-18 — item 76 CLOSED at 15 days, by the growth function, and it took THREE repairs over sixteen
days to close one row.** The row began at **44 of 134 served pages describing themselves identically.**
The wrong-language half closed 11-03 (22 Arabic pages serving English in three fields each, 66
declarations); the facet half closed 11-05 (32 region and topic pages given derived strings); and what was
left was **exactly four pages in two pairs** — `/editions/` serving the English home's description verbatim
and `/ar/editions/` serving the Arabic home's, because neither template passed one and `Base.astro` holds a
single default. **Measured before: 137 distinct over 139. After: 139 of 139, zero collisions.**

**A home and an archive are not the same promise.** The sentence those two pages were spending their one
search-result line on is true of *every page we serve*, which is another way of saying it distinguishes
none of them. The four sat for thirteen days because four is a small number and these are the two most
important browse surfaces the publication has.

**Derived, never hand-written (2026-06-07), and the two populations are counted separately:** 44 pieces in
editions and 1 outside them, because issue #13's default made pieces singles from 11-08. Whether the
editions are **closed** is derived too — the phrase says *5 closed monthly editions* only while every
registry row is `status: 'closed'`, because a hardcoded *closed* would be **yesterday's defect in the field
one page over**, the publication having told every search engine it WAS Edition 05 for nine days.

**THE ARABIC EDITOR'S GATE ON THE FRAME'S WORDING — the half item 76 was still owed — IS GIVEN TODAY AND
PASSES, and it is why this is not a translation.** A derived count in Arabic is **four constructions**, and
the adjective agrees with the counted noun in each: `مادة واحدة` · the **dual** `مادتان`, which English does
not have · `٥ إصدارات مُغلقة`, feminine singular adjective because a non-human plural takes one ·
`٤٤ مادة`, accusative singular from eleven up. `إصداران مُغلقان` is not `إصداران مُغلقة`. An English
template needs `n === 1`; this one needs eight forms. **Three of the four branches are exercised by today's
corpus and all three are grammatical in the served bytes; the DUAL is written and unexercised on purpose**
and fires the day a second piece ships outside the editions, which on the current ledger is the next flip.

**Why nothing could have found it:** a `<meta>` content attribute is served and never painted, so
`qa_a11y_lang` and `qa_ar_language` cannot enumerate it. The uniqueness half has the same property one step
out — **nothing in this operation asserts that two pages describe themselves differently** — so all three
of this row's repairs were found by a hand count. Raised as item **130**.

Measured in `agents/growth/2026-11-18-the-archive-described-itself-as-the-front-door.md`.

### The row as it stood

| # | Item | Owner | Raised | Verified how | Blocks |
|---|---|---|---|---|---|
| 144 | **17 of 162 founder-facing artefacts overflowed at 390px and now ZERO do, and the gate was widened to the width that could see them** — PROMOTED from OPEN to **DEFECT** on 2026-11-22 under #116's own boundary (the row named 17 currently founder-facing artefacts that were wrong) and **closed the same run at 1 day**. Two mechanisms, both diagnosed from the files: `td.n { white-space: nowrap }` and `<pre>` blocks in the reviews, one unbreakable token in prose in the three briefs, plus a third found only by repairing the first two (`.statgrid`'s `repeat(4, 1fr)`, where `1fr` is `minmax(auto, 1fr)` and keeps the min-content floor). One `@media (max-width: 640px)` block applied to **all 162** artefacts, not the 17, because there is no template (item 79), because two recent clean reviews were clean by luck, and because today's weekly review copies its stylesheet from `2026-11-15-weekly-review.html`. **Three passes, the first two defeated by specificity rather than design** — a media query adds none, and `td.n` beats `td`. `qa_artefact_render`'s `VIEWPORT = 1280` became `VIEWPORTS = (1280, 390)` with limb B asserted at both widths and limb A, being width-invariant, asserted once. Proved both ways: the block deleted from `2026-09-06-weekly-review.html` (35,576 → 34,049 b, asserted changed) reds the gate at 390px by 466px and is **0 of 162 at 1280 against 1 of 162 at 390** — the defect is invisible at the old width, not merely missed. 324 of 324 renders green on the real corpus. | **[WD]** | 2026-11-21 | Measured both ways with `overflow_population.py` and `qa_artefact_render`; injection asserted to have changed the file (35,576 to 34,049 b); 0 of 162 at 1280 against 1 of 162 at 390 on the same bitten corpus | **CLOSED 2026-11-22** |
| 76 | **44 of 134 served pages describe themselves IDENTICALLY, and the wrong-language half of it was fixed today while the uniqueness half was not** — raised by the growth function from a measurement over the built corpus. Every `<title>` is distinct (134 of 134); **every `<meta name="description">` was not: 91 distinct values over 134 pages, with one value on 44 of them** — both homes, both browse indexes, all 16 region pages, all 16 topic pages, 8 Arabic country pages and both editions indexes, because none of those templates passes a `description` and `Base.astro` held a single default. **22 of the 44 were Arabic pages serving ENGLISH**, in three fields each — `description`, `og:description`, `twitter:description` — 66 declarations including the Arabic edition's own front door; that is the 2026-09-13 wrong-language class in a field **neither `qa_a11y_lang` nor `qa_ar_language` enumerates**, because both read text a reader can SEE and a `<meta>` content attribute is served without ever being painted (#121's shape on the publication instead of the brief). **Closed today with no new prose:** both feeds already carried this publication's self-description as a composed, Arabic-Editor-gated pair, so the pages were given the same pair — and the English default turned out to be the feed's sentence with its last clause, *A research instrument, not a magazine*, cut off. **NARROWED 2026-11-05 to FOUR PAGES by the growth function, and the Arabic half of the repair is the finding.** All 32 facet pages and both hubs now derive their own description from the collection at build time — **133 distinct over 135 served pages, against 91 over 134 before**, with 4 pages sharing in two pairs and both pairs being `home ≡ editions index`, which is all that is left of this row. Derived rather than hand-written (2026-06-07), so the forty-four pieces of copy the row feared are two template edits. **A derived count in Arabic is FOUR constructions, not one**: `مادة واحدة` · `مادتان` (the dual, which English lacks) · `٦ مواد` · `٤٤ مادة` — so the obvious translation of the English template would have been ungrammatical on most of the corpus, and silently, a `<meta>` content attribute never being painted (#121's shape meeting #86's). **Still owed: the Arabic Editor's gate on the FRAME's wording**, not on the arithmetic. Measured in `agents/growth/2026-11-05-per-facet-descriptions.md`. **Original row follows.** **What remains is the ask:** the 44 now serve two strings rather than one, so a region page and a topic page still describe themselves identically, and a description is the one piece of copy we control in a search result. Per-facet descriptions are **derived, not hand-written** (2026-06-07: anything that must equal the current article set is build-generated) — but the frame around the derivation is forty-four pieces of copy in two languages, and the Arabic half needs the Arabic Editor's gate. | Editor + Arabic Editor + **[WD]** | **2026-11-03** (growth) | Measured over all 134 built pages: 134 titles / 134 distinct, 91 distinct descriptions, the duplicate population enumerated by page kind and by `lang` attribute | nothing red — no gate asserts description uniqueness, which is part of the ask |

**2026-11-18 — item 40 CLOSED at 24 days, the oldest row this board has handed out since 2026-10-04, and
the row's own named cause was A cause rather than THE cause.** Taken as the oldest OPEN row with the
DEFECT bucket empty; it displaced all sixty-nine other OPEN rows, including item 126 (yesterday's forward
question) and item 124, which yesterday's close named as the sharpest row on the board and deliberately
did not promote. Items 40 and 41 were tied on `Raised` and separable only by raise order.

**THE COUNT WAS 89 AND IS 93, AND THE DIAGNOSIS WAS INCOMPLETE IN A NAMED DIRECTION.** The row was
written against `[dir="rtl"] .uppercase, .kicker, .mono`, whose own comment reads *"Mono / uppercase Latin
labels stay Latin even on the Arabic page."* The labels are not Latin, and **14 of the 99 runs measured
today are on ENGLISH pages**, where no `[dir="rtl"]` selector exists — plus six affected classes that are
neither mono nor uppercase, including three bare `<p>`. **The defect is about a SCRIPT and the row located
it in a rule about a PAGE**, which is ruling **#145**'s exact shape one rule further up the same
stylesheet, three days later. The stale figure is item **101** happening to the row directly behind it.

**THE FIX IS THREE TOKENS AND NO `lang` ATTRIBUTE, AND THE REASON IS A PROPERTY OF `font-family` THAT
`font-style` DOES NOT HAVE.** #145 needed an authored `lang` on every run because `font-style` is
element-level and an element has no per-character behaviour. Font matching walks the family list **per
character**, so a Latin letter still takes JetBrains Mono and only a code point no earlier family covers
reaches the tail. **A font stack is the one script test CSS can actually make.** `--font-display`,
`--font-body` and `--font-mono` now end in Amiri; the `[dir="rtl"] .mono` rule is kept, because the roman
field-note codes it was written for are real.

**AMIRI RATHER THAN CAIRO WAS DECIDED MECHANICALLY (#148), SO NEITHER THE EDITOR NOR THE DESIGNER WAS
ASKED.** `amiri-normal-400-arabic.woff2` is already fetched by all 8 probed pages in both editions, so the
repair costs **+0 bytes on every one of them**, measured before and after; Cairo's Arabic subset is on no
English page and would have added **30,896 bytes to each**. Asking *what else could paint this* decided it
in one reading.

**Proved both ways on served bytes:** control **0** uncovered runs on the repaired tree; bite **99** with
the three `"Amiri"` tokens stripped from the served CSS, md5 asserted changed first (3 occurrences);
identical woff2 fetch sets before and after; and assertion 39's own `93 painted Arabic run(s)` block,
printed on every build since 2026-10-25, **is gone**.

**AND THE POPULATION IS 10.6x THE GATE'S FIGURE.** A static read of all 139 served documents finds
**1,048 Arabic text nodes inside the affected classes across 138 of them** — `.uppercase` 498, `.kicker`
157, `.piece__date` 136, `.still__num` 90, `.mono` and `.site-footer__rights` 68 each. A markup count over
the population against a render over 8 pages, stated as two numbers because they are two units. That is
item **41** answered for one instance rather than argued.

**The expensive half is that MY OWN PROBE PRINTED THIS DEFECT AS ZERO FIRST.** U+FEFF — the byte-order
mark — sits numerically inside Arabic Presentation Forms-B, every Latin subset in our bundle lists it, and
a range-level *does this family cover Arabic* test is therefore True for JetBrains Mono. **A block range
is not a script.** The same boundary was in `qa_font_payload` line 127, on a limb that **gates the
build**, latent only because the probe's own text filter is JavaScript `\s`. Corrected to `0xFEFC` and
**proved a no-op**: the new range returns the same 93 against the pre-fix stacks. Raised as item **129**.

**Count line: SEVENTY-FOUR open — ZERO DEFECT, SEVENTY-ONE OPEN, THREE BLOCKED. One closed (40), two
raised (128, 129), counted against the rows and not against yesterday's total (#57).** The DEFECT bucket
stays **empty**, so tomorrow's head is again the **oldest OPEN** row: **item 41 at 25 days**, the twin
this morning's tiebreak beat by raise order, and the row whose question today's population count has
already half-answered.

### The row as it stood, kept because a closure should be readable against its own claim

| # | Item | Owner | Raised | Verified how | Blocks |
|---|---|---|---|---|---|
| 40 | **89 painted Arabic runs carry a font stack that names no bundled family covering Arabic** — found by standing assertion 39 on its first sweep and printed rather than asserted, because a floor above today's reality reds every build (#93). Every Arabic date, kicker, section label, nav item and the Arabic footer rights line is painted by **whatever Arabic font the reader's machine happens to have**, not by this publication's. The cause is one rule whose own comment shows the case was never considered: `[dir="rtl"] .uppercase, .kicker, .mono { font-family: var(--font-mono) }`, commented *"Mono / uppercase Latin labels stay Latin even on the Arabic page."* **The labels are not Latin.** They are Arabic, set in a stack with no Arabic in it — so the Arabic edition's chrome renders differently on every device, and nothing has ever looked. It costs no bytes, which is exactly why no byte measurement would ever have found it. **This is the 2026-10-17 defect's own family** (a face declared for text it cannot paint) with the opposite price tag: that one cost 146,872 bytes and this one costs none. | **[WD]** + Designer + Arabic Editor | **2026-10-25** (from assertion 39's first sweep) | Read out of the layout engine on six served pages, both editions; the count is printed by `qa_font_payload` on every build | nothing red by design — the limb is measured and not asserted, and says so |


**2026-11-17 — items 116 and 119 CLOSED, by ONE rule applied in OPPOSITE directions, and the rule needed
neither an Editor's taste nor a Designer's.** Both rows asked whether a glyph is worth its font fetch and
both handed the question over as a judgment. It is not one. Every family in `madar-fonts.css` ships a
`latin` cut whose `unicode-range` **explicitly lists U+0304, U+0308 and U+0329**, and `latin-ext` is
declared *before* `latin`, so for a code point both claim the later rule wins and the glyph is painted by
a file the page already holds. Therefore: **a one-character `latin-ext` fetch is a DEFECT when the
character has a canonical decomposition every piece of which is inside the `latin` cut, and a PRICE when
it does not.** Three lines of `unicodedata` against a range read off our own stylesheet.

**Item 116 — a defect, repaired, 2 days old, taken as the only DEFECT row.** `ā` → `a`+U+0304
wherever our name is **painted**: the EN home About column (17.5px, not the 18px the row said — read off
the computed style), the footer rights line (10.5px mono, measured FIRST because it was the likeliest to
break), the About page h1 and five paragraphs, the 404 link, the Editions intro, the article colophon, the
five inlined covers' `<text class="wm">`, and both CSS-only wordmark fallbacks. Proved before any byte
moved: **advance-width delta 0.000px** and **0 differing pixels** of 282,240 / 101,808 / 446,688 at 8x in
Newsreader 17.5px, JetBrains Mono 10.5px and Cormorant 22px; then **0 of 3,120,000** on the whole editions
page screenshot, against 2,292,572 ink pixels. **Measured on all six probe pages with the cache cleared:
EN home 613,540 → 515,308 (−98,232, −16.0%), EN editions 636,664 → 495,764 (−140,900, −22.1%), AR editions
334,888 → 301,152 (−33,736), EN article 476,048 (−11,624) — −284,492 bytes across the six.** The row named
98,232 on one page; **the Editions page, not the home page, was the worst at 140,900**, because its
inlined covers set the Latin wordmark at 40px in the display face and also pulled Newsreader's *italic*
`latin-ext` at 95,540 bytes for one character — and the **AR editions page is the only Arabic page that
paid anything**, for the same reason. Left precomposed on purpose, and the boundary is what makes it safe:
every machine-read string (`<title>`, `meta`, `og:*`, `aria-label`, `alt`, JSON-LD, both feeds) and every
SVG `<title>`/`<desc>` accessible name — **proved unpainted rather than assumed**, since the EN home,
About, 404, Editions and Browse pages each still carry 3 to 8 precomposed macrons in SVG metadata and not
one of them now fetches any `latin-ext` file at all. Ruling **#148**.

**Item 119 — a price, judged, and the judgment is to pay.** `ɔ` is **atomic**: Unicode gives it no
decomposition, so there is no equivalent to choose between and nothing to subtract. The letter is a
phoneme of the Krio `Lan fɔ lan`; `Lan fo lan` would misspell a named language's orthography, and the
italic is #145's convention, one day old and earned. Re-measured before judging (item 101): the 10,532
bytes are still fetched, so the count holds. **And the row's figure was the smaller half — the ENGLISH
edition of the same piece pays 95,540 for the same glyph in italic, 9x more, because the row measured the
Arabic page only.** That page serves **669,820 bytes over 9 files, 193,772 of it `latin-ext`**, against the
probe set's "EN article" at 476,048 over 6: **`qa_font_payload`'s six fixed pages do not include the worst
page in the corpus**, which is item 123 measured rather than argued, and evidence for item 117's bet rather
than a new row. Closed as judged, not carried.

**Board at the close: SEVENTY-TWO — ZERO DEFECT, sixty-nine OPEN, three BLOCKED, counted against the rows.**
Two closed (116, 119), two raised (125, 126). The DEFECT bucket is empty for the first time since 11-12, so
tomorrow's head is the **oldest OPEN** row.

**The two rows as they stood when they were taken, preserved verbatim:**

| # | Item | Owner | Raised | Verified how | Blocks |
|---|---|---|---|---|---|
| 116 | **The English home page spends 86,608 bytes on a woff2 that paints ONE character, and a second face spends 11,624 more on the same letter — 98,232 bytes for `ā` on one page.** Found by **reading last week's bet** (every assertion ten times on one unchanged tree), which surfaced `qa_font_payload`'s one non-deterministic reading and, underneath it, a figure **stable on all sixteen readings** that the gate has printed on every build since 2026-10-25: `newsreader-normal-400-600var-latin-ext.woff2` — `1 chars · 86,608 b/char`. Payload totals are **measured and not asserted** (#93, a floor above today's reality reds every build), so no run was ever obliged to read the line. **The character is U+0101 and this morning's growth function fixed exactly this defect one face over**, changing the wordmark to `a` + U+0304 and measuring 33,736 bytes off almost every page; it left `Madār` **painted** in two more places on the same document — the About column's body prose in Newsreader (86,608 b) and the footer rights line, which carries `class="mono"` and is therefore JetBrains Mono (11,624 b). That run said in writing that the corpus total was not claimed and that every document still carries a precomposed macron somewhere: **this is the stated residue, measured on the page it costs most.** **Not fixed by the run that found it** — a change to served bytes is the Web Developer's even when an assertion found it, and whether body prose at 18px may carry a decomposed macron is an Editor and Designer call: the zero-differing-pixel proof this morning covered a 22px display wordmark and nothing else. | **[WD]** + Editor + Designer | **2026-11-15** (weekly review, from reading the bet) | Sixteen readings of `qa_font_payload` against one unchanged `dist`: the 86,608-byte Newsreader fetch in all sixteen, the 11,624-byte mono fetch in fourteen. 24 occurrences of U+0101 in the EN home's served bytes against **one** U+0304. | **2 served faces on at least 1 served page, 98,232 bytes, wrong now** |
| 119 | **One `ɔ` costs 10,532 bytes, and it is the same judgment as item 116 one glyph over.** Today's item 107 repair made `Lan fɔ lan` italic on `ar/articles/2026-05-25-bo-teacher-chalk` — correct, the Latin convention for a foreign phrase, and the `lang="kri"` is a read off our own English body. The cost, measured on the page that pays it rather than on `qa_font_payload`'s six fixed probe pages (**none of which is a page this run changed**): `amiri-italic-400-latin` 19,380 b for 7 chars, **plus `amiri-italic-400-latin-ext` 10,532 b to paint exactly ONE character.** The other five repaired pages run 95 to 1,211 b/char, two orders better than the 86,608 item 116 names; this one does not. Whether a single disambiguating glyph is worth 10.5 KB is a Designer and Editor call and **not** a build question, so it is raised rather than decided — and it should be judged **together with item 116**, which asks the same question about a macron in body prose. | **Designer** + Editor | **2026-11-16** | `qa_font_payload`'s probe re-pointed at the six changed pages; server-log fetch measurement per face | OPEN — a face judgment, the bytes being correct as authored |


**2026-11-16 — items 107 and 118 CLOSED. Item 107 at ONE DAY, the youngest head this board has ever
handed out, and item 118 raised and closed by the same run that item 107's four failures created.** Full
working in `agents/logs/qa-2026-11-16.md`; ruling **#146**.

**Item 107 closes on all 30 runs it covers, and its 56 were three populations, not one.** The row asked
for `lang` plus `:lang()` on all of them. Letting the **English edition of the same piece** adjudicate
each token (#86 / #101) split them **32 / 24 / 2**: Class A, where both editions italicise; **Class B,
where the English body prints it plain** and the asterisks are therefore a *script-boundary marker and
not emphasis* — handed on as item **122** rather than repaired, because tagging `*Nature*` `lang="en"`
and slanting it would make the Arabic edition italicise company names the English edition sets upright,
**a new EN/AR disagreement created by the repair**; and Class C, the Zambia table row, whose two numeral
cells sit beside an **Arabic** third cell, **not a defect** and recorded as such. 30 marked across six
published Arabic pieces, every `lang` a **read** — `kri` off our own English body's *"a Krio phrase"*,
`ar-Latn` for three transliterations of one Arabic name, `id`/`es`/`vi` off the registers. `global.css`
re-slants only a run its composer declared foreign, and it is **safe by assertion rather than by hope**:
`qa_font_payload` limb 1 fails the build on any slanted run carrying an Arabic code point. **Three
selectors written, ONE evidenced** — `qa_selector_coverage` failed the build on `i[lang]` and
`cite[lang]`, deleted rather than registered CONDITIONAL, because a conditional branch is a template's
untaken path and no template has this one.

**Item 118 is what the four unrepaired runs were hiding, and it is an 87-artefact defect in BOTH
editions.** The selector matched in the browser and still lost the cascade, to a **fourth** *not italic*
rule — #115's own comment names three point fixes — `.body-main p > em:only-child` at (0,3,2) beating
today's (0,3,1). It is the **footnote rule**, whose intent is the dagger note a drafter writes as
`*† Names marked…*`, and **`:only-child` counts ELEMENT children and ignores TEXT nodes**, so it cannot
tell a paragraph that *is* an emphasised run from one that merely *contains* one. Measured over every
served article body: **166 matches, 79 intended, 87 inline phrases across 41 pages, 50 EN and 37 AR**,
each served `display:block` at **10.5px against a 19px body**, muted grey, 25.5px gap mid-sentence.
**Verified in a browser, never inferred.** It catches Arabic phrases as readily as Latin ones, so it is
not a script question and never was — item 107's four stragglers were the English edition's problem too,
on fifty runs. **The boundary moved out of the stylesheet and into the build**, because *does the run's
text account for the whole paragraph* compares an element's text with its parent's and **CSS cannot make
that comparison**: `src/lib/footnoteParagraphs.mjs`, no dependency, the build's first rehype plugin, and
both templates re-keyed to `p.footnote-para > em`. **Proved both ways, and two independent boundaries
agree exactly** — 166 → 79 marked / 87 not, the same split a classifier written before the plugin
returned. **And the gate caught the boundary being one character too tight:** the first draft demanded
the run account for every character, so the corpus's sign-off `— *The Editors*` lost its footnote styling
on all 45 English pieces and **`qa_render` failed the build on a 130-row blank band.** An em dash is
furniture, not prose; widened to `/[\p{L}\p{N}]/u`. *A boundary drawn one character too tight reads
exactly like a boundary drawn right, and only a gate that looks at the raster can tell them apart.*
**Freed from the footnote rule, item 107's last four runs compute italic — 30 of 30.**

**2026-11-15 — item 39 CLOSED at 21 days, from the OPEN head with the DEFECT bucket empty for a fourth
day, by DELIVERING THE JUDGMENT IT ASKED FOR — and the row's third named instance had DOUBLED under
re-measurement.** Full working in `agents/logs/qa-2026-11-15.md`. Taken by raise order out of a
three-way tie at 21 days (items 39, 40, 41, one commit `461b2c7`), exactly as yesterday's close wrote
it down.

**#142's first application, and it bit in the opposite direction from the ruling that earned it.** Item
38's named instance had been repaired before the row existed; item 39's had grown. Instances 1 and 2
reproduce to three significant figures and to the byte — `newsreader-italic` 146,872 bytes for 196
characters on an English article (28.2% of the page), `cormorant-garamond` 71,376 bytes for the five
characters of `Madār` on an Arabic page. Instance 3 said *12 article pages and both home pages*; the
true population is **23 article pages and the Arabic home, 195 `<em>` elements, 139 of them Arabic**.
The 12 was a true number about something else — pages the 10-25 census saw *fetch* the Arabic italic
face — carried across as the population of an editorial question.

**(a) Drop a family — NO, and the unit is wrong.** Newsreader Italic paints 982 characters on the
English home page and Cormorant 1,507 on the Editions page; neither family is dead weight. What the
numbers select is a **`(page, family)` pair**, and the selector is a column the build already prints:
**bytes per painted character**, spanning 13 to 33,736 on today's probe. *A family is scoped off a page
where it paints fewer characters than it costs kilobytes.* The two pairs that rule selects are queue
item 108.

**(b) What replaces italic emphasis in Arabic — NOTHING, and that is a rule rather than a gap.** Arabic
has no italic convention; emphasis is carried by syntax and by the register's own «  », which the Arabic
Content Creator already uses. Written into `_STANDING_LEDGER.md`'s standing prohibitions in the same
commit, so a fourth run does not have to decide it again. **And the question's premise was wrong in the
useful direction:** it assumed the Arabic edition had lost a mark it should get back, and
re-measurement found 56 Latin runs that lost a mark which was never Arabic's — queue item 107, the
board's only DEFECT. *A question about what to add found something that should never have been taken
away.*



**2026-11-14 — item 38 CLOSED at 21 days, from the OPEN head with the DEFECT bucket empty for a third
day, as a MEASURED NEGATIVE RESULT (ruling #142) — and the row's founding instance had been repaired
eight days before the row was raised.** Full working in `agents/logs/qa-2026-11-14.md`; the measurement
is re-takeable at `agents/tools/annotation_claims.py`, which gates nothing and moves no count. The row
asked whether any instrument can reach an annotation's **non-numeric** claims, or whether the class is a
Verifier row rather than a gate. **It is a Verifier row**, and the four grounds are counts rather than
arguments: the document-type noun occupies the verb (184 → 76, the difference being `Annual Report 2024`
and `Situation Report #203`); **the house style occupies the verb**, because *announced ≠ measured,
labelled at the figure* mandates the very token a detector would key on (9 of 13 flagged rows are correct,
compulsory usage); the verb's subject is not always the register (2 of 13 — a schoolchild *writes*, a TLS
certificate field is *printed*); and **an absence claim is unquotable by construction**, the Arabic
edition of `2026-05-27-egypt-ekb-decade` having already written down that *a quotation is a claim that the
bytes carry it, and this is a claim that they do not*. **Precision 0 of 13 over 714 annotations.** The
positive residue is a class item 38 never named — **39 annotations, 86 instances of a self-specifying
provenance claim** that prints a method with its value, which is #113's criterion met by a different
artefact; zero violations today, proved both ways, **and bite 3 did not bite** because one `HTTP 404`
beside a live `HTTP 200` in the same annotation is invisible to a limb that can only ask *all ≥ 400* —
the annotation is not the claim's boundary, which is item 38's own problem one level down inside the half
that was supposed to be reachable. Residue queued as **103** (gate, [AE]) and **104** (82 world-claims,
Verifier).

**2026-11-12 — item 37 CLOSED at 20 days, from the OPEN head, as a MEASUREMENT inside
`qa_acronym_evidence` rather than as a limb of it (ruling #140) — and the row's two branches were both
wrong.** The row asked for a bounded population inside the 108 tokens the acronym anchor declines, *or*
a proof there is none and the 12.2% written into the tool as its permanent reach. **There is a bounded
population and the boundary is PUNCTUATION:** this house sets an acronym against its name in apposition
— *The Transition and Resilience Education Fund — TREF — launched…*, *ACARA — the Australian Curriculum,
Assessment and Reporting Authority*, *The Supreme Audit Office, NIK, whose report…* — and the em-dash and
the comma are in the artefact, so locating the candidates needs no oracle. **And the boundary cannot
classify what it locates, which is the finding.** All 15 name-shaped candidates were read by hand:
**10 real expansions, 5 enumerations, precision 66.7%** (`UNICEF, UNHCR and a set of national NGOs`;
`STEM, Social Sciences, or Arts and Sports Science`; `coordinated with GPE, UNESCO and Sudan's Local
Education Group`), plus two whose span is **truncated by its own punctuation** (`PARAKH — Performance
Assessment`, the comma inside the real name ending the match). English overloads both marks: the comma
that introduces an apposition separates list members, and the artefact does not say which job it is
doing. **An inside boundary is exact because the acronym is a specification of the name; an outside
boundary is a guess about syntax** — so a gate here would red correct prose on one piece in three, which
is #93's floor and the wall the 10-01 annotation-numeral-parity measurement hit from the other side (117
false positives in 338). **So the tool gains a five-cell partition that prints on every run** — 14
anchored · 1 parenthetical · 15 appositive name-shaped · 20 appositive gloss-shaped · 77 unbounded, over
127 tokens in 45 approved EN bodies — **and the reach reads 11.0% COMPUTED where the row quoted 12.2%**,
both right about their own day, which is why it is counted and not written. The gloss cell is the one
part of the classification orthography really does supply: `ZUS, the social-insurance agency` is a
description and `the National Assessment of Educational Progress` is a name. **The measurement's useful
output is work, not a number:** three served EN pieces expand an acronym their own `sources[]` does not
evidence — `PARAKH`, `NIK`, `ACARA` — which is #101's own class **103 days after #101**, on pieces the
shipped gate returns nothing for, raised as item 100 and handed over rather than repaired (the 09-27
split; #101 clause 4 wants the register's own wording and that needs three reads this run did not take).
Gate re-proved both ways after the edit, because a measurement added to a gate must not move the gate:
bite `Fictional Quality Board — FQB` injected into the NAPLAN piece, the injection asserted to have
changed the file first → exit 1; control restored → exit 0. Full read in `agents/logs/qa-2026-11-12.md`.

| Item | Raised | Closed | How |
|---|---|---|---|
| **Four served bodies expand an acronym their own `sources[]` does not evidence** (was DEFECT item 100) — three EN plus one AR the row could not name | **2026-11-12** | **2026-11-13** | **Today's daily run, from the DEFECT head at 1 day.** Re-measured before it was taken — the second consecutive run to do so, and the first time the count HELD. It was also an undercount: the AR edition of the India piece expands PARAKH into Arabic and evidences none of it, invisible to a detector #113 records as reading 0 anchors across all 45 Arabic bodies by construction. Three first-party reads taken for the register's own printed wording (#101 clause 4); **every body was already right**, so all four repairs took clause 1's first branch — the annotation now carries the name. PARAKH's own page prints the expansion twice and not identically; the `/prs` page we cite prints it nowhere, which is why the annotation was silent. NIK's cross-language case earned **ruling #141**. `qa_acronym_evidence` 14 of 14. |
| **The acronym gate can see one eighth of its own defect class** (was open item 37) — ruling #140; the answer is that the class has an outside boundary which locates and cannot classify, so the second half is a measurement and never a gate | **2026-10-23** (the daily's forward question) | **2026-11-12** | **Today's daily run, from the OPEN head at 20 days** — reached because the printed DEFECT head was re-measured first and came back at zero. Two runs had declared this row's predecessor UNACTIONABLE AS SPECIFIED and this one was specified as a fork; **neither tine was the answer.** 127 tokens partitioned five ways over the approved EN corpus, 15 candidates hand-read at 66.7% precision, three real #101 findings surfaced and handed over as item 100, and the tool's reach now printed rather than quoted. |

**2026-11-07 — item 36 CLOSED at 15 days, from the OPEN head, as `agents/tools/arabic_side_reach.py`
(ruling #132) — the row's first cut came back ZERO and its hard half came back FIVE TOKENS WIDE.** The
row asked whether the edition #101 designates as the control can be instrumented at all, or whether the
control is permanently hand-read. **The first cut, verbatim as the row specified it — count the
Arabic-side determinations #86 and #101 require that are recorded in a hand-off, against the 44 pairs
that exist — is 0 of 44 on both lines**, every published hand-off having been written before the rule
that requires it (#86 codified 10-04, #101 on 10-15, last flip 10-13). So the answer is sharper than
either branch the row offered: *the control has not been read even once in a way anybody can check.*
**The hard half: an honorific is a boundary the Arabic artefact supplies**, on #113's own model, because
it cannot take a non-human subject and it commits a gender — 32 commitments across 14 of 44 AR bodies,
10 pieces with both channels, **4 with only one.** And the direction is worth more than the counts:
**English supplies the name boundary and commits no gender, Arabic commits the gender and supplies no
name boundary**, so there is no control edition, only a control per property (#132). The first pass
reported 318 commitments across 44 of 44 and was a **fabricated measurement** — Arabic agreement is
grammatical, so the probe counted ministries as women — corrected into two buckets and bucket B printed
rather than deleted (293 agreement-only tokens across 43 of 44). **Generated item 85, the board's first
DEFECT since 10-31.**

**2026-11-06 — item 34 CLOSED at 15 days, from the OPEN head, as `agents/tools/register_coverage.py`
(rulings #130 and #131) — and the row's hypothesis is FALSIFIED in both directions.** The row asked
whether this operation's reachability numbers are about the world or about its clients, and predicted
that the primary sources — *every yearbook, every decree, every performance report*, all PDFs — were
the hidden population. Measured per class over both registers, offline and re-runnable: **PDFs are the
best-archived class in the corpus, 18 of 19 at 94.7%**, and **official hosts are archived better than
the rest, 85.8% against 80.9%.** The identity instrument's **reach** is worse than the row thought —
**0 of 19 PDFs comparable, HTML the only format it reaches at all** — and its **rate** is flat:
**29.1% failing on official hosts, 31.4% on everything else**, with 39% of the comparable population
official. So *a reach gap is not evidence of a hidden defect population* (#130), and *the instrument
that can see a class is the evidence about that class* (#131) — `qa_claim_registers` asks an archive
about the very documents `qa_citation_identity` cannot read. **It is a measurement and not an
assertion**, carries no `qa_` prefix for that reason, and the register stayed at 42 / 39 / 27 with
**none of `CLAUDE.md`'s nine prose counts moving** — the first such landing in six days. Two rows
opened: **82** (within `PDF`, text against not-text, measured on one publisher's series the same
morning) and **83**, the forward question.

**2026-11-05 — item 31 CLOSED at 15 days, from the OPEN head, as standing assertion 42
(`qa_prior_publication`, ruling #128) — and the assertion the row specified could not be built.** The
row asked *which of this operation's claims are checked only by the next run's goodwill*, named the
first answer as *an assertion that reads the previous deploy's conclusion and goes RED when it failed*,
and that assertion is a **deadlock**: a red prior deploy is cleared by a push, a push is made by a run
whose build is green, so gating it forbids the one action that clears it — on 2026-10-21 it would have
turned a two-day publication gap into a permanent one. The shipped gate asserts the **register** of
observations instead (schema · `strand_len` re-derived from `git rev-list --count` · the newest row
verifiable, which is item 67's derived non-vacuity guard · monotonic deployed SHA) and **limb 5, the
duty** — inside the daily run the register must carry a row written by this `GITHUB_RUN_ID`, scoped by
`GITHUB_WORKFLOW` so the deploy job prints SKIPPED and cannot red for the daily run's silence. The
network `--observe` half asks the Actions API, computes the **strand** (commits on `main` no successful
deploy has carried — item 77's number, invisible in `git log`), writes no row at all if the API does not
answer (#111), and gates nothing. **Nine proofs:** five bites red, four controls green, the fourth being
bite 5's own failing tree read from the deploy job, which is the only proof that limb 5's scope is real
rather than claimed in a comment. **Bite 1 was caught by two limbs** and provenance now declines a row
the schema has already failed. **Wider half measured, not deferred: 54 obligations across 28 of 168
documents, one of them now a gate** → item **80**. Gate register moved to **42 tools, 39 gating, 27
`postbuild`**, derived by `qa_patch_queue` and then moved by hand in nine homes in `CLAUDE.md`.

**2026-11-04 — item 29 CLOSED at 15 days, from the OPEN head, and three of four surfaces were promoted
while the FOURTH WAS WITHDRAWN.** #109 states that the JSON-LD cross-page graph, the two feeds as one
subscription, hreflang reciprocity and canonical uniqueness are all statically computable, and that
assertion 34 gated **one**. It gated **one of three**. **Limb 3:** every `@id` *described* on more than
one page agrees on every property the pages share — the intended assembly stated in `ld_nodes()` because
a consumer merges **by `@id`**, so `{"@id": X}` alone is a reference that claims nothing while
`{"@id": X, "name": …}` is a description that does, and two pages describing one node differently is a
contradiction **in neither page**. 1,206 nodes, **386 distinct**, 2 described twice, 0 disagreements —
and the 386 is this row's own hand-verified figure, now derived by a gate instead of remembered.
**Limb 4:** the two feeds are one subscription — 44 + 44, 0 shared `guid`, 0 shared `link`, 0 repeats,
0 absent, because a reader taking both holds one list keyed by `guid`. **Limb 5:** the canonical
namespace — 134 over 135 documents, no two the same, and the exemption is **positional rather than a
list that grows** (#113): `404.html` must declare **none**, a property already written in
`qa_reachability`'s *prose* and asserted nowhere. **WITHDRAWN — hreflang reciprocity:**
`qa_hreflang_clusters` clauses 1-2 have asserted membership, dereferencing and reciprocity **since
2026-09-01, as a build step**, so the duplicate would have put one number in a second place to drift
from; the count is printed (264 alternates across 132 pages, #109's 396 less the x-default per page) and
the decline names the sibling **having read it and proved it**, per #125. *A claim about what is NOT
checked is read off the wiring, never off the ruling that wrote it.* Proved **14 ways** on copies of the
real `dist`, bite first, every injection asserted to have changed the file; five bites red, three
controls green including the load-bearing one — a bare `@id` **reference** must stay silent and does —
**and bite 5 was caught twice**, by the error-page clause and the uniqueness clause, so bite 6 gives
`404.html` a canonical nothing else claims: *a defect two limbs catch proves neither of them necessary.*
The withdrawal is proved both directions: the two hreflang bites are silent here and **red in the
sibling**, control green either side. Gate count unchanged at **41 tools, 38 gating** — limbs are not
tools.

**2026-11-03 — item 28 CLOSED at 15 days, from the OPEN head, and the row's answer is a KERNEL per
instrument rather than an audit of oracles.** Every ruler is a projection and every projection has a
kernel: a set of distinct states it maps to one output. Six standing rulings say *a green check is
scoped to what it enumerates* and all six ask what entered the measurement; **none asks what the
measurement cannot distinguish once it is in** — and because the kernel lives in the arithmetic rather
than in the target list, it cannot be closed by enumerating more. Four instruments, four kernels.
**`qa_render`: extent and position, both closed today.** `--screenshot` under `--headless=new` captures
the **viewport**, not the document — old headless captured the full page and the flag name did not
change when the behaviour did — so every raster this tool had ever read was **1200×900 against documents
2,559 to 5,648 px tall**, the ruler holding **29.6% / 35.2% / 15.9% / 16.9%** of its four targets while
printing one line per *page*. Not a regression: the floors were calibrated 2026-09-15 from the same crop
and today's viewport numbers reproduce that range to the digit. And widening the raster **alone would
have reduced sensitivity**, because a pixel count has no coordinates and the lower page is less
ink-dense — the EN home's whole-page dark passes a 0.003 floor at **0.0053** while **its own last band
reads 0.0006**. So the shot is now taken at the document's own height, **verified rather than assumed**
(measured at 900 px, re-measured at the height about to be shot, the page refused if they disagree), and
**P1 NOT BLANK is asserted per 900 px band**: the property is now *no screenful of any page is blank*,
which is what the 2026-08-16 edge-to-edge defect actually was, rather than *the page as a whole drew
something*, which no page with a masthead can fail. Floors from measurement before assertion (#93): band
ink runs 0.0114–0.0612 across all 21 bands, so the floor sits at 0.006. Per-band dark and accent are
**printed and not asserted** with the falsifier stated — item 73. **`qa_arabic_shaping`: the layer
below**, already interrogated in its own header (*"computed style reports what was ASKED FOR, never what
the font DELIVERED"*), and assertion 18 is that interrogation's successor; one of four, and it took a
day. **`qa_arabic_joining`: locality** — 1 of up to 49 eligible runs read, one broken join invisible to
three decimals, 128 of 511 joins broken reading 0.742 against a 0.90 threshold, and the dynamic-range
requirement *forces* the longest-run selection that maximises the dilution; item 74. **`qa_feed_direction`:
dimension** — `b.top` discarded — **and its kernel is empty by construction**, the probe pinning
`white-space: pre; width: 60000px` with the reason in the comment, which is the template for the other
three and leaves only the residue that the geometry is ours and not the consumer's; item 75. Proved per
#35 with the control green either side, **bite A red on the new ruler and GREEN on the old**, which is
the measurement of what the widening bought, and bite B's height guard fixed from a traceback to a
sentence. **And the first harness was wrong before the code was:** both bites reported GREEN with the
injections verifiably applied, because `if cmd; then …; fi; rc=$?` captures the exit of the `if` — *a
harness that projects {0, nonzero} onto {0} has a kernel too*, committed against the proof of the day's
own thesis. Cost measured and stated: **8.0 s → 32.2 s**, and no sampling introduced to pay for it.
**Ruling #126.**

**The item 28 row, as it stood:**

| # | Item | Owner | Raised | Verified how | Blocks |
|---|---|---|---|---|---|
| 28 | **Which of our four render assertions rest on an oracle nobody has interrogated?** — the day's forward question, entered at the head per the one-queue rule, and it has a known first answer. Ruling #108: `el.scrollWidth` is silent on inline text overflowing an `overflow: visible` block, proved by injection — `scrollWidth == clientWidth == 1028` for text far wider — so assertion 33's overflow half **cannot be shown to bite** and does not gate. The correct oracle is a **Range rectangle** (`doc.createRange()` over an element's contents, `getBoundingClientRect().right` against the padding-box edge), which is a geometric question the layout engine must answer honestly. **And the same question is owed by four gating assertions that have never been asked it:** `qa_render` reads a raster, `qa_arabic_shaping` and `qa_arabic_joining` read a dumped DOM, `qa_feed_direction` reads a rendered feed. Six rulings say *a green check is scoped to what it enumerates*; all six ask what the check looked at, and none asks what its ruler can represent. | **[AE]** | **2026-10-19** (the daily's forward question) | Named from a blind spot measured by injection today, not from a hypothesis | nothing red |

**2026-10-31 — item 58 CLOSED at 1 day, from the DEFECT head, and the row named 3 of 13.** Valence's
heading order is repaired: `#aiPrinciples` (3 static), `#aiDetail` (1) and `#timingCap` (9) promoted from
`h4` to `h3` with their ID-scoped selectors moved alongside, so the painted result is preserved **by
construction** rather than by luck. Proved by probing both states in one headless Chrome with
`getComputedStyle` after the page's own JS had run — the only difference across all thirteen elements is
`tagName`, with family, size, style, weight, colour, line-height, both margins, letter-spacing,
text-transform, variation settings, display, width and height identical on every one. Screenshots were
**rejected as the instrument** rather than skipped: valence places its network dots randomly, so its
pixels are not deterministic and a pixel diff could not separate inert from noise. The rendered sequence is
now `H1,H2,H3…` with no skip in 35 headings. **The row's stated blocker — a Designer judgment about which
of valence's six heading voices the sub-claims should speak in — was not on the critical path**, because it
is a judgment only if the tag selects the voice, and this document declares no bare heading rule at all.
*A repair declared a design judgment may only be a coupling; ask whether the styling is scoped to the
selector before accepting that a judgment blocks a structural fix.* Specification handed to item 57.

**2026-10-31 — item 42 CLOSED at 5 days**, fourth and last sub-item taken. **42b, Türkiye:** MoNE's own
national ledger — *Asrın Gayreti: Maarifin İyileştirici Gücü*, 6 February 2026, 161 pages in thirteen
chapters — had been published for **267 days** and this piece had never cited it. Read in served text, it
outranks the podium (#43): completed **14,202** against the 14,304 a news agency carried from the
minister's remarks the *same day*, and the loss revised from *about 9,500* to **9,799** against a pre-quake
stock of 119,200 — a correction that runs against our own story by making the surplus harder. Both deks
moved to the published figures, counted at compose (EN 181/200, AR 158/200). The ledger's decomposition
reordered the story the headline tells: **about 85,000 classrooms repaired against 14,202 built new.** The
last line is still missing and is now a *finding* rather than a gap in our search — the report predates the
September 2026 deadline by seven months, and MoNE's own national 2026-27 opening release of 14 September
2026 does not carry the word *deprem* at all. (42a 10-29, 42c 10-28, 42d 10-30.)

**2026-10-31 — item 59 CLOSED at 1 day**, answered by contact in the run that displaced it. *Which of our
claims can be falsified only by a document we have never cited?* The Türkiye piece's 27 October sentence
reserved exactly this: *that is a record of our search rather than a finding about the ministry's
publishing.* **The document was not new; our search was.** The generalisation worth keeping: an absence
claim scoped to *what we looked for* survives contact with the document it missed, and the same claim
scoped to *what exists* would have been false for 267 days. **Hedge the scope you actually searched, and a
correction becomes an extension instead of a retraction.**


**2026-10-30 — item 51 CLOSED at 2 days, from the DEFECT head, the youngest head this board has handed
out.** It named **three** stale brief summaries and there were **nine**, in seven collisions, because the
assertable unit is a **collision** rather than a stale sentence: a description summarises one day, so two
dates sharing one summary means at most one of them describes its own day, and that is a fact about the
pair rather than a judgment about either. All nine rewritten from each brief's own Today section (09-09,
09-11, 10-12, 10-14, 10-18, 10-19, 10-21, 10-26, 10-27). Limbs 1 and 3 found an **eleventh** instance of
the derivable class the 10-28 run repaired ten of by hand — `2026-06-08`, title and description both
reading 06-07. **Standing assertion 40, `qa_brief_head`**, wired into `postbuild`, four limbs, proved seven
ways with bite 4 the real published defect restored exactly. **Ruling #121**, whose fifth home found the
assertion-discipline family's count reading thirty-six against its own list's forty. Vocabulary provenance
built, measured and **not** asserted (#93).

**2026-10-30 — item 54 CLOSED at 1 day, by the growth function.** Raised as a coverage gap and it held a
defect on **89 of 135** served documents, **88 of them one element**: every article page in both editions
jumped from the `h1` title to the marginalia rail's `h4`, since the first publish on 2026-05-25. Promoted
to `h2` with its selector; proved visually inert by reconstructing the pre-change served bytes in a copy of
`dist` and probing both states in one Chrome — identical bounding boxes to the pixel, thirteen measured
properties identical. **89 → 1**, the remaining one raised as item 58 because its repair is a Designer
judgment and not a tag swap.


**2026-10-28 — item 33 CLOSED at 6 days, from the DEFECT head.** It named **four** instances and there were
**six**, on two pieces, all repaired in both editions. **Ruling #119:** a headline is not one string, so a
quotation mark promises a *named form* of the source. The six provenances — UNESCO's title with *and
modernizing* dropped; Oklahoma Voice's and the Korea Times' **URL slugs de-hyphenated**, which is why the
register's own inner quotation marks vanished (a slug cannot carry punctuation); Rest of World's `<title>`
element, on a page whose `<h1>` is a different sentence; the World Bank's headline **re-capitalised** into
Title Case, with the URL pointing at the blog index rather than the article; and the Korea Herald's long
form, which **no snapshot of that page has ever served** — #41 performed inside quotation marks. Fixing the
World Bank URL found the figure underneath: **₩1tn / $736m attributed to the World Bank belongs to the Korea
Times**, ₩533.3bn to the Korea Herald with an *at least* the body had dropped, and $0.74bn is a third figure
in a third scope. The body now gives each its own register. **And item 33's fourth instance was never
dead** — `agenciabrasil` serves its whole page today and the quotation is `found`, so none of #100's four
dispositions applies: they are dispositions of a **document** and that was a disposition of a **moment**.
Five registers re-read in served text, one via its own archive snapshot; `--emit` re-asked the rows and five
return `confirmed` on 2026-10-28 against `absent`, `absent`, not-extracted, `absent` and
`script-mismatch`/`too-short` before. Two new rows raised by the closure itself: item 48 (the extractor's
blind spot that hid two of the six) and item 50 (no instrument can tell one served headline form from
another).


**2026-10-27 — item 27 CLOSED at 8 days, from the DEFECT head.** All 25 broken founder-facing artefacts repaired across three mechanisms (the item named two); 136 of 136 render clean; baseline emptied and limb B of assertion 33 promoted to a gate; two briefs additionally given back the `<main class="container">` they lost on 2026-08-16. Ruling **#118**. Two bites red, four controls green.

**2026-10-27 — item 43 CLOSED at 1 day, by the growth function.** The enumeration returned two classes, not one: frozen literals with an expiry date (Edition 05's period label and status, 2026-11-01 — re-raised as item 45, BLOCKED on issue #13) and **build-clock claims with no fixed value at all** (the footer's `new Date().getFullYear()`, served on 134 pages since 2026-05-25, invisible to every byte-comparison this operation owns because it agrees with itself). The second class is repaired: the year is now derived from the sitemap's git resolver, and the control is that the footer markup is byte-identical today.
**Item 25 — CLOSED 2026-10-26** by **ruling #117**, taken from the head at 8 days as the **first served DEFECT ever to take a head** — one day after #116 created the bucket that reaches it, and under the retired ordering it would have waited behind item 21 and three more questions. **For the twentieth consecutive closure the specification was not the scope, and this time it was the UNIT:** the item asked for *a date that has not yet arrived* (78 in EN across 22 of 44 pieces), a population that misleads nobody, needs no correction, and **shrinks by itself as the calendar moves** — uncloseable by construction, because every piece this publication will ever ship cites a dated plan. The population that is wrong **now** is the complement: a date that HAS arrived carrying a verb still pointing past it. **Measured both editions, reference day 2026-10-26: 18 EN strong-future claims on arrived dates, of which 13 are SHIELDED** — by a quotation (`zambia-free-education-act` quotes *'The polls shall take place on Thursday, 13th August 2026'* verbatim and 'correcting' it would break #112), by reported speech (the subject is the report, not the event), or by a target already resolved — **leaving 5 unshielded EN sentences on 4 pieces plus 4 AR, all nine repaired in the same run.** Repair = the Edition 05 standing prohibition applied to tense, *announced ≠ measured*: each claim restated as its register's dated announcement, which cannot expire and asserts nothing about an outcome nobody here re-read. **The pair disagreed once and the unforced edition won** — `rak-iqra` EN *will run* against Arabic's bare imperfect `يعمل`, still true, English futurity being obligatory where Arabic's is optional. Arabic's `سـ` is a **bound prefix** homographic with ordinary nouns (`سنوات`, `ستة`, `سيراليون`), so the first AR detector returned ten hits on `بحلول` — a past-completion preposition — and missed all three real ones: *two passes, two populations, neither one the subject.* The measured half is item 42; the scope the audit could not see is item 43.

**Item 19 — CLOSED 2026-10-24** by standing assertion 38, `qa_annotation_figures` (ruling #114), taken from the head at 8 days and seven displacements, the board's oldest past the three-displacement threshold. **The specification was one word wider than its scope:** *URL*. Read literally it needs a classifier to sort *claim* from *description*, and #113 is one-day-old evidence of what a classifier buys on a prose boundary; a digit is an exact boundary the artefact supplies, so the question narrows to whether a number we printed is anywhere our own figure discipline can reach it. **2,033 annotation quantities, 423 in no body of either edition, across 40 of 44 pieces, and 19 of them traced only by the pair** — prose in one edition, a citation in the other, which is #42 on a figure. The register is hand-written and `--emit` writes nothing. Six bites red, three controls green — **and the first bite did not bite**, changing the file outside the brackets the check read, which widened the scope from 231 across 34 to 430 across 40. **Its own limitation is written into its header and opened as item 38**: licence (a) cannot see the item's founding instance, because *renamed in 2026* is a bare year.

**Item 17 — CLOSED 2026-10-23** by standing assertion 37, `qa_acronym_evidence` (ruling #113), taken
from the head at 8 days and five displacements, the board's oldest item past the three-displacement
threshold and won outright on age. **The specification was not the scope, for the seventeenth
consecutive closure — and this time the item had been declared *unactionable as specified* on 10-17,
correctly.** The question as written asked whether a name-boundary detector can be built, and the
10-16 negative result stands: two detectors over one population returned **3** and **46**, 36 apart,
with nothing able to adjudicate. **What nobody had asked is whether the artefact supplies a boundary
the check does not have to guess.** It does whenever the name carries an acronym — the acronym states
how many words the name has and which letter each one begins with — and letting a word supply a
*prefix* rather than a single letter turns `KESSHA`, the token that defeated the 10-15 detector, into
the thing that makes the recogniser exact. **Fifteen anchored expansions across 44 English pieces,
four of them unevidenced in the annotations of the piece that prints them**, handed to item 35. The
first of the four is `KJSEA`, on the piece that earned #101, eight days after that correction
shipped: *a correction reaches the instance it was sent to; only an instrument reaches the class.*
**Zero anchors across all 44 Arabic bodies, by construction**, which is item 36. Three bites red with
controls green either side, bite 2 being the literal 103-day published defect; and the Arabic count
read 1 before the code was right, two Latin acronyms 180 characters of Arabic apart read as
neighbouring words because adjacency was counted in tokens rather than in text.

*An item is unactionable as specified for exactly as long as nobody re-specifies it. Three runs read
the 10-17 amendment as a verdict on the subject when it was a verdict on the sentence — which is this
board's own version of #57: a note that agrees with itself every morning can disagree with the thing
it describes for a week.*

**Item 18 — CLOSED 2026-10-22** by standing assertion 36, `qa_citation_identity` (ruling #112), taken
from the head at 7 days and six displacements, tied with item 17 on age and won on displacement count.
**The specification was not the scope, for the sixteenth consecutive closure** — the item asked for *a
distinctive string from the annotation*, and the finding is that **nothing needed inventing**: 386 of
682 source entries already quote their registers verbatim inside quotation marks, 529 tokens over 218
registers, claims about somebody else's bytes that nothing had ever compared against those bytes.
**Comparable on 90 of 170 asked; 31 of those 90 — 34.4% — no longer serve a quotation we attributed**,
and 14.2% of the population and 18.2% of the asked are the same number wearing the units of the world
(#111's denominator lesson, one day later). **The specified defect was found on first contact:**
`agenciabrasil` answers 200 and serves `EBC - Página temporariamente indisponível`. **Two of the four
causes are ours** and are now item 33. **The sharp half: 128 of 134 declined tokens are Arabic**,
because the incapacity that makes the Arabic edition the forced control for a NAME (#101) makes it
structurally incapable of carrying the evidence for a SENTENCE — so #86 gains a second clause. Five
bites red with controls green either side, eleven comparison readings, and **four false positives
produced before the licence was right**, each found by opening a register by hand.


**Item 30 — CLOSED 2026-10-21**, about an hour after it was opened by the same run's P0 repair. `build_job_gates.py` parses the twelve workflow build steps and runs them, and is now chained from `postbuild`, so a local `npm run build` executes the deploy's own gate set rather than twenty of thirty-two. **Cost measured, not assumed: 1.88 s for the twelve, 32 s for a full build with all thirty-two.** Proved by re-injecting the 10-20 regression, which now reds the local build.


**Item 15 — CLOSED 2026-10-21** by standing assertion 35, `qa_claim_registers` (ruling #111), taken from the head at 7 days and six displacements. **The specification was one word wider than its scope:** it asked whether a register is openable *today, by us*, and the finding is that *by us* was the wrong half — the axis that separates **dead-and-archived** from **dead-and-gone** is whether a snapshot exists, one API call nobody had ever made. **40 of 205 answered registers hold none (19.5%), 12 of those refuse us too, and the claim-level join puts 24 published figures at risk with 20 on ONE piece** — a concentration a per-URL rate averages away. Only the offline half gates, because a claim's re-verifiability is a property of the world. Four bites red, controls green either side. **And its own first reading was a measurement of our request rate rather than of the public record**, which is written into the ruling rather than quietly corrected.


**Item 14 — CLOSED 2026-10-20** by standing assertion 34, `qa_composition` (ruling #109), taken from the head at 7 days. The question is answered as a BOUNDARY rather than a yes: the build sees the collision, only a render sees the consequence, so the precondition gates and the tool says so. Four surfaces measured clean and written into the QA log so no run re-checks them blind.

**Item 13 — CLOSED 2026-10-20** by standing assertion 34, `qa_composition` (ruling #109), taken from the head at 7 days. Closed WITHOUT the browser it specified: the property is limb 2, licensed by limb 1 and withheld when limb 1 fails, because a declared value is the computed value exactly when nothing else in the document can match the element.

| Item | Raised | Closed | By |
|---|---|---|---|
| **How many of the selectors this build ships match nothing on any page we serve?** (was open item 21) — re-specified under #118 as a partition before a byte count. The count is **1 of 399**; the partition is 27 CONDITIONAL, 10 LATENT, 5 SUPERSEDED, 1 ORPHANED, and two of the five superseded were filed as ORPHANED defects first and both were fabricated by their own proofs. Closed by **standing assertion 41, `qa_selector_coverage`**, wired from `postbuild`, five bites red and three controls green; **ruling #123**. | 2026-10-17 | 2026-11-01 | the daily run, from the queue head at 15 days |
| **The Türkiye surplus target may have been restated from ten percent to fifteen** (was open item 61) — **the ten percent stands.** MEB's own register of 25 January 2024, read in served text, sets the target total at 129,120 at an aggregate 8.3% — a third number, below the piece's ten, which is what exposed the error: the two totals are regional aggregates and the ten percent is a per-province floor. The piece already carried the third unit as a 16% average. No correction; both annotations and both bodies gained what that register actually prints. | 2026-10-31 | 2026-11-01 | the content function at 1 day |
| **Twelve of the thirty-two gating assertions run nowhere a local build can reach them** (was open item 30) — `npm run build` ran twenty; the other twelve were workflow steps only, which is how 80 dangling `@id`s reached the deploy past a run that built four times | **2026-10-21** (the daily, from the P0 repair) | **2026-10-21** | **the same run, about an hour later.** `build_job_gates.py`, derived from the workflow and chained from `postbuild`. Opened and closed in one day because the only argument against wiring it was an unmeasured cost, and the measurement took two seconds. |
| **Which of our published CLAIMS can no longer be re-verified by anybody, including us?** (was open item 15) — every instrument that touches an outbound promise counts URLs; none had a row for a claim | **2026-10-14** (the daily's forward question) | **2026-10-21** | **the daily, from the head by the threshold-plus-age rule at 7 days and six displacements.** Standing assertion 35 `qa_claim_registers`, gated from `postbuild`, 32 of 35; ruling #111. Opened items 31 and 32 and left the 24 at-risk figures with the Editor. |
| **23 — the Arabic country directory ordered by the ENGLISH collation key** | 2026-10-18 | **2026-10-19** | the daily's growth function, at one day old. `arabicCollationKey` folds tashkeel, the hamzated alifs, `ى`/`ي` and `ة`/`ه`, and **drops the definite article** — the convention written down with its reason, 17 of 38 names begin with `ال`. The two editions diverge by design and `qa_stable_order` expects two orders, reading `COUNTRY_AR` from its one home behind a short-parse guard. Proved both ways. |
| **12 — no founder-facing artefact has ever been checked for LAYOUT** | 2026-10-12 | **2026-10-19** | the daily, from the head by the threshold-plus-age rule at 7 days and seven displacements. Standing assertion 33 `qa_artefact_render`, gated from `postbuild`: the tail half asserted on all 127 briefs and reviews, the overflow half printed and NOT asserted because its oracle cannot be shown to bite (**ruling #108**). Repair split to item 27, oracle to item 28. |
| **Which of our RULES has never been tested against the world it claims about?** (was open item 24) — every instrument we own tests an artefact against a rule; nothing tests a rule | **2026-10-18** (the daily's forward question) | **2026-10-18** | **the weekly review, as the head of the one queue** — one day old, and taken rather than deferred because the review's own subject is the shape of the week and the rule that failed is the one that says when the week starts. **Tested by measurement, not by argument:** `madar-daily.yml`'s header names the condition under which its cron offset is to be abandoned; the condition has held on **38 of 38** scheduled runs since 2026-09-15 (**4 h 14 m to 7 h 42 m late, median 5 h 37 m**) and no run evaluated it in 33 days, because the sentence lives where this identity cannot write. Ruling **#107**. The measurement is on the fast clock, the CHARTER's cadence table carries a measured column, and the half needing a workflow write went to item 22. |
| **The run envelope is invisible to the run it binds** (was open item 11) — `--max-turns 180` and `timeout-minutes: 90` live in `.github/workflows/**` and no run had ever been told either number, nor measured against one | **2026-10-11** (weekly) | **2026-10-18** | **the daily run, as its first work, before the content lane and before anything new** — reached the head by the **threshold-plus-age** rule at 7 days and six displacements. Closed by finding the specification wrong rather than by meeting it: **half the envelope was always observable from inside**, `run_started_at` via `actions: read`, and five runs had read a heading saying otherwise. `run_envelope.py`, proved 37 ways; ruling **#105**. The workflow-write half is split out as item 22 |
| **Four webfont families and 502 KB on an article page** (was open item 10) — the Arabic edition was fetching 278,872 bytes of Latin serif per page to render nothing | **2026-10-10** (the daily's growth function) | **2026-10-17** | **the daily run, as its first work**, by the threshold-plus-age rule at 7 days and five displacements. Closed by finding the specification wrong: the largest reduction available was not in the fonts but in a stylesheet rule that had been in the file since the first publish and in the cascade never — every Arabic page computed `<body>` as Newsreader for **145 days** (ruling #103). AR article 805,568 → 526,696; three figures in the item's own baseline corrected in place, all one class. The English half went to item 20. **This row was written at the 2026-10-18 weekly review, a day late, because the 10-17 run moved the COUNT (*ten open, one closed today*) and never appended to this LIST.** Item 10 was in neither table for 24 hours — gone from Open, absent from Closed, its work shipped and its record nowhere: the third instance in one week of limb 3 of the 10-04 second amendment, after the two inside the guidebook's own family counts (#106). |
| **The mandated reading list has no budget and took a whole run** (was open item 9) — ruling #94; the 2026-10-09 run spent $3.05 and 2.47M read tokens and died on `usage_limit_reached` at turn 31 inside STEP 1, before reaching any of the five standing functions | **2026-10-10** (state verification) | **2026-10-16** | **Friday's daily run, as its first work** — reaching the head at **6 days** and four displacements by the three-displacement clause, and by a tiebreak that needed a **fourth level**: items 9 and 10 were tied on age AND on displacement count, and ANSWER 1's finer clock — the raising commits' own timestamps — was **the same commit** (`e9a9338`), so the rule now reads *when two items share a raising commit, the earlier-raised goes first, and the item numbers already record which that is.* **The mandated six went 412,908 → 219,435 bytes, −47%**, measured by `stat` before and after: the Edition 05 ledger 198,580 → 4,502 and the guidebook's `Series integrity` extension trail −27,679 bytes on one line, both archived verbatim. **Ninth consecutive closure whose specification was not its scope, and the gap is a state error rather than a size one:** the ledger was not a long file needing pruning, it was a **closed** edition's working ledger that `CLAUDE.md` had been naming as the live state for the three days since the wave flipped — so every run since 10-13 had been told to read 194 KB of a shipped wave's history before planning. The standing rule that replaces it is in the reading list itself: *a wave's status memo is reduced to its record in the flip commit's week, and that line names whichever edition is open.* `qa_register_shape` re-run immediately after the guidebook edit, exit 0, all four homes of the range agreeing with 101 rows on disk. |
| **A SIXTH dead citation, which item 5 never named** (was open item 16) — `educationnews.co.ke/principals-sound-alarm…`, cited by `2026-07-04-kenya-cbe-grade10-pathways` in both editions, two live pages | **2026-10-14** (the daily's full-population sweep) | **2026-10-15** | **the daily run's content function** — re-probed twice: **308 → 404**, the 308 being a trailing-slash normalisation and not a content move; host 200 at its root; **zero Wayback snapshots**; and the WordPress ID permalink `?p=508411` returns **200 while serving a listing page**, a *false-alive* shape a sweep would score healthy. Disposition **withdrawn and unarchived** (#100's fourth, the only one that removes a link). The quotation it carried is re-sourced to the Daily Nation register **already on file**, read in served text at `beta.nation.co.ke` because `nation.africa` 403s a machine — *a wall is not a death, and the route round one is now written down*. Outbound population **342 → 341**. **And the re-read found what the item did not contain:** the EN body had the association's name wrong for 103 days |
| **A git-derived date compared against a working-tree build** (was open item 8) — the `<lastmod>` the resolver emits describes HEAD while the bytes beside it describe disk, so any instrument comparing the two against a dirty tree compares two moments: **false positives on chrome edits (119 of 120 pages, 10-08) and false negatives on content edits (`0 lastmod drift` against eight changed files, 10-14)** | **2026-10-08** (the daily's QA sweep) | **2026-10-15** | **the daily run, as its first work, by the threshold clause at 7 days and four displacements** — `agents/tools/lastmod_tree_guard.py`, a shared precondition that is deliberately not a `qa_*` assertion; the globs are parsed from `sitemapLastmod.mjs` on every run and copied nowhere; refusal is **per axis** (exit 4), so `qa_live_drift` keeps the two axes that need no provenance and loses the right to print `CLEAN`; proved 11 ways, bites first, on /tmp clones, and the harness caught itself twice |
| **FIVE dead citations on four PUBLISHED pieces** (was open item 5) — hard 404s on `ei-ie.org` (Lebanon), `men.gov.ma` ×2 (Morocco), `osym.gov.tr` (Türkiye), `unicef.org.uk` (Rohingya); both editions each, so eight live pages | **2026-10-05** (`agents/growth/2026-10-05-the-first-complete-census-of-our-outbound-promises.md`) | **2026-10-14** | **Wednesday’s daily run, as its first work** — reaching the head at **9 days** and three displacements by the three-displacement clause and the 10-05 tiebreak (*oldest past threshold goes first*), discriminating at 9 days against item 8’s 6, **and called in advance in the 10-13 log in those words.** **Ruling #100.** Seventh consecutive closure whose specification was not its scope, and the first where the gap is a **category error** rather than a stale number: filed as link hygiene, closed as the operation’s only standing audit of published annotations. **Three of the five dead citations were load-bearing for an annotation the register does not support**, each found only by re-opening the document: Lebanon’s $350–600 monthly take-home is absent from all three readable copies of the EI study; Türkiye’s eleven-province fee waiver belongs to the 16 May 2023 ÖSYM statement, not the 31 May one, and that statement names the eleven provinces plus Sivas-Gürün verbatim; the Rohingya release is dated 6 November 2025, not “early 2026”. Morocco’s two ministry PDFs are **withdrawn and unarchived**, so the one-in-six ratio was re-bounded in the prose instead of repointed. Four dispositions of *confirmed dead* named — scheme moved, parent’s copy, superseded by its own successor, withdrawn and unarchived — all four used today, only the last removing a link. Both editions in one commit; #86’s escape clause reachable and not needed. Population 343 → 342, verified independently by `--collect-only`. |
| **The published oracle has no auditor** (was open item 7) — `qa_served_manifest`'s emit half reads `dist` and its check half compares the origin's manifest against a local build; the comparison never made was the **origin's manifest against the origin's own bytes** | **2026-10-06** (the daily's forward question) | **2026-10-13** | **Tuesday's daily run, as its first queue work** — reaching the head at **7 days** and four displacements by the three-displacement clause, the only candidate past threshold, so the tiebreak had nothing to weigh and the 10-12 note's written prediction held. `qa_served_manifest --audit-origin`: the published manifest is fetched and **every claim in it is re-fetched from the origin and re-hashed by the code that wrote the claim** — `pages`, `unrouted` and `assets`, which is the whole file rather than the sitemap-walkable half. **Sixth consecutive closure whose real scope was found by doing the work:** the item quoted *216 entries, 44% unverified*, and the live file claims **256**, of which **136 (53%)** had never been checked by anything — the fonts landed after the item was written, so the percentage inside it had been aging quietly all along. First live run **256 of 256 CLEAN**. **Proved eleven ways with the bite first (#74)**, on loopback copies of `dist`: a page's bytes changed under the oracle; an **asset's** bytes changed (the half nothing had ever reached); the **404 entry**, the one unrouted claim; **the oracle itself wrong rather than the bytes** (a stale hash in the manifest), which is the failure shape the item was actually written about; a claimed page and a claimed asset the origin does not serve (exit 2 each); and four failure-to-check guards — no manifest (exit 3), a manifest claiming nothing, a manifest that is not JSON, and schema drift. **The control ran last and failed on its first attempt, and the harness was the defect**: it had rewritten the site prefix inside `sitemap-0.xml`, a file the manifest claims, so the tool correctly reported a disagreement the harness had created — #74 pointed at the harness for the third time in this register's history. **The live run then found what no harness could:** one page unread on the first pass that `curl` served 200 three times afterwards, so **failures are re-probed once and the recovery count printed** (#91; a single probe is not a measurement). **Not gated, and the home is named rather than deferred:** its home is the `verify` job *after* `deploy-pages` — the exact mirror of `--check`, which is wrong there because origin == artifact by construction and right here because that identity **is** the thing being asserted. `.github/workflows/**` is refused to this identity; the step is staged at `agents/patches/2026-10-13-verify-audit-origin.md` and the reason lives in the tool's own header (09-14 rule, clause 4). |
| **`agents/stats/history.jsonl` is a per-RUN log wearing a per-DATE series' name** (was open item 6) — 108 rows for 95 dates, ten dates duplicated, one carrying four | **2026-10-04** (weekly) | **2026-10-12** | **Monday's daily run, as its first work, before the content lane and before anything new** — reaching the head at **8 days** and five displacements by the three-displacement clause and the 10-05 tiebreak (*oldest past threshold goes first*), with the displacement counts not tied, so the 10-11 review's ANSWER 1 narrowing was never reached. **The same head the 10-11 daily took and lost**, which makes this the first item the one-queue rule has had to select twice. **Ruling #97**, the assertion-discipline family's 32nd member and its first about an artefact **nothing consumes yet**. *What the specification never produced was the scope*, for the fifth consecutive closure: the item reads as a data problem, and the measurement that reframes it is that **nine of the ten duplicated dates carry byte-identical payloads** — so every reader that asks for a *value* has been right on all 95 dates, and only a **positional** reader (`rows[-7]`, the CHARTER's own stated purpose for the file) is wrong, on ten of 95. That reader does not exist yet; the defect is therefore **scheduled**, not latent, and its arrival date is the day its first answer gets trusted. **Four of the ten duplicated dates are Sundays and six are weekdays**, so a de-duplication pass would have restored the population and left the next duplicate free to arrive: the fix is a property of the **write**. `--log` replaces the row for the date; `--dedupe` reconciles the series backward **by instrument rather than by hand** per the 10-04 second amendment's limb two, **108 → 95 rows, all 95 dates surviving, nothing invented**; both modes refuse to write and exit 2 on a line they cannot parse, because both rewrite the file. Last-write-wins is **measured** — 2026-09-14 is the only date whose rows differ and its fourth row is the one that counts the Arabic twin that landed during the day. The date key moved from the runner's UTC to the operation's Asia/Dubai calendar, which `date.today()` *meant* until the 2026-09-14 cloud cutover made it silently stop meaning it. **Proved eleven ways with the bite first (#74), on a copy in `/tmp`:** the old tool appending two rows for one date before anything was trusted; the new tool idempotent across three runs; all 108 other rows byte-identical after; order preserved; `--dedupe` keeping the *last* row of 09-14 with every kept row traceable to an original, and idempotent on a second pass; three refuse-to-write guards that reach their condition and leave the file untouched; the calendar key against a 21:30Z probe where UTC and Dubai disagree; and the HTML panel the brief pastes **byte-identical before and after**, because the change was to the series and not to the artefact. |
| **The gating assertions' HOME** (was open item 1) — of the assertions that gate the deploy, which are wired somewhere that cannot observe the thing they assert? | **2026-10-04** (the daily's forward question) | **2026-10-10** | **Saturday's daily run, as its first work, before the content lane and before anything new** — reaching the head at **6 days** and four displacements by the three-displacement clause, and then by a tiebreak that **tied**: items 1 and 6 matched on both age and displacement count, the 10-05 rule (*oldest past threshold goes first*) did not discriminate for the first time, and the tie was broken on the raising commits' own timestamps — `0024344` at 11:00:51Z against `84881d6` at 11:42:47Z, **41m56s apart on 2026-10-04**. **The item was wrong about its own subject, and the measurement is what says so.** Enumerated tool by tool: **none** of the 29 gating assertions is blind to what it asserts — all read `dist` or the repo root, both present in the `build` job where all 29 run, and the two named suspects (`qa_feed_enclosures`, `qa_feed_direction`) are innocent. **The wrong home belongs to the BRIDGE.** Every one of the 29 concludes something about `dist`; a reader is served the origin; and the only thing that carries a conclusion across is the `verify` byte-compare, which compares **sitemap-0.xml plus a five-file sample — six files of 257, 2.3%** — two of 120 pages and, of 137 assets, only both feeds and both sitemaps. **Everything a page loads is confirmed zero times: 46 stills, 40 share cards, 34 woff2 fonts, two stylesheets, one script.** The fonts landed 2026-10-08 as the largest single addition to the served surface in this publication's history and **not one is inside the bridge**; one was confirmed at the origin this morning **by hand**, which is the 2026-09-13 defect. `qa_bridge_coverage.py`, standing assertion **32**, **ruling #93**, 29 of 32 gating. It **measures** the ratio and deliberately does not assert a floor — widening the bridge is an edit to `.github/workflows/**` this identity cannot write, and a floor above today's reality would red every build until a patch nobody can apply lands. It **asserts** what is reachable: members exist in `dist`, every `.html` member is a page the sitemap claims, and the bridge **spans both editions and both feeds**, because a bridge that silently lost its Arabic half would byte-compare the English half and pass forever. **Proved 13 ways with the bite first (#74), on copies in /tmp** — five bites (Arabic page dropped, Arabic feed dropped, a member the build does not produce, `404.html` as an unlisted `.html` member, the probe drifting to `sitemap-7.xml`), two control negatives (a `cmp` injected into the **build** job must not widen the bridge; the untouched workflow reads CLEAN) and five failure-to-check guards, all exit 3, because **a bridge that cannot be found is not a bridge of width zero**. **And the harness found the tool overcounting while the control printed the right total.** The first parser credited every `for f in` list in the verify job; that job has **two**, and the second is the feed-cache step, which `curl -I`s for an `ETag` and compares nothing. Both parsers print **6** on the real tree because the two lists overlap exactly on the feeds — the right number for the wrong reason — and only bite 2, aimed at a file named in *both* loops, could discriminate. **A control that returns the expected number cannot distinguish a correct derivation from an incorrect one.** **The remedy is already published:** `served-manifest.json`, 256 entries, live at the origin — a 257-file bridge for one `curl`. Staged at `agents/patches/2026-10-10-verify-bridge-via-served-manifest.md`, self-contained, needing no checkout and no tool that does not exist. |
| **Self-hosted fonts** (was open item 4) — two third-party origins requested by the layout on every page, against the privacy posture | **2026-09-18** (`growth/2026-09-18-third-party-surface-audit.md`, *"Filed as a P1 to the Web Developer"*) — this cell read *carried, P1* **with no date until 2026-10-07**, in the single column this file's own restraint test is scored on | **2026-10-08** | **Thursday's daily run, as its first work, before the content lane and before anything new** — reaching the head by the **three-displacement clause** and the **10-05 tiebreak** (*oldest past threshold goes first*) at **20 days**, with no second candidate to weigh once item 3 closed. **The first [WD] item the one-queue rule has ever sent first**, and therefore the first test that the rule surfaces *served bytes* and not only instruments. `qa_third_party_origins.py`, standing assertion **31**, 28 of 31 gating. **What the specification never produced was the scope:** it said *"subset woff2 files"*, and the css2 response the layout carried is **73 `@font-face` blocks over 34 files** carved into `unicode-range` subsets — so the five hand-written `@font-face` rules the item implies would have shipped the **whole Arabic face to every English reader**, a performance regression dressed as a privacy fix. The bundle is therefore a **mirror**, generated by `build_font_bundle.py` from that exact URL, with the same families, styles, weights, ranges and `font-display`; `url()` is relative so the site's base string keeps its single home in `withBase`. All five families are OFL-1.1 and each upstream notice is served verbatim beside the faces it covers, copied from the repository the files came from rather than paraphrased — and deliberately **not** added to sitemap `customPages`, the same disposition the served manifest got on 10-06, because the 08-17 orphan rule is about pages a reader should find. **Proved 19 ways with the bite first (#74), on a copy of `dist` in `/tmp`:** the first bite is the markup removed from `Base.astro` this morning rather than an invented one, and it names **both** vendor origins; then a `<script src>` tracker, an `<img>` pixel, a `<style>` `@import`, a `style=""` `url()`, an `<iframe>`, a **protocol-relative** `//host` preload, a multi-URL `srcset` descriptor and an SVG `<use xlink:href>`. **Four control-negatives matter as much as the nine bites** — an external `<a href>` citation, the `wa.me`/`x.com` share rail, a `rel=alternate` declaration and a third-party `og:image` must all stay **silent**, because this publication points at ~180 external origins on purpose and a check that failed on those would be switched off inside a week. Three failure-to-check guards (exit 2 empty, exit 2 missing, **exit 3 nothing-to-classify**), and **guard 3 failed on its first draft and the failure was the finding**: renaming `<link` left the home page's eleven `<img>` stills and one `<script src>` still classifying clean, so the injection never reached the condition — *a guard proved by an injection that does not reach its condition is not a proved guard*, #74 pointed at a harness. **And the measurement the 09-18 audit said was impossible is now on file**, because self-hosting makes *the runner's font* and *the reader's font* the same file: with every host blackholed except our own loopback, **15 faces load across all five families** (Amiri joining ratio 0.428, Cairo 0.612); with the bundle removed, **0 faces load and both Arabic families collapse to one identical 0.571**. That second column is where every reader behind a blocked `fonts.gstatic.com` has been since 2026-05-25. **Ruling #92** came out of the same probe. |
| **The derived-register assertion** (was open item 3) — compute the guidebook's `#1–#N` range, §1's row count and **the shape of every row in every hand-maintained markdown table** from the files on disk | 2026-09-13 (weekly) | **2026-10-07** | **Wednesday's daily run, as its first work, before the content lane and before anything new** — reaching the head by the **three-displacement clause** at six displacements and the **10-05 tiebreak** (*oldest past threshold goes first*) at **24 days**, with no second candidate to weigh once item 2 closed. `qa_register_shape.py`, standing assertion **30**, **ruling #90**. **What 24 days of specifying it never produced was the scope.** The item said `INDEX.md`; the 10-06 run generalised it in writing and ran it over 7 files, 34 tables, 255 rows. The real population is **717 files, 432 tables, 2,885 data rows** — the hand-run had covered **7.9% of the tables**, and the other 92% held **three malformed rows**: an Egypt recon row three cells wide in a four-column table since its first write **51 days** earlier, and **the same row in both the Zambia and Sierra Leone verification verdicts**, two cells in a three-column EN/AR table, blanking the **AR column** of the one table in each verdict whose purpose is to show both editions checked, for 29 and 28 days. *Two verdicts, two drafters, one row is a property of the template, not a slip* — and both judgments were **re-measured** before the missing cell was written rather than copied from the cell beside it. **The register limb makes the 2026-09-20 four-count rule a gate**: §3's range, §3's heading, §1's count line *in both its word and numeral forms*, and `CLAUDE.md`'s non-negotiables are all derived from §3's own rows, so the home that stood thirteen rulings stale for seven days is now a build failure. **And on its first run it found a SIXTH home** — the families list's quotable ratio, *twenty-six of eighty-eight rulings* against a true twenty-seven of eighty-nine, a home the 10-04 consolidation named, the 10-05 run honoured and the 10-06 run dropped while moving the count line three sentences above it. **Proved 28 ways with the bite first (#74), on a copy of the tree in `/tmp`** so a failed experiment cannot leave a mutation behind. **Three things the measurement decided rather than the design:** fenced code must be skipped (a shell `\|\|` in our own patch queue is not a one-cell row — **and this very row failed the new gate on its first write for quoting those two pipes unescaped, which is the second consecutive day that the row documenting this check has been the row the check catches**); continuation blocks inherit a header across prose but **not across a heading**, which was found by the headerless-row bite *passing*; and the ratio check had to be scoped to the families **list** rather than to §3, because §3 contains its own history and quotes every superseded ratio on purpose. **The harness itself went stale within the hour** — it hardcoded `#89` and `85 rows`, all four range bites broke when the ruling they prove moved the numbers, and the #74 guard printed *INJECTION DID NOT CHANGE THE FILE* four times instead of reading them as passes; it now derives every value from the tree. |
| **The output-bounded served-bytes manifest** (was open item 2) — a per-URL content hash emitted into `dist` and compared against the origin's copy on the next build | 2026-09-06 (weekly) | **2026-10-06** | **Tuesday's daily run, as its first work, before the content lane and before anything new** — reaching the head by the **three-displacement clause** and the **10-05 tiebreak** (*oldest past threshold goes first*) at **29 days and twelve namings**, with the selection made in writing the day before so nothing was chosen by judgment. `qa_served_manifest.py`, standing assertion 29, **ruling #89**. **What the five weeks of naming never produced was the design, and the design is two hashes rather than one:** `bytes_sha` (the served bytes as a reader gets them) and `content_sha` (the same bytes with the build's own `_astro` content-hashed filenames collapsed). Measured, not assumed — a one-character edit to `global.css` changes raw bytes on **120 of 121** pages and normalised content on **0**, so a presentation-only change is *mechanically* separable from a rendered-content change, which is what makes this an assertion instead of an alarm. Three states that were indistinguishable because all three were invisible: **content changed + date did not → FAIL**; bytes changed, content did not → *reported* (the resolver's declared `web/src/styles` exclusion, now visible); date moved, content did not → *reported* (the 09-04 shape, ruled a design question, **and now carrying a number for the first time**). **The bite is real rather than injected:** one `<title>` in `design-assets/wordmark/madar-wordmark.svg` — inlined into every page by three build-time readers, and in **neither** `CHROME_GLOBS` **nor** the resolver's git pathspec — changes what **117 of 120** served pages say and moves **zero** dates. Proved **eight** ways with the bite first (#74): control silent against an origin-derived baseline (**120/120 byte-identical to the origin**, where `qa_live_drift` samples four heads), control restored by reverting, the wordmark bite at exit 1, both report-branches at exit 0, and three failure-to-check guards — no baseline (exit 3, today's real state), a sitemap URL with no built file, and the normaliser matching nothing while hashed assets exist. **`--emit` is gated from `postbuild`** and `qa_census` asserts its routed-page count against the sitemap's own `<loc>` set, so the baseline cannot narrow in silence. **`--check` has no gated home this identity can write** — and the home it wanted was wrong, see open item 1 — so it is staged at `agents/patches/2026-10-06-build-served-manifest-check.md` and hand-run daily until that lands, which is the 09-13 defect carried deliberately with a patch instead of a promise. |
| **`qa_sources_alive` bounded and schedulable** — a *total* ceiling, demonstrated against the full held set | 2026-09-16 | **2026-10-05** | **Monday's daily run, as its first work, before the content lane and before anything new** — reaching the head by the **three-displacement clause** rather than by anyone remembering it, which is the one-queue rule's first live test and it passed. `--budget SECONDS` (total wall-clock) + `--require-complete`, **ruling #88**. What was actually unbounded, measured not asserted: the per-URL `TIMEOUT` and `flush=True` were both already there and neither bounds a *sweep* — 59 held URLs × 4 attempts × 20s is **79 minutes**, and unbounded in truth because `timeout=` is per **socket operation**. Enforced in the **main thread** against a monotonic deadline with a **daemon worker** on the socket, because a clock checked *between* units inherits exactly the unboundedness it was added to remove. Proved both ways and the bite proved first (#74): the unbounded sweep against a black-hole host was **killed at 45s having done 1 of 6**; with `--budget 25` it returned in **25.0s**, named all six `unchecked`, and exited **2** under `--require-complete`; the healthy control completed 6 of 6 and the mixed control reported the 3 that answered as answered. **Against the real population: 59 of 59 held URLs in 153.2s under a 300s ceiling, complete, exit 0.** The flip step is now specified with a measured figure instead of a hope. |
| **The feed's Arabic-direction assertion** — `direction: rtl` on AR feed item descriptions, read from the **resolved** value in headless Chrome (#55), never from our markup | 2026-08-18, re-named 09-20 | **2026-09-28** | **Monday's daily run, as its first work, before the content lane** — `qa_feed_direction`, standing assertion 26, wired to `postbuild` and declared to `qa_census` in the same commit, proved seven ways. It found **43 of 232 feed fields inheriting the reader's base direction**. Item 5 on the 09-27 list and item 1 of the Assertions Engineer's first-week brief, **40 days owed and closed on day one of the role** — and the only part of the 09-27 growth bet that landed. **This row was not written until the 2026-10-04 review**, so this file sat for seven days showing the item as open at "40 days" while the tool was shipped, gating and green — *the defect the file's own rule exists to stop (an item lands, and the queue hears about it at the next reconciliation), in the week the file was handed to a dedicated owner.* |
| Feed links and enclosures resolve from outside our origin | 2026-08-18 | **2026-09-20** | weekly review — 78/78 links, 76/76 enclosures, 76/76 declared `length` exact against the origin (`agents/growth/2026-09-20-the-feed-proved-from-outside.md`) |
| `qa_sources_alive` hangs with no output (**P1 limb only**) | 2026-09-16 | **2026-09-27** | daily run — diagnosed as block-buffered stdout, not a slow sweep; `flush=True` + per-URL timeout. The eleven-day P1 was a reporting defect in the reporter. Design limb stays open as item 2. |

## The trigger — checked by looking, 2026-09-27, and it FIRED

Recorded at the 2026-09-20 review, where team expansion was held for the eighth
consecutive week:

> **If at the 2026-09-27 weekly review this queue still stands at four or more open items
> with three or more of them older than three runs — and the daily runs have cleared fewer
> than two in the week — the Web Developer role is split**, site/build from assertions, and
> the new persona is scaffolded under the existing one per the CHARTER's ladder.

| Condition | Threshold | Actual 2026-09-27 | Fired |
|---|---|---|---|
| Open items | ≥ 4 | **4** (items 1, 3, 4, 5 — item 2's P1 limb closed, design limb open) | **yes** |
| Older than three runs | ≥ 3 | **4** — 21 days, 14 days, 40 days, and one carried | **yes** |
| Cleared in the week | < 2 | **1** (item 2's P1 limb) | **yes** |

Three conditions, three fired, **on the strictest available reading** — counting item 2 as
cleared, which is the reading least favourable to splitting the role.

**And the reason is not the count.** The role shipped **four new standing assertions in
seven days** (`qa_date_identity` 09-22, `qa_packet_figures` 09-23, `qa_feed_validators`
09-24, `qa_chrome_links` 09-26) and diagnosed a red deploy that turned out to be a wrong
check on a healthy publication. That is not a saturated role; it is a role at peak. **Three
of those four came from the daily forward question, one from a red deploy, and none from
this queue or from the week's growth bet** — which asked for exactly one assertion, item 5,
and did not get it for the fortieth day.

The constraint is **two queues competing for one desk**, and only one of them has teeth:
the RUNBOOK requires the next run to test the previous run's forward question *before
adding anything new*, while the weekly bet carries no such clause. A role cannot arbitrate
between its own priorities. That is what the second role is for, and it is why the split is
along *instrument versus product* rather than along *new work versus old work*.

~~**Restraint test, dated:** if by the **2026-10-25** review the Assertions Engineer has not
cleared at least three inherited items, and the standing-assertion count has grown faster
than this queue has shrunk, the split addressed the wrong constraint and the role folds
back.~~ — **REPLACED 2026-10-04, after one week, and the reason is that this operation's own
rule about bets applies to its own restraint tests.**

**Why it was replaced, stated against myself because I wrote it.** The 09-27 review ruled, in
the same document, that *a bet whose outcome the operation does not own is a request, not a
bet.* This test fails that standard twice.

- **Its second limb punishes the role's charter.** *"The standing-assertion count has grown
  faster than this queue has shrunk"* — read against the role's first week, that is **+3
  assertions against −1 queue item**, so the limb fires. But all three assertions came out of
  forward questions that **bit** (#73, #75, #79 and onward), and the one cleared item was the
  **oldest and most-owed thing on the board**, closed on day one of the role. The role's own
  persona says *you do not add an assertion to make the count go up.* A test that converts
  assertion count into a score — and a negative one — contradicts the file it is written in and
  would fail a role having its best possible week.
- **Its first limb includes an item the split assigns elsewhere.** Item 2, the served-bytes
  manifest, is marked **[AE]** and its deliverable is *a manifest emitted into `dist`* — a
  served byte, which the split's own standing exception assigns to the **Web Developer**
  (*"a fix that changes served bytes is the Web Developer's, even when an assertion found
  it"*). And the three staged patches are blocked on a credential **no persona holds** (issue
  #7). *Counting items the role may not finish is the same error as counting a bet the
  operation cannot read.*

**The replacement test, dated 2026-10-25, and it is one number.** The split exists to make the
queue get **reached**. So:

1. **The age of the oldest open item on this queue is LOWER on 2026-10-25 than the 28 days it
   reads today.** One number, owned entirely by the role, moved only by doing the thing the
   role was created to do. Assertion count is not in it, in either direction.
2. **The one-queue rule's displacement line appears in every QA log in the window** — *which
   head did this run take, and what did it displace.* A displacement nobody writes down is how
   an item named ten times becomes an item named eleven times.
3. **If the oldest age has climbed instead, the split addressed the wrong constraint** and the
   role folds back — and the fallback is already known: put the queue head into the RUNBOOK's
   binding forward-question slot by force, which is the 2026-10-04 one-queue rule without the
   persona.

Recorded here so it is checkable by looking, exactly as the trigger above was — and the whole
point of re-writing it at week one rather than discovering at week four that it was unmeasurable
is that **a test is an instrument, and an instrument is proved before it is trusted (#35).**

## Footnote — the patch queue nearly repeated this file's own defect

Found while reconciling today: **blocked patches live in two directories.**
`agents/patches/` holds two `.patch` files and a README; `agents/tools/patches/` holds one
`.md`. `CLAUDE.md` names the second; **issue #7 names the first.** Two homes, one queue,
one week after this file was opened to stop precisely that. Consolidated today into
`agents/patches/` (the older home, the one the founder-facing issue names) with an index;
`agents/tools/patches/` now carries a pointer only. **The general shape, for the third
time in eight days: a list with two homes has no count, and a thing with no count cannot be
caught drifting.**