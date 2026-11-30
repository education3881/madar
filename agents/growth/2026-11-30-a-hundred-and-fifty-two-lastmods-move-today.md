# Growth — 2026-11-30. One hundred and fifty-two `lastmod` dates move today, and nobody decided it

**The action: a read of the one discoverability surface this operation owns outright — the sitemap — and a
decision about what it will say tomorrow.**

**Traffic honesty first.** The site carries no third-party tracker by design, so there is no visitor number
here and none is estimated. Every figure below is read from our own artefacts.

## What is about to be published to crawlers

`served_dates --update` moved **152 of 168** page dates to today. The cause is ruling **#164**, filed this
run: every article page prints the archive snapshot date of each register it cites, those dates come from
`claim-registers.json`, and this run topped that register up to clear a gate for a **held** piece. So the
next deploy tells every crawler that **90% of the site changed today**, and in a strict sense it did — the
bytes moved — while **no editorial decision was made about any of those pages.**

**The decision, made rather than deferred: publish them.** A `<lastmod>` is a claim about bytes, not about
meaning, and the register that feeds it is output-bounded on purpose — that is the whole argument for
`served_dates` existing (standing-queue item 96). Suppressing a real byte change to keep a freshness signal
tidy would be the first time this operation lied to a machine to look better to it.

**What is NOT done, and why it is the growth question rather than the quality one:** a sitemap that reports
90% of its corpus as changed on a day when nothing was written is a **weak** signal, and a weak signal
repeated is a discounted one. The fix is not to suppress the dates; it is to stop a measurement register
from being a publication input in the first place — which is queue item **174**, and which belongs to the
Assertions Engineer rather than here.

## The graph, read the same morning

`site_graph_depth` over the built corpus: **168 routed pages, 2,676 same-origin links**, and from **each**
front door **all 108 article pages are reached** — 8 at one click, 54 at two, 46 at three, and **zero
unreachable from either door**. Both editions are fully reachable from the other edition's front door at one
extra click. **No orphan, and the deepest page in the corpus is three clicks from either home page.**

That is the condition the 2026-08-17 orphan sweep was written to protect, still holding 105 days later, and
it is the half of discoverability that does not depend on anyone else's crawler.

## Next

Nothing is queued for Growth tomorrow beyond the standing one: Edition 06's ninth piece has its rails
pointing at three shipped slugs, and its flip owes the three reciprocal edges in the same commit (the
2026-11-27 amendment). Growth took eight minutes today; content took the rest, which is the directive.
