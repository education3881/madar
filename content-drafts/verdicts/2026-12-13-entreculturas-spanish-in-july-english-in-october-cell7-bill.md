# Cell 7 — hero still, share card, and the flip bill
## `2026-12-12-entreculturas-spanish-in-july-english-in-october`

**2026-12-13 (Asia/Dubai), the day's second content run. Cell 7 CLOSED. The row moves from 6 of 8 to
7 of 8 and owes nothing but its flag, which may not move before 2026-12-21.**

---

## 1. The still

`web/public/stills/2026-12-12-entreculturas-spanish-in-july-english-in-october.svg`, **4,050 bytes**,
`viewBox="0 0 1200 600"`, paper `#FAFAF7`, ink `#0E1B2C` at 0.9 opacity, kiln-orange `#D94F2A`, stroke
width 2.4 throughout. No text, no numerals, nothing labelled.

**The drawing is the finding and nothing else.** Three horizontal rules, one per report year, drawn to
**one scale from one common origin**: 150 pixels to the interval, five positions across 600 pixels,
x = 300, 450, 600, 750, 900, at y = 170, 320 and 470. Below each rule a 14-pixel tick at each of the five
positions. Above each rule **exactly two uprights, 66 pixels tall**, at the second position and the fifth
— the Spanish report in July and the English report in October — **450 pixels apart, three intervals**.
The three uprights at the fifth position are orange and are the only colour on the page.

**The three rules are identical, and that identity is the whole claim**: in three consecutive years the
same two months, the same distance apart.

**WHAT IS DELIBERATELY NOT DRAWN.** The seven, seven and eight documents each page carries, and their
spread across four, four and three months. *The 2025 spread is verified per month — two project lists in
June, two documents in July, two in September, two in October — and the 2023 and 2024 spreads are
verified only as counts of months. A drawing that placed uprights for documents whose months this desk
has not read would be an invention, and a drawing that placed them for 2025 alone would make the three
rules disagree about something the piece has not established.* The rules are identical because what is
established about them is identical.

### The description was written against the drawing, and it was repaired by looking at it

The `<desc>` and both `hero.alt` fields are generated from the same coordinates as the lines, so the
scale, the spacing and the 450 cannot drift from the geometry. **One thing drifted anyway and was caught
by opening the card**: the first draft of the description said the fifth position *is also the point
where that rule ends* and said nothing about the first — and the first position is equally the rule's
left-hand end, which the render shows plainly as a bracket. A reader of the alt text alone would have
imagined three rules running off to the left past their first tick. Repaired in the `<desc>`, the
`aria-label` and both `hero.alt` fields before the card was re-rendered.

*This is the eighth asset-prose defect this operation has met in twelve days and the first found by the
08-18 rule doing exactly what it is for: the card was opened and looked at, and the sentence beside it
was wrong about the half of the drawing the sentence had not mentioned.*

---

## 2. The share card

`web/public/og/2026-12-12-entreculturas-spanish-in-july-english-in-october.png`, **1,118 bytes**,
**1200 × 600** read out of the PNG header rather than from the script's promise, rendered by
`web/scripts/make-og-card.mjs` from the still after the prose repair.

**OPENED AND LOOKED AT** (the 2026-08-18 rule). 1,118 bytes is far under the corpus average near 11 KB
and that was checked rather than accepted: it is the drawing's own sparseness, the same cause as the
Mongolia card's 807 bytes, and the render shows three rules, fifteen ticks, three ink uprights and three
orange ones, horizontally centred, with the composition spanning y = 104 to y = 484 of 600.

---

## 3. The pair is in the collection, HELD, and the invariant is asserted rather than trusted

Both editions moved from `content-drafts/drafts/` into `web/src/content/articles/` and
`web/src/content/articles-ar/`, **with the hand-off and the Editor's superseding sections cut** — a
collection file is the served body — and with the `hero:` block inserted before `approved: false`.
Captions follow the corpus convention: `سكون · The Still · Spain` and
`سكون · الصورة الثابتة · إسبانيا`.

