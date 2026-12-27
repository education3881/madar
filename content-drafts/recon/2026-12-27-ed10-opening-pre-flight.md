# Edition 10's opening, rehearsed on a worktree before the day it is owed

**Run:** the first content run of the 2026-12-27 Dubai day (opened 23:01Z = 03:01 +04).
**Why this run and not tomorrow's:** the board had no cell this run could take. Every one of the
fifteen held rows stands at 7 of 8 owing only its flag, and the sixteenth — S4, the Japan row —
reached 6 of 8 in this run with its one remaining cell, the Verifier, **barred from this run by the
2026-09-06 rule**, which requires a different run from the one that drafted cells 2 and 3. The day's
floor was met at 03:0x by Edition 09's eighth and last piece. So the turns went to the single
highest-risk commit of the coming week, **and the risk is not hypothetical: the Edition 09 opening
red a gate on its first build.**

**This rehearses the MECHANISM, not the SELECTION.** The two pieces flipped below were chosen to
exercise the opening, and tomorrow's run picks the actual pair.

## What an opening commit must do at once

1. Flip **two** pieces, not one. `qa_selector_coverage` limb 1 reds on an open edition holding
   exactly one approved piece and limb 2 on one holding none, so the floor of two is a property of
   the registry row and not a choice the board makes.
2. Add the Edition 10 row as open and move Edition 09 to closed, **in the same splice.**
3. Write at least one reciprocal rail back per flipped piece, or `qa_body_links`'s inbound limb reds.

## FINDING 1 — the registry row's two colours are NOT choices, and a prettier one reds the build

`public/covers/edition-10.svg` **already exists**, drawn before the registry row that describes it.
Its own stylesheet sets the kicker fill to **`#1F5C63`** and its page rect to **`#EFEDE6`**.
`qa_composition` limb 2 asserts that every inlined cover's kicker fill equals its registry colour, so
**the hex in that drawing decides the hex in the registry.** Both values were read off the drawing
rather than selected, and the rehearsed build then reported **20 cover kickers each printing its own
registry accent**, which is the derivation confirmed by the gate rather than by this desk.

*An asset drawn before the record that describes it constrains that record. The cover is not an
illustration of the registry row; for one field it is its source.*

## FINDING 2 — the 2026-12-21 comment defect does not recur, and the discipline that avoids it

That opening REFUSED on `qa_composition` limb 2 because the provenance comment above the new row
named ordinals in the registry's own field syntax, so the gate's parser counted them as rows — eleven
numbers against nine colours. The gate reads its ruler out of this one file with two plain patterns
and **cannot tell a literal from prose about a literal.**

The comment written here spells every ordinal **in words** for that reason, and says so in its own
last lines. Checked with the gate's own two patterns against the spliced file: **ten numbers and ten
colours, paired.** The warning is now carried in the file itself, where the next run to open an
edition will read it.

## FINDING 3 — the rehearsed opening builds green on the FIRST attempt

Exit 0, **zero FAIL and zero REFUSED of forty**, against this run's own tip as the control. Both
gates that specifically constrain an opening are CLEAN by name: `qa_composition` over 277 served
documents, and `qa_selector_coverage` at 457 of 499 asserted selectors reaching a page. Sitemap
**272 → 276**, which is the two pieces' four pages and **facet delta zero**; `dist/browse` **43 → 43**.

*The Edition 09 opening needed two builds and this rehearsal needed one, for the reason that
rehearsal's own lesson named: a pre-flight proves the change it makes, and an opening commit is that
change PLUS the paperwork. This one rehearsed the paperwork too.*

## FINDING 4 — a NAMED CASUALTY: one Edition 10 row has ZERO rail margin

`2026-11-22-abu-dhabi-irtiqaa-biennial-yield` carries four rails and **three of its four targets sit
at the cap of six**: `bahrain-bqa-five-cycles`, `bahrain-bqa-public-grades` and
`oman-school-performance-ratings`, all at room 0. **Exactly one target can be written back** —
`2026-11-12-england-ofsted-exempt-cohort`, at room 1.

**If anything spends that one slot before this row flips, the row cannot be flipped at all without
reding `qa_body_links`'s inbound limb**, and nothing in the build warns beforehand: the inbound limb
reds at the FLIP, which is the one moment a day cannot afford it. This row is the founder-assigned
one parked into Edition 10, so it is not a row the board can quietly drop.

*The standing sentence — a rail cap is a property of the board on the day and not of a piece — with a
name attached. Any run that writes a reciprocal into `england-ofsted-exempt-cohort` between now and
this row's flip strands the founder's own row.* By contrast
`2026-12-16-abu-dhabi-nursery-seats-two-announcements` holds **four** permissible targets and has
margin to spare.

## FINDING 5 — the cross-year risk is ALREADY CLOSED, checked rather than assumed

Edition 10's window is **28 December 2026 to 3 January 2027** and is the first in this publication's
history to **cross a year boundary**. The obvious exposure is the footer year: a build-clock year
agrees with itself across any two builds, so on 1 January every page would silently carry a wrong one
with nothing going red. **It was repaired on 2026-10-27 and the repair holds**: `copyrightYear`
derives the year from the newest commit touching an approved file or the chrome, not from the clock,
and `qa_emitted_dates` limb 5 asserts that no file under `web/src` reads the clock at all, against an
exemption list that is empty. The current build reports one copyright year across all served
documents, matching the sitemap's own date for the site root. **So the year moves when a 2027 commit
lands, deterministically, and this edition needs no action for it.**

*Recorded as a negative finding on purpose: the next run to think about this window should not have
to re-derive that it is safe, and "nothing to do here" is only worth anything when somebody checked.*

## What tomorrow's run still owns

- **Which two pieces open.** Ten Edition 10 rows stand at 7 of 8; this rehearsal names none of them
  as the choice.
- **The Arabic theme string.** The one written here is this desk's and is working prose, not a
  commissioned line.
- **Re-counting rail room from disk on the day.** Finding 4's arithmetic is true at this commit and
  is exactly the kind of figure a single flip moves.

The worktree was removed after the reading; nothing in it was committed.
