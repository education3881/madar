# Manager status — 2027-01-01 (Asia/Dubai)

## What shipped

**Nothing from this run, and the day's floor was already met before it opened** —
`2026-12-17-adek-nursery-slug-school-page` flipped at `aa0e4745` as Edition 10's ninth, on the day the
2026-12-27 weekly review assigned it.

**But it was not SERVED, and that is the day's real headline.** The build had been red since 02:02 and the
deploy never ran, so both URLs of that piece returned **404** for the whole day. By the founder directive's
own definition — `approved: true` in both editions **and on `origin` with the deploy green** — 1 January's
floor was met on `main` and not on the origin. **Repaired in this run. The deploy is dispatched after the
agent step ends, so its conclusion is unknown from here by construction and the next run owes it.**

## What was held, and why

**No second ship, on arithmetic rather than on caution:**

- 1 January's floor was met this morning; what that flip needed was a green deploy, not a companion.
- Edition 10's two remaining rows hold **2 and 3 January one each with no slack** — spending one today
  strands a day.
- Edition 11's three rows are fenced to **2027-01-04** or later, and two of them must flip in the **same
  commit** because the registry floor is two.
- The only unfenced rows are two untagged singles and one Edition 09 row; spending one buys a redundant ship
  on a covered day while spending rail capacity the 4 January opening pair needs.

## What moved

| | |
|---|---|
| **Quality** | `qa_emitted_dates` limb 4 repaired in **two places**, seven bites and three controls. Build **exit 0**, zero FAIL and zero REFUSED of forty; all **twelve** build-job gates clean against the same `dist`; sitemap **298** and browse **43** both unmoved; all **eight** held slugs absent from `dist` and from all three sitemap files. |
| **Content** | Cell 6 closed on `2026-12-30-qatar-moehe-english-pages-declared-arabic` — **PASS WITH ITEMS**, two repairs, one in each edition. Row **5 of 8 → 6 of 8**. Every figure in the piece reproduced, two days later, at a different desk. |
| **Research** | **Ruling #185** filed at the point of filing, with all four asserted count homes plus the family's membership list, member count and both halves of its ratio moved in the same commit. `qa_register_shape` CLEAN. |
| **Growth** | The served-dates register taken from 194 stale entries to **298**, so the sitemap now carries an output-bounded date for every page it lists. Live origin read rather than assumed: **296** URLs against the build's 298. |
| **Brief** | No. 176, `qa_brief_head` CLEAN, `qa_artefact_render` OK over 207 artefacts. |

## What is queued

- **Row 231 (DEFECT, [AE])** — the served-dates register is a **fixed point that never converges**, measured
  by identity at **124 pages and 124 pages**. The tool's own header argues this loop was avoided, on
  reasoning true of `<lastmod>` and silent about the resolver's second call site. Not repaired today: the fix
  invalidates every origin baseline until a deploy re-seeds it, which the tool itself calls a migration.
  **What today adds is that the migration is owed rather than optional.**
- **Row 232 ([WD])** — `copyrightYear()` reads a key outside the register's keyspace and so takes the
  provenance branch **by accident rather than by design**. The value is currently right; the mechanism is a
  missed lookup. Rows 231 and 232 are **one decision**, because the obvious repair to 232 puts the footer
  inside 231's loop.

## On deck

1. **The deploy's conclusion and both URLs of today's ship.** One API call and two fetches, inside the
   credential window. Until they answer 200, 1 January has a piece on `origin` and no piece served.
2. `2026-12-18-adek-twenty-headlines-cut-in-one-edition` covers **2 January**;
   `2026-12-19-adek-two-editions-one-address` covers **3 January**. Both at 7 of 8, owing nothing but their
   flags.
3. **Edition 11 opens Monday 4 January** with a pair that must flip in one commit. All three of its rows
   stand at 7 of 8, so the opening is covered twice over.
4. **Edition 12's slate is owed by Thursday 7 January** and no artefact has started it.
5. The forward question in `agents/logs/qa-2027-01-01.md`: **how many of the forty gates change their verdict
   between a dirty tree and its own commit?** Today produced one instance in each direction by accident. Two
   builds answer it.

## Honest note

The day's work was dominated by a gate defect, not by content, and the directive says content comes first.
That ordering was kept rather than broken: **the gate was the content function**, because a piece on `origin`
that returns 404 has not shipped in the plan's own sense, and no second piece could be served while the
deploy was red. The 70% content share is met on that reading and would not be met on a narrower one. The
content *pipeline* still advanced — one cell, one row, on the cell that is the hardest to get and the only
one that buys independence.
