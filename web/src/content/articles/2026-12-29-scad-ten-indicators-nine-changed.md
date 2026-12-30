---
title: "Ten indicators, nine of them changed, and all of it in the part the page removes"
dek: "Abu Dhabi's statistics centre keeps ten headline education figures in a section its stylesheet hides. A rendered copy lacks it, and three readings eighteen days apart give three different tens."
date: 2026-12-29
country: United Arab Emirates
region: MENA
level: K-12
themes: [statistics, government-led programs]
type: curated
edition: 10
related:
  - 2026-11-22-abu-dhabi-irtiqaa-biennial-yield
  - 2026-12-20-adek-eleven-nurseries-seven-names
  - 2026-12-14-dubai-cares-framework-only-one-is-searchable
  - 2026-12-16-adek-five-test-pages
contains_composites: false
arabicVersion: 2026-12-29-scad-ten-indicators-nine-changed
sources:
  - title: "Statistics Centre - Abu Dhabi (SCAD) - the English edition of its education page, fetched direct from this runner THREE TIMES on 2026-12-29 (Asia/Dubai) at roughly four-minute spacing: http 200, zero redirects on every fetch, 425,654 bytes in BINARY on all three reads, sha256 of read 3 7d75779e96fc584d, 500 CRLF pairs, 7,073 characters of served text. IT SUPPLIES THE SECTION, THE STYLESHEET RULE, THE TEN CARDS, THE SUMMARY, THE LABEL AND THE THREE DIAGNOSTICS, AND NOTHING IN THIS PIECE'S ENGLISH MEASUREMENTS COMES FROM ANYWHERE ELSE. The section's opening tag reads, verbatim: '<section id=&quot;scad-ksi-ssr&quot; class=&quot;scad-ksi-ssr&quot; data-ksi-ssr=&quot;1&quot; dir=&quot;ltr&quot; aria-label=&quot;Key Statistics Indicators - Abu Dhabi&quot;>'. Its heading is 'Key Statistics Indicators - Abu Dhabi', its intro is 'Official statistics for the Emirate of Abu Dhabi, published by Statistics Centre - Abu Dhabi (SCAD).', and its summary opens 'Headline figures according to Statistics Centre - Abu Dhabi (SCAD):' and then lists FIVE of the ten. THE DOCUMENT CARRIES EXACTLY ONE CSS RULE FOR THAT SECTION AND IT IS '.scad-ksi-ssr {display:none;}' - every '.scad-ksi-ssr' rule in the document was enumerated, there is one, and no later rule re-shows it. THE POPULATION BOUNDARY IS POSITIONAL AND IS DECLARED BECAUSE ONE COUNT TURNS ON IT: the string 'class=&quot;card&quot;' occurs TEN times inside the section and ZERO times outside it, and the ten cards were enumerated by parsing the section rather than by searching the document, because a raw search of the document returns ELEVEN 'card-value' blocks and the eleventh is an unexpanded template inside a '<script>' element. The ten carry ten distinct 'data-indicator-id' attributes - 2660, 2573, 9487, 5759, 4772, 4756, 2582, 4755, 9491, 4753 - and all ten link to this register's own detail address carrying the three query parameters 'ThemeID=213', 'tab=KSI' and an 'IndicatorID' equal to that card's own id, the ampersands between them being entity-encoded in the register's markup as every well-formed href encodes them. THE THREE DIAGNOSTICS ARE SERVED OUTSIDE THE SECTION IN THREE '<div class=&quot;alert alert-warning&quot;>' blocks and are quoted in this piece with their whitespace described rather than reproduced: the first carries a line break and four spaces between 'filter' and 'publications.', so the exact served string is not printable as a single-line span, and the body says so. The visible label 'Showing 10 Indicators' occurs twice, both times outside the section. The literal 'Jan 2026' occurs 18 times. A STABILITY CLAIM IN THIS PIECE NAMES ITS CHANNEL, because the two channels disagree: the SECTION is byte-identical across all three reads at sha256 a49bb880b2fd109f, while the DOCUMENT has a different sha256 on each read - 6e1bf8a9f325b0dd, 1d5e48b075289979, 2393a4c4fa9bc702 - the differing runs being six platform fields (a Liferay auth token, a fragment uuid, a four-letter portlet id appearing twice, an unnamed-component uuid, a login-form button id, and a cache-busting timestamp on the theme's own CSS that moved between reads), none of them content."
    url: "https://www.scad.gov.ae/education"
  - title: "SCAD - the ARABIC edition of the same page, fetched direct from this runner THREE TIMES on 2026-12-29 (Asia/Dubai) by the same method: http 200, zero redirects on every fetch, 431,375 / 431,383 / 431,383 bytes in BINARY, sha256 of read 3 7c7789932445d51c, 6,733 characters of served text. CITED AS THE CONTROL FOR EVERY STRUCTURAL CLAIM AND FOR THE ARABIC WORDING. Its section opens '<section id=&quot;scad-ksi-ssr&quot; class=&quot;scad-ksi-ssr&quot; data-ksi-ssr=&quot;1&quot; dir=&quot;rtl&quot; aria-label=&quot;المؤشرات الإحصائية الرئيسية - أبوظبي&quot;>', its heading is «المؤشرات الإحصائية الرئيسية - أبوظبي», its intro «إحصاءات رسمية صادرة عن مركز الإحصاء - أبوظبي (SCAD).» and its summary opens «أبرز المؤشرات وفقاً لمركز الإحصاء - أبوظبي (SCAD):». IT CARRIES THE SAME TEN INDICATOR IDS IN THE SAME ORDER, the same ten figures and the same one CSS rule, and its section too is byte-identical across all three reads, at sha256 e0e0608505a1c22b, while its document sha256 differs on each. THE DIFFERENCES THIS PIECE REPORTS ARE THESE AND NO OTHERS: the visible label 'Showing 10 Indicators' is served IN ENGLISH on this page, twice - AND TWICE ON THE ENGLISH PAGE TOO; the literal 'Jan 2026' is served in Latin 18 times - AND 18 TIMES ON THE ENGLISH PAGE TOO. NEITHER of those two is a difference in a COUNT and the body says so in those words: both editions were counted, the counts are equal, and what differs is that one page serves the two strings in its own language and the other does not. The third difference is a difference in a count: of the three «alert alert-warning» diagnostics, the first two read «لم يتم تحديد معرف الموضوع (ThemeID) في الرابط.» with nothing after it while only the third adds «يتعذر عرض المنهجيات.», against an English edition whose three all name the collection - publications, dashboards, methodologies. A NEAR-ERROR IS DECLARED HERE BECAUSE IT WOULD HAVE REACHED THE BODY: the string «الطلاب في التعليم المدرسي» occurs SIX times on this page and not one of them is a student-count indicator - every occurrence is inside the name of the ratio indicator, «نسبة النوع بين الطلاب في التعليم المدرسي حسب المنطقة - سنوي», so a search for the characters finds six and a reading of the indicators finds none."
    url: "https://www.scad.gov.ae/ar/education"
  - title: "SCAD - the English education page RENDERED, and the same bytes rendered again with the network blocked, both at this desk on 2026-12-29 (Asia/Dubai). CITED FOR THE ONE CLAIM THAT NO FETCH CAN MAKE, AND ITS BOUNDS ARE PART OF THE CLAIM. Instrument: Google Chrome headless, flags '--headless=new --disable-gpu --no-sandbox --disable-dev-shm-usage --virtual-time-budget=20000', the post-render document taken with '--dump-dom'. READING ONE, the live address: '<section id=&quot;scad-ksi-ssr&quot;' is ABSENT from the rendered document, while '.scad-ksi-ssr {display:none;}' is still in it; a grid of the same ten indicators in the same order is present; and the figure for Secondary School Graduates by Gender reads '24.3K' where the fetched bytes read '24291', with 'Graduates in Applied Technology Schools by Gender' reading '1.3K' where the bytes read '1288'. The other eight are identical in both - 95.48, 221, 332, 718, 474, 718, 7, 718. READING TWO, THE CONTROL, which is why the first reading is reportable at all: the SAME saved bytes of read 3 were rendered from a local file with every hostname mapped away, so the page's scripts could not load, and the section IS present with all ten cards and 8,238 characters, the string '24291' is in the document and the string '24.3K' is not. WHAT THIS ESTABLISHES AND WHAT IT DOES NOT: one engine, one set of flags, one virtual-time budget, on one date, establishes that in THIS render the section is not in the document and in the control it is. It does not establish what any particular reader's browser does, what a reader with scripts disabled sees, or what any assistive technology reports, and this desk did not observe any removal happening - only that the rendered document and the fetched document differ."
    url: "https://www.scad.gov.ae/education"
  - title: "SCAD - the ARABIC education page RENDERED, at this desk on 2026-12-29 (Asia/Dubai) with the same instrument and the same flags. CITED AS THE SECOND CONTROL ON THE RENDER CLAIM, so that the finding is a property of the page and not of one language's template. '<section id=&quot;scad-ksi-ssr&quot;' is ABSENT from the rendered Arabic document, '.scad-ksi-ssr {display:none;}' is still in it, the grid carries the same ten indicators in the same order, and the same two figures are abbreviated - «24.3 ألف» where the bytes read 24291 and «1.3 ألف» where they read 1288 - which is the English rounding in Arabic words rather than a different treatment. The label 'Showing 10 Indicators' is in the rendered Arabic document too, in English, once."
    url: "https://www.scad.gov.ae/ar/education"
  - title: "The Internet Archive's Wayback Machine - its capture of SCAD's English education page taken 2026-12-12 at 09:37:22 UTC, fetched at this desk on 2026-12-29 (Asia/Dubai) with the 'id_' modifier, which returns the captured bytes without the archive's own rewriting: http 200, 426,525 bytes, sha256 f588b76ea9edb7cb. IT IS THE ONLY READING IN THIS PIECE THIS DESK DID NOT TAKE ITSELF AND IT CARRIES THE COMPARISON. That the bytes are unrewritten was checked rather than assumed: ZERO of the ten card links in the captured section point at web.archive.org, all ten carry this register's own 'ThemeID=213' address. THE STRUCTURE IS THE SAME ON BOTH DATES: the capture carries '<section id=&quot;scad-ksi-ssr&quot;' with TEN cards and 8,486 characters, the same one rule '.scad-ksi-ssr {display:none;}', the label 'Showing 10 Indicators' twice, and the same three 'No ThemeID specified in the URL' diagnostics. THE TEN INDICATORS ARE NOT: the capture's ten ids are 4391, 4392, 9492, 2671, 4394, 4393, 2582, 2574, 4389, 2978, and this desk's ten are 2660, 2573, 9487, 5759, 4772, 4756, 2582, 4755, 9491, 4753, so EXACTLY ONE id is on both dates. That one is 2582, 'Schools by Region and Sector - Annually', which the capture serves as '470 Number' at 'Reference period: 2025'. This desk read 474 at reference period 2026, and those two figures are written here WITHOUT quotation marks on purpose: they are spans of the LIVE page and are quoted in that register's own entry above, and a quotation mark in this entry is a claim about what THIS capture served. THE CHARACTER OF THE EARLIER SET IS STATED BECAUSE IT IS PART OF THE FINDING: six of the capture's ten are percentages about what people prefer, want or are willing to achieve in education, and today's ten are counts of schools, classrooms, graduates and teachers plus one ratio. NO CLAIM IS MADE ABOUT WHEN, WHY OR BY WHOM ANYTHING CHANGED, and the capture establishes what was served at one instant and nothing about the days either side of it."
    url: "https://web.archive.org/web/20261212093722id_/https://www.scad.gov.ae/education"
  - title: "The Internet Archive's availability interface, queried at this desk on 2026-12-29 (Asia/Dubai) for both editions of the page. CITED FOR TWO FACTS AND NOTHING ELSE. For the English address it returns the 2026-12-12 capture above with status 200; for the Arabic address `https://www.scad.gov.ae/ar/education` - written in code marks and NOT in quotation marks, because it is an address this desk typed into a query and not a span this register served - the closest capture it names is 2026-03-28 at 01:23:33 UTC - roughly nine months older - so no comparison of the Arabic edition across seventeen days is available to anybody, and this piece does not attempt one. AND THE FIRST REQUEST FOR THE ENGLISH CAPTURE WAS REFUSED: the archive answered http 429, 1,867 bytes, with a page explaining that the traffic had been flagged, and served the capture on a second request about half a minute later. That refusal is recorded as an observation about this desk's requests and not about the archive's holdings, and the capture's content is quoted only from the successful read."
    url: "http://archive.org/wayback/available?url=www.scad.gov.ae/education"
  - title: "SCAD - its own overview page, English edition, fetched direct from this runner on 2026-12-29 (Asia/Dubai): http 200, zero redirects, 242,540 bytes in BINARY, sha256 ad8725358d373b14, 13,844 characters of served text. CITED FOR THE MANDATE SENTENCE AND FOR THE NAME, AND FOR NOTHING ELSE IN THIS PIECE. It states the centre's responsibility in its own words: 'The Centre provides technical supervision of statistics and statistical data systems for government entities, and collects, classifies, stores, analyses, processes, archives, publishes, and protects Abu Dhabi's statistical data obtained from data sources.' It names the officer who heads the centre in the present tense, 'Abdulla Gharib Alqemzi' - ONE occurrence - above the heading 'Director General Message' and below the post 'Director General of Statistics Centre – Abu Dhabi (SCAD)', ALSO one occurrence. The page separately names 'H.E Ahmed Tamim Hisham Al Kuttab', 'Chairman of the Department of Government Enablement – Abu Dhabi', whom this piece does not name because one named officer is what the subject supports and a second would be decoration. NO CLAIM IN THIS PIECE RESTS ON ANYTHING EITHER MESSAGE SAYS ABOUT THE WEBSITE, and the Director General's message does contain such a sentence; it is deliberately not quoted, because placing it beside this piece's finding would assert a relation between a published intention and a served document that this desk has not established and cannot establish."
    url: "https://www.scad.gov.ae/overview"
  - title: "SCAD - its own overview page, ARABIC edition, fetched direct from this runner on 2026-12-29 (Asia/Dubai): http 200, zero redirects, 249,222 bytes in BINARY, sha256 f8f3ca4f0280d2d8, 11,676 characters of served text. CITED AS THE AUTHORITY FOR THE ARABIC RENDERING OF THE NAME AND THE POST, AND FOR THE GENDER DETERMINATION. The register itself pairs both in Arabic - «عبدالله غريب القمزي» (TWO occurrences, once above the message and once below it, where the English page carries the name once) and «مدير عام مركز الإحصاء – أبوظبي» - so neither is a rendering made at this desk and #101 needs no forced pairing in either edition. THE GENDER IS READ OFF A MORPHEME THE REGISTER PRINTS, per #86 clause 1 as amended by #134: the post is «مدير», the masculine form, where the feminine would be «مديرة». It is not read off the name, and the English page carries no pronoun for this officer at all - so the Arabic edition of the register is the evidence and the English edition would have forced the #86 clause 2 declination."
    url: "https://www.scad.gov.ae/ar/overview"
  - title: "SCAD - BOTH editions of the education page re-read on 2026-12-30 (Asia/Dubai) at a SECOND desk, and the English edition rendered again with the same instrument and the same control. ADDED AT THE VERIFICATION CELL, which is why the reading is a day later than the rest of this piece and is reported as its own instant rather than folded into them. English: http 200, zero redirects, 426,015 bytes on both of two reads twenty seconds apart, sha256 of read 1 10e5240eca776146. Arabic: http 200, zero redirects, 431,418 bytes, sha256 ea6bdfd42b129f0b. CITED FOR THE THIRD SET OF TEN AND FOR THE RE-RUN OF EVERY STRUCTURAL READING IN THIS PIECE. The two reads return the same ten indicator identifiers in the same order - 9492, 2630, 4394, 4393, 4389, 2974, 2582, 2944, 2943, 2878 - and exactly one of them, Schools by Region and Sector - Annually, was in the set read on 2026-12-29, where it stood at 474 Number for 2026 and here stands at 470 Number for 2025. The section carries class='card' ten times and no times outside it in both editions; two rules carry the selector .scad-ksi-ssr and only the first sets a display property; the label Showing 10 Indicators occurs twice on each page and both times outside the section; the literal Jan 2026 occurs ONCE on each page against eighteen on 2026-12-29; the ten card links all supply ThemeID=213; the summary names five of the ten and opens Headline figures according to; the first of the three warning blocks carries a line break and four spaces between filter and publications., reproducing that reading exactly. The REGISTER'S OWN COMMENT above the second rule is quoted in the body from these bytes. Rendered with Google Chrome headless, flags --headless=new --disable-gpu --no-sandbox --virtual-time-budget=25000: no element carrying id='scad-ksi-ssr' is in the rendered document while the display:none rule still is, and the container the register's comment names is present. Control: the same saved bytes rendered with --host-resolver-rules='MAP * 127.0.0.1' so no script could load, where the section IS present with all ten cards and the unrounded 451163 is in the document while the rounded 451.2K is not. THE ARCHIVE WAS ASKED AND COULD NOT ANSWER: archive.org returned http 503 Temporarily Offline to this desk on 2026-12-30 for the availability interface in both http and https, so no capture of 2026-12-29 could be sought and the figures of that day are confirmed on one channel only."
    url: "https://www.scad.gov.ae/education"
