# Publish gate — Edition 07's FIRST TWO pieces, and the registry move, in one commit

**2026-12-08 (Asia/Dubai), morning content run. Cell 8 for two rows at once.**

- `2026-12-05-hong-kong-enrolment-one-level-crosses` — *One level where the girls outnumber the boys* /
  «مستوًى واحدٌ تسبِقُ فيه الفتياتُ الفتيان». Edition 07's **FIRST**, due 2026-12-08.
- `2026-12-05-china-seven-penalties-one-clause-later` — *Seven kinds of penalty, and one clause three
  years later* / «سبعةُ أنواعٍ من العقوبة، وجملةٌ واحدةٌ بعد ثلاثِ سنوات». Edition 07's **SECOND**, due
  2026-12-09 and shipped a day early **because the gate requires it**, not because the board had slack.

**TWO PIECES SHIP TOGETHER AND THAT IS A GATE'S DEMAND RATHER THAN AN EDITORIAL CHOICE.** The 12-07 daily
run proved on a scratch tree that an edition which is `current` with exactly ONE approved piece reds
`qa_selector_coverage` **limb 1** on twenty orphaned selectors — every one of them `.secondary__*` or
`.also__*`, the home page's secondary-pieces block and its *also in this edition* block, which stop
matching when the current edition holds one piece. The neighbouring failure at ZERO pieces reds **limb 2**
on five placeholder selectors. *So the registry row has a floor of two: an edition cannot be opened with
one piece and cannot be opened with none.* This run executed the replay that verdict left rather than
re-deriving it, and re-measured every operand on the day.

---

## WHAT WAS IN THE COMMIT

1. **`web/src/lib/editions.ts`** — Edition 06 `status: 'closed'` (seventeen pieces against a floor of six),
   Edition 07 appended `status: 'current'`.
2. **Four flags**, `approved: false` → `true`, both editions of both pieces.
3. **Four reciprocal rails**, both editions, written in this same commit because the inbound limb cannot be
   pre-paid.

### The registry row was COPIED and not retyped, and the difference was one tanwin

The row has sat composed in `_STANDING_LEDGER.md` since the 12-06 review. This run first typed it out from
the eye and then replaced it with the ledger's own literal extracted by a regex — and the two differed:
`themeAr` had come out «الصين، مرحلةً مرحلة، …» against the composed «الصين، مرحلةً مرحلةً، …», one
missing tanwin on the second word. **A pre-composed literal removes composition risk only if it is
transferred mechanically; retyping it reintroduces exactly the error the pre-composition exists to
prevent.** The committed file now contains the ledger's bytes, asserted with an `in` test rather than read.

### The two gated fields were read off the cover, not quoted from the ledger's claim about it

`accent` `#6B5B3E` occurs **18** times in `web/public/covers/edition-07.svg`; `ground` `#F0EBE1` is its
ground rect, `x=40 y=40 600×800`, and the only `fill="#…"` value in the file besides it. `themeEn` is the
cover's `<desc>` **closing sentence**, character for character. `motif: 'thread'` is the registry
interface's own vocabulary for *two joined nodes* and the cover's topmost rule divides into two.
`qa_composition` limb 2 is green on the accent against the inlined cover's kicker fill.

---

## THE RAIL BILL — RE-MEASURED FROM DISK TODAY, NOT CARRIED

A rail cap is a property of the board on the day. All ten targets of the two rows were re-counted this
morning, **identical in EN and AR as the twin limb requires**:

| row | rails | target | rails today | room | written |
|---|---|---|---|---|---|
| Hong Kong | 6 | `2026-07-16-australia-naplan-reset` | 3 | 3 | **yes, 3 → 4** |
| | | `2026-07-07-chile-simce-return` | 2 | 4 | **yes, 2 → 3** |
| | | `2026-05-28-ghana-cbe-curriculum` | 3 | 3 | **yes, 3 → 4** |
| | | `2026-12-02-gcc-three-ministries-none-of-eleven-tables` | 5 | **1** | **DECLINED — contested** |
| | | `2026-11-27-thailand-pisa-2025-fourth-list` | 6 | 0 | declined at the cap |
| | | `2026-11-26-pisa-2025-three-lists-of-risers` | 6 | 0 | declined at the cap |
| penalties | 3 | `2026-11-12-england-ofsted-exempt-cohort` | 3 | 3 | **yes, 3 → 4** |
| | | `2026-08-25-zambia-free-education-act` | 6 | 0 | declined at the cap |
| | | `2026-10-23-bahrain-bqa-five-cycles` | 6 | 0 | declined at the cap |

**THE GCC SLOT WAS DECLINED DELIBERATELY AND THIS VERDICT IS WHERE THAT IS WRITTEN DOWN.**
`2026-12-02-gcc-three-ministries-none-of-eleven-tables` has room for exactly one and is wanted by **two**
held rows: Hong Kong today and `china-pisa-2025-three-scores-three-systems` on 2026-12-10, which is reduced
to a single permissible target the moment this slot is spent. Hong Kong had three alternatives and spent
them. *The earlier row declines because the later row has fewer alternatives — and the asymmetry is the
whole of the rule, because nothing in the build distinguishes a row with one target from a row with four:
`qa_body_links` reds at the FLIP, which is the one moment the day cannot afford it.*

