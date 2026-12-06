# Cell 7 — `2026-12-05-china-pisa-2025-three-scores-three-systems`

**Run:** Madār content run, 2026-12-06 (Asia/Dubai), morning.
**Cells closed here:** the hero still, the og card, the `hero.alt` of both editions, the pair placed
in the collection HELD, the flip bill measured, PAID and PROVED on a flags-flipped tree.
**Cell 8 remains:** the flag, and the reciprocal rails.

---

## 1. The still, and its geometry is DERIVED and not described from memory

`web/public/stills/2026-12-05-china-pisa-2025-three-scores-three-systems.svg`, ten `<line>` elements
on a paper-cream ground, no text of any kind.

| Element | Coordinates |
|---|---|
| Left stack, three ink rules | `x 200 → 420` at `y = 180, 300, 420` |
| Right stack, three ink rules | `x 780 → 1000` at `y = 180, 300, 420` |
| Three faint hairlines, level | `x 420 → 780` at `y = 180, 300, 420`, opacity `0.13` |
| Orange, top left to bottom right | `(420, 180) → (780, 420)` |
| Orange, middle left to top right | `(420, 300) → (780, 180)` |
| Orange, bottom left to middle right | `(420, 420) → (780, 300)` |

**The drawing is the finding and nothing else.** The two stacks are level row for row — three names on
one side, three figures on the other. The faint hairlines are the pairing the word *respectively*
asserts: dead level, each name to the figure beside it. The orange rules are the pairing Table I.2.4
holds, and they are not level: top to bottom, middle to top, bottom to middle. **It is a three-cycle
with no fixed point**, which is what *nothing in the right place* looks like when it is drawn instead
of said.

**Every claim the `<desc>` makes was derived from the file's own coordinates by a script, after the file
was written** — the Lebanon and Malaysia lesson applied at cell 7 rather than met at cell 8, which is
the third consecutive piece to do it this way and the first where the derivation found nothing to
repair:

- **channel width 360**, identical for all three orange rules;
- **rises `+240`, `−120`, `−120`, summing to EXACTLY ZERO** — the cycle closing, asserted;
- the two `−120` rules are **parallel** and therefore never meet, asserted by equal slope;
- the `+240` rule is **twice as steep and opposite in sign**, and crosses each of the other two
  **exactly once**, at `(540, 260)` and `(660, 340)`, both inside the channel;
- the three stack rows sit at **equal gaps of 120**;
- each orange rule **begins and ends on a stack rule's blunt end**, touching both — stated as touching,
  because the coordinates say touching. *The Malaysia still's `desc` claimed a symmetry the coordinates
  refused and three served artefacts carried it; here the prose was written from the numbers.*

The `<desc>`, the EN `hero.alt` and the AR `hero.alt` make the same measured claims. **The AR alt is
composed, not translated**, and carries the same numerals in Arabic words.

**OG card:** `web/public/og/2026-12-05-china-pisa-2025-three-scores-three-systems.png`, **1,728 bytes**,
rendered by `node scripts/make-og-card.mjs` at 1200×600.

## 2. The flip bill — MEASURED, PAID, PROVED, in that order

Measured by importing `qa_annotation_figures` and replacing exactly one thing, its population, so the
two readings cannot disagree about method:

- **147 annotation quantities** across both editions,
- **44 distinct tokens**,
- **12 owing provenance** — `06`, `10.1787`, `14`, `16`, `166`, `167`, `200`, `21,241`, `21,636`,
  `28`, `5,811`, `87`.

**The smallest bill of this edition's run of flips**, and the reason is structural rather than lucky:
this piece carries **two** source entries and nearly every figure in them is also a figure in the body,
because the piece's subject is the figures.

Twelve rows written by hand into `agents/stats/annotation-figures.json`, **896 → 908 entries**, and the
same measurement re-run returns **OWING 0**.

**#114's yield, stated in each row's own words:** of the twelve, **two are figures about an education
measurement** — `14`, the chapter's own count of numbered tables, counted two independent ways and
re-derived at cell 6 with a third parser; and `87`, the rank `2026-12-01-iraq-pisa-2025-one-table-of-fourteen`
published and corrected. The other ten are an HTTP status, two fields of one archive timestamp, a DOI
prefix read as a decimal, **two of this publication's own ruling numbers**, a calendar day that is also
an edition ordinal, two byte lengths of rendered ministry portals, and a character count carried from a
sibling piece as the evidence for a method warning.

**One row records a defect in this gate's own reach rather than in the piece:** `87` is in the bill
**in Arabic only**. The English annotation writes `87th`, whose numeral touches a letter, so licence (b)
masks it as an identifier; the Arabic writes the numeral free-standing. *A figure's visibility to this
gate is a property of the orthography around it, and the two editions of one sentence can therefore owe
different bills.*

