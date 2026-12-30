# The Arabic reader gets five per cent of the About

**2026-12-30, daily run.** The growth question of the day was reach, and it was asked of the served graph
rather than of anybody's memory: **can a reader get from a home page to everything this publication serves,
and how deep is it?** The answer is better than expected and it uncovered something else on the way.

## 1 · The served graph, measured by walking it

A breadth-first walk of `dist`, following only in-origin `href`s that resolve to a page the sitemap claims,
from each of the two home pages in turn.

| from | reached | depth 1 | depth 2 | depth 3 | **unreached** |
|---|---|---|---|---|---|
| `/madar/` (English home) | **292 of 292** | 12 | 145 | 134 | **0** |
| `/madar/ar/` (Arabic home) | **292 of 292** | 11 | 150 | 130 | **0** |

**Every page this publication serves is reachable from either home page in at most three clicks, and there
are no orphans in either direction.** Broken out, the symmetry is exact in the part that matters: from its
own home, **each edition's 98 article pages and 44 browse pages are within TWO clicks**, and the *other*
edition's entire corpus is within three, because the edition switch sits in the chrome of every page.

That is the 2026-08-17 orphan rule holding on a corpus three times the size it was written for, and it is
worth recording as a **measurement rather than a gate** (#93): a maximum depth is a property of the whole
corpus and of the chrome at once, and a ceiling at three would red the build on the day a facet crosses a
bar.

## 2 · What the walk found on the way, which is the actionable half

The depth-1 sets of the two homes differ by one link, and the difference is not a layout choice.

| | English | Arabic |
|---|---|---|
| non-article, non-browse pages served | **5** — `/`, `/about/`, `/editions/`, `/map/`, `/valence/` | **3** — `/ar/`, `/ar/editions/`, `/ar/map/` |
| the About destination | **`/madar/about/`**, a page | **`/madar/ar/#about`**, a fragment of the home page |

**There is no `/ar/about/`, and there never has been.** The chrome resolves correctly — every Arabic page
carries `href="/madar/ar/#about"` and the Arabic home carries exactly one `id="about"`, both counted on the
built output today — so nothing is broken. What is published is unequal, and the inequality is measurable:

| | served text | words |
|---|---|---|
| English `/about/` | **6,701 characters** | **1,140** |
| Arabic `#about` section | **369 characters** | **48** |

Boundary controlled two ways, because the operand is a slice of a document: cut at the next `</section>` it
is **369** characters, cut at the next `<section` it is **501**. Either way the Arabic statement of what this
publication is runs at **5.5% to 7.5% of the English one.** The reading chain is declared: `<main>` of the
built page, `<script>` and `<style>` removed, tags to spaces, entities unescaped, whitespace collapsed —
the same chain #182 asks for.

**This is not news and that is the finding.** `agents/logs/qa-2026-08-16.md` records the interim in its own
words: the Arabic chrome was pointed at `#about` on the Arabic home, *"This is an interim fix, and it is
named as one: the standalone Arabic About page is commissioned to the Arabic Editor, and the `/ar/about/`
href is restored when it ships. The comment in both components says so, so the interim cannot silently
harden."*

**It has been 136 days.** The comment did its job — it is still in both components and it still says
interim — and the thing it was written to prevent happened anyway. *A comment that names a fix as temporary
documents the intention; nothing in this repository measures the duration, and an interim that nobody times
is a decision that nobody made.*

## 3 · What this run did and did not do about it

**Did:** measured both sides, controlled the boundary, confirmed the interim still serves, and **raised item
229** in the standing queue, which is where an item that lives only in a QA log is supposed to go — the
commission predates the queue by five weeks, which is exactly how it stayed un-queued.

**Did not:** ship the page. The Arabic copy that would fill it is approved and already served, so the
temptation is to call this a move-the-bytes job, and it is not one: a new served page in one edition only
touches the hreflang reciprocity `qa_composition` asserts, the sitemap, `qa_census`, `qa_selector_coverage`
and the chrome of 292 pages. **The run reached this at minute 55 with the brief still owed**, and a
half-applied chrome change pushed at the close is the 2026-06-14 push-race defect by another route — which
this operation has already met once on *this exact file pair*, on 2026-08-17, when the Arabic About fix was
swept mid-edit and the deploy served a working feed href beside a dead About href.

## 4 · The bet this makes

The reach measurement says discovery inside the site is not the constraint: nothing is orphaned and
everything is three clicks from a front door. **The constraint is that one edition can be read about and the
other cannot** — an Arabic reader who wants to know who writes this, how a figure is cited, or why the
Arabic edition is composed rather than translated, gets forty-eight words and no URL to send anybody.
**The measurable claim, once the page ships: the Arabic About's served text within 20% of the English
page's, and `/ar/about/` reachable at depth 1 from the Arabic home**, both derivable from `dist` by the
walk above on any later day.