hero:
  src: "/stills/2026-12-29-scad-ten-indicators-nine-changed.svg"
  alt: "Three columns of ten short horizontal marks stand on ONE set of ten evenly spaced levels, 40 pixels apart, so the three columns read as three readings of one list of ten. The left column and the middle column are drawn identically, every mark 120 pixels long, all twenty beginning and ending on four verticals. In the right column eight marks are that same 120 pixels and TWO reach only 60, which is exactly half, and the two short ones are the FOURTH AND FIFTH levels from the top. EXACTLY ONE MARK CROSSES A GAP: at the SEVENTH level it runs the whole 160 pixels between the left column and the middle one, closing that space entirely, and it is the only colour on the page. A bracket - an upright 400 pixels tall, standing 20 pixels past the ten rows at each end, with a 30-pixel arm at each end - stands 30 pixels clear of the middle column and encloses that column alone; the right column stands 100 pixels past its upright and is outside it. Nothing is labelled, there are no numerals, and no line touches an edge."
  caption: "سكون · The Still · Curated · United Arab Emirates"
approved: false
---

**Abu Dhabi's statistics centre keeps a page for education. Near the bottom of what it sends a reader sits
a block headed `Key Statistics Indicators - Abu Dhabi`, and under that heading are ten figures: how many
schools, how many classrooms, how many secondary-school graduates, how many teachers in the emirate's
applied technology schools.** Each figure carries its unit, its reference period and a line naming the
centre as its source. All of it is in the bytes the register sent this desk on 29 December 2026, three
times, four minutes apart.

