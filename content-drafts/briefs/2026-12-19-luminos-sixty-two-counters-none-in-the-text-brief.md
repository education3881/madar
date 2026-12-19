# Editor's brief — `2026-12-19-luminos-sixty-two-counters-none-in-the-text`

**Edition 09 (programmes funded by foundations, NGOs and donors) · row 8 · commissioned 2026-12-19 by the
first content run of the Dubai day, at its fifth cell of the run.** Its table line is written in
`_STANDING_LEDGER.md` **at cell 1**, as every consecutive row since 2026-12-12 has done.

**Working title:** *Sixty-two counters, and not one of them in the text*
**Working dek:** The Luminos Fund puts sixty-two number counters across fourteen of the sixty-five live
pages it declares. Every digit sits in an attribute and the element a reader is served is empty. Five
country pages sum to the global total of 630,439 exactly and miss the teacher total by five — and the one
place the same labels appear beside digits in served text is a host the Fund does not own.

## Why this row exists, and where it came from

**The structural reason, written down before the editorial one.** Edition 09's window is **seven days**
(21–27 December) and its opening day takes **two** pieces, because `qa_selector_coverage` limb 1 reds when
the `current` edition holds exactly one approved piece. So the window needs **eight** and the edition held
**seven rows**. Every Edition 10 row is fenced to 28 December and Edition 08's last row ships 20 December,
so nothing outside the section can cover a day inside it. **This row is the eighth.** The arithmetic is in
the ledger's own Edition 09 section, written there by the second artefact of this run.

