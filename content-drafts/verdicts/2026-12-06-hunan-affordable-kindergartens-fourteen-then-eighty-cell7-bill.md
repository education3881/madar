# Cell 7 — assets, pair placed, and the flip bill PAID, PROVED and PRE-RAILED · 2026-12-06 (evening content run)

`2026-12-06-hunan-affordable-kindergartens-fourteen-then-eighty`. Cell 6 closed in this same run; this is
the payment, the proof, and — for the first time in this edition — **a full flipped build run to exit 0
with the reciprocal rails included**, so cell 8's content is tested rather than predicted.
**The row stands at 7 of 8 and owes nothing but its flag, due 2026-12-11.**

## The assets, every dimension of them a register figure

- **Hero still** `web/public/stills/2026-12-06-hunan-affordable-kindergartens-fourteen-then-eighty.svg` —
  5,767 bytes, `viewBox="0 0 1200 600"`, **36 `<line>` elements, 0 `<text>`**, three colours
  (`#FAFAF7` paper, `#0E1B2C` ink, `#D94F2A` the one orange).
- **og card** `web/public/og/2026-12-06-hunan-affordable-kindergartens-fourteen-then-eighty.png` —
  **973 bytes**, 1200×600, bit depth 4, colour type 3, a **four**-entry palette, written with `zlib` and
  `binascii.crc32` and no dependency. Validated by reading it back: IHDR, PLTE and IDAT present, **every
  CRC recomputed and correct**, IDAT decompressing to 360,600 bytes. Its fourth palette entry is the axis
  tint, **computed** as ink at 13% over paper (`#DBDDDD`) rather than chosen by eye.
- **Both are emitted by ONE generator from ONE geometry**, so the SVG and the raster cannot drift — the
  2026-08-18 rule satisfied by construction rather than by discipline.

**What it draws, and the drawing is the finding rather than a decoration of it.** Three rows on one page,
sharing one left origin at x = 150:

1. **Fourteen vertical strokes**, evenly spaced at a pitch of exactly **69 px**, **every one the same
   height (56 px)** — because any one of them refuses accreditation, so none may be drawn larger than
   another. A **bracket under the second to the eighth**, which are seven *consecutive* strokes on the
   register, marks the seven items that are each a document the kindergarten does not write.
2. **The hundred scored points as one horizontal line**, 900 px at **9 px to the point**, divided by four
   ticks into the five categories at their true widths — **2 / 15 / 15 / 34 / 34**.
3. **The same hundred-point line repeated faintly**, with the **twelve all-or-nothing items painted
   orange at their own point values and in their own positions in the item order**: 44 points, 396 px,
   **44.0% of the line, in six separate blocks.**

A faint hairline crosses both scored rows at **x = 870, which is exactly 80 points**, leaving the margin
of twenty (180 px) to its right. **The top row has no horizontal length at all, and that is the drawing's
argument: layer one carries no marks.**

### THE `desc` WAS ASSERTED AGAINST THE DRAWING — THIRTY CLAIMS, AND ONE FAILED

Row **I** of the trace was added to `agents/guidebook/INDEX.md` at this morning's weekly review, on three
cell-8 findings in four days, and a fourth was found the same morning on the Malaysia row. So this cell did
not write a `desc` and move on. **The finished SVG was parsed back out of the file and thirty claims of its
own description were tested against the geometry.**

**Twenty-nine passed and one failed.** The `desc` said the fourteen strokes are *evenly spaced*; the gaps
in the served bytes were **{69.2, 69.3}**, because the first geometry spaced fourteen strokes across 900 px
and 900/13 = 69.2307… cannot round evenly at one decimal place.

*The underlying arithmetic was even and the SERVED FILE was not, which is a distinction the prose could not
see and the parser could.* The repair was made in the **geometry**, not in the sentence: the pitch is now
exactly **69.0**, the row spans 897 px instead of 900, and the `desc` carries **the measurement** — *evenly
spaced at a pitch of sixty-nine pixels* — rather than the adjective. **Thirty for thirty on re-assertion.**

*That is the Lebanon and Malaysia lesson in the one direction neither of them ran: there the geometry was
right and the prose was wrong, so the prose lost; here the prose was right about an intention the geometry
missed by a rounding step, so the geometry moved and the prose gained a number. The rule that survives both
is the same — put the measurement in the prose and let a parser compare them.*

## The pair, placed HELD

Both editions are in `web/src/content/articles{,-ar}/` with **`approved: false`**, each carrying a `hero:`
block with `src`, `alt` and `caption` — **the `alt` written in both languages against the drawing's own
coordinates and counts, and the Arabic composed, not translated.** *The Malaysia row of 2026-12-04 reached
cell 8 with no `hero:` block at all; this one was checked by reading both files back.*

**The hand-off section was stripped from both.** It is not served, and a provenance bill measured against a
draft file understates itself (the 2026-12-02 lesson).

## THE BILL: MEASURED against the served body, PAID, and PROVED

Measured by importing `qa_annotation_figures` and **replacing exactly one name — its population** — so the
two readings cannot disagree about method, only about scope.

| | |
|---|---|
| annotation quantity rows | **230** |
| distinct tokens | **55** |
| already printed in a body | **25** |
| **owing provenance** | **31 → 0** |

