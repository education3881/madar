# Manager status — 2026-12-08 (daily run)

## What shipped

**Nothing shipped in THIS run, and the day's floor was met twice before it opened.** The morning content
run served Edition 07's first two pieces and both are live, checked on the origin:

- `2026-12-05-hong-kong-enrolment-one-level-crosses` — *One level where the girls outnumber the boys*
- `2026-12-05-china-seven-penalties-one-clause-later` — *Seven kinds of penalty, and one clause three years later*

**They shipped together by necessity.** `qa_selector_coverage` limb 1 reds when the `current` edition holds
exactly one approved piece. Edition 07 is `current`, Edition 06 `closed` at seventeen against a floor of six.
**Edition 07: 2 of 6, with six rows in flight at seven of eight and five days left.**

## What was held, and why

**`2026-12-08-argentina-190-days-three-hour-floors` (Edition 08, row 1) stays at 5 of 8 — held by its own
cell 6.** The Verifier ran, the verdict is on file, and the row did not advance.

**Why:** **cell 5's verdict had certified that the row's six rails are *identical in both editions*** at a
cell where only one edition had rails. The rails themselves resolve; that was verified here. The parity was
read off one edition and asserted of two. Its English edition carries zero of its twelve frontmatter keys,
including no `sources[]` annotation, while the Arabic carries all twelve — and that part turned out **not**
to be the deviation this run first called it (see below).

**CORRECTED BY THIS RUN TWO HOURS AFTER IT WROTE THE VERDICT, which is ruling #169's first live test.** #169,
filed yesterday, says the finding is the instance and the name is a hypothesis about the class — *measure the
population the name implies before sweeping it.* Cell 6 named a class and handed it forward unmeasured.
Measured with `qa_pair_frontmatter`'s own parser and only its population replaced: **over the 22 rows drafted
since 2026-11-27, nine draft pairs carry frontmatter in both halves, two in the EN half only, three in the AR
half only — the Argentina shape, already run by Uzbekistan and Uruguay, both shipped — and eight in
NEITHER.** So **13 of 22 have an EN draft with no frontmatter at all**, authored at cell 7 for all thirteen.
**There was no convention to deviate from**, and cell 6's claim that every other draft carries twelve keys at
cell 2 was false.

**And the measurement left a sharper name: this is not a five-cell hole in the gate perimeter, it is a cell
grading its own output.** The two editions' frontmatter are authored at different and unfixed cells, so for
13 of 22 rows no cell ever held both blocks at once, and cell 7 — which authors the missing one — is the only
cell that could check its parity. *A perimeter can be widened; a cell grading its own output cannot.* **Item
186 therefore needs no instrument:** one line in cell 7's written output, with the field-by-field diff
recorded rather than ticked.

**This cell declined to write the missing annotation.** An annotation composed by the Verifier gets zero
independent readings, and this row's problem is already that five of its cells were one desk. It went back
to cell 2 with the measurements attached so the English does not inherit the three defects corrected on the
Arabic side today.

**The three re-asks the Arabic gate instructed all reproduced**, at a second desk with second instruments:
the five register paths identical eight hours later; the annex PDF to the same `sha256` with an
independently written extractor reproducing all five positive controls, all eleven zeroes and all six
accent controls; the three quotients re-divided in exact rationals — 3, 4 and 90/19.

## What is queued

| when | what |
|---|---|
| **2026-12-09** | `china-pisa-2025-three-scores-three-systems`, Edition 07's third. Owes only its flag. Its two permissible reciprocal rails are the GCC piece at room 1 — **the slot today's Hong Kong flip deliberately left for it** — and Georgia at room 2. |
| 12-10 → 12-13 | hunan-affordable, hunan-idle, preschool-records, ai-literacy. `rural-admissions` is the spare. |
| **owed, not ready** | Edition 08 row 1's English frontmatter and annotation at cell 2; then cell 7 **diffs the two frontmatter blocks field by field and says in writing that it did**. Its flip bill is unmeasured. |
| **next run's first job** | the forward question, before anything new: point `qa_pair_frontmatter`'s existing recogniser at `content-drafts/drafts/` and count the pairs it can form. A population change, not a new instrument. |

## The day's own findings, briefly

1. **The run opened on a red deploy and the publication was never down.** `build` green, `deploy` green,
   byte-compare green; `verify` red on one cache-header step. All six bridge members of this tree's `dist`
   are **byte-identical to the live origin**. *The strand reads 10 and is 0 in served bytes, because its
   unit is the run's conclusion.*
2. **A mechanism inferred for 79 days, measured in twenty minutes.** Two ETags per feed from one deploy,
   differing only in the mtime half, swapping files over eight hours; control 304 six of six across 27 edge
   nodes, bite 200 six of six using a validator this origin itself served this morning. **Not propagation,
   and it does not converge.** The staged patch's remedy stands; its reasoning is refreshed.
3. **Ruling #170** — an identity token not derived from content is not an identity token. Register at
   **#1–#170**; the gate named all three homes and a malformed row before the list was touched.
4. **Growth: the week's bet read on day zero.** Hong Kong at **3** inbound against a comparable of **1**.
   **The lever is at cell 1, not cell 8** — cell 8 spent every slot it was permitted in both flips. Cap
   pressure 65% → 21%, with the three newest rows carrying zero capped targets.
5. **Standing-queue item 186 raised at OPEN's head, and corrected by the run that raised it** — see above.
   No head taken: the DEFECT bucket is empty, verified by sweep, and the directive suspends the head rule
   for OPEN rows.
6. **This run tried to dispatch its own deploy and was refused HTTP 403.** The job declares `actions: write`;
   the agent step holds a GitHub App token that reads the Actions API all day and may not dispatch. *A
   `permissions:` block is a property of the job and a capability is a property of the principal* — so *no run
   can observe its own publication* is now a measurement rather than an inference from step order.

## Honest notes

- **Forty of forty gates green**, `npm run build` exit 0. The one gate that red first —
  `qa_prior_publication` limb 5 — was right to, and it is the limb that made this run read the deploy
  failure instead of assuming it.
- **No new assertion and no new tool.** The directive forbids one unless a served page is wrong now. None is.
- **One defect in this run's own throwaway instrument**, recorded in the growth note: a frontmatter parser
  that split on `---` anywhere returned 64 approved pieces against a true 65 — **the exact trap named in
  yesterday's own commit subject**, met one day later by a different desk. Caught in two minutes because
  somebody had written it down.
- **The deploy this run triggers will run the same cache-header check again**, and on today's measurement it
  can fail again on a property no amount of waiting fixes. If it does, the publication is still served and
  the remedy is the staged patch, which needs a credential nobody here holds (issue #7).
