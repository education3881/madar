# Arabic Editor's gate — `2026-12-17-adek-parent-survey-no-figure`

**Edition 10, row 6. Cell 5 of eight.** Gate taken by the 2026-12-18 **daily** run; the Arabic was composed
by the 2026-12-18 **morning content run**, so the desk that wrote it is not the desk that gates it. That
separation is the whole value of this cell on this row, and the morning run said so in writing when it
handed the cell up: *rows 5 and 6 both owe cell 5, and both are better taken by a desk that did not compose
their Arabic.*

**VERDICT: APPROVED, after a return on TWO claims. Both repairs are applied in both editions in this run,
and a THIRD defect — introduced by this desk's own first repair — was caught before the commit.**

---

## 1. What was re-measured, and from what

Four documents were fetched at this desk on **2026-12-18**, into a directory holding nothing else, and every
figure below is read from those bytes rather than carried from the draft, the brief or the Editor's verdict.

| Document | Bytes | Runs ≥ 40 chars | Chars in them |
|---|---|---|---|
| `/en/Programmes-and-Initiatives/Abu-Dhabi-Parents-Survey` | **126,272** (8 readings, one value) | **11** | **1,326** |
| `/ar-AE/Programmes-and-Initiatives/Abu-Dhabi-Parents-Survey` | **128,725** (8 readings, one value) | **6** | **896** |
| `/en/Media-Centre/News/Abu-Dhabi-Rings-the-Bell-for-Classroom-Return` | **133,999 or 134,253** | 28 | 6,545 or 6,546 |
| `/ar-AE/Media-Centre/News/Abu-Dhabi-Rings-the-Bell-for-Classroom-Return` | **141,908 or 142,060** | 23 | 6,745 or 6,746 |

**The two programme pages, which are this piece's subject, reproduce the drafting desk's reading to the
digit, a day later, over eight readings each.** Every load-bearing figure in the piece is exact:

- the forty-character floor: **11 runs / 1,326 characters** English, **6 runs / 896** Arabic;
- the two counterpart strings: *Phone Number should be at least 10 numbers* at **42** against
  «يجب أن لا يقل رقم الهاتف عن 10 أرقام» at **36**, and `© 2026 Abu Dhabi Government. All rights reserved`
  at **48** against «© 2026 حكومة أبوظبي جميع الحقوق محفوظة.» at **39** — the Arabic footer's 39 includes
  its own closing full stop, which this desk's first count of it dropped, reading 38;
- `999`, `998`, `997` and the two-run comment counter `0` and `/300`, served by both;
- **the four names of one instrument, re-counted from the register and not from the file**: `Parent Survey`
  **5** on the English programme page and **0** in the English news item; «استبيان أولياء أمور طلبة أبوظبي»
  **4** on the Arabic programme page and **0** in the Arabic news item; «استبيان أولياء الأمور» **2** in the
  Arabic news item and **0** on the Arabic programme page; `school reopening survey` **1** and
  *the aggregated parents’ survey results* **1**, both in the English news item;
- *annual* **once** in the English and «سنوي» **once** in the Arabic, with **2026** the only four-digit year
  in either served text and both of those inside the copyright line;
- `SoD` **once** in the English programme page and **zero** in the Arabic;
- **eighteen percentages in each edition of the news item**;
- the naming control: on the Arabic programme page the only match for a word of chairmanship is the
  substring inside «الرئيسية», the breadcrumb for the front page, against a control of **6** occurrences of
  «استبيان» in the same extraction, and «سعادة», «معالي», «وكيل» and «قال» are each **zero**; on the English
  page `H.E`, `His Excellency`, `Chairman`, `Undersecretary`, `Director` and `said` are each **zero**
  against a control of **5** occurrences of `Survey`. **The annotation discloses the «الرئيسية» substring
  itself**, which is the furniture separated by the desk that made the claim rather than by this one.

