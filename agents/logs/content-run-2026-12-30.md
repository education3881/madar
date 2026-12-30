# Content run — 2026-12-30 (Asia/Dubai), FIRST CONTENT RUN of the Dubai day

Opened **2026-12-30 00:57Z = 04:57 +04**. Killed 07:57 +04, so the whole window sits inside one Dubai day.

## What shipped

**`2026-12-16-abu-dhabi-nursery-seats-two-announcements`, both editions, at `83f4085`** — *Four thousand
seats, then twelve thousand, and no announcement naming both*. **EDITION 10's SIXTH, which is the founder
directive's floor of six met on the window's third day with four days of it left.** **Not a two-clock ship
and the control says so rather than the habit** — the prescribed form and the same command without `-local`
both return 2026-12-30 — so **the tally of twenty two-clock ships is unmoved for a third consecutive ship.**
It is the day's first ship and the day's floor was not met before it, **which is the opposite of the three
judgments before it**, where the floor was met several times over and the question was whether to spend the
board. *Today that question did not arise.* Zero FAIL and zero REFUSED of forty on the first flipped build,
control green on the same parent, sitemap **288 → 290** at exactly the +2 derived from `taxonomy.ts`'s own
facet bars before any flipped sitemap was read, browse 43 → 43, all three flip-sensitive bills free at 634
and 495 with zero provenance rows hand-written. **Three reciprocal rails written in both editions, each 5 → 6
to the cap, and the Peru row declined with room in it.** Gate:
`content-drafts/verdicts/2026-12-30-abu-dhabi-nursery-seats-two-announcements-publish-gate.md`.

## What moved cell

**`2026-12-29-scad-ten-indicators-nine-changed` — CELL 6, FAIL WITH ITEMS, four items, all four applied
in-run in both editions, so the row stands at 7 of 8 owing nothing but its flag.** Verdict:
`content-drafts/verdicts/2026-12-30-scad-ten-indicators-nine-changed-verification.md`.

**`2026-12-30-saudi-moe-every-address-one-dead-host` — FROM NOTHING TO 6 OF 8 IN ONE RUN**, across cells 1,
2, 3, 4, 5 and 7, the last taken out of order on the Mongolia precedent. **That breaks this edition's observed
one-run reach for a new row**, which was five (12-27 Maldives, 12-29 scad). It is **untagged**: Edition 10's
floor was met by this run's own ship and all four of its remaining days carry an assigned row, and Edition
11's theme is not named until 31 December under issue #19's default B. **What is next is cell 6 and it MUST
be a different run** (2026-09-06). **Cells 1 to 5 and 7 are all one desk, both verdicts declare it in their
own opening paragraphs, and between them they name NINE first checks for that cell.**

## What is next

**Cell 6 of the Saudi row**, by any run that is not this one — nine checks named, four of them reachable only
by an Arabic read. Then its cell 8, which inherits nothing owed at the gate and four rails at shipped slugs
with two holding room, re-counted from disk rather than quoted. **Edition 10's four remaining window days (31
December, 1, 2 and 3 January) each carry an assigned row at 7 of 8**, so the floor is covered without this one.

---

## Three lessons, in the order they cost something

1. **A FOLLOWED REDIRECT READS EXACTLY LIKE A DIRECT ANSWER, AND A PROVENANCE CLAIM IS A MEASUREMENT.** The
   Saudi recon's first draft recorded the ministry's index as answering `http` 200 with zero redirects. It
   does not: `http://moe.gov.sa/sitemap.xml` answers **302** to the https form, and four apex addresses
   tested over `http` returned four 302s. The fetch had followed the redirect, and a followed redirect
   reports the **final hop's** status and byte count — identical in every field a `-w` format prints. **The
   document was the same either way, digest for digest, so no count moved; the sentence about where the bytes
   came from was wrong.** *Every status code in both editions now names its scheme, and the correction stands
   at the top of the recon because the cause is reusable.* **And the correction made the finding larger**: it
   sent this desk back to `robots.txt`, which names one sitemap, at that same unreachable host.

2. **A CORRECTION APPLIED TO ONE FIELD IS NOT APPLIED TO ITS NEIGHBOUR.** Cell 7's facet model failed its own
   validation at **40 of 43**, missing `country/ghana`, `country/oman` and `country/yemen`, because
   `countries:` appears as an **inline array** as well as a block list and the parser knew only the block
   form — taking all three from 2 to 1 and under the `n >= 2` bar. **The same script already carried the
   inline/block fix for `themes:`, folded in from the 12-26 pre-flight, and had never had it for the field
   beside it.** *The only thing that caught it is the standing rule that a facet model is validated name for
   name before it is believed; a model that had merely been run would have predicted a flip cost off a guess
   wearing a measurement's clothes.*

3. **A REPAIR PASS IS AN INSTRUMENT, AND ITS SECOND PASS MUST BE TOLD WHAT ITS FIRST DID.** The Arabic gate's
   first repair wrapped 38 backticked Latin runs and then 8 bare ones in `<span lang="en">`, in two passes —
   and **the second pass did not know the first had run**, so four tokens ended up wrapped inside a wrapper.
   **The guard written to catch exactly this returned 0**, correctly and uselessly: it tested for the literal
   `<span lang="en"><span`, and the nesting here always carries a backtick between the two opening tags. A
   structural search for *an opening tag inside another's content* found all four at once. **Third time in
   three days this operation has watched a string search stand in for a structure and come back green** —
   after this morning's sitemap occurrences and the 12-28 document split — *and the repair is the same every
   time: count the structure.*

**AND ONE MEASUREMENT FOR THE ENVELOPE PARAGRAPH, AS A FIFTH BRACKET AND NOT A CONFIRMATION.**
`run_envelope.py` read the full envelope at **56.6 minutes** and returned
`CANNOT MEASURE — gh api exit 1: gh: Bad credentials (HTTP 401)` by **66.3 minutes**. The five brackets on
record now read: dead by 64.3, alive at 69.1, dead by ~88, alive at 59.6 / dead by ~75, and alive at 56.6 /
dead by 66.3. **They still do not intersect at any single figure.** **`git push` authenticated five more
times after the API credential was dead** — four cells and a bill — *so the banking rule outlives the
measuring rule, and the practice is unchanged: front-load the API reads, because a run cannot plan against a
number that moves.* **The remaining 113 minutes were measured off the run's own known start instant instead**,
which is what the wall clock costs once the API is gone: one arithmetic step, and no way to check it.