**Thirty-one rows were written by hand**, each naming where the figure was read from. **Exactly ONE of the
thirty-one is a figure about education** — the 44 points carried by the twelve all-or-nothing items — so
#114's yield on this piece is **1 in 31**. The rest are byte counts, digests, HTTP statuses, document and
registration identifiers, item numbers, two URL path segments cited *as the evidence for a defect*, two
staffing-ratio fragments cut by #114's digit boundary, a Unicode code point, and **three figures that are
about this operation's own instruments rather than about Hunan**: 8,614 and 8,836 (two extracted-character
counts of one byte-identical page) and 222 (the difference between them, now 465 over three readings).

**One provenance row was CORRECTED before it was committed.** The row for the token `13` speculated that it
might be the numeral inside the index value; the token was then **located in the served annotation** and
occurs exactly once, as *item 13, liability and food-safety insurance, worth 3*. *A provenance row is an
assertion about where a figure came from, and a row that hedges between two origins has not done the work
the register exists for.*

### AND A ROW-B DEFECT WAS FOUND AT THIS CELL BY THE CITATION-IDENTITY SWEEP, IN THIS PIECE'S OWN QUOTATIONS

`qa_citation_identity --emit`, run on the flipped tree, reported **Part Two's heading `found` and Part
One's `absent`** on the same page. Both were chased into the **raw served bytes**:

- **Part One's separator is a plain space (0x20) and the quotation is character-exact.** The `absent` is the
  instrument's: the register **shatters that heading across FOUR consecutive `<span>` elements**, breaking
  it after `（任`, after `意一` and after `项`, so the heading is continuous in the *rendered* text and
  discontinuous in the *bytes*. *#163 again, and the cheapest possible instance: an element boundary is a
  property the extractor does not model, and its silence is not the register's.*
- **Part Two's separator is an EN SPACE served as `&ensp;` (U+2002)** and the annotation printed a plain
  space. **One character, inside quotation marks, unmarked.** Row B permits an emendation that is *marked*;
  this one was not.

**Both facts are now written into both editions' annotations**, so the emendation is marked and a later
reader meeting the `absent` row in the register is told why it is there. The amendment added one token to
the bill (`0020`), which was measured, paid and re-verified rather than waved through.

## THE PROOF — a flags-flipped tree, twice, and the second time with the rails

**First pass, flags flipped, rails not yet written:**

- `OK qa_annotation_figures`
- `CLEAN qa_claim_registers` — **435** cited registers, after `--emit` swept the four new ones
- `CLEAN qa_citation_identity` — **308** quotation-bearing registers, after its own `--emit`
- **`FAIL build_job_gates` — exactly ONE of twelve red, `qa_body_links`, on its INBOUND limb, with exactly
  TWO rows: `[en]` and `[ar]`, *no piece points at it*.**

**That red was expected, is not a defect, and is the one bill in this pipeline that provably cannot be
pre-paid:** the reciprocal rails are payable only in the flip commit or after it. *Both `--emit` halves are
blind to a held piece exactly as the `--check` halves are, which is why the scratch tree is the only place a
held piece's archive bill can be settled at all; the two swept registers were copied back into the real
tree in this commit.*

**Second pass, flags flipped AND the three permissible reciprocal rails written: `npm run build` EXIT 0,
all forty gates green, `CLEAN build_job_gates — all 12`.**

So cell 8 is not a prediction, it is a **replay**. Its commit contains exactly:

1. `approved: true` in both editions.
2. The three reciprocal rails, both editions — **`2026-05-26-bahrain-bqa-public-grades` 4 → 5**,
   **`2026-09-27-rwanda-teacher-certification` 5 → 6**, **`2026-07-06-morocco-ecoles-pionnieres` 2 → 3** —
   and **two declined at the cap of six**, `2026-10-23-bahrain-bqa-five-cycles` and
   `2026-06-20-oman-school-performance-ratings`.
3. **Nothing else. It must NOT touch `web/src/lib/editions.ts`** — three Edition 07 rows at 7 of 8 are
   ahead of this one and the registry row belongs to whichever ships first.

**And the numbers it must land on, measured rather than guessed:** `qa_claim_registers` **435**,
`qa_citation_identity` **308**, the sitemap **196 → 200 URLs**, held slugs **5 → 4**, approved slugs
**62 → 63**, approved article pages **124 → 126**, each feed **63 items**.

**THE SLOT DISCIPLINE HELD, AND IT WAS RE-MEASURED HERE RATHER THAN CARRIED.** Not one of this row's five
rail targets is a permissible target of any of the four other held rows:
`2026-07-07-gaza-education-continuity` **room 4** (Palestine's only),
`2026-11-12-england-ofsted-exempt-cohort` **room 3** (the penalties row's only),
`georgia-pisa-2025-rank-not-in-the-chapter` **room 2**, and
`gcc-three-ministries-none-of-eleven-tables` **room 1** (the contested slot) are **all untouched**, in both
editions. *A rail cap is a property of the board on the day and not of a piece, and the only thing that has
ever protected a zero-margin row is a gate that wrote down the slot it declined to spend.*

## One limitation of the proof, stated rather than hidden

The first scratch tree was built without `.git` and `npm run build` **correctly refused it** —
`sitemapLastmod.mjs` reads file dates out of git history and fails loudly in a shallow clone, which is the
guard `CLAUDE.md` says not to weaken. The proof above was therefore re-run on a scratch tree carrying a
**full copy of `.git`**. *A gate that refuses to answer is not a gate that passed, and the first run's exit
1 was the guard working rather than a result.*

---

**Cell 7 CLOSED. The row stands at 7 of 8, owing nothing but its flag, due 2026-12-11.**
