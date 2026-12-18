---
title: "One index, two clocks, and a date that is mostly a release"
dek: "Abu Dhabi's education department dates every one of the 343 addresses it declares. On 55 of the 170 it declares in both languages, the two editions disagree - by a day, or by seven years."
date: 2026-12-17
country: United Arab Emirates
region: MENA
level: Both
type: curated
themes:
  - government-led programs
  - access
edition: 10
contains_composites: false
approved: false
related:
  - 2026-07-07-poland-ukrainian-students
  - 2026-07-07-rohingya-myanmar-curriculum
  - 2026-07-07-sudan-exam-continuity
  - 2026-07-07-ukraine-wartime-schooling
arabicVersion: 2026-12-17-adek-index-two-clocks-one-register
sources:
  - title: "Department of Education and Knowledge (ADEK), Abu Dhabi - the department's machine-readable index, read direct from this runner on 2026-12-17: http 200, 193,378 bytes. EVERY FIGURE IN THIS PIECE COMES OUT OF THIS ONE FILE. It carries 347 &lt;url&gt; entries naming 343 distinct addresses and not one entry lacks a &lt;lastmod&gt;. Of those entries, two are front pages - '/en' dated 2026-09-17 and '/ar-AE' dated 2026-06-29 - and the rest are 171 paths under '/en/' and 170 under '/ar-AE/', with 170 paths declared in both languages and one, '/Services', declared in English only. On 55 of the 170 shared paths the two editions declare different dates. The gaps run from 1 day to 2,535, the median absolute gap is 187 days, 40 of the 55 are 30 days or more and 26 are a year or more, and English is the newer date on 45 of the 55 against Arabic on 10. The four largest are '/Education-System/Higher-Education' at 2,535 days, '/Education-System' at 2,514, '/Get-In-Touch' at 2,500 and '/Media-Centre/News' at 2,079. The file declares 60 distinct dates over its 171 English paths and 56 over its 170 Arabic ones, the commonest being 2022-07-18 on 55 English paths and 47 Arabic, and 2019-09-18 on 9 Arabic paths and no English one. Not one path carries two different dates within one language. The three top-line figures - 347, 343 and zero undated entries - reproduce exactly the readings two other pieces of this edition took on 2026-12-16 and 2026-12-17, which is three independent desks on one file."
    url: "https://www.adek.gov.ae/sitemap.xml"
  - title: "Department of Education and Knowledge (ADEK), Abu Dhabi - the English address the index declares and the Arabic index does not, fetched from this runner on 2026-12-17. It answers http 302 in 209 bytes, titled 'Object moved', and its single link hands the reader to another host: 'https://www.tamm.abudhabi/en/abu-dhabi-government-entities/departmentofeducationandknowledge'. So the index's 171st English path serves no page of the department's own."
    url: "https://www.adek.gov.ae/en/Services"
  - title: "Department of Education and Knowledge (ADEK), Abu Dhabi - the Arabic address the index does NOT declare, fetched from this runner on 2026-12-17 under the ruling that an absence from an index is not an absent page. It answers http 302 in 212 bytes, titled 'Object moved', and hands the reader to the same other host with the Arabic locale segment: 'https://www.tamm.abudhabi/ar-AE/abu-dhabi-government-entities/departmentofeducationandknowledge'. The three bytes between 209 and 212 are the length of 'ar-AE' against 'en'. So the server treats the two languages identically here and only the DECLARATION is asymmetric."
    url: "https://www.adek.gov.ae/ar-AE/Services"
  - title: "Department of Education and Knowledge (ADEK), Abu Dhabi - the English front page, read in served text on 2026-12-17: http 200, 146,971 bytes. Its &lt;title&gt; is 'Department of Education and Knowledge', the institution's own name. Its served prose carries FIVE four-digit years, counted at the Arabic Editor's gate on 2026-12-18 from a second fetch: four news datelines in the front page's own news strip - '10 Dec 2026', '08 Dec 2026', '11 Nov 2026', '23 Oct 2026' - and a copyright line, '© 2026 Abu Dhabi Government. All rights reserved', with no full stop after 'reserved' in the served text. None of the five is a date of the page: four are the dates of four articles and the fifth is the government's copyright year. The drafting cell reported the copyright year as the only one, and the correction is recorded here rather than smoothed. This page is not byte-stable: EIGHTEEN readings across two days have returned 146,969, 146,971 and 146,972 - three distinct lengths inside a span of three bytes, five of them taken minutes apart at the Arabic Editor's gate on 2026-12-18 and eleven more at the Verifier's cell the same day, which returned 146,972 on ten of its eleven and 146,971 on one. THE CAUSE WAS LOCATED AT THE VERIFIER'S CELL AND IT IS WHITESPACE INSIDE AN ATTRIBUTE: two fetches of the Arabic twin taken two seconds apart differ in exactly three of their 531 class attributes, and each of the three differs only by a TRAILING SPACE - 'nav-item' against 'nav-item ', 'no-icon nav-link' against 'no-icon nav-link ', 'nav-item active' against 'nav-item active ' - which is the whole of the three-byte difference, while the served text of the two fetches is IDENTICAL at 3,497 characters. So the variation is a property of the markup and not of anything a reader reads, and nothing in this piece rests on it, its subject being a different field."
    url: "https://www.adek.gov.ae/en/"
  - title: "Department of Education and Knowledge (ADEK), Abu Dhabi - the Arabic front page, read in served text on 2026-12-17: http 200, 152,252 bytes. Its &lt;title&gt; is «الرئيسية» - 'Home' - which is a position and not an institution, where the English front page's title is the institution's name. Its served prose carries SIX four-digit years, counted at the Arabic Editor's gate on 2026-12-18: 2030 inside the phrase for Abu Dhabi's economic vision, four news datelines in its own news strip, and a copyright line, '© 2026 حكومة أبوظبي جميع الحقوق محفوظة' - so the drafting cell's reading that this page carries no copyright year at all is WRONG and the asymmetry it reported does not exist. So neither front page carries a date of itself that a reader can see, both print the same government copyright year, and the index dates them eighty days apart. This page is not byte-stable either: EIGHTEEN readings across two days have returned 152,250, 152,252 and 152,253, three distinct lengths inside a span of three bytes, eleven of them taken at the Verifier's cell on 2026-12-18 and returning all three of those values. THIS IS THE DOCUMENT THE CAUSE WAS LOCATED ON: two fetches taken two seconds apart differ in exactly three of their 531 class attributes, every difference a single TRAILING SPACE, and their served text is IDENTICAL at 3,497 characters. So both front pages vary by a few bytes between reads, the variation is whitespace inside attributes rather than any change of content, and the index this piece's every figure comes out of returned 193,378 bytes on all five readings taken across the two days."
    url: "https://www.adek.gov.ae/ar-AE/"
  - title: "Department of Education and Knowledge (ADEK), Abu Dhabi - the department's own Our Leadership page, both editions read in served text on 2026-12-18 directly from this runner at the Editor's cell, with a browser-shaped user agent and no archive in the loop. English http 200, 128,054 bytes; Arabic http 200, 129,695 bytes. ADDED AT CELL 3 AND THE REASON IS THE TEST THAT ASKED FOR IT: the draft named no human at all, and the repair was a READING rather than a rewording, because a name carried in from the commissioning cell would have been the decorative use Test 2 forbids. THE EDITOR'S STANDING CONDITION IS MET WITH NO CAVEAT AND IN BOTH LANGUAGES: each edition names two people with their posts in the present tense, counted on each page - 'HE Mohamed Taj Eddine Ahmed Alqadi' with 'Chairman of the Department of Education and Knowledge' and 'HE Mubarak Hamad Al Mheiri' with 'Undersecretary of the Department of Education and Knowledge', one occurrence each in the English; «معالي محمد تاج الدين أحمد القاضي» with «رئيس دائرة التعليم والمعرفة» and «سعادة مبارك حمد المهيري» with «وكيل دائرة التعليم والمعرفة», one occurrence each in the Arabic. THE HONORIFICS ARE THE REGISTER'S OWN AND THEY DIFFER BETWEEN THE TWO MEN IN ARABIC AND NOT IN ENGLISH - «معالي» for the chairman and «سعادة» for the undersecretary, against 'HE' for both - and #86 clause 1 is satisfied from the register's own gendered forms with no gender read off any name. AND THE ARABIC GATE SEPARATED THE HONORIFIC FROM THE FURNITURE BEFORE THE ASYMMETRY ENTERED THE BODY: «سعادة» occurs TWICE in that page's served text and only ONE occurrence is an honorific, the other being the word for happiness inside the navigation item «ميثاق سعادة المتعاملين», the customer happiness charter, which the English navigation carries in English. Counted at the Arabic Editor's gate on 2026-12-18 from its own fetch: one honorific per man per page in both editions. THIS CELL'S OWN FIRST READING OF THE ARABIC PAGE WAS WRONG AND IS RECORDED RATHER THAN SMOOTHED: a line-based extractor keyed on the honorific «سعادة» returned ONE name and this desk's first conclusion was that the Arabic page omits the chairman - a two-editions divergence of the same shape as this piece's own subject, and false. The chairman is on it, under the other honorific, which the extractor was not looking for. Checked by counting the name and the post directly before the absence was believed. IT IS CITED FOR TWO THINGS: that the department names in public and in the present tense who is answerable for this register, and that the index declares this very page at 2026-07-01 in English against 2026-01-26 in Arabic, 156 days apart, which is why the people on it are load-bearing and not ornamental. No view is attributed to either man and neither was asked anything."
    url: "https://www.adek.gov.ae/en/About/Our-Leadership"
