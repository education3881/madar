# Cell 7 bill — `2026-12-17-adek-parent-survey-no-figure`

**Edition 10, row 6. Closed by the second content run of 2026-12-18 (Asia/Dubai), the same run that closed
cell 6. The 2026-09-06 rule binds the VERIFIER and not the illustrator, so cell 7 is open to any desk once
the independence of cell 6 has been spent, and it was spent this run.**

## The still

`web/public/stills/2026-12-17-adek-parent-survey-no-figure.svg`, 3,721 bytes. **Eight lines: seven in ink at
weight 2 and one in orange at 3.2.** House idiom throughout — 1200×600 viewBox, ground `#FAFAF7`, ink
`#0E1B2C`, one orange `#D94F2A`, no `<text>` element, nothing labelled, no line touching an edge.

**The drawing is the finding and not a decoration of it.** Seven rows by three columns is **twenty-one
places, and twenty-one places hold seven marks**: each column is one of the three documents, each row is one
of the seven names the register gives a survey of parents, every row carries exactly one mark in its own
document's column, and **the other fourteen places are empty page with nothing drawn in them at all.** The
fourteen absences on the page are the fourteen cross-document counts, every one of which is zero.

- Rows at y = 150, 200, 250, 300, 350, 400, 450 — pitch 50, centred on y = 300.
- Columns at x = 170–290, 540–660, 910–1030. **All seven marks are 120 pixels long**, so no length on the
  page stands for a quantity: the page says which document holds which name and never how many times.
- Column tallies **2 / 3 / 2**, which is the finding's own distribution — programme page two names, 2020 item
  three, 2022 item two.
- **One orange upright at x = 785, y = 120 to 480**, standing between the second column and the third: on its
  left the two documents a name search can reach, on its right the one that speaks about a survey of parents
  under a name of its own. **It is the only vertical mark on the page and the only mark that is not ink.**
  It is a boundary and not a measurement, and the `<desc>` says so in those words.
- Margins 170 left, 170 right, 120 top, 120 bottom, measured from the ink rather than asserted.

**THE HARNESS WAS WRITTEN BEFORE THE FILE WAS READ BACK AND IT RETURNED 66 CLAUSES GREEN** — every
measurable claim in the `aria-label` and the `<desc>` asserted against the file's own coordinates, including
the row list parsed back **out of the prose** and compared to the drawn rows, the three column ranges, the
per-column tallies read back as prose, the 21 − 7 = 14 arithmetic, both orange clearances at 30, and the four
margin figures parsed out of the sentence that states them. It also asserts what must be ABSENT: no `<text>`,
no second orange declaration, no edition ordinal and no piece ordinal in either channel — *the 2026-12-02
Georgia lesson, an asset cannot carry a fact that is not determined until after the asset is finished.*

**ONE DEFECT WAS CAUGHT BY THE HARNESS BEFORE ANY COMMIT**, and it was the harness's own: a case-sensitive
match for `at x = 785` against a `<desc>` that writes `AT x = 785`. Corrected in the harness, not in the file.

## The card

`web/public/og/2026-12-17-adek-parent-survey-no-figure.png`, 930 bytes, rendered by
`web/scripts/make-og-card.mjs` from the still and read back with sharp as **png, 1200 × 600, 3 channels**.

## THE DEFECT THIS CELL ACTUALLY COST, AND IT IS A NEW SHAPE

**The pair was first placed with a `hero:` block this desk invented — `still:` and `card:` — where the
collection schema says `src`, `alt` and `caption`.** The first flipped build red **three** gates on it:
`qa_jsonld` (*Article missing image*, both editions), `qa_consumer_surface` (*og:image MISSING — this page
shares with no card*, both editions) and `qa_body_links`. **`hero.src` is the single operand**:
`web/src/pages/articles/[...slug].astro:74` derives the og card from it by replacing `/stills/` with `/og/`
and `.svg` with `.png`, so an undeclared `src` means no still path AND no card path, and the separate `card:`
key this desk wrote was read by nothing.

*Six asset defects in this edition have been wrong PROSE about a right drawing. This one is the first where
the prose and the drawing were both right and the piece pointed at neither.* **The harness could not have
caught it and the reason is worth keeping: it asserted the SVG against itself, over and over, and never asked
whether the frontmatter that points at the SVG uses the schema's own names.** An instrument scoped to one
artefact is silent about the join between two — #163's family, and the cheap repair is that a cell-7 harness
should read the `hero` keys back against the collection schema, not only the file they name.

Repaired to `src` / `alt` / `caption`, with the captions the rest of this edition uses —
«سكون · The Still · Department of Education and Knowledge» in English and «سكون · الرسم · دائرة التعليم
والمعرفة» in Arabic. `qa_pair_frontmatter` CLEAN on the first run after the repair.

## The #114 bill, measured against the SERVED body and PAID

**173 annotation quantities, 141 printed in their own body, 32 annotation-only, and 32 rows owing provenance
in 13 distinct tokens.** Measured by importing `qa_annotation_figures` and replacing **only its population** —
this one held pair, split into frontmatter and body exactly as the gate does it, because the gate reads
approved pieces only and a held pair is invisible to it by construction.

