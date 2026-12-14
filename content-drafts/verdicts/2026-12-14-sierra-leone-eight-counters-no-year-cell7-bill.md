# Cell 7 — hero still, share card, and the flip bill
## `2026-12-12-sierra-leone-eight-counters-no-year`

**2026-12-14 (Asia/Dubai), the content run. Cell 7 CLOSED. The row moves from 6 of 8 to 7 of 8 and owes
nothing but its flag, which may not move before 2026-12-21.**

**The same run took cell 6 four hours earlier, which is permitted — the 2026-09-06 binding names the
VERIFIER and not the illustrator — and it is the first time this row has had one run take two cells since
cells 3 and 4.** *The argument for doing it anyway is that a `<desc>` is a description of a finding, and
this desk had just spent a cell establishing what the finding is; the four defects cell 6 repaired are all
in the half of the piece a drawing would otherwise have drawn wrong.*

---

## 1. The still

`web/public/stills/2026-12-12-sierra-leone-eight-counters-no-year.svg`, **4,849 bytes**,
`viewBox="0 0 1200 600"`, paper `#FAFAF7`, ink `#0E1B2C` at 0.9 opacity, kiln-orange `#D94F2A`, stroke
width 2.4 throughout. No text, no numerals, nothing labelled.

**The drawing is the finding and nothing else: fourteen things that can be put on a timeline, and eight
that cannot.**

One horizontal rule, **936 pixels**, drawn to one scale from one origin: **26 pixels to the month**, the
library's full span of **thirty-four months** from September 2020 to July 2023, with one month of plain
rule left clear at each end so the rule is 36 months wide and centred on x = 600. **Fourteen short strokes
cross it, one per document**, 24 pixels above and 24 below — **the part above is the month the document's
own address gives and the part below is the month the server's header gives** — and all fourteen are
single unbroken lines **because in all fourteen the two agree**. One that disagreed would show as two
offset halves with a step in the rule between them. *The claim is drawn with its own counterfactual
visible in it.*

The strokes stand at **ten positions, not fourteen**, because three months carry more than one document:
two carry two and one carries three, set 8 pixels apart so they can be counted. They are not evenly
spread: the leftmost stands 26 pixels in from the rule's end, the three newest cluster at the far right,
and **the widest empty stretch is 356 pixels between the fifth stroke and the sixth, whose two months are
fourteen months apart.**

Far above, **eight identical squares, 56 pixels on a side and 24 apart**, outlined in kiln-orange and
filled with nothing — the only colour on the page. **There is no rule under them, no tick, and no mark of
any kind belonging to them.** Below their lower edge the next mark is the top of the fourteen strokes,
**200 pixels down**, and the rule itself is 224 down.

**WHAT IS DELIBERATELY NOT DRAWN.** The counters' values, their labels, the documents' names, their sizes,
and any mark at all in the 200-pixel band. *The piece's finding is that the eight carry no period, and a
drawing that gave them any horizontal position at all — even a neutral one — would have put them on a time
axis the register does not put them on.*

### The description was asserted against the drawing, and three of its own sentences were wrong

The `<desc>`, the `aria-label` and both `hero.alt` fields describe a file whose coordinates were derived
from the fourteen upload paths rather than placed by hand. **Twenty-four predicates of that prose were then
evaluated against the finished file's own `<line>` and `<rect>` elements. Twenty-two passed on the first
run and TWO failed, and a third failed on the re-run** — all three in the prose, none in the drawing:

1. **“four of the months carry more than one document.”** Three do. The same sentence then said *two
   positions carry two and one carries three*, which is three — **the sentence contradicted itself four
   words later** and neither half was checked against the data until the assertion ran.
2. **“the whole band between the squares and the rule is empty paper.”** It is not. The strokes rise to
   y = 406 and the squares end at y = 206, so the empty band is **200 pixels, not 224** — the figure the
   sentence had reached for was the distance to the rule, which is not the distance to the nearest mark.
3. **“it is the only place on the rule where two strokes stand less than a month apart without belonging
   to the same month.”** There are **two** such places, 22 pixels and 18, both caused by the same 8-pixel
   offsets pulling an outer stroke toward the next month.

