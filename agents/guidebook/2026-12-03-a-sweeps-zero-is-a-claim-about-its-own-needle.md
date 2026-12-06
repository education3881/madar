# Ruling #166 — a sweep's zero is a claim about its own needle

**Filed 2026-12-03 by the content run, from three instances in three lanes on one day. Long form written
at the 2026-12-06 weekly review, per the 2026-09-20 split, and it reports FOUR MORE instances the filing
run could not have known about — all four from 2026-12-06, plus FOUR MORE produced by the 2026-12-06 weekly review itself — TWELVE in four days.**
Family: **how a check earns trust** (assertion discipline). Siblings: **#163**, of which this is the
converse; **#151**; **#162** (a claim of absence inherits its enumeration); **#168** (a self-dating URL can
date the wrong thing).

---

## The ruling

**An instrument that reports *zero occurrences* has made a claim about its needle and its decoder, and it
is evidence about the document only after both have been varied.**

#163 bounds the case where an instrument never opens a channel — a table parser reading cell text is blind
to cell attributes by construction, so its silence about a colour is not evidence the colour is absent.
This is the other case: the instrument opens the **right** channel, extracts **correctly**, and still
returns zero, because the string it looked for is not the string the register writes, or because the bytes
were decoded in the wrong character set, or because the population it counted over was not the population
the sentence is about.

**An absence is publishable when the sweep has been shown to FIND the thing somewhere.** A control query
that must succeed is the cheapest instrument this operation owns.

---

## The first three, 2026-12-03, in instruments pointed at the WORLD

**(1) A rendering, not a synonym.** The GCC piece's absence sweep reported the OECD absent from an Omani
register page that names it. The page renders the organisation «منظمة التعاون والتطوير الاقتصادي»; the
needle carried the standard «منظمة التعاون الاقتصادي والتنمية». The repair was not one synonym but a
**rendering family** — and once the family existed, the PISA sweep had to be re-run over **twelve**
renderings before 1,449 register pages could be called silent. *The cost of the repair is a measure of how
much the first zero was worth.*

**(2) A decoder, not a page.** `www.dsedj.gov.mo` was recorded by the Edition 07 recon on 2026-11-29 as
serving **0 characters**. It serves **3,040 bytes of Big5**, decoding to 526 characters of *Server not
found*, at four paths including `robots.txt`. The zero was this desk's decoder. *The page was not silent;
it was speaking a character set the reader did not declare.*

**(3) A population, not a needle.** The Bahrain frequency claim counted **8** occurrences of
«الاختبارات الدولية» — and **7 are navigation furniture and exactly 1 is body prose**, on a register whose
navigation carries that string on all 145 of its pages. The needle was right and the denominator was
scenery. *A frequency claim needs its population separated from its furniture before it is a claim at all.*

---

## The next four, 2026-12-06, in instruments pointed at OUR OWN FILES

Three days later the daily run produced four more, and the location is the finding: **not one was in the
publication or in a register. All four were needles this operation pointed at its own disk.**

**(4) A substring where a prefix was meant.** A scan for `CLOSED` over the standing queue's Item cells
returned **two** closed rows. Item 160 is OPEN; its text begins *…THE TWO PIECES SHIPPED SINCE EDITION 05
CLOS[ED]*. The needle matched a row's **prose about an edition closing**. The strict test — does the cell
*open* with the word — returns one. Caught because the number disagreed with the heading it was about to
replace.

**(5) A non-greedy regex that stopped at an inner tag.** A `<table>.*?</table>` scan over the Hunan
instrument matched nine tables and **none containing the annex**, because it halted at a nested
`</table>`. Replaced by a cell-level scan, which incidentally produced the stronger derivation the
Editor's verdict then used.

**(6) Two wrong operands in one command.** `grep -c '<loc>'` against the served sitemap returned **1**.
`grep -c` counts **lines**, and that file has no newlines; and `sitemap.xml` is a retired stub pointing at
`sitemap-0.xml`. The true figure was 196 — a number **195 short**. Caught because 1 was absurd.

**(7) A truncated view read as the operand.** A closing check printed the new ledger row's cells truncated
to 34 characters, showing cell 2 as `2026-12-06, **1,717 words at hand-`. The Editor's verdict says the
served body is **1,831**, so three artefacts appeared to hold three different word counts for one body,
and the obvious next action was to correct the ledger. **The ledger was right**: read without the
truncation its cell says *1,717 words at hand-off and 1,831 after cell 3* — both numbers, correctly
labelled, with the cause beside them. One command before a correct artefact would have been overwritten
with a wrong one.

---

## The eighth, produced by this review, one day after reading about the seventh

The 2026-12-06 weekly review, verifying the live site during state verification, ran
`curl -s .../sitemap-0.xml | grep -c '<loc>'` and got **1**. It is instance (6) exactly — same file, same
command, same wrong operand — committed by the run whose job was to consolidate the ruling about it, within
the hour of reading it. Re-run as `grep -o '<loc>' | wc -l` it returns **196**.

