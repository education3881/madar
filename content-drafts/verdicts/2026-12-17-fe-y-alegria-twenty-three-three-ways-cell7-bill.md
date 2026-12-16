# Cell 7 — `2026-12-14-fe-y-alegria-twenty-three-three-ways`

**Edition 09, row 6. 6 of 8 → 7 of 8. Owes nothing but its flag, and THE FLAG MAY NOT MOVE BEFORE
2026-12-21**, the edition's window — nor before Edition 09's row 1, for a reason section 5 gives that is
not in any artefact of this operation.

Taken 2026-12-17 (Asia/Dubai) by the second content run of 2026-12-16 UTC, after that run shipped
`2026-12-10-costa-rica-twenty-two-series-seven-last-years`. Cell 6 closed earlier the same Dubai day by
the daily run, so the 2026-09-06 independence is satisfied with room; cell 7 binds no desk.

---

## 1. The still

`web/public/stills/2026-12-14-fe-y-alegria-twenty-three-three-ways.svg`, **4,907 bytes**. Pure line, one
orange accent, nothing labelled and nothing numbered — the house standard.

**The drawing is the finding and not an illustration of it.** The piece's sharpest paragraph is *the same
number, twice, and not the same twenty-three*: the federation's organisational chart and the panel on
`/donde-estamos` both count twenty-three, and the two twenty-threes differ by one member in each
direction — Cuba is in the chart and not the panel, and `Fe y Alegría Internacional` is counted in the
panel and is not a country.

So: two columns of twenty-three rules, at one length and one pitch. **Twenty-two line up pair by pair
across the gap. The last two do not** — the left column carries one unpaired rule, and one row further
down the right column carries one unpaired rule, which is the only orange mark on the page.

**Every claim in the `<desc>` and in both editions' `hero.alt` was measured against the 22 `<line>`
elements rather than asserted:**

| claim | measured |
|---|---|
| forty-six rules in two columns of twenty-three | **46**, left **23**, right **23** |
| one length, 320 px | the only distinct length |
| one even pitch, 22 px | the only distinct spacing |
| left x = 200 to 520, right x = 680 to 1000 | exact |
| gap 160, margins 200 and 200 | exact |
| twenty-four row heights, y = 48 to 554 | **24**, 48 → 554 |
| twenty-two paired rows, y = 48 to 510 | **22**, 48 → 510 |
| one left-only row at y = 532, one right-only at y = 554 | exact, and they are the last two rows, one pitch apart |
| the orange is one line at weight 3.2; the other 45 are ink at 2 | one `#D94F2A` in the file |
| no rule touches any edge | true |

## 2. THE DEFECT THIS CELL FOUND WAS IN ITS OWN PROSE, AND IT WAS FOUND BY LOOKING AT THE CARD

The first alt read *so the two columns are the same height and the same width and hold the same count.*
**The columns are NOT the same height**, and they cannot be: the left spans **484** pixels from y = 48 to
y = 532 and the right spans **506** from y = 48 to y = 554, **a difference of exactly one pitch**, because
the two unpaired rules sit at different rows. The equality was written as a description of a drawing that
had not been measured, in the same sentence as two equalities that are true.

It was caught by **rendering the card and opening it** — the bottom of the drawing is where the whole
finding lives, and the eye goes there first. Both alts and the `<desc>` now say the opposite, with the
measurement in them, and **the drawing was not changed**: the one-row difference is the only thing on the
page that shows a reader that the same count is not the same membership, so the prose was wrong about the
part that carries the argument.