---

Abu Dhabi's Department of Education and Knowledge publishes a machine-readable index of its own site, and
every entry in it carries a date. Read direct on 17 December 2026, the file answers `http 200` in 193,378
bytes.

Before any count, the population. The index holds **347 entries** naming **343 distinct addresses**, and
**not one entry lacks a date**. Four addresses are declared twice — two news items, each declared once in
each language, which is exactly the 347 against 343. Two of the entries are not paths at all but the two
front pages, `/en` and `/ar-AE`. The remaining entries are **171 paths in English and 170 in Arabic**, of
which **170 are declared in both languages.**

**On 55 of those 170, the two editions declare different dates.**

The reason to read this file today is that it is in use. Its dates run from **2019-04-23** to
**2026-12-10**, seven days before the reading of 17 December, and **four entries carry that date** — **two
news items, each declared once in each language, and both pairs agree exactly.** The file was fetched again
on **18 December** and the newest declaration had not moved: the same `2026-12-10`, the same four entries,
the same two news items. **The index itself returned 193,378 bytes on every one of five readings across the
two days**, which is the stability every figure in this piece rests on and which its two front pages do not
have. So the 2019 dates beside Arabic pages are not the residue of an abandoned index: they sit in a file
that was still adding dated entries a week before it was read.

## The one-row difference is the front door