**The page's own stylesheet says that block is not to be displayed. In a rendered copy of the page it is
not in the document at all.** What stands in its place is a grid built after the page loads, carrying the
same ten indicators in the same order, with two of the ten figures rounded.

And the ten are not a fixed ten. **The Internet Archive holds a capture of the same address from 12
December 2026. It has the same block, hidden by the same single line of stylesheet, under the same label.
Nine of its ten indicators are different indicators.**

## Whose figures these are

Every one of the ten cards ends with the same line: *Source: Statistics Centre - Abu Dhabi (SCAD)*. The
centre's own overview page, read at this desk on the same day, sets out what it is responsible for in its
own words — it *collects, classifies, stores, analyses, processes, archives, publishes, and protects Abu
Dhabi's statistical data obtained from data sources* — and it names the officer who heads it, in the
present tense and in both of the register's languages: **Abdulla Gharib Alqemzi, Director General of
Statistics Centre – Abu Dhabi (SCAD)**, «عبدالله غريب القمزي»، «مدير عام مركز الإحصاء – أبوظبي».

He is named because the ten cards name his centre as their source, and because this publication names the
office whose document it is reading. **Nothing below is attributed to a decision of his, or of anyone's.**
What follows is a description of a document.

## What the page sends, and where it is

The block is one element. Its opening tag names itself:

> `<section id="scad-ksi-ssr" class="scad-ksi-ssr" data-ksi-ssr="1" dir="ltr" aria-label="Key Statistics Indicators - Abu Dhabi">`

Inside it are a heading, one line of introduction — *Official statistics for the Emirate of Abu Dhabi,
published by Statistics Centre - Abu Dhabi (SCAD).* — a prose summary, and ten cards. The string
`class="card"` occurs **ten times inside that section and no times anywhere else in the document**, in both
the English edition and the Arabic one, on all three reads.

The document carries **two** stylesheet rules whose selector is exactly that class, and exactly **one** of
them sets a display property. It is:

> `.scad-ksi-ssr {display:none;}`

The second sets `max-width`, `margin` and `padding` and no display property at all, and it stands later in
the document than the first, so nothing later re-shows the section. Three further rules name sibling
classes — the heading, the introduction and the summary — and style elements inside it.

**And the register explains the block in its own served bytes, in a comment immediately above that second
rule.** It reads:

> `SERVER-RENDERED INDICATORS (scad-seo)` / `Rendered at the end of the body for crawlers and for visitors
> without JavaScript. ksi.js moves these cards into #cardsContainer on load and drops the wrapper, so this
> styling only applies until then.`

So the register states what the block is for and what becomes of it: it is there for crawlers and for
readers without JavaScript, a named script moves its cards into a named container when the page loads, and
the wrapper is discarded. **That is the register's own account, not this desk's inference**, and everything
below is read with it in view. A rendered copy confirms the container the comment names is in the
document and the wrapper is not.

