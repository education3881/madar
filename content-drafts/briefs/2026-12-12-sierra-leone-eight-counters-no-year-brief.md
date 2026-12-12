# Commission — Sierra Leone, MBSSE: eight counters with no year, and fourteen documents dated twice

**Edition 09, row 3. Commissioned 2026-12-12 (Asia/Dubai) by the EVENING content run.**
**This is the THIRD row of Edition 09 and it takes the board to the founder directive's floor of three in
flight** (`content-drafts/_EDITIONS_06_10_PLAN.md`), nine days before the window opens on Monday
2026-12-21. It is the edition's **African anchor**, candidate B of the nine-candidate slate at
`content-drafts/recon/2026-12-12-ed09-slate.md`, ranked second there.

| Field | Value |
|---|---|
| Slug | `2026-12-12-sierra-leone-eight-counters-no-year` |
| Title (EN) | Eight numbers with no year, and fourteen documents dated twice |
| Title (AR) | ثمانيةُ أرقامٍ بلا سنة، وأربعَ عشرةَ وثيقةً مؤرَّخةً مرّتَين |
| Country | `Sierra Leone` |
| Region | `Africa` |
| Level | `K-12` |
| Themes | `statistics`, `access`, `government-led programs` |
| Edition tag | `edition: 9` |
| Envelope | 1,150 served body words, hard. Title <= 100 cp, dek <= 200 cp. |

**THIS IS NOT THE FIRST PIECE ON SIERRA LEONE AND THE SLATE DID NOT SAY SO. IT IS THE FOURTH, AND THE
COUNT IS DERIVED AND NOT REMEMBERED** — `grep -l '^country: Sierra Leone' web/src/content/articles/`
returns three served pieces: `2026-05-25-bo-teacher-chalk` (25 May), `2026-06-08-sierra-leone-tsc-teacher-matching`
(8 June) and `2026-08-28-sierra-leone-sleic-outcomes` (28 August). *The Iraq row of 2026-12-01 carried
"the first piece on this geography" through five artefacts before a one-line grep disproved it; that cost
is not paid twice.* **It is, however, the first piece to read this ministry's own front page**, and the
first in **106 days**.

---

## 1. The finding

**THE MINISTRY'S FRONT PAGE CARRIES EIGHT COUNTERS AND NOT ONE OF THEM CARRIES A PERIOD.** Quoted from
the served text of `https://mbsse.gov.sl/`, read direct from this runner on 2026-12-12, in the order the
page serves them:

| the figure as served | its label as served |
|---|---|
| `103000000000` | `Subsidies Paid (103 Billion Leones)` |
| `3044` | `Schools Approved` |
| `2200000` | `Pupils Served` |
| `5000` | `Teachers Recruited` |
| `69000000000` | `School Feeding (69 billion Leones)` |
| `160` | `School Inspectors Recruited` |
| `3000000000` | `School Furniture Procured (3 billion Leones)` |
| `4334` | `Teaching & Learning Materials Procured` |

**Each of the eight occurs exactly ONCE in the served text, counted.** And the absence was measured in
three channels rather than asserted from one: **no year inside any figure, no year inside any label, and
ZERO four-digit year tokens anywhere in the 295-character span that runs from the first figure to the end of the
last label** — nor `since`, nor
`as of`, nor any cumulative-or-annual marker. *The raw-byte counts are deliberately not the evidence:
`160` occurs twenty-two times in the raw bytes and once in the served text, which is #163's own shape —
an instrument counting the wrong population returns a number that means nothing.*

**AND THE SHAPE OF THE EIGHT DIVIDES CLEANLY, WHICH IS THE SECOND HALF OF THE FINDING: four are
exact-looking and four are round.** `3044` schools, `4334` materials, `160` inspectors and `5000` teachers
against `103000000000`, `69000000000`, `3000000000` and `2200000` — three rounded to the billion and one
to the hundred thousand. *A figure that is exact to the unit and a figure rounded to the billion are
different kinds of claim, and the page presents the eight in one row of identical tiles.*