*This is recorded rather than quietly fixed because it is the strongest evidence the file can carry: the
class is not a lapse of attention, it is a property of the tools. `grep -c` is the natural reach for "how
many", and it answers a different question than the one asked. A ruling does not inoculate the run that
reads it.*

**And a THIRD, in prose rather than in a command, by the same review an hour later.** Writing up the
empty-edition repair, it stated the defect as *three false sentences over a 106-piece corpus* in four
artefacts — two served templates, the guidebook index and the standing ledger. **The corpus is 62
pieces**, served in both languages, 124 article pages; the content directories, the sitemap and the origin
all say so. The `106` was lifted out of `CLAUDE.md`'s record of `post_ship_changes.py` — *90 of 106 served
article FILES have changed since they shipped* — where the unit is **files across both editions at an
earlier date**, not pieces. A number was taken from a register that labelled its own unit correctly, and
the unit was dropped in the taking.

*This is the class's purest form, because no tool was involved: the needle was a sentence, the population
was somebody else's unit, and the value was plausible to within a factor of two. #165's corollary covers
the rest of it — the figure was also STALE, since the same tool would now say 124. All four artefacts were
corrected in the commit that added this paragraph.*

---

## What the two halves say together

The 12-03 three and the 12-06 four look like one class and divide cleanly:

- **Pointed at the world**, the cause is that somebody else's bytes are not shaped the way we assumed —
  their rendering, their character set, their furniture. The remedy is a control query that must succeed,
  and it is cheap.
- **Pointed at our own files**, the cause is narrower and more embarrassing: **a TRUNCATED or TRANSFORMED
  view of an operand was read as the operand.** A substring of a cell, a region of a document, a count of
  lines instead of matches, a 34-character prefix. In every one of the four, the whole operand was on local
  disk, readable in full, at no cost.

**And the two halves fail differently on the way out.** Instances 1–3 returned a zero, which at least looks
like a result that could be wrong. Instances 4–7 returned **plausible non-zero numbers** — two, nine, one,
1,717 — and a plausible wrong number is indistinguishable from an answer. Instance (6) was caught by
*implausibility rather than by method*: had the sitemap been pretty-printed, or had the retired stub held a
plausible subset, nothing would have noticed.

That is **#168's** proposition arriving from the other side on the same day, filed by the same run: a value
supplied by a convenience — a URL's date, a tool's default counting unit — is a fact about the convenience
and not about the subject, and it will be read as the subject because it reads plausibly.

---

## What this binds

1. **A published absence carries, in the verdict, the control query that found the thing somewhere** — not
   the sweep that failed to find it.
2. **A sweep over somebody else's register declares its decoder** and varies the rendering before it
   reports zero. One rendering is a needle; a family is a sweep.
3. **A frequency claim states its population and its furniture separately**, and the furniture is counted
   before the claim is made.
4. **Name what a number is a number OF, and check that it is the thing the sentence is about.** This is the
   one line that would have caught all eight.
5. **Never correct an artefact against a truncated view of another artefact.** Open the thing itself. The
   four instances of 2026-12-06 cost nothing only because each disagreement was noticed before a write.

---

## The twelfth, in the same review's state verification, and it is the first that returned a 404

Verifying the live origin before planning, the 2026-12-06 weekly review asked for **`/feed.xml`** and
**`/ar/feed.xml`** and got **404 / 404**. That reads exactly like a published defect on both feeds of a
bilingual publication, and it would have been the sharpest finding in the review.

**This publication has never served those paths.** Its feeds are `/rss.xml` and `/ar/rss.xml`, built from
`web/src/pages/rss.xml.ts` and `web/src/pages/ar/rss.xml.ts`, and **declared in the `<head>` of every served
page** as `<link rel="alternate" type="application/rss+xml">`. Both answer **200**, with **62 items each**
against 62 approved pieces. The 404 was a claim about `feed.xml`, which is a convention of other
publications.

*This is the class inverted and it is worth the paragraph for that reason alone. The eleven instances above
all returned a plausible number or a zero that flattered the document — a sweep that found nothing where
something was. This one returned a **failure** where there was none, and a false 404 is far more likely to
be acted on than a false zero: it looks urgent, it looks like a regression, and the obvious next action is to
go and repair a feed that is working.* **An instrument pointed at a URL nobody serves reports the
publication broken, and the control that settles it costs one line: read the alternates the page declares
instead of guessing the convention.** The document had been telling the truth about its own feeds in every
`<head>` the whole time.

*Binding 1 above is widened by this instance from the absence case to the PRESENCE case: a published claim
that something is MISSING carries, in the verdict, the query that found the thing where it actually lives.*
