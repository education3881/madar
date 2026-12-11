# Growth — the two theme labels this publication uses most, and the index neither of them has

**2026-12-12 (Asia/Dubai), daily run. Measured over the 70 approved pieces on disk after today's ship, and
dated against each piece's own flag commit rather than its `date:` field.** Readable without anyone's
permission: every number below is a count over this repository and a file list in `dist`.

## The reading

`web/src/lib/taxonomy.ts:113` gives a theme an index page on one bar:

```ts
push('topic', tally(pieces, (p) => p.data.themes ?? []), (n) => n >= 2 && n < total / 2);
```

The comment above it states the intent in the house's own words — *a tag on exactly half the corpus still
splits it, but a tag above that is a beat, not a theme.* The bar is sound and it has a consequence nobody
has priced:

| theme | pieces | share of 70 | index page |
|---|---|---|---|
| **government-led programs** | **56** | **80.0%** | **NONE** |
| **access** | **41** | **58.6%** | **NONE** |
| value of teachers | 26 | 37.1% | yes |
| learning outcomes | 17 | 24.3% | yes |
| assessment | 7 | 10.0% | yes |
| language and heritage preservation | 6 | 8.6% | yes |
| AI-readiness | 4 | 5.7% | yes |
| ECE access · student wellbeing · enrolment | 3 each | 4.3% | yes |
| education for displaced children · curriculum · female education | 2 each | 2.9% | yes |
| statistics | 1 | 1.4% | none — below the floor of two |

**The two labels with no index carry 97 of the corpus's 173 theme assignments — 56.1% of every theme this
publication has ever applied routes a reader nowhere.** A reader who wants *everything Madār has on access*
has no URL, and there are 41 such pieces.

## The dates, which are the part that makes this a finding rather than an observation

Recomputed piece by piece in flag-commit order, so each crossing is dated:

| date | n | theme | event |
|---|---|---|---|
| 2026-05-31 | 9 | government-led programs | gained its page at 4 of 9 |
| **2026-06-10** | **12** | **government-led programs** | **LOST its page at 6 of 12 — and has not had one for 185 days** |
| 2026-06-25 | 18 | **access** | **LOST its page at 9 of 18 — 170 days** |
| 2026-06-25 | 18 | value of teachers | LOST its page at 9 of 18 |
| **2026-11-29** | **53** | **value of teachers** | **REGAINED its page at 26 of 53** |

**`value of teachers` coming back is the mechanism's own proof, and it changes what the bar means.** It did
not come back because the desk used it less; it came back because **the corpus grew faster than the label
did**. So the ceiling does not measure a label's importance — it measures the label against the publication's
own growth rate, and under a directive that ships daily that rate is the fastest it has ever been.

## The bet, stated as arithmetic so next week can read it

Holding `access` at 41 — that is, applying it to no further piece — it regains its index when
**41 < total / 2**, so at **total ≥ 83**. The corpus stood at 70 after today's ship and the directive's floor
is one a day, so **the earliest date `access` can have an index again is 2027-01-01, thirteen ships away, and
only if not one of those thirteen carries the label.** It currently sits on 58.6% of the corpus, so the
realistic reading is that it does not come back by growth.

**`government-led programs` at 56 of 70 cannot come back at all on any plausible cadence** — it needs
total ≥ 113 with zero further use, which is 43 more ships at a label this desk applies to four pieces in
five.

## What this operation should and should not do about it

**Not a template change.** The bar is right and `qa_selector_coverage`, `qa_census` and the sitemap all agree
with it; widening it to admit an 80% label would publish an index page that is a second home page.

**It is an editorial taxonomy question and therefore the Editor's**, and it is raised as standing-queue item
**197** rather than decided here, because the directive puts content first and a taxonomy split is not a call
made at minute thirty of a shipping day. The shape of the answer is visible: **`government-led programs` on
four pieces in five is not a theme, it is this publication's subject**, and a label that describes the whole
corpus does no work a reader can use. Splitting it — by instrument, by level, by who runs the programme —
would give each part a page and would cost nothing in the build, since the bar admits anything between two
pieces and half the corpus.

**What today's ship shows in miniature:** `2026-12-08-china-rural-admissions-three-proofs-four-fakes` carries
three themes — `access`, `enrolment`, `government-led programs` — and reaches **exactly one** topic index,
`browse/topic/enrolment`, in each edition. Two of its three labels are above the ceiling. Its three browse
pages per edition are region, country and that one topic. *The piece is findable; two thirds of what it is
about is not.*