*This is the seventh asset-prose defect in ten days and the FIRST this operation has caught in prose it
was writing rather than in prose it had already served.* The class has a cause that has not moved: **an
asset's description is the only served prose in this pipeline that no editorial cell is pointed at.** What
is new is the cheap instrument — parse the coordinates and assert each clause — and it found this one
only after the eye did, because *the same height* is a claim about two extents and the measurement script
had been written to check lengths, pitches and counts. **An assertion list is an enumeration too (#57 /
#70): it cannot catch a property it does not hold a row for.**

## 3. The card

`web/public/og/2026-12-14-fe-y-alegria-twenty-three-three-ways.png`, rendered by
`web/scripts/make-og-card.mjs` from the still. **1200 x 600, 660 bytes** — far under the corpus's ~11 KB
average, and in family: the Peru card that shipped the same Dubai week is 600 bytes from the same
generator on a drawing of similar sparsity. **It was opened and looked at**, twice — once before the
repair, which is how the repair happened, and once after. The hairlines survive at raster size, the
orange is the only colour, the two columns read as two columns, and the staggered last two rows read as a
stagger rather than as a crop.

## 4. The bill, measured against the SERVED body and not the draft

Measured by importing `qa_annotation_figures` and replacing **only** its population with the placed pair —
the technique this operation uses to price a held piece, whose bill is invisible to the gate because
`read_corpus` takes `approved: true` only. **Measured against the placed files, not the drafts**, per the
Iraq lesson: a draft's hand-off section is not served, and tokens living only there are credited as
in-body.

| | |
|---|---|
| annotation quantities on the pair | **132** |
| already printed in their own body | **92** |
| **owing provenance** | **40** — 21 English, 19 Arabic |
| distinct tokens behind those 40 | **16** |

**Paid: 16 hand-written rows, and the register is now 1,393 entries.** The piece's own cell-1 brief
predicted *the bill will be moderate and its yield near zero — every quantity in the annotation is a byte
length, an offset, a URL count or a slug count.* **That prediction is now MEASURED rather than carried:**

| what the sixteen are | how many |
|---|---|
| a Bogotá street address, postcode and telephone number, quoted from the register's own footer — `21-19`, `110311`, `57`, `601`, `771`, `2362` | **6** |
| byte and character lengths and their differences, measured by this desk — `95`, `655`, `55,816`, `56,384` | **4** |
| HTTP status codes observed by this desk — `200`, `301` | **2** |
| counts of the register's own listing — `29` cards, `46` anchor occurrences | **2** |
| a length of served text, given as the population a negative count is stated against — `1,500` | **1** |
| **a figure about the federation's work** — `800.000` personas, quoted with the register's own *más de* | **1** |

**So #114's yield here is ONE row in sixteen**, against the measure of roughly one in nine over the four
pieces that first established it.

### And six of the sixteen are billed BECAUSE the piece's finding is that they exist

The body's claim is that **every numeral on `/donde-estamos` other than the two 23s stands in its footer
contact block.** The annotation quotes the footer verbatim — *'Calle 35 # 21-19', 'CP: 110311', 'Telefono
(+57) 601 771 2362'* — because that is the evidence for the claim. **#114 then reads the evidence as six
untraced quantities about the world.** The rows say so in their own words rather than leaving a reader to
infer that a desk went looking for a street address.

### And two of the sixteen ARE in the body, in words

`29` and `46` are printed in this piece's own body as *Twenty-nine of the thirty are the cards* and
*forty-six anchor occurrences and twenty-three cards.* **#114's boundary is a DIGIT — which is exactly why
it is exact — so a house style that spells counts under a hundred makes a correctly-published figure read
as untraced.** The three licences cover dates, identifiers and the classes added since; none of them
covers *the same number written as a word*. This is **not** raised as a defect in the gate: the boundary
the artefact supplies is the whole reason #113's name-boundary problem was tractable here, and a licence
that matched digits against spelled-out numerals would be a judgment, which is what that ruling exists to
avoid. **It is a cost of the boundary, it is two rows wide on this piece, and it is written down.**

## 5. THE TWO CITATION GATES RED WITH THE FLAGS FLIPPED, AND ONE OF THEM FOUND SOMETHING NO SWEEP OF OURS CAN

Run against a flags-flipped scratch tree, which is the only way a held piece's citation bill can be read
at all — **both halves of both gates are scoped to the approved corpus, so a held piece is invisible to
the network `--emit` exactly as it is to the offline `--check`.**

- `qa_claim_registers --check`: **FAIL, 5 cited registers with no row.**
- `qa_citation_identity --check`: **FAIL, 4 registers that supply a quoted identity token and have no row.**

**Paid by running the `--emit` halves against that scratch tree and copying the two registers back**, which
is the Iraq method. Re-checked with the flags flipped: `CLEAN qa_claim_registers` at **495** and
`CLEAN qa_citation_identity` at **366**, against **487** and **359** on the real tree with the pair held.
**So the flip's predicted totals are 495 and 366, and they are not predictions — they were produced.**

### The fifth register is THIS PUBLICATION'S OWN HELD PIECE, and it returns 404 today

One of the five is
`https://education3881.github.io/madar/articles/2026-12-12-fe-y-alegria-thirteen-years-ten-entries/` —
**Edition 09's row 1, which is held.** Fetched from this desk at cell 7: **HTTP 404**, correctly, because a
held piece is invisible by design.

**So this row cannot ship before Edition 09's row 1, and NO artefact of this operation records that.** The
dependency sweeps — the one in the ledger's *In flight* section, the adversarial re-run of 12-11, the
re-count of 12-14 and the one this run took an hour earlier — **all read `related:`**, and this edge lives
in `sources:`. Re-run against this pair, the sweep reports *rails naming a HELD slug: ZERO* and
*held-to-held edges: ZERO*, and both answers are correct about rails and silent about the thing that
actually orders these two rows.

***A citation is a dependency and this operation has only ever measured one kind.*** #163's family again,
at the level of the board rather than of a document: an instrument's silence about an edge it does not
read is not evidence that the edge is absent. **The ordering is written into the ledger row and into this
file; the general repair — a dependency sweep whose population is `related:` PLUS the self-citations in
`sources:` — is a gate question and is left to a run that is allowed to build one.** Under the founder
directive no new assertion is built unless a defect on a served page needs one, and this defect is on a
page that is not served.

## 6. AND THE ARABIC EDITION CITED THE ENGLISH URL — repaired, and declared

The same reading found that the Arabic edition's self-citation pointed at the **English** route. **The
house rule has been settled since 2026-11-27 and three pairs follow it**: a self-citation is cited PER
LANGUAGE, so an Arabic reader following a source link lands on the Arabic edition. Repaired to
`/madar/ar/articles/…`, one line, the annotation's own prose naming the slug and not a URL so nothing else
moved.

That repair **creates** an asymmetry — one EN-only URL and one AR-only URL — which `qa_pair_frontmatter`
requires to be declared and shaped exactly. Declared, with the reason, as the **eighth** declaration; the
gate reads `8/8 declarations used` and is CLEAN.

*The Qatar declaration of 2026-11-27 left `jordan-pisa-2025-counts-from-2022` as it shipped, because a
convention settled on a day fixes the future and does not reconcile backward. This pair is not shipped, so
the convention binds it, and the repair is the rule working rather than an exception to it.* **It was
found at cell 7 by a gate run on a scratch tree — which is to say it was found by the only instrument that
could see it, two cells after the editorial cells that read this frontmatter closed.**

## 7. What the flip will cost

| | |
|---|---|
| controlled vocabulary | **ZERO** — `Colombia`, `statistics` and `access` all already resolve in `web/src/lib/i18n-geo.ts` |
| annotation provenance | **PAID**, 16 rows, proved |
| claim registers | **PAID**, proved CLEAN at 495 |
| citation identity | **PAID**, proved CLEAN at 366 |
| registry | **NOT TOUCHED** by this row — Edition 09's row 1 opens the edition and carries the registry's floor of two |
| sitemap | **+2**, derived below |

**The page cost is derived from `taxonomy.ts:109-114` alone and it carries a CONDITION, which is the one
thing a later run must not drop.** Tallied over the approved corpus three ways, with no sitemap read:

| | facets | sitemap delta |
|---|---|---|
| this row alone | 36 → **36** | **+2** |
| Edition 09 row 1 alone | 36 → **36** | **+2** |
| **both** | 36 → **37**, gaining `country/Colombia` | **+6** |

**2 + 2 = 4 and the pair costs 6, so whichever of the two ships SECOND pays +4.** Colombia stands at
**zero** approved pieces and `taxonomy.ts` gives a country a page at `n >= 2`, so neither crosses alone and
the pair crosses together. This re-derives the 2026-12-16 growth note's finding independently, at a second
desk, on a corpus one piece larger than the one that note was taken on — and **`2026-12-11-colombia-icfes-four-calendars-no-fonts`
is a third claimant on the same bar**, so the condition is three-cornered and not two.

## 8. Verdict

**CELL 7 FILLED. 7 of 8.** Still and card on disk and withheld from `dist`, checked both ways; the pair
placed HELD in both collections; the whole bill measured, paid and proved on a flags-flipped tree; one
defect in this cell's own prose repaired before it reached an artefact, and one in the pair's frontmatter
repaired and declared. `npm run build` **exit 0** on all forty gates with the pair held, sitemap unchanged
at **240** — a held piece contributes no page, which is the non-negotiable this cell is most able to break.

**CELL 8 OWES THREE THINGS.** The flag may not move before **2026-12-21**; it may not move before
**Edition 09's row 1**, for the reason in section 5, which no gate and no sweep will tell it; and the rail
sweep must be **re-taken from disk on the day**, because this row's four targets were priced at cell 1 and
a rail cap is a property of the board on the day. Re-measured at this cell for its own record:
`2026-07-07-nz-ncea-corequisite` at room **3**, `2026-07-07-poland-ukrainian-students` at room **3**,
`2026-05-28-ghana-cbe-curriculum` at room **2** and `2026-05-27-uae-madrasa-tiktok` at room **2** — all four
`approved: true` in both editions with EN and AR outbound counts identical, none railing back, read from
disk at this cell and not carried from the brief, **ten slots against a minimum of one** — **and inbound at
this slug stands at ZERO**, so
`qa_body_links`'s inbound limb must be paid in the flip commit or after it and cannot be pre-paid here.