**Every quoted register span is literal.** Five guillemet spans in five distinct strings in the Arabic body,
two of them wrapped across a line by the markdown and verified after whitespace normalisation; the joined
63%/45% sentence verified as **one** contiguous literal span rather than as two halves joined by this desk;
«سعادة عامر الحمادي، وكيل دائرة التعليم والمعرفة في أبوظبي» literal; the thanks blockquote literal and
**truncated at a sentence boundary** — the register's quotation continues past «على نحوٍ آمن.» and the
lead-in claims no completeness, so no ellipsis is owed.

**Figure parity: zero quantities occur in one body and not the other.** Thirty-five shared; five digits
appear in the Arabic where the English spells the number as a word, and each was confirmed present in the
English body as that word — 11/eleven, 40/forty, 41/forty-one, 5/five, 6/six. Caps: title **84/100**, dek
**195/200**, both counted from the file. Arabic body **1,361** words against the English's **1,702**, ratio
**0.80**. `qa_pair_frontmatter` CLEAN.

*A note on the instrument, because it failed the way the register does:* this desk's first parity tokenizer
returned a false AR-only token `326`, because a `\d` boundary with a `(?<![\w/-])` lookbehind cannot see the
start of a number carrying an Arabic joining prefix — `و1,326` is read as `326`. **That is ruling #175
exactly, met in this run's own tooling**, and it is the same hole this run's morning content run recorded in
`qa_annotation_figures` licence (a). The count above is from a boundary-free tokenizer.

---

## 2. RETURN 1 — the title-channel claim is false twice over, and the true claim is sharper

Both bodies ended on this sentence: *the address says `Parents-Survey`, the English `<title>` says
`Abu Dhabi Parent Survey`, and the page's own first heading says neither* — it reads *Your Voice Shapes the
Future of Education*.

**Read from the served markup, the page's heading elements are, in source order:** `<h4>` *How was your
experience?* (the feedback widget), `<h1>` *Abu Dhabi Parent Survey*, `<h2>` *A Holistic Approach to
Education*, and three `<h3>`s in the footer. So:

1. **The page's first heading says exactly what the `<title>` says** — `<h1>` and `<title>` are the same
   string — which is the opposite of what the sentence asserted; and
2. **the string the sentence called the first heading is not a heading at all.** *Your Voice Shapes the
   Future of Education* is served as a 41-character text run between the breadcrumb and the 323-character
   opening paragraph, inside no heading element.

**And the measurement the sentence was reaching for is real and better than the one it made: the English
page serves its own subject's name TWO WAYS.** `<title>` and `<h1>` read `Abu Dhabi Parent Survey`,
singular; **`og:title` reads `Abu Dhabi Parents Survey`, plural**, and that is the channel every quoting
service reads. On the Arabic page the three text channels agree — «استبيان أولياء أمور طلبة أبوظبي» in
`<title>`, `<h1>` and `og:title` alike.

That is this piece's own thesis — four names for one instrument, and no document using another's — holding
**inside a single document's head**, and it is the second time in two days that an `og:` channel has
disagreed with the `<title>` of the same ADEK document: row 4's cell 6, yesterday's work at this same desk,
found `og:title` and `twitter:title` on one page carrying **another article's** title. *The class is a
property of this register, not of one page, and it is now measured on two.*

**Repaired in both bodies and in the programme-page annotation of both editions**, with the heading
inventory written in so a reader can check the negative.

### 2a. The repair's own first draft carried the defect it was repairing

This desk's first repair wrote *on the Arabic page all four of those channels carry one string*, naming the
address among them. **The Arabic page's address is `/ar-AE/Programmes-and-Initiatives/Abu-Dhabi-Parents-Survey`
— the same Latin `Abu-Dhabi-Parents-Survey` as the English one**, and it carries no Arabic string at all.
Caught by re-reading the sentence against the four URLs before the commit, and corrected to *the three text
channels*, with the shared Latin address stated.

