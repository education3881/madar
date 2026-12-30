# Commission — `2026-12-30-qatar-moehe-english-pages-declared-arabic`

**Working title: "Fifty-one English pages, and every one of them declared Arabic"**
**Commissioned 2026-12-30 (Asia/Dubai) by the SECOND CONTENT RUN of the Dubai day. Cell 1.**

**UNTAGGED. No `edition:` field, so no registry row moves and the flag is fenced to no window.** Edition
10's four remaining days are each assigned a tagged row by the 2026-12-27 review, and Edition 11's theme is
undecided until 31 December under issue #19's default B, so a tag today would be a guess in a frontmatter
field. *A tag is not a deadline, and the absence of one is the only honest state available on 30 December.*

**Why this row exists, and the arithmetic is the whole of it.** The board carries **eight rows at 7 of 8 and
not one open cell** — four tagged Edition 10 rows against the window's four remaining days, one each, plus
four reserves fenced to no day. **2026-12-30's floor was met at 04:57 +04 and met again by the daily run's
own flip**, so the day needs nothing, and the 2026-12-30 daily run wrote down in the Saudi row's own ledger
cell that a third ship on a twice-covered day would spend a row that has no deadline for nothing. **This run
executes that rather than re-deciding it.** What the board has none of is a row to work: eight pieces ready
and zero pipeline. *A board all at one cell is deep in ships and empty of work — the shape the 12-27 and
12-29 runs met and answered the same way, with a commission.*

**THE CANDIDATE WAS SWAPPED AT THIS CELL AND THE SWAP IS THE PLAN'S OWN RULE, NOT A PREFERENCE.** This run
opened intending to commission slate candidate 6, Bahrain's ministry against its quality authority
(`content-drafts/recon/2026-12-29-ed11-bahrain-two-registers-one-government-opposite-answers.md`), whose §6.6
owes one re-read on a different date before publication. **That re-read was attempted first and the ministry
refused it**: `https://moe.gov.bh/ar/` and `/en/` both returned **403 at 118 bytes** to this desk's client at
20:2x +04, a bare `403 Forbidden` naming no product, where the same two addresses answered 200 at 449,469 and
338,458 bytes on 2026-12-29 and the apex answered 200 at 449,752 on 2026-12-28. **The difference between the
readings is the client name and nothing else that this desk can see**, the earlier two having been taken with
a generic browser client name and this one with the default client of the fetching tool. *A register that
answers one client and refuses another has not been measured twice; it has been asked two questions.* No
further attempt was made with an altered client name, so **candidate 6 stands unresolved rather than closed**,
and whoever picks it up owes that distinction and not a disposition. The plan's rule decided the rest:
**a piece whose primary register cannot be reached today is swapped for one whose register can.**

**Reading, taken at this desk on 2026-12-30 between 20:2x and 20:5x +04**, with the default client of the
fetching tool, every status code paired with the body behind it, and **the whole declared population read
twice**: `https://edu.gov.qa/sitemap.xml`, `https://edu.gov.qa/robots.txt`, and **all 102 addresses that
sitemap declares**. The candidate comes off the Edition 11 door census
(`content-drafts/recon/2026-12-28-ed11-door-census.md`, candidate 2, anchored), **and this cell found the
census's own framing of it to be false — see ruling 2.**

---

## The finding, in one sentence

**Qatar's Ministry of Education and Higher Education publishes its register in two language editions at two
address families, declares exactly fifty-one addresses for each of them in its own sitemap, and every one of
the fifty-one English documents states `lang="ar"` in the same `<html>` tag that states `dir="ltr"` — while
all fifty-one Arabic documents state `lang="ar" dir="rtl"` and are internally consistent, so the one
declaration a machine reads to choose a language is wrong on the whole of one edition and right on the whole
of the other, inside one template.**

## The load-bearing counts, every one measured over the declared population and read twice today

1. **The sitemap declares 102 addresses: 51 under `/ar` and 51 under `/en`.** `https://edu.gov.qa/sitemap.xml`,
   http **200**, **20,812 bytes**, **102 `<url>` blocks, 102 `<loc>`, 102 distinct**, **https on 102 of 102**,
   host `edu.gov.qa` on 102 of 102 — **the host that serves the index**, which answers directly without a
   redirect to the `www.` form.
2. **All 102 declared addresses answer http 200.** Read twice, minutes apart: **identical byte length on 102
   of 102**, with no per-request field moving any length.