*All three are of one class and it is the class this operation has now met seven times in a fortnight: an
asset's description is the only served prose no editorial cell is pointed at. What is new here is that the
defects were found by a machine rather than by a reader — the prose was written as twenty-four testable
predicates and three of them were false. A `<desc>` written as assertions is a `<desc>` that can fail
before it is served.*

The claim that *the two dates agree in all fourteen* was also asserted structurally: every stroke's upper
and lower halves are the same length and every stroke crosses the rule, **14 of 14**.

---

## 2. The share card

`web/public/og/2026-12-12-sierra-leone-eight-counters-no-year.png`, **927 bytes**, **1200 × 600 read out
of the PNG header** (bit depth 4, colour type 3) rather than from the script's promise, rendered by
`web/scripts/make-og-card.mjs` from the still after the prose repairs.

**OPENED AND LOOKED AT** (the 2026-08-18 rule). 927 bytes is the smallest card this operation has
produced — under the Entreculturas 1,118 and the Mongolia 807 is the only one near it — and that was
checked rather than accepted: it is the drawing's own sparseness, 23 strokes and 8 rectangles on flat
paper, which a 4-bit palette compresses to almost nothing. The render shows the eight orange squares
floating with nothing beneath them, the long ink rule, and the fourteen strokes in their uneven clusters,
with the composition spanning y = 150 to y = 454 of 600.

---

## 3. The pair is in the collection, HELD, and the invariant is asserted rather than trusted

Both editions moved from `content-drafts/drafts/` into `web/src/content/articles/` and
`web/src/content/articles-ar/`, **with the Editor hand-off cut** — a collection file is the served body —
and with the `hero:` block inserted before `approved: false`. Captions follow the corpus convention:
`سكون · The Still · Sierra Leone` and `سكون · الصورة الثابتة · سيراليون`.

**The Arabic `alt` is COMPOSED, not translated**: 2,103 code points of Arabic describing the same
coordinates, with every figure in Arabic words rather than numerals, as the corpus convention requires of
an alt text.

| assertion | result |
|---|---|
| `npm run build` | **exit 0**, all forty gates |
| `build_job_gates` | **CLEAN — all twelve build-job gates green**, so the local set is the deploy's |
| `qa_pair_frontmatter` | **CLEAN**, held pieces included |
| `qa_held_assets` | **CLEAN — no held piece contributes bytes** |
| held slug anywhere in `dist` | **zero files** |
| `dist/stills/<slug>.svg`, `dist/og/<slug>.png` | **absent and absent** |
| sitemap on this tree | **228 URLs, unmoved** |
| `approved:` in both new collection files | `false`, once each |

**The vocabulary bill is ZERO and it was checked rather than assumed**: `Sierra Leone: 'سيراليون'`,
`Africa`, `K-12`, `statistics`, `access` and `government-led programs` are all already in
`web/src/lib/i18n-geo.ts`, this being the publication's **fourth** Sierra Leone piece.

---

## 4. The #114 provenance bill — MEASURED, PAID AND PROVED, all three at this cell

Measured by importing `qa_annotation_figures` and replacing only its population with this one pair:

- **237 annotation quantities**, of which **122 are printed in their own body**
- **115 annotation-only rows in 54 distinct tokens**
- **54 of 54 owed provenance, and 0 were already on the register**

**All 54 are written, by hand, one row each.** The cell-3 measurement read **100 distinct tokens, 76
owing**; this cell's own four repairs to the two annotations grew the bill by more than half, which is
worth recording: *a cell that corrects an annotation adds to the bill the next cell pays, and the growth
here is 76 to 54-of-54 because cell 6 replaced three counted claims with their measurements.*

**NOT ONE OF THE 54 IS A FIGURE ABOUT EDUCATION.** Enumerated: 13 byte lengths of the library's PDFs; 5
lengths and character counts of the front page, including the two the page draws at random; 11 served-text
offsets and the distances between them, which exist on the register precisely because the body prints
none of them; 4 internals of the sector plan's PDF structure; 9 of this publication's own ruling numbers;
6 month and day fragments of upload paths and header dates; 1 count of days between two dates; 1 count of
days since this publication's previous Sierra Leone piece; **and 4 that are not quantities at all** — two
fragments of the regular expression the #167 recipe prints verbatim (`[0-9]+` and `{10,16}`), a kerning
operand quoted from the plan's own content stream (`-387`), and a fragment of the clock range at which the
normalised readings were taken.

