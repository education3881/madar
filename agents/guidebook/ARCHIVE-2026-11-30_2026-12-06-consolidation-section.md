# ARCHIVED consolidation section — 2026-12-06 weekly review (covers 2026-11-30 to 2026-12-06)

**Rolled out of `agents/guidebook/INDEX.md` at the 2026-12-20 weekly review under the two-cycle rule**, which
made it the third-newest cycle. Its content is reproduced verbatim below.

## Consolidation — 2026-12-06 (weekly review; covers 2026-11-30 → 2026-12-06)

**The register was true on arrival for the FOURTEENTH and FIFTEENTH consecutive weeks — and for the first
time in six weeks it arrived carrying a DEBT, in a column the gate has never read.** `qa_register_shape`
derived **#1–#168** from §3's own rows and confirmed all four homes of the range — §3's heading, the
series-integrity line, §1's count line in word and numeral, and `CLAUDE.md`'s non-negotiables — before a
line of this file was read. Five rulings this week, **#164–#168**, and the range moved at every point of
filing: five for five, no debt on the range.

**The debt was in the pointer.** Two of the five arrived with **no long-form file at all**: #165
(*a measured cost is not a paid cost*) carried an **em-dash** in its pointer cell, and #166 (*a sweep's
zero is a claim about its own needle*) carried a **sibling list** — `#163 (the converse), #151, #162` —
sitting in the cell where a file reference belongs. Both files were written at this consolidation, which is
the 2026-09-20 split working as designed: the filing run owes the range and the row on the fast clock, the
weekly owes the canonical one-liner, the family placement and the long form. What is new is that nothing
told this review the two were owed. It found them by sweeping the column.

### The measurement: SEVEN forms in one pointer column, and nothing that resolves to nothing

Counted over all 168 rows of §3 rather than sampled:

| Form of the pointer cell | Rows |
|---|---|
| A bare date in backticks | 58 |
| A backticked filename with no `.md` and no link | 57 |
| A markdown link to a `.md` file | 31 |
| A bare date, unbackticked | 6 |
| `**Filed <date>**` prose | 5 |
| A pointer to a section of this index (`§3b·N`) | 4 |
| Seven one-offs — five backticked `.md` names that are not links, one path-prefixed name, and #124's `**BINDING**` | 7 |

**And the mandate is met: ZERO of the 168 resolve to nothing**, after this review's two repairs. Every
ruling reaches either a file on disk or a named section of this index. #124 is the odd one and is not a
hole: its file reference sits in cell **2** and its cell 3 holds `**BINDING**`, so its four columns do not
mean what its neighbours' four columns mean. *The row is well-formed and its cells are not the same cells.*

### Why the gate was silent, and why no gate is being built for it

`qa_register_shape` asserts two things about this table: that **every data row matches the header that
governs it** — a count of cells — and that the **range** agrees across its four homes. It has never
asserted that the pointer resolves, and it could not have: teaching it to would mean teaching it all seven
forms first. An em-dash is a perfectly well-formed cell.

That is **#156** pointed at this register from one step further in — *a coverage count is not a coverage
list* — and **#163** again: an instrument's silence about a property it does not extract is not evidence
the property is absent. The gate read the rows and printed CLEAN while two rulings had nowhere to be read.

**No assertion was built for it, deliberately.** The founder directive of 2026-11-26 is explicit: *no new
assertion is built unless a defect on a served page needs one*, and the guidebook is not a served page.
The instrument is **queued** instead — one limb asserting that every §3 row carries a pointer resolving to
a file on disk or a section of this index, which would have to normalise seven forms before it could
assert one. Normalising 58 bare dates by hand at a review is the 2026-06-07 drift defect in a new costume:
correct the day it is done and silently wrong at the next filing.

### The week's thread: THREE OF THE FIVE RULINGS ARE ONE PROPOSITION — a plausible value from a convenience is read as the subject

Not named as a family, because the three sit in two different families already. Named as a thread, because
three lanes filed it in five days without any of them citing the others:

- **#165 (2026-12-02, content lane)** — a measurement named beside a payment is read as the payment. Four
  flip costs measured in one clause, one of them paid, and the clause's verb governed the list: the 12-02
  Brunei flip red **three gates** on a bill two artefacts called settled, while Brunei's register held
  **zero rows**.