**The cap of six was verified rather than assumed, and the verification corrected a figure the 12-07 daily
published.** That run wrote *31 of the 69 served English pieces already carry six rails*. Counted today:
the directory holds **69 files** of which **31** carry six — and **six of those 69 were held**, so 69 is
the population of the DIRECTORY and not of the served site. Over the 63 approved pieces the reading is
**30 of 63**, and `related:` has no cap in `content.config.ts` and none in `qa_body_links`: the six is a
house convention with **zero counter-examples in either edition**, which is what makes it safe to treat as
a ceiling. *The arithmetic was right and the word "served" was wrong, which is #57 on the inbound limb's
own population — the limb counts approved pieces only.*

---

## THE BUILD — CONTROL FIRST, THEN THE FLIP, AND EVERY PREDICTED NUMBER CHECKED

| tree | `npm run build` | sitemap | red gates |
|---|---|---|---|
| **control**, clean working tree | **exit 0** | 202 | none, 40 of 40 |
| **both flips + registry + four rails** | **exit 0** | **206** | **none, 40 of 40** |

`qa_census`, the two readings side by side:

| | control | flip | 12-07 replay predicted |
|---|---|---|---|
| served | 203 | **207** | 203 → 207 ✓ |
| sitemap | 202 | **206** | 202 → 206 ✓ |
| EN | 103 | **105** | 103 → 105 ✓ |
| AR | 100 | **102** | 100 → 102 ✓ |
| article pages | 126 | **130** | 126 → 130 ✓ |
| approved | 126 | **130** | 126 → 130 ✓ |
| held | 12 | **8** | 10 → 6 ✗ |

**SIX OF THE SEVEN PREDICTIONS LANDED TO THE DIGIT AND THE SEVENTH IS WRONG AT BOTH ENDS WHILE RIGHT IN
ITS DELTA.** Held is 12 → 8, not 10 → 6: the replay was two low on each endpoint and exactly right about
the −4. *A prediction checked only by its movement passes here; this one was caught by reading the base as
well as the change. The unit is the reason — `qa_census` counts content pieces across BOTH editions, so a
held piece is two, and 6 held pieces are 12 rows and not 10 of anything.* The gate it protects
(`qa_held_assets`) is green either side and nothing served is affected.

`qa_selector_coverage`: **CLEAN at 427 of 469**, exactly the figure the replay named — the twenty
`.secondary__*` / `.also__*` selectors match again with two pieces in the current edition.

**The three bill gates red nothing**, which is the sixth and seventh consecutive flip to cost nothing at
the gate: `qa_claim_registers` CLEAN 435 → **444**, `qa_citation_identity` CLEAN 308 → **317**,
`qa_annotation_figures` **OK**. Both bills were measured at cell 6 and paid and proved at cell 7, on
2026-12-05 and 2026-12-06 respectively.

`qa_font_payload`: **CLEAN — every fetched font file is justified by a glyph that page paints.** This is the
gate the 12-07 morning run found the registry move would red on its own, and the 12-07 daily closed by
declaring `("Cairo","latin")` and `("Cairo","latin-ext")` excluded in `build_font_bundle.py`. **It is green
here on the tree that actually carries the move**, which is the first time that repair has been tested
against the commit it was built for rather than against a simulation of it.

---

## LOOKED AT, NOT ASSUMED

All four pages rendered and read: EN 72,674 and 90,144 bytes, AR 92,026 and 116,360, each with its own `h1`
in its own language. Both stills and both og cards are in `dist` (8,840 / 2,211 bytes SVG; 1,355 / 1,326
bytes PNG) and `qa_held_assets` reports no held piece contributing bytes. Edition 07 appears on all four
chrome pages, with *7 – 13 December 2026* on the English editions page and «الإصدار ٧» on the Arabic, and
both new pieces carry cards on the Arabic home and both editions pages while the English home carries them
as `lead` and `also` — two compositions of one registry, which is the design and is what
`qa_selector_coverage` asserts.

**ONE OBSERVATION HANDED TO THE DAILY RUN AND NOT ACTED ON HERE.** 64 of the 65 served English article
pages print `class="kicker"> Curated · Curated` — one value twice — where the Arabic prints «قراءة مختارة»
once. Read in the raw served markup, not inferred from an extractor. It is **pre-existing**, corpus-wide,
unchanged by this commit, and breaks no page; under the founder directive a content run fixes only what
blocks a ship or breaks a served page, so it is reported rather than repaired.

---

## VERDICT

**BOTH PIECES SHIP.** Edition 07 opens with two, Edition 06 closes at seventeen, and the day's floor is met
twice over.

**What the board owes after this commit, stated so the next run does not have to derive it:** four rows
remain at 7 of 8 — the China PISA row (2026-12-10), the two Hunan rows (12-11, 12-12) and the preschool
records row (12-13) — which is **four rows for five remaining days**, because today spent two. **2026-12-09
has no banked row.** The edition reaches the floor of six on 12-13 as planned; the day that needs a piece
and has none is tomorrow, and the cheapest cover is a row commissioned today.
