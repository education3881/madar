# Cell 6 — the Verifier
## `2026-12-30-syria-moed-eighteen-pages-one-timestamp`

**Desk:** the 2027-01-01 daily run.
**Verdict: PASS WITH ITEMS. Three items, all three repaired in run, all three in both editions.**
**Row: 5 of 8 → 6 of 8. Cells 7 and 8 remain open.**

### Independence

The 2026-09-06 rule requires the Verifier to be a different RUN from the drafting desks. Cells 1
to 5 of this row were all taken by the 2026-12-30 content run. This run took none of them. The
rule is satisfied, and — as with the other row this desk verified today — **cell 6 is the whole of
this piece's independence**, because every cell before it was one desk's.

### The control that makes the rest a re-derivation rather than a second opinion

The apex page answers this desk at **177,005 bytes with sha256 `a1b42953ce43f0bf`** — byte-identical
to the drafting desk's reading two days earlier, hash for hash. Every figure this piece states about
the apex is therefore checkable against the same bytes the piece was written from, and the items
below are not disagreements about what the register said on different days.

### What reproduced

Everything except one quantity, and the reproductions are exact rather than approximate.

| Claim | Draft | Measured here |
|---|---|---|
| apex bytes / sha256 | 177,005 / `a1b42953ce43f0bf` | **identical** |
| apex payload, newlines preserved | 108,168 chars, 140 CRLF | **108,168 / 140** |
| the same payload through a collapsing read | 108,028 | **108,028** |
| `/news` payload | 106,565, 140 CRLF | **106,565 / 140** |
| `/decisions`, `/services`, `/events`, `/cultural-overview` | 34,753 / 11,220 / 11,127 / 10,269 | **all four exact** |
| the furniture band | nine pages, 6,613–6,871, span 258 | **nine, 6,613–6,871, span 258** |
| «التعليم» in the nine | zero in all nine | **zero in all nine** |
| pairwise similarity vs `/accessibility` | 0.8153 – 1.0000 | **0.8153 – 1.0000** |
| smallest payload | `/sitemap` at 6,613 | **`/sitemap` at 6,613** |
| the eighteen | 15 × 200, 3 × 307, 12,755–177,005 bytes | **15 / 3, same range** |
| the three 307s | 12 bytes, one sha256 `7a75a6fd44e0ccf4`, `location: /coming-soon` | **all three, one hash** |
| `/coming-soon` not among the eighteen | asserted | **absent from all 18 `loc`** |
| word frequencies | 366 / 259 / 196 / 47 / 44 | **all five exact** |
| minister and deputy | 41 / 14 / 6, «الجمهورية العربية السورية» 7, the statement once | **all five exact** |
| `date` fields | 100 occurrences, 34 distinct, all 00:00:00.000Z, 2026-10-08 → 2026-12-29 | **exact** |
| `start_date` / `end_date` | 6 and 6, earliest 2026-02-05 | **exact** |
| head values (description, keywords, application-name, og:site_name, robots, googlebot, og:locale) | seven quoted strings | **seven of seven exact** |
| «وزارة التربية» in the `head` | zero | **zero** |
| the opening `html` tag, verbatim | `<html lang="ar" dir="rtl" class="rtl">` | **exact** |
| the index | 2,768 bytes, 18 `loc`, one `lastmod` = the instant of the request | **2,768 on five readings; one `lastmod` per reading, now `2027-01-01T13:36:18.750Z`** |
| the index reproduces except for its dates | asserted | **5 distinct whole-document hashes, exactly 1 with the `lastmod` elements emptied** |

The index's own claim about itself was re-run on a different day and in a different calendar year:
five readings, lags of **890, 888, 791, 737 and 839 ms** against the drafting desk's 594 / 582 /
321 / 590. Both sets are sub-second and neither is constant, so the behaviour is the same and the
lag is not a figure either desk should publish as one.