**THE CONTRAST IS THE PIECE, AND IT IS ON THE SAME HOST: the fourteen documents of the ministry's policy
library are each dated TWICE, and the two channels agree in ALL FOURTEEN.** Every one of the fourteen PDF
links on that same front page answers http 200, and every one carries a `Last-Modified` header whose month
matches the month in its own WordPress upload path — fourteen for fourteen, with no exception in either
direction. Measured at this cell:

| document | bytes | upload path | `Last-Modified` |
|---|---|---|---|
| `DIGITAL_EPG_Sierra-Leone_Systems-Mapping_Exec_Sum.pdf` | 281,276 | `2020/09` | Tue, 22 Sep 2020 |
| `MBSSE_Policy-E-book-V.1.pdf` | 2,069,378 | `2021/02` | Tue, 16 Feb 2021 |
| `Radical-Inclusion-Policy.pdf` | 1,083,256 | `2021/04` | Tue, 20 Apr 2021 |
| `School-Infrastructure-and-Catchment-Area-Policy_June2021.pdf` | 1,011,016 | `2021/06` | Wed, 23 Jun 2021 |
| `Integrated-Early-Childhood-Development-Policy_June_2021.pdf` | 3,685,276 | `2021/06` | Thu, 24 Jun 2021 |
| `Sierra-Leane-National-OOSC-Strategy.pdf` | 2,196,821 | `2022/08` | Thu, 25 Aug 2022 |
| `SCHOOL-HEALTH-POLICY-2021.pdf` | 766,850 | `2022/08` | Wed, 31 Aug 2022 |
| `Sierra-Leone-Education-Sector-Plan-2022-2026_FINAL-v3rev1.pdf` | 6,094,884 | `2022/09` | Wed, 07 Sep 2022 |
| `Foundational-Learning-Exchange-FLEx-2023-Ministerial-Communique-1.pdf` | 285,557 | `2023/02` | Fri, 17 Feb 2023 |
| `2023_Comprehensive-School-Safety-Policy_vf-1.pdf` | 2,362,124 | `2023/03` | Thu, 30 Mar 2023 |
| `Basic-and-Senior-Secondary-Education-Act-2023-.pdf` | 576,517 | `2023/06` | Fri, 09 Jun 2023 |
| `Annual-School-Census-Report_2022.pdf` | 2,901,494 | `2023/07` | Wed, 05 Jul 2023 |
| `ESCP_-SL-Free-Education_AF2_CLEAN-1.pdf` | 877,038 | `2023/07` | Tue, 11 Jul 2023 |
| `SEP_-SL-Free-Education_AF2_2023.pdf` | 1,237,256 | `2023/07` | Tue, 11 Jul 2023 |

**Fourteen documents, 25,428,743 bytes, all 200, oldest 22 September 2020 and newest 11 July 2023 — which
is 1,250 days before this commission.** *So the register dates what it ARCHIVES, in two channels that
agree, and does not date what it ADVERTISES, in any channel at all. That is one organisation's two
habits, measured on one host on one day, and it is a finding rather than a complaint.*

**ONE SMALL EXACT THING, OF THE CLASS THE ICFES ROW REPORTED IN ITS THREE-DIGIT YEARS:** the ministry's
own out-of-school strategy is filed at `Sierra-Leane-National-OOSC-Strategy.pdf` — **the country's name
misspelt in the path of its own document.** It resolves, at 200 and 2,196,821 bytes. It is housekeeping
and is reported as housekeeping or not at all.

---

## 2. Why now

