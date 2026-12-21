# Cell 7 — assets, placement and the measured flip bill — `2026-12-21-education-cannot-wait-two-totals-one-heading`

**Cell 7 of 8. Edition 09, row 9. 2026-12-21 (Asia/Dubai), by the DAILY RUN, in the same run as cell 6.**
The hero still and the og card are on disk, the pair is placed in both collections **held**, and **the whole
flip is pre-flighted on a real build: exit 0, zero red of forty, on the first attempt.**

---

## 1. The still, and every claim in its `<desc>` verified against the file's own coordinates

`web/public/stills/2026-12-21-education-cannot-wait-two-totals-one-heading.svg`, **pure line, zero `<text>`
elements**, one ground rect, one ink group at weight 2 and one orange group at weight 3.2 — the house
palette `#FAFAF7` / `#0E1B2C` / `#D94F2A` and nothing else.

**THE DRAWING IS THE FINDING, AND ITS GAPS DO THE WORK.** Forty-six places on one common baseline at
y = 520, at an even pitch of 20 pixels from x = 150 to x = 1050, **laid out in the register's own
alphabetical order of its forty-six declared country addresses**:

- **43 uprights in ink**, each exactly **110 pixels** long — *every one the same length, so no height on
  the page encodes a quantity*, the forty-three figures running from 1,591,773 to 6,554 and the drawing
  declining to rank them;
- **one orange stub** at **x = 990**, rising **30** pixels and not 110 — Venezuela, whose place in the row
  is kept and whose length is not, the one page that carries the block with the figure missing from it;
- **two places carrying nothing at all**, at **x = 930** and **x = 1030** — Tanzania and Zambia, the
  fortieth and forty-fifth in that order — so the row holds **44 marks in 46 places** and each absence
  leaves **40 pixels** of clear baseline where **20** is the pitch, exactly twice the gap either side.

**The orange stub stands between the two absences**, so the three places the register treats differently
are the three nearest the right-hand end and no two are adjacent — a relation the alphabet produced and the
drawing did not arrange.

Above, three rules share one left edge at x = 300: a short one at y = 150 running to x = 460, and two below
it at y = 230 to x = 900 and at y = 290 to x = 690. **The lengths are 160, 600 and 390, so the shorter of
the two is exactly 0.65 of the longer, which is 10.4 against 16 to the second decimal place.** One heading,
two totals under it, and nothing in the drawing reconciling them.

| claim in the `<desc>` | read back from the file's own coordinates |
|---|---|
| 43 ink verticals, all one length | **43, and the set of distinct lengths is `[110.0]`** |
| one orange line, 30 long, at x = 990 | **exactly one, `(990, 490) → (990, 520)`, length 30** |
| two empty places at x = 930 and x = 1030 | **exactly those two, computed against the 46-slot lattice** |
| rule lengths 160, 600, 390 sharing one left edge | **exact, and the shared left edge is the single value `{300.0}`** |
| 0.65 ratio | **390/600 = 0.6500 and 10.4/16 = 0.6500** |
| no line touches any edge | **bounding box x 150…1050, y 150…520** |
| nothing is labelled or numbered | **`<text>` elements: 0** |

**ONE CLAIM FAILED THAT READ-BACK AND WAS CORRECTED BEFORE THE FILE WAS COMMITTED:** the first `<desc>` said
the margins are *70 at the top*, and the topmost element is the rule at y = 150, so the top margin is **150**.
*The six asset-prose defects of 2026-12-02 to 2026-12-10 were all found at cell 8 or later, on served bytes;
this one was found at cell 7 by running the read-back before saving, which is the only difference between
the two outcomes.*

## 2. The og card, and a control that reproduces a committed card's geometry exactly

`web/public/og/2026-12-21-education-cannot-wait-two-totals-one-heading.png` — **779 bytes, 1200 × 600, 4-bit
indexed, palette of three**, generated **from the still** and never drawn twice.