| assertion | result |
|---|---|
| `npm run build` | **exit 0**, all forty gates |
| `build_job_gates` | **CLEAN — all twelve build-job gates green**, so the local set is the deploy's |
| `qa_pair_frontmatter` | **CLEAN**, held pieces included |
| `qa_held_assets` | **exit 0 — no held piece contributes bytes** |
| held slug anywhere in `dist` | **zero files** |
| `dist/stills/<slug>.svg`, `dist/og/<slug>.png` | **zero and zero** |
| `approved:` in both new collection files | `false`, once each |

**`Spain: 'إسبانيا'` was added to `COUNTRY_AR` in `web/src/lib/i18n-geo.ts` at THIS cell rather than at
the flag.** The cell-6 verdict measured that cost and named cell 8 as the payer; paying it one cell early
costs nothing and removes the only vocabulary item this row owed. *The Iraq flip of 2026-12-02 red
`qa_ar_language` on exactly this — a controlled-vocabulary entry is invisible to every cell before cell 8
because nothing before cell 8 builds the Arabic page, which is an argument for paying it as soon as the
page exists.* `Europe`, `K-12`, `statistics` and `access` were already present and were re-checked.

---

## 4. The flip bill, predicted before the day and with its own caveat stated

The sitemap stands at **222 URLs** on this tree, read from `qa_lastmod`.

**The arithmetic is `web/src/lib/taxonomy.ts:109-114` and not a guess.** A `region` facet is emitted at
`n >= 1`, a `topic` facet at `n >= 2 && n < total / 2`, a `country` facet at `n >= 2`. Tallied over the
approved corpus twice, with and without this piece:

| facet | now | after this flip | crosses? |
|---|---|---|---|
| `region/Europe` | 7 | 8 | no, already emitted |
| `country/Spain` | 0 | 1 | no, floor is 2 |
| `topic/access` | 42 | 43 | no — **above** the ceiling of `total / 2` either way |
| `topic/statistics` | **1** | **2** | **YES — crosses the floor** |

So on today's board the flip would add **two article pages and two browse pages, sitemap 222 → 226.**

**AND THE CAVEAT IS THE POINT, BECAUSE THIS ROW CANNOT FLIP FOR EIGHT DAYS.** Four held pieces carry the
`statistics` theme — this one, `2026-12-12-fe-y-alegria-thirteen-years-ten-entries`,
`2026-12-08-argentina-190-days-three-hour-floors` and
`2026-12-10-costa-rica-twenty-two-series-seven-last-years` — and the last two are Edition 08 rows whose
window opens **2026-12-14**, a week before this row's. **Whichever of the four flips first pays the facet
crossing; every one after it pays +2.** On the calendar as it stands, this row will not be the first, so
**the bill's own best estimate for 2026-12-21 is +2 and not +4**, and +4 only if all three of the others
are still held on the day.

*The 2026-12-09 gate recorded that a flip cost is a property of the piece and belongs on the record as a
delta, while an absolute is a prediction about every other run's work too. This bill is the first in this
operation to carry a predicted delta that is CONDITIONAL on another row's flip, stated eight days before
it falls due, with the condition named and its resolution date on the calendar.*

---

## 5. What is left

**Cell 8 only: the flag, in both editions, in one commit, on or after 2026-12-21.**

- **The reciprocal rails are the half a build will refuse to serve without.** Re-counted from disk at
  cell 6: `sudan-exam-continuity` room 2, `qatar-humanity-spark-strategy` room 2, `chad-sudanese-refugee-schooling`
  room 2, `türkiye-syrian-enrolment` room 3 — **nine slots against the inbound limb's minimum of one, no
  target oversubscribed, and this row cannot be stranded.** *Cell 8 must re-count on the day: a rail cap
  is a property of the board on the day and not of a piece, and eight days of flips sit between this
  sentence and that one.*
- **The #114 provenance bill**, measured at cell 6 and larger now that the annotation carries this cell's
  own figures.
- **Brief ruling 6's second half** — the sibling row's slug as a fifth rail if
  `2026-12-12-fe-y-alegria-thirteen-years-ten-entries` is `approved: true` at the flip, else one sentence
  owed in its place. Recorded at cell 6 and unchanged here.

**Verdict: cell 7 CLOSED. 7 of 8.**
