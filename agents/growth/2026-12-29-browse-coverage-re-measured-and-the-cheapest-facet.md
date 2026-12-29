# Growth — 2026-12-29: the browse surface re-measured against its own 2026-10-18 finding, and the 45 countries one piece away from a page

**Daily run, 2026-12-29 (Asia/Dubai).** No traffic figure appears here and none can: the site carries no
third-party tracker by design, Search Console was never registered, and this operation does not estimate a
visitor number. What follows is **structural discoverability**, which is the one audience surface this
operation can read without anybody's permission.

## 1 · The 2026-10-18 finding, re-measured

`web/src/lib/taxonomy.ts` gives a country a browse page at **two or more** pieces, and its own header records
the measurement taken on 2026-10-18: **4 country pages served out of the 42 countries this publication
measured — the other 38, 90% of them, appearing nowhere on the browse surface in either language.**

Re-measured today off the approved corpus:

| | 2026-10-18 | **2026-12-29** |
|---|---|---|
| approved pieces | 44 | **96** |
| countries measured | 42 | **67** |
| countries with a browse page (`n >= 2`) | **4** | **22** |
| share served | **9.5%** | **32.8%** |
| countries appearing nowhere on the browse surface | 38 (**90%**) | 45 (**67.2%**) |

**The bar did not move and no growth action moved this. Content did.** The `n >= 2` rule is unchanged, the
comment explaining it is unchanged, and the share of the publication's geography that has an index page in
both languages went from a tenth to a third because the corpus more than doubled. *The honest reading of a
growth finding re-measured 72 days later is that the thing which fixed two thirds of it was the editorial
cadence, and the growth function's contribution was writing the number down so somebody could tell.*

The 22 served: Bahrain, Brazil, Chile, China, Colombia, Egypt, Ghana, Iraq, Kuwait, Lebanon, Oman, Palestine,
Qatar, Saudi Arabia, Sierra Leone, Sudan, Türkiye, United Arab Emirates, United Kingdom, United States,
Uruguay, Yemen.

## 2 · The action: the cheapest facet the corpus can gain, enumerated

**45 countries sit at exactly ONE piece.** A second piece on any one of them crosses the bar and creates a
browse page **in both editions** — two served pages — at zero cost to the design, zero new code, and no
change to any gate.

> Argentina · Australia · Bangladesh · Benin · Brunei Darussalam · Chad · Costa Rica · Dominican Republic ·
> Ethiopia · Gambia · Georgia · Hong Kong (China) · India · Indonesia · Jamaica · Jordan · Kenya · Liberia ·
> Malaysia · Maldives · Mauritius · Mongolia · Montenegro · Morocco · Netherlands · New Zealand · Niger ·
> Panama · Peru · Philippines · Poland · Rwanda · Senegal · Singapore · Slovakia · South Africa · South Korea ·
> Spain · Switzerland · Syria · Thailand · Ukraine · Uzbekistan · Vietnam · Zambia

**This is a tie-break, not a commissioning rule, and the distinction is the whole of it.** It must never
decide *whether* a candidate clears Test 1 — a piece is commissioned on its register and its finding, and a
facet page is not a reason to write anything. It is for the case the Editor meets several times a week:
**two candidates that are otherwise equal, one of which brings a geography to two.**

**It applies to Edition 11 today.** Of the three candidates anchored on that slate, **Syria sits at exactly
one piece** — `moed.gov.sy` is the register whose index dates every page at the instant of the request
(`content-drafts/recon/2026-12-29-ed11-lastmod-across-seven-mena-registers.md` §3), and Saudi Arabia, Qatar
and Kuwait are all already served. *So the one candidate of the three that would add a browse page is the one
whose register this desk can read least of, which is a reason to rank it and not a reason to pick it.*

## 3 · What the rail graph says beside it

The inbound-rail distribution over the 96 approved pieces, counted off `related:` and bounded below by
`qa_body_links`'s inbound limb, whose floor is one:

| inbound rails | pieces |
|---|---|
| 1 | **3** |
| 2 | 8 |
| 3 | 8 |
| 4 | 14 |
| 5 | 16 |
| 6 | 12 |
| **7** | **18 — the mode** |
| 8 | 7 |
| 9 | 5 |
| 10 | 4 |
| 15 | 1 |

**Three pieces are reachable by exactly one rail, and all three shipped in the last 48 hours** —
`2026-11-22-abu-dhabi-irtiqaa-biennial-yield`, `2026-12-14-dubai-cares-framework-only-one-is-searchable` and
`2026-12-20-adek-eleven-nurseries-seven-names`. That is not a defect: each sat at the minimum because its own
cell 8 found exactly one permissible reciprocal target under the cap of six and wrote down what it declined.
**It is, though, the measurable cost of a tight rail board**, and it is the first time this operation has put
a number on it: *the rail cap protects the graph's shape and spends the newest pieces' reachability to do it,
and a piece shipped into a tight board enters the site graph at a third of the corpus's modal connectivity.*

**No action is taken on that today** and the reason is the cap, not indifference: writing a second inbound rail
to any of the three requires a target with room, and the three were at the board minimum precisely because
there was none. It self-corrects — every later flip that names one of them raises it — and the measurement
goes on the record so the next reading can say whether it did.

## 4 · What is read next week

Both numbers are derivable in one command each and neither needs anybody's permission:
**the served share of countries (22 of 67 today)** and **the count of pieces at one inbound rail (3 today)**.
If the second has not fallen by the next reading, the rail cap is costing reachability faster than the cadence
repays it, and that is an argument for the 2026-12-20 split cap being used more often rather than for a new
instrument.