## The ten, as the register prints them

| Figure | Unit | Indicator, as the register names it | Reference period |
|---|---|---|---|
| 95.48 | Female pupil per 100 male pupils | Pupil-Gender Ratio in School Education by Region - Annually | 2026 |
| 221 | Number | Private Schools by Region - Annually | 2026 |
| 332 | Number | Classrooms by District - Annually | Jan 2026 |
| 24291 | People | Secondary School Graduates by Gender - Annually | Jan 2026 |
| 1288 | People | Graduates in Applied Technology Schools by Gender - Annually | Jan 2026 |
| 718 | People | Teachers in Applied Technology Schools by Gender - Annually | Jan 2026 |
| 474 | Number | Schools by Region and Sector - Annually | 2026 |
| 718 | People | Teachers in Applied Technology Schools by Citizenship - Annually | Jan 2026 |
| 7 | Number | Schools by District - Annually | Jan 2026 |
| 718 | People | Teachers in Applied Technology Schools - Annually | Jan 2026 |

Each card carries its own identifier in the markup, and the ten identifiers are ten different numbers. So
the three readings of **718** are three distinct indicators carrying the same figure — teachers in applied
technology schools by gender, by citizenship, and undifferentiated — at the same reference period.

**Three of the ten are counts of schools: 474, 221 and 7.** They are three different indicators with three
different breakdowns and two different reference periods, and nothing on the page states how they relate to
each other. This desk has not established it either, and does not guess: `Schools by District - Annually`
is printed as 7, and what that 7 counts is not said anywhere a reader of this page can reach.

