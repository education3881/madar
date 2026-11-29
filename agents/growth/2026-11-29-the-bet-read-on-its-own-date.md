# The week's bet, read on the date it named — and it moved the wrong way

**Growth function · 2026-11-29 (daily run) · item 151, raised 2026-11-22, read today because the bet set
today as its read date.**

## The two numbers it asked for

Item 151 said, in writing: *"The reading is two numbers on 2026-11-29: the corpus sub-five-character total,
and the 22-page class's share of it (target: zero)."* Both read, from the same instrument over the same
population definition:

| | **2026-11-22** (before) | **2026-11-29** (today) | delta |
|---|---|---|---|
| documents rendered | 143 of 143 | **165 of 165** | +22 |
| fetches painting fewer than 5 characters | 54 | **71** | +17 |
| **bytes in those fetches** | **3,989,640** | **5,018,896** | **+1,029,256 · +25.8%** |
| share of corpus font payload | 7.27% | **7.83%** | +0.56 pp |
| pages carrying at least one | 48 of 143 (33.6%) | **63 of 165 (38.2%)** | +4.6 pp |
| **`amiri-normal-400-arabic.woff2` on this class** | **2,388,320** (22 pages × 108,560) | **2,822,560** (26 pages × 108,560) | **+434,240 · +18.2%** |
| fetches painting ZERO characters | 0 | **0** | unchanged |

**The target was zero and the number went up by 434,240 bytes.** The whole class went up by just over a
megabyte.

## Why, and this is the part worth keeping

**The repair never ran.** `git log --since=2026-11-22 -- web/src/components web/src/layouts web/src/styles
web/public/fonts` returns **one** commit, and it is the atlas (`/map/` and `/ar/map/`, the 11-26 growth
action). Nothing touched the chrome. **That is not neglect and it is not a failed hypothesis — it is the
founder directive of 2026-11-26 working exactly as written:** content takes 70% of every run, and *no
standing-queue work unless a served page is wrong now*. Item 151 is an efficiency finding, not a DEFECT —
the bytes being served are correct bytes — so every run since has correctly declined it. Today's run
declined it too, and spent the time on a DEFECT instead (item 163, three served pieces printing a
falsehood).

**So the interesting result is not the repair's absence. It is the growth rate.** The corpus gained 22
served documents in seven days — three pieces shipped, two atlas pages, and the `/browse/country/` pages
the new countries bring with them — and **the class grew by four pages of exactly 108,560 bytes each**,
because every new `/browse/country/` page fetches the whole Arabic Amiri face to paint the four characters
of **مدار** in the masthead. The arithmetic is exact: 22 × 108,560 then 26 × 108,560, no rounding.

> **This is the only item on the standing board whose cost is indexed to the founder directive's
> throughput.** Everything else on that board costs what it cost last week. This one costs more every day
> the publication succeeds, and it will keep costing more at four pages a week for as long as Editions 07
> to 10 ship a piece a day.

That reframes the row without changing its bucket. It stays **OPEN** — #116's boundary is a count of
artefacts that are *wrong*, and 108,560 correct bytes are not wrong. But an OPEN row that grows with
throughput is a different object from an OPEN row that waits, and the weekly review is the desk that
weighs one against the other.

## Handed to the weekly review, which runs after this one today

**Today is Sunday.** The weekly review has not yet fired (last: 2026-11-22) and this operation's two
scheduled runs share a concurrency group, so it will run after this brief is pushed. It owns the queue
reconciliation and the bet decision, and it gets three things from here rather than having to measure them:

1. **The after-register is committed**, `agents/stats/2026-11-29-font-payload-population.json`, beside the
   11-22 before-register. Two committed readings of one population, seven days apart, same instrument.
2. **The recommendation: make the repair, and make it as a chrome change proved the way item 116 was
   proved.** The masthead's `· مدار` is live Amiri text on every page. The CHARTER already requires
   brand-critical chrome to be inlined with a CSS-only fallback, and item 116 closed on a four-ruler
   equivalence proof for this exact artefact — advance-width delta 0.000px in three faces, zero differing
   pixels at 8×. **The bar is set rather than invented**, which is the condition under which a chrome change
   is safe to make.
3. **The reason this run did not make it, stated so the review can overturn it rather than discover it.**
   Three served pieces had their bodies corrected in this run's quality function. A chrome change touches
   **every** served page. Two independent changes to served bytes in one deploy, on a day whose floor was
   already met and served, is a worse trade than one — and the directive forbade the second anyway. *A
   measurement is not a licence to act on it in the same run.*

## The ownership test, re-run rather than inherited

The bet passed it on 11-22 and it still passes: no credential, no purchase, no third party, no founder
word, nothing in `.github/workflows/**`. The repair is a `web/` change and the measurement is a tool in
this repository. **The outcome is readable without anybody's permission**, which is the CHARTER's condition
for a bet rather than a request — and it has now been read twice on dates set in advance, which is the
first time a bet of this operation's has been.
