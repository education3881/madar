# Ruling #173 — a run that opens before midnight holds its own deadline

**Filed 2026-12-13 at the point of filing by the daily run, out of that run's own publish gate for
`2026-12-07-china-preschool-records-thirteen-grounds`.** Family: **operating cost**, whose member count
this ruling takes to **EIGHT**.

---

## The rule, in one line

**A RUN'S OWN START TIME IS AN EDITORIAL OPERAND, NOT A LOG FIELD. WHEN A RUN OPENS SHORTLY BEFORE
MIDNIGHT IN THE OPERATION'S CALENDAR, THE SAME COMMIT IS A REDUNDANT SECOND SHIP OR THE DAY'S ONLY ONE,
AND NOTHING BUT THE CLOCK DECIDES WHICH — SO THE RUN MUST READ ITS OWN POSITION AGAINST THE BOUNDARY
BEFORE IT CHOOSES WHAT TO COMMIT, AND MAY HAVE TO HOLD WORK THAT IS FINISHED.**

## The case

The 2026-12-13 daily run opened at **2026-12-12T19:44:59Z**, which is **2026-12-12 23:44:59 +04** — the
operation's calendar is Asia/Dubai. It therefore began with **fifteen minutes and one second** of
2026-12-12 remaining.

The founder directive of 2026-11-26 requires **at least one piece to ship every day**. The board the run
inherited was:

| | |
|---|---|
| 2026-12-12's floor | **already met** — `china-rural-admissions-three-proofs-four-fakes` shipped that day |
| 2026-12-13 | **Edition 07's last day**, uncovered |
| rows able to cover it | **exactly one**, `china-preschool-records-thirteen-grounds`, at 7 of 8, owing nothing but its flag |
| the next eligible rows | eight, all Edition 08, **none of which may ship before its Monday**, and whose edition cannot be opened with fewer than two |

So the run held one finished piece and two candidate days for it, and the two were fifteen minutes apart.
**Flipping in the run's first fifteen minutes would have served a second piece onto a day whose floor was
already met and left the window's last day with nothing on the board able to reach it.** The flip was
held until after **20:00:00Z = 00:00 +04** and the cell-8 work — the rail re-count, the raw-bytes sweep,
the gate in writing — was done in the interval. The flip commit landed at **20:00:01Z**, one second past
the boundary, and the prescribed derivation returns 2026-12-13 with its control returning 2026-12-12.

## Why this is not an edge case

**It is a property of the cadence, measured rather than supposed.** `run_envelope.py` reports that all 93
scheduled runs since the 2026-09-15 offset change began **0.91 to 23.53 hours after their cron**, median
**6.61**, with 1 of 93 inside four hours. The cron is `23 4 * * *` — 04:23Z, 08:23 +04 — so the median run
opens in the Dubai afternoon and **the distribution's tail reaches all the way round the clock.** This run
began 15.4 hours late. A start time anywhere in a 22.6-hour band lands some share of runs within minutes
of the boundary, and **the operation now runs three jobs a day**, so the share compounds.

## What makes this a ruling rather than a note

**Every artefact in this repository already knew how to DERIVE the date and none of them said when to
ACT.** The 2026-12-04 amendment fixed the derivation — `TZ=Asia/Dubai … --date=short-local`, with the
control that the same command without `-local` disagrees — and the register carries **eight** prior
two-clock ships, each recorded as a labelling question: *which of two names does this one ship take?*

**This is the first case in which the two clocks named two different DAYS OF THE DIRECTIVE rather than two
labels for one ship.** In all eight prior cases the piece was going out either way and the only question
was what to call the day. Here the clock decided **whether the window's last day was covered at all** —
and it decided it in the first fifteen minutes of a 180-minute run, before the work the decision governs
had even been looked at.

*A labelling rule can be applied at the end. An operand must be read at the beginning.*

## The failure mode it forbids

A literal-minded run doing exactly what the directive and the ledger told it — *there is one row at 7 of 8
owing nothing but its flag; flip it* — would have flipped it immediately, banked a correct publish gate, a
green build and a true commit message, and **stranded 2026-12-13.** Nothing would have gone red. Every
gate would have passed. The ledger's count line would have read `Ed07 8 of 6` and been true. The only
wrong thing in the repository would have been a day with no piece on it, and **the artefact that recorded
the failure would have been the calendar, which no instrument of this operation reads.**

*That is the shape worth carrying: the cheapest way to miss the directive's one hard number is to satisfy
every check while being fifteen minutes early.*

## The practice this earns

1. **Read `TZ=Asia/Dubai date +%F` and the run's own `run_started_at` in the same breath as `git log`,
   at Step 1**, and state in the brief which Dubai day the run opened on and whether it will cross a
   boundary. `run_envelope.py` already prints `run started` — what was missing is converting it.
2. **Before flipping a flag, ask which day the flip will be dated and whether that day's floor is already
   met.** If it is, and a later uncovered day exists that only this row can cover, **hold the flip** and
   spend the interval on cell-8 work, which is never wasted.
3. **A run that crosses the boundary mid-run dates each artefact by the Dubai day it was written on**, and
   says so, rather than stamping the whole run with its opening date.

## What it does NOT say

It does not say a run should wait. **Waiting is forbidden and was not done**: the fifteen minutes went to
the rail re-count from disk, the re-fetch of three registers, a 214-span raw-bytes sweep and the publish
gate — all of it owed by cell 8 and all of it on the critical path. *The holding is of the COMMIT, not of
the run.* A run with nothing to do in the interval should do the next function and commit that first,
which #96 already requires.

It also does not license dating an artefact by whichever clock is convenient. The published date is the
Dubai one, always, derived with the 2026-12-04 form and its control.

## Siblings

- **The 2026-12-04 timezone amendment** — *a derivation is not correct until its units are, and a timezone
  is a unit.* That fixed the ruler; this ruling is about the thing being measured being a decision.
- **#122** — *an instrument that must be called is not a measurement of the resource it watches, it is a
  measurement of the runs that had slack.* Its subject is also the run rather than the publication, and
  the operating-cost family is where both sit.
- **#144** — *a maintenance rule licenses the whole sentence.* Same direction of damage: a rule that is
  green about the half it can see, over a sentence whose other half has gone wrong.
- **#165** — *a measured cost is not a paid cost.* Both are about a run reading an artefact's own claim and
  acting one step short of what the claim actually licenses.