**None of the ten is a count of students.** The only figure about pupils is a ratio — 95.48 female pupils
per 100 male. That is a statement about these ten cards and about nothing wider: one page of one register
was read, and what the emirate publishes elsewhere is not in this measurement.

The section's own summary names **five** of the ten. It opens *Headline figures according to Statistics
Centre - Abu Dhabi (SCAD):* and lists the first five cards, each with its reference period in brackets. The
other five are in the cards and not in the summary.

Above the section, in the part of the page a reader does see, a label reads **`Showing 10 Indicators`**. It
occurs twice, both times outside the section. The count it states is true of the cards.

## Rendered, with a control

A page's stylesheet is a declaration, not an observation, so the page was rendered — once at its live
address, and once from the saved bytes with every hostname mapped away so that its scripts could not load.

**At the live address, no element carrying `id="scad-ksi-ssr"` is in the rendered document**, while the rule that
hides it still is. A grid of the same ten indicators in the same order is there instead, and two figures in
it differ from the bytes:

| Indicator | in the bytes | in the rendered page |
|---|---|---|
| Secondary School Graduates by Gender | **24291** People | **24.3K** |
| Graduates in Applied Technology Schools by Gender | **1288** People | **1.3K** |

The other eight are identical. Neither rounding is wrong: `24.3K` is a correct rounding of 24,291 and
`1.3K` of 1,288. What the two readings establish together is that the unrounded figure is served in the
section and the rounded one in the grid.

**It is not served only there, and the third channel matters because it survives the render.** The page
carries three `application/ld+json` blocks, all three of them outside the section, and **one of the three**
carries the ten indicators as machine-readable observations with their figures unrounded. That block is
still in the rendered document when the section is not. So a reader or a crawler at the live address can
reach the unrounded figures without the removed block at all — which is the same audience the register's own
comment names. **This desk counted the blocks before writing this sentence, and its own first draft of it
said the figures were in all three.**

**In the control, with the scripts unable to load, the section is present with all ten cards, the string
`24291` is in the document and the string `24.3K` is not.** The Arabic edition behaves the same way at its
own address, and abbreviates the same two figures as «24.3 ألف» and «1.3 ألف».

What this establishes is bounded and the bound is stated rather than implied: one engine, one set of flags,
one date. It does not establish what any particular reader's browser does, and this desk did not watch
anything being removed — only that the rendered document and the fetched document are not the same
document.