**Where the candidate came from:** the eighth-row door sweep of this same run
(`content-drafts/recon/2026-12-19-ed09-eighth-row-door-sweep.md`), which found candidate C (UNRWA, the
slate's third-ranked and the only unused commissionable one) **closed at the host** — 403 at the apex and at
`/what-we-do/education`, where the slate had recorded 200 on 12-12. Luminos was one of four **off-slate**
doors walked after that, and it was walked because its front page's own results block names what it counts
and serves no count beside it.

**The register is not new to this publication, and that was derived rather than remembered.**
`grep -ril luminos web/src/content/` returns `2026-05-28-ghana-cbe-curriculum` in both editions: that piece
cites `luminosfund.org/blog/a-curriculum-refresh-…` for **3,844 pages** of new Ghanaian materials and a
projected annual reach of **13,000** children. The 2025 Annual Report read today restates both as *"more
than 3,800 pages"* and *"around 13,000 out-of-school children each year"*. **So this publication's
seven-month-old citation holds, and that is the control**, not a collision: this is the second Madār piece
to cite the Luminos Fund, 205 days after the first, and the first to read its register as a subject.

## The finding, as measured at this desk on 2026-12-19

Every figure below was read from bytes fetched today, one request each, and counted by a script over the
saved documents. The register declares its own population, which is what makes the bound statable.

**The population.** `sitemap_index.xml` answers 200 at 1,308 bytes and declares **eight** children.
`page-sitemap.xml` declares **74** addresses, 74 of them distinct. Of the 74, **65 answer http 200 and nine
answer 301** — none 404, so the legacy trail is clean. Two of the nine are
`/the-numbers/` and `/long-term-impact/`, and **both 301 to the same address, `/results/`, which the same
sitemap also declares.**

**The channel, which is the spine.** Across the 65 live pages there are **62 `data-number-value`
attributes** on **14** pages, in **15 distinct values**. The element each one paints into is served
**empty**: `<span class="percent-value"></span>`, with the thousands separator supplied by a second
attribute, `data-number-separator=","`. On the front page the string `630439` occurs **exactly once in
418,958 bytes** and that once is inside the attribute; the separated form `630,439` occurs **zero** times.
The painting is done at render time by the theme's own counter script.

**The arithmetic, which closes on one count and misses on another.** Five country pages each carry a
cumulative block labelled *students served* and *teachers trained*:

| page | students served | teachers trained |
|---|---|---|
| `/ethiopia/` | 481,762 | 15,291 |
| `/ghana/` | 42,931 | 1,010 |
| `/liberia/` | 89,978 | 2,578 |
| `/lebanon/` | 11,213 | 565 |
| `/the-gambia/` | 4,555 | 391 |
| **sum** | **630,439** | **19,835** |
| **the global counter** | **630,439** | **19,840** |

**The children sum is exact. The teacher sum is five short.**

**One number, two labels.** `630439` carries *children given a second chance education* on the front page
and *children reached with joyful foundational learning* on `/our-impact/`, and appears a third time on
`/who-we-are/`. Two further global counters sit 788 apart with entirely different populations — `413973`
*children served in government schools* on `/our-impact/` and `414761` *parents and guardians engaged* on
the front page — and the piece must present them as the two different things they are.

**The other host.** Every one of those pages links *2025 Annual Report* in its own navigation to
`https://luminos-2025-annual-report.shorthandstories.com/`, which answers 200 at 1,095,284 bytes and is the
**only place the same labels appear beside digits in served text**:

| label, in the register's own words | the counters | the 2025 Annual Report |
|---|---|---|
| children reached with joyful foundational learning | 630,439 | **481,149** |
| children in government schools | 413,973 | **277,904** |
| teachers trained | 19,840 | **16,143** |
| transition into government schools | 95% | **95%** |

**Three of four disagree and the fourth agrees.** The report also prints its own headline figure two ways
in one document — `481,149` in the CEO letter and **`481, 149`**, with a space inside the thousands group,
in the *Decade in Numbers* display.

**The clocks, read from the register's own prose rather than inferred.** Two of the 62 counters have their
value printed as prose on the same page, and the prose dates them: *"Since launching in 2022, the program
has reached 4,555 children … through 2025"* (`/the-gambia/`) and *"Since 2016, Luminos has provided
high-quality education to 11,213 vulnerable children in Lebanon"* (`/lebanon/`). The four global counters
carry no date at all, while two of their immediate neighbours do and the two disagree: *3,045 government
classrooms using our approach in the 2025-26 school year* (front page) and *49% female students (2026-27
school year)* (`/our-impact/`).

**The register's own scope note, which must be quoted and must not be made to close the gap.**
`/ethiopia/` prints, under a second counter block headed *The 2026-2027 School Year*: **"These numbers
include both Luminos direct delivery classrooms and government adoption classrooms."** The Annual Report
separately prints *"233,915 Ethiopian children now have a second chance to learn through government adoption
of the Luminos Method."* Neither closes the 149,290 difference arithmetically, and the piece does not try.

## Rulings that bind this row

1. **The spine is the CHANNEL, not the disagreement.** Edition 09 already carries three pieces whose finding
   is a register's figures disagreeing with themselves — row 3 (*Eight numbers with no year*), row 4 (*Five
   figures, two clocks*), row 7 (*Six numbers for one programme*). A fourth piece resting on the
   disagreement alone is this edition repeating itself. **What no other row has is a register whose digits
   are not in its text at all**, and the body must open on that and return to it.
2. **Do not say the counters are hidden, and do not say a reader sees nothing.** The claim this publication
   can make is about bytes: the span is served empty, the digit is in an attribute, and the painting is done
   by script at render time. Anything about what a particular reader sees is a claim about a browser this
   desk did not run.
3. **Do not call any figure wrong, inflated or overstated.** The counters are undated and the report's
   figures are cumulative to a dated year. Report both with their own labels and let the reader hold them
   side by side. The one arithmetic sentence permitted is the one between two published figures: the
   difference of 149,290 exceeds the largest annual reach the report itself claims (103,523) — stated as
   arithmetic, never as an allegation.
4. **Every figure as read, with its own label, from the bytes.** No figure composed, none averaged, none
   carried from a search summary. The attribute values are read from the markup and the report's figures
   from served text, and the body says which is which every time.
5. **The 95% must be reported as the agreement it is.** A piece that lists three disagreements and leaves
   out the fourth row of its own table is building the comparison it wants.
6. **The 4,555 and the 11,213 are NOT counter-examples to the channel finding and must not be dressed as
   such.** They appear in prose elsewhere on the same page, not in the counter element, and the body says
   so in those words. The same applies to `92`, `77`, `89`, `90` and `95`, whose digits occur in prose on
   their pages; a substring match on a two-digit value is not evidence of anything, and the body makes no
   claim resting on one.
