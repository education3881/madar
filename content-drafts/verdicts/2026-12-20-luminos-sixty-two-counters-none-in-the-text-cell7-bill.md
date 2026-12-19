# Cells 4 and 7 — the Arabic composition, the hero still, the og card, and the flip bill measured, paid and proved

**`2026-12-19-luminos-sixty-two-counters-none-in-the-text` · Edition 09, row 8 · 2026-12-20 (Asia/Dubai),
by the first content run of the Dubai day, in the same run as cell 3 and at the same desk.**

**Cells 4 and 7 were taken together because the build forces it.** `heldAssets.mjs` fails loud on a held
slug whose still and og card are not in `public/`, so a pair cannot be placed in the collection before its
cell-7 assets exist. *That ordering is a property of the build and recurs on every row* — the 2026-12-11
Dominican Republic row recorded it and it recurred here exactly.

**Row state: 5 of 8.** Cells 5 (Arabic Editor's gate), 6 (Verifier) and 8 (flag) remain. **Cell 6 must be
a different RUN** (2026-09-06).

---

## Cell 4 — the Arabic composition

**1,717 words in seven headings, composed and not translated**, sixteen Arabic annotations, dek **166 of
200** code points, title **46**, hero `alt` composed in Arabic from the drawing rather than translated
from the English.

**Figure parity was tested SYMMETRICALLY and boundary-free**, because the Arabic gate's own limb runs one
way and Arabic *waw* attaches to a numeral so `\b` finds no boundary (this row's own #163 instance, and the
Dominican Republic row's). Over the whole file the editions differ by **ZERO figures in each direction**.
Over the BODY alone the English carries one the Arabic does not — `10`, in *cannot read by age 10*, which
the Arabic writes «في سنّ العاشرة». *A word in one language and a numeral in the other is not a
disagreement*, and the token is present in the Arabic frontmatter where the annotation quotes the
register's English label.

**Named human, routed and PROVISIONAL for Gate 4.** Mesfin Yacob is rendered «مِسفِن ياقوب» — *Yacob* is
the Amharic form of Jacob and is restored to its Arabic root «ياقوب» rather than transliterated
phonetically, per #28b's origin routing. **The Arabic Editor confirms or overturns it at cell 5.** His post
is carried twice: the register's own English wording inside `<em lang="en">`, and an Arabic rendering
beside it. *The quotation itself is an English translation the register publishes in English, so the
Arabic composes from that English and says which it is.*

**The source-native unit is carried and glossed once**, per the *lakh* rule: «وَورِيدا» keeps the Ethiopian
administrative term and glosses it in place — *والوَورِيدا وحدةٌ إداريّةٌ إثيوبيّة* — rather than
flattening it to *district*.

---

## Cell 7 — the hero still and the og card

| | |
|---|---|
| still | **8,982 bytes**, `/stills/2026-12-19-luminos-sixty-two-counters-none-in-the-text.svg` |
| og card | **1,306 bytes**, 1200 × 600, 4-bit palette of three (`fafaf7`, `0e1b2c`, `d94f2a`) |
| elements | one ground rect and **62 open outlines**, pure line, zero `<text>` |

**The drawing is the finding.** Sixty-two frames in fourteen upright groups, one group per
counter-carrying page, **every frame an open outline with nothing inside it** — which is the served
element. The groups hold 6, 8, 7, 4, 6, 7, 1, 1, 2, 1, 12, 3, 3 and 1 and sum to 62. **Four frames are
orange**: the four counters that are not counts of the Fund's own work, and *all four rest on the common
baseline while three of the four stand alone in their group* — a true relation the geometry produces
rather than one the prose asserts.

**ONE GEOMETRY, TWO ARTEFACTS.** The card is the same coordinates rasterised, not a second drawing: its
ink spans rows 94–469 and columns 84–1115, which is the still's own bounding box to the pixel, and its
orange pixel count is **1,488 = 4 × 372**, the exact outline area of four frames at stroke 3, against
**21,576 = 58 × 372** in ink. *An asset pair that disagrees about its own subject is the asset-prose class
this operation has found seven times in a fortnight; deriving both from one geometry is how it cannot
happen.*

**30 PREDICATES TESTED AGAINST THE FINISHED FILE, 0 FAILURES** — read back off the SVG on disk rather than
off the generator, including every claim the `<desc>` and the `aria-label` make: the group sizes, the 76px
pitch, the 32px stack, the common baseline at y = 446, the four orange and their positions, the eleventh
group as the only one reaching the top row, and the symmetric 84px margins.

---

## THE FLIP BILL — measured, paid, and PROVED on a flags-flipped worktree

### The annotation bill

Measured by importing `qa_annotation_figures` and replacing only its population, on a real worktree with
both flags flipped, against the same commit's control:

| | control (80 approved) | flipped (81) | delta |
|---|---|---|---|
| annotation quantities | 8,853 | **9,060** | **+207** |
| annotation-only | 3,008 | **3,048** | **+40** |
| UNTRACED backlog | 228 | **228** | **0** |

**Paid: 19 hand-written provenance rows**, and the gate then returns **`OK qa_annotation_figures`** on the
flipped tree with 3,048 of 3,048 registered.

**AND THE RE-PRICING AFTER AN ANNOTATION EDIT PAID TWO ROWS OFF BY ITSELF.** Twenty-one rows were written
against the first measurement (+197 / +44). The repair below then split two annotation entries, the bill
was **re-measured rather than assumed**, and two rows — `262,000,000` and `69,000,000` — had stopped being
owed, because the split prose quotes the attribute literals the body already prints. They were removed.
*A provenance row is a property of a WORDING and not of a figure, and re-pricing after an annotation edit
is the only way to find the rows an edit has retired.* (The Chile flip of 2026-12-15 learned the opposite
half of this on the same gate: a cell-8 repair that edits annotations can make a paid bill stale.)

**#114's yield on this row: 3 of 19.** Ten of the nineteen are byte or character counts of documents, three
are **byte offsets in the markup** (a class this register is the first to produce), three are figures about
schooling in no body — 812,673 community members engaged, 96,422 students in the dated 2026-2027 block, and
24,415 pages of materials — and **three are one number in the register's two notations**.

**THAT LAST CLASS IS NEW AND IT IS THE PIECE'S OWN SUBJECT TURNED ON THIS PUBLICATION'S GATE.** The
register writes `data-number-value="19840"` with no separator and supplies the separator from a second
attribute. A piece that quotes both channels necessarily prints **both forms** — `19840` in the annotation
and `19,840` in the body, `3045` and `3,045`, `414761` and `414,761` — and the gate counts them as two
quantities, so one of the two always owes provenance. *The finding generates the bill.* Recorded in the
register's own notes.

### The two citation gates

| | flipped tree |
|---|---|
| `qa_claim_registers --check` | **CLEAN at 524** cited registers, after `--emit` asked the archive about the five new URLs the repair created |
| `qa_citation_identity --check` | **CLEAN at 393** quotation-bearing registers |
| `qa_pair_frontmatter` | **CLEAN**, held pieces included |

### AND THE UNGATED EMIT HALF FOUND TWO REAL DEFECTS IN A BODY ABOUT TO BE SERVED

**This is the Uruguay payout again, and both defects are classes this corpus has met before.**

**DEFECT 1 — six quoted spans filed under registers that do not carry them.** Two annotation entries each
covered several pages under one `url:`, so the register's own dated sentences on `/lebanon/` and
`/the-gambia/` were filed under `/ghana/`, and three counter labels on the `/luminos-method/` pages were
filed under a sibling. `--emit` read every one as **absent**. **Repaired by splitting two entries into
seven**, one per register, in both editions: the source list goes **11 → 16** and `/ghana/`, `/lebanon/`,
`/the-gambia/` and all four `/luminos-method/` pages now return **zero absent spans** between them.

**DEFECT 2 — the register's own apostrophe folded to the house's.** The label
*% of our students’ parents in Ghana never attended school themselves* carries U+2019 on the register and
was written with an ASCII `'`. `--emit` read it absent; repaired in both editions and re-read **found**.
*The 2026-12-02 GCC class, and the twentieth-odd instance of the general rule: a quotation discipline that
protects a register's wording must protect its punctuation.*

### What remains absent, and why none of it is a defect

Fifteen Luminos registers now carry 56 quoted tokens between them. The absences that remain are three
known probe artefacts, named so cell 6 does not run them down again:

1. **Paths and hosts quoted as paths** — `sitemap_index.xml`, `/kristof-holiday-impact-prize/`, the two
   `donorsupport.co` hostnames. A page does not print its own address in its served text.
2. **Markup fragments** — `data-number-value`, `data-number-separator`, `<span class="percent-value">`,
   `data-bar-bg-color="#F1B434"`. The gate reads served TEXT, so a markup fragment is absent **by
   construction** — which is this piece's own finding arriving as an instrument's blindness. *#163 at a
   third remove: the gate cannot see the attribute, and the attribute is the subject.*
3. **This annotation's own narration caught between alternating quotes** — the parser reads the text
   *between* two quoted spans as a token when quoting alternates (`and the display gives it as`).

---

## THE FLIP COST AS A DELTA, AND CELL 2's PREDICTION WAS WRONG BY TWO PAGES

| | predicted at cell 2 | derived at cell 7 | measured on the flipped build |
|---|---|---|---|
| sitemap delta | **+4** | **+6** | **246 → 252, +6** |
| new browse pages | `country/united-states` | `country/united-states` **and `country/ghana`** | both served, in both editions |

**Cell 2 tallied the `country:` field; `taxonomy.ts:114` tallies `countriesOf`, which is
`[country, ...countries]`.** This piece's `countries:` list names Ghana, and
`2026-05-28-ghana-cbe-curriculum` has been the corpus's only approved Ghanaian piece since May — so Ghana
crosses the `n >= 2` bar too. *#57 pointed at a facet bar for the second time this month: tally against the
population the BAR has, not the population the comparison was built on. The 2026-12-16 Colombia pair found
the same defect from the other side, where two pieces crossed a bar neither could cross alone.*

Of the piece's six countries, **Ethiopia, Liberia and the Gambia arrive at ONE approved piece each and stay
under the bar**, and **Lebanon goes 2 → 3**, already emitted.

---

## THE WHOLE FLIP, BUILT

**Real tree (pair held): `npm run build` exit 0, forty gates, sitemap 246 unmoved, 14 held slugs, 80
approved, `qa_held_assets` CLEAN** — so the new still and og card are withheld from `dist` as a held
piece's assets must be.

**Flipped worktree (both flags true, no rails): exit 1 on EXACTLY ONE gate of forty —
`qa_body_links` INBOUND, two rows, `[en]` and `[ar]`** — which is the known un-pre-payable rail bill and
**nothing else**, at sitemap **252**. Everything the gate set can be asked about a held piece has now been
asked and answered.

*The first flipped build red `qa_feed_enclosures` instead, on an og card that resolves to nothing in
`dist` — and that was an artefact of the worktree, which was created from `HEAD` before the assets
existed. The assets were copied in and the build re-run. A scratch tree missing a file the real tree has
reds for the wrong reason and reads exactly like a found defect.*

---

## What cell 8 owes, and what it does NOT have to re-derive

1. **The rail bill, payable only in the flip commit.** Three rails declared —
   `2026-05-28-ghana-cbe-curriculum`, `2026-12-09-brazil-alfabetiza-four-dead-links`,
   `2026-07-07-lebanon-crisis-schooling` — all three `approved: true` in both editions, re-checked at cells
   3 and 4. **Re-count room from disk ON THE DAY**: a rail cap is a property of the board on the day.
2. **The sitemap delta is +6 and it is MEASURED, not predicted** — on a real build, with both new facet
   pages named. Re-derive only if the approved corpus's Ghanaian or American count moves in between.
3. **The annotation bill is PAID AND PROVED.** Do not re-pay it; **do re-price it** if cell 5 or cell 6
   edits an annotation, for the reason two of this cell's own rows demonstrate.
4. **The registry is NOT this row's business** — Edition 09's registry row moves on the edition's FIRST
   flip, which is rows 1 and 2 on 2026-12-21, pre-flighted by the 2026-12-19 run.
5. **`i18n-geo.ts` was pre-paid at cell 2** (`Liberia`, `Gambia`) and needs nothing further.

**The flag may not move before 2026-12-21** and this row's day is the window's eighth, **2026-12-27**.
