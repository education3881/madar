# Arabic Editor's gate — `2026-12-16-adek-five-test-pages` (Edition 10, row 2, cell 5)

**Desk:** Arabic Editor. **Run:** the 2026-12-17 DAILY run, Dubai afternoon.
**Cells 2, 3 and 4 were three other desks** (morning content run 12-16, afternoon content run 12-16, first
content run of 2026-12-17 UTC), so this is a fourth desk on a fifth cell and the 2026-09-06 condition on
cell 6 is still open to any run that is none of those four.

**VERDICT: PASS, RETURNED WITH NOTES. THREE ITEMS, ALL REPAIRED IN-RUN, ALL THREE IN BOTH EDITIONS.**

Draft: `content-drafts/drafts/2026-12-16-adek-five-test-pages-ar.md`.
Hand-off read in full. Six registers re-fetched direct from this runner at this cell, all `http 200`:
the five `/ar-AE/.../NurseriesTest/` twins and `/ar-AE/Education-System/Nurseries`.

---

## What reproduced

**Every byte count in the Arabic annotation reproduces exactly.** 129,138 · 129,228 · 129,222 · 130,588 ·
130,641 on the five twins and 136,505 on the real page — read today, byte for byte the cell-3 and cell-4
figures. The fetch is not in question anywhere below.

**All six `<title>` elements read back exactly as the body carries them** — «معلومات عنا», «دور الحضانة
الخاصة», «دور الحضانة العامة», «سياسات التعليم المبكر», «افتتاح حضانة», and the real page's «الحضانات».
The five English twins all titling themselves `Nurseries` is the asymmetry the piece is built on and it
stands.

**«حضانات الغد» is on the real Arabic page SEVEN times and on NONE of the five twins** — zero on all five.
The cell-4 repair of that line, which had attributed the register's Arabic name to an English page, was
correct and is now measured in both directions rather than once.

**The `60 %` figure on «افتتاح حضانة» is on the real page too.** Confirmed.

---

## Item 1 — OWED ITEM 2 ANSWERED, AND THE ANSWER CLEARS THE COLUMN ON BETTER EVIDENCE THAN THE LEDGER FEARED

The ledger asked whether *نثرُ الحضانات* is a fair column head for a measurement whose evidence is a
ten-probe sweep, *because the column says «لا شيء» and the sweep measured «no probe answered», and those
are not the same sentence.* They are not the same sentence, and **the column does not rest on the sweep at
all.**

The entire served text of the three documents the column marks «لا شيء» was read at this cell — all of it,
not a sample. Every run of it is the department's own furniture: the feedback widget, the accessibility
bar, the main menu, the search, the heading, the breadcrumb, the five-item left-hand navigation, the
emergency numbers, the Useful Links footer and the copyright line. **There is no sentence about nurseries
on any of the three.** The ten probes corroborate a reading of the whole document; they are not the
document's only witness. *A column whose evidence is a population read in full is not a column whose
evidence is a probe list, and the row this cell was asked to check turns out to be the stronger of the two.*

**But one thing was owed to a reader and is now written.** «دور الحضانة» stands on those three documents
**three times, six times and six times** — in the breadcrumb, in the five-item left nav, and in the heading
— so a reader who meets «لا شيء» under a head reading «نثرُ الحضانات» could take it for a claim that the
word is absent. One sentence added to both bodies says the column reads *none of prose and not of the word*
and names where the word stands. The column head and its values are unchanged, because they were right.

## Item 2 — THE DEFECT, AND IT IS A DISAGREEMENT INSIDE ONE PARAGRAPH ABOUT WHAT SERVED TEXT IS

Both bodies said `Private-Nurseries` and `Public-Nurseries` differ **in their served text at three places
and six character positions**, and named the places as the `h1`, the last breadcrumb item, and *the
navigation title beside it* — and then said, in the next sentence, that the two `<title>` elements differ
the same way **outside the served text.**

Measured here with **one stripper run twice, differing in exactly one name — whether `<title>` counts as
served text**:

| `<title>` counted as served text | differing places | character positions |
|---|---|---|
| yes | **3** | **6** |
| no | **2** | **4** |

So the third place is the `<title>`, and the paragraph counted it twice: once inside a served-text total and
once again as an aside about what is not served text. **The reproduction is the control** — the narrow
reading had to return the body's own 3 and 6 before its 2 and 4 could be believed, which it does, and the
one name between the two runs says where the difference lives (ruling #175's form, and #176's method:
re-run the instrument with one name replaced, never re-implement its predicate).

Read in the raw markup, the difference stands in **six places** in each document and **two** of them are
served: the `<h1 class="field-title">` and the anchor text of `<li class="breadcrumb-item last">`. The four
a reader never sees are the `<title>`, the `og:title`, the `twitter:title` and the `title` attribute on that
same breadcrumb anchor — all four confirmed by reading both documents.

**Repaired in both bodies and in both annotations: two places and four character positions in served text,
four further places no reader sees, six in the document and two on the page.** The *two letters and not
three* finding is untouched and is now arithmetically self-consistent with it: two places times two letters
is four.

