# Ruling #178 — Repairing one alphabet-blind boundary makes its sibling LOUD

**Filed 2026-12-19 by the daily run. Family: assertion discipline (*how a check earns trust*), its
SEVENTY-SIXTH member. Sibling and direct cause: #175, *a boundary test inherits its text's alphabet*,
filed three days earlier.**

---

## The rule

**Two boundaries written in the same file against the same convention carry the same alphabet assumption,
and repairing one of them does not repair the other — it converts the other's SILENT DROP into a LOUD
FAILURE.** A quantity that two blindnesses excused now meets only one, and the one that remains cannot see
it either, so the gate asks for provenance for a figure its own stated reasoning licenses.

**The general form, which is the part that outlives this file:** when a repair narrows one of several
tests that share a premise, the population does not simply get more correct — **it moves, and it moves
into whichever of the remaining tests was holding the same wrong premise.** So a run that repairs an
alphabet assumption asks, in the same breath, *what else in this file is written in `\b`?*

---

## What happened

`qa_annotation_figures` licenses three classes of numeral as bibliographic coordinates rather than claims.
Licence **(a)** covers dates, and its own header says so in words: *bare years, and year spans `2024/25`,
`2024-26`*. Licence **(b)** covers identifiers — *a numeral touching a letter* — and is implemented as a
boundary test in `quantities()`.

On **2026-12-16**, ruling **#175** found that (b)'s boundary test was written with `str.isalpha()`, which
is true of every Arabic letter, so the prefixed conjunction «و» — which Arabic writes joined to the word
after it — read as an identifier boundary and dropped **744 annotation quantities across 61 served
documents**. The repair licensed an Arabic letter on either side as prose.

**It was correct, it was proved, and it left licence (a) alone — and licence (a) is written in `\b`.**

```python
re.compile(r"\b(?:19|20)\d{2}\b"),                                 # bare year
```

`\b` is a boundary between a word character and a non-word character, and in Python's default Unicode mode
**an Arabic letter is a word character**. So `\b(?:19|20)\d{2}` cannot match «و2005». Before #175 the year
was dropped twice over and nobody could tell; after #175 licence (a) was the only thing left standing
between a bare year in Arabic prose and a provenance bill, **and it is blind to exactly the half of this
corpus that is not in Latin script.**

### How it surfaced

Not by a sweep. By a **pre-flight of the next day's only shippable row.**
`2026-12-11-dominican-republic-three-sittings-two-years-no-aplica` was the sole row covering 2026-12-20,
the last day of Edition 08's window, with no second row able to reach that day. A flags-flipped scratch
build on 2026-12-19 red `qa_annotation_figures` with **five rows, all `[ar]`**: `2005`, `2006`, `2007`,
`2008`, `2016`.

The piece's two editions state the same sentence:

| edition | the sentence | gate |
|---|---|---|
| EN | *SIX list four, the same three plus Codigo 4 'Cuarta' — 2000, 2005, 2006, 2007, 2008 and 2016.* | **licensed, all six** |
| AR | «وستٌّ تُدرج أربعًا … - 2000 و2005 و2006 و2007 و2008 و2016.» | **2000 licensed, the other five BILLED** |

**The five that failed are precisely the five written after «و», and the one that passed is the one written
after a space.** The gate was not inconsistent; it was consistent with a boundary that only exists in Latin
script.

---

## The repair, and its measurement

The leading and trailing `\b` of licence (a)'s two year patterns were replaced with classes that exclude
Latin letters, digits and `_` and admit everything else — so an Arabic letter beside a year is prose and a
Latin letter beside a year still kills the token as an identifier, which is the instance (b) was written
for and is untouched.

```python
re.compile(r"(?<![0-9A-Za-z_])(?:19|20)\d{2}(?![0-9A-Za-z_])"),    # bare year
```

**Measured over the approved corpus by importing the gate twice — the committed file and `git show HEAD`'s
copy — and replacing nothing but the module:**