Two of this publication's own readings of this file disagree — a working note for this piece recorded *56 of
171*, a piece published on 16 December recorded *55 of 170* — and neither is a slip. **Count the two front
pages as paths and it is 56 of 171, because their dates disagree too: `/en` at 2026-09-17 against `/ar-AE` at
2026-06-29, eighty days apart. Treat a front page as a front page and it is 55 of 170**, which is the reading
used here and is stated with its population attached.

## The 171st English path has no Arabic entry, and it is a section

The one path declared in English and not in Arabic is **`/en/Services`** — not a news item, not a policy
document, but one of the department's own sections.

**An absence from an index is not an absent page, so both addresses were fetched.** `/en/Services` answers
**`http 302` in 209 bytes**, titled *Object moved*, and its single link sends the reader to **another host
entirely**: `tamm.abudhabi`, the Abu Dhabi government's services portal. And `/ar-AE/Services`, which the
index does not declare, **answers the same way** — `302` in 212 bytes, to the same address with the Arabic
locale segment in it. The three bytes between the two responses are the length of `ar-AE` against `en`.

**So the server treats the two languages identically and only the declaration is asymmetric.** The Arabic
edition does not lack the section. The Arabic index lacks the entry — and the English entry it does carry
points at no page of the department's own.

## The shape of the 55