### Item 1 — the served-text figure is 65, not 66, and the piece says so itself two paragraphs later

The piece declares its extraction chain because, in its own words, *the piece turns on it*. Run as
declared on byte-identical bytes, the apex yields **65 characters**, and the fifteen run **65 to 86**.
The piece published 66 and 66 to 87.

Three derivations agree and none of them depends on my chain being the declared one:

1. **Direct.** The declared chain over the same sha256 returns 65.
2. **The piece's own quoted spans.** It quotes the title «بوابة الخدمات الحكومية» (22), the `div`
   «جاري تحميل البيانات» (19) and the `p` «الرجاء الانتظار لحظات...» (24), and states explicitly that
   the chain inserts **nothing** between them. 22 + 19 + 24 = **65**. A single separator gives 66,
   which is the one thing that entry declares does not happen.
3. **Structural.** Served text equals the title element plus the two spinner labels on **15 of 15**
   pages — title length + 43, exactly, with no page off by anything. The apex title is 22
   characters, so the apex is 65.

**And the English body already carries the right number.** One paragraph says *the apex yields
sixty-six characters*; two paragraphs later the same body says *the sixty-five characters are what
survives an extractor that strips script elements*. The Arabic body holds the identical pair,
«ستّةً وستّين» and then «الخمسةُ والستّون». One document, one quantity, two values, each internally
tidy — and nothing in this pipeline reads a body against itself.

**The expensive half is what the wrong number was used to argue.** The piece compares this reading
against a survey from the same desk two days earlier, which recorded **sixty-five** characters at
174,397 bytes, and then says: *The served-text count differs by one character, sixty-six against
sixty-five, and no explanation is offered for the difference, because the earlier extraction is not
re-derivable from the record it left.* **There is no difference.** Both readings of the register
yield 65; the one character was this desk's own extraction, and the hedge was pointed at the wrong
reading — the earlier extraction is the one that agreed with the register, and the later one is
re-derivable precisely because its sha256 was recorded.

*A desk that finds its own two readings disagreeing by one will look for the change in the register
before it looks for it in the instrument, and here the register had not moved at all.* It is the
same lesson this run filed as **#185** at a third address: an instrument built inside the cell that
uses it is evidence about the cell.

**Repaired** in both editions: the apex figure, the range, `/decisions`'s 87 → 86, and the
difference sentence replaced by what the two readings actually show — the served text stayed exactly
the same while 2,608 bytes changed, which is a **stronger** statement of the piece's own thesis than
the one it replaced.

A second defect rode inside the same sentence: *fourteen other declared pages yield between
sixty-six and eighty-seven* applied the whole population's floor to the subset that **excludes the
population's minimum**. The apex is the unique shortest at 65; the other fourteen run **75 to 86**.
Repaired with the reason, which is that the apex's title is the one title with no prefix in front
of it.

### Item 2 — a title quoted as a prefix, where the piece's own annotation carries it whole

Both bodies say `/coming-soon` is *titled «قريبًا»*. Its title element reads
**«قريبًا | بوابة الخدمات الحكومية»**, and **both annotations already carry it in full.** Fourteen
lines above, the same annotation is careful to call the equivalent strings the *title prefix* — so
the piece holds the distinction and one sentence in each body drops it, putting quotation marks
around a value the register does not write. Repaired in both bodies, the Arabic composed and not
translated.

### Item 3 — a population claim that quietly includes the member it is false of

`/faq` is said to carry *`changefreq` weekly and `priority` 0.7, identical to the fifteen that
answer*. Measured: **17 of 18 carry `weekly` and 0.7, and the apex carries `daily` and 1.0** — so
`/faq` matches **fourteen** of the fifteen that answer, not fifteen. The `lastmod` half of the same
sentence is correct: all eighteen carry one value.

**Items 1 and 3 are one class, and the outlier is the same page both times.** The apex is the
shortest served text of the fifteen and the only member with a different `changefreq` and
`priority`, and two separate sentences averaged it into a population it sits outside of. That is
**#57** on a register rather than on a count: state the claim against the population the table has.

