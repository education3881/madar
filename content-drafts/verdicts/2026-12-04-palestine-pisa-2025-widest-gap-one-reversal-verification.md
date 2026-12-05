# Verification — `2026-12-04-palestine-pisa-2025-widest-gap-one-reversal` · cell 6 of 8

**Verifier · 2026-12-05 (morning content run) · RESULT: PASS, with FIVE corrections applied in-run and
TWO additions.**

**Drafter is not verifier and this is a different run (2026-09-06).** The piece was commissioned, drafted,
judged and composed in Arabic by the two runs of 2026-12-04. Everything below was re-fetched from this
runner and re-derived by code written at this desk, with nothing inherited from any earlier artefact
except the URLs to open.

**The spine survived every independent test, and it survived them by a route the draft did not use.** The
draft read the Palestinian Authority's table cells out of the chapter's HTML; this desk read them out of
the OECD's own underlying-data workbook, which is a second channel to the same numbers, and all nine rows
agree. What did not survive is an enumeration of fifty-one things that adds to forty-seven, a superlative
the chapter arguably does state, and a parallel sentence that claimed a verification this desk had not
performed.

---

## A. What reproduced, and by what instrument

### A1. The chapter — the same bytes at an eighth reading

Fetched independently through the Internet Archive raw-replay route: **279,017 bytes on the wire,
2,426,000 after decoding, sha256 `e5a429b0…68a71`** — identical to the figure this desk has now recorded
on 2026-11-27, 11-30, 12-01, 12-02, 12-03, 12-04 and twice on 12-05. Same document.

**All thirteen quoted spans reproduce verbatim.** Eleven occur exactly once. Two do not, and both counts
are new information:

| Span | Occurrences |
|---|---|
| *"Statistically significant differences are shown in a darker tone (see Annex A3)"* | **9** |
| *"See https://stat.link/xgs41b for the underlying data"* | **24** |

String counts re-taken: `Palestinian Authority` **26**; `West Bank`, `Gaza`, `territory`, `administered`
and `Palestine` all **zero**. **The 18/8 split was re-derived by a method the draft did not use** — strip
the fourteen `<table>` elements and count what is left — and it gives **18 inside tables, 8 outside**,
exactly the draft's claim.

The chapter's identifiers were enumerated rather than assumed: tables **I.2.1 to I.2.14**, figures
**I.2.1 to I.2.23**.

### A2. The workbook — byte-identical, and parsed from scratch

`https://stat.link/xgs41b` → **301** → `.../xgs41b.xlsx` → **200, 1,076,378 bytes, sha256 `745b87d5…96a`**,
identical to the draft's declaration. Parsed here with the standard library by code written at this desk,
no third-party dependency.

**The sheet `Figure I.2.18` holds exactly 90 data rows, 89 systems and one `OECD average`.** The draft's
claim that *every data row populates exactly one column of each pair* was turned into an **assertion over
all 90 rows** and it held — the parse aborts if any row has two values or none in a pair, and it did not
abort.

The Palestinian Authority's row is the **last**, at **−36.61428, −32.873, −34.60568**, all three in
`Significant`. Kurdistan Region (Iraq): **−25.86932, −25.02333, −23.41267**. `OECD average`: **−1.20088**.

Rankings re-derived over the 89 with the average set aside: **first at the mean, first at the 90th,
second at the 10th behind Slovenia's −37.248.** Arithmetic recomputed: 36.61428 − 25.86932 = **10.74496**
and that over 25.86932 is **41.54%**; 34.60568 − 23.41267 = **11.19301**. The chapter's eight, read in its
own printed sequence, give **−20.0, −20.1, −21.0, −22.2, −23.5, −25.6, −25.9, −36.6** and are ascending.

### A3. Nine of eleven, confirmed from the OTHER channel