| | days |
|---|---:|
| smallest disagreement | 1 |
| median absolute gap | 187 |
| largest | 2,535 |
| 30 days or more | 40 of 55 |
| a year or more | 26 of 55 |

The median is a median and the maximum is a maximum, and neither is typical of anything: with gaps running
from one day to seven years, the spread is the finding.

**The direction is lopsided. English carries the newer date on 45 of the 55 and Arabic on 10.**

## The four deepest disagreements are the doors

| path | English | Arabic | gap |
|---|---|---|---:|
| `/Education-System/Higher-Education` | 2026-06-29 | 2019-07-21 | 2,535 days |
| `/Education-System` | 2026-08-06 | 2019-09-18 | 2,514 days |
| `/Get-In-Touch` | 2026-07-23 | 2019-09-18 | 2,500 days |
| `/Media-Centre/News` | 2024-12-31 | 2019-04-23 | 2,079 days |

These are sections rather than articles: the education system, higher education, the contact page, and the
news index itself. **The deepest disagreements in this file are not about any one story. They are about the
doors.**

Below them the list continues in the same register — private schools at 1,907 days, the programmes and
initiatives section at 1,895, public tenders at 1,342 — with one further measured path between the second
and the third that this piece leaves to another row, its subject being that row's and not this one's.

**One of the 55 is the page that says who is answerable for the register.**
`/About/Our-Leadership` is declared at **2026-07-01** in English and **2026-01-26** in Arabic, 156 days
apart. The page names two people with their posts, in the present tense and in both languages: **HE Mohamed
Taj Eddine Ahmed Alqadi**, *Chairman of the Department of Education and Knowledge*, and **HE Mubarak Hamad
Al Mheiri**, *Undersecretary* — «معالي محمد تاج الدين أحمد القاضي»، *رئيس دائرة التعليم والمعرفة*،
و«سعادة مبارك حمد المهيري»، *وكيل دائرة التعليم والمعرفة*. Both editions of that page name both men; it is
the index's two entries for it that differ. Nothing here is attributed to either, and neither was asked
anything.

**And the two editions of that page do not use one form of address.** The Arabic writes «معالي» before the
chairman and «سعادة» before the undersecretary; the English writes **HE** before both. Counted in served
text, each honorific is attached once to each man — and **the Arabic page's two occurrences of «سعادة» are
not two honorifics.** The one that is not an honorific at all is the word *happiness*, inside the navigation
item for the customer happiness charter, which the English navigation carries in English; **it stands
BEFORE the undersecretary's, not after it**, in the served runs and in the raw bytes alike. *Separating that
occurrence out is the whole of the measurement: without it the Arabic reads as two of one honorific.* And
the population has to be named, because the raw markup of those two pages holds more of all three strings
than their served text does — «معالي» once, «سعادة» **three** times and **HE five** times, the extra
occurrences being `title` and `alt` attributes, every one of them naming one of the same two men or the same
navigation item. Nothing follows from any of this about
either man. It is one more place where the Arabic edition of this register makes a distinction the English
does not.

## And the ten where Arabic is the newer date are almost one thing

