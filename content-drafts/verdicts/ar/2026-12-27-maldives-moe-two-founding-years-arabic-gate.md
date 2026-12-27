# Arabic Editor's gate — `2026-12-27-maldives-moe-two-founding-years`

**Cell 5. 2026-12-27 (Asia/Dubai), second content run. VERDICT: PASS — RETURNED WITH NOTES, TWO ITEMS,
BOTH APPLIED IN-RUN, AND BOTH AFFECT THE ENGLISH EDITION TOO.**

## What this gate is and is not, declared before anything else

**This cell was taken by the run that wrote cells 1, 2, 3 and 4, and that is now four of the five cells
before the Verifier on one desk.** It is permitted — the 2026-09-06 rule binds the **Verifier** to a run
that is none of the drafting ones and says nothing about the cells below it — and it is the shape this
publication has shipped before: the 2026-12-02 GCC row closed three of five pre-Verifier cells at one desk,
said so in writing in this very cell, and **cell 6 then spent its independence on that piece's central
claim.** That is the argument for declaring it here rather than letting it be inferred from the commit log.

**So cell 6 is the only independence this row will get, and it may not be taken by any run that has touched
this piece today.** Said in cell 3 and repeated here because this cell has now made it more true.

**What that costs is paid the only way it can be: this gate ran as COMMANDS AGAINST THE REGISTER, not as a
reading of the Arabic.** The four documents were fetched a **fourth** time — `/en/about-us` 187,136,
`/dv/about-us` 199,508, `/en` 206,358, `/dv` 219,806, all 200, all zero redirects, **every byte length
reproducing the three earlier fetches exactly** — and every span either edition attributes to the ministry
was matched against *those* bytes. Reading the prose again would have confirmed the prose.

## The five tests

### 1. Source fidelity — PASS, and it is the test this register makes hardest rather than easiest

**The register serves NO Arabic edition at all.** There is no Arabic text of the ministry's to quote, which
removes the usual Arabic-side safeguard — *never back-translate a quote that exists in Arabic on the
record* — and replaces it with a stricter one: **the Arabic edition may not put a quotation mark around any
Arabic word and attribute it to the ministry.**

Measured, not asserted: **16 guillemet spans in the Arabic served body, ZERO containing an Arabic letter.**
Every one is the register's own English or its own Thaana. Every Arabic rendering is declared *in the
sentence that carries it* as this desk's wording — «وهي بصياغةِ هذا المكتبِ — لا بكلماتِ السجلّ»,
«ومؤدّاها بصياغةِ هذا المكتب» — and never as a quotation.

*That is the five-defect class the 2026-12-02 GCC Arabic gate found in this desk's own fresh Arabic — a
quotation mark around text no register wrote — forbidden here by construction rather than caught by
proofreading.*

**Spans matched against the fourth fetch: 20 in the Arabic and 8 in the English, ABSENT: 0 and 0.** Both
block quotes are byte-identical to the English draft's, including `Male's` without its diacritic and
`(III)` with its ordinal. **All four Thaana spans reproduce the English draft byte for byte** and not one
is paired with a form of this desk's.

**And the raw-byte counts were re-run in both directions on the fresh fetches:** `1659` once in the Dhivehi
and **zero** in the English, `1668` once in the English and **zero** in the Dhivehi. Third independent
reproduction.

### 2. Register fit — PASS

Fusha, Gulf-neutral, no Levantine or Maghrebi colouring on a subject that is neither. Dates carry Arabic
month names with the Gregorian alongside (`22 كانون الأوّل/ديسمبر 1932`), which is this corpus's form.
Numerals are Western **because the register prints them so in both of its editions** — measured, not
preferred: all 149 numeral tokens on the Dhivehi front page are Western digits.

### 3. The "originally written" test — PASS

The Arabic is not the English wearing Arabic words, and the clearest evidence is structural rather than
stylistic: **the two bodies do not have the same sentences.** The Arabic carries a paragraph the English
does not — the one explaining why the seven names in the table keep the register's English spelling instead
of being returned to Arabic — because that question only arises for an Arabic reader looking at
`Vazeerul Ma'aarifge Mahukamaa` and seeing three Arabic words in Latin letters. An English reader never
asks it. *A composition earns the test when it answers a question only its own reader has.*

### 4. The Arabic dignity check — PASS, and #86 is discharged by CONSTRUCTION

