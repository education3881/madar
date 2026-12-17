# Publish gate — `2026-12-14-panama-five-numbers-read-as-zero`

**Cell 8. 2026-12-18 (Asia/Dubai), by the content run.** Edition 08, row 9. The day this row was
assigned by the 2026-12-17 daily run, which named one row per each of the window's last three days so no
run would have to re-decide it. **The assignment was executed, not re-decided.**

Run opened **2026-12-17 23:05Z = 2026-12-18 03:05 +04**. The flip therefore lands on the Dubai day it was
assigned to, and the two clocks name two different days: this is the **eleventh two-clock ship** and the
second in Edition 08.

## What cell 8 owed

One thing, in the row's own words: *the reciprocal rails, RE-COUNTED FROM DISK ON THE DAY.* Everything
else was settled at cells 6 and 7 — vocabulary paid, #114 paid and proved at 21 rows, both register gates
emitted from a flipped tree and carried back, still and card drawn and asserted, the pair placed held, the
build green with both assets withheld.

**One of those settled things had come unsettled, and the cause is below.**

## 1. The rail re-count, from disk, today

Room is the TARGET's own OUTBOUND count against the practice cap of six — not its inbound count, which is
the operand the 12-15 Brazil flip found its own cell-7 bill had used. Measured over the `related:` blocks
of all 89 English source files, 77 approved and 12 held:

| target | outbound | room | other claimants |
|---|---|---|---|
| `2026-12-09-jamaica-three-names-three-clocks` | 5 | **1** | none |
| `2026-12-06-hunan-idle-campuses-eight-afterlives` | 4 | **2** | `2026-12-16-abu-dhabi-nursery-seats-two-announcements` (held, Ed10) |
| `2026-12-07-china-preschool-records-thirteen-grounds` | 4 | **2** | `2026-12-14-dubai-cares-framework-only-one-is-searchable` (held, Ed09) |
| `2026-05-25-bo-teacher-chalk` | 4 | **2** | `2026-12-12-sierra-leone-eight-counters-no-year` (held, Ed09) |
| `2026-07-07-chile-simce-return` | 5 | **1** | none |

**Five permissible of five**, which reproduces the 12-17 reading. The contest the row was warned about is
gone: `2026-07-07-chile-simce-return` was wanted by `chile-categoria-desempeno-seven-years-two-counts`,
and that row SHIPPED on 2026-12-15, so the slot has one claimant today.

**ALL FIVE WERE WRITTEN, IN BOTH EDITIONS, IN THE FLIP COMMIT.** Panama's inbound goes **0 → 5**, five
times the `qa_body_links` inbound limb's minimum of one. Its sixth `related:` slot, left empty at cell 1
on purpose so cell 8 would have somewhere to go if the board moved, was **not needed and stays empty**.

**Nothing was declined, and nothing was stranded — measured, not assumed.** Every one of the eleven OTHER
held rows was re-scored against a simulated post-commit board: **eleven of eleven hold the same number of
permissible targets after the five writes as before them**, only the room inside those targets having
moved. The three targets that go to room 1 each have exactly ONE remaining claimant, so no slot is
oversubscribed by this commit. Re-measured from disk after the writes:

- jamaica room 1 → **0** (no claimant)
- hunan-idle-campuses room 2 → **1** (abu-dhabi-nursery-seats, which holds 4 permissible)
- china-preschool-records room 2 → **1** (dubai-cares, which holds 3)
- bo-teacher-chalk room 2 → **1** (sierra-leone-eight-counters, the board's thinnest at 2 — **its slot is
  kept**)
- chile-simce-return room 1 → **0** (no claimant)

*This is the first cell 8 of this edition to spend five slots and the first to decline nothing at all.
The 12-12 doctrine — a decline at the cap is free bookkeeping and a decline with room is a payment — says
nothing about a board where every claimant can be paid, and that is the board today.*

