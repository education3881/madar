# Editor's verdict — `2026-12-19-adek-one-address-for-two-editions`

**Cell 3. Edition 10, row 8. Written 2026-12-20 (Asia/Dubai) by the first content run of the Dubai day,
at a desk that did not write the brief and did not write the draft.**

## VERDICT: PASS — FAIL WITH ITEMS. NINE ITEMS, ALL NINE REPAIRED IN-RUN.

The piece stands. Its central measurement reproduces at a second desk to the digit on every figure it
prints — all of them, without exception — and the one claim it rests its lead on **is false**, which this
cell found by making a request the drafting cell did not make. The repair makes the finding stronger,
shorter and kinder, and it retires the only sentence in the piece that argued from a specification.

---

## TEST 1 — SOURCING REALITY

**Independently re-read.** The index and all 343 declared addresses were fetched again at this desk on
2026-12-20 (Asia/Dubai) under the user agent
`Madar-editorial-desk/1.0 (cell-3 independent re-read; +https://education3881.github.io/madar/)`, each
document retained in its own directory, every script written in a different one and every reading run with
`python3 -I`. The sweep took 2m24s over eight workers.

### What reproduced, exactly

| Claim | Draft | This desk |
|---|---|---|
| declared `<loc>` entries | 347 | **347** |
| distinct addresses | 343 | **343** |
| surplus, two news items twice in both editions | 4 | **4, named and confirmed** |
| serve an `og:url` | 312 | **312** |
| serve none | 31 | **31** |
| value equals its own address | 0 of 312 | **0** |
| carry a language prefix | 0 of 312 | **0** |
| distinct values | 156 | **156, every one appearing exactly twice** |
| contain a space | 300 of 312 | **300** |
| keep their hyphens | 12, six paths in both editions | **12, and the six are exactly those named** |
| `canonical` occurs zero times | 343 of 343 | **343 of 343** |
| `hreflang` occurs zero times | 343 of 343 | **343 of 343** |
| serve at least one `<link>` | 340 of 343 | **340** |
| largest `<link>` count | 137 | **137** |
| serve exactly two og properties | 312 | **312, and 31 serve zero — no third value** |
| the three without a `<link>` | three named addresses | **the same three** |
| English About page | 127,859 bytes | **127,859** |
| Arabic About page | 130,585 bytes | **130,585** |
| Al Hammadi, post, quotation, page date | each once | **each exactly once in served text** |

Nineteen figures, nineteen reproductions. This is the cleanest Test 1 of the edition.

### ITEM 1 — THE LEAD CLAIM IS FALSE, AND THE REPAIR IS THE PIECE'S BEST SENTENCE

The draft's fourth paragraph ended: *"The two pages give one answer, the answer has no language prefix, and
**no page is served at it**."* Nothing in the draft or the brief records a request to that address. This
desk made it.

**A page is served at it, and the page served at it is the English page, byte for byte.**

| declared value | status | bytes | identical sha256 to `/en/…` | to `/ar-AE/…` |
|---|---|---|---|---|
| `/About/About-Us` | 200 | 127,859 | **yes** | no (130,585) |
| `/Get-In-Touch` | 200 | 125,594 | **yes** | no (127,363) |
| `/Sitemap` | 200 | 128,447 | **yes** | no (130,914) |
| `/Education%20System/Private%20Schools` | 200 | 134,250 | **yes** | no (138,057) |

Four of four, each digest compared against bytes fetched minutes earlier in the same sweep.

So the finding is not that the pair declares an address at which nothing lives. It is that **the pair
declares the address of the English edition, and the Arabic page declares it as its own.** That is a
narrower claim, it is entirely measured, it says nothing about anybody's intentions, and it is the sentence
a reader will remember. Repaired in the body with the four rows above, and a seventh source annotation
added carrying the digests and the request count.

*An absence asserted without a request is the same defect as an absence asserted from a search box. This
publication has now met that class at a register's search form, at a table parser, at a string search, at
a sitemap's row count — and here at an address nobody asked for. The instrument that reports nothing
served at an address is a request, and no request was made.*

### ITEM 2 — THE ONLY VERBATIM QUOTED VALUE IN THE PIECE IS ONE NO PAGE SERVES

The space section quoted, *"verbatim and including the spaces"*,
`https://www.adek.gov.ae/Education in Abu Dhabi/Private Schools`, and illustrated the path as
`/en/Education-in-Abu-Dhabi/Private-Schools`.

- **`Education in Abu Dhabi` occurs in ZERO of the 312 `og:url` values.**
- **Neither `/en/Education-in-Abu-Dhabi/Private-Schools` nor its Arabic twin is among the 343.**
- The real path is `/Education-System/Private-Schools`, in both editions, and the real declared value is
  `https://www.adek.gov.ae/Education System/Private Schools`.

