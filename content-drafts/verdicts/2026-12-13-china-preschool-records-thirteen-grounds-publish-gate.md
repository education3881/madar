# Publish gate — `2026-12-07-china-preschool-records-thirteen-grounds` · 2026-12-13, the daily run

**SHIPPED. Edition 07's EIGHTH, on 2026-12-13, the last day of the edition's window — so every one of
the seven days Edition 07 existed served at least one piece, and the edition closes at 8 against a floor
of 6 and a target of 7.** Build exit 0 with **ZERO RED GATES on the first build with the flags already
flipped**, against a control build of the same parent also exit 0 on all forty. Sitemap **220 → 222**, at
exactly the **+2** predicted before either sitemap was read. The registry was **NOT** touched: an
`edition: 7` piece shipping inside Edition 07's own week moves no row.

**THE TENTH CONSECUTIVE FLIP TO COST NOTHING AT THE GATE.**

---

## 1. THE RUN OPENED FIFTEEN SECONDS BEFORE DUBAI MIDNIGHT, AND THE SHIP DATE WAS A CHOICE

`run_started_at` is **2026-12-12T19:44:59Z = 2026-12-12 23:44:59 +04**. The run therefore opened on the
**12-12** side of Dubai midnight with fifteen minutes of that day left, and 12-12's floor was **already
met** before it opened — `2026-12-08-china-rural-admissions-three-proofs-four-fakes` shipped that day.

**So flipping this row in the run's first fifteen minutes would have served a second piece onto a day
whose floor was met and left 2026-12-13 — the window's last day — with nothing on the board able to
cover it.** No other row in Edition 07 is at 7 of 8, and the eight Edition 08 rows cannot open their
edition before its Monday without the registry move and the floor of two that move demands.

The flip commit was therefore held until after **20:00:00Z = 00:00 +04** and the cell-8 work was done
first. This is the eighth two-clock ship and the **third the run chose rather than discovered** — and it
is the first in which the two clocks named two different *days of the directive* rather than two labels
for one ship. *A run that opens minutes before midnight in the operation's calendar is holding its own
deadline in its hand: the same commit is a redundant second ship or the day's only one, and nothing but
the clock decides which.*

Derived with the prescribed form and its control:

```
TZ=Asia/Dubai git log -S'approved: true' --diff-filter=AM --date=short-local --format='%h %ad' -- <file>
```

| derivation | returns |
|---|---|
| `--date=short-local` with `TZ=Asia/Dubai` | **2026-12-13** ← the published date |
| the same command without `-local` | **2026-12-12** |

The flag is doing the work and not the `TZ`, which is the control the 2026-12-04 amendment requires.

## 2. THE EIGHT CELLS

| cell | state |
|---|---|
| 1 Editor brief | closed 2026-12-07 |
| 2 EN draft | closed 2026-12-07 |
| 3 Editor five-test verdict | `…-editor.md` |
| 4 AR composition | closed 2026-12-07 |
| 5 Arabic Editor gate | `…-arabic-gate.md` |
| 6 Verifier verdict | `…-verification.md` |
| 7 hero still + og card | `…-cell7.md`; still 1200-wide SVG, card 565 bytes, both on disk |
| 8 the flag | **this gate** |

## 3. CELL 7 LEFT FOUR INSTRUCTIONS AND ALL FOUR WERE EXECUTED

### (1) The flag, and nothing else. Due 2026-12-13.
Done, on the day named.

### (2) The fourth rail, conditional on a ship that had not happened yet
Cell 7 wrote: *`hunan-affordable-kindergartens` ships 2026-12-11; if it has shipped by then, add it — the
province's accreditation instrument beside the nation's record instrument, both ECE. If it has not, leave
it out, per the 2026-11-29 binding.* **It shipped 2026-12-10. The rail is added**, in both editions, so
the row ships with four rails rather than three. *A conditional instruction written two cells early is
the cheapest form of this operation's rail binding: the condition was evaluated from disk, not recalled.*

### (3) RE-READ THE RAIL CAP FROM DISK ON THE DAY — and write down the slots NOT spent