*#114's running yield has been about one row in nine. This piece returns **zero in fifty-four**, which is
the lowest this operation has recorded and is what an annotation looks like when every figure in it is
about the reading rather than about the subject. The Education Above All row measured 0 of 26 two days
ago; this is the same shape at twice the size.*

**PROVED on a flags-flipped scratch tree** built from `git archive HEAD` with `approved: true` set in both
editions: `qa_annotation_figures` returns **OK** at 6,811 quantities over 74 approved pieces, every
annotation-only quantity registered.

---

## 5. The two gates that are structurally blind to a held piece, and what they cost

The same scratch tree ran the other two flip-sensitive gates, and **both red**, exactly as the Uruguay
flip of 2026-11-30 and the Brunei flip of 2026-12-02 did:

- **`qa_claim_registers --check`** — the piece's registers had never been asked, because the gate's
  population is the approved corpus and a held piece is not in it. **PAID: `--emit` run on the scratch
  tree, and the re-check returns `CLEAN qa_claim_registers — every one of 477 cited registers has a dated
  observation`.** The emitted rows were carried back into the real tree.
- **`qa_citation_identity --check`** — the same blindness on the same registers. **PAID the same way.**

*A gate scoped to the approved corpus cannot ask a held piece anything, and the network halves are blind in
exactly the same way as the check halves — which is why a scratch tree is how a held piece's bill gets
settled at all. This is the fifth consecutive flip to be settled this way and the technique has not failed
once.*

---

## 6. The flip bill, predicted before the day, with its arithmetic rather than a guess

The sitemap stands at **228 URLs** on this tree.

**The arithmetic is `web/src/lib/taxonomy.ts:109-114`.** A `region` facet is emitted at `n >= 1`, a `topic`
facet at `n >= 2 && n < total / 2`, a `country` facet at `n >= 2`. Tallied over the approved corpus twice,
with and without this piece:

| facet | now | after this flip | crosses? |
|---|---|---|---|
| `region/Africa` | 11 | 12 | no, already emitted |
| `country/Sierra Leone` | 3 | 4 | no, already emitted |
| `topic/statistics` | 2 | 3 | no — **crossed the floor on 12-14 already**, when Edition 08 opened |
| `topic/access` | 47 | 48 | no — above the ceiling of `total / 2` either way |
| `topic/government-led programs` | 59 | 60 | no — above the ceiling either way |

**Total facets 42 before and 42 after: ZERO new browse pages.** So the predicted delta is **+2 article
pages and nothing else, sitemap 228 → 230**, and it is **more robust than the usual prediction** because
nothing in it sits near a bar: `statistics` cleared its floor this morning when
`2026-12-08-argentina-190-days-three-hour-floors` shipped, and `access` would need the corpus to reach 96
approved pieces before 48 fell below half.

*The 12-09 gate's lesson is honoured: this is stated as a DELTA. The absolute 230 is a prediction about
every other run's work between now and 2026-12-21, and seven days of Edition 08 flips sit in between.*

---

## 7. What is left

**Cell 8 only: the flag, in both editions, in one commit, on or after 2026-12-21.**

- **The reciprocal rails.** Re-counted from disk at cell 5: `bo-teacher-chalk` room 2,
  `sierra-leone-tsc-teacher-matching` room **0**, `sierra-leone-sleic-outcomes` room **0**,
  `yemen-teacher-pay-continuity` room 3 — **five permissible slots across two targets against the inbound
  limb's minimum of one**, and no other held row claims any of the four. **Cell 8 must re-count on the
  day**: a rail cap is a property of the board on the day, and a week of Edition 08 flips sits between this
  sentence and that one.
- **Nothing else.** The vocabulary is zero, the provenance bill is paid and proved, both register gates are
  cleared, and the assets are drawn, rendered and withheld.

**Verdict: cell 7 CLOSED. 7 of 8.**