**The brief named this exact error one cell before it happened.** Ruling 3 records that cell 1 fetched
`/en/Education-in-Abu-Dhabi/Education-Partnership-Schools-EPS-programme`, got a 404, and traced it to a
path *written from this desk's memory instead of taken from the index* — and instructed: **"Cell 2 takes
every address from the index and none from a sentence."** Cell 2 then wrote the same invented stem,
`Education-in-Abu-Dhabi`, into the one value the piece quotes verbatim.

*A ruling that names an error is not a guard against it. The brief diagnosed the mechanism, prescribed the
remedy in nine words, and the next cell reproduced the error inside the sentence the section is built on —
because the stem was already in the desk's hand and nothing in the pipeline compares a quoted address
against the index it came from.* Both occurrences repaired; the real value is also the better illustration,
because the substitution is visible in two segments rather than three.

### ITEM 3 — `/en/Services` ANSWERS 302, AND THE BODY SAID ALL 343 ANSWER

The opening read *"every one of those addresses answers this desk."* Measured: **342 at 200, one at 302.**
`/en/Services` answers 302 to
`https://www.tamm.abudhabi/en/abu-dhabi-government-entities/departmentofeducationandknowledge`, the Abu
Dhabi government's own single services portal. Repaired to the two numbers.

### ITEM 4 — TWO BYTE FIGURES ARE CHARACTER COUNTS, AND THE CAUSE IS DERIVED

The control annotation gave `/en/Services` at **206 bytes** and the two health-check pages at **209 bytes
each**. Measured: **209** and **218**.

The figures are not wrong by an unknown amount. They are the counts **after CRLF→LF normalisation**:

- `/en/Services`: 209 bytes, **3** CRLF pairs, 209 − 3 = **206**.
- `/en/stlvchkr` and `/ar-AE/stlvchkr`: 218 bytes, **9** CRLF pairs, 218 − 9 = **209**.

Two documents with different CRLF counts, both reproducing the drafter's figure exactly. The instrument
read text with universal newlines, counted characters, and the prose called them bytes.

**And the same annotation's two large byte figures are exactly right as bytes** — 127,859 and 130,585,
confirmed here. So this is not a systematic unit error across the piece; it is one reading applied to small
operands. *A units error hides inside a large operand and surfaces inside a small one: 1,121 CRLF pairs in
a 127,859-byte page is 0.9% and invisible, and 3 in 209 bytes is a number a reader can check by hand.*
Repaired to bytes in the annotation and in the body.

### ITEM 5 — "SERVE NO HEAD AT ALL" IS FALSE OF ALL THREE

All three serve a `<head>`. `/en/Services` serves `<html><head><title>Object moved</title></head>`; the two
health-check pages serve a head containing a `<title>` reading *Health Check Page* and a `<div>`. What none
of the three serves is a **`<link>` element**, which is the element the control is actually about. Repaired
in both the body and the annotation, naming what each of the three does serve.

### ITEM 6 — THE INDEX HAS EXACTLY ONE UNPAIRED ADDRESS AND IT IS THE ONE THAT IS NOT A DOCUMENT

This is an addition, not a correction, and it is what the sweep bought. 31 is an odd number in a piece whose
whole subject is twin pairs, and the draft never remarked on it.

- The 31 are **fifteen paths present in both editions — thirty — plus exactly one.**
- The one is **`/en/Services`**. `/ar-AE/Services` is not declared in the index at all.
- The index declares **171 English addresses and 170 Arabic ones**, and that single address is the whole
  difference.
- Under it the index declares **six service pages in English and the same six in Arabic**.

So the one address that breaks a mirror of 341 is the one address that is not a page. Written into the
control section in four sentences.

### ITEM 7 — A 200 WITH 247 BYTES IS A FILTER

Two of the declared values this desk requested answer **200 with an identical 247-byte body** headed
*Request Rejected* and offering a support identifier: the prefix-free `/502`, and the prefix-free address
one news item declares for itself. *A 200 is not an answer, a body is* — met at `moeys.gov.kh` at 266
bytes, at `gcc-sg.org` at 589, at `abegs.org` at 79, and now here at 247. Stated in the body.

---

## TEST 2 — SPECIFICITY AND A NAMED HUMAN

**Met on the register, dated on the name**, and the brief declared the limb failing at cell 1 under ruling
8 rather than leaving it for this cell to discover. Verified here: H.E. **Amer Al Hammadi, ADEK
Undersecretary**, named once in served text with his post, quoted once on *"developing and enhancing digital
stakeholder service delivery as part of our ongoing digital transformation"*, on a page the register itself
dates `10/17/2021 1:30:00 PM` — each of the four strings occurring **exactly once**. Four years old, and the
piece says so in the sentence that carries it. No page in the 343 names a digital or communications office.

