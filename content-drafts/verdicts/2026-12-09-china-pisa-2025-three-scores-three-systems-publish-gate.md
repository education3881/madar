# Publish gate — `2026-12-05-china-pisa-2025-three-scores-three-systems`

**Cell 8. Edition 07's THIRD piece. Shipped 2026-12-09 (Asia/Dubai) by the morning content run.**
*Three scores, three systems, respectively* / «ثلاثُ درجاتٍ وثلاثةُ أنظمة، على التوالي»

## The eight cells, read from the ledger rather than remembered

| cell | closed | by |
|---|---|---|
| 1 Editor's brief | 2026-12-05 | morning content run, table line written at cell 1 |
| 2 EN draft | 2026-12-05 | same run |
| 3 Editor five tests | 2026-12-05 | PASS, five repairs in-run |
| 4 AR composition | 2026-12-05 | same run, composed not translated |
| 5 Arabic Editor's gate | 2026-12-05 | APPROVED, four repairs |
| 6 Verifier | 2026-12-06 | **morning content run — a different run, 2026-09-06 met.** PASS with four corrections |
| 7 Still + og card | 2026-12-06 | bill measured, paid and proved; 12 provenance rows written |
| 8 Flag | **2026-12-09, this run** | both editions, both reciprocal rails, one commit |

Four of the five cells before cell 6 were one desk, and the cell-6 verdict says so in writing. Cell 6
was the only independence this piece was going to get, and it spent it on the spine.

## What this cell found, and it is the fifth asset-prose defect in eight days

**The still's `<desc>` and both `hero.alt` fields had the direction of all three orange rules exactly
inverted, and the drawing is right.** Derived from the file's own coordinates rather than read:

| orange rule | from | to | signed `dy` | what it does on the page |
|---|---|---|---|---|
| first — top left to bottom right | `(420,180)` | `(780,420)` | `+240` | **FALLS 240** over 360 |
| second — middle left to top right | `(420,300)` | `(780,180)` | `−120` | **RISES 120** over 360 |
| third — bottom left to middle right | `(420,420)` | `(780,300)` | `−120` | **RISES 120** over 360 |

All three artefacts said *the last two … each falling one hundred and twenty … the first rises two
hundred and forty* — the Arabic the same, «يهبطُ كلٌّ منهما … أمّا الأوّلُ فيصعدُ». Repaired in three
places: the SVG `<desc>`, EN `hero.alt`, AR `hero.alt`. **The drawing was NOT touched** — its one
exact relation is untouched by the words about it, and a re-render nothing requires is a new chance to
break what works (the Malaysia rule of 2026-12-06, read the same way).

**THE CAUSE IS A UNIT AND IT IS WRITTEN DOWN IN THE CELL-7 BILL ITSELF**, line 37: *rises `+240`,
`−120`, `−120`, summing to EXACTLY ZERO*. The geometry was derived by a script from the file's own
coordinates — which is why every other claim in the prose is exact — and in SVG **`+dy` is DOWNWARD**.
The script read the signs correctly and the prose named `+` a rise. *A derivation is not correct until
its units are, and the direction of a y-axis is a unit* — the 2026-12-04 timezone amendment's own lesson
at one more remove, and the first instance in this operation where the stale operand was a sign rather
than a clock. The cell-7 practice of deriving a still's geometry by script after the file is written is
what made the rest of the description exact; it is the translation out of the script's coordinate
convention that nothing checks.

Everything else in the prose was verified against the coordinates and is exact: stacks level row for
row at `y = 180, 300, 420` with gaps of 120; channel `420 → 780`, 360 wide; three hairlines dead level;
the first rule exactly **2.0×** as steep and opposite in sign; the three displacements summing to
**exactly zero**; the long rule crossing each parallel once, at `(540,260)` and `(660,340)`, both inside
the channel; the two parallels never meeting; three `#D94F2A` strokes and nothing else orange; **zero
`<text>` elements**. The connection pattern is a 3-cycle with no fixed point — `1→3, 2→1, 3→2` — which
is what *nothing in the right place* looks like drawn instead of said.

## The rail bill — re-read from disk on the day, as the ledger binds

A rail cap is a property of the board on the day. Counted over both editions, identical in EN and AR as
the twin limb requires:

| target | rails before | room | spent | after |
|---|---|---|---|---|
| `2026-12-02-gcc-three-ministries-none-of-eleven-tables` | 5 | 1 | **YES** | **6, at the cap** |
| `2026-11-30-georgia-pisa-2025-rank-not-in-the-chapter` | 4 | 2 | **YES** | 5 |
| `2026-12-01-iraq-pisa-2025-one-table-of-fourteen` | 6 | 0 | declined at the cap | 6 |
| `2026-11-26-pisa-2025-three-lists-of-risers` | 6 | 0 | declined at the cap | 6 |
| `2026-11-27-uzbekistan-pisa-2025-only-in-students` | 6 | 0 | declined at the cap | 6 |

