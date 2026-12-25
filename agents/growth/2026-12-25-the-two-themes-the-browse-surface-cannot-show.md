# The two themes the browse surface cannot show, and the country floor re-read against its own baseline

**Growth, 2026-12-25 (Asia/Dubai), daily run. One measurement, no change made, and the outcome is readable
without anyone else's permission.** Derived with the facet model this run validated against a green control
build's own `dist/browse` at **39 of 39, name for name, in both directions** — stated because an earlier
pass of the same question used a second parser, returned **37**, and was wrong.

## What a reader can reach

| | measured 2026-12-25 over 86 approved pieces |
|---|---|
| facet pages per edition | **39** — region 7, topic 14, country 18 |
| distinct themes in the corpus | **18**, of which **14** have a page |
| **themes with NO page, by the bar's design** | **2 — `government-led programs` on 74 pieces (86% of the corpus) and `access` on 59 (69%)** |
| pieces reachable from at least one topic page | **76 of 86 (88.4%)** |
| countries measured | **63**, of which **18 have a page (29%)**; **45 are measured by exactly one piece** |
| pieces reachable from at least one country page | **47 of 86 (54.7%)** |

## The finding, and it is a design consequence rather than a defect

`web/src/lib/taxonomy.ts` emits a topic page at `n >= 2 && n < total / 2`, and its own comment says why:
*"a tag above that is a beat, not a theme."* **The reasoning is sound and its consequence at 86 pieces is
that the two things this publication most often writes about are the two things a reader cannot browse.**
Eighty-six per cent of the corpus carries `government-led programs`; there is no page for it, and there
cannot be one until that share falls below half.

**That is not an argument for moving the bar.** A page listing 74 of 86 articles is a second home page, and
the comment is right that it discriminates nothing. It is an argument that **the topic family cannot be the
answer to *what is Madār about*** — it is built to answer *what else is there*, and it does that well.

## The country floor, against the operation's own baseline

`taxonomy.ts`'s own header carries a Growth measurement from **2026-10-18**: the `n >= 2` country bar then
served **4 country pages out of 42 countries measured — 90% of them appeared nowhere on the browse surface
in either language.**

> **Re-measured today: 18 of 63 — 71% invisible.** The share of measured countries that a reader can browse
> has gone from **9.5% to 28.6%** in 68 days, and it happened with **no change to the bar and no growth
> work**: it is the cadence doing it. A directive shipping a piece a day accumulates second pieces on
> countries that had one.

*That is the most useful thing in this note. The 10-18 finding was framed as a gap to close by building
something; it closed by 19 percentage points on its own, because the floor is a function of corpus density
and the directive is a density machine.* **Forty-five countries still sit at exactly one piece, and each is
one piece away from two browse pages** — which makes a second piece on an already-covered country a
discoverability action as well as an editorial one, and is worth the Editor knowing when two candidates are
of equal merit.

## What was deliberately NOT done

No bar was moved and no page was added. Both are served-byte changes, the founder directive forbids work
that is not a DEFECT on a served page, and **nothing here is wrong** — every page the build emits is correct
and every piece is reachable, because `region`'s bar is `n >= 1` and is the one family that cannot orphan a
piece. The cost is coverage, not correctness, and a floor above today's reality would red every build
(#93's reasoning, fourth application).

**Carried to the next growth read:** the region family is the only one that reaches 86 of 86, and it does so
with **seven** buckets, the largest holding 30% and the smallest **one piece** (`region/N-America`). A
facet page listing one article is the exact dead end the country floor of two exists to prevent — and the
region family has no floor at all.