**Seven of the ten sit under `/Media-Centre/Public-Holidays`** — the section page and six holiday pages,
every one of them dated 29 or 30 April or 5 May 2019 in English against 5 or 27 May 2019 in Arabic, gaps of
5 to 28 days.

The other three are a 2019 news item at **75 days**, the national qualification framework page at **377**,
and a 2019 item on the establishment of a research authority whose Arabic entry reads 2022-07-18, **978
days**.

So *Arabic is newer* is, outside those three, a three-week artefact of one month in 2019, while *English is
newer* reaches seven years on the department's own section pages.

## The disagreement does not cluster, and the instrument that said it might had four rows

The four deepest gaps are all top-level pages, which looks like a pattern. Grouped by first path segment
over all 170 shared paths, it is not one:

| section | shared | disagree | rate |
|---|---:|---:|---:|
| `Media-Centre` | 121 | 29 | 24% |
| `Education-System` | 23 | 12 | 52% |
| `Programmes-and-Initiatives` | 6 | 2 | 33% |
| `Services` | 6 | 2 | 33% |
| `About` | 3 | 2 | 67% |

**The largest count is Media-Centre's 29 and the highest rate on any denominator above three is
Education-System's 12 of 23.** Eleven further segments hold exactly one shared path each, and **eight of the
eleven disagree** — which is eight rows, not a rate.

**The four extremes being top-level pages is a fact about the extremes and not about the distribution.** The
hypothesis was formed from four rows and measured over 170.

## What the date actually is, and it is mostly a release

A reader meeting *2019* beside an Arabic page will read it as that page's history. The file does not support
that reading, and the reason is in the file.

Across **171 English paths the index declares 60 distinct dates, and across 170 Arabic paths it declares
56.** One date, **2022-07-18, carries 55 English paths and 47 Arabic** — close to a third of each edition.
The Arabic `2019-09-18` that appears beside three of the four deepest gaps **covers 9 Arabic paths** and no
English one.

**So a date in this file is substantially a release marker rather than a per-page history**, and a seven-year
gap is a gap between two releases. That is a smaller claim than the one the numbers invite and it is the one
the file will carry.

## Two things that could have made the whole finding an artefact, and did not

**Not one path carries two different dates within one language.** The four addresses declared twice are the
two news items, one entry per language each, and neither duplicate disagrees with itself. So the 55 are a
disagreement between editions and never between two entries for one page.

And the two front pages, whose entries differ by eighty days, **carry no date of themselves that a reader can
see.** Each carries five or six four-digit years in its served prose and not one of them is a date of the page:
**four news datelines and a copyright year in each**, the Arabic adding `2030` inside the phrase for the
emirate's economic vision. **The two footers agree** — `© 2026 Abu Dhabi Government` and
`© 2026 حكومة أبوظبي` — so the copyright year is the one thing about themselves both pages do
print, and it is the government's year rather than the page's. *They do not even title themselves the same kind of thing: the English
`<title>` is the institution's name and the Arabic is «الرئيسية» — Home.*

## What this is, and what it is not

**A `<lastmod>` is a statement about a file and not about a translation.** This piece does not say that any
Arabic page is seven years old, that it has not been updated since 2019, or that its content is stale. It
says the index declares those dates, which is a thing the index does and anyone can check.

It does not say why. Not neglect, not resourcing, not a migration, not a content-management system. The
register does not explain itself and the department was not asked.

And it makes no claim about any one page's contents. Two other pieces in this edition read individual
documents on this register; this one reads the field those documents are indexed by, and nothing else.

What is left is narrow and is enough. **One department, one index, every address dated. Of the 170 addresses
it declares in both languages, 55 carry two different dates, the gap running from a single day to 2,535, with
English the newer in 45 of them. The deepest four are the section pages rather than the articles. And the
date itself is mostly a release marker, so the seven years are seven years between two releases — which is
both less than it looks and exactly what the file says.**

---

## Hand-off for cell 3 (the Editor's five-test verdict)

