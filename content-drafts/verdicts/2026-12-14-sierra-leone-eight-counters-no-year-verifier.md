# Verifier — cell 6

**`2026-12-12-sierra-leone-eight-counters-no-year` · Edition 09, row 3 · 2026-12-14 (Asia/Dubai), the
content run.**

**THE FOURTH DESK ON THIS ROW AND THE FIRST THAT TOOK NONE OF CELLS 1 TO 5.** Cells 1 and 2 were closed by
the 2026-12-12 evening content run, cells 3 and 4 by the 2026-12-13 early run, cell 5 by the day's second
run. The 2026-09-06 binding asks only that the verifier not be the drafter; this row gets more than the
binding asks, because **four distinct runs have now touched six cells and no run has taken two adjacent
ones since cells 3 and 4.**

## VERDICT: **FAIL WITH ITEMS — FOUR DEFECTS, ALL FOUR REPAIRED IN-RUN. THEN PASS.**

**Two of the four are in the piece's own central apparatus, and the first of them says the opposite of what
three artefacts say.** Everything not listed below reproduced, most of it to the digit, and the
reproductions are enumerated at the end rather than summarised — including both named duties this cell
carried, one discharged in the affirmative and one in the negative.

---

## ITEM 1 — **THE READING THIS PIECE CALLS “THE SOLE OUTLIER” IS NOT AN OUTLIER. THE PAGE SERVES BOTH
LENGTHS, THE CAUSE IS A PER-REQUEST TOKEN, AND THE ARITHMETIC IS EXACT.** *Both annotations. CONFIRMED.*

Three artefacts — the first source entry of both editions and this row's ledger line — say that of four
readings of `https://mbsse.gov.sl/`, **three agree at 308,742 bytes and the drafting cell's 308,758 is the
sole outlier**, and the Arabic Editor's gate of 2026-12-13 spent an item moving that outlier out of the
headline position on the ground that *a correction that identifies a defect and leaves it in the headline
position is half a correction.*

**This cell's FIRST fetch of the page returned 308,758.** Four more returned 308,742. All five returned
http 200, all five have **different sha256 digests**, and the cause is in the bytes:

- The page carries a per-request identifier emitted by its gallery module in two forms — a **13-character
  hexadecimal `uniqid`** (`gallery_slider6b1f3c4835438`, `divSliderMain_admin_gallery_slider…`,
  `interval_…`) and a **variable-length decimal id** (`galleryItems3489`, `oldsize_w3489=`,
  `resizegallery3489`, `inited3489`, `onresize3489`).
- The hexadecimal form is 13 characters in every reading. **The decimal form is not**: the five readings
  drew `3489`, `1712`, `9805`, `2676` and `12047`.
- **That decimal id occurs exactly SIXTEEN times as a whole token in the page**, counted with a digit
  boundary on both sides, identically in all five readings. **So a five-digit draw makes the document
  exactly sixteen bytes longer than a four-digit draw: 308,742 + 16 = 308,758.** The measured difference
  between the two files is 16.

So the drafting cell was **not wrong**, the three agreeing readings were **not a majority finding anything**,
and the 3-to-1 vote was a vote on a coin. *Four readings of a page whose length is a random variable are
four draws, and calling the minority draw an outlier attributes to a desk what belongs to the register. The
gate that moved the “outlier” out of the headline position was tidying a sentence whose subject does not
exist.*

**AND THE SERVED-TEXT LENGTH DOES NOT VARY AT ALL: 9,389 characters in ALL FIVE readings**, including the
308,758-byte one, because every occurrence of the varying token lives inside `<script>` and the piece's own
extraction removes script elements before counting. *The byte length is a property of the draw and the
served text is a property of the page — which is a sharper version of what the annotation was already
reaching for when it said a byte length is a property of the fetch.*