7. **`2x` and `9x` sit in the same numeric attribute as the counts** (*twice as likely*, *nine times
   faster*). Report it as the fact it is. It is not a defect.
8. **AMENDED AT CELL 2, AND THE AMENDMENT REVERSES THIS RULING.** It read: *the two 301s are housekeeping,
   not a finding — `/the-numbers/` and `/long-term-impact/` both redirect to `/results/`, which the same
   sitemap declares and which answers. One sentence at most.* **`/results/` DOES NOT ANSWER. It is itself one
   of the nine, and it redirects to `/our-impact/`.** So the register declares a page called *the numbers*,
   and following it lands on another declared redirect, and following THAT lands on the page whose numbers
   are not in its text. Three of the nine are declared addresses redirecting to other declared addresses that
   also redirect — `/the-numbers/`, `/long-term-impact/` and `/why-education/` — and a fourth, `/donate/`,
   leaves for a fourth host, `luminos.donorsupport.co`. **It gets its own section, and the sentence that
   called it housekeeping was written before the second hop was read.** *A redirect target was assumed to be
   a destination because the sitemap declared it; the status code was one request away and the brief guessed
   instead.*
9. **Name both hosts, every time, and never write "the register" where two are in play.** The Fund's own
   `luminosfund.org` and the `shorthandstories.com` subdomain its navigation points at are two different
   hosts, and the whole point of the last section is which figures live on which.
10. **The Editor's standing condition is met on the apex register itself and the body shows it.**
    `/ethiopia/` quotes **Mesfin Yacob, Sodo Zuria Woreda School Improvement and Supervision Directorate
    Team Leader**, described on the page as an Ethiopian government district-level official, and names staff
    with their posts in the present tense (Dr. Alemayehu "Alex" Hailu Gebre, Senior Director of Programs,
    Ethiopia; Dr. Caitlin Collis, Director of Programs; Yadesa Asfaw, Country Manager, Ethiopia). The
    Annual Report names four more with posts. **The condition is met on the Fund's own host and not only on
    the report host**, and the draft states which name it took from which.
11. **Declare the bound in the body, in prose.** Eight sitemap children, 74 declared page addresses, 65 live,
    14 carrying a counter, 62 counters, 15 distinct values. A reader must be able to tell what was counted
    and what was not: the post, project, category, tag, team-filter and author sitemaps were **not** swept,
    and the body says so.
12. **Rails point at shipped slugs only** (the 2026-11-29 binding). `2026-05-28-ghana-cbe-curriculum` is the
    natural first rail and is approved and served in both editions. The remaining rails are chosen at cell 2
    from the approved corpus, and cell 8 re-counts room before writing a reciprocal.

## What is NOT established, and must not be written as though it were

- **Why the two places differ.** Direct delivery versus government adoption is the register's own note, and
  it is an explanation available to a reader, not a reconciliation this desk has performed.
- **Whether the counters are maintained.** Nothing on the register dates them, and the absence of a date is
  the finding; a claim about staleness would need a second reading on a second day.
- **Whether a reader with script sees the same number this desk read from the attribute.** Not tested.
- **Anything about the other six sitemap children.** Not swept.

## Sources the draft opens and reads for itself

1. `https://luminosfund.org/sitemap_index.xml`, `page-sitemap.xml` — the declared population.
2. `https://luminosfund.org/` — six counters, 418,958 bytes, 5,013 characters of served text.
3. `https://luminosfund.org/our-impact/` — twelve counter attributes, 330,733 bytes.
4. `https://luminosfund.org/who-we-are/` — one counter, 214,654 bytes.
5. `https://luminosfund.org/ethiopia/`, `/ghana/`, `/liberia/`, `/lebanon/`, `/the-gambia/` — the five
   country pages, their two counter blocks each, the scope note and the named official.
6. `https://luminos-2025-annual-report.shorthandstories.com/` — the 2025 Annual Report, 1,095,284 bytes,
   9,612 characters of served text.
7. `https://luminosfund.org/blog/a-curriculum-refresh-strengthening-ghanas-cbe-program/` — already cited by
   this publication on 2026-05-28, re-read for the control above.