No `sharp`, no `rsvg-convert` and no `librsvg` exist on this runner, so the card is rasterised by a
zlib-and-struct route written here. **It was controlled against an artefact a different tool produced
before it was used:** run over `2026-12-15-alwaleed-mustaqbal-four-totals.svg`, it returns **8,538 painted
pixels against the committed card's 8,538** — exact agreement on the geometry. The two differ in one
respect and it is recorded rather than smoothed: the committed card carries a **five**-colour palette,
`#E6937B` and `#893B2A` being antialiasing tints of the orange, and paints 720 solid orange pixels where
this route paints 1,440 at full coverage. *So the geometry is proved and the edge treatment is not the same;
at 1200 × 600 a 4-pixel orange stub and a 3-pixel one with tinted edges are the same picture, and the
palette of three is what this edition's own ledger records as the standard.*

## 3. Placement, and the held pair contributes no bytes

Both editions are in the collections with `approved: false`, the `hero:` block carrying the still and an
`alt` composed **in each language from the drawing** — the Arabic written against the SVG's own geometry and
not translated from the English. The hand-off and cell sections are stripped; **`HAND-OFF`, `CELL 3` and
`CELL 6` occur zero times in either served file.**

Built on this tree with the pair held: **exit 0, zero FAIL and zero REFUSED of forty**, `qa_held_assets`
CLEAN, **sitemap unmoved at 252**, the slug occurring **zero** times anywhere in `dist`, and **neither the
still nor the card reaching `dist`.** `qa_pair_frontmatter` CLEAN, held pieces included.

## 4. The flip bill, priced by RUNNING the gate (#176) and PAID AND PROVED before the flag

**143 annotation quantities in 70 distinct tokens.** Measured by copying the tree, flipping the two flags
and running `qa_annotation_figures` unmodified: the control reads **9,240 quantities over 82 approved
pieces** and the flipped tree **9,477 over 83**, so the row adds **237**, of which **94 print in its own
body** and **143 do not**. The gate names the 143 itself; nothing here re-implements its predicate.

**70 provenance rows written by hand** — one per distinct token, the register being keyed on `(slug, token)`
and a slug shared by both editions, which is why 143 rows cost 70 and not 143. **Proved both ways: the
flipped tree returns `OK qa_annotation_figures` and the real tree stays `OK`.**

**#114's yield on this piece is 38 of 70 — 54% — against the roughly one-in-nine this operation has
measured over every piece before it**, and the cause is structural rather than flattering: the annotation
enumerates **all forty-three country figures** so that the sum can be re-added by anybody, and thirty-eight
of them are named nowhere in the body because the body names only the highest, the lowest, the median and
the three above a million. *A piece whose method is to publish its own population pays a provenance bill
shaped like that population.* The other 32 are measurements of somebody else's documents — twenty byte and
served-character counts, six counts of declared URLs, Venezuela's three situation figures, a Swiss postal
code, an HTTP status, a redirect's byte count, and **`06-0400`, a fragment of the JSON-LD timestamp cut at
the digit boundary licence (a) draws** — recorded as the boundary artefact it is rather than traced.

