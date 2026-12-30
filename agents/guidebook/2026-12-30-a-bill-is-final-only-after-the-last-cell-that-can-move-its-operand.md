# Ruling #183 — a bill is final only after the LAST cell that can move its operand, and an ordinal is not a relation

**Filed 2026-12-30 (Asia/Dubai) by the daily run, out of two of its own cells on two different rows of the
same day. Joins the assertion-discipline family as its eighty-first member, and is the family's first member
about WHEN a measurement stops being provisional rather than about what it measures.**

## The rule

The 2026-12-16 rule reads: **a cell 8 that changes a single character inside `sources[]` re-runs the #114
bill, even where the cell-7 record says PAID AND PROVED.** It is right, and it names an **ordinal** where it
means a **relation**.

The relation is *the last cell that can touch the bill's operand before the commit.* Cell 8 is that cell only
while the pipeline runs in order. **This operation has a standing precedent for running it out of order** —
the Mongolia precedent of 2026-11-28, under which cell 7 may precede cell 6, because the 2026-09-06 rule
binds **cell 6 alone** — and under that precedent cell 6 is also a cell after the measurement. **It is the
worst one to forget, because cell 6 is the cell whose entire job is to go back to the registers**, which is
to say the cell most likely to add an annotation.

**So: a provenance bill is final only after the last cell that can change `sources[]`, and which cell that is
depends on the order the row was worked, not on the number eight.** An out-of-order cell 7 **buys a run's
reach and sells the bill's finality.** State the relation, not the ordinal.

## Earned twice in one day, on two rows, in both directions

**1. The cost, on `2026-12-29-scad-ten-indicators-nine-changed`.** Cell 7 ran on 2026-12-29, out of order,
on the Mongolia precedent. It measured **106 annotation quantities**, collapsed them to **40 distinct
tokens**, hand-wrote all forty rows and **proved the payment both ways on a flags-flipped scratch tree** —
`OK` with the flags up, `OK` with them restored. Four artefacts then recorded the bill as settled: the cell-7
verdict, the ledger row, the ledger's Edition 10 section and the run log.

**Cell 6 ran the next morning and added a whole source entry** — a second desk's re-read of both editions,
which is exactly what a verification cell is for. **`qa_annotation_figures` FAILED on the flip's first
reading at 20 quantities.** Priced by running the gate (#176) they are **ten distinct tokens**, the register
being keyed on `slug` and `token`; paid as ten rows at the file's own indentation, 72 insertions and one
deletion. **Zero of the ten is a figure about education**, and one is not a quantity at all — the loopback
address in `--host-resolver-rules=MAP * 127.0.0.1`, read as four decimals by the #114 boundary.

*Nothing was careless. The run that measured the bill measured it correctly, paid it, proved it both ways and
wrote down that it had. The rule it was obeying could not see the cell that was about to arrive.*

**2. The repair, executed the same day, on `2026-12-30-saudi-moe-every-address-one-dead-host`.** That row's
cell 7 was **also** taken out of order, so it stood in the same position. Its cell 6 — written hours after the
scad flip — added one source entry of its own and **priced and paid its own bill in the cell that incurred
it**: six reported quantities, **three distinct tokens** (a sampler seed and the two byte bounds of a third
sample), paid as three rows and proved on a flags-flipped tree at `OK` / `CLEAN at 645` / `CLEAN at 502`, with
the flags restored in the same call. **Zero of the three is a figure about education and one is not a
measurement at all.**

*So the two rows ran the experiment in both directions inside one day: the first left the bill to the ordinal
and paid at the gate, the second paid in the cell that moved the operand and the gate had nothing to say.*

**3. The reverse control, already on record.** The 2026-12-16 Peru flip changed no annotation and red no gate
— the twelfth consecutive flip to cost nothing. A rule about what moves an operand is only interesting beside
a case where nothing moved.

## Why no gate can hold this, per #93

The gate is scoped to the **approved corpus** and the piece becomes approved in the same commit that would
have to be warned. Every instrument that could see a held piece's bill has to be run with the flags
artificially flipped, which is a thing a run does on purpose and never a thing the build does. **The gate is
right and cannot be early.** What is assertable is nothing; what is actionable is a sentence in the cell that
writes an annotation, which is where this ruling puts it.

## The general form, which outlives this bill

**When a rule fixes a drift by naming a step, the step is a proxy for a relation — and the proxy breaks on the
day the steps are reordered.** This is the 2026-09-27 amendment's own general form at one more remove: that
amendment found that *a rule which enumerates the places to touch makes the enumeration the drift's new home*,
and an ordinal is an enumeration of one. **Ask what the rule is actually about, and write that.** Here it is
not *cell 8*; it is *after the last change to the operand*.

## Where this is written down

- The 2026-12-16 RUNBOOK rule stands and gains this clause: **read *cell 8* as *the last cell that can change
  `sources[]`*, and in a row whose cell 7 ran out of order that is cell 6 as well.**
- The cell-7 bill of any row worked out of order says so in its own *what cell 8 owes* section.
- Gates: `content-drafts/verdicts/2026-12-30-scad-ten-indicators-nine-changed-publish-gate.md` §2 and
  `content-drafts/verdicts/2026-12-30-saudi-moe-every-address-one-dead-host-verification.md` item 4.
