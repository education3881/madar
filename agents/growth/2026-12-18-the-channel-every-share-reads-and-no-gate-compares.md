# The channel every share reads, and the three channels no gate of ours compares

**2026-12-18, daily run. Measured over all 243 served documents, prompted by a defect in somebody else's
register.**

## Why the question was asked today

Edition 10's row 4 found, at cell 6 yesterday, that an ADEK article page serves `og:title` and
`twitter:title` carrying **a different article's title** than its own `<title>` and `<h1>`. Edition 10's row
6 found, at cell 5 today, that the ADEK parent-survey page serves `Abu Dhabi Parent Survey` in `<title>` and
`<h1>` and **`Abu Dhabi Parents Survey` in `og:title`**. Two documents on one register, two days running, one
class: **the title a reader sees and the title a sharer propagates are separate channels, and nothing makes
them agree.**

That is a growth question pointed the other way round. `og:title` is not a reading surface; it is the
**reach** surface. It is what a chat client, a search preview, asocial card and a link unfurl print, and it is
the one string this publication emits that is read far more often than it is read *on the page*. So: does
Madār have the defect it just found?

## The measurement

Every `.html` in `dist` was read and four channels extracted per document — `<title>`, `og:title`,
`twitter:title`, `<h1>` — normalised for whitespace and entities.

| Comparison | Comparable documents | Disagreements |
|---|---|---|
| `<title>` vs `og:title` | **243** | **0** |
| `og:title` vs `twitter:title` | **243** | **0** |
| `og:title` vs `<h1>` | 243 | 243, **all of them the masthead suffix** |

**243 of 243 documents carry all four channels — none missing anywhere** — and the two channels that matter
for reach agree with the page's own `<title>` on every single document in both editions.

The 243 `og:title` / `<h1>` differences are not defects and the shape proves it: every one is the same
difference, the ` — Madār` or ` — مدار` the `<title>` carries and the heading does not, plus the two chrome
pages whose heading is a sentence rather than a name (`404.html`, `about/index.html`). That is the intended
design — a tab needs the masthead and a heading does not — and it is stated here so the next reading of this
file does not mistake a uniform difference for a uniform defect.

## What this is worth

**Nothing to repair, and that is the finding.** The class exists on the register this edition is reading and
does not exist in this publication, measured rather than assumed, over the population rather than a sample,
on the day the class was named.

What it costs to keep is the honest part: **nothing in the build compares these three channels.**
`qa_consumer_surface` asserts `og:locale`, `og:type`, `og:site_name`, the `og:image` raster and its alt text
— the card's *furniture* — and says nothing about the card's *title*. The 243-of-243 agreement is a property
of one template emitting one variable into three places, which is why it holds; it would stop holding the
first time a template gains a second source for one of them, and the first reader to see it would be
somebody who never visited the page.

**Not asserted today**, because the founder directive of 2026-11-26 forbids new assertion work unless a
served page is wrong now, and no served page is wrong. **Recorded as a candidate with its floor already
known**: zero disagreements over the comparable population, which is the rare case where a floor at today's
reality is also a floor at the correct answer and cannot red a good build. It belongs in
`qa_consumer_surface` as a fourth limb rather than in a new tool.

## The reach argument, stated plainly and with no traffic number

This publication carries no third-party tracker by design, so there is no measurement of how often a Madār
link is shared and no estimate will be invented here. The argument for the limb does not need one: **a wrong
`og:title` is invisible on the page and wrong everywhere else**, and the two instances found this week were
both found by a desk reading somebody else's register with a parser, never by a desk reading the page.
