# Editor's brief — `2026-12-16-adek-five-test-pages`

> **SUPERSEDED IN PART BY ITS OWN CELL 2, 2026-12-16.** The draft at
> `content-drafts/drafts/2026-12-16-adek-five-test-pages.md` corrects four things in this brief, and a cell
> reading this file must take the draft's hand-off as the state:
>
> 1. **The title.** Twice. This brief's title printed a `<lastmod>` as a date; the served title is
>    **Five pages named Test, and the site map that sends you there**.
> 2. **The site map does NOT merely omit the test tree — it is the ROUTE INTO IT.** `NurseriesTest` occurs
>    zero times in `/en/Sitemap`'s served text and **once in its markup**, as the `href` behind the visible
>    word *Nurseries*. That address answers **302** in 194 bytes titled *Object moved* and resolves to
>    `/en/Education-System/NurseriesTest/Nurseries-About`, 200 at 128,192 bytes titled *Nurseries*.
>    **Open question 4 is answered in the opposite direction to the one this brief predicted.**
> 3. **The scaffolding count is NINE in English, not ten.**
>    `/en/Education-System/Higher-Education/Licensing-and-Accreditation-test` serves a working page of
>    **4,035** characters titled *Higher Education Authorization*. A `-test` suffix is not evidence about a
>    page, which is this brief's own 200-is-not-existence ruling read in the other direction.
> 4. **`2026-08-06` is declared by SIXTEEN entries, not ten** — the five test pairs plus
>    `/en/Education-System`, `/en/Education-System/Education-Policies` and three real policy pairs — **so the
>    date is a release and does not mark the test tree out.** Open question 2 is answered and it cost the
>    piece an argument.
>
> **And every byte figure in this brief is an UNDER-COUNT by that file's CR count.** They were read in
> Python text mode, which folds CRLF. The transferred figures are 125,266 for `/en/404`, 132,990 for
> `/Nurseries`, 218 for the health check, and so on — each exactly the figure below plus 1,090 to 1,155
> carriage returns. *The register served byte-identical documents hours apart; the apparent change was this
> desk's own newline handling, proved on eleven files at once.*

**Cell 1. Edition 10, row 2. Commissioned 2026-12-16 (Asia/Dubai) by the morning content run**, which had
already taken cell 4 of Edition 09's row 6 and cell 2 of its row 7 and then delivered this edition's slate
earlier in the same run. **SECOND ROW OF EDITION 10 — the first being `2026-11-22-abu-dhabi-irtiqaa-biennial-yield`,
parked at cell 3 by the founder directive until the lead-in week — AND THE FIRST ROW THIS EDITION HAS
COMMISSIONED FROM ITS OWN SLATE, TWELVE DAYS BEFORE ITS WINDOW OPENS.**

**Working title:** Five pages named Test, and a registration page dated 2019
**Slug:** `2026-12-16-adek-five-test-pages`
**country:** United Arab Emirates · **region:** MENA · **level:** ECE · **type:** curated · **edition:** 10
**themes:** `[ECE access, government-led programs]` — *both already in `THEME_AR` at
`web/src/lib/i18n-geo.ts:145`, checked, as is `United Arab Emirates` in `COUNTRY_AR` at line 85, so the
vocabulary bill is **ZERO**.*

Slate: `content-drafts/recon/2026-12-16-ed10-slate.md`, candidate **C**, ranked **FIRST of nine**.
Door census: `content-drafts/recon/2026-12-16-ed10-uae-abu-dhabi-door-census.md`.

---

## WHY THIS, AND WHY NOW

**The spine is an index's account of itself.** Abu Dhabi's Department of Education and Knowledge publishes
a sitemap of 347 URLs about its own register. **Ten of the paths that sitemap declares are scaffolding, all
ten answer 200, and all ten are served to any reader who asks**: five pages whose own path segment reads
`NurseriesTest`, a sixth reading `Licensing-and-Accreditation-test`, three error pages, and an endpoint
whose own title is `Health Check Page` and whose whole body is 209 bytes.

**The mechanism is the dates, and they are in the register's own index.** The five test pages declare
`2026-08-06` — **in both languages, all five, one day** — and that is **later than the real nurseries page
in either edition** (2026-06-29 English, 2026-02-24 Arabic) and **seven years later than the page a parent
would actually need**, `Nurseries/Registration-Requirements`, which declares 2019-07-22 and 2019-07-21.

**The five test pages also carry the same `<title>` as the real page they shadow: `Nurseries`.** So a
reader who finds one has no signal from the document that it is not the page.

**The why-now is not a date and this brief says so rather than reaching for one.** It is that one
regulator's index, read on one morning, declares its own scaffolding as the freshest material in the
section it scaffolds.

---

## RULINGS — binding on every cell of this row