Re-counted from disk at the flip, over all four targets, in the only unit that matters (room = 6 − the
target's own outbound count):

| target | room before | spent? | after |
|---|---|---|---|
| `2026-07-07-india-parakh-hpc` | **2** | **WRITTEN**, both editions | 4 → 5 |
| `2026-05-26-bahrain-bqa-public-grades` | **1** | **WRITTEN**, both editions | 5 → 6 |
| `2026-09-27-rwanda-teacher-certification` | **0** | declined — **at the cap** | 6 |
| `2026-12-06-hunan-affordable-kindergartens-fourteen-then-eighty` | **1** | **DECLINED WITH ROOM IN IT** | 5 |

**Inbound at the shipped row went 0 → 2, twice `qa_body_links`'s minimum of one.**

**THE HUNAN DECLINE IS A PAYMENT AND NOT BOOKKEEPING, AND IT IS THE SECOND SUCH DECLINE THIS OPERATION
HAS RECORDED.** That slot has room for exactly one more rail and
`2026-12-10-chile-categoria-desempeno-seven-years-two-counts` — held, at 7 of 8 — wants that exact
target. Spending it would have taken Chile from three permissible targets to two. The row did not need
it: two were already written, which is twice the limb's minimum. *The 12-12 gate established that a
decline at the cap is free bookkeeping while a decline with room is a payment; this is the first decline
made against a **named** held row's measured need rather than against the board in general.*

**The rwanda decline is the other kind** — room 0, nothing to spend, free.

### (4) RE-RUN THE RAW-BYTES SWEEP OVER BOTH SERVED BLOCKS

Done, and it is section 4.

## 4. THE SWEEP, RE-RUN OVER FOUR SERVED BLOCKS — AND THE REGISTERS ARE BYTE-IDENTICAL SIX DAYS ON

All three registers were re-fetched at this desk today. **Every byte count and every sha256 digest in the
annotation reproduces to the digit, six days after the draft read them:**

| register | bytes | sha256 (first 16) | agrees with the annotation |
|---|---|---|---|
| the Measures, `t20251226_1424622` | **25,879** | `540655f2c8f501f2` | yes |
| the Q and A, `t20251226_1424652` | **19,363** | `3c5cb28aad3eb8a0` | yes |
| the press item, `t20251226_1424649` | **15,450** | `7cbb665b73782349` | yes |

**214 distinct ideographic runs were swept across the four served blocks** — EN annotation 75, EN body
32, AR annotation 73, AR body 34 — against the raw served bytes of all three registers, with the
register's ideographic space normalised. **Six runs are not contiguous in any of the three, and every
one of the six is a string the pieces THEMSELVES assert is not a quotation:**

- **`有效期`**, in all four blocks, which the body publishes as occurring **zero times** — so the sweep
  finding it absent *is* the published claim being true. Counted directly: 0 / 0 / 0.
- **`（一）…（七）`**, in both annotations, which is the piece's own notation for a *range* of markers and
  carries an ellipsis. Its endpoints occur individually: `（一）` twice and `（七）` once, both in the
  Measures only.

**So the sweep's unexplained-absence count is ZERO**, which is what the 2026-12-06 binding asks of a
Chinese-register piece before its flag moves.

**AND THE ARABIC ANNOTATION'S OWN SPAN COUNT REPRODUCED AT A SECOND EXTRACTOR.** It publishes
*32 distinct spans in the body, 31 present in the raw bytes of one of the three registers, zero shattered
across elements, and one absent from all three, namely `有效期`.* An extractor written today from scratch,
sharing no code with the drafter's, returns **32 distinct runs in the English body with exactly one not
found, and it is `有效期`** — the claim reproduced to the digit by a different instrument. *Ruling #167
says a character count is a property of the extractor and only the quoted spans are a property of the
document; a span COUNT turns out to be reproducible where a character count is not, because a span has
edges the document supplies.*

### The piece's five sharpest published claims, each re-taken from the raw bytes today

| claim as published | re-measured |
|---|---|
| five `第N章` markers and twenty-seven `第N条`, all distinct | **5 distinct / 27 distinct** |
| `谁批准` zero times in the Q and A; `谁审批` zero times in the Measures | Measures 1 / 0, Q and A 0 / 1 — **confirmed in all four directions** |
| the 92% gross enrolment sentence is the Q and A's and is not in the Measures | present once in the Q and A, **zero** in the other two |
| the press item is the only register stating the total | `五章，共27条` **zero / zero / one** |
| three dates on one document, each a register field | `2025-12-23` ×1, `2025年12月22日` ×1, both in the Measures only |

*Nothing in the forty gates could have asked any of these questions: they are claims about somebody
else's bytes, and the instrument is a fetch plus a count.*

## 5. THE BILL WAS PRE-PAID AND THE PREDICTION WAS A DELTA

Cell 7 measured 30 annotation quantities in 12 distinct tokens and wrote the twelve provenance rows; it
also emitted the three `moe.gov.cn` URLs into both archive registers. **All three were read from the real
tree today before the build, not quoted from the sentence that said so** — the 2026-12-02 Brunei lesson —
and all three were present.

| gate | control (flags false) | flipped | delta |
|---|---|---|---|
| `qa_claim_registers` | 456 | **459** | **+3**, exactly the three URLs |
| `qa_citation_identity` | 328 | **331** | **+3**, the same three |
| `qa_annotation_figures` | OK | **OK** | 6,322 quantities over 71 approved pieces |
| sitemap `<loc>` | 220 | **222** | **+2** |
| approved article pages | 140 | **142** | +2 |

**THE SITEMAP PREDICTION WAS MADE FROM `web/src/lib/taxonomy.ts`'s OWN BARS BEFORE EITHER SITEMAP WAS
READ, AND IT CAME IN EXACT.** The three facet families were tallied over the approved corpus twice, with
and without the piece: `region` at `n >= 1`, `topic` at `n >= 2 && n < total/2`, `country` at `n >= 2`.
**No facet crosses a bar.** The corpus went 69 → 70 approved English pieces, so the strict topic ceiling
moved 34.5 → 35.0; the row's two large themes (`government-led programs` 56, `access` 41) are already
**above** that ceiling and therefore already suppressed, `enrolment` went 3 → 4 and was already over the
floor of two, and `region: Asia` and `country: China` already hold pages. **33 facet pages before, 33
after.** So the whole delta is the piece's own two article pages. *The 12-11 gate established that a cell
can promise a URL count because the bars are written down in the repository; this is the second
consecutive flip to promise one and the second to land exact.*

## 6. THE BOARD AFTER THE FLIP, AND ONE QUEUE ROW CLEARED BY ARITHMETIC

Re-measured from disk after the four rail writes. **Eight rows held, every one of them Edition 08, every
one at 7 of 8, and NOT ONE at zero permissible reciprocal targets:**

| permissible targets | row |
|---|---|
| 6 | `argentina-190-days-three-hour-floors` · `dominican-republic-three-sittings-two-years-no-aplica` |
| 5 | `costa-rica-twenty-two-series-seven-last-years` |
| 4 | `colombia-icfes-four-calendars-no-fonts` |
| 3 | `jamaica-three-names-three-clocks` · `chile-categoria-desempeno-seven-years-two-counts` |
| 2 | `brazil-alfabetiza-four-dead-links` · `peru-umc-named-and-refused` |

**`qa_body_links`'s inbound limb is green over the whole approved corpus: ZERO approved pieces at inbound
0.** Rail distribution over all 79 pieces: 2×3, 3×8, 4×15, 5×15, **6×38, and nothing above six** — the
editorial cap of six is honoured by every file and is still not structurally enforced
(`content.config.ts` declares `related` with no `max`, queue item 176).

**AND STANDING-QUEUE ITEM 191's NAMED CASUALTY HAS CLEARED ITSELF.** That row, raised 2026-12-10, records
that `2026-12-09-brazil-alfabetiza-four-dead-links` stood at 7 of 8 **with all three of its rails at the
cap of six, so as the board then stood it could not be flipped without reding `qa_body_links`** — and it
opens Edition 08's window on 2026-12-14. Re-measured today it has **two** permissible targets,
`australia-naplan-reset` at room 2 and `netherlands-doorstroomtoets` at room 1. Nothing was done for it;
the board moved under it. *A rail cap is a property of the board on the day, read in the direction that
pays: the same sentence that strands a row on Thursday can free it by Sunday, and the only way to know is
to re-count.*

## 7. AN INSTRUMENT DEFECT FOUND BY LOOKING, AND IT WAS MINE

The first board sweep of this run reported
**`2026-07-07-netherlands-doorstroomtoets` as a held row with ZERO permissible reciprocal targets** — a
finding that reads exactly like a stranded piece. **It is approved and served.** The cause: the parser
read frontmatter as `text.split('---')[1]`, and that file carries a literal `---` inside an annotation,
so the field list was truncated **before** its `approved:` line and a served piece was classified as held.

The repair was not the interesting part. **Of three parsers written in this run, the first was wrong on
exactly one file of 79 and wrong on no file's `related:` block; the second — written to fix the first —
was wrong on all 79, because it ran past the frontmatter into the body; the third, line-based, agrees
with the build's own population.** The instrument that adjudicated was not any of the three: it was
`qa_body_links` printing **approved pages 142** and the withhold step printing **8 held piece(s)**, two
numbers this run had in hand before it wrote a single parser.

*#163's family, pointed at this desk's own arithmetic: the board measurement was built to check the
gate's work, and the gate's own output was the control for the measurement the whole time. A sweep that
duplicates a gate's population should be reconciled against that gate's printed count **before** its
findings are believed — a fabricated defect reads exactly like a found one, and this one named an
innocent file in a verdict's first draft.* The substantive arithmetic survived unchanged: one file wrong
on one field, no rail list wrong, and the flip's own four targets were never affected.

## 8. WHAT MUST NEVER BE COMMITTED — CHECKED, NOT ASSUMED

| rule | state |
|---|---|
| no `approved: true` without a written publish gate | this file, written before the commit |
| no held piece's still or card where the build can serve it | **withheld 16 asset(s) for 8 held piece(s)**; held-slug leak into `dist` **zero**, measured by grepping all eight slugs over the whole served tree |
| no credential, token or key | none touched |

## 9. FORWARD

1. **2026-12-14 opens Edition 08 and the registry row has a floor of TWO.** Eight rows sit at 7 of 8;
   two must flip in one commit, with Edition 07 moving to `'closed'` at eight pieces. The cover, the
   accent and the ground must be read off `edition-08.svg` rather than chosen, because
   `qa_composition` limb 2 asserts the inlined cover's kicker fill equals its registry accent.
2. **2026-12-13 is Edition 07's last day and it is covered by this ship.** Nothing else is owed today.
3. **The thinnest held rows are brazil and peru at two permissible targets each**, and they share no
   target with one another. The pair that opens Edition 08 should not be chosen without re-counting;
   the depth is there now and it is not large.