3. **`<html lang>` is `ar` on 102 of 102.** On the Arabic 51 the same tag reads `dir="rtl"`; **on the English
   51 the same tag reads `dir="ltr"`**, so on the English edition the two halves of one declaration
   contradict each other, 51 times.
4. **`<body class>` opens with `ar` on 51 of 51 Arabic pages and with `en` on 51 of 51 English pages**, so
   the template knows which edition it is rendering while the `lang` attribute does not.
5. **Each document carries exactly ONE `lang` attribute in the whole file**, checked by enumerating every
   `lang=` occurrence in the served bytes — so on an English page there is no second, correct declaration
   anywhere. **And no `Content-Language` response header is served**, so `<html lang>` is the only language
   declaration this register makes.
6. **The content is in the language the address says.** Served text with scripts, styles and comments
   stripped and entities decoded: the Arabic 51 are Arabic-majority **51 of 51** (123,666 Arabic characters
   against 2,202 Latin letters over the set), the English 51 are Latin-majority **51 of 51** (140,153 Latin
   letters against 11,526 Arabic characters). **Neither edition is mislabelled in its prose; one is
   mislabelled in its markup.**
7. **`hreflang` occurs ZERO times in all 102 documents, and `rel="canonical"` ZERO times in all 102** — so
   the matched pairs the sitemap states are declared in no document.
8. **Four of the 51 English pages carry the Arabic ministry name as their `<title>`, and zero of the 51
   Arabic pages carry a title without Arabic in it.** The four are `/en`, `/en/Content/CulturalAttachs`,
   `/en/Content/Scholarship` and `/en/Content/ScholarInformationInquiries`. The other 47 carry English
   titles (`Ministry's Mandate`, `News`, `Leaders`). **The fallback runs one way only.**
9. **Where the register does localise, it localises correctly**: `og:title` and `og:description` and
   `meta name="description"` are English on the English home page (*Ministry of Education and High Education
   Qatar*) and Arabic on the Arabic one — **present on 4 of 51 in each edition and absent on 47**.
10. **`robots.txt` answers 200 at 24 bytes**: `User-agent: *` and an empty `Disallow:`, which permits
    everything and names no sitemap.
11. **All 102 `<lastmod>` values are the single date `2024-03-02`.** An index dated on every entry, carrying
    exactly one date.
12. **The archive holds all three documents**: `edu.gov.qa/en` at 2026-10-11T16:16:09,
    `edu.gov.qa/ar` at 2026-11-19T21:43:55, `edu.gov.qa/sitemap.xml` at 2022-12-01T14:09:51 — so every claim
    above is re-openable by a reader.

## Rulings — these bind the draft, and the first three decide whether the piece is true

1. **The subject is a register, not a ministry and not a country.** No claim about Qatar, its education
   system, its schools or its government. The piece reads what two address families serve and nothing else.
2. **THE DOOR CENSUS'S FRAMING OF THIS CANDIDATE IS FALSE AND THE BODY MUST NOT INHERIT IT.** That file
   records *the English default page is dead* at `www.edu.gov.qa/en/Pages/default.aspx`, 404 at 527 bytes,
   against an apex that redirects to Arabic — read as an asymmetry. **`/ar/Pages/default.aspx` returns 404
   at 527 bytes too**, measured here, identical. The legacy path is dead in both editions and the asymmetry
   the slate recorded is not there. *A 404 on one edition's path is a finding only when the other edition's
   path answers, and nobody had asked.* The piece may state the correction in its own voice; it may not
   repeat the census's claim, and it may not pretend the census's claim was never made.
3. **A declaration is not a consequence.** The piece states what `lang` is *for* — the attribute a browser,
   a screen reader and a search index read to choose a language — and states what this register serves. It
   may **not** claim that any named reader was harmed, that the English edition is hard to find (it is one
   path from the Arabic chrome and it answers on both host forms), or that search ranking was affected.
   Anything beyond *the declaration disagrees with the document* is outside what was measured.
4. **No claim about cause.** Why one locale of one template carries the other locale's `lang` is not knowable
   from outside. No inference from `Microsoft-IIS/10.0`, no inference from the `.aspx` legacy path, no
   inference from the `2024-03-02` date.