**REPAIR, in both editions.** The entry no longer ranks the readings. It states that the page's served
length is 308,742 bytes when the module's decimal id has four digits and 308,758 when it has five, that
five readings at this desk drew both, that the id occurs sixteen times, and that the served text is 9,389
characters in every reading. **The outlier sentence and the gate's half-correction of it are both struck**
and the reason is recorded here rather than in the body.

**AND A #167 DIGEST IS NOW OFFERED, WITH ITS RECIPE AND ITS HOUR, PROVED BOTH WAYS.** Two substitutions
cover all eleven token families:

```
s/(gallery_slider|divSliderMain_admin_gallery_slider|interval_)[0-9a-f]{10,16}/\1/g
s/(galleryItems|oldsize_w|oldsize_h|resizegallery|inited|onresize)[0-9]+/\1/g
```

Five raw readings with **five distinct raw digests and two distinct byte lengths collapse to ONE normalised
digest** — `eea52f5555b4dbd7c6e8b01e7659c1ae87ad02af9b998a7b0dd376efecbf80ed`, 308,280 characters, read
2026-12-14 00:45–00:46Z — **and one changed letter of the register's own prose (`Schools Approved` →
`Schools Approvad`) still produces a different digest.** *The Panama row of this same run met this class
four hours earlier on a different register and solved it with a one-token recipe; this is the second
instance in one run, which is what makes it a class rather than a coincidence.*

---

## ITEM 2 — **“THAT STRING OCCURS ONCE IN THE DOCUMENT” IS FALSE, AND THE SENTENCE THAT DISPROVES IT IS
THREE PARAGRAPHS AWAY IN THE SAME PIECE.** *Both bodies, both annotations. CONFIRMED.*

The body says of `2022 - 2026` on the sector plan's cover: **“That string occurs once in the document.”**
The annotation is narrower and correct — *occurs ONCE in all 10,661,292 inflated bytes* — and the body
drops the ruler.

Re-extracted here **operand-wise** rather than by searching the concatenated inflated bytes — joining the
string operands inside each kerned `TJ` array before searching, which is the instrument the piece itself
prescribes two paragraphs later — the document yields **271,183 characters**, and in them:

| probe | byte search of inflated streams | operand-wise |
|---|---|---|
| `2022 - 2026` | **1** | **8** |
| `Education Sector Plan` | **0** | **5** |
| `Sierra Leone Education` | 0 | 5 |
| `Transforming Learning` | 0 | 2 |

**The piece states the zero and explains it correctly** — *that is a fact about the search* — **and then
states the one as a fact about the document, in the adjacent sentence, with the same instrument behind
both.** Its own next section is headed *What a search cannot tell you* and its own sentence reads *an
instrument's silence about something it cannot see is not evidence of absence.*

*This is the piece's signature lesson applied to the phrase and withheld from the string. And it is #163's
family at its sharpest: the two numbers are not in tension, they are the SAME measurement — a byte search
of a document whose text lives in 23,156 kerned arrays — reported once as a property of the instrument and
once as a property of the document.*

Seven of the eight occurrences are kerned and therefore invisible to the byte search; the one that is not
is the cover's own `(2022 - 2026)Tj`, a plain operation. **So the single occurrence the piece found is the
very instance it is writing about, and the instrument's blindness is what made it look unique.**

**REPAIR, in both bodies and both annotations.** The body now says the string occurs **once** in a byte
search of the inflated streams and **eight times** when the kerned operands are joined, naming both rulers,
and that the cover's is the only one a byte search can see. The table above is in the annotation. *The
sentence lost its superlative and gained a mechanism, which is the trade this piece makes everywhere else.*

---

## ITEM 3 — **“THAT PERIOD ENDS ON 31 DECEMBER 2026” IS AN OPERAND NO REGISTER IN THIS PIECE PRINTS.**
*Both bodies. CONFIRMED.*

The plan's cover prints `2022 - 2026`. The body turns that into **“that period ends on 31 December 2026,”**
and the next paragraph rests on it: *from 1 January the library's newest planning horizon will be a closed
one.* The annotation closes the door behind it — *Nothing else from inside this document is used: no
figure, no target and no indicator* — so the day has no source at all.

