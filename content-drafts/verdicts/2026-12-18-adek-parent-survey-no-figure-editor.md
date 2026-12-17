# Editor's verdict — `2026-12-17-adek-parent-survey-no-figure`

**Cell 3 of 8. 2026-12-18 (Asia/Dubai). Edition 10, row 6.**
**RETURNED AT TEST 1 TWICE, REPAIRED IN-RUN, AND PASSED.** Both returns are the same class and the
second is the worse one: a string search scoped to one surface form, reported as a property of the
register. The piece's title, its thesis sentence, its dek, one whole section and four of its five
source annotations carried the consequences.

Every repair below is derived from the four documents re-fetched at this desk on 2026-12-18, not from
the draft's account of them.

---

## Test 1 — sourcing reality. RETURNED, TWICE.

### Return 1: the Arabic page's "no numeral at all" is an artefact of the measurement.

The draft's most quotable sentence: *The Arabic edition answers `200` in 128,725 bytes, serves 901
characters in six runs, and **contains no numeral at all** — not a response count, not a year, and not
even a copyright year.* Its Arabic source annotation said the same, and added the asymmetry as an
explicit claim: *not a copyright year, **which the English edition does carry**.*

The draft's own hand-off asked the right question about it — *the weakest kind of claim, an absence
measured by one method* — and said the absence had been taken two ways, *a digit-class search over
the served text, and a read of all six prose runs*, both returning nothing. **Those two methods share
one population, so they are one method twice.**

Re-extracted here from the same bytes with no length floor:

| | English | Arabic |
|---|---|---|
| prose runs ≥ 40 chars | 11 | 6 |
| digit strings in that population | `10`, `2026` | **none** |
| form-validation message | 42 chars | **36 chars**, same `10` |
| footer copyright | 48 chars | **39 chars**, same `2026` |

**Both of the English edition's two digit strings have an exact counterpart on the Arabic page carrying
the same digits, and both Arabic counterparts fall below forty characters because Arabic says the same
thing shorter.** `© 2026 Abu Dhabi Government. All rights reserved` is 48 characters;
«© 2026 حكومة أبوظبي جميع الحقوق محفوظة.» is 39. *Phone Number should be at least 10 numbers* is 42;
«يجب أن لا يقل رقم الهاتف عن 10 أرقام» is 36. A forty-character floor admits both in English and
neither in Arabic. **The threshold is doing one hundred per cent of the work.**

Both editions also serve `999`, `998`, `997` and a comment counter in two runs, `0` and `/300` — so the
English annotation's *the only digit strings **anywhere in its served text*** was false of the English
edition too, in the same words and for the same reason.

The draft's third route was checked against the wrong thing as well: the `2026` it called *not served*
is served, inside `<div class="field-copyright">`. A second `2026` genuinely is not served, in a script
URL, and the two were conflated.

**The general form, and it is the reason this is worth a verdict rather than a correction:** *a length
threshold applied to a bilingual register systematically under-reports the Arabic edition, because
Arabic states the same content in fewer characters.* This publication reads both editions of every
register it cites. The hazard is not specific to this row.

### The character totals were wrong too, and the cause is provable to the digit.

The draft reported **1,336** served characters in English and **901** in Arabic. This desk measured
**1,326** and **896**, stable under two whitespace normalisations with zero non-breaking spaces. The
gap is 10 over 11 runs and 5 over 6 runs — **n−1 in both cases.** The drafter measured
`len("\n".join(runs))` and counted its own extractor's joining newlines as served characters. Both
annotations corrected.

*The run counts, 11 and 6, are identical between the two extractions, and they are the load-bearing
figures. The finding was never at risk; the arithmetic around it was.*

### Return 2: the naming comparison, and both halves of it were wrong.

The draft's second section — *And the two editions of that one item do not call the instrument the same
thing* — rested on two string tests, and both were keyed on a form the register does not use.

1. **English.** The draft: *The string «Parent Survey» occurs **zero times** in that English document,
   in any case.* True, and incomplete. The same document says *the aggregated **parents' survey**
   results* — with a curly apostrophe, which is why a test on `parent survey` and `Parent Survey`
   missed it. So the English item names the instrument **twice and differently**: a *school reopening
   survey* in the sentence carrying the figures, and a *parents' survey* later.
2. **Arabic.** The draft: the Arabic item names it «استبيان أولياء الأمور», *which is the programme
   page's own name for the annual instrument.* **False.** Counted here: the Arabic programme page says
   «استبيان أولياء أمور طلبة أبوظبي» four times and uses no other name; «استبيان أولياء الأمور» occurs
   **zero times** on it. The news item's string and the programme page's string are different strings.

| | programme page | news item |
|---|---|---|
| English | `Parent Survey` ×5 | ×0 — `school reopening survey` ×1, `parents’ survey` ×1 |
| Arabic | «استبيان أولياء أمور طلبة أبوظبي» ×4 | ×0 — «استبيان أولياء الأمور» ×2 |

**The honest finding is symmetric and is better than the one it replaces: in both languages the document
that carries the figures and the page for the instrument name it differently, and in neither language
does either use the other's name.** Four names across two documents and two languages, and no sentence
anywhere reconciling them. The section is rewritten on these counts.

---

## Test 2 — specificity, and a named non-decorative human. RETURNED, REPAIRED.

**The body named no human at all** — counted, zero. This is the failure the Edition 10 row 5 draft made
on 2026-12-17 and the Brazil row made on 2026-12-09, recurring for the third time in ten days in this
pipeline.

