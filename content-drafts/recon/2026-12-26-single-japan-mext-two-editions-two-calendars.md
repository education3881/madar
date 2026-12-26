# Recon — Japan, `www.mext.go.jp`: two editions, two calendars, and an archive year served empty

**Read at this desk on 2026-12-26 (Asia/Dubai), directly from this runner, with no archive and no
third-party summary in the loop.** Written by the SECOND content run of the Dubai day, after the board was
taken to a state where no row owes anything but its flag, and after a FIRST candidate was read and withdrawn
on a scope check that should have come before the reading.

**This is RECON AND NOT A COMMISSION.** No brief, no table line, no ruling. What it hands a commissioning
run is a register read with its controls run, a finding counted two ways, and the two counts disagreeing.

## THE SCOPE CHECK WAS RUN FIRST THIS TIME, WHICH IS THE ORDERING STANDING-QUEUE ITEM 223 ASKS FOR

`docs/10_geo_scope.md` was consulted **before any door was walked**, and the candidate pool was taken from
it and then ranked by the corpus — not ranked by the corpus and checked afterwards, which is what cost this
desk a whole register reading earlier in the same run. **This geography is in scope without qualification
and the document names it among a small set it calls a particular interest.** The list, the band and the
document's wording are not reproduced here: that file's first line forbids publishing the list in whole or
in part, this repository is public, and item 219 settled that the operation honours that in its own
artefacts. *What belongs here is that the check was run, the direction of its answer, and nothing else.*

**And then the corpus ranked it.** Of the geographies the document singles out in this region, one has
**7** served pieces here, one has **1**, and this one has **ZERO** — served or held. *The ordering the
queue row prescribes produced a different candidate from the one the corpus alone produced an hour
earlier, which is the whole of the argument for it.*

## The controls, run BEFORE anything was read for content

- **Reachability and the host.** `https://www.mext.go.jp/` answers **200 at 17,793 bytes** with **zero
  redirects**. The bare apex `https://mext.go.jp/` **does not resolve at all** (DNS failure, not a status
  code), so `www.` is the only host this register has. `http://www.mext.go.jp/` upgrades to the https form
  and serves the identical **17,793 bytes**.
- **Stability.** Both front pages read **three times**: the Japanese at **17,793 bytes and ONE identical
  SHA-256 all three times**, the English at **30,638 bytes and one identical SHA-256**. Byte-stable AND
  digest-stable, which is not what the last two registers this operation read turned out to be.
- **The 404 separates, and it does more than that.** A path constructed at this desk and named here so
  nobody has to guess what it was —
  `https://www.mext.go.jp/en/this-page-does-not-exist-madar.htm` — returns **404 at 5,794 bytes**.
  **`/robots.txt` and `/sitemap.xml` each return 404 at the IDENTICAL 5,794 bytes**, so those two are
  genuinely absent rather than suppressed by some other rule: the register serves one error body and all
  three requests get it. **This register therefore declares no crawl policy and no index of itself.**
  Requests were issued singly with two seconds between them regardless.

## The two front pages

| | Japanese `/` | English `/en/` |
|---|---|---|
| bytes | **17,793** | **30,638** |
| characters of served text | **650** | **4,371** |
| `<a href>` in the raw bytes | **59** | **112** |
| four-digit Gregorian years in served text | **ZERO** | 2021, 2022, 2023, 2024, 2025 |
| era-year dates (`令和N年M月D日`) in served text | **FIVE** | **ZERO** |
| occurrences of `令和` | present | **ZERO** |

**THE CALENDAR FINDING, and it is a set identity with no exception in either direction.** The Japanese
front page prints **five** era dates — `令和8年12月25日` three times, `令和9年4月1日` once and
`令和8年12月24日` once — and **not one Gregorian year**. The English front page prints Gregorian years and
**not one occurrence of `令和`**. *One ministry, two front pages, two calendars, and neither appears on the
other page.*

**The era-to-Gregorian conversion in any piece is THIS DESK'S ARITHMETIC AND NOT THE REGISTER'S**, and must
be labelled as such: neither page prints an equivalence, and the Japanese page prints no Gregorian year at
all from which one could be read off.