### Ruling #185, filed by this run, applied inside this cell

The quoted-span sweep was built here, so under #185 its silence meant nothing until it reproduced a
finding the cell already held. The bite is the one the piece itself names: the run-together string
«جاري تحميل البياناتالرجاء الانتظار لحظات...», which the annotation says *occurs nowhere in the
document*. **It bit — and it bit in a way that corrected the instrument.** The string is absent from
the raw bytes and absent from the collapsed bytes, and **present in the tag-stripped corpus**,
because stripping tags to nothing *is* the declared chain. One of my three corpora was the
instrument's own output, and using it as a membership test would have passed exactly the strings the
piece correctly refuses to quote as one. Dropped from the test and kept as a diagnostic.

With the bite confirmed and the corpora fixed: **123 guillemet spans across both editions, zero
absent from the bytes this desk received** — 61 English, 62 Arabic, bodies of 12,389 and 10,728
characters and annotations of 11,871 and 10,946, all four non-empty, so the sweep tested a
population rather than printing a confident zero over nothing. Re-run after the repairs, still 123
and still zero, with the repaired title span «قريبًا | بوابة الخدمات الحكومية» asserted present.

### Ruling #184 evaluated against this host, and it found something

Zero of the fifteen served pages carry a `__RequestVerificationToken`, so the Kuwait mechanism is
absent. But the re-read control was run anyway, and three pages read ~25 minutes after the first
reading say three different things:

- `/decisions` — **byte-identical**, same sha256.
- `/accessibility` — **byte-identical**, same sha256.
- `/services` — **19,367 → 19,890 bytes, different sha256**, changed inside twenty-five minutes.

And `/services`'s decoded payload is **11,220 characters both times** — the draft's own figure,
reproduced exactly — **at a similarity of 0.7737.** The length is identical and the content is not.

*That is #184 in its purest form on this host: a byte count that reproduces while the bytes do not,
and a figure that reproduced across two days and then moved inside one run.* **It is not an item**
— the draft's figures were properties of bytes it received on a day it names, and the piece says so
in terms. It is a vindication of the discipline that recorded a sha256 beside every byte count,
because that is the only reason any of this was checkable, and the thing it vindicates is the
practice rather than the number.

It also strengthens the piece's central claim rather than weakening it. The index tells a machine
that all eighteen pages last changed at the instant of the request; the register does change, one
page moved while two did not, and the field that is supposed to distinguish them carries one value
for all eighteen.

### Not items

- `/coming-soon`'s own annotation, the three-way 307 identity, and the `robots` reading are exact.
- The English annotation groups six pages as carrying *a substantial payload* where both bodies and
  the Arabic annotation split the same six into three and three. Both descriptions are true of the
  same measurements and the split is the more informative one; no repair.
- The apex's two `og:image` elements and the unprobed host `api-testgov.syriantec.com` are quoted
  and not characterised, exactly as the annotation declares.

### What this cell did not do

It added **no source entry and moved no figure upward**, so it cannot have moved a provenance bill
that does not yet exist. Cells 7 and 8 are unpriced. No file under `web/` was touched. The row is
an **untagged single** fenced to no window, so nothing on the calendar waits on it.

### Forward question

Item 1 was found because a number appeared twice in one body with two values. **Nothing in this
pipeline reads a body against itself** — cells 3, 5 and 6 read a body against the registers, and
`qa_annotation_figures` reads the annotation against the digits. A body that states one quantity
in two paragraphs, in words in one place and in digits in another, disagreeing, is invisible to
every instrument this operation owns, in both languages, and this row carried that defect through
five cells. **Is the spelled-out/digit pair assertable?** The Arabic edition makes it harder and
more interesting, because it writes the same quantity as «ستّةً وستّين» and as `66` and a gate would
have to read both.