Searched in the operand-wise extraction, which is the reading that finds everything a byte search misses:

- `31 December 2026` — **0**
- `December 2026` — **0**
- `31st December` — **0**
- `end of 2026` — **0**
- `2026/27`, `2026-27` — **0** each
- `academic year`, `school year`, `calendar year` — **0** each
- `fiscal year` — **1**, and it is `the 2019 fiscal year`, in a sentence about TVET recurrent spending

**The document's own unit for the period is a YEAR, and it enumerates it.** Table 5, *Future Macroeconomic
Outlook, 2022 - 2026*, and Table 9, *Summary of Recurrent Costs, 2022 - 2026 (Le Millions)*, both carry the
columns `2022 2023 2024 2025 2026`, and the plan's own prose calls it **`the five-year period`**. There is
no day, no month and no calendar convention anywhere in it.

**REPAIR, in both bodies.** The sentence now says what the register says: the period's last year is 2026,
printed as the last of five annual columns in two of the plan's own cost tables and called a five-year
period, and the plan names no month and no day. The dependent sentence keeps its force — nothing newer in
that library plans a period, so once 2026 is out the newest planning horizon in it is a closed one — and
**loses the 1 January, which was the day the 31 December implied.**

*A year range is not a date range until somebody says which day, and this piece supplied the day from the
convention of the Gregorian calendar rather than from the ministry. It is the GCC row's unsourced operand
at a second address: no register read that day stated it, and the sentence was load-bearing.*

---

## ITEM 4 — **TWO OF THE FOURTEEN CARRY A NAME-YEAR EARLIER THAN BOTH SERVER CHANNELS, NOT ONE, AND THEY
DISAGREE IN THE SAME DIRECTION.** *Both bodies, Arabic annotation. CONFIRMED.*

The English body: *One file disagrees with itself the other way: `SCHOOL-HEALTH-POLICY-2021.pdf` carries
2021 in its name and both server channels put it in August 2022.* The Arabic annotation goes further and
makes it a count — *«وهي الملفُّ الوحيدُ من الأربعَ عشرةَ الذي يخالف اسمُه القناتَين معًا»*, **the only one
of the fourteen whose name disagrees with both channels.**

Audited over all fourteen names against the upload path:

- **Nine carry a year and five carry none** (`ESCP_-SL-Free-Education_AF2_CLEAN-1`,
  `Sierra-Leane-National-OOSC-Strategy`, `DIGITAL_EPG_…_Exec_Sum`, `MBSSE_Policy-E-book-V.1`,
  `Radical-Inclusion-Policy`).
- **Seven of the nine agree** with both channels.
- **TWO disagree, and both are earlier than both channels:** `SCHOOL-HEALTH-POLICY-2021.pdf` (2021 against
  August 2022) **and `Annual-School-Census-Report_2022.pdf` (2022 against July 2023)**.

So the Arabic's *only one* is wrong, and the English's *the other way* names a direction that is **the same
direction**. The distinction the piece is reaching for is real but it is not a direction: the census's
name-year is a **documented reference year** — the piece says so itself, *its data describes 2022; its title
says so* — and the health policy's is a bare year with nothing in the piece explaining it.

**REPAIR, in both bodies and in the Arabic annotation.** The count is now two of fourteen, both in the same
direction, with the five unyeared names declared; and the contrast is restated as what it is — one name-year
is explained by the document's own subject and the other is not. *The sector plan's name carries two years,
2022 and 2026, and the path agrees with the first, which the fourteen-dated-twice frame covers and never
said.*

---

## NIT — the cover stream's **621 bytes** does not name its ruler

