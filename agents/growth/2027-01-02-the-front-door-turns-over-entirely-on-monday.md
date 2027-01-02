# The front door turns over entirely on Monday, and nobody has written the date down

**2027-01-02, the DAILY run.** One concrete action, and it is a dated prediction with every operand measured
off disk rather than reasoned from the template.

## What the front door offers today, counted from `dist`

Both home pages, read out of the build this run made:

| Surface | article links | **distinct pieces offered** |
|---|---|---|
| `dist/index.html` | 21 | **10** |
| `dist/ar/index.html` | 10 | **10** |

The same ten documents, EN and AR, slug for slug. **All ten carry `edition: 10`.** The EN page's 21 links
against 10 distinct are the lead card's thumbnail and headline counting twice, not a second population.

**Against a corpus of 102 approved pieces, the front door offers 10 — 9.8%.** That is not a defect and the
mechanism is written down in the template: `index.astro:54` filters the approved collection to
`p.data.edition === currentEdition.number`, uncapped, lead plus the rest.

## What happens on 2027-01-04, derived

Edition 11's registry row goes `current` in the opening commit on Monday. The filter above is scoped to
`currentEdition.number` and nothing else, so **on that single commit all ten of Edition 10's pieces leave the
front door at once and Edition 11's approved rows replace them.** Three rows stand at 7 of 8 and the registry
floor is **two**, so the offered population goes from **10 to at most 3** — **2.9% of the corpus on Monday
against 9.8% today** — and it goes there in one commit, not over a week.

**Eight of the ten that leave were served in the last seven days**, and two of them — `adek-three-names-one-rule`
and `scad-ten-indicators-nine-changed` — inside the last four.

## What it is not, measured rather than assumed

- **It is not a removal.** `dist/editions/index.html` carries **102 article links and names all ten editions**,
  counted. Every departing piece stays reachable there, in the browse facets, in both sitemaps and in both
  feeds. What changes is whether a reader who did not come looking is *offered* it.
- **It is not new, and it is not an Arabic asymmetry.** Both editions behave identically, document for document.
- **It is not today's defect.** Nothing served is wrong. The standing-queue row raised on 2026-12-31 about the
  five untagged singles is the same mechanism read from the other side, and it is **OPEN, not DEFECT**, parked
  by the founder directive.

## Why this is the action and not an edit

The 12-31 note set out three repairs and said choosing between them is editorial. **This run does not choose
one.** What it adds is the thing that note could not have: **a date.** The turnover was always going to happen
at an edition boundary; the boundary is in two days, the magnitude is measured at ten pieces out and at most
three in, and no artefact in this repository said so before this file.

*An edition device inherited a discoverability property with nobody choosing it — the 12-31 frame. The part a
growth function can own without a founder's word is knowing, in advance and to the day, when the inherited
property will next bite.*

## The forward item

**Measure the same two counts on Monday evening, after the opening commit, and compare them against the 10 and
the at-most-3 predicted here.** It is two greps over `dist` and it turns a prediction into a measurement; a
prediction this file makes about its own artefact and never checks is worth nothing.