**The `Sierra-Leone-Education-Sector-Plan-2022-2026` is the newest document on that page that plans
anything, and its own named period expires in NINETEEN DAYS**, on 31 December 2026 — inside Edition 09's
window, which runs 21 to 27 December. *An edition whose last week is the last week of a national sector
plan has a why-now nobody has to manufacture.* The three 2023 documents that postdate it are a census of
2022, an Act, and two Free Education project papers; **none of them is a plan.**

**AND THE PLAN SAYS ITS OWN PERIOD ON ITS OWN COVER, IN THE LARGEST TYPE IN THE FILE — read at this cell
rather than inferred from the file name.** The 6,094,884-byte document is `%PDF-1.7` with 171 inflatable
streams, and **the cover page's content stream is 621 bytes holding exactly TWO show-text operations**:
`Government of Sierra Leone` at **10 point** and `2022 - 2026` at **74.7043 point**, beside one form
XObject reference. The string `2022 - 2026` occurs **once in all 10,661,292 inflated bytes**. *So the
expiring period is not a convenience of the URL: it is the biggest thing printed on the document's front.*

**AND A FENCE EARNED INSIDE THIS CELL, WHICH THE DRAFTER MAY NOT CROSS: THIS DOCUMENT CANNOT BE SEARCHED
FOR A PHRASE.** `Education Sector Plan` returns **zero** occurrences in those inflated bytes, and that is
an artefact of the instrument and **not** evidence that the title is absent or an image — the file's text
lives overwhelmingly in kerned `TJ` arrays, **23,156 of them against 4,555 plain `Tj` operations**, so a
phrase is split across operands by construction (`[(Educati)-3(on)10( )-387(Se)-4(ctor)…]`). *#163 for the
seventh time, earned by this cell against its own first reading, which had been about to report that the
plan's title is not text.* **No claim about the presence or absence of any phrase inside any of the
fourteen documents may rest on a string search of this kind.**

**And the undated counters are a why-now of the second kind: they are what a reader sees FIRST, today.**
The eight tiles sit above the fold of the ministry's own front page. Whatever period they describe, a
reader arriving on 12 December 2026 is given no way to know it, and the plan that would have supplied one
runs out this month.

---

## 3. Registers (read 2026-12-12, direct from this runner, no archive in the loop)

| Register | Status | Bytes | Served text |
|---|---|---|---|
| `https://mbsse.gov.sl/` | 200 | **308,758** | **9,377 chars** |
| the fourteen library PDFs, by HEAD | 200 × 14 | 25,428,743 total | n/a |

**TWO RULERS DISAGREE AND BOTH ARE DECLARED, WHICH IS THE COLOMBIA ROW'S LESSON APPLIED AT COMMISSION
RATHER THAN AT A GATE.** This morning's slate read the same front page at **308,742 bytes and 9,389
characters**; this cell reads **308,758 and 9,377** — a sixteen-byte move and a twelve-character
difference between two readings hours apart. *A byte length is a property of the fetch and a character
count of served text is a property of the reader as well as of the document.* **The drafter must name the
ruler for any character count it prints, and must not present either reading as the document's own.**

**THE EIGHTH LABEL EXISTS IN TWO READINGS AND THE DRAFTER MUST CHOOSE ONE AND SAY SO:** the raw bytes
carry `Teaching &amp; Learning Materials Procured` and the served text carries
`Teaching & Learning Materials Procured`. **Zero occurrences of the ampersand form in the raw bytes and
zero of the entity form in the served text**, counted both ways. The table above quotes the SERVED TEXT.
*This is the tag-stripped-reading class the Fe y Alegría row met at its Arabic gate today, arriving at
commission in a form where it is cheap — one sentence, declared.*

---

## 4. Rulings binding this piece