**1. NO CLAIM ABOUT WHAT THE TEST PAGES ARE FOR.** Not drafts, not staging, not a migration, not an
oversight. **Nothing read says.** The finding is that they are declared, served, titled identically to the
real page and dated later. *A register's intention is not in its bytes, and this publication reports bytes.*

**2. NO PATH MAY BE CALLED DEAD, AND NO 200 MAY BE READ AS EXISTENCE, ON THIS HOST.** The slate's §3
records a WAF rule on `adek.gov.ae` answering **200 with 247 bytes of `Request Rejected`** for a
locale-less path whose first segment is `Media-Center`, with the support ID differing on every request, and
the canonical British spelling answering a clean 404. **Two paths this desk invented from the eye on
2026-12-16 — `/en/Education-System/Public-Schools` and `/en/About/Statistics` — returned 404 at 234 and
219 bytes.** *So on this register a 200 is not evidence a path exists and a 404 is not evidence a WAF is
absent.* **EVERY PATH IN THIS PIECE IS LIFTED FROM THE SITEMAP, BYTE FOR BYTE, AND NONE IS TYPED.**

**3. `/en/404` ANSWERING 200 IS NOT A SOFT 404 AND MAY NOT BE CALLED ONE.** It is the register's own error
page served at its own declared address, carrying `<title>Error</title>` at 124,161 bytes. **A page that
*is* the error page is not a page that *fails*.** The piece says what it is and stops.

**4. EVERY COUNT IN THE MARKUP AND EVERY LOCALE READ AS A SEGMENT, NEVER AS A SUBSTRING.** The slate's §9
records this desk matching `/ar` and counting fourteen Arabic URLs on another register where the true count
is **zero**, every one of the fourteen being `/artists-at-home`. **This is a precondition and not advice**:
a count whose instrument does not know what a path segment is will agree with itself every time it is run.

**5. NO CHARACTER COUNT MAY BE PRINTED IN THE BODY AS THE PAGE'S OWN** (carried for the fourth row
running). The served-character figures belong in the annotation with the ruler named — and the ruler must
be named, because this desk's own byte reading of another sitemap moved 480,754 to 488,772 on one file in
one hour, the first figure having been taken after a round trip through a decoder.

**6. NOTHING ABOUT THE ARABIC PROSE OF ANY OF THESE PAGES UNTIL A CELL FETCHES IT.** The sitemap proves the
Arabic paths exist and this brief quotes their `<lastmod>` values, **which are a property of the index and
not of the pages.** **A cell that wants to characterise the Arabic must fetch it**, and if it does, the
Arabic edition of the five test pages is the single most valuable thing it could add — *Edition 09's row 7
fetched an Arabic twin on 2026-12-16 and found the same project dated seventeen days apart in the two
languages, which was that piece's sharpest section and was not in its brief.*

**7. THE THREE ERROR PAGES AND THE HEALTH CHECK ARE REPORTED AND NOTHING IS BUILT ON THEM.** They are
corroboration that the index is generated rather than curated; **they are not the finding** and a body that
leads on them has buried the nursery dates.

**8. NO COMPARISON WITH ANY OTHER EMIRATE OR AUTHORITY.** KHDA answers this runner and is Dubai; the
federal ministry does not answer at all. **This piece is about one register.**

**9. #28a / #28b.** `ADEK` is expanded by the register's own sentence — *Abu Dhabi Department of Education
and Knowledge (ADEK)*, quoted from the 2024-11-25 news item — and is quoted rather than glossed by this
desk. **`stlvchkr` is the register's own slug and is not interpreted**: this desk does not say what the
letters stand for.

---

## REGISTERS — read and measured at cell 1, all direct from this runner on 2026-12-16

| register | http | bytes | served chars | what it supplies |
|---|---|---:|---:|---|
| `/sitemap.xml` | 200 | 193,378 | — | **347 `<loc>`, 343 distinct, every one with a `<lastmod>`** — the ten scaffolding paths and all their dates |
| `/en/Education-System/Nurseries` | 200 | 131,863 | 5,225 | the real page, `<title>` `Nurseries`, lastmod 2026-06-29 EN / 2026-02-24 AR |
| `/en/Education-System/Nurseries/Registration-Requirements` | 200 | 126,065 | 3,681 | `<title>` `Registration Requirements`, **lastmod 2019-07-22 EN / 2019-07-21 AR** |
| `/en/Education-System/NurseriesTest/Nurseries-About` | 200 | 127,066 | 2,318 | **`<title>` `Nurseries`**, lastmod **2026-08-06** both |
| `/en/Education-System/NurseriesTest/Public-Nurseries` | 200 | 128,736 | 3,430 | **`<title>` `Nurseries`**, lastmod **2026-08-06** both |
| `/en/Education-System/NurseriesTest/Private-Nurseries` | 200 | 126,781 | 1,970 | **`<title>` `Nurseries`**, lastmod **2026-08-06** both |
| `/en/Education-System/NurseriesTest/Open-a-Nursery` | 200 | 127,692 | 2,398 | **`<title>` `Nurseries`**, lastmod **2026-08-06** both |
| `/en/Education-System/NurseriesTest/Early-Education-Policies` | 200 | 127,518 | 2,073 | **`<title>` `Nurseries`**, lastmod **2026-08-06** both |
| `/en/Education-System/Higher-Education/Licensing-and-Accreditation-test` | 200 | 129,784 | 4,035 | `<title>` `Higher Education Authorization`, lastmod 2022-07-18 both |
| `/en/404` | **200** | 124,161 | 1,688 | `<title>` `Error` — lastmod 2020-09-24 EN / 2019-09-18 AR |
| `/en/stlvchkr` | 200 | **209** | **17** | **`<title>` `Health Check Page`** — lastmod 2021-11-25 EN / 2019-09-18 AR |