The draft established the Palestinian Authority's presence in nine of the eleven per-system tables by
reading the chapter. This desk read the workbook's thirteen Table sheets instead and got the same answer:
a row in **I.2.1, I.2.3, I.2.4, I.2.6, I.2.8, I.2.10, I.2.11, I.2.12 and I.2.13**, and none in **I.2.2,
I.2.5, I.2.7 or I.2.9**. Every cell matches:

| Table | Workbook | Draft |
|---|---|---|
| I.2.1 | 358.740 | 359 |
| I.2.3 | 358.740 · 355.360 · 360.319 · 359.407 | 359 · 355 · 360 · 359 |
| I.2.4 | 393.452 | 393 |
| I.2.6 | −16.942 · −5.818 · −17.765 | −17 · −6 · −18 |
| I.2.8 | 7.657 · −0.002 | +7.7 · 0.0 |
| I.2.10 | −6.388 · −11.829 · −5.441 | −6 · −12 · −5 |
| I.2.11 | 2.895 · 7.597 · 0.000 · 0.006 | +2.9 · +7.6 · 0.0 · 0.0 |
| I.2.12 | −15.258 · −17.013 · −1.754 | −15 · −17 · −2 |
| I.2.13 | 7.735 · 6.560 · 0.006 · −0.016 | +7.7 · +6.6 · 0.0 · 0.0 |