| | figure |
|---|---|
| population BEFORE | **8,920** |
| population AFTER | **8,853** |
| removed | **67** |
| **added** | **ZERO** |
| removed, by edition | 64 `[ar]`, 3 `[en]` |
| removed that are NOT a bare year | **2**, and see below |

**The three "English" removals are the sharpest thing in the measurement**, because the defect is in the
one place nobody would look for it: they are `2025م`, `1995م` and `2001م` — a Gregorian year with the
Arabic abbreviation «م» attached — sitting inside **English** annotations that quote an Arabic register
verbatim. *An alphabet assumption is not a property of a file's language; it is a property of every string
the file quotes.*

**The two non-year removals are the same defect one layer up and are the reason the measurement was worth
taking.** In `2026-12-05-hong-kong-enrolment-one-level-crosses` the Arabic annotation writes «و2010/11
و2011/12». The YEAR-SPAN licence is also `\b`-bounded, so it never matched in Arabic, and the span fell
through to `QUANTITY`, which does not cross a slash — so `2010` and `11` were reported as **two
independent quantities** where the English edition of the same span was licensed whole. The repair licenses
the span, and `11` and `12` come off with it. **Every Arabic school-year span in this corpus has been split
into two reported figures for as long as this gate has existed**, and one of the halves is a two-digit
number that means nothing on its own.

### Proved both ways

- **Control:** `npm run build` on the reverted tree, **exit 0 on all forty gates**, sitemap **244**,
  byte-matching the live origin.
- **Bite:** a non-year quantity with an Arabic joining prefix — «وبلغ عددُ المقاعد و47,318 مقعدًا» —
  injected into an approved Arabic annotation, in no body and in no register row. The gate **reds, exit 1,
  one row, naming `47,318`**, with the injection asserted to have changed the file first. *So the repair
  did not blind the gate to Arabic quantities; it blinded it to Arabic DATES, which is what licence (a)
  says it is for.*
- **Unit:** eight cases through `quantities()` directly, including `534IRQ1002`, `PP39`, `X2005`, `2005X`
  and a five-digit run, every one behaving as before the repair.
- **End to end:** with the repair in place, the full flip — both flags plus all six reciprocal rails —
  builds **exit 0, zero red gates of forty, sitemap 246**, which is exactly the **+2** the 12-15
  page-cost table predicted for this row.

---

## What it cost, and what it would have cost

**Nothing, because a pre-flight ran.** The alternative was available and was rejected on the spot: five
provenance rows could have been hand-written for the five years, the build would have gone green, and the
bill would have fallen due again on every Arabic annotation that ever writes a year after «و». #176's own
sentence applies in the mirror — *an over-estimate of a repair is indistinguishable from a decision not to
repair* — and so does its method: **the bill was priced by importing the gate, not by re-implementing its
predicate.**

**Had nobody pre-flighted it, the five rows would have red the flip of the only row covering the last day
of the edition's window**, on a run that had no second candidate and no time to find the cause. *A gate
defect is discovered at whatever moment the calendar chooses, and the calendar had chosen the worst one
available.*

---

## Where this sits

- **#175** — a boundary TEST inherits its text's alphabet. *(The sibling. This is its licence half.)*
- **#176** — price a gate's bill by running the gate. *(The method used to measure this one.)*
- **#163** — an instrument's silence about a property it does not extract is not evidence of absence.
  *(Before #175 this class was silence; after it, it is noise. Same premise, opposite symptom.)*
- **#57 / #70** — a bucket set is an enumeration too. *(A licence list is an enumeration of what a check
  agrees not to see, and it cannot hold a distinction its patterns cannot express.)*

**The standing instruction, one line:** *grep the file for `\b` before believing any boundary in a
bilingual corpus* — the 09-27 amendment's own general form (*grep for it; do not remember it*) pointed at a
regex instead of at a count.
