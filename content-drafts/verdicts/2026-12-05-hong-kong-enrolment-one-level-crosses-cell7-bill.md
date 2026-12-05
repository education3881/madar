# Cell 7 — assets, pair placed, and the flip bill PAID AND PROVED · 2026-12-05 (daily run)

`2026-12-05-hong-kong-enrolment-one-level-crosses`. Cell 6 measured the bill in the same run; this is the
payment and the proof. **The row stands at 7 of 8 and owes nothing but its flag, due 2026-12-08.**

## The assets, drawn from the register's own cells

- **Hero still** `web/public/stills/2026-12-05-hong-kong-enrolment-one-level-crosses.svg` — 8.7 KB,
  `viewBox="0 0 1200 600"`, **66 `<line>` elements, 0 `<text>`**, three colours (`#FAFAF7` paper,
  `#0E1B2C` ink, `#D94F2A` the one orange).
- **og card** `web/public/og/2026-12-05-hong-kong-enrolment-one-level-crosses.png` — **1,355 bytes**,
  1200×600, bit depth 4, colour type 3, 16-entry palette, written with `zlib` and `binascii.crc32` and no
  dependency. Its fourth palette entry is the axis tint, **computed** as ink at 13% over paper
  (`#DBDDDC`) rather than chosen by eye.
- **Both are emitted by ONE generator from ONE geometry**, so the SVG and the raster cannot drift — the
  2026-08-18 rule (*the raster card is generated from the still, never hand-drawn twice*) satisfied by
  construction rather than by discipline.

**What it draws:** 65 horizontal lines from a faint zero upright, one for each level-year the register
splits by sex, in four blocks — 17 pre-primary, 17 primary, 17 secondary, 14 post-secondary. Each line's
length is the difference between the two **published** cells, on one scale at **24 px to the thousand
students** with one common origin. The 51 school-level lines all run right; the 14 post-secondary lines
all run left and are the only orange ones. No line crosses the upright.

### THE `desc` WAS ASSERTED AGAINST THE DRAWING, AND IT CAUGHT A FALSE CLAIM OF MY OWN

The 12-05 morning gate found the Lebanon still's `<desc>` carrying a superlative the drawing does not
hold, and named the class: **an asset's description is the only served prose in this pipeline that no
editorial cell is pointed at.** So this cell did not write a `desc` and move on. It parsed the finished
SVG back out of the file and tested **thirteen** claims of the description against the geometry.

**Twelve passed and one failed.** The `desc` read *the shortest line on the page is in the first block*;
it is not. Pre-primary's narrowest gap is 5.6 thousand and post-secondary's is **3.4** (2020/21), so the
shortest line on the page is in the **orange** block. Repaired, re-generated, re-asserted, thirteen for
thirteen.

*The sentence was plausible, it was written by the hand that drew the picture, and it was wrong. The
difference between this cell and the three before it is not care; it is that the claims were handed to a
parser instead of to a reader.*

## The pair, placed HELD

Both files in `web/src/content/**` with `approved: false`, `hero.alt` filled in both languages — and the
Arabic `alt` **composed**, not translated. Held-invisibility is automatic: `withholdHeldAssets()` strips
the still and the card from `dist` at `build:done`, confirmed by `qa_held_assets` reporting
**held slugs 2 · approved slugs 62** on the control build. The draft files carry the same `alt` so the two
copies cannot disagree.

## THE BILL, AND IT IS BIGGER THAN THE ANNOTATION ROWS

Cell 6 priced the provenance half. **The probe found two more costs that no cell before cell 8 can see**,
and both are now paid:

| Cost | Measured | Paid |
|---|---|---|
| Annotation quantities owing provenance | **41 occurrences, 25 distinct tokens** | **25 hand-written rows**, register 828 → **853** |
| Archive coverage of four new registers | `qa_claim_registers --check` **FAIL, 4 cited registers with no row** | both `--emit` halves run; **claim 423 → 427 CLEAN**, **citation 299 → 303 CLEAN** |
| Arabic controlled vocabulary | `qa_ar_language` **FAIL on 2 chrome fields** printing `enrolment` and `statistics` | two rows in `web/src/lib/i18n-geo.ts`: `enrolment: 'قيود الطلبة'`, `statistics: 'الإحصاءات'` |
| Reciprocal rail (inbound limb) | `qa_body_links` **FAIL(2)**, `[en]` and `[ar]`, *no piece points at it* | **payable only in the flip commit.** Four targets with room measured; one simulated in the probe |

**The vocabulary cost is the Iraq lesson arriving one cell earlier.** The 12-02 Iraq flip red
`qa_ar_language` on exactly this class, because **nothing before cell 8 builds the Arabic page** — so a
missing theme term is invisible to cells 1 through 7 unless a cell deliberately builds. This one did, and
the two terms are on disk four days before they are due. *The piece's own Arabic body already used
«قيود الطلبة» and «إحصاءات»; the words were written and the MAP did not have them, which is the whole
shape of the defect.*

## THE PROOF, IN BOTH DIRECTIONS, WHICH IS WHAT THE NON-NEGOTIABLE ASKS

| | sitemap URLs | result |
|---|---|---|
| **Control**, flags false | **194** | all 40 gates exit 0 |
| **Bite**, flags true, nothing else paid | **196** | `qa_claim_registers` **FAIL** — 4 registers with no row |
| **Bite**, flags true, archive paid | **196** | `qa_body_links` **FAIL(2)** on exactly the two predicted orphan rows, `[en]` and `[ar]`; `qa_ar_language` **FAIL(2)** on the two chrome fields |
| **Bite**, flags true, all three paid + one rail | **196** | **all 40 gates exit 0, build exit 0** |
| **Control after revert** | **194** | all 40 gates exit 0, `served_dates --check` OK |

**The injection is asserted to have changed the artefact** — 194 → 196 URLs, 122 → 124 article pages,
held 6 → 4 — so none of these reds is a bite that failed to bite. *The first bite red for a reason the
second one had to clear before the third could be seen at all: three gates stand in a queue here, and a
probe that stops at the first one reports a bill one third the size.* **That is the fifth consecutive flip
measured before its flag moved, and the first whose measurement found TWO costs the ledger's own method
had not listed.**

## What cell 8 owes on 2026-12-08

1. **The flag**, both editions, with the assets in the same commit (2026-06-14).
2. **At least one reciprocal rail**, derived from this piece's own final `related:` (the 2026-11-27
   amendment), from the four targets with room: `2026-07-16-australia-naplan-reset` (3),
   `2026-07-07-chile-simce-return` (4), `2026-05-28-ghana-cbe-curriculum` (3),
   `2026-12-02-gcc-three-ministries-none-of-eleven-tables` (1). **Re-measure, do not re-read: this row has
   eleven permissible rails and the two rows ahead of it have one each.**
3. **Edition 07's registry row** in `web/src/lib/editions.ts` as `current`, Edition 06 to `closed` — owed
   because this is Edition 07's first piece to ship, the two rows ahead of it being `edition: 6`.
4. **Predicted artefact state at the flip: 196 sitemap URLs, 124 article pages, 4 held.** If the build
   lands anywhere else, something changed between today and then and it is not this piece.