1. **The Editor's standing condition is MET WITH NO CAVEAT, AND THE SLATE'S FENCE IS DISSOLVED RATHER
   THAN EASED.** The slate fenced this candidate on the Mongolia condition, reporting that the register
   names `Honorable Minister, Dr David Sengeh` only inside an undated news item whose dated siblings read
   `January 26, 2024` and `July 5, 2023`. **That is true of that string and the page answers the question
   613 characters further on in the served text — measured, having first been written here as 1,400 off
   the width of a context window — in its own welcome block:**
   `Hon. Conrad Sackey, heads the Ministry and provides political leadership in delivering the Government's
   Free Quality School Education to all children in Sierra Leone.` **Present tense, named human, with his
   function, on a live non-OECD register read direct.** The same page reads
   `Minister Conrad Sackey vows to consolidate and accelerate gains made by his predecessor, Dr. Moinina
   David Sengeh`, **so the register itself dates Sengeh as the FORMER minister.**
   *An instrument scoped to one name reported an absence that a second name fifteen hundred characters
   away contradicts — #163 for the sixth time, and the second today.* **The drafter may write that
   Mr Sackey heads the ministry, quoting the register's own verb; it may NOT write that Dr Sengeh is the
   minister, and it may not date the news item that names him.**
2. **#86 clause 1 as amended by #134: no gender is read off any name.** `Hon.` and `Mr. Sackey` are the
   register's own forms and are the only ones used. No pronoun is applied to any person the register does
   not gender.
3. **#57 / #70, and this brief has already paid it once:** the Sierra Leone coverage count above is
   derived by grep, and the fourteen-document library is counted from the page's own hrefs. **Any count
   this piece prints is counted against the population the PAGE has.**
4. **#114: a figure printed only in an annotation is a published figure.** The fourteen-row table above
   belongs in the body if the piece leans on it and in the annotation with its reason if it does not. The
   drafter chooses; it may not sit in both channels disagreeing.
5. **A figure is cited with its scale, its year and its comparison group, or it is not cited.** This
   piece's subject IS that rule, pointed at somebody else's shop window, and the discipline therefore
   binds doubly: **the piece may not infer a period for any of the eight**, may not convert Leones to any
   other currency, and may not describe any of the eight as annual, cumulative or current. *What it
   reports is what the eight figures do and do not say.*
6. **No accusation.** The ministry is not said to be hiding anything, and the absence of a period is not
   called misleading. The register's two habits are reported as two habits.
7. **The 2026-11-29 binding: the rails name SHIPPED slugs only.** All four below are approved in both
   editions.

---

## 5. Rails (`related:`), derived from disk 2026-12-12 at this cell

| Target | Approved | Its rails | Room | Held-row demand |
|---|---|---|---|---|
| `2026-05-25-bo-teacher-chalk` | both editions | 4 | **2** | **0** |
| `2026-06-08-sierra-leone-tsc-teacher-matching` | both editions | 6 | **0** | 0 |
| `2026-08-28-sierra-leone-sleic-outcomes` | both editions | 6 | **0** | 0 |
| `2026-07-07-yemen-teacher-pay-continuity` | both editions | 3 | **3** | **0** |

**Three of the four are the corpus's own Sierra Leone pieces, which is why this row exists in this
edition** — and `2026-08-28-sierra-leone-sleic-outcomes`, *The country that paid what the measurement
said*, is the exact counterpart: that piece is about this government acting on a figure, and this one is
about eight figures with no period.

**TWO OF THE FOUR ARE AT THE CAP OF SIX AND WILL BE DECLINED AT CELL 8. That is free bookkeeping and not
a defect.** The reciprocal capacity is **five slots across two targets**, `bo-teacher-chalk` at 2 and
`yemen-teacher-pay-continuity` at 3, and **neither is named by any of the thirteen held rows on the board
today**, re-counted at this cell from disk over both editions. *The inbound limb's minimum is one; this
row arrives with five, which is the widest margin any row of this edition has.*

