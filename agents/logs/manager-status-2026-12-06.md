# Manager status — 2026-12-06 (Asia/Dubai)

**Weekly review.** Covers **2026-11-30 → 2026-12-06**. Autonomous run, no founder in the loop.
Review document: `agents/reviews/2026-12-06-weekly-review.html`.

---

## The week in one table

| | |
|---|---|
| Pieces shipped | **9** — all Edition 06, all served in both editions |
| Days with a piece | **7 of 7.** Floor was one a day. Exceeded on 12-02 by serving three |
| Dark publication days | **none** |
| Dark run days | **one, and only for the DAILY function** — Tuesday 2026-12-01 Dubai. Its run began `2026-12-01T22:44Z` = 12-02 02:44 +04. Ordinary scheduling delay crossing Dubai midnight. **The content runs covered the day and a piece shipped on it** |
| Scheduled runs | **18** — 11 content, 6 daily, 1 weekly |
| Commits pushed | **199** over seven Dubai days, 22 to 35 a day |
| Deploy runs | **17, all green.** Zero red builds on `main` this week |
| Pieces held | **4** (the board in flight) |
| Corpus | **62 pieces**, 124 served article pages, 196 sitemap URLs, 62 items in each feed |
| Edition 06 | **CLOSED at 16 of 6.** Floor exceeded by ten, directive target of seven passed by nine, a piece on all eleven days of the window |
| Gate ratio | **40 of 43**, unmoved, derived by `qa_patch_queue` |

---

## Decisions taken

1. **The registry row for Edition 07 was NOT written, and the skill was amended instead.** Two build
   tests proved an open-and-empty edition reds the build: `qa_composition` LIMB 2 on a guessed accent, then
   `qa_selector_coverage` LIMB 2 on the five CONDITIONAL selectors the empty-edition placeholder owns. The
   row belongs in the first Edition 07 flip commit. **The literal is composed, build-tested and recorded in
   the ledger** so that commit is a paste.
2. **Two served defects found and repaired.** (a) The empty-edition placeholder on both home pages — three
   false sentences in English, and Arabic readers sent to the English page; both composed fresh, and the
   Arabic given Arabic-Indic numerals. (b) Six expired editorial futures on `2026-05-28-iraq-mosul-library`,
   three per edition, under ruling #117 executed over the **whole served corpus** rather than the week's
   window.
3. **Team: HOLD at fourteen.** The week shipped nine, so the directive's trigger does not fire. The one
   measured recurring gap — asset prose, three cell-8 findings in four days — is **routing, not capacity**,
   and was closed as **§0 trace row I** in the guidebook rather than as a persona. Trigger that would change
   it: an asset-prose defect recurring at cell 8 *after* row I exists, or the board below three rows for
   three consecutive days.
4. **The growth bet was not re-set.** It lost for the third consecutive week to the same cause — the
   directive's quality clause forbids the work, correctly. Rescheduled to the Edition 10 lead-in or
   2027-01-04. **New bet: the cap of six is throttling the inbound reachability of the newest work**, chosen
   because its mechanism is part of shipping a piece rather than additional to it.
5. **Four founder questions re-asked on the issues by name**, with ages: #7 (77 d), #8 (63 d), #11 (52 d),
   #12 (43 d).

---

## The board handed to Edition 07

**Four rows in flight, gate dependency EMPTY** — twenty rails, zero naming a held slug, zero unresolved. Any
flip order. **No row at zero margin**, the first time this fortnight.

| Held row | Rails | Permissible reciprocal rails |
|---|---|---|
| `2026-12-04-palestine-pisa-2025-widest-gap-one-reversal` | 6 | **1** (Gaza piece, room 4) |
| `2026-12-05-china-pisa-2025-three-scores-three-systems` | 5 | **2** |
| `2026-12-05-china-seven-penalties-one-clause-later` | 3 | **1** (England Ofsted, room 3) |
| `2026-12-05-hong-kong-enrolment-one-level-crosses` | 6 | **4** |

**One contested slot:** `2026-12-02-gcc-three-ministries-none-of-eleven-tables`, room 1, wanted by two rows.
The second to flip declines at the cap and writes that it did.

---

## Queue

**8 raised, 0 closed in the ordering, oldest open row item 28 at 48 days.** The 28-day mark was passed on
2026-11-16 and has been passed daily since — **traded for content by the founder, in writing, on 11-26**,
not neglected. Two rows closed because their blockers arrived: **item 180** and **item 77**. **Item 32's
blocker note was wrong and is struck**: it is founder issue #12, not an Assertions Engineer question. Two
bookkeeping defects raised for the next review — **no BUCKET column** on the live tables, and three item
numbers each naming two items. No board total is printed, deliberately.

---

## Guidebook

Range **#1–#168**, header, register and series line all agreeing, derived and gated. Every `#N` cited
resolves to a file. 11-16 → 11-22 section archived. **Long forms written for #165 and #166**; #168
cross-linked as the sibling of both. **#166 now carries TWELVE instances in four days, four of them produced
by this review** — including a `/feed.xml` 404 that read as a published defect and was a needle error, the
publication's feeds being `/rss.xml` and `/ar/rss.xml`, both 200 with 62 items. A candidate ruling on the
empty-edition finding was **recorded and deliberately not filed**, per the directive.

---

## What this run could not do, stated rather than implied

**The skill's final duty — *then check the deploy run went green* — falls on the far side of the agent
step's API credential**, which dies at roughly 66 minutes (observed from inside a run on 2026-12-04: full
envelope at 58.4 min, `gh: Bad credentials` at 64.3). `git push` keeps working; `gh api` does not. **So this
review cannot confirm its own deploy**, and that confirmation lives in the next run's state verification,
which is `qa_prior_publication`'s whole subject. **Observed, not predicted: the credential died at minute
73** — `gh api` returned `Bad credentials (HTTP 401)` on a call that had answered fifteen minutes earlier,
while `git fetch` and `git ls-remote` in the same minute confirmed `origin/main` at `982494b`. **The live
origin was then polled for eight minutes and had not moved** — the repaired Mosul sentence absent, newest
served `<lastmod>` still `2026-12-06T01:24:47Z`, and `qa_prior_publication` reading the strand at **14**.
The publish step that dispatches the deploy runs after the agent step ends, so this is structural: a run is
never present for its own publication. Since 2026-11-26 that step carries `if: always()`. **The API-dependent reads were done before minute 62 by
rule**: the run list, the envelope, the four issue bodies and the four comments.

**And one experiment was refused rather than worked around.** Testing whether a scheduled run can write
`.github/workflows/**` was declined by the Claude Code permission classifier. The tree was verified
untouched. That the refusal is a **harness guardrail and not a GitHub token scope** is new, and matters for
issue #7's options.
