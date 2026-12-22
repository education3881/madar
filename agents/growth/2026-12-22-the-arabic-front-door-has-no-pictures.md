# Growth — 2026-12-22. The two home pages carry the same pieces through two different components, and only one of them has pictures

**One action, measured on the served bytes of the live build rather than on the templates, and the finding is
an asymmetry on the one page the Arabic reader lands on.**

## What was asked

Edition 09 has served three pieces this week. The growth question is not *are they published* but **what is a
reader actually offered** — so: how many served pages link to each of the three, from where, and is the
answer the same in both editions?

## What was measured

Over all **254** served documents in `dist`, counting inbound links to each of the three newest slugs.

| slug | pages linking the EN url | pages linking the AR url |
|---|---|---|
| `fe-y-alegria-thirteen-years-ten-entries` | 9 | 9 |
| `entreculturas-spanish-in-july-english-in-october` | 9 | 9 |
| `sierra-leone-eight-counters-no-year` | 9 | 9 |

**Nine and nine, perfectly symmetric, and far above the one inbound link `qa_body_links` requires.** For the
Sierra Leone piece the nine are, identically in both editions: the home page, the editions page, the map,
three browse facets (`country/sierra-leone`, `region/africa`, `topic/statistics`) and three sibling articles
(`bo-teacher-chalk`, `yemen-teacher-pay-continuity`, `sierra-leone-sleic-outcomes`). **The site graph around
this week's content is healthy and it is equally healthy in both languages.** The feeds agree: 83 items each,
equal to the 83 approved pieces on disk, with all three present in both.

## THE ONE REAL DIFFERENCE, AND IT IS ON THE FRONT DOOR

Of the eighteen inbound links, seventeen are matched pair-for-pair. The exception is the home page: **the
English home links each piece TWICE and the Arabic home links it ONCE**, and the reason is not a missing link.
It is a different component.

| | English home (`web/src/pages/index.astro:268-271`) | Arabic home (`web/src/pages/ar/index.astro:198-205`) |
|---|---|---|
| element | `<article class="secondary">` | `<li class="piece">` |
| first link | `secondary__thumb`, wrapping `<img width="360" height="240">` | — |
| second link | the title | `piece__link`, wrapping meta, title and dek |
| class occurrences on the page | `secondary__` ×16, `secondary__thumb` ×2 | `piece__link` ×3, `secondary__` ×0 |
| **images of a piece** | **2** | **0** |

**Both home pages surface the same three article links, so no piece is missing from either front door and
nothing is unreachable.** What the Arabic reader does not get is a **picture** — and the asset exists:
all three pieces carry a hero still at `web/public/stills/<slug>.svg` and a raster share card at
`web/public/og/<slug>.png`, both on disk, both already served to the English page and to every social
consumer. **The Arabic home page is the only front door in this publication that shows a reader no image of
the work behind the link**, and it is the edition the CHARTER calls *a distribution advantage, not just a
translation cost.*

A thumbnail is a click target and a reason to click. The cost of leaving this is not a broken page; it is
that the Arabic reader is offered a smaller target and less information about the same three pieces, on the
page most likely to be their first.

**Raised as standing-queue item 213, not fixed here.** It changes served bytes in a template, which is the
Web Developer's by the 2026-09-27 split even when another function found it, and the choice it needs is
editorial rather than mechanical: the Arabic home's list is a deliberate, dense, text-first design whose
typography is better than the English page's, and bolting a 3:2 thumbnail onto it may be the wrong repair.
*The row states the measurement and names the choice; it does not prescribe the card.*

## AND THE MEASUREMENT'S OWN FIRST READING WAS WRONG, IN TODAY'S EXACT SHAPE

The first pass reported **12 EN against 10 AR inbound for all three pieces** — a systematic +2, which is
exactly the kind of clean asymmetry that reads as a finding. It was an artefact of this desk's instrument:
the English URL `/articles/<slug>/` is a **substring** of the Arabic URL `/ar/articles/<slug>/`, so every
Arabic page was counted as linking the English piece as well as its own.

Corrected by subtracting the Arabic count from the English before reporting either, the answer is **9 and 9**
and the asymmetry is one link on one page.

*That is ruling #180 of three hours earlier, in the growth lane and with no gate involved: a comparison whose
two operands are not what the measurer thinks they are returns a confident number about the wrong
population.* **The lesson that generalises is the cheap one — when counting occurrences of one identifier
inside another, check first whether one is a prefix of the other** — and the reason it was caught is that the
+2 was *too tidy*: the same difference on three pieces of different ages and different link profiles is far
more likely to be the instrument than the site.