## 2. THE FINDING: A LICENCE NARROWED ON 12-16 RE-OPENED A BILL THIS PIECE PAID AND PROVED ON 12-14, AND NOTHING COULD HAVE TOLD IT

The first build with the flags flipped red **one** gate of forty: `qa_annotation_figures`, on **eleven**
quantities, **every one of them `[ar]` and every one of them this piece's**.

The cell-7 bill of 2026-12-14 says it took that gate *from FAIL at 36 rows over 21 tokens to OK*, with
21 provenance rows hand-written and the result **proved on a flags-flipped scratch tree**. That record is
true. The Arabic file has been written exactly once in its life — `d554dd7`, the cell-7 commit — so the
body did not move under it.

**What moved was the gate.** On 2026-12-16, under ruling #175 and standing-queue item 199, licence (b)
was narrowed: the test `before.isalpha() or after.isalpha()` was replaced, because `isalpha()` is a
property of a Unicode character and not of the convention the licence reasons about, and it was dropping
**Arabic joining prefixes** (`و`, `ب`, `ل`, `ك`, `ال` are written joined, so «و38,084 محرفًا» touches a
letter) in silence. The register's own note records that narrowing as *THE FIRST CHANGE TO A LICENCE THAT
MADE THE POPULATION BIGGER*, measures it at **+788 quantities**, and says the bill was **paid in the same
commit** — 31 rows across 11 pieces.

**It was paid over the APPROVED corpus. This piece was HELD.** `qa_annotation_figures` reads the approved
corpus by construction, so a held piece's share of that +788 was invisible to the run that paid the rest,
and invisible to every build between 12-16 and this one.

**Proved both ways on one tree, one commit, one set of flags:**

- **Control** — licence (b) restored to its pre-narrowing `isalpha()` form on a copy of the tool, run
  against this exact tree: **`OK qa_annotation_figures`**.
- **Bite** — the shipped tool, same tree: **`FAIL` on exactly eleven rows, all `[ar]`, all this piece,
  and nothing else.**

And the class is confirmed at the token: **all eleven are joining-prefix instances**, read with the
gate's own tokeniser at its own offsets — eight behind `و` and three behind `الـ`.

*A measurement paid two cells early and proved on a scratch tree is still only a measurement of the gate
as it stood that day. Nine flips of this operation have been bought by paying a register bill before the
flag moved; this is the first time the gate itself moved in between, and a proof is not durable against a
change in the thing it proved.* **The structural half is the one to carry: a licence change pays its own
bill over the population it can see, and the held board is outside that population — so every narrowing
leaves an unpayable remainder at every held row, which surfaces at that row's flip and nowhere earlier.**

### Paid

**Eleven hand-written provenance rows**, 1,448 → 1,459 entries. Every one is a real figure with a real
reading: four raw byte lengths of registers whose NORMALISED siblings were already registered (377,082
against 376,863; 533,261 against 533,138; 263,198 against 263,075; and 265,197, which has none), two PDF
byte lengths, the fifth front-page counter's `data-to-value` of **16**, the statistics page's **845**
anchors, and the inspected-centres list's **229** distinct names and **230** distinct region-and-centre
pairs. Every one of the eleven is printed **once in the English body and zero times in the Arabic**,
counted — which is #42 on a figure, prose in one edition and apparatus in the other, and the reason the
register rather than the body is the right channel: the Arabic is composed at 1,063 words against the
English's 1,288 and carries the finding, not the fetch. *Adding eleven byte counts to an Arabic body to
satisfy an instrument would be writing prose for a gate.*

`qa_annotation_figures` then **OK**, and the second build **exit 0 on all forty gates**.

### AND A SECOND INSTANCE OF THE SAME BLINDNESS, UNFIXED, FOUND BY PAYING THE ELEVENTH ROW

