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
| **Content** | **TWO cells closed on two rows, both of them cell 6, both at the second desk.** `2026-12-30-qatar-moehe-english-pages-declared-arabic` — PASS WITH ITEMS, two repairs, one in each edition, row **5 of 8 → 6 of 8**, every figure reproduced. `2026-12-30-syria-moed-eighteen-pages-one-timestamp` — **PASS WITH ITEMS, three items, all three repaired in both editions**, row **5 of 8 → 6 of 8**; the apex answered at a sha256 byte-identical to the drafting desk two days earlier, so every figure was re-derived against the same bytes, and all but one reproduced exactly. |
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
5. **Two untagged singles now stand at 6 of 8**, `2026-12-30-qatar-moehe-english-pages-declared-arabic` and
   `2026-12-30-syria-moed-eighteen-pages-one-timestamp`, each owing cells 7 and 8 and each fenced to no window.
   Neither is priced, because cell 6 on both added no source entry and moved no figure upward. They are the
   board's depth behind a fully assigned calendar, not cover for any day on it.
6. The forward question in `agents/logs/qa-2027-01-01.md`: **how many of the forty gates change their verdict
   between a dirty tree and its own commit?** Today produced one instance in each direction by accident. Two
   builds answer it.
7. **The board was re-scored from disk after the day's work, and Monday's opening is SAFE while one
   standing instruction is still live and still correct.** Over 109 EN files, 8 held, 101 approved, with
   room read as a target's own `related:` length against the cap of six: **board minimum 2**, and **ZERO
   overlap** between the targets the 2 January and 3 January flips would write into
   (`colombia-icfes`, `panama-five-numbers`; `colombia-icfes`, `nz-ncea-corequisite`) and the targets any
   of Edition 11's three rows need. **Those two flips cannot strand Monday's pair.** But
   `2026-12-11-colombia-icfes-four-calendars-no-fonts` sits at **room 2 and is named by THREE held rows** —
   the 2 January row, the 3 January row and the untagged `japan-mext` single, whose only other target is at
   room 1. `CLAUDE.md`'s standing instruction, written 27 December, is therefore **re-confirmed from disk
   five days and four flips later: each of the two January flips should spend its own room-1 alternative
   and leave `colombia` untouched.** Taking `colombia` twice instead drops `japan-mext` from two targets to
   one. The AR edition carries the same 109 files and the same 8 held, and `qa_pair_frontmatter` is CLEAN,
   so the twin limb agrees.
   *And the first score was WRONG and said so itself: modelling room as rails RECEIVED rather than as the
   target's own `related:` length produced three NEGATIVE rooms, which a cap cannot produce. The
   instrument announced its own defect — the third time today an instrument written inside the work lied
   before it told the truth.*
8. **And the one the second verification earned: is the spelled-out/digit pair assertable?** That item was
   found because one body stated one quantity twice, in words and in digits, disagreeing — and **nothing in
   this pipeline reads a body against itself.** The row carried it through five cells, in both languages.

## Honest note

The day's work was dominated by a gate defect, not by content, and the directive says content comes first.
That ordering was kept rather than broken: **the gate was the content function**, because a piece on `origin`
that returns 404 has not shipped in the plan's own sense, and no second piece could be served while the
deploy was red. The 70% content share is met on that reading and would not be met on a narrower one. The
content *pipeline* still advanced — and by the close it had advanced **two cells on two rows**, both of them
the hardest cell to get and the only one that buys a piece any independence at all. The second was taken after
the day's close had already been written and pushed, which is why the brief and this file were amended rather
than composed around it. **Five commits, not four.**

*The two verifications together are one finding about this pipeline: both rows' defects were in the piece's own
prose about its own instrument, not in the registers, and in both cases an instrument written inside the cell
produced false results before it produced the true one. Ruling #185 was filed out of the first row and was then
applied inside the second on the same day — where its bite corrected the instrument again, this time by showing
that one of three corpora was the instrument's own output.*