**Arabic forces agreement on a role noun where English does not.** Cell 3 named this as cell 4's problem in
advance; cell 4 paid it; this gate verified it as a command: **no verb anywhere in the Arabic body is
predicated of the serving minister.** The person is carried by «مَن يشغلُ المنصبَ الآن» and «شاغلِ
المنصبِ», both of which decline gender, and the sentence that would have forced it —
«ولا يحملُ السجلُّ لشاغلِ المنصبِ لقبًا مجنَّسًا ولا ضميرًا، فلا تُستعملُ هنا صورةٌ من ذلك» — states the
abstention instead of performing it.

The three historical rulers are gendered **by the register's own titles and by nothing else**. `Al Ameer`
and `Sultan` are **restored, not translated** — the register's English prints Arabic words in Latin letters,
so returning them to their letters is not this desk's pairing. **`King` is neither restored nor translated
nor compared**: the body describes the Thaana as *a royal title, then the name, then an ordinal*, prints
the register's own `King Ibrahim Iskandar` beside it, and says of neither that it is the other's
equivalent. *That is cell 3's repair holding in the edition where the pull to break it is strongest.*

### 5. Fit with Madār's bilingual identity — PASS, and ONE INDEPENDENT MEASUREMENT CARRIES IT

The Arabic edition of a piece about two editions of one page cannot be a courtesy. The test applied here is
the one only this cell can run: **does the Arabic carry a figure the English does not?**

Both served bodies were tokenised for numerals and compared, punctuation normalised. **53 distinct tokens in
the English, 52 in the Arabic. In the Arabic and not the English: ZERO. In the English and not the Arabic:
ONE, `64`, which the Arabic carries in words** — «أربعةٍ وستّين محرفًا». Occurrence counts differ on six
tokens and every difference is the Arabic restating a date or an act number in its own gloss beside the
quoted English.

**So the Arabic edition invents no quantity.** This is the measurement #42's family asks for and that no
gate in this repository performs on a held pair.

## The two notes, both applied in-run, both affecting BOTH editions

**1. A figure whose NAME was wrong while the figure was right.** Four annotation entries, in each edition,
described `59` and `99` as *href occurrences*. The fourth fetch counted both units: the documents carry
**59 and 99 ANCHOR ELEMENTS** (`<a` with an `href`), and **`href=` itself occurs 73 and 113 times**, the
extra fourteen on each page being `<link>` elements in the head. The identity claim the annotation makes —
that both editions of `/about-us` carry the same navigation, and both front pages likewise — **holds under
BOTH rulers, 59 = 59 and 73 = 73, 99 = 99 and 113 = 113**, so no sentence of either body moves. What moves
is the unit. Repaired in all eight entries with both numbers now stated. *#163's family read on a unit
rather than on an instrument: the count was taken correctly and described by the name of something else,
which is the 2026-12-05 y-axis lesson and the 2026-12-04 timezone amendment at one more remove — a
derivation is not correct until its units are.*

**2. Three paths inside guillemets in the Arabic body.** `/about-us` twice and `/en/about-us` once were
written between «» while the same paths elsewhere in the same body are in backticks. Nothing was
misquoted — a path is not a sentence — but **a guillemet in this edition is load-bearing**: test 1 above
is stated as *every guillemet span is the register's own words*, and three spans that were not words at all
weakened a claim this gate makes by counting. Converted to backticks; the count is now **16 spans, zero
non-quotation**.

*Both notes were found by running a command that did not care what the prose said. The first was invisible
to four cells because every one of them read the number and none of them read the noun beside it.*

## What cell 6 should test hardest

1. **The two founding years in the raw bytes, a fourth time, from its own fetch.** Three desks now agree;
   the claim is the spine of the piece and deserves a fourth.
2. **The eight Hijri dates — seven in the list, one in the footnote.** This gate did not re-derive the list
   count from the markup; it confirmed the seven years as strings. A row count is not a string count
   (#163), and the 2026-12-02 Georgia cell is the precedent.
3. **The 32-against-31 year-token comparison.** Measured once, at cell 1, and never re-run. It is the
   piece's second asymmetry and it rests on one reading.
4. **The claim that `2020` is the SINGLE difference between the two token sets.** A set difference is an
   enumeration (#57/#70) and this one is published as a universal.
5. **The three paragraph lengths, 413 / 297 / 329, and the Dhivehi's 1,739.** Character counts under a
   declared ruler; cell 6 should run its own ruler and report the delta rather than reproduce the number,
   because this pair has already met a one-character difference between two of its own rulers on the same
   two pages in one day.