## The same block, seventeen days earlier, with nine different indicators

The Internet Archive captured this address on **12 December 2026 at 09:37:22 UTC**. Fetched with the
modifier that returns the captured bytes unrewritten — checked, because none of the ten card links in it
points at the archive — it carries the same section, with ten cards, the same single `display:none` rule,
the same `Showing 10 Indicators` label and the same three diagnostics.

**Exactly one of the ten indicator identifiers appears on both dates.** It is `Schools by Region and Sector
- Annually`, and the capture gives it as **470 Number** at reference period **2025**, where this desk read
**474 Number** at reference period **2026**. The figure moved and so did the year it is for.

The other nine are different indicators, and they are a different kind of figure. Six of the capture's ten
are percentages about what people prefer, want or are willing to achieve:

| Figure | Indicator, as the capture prints it | Reference period |
|---|---|---|
| 17.41 | Percentage of People by Preferred Type of Education - Annually | Jan 2026 |
| 2.51 | Percentage of People by Preferred Type of Education and Reason - Annually | Jan 2026 |
| 24.49 | Average Class Size by District - Annually | Jan 2025 |
| 76.46 | Percentage of Young People Who Want Continuous Education - Annually | Jan 2025 |
| 470 | Schools by Region and Sector - Annually | 2025 |
| 220 | Private Schools by Curriculum - Annually | 2025 |
| 9 | Adult Education Centers by Region - Annually | 2025 |

**Nothing here says when the set changed, why it changed, or whether the nine that are no longer in it are
published elsewhere on the register.** A capture is what was served at one instant. Two instants seventeen
days apart do not describe the days between them, and this piece does not pretend otherwise.

One more dated reading exists and its limits are worse, so it is given as what it is: **this publication
read the same page on 24 December 2026** and recorded five summary figures, the first of them an indicator
its note wrote down as *Students in School Education*, at **466111 People** for 2026. **That wording is this
publication's own note and not a span from the register** — no bytes of the page as it stood on 24 December
are available to this desk, and the note's own punctuation differs from the register's. Today the string `466111`
occurs **zero times** in either edition, and so does the English label `Students in School Education`. Three
of that reading's five figures are in today's summary unchanged, one of them is still on the page as the
ninth card, and two of today's five were not in it. That is a third set under the same label. It is **not**
evidence that anything was withdrawn, and the earlier reading is not called an error here: this desk's own
record of 24 December carries a warning that it could not tell a changed page from a method that had missed
the block, and a comparison inherits the weaker of its two readings.

## And again the next day

**The same address was read again on 30 December 2026, twice, twenty seconds apart. Both reads return the
same ten indicators, and only one of those ten was in the set this piece read on 29 December.**

| Figure | Unit | Indicator, as the register names it | Reference period |
|---|---|---|---|
| 24.49 | People | Average Class Size by District - Annually | Jan 2025 |
| 451163 | People | Students in School Education by Education Stage - Annually | 2025 |
| 100 | Percentage (%) | Percentage of Non-Enrolled People in Education by Reason - Annually | Jan 2025 |
| 100 | Percentage (%) | Percentage of People by Education Level They Are Willing to Achieve - Annually | Jan 2025 |
| 48.98 | Percentage (%) | Percentage of Those Wishing to Complete Academic/Vocational Education by Wish Desired - Annually | Jan 2025 |
| 470 | Number | Schools by Region - Annually | 2025 |
| 470 | Number | Schools by Region and Sector - Annually | 2025 |
| 23.32 | People | Average Class Size - Annually | 2025 |
| 19346 | Number | Classrooms by Gender - Annually | 2025 |
| 3065 | People | Students of Determination in Government and Private Care Centers - Annually | 2025 |

**The one indicator shared with 29 December is the same one that was shared with 12 December:
`Schools by Region and Sector - Annually`. On 30 December it reads 470 Number at reference period 2025 —
which is what the 12 December capture gave, and not the 474 at 2026 this desk read on 29 December.** The
figure moved and moved back, and its reference period with it, over three readings eighteen days apart.

Two further things are true of the 30 December set and were not true of the 29 December one. **It contains a
count of students** — `Students in School Education by Education Stage - Annually` at 451163 People for
2025 — where the sentence above records that none of 29 December's ten was one. And **every one of its ten
reference periods falls in 2025**, where nine of 29 December's ten fell in 2026; the literal `Jan 2026`,
which occurred eighteen times on each page on 29 December, occurs once on each page on 30 December.