One of the eleven, **`2021`, is not a figure this piece claims at all.** It is a YEAR LABEL — the oldest
of the five the `DATOS ESTADÍSTICOS RECIENTES` block prints (2023, 2022, 2022, 2022, 2021), quoted in the
block's own order. Licence (a)'s bare-year pattern exists to strip exactly that, and it did not.

The cause is the same one the 12-16 narrowing removed from licence (b), in a different mechanism.
Licence (a)'s bare year is anchored `\b(?:19|20)\d{2}\b`, and an Arabic joining prefix is a **word
character**, so there is no word boundary where the licence needs one. Tested four ways at this cell:

| string | bare-year licence matches | `quantities()` returns |
|---|---|---|
| `in 2021` | `2021` | — |
| `في 2021` | `2021` | — |
| `و2021` | **nothing** | **`2021`** |
| `الـ2021` | **nothing** | **`2021`** |

So **a year is licensed in English and in Arabic written apart, and unlicensed in Arabic written joined.**
The ISO-date pattern is NOT affected, having no leading `\b` — checked.

**The licence is NOT changed here.** A content run does not build or amend gates on a shipping day, and
the directive is explicit that no assertion is built unless a served page needs one. The row is written
with its own reason inside it, and the defect is handed to the daily run in this verdict and in the
ledger row. *The 12-16 narrowing fixed the instance it was sent to; the class has a second home.*

## 3. The page cost, predicted before any sitemap was read

Derived from `web/src/lib/taxonomy.ts:109-114` alone — region at `n >= 1`, topic at
`n >= 2 && n < total / 2`, country at `n >= 2` — tallied over the approved corpus twice, with and without
this piece:

- approved corpus **77 → 78**, `total / 2` **38.5 → 39.0**
- facets **38 → 38**: **zero gained, zero lost**
- `country/panama` does not appear: the bar is `n >= 2` and this is the corpus's first Panama piece
  (0 → 1)
- no theme sits near either bound: `statistics` 3 → 4, and `government-led programs` (70) and `access`
  (51) are both above `total / 2` before and after
- **predicted sitemap delta: +2**, the piece's own two article pages and no browse page

**Observed: 240 → 242.** The delta reproduces exactly.

**The row's own cell-7 prediction was right as a delta and stale as an absolute**, for the fifth time
this operation has recorded the pattern: that bill said *73 → 74 approved, SITEMAP 228 → 230, exactly
+2*, and today the operands are 77 → 78 and 240 → 242. Six pieces shipped in between. *A flip cost is a
property of the piece and belongs on the record as a delta; an absolute is a prediction about every other
run's work.*

## 4. Build

- **Control**, this parent, flags held: `npm run build` **exit 0**, all forty gates green, sitemap **240**.
- **Flip, first build**: exit 1 — `qa_annotation_figures` red on eleven, as above. Sitemap already 242.
- **Flip, after the eleven rows**: `npm run build` **exit 0**, all forty gates green, twelve of twelve
  build-job gates green against this tree's dist, sitemap **242**, `qa_held_assets` CLEAN at 11 held
  slugs and 78 approved, `qa_body_links` PASS with the inbound limb satisfied at five, `qa_pair_frontmatter`
  CLEAN over 89 pairs with 89 rails agreeing across editions.
- Both pages present in `dist`: `articles/2026-12-14-panama-five-numbers-read-as-zero/index.html` and
  `ar/articles/.../index.html`.

## 5. Registry

**NOT TOUCHED.** This piece is tagged `edition: 8` and ships inside Edition 09's week; a tag is not a
deadline, and an `edition: 8` piece shipping outside Edition 08's window moves no registry row. Edition
08's own seven days are covered by rows 1 to 8 without it.

## Verdict

**SHIPPED.** `2026-12-14-panama-five-numbers-read-as-zero`, Edition 08's **SEVENTH**, which is the
directive's TARGET of seven reached — one per day of the window — two days after its floor of six was met.
Both editions `approved: true`, five reciprocal rails written in both, eleven provenance rows paid, build
exit 0 on all forty gates.