**The other two flip-sensitive gates red on the flipped tree and are now paid:** `qa_claim_registers
--check` and `qa_citation_identity --check` both failed for the structural reason — *a gate scoped to the
approved corpus has never asked a held piece's registers anything* — and both `--emit` halves were run on
the flipped tree, which is the only way a held piece's registers get asked at all. After them: **`CLEAN
qa_claim_registers` at 538 registers and `CLEAN qa_citation_identity` at 406** on the flipped tree, and
**529 and 399** on the real one.

**AND THE EMIT GAVE THIS PIECE A THIRD INDEPENDENT CONFIRMATION OF ITS OWN QUOTATIONS.** All **seven** ECW
registers read `confirmed`, with **every quoted token `found`** against live bytes — including
`Total Investments: $10.0M`, which cell 6 added hours earlier when it corrected *twice* to *three times*.
*Cell 3 checked the spans with a local pattern, cell 6 re-checked them from fresh fetches, and the gate's
own network half agrees with both.*

## 5. The page cost, derived before any build and reproduced by the build

Derived from `web/src/lib/taxonomy.ts:109-114` alone — region at `n >= 1`, topic at `n >= 2 && n < total/2`,
country at `n >= 2` — tallied over the approved corpus with and without the row.

**THE MODEL WAS VALIDATED AGAINST THE LIVE SITE BEFORE IT PREDICTED ANYTHING**, and it took two repairs to
get there, both of which are the same defect in two costumes:

1. **The frontmatter extractor split on the string `---` and one approved file carries `---` inside a source
   title**, so `2026-07-07-netherlands-doorstroomtoets` fell out of the population and the model read **81**
   approved pieces against a true 82. *A string search cannot tell a delimiter from the prose containing it
   — this edition's own four-day-old lesson, met here in a measuring script instead of in a published gate.*
2. **Six approved files write `themes:` as a YAML block list and the model's regex read only the inline
   form**, so two topics — `national identity` and `sustainability` — were invisible and the facet count read
   **37** against a true 39.

After both: **region 7, topic 14, country 18 = 39 facets**, which is **exactly the 39 `browse/` facets the
origin serves right now**, read off the live sitemap. *A model that disagrees with the artefact by two is a
model, not a measurement; the validation cost two repairs and it is the reason the prediction below can be
trusted.*

**The prediction: ZERO new facets and none lost, so `+2` — two article URLs and no browse pages.**
`region: Europe` is already a facet, `country: Switzerland` is **this corpus's first** and sits below the
`n >= 2` bar, `statistics` goes 6 → 7 and stays a facet, and `access` at 49 → 50 stays above the
`total / 2` ceiling it was already above. Nothing crosses in either direction.

**The build reproduced it exactly: sitemap 252 → 254.**

## 6. The reciprocal rail bill, re-counted from disk — and this row holds the board's MINIMUM

The row declares four rails and **exactly ONE of the four can receive one back:**

| target | own rails | room to the cap of six |
|---|---|---|
| `2026-09-01-sudan-cant-wait-to-learn` | 6 | **0 — at the cap** |
| `2026-07-07-chad-sudanese-refugee-schooling` | 6 | **0 — at the cap** |
| `2026-05-31-qatar-humanity-spark-strategy` | 6 | **0 — at the cap** |
| `2026-12-12-fe-y-alegria-thirteen-years-ten-entries` | 5 | **1** |

Identical in EN and AR, as the twin limb requires. **All three caps were reached THIS MORNING** by the
opening pair, which took sudan, chad and qatar from 4 to 6 each — *so this row's three dead targets were
killed by the same run that commissioned it, nine hours earlier, and nothing warned either way.*

**`qa_body_links`'s inbound limb needs at least one and this row can pay exactly one, so the margin is
ZERO.** Pre-flighted: with the two flags flipped and that one rail written in both editions, inbound at the
new slug goes **0 → 1** and the build is **exit 0 on all forty gates**.

**WRITTEN DOWN SO NO RUN SPENDS IT: `2026-12-12-fe-y-alegria-thirteen-years-ten-entries` HAS ONE SLOT AND
THIS ROW IS THE ONLY CLAIM ON IT.** Measured over all thirteen held rows: **no other held row names that
slug**, so the slot is uncontested today — and *a run that spends it before this row flips strands this row,
with nothing in the build warning beforehand, because the inbound limb reds at the FLIP.* The
decline-with-room rule of 2026-12-12 binds here in the direction that costs: **a flip with surplus must
decline this slot.**

**Board feasibility re-asked the way the limb actually asks it**, as a bipartite matching over all thirteen
held rows against every permissible target's room: **FEASIBLE 13 of 13 under the cap of six, with the board
minimum at 1 — and this row IS the minimum.**

## 7. What cell 8 owes

- **The flag, in both editions, plus the one reciprocal rail into row 1.** Nothing else is permissible.
- **A re-count of row 1's room on the day**, because a rail cap is a property of the board on the day and
  not of a piece, and this row's whole margin is one slot in one file.
- **Nothing on the bill.** The 70 provenance rows are on disk, both archive registers are swept, and all
  three flip-sensitive gates are green on a flags-flipped tree as of today.
- **This row is NOT assigned a day.** Six rows at 7 of 8 cover the window's six remaining days one each;
  this row's value is slack against a failure, and it should ship only if one of the six fails at its flip
  or if a day would otherwise go unserved.

**Cell 7 closed. 7 of 8 — owing nothing but its flag.**