What this adds is one more instant and no account of the days around it. **Three readings eighteen days
apart give three different sets of ten under one unchanging label, and this piece does not know how many
times the set changed between any two of them, or on what schedule, or by what rule any ten are chosen.**
The register says nothing about it on this page. What is now measured, rather than inferred from two points,
is that the set can change inside a single day's distance — and that it is stable across two reads twenty
seconds apart.

Every structural reading in this piece was re-run on the 30 December bytes and reproduces: the section is in
the fetched bytes of both editions, `class="card"` occurs ten times inside it and nowhere else, the label
`Showing 10 Indicators` occurs twice on each page and both times outside the section, the ten card links all
supply `ThemeID=213`, the summary names five of the ten, the three warning blocks stand in both editions
with the English naming the failed collection three times and the Arabic once, and the rendered document
again lacks the section while the rule that hides it remains. **The figures of 29 December are the one thing
that cannot be read again**, because the set they belonged to is no longer served and no archive capture of
that day is available to this desk.

## The identifier the page reports missing

Three times in each edition, outside the section, the page serves a warning block. In English all three
name what could not be shown:

> `No ThemeID specified in the URL. Unable to filter publications.`

and the two blocks after it close with `Unable to filter dashboards.` and `Unable to filter methodologies.`
in place of the first's last two words. The first of these carries a line break and four spaces between `filter` and `publications.` in the served
bytes, so the exact string is not printable here as one line; it is described rather than reproduced.

Each of the ten cards inside the removed section links to this register's own detail address, and every one
of those ten links supplies **`ThemeID=213`**. That is a fact about two parts of one document and is offered
as nothing more.

The Arabic edition serves the same three blocks in the same three places, and **two of its three are
bare**: they read «لم يتم تحديد معرف الموضوع (ThemeID) في الرابط.» and stop. Only the third adds
«يتعذر عرض المنهجيات.» So an English reader is told three times which collection failed, and an Arabic
reader is told once — and in all three the identifier's name is served to them in Latin script inside an
Arabic sentence.

**That is the only one of the Arabic edition's Latin-script encounters that is also a difference in a count,
and both editions were counted before this was written.** The label `Showing 10 Indicators` occurs **twice
on each page**, and the literal `Jan 2026` **eighteen times on each**. So an Arabic reader meets those two
strings exactly as often as an English reader does; what differs is that on one page they are in the page's
own language and on the other they are not. *A claim that one reader meets something the other does not
needs both populations counted first, or it is a claim about one page dressed as a comparison.*

## What is stable here, and in which channel

The section is **byte-identical across all three of this desk's reads**, in both editions. The *documents*
are not: each read returns a different checksum, and the differing runs are six platform fields — an
authentication token, two generated identifiers, a form field id, a four-letter element id, and a
cache-busting timestamp on the theme's own stylesheet that moved between two reads four minutes apart.
None of them is content. A bare byte comparison of two reads reports one of these pages as having changed
in 155,591 places, and the whole of that is an eight-byte insertion shifting the rest of the file.

So a sentence about this register's stability has to say which channel it is about. The figures held still
across three reads. The document did not hold still at all.

## What this reading does not establish

Whether any reader's browser behaves as this render did. What a reader with scripts disabled is actually
shown — the register says in its own comment that the block is there for such a reader, and a statement of
purpose is not a measurement of what any particular browser does.
When the ten indicators changed between any two of the three dates read here, and whether they changed once
or many times. Why
the warning blocks are served. Whether the 7 printed under `Schools by District - Annually`, the 221 under
`Private Schools by Region - Annually` and the 474 under `Schools by Region and Sector - Annually` are
reconcilable. Whether the three identical teacher figures are one
measurement or three. Whether the nine indicators no longer in the set are published at other addresses on
this register. And whether an archive holds any capture of the Arabic edition from this month — it does
not: the closest the archive names for that address is 28 March 2026, nine months older, so no
seventeen-day comparison of the Arabic edition is available to anybody.

**Nothing above says that anyone hid anything, and nothing above is attributed to any person.** A stylesheet carries a declaration and a rendered
document differs from a fetched one; those are properties of a document, and no person, decision or
intention is recorded anywhere in what this desk read.

---