The body: *its cover page's content stream is 621 bytes long.* The stream is **365 bytes stored and 621
bytes inflated**. On a page that also prints 6,094,884 (stored) and 10,661,292 (inflated) a reader cannot
tell which ruler the 621 is on. **Repaired in both bodies to `621 bytes once decompressed`.**

---

## NAMED DUTY 1 — **THE THIRD READING OF THE COVER CONTENT STREAM RETURNS FIVE. DISCHARGED IN THE
AFFIRMATIVE.**

This cell was asked in writing for a third reading of a number that had moved once at a single desk, from
two to five, on the ground that *a figure that has moved should be the last figure a verifier moves.*

Read here from a fresh 6,094,884-byte fetch, by locating the single inflated stream containing
`2022 - 2026` and printing it whole: **365 bytes stored, 621 inflated, and FIVE show-text operations — two
`Tj` and three `TJ`.** The stream is reproduced in full in this cell's working notes; it holds, in order,
`[(Sierr)14 (a Leone Education )]TJ` and `[(Sector Pla)-14 (n)]TJ` at 38.8986, a strapline at 24.6567,
`(Government of Sierra Leone)Tj` at 10, and `(2022 - 2026)Tj` at 74.7043 — **beside `/Fm0 Do` and `/Fm1 Do`,
two form XObjects, and `/Im0 Do`, one image, exactly as the annotation says.**

**Three readings now agree on five, and the two that produced them were different desks using different
code.** The figure is settled. *The duty was written because a number that moves once can move again; it
did not.*

## NAMED DUTY 2 — **NO REACHABLE REGISTER AUTHORISES AN ARABIC FORM OF `Moinina David Sengeh`. DISCHARGED
IN THE NEGATIVE; THE PROVISIONAL STANDS.**

Three addresses were walked direct from this runner: `unicef.org/ar/<الخبراء>/david-sengeh`,
`unicef.org/ar/experts/david-sengeh` and `unicef.org/innovation/stories/david-sengeh`. **All three answer
404**, with full styled error bodies of 158,596, 158,463 and 121,902 bytes — *a 404 that serves 158 KB is
the mirror of the Cambodia 200 that served 266, and neither body is evidence of anything about the name.*
No first-party Sierra Leonean register in Arabic is in this piece's scope, and this publication does not
treat a search engine as a register.

So «مُوينينا ديفيد سينغيه» remains **PROVISIONAL under #28b**, flagged in the gate record and not in the
body, exactly as the Arabic Editor's gate ruled. **The contrast with the other name is the thing worth
carrying:** «كونراد ساكي» is CONFIRMED because this publication has already served it three times in
`2026-08-28-sierra-leone-sleic-outcomes`, which is one of this row's own rails. *A rail target is a
register for a NAME, and it is the only kind of register this operation can rely on for a person a foreign
ministry never writes in Arabic.*

---

## WHAT REPRODUCED

Measured at this cell from fresh fetches, with no figure carried from any artefact of this row:

**The front page.** http 200 in all five readings; served text **9,389** characters in all five; **all eight
counters occur exactly once as whole tokens** with a digit boundary on both sides, and **`3000000000`
occurs twice as a plain substring**, confirming the boundary's necessity in the direction the Editor's cell
claimed; **all eight labels occur exactly once**, including the served `Teaching & Learning Materials
Procured`; the span from the first figure to the end of the last label is **295 characters** and carries
**zero** four-digit year tokens, zero `since`, zero `as of` and zero cumulative-or-annual marker; the
welcome block occurs once **with the register's own U+2019** and the ASCII-apostrophe form occurs **zero**
times; the predecessor sentence, the ticker string, `Hon.`, `Mr. Sackey`, `January 26, 2024` and
`July 5, 2023` each occur once; and the **order** of the three name strings reproduces.

**And the order is all that reproduces about their positions, which vindicates the Editor's ruling with a
third reading.** Cell 2 read 2,214 / 2,827 / 4,081, the Editor's cell read 2,220 / 2,844 / 4,102, and this
cell reads **2,220 / 2,839 / 4,093** — three readings, three sets. *The body prints no distance, and three
readings now say why.*

