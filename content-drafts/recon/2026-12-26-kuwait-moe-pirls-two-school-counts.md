# Recon — Kuwait's Ministry of Education register, read for PIRLS 2026

**Read at this desk on 2026-12-26 (Asia/Dubai) by the FIRST CONTENT RUN of the Dubai day, directly from
this runner, with no archive and no third-party summary in the loop.** Every figure below was produced by a
command on this machine today. The host is `www.moe.edu.kw`; the apex `moe.edu.kw` answers identically at
246,448 bytes with no redirect in either direction.

**Why this register was opened at all.** The 2026-12-02 GCC piece recorded, from this same register, that
Kuwait joined the IEA in 1995 as the first Arab country to sit TIMSS and *"had PIRLS 2026 running in a
girls' school from 23 November to 3 December 2026"*. That window closed **23 days ago**. The question this
recon asked is the only one a register can answer about its own announcement: what does it say now.

## Reachability and the controls, run before anything was read for content

| | measured 2026-12-26 |
|---|---|
| `https://www.moe.edu.kw/` | **200, 246,448 bytes** |
| `https://moe.edu.kw/` (apex) | **200, 246,448 bytes**, no redirect either way |
| `/robots.txt` | **200, 536 bytes.** `User-agent: *`, `Allow: /`, five `Allow:` paths, six `Disallow:`, `Crawl-delay: 1`, and **one `Sitemap:` line naming `https://www.moe.edu.kw/sitemap.xml`** |
| `/sitemap.xml` | **200, 6,650 bytes**, byte-stable across **three** reads at **one identical SHA-256** |
| a path that does not exist (`/Pages/ThisPageDoesNotExistMadar`) | **404, 68,053 bytes** — **so on this register a status code DOES separate a hit from a miss**, which is the exact opposite of the Sierra Leonean register this desk read yesterday and is the control that lets a reachability claim here rest on the code |
| no `User-Agent` sent | **200, 75,250 bytes** — not refused, unlike `alwaleedphilanthropies.org`, which answers 403 |
| `Crawl-delay: 1` | honoured: every fetch in this recon was issued singly |

**The one page that is not byte-identical across reads is explained rather than reported as instability.**
`/Pages/pirls` answers 200 at **75,250 bytes** twice with **two different digests**, and the difference is
**129 characters in one place**: the `value` of a hidden `__RequestVerificationToken` input, an ASP.NET
anti-forgery token of fixed length. Every other character of the two documents is identical. *A digest that
moves is not a document that moves until the moving bytes have been found.*

## FINDING 1 — the sitemap carries no `<lastmod>`, and the only occurrence of the word in the file is the comment telling its maintainer to write one

The file's own opening comment, quoted in full:

> `Sitemap for the Ministry of Education Kuwait public website.`
> `Generated from the application's MVC route table.`
> `Update <lastmod> when significant content changes.`
> `Reference: https://www.sitemaps.org/protocol.html`

Counted on the file's own elements and not on a string search of the whole text, which the comment would
otherwise pollute:

| element | raw bytes | comments stripped |
|---|---|---|
| `<url>` | 43 | **42** |
| `<loc>` | 43 | **42** |
| `<changefreq>` | 43 | **42** |
| `<priority>` | 43 | **42** |
| `<lastmod>` | 1 | **0** |