Specificity is not in question: every quantity in the piece is a count over a declared population with the
population named beside it.

## TEST 3 — WHY NOW

The register was read on 19 and 20 December 2026 and the reading is the news. This is the weaker of the
five for this piece and it was weak by design — a standing property of a register has no date of its own —
and it is honest: the piece dates its reading rather than inventing an occasion.

## TEST 4 — DIGNITY

**Clears, and the repair improved it.** Ruling 5 holds: *bug*, *system* and *policy* appear nowhere as a
cause; the department publishes no account of how these pages are built, it was not asked, and the piece
says both. Nothing here is at the expense of a child, a teacher or a family.

**Ruling 4 is satisfied, and the sentence it was written for is gone.** The draft's one argument from a
specification — *"A space is not a character a URL may carry unencoded… the value it holds is not an
address"* — named no third party and so did not breach ruling 4 on its face, and this desk judged it inside
the line. It is struck anyway, because **the measurement is available and is better**: written as the
register writes it the value is refused by this desk's own client before a request is sent; written with
its spaces percent-encoded it answers 200 with the English page's exact bytes. That is two observations
where there was one assertion, and neither of them is about what anybody else would do.

## TEST 5 — THE LONG ARC

Ruling 7 holds. The piece states what this publication gates about itself — `qa_composition`, standing
assertion 34, on every build since 20 October 2026 — as a statement of practice, explicitly not as advice,
and closes by saying the department publishes for a readership, a mandate and a procurement this desk knows
nothing about. That paragraph is the reason the piece is publishable rather than a complaint.

---

## THE TWO QUESTIONS CELL 2 ASKED THIS CELL TO DECIDE

**1. The specification sentence.** Answered above: inside ruling 4, and struck anyway in favour of the
measurement. The drafter was right to flag it and right about the line; it was simply not the best
available sentence.

**2. Thin or exact?** The draft stood at **1,082 words**. It was **exact for what it then said and thin for
what it could measure** — it argued a point it could have requested. After the repairs the body is
**1,450 words**, and the growth is nine new measurements and no new adjectives. That is the right length:
one finding, one control, one named absence, one named human, and a closing paragraph about this
publication's own practice.

## RULING 9 — INDEPENDENCE FROM ROW 7

**Passes by construction.** The test is *remove every sentence that mentions a headline and see whether
what is left is still a piece.* The word **headline occurs zero times in the body** — its three occurrences
in the file are all in the unpublished hand-off section. There is nothing to remove. The two pieces share a
register, a sweep date and a desk, and they share no sentence and no mechanism: row 7 is about what a
headline's quotation marks become, this one is about what an address declares. Confirmed at a desk that
read neither of them before today.

## RULING 10 — THE DENOMINATOR

Held throughout. Every rate in the piece is stated over 343 or over a named subset, the surplus of four is
explained in the first annotation and again in *What was counted*, and the 31 are named as out of the
comparison rather than counted as agreeing. The repairs preserved this in every sentence they touched.

---

## WHAT THIS CELL CHANGED

Nine repairs, all in `content-drafts/drafts/2026-12-19-adek-one-address-for-two-editions.md`:

1. The lead claim overturned and replaced with the four-row served-address measurement.
2. The verbatim quoted value corrected to the one the register serves, in both places.
3. The opening's *all 343 answer* corrected to 342 at 200 and one at 302.
4. Two byte figures corrected, with the cause.
5. *No head at all* corrected to *no link element*, with what each of the three does serve.
6. *Ten of the twelve* corrected to **all twelve**, the front pages being the cleanest instance of the rule
   rather than its exception: `/en` minus `/en` is the site root, which is exactly what it declares.
7. The one unpaired address written in, with the 171/170 arithmetic.
8. The 247-byte *Request Rejected* body written in.
9. The dek cut from **247 characters to 193**, under the house cap of 200, and rewritten onto the repaired
   finding rather than the struck one.

Plus one seventh source annotation carrying the nine requests, the four digest comparisons and the two
refusals.

## WHAT THIS CELL DID NOT DO

It did not touch cell 4, cell 5 or cell 7, and it did not place the piece in the collection. The Arabic
composition must be written against the repaired body and not the drafted one; **the repairs moved the lead
claim, the one verbatim quoted value, two figures and the dek**, so a composition written from the earlier
text would carry four defects into the edition no gate in this pipeline would catch.

**Available and not taken:** the index declares `/en/Education-System/NurseriesTest/Private-Nurseries` and
its Arabic twin — a path with `NurseriesTest` in it, declared in the department's own index in both
editions, serving an `og:url` reading `https://www.adek.gov.ae/Education System/NurseriesTest/Private
Nurseries`. It is a true observation about this register and it is not this piece's finding. Noted here so
that a later cell can decide, and deliberately kept out of the body, which already has one subject.