**The fourteen documents.** All fourteen hrefs are on the page, all fourteen answer http 200 to a fresh
HEAD, all fourteen are `application/pdf`, **every byte length reproduces exactly**, and **the `Last-Modified`
month equals the upload-path month in fourteen of fourteen with no exception in either direction.** The
total is **25,428,743 bytes**, to the digit. The two newest are **3 h 2 min 31 s apart** on 11 July 2023,
which the body calls three hours; that day is **1,250 days** before 12 December 2026, to the digit.

**The sector plan.** `%PDF-1.7`, **6,094,884 bytes**, **171 inflatable streams**, **10,661,292 inflated
bytes**, **23,156** kerned `TJ` arrays against **4,555** plain `Tj` operations, all four point sizes
(38.8986, 24.6567, 10, 74.7043) and both ratios (**1.92** times the title, **7.47** times the government's
name), and the cover's five operations, two form XObjects and one image.

**The library's shape.** Oldest 22 September 2020; newest two 11 July 2023; eleven between them, counted;
the early-childhood and school-infrastructure policies one day apart in the same week of June 2021.

**Figure parity between the editions.** 33 figures shared, **zero Arabic-only**, one English-only, and it
is a bare `1`.

---

## WHAT THIS CELL DID NOT DO

It did not re-read the thirteen documents it did not need: twelve were verified by HEAD alone, as the piece
cites them, and only the sector plan was opened. It did not read any figure, target or indicator from
inside the plan beyond the four probes above and the two cost tables named in item 3 — **and those two
tables are cited in this verdict for their COLUMN HEADINGS and for the plan's own phrase `the five-year
period`, which is a statement about the period and not a figure from inside the document.** The piece's
standing fence holds: no figure, no target and no indicator from inside that plan reaches either body.

---

## REPAIRS APPLIED IN-RUN, AND WHERE

| item | EN body | AR body | EN annotation | AR annotation |
|---|---|---|---|---|
| 1 — the outlier | — | — | **rewritten** | **rewritten** |
| 2 — the string count | **two spans** | **two spans** | **rewritten** | **rewritten** |
| 3 — the day | **heading + two spans** | **heading + two spans** | **appended** | **appended** |
| 4 — the count of two | **one span** | **one span** | — | **rewritten** |
| nit — the ruler | one span | one span | one span | one span |

**The strings the repairs removed were asserted gone by count, and the three that remain are correction
records in annotations rather than live claims:** `ends on 31 December` / «تنتهي في 31 كانون» each occur
once and each sits inside the sentence that records the repair, `sole outlier` occurs zero times in
English and «الشاذّة» once in the Arabic's own record of having said it, and `occurs once in the document`,
`from 1 January`, `the other way`, «مرّةً واحدةً في الوثيقة»، «من أوّل كانون الثاني» and «الوحيدُ من
الأربعَ عشرةَ» each occur **zero** times anywhere.

**FIGURE PARITY WAS RE-RUN AFTER THE REPAIRS AND IS NOW EXACT: 35 figures shared, ZERO English-only, ZERO
Arabic-only** — against 33 / 1 / 0 before them, the one English-only figure having been a bare `1`.

**And the parity instrument was corrected for the SECOND time in one run, on a second blindness of the same
family.** This morning's Panama row found it normalising the Arabic thousands separator `٬` and not the
Arabic decimal separator `٫`. Here it reported `271,183` as English-only and `183` as Arabic-only — one
figure, counted as two discrepancies — because a `(?<![\w.])` lookbehind is defeated by an **Arabic letter
immediately before a Western numeral**, which is what the conjunction `و` is in «و271,183». Narrowing the
lookbehind to digits and the decimal point closed it. *An instrument corrected for one blindness at
breakfast had a second one at midnight, and both were found by a residue that would not explain itself —
which is the only way this class ever surfaces.*
