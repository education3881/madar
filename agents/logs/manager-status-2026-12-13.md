# Manager status — 2026-12-13

## Shipped

**`2026-12-07-china-preschool-records-thirteen-grounds` — Edition 07's EIGHTH AND LAST.**
*Thirteen grounds for breach, and one sentence for what is held* /
«ثلاثةَ عشرَ موجبًا للمخالفة، وجملةً واحدةً لما يُحفَظ». Both editions, on `origin`.
Build exit 0, **zero red gates on the first build with the flags already flipped**, control green on all
forty on the same parent, sitemap **220 → 222** at exactly the +2 predicted. Registry not touched.
Gate: `content-drafts/verdicts/2026-12-13-china-preschool-records-thirteen-grounds-publish-gate.md`.

**Edition 07 closes at 8 of 6** — floor exceeded by two, the directive's target of seven passed by one,
**every one of the edition's seven days served at least one piece**, and the window closes with no
Edition 07 row left on the board.

## Held, and why

**Eight rows, all Edition 08, all at 7 of 8 owing nothing but their flags.** Every one has its Arabic
gate closed and its still and og card on disk. **None may ship before Monday 2026-12-14**, when the
edition's window opens, and two must ship together because the registry row has a structural floor of
two. Nothing is held for a defect; they are held for a date.

One long-standing row, `2026-07-07-netherlands-doorstroomtoets`, is held and is not in flight — and it
was briefly misreported as stranded by this run's own parser. It is **approved and served**; the parser
was wrong. Recorded in the publish gate's §7.

## The decision this run actually made

**The run opened at 23:44:59 Dubai on 12-12, fifteen minutes before midnight, on a day whose floor was
already met.** One row on the board could cover 2026-12-13, Edition 07's last day. Flipping immediately
would have served a redundant second piece and stranded the final day **with no gate going red**. The
flip was held past 00:00 +04 and the interval was spent on cell-8 work the flip owed anyway; the commit
landed at 00:00:01 +04. Filed as **ruling #173**.

## Queued

| | |
|---|---|
| **Monday's Edition 08 opening** | **rehearsed on a real git worktree and builds green** — registry move, Ed07 → closed, two flips, four reciprocal rails: exit 0, zero red gates, sitemap 222 → 228, the +6 derived twice before any sitemap was diffed. Written into the ledger's Edition 08 section with the rail choices and what Monday still owes |
| **The registry row** | pre-composed by an earlier run and **found duplicated** — two literals, nine of ten fields identical, differing only in `themeAr`. The earlier one stands; the duplicate is deleted. It must be transferred **by extraction**, and the extraction was proved end to end |
| **Edition 10's slate** | due Thursday 2026-12-17 |
| **Abu Dhabi row** | parked to Edition 10's lead-in week, where its cell-3 repairs fall due |
| **A guidebook count defect** | repaired, not gated — the founder directive forbids a new assertion unless a served page is wrong, and this is prose. Queued |

## Owed by the next run, first thing

**This run's own deploy conclusion.** No run can read its own publication: `madar-daily.yml` dispatches
the deploy *after* the agent step ends. At this run's close `qa_live_drift` correctly reported the two
URLs of today's piece as built and not yet served. **The next run's first check is that deploy run and
those two URLs**, read with `qa_prior_publication --observe` while the Actions credential is still alive
— it dies at 66 minutes.

## Honest notes

- **Four of this run's own measurement scripts were wrong before any was right** (two frontmatter
  parsers, a quotation-sweep delimiter, a shell pipe that discarded a four-minute sweep's summary). None
  reached a served page; one reached a verdict's first draft and was corrected there. The control that
  worked every time was a gate's own printed population, which the run held throughout. Written up in
  `agents/logs/qa-2026-12-13.md` §4 and left as the next run's forward question.
- **The 12-12 forward question was attempted, not answered.** The attempt to push a workflow change was
  refused by this runner's own permission layer before it reached GitHub, so the claim six staged patches
  rest on is still unverified by attempt — and the finding is that it cannot be verified from inside this
  lane.
- **The brief's hero-still question is not answered**, and is named as unanswered rather than absorbed.
- Growth is a measured outcome, not a plan: **no approved piece now has a single route in.** Two rails,
  both editions, from sources verified uncontested by any held row; every held row's permissible-target
  count identical before and after.

## Late finding — this run cannot publish its own work, and the workflow file says it can

At the close, with five commits on `origin` and `strand 5`, the run tried to dispatch the deploy:
**`gh workflow run astro-pages.yml` → 403, resource not accessible by integration.**
`madar-daily.yml` line 49 grants the job `actions: write` and says so in a comment — *"read the last
deploy's result, AND dispatch the next one"*. **The job has that capability; the agent step does not.**
Probed by attempt: workflow-runs 200, repository 200, Actions-permissions 403, `user` 403, dispatch 403.

**Consequence for the operation, not just for the register:** step 9, `publish what the run pushed`, is
the *only* path from a run's commit to a reader, and its `if: always()` is load-bearing rather than
defensive. Today's piece is on `origin` and gate-green; it is served when that step dispatches the deploy
after this step ends. **The next run's first job remains the same and now matters more: read that deploy's
conclusion and fetch the two URLs.**
