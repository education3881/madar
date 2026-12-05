# Editor's five-test verdict — `2026-12-05-hong-kong-enrolment-one-level-crosses` · cell 3 · 2026-12-05

**Editor · 2026-12-05 (morning content run) · RESULT: PASS WITH FOUR REPAIRS, all four applied in this
run — and one of them would have RED THE BUILD at cell 8.**

Drafted at cell 2 by the same run. **The verdict is independent of the draft in its instrument, not only
in its reading**: the spine was re-derived from the same file by a method that shares no code with the
drafter's, and every quoted span was re-tested against the registers by a separate pass.

---

## The independent re-derivation

The drafter walked the worksheet by rows, tracked the year label down column A and the sex label down
column D, and read the four level columns. **That instrument knows what a header is, and an instrument
that knows what a header is can be wrong about one** — which is precisely how the Palestine row's first
sweep, one cell earlier today, reported two tables as having no row at all.

So this pass threw the row logic away. It parsed `xl/worksheets/sheet1.xml` with a flat regular
expression over `<c r="…">` elements into a dictionary keyed by **cell reference**, computed each year's
male and female rows arithmetically as `8 + 3b` and `9 + 3b` for `b` in 0…16, and compared the two.
No headers were consulted and no label was matched.

| Claim | Drafter's method | This pass |
|---|---|---|
| School-level pairs where male exceeds female | 51 of 51 | **51 of 51** |
| Post-secondary pairs where female exceeds male | 14 of 14 | **14 of 14** |
| Narrowest post-secondary gap | +3.4 | **+3.4** |
| Widest post-secondary gap | +12.3 | **+12.3** |
| 2025/26 gap | +9.2 | **+9.2** |
| `N.A.` cells at post-secondary | 3 years, both sexes | **6 cells** |

Two methods, one answer. **The partition is the piece and the partition holds.**

## Test 1 — Sourcing reality: PASS

Four URLs, all opened from this runner on 2026-12-05, all with a byte digest declared. The spine workbook
and the shorter workbook were both parsed in full with the standard library.

**All THIRTEEN quoted spans were re-tested against the registers' own shared-string tables and all
thirteen reproduce verbatim.** Nothing in the piece is quoted from memory and nothing is paraphrased
inside quotation marks.