**AND THE WHOLE BOARD WAS MEASURED WHILE COUNTING THIS ROW'S FOUR, BECAUSE A RAIL CAP IS A PROPERTY OF THE
BOARD ON THE DAY: ELEVEN held rows — nine in the collection and the two Edition 09 rows still in
`content-drafts/drafts/` — and EVERY ONE OF THE ELEVEN HAS AT LEAST ONE TARGET WITH ROOM.** The tightest
are `2026-12-10-peru-umc-named-and-refused` and `2026-12-07-china-preschool-records-thirteen-grounds`,
which have one and two respectively; the widest is
`2026-12-11-dominican-republic-three-sittings-two-years-no-aplica` with six. No target is oversubscribed:
`2026-07-07-chile-simce-return` is wanted by three rows and has room three, and every other contended
target leaves each of its claimants an alternative.

**AND THE FIRST PASS OF THAT MEASUREMENT RETURNED THIRTEEN ROWS, TWO OF THEM WITH ZERO RAILS AND
THEREFORE DOOMED TO RED `qa_body_links`'s INBOUND LIMB, AND BOTH WERE PHANTOMS.** They are stale files in
`content-drafts/drafts/` whose slugs never entered the collection:
`2026-11-14-england-ofsted-exempt-cohort.md` and `2026-11-24-abu-dhabi-irtiqaa-biennial-yield.md`. The
England piece was **served as `2026-11-12-england-ofsted-exempt-cohort`**, and the drafts directory holds
`2026-11-14-…` for the English and `2026-11-17-…-ar` for the Arabic — **three slugs for one piece** — while
the ledger's parked Abu Dhabi row is `2026-11-22-abu-dhabi-irtiqaa-biennial-yield` against a draft at
`2026-11-24-…`. *The drafts directory is not the board and a scan that treats it as the board invents
rows. Written down because this cell's own first number was wrong by two in the direction of alarm, and
because nothing in the pipeline reconciles a draft's slug against the collection's.*

---

## 6. Flip cost, measured at commission rather than left for the gate

- **`Sierra Leone` IS in `COUNTRY_AR`** — the three served pieces put it there, checked at this cell.
  **So is `Africa` in `REGION_AR`, `K-12` in `LEVEL_AR`, and `statistics`, `access` and
  `government-led programs` in `THEME_AR`.** **This row's vocabulary cost is ZERO**, which is the first
  row of this edition for which that is true: row 2 owes `Spain: 'إسبانيا'` or `qa_ar_language` reds the
  build.
- **Annotation provenance**: not measurable until a body exists. The drafter should expect the bulk of it
  in the fourteen-row table's byte lengths if that table goes in the body.
- **`<em lang=>` tags belong in the BODY and NEVER in the `sources[]` annotation.** The annotation is
  rendered as an escaped interpolation, so a tag there reaches the reader as visible angle brackets. Row
  1's Arabic edition carried 101 of them and they were stripped at its gate today. **Zero is the corpus
  convention across all 158 served and held files.**
- **No hero still or og card is owed until cell 7**, and its `<desc>` must be written against the drawing
  rather than from the brief: **six asset-prose defects in ten days**, and one of them was found at cell 3
  today on somebody else's SVG.

---

## 7. What the drafter must still decide

1. **Whether the fourteen-row table goes in the body.** It is the piece's strongest evidence and it is
   fourteen rows of three numbers. The alternative is three sentences in the body and the table in the
   annotation, which is cheaper to read and weaker to check.
2. **Whether the misspelt OOSC path is in the body at all.** It is exact, it is small, and it is the kind
   of detail that can read as point-scoring beside a finding about undated figures. Ruling 6 applies.
3. **Which of the two character-count readings, if either, the body prints.** Ruling in section 3 binds
   the DECLARATION and not the choice.
4. **Whether the Leones figures are restated with thousands separators.** The register serves
   `103000000000` with no separators at all; printing `103,000,000,000` is this desk's formatting of
   somebody else's string, and the label beside it already says `103 Billion Leones` in the register's own
   words. *A separator is a small edit to a quoted figure and the house rule prefers the source's own
   grammar.*