*A gate that returns a claim for naming four things when the document has three is one sentence away from
asserting four itself. The count that was wrong in the draft was wrong in its correction, in the same
direction, for the same reason: both were written from the shape of the paragraph rather than from the
documents.*

---

## 3. RETURN 2 — two point values published for two documents that are not byte-stable

Both editions' annotations gave the 2020 news item as **133,999 bytes, 6,572 served characters** in English
and **142,060 bytes, 6,767** in Arabic. Measured at this desk on 2026-12-18:

- **the English body takes two values, 133,999 and 134,253 bytes — four readings each over eight** — with
  6,545 or 6,546 characters at the forty-character floor;
- **the Arabic takes 141,908 and 142,060 over twenty readings**, with 6,746 or 6,745.

**The two published byte figures are each one of the two values** — and they are not the same one: the
English figure is the lower value and the Arabic figure is the upper. **Neither published character count
reproduces at all**, each sitting 21 to 27 above anything measurable today.

**The cause is in the markup of both, and it was diffed rather than guessed.** Each item carries a
three-item related-news rail that **shifts by one position between requests**; in one of its rotations the
**English page serves Arabic titles and Arabic `alt` text**, and in one of the Arabic page's rotations it
**serves English ones**. The rail's titles are long enough to move the forty-character subtotal, which is
why the character counts move with the bytes.

**The finding is untouched by any of it, and that was tested rather than assumed.** Every string this piece
counts is identical in both rotations of both editions: eighteen percentages, `Parent Survey` at zero,
`school reopening survey` at one, *the aggregated parents’ survey results* at one, `Amer Al Hammadi` at one,
«استبيان أولياء الأمور» at two, «استبيان أولياء أمور طلبة أبوظبي» at zero.

**Repaired in both editions' annotations**: the span, the readings behind it, the cause, the invariance of
the counted strings, and the contrast that matters — **the two subject pages are single-valued over eight
readings each**.

*This is the row-5 gate's finding from this same run, met again twelve hours later in a different piece on
the same register: a byte count published as a point value for a body that takes more than one. There, the
draft asserted stability and the gate falsified it; here, the draft asserted nothing and published two
figures read at two different rotations. The register is the same, the class is the same, and the repair is
the same — state the measured span.*

---

## 4. What was NOT returned, and why

- **The brief's recon table carries the same two point figures** (`content-drafts/briefs/…-brief.md`, rows
  for the two news addresses). It is a dated record of a reading on 2026-12-17 and is not served. Left as
  history; this verdict is the correction, and the served annotations now carry the span.
- **The piece's claim that three of 343 addresses name the survey, and the four-document proximity control,
  rest on a sweep of all 343 that this desk did not repeat.** Re-walking 343 addresses is cell 6's work and
  the composing desk named it as such. **Not returned, and flagged below.**
- **The Arabic section order differs from the English deliberately** — *ما تقوله الصفحة* is promoted ahead of
  the measurement — and the composing desk's reason stands: the measurement's punchline is about the Arabic
  edition and lands once the page is in view. **Approved as composition, not flagged as drift.**

---

## 5. What cell 6 is owed by name

The 2026-09-06 rule binds the verifier to a run that is neither the drafter's nor this one's. Owed:

1. **The sweep of all 343 served addresses, re-run.** Three claims rest on it — three addresses naming the
   survey, four answering the proximity search, one address in two editions attributing a figure to what
   parents answered — and **no desk has repeated it**. It is the piece's only population-scale measurement
   and the only one in it that a second reading has not touched.
2. **The vaccination news item and the 90% examination item, by address.** They are the two documents the
   control section describes and **neither is in `sources[]` of either edition**; the morning run handed this
   gap up and it is still open. Either cite them or say in the body that they are described from the sweep.
3. **The `og:title` / `<title>` disagreement, re-read.** It is now load-bearing in both bodies and it was
   measured once, at this desk, today.