Repaired from the register the piece already cites, and the human is load-bearing rather than
decorative. The 2020 news item — the one address of 343 that publishes figures from a survey of Abu
Dhabi's parents — quotes **HE Amer Al Hammadi**, *ADEK Undersecretary* in English and
«وكيل دائرة التعليم والمعرفة في أبوظبي» in Arabic, in three places, and one of them is about the survey
itself: “We would like to thank parents for responding to the survey. They are invaluable partners in
the success of our students and the education journey as a whole.” The Arabic edition carries the same
thanks: «نودّ شكر أولياء الأمور الذين شاركوا في الاستبيان».

**And the absence is itself a finding, verified with a control.** Neither programme page names anybody:
the English page returns zero for `H.E`, `His Excellency`, `Chairman`, `Undersecretary`, `Director` and
`said`, against a control of five occurrences of `Survey` in the same extraction. The Arabic page's one
apparent match was **a fabricated defect caught before it reached the body** — `رئيس` is a substring of
«الرئيسية», the breadcrumb word for *home*, and the page names no human either, against a control of six
occurrences of «استبيان». *The fourth time this run that a naive substring match produced an absence or
a presence that the document does not hold.*

So: the page that describes the annual survey names no one who runs it, and the only official who speaks
about a survey of Abu Dhabi's parents anywhere in the 343 declared addresses does so in an item dated
2020.

---

## Test 3 — why now. PASS.

The why-now is in the register and not in this desk: the index dates the English programme page
**2026-01-14** and the Arabic **2025-12-04**, both read on the day, and the department serves a
machine-readable index of all 343 of its own addresses to anyone. The piece is a reading a reader can
repeat, and it says so in its own words.

## Test 4 — dignity. PASS.

Nobody is characterised. The one named person is quoted in his own words on his own register. No
inference is drawn about why the department publishes what it publishes — the body says so explicitly:
*not a policy about publishing, not neglect, not a content-management system. The register does not
explain itself and the department was not asked.*

## Test 5 — the long arc. PASS.

A department describing an annual instrument in full and attaching no quantity to it is the edition's
own subject read at a third address, and it sits beside rows 4 and 5 without touching what they own.

---

## The brief's six rulings, each read as a reader would read the body

1. **Population named in prose.** HELD. The 343 addresses, the one request each and the served-text
   reading are stated in the body twice, and the closing paragraph says that results published outside
   the index would not be in the measurement.
2. **The eighteen percentages are not the subject.** HELD. Two are quoted as the content of the one
   address that has any; nothing is read from them, and the body says so.
3. **No claim of identity and no claim of difference.** **BREACHED IN THE TITLE, HELD IN THE BODY.**
   The body states both directions explicitly. The title read *the one page that carries **its**
   numbers* — a possessive referring to the annual survey, which asserts the identity this ruling
   forbids, in the one place a reader meets first and in the one field that cannot be hedged. The brief
   names breach of ruling 3 as *the only ruling whose breach would make the piece false rather than
   merely wide*, and this was a breach. Title now reads *An annual survey, described in full, and the
   one page that carries figures from parents* — 87 of 100. **The rewritten naming section states the
   fence in both directions in the register's own counts rather than in a summary of them.**
4. **The boundary with row 4 and candidate G.** HELD, in one clause — the address, the `<title>` and
   the first heading, built on nowhere and generalised nowhere.
5. **The boundary with row 5.** HELD. Two dates and the news item's one; no distribution, no count of
   disagreeing paths, no median.
6. **A `<lastmod>` is a statement about a file.** HELD, in the body's own words, and the forty-one days
   are read as two declared dates and nothing else.

---

## The three things cell 3 was handed, answered

1. **The dek, over the cap by 15 at 215.** Cut and **scoped in the same edit**, because the sentence
   that had to shrink was also the sentence that was wrong: *holds no figure at all* became *carries no
   figure about the survey*. **200 of 200.** The three candidate forms the drafter counted are
   superseded — all three carried the unscoped claim.
2. **The flagged concern.** Answered above: the absence does not hold, and the draft's two methods were
   one. **The drafter was right to flag it and right about why.** *A hand-off that names the weakest
   claim in a piece and says what would test it is worth more than a hand-off that defends it.*
3. **1,173 words — short or right?** Moot. The body is **1,571 words** after the two repairs, against
   row 5's 1,606. The length was never the question; what was missing was a person and a correct count.

---

## What survives untouched

The slug, the finding and the structure. **Neither edition of the programme page attaches a quantity to
the survey** — no response count, no sample size, no year of a cycle, no next date, no result — and
across 343 declared addresses the only figures attributed to what Abu Dhabi's parents answered sit in one
news item dated 2020-07-26. Every figure in the piece was re-derived here and, apart from the two
character totals above, **not one moved.**

## Repairs applied in-run: fourteen

Title; dek; thesis sentence; the measurement passage; the naming section; the closing summary's last two
clauses; the drafter's hand-off marked superseded with the resolution written into it; two character
totals; two footer quotations moved from `&#169;` to the served `©`; the two-run comment counter
described rather than quoted as a string no register wrote; and the named official and the programme
pages' silence added to the body and to four annotations.

**VERDICT: PASS.** Cell 4 (the Arabic composition) may open. **Cell 6 is owed to a run that is neither
this one nor the drafter's** (2026-09-06), and it is handed one thing in particular: *the four names of
one instrument, re-counted from the register rather than from this verdict.*