5. **Every count is against the population the sitemap declares, never against a sample.** 51 and 51, and if
   a figure cannot be stated for all 102 it is stated with its own denominator in the sentence (#57).
6. **The one-date index is reported as what it is and not as neglect.** 102 of 102 carry a `<lastmod>`, which
   is more than most registers in this operation's record manage, and all 102 carry the same value, which
   cannot distinguish any page from any other. **Both halves of that go in the same sentence**, and neither
   is called a failure.
7. **The two readings are reported as two readings.** Identical byte length on 102 of 102 is stated as
   identical **length**, which is what was measured, not as identical bytes.
8. **The client name is named.** The body states which client took these readings, because a different
   client got a different answer from a Bahraini register in the same hour. *This publication's figures are
   cited as read, and who was asking is part of how they were read.*
9. **No load-bearing count may rest on a set's membership unless a register read today states it** — the
   2026-12-04 parking condition. The 51 and the 51 come from the sitemap, read today, not from any idea of
   how many pages a ministry has.
10. **The serving host is stated, both forms.** `edu.gov.qa` and `www.edu.gov.qa` both answer, at the same
    byte length for the same path; the sitemap names the bare form. The piece may not say the index points
    at a host that does not exist — **that is the Saudi row's finding and it is the opposite of this one**,
    and the contrast is the natural rail rather than a sentence to blur.

## Cell 2's required work

- **Re-fetch the sitemap and re-read the declared population on the drafting day**, recording status, byte
  length and the clock. Cell 2 does not inherit this desk's bytes. **If `<html lang>` reads `en` on any
  English page on that day, the spine has moved and the row is held, not patched.**
- **Quote every span from the served bytes**, never from a flattened extraction, and quote the `<html>` tag
  whole — both halves of it are the finding.
- **Count the `lang` attributes by enumerating them, not by searching for `lang="en"` and finding nothing.**
  An instrument's silence about a property is not evidence the property is absent (#163), and a search for
  the correct value returning zero is exactly that shape.
- **Name the four Arabic-titled English pages and check the count again**, since three of the four are
  scholarship and cultural-attaché pages and that is a pattern the body may state only if it holds.

## What would park this row

- The sitemap or either edition ceasing to answer on the drafting day.
- `<html lang>` reading `en` anywhere in the English 51 on re-read — in which case the central sentence is
  false and the piece is held while the discrepancy is run down.
- Ruling 3 proving unwritable: if the piece cannot describe a wrong language attribute without a sentence
  that reads as an accusation or a usability complaint, it is held. *This is the likeliest park and it is
  why the ruling sits where it does.*

## Rails — named at cell 1, with inbound read from disk today

Inbound counted over the `related:` blocks of all **98** approved English source files; room is
`6 − the target's own outbound`, read from the same files. **All four are `approved: true`, which satisfies
the 2026-11-29 binding — a new commission's rails name shipped slugs only.**

| Target | inbound today | its own outbound | room | why it is the right rail |
|---|---|---|---|---|
| `2026-11-26-qatar-pisa-2025-two-of-three` | 8 | 6 | 0 | the same ministry, read four weeks earlier for what it published rather than for how it addresses it |
| `2026-12-02-gcc-three-ministries-none-of-eleven-tables` | 5 | 6 | 0 | the piece that read three GCC ministry registers in one sweep, Qatar among them |
| `2026-12-16-adek-five-test-pages` | 3 | 5 | **1** | the nearest neighbour in subject: a register's own machine-readable index declaring what no reader was meant to find |
| `2026-12-24-adek-three-names-one-rule` | **2** | 4 | **2** | the starved tail at inbound 2, and one page giving itself three names |

**`2026-12-15-alwaleed-mustaqbal-four-totals` and `2026-12-14-dubai-cares-framework-only-one-is-searchable`
are DELIBERATELY NOT NAMED.** They are the two permissible reciprocal targets of
`2026-12-30-saudi-moe-every-address-one-dead-host`, **exclusive to it on the board scored from disk today**,
and that row's ledger cell makes naming either of them the trigger that forces its flag to move. *A
commission can strand a held row from four cells away, and the only instrument that sees it is arithmetic
over `related:` run before the rails are written rather than after.*

**This row's own cell 8 has TWO reciprocal targets with room — `adek-five-test-pages` at 1 and
`adek-three-names-one-rule` at 2 — and BOTH are wanted by ZERO held rows**, scored from disk at this cell, so
this commission takes nothing from anybody and cannot become the board's zero-margin row on arrival. The
inbound limb's minimum of one is available twice over.