`dek: 187/200 · title: 58/100 (code points)` — **counted, not shortened by eye**, which is the hand-off
rule this edition earned yesterday when row 4’s cell 2 wrote a 223 dek and then a 215 replacement, both over
the cap. **Body 1,450 words**, inside the house’s 1,300 to 1,550. **Five source entries, every one read
direct from this runner on 2026-12-17** — one `http 200` and two `http 302` and two more `http 200` — and
**every tag named inside `sources[]` is written `&lt;…&gt;` at the cell that wrote it** (ruling 7), with the
body’s tag names in code spans. *Row 2 of this edition discovered at cell 7 that a code span reproducing a
full anchor leaks its `href` into the served bytes and reds `qa_chrome_links`; the tags named in this body
are `&lt;title&gt;`, `&lt;url&gt;`, `&lt;loc&gt;` and `&lt;lastmod&gt;`, none of which carries an attribute, and
no anchor is reproduced anywhere.*

**RULINGS 4, 5 AND 8 ARE THE THREE THIS DRAFT TOUCHED, AND IT STAYED INSIDE ALL THREE.**

- **Ruling 4, the boundary with row 4.** This body names neither Al Saff Al Emirati address, no `og:title`,
  no mis-promised slug, and makes no claim about any news article's contents. The one place the two pieces
  could have met is the thirty-day gap on the shorter slug, **which row 4 owns and this body does not
  print.** Checked by searching the body: `Saff` occurs zero times.
- **Ruling 5, the boundary with row 2.** The three top-line figures are cited as a reproduction and the
  scaffolding finding is not re-told: `NurseriesTest` occurs zero times in this body. `/500` appears in the
  measured gap list at 1,861 days and **is not printed in the body at all**, because reporting it would
  invite the error-page reading that is row 2's subject.
- **Ruling 8, the two fetches.** Performed at this cell and both reported: `302` and `302`, 209 bytes and
  212, to another host in both languages. **The finding narrowed exactly as the brief predicted it might** —
  from *a section the Arabic does not have* to *an entry the Arabic index does not declare* — and the old
  working title is retired, as the brief required.

**THREE FIGURES IN THE BRIEF WERE CORRECTED BY RE-DERIVING THEM AND ONE WAS CONFIRMED AGAINST A THIRD
READING.**

1. The brief says **eight** of the ten Arabic-newer cases are public-holiday pages. **Seven are.** The
   eighth it counted is a news item, `/Media-Centre/News/ADEK-36-per-cent-increase-in-student-pa…`, English
   2019-05-16 against Arabic 2019-07-30 — **75 days, which is outside the 5-to-28-day holiday band it was
   grouped into.** So the cases that are not holiday pages are **three**, not two.
2. The brief says **eight single-page utility paths** disagree at 100% on a denominator of one each.
   Measured: **eleven** segments hold exactly one shared path and **eight of the eleven disagree** — the
   other three agree. *The eight is right and its denominator is eleven, which is the difference between a
   count and a rate.*
3. Every other figure reproduced to the digit: 347, 343, zero undated, 171, 170, 170, 55, 1 / 187 / 2,535,
   40, 26, 45 and 10, the four deepest gaps, 60 and 56 distinct dates, 2022-07-18 at 55 and 47, and
   2019-09-18 at 9 Arabic and 0 English.

**OPEN QUESTION 3's SECOND HALF IS ANSWERED AND IS IN THE BODY:** neither front page carries a date of itself
that a reader can see, and the two are titled different kinds of thing.

**ONE THING FOR THE EDITOR TO RULE ON.** The two front pages were read at this cell at **146,971** and
**152,252** bytes, and cell 1 read them at **146,972** and **152,250**. One byte and two bytes, same day,
same runner. The annotation reports both readings and explains neither. *A document that is not byte-stable
across two reads in one day is worth a sentence somewhere, and this piece's subject is a different field, so
it is left as a recorded observation rather than made into a claim.*
