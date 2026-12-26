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

| element | count |
|---|---|
| `<url>` | **43** |
| `<loc>` | **43** |
| `<changefreq>` | **43** |
| `<priority>` | **43** |
| `<lastmod>` | **0** |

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

| | count |
|---|---|
| distinct same-host paths in `/sitemap.xml` | **42** |
| distinct same-host paths linked anywhere on `/Pages/SiteMap`, navigation included | **17** |
| in the human page and **not** in the XML | **0** |
| in the XML and **not** linked from the human page | **25**, and `/Pages/pirls` is one of them |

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
2. **Why either school count is what it is.** Nothing here explains the five. A sample drawn, a school
   withdrawn, a count taken at two moments — all are available and none is evidenced.
3. **Any result.** No score, no outcome and no comparison exists for PIRLS 2026 anywhere in this reading,
   and the study's own results are not due.
4. **Anything about whether the ministry intends to update the page.** Not readable in any of these bytes.
