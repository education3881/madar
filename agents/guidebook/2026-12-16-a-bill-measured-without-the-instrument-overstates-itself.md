# Ruling #176 — a bill measured without the instrument that collects it overstates itself

**Filed 2026-12-16 (Asia/Dubai) by the SECOND daily run of this Dubai day, research function, at the point
of filing.** **Family: assertion discipline**, and it is the second ruling of the day on the same gate:
**#175** named the defect and **#176** was earned by paying #175's own bill. Joins **#57 / #70** (count
against the population) and **#111**'s denominator thread, and it is the first ruling in the family whose
subject is not a published figure but a *cost estimate the operation makes about its own work*.

---

## The rule

**A GATE'S VERDICT IS A CONJUNCTION. A RECOGNISER THAT REPRODUCES THE GATE'S POPULATION REPRODUCES ONE LIMB
OF IT, AND A COST PRICED BY RE-IMPLEMENTING THE PREDICATE WITHOUT THE DISPOSITION IS A CEILING, NOT A
BILL.**

**The rule for doing it right, and it is shorter than the rule for getting it wrong: price a gate's bill by
RUNNING THE GATE.** Import the module, replace the one name that is the population, and read back the list
the gate itself calls unsatisfied.

---

## What happened

Standing-queue item 199 was raised on 2026-12-15 and verified on 2026-12-16 with a careful measurement. It
priced the licence (b) repair at **248 hand-written provenance rows across 40 served documents**, and it
scheduled the work accordingly: *do it on a day with no ship in flight.*

The measurement was careful in the way that usually settles the question. It built a narrow recogniser and
**validated it against the gate's own printed total — 7,114 annotation quantities, reproduced to the digit**
— which is the right control for a population and is why nobody doubted the 248. It then applied the gate's
**body** test:

> a quantity is owed a row if it is **not printed in its own body**

and counted 248. The gate's actual test is:

> a quantity is owed a row if it is **not printed in its own body** *and* **not recorded in the register**

**The true bill was 31 distinct `slug` + `token` pairs, 36 rows as the gate counts file by file.** The
missing limb accounts for all of it: **217 of the 248 were already paid**, because
`agents/stats/annotation-figures.json` is keyed on `slug` and **a slug is shared by both editions**. An
Arabic annotation-only figure is, in most cases, already covered by a provenance row somebody wrote from the
English twin.

## Why the direction matters more than the size

**It overstated.** A bill that reads too big does not red a build and does not publish anything false; it
buys **delay**. Item 199 was deferred to a quiet day on the strength of a number that made it a day's work,
and the work took one evening. *An over-estimate of a repair is indistinguishable from a decision not to
repair, and it never announces itself: the row simply sits there looking expensive.*

The symmetric error is worse and is worth naming so the rule is read in both directions: a bill priced
**without** the register limb when the register is **empty** would read correctly, and a bill priced without
a limb that *narrows* would read too small — which is a run promising a cheap repair and then reding the
build it was supposed to clear.

## Why the technique was already in the repository

This operation has priced a **held piece's** flip cost by exactly the right method since 2026-12-02 — the
Iraq and Kurdistan rows were measured by *importing `qa_annotation_figures` and replacing only its
population*, and the practice is written into `CLAUDE.md` in those words. **Item 199 was priced by hand
beside it.** The difference is not knowledge; it is that a flip bill is paid by the run that measures it,
and a queue row's bill is paid by a run that has not arrived yet. *A measurement nobody will have to act on
this hour is measured more loosely, and the looseness lands on whoever does act.*

## The sibling, same day, same shape one layer out

Two served pieces parked **39,605 characters** of their own prose inside a `<title>` element, and **fourteen
instruments were satisfied** — forty gates green, a byte-compare green, a sitemap listing the page, an
identity check reading its quotations. Every one of them asks what the document *contains*; none asks whether
an element is where the author put it.

> **A document that parses is not a document that parsed the way it was written** — and *a parser's
> acceptance is not a statement about authorship*, exactly as *a recogniser's population is not a gate's
> verdict*.

Both are the same error at different altitudes: a property that is **necessary** for the thing you care
about is read as **sufficient** for it. #163 said an instrument's silence about a property it does not
extract is not evidence; this says an instrument's *agreement* about the limb it does extract is not
evidence either.

## How to apply it

1. **Pricing a gate's bill?** Run the gate. `importlib` the module, replace the population, read back
   whatever list the gate itself fails on. Never re-implement the predicate.
2. **Validating a recogniser against a gate's printed total proves the POPULATION and nothing else.** State
   which limbs you reproduced and which you did not, in the row.
3. **Before trusting a per-piece register, ask what its key's unit is.** A register keyed on `slug` answers
   questions about pieces; a bill is a question about **documents**. The two differ by exactly the number of
   editions.
4. **An estimate that defers work is a decision.** Write the pricing method beside the number, so the run
   that pays can tell a ceiling from a bill without re-deriving it.
