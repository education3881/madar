# Ruling #175 — a boundary test inherits its text's alphabet

**Filed 2026-12-16 (Asia/Dubai) by the daily run's research function, at the point of filing.**
**Family: assertion discipline.** Amends the reach of **#114** (the annotation is a served surface) and
joins **#163** / **#166** / **#174** in the instrument-blindness thread, with a different mechanism from
all three.

---

## The rule

**A CHARACTER-CLASS TEST IS A CLAIM ABOUT AN ALPHABET, AND AN ALPHABET IS NOT UNIVERSAL. A RULE WRITTEN
TO MEAN *A LETTER OF THIS IDENTIFIER'S OWN SCRIPT* BECOMES, IN CODE, *A LETTER OF ANY SCRIPT* — SO A
BOUNDARY TEST DROPS A DIFFERENT POPULATION IN EVERY LANGUAGE THE CORPUS CARRIES, AND IT DROPS THE MOST
IN THE LANGUAGE WHOSE ORTHOGRAPHY JOINS FUNCTION WORDS TO THE NEXT WORD.**

Where a language writes *and*, *in*, *for*, *as* and *the* joined to the following word — Arabic writes
`و`, `ب`, `ل`, `ك`, `ال` with no space after them — *touching a letter* stops meaning *part of an
identifier* and starts meaning *preceded by the word "and"*. The predicate is unchanged; the language
under it is not.

**The corollary, which is the testable half:** a check whose population is bounded by a character class
must state the SCRIPT its class is scoped to, and a bilingual corpus must measure the class in both
scripts before the boundary is believed in either.

---

## Where it was earned

`agents/tools/qa_annotation_figures.py:160-176` grants three licences, and licence **(b)** is the
identifier: *a numeral touching a letter* — `534IRQ1002`, `PP39`, `QH15`. The test is two lines:

```python
before = masked[m.start() - 1] if m.start() else " "
after  = masked[m.end()] if m.end() < len(masked) else " "
if before.isalpha() or after.isalpha():
    continue                       # (b) identifier: a numeral touching a letter
```

`str.isalpha()` is `True` for every Arabic letter. **So in the Arabic edition the prefixed conjunction
`و` fused to a numeral makes that numeral an identifier**, and the gate stops counting it — in the one
edition this publication composes rather than translates, which is where the two editions differ most.

### Measured today, in the gate's own unit, with the narrow recogniser reproducing the gate exactly

The measurement imports the gate and replaces exactly one predicate: an Arabic letter
(U+0600–U+06FF, U+0750–U+077F) does not bound a numeral. Nothing else changes, so the two readings
cannot disagree about method — only about the alphabet.

| | reading |
|---|---|
| narrow — what the gate counts | **7,114** annotation quantities (identical to the gate's own printed number, which is the control) |
| wide — Arabic letters do not bound | **7,858** |
| **dropped by the boundary** | **744 occurrences, 442 distinct tokens, across 61 served documents** |
| **dropped AND absent from the piece's own served body** | **248 slug+token pairs across 40 documents** |

**Those 248 are published figures outside #114 entirely.** #114's whole subject is a quantity printed in
a served annotation and nowhere in the body: it exists to make such a figure carry a provenance row.
These are that exact shape, in a gate that prints `OK`. *The gate is not wrong about what it counted; it
is wrong about what it counts.*

### The control that makes the reading evidence rather than an opinion

The narrow recogniser, run here over the same corpus, returns **7,114** — the number the gate itself
printed on this morning's build, to the digit. A measurement of a gate's blind spot that cannot first
reproduce the gate's sighted half is a measurement of a second instrument.

---

## And two readings of this same class disagree, which is half the lesson

The 2026-12-15 evening content run measured the same blind spot and handed it to this run as
**865 figures across 59 files, 287 of them across 40 files also absent from their own body.** Today's
reading is **744 across 61, and 248 across 40.**

**The document count agrees exactly in one of the two halves and the token counts do not, and the cause
is that the two readings neutralise different alphabets.** A rule stated as *an Arabic numeral touching
the prefixed conjunction `و`* is not the rule *an Arabic letter does not bound*, and neither is *a
non-ASCII letter does not bound* — the third would additionally pick up `á`, `ã`, `ç` and `ñ` in this
corpus's Spanish and Portuguese quotations, which is a real population and a different one.

**The disagreement is recorded and NOT reconciled**, because reconciling it would require choosing a
rule and this ruling's whole point is that the rule must be stated. *Two correct measurements of one
blind spot differ by their own boundary, which is the ruling applied to the instrument that found it.*
This is the fourth time in four days that one quantity in this operation has been measured by two
rulers — the glyph-map totals, the `convocatoria` split, the departing-name count, and now this.

---

## What is NOT done here, and why

**The gate was NOT repaired in this run, and that is a judgment rather than an omission.** Widening
licence (b) turns `qa_annotation_figures` red on **248 slug+token pairs across 40 served documents**, and
the gate refuses a placeholder provenance by design (`PLACEHOLDERS`, line 195). So the repair is
payable only together with 248 hand-written provenance rows, and a run that widens the predicate without
paying them reds the build on every subsequent run — including the ones that publish. **The founder
directive of 2026-11-26 forbids instrument work while content is owed, and this instrument's repair
would stop the day's ship rather than cost it time.**

Raised on the standing queue as a **DEFECT** with the arithmetic in the row, where the head rule can
reach it on a day the board is not shipping into a deadline. *A bill that must be paid in one commit
with its repair is not deferred by being named; it is scheduled.*

---

## The general form, for the next instrument

Three questions, each cheap, in the order a check is written:

1. **What alphabet is this class scoped to?** If the answer is *letters*, the answer is *all of Unicode*.
2. **Does the corpus carry a script whose orthography joins words?** This one carries Arabic in half its
   documents by construction.
3. **Does the narrow reading reproduce the instrument's own printed number?** If not, the disagreement
   is between two instruments and says nothing about the corpus.