**Every column heading was read before the figure under it was trusted**, because the one way this piece
could be catastrophically wrong is a swapped pair. I.2.12's are `Girls`, `Boys`, `Gender gap (Boys -
Girls)` — so the draft's *girls −15, boys −17, the gap moved −2* is right in both figure and direction.
I.2.10's are `Disadvantaged students`, `Advantaged students`, `Socio-economic gap`. I.2.11's and I.2.13's
split `low performers` and `top performers` across `Disadvantaged`/`Advantaged` and `Girls`/`Boys`.

**AND THE FIRST SWEEP HERE REPORTED I.2.1 AND I.2.4 AS HAVING NO PALESTINIAN AUTHORITY ROW AT ALL.** It
was scoped to column A, and those two sheets carry the system name in **column C**. *Ruling #163 in this
desk's own instrument rather than in somebody's register: a sweep's silence is a property of where it
looked.* Caught because the answer contradicted a claim three artefacts already carried, which is the GCC
verdict's rule applied in the direction it was written for.

### A4. The ministry — thirty spans, all verbatim, at a second desk

All three `moe.edu.ps` pages answer this runner **200** directly. Extracted-text lengths identical to the
draft's declarations: **1,316**, **517**, **1,916** characters. **All thirty quoted spans reproduce
verbatim**, including the four girls' names, their four directorates, both printed dates, the address, the
telephone and the e-mail.

Two counts re-derived rather than re-quoted: the ministers page carries **eleven names and ten terms**, so
*صبري صيدم* having no term is arithmetic and not an impression; and the announcement uses **الطالبة** four
times and the masculine **الطالب** **zero** times, while calling the delegation **الطلبة الخمسة** — which
is why *the fifth student's sex is not stated* is exactly right and *the fifth is a boy* would not be.

The ministry's own text says **اليوم الأربعاء**, *today, Wednesday*, against its printed date of
02/12/2026. 2 December 2026 **is** a Wednesday, so the register agrees with itself and with the piece's
own section heading.

---

## B. Corrections — five, all applied in both editions in this run

### B1. An enumeration of fifty-one things that adds to forty-seven

The body read: *"a 1,076,378-byte workbook of fifty-one sheets — every numbered table of the chapter,
every numbered figure, and ten further tables the chapter itself does not contain."*

Counted: 14 + 23 + 10 = **47**, not 51. And the first term is **wrong by one** in the other direction:
the workbook holds `Table I.2.1` through `Table I.2.13` and **no sheet for Table I.2.14**.

**Table I.2.14 was then opened to find out why, and the answer is the good kind:** it is headed *"PISA
2025 figures and tables in Chapter 2"* and is the chapter's own **index of its own figures and tables**.
It carries no data, so there is nothing for the workbook to hold.

The partition closes exactly:

| | |
|---|---|
| numbered Tables I.2.1 – I.2.13 | 13 |
| numbered Figures I.2.1 – I.2.23 | 23 |
| `o` Tables I.2.o1 – I.2.o10 | 10 |
| `o` Figures I.2.o1 – I.2.o3 | **3** |
| `TOC` and `About this file` | 2 |
| **total** | **51** |

Both bodies now state the partition and name I.2.14 and its reason. *#57 exactly: the draft counted
against the shape it expected the workbook to have. The three `o` figures were invisible to a sentence
whose categories were tables, figures and extra tables.*

### B2. "names no widest" — too strong, and the chapter's own sentence is the counter-example

The body read: *"The chapter prints no rank and names no widest."* The chapter's list is headed **"The
widest gaps in science performance in favour of girls"** and declares itself **"(in ascending order)"**,
ending at the Palestinian Authority — so a reader who follows the order the chapter states has the widest
named, by position. The piece's very next sentence supplies that order, which is what makes the claim
self-defeating rather than merely strong.

Repaired to: *"The chapter prints no rank, states no count of eighty-nine, and nowhere says in words which
system is widest … so the widest is named by position and not by statement."* Every clause of that is
checkable and the paragraph's point is unchanged.

### B3. A parallel that claimed a verification this desk had not performed

The body read: *"In the workbook those eight … read −20.0 … −36.6. The order holds for all eight. Reading
behaves the same way: the chapter's list of gaps of 45 score points or more is …, again ascending, again
ending in the same place."*

The science sentence is this desk's own derivation against figures. The reading sentence cannot be:
**the workbook carries no gender-gap sheet for reading.** Its Figures I.2.19 and I.2.20 are *Low
performers in science, by gender* and *Top performers in science, by gender*. So the reading order is the
chapter's declaration, unchecked.

Placed immediately after a verified sentence and introduced by *behaves the same way*, it read as the same
verification. Repaired to say in the body which of the two it is. *A parallel construction transfers
authority across a sentence boundary without claiming it.*

### B4. "every one of them is zero"

Five cells, and the tables report **0.0** for all five. The workbook's unrounded values are **−0.002,
+0.006, −0.016, 0.000 and +0.006** — four of the five are not zero. Repaired to *"reported as 0.0"*, with
the unrounded band given. *A figure is cited as read, and *reported as 0.0* is what was read.*

### B5. The hero `alt` is still `PENDING - cell 7`

Not a defect of this cell and not repaired here. Named so cell 7 cannot miss it — **and the 12-05 Lebanon
publish gate found a false claim in exactly that field**, so cell 7 should derive this `alt` from the
drawing's own coordinates rather than describe it from intent.

---

## C. Additions — two, both applied in both editions

### C1. The colour and the column are one distinction, and the chapter proves it

This is the piece's own mechanism, and until now it was asserted. The chapter states **three counts in
prose**. Counted off the workbook's `Significant` columns they reproduce **exactly**; counted off the
arithmetic signs alone, they do not reproduce at all:

| The chapter's prose | From the `Significant` columns | From the signs alone |
|---|---|---|
| *"37 countries and economies"* not statistically significant at the mean | **37** | 37 |
| *"In seven countries/economies, the highest-performing girls outperformed the highest-performing boys"* | **7** | 21 |
| girls ahead at the weakest tenth *"in 54 out of the 89 countries/economies"* | **54** | 75 |

**Three for three on the columns, one for three on the signs.** So the OECD's *outperformed* means a
statistically significant difference, the shade of ink and the column heading carry one fact in two
notations, and the piece's central move — read the spreadsheet because the picture encodes significance as
a tone — is now demonstrated rather than asserted.

*This is ruling #163's family answered in the affirmative for the first time. Brunei's cell 6 found that a
colour IS text and could be read; this one finds that the colour and the word agree, by arithmetic, on
three counts the chapter published itself.*

Four threshold sets were checked as further controls and all four reproduce with no exception in either
direction: mean above +20 is **Kenya and Rwanda only**; mean at or below −20 is **the chapter's eight and
no others**; 90th below −23 is **Kurdistan Region (Iraq) and the Palestinian Authority only**; 10th below
−30 is **Slovenia, the Palestinian Authority, Finland and Croatia only** — the chapter's own four, in the
chapter's own sentence.

### C2. The door is printed twenty-four times

*See https://stat.link/xgs41b for the underlying data* occurs **24 times** in the chapter, under figures
and tables alike. The body said the chapter prints it under this figure, which is true; it is also under
twenty-three other things, and the strengthened sentence says so. **One door, and the whole chapter's
numbers behind it** — which makes the piece's method general rather than a lucky find at one caption.

---

## D. A fabricated defect this desk nearly reported, and the probe that stopped it

A first probe searched the **raw markup** for `Figure I.2.18` and found **one** occurrence — a row inside
Table I.2.14's contents list. On that evidence the figure is not in the served chapter at all, and four of
the body's sentences would have been false together.

It is in the chapter. Its `<figure>` wrapper carries the full caption, the subtitle, the significance note,
the source line and the stat.link line, and its content is an `<img>` whose source is `image25.png` — so
**"in the served chapter it is an image file" is true and was checked in the markup, not inferred.** The
raw search missed the caption because the label sits inside an `<h3>` broken across whitespace and tags
that the extracted text joins and the raw does not.

*A bite aimed at the raw bytes of a templated page will fail to find prose the reader can see. The defect
would have read exactly like a found one, on a piece whose whole second section rests on that figure.*
This is the third time in a week an instrument's scope, not a register's content, produced the wrong
answer here — column A in A3, raw markup in D, and the chapter's own eleven-table population in the GCC
row.

---

## E. Verdict

**PASS.** Five corrections applied in both editions in this run, two additions applied in both, one item
handed to cell 7. The piece's finding stands exactly as drafted and is now better evidenced than it was:

> Of the eighty-nine education systems in the OECD's own gender figure for PISA 2025, the Palestinian
> Authority's science gap in favour of girls is the widest — **36.6 points at the mean, 34.6 at the top
> decile, 32.9 at the bottom**, all three statistically significant — and in the same chapter's other
> tables both sexes fell, the top of the distribution did not move at all, and the gap widened by two
> points because the boys fell further.

**Cell 6 closed. The row stands at 6 of 8 and owes its still, its og card and its flag.**

### E1. The rail bill, measured at this cell rather than left for cell 8

Unpayable before cell 8 — a served piece railing at a held slug reds `qa_body_links` — but **measurable
now**, and it was measured here from disk over all six targets, identical in EN and AR:

| Target | Rails | Room |
|---|---|---|
| `2026-12-01-iraq-pisa-2025-one-table-of-fourteen` | 6 | at the cap |
| `2026-12-01-kurdistan-region-three-registers-one-ministry` | 6 | at the cap |
| `2026-11-26-jordan-pisa-2025-counts-from-2022` | 6 | at the cap |
| `2026-11-28-mongolia-pisa-2025-second-cycle` | 6 | at the cap |
| `2026-11-26-pisa-2025-three-lists-of-risers` | 6 | at the cap |
| `2026-07-07-gaza-education-continuity` | **2** | **4** |

**So this row's cell 8 may write EXACTLY ONE reciprocal rail, and the gate's minimum is also one. The
margin is zero.** `2026-07-07-gaza-education-continuity` is the only target with room, and if anything
spends it first this piece cannot be flipped without reding the build.

**And the count moved under this row's feet TODAY.** Kurdistan stood at 5 this morning and is at 6 because
the Lebanon flip of 2026-12-05 wrote a rail into it — a slot this row could have used. *A rail cap is not a
property of a piece; it is a property of the board on the day, and it is spent by whatever ships first.*
That is the second row on this board in the zero-margin position, after Malaysia and its single Georgia
slot — and the two do not collide, because
`2026-11-30-georgia-pisa-2025-rank-not-in-the-chapter` is **not** among this piece's six.