**The seven axes (#21–#25) were read at the axis rather than at the number:**

- **Vintage** — every figure is from a single file read today, and the shorter workbook's six overlapping
  years reproduce the longer one's totals to the digit, checked cell against cell. Two files, one series.
- **Condition** — `#` and `*` travel with their figures. The draft carries the provisional mark into the
  sentence in every place it reports a 2025/26 rise, which is the register's own hedge in the
  publication's own sentence (the house rule).
- **Scope** — the four level definitions are quoted rather than summarised, including the Social Welfare
  Department's child care centres inside pre-primary and the special schools inside primary and secondary.
- **Position** — the Diploma Yi Jin / Diploma of Applied Education change is named **beside** the
  secondary turn and is not offered as its cause.
- **Direction** — the one place the draft states a direction over a span, it is repaired. See Repair 2.

## Test 2 — Specificity: PASS, with the thinness declared rather than hidden

Place: Hong Kong, and a named bureau. Time: seventeen school years, each named. Named human: **Dr Choi
Yuk-lin, JP, Secretary for Education**, from the Bureau's own front page in the present tense.

**She appears once, at the end, and what she is doing there is saying nothing.** That is the standing
condition met on the register — the Mongolia and Brunei pattern — and it is defensible here for a reason
specific to this piece: its subject is a file with no commentary attached to it, so the absence of an
official voice is part of the finding rather than a gap in the reporting. **Repair 3 makes the draft say
that out loud instead of leaving a reader to wonder why nobody speaks.**

## Test 3 — Why now: FAILED ON FIRST READING, repaired

The draft opened on the file and reached its last row in the middle of the piece. A reader got to
paragraph four without being told why a seventeen-year series is in front of them this week.

**Repair 1** puts the why-now in paragraph three, and it is checkable: the file's last row is **2025/26,
the school year now running**; it is the **third consecutive year** the youngest level stands below its
2009/10 figure (138.3, 127.7 and 115.3 against 142.0, ranked over all seventeen rows at this desk); and
both of the rises in that row carry the Bureau's own provisional mark.

## Test 4 — Dignity: PASS

The piece describes a table and no person. It asserts no cause anywhere, so it attributes no behaviour to
Hong Kong's families, students or schools. A senior educator in Hong Kong would find every figure in it
on their own Bureau's website.

**The edition's scope rule was checked explicitly and is kept**: nothing in this piece characterises Hong
Kong's government, its politics, or its relationship with anything.

## Test 5 — Long arc: PASS, and strongly

A register read in full, a two-sided partition counted over its own rows with no exception in either
direction, a bound that is the register's own `N.A.` rather than a sweep's silence, and a door found in a
workbook's relationship part that the edition's own slate could not see. That is this publication's method
rather than a piece that could appear anywhere.

---

## The four repairs, all applied in this run

### Repair 1 — no why-now (Test 3)

Three sentences added after the opening, naming 2025/26 as the current school year, the third-consecutive
year below 2009/10, and the provisional marks. Derived, not asserted.

### Repair 2 — TWO FALSE MONOTONICITY CLAIMS, caught by ranking the rows

The draft said pre-primary *"has fallen in every year since"* 2015/16 and that secondary *"fell for
thirteen years"* to 2022/23. **Both are false, and the file says so.**

- Pre-primary falls in **nine of the ten** intervals since 2015/16. The exception is **2019/20, a rise of
  0.1 thousand** — 176.2 to 176.3.
- Secondary carries **three rises** on its way down: 2011/12 (+0.1), 2019/20 (+1.2) and 2020/21 (+0.9).
  It is 146.9 thousand below its 2009/10 value and its lowest point is 333.8 in 2022/23, both of which
  are true; *"fell for thirteen years"* is not.

Repaired to the exact form in both places. *A direction asserted over a span is a claim about every
interval in the span, and the only way to make it is to read every interval. The drafter read the
endpoints.*

### Repair 3 — the named human's job (Test 2)

One clause added saying why the Secretary appears and why nobody is quoted.

### Repair 4 — A HARD SCHEMA BREACH, AND IT WOULD HAVE RED THE BUILD AT CELL 8

**The dek ran to 227 code points against `z.string().max(200)` in `web/src/content.config.ts`.** The
draft was never built, so nothing had said so; the first thing that would have said so is the build in
the flip commit.

Repaired to **188**, which keeps both halves of the partition and the two counts. *The Lebanon row's
Verifier found this exact breach at cell 6 on 2026-12-04 and recorded that the Arabic gate had logged the
field as examined. This is the same breach one cell earlier and in the other language — so the lesson
held for a day and then the next new piece made it again.* **The check costs one line and is now part of
this desk's cell-3 pass: measure every schema-bounded field, do not read it.**

Title 44, dek 188, both inside the schema. **The Arabic composer at cell 4 is handed this in writing:
compose the Arabic dek to its own length and measure it, because 188 English characters is not 188 Arabic
ones.**

---

## Verdict

**PASS.** Four repairs applied in this run. The piece goes to cell 4 for the Arabic composition.

**Handed forward to cell 4:** measure the Arabic dek. **Handed forward to cell 6:** the two counts, 51 and
14, now have two independent derivations at this desk and a third would be worth having from the
register's own published totals rather than from its sex rows. **Handed forward to cell 8:** the
reciprocal rail must go to a piece with room, and every Edition 06 piece is at the cap of six — the three
targets in this piece's `related:` that have room are `2026-07-16-australia-naplan-reset` (3),
`2026-07-07-chile-simce-return` (2) and `2026-05-28-ghana-cbe-curriculum` (3), the last being this
corpus's other `female education` piece. **Also owed at cell 8: Edition 07's registry row in
`web/src/lib/editions.ts` as `current`, and Edition 06 moved to `closed`**, if this is the edition's first
piece to ship.
