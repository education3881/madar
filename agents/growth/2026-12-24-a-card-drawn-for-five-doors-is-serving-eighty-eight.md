# A card drawn for five front doors is serving eighty-eight pages

**2026-12-24, daily run. Growth. Measured from `dist`, nothing repaired, raised as standing-queue item 216.**

## The measurement

Over all **259** served documents in this build:

| | count |
|---|---|
| documents declaring an `og:image` | **259 of 259** |
| declaring their own piece's raster card | **171** — 85 approved pieces in two editions, plus VALENCE's own card |
| declaring `/og/brand-card.png` | **88** |
| distinct `og:image` values | **87** — 85 article cards, VALENCE's, and one brand card |

The 88 are, enumerated rather than grouped: **78 browse facet pages** (36 country, 28 topic, 14 region,
across both editions) and ten more — `404.html`, `about/`, both browse hubs, **both `/editions/` pages**,
both home pages and both `/map/` pages.

## Why that is a finding and not a fact

`/og/brand-card.png` was drawn on **2026-08-26** and wired into **the five pages that then had no card at all** —
the front doors among them — as the repair for a share that travelled with no image. It is 28,673
bytes, 1200×600, correct, and still the right answer for a front door. **It now serves 88 pages, and 78 of
those are browse facets that did not exist when it was drawn.** The 12-21 growth note measured why: *the
browse surface grows by a field and not by the cadence* — a new `country` or `topic` value crossing the
`n >= 2` bar in `taxonomy.ts` emits two more pages, so this card's population grew **17.6×** by a default in
a template rather than by any decision anybody took.

**And the two pages it fits worst are the two whose subject is a set of pictures.** `/editions/` and
`/ar/editions/` inline **nine edition covers** — ten from the day Edition 10 opens — each a drawing made for
that edition, each on disk as an SVG, **and not one of them reaches a social consumer in any form.** A reader
who shares the editions page shares the same image as a reader who shares `/browse/topic/enrolment/`. *Ruling
of 2026-08-18 applies without a word changed: the asset exists, it resolves, and it is invisible to the
machine that would show it — because no major consumer renders SVG and no raster of a cover has ever been
generated.*

## What is NOT claimed

No traffic figure, no share count, no reach estimate. **This site carries no third-party tracker by design**
and the operation cannot read how often any page is shared. What is measured here is what a share *carries*,
which is a property of our own bytes and is readable without anybody's permission — the CHARTER's own test
for a bet.

## The cheapest repair, priced and not applied

The article pipeline already rasterises `public/stills/<slug>.svg` → `public/og/<slug>.png` at 1200×600. The
same generator pointed at `public/covers/edition-NN.svg` produces ten files of roughly 10 KB each, and the
two editions pages then declare the **current** edition's card instead of the brand card — one derived
expression, since `currentEdition` is already exported by `editions.ts` and already read by both pages.
**Not applied here:** it changes served bytes on two pages and the generator is the Web Developer's, the
directive forbids non-DEFECT work, and nothing is wrong now. The browse facets keep the brand card and should
— a facet page's subject is a list, and a list has no portrait.

**The forward half of this, deliberately unanswered:** a cover is the only asset this publication draws that
no reader is ever shown outside the editions page itself. It is not in a feed, not in a card, not on a home
page, and not in the piece it covers.