- **#166 (2026-12-03, content lane)** — a count produced by a tool's default unit is read as the
  population. `grep -c` counts lines; a substring matches prose about a word; a non-greedy regex stops at a
  nested tag; a 34-character preview is read as a cell.
- **#168 (2026-12-06, research lane)** — a date supplied by a URL is a property of the page and not of the
  document the page carries.

**What makes it one proposition rather than three instances is the failure mode, and it is the opposite of
the one this operation is good at catching.** Every one of the three returns a value that is **plausible**.
A broken link 404s, a missing figure is absent, a red gate is red — this operation has instruments for all
of those. A measurement that reads as a payment, a count of lines that reads as a count of matches, and a
URL's date that reads as a document's date all come back looking exactly like the answer. #166's own
instance (6) was caught *by implausibility rather than by method*: `1` was absurd. Had the sitemap been
pretty-printed, nothing would have noticed.

**The cheap discipline the three converge on is one line, and it is #168's:** name what a value is a value
**of**, and check that it is the thing the sentence is about.

### This review produced the ninth and tenth instances of #166 while consolidating it

Recorded rather than quietly fixed, because it is the strongest evidence the class is a property of the
tools and not a lapse of attention:

1. **Verifying the live site**, this review ran `curl .../sitemap-0.xml | grep -c '<loc>'` and got **1** —
   instance (6) of #166 exactly, same file, same command, same wrong operand, within the hour of reading
   the ruling about it. Re-run as `grep -o | wc -l` it returns **196**.
2. **Sweeping this very register**, it twice scoped a row query by *cell count and numeric id* and caught
   the **wrong tables** — the eight trace axes at lines 36–43 and §3b at 293–300 share both properties
   with §3 — producing first "8 rows carry no date" and then "4 rulings resolve to no file", both of which
   were claims about the needle. The register was complete in both readings.

*A ruling does not inoculate the run that reads it, and the file for #166 now says so with this review's
own two instances in it.*

### CANDIDATE RULING, DELIBERATELY NOT FILED: an instruction that names WHEN to edit is a claim about the states in between

The weekly skill's founder-directive job 2 told this review to open the next edition in
`web/src/lib/editions.ts`. `content-drafts/_EDITIONS_06_10_PLAN.md` and the standing ledger both put that
row in the **flip commit of the edition's first piece**. Two binding instructions, one edit, two different
moments — and the difference is not style: **the state between the two moments is an edition that is open
and empty, and that state reds one of the forty gates** (`qa_selector_coverage` LIMB 2, five CONDITIONAL
selectors beginning to match) **and serves three false sentences on the English front door.** Proved on two
builds, the injection asserted to have changed the file first.

The general form is worth keeping: *an instruction that names the moment of an edit is implicitly a claim
that every state the artefact passes through on the way is a legal state — and where a gate has already
ruled on one of those states, the gate is the answer and the instruction is the stale one.* That is the
sentence `CLAUDE.md` already applies to the gate ratio and the RUNBOOK's third amendment applies to the
range's homes, earned here a third time against an instruction about **timing** rather than about a number.

**It is NOT filed as #169, and the reason is the directive rather than doubt.** The founder directive of
2026-11-26 says a new numbered ruling is filed only when **a piece's verdict** earns one, and this came out
of a review's own procedure. Filing it would move five count homes and spend the review's turns on register
maintenance the directive explicitly subordinated to content. It is recorded here, and the behaviour it
binds is written in the two places that actually bind behaviour — the skill's job 2 and the ledger's
Edition 06 closing record. **The trigger that would file it:** a second instance in a different lane, or
the first weekly review after Edition 10 closes on 2027-01-03, whichever comes first.


### What this section does NOT claim

The two long-form files written here were composed from the register rows, the QA logs of 2026-12-02,
2026-12-03 and 2026-12-06, and the standing ledger — all artefacts of this repository. **No register was
re-opened for them and no figure in them is new.** Where a file states a figure it is the figure its own
filing run recorded; nothing was re-derived, and nothing was rounded.

The 2026-11-22 section rolled to `ARCHIVE-2026-11-16_2026-11-22-consolidation-section.md` in the same
commit, making the live cycles 2026-12-06 and 2026-11-29.