**CORRECTED AT THE EDITORIAL GATE ON THE SAME DAY, AND THE CORRECTION IS THIS RECON'S OWN STATED METHOD
FAILING ON ITS OWN TERMS.** The paragraph above says the count was taken on the elements and not on a
string search *which the comment would otherwise pollute* — and the count that produced the four 43s was
taken over the raw bytes, where **a complete `<url>` block for `/Diagram/OrganizationalChartHerarchy` sits
inside an HTML comment**, under the ministry's own line `<!-- ============ Diagram (temporarily disabled)
============ -->`. So the instrument knew the comment could pollute a *string* count and did not ask
whether it could pollute an *element* count. **A comment can hold an element.** The live file holds 42
blocks. *#163's family and the Iraq lesson at one more remove: the instrument that produced the 43 was an
element count that did not know what a live element was, exactly as the 87th-of-91 was a row count that
did not know what a row was.*

**AND THE RE-COUNT FOUND A SECOND THING NOBODY HAD ASKED FOR: the 42 live blocks declare only 41 DISTINCT
paths, because `/Pages/eLibrary` is declared TWICE, in two separate `<url>` blocks.** An index generated
from a route table can hold one route twice, and this one does.

**With comments stripped, the string `lastmod` occurs ZERO times in the file.** With comments kept it
occurs exactly once, inside the instruction. **And the comment states the file's own provenance: it is
generated from the application's route table** — an index of the routes the application can serve, not of
the documents it holds.

## FINDING 2 — one sample, two school counts, from the same ministry on the same register

| the register's own page | what it states |
|---|---|
| `/Pages/pirls`, the ministry's programme page for PIRLS 2026 | «وفي دورة عام 2026م ستطبق إلكترونياً في جميع الدول المشاركة، والبالغ عددها أكثر من 55 دولة، من بينها دولة الكويت، حيث ستشارك دولة الكويت ب**178** مدرسة تم اختيارها من أصل **449** مدرسة مؤهلة وفق معايير دولية معتمدة لضمان تمثيل عادل للنظام التعليمي.» |
| `/News/AllNews`, the ministry's news item of 23 November 2026 | «وأوضحت الوزارة أن إجمالي العينة المشاركة في دراسة «بيرلز 2026» بدولة الكويت يبلغ نحو **5,620** طالبًا وطالبة، موزعين على **173** مدرسة، تشمل **108** مدارس حكومية في مختلف المناطق التعليمية، و**24** مدرسة عربية خاصة، و**24** مدرسة هندية وباكستانية، إضافة إلى **17** مدرسة أمريكية وبريطانية وثنائية اللغة.» |

**EVERY SPAN IN THE TABLE ABOVE IS THE REGISTER'S OWN ARABIC AND IS QUOTED IN ARABIC.** This register
publishes in Arabic only; the English wording anywhere in this recon is **this desk's rendering and is not a
quotation**, and the brief forbids the draft from presenting any rendering as one.

**108 + 24 + 24 + 17 = 173**, so the news item's own itemisation sums to the news item's own total, and the
programme page's figure is **five schools higher**. Neither page mentions the other's number. *This desk
performs no arithmetic beyond checking that the itemisation sums to its own total, and names neither figure
as the sample's size.*

## FINDING 3 — the programme page is written entirely in the future tense, 23 days after the administration window closed

`/Pages/pirls` writes «ستطبق إلكترونياً في جميع الدول المشاركة» and «ستشارك دولة الكويت ب178 مدرسة» — the
prefix «س» on both verbs is the Arabic future, printed by the register. The ministry's own news channel says the
second phase of administration **started on the morning of Monday 23 November 2026** at Mishref Primary
School for Girls and would **continue until 3 December**. The page carries no date of its own.

## FINDING 4 — grade four on the programme page, grade five in the news item, and the news item explains it while the page does not

The programme page writes «وتجرى كل خمس سنوات، بهدف قياس المستوى التعليمي ومهارات الفهم القرائي لدى طلبة
**الصف الرابع**». The news item writes «ويستهدف طلبة **الصف الخامس** الابتدائي، وذلك وفق خطة التطبيق
الاستثنائية المعتمدة لدولة الكويت، وبما يتوافق مع المعايير والإجراءات الدولية المنظمة للدراسة».
**The exception is the register's own and is stated by the register**;
what the programme page does not do is mention it. *This is not a contradiction and must not be written as
one.*

## FINDING 5 — two indexes of one register, and the set difference is ONE-DIRECTIONAL after normalisation

Compared after normalising case, stripping fragments, dropping asset extensions and excluding the twelve
other hosts the human page routes to:

| | raw-byte count | live-element count |
|---|---|---|
| distinct same-host paths in `/sitemap.xml` | 42 | **41** |
| distinct same-host paths linked anywhere on `/Pages/SiteMap`, navigation included | 17 | **17** |
| in the human page and **not** in the XML | 0 | **0** |
| in the XML and **not** linked from the human page | 25 | **24**, and `/Pages/pirls` is one of them |
| in the XML and linked from **neither** the human page nor the front page | 23 | **22**, and `/Pages/pirls` is one of them |

**THE RIGHT-HAND COLUMN IS THE ONE THIS PIECE PUBLISHES, AND THE LEFT-HAND COLUMN IS WHAT THIS RECON
ORIGINALLY MEASURED.** The correction is Finding 1's and arrives with it: the commented-out
`/Diagram/OrganizationalChartHerarchy` block inflated every sitemap-side figure by one, and
`/Pages/eLibrary`'s double declaration is why 42 live blocks give 41 distinct paths. **Neither the finding
nor its direction survives or dies on the difference** — zero one way and twenty-two the other — *which is
why the correction is recorded as a correction of a number and not as a reversal of a finding.*

**Without the case normalisation the same comparison returns 37 and 38, and the 37 are false** — the
application answers both `/Pages/Statistics` and `/pages/Statistics`, and the human page writes the
lower-case spelling. *The normalisation does not make the finding; it deletes a second finding that was
never there.* This is the 2026-12-16 Alwaleed lesson met at a second register.

## FINDING 6 — a methodological trap in this register that a careless sweep would publish as a silence

**This application serves its Arabic as numeric character references.** A string search of the served bytes
of `/News/AllNews` for `بيرلز` returns **0**; the same search of the same bytes after HTML-entity decoding
returns **4**. `المرحلة الثانية` returns **0** raw and **2** decoded.

**So a keyword sweep of this register's raw bytes would report the ministry silent about the study it is
running.** The control is the one this publication already owns: run the search both ways and state the
decoding in the sentence. *An instrument's silence about a property it does not decode is not evidence that
the property is absent — #163, met at a register that encodes rather than at a parser that does not extract.*

## FINDING 7 — the statistics page's "time of update" is the time of the request, proved by a control, and the figures themselves sit behind a path `robots.txt` forbids

`/Pages/Statistics`, **http 200 at 111,803 bytes, 2,254 characters of served text, read TWICE ten minutes
apart**. It tables eight data series — schools by stage, teachers by sex, schools by region, schools by
type of education, new teachers, students by stage, students by region, students by nationality — under
three column heads the register writes itself: `البيان`, `المصدر`, `وقت التحديث`. **All eight give their
source as `مباشر من قاعدة البيانات`**, live from the database.

**THE THIRD COLUMN MOVED WITH THE REQUEST, AND IT WAS TESTED RATHER THAN SUSPECTED.** The first read
stamped all eight rows at `2026-12-26 03:06:51` or `03:06:52`; the second, ten minutes later, at
`2026-12-26 03:16:10` or `03:16:11`. **The stamps are in Kuwait's own clock (+03), three hours behind this
publication's dateline**, which is why they read as the small hours on a page fetched at 06:0x +04. *A
column headed "time of update" that advances by exactly the interval between two fetches is reporting the
fetch, not the data — and a single read of that page would have been published as a freshness claim.*

**AND THE FIGURES ARE NOT IN THE SERVED BYTES AT ALL.** The page's own markup names its series data as
`item.schoolCount` and fetches it at render time; the path it fetches from is under `/api/`, which this
ministry's `robots.txt` **disallows**. So this desk did not request it, and **the fourth of the eight
series is `schools by type of education`, which is exactly the dimension the news item itemises**. *A third
reading of Kuwait's school count exists on this register and sits in the one place this publication has
agreed not to look; the number is therefore absent from the piece rather than wrong in it, and the body
says so.*

**ONE MORE THING ON THIS PAGE AND ON `/Pages/pirls` BOTH**, recorded because it is the sort of detail that
becomes a false finding if a later run meets it cold: the site-wide footer carries a calendar widget that
opens on **`مايو 2020`** on both pages. It is furniture, it is identical on both, and **it is not evidence
of either page's age.**

**THIS IS A CANDIDATE FOR A ROW OF ITS OWN AND IS NOT A SECTION OF THE KUWAIT PIECE.** The piece cites this
page for what it does not let a reader do, in one short passage, and stops there. **A register that stamps
every statistic with the reader's own clock, sources all eight to a live database, and serves none of the
eight from a path a crawler may follow, is a finding that needs its own structure** — the standing rule
earned on 2026-12-01, when a compose-time walk of `gov.krd` became the Kurdistan row rather than a longer
section of the Iraq one. *A finding that needs its own structure is a new row, not a longer section.*

## The Editor's standing condition: MET, on the register, in the present tense

The 23 November news item names **`المهندس حمد الحمد، الوكيل المساعد للشؤون التعليمية`** — Eng. Hamad
Al-Hamad, Assistant Undersecretary for Educational Affairs — and says he visited the school to observe the
testing. **The masculine forms used for him are the register's own**, so #86 clause 1 as amended by #134 is
satisfied off printed morphemes with no determination of this desk's.

## What is NOT established, and must not be written

1. **The news listing is PAGINATED** (`pagination` twice, `page=` nine times in its markup) and this recon
   read **page 1 only**. So *no news item on this register names a first phase* is **NOT** established —
   only that none on the page read does. The one occurrence of `المرحلة الأولى` on that page belongs to an
   unrelated environmental memorandum of understanding.

   **SUPERSEDED BY CELL 2 ON THE SAME DAY, AND THE SUPERSESSION NARROWS THE FENCE RATHER THAN LIFTING IT.**
   The pagination is **client-side**: the one response holds nine `<div id="news-page-N"
   data-news-page="N">` blocks, **eight of them `hidden`**, and the fifty items — `/news/1458` to
   `/news/1507`, **fifty ids with zero gaps** — were in the bytes this recon already had. So *page 1 only*
   was a reading of the markup's own page controls and not of what the address served. **The establishable
   claim is bounded to the fifty**: none of the fifty announces a first phase, and nothing here says the
   register holds no such item. *The two literals that raised this fence read exactly like server
   pagination and are not — #163's noise half: an instrument's output is evidence about the instrument
   until somebody checks what the response actually contained.*
2. **Why either school count is what it is.** Nothing here explains the five. A sample drawn, a school
   withdrawn, a count taken at two moments — all are available and none is evidenced.
3. **Any result.** No score, no outcome and no comparison exists for PIRLS 2026 anywhere in this reading,
   and the study's own results are not due.
4. **Anything about whether the ministry intends to update the page.** Not readable in any of these bytes.