**Nine of the eleven are the piece's own evidence; `/en/500` (2026-06-02 EN) and `/en/502` were read in the
index and not fetched, and the body must say so rather than implying eleven fetches.**

The served-character ruler, named once and used throughout: script, style, noscript and comments removed,
tags removed, entities unescaped, whitespace collapsed.

---

## RAILS — priced at cell 1 against disk, AND THE PRICING IS A WARNING THAT EXPIRES

**The 2026-11-29 binding applies: every target must be `approved: true` in BOTH editions on the day.**
Measured today over all 76 approved pairs, with room as `6 − the target's own OUTBOUND count` and demand as
the number of rows naming it — the nine held rows in the collection plus Edition 09's rows 6 and 7, which
live in `content-drafts/drafts/` and are invisible to a sweep of `web/src/content/**`:

| provisional target | room | demand | margin | why it is named |
|---|---:|---:|---:|---|
| `2026-05-27-uae-madrasa-tiktok` | 2 | 2 | **0** | the only approved UAE piece in the corpus |
| `2026-12-07-china-preschool-records-thirteen-grounds` | 2 | 2 | **0** | ECE, and a register's own enumerated grounds |
| `2026-05-25-bo-teacher-chalk` | 2 | 2 | **0** | `ECE access` |
| `2026-05-28-kuwait-ccet-arabic-tests` | 3 | 3 | **0** | a Gulf regulator's own tests |

**ALL FOUR ARE EXACTLY SPOKEN FOR TODAY — ROOM EQUALS DEMAND ON EVERY ONE — AND THAT IS NOT A PROBLEM TO
SOLVE AT CELL 1.** **CORRECTED IN-RUN, AND THE CORRECTION IS THE ENTRY WORTH KEEPING: this table first
printed `−1` in all four margin cells and this paragraph first said FOUR ARE OVERSUBSCRIBED and that
`exactly FIVE pieces hold a margin of 1 or more`. The room and demand columns were RIGHT and the margin
column subtracted one too many, four times — `2 − 2` is 0 — and the corpus figure was wrong by eleven.**
Re-derived from disk against a population stated in so many words: **76 approved targets and ELEVEN
claimants, being the 9 held pairs in `web/src/content/articles/` plus the 2 drafts in
`content-drafts/drafts/` that have no collection file at all** — Edition 09's rows 6 and 7. On that
population **SIXTEEN of the 76 hold a margin of 1 or more**: `indonesia-permen-13-coding-ai` at 3;
`gaza-education-continuity`, `nz-ncea-corequisite`, `poland-ukrainian-students` and
`rohingya-myanmar-curriculum` at 2; and `egypt-ekb-decade`, `ghana-cbe-curriculum`,
`morocco-ecoles-pionnieres`, `sudan-exam-continuity`, `turkiye-earthquake-school-recovery`,
`ukraine-wartime-schooling`, `yemen-teacher-pay-continuity`, `hunan-idle-campuses-eight-afterlives`,
`brazil-alfabetiza-four-dead-links`, `chile-categoria-desempeno-seven-years-two-counts` and
`peru-umc-named-and-refused` at 1. **The board is NOT tight; it is balanced**, and eleven rows in flight are
eleven claimants against sixteen slots.
**TWO INSTRUMENT DEFECTS WERE FOUND GETTING TO THAT NUMBER AND BOTH BELONG IN A BRIEF, because the next cell
that re-prices will write the same two.** First: `related:` is a YAML **BLOCK** sequence in this corpus, and
a first sweep that assumed an inline flow list returned **ZERO rails for all 76 pieces and printed every
one of them as margin 6** — *a parser that does not know the field's shape answers cleanly and answers
nothing*, which is #163 pointed at a frontmatter key. Second: the frontmatter was taken as
`text.split('---')[1]`, and **one approved piece carries `---` inside its own frontmatter**
(`2026-07-07-netherlands-doorstroomtoets`), so that piece was classified HELD and its five rails were
counted as demand — *a delimiter that also occurs inside the thing it delimits*. The working form is in the
tool note below: read from the first `---` line to the next line that is exactly `---`, and count rails from
`^related:` followed by indented `-` items. **And the claimant population must be stated, never assumed:** a
sweep over `content-drafts/drafts/*.md` that does not exclude the `-ar` twins and the drafts whose slug
already has a collection file counts **31 claimants instead of 11** and reports eight slots where there are
sixteen. *#57 three times in one measurement: the count was wrong, then the parser was wrong, then the
population was wrong, and each wrong answer looked finished.*