**And `167` is in the bill from BOTH SIDES of its own line** — the OECD entry declares a byte digest
under #167 because a dated archive snapshot has now reproduced to the digit across nine days and two
desks, and the ministry entry declines one under the same ruling because those are rendered pages whose
measures have moved. #167 was amended by this same run, hours earlier, after two annotations were found
declining digests on a byte difference that was **gzip**. This piece is on the other side of that line
and its annotation says which side and why.

## 3. The proof — the WHOLE build on a flags-flipped tree, with the rails written

The technique that has now made seven consecutive flips cost nothing at the gate. Both editions set to
`approved: true` in the working tree, **and the two reciprocal rails written as well**, so the tree
built is the tree cell 8 will commit rather than half of it.

**Control, held tree, same commit:** `npm run build` exit **0**, all forty gates green, sitemap **196**
URLs, `qa_body_links` **124** approved pages.

**Flipped tree:** `npm run build` exit **0**, **all forty gates green, not one red**, including every
gate that is structurally blind to a held piece:

| Gate | Flipped-tree reading |
|---|---|
| `qa_annotation_figures` | OK — **5,276** annotation quantities over **63** approved pieces (126 files) |
| `qa_claim_registers --check` | CLEAN — **432** distinct registers in 126 approved pieces |
| `qa_citation_identity --check` | CLEAN — **306** quotation-bearing registers, **1,163** tokens, 926 source entries |
| `qa_body_links` | ok — **126** approved pages, inbound limb green |
| `qa_lastmod` | PASS — **200** URLs, 200 lastmod |
| `build_job_gates` | CLEAN — all 12 build-job gates green |

**The injection is asserted to have changed the artefact**, which is the half of a proof that reads
exactly like a passing control when it is skipped: the sitemap moved **196 → 200** and the approved page
count **124 → 126**. A flip that changed nothing would have printed the same greens and proved nothing.

**Why the rails had to be in the scratch tree:** `qa_body_links`'s inbound limb builds `inbound` over
approved pieces only and fails any approved piece with `inbound == 0`. A new row has nothing railing
back at it by construction, so a flip proved WITHOUT its reciprocal rails proves the wrong tree —
green on the day and red on the day that matters. **That limb is green here because the rails are
here.**

**Predictions for cell 8, to the digit:** 432 and 306, sitemap 200, 126 approved pages, 5,276 annotation
quantities.

The scratch flip was reverted with `git checkout --` over both collection directories and the tree
re-verified HELD afterwards: `approved: false` present once in each edition, and the rail absent from
both targets in both editions. **The cell-7 artefacts were committed BEFORE the scratch flip**, so the
revert could not take the `hero.alt` with it — the Iraq-day defect, where a revert undid a repair made
in the same uncommitted file, met by ordering rather than by care.

## 4. Rail cap for cell 8 — TWO permissible targets, re-counted today

The cap is six rails per piece per edition, and a rail cap is a property of the board on the day.
Counted on 2026-12-06 after this morning's Malaysia flip spent one Georgia slot:

| Target | Rails now | Room | Permissible |
|---|---|---|---|
| `2026-12-02-gcc-three-ministries-none-of-eleven-tables` | 5 | 1 | **yes** |
| `2026-11-30-georgia-pisa-2025-rank-not-in-the-chapter` | 4 | 2 | **yes** |
| `2026-12-01-iraq-pisa-2025-one-table-of-fourteen` | at cap | 0 | no |
| `2026-11-26-pisa-2025-three-lists-of-risers` | at cap | 0 | no |
| `2026-11-27-uzbekistan-pisa-2025-only-in-students` | at cap | 0 | no |

**Both permissible rails were written in the scratch tree and both built green.** Identical in EN and
AR, as the twin limb requires. **This is the first row in a week with any margin at all**, and it has
it only because the Malaysia gate twelve hours earlier spent Georgia's slot once and wrote down, in its
own verdict, the slots it did not spend. *The board is kept deep by commissioning, and it is kept
flippable by gates that record what they declined.*

## 5. What cell 8 owes

1. `approved: true` in both editions.
2. The two reciprocal rails above, in both editions of both targets, in the flip commit.
3. The ledger row to 8 of 8, the Edition 07 count line, and — **because this piece is `edition: 7` and
   may be that edition's first served piece** — a decision on `web/src/lib/editions.ts`. A registry row
   moves only for an edition's FIRST piece; whichever Edition 07 piece ships first moves it, and the
   board currently holds three Edition 07 rows at 7 of 8 or better.
4. Nothing else. The bill is paid, the assets exist, the prose about the drawing was derived from the
   drawing, and the whole build has already been run on the tree the flip will create.