*This is the third time this one row has been bitten by the same class — cell 2 asserted a span against raw
bytes where the reader's eye sees tag-stripped text, cell 4 corrected it in the other direction, and cell 4's
own replacement figure came from an instrument that calls the document's head part of its body. #163's family
is not a defect this row met once; it is the subject matter of the piece, met from inside.*

## Item 3 — AND THE ENGLISH ANNOTATION STILL CARRIED THE FIGURE CELL 4 RECORDED AS REPAIRED

Cell 4's record says the three-character claim was *repaired in BOTH editions.* The English **body** was.
The English **annotation** still read *differ from one another in exactly three characters, خاص for عام, in
the title, the heading and the breadcrumb* — the pre-cell-4 sentence, naming the `<title>` as one of three,
in a block that is served to a reader. *A repair applied to a body and not to the annotation under it is the
Uruguay lesson of 2026-11-30 at one more remove: the discipline holds in the body and lapses in the channel
nobody reads back.* Rewritten with today's measurement and its control.

## Item 4 — RAW MARKUP IN BOTH ANNOTATIONS, WHICH IS THE 2026-12-16 RULE MET BEFORE IT COST ANYTHING

The RUNBOOK's rule of 2026-12-16, earned by two served pieces that parked 39,605 characters of their own
prose inside a `<title>`: **markup quoted in an annotation is markup.** Swept both `sources[]` blocks at
this cell. The English carried **27** raw tags and the Arabic **11** — `&lt;title&gt;` fourteen times
between them, plus `&lt;url&gt;`, `&lt;loc&gt;`, `&lt;lastmod&gt;`, `&lt;h1&gt;` and a `&lt;/a&gt;`. All
thirty-eight escaped; both files still parse as YAML and both caps hold (EN title 60/100, dek 188/200; AR
title 66/100, dek 178/200).

**This piece is held, so nothing was served and nothing was exposed.** Had the sweep waited for cell 8 it
would have been a served defect in two documents the moment the flag moved — *and the rule that caught it
is four days old, which is the whole argument for writing a rule down on the day it is paid for.*

---

## The guillemet discipline, read as an editor and not as a matcher (owed item 1)

Cell 4 checked all 17 distinct guillemet spans for literalness and found 17 of 17. The question this cell
owns is the **frame**: whether any literal span is quoted in a frame the register does not support. Read
span by span against the six documents fetched today:

- The five twin titles and «الحضانات» are each attributed to the document that carries them. Correct.
- **«حضانات الغد»** is the one that was already repaired at cell 4 and it is the one worth re-checking,
  because the frame is the whole claim: the body says this is how the department writes the name **in
  Arabic, on its real Arabic page alone.** Seven occurrences there, zero on the five twins. The frame is
  supported and it is narrower than the sentence a careless hand would have written.
- «دور الحضانة» and «الحضانات» in the site-map section are each counted in the Arabic site map's served
  text — one and one — and are presented as counts, not as names of sections.
- «معلومات عنا» as the landing page of the Arabic redirect carries the right frame: the register titles it
  that, and the body's point is that the title is *honest* and the page is empty.

**No span is quoted in an unsupported frame. Owed item 1 clears.**

## Named humans

**The piece names no person**, in either edition. There is no transliteration to approve and the Arabic
Editor records that rather than leaving the cell's standing duty silent.

## Composition, not translation

Upheld. Three sections are shaped for a reader arriving from the Arabic side of this register, and the
Arabic carries one measurement the English does not — the two doors counted in the Arabic site map's served
text, «دور الحضانة» once and «الحضانات» once and `NurseriesTest` zero times. Checked: that is a measurement
and not a rendering of the English body's 6,887-byte figure.

---

## What cell 6 is owed, unchanged by this cell

1. **The ten-probe re-derivation.** Still this piece's own instrument. This cell deliberately did not spend
   it: cell 5 read the three documents in full, which is a *different* witness to the same claim and not an
   independent run of the same one. The probe list is still a population choice and still has one desk
   behind it.
2. **Whether `Nurseries-About`'s role sentence appears elsewhere in the register.** Still open, still said
   so in both bodies.
3. **Whether `/en/500` and `/en/502` answer 200 as `/en/404` does.** Still unfetched, still said so in both
   bodies.
4. **New, from this cell: the absolute served-character counts are NOT adjudicated and must not be
   "corrected" by a cell that cannot reproduce them.** This desk's stripper returns 1,636 · 1,657 · 1,657 ·
   1,930 · 2,050 · 4,542 with `<title>` counted and 1,516 · 1,530 · 1,530 · 1,800 · 1,929 · 4,425 without
   it; the bodies carry 1,650 · 1,671 · 1,671 · 1,946 · 2,066 · 4,564. **Neither of this desk's two readings
   is the bodies' reading**, so the disagreement is between instruments and says nothing about the register
   — exactly the 2026-12-04 timezone amendment's warning that a broken verification rule manufactures errors
   against artefacts that were right. Only the RELATIVE claim was repaired above, because a relative claim
   survives a change of instrument and these absolutes do not. If cell 6 wants the absolutes, it reproduces
   the cell-3 method first.

**THE FLAG MAY NOT MOVE BEFORE 2026-12-28.**