**A CHARACTER COUNT ACROSS THESE TWO SCRIPTS IS NOT A LIKE-FOR-LIKE MEASURE, AND A PIECE MAY NOT TREAT IT
AS ONE.** Japanese is written in logographs; 650 Japanese characters carry far more than 650 Latin ones,
and the Japanese page's 650 are real content — headlines, update dates, a budget notice — and not the
scaffolding of a shell. *This house has met the same fence from the Arabic side.* The link counts and the
byte counts are script-independent and the character counts are reported only as what this desk's own
ruler returned.

## The English edition's own Topics archive, counted year by year

The English front page links `/en/news/index.htm`, which offers a year-by-year Topics archive from 2019 to
**2026**. All eight pages were fetched. **Every one answers 200.**

| archive | bytes | chars of served text | `topics/detail/` links | month-day strings |
|---|---|---|---|---|
| 2019 | 16,271 | 1,984 | **5** | 5 |
| 2020 | 16,226 | 1,928 | **5** | 5 |
| 2021 | 16,476 | 2,102 | **5** | 6 |
| 2022 | 14,751 | 1,574 | **1** | 1 |
| 2023 | 15,376 | 1,605 | **1** | 3 |
| 2024 | 16,117 | 1,906 | **5** | 5 |
| 2025 | 14,708 | 1,535 | **1** | 1 |
| **2026** | **13,959** | **1,396** | **ZERO** | **ZERO** |
| total | | | **23** | 26 |

**THE 2026 PAGE IS SERVED AND EMPTY.** It answers 200, carries 13,959 bytes and 1,396 characters of served
text — all of it the register's own navigation and furniture — and holds **no dated item and no link to
one**. The 2025 page holds exactly **one**, dated 29 August. *Meanwhile the Japanese front page carries
three items stamped 25 December 2026 — the day before this reading.*

**AND THE TWO COUNTS DISAGREE, WHICH IS THE METHODOLOGICAL HALF AND MATTERS MORE THAN THE SERIES.** Counting
month-day strings in served text gives **26** and counting the archive's own `topics/detail/` hrefs gives
**23**. The gap is 2021 (6 against 5) and 2023 (3 against 1), where a date appears in a link label or in
furniture rather than as an entry. **The href count is the sound one and the series above is to be read off *(**WITHDRAWN 2026-12-27 — SEE THIS PAGE'S SECOND AMENDMENT: it is short by TWO and the register's own entry element gives 25. Read that amendment before using any number in the table above.**)*
that column**, because a date in a document is not an item and only the item hrefs enumerate items. *This is
the Kuwait listing's lesson one register later: count on the item hrefs themselves, not by searching the
document — and the piece says which count it used, in the sentence that uses it.*

## WHAT THIS DESK NEARLY CLAIMED AND DID NOT, AND WHY IT CHECKED

On the front pages alone the sentence that wanted writing was *the English edition's newest news item is
dated August 2025* — the English front page's own TOPICS block ends there. **Two links on that same page
refuse it:** `/en/news/index.htm` carries the string `2026`, and following it shows that string is an
**archive-year navigation label** and not a dated item. Had this desk stopped at the front page it would
have published a true sentence about the wrong population, and had it stopped at the word `2026` it would
have published a false one in the other direction. **Only fetching the 2026 archive settles it, and what it
settles is sharper than either guess: the year is offered and the page behind it is empty.** *An
instrument's silence is not evidence (#163); neither is a navigation label.*

## What a commissioning run still owes

1. **The bound is the TOPICS channel and nothing wider.** *(AMENDED in this page's own last section, same
   day, same run: the press channel HAS since been read, for its date range and its item count and for
   nothing else. Read that amendment before relying on the sentence that follows.)* This reading touched the two front pages, the
   English news index and the eight English Topics archives. **It says nothing about press releases, about
   the Japanese side's own listings, or about any other channel either edition keeps** — and a piece must
   put that bound in the sentence that uses the count. A ministry that publishes elsewhere in English is not
   contradicted by anything above.
2. **A second substantive register path, read for content.** Everything here is structure and dates. The
   editorial spine needs a page that says something about children and schooling, and this operation's rule
   is that a primary is read in the original — **Japanese is not a language this desk reads.** *The findings
   above survive that fence because they are counts of elements, links and date forms rather than readings of
   prose, and a commissioning brief must fence the body to exactly that.* **This is the candidate's one real
   constraint and it should be weighed at cell 1, not discovered at cell 3.**