**All thirteen written, and every one of the thirteen is a byte count or a served-character count this desk
made of somebody else's bytes. Not one is a figure about education.** They are: `193,378` and `347` (the
sitemap's length and its `<url>` count), `133,999` / `134,253` and `141,908` / `142,060` (the two values each
edition of the 2020 item takes), `6,572` and `6,767` (the cell-4 character counts, which do not reproduce
today and are carried as the readings that were taken), `6,545` / `6,546` and `6,746` / `6,745` (today's two
values each at the forty-character floor), and `130,334` (the English identity-mark twin, cited to establish
that the string `90` does not occur in it). **Re-measured after writing: 0 distinct tokens owing, 0 rows.**

*#114's yield on this piece is zero figures about education out of thirteen rows, which is the lowest of any
piece in this edition and is a property of the subject: a piece whose finding is an ABSENCE of figures bills
its annotations almost entirely for measurements of the register's own bytes.*

## The citation gates, PROVED on a flags-flipped worktree

Every citation instrument is scoped to the approved corpus, so a held pair is invisible to them. A real
`git worktree` at HEAD with both flags flipped is the only reading that exists.

| | real tree (held) | flipped worktree |
|---|---|---|
| `qa_claim_registers --check` | CLEAN, 493 registers | **FAIL, 8 registers with no row** |
| `qa_citation_identity --check` | CLEAN, 365 registers | **FAIL, 7 registers with no row** |

The eight are this piece's nine source URLs less `sitemap.xml`, which was already on file from row 5's cell 7
the same day. **The seven are those eight less the Arabic identity-mark item**, which supplies no quoted
identity token of its own — its quotation is in the body and attributed to the register beside it.

Both `--emit` halves were run on the flipped tree and the registers copied back: **CLEAN at 502 and 372 on
the flipped tree, and the real-tree control afterwards is UNCHANGED at 493 and 365**, which is the structural
blindness confirmed from both sides in one afternoon.

## The build, both ways, at one parent

| | control (flags false) | flipped |
|---|---|---|
| `npm run build` | **exit 0** | exit 1 |
| red gates of forty | **0** | **1** |
| sitemap `<loc>` | 242 | **244** |
| approved article pages | 156 | **158** |
| `qa_held_assets` | CLEAN, 14 held / 78 approved | CLEAN, 13 held / 79 approved |
| still and card in `dist` | **absent** | **present** |

**The one red gate is `qa_body_links`, with exactly two rows — `[en]` and `[ar]`, *no piece points at it*.**
That is the inbound limb, and it is the one bill no cell 7 can pre-pay: a rail INTO a piece is written by the
flip commit or after it, never before.

**THE PAGE COST WAS PREDICTED BEFORE EITHER SITEMAP WAS READ AND IT LANDED EXACTLY.** Tallied over the
approved corpus twice, with and without this piece, against the facet bars in `web/src/lib/taxonomy.ts:109-114`
— region at `n >= 1`, topic at `n >= 2 && n < total/2`, country at `n >= 2`: **30 facet pages before and 30
after, nothing crossing a bar in either direction**, because `MENA`, `United Arab Emirates`,
`government-led programs` and `assessment` are all long past their floors and none is near the ceiling. So the
delta is the piece's own two article pages and nothing else: **+2 predicted, +2 delivered.**

## The rails, measured OUTBOUND from disk, and the contention written down

Three targets, the two editions agreeing exactly. **Room is measured on each TARGET's own `related[]` against
the cap of six**, which is the 2026-12-15 Brazil lesson: a cap read on inbound can never be violated by the
act the room is being measured for.

| target | its rails | room | contested by |
|---|---|---|---|
| `2026-07-07-syria-certificate-recognition` | 4 | **2** | this row + `education-above-all-five-figures-two-clocks` |
| `2026-07-07-turkiye-earthquake-school-recovery` | 3 | **3** | this row + `entreculturas-spanish-in-july-english-in-october` + `alwaleed-mustaqbal-four-totals` |
| `2026-07-07-rohingya-myanmar-curriculum` | 3 | **3** | this row + `alwaleed-mustaqbal-four-totals` + `adek-index-two-clocks-one-register` |

**Every target is exactly satisfiable and two of the three have ZERO margin.** All three are approved and
served, none already points back, and **nothing is oversubscribed** — but a flip that spent two slots on one
target would strand a named held row. *The 2026-12-12 doctrine binds the run that flips this: write one rail
per target, write down the slots you did not spend, and do not take a second slot anywhere.* **Inbound at
this slug today is ZERO**, which is the `qa_body_links` row above, and the cheapest payment is one rail from
any one of the three.

## What cell 8 inherits

**The flip is clean except for the one limb it must pay.** The bill is paid and proved, the citation
registers are topped up and the real tree is unchanged, the page cost is +2 and predicted, the rail
arithmetic is above and the contention is written down. **Nothing on this row is fenced by a date shorter
than Edition 10's own window, which opens 2026-12-28**, so cell 8 has no deadline and should re-count the
rail room from disk on its own day rather than trusting this table: a rail cap is a property of the board on
the day and not of a piece.