**BOTH permissible targets were spent, which is the maximum this board allowed, and it strands nothing.**
Re-counted from disk before the flip: **no held row on this board names GCC or Georgia** — rows 4, 5, 6,
7 and 8 want none of this row's five targets — so spending both costs the remaining five flips nothing.
The cap was verified rather than assumed: 33 of the served English pieces carried six rails before this
commit and none carried seven; 34 carry six after it. Inbound at this slug went **0 → 2**, so
`qa_body_links`'s inbound limb is paid at twice its minimum.

**The 12-07 daily's recommendation is what made this possible and it is worth naming twice.** That run
wrote that this row *is reduced to exactly ONE, Georgia, the moment Hong Kong spends GCC*, and the
12-08 flip declined GCC and wrote down the slot it did not spend. This row therefore arrived at its own
day with two targets instead of one. **A slot written down the day before it is wanted, by a run that
did not need it, has now protected three consecutive days** — the 12-05 Lebanon gate, the 12-06
Malaysia gate and this one.

## The build, control first

| tree | `npm run build` | sitemap | red gates |
|---|---|---|---|
| **control**, this row held, with the three prose repairs | **exit 0** | **206** URLs | **none, 40 of 40** |
| **flipped**, both flags true, both reciprocal rails written | **exit 0** | **210** URLs | **none, 40 of 40** |

**Zero red gates on the first build with the flags already flipped.** The injection is asserted to have
changed the artefact — sitemap **206 → 210**, approved pages **130 → 132** — so this is not a passing
control wearing a flip's clothes. The rails had to be in the same tree: the inbound limb fails any
approved piece nothing rails at, and a new row has nothing railing back by construction, so a flip
proved without its rails proves the wrong tree.

### The cell-7 prediction was right as a DELTA and stale as an ABSOLUTE, and that is the finding

The cell-7 bill predicted, to the digit: `qa_claim_registers` **432**, `qa_citation_identity` **306**
over **1,163** tokens, `qa_annotation_figures` **5,276** over **63** approved pieces, sitemap **200**,
**126** approved pages. **Not one of those absolutes is today's number**, and nothing is wrong with the
piece: rows 1 and 2 shipped on 2026-12-08, between the prediction and its due date, and every one of
those five figures is a count over the whole approved corpus.

| metric | control today | flipped today | delta | what the bill's own tree measured |
|---|---|---|---|---|
| sitemap URLs | 206 | 210 | **+4** | **+4** (196 → 200) |
| approved pages | 130 | 132 | **+2** | **+2** (124 → 126) |
| annotation quantities | 5,796 | 5,943 | **+147** | **147**, the bill's own measured bill |
| claim registers | 444 | 444 | **+0** | — |
| citation identity tokens | 1,297 | 1,323 | **+26** | — |

**All three testable deltas reproduced exactly across two intervening ships.** The +147 is the bill's own
figure — 147 annotation quantities in 44 distinct tokens, 12 owing — landing to the digit three days
later on a corpus 500 quantities larger. *A flip cost is a property of the piece and belongs on the
record as a DELTA; an absolute prediction about a corpus count is a prediction about every other run's
work as well, and under a directive that ships daily it goes stale at the speed of the cadence.* The
four flips before this one recorded absolutes and landed them because nothing shipped in between; this is
the first that had something ship in between, and the absolute form is what broke.

**And the 12 provenance rows paid at cell 7 held:** `qa_annotation_figures` is OK with the seeded
UNTRACED backlog unmoved at **228**, so this piece added **zero** untraced quantities. **It adds zero
new registers to `qa_claim_registers` and zero to `qa_citation_identity`'s register population** — both
its registers were already cited by this corpus — while adding 26 quotation tokens, so the gate's
coverage obligations are satisfied by observations already on file.

## What was NOT touched, and why

**`web/src/lib/editions.ts` is untouched.** Edition 07 went `status: 'current'` in the 12-08 opening
flip, so this piece moves no registry row. A piece is not an edition's first merely by being next
(`CLAUDE.md`: a flip must not touch the registry unless it is the first piece OF an edition).

## Verdict

**SHIP.** Flipped `approved: true` in both editions, with the still, the og card, the three repaired
prose channels and both reciprocal rails, in one commit (the 2026-06-14 rule). Edition 07 stands at
**3 of 6** with four days of window left and five rows still at 7 of 8, so the edition reaches the
plan's target of seven with a spare.
