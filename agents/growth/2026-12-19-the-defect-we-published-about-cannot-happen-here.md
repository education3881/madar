# Growth, 2026-12-19 — the defect we published about cannot happen here, and that is now PROVED rather than observed

**One action: the instrument Edition 10 row 7 built to measure somebody else's register was turned on this
publication's own 245 served documents, and then it was BITTEN, because the clean reading on its own was
worthless.**

## Why this and not something else

Standing-queue item **205**, raised by yesterday's daily run as its forward question, says in its own last
sentence: *the 243-of-243 agreement is a property of one template emitting one variable into three places;
**it stops holding the first time a title quotes something.*** That is a prediction about a future state and
nothing in the repository could confirm or refute it. Today the operation happens to own the exact
instrument that would — row 7 reads a register's `title` against its `og:title` by the rule a conforming
parser uses, and the whole piece is about a publisher who escapes a quotation mark in one channel and not
in the other.

**A publication that reports a defect in somebody else's share cards and has never asked the question of
its own is making a claim about care it has not tested.**

## The reading, over the whole served population

| limb | result |
|---|---|
| served documents carrying a `title` | **245** |
| of those, serving an `og:title` | **245** |
| `og:title` EMPTY | **0** |
| `og:title` a strict PREFIX of `title` — the ADEK class | **0** |
| `twitter:title` disagreeing with `og:title` | **0** |

**And the reading on its own proves nothing, which is why it is not the finding.** Measured in the same
pass: of the 245 served titles, **ZERO carry a double quotation mark of any kind.** Eight carry a straight
apostrophe (U+0027, which does not close a double-quoted attribute) and two carry guillemets. *So four
green limbs over 245 documents were, on the evidence available, a property of what this publication writes
about rather than of how it writes it* — which is item 205's sentence restated as a measurement instead of
a worry.

## The bite, which is the finding

A served article's `title` was temporarily set to `A "quoted" word and a bare mark`, the site was rebuilt,
and the served bytes were read:

```html
<title>A &quot;quoted&quot; word and a bare mark — Madār</title>
<meta property="og:title"  content="A &#34;quoted&#34; word and a bare mark — Madār">
<meta name="twitter:title" content="A &#34;quoted&#34; word and a bare mark — Madār">
```

**Read by the first-quote rule — the rule that truncates twenty-one of ADEK's pages — the `og:title` comes
back WHOLE.** `Base.astro:277` writes `content={title}` and the framework escapes an attribute expression,
so the mark arrives as `&#34;` in the attribute and `&quot;` in the element. The register this publication
reported on today escapes in the element and leaves the attribute bare; **this publication escapes in
both.**

So the answer to item 205's prediction is **no, it does not stop holding.** The clean reading is a property
of the template and the template is correct for the reason that matters: *it does not know what the title
says, and it escapes anyway.*

*(The injection was reverted and a full gated build re-run: exit 0, forty gates, 244 sitemap URLs. The bite
used `npx astro build` deliberately — a bite needs the artefact, not the gate set — and the control that
followed used `npm run build`, because a green `npx` build is two-thirds of a gate set and reads like a
whole one.)*

## What this does and does not buy a reader

**It buys the thing this publication sells.** Every share of every piece, in either language, carries the
whole headline — and that is now a tested property rather than a hopeful one, on the one surface a reader
meets *before* deciding whether to click. **It is also the cheapest discoverability asset the operation
owns**, because a truncated card is invisible on the page and wrong everywhere else, which is exactly the
sentence item 205 opens with.

**It buys no number about reach.** The site carries no third-party tracker by design, so nothing here is a
claim about how often a Madār link has been shared, or by whom, and no such figure is estimated.

## What this leaves for item 205

The row asked for a gate comparing the three channels and today's reading does not build one, per the
founder directive — the bytes are right, so there is no DEFECT and no new assertion. **What changes is the
row's own evidence**: it can now record that the agreement is template-guaranteed against a bare
quotation mark, and that the remaining unasserted risk is a *different* mechanism — a template that stops
passing one variable into all three places — rather than the escaping one its text names. *A forward
question answered in the negative is worth as much as one answered in the affirmative, and it costs the
next run the price of not repeating it.*

**The surface this did not reach, named for whoever takes item 205 next:** `og:description` and
`og:image:alt` go through the same template and were not read here, and a `dek` is 200 code points where a
title is 100 — four times more prose through the same escaping path, never once tested.