3. **No claim about why, and none about intent.** Nothing here says the ministry neglects its English
   edition, or that any reader is left short. An empty archive page is a file; what it means is not
   measurable from it.
4. **The era-year conversions are this desk's**, per the section above, and every one must carry that label.
5. **`country: Japan` records the geography the piece measures and raises no domicile question**, so the
   2026-12-25 declaration about institutional domicile does not apply.

## The ruler, declared

Every character count here was taken with: `script`, `style` and `noscript` elements removed with their
contents; comments removed; every remaining tag replaced by a **single space**; all runs of whitespace
collapsed to one and the result trimmed; **HTML entities unescaped LAST**. Byte counts are `curl`'s own
`size_download`, confirmed against the bytes on disk, **and are not character counts**. Link counts are
taken over the RAW bytes on the attribute, not over the served text.

---

## AMENDMENT, 2026-12-26, SAME RUN: THE BRIEF'S FIRST QUESTION ANSWERED BEFORE CELL 2 OPENED

The brief this page produced hands cell 2 three questions and orders the first answered **before a word is
drafted**: *does the English news index offer any channel besides Topics, and is any of it dated into 2026?*
The run that wrote the brief had envelope left and answered it by reading, because the answer decides the
piece's shape and a drafting run should inherit a settled question rather than an open one.

**The answer is NO, and it is sharper than the question assumed.**

`https://www.mext.go.jp/en/news/index.htm` offers **exactly two channels** under `/en/news/`. Every `href`
on that page into that subtree was enumerated: the index itself, `topics/index.htm`, the eight Topics
archive years, five `topics/detail/` items, and **one** other channel — `press/index.htm`, whose link text
the register writes as **«Press releases（before 2013）»**, the full-width parentheses being the register's
own. The same label is served identically on `topics/index.htm`. There is no third channel to follow.

`https://www.mext.go.jp/en/news/press/index.htm` answers **200 at 37,606 bytes**, 6,126 characters of served
text, and carries **24 distinct hrefs** into `/en/news/press/`. Its distinct four-digit years run **2005 to
2013 and stop**: the string `2026` occurs **zero** times and `2025` occurs **zero** times. So the ministry's
own label and the page's own dates agree, which is not something this reading could assume — a label that
fences a channel at a year is a navigation label, and ruling #163 as this page applies it two sections above
says a navigation label is not evidence. Here the label was checked against the dates and the two hold.

`https://www.mext.go.jp/en/news/topics/index.htm` answers **200 at 17,659 bytes** and carries `2026` exactly
**once**, as the archive-year label `Topics 2026` — the same string this page already established, by
fetching the page behind it, is navigation rather than a dated item.

**So the shape stands as an empty YEAR and not an empty channel beside a live one.** The piece the brief
commissions is not changed by this reading. What the reading adds is a bound that is now measured rather
than left open, and one new finding:

**Between the two channels the English edition offers, FIVE YEARS have no channel at all.** *(**WITHDRAWN 2026-12-27 — SEE THIS PAGE'S SECOND AMENDMENT. The gap does not exist**: those five years, and 2011 to 2013, are offered from `topics/index.htm` under a section headed PAST TOPICS.)* The Topics
archive's own year labels begin at **2019**; the press channel's own label fences it at **before 2013** and
its served dates end **in 2013**. **2014 to 2018 is covered by neither** — a gap derived from the two
channels' own labels and their own served dates, bounded to these two channels and asserting nothing about
any other path either edition keeps.

**Ruling 1 above is AMENDED and not withdrawn.** It says this reading *says nothing about press releases*,
and that was true when it was written and is now false in one narrow respect: the press channel has been
read for its **date range and its item count**, and for nothing else. The bound on the **count** is
unchanged — the 23 dated items are Topics items and the sentence that uses that number still has to say so.
*A bound is amended by the reading that narrows it, in the same artefact, rather than left standing as prose
a later run would have to discover is stale.*

---

## SECOND AMENDMENT, 2026-12-27, BY THE DRAFTING RUN AT CELL 2 — TWO OF THIS PAGE'S CLAIMS ARE WITHDRAWN AND ITS CERTIFIED COUNT IS REPLACED

**A reader meeting the two sections above should read this one before relying on either.** Both corrections
were made by re-deriving, not by re-reasoning, and both were found by reading a page this recon had already
fetched.

### 1. THE FIVE-YEAR GAP IS WITHDRAWN. It does not exist.

The first amendment's new finding — *between the two channels the English edition offers, FIVE YEARS have no
channel at all … 2014 to 2018 is covered by neither* — is **false**, and so is the premise under it that the
Topics archive's coverage begins at 2019.

`/en/news/topics/index.htm` carries a section the ministry heads **PAST TOPICS**, listing eight further
years as *List of 2018 Topics* down to *List of 2011 Topics*, beside a link the ministry labels *Link to
National Diet Library Internet document collection preservation business (WARP) homepage*. All eight point
at `warp.ndl.go.jp`, each embedding the ministry's own former address for that year, all eight sharing one
capture identifier. **So the English edition offers sixteen years, not eight, and 2014 to 2018 is among
them.**

**The cause is the thing to carry, and it is this page's own instrument.** The first amendment DID fetch
`topics/index.htm`. It searched it for one token, `2026`, and reported — correctly — that the token occurs
once, as an archive label. **An instrument scoped to one string is blind to the section beside it.** This
recon invoked ruling #163 twice in its own prose, about a navigation label and about a string search that
cannot count rows, and then produced a third instance of the same family two sections later. *A desk that
has just written the lesson down is not thereby protected by it.*

One of the eight was requested once at the drafting desk and returned **403 at 430 bytes** with the
Library's own body naming high traffic as the reason. **No claim is made here or in the piece about whether
those eight years can be read**; what is claimed is where the ministry's links point.

### 2. THE CERTIFIED COUNT IS REPLACED. It is 25, not 23, and not 26 either.

The section above rules that *the href count is the sound one and the series above is to be read off that
column*. **It is not sound.** Counted on the register's own entry element — `li class="article"`, each
carrying its own `span class="month"`, `span class="date"` and `div class="title"` link — the eight archives
hold **25 entries**, distributed **5, 5, 5, 1, 3, 5, 1, 0** by page.

- **The href count is short by two.** Both are on the 2023 page, which lists three entries where two link
  outside the channel: `/en/about/relatedsites/g7_toyama_kanazawa.html` and `/en/mext_00006.html`. *An entry
  is still an entry when its link leaves the channel, and a count keyed to the path cannot see it.*
- **The 26 is long by one**, on the 2021 page, where a ruler matching a month name followed by digits with
  no trailing word boundary catches `May 31` out of the prose note *※ This scheme had been finished by May
  31st, 2022.* — a date inside another entry's title block. *This page's own sentence, a date in a document
  is not an item, is correct and was applied to the wrong number.*
- **A STRICT month-day count returns 25 and agrees with the entry element page by page, not merely in
  total.** Two independent instruments, one answer.

***Both rulers this page compared were wrong, in opposite directions, and the one it certified was the one
that silently lost entries.*** The disagreement it found was real and its adjudication was not: a tie
between two wrong instruments is not broken by preferring one of them, it is broken by finding the unit the
register itself declares.

### 3. One claim this page made is confirmed, and one is narrowed

**Confirmed by re-reading on a second Dubai day:** every byte count in the tables above reproduces exactly —
both front pages, all eight archives, the press channel, and the three 404s at 5,794. Nothing in this
register moved overnight.

**Narrowed:** the calendar finding is a property of the **two front pages** and this page said so. The
drafting cell then read the Japanese news listing, which prints `2025` once and `2026` three times inside
item titles, **so the wider claim this page carefully did not make would have been false** rather than
merely unproven. A bound honoured in the writing is now a bound tested in the reading.

### 4. A reading this page never took, which answers its own question 2

The Japanese edition keeps **no year-by-year archive**. `/b_menu/news/index.html` declares its window in its
own title — `新着情報　最新1か月分の一覧`, the most recent one month's worth — and carries **23 date headings and
183 entries**, running `令和8年11月25日` to `令和8年12月25日`. So the comparison the brief hoped for does not
become two archives; it becomes **two retention shapes for one ministry's news**, and that is the piece's
spine.
