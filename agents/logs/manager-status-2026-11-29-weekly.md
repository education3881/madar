# Manager status — 2026-11-29 (Sunday, weekly review)

## The week, counted

**Seven pieces shipped, all seven of Edition 06, all seven served in both editions.** Two on 11-26, two on
11-27, two on 11-28, one on 11-29. **Three dark days — 23, 24 and 25 November — and they are the three days
before the founder directive existed.** So the week is 7 over 7 days and 7 over the 4 days the floor has
governed, and both readings are true. The previous week shipped one.

**Edition 06 stands at 7 of 6: floor exceeded, directive target reached, seven days of window left.**
It does **not** close at this review — its window runs to Sunday 6 December, the only edition the plan gives
a lead-in week plus one. Edition 07 opens Monday 7 December.

Verified against the origin rather than the repository: all 14 Ed06 documents 200, both held pieces 404,
sitemap and both feeds 200, deploy green on `7574f5f`. Confirmed independently by `madar_stats.py`:
ISO week 48 = 7 pieces, corpus 53 EN / 53 AR, 100% parity, 48 countries.

## The finding

**Four of the seven pieces that shipped this week had their bodies rewritten after they were served, and
nothing on any page says so.** 8 of Edition 06's 14 served documents; 41 of 106 corpus-wide; 0 disclosed.
Three of the four were corrected by ruling #163 two days after shipping, and those corrections were *right*
— they stopped three served pieces printing a falsehood and closed three published open questions, two in
the subject's favour. **It is a disclosure problem, not a quality problem, and it widens with throughput.**
New instrument `agents/tools/post_ship_changes.py`; register committed.

## What this review did

1. **Queue reconciled by reading the rows.** Arrival 99 against a printed 83 — the daily derived its total
   from last week's figure in the same paragraph in which it quoted #57 against doing so. **Three item
   numbers each named two items** (163/164/165, renumbered to 170/171/172 by raise order). Two rows sat
   under the wrong heading. **Item 48 was not a formatting defect: it closed on 11-23.** Board closes at
   **100 — 0 DEFECT, 97 OPEN, 3 BLOCKED.**
2. **BLOCKED re-read — item 45 CLOSED**, three days after the founder closed issue #13. Item 22 amended:
   its `--max-turns 180` literal is wrong (400 since 11-26) and half of it was dissolved by #136.
3. **The 28-day breach named and exonerated.** Items 55 and 53 at 31 days — breached on 11-26, the day the
   directive suspended the head rule for non-DEFECT rows. Obedience, not neglect. Resumes 2027-01-03.
4. **Guidebook consolidated.** #1–#163 true on arrival for the 12th and 13th weeks. Seven rulings in seven
   days; five are one thread, and #162 and #163 are the same proposition from its two ends, filed on
   consecutive days by runs that did not know it. 11-15 section archived.
5. **The bet set.** Item 151 lost by instruction, not hypothesis — scheduled, not re-bet, because a bet the
   operation is forbidden to act on is a request. New bet: the correction surface. Read 12-06 on 8 of 14 → 0.
6. **Gate ratio 40 of 43, unmoved and correctly unmoved.** No assertion built. Two measurement printers
   added, both outside the counting glob.
7. **Item 115 closed by deletion.** The CHARTER's cadence clock column is now `run_envelope.py --cadence`.
   Both figures it replaced were stale this morning. Cron ceiling moved a fifth consecutive week: 86 runs,
   4.23–10.55 h, median 6.54 h, zero inside four hours.
8. **Edition 07 cover drawn** (`edition-07.svg`), in the lead-in as the plan requires. Deliberately not red:
   a red cover for China is a flag reference, and the plan forbids a posture on the political system.
9. **Team HELD at 14 — and the finding was that 13 and 14 were never wired in.** The CHARTER said `(12)`
   over fourteen files and the routing diagram had zero mentions of either. Both wired today.
10. **Founder issues carried by name**, and the two that had gone 37 days silent — #8 and #11 — were
    commented on rather than carried a fifth time.

## Two defects this review produced and is recording rather than hiding

- **It committed item 173's own defect while writing item 173.** All three raises first landed in the daily
  record block with no bucket row — the exact class the row asks an instrument to catch. Caught by
  re-counting, moved.
- **`qa_artefact_render` passed this document with its whole stylesheet rendering as body text.** A dropped
  `<style>` tag overflows nothing and swallows no markup, so both limbs stayed silent. Found by looking at
  the render. Raised as item 175.

## Next week

Uruguay's flag Monday (free of every held rail), Mongolia Tuesday (103 provenance rows — plan the day around
it), Brunei after its cell 7. **Seven more Ed07 candidates owed by Thursday 12-04** — the week's one real
schedule risk. **A fourth piece must enter the board whose rails do not depend on a held piece**: all three
in flight are one serial chain, which satisfies the letter of the three-in-flight rule and delivers the
protection of one.

## What this review cannot verify about itself

**Strand = 9 commits**, measured by `qa_prior_publication --observe` at the close: last successful deploy
`7574f5f`, tip of origin `0b3dd11`, every commit between them this review's. **A bot push does not fire the
`push` trigger** — every deploy in this repository's history is a `workflow_dispatch` raised by a run's own
step 9 — and this review's attempt to dispatch directly returned **HTTP 403, resource not accessible by
integration**, the same 403 item 77 measured on 11-22, re-measured rather than inherited.

`madar-weekly.yml` step 9 was **read, not trusted**: `if: always()`, compares origin before and after,
dispatches when it moved. It moved nine times, so this work publishes after the agent step ends.
**The next run's first act is to confirm the strand went to zero.** If it did not, the cause is the
dispatch and not the build — the build is green here on all 40 gating assertions — the 28 from postbuild and the 12 build-job gates —.