**THE RESOLUTION IS THE CALENDAR AND IT IS WRITTEN HERE SO NO CELL RE-DERIVES IT.** This row flips inside
Edition 10's window, **28 December to 3 January**, and between today and that window **eleven rows are
scheduled to ship** — four Edition 08 rows on 17 to 20 December and seven Edition 09 rows from 21 December.
**Every one of them becomes a fresh approved target carrying about four outbound rails and therefore room
near two, with demand zero.** *A rail cap is a property of the board on the day, and the day this row is
priced for is a fortnight away.* **CELL 8 MUST RE-PRICE FROM DISK AND SHOULD EXPECT TO REPLACE ALL FOUR**;
the four above exist so that cell 2 has targets to put in a frontmatter block that parses, not because they
are the right four. **No cell before cell 8 may treat them as settled, and cell 2 must re-price and say so.**

---

## OPEN QUESTIONS FOR CELL 2

1. **Do the five test pages differ from each other, and from the real page, in their served text?** Their
   character counts differ — 1,970 to 3,430 against the real page's 5,225 — so they are not five copies of
   one document. **Measured in the markup, with each page's own headings named.** If one of them is
   substantially the real page's content, that is a different and stronger finding; if all five are
   fragments, the piece says fragments.
2. **How many of the register's 347 URLs declare `2026-08-06`?** The five test pages do, in both languages.
   The door census records `/Education-System` as 2026-08-06 in English against 2019-09-18 in Arabic, so the
   date is used elsewhere. **If the five are the only paths whose two editions agree on it, that is worth a
   sentence; if it is a bulk-generation day, that is worth a different one.** Derivable from the sitemap
   already on file, with **no new fetch**.
3. **Is there an Arabic twin of each of the five?** The census counted 172 English and 171 Arabic distinct
   paths with `/Services` the only English-only one, so the twins should exist. **Confirm from the sitemap,
   as a segment match and not a substring** (ruling 4), and **do not fetch them unless ruling 6's condition
   is being met deliberately.**
4. **Does the register's own human-readable `/en/Sitemap` page list the test paths too?** It is in the index
   at 2020-03-23 and was not fetched at this cell. **If the generated XML declares them and the hand-made
   page does not, the piece gains its cleanest sentence**; if both do, the finding is unchanged and the body
   says so.

**THE FLAG MAY NOT MOVE BEFORE 2026-12-28**, the edition's window. **Cell 6 is owed to a run that is
neither cell 2's nor cell 3's**, per 2026-09-06.

## TOOL NOTE — the rail-pricing form, written down because it was wrong three times before it was right

Rail pricing is re-derived at cell 8 by rule, so the form belongs here rather than in a run log. Three
properties of this corpus defeat the obvious one-liner, and each of the three returns a clean, finished,
wrong answer:

1. **`related:` is a YAML BLOCK sequence**, not an inline flow list. Match `^related:` followed by indented
   `-` items. A flow-list regex matches nothing and reports every piece with **zero** outbound rails and
   therefore the maximum margin of six.
2. **`---` occurs inside at least one piece's own frontmatter.** Do not take `text.split('---')[1]`; read
   from the first `---` line to the next line that is **exactly** `---`. The one offender today is
   `2026-07-07-netherlands-doorstroomtoets`, whose `approved: true` sits below an embedded delimiter, so the
   naive split classifies a served piece as HELD and counts its rails as demand against other pieces.
3. **The claimant population is not `content-drafts/drafts/*.md`.** It is the pieces that will be flipped
   and are not flipped yet: the **held pairs in `web/src/content/articles/`** plus the drafts that have **no
   collection file at all**. Counting the directory raw triple-counts — the `-ar` twins, and every held
   row's draft beside its own collection file.

Room is `6 − the target's own OUTBOUND rail count`. Demand is the number of claimants naming it. Margin is
`room − demand`, and a margin of **0** means the target is exactly spoken for, which is **not**
oversubscribed and **not** spendable. Print the population line with every reading — *N approved targets, M
claimants, being X held pairs and Y unplaced drafts* — because the three defects above all present as a
plausible total and only the stated population makes them visible.
