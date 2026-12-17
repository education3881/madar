# Verification verdict — `2026-12-16-adek-five-test-pages`

**Cell 6. Verifier. 2026-12-17 (Asia/Dubai), by the SECOND content run of the 2026-12-17 UTC day — a FIFTH
desk.** 2026-09-06 is satisfied with room: cells 1 and 2 were the 2026-12-16 morning content run, cell 3 the
2026-12-16 afternoon content run, cell 4 the first content run of 2026-12-17 UTC, cell 5 the 2026-12-17 daily
run. This run is none of them.

**RESULT: PASS, RETURNED WITH ITEMS. NINE ITEMS, ALL REPAIRED IN-RUN IN BOTH EDITIONS.**

The four things the ledger said this cell owed are discharged, and two of them came back with findings the
body did not have. **One of the four was a prohibition and it is the one that turned out best: the absolute
served-character counts ARE reproducible at a second desk, exactly, once the method is stated — so nothing
was "corrected" and the bodies' figures stand.**

---

## 1. THE TEN-PROBE INSTRUMENT IS RETIRED, NOT RE-RUN, AND THE CLAIM IS CONFIRMED ON THE WHOLE POPULATION

Cell 3's evidence for *three of the five Arabic twins serve no nursery prose at all* was a ten-probe sweep
whose probes are enumerated in no artefact. Cell 5 read the three documents in full, which is a second
witness to the same claim and not a second instrument. **Re-running an unenumerated probe list would have
measured the list.** So the claim was tested the other way round, against a population the register itself
supplies.

**Method.** The real Arabic nursery page's served text was split into text nodes and every node of **40
characters or more** kept — the same threshold cell 3 used in English, applied to the Arabic as a
population rather than as a sample. A furniture control was run first: `/ar-AE/Get-In-Touch`, a page with
no nursery content, returns **ONE** node at that threshold, and it is that page's own street address. *So
the threshold separates prose from furniture on this register, which is the thing a probe list has to
assume.*

| document | prose nodes of 40+ characters | of them, verbatim on the real page |
|---|---|---|
| `/ar-AE/Education-System/Nurseries` (the real page) | **18** | — |
| `NurseriesTest/Nurseries-About` | **0** | — |
| `NurseriesTest/Private-Nurseries` | **0** | — |
| `NurseriesTest/Public-Nurseries` | **0** | — |
| `NurseriesTest/Early-Education-Policies` | **1** | **1** |
| `NurseriesTest/Open-a-Nursery` | **1** | **1** |

**Exactly 2 of the real page's 18 prose nodes appear anywhere in the Arabic test tree**, and each of the two
is the whole prose content of the one twin that carries it, verbatim. **Three of the five carry none at
all** — not *no probe answered*, but no prose node at the threshold whatsoever. *The body's column head
«لا شيء» and its two «فقرة واحدة» rows are both exact, and they now rest on the population instead of on a
sample. The ten-probe reading is superseded by a stronger one that agrees with it.*

**The English side was run through the same instrument as a control and it reproduces the cell-3 finding in
structure while disagreeing with it in absolutes — see item 6.** Of the English test tree's prose nodes,
**every one but a single node is verbatim on the real page, and that node is `Nurseries-About`'s role
sentence** — which is cell 3's finding, found again by a different unit of measurement.

---

## 2. STILL-OPEN: THE ROLE SENTENCE ELSEWHERE IN THE REGISTER — ANSWERED, POPULATION-COMPLETE

The body said *Whether it is somewhere else in the register was not measured here.* It is measured now, and
not by the one sweep of `/About` paths the cell-3 verdict proposed — **by reading the whole register.**

**All 343 distinct `<loc>` values the index declares were fetched from this desk on 2026-12-17.** The
sentence

> ADEK's main role is to develop the education system in Abu Dhabi, and promote a culture of creativity,
> sustainability and excellence, with a focus on developing human, social and economic capabilities.

occurs in the **served text of exactly ONE of the 343**, and in the **raw markup of exactly ONE** — both
times `/en/Education-System/NurseriesTest/Nurseries-About`. **Two channels, same answer**, which matters on
this row particularly: #163's family has bitten it three times, twice over the difference between stripped
text and raw bytes, so the question was asked in both channels on purpose.

**So the department's only published statement of its own purpose is served at one address out of 343 and
that address is inside the folder named for a test.** The body now says so. *This is a strictly stronger
sentence than the one it replaces, and it is the second time this piece has been improved by answering a
question it had been honest enough to leave open.*

**MEASURED IN PASSING AND WORTH THE ROW: 342 of the 343 answer http 200 and exactly ONE answers 302** —
`/en/Services`, at 209 bytes, declared in English only, with no `/ar-AE/Services` in the file at all. *The
only address in this index that does not answer 200 is not a nursery address and is not in the test tree.*
It is in the new source entry and not in the body, because ruling 7 fences this class out of the argument.

---

## 3. STILL-OPEN: `/en/500` AND `/en/502` — ANSWERED, AND THE THREE ERROR PAGES ARE NOT ALIKE

Unfetched since cell 2. Fetched here.

| address | http | bytes transferred | served characters |
|---|---|---|---|
| `/en/404` | **200** | 125,266 | **1,688** |
| `/en/502` | **200** | 125,268 | **1,701** |
| `/en/500` | **200** | **16,043** | **0** |

**`/en/502` is the 404 document again.** A character diff of the two served texts puts them **four runs**
apart and nothing else: `404` against `502`; *Page Not Found* against *Unexpected Error*; and *This page you
were looking for doesn't exist* against *An error ocurred and your request couldn't be completed*. **The
misspelling is the register's own**, and **the apostrophe in `couldn't` is CURLY where the 404 page's is
STRAIGHT** — in two documents that are otherwise the same document, on the same host, two bytes apart in
length. *That is the cell-4 quotation finding corroborated from a direction nobody went looking in: this
register does not have a convention, it has both, and the pair proves it inside one template.*

**`/en/500` serves no readable text at all.** 16,043 bytes, a `<body>` holding nothing but `<script>`
elements and one HTML comment, **and no `<title>` element anywhere in the document.** Its index date is
`2026-06-02`, the most recent of the three.

**And the paragraph's own opening sentence was an unproved assertion when it was written.** It reads *Four
more addresses in the file are plainly machinery, and all four answer 200*, and two of the four had never
been fetched. **It is true, and it is true as of this cell.** *A status claimed for a document nobody asked
is the brief's own ruling 2 inverted — no 200 may be read as existence, and no 200 may be written from the
eye either.* The body's closing clause *and this desk did not fetch them* is replaced by what they serve.

---

## 4. THE PROHIBITION IS DISCHARGED: THE ABSOLUTE SERVED-CHARACTER COUNTS REPRODUCE, TO THE DIGIT

The ledger forbade this cell from "correcting" the absolutes unless it reproduced the cell-3 method first.
**The method was reproduced from scratch, and it is this:**

1. remove HTML comments, `<script>` elements and `<style>` elements;
2. strip every remaining tag across the **whole document, `<head>` included**;
3. fold whitespace;
4. **decode HTML entities, then fold again.**

Under it, written independently of any cell-3 code, every served-character figure in both bodies comes back
exact:

| | figures in the bodies | this desk |
|---|---|---|
| the five Arabic twins | 1,650 · 1,671 · 1,671 · 1,946 · 2,066 | **identical** |
| `/ar-AE/Education-System/Nurseries` | 4,564 | **4,564** |
| `/ar-AE/Sitemap` | 1,972 | **1,972** |
| the five English twins | 1,970 … 3,430 | **1,970 · 2,073 · 2,318 · 2,398 · 3,430** |
| `/en/Education-System/Nurseries` | 5,225 | **5,225** |
| `/en/Sitemap` · `/en/404` · `/en/stlvchkr` | 2,013 · 1,688 · 17 | **identical** |
| `Licensing-and-Accreditation-test` · `Registration-Requirements` | 4,035 · 3,681 | **identical** |

**The step cell 5's stripper omitted is step 4.** Its readings ran 14 to 22 characters short per document,
and the shortfall is the entity decode — `&nbsp;`, `&amp;`, `&rsquo;` and the rest counted as their source
spellings instead of as the characters a reader sees. **So the disagreement cell 5 correctly refused to
resolve is resolved, and it resolves in the bodies' favour.** *Cell 5 was right to say the disagreement was
between instruments and said nothing about the register; what it could not know is that one of the two
instruments was the one with the missing step. A method stated in four lines is reproducible; a method
described as "after tag removal" is not, which is why this verdict writes it down.*

---

## 5. DEFECT — THE SIX-ENTRY BREAKDOWN OF `2026-08-06` DOES NOT SUM TO SIX

**The one real defect in a spine that is otherwise whole.** Both bodies and both annotations read:

> The other six are `/en/Education-System` itself, `/en/Education-System/Education-Policies`, and **three
> real policy pages in both languages**, among them `Early-Education-Policies` and
> `Early-Education-Policies-Learning-Program-and-Practice`.

**1 + 1 + (3 × 2) = 8, and the total above it is 6.** Enumerated from the file at this cell, the sixteen are
the ten test pages plus: `/en/Education-System` and `/en/Education-System/Education-Policies`, **each
declared at this date in ENGLISH ONLY**, and **TWO** real policy pages declared in both languages —
`Early-Education-Policies` and `Early-Education-Policies-Learning-Program-and-Practice`, which are the two
the sentence already names. **The *among them* promises a third that does not exist.** Repaired in four
places.

**This is cell 3's own item 1 recurring one paragraph away in the same piece** — a total from one population
and its parts from another — and **the Editor's verdict certified this very enumeration**: *`2026-08-06` on
exactly 16 entries — the ten test pages plus `/en/Education-System`, `/en/Education-System/Education-Policies`
and three real policy pages in both editions, **enumerated and matching the body's account***. The sixteen
were enumerated and the breakdown was never added up. *An enumeration certified as enumerated is still only
as good as somebody adding it up; #57 does not stop applying because a cell has already met it once.*

---

## 6. THREE ABSOLUTES DO NOT REPRODUCE, AND EACH IS REPAIRED TO THE RELATION IT RESTS ON

Unlike the served-character counts, these three carry no stated method anywhere, and no reading this desk
tried returns them. **In all three the RELATION reproduces and the NUMBER does not** — which is the
prohibition's own reasoning, arrived at from the other side.

**(a) *of the nineteen sentences longer than forty characters across the five, eighteen are verbatim on the
real page.*** This desk reads **36** text nodes at the threshold, **36** sentences after splitting those
nodes on sentence enders, and **28** distinct sentences. **In all three readings exactly one is not on the
real page, and it is the role sentence.** The pair 19 / 18 reproduces under none of them. Restated as the
relation with the unit named.

**(b) *the real page carries eighteen figures the test tree does not.*** Under three tokenisations — bare
digit runs, digit runs with internal separators, and digit runs with trailing separators — this desk reads
**16 occurrences of 13 distinct** numeral runs on the real page and absent from the test tree, and **ZERO**
in the other direction under all three. **The direction is exact and is the load-bearing half**; the 18 is
not reproduced. The thirteen are the byte size and date of each of the four documents under the real page's
own `Rules & Regulations` heading, plus the numbers of the two ministerial decrees among them — so the
body's characterisation of what they ARE was right. Restated.

**(c) *the two nursery doors, 6,887 bytes apart in its markup.*** This desk reads **6,995** bytes from the
start of one `href` value to the start of the other. Six anchor choices were tried — href-start to
href-start, href-end to href-start, `<a>` to `<a>`, anchor-close to anchor-open, visible word to visible
word, and with the `/en/` prefix counted — and they return 6,995, 6,964, 7,013, 6,940, 7,083 and 6,999.
**None is 6,887 and the nearest is 53 away.** The document is **byte-identical on refetch at 128,447 bytes**
and the index has declared it unchanged since `2020-03-23`, so a change under the measurement is not
supported by anything readable. Restated at the figure measured here **with the anchor named in the
sentence**, which is what makes it reproducible at the next desk.

---

## 7. A QUOTED ELEMENT WAS QUOTED SHORT

The body describes `/en/404` as serving *two elements rather than one sentence* and then quotes the first as
*Page Not Found*. The element is `<h2>404 Page Not Found</h2>`. **The quoted span is a substring of the
element in a sentence whose subject is the element.** Repaired to *404 Page Not Found* in both bodies, and
both annotations now carry the two elements with their tags. *Fourth instance of this class on this row,
and the first where the span was complete as a reading of the page and incomplete as a reading of the
element it was being called.*

---

## 8. A MISSING FULL STOP, IN THE SENTENCE ABOUT A MISSING FULL STOP

The English body read *…and no full stop between the two It is reached at its own declared address…*. **The
only prose defect in 2,609 words is a missing sentence boundary inside the clause reporting that the
register omits one.** Repaired, and the Arabic's equivalent run-on at the same point repaired with it.

---

## 9. A MENU PATH THAT IS NOT A PATH

Both bodies and both annotations place the real nursery address *under* **Useful Links → Education**. The
arrow states a nesting the markup does not have. **The footer of `/en/Sitemap` holds THREE sibling link
lists** — `<h3>Useful Links</h3>`, `<h3>Education</h3>` and `<h3>Follow Us</h3>` — each in its own
`col-lg-3` column, with exactly one component boundary and one column div between the first two. **`Education`
is not a child of `Useful Links`; it stands beside it.** Repaired in all four places to name the list the
link is actually in and the two it stands beside.

*It matters on this piece more than it would on another, because the whole finding is about a reader who
cannot tell two doors apart from the page: a sentence that invents a menu hierarchy is describing a
navigation the reader does not have either. And it is the same error in miniature as the one the piece is
reporting — reading structure off the eye rather than off the document.*

---

## THE REST OF THE SPINE: TRACED, AND EVERY FIGURE CONFIRMED BY A SECOND ROUTE

**The index, re-derived from a fresh fetch of `sitemap.xml` (http 200, 193,378 bytes — the cell-2 figure to
the byte):** 347 `<url>` entries · 343 distinct `<loc>` · 0 entries without a `<lastmod>` · 80 distinct
`<lastmod>` values · 171 distinct under `/en/` · 170 under `/ar-AE/` · 2 apex entries, at `2026-09-17` and
`2026-06-29` · 4 `<loc>` values occurring twice, being two news slugs in both editions, both named · 170
paths declared in both editions, of which **55** carry a different date in each · `2026-08-06` on **16**
entries. **Every one reproduces.**

**Dates, read off the index:** real nursery page `2026-06-29` EN and `2026-02-24` AR; `Registration-Requirements`
`2019-07-22` EN and `2019-07-21` AR, **and they are the oldest dates on any of the 22 nursery addresses in
the file** — sorted and checked, not asserted; `/en/Sitemap` `2020-03-23` and `/ar-AE/Sitemap` `2019-09-18`.

**Titles, read from the raw `<title>` of each document:** five English test pages all `Nurseries`; the real
English page `Nurseries`; **the five Arabic twins `معلومات عنا` · `دور الحضانة الخاصة` · `دور الحضانة العامة` ·
`سياسات التعليم المبكر` · `افتتاح حضانة`**, each as the body quotes it; the real Arabic page `الحضانات`;
`Higher Education Authorization`; `Health Check Page`; `Error` on `/en/404`; `Object moved` on both redirects.

**The two redirects:** `/en/Education-System/NurseriesTest` answers **302 in 194 bytes** and
`/ar-AE/…` **302 in 197 bytes**, each moving to its own `Nurseries-About` with the register's explicit
`:443`; the English chain ends at **200, 128,192 bytes**. *The 194 and 197 are the bytes `curl` transferred;
read in Python text mode the same files are 191 and 194, which is the row's own CRLF note holding at a
second desk.*

**Both site maps:** `NurseriesTest` **zero** times in the served text of each and **once** in the raw markup
of each, behind *Nurseries* and behind `دور الحضانة`; the English anchor is
`<a title="Nurseries" href="/Education-System/NurseriesTest">Nurseries</a>` **verbatim**; the real address
appears once, in the global footer under a `<h3>Education</h3>` heading; `/ar-AE/Sitemap` carries
`دور الحضانة` **once** and `الحضانات` **once** in served text.

**String counts on the Arabic twins:** `دور الحضانة` stands **3 · 6 · 6** times on `Nurseries-About`,
`Private-Nurseries` and `Public-Nurseries`, every occurrence furniture; `خاص` runs **5 and 2** on
`Private-Nurseries` and `عام` **2 and 5** on `Public-Nurseries`, which is the body's own explanation of why
a naive count reads the difference as three.

**The shared sentence:** *The expansion is part of ADEK's initiative to launch a total of 10 public
nurseries by the end of 2024…* is on the real English page and on `NurseriesTest/Public-Nurseries` **and on
none of the other four**, verbatim, with the curly apostrophe the register writes as `&rsquo;`.

**`60 %` of the UAE's GDP** is on the real page and on `Open-a-Nursery` in **both** editions. *One
observation and not an item: the English pages write `60%` closed up and the Arabic pages write `60 %` with
a space, and the body's sentence is in its Arabic-twins section and carries the Arabic form, which is
correct where it stands.*

**`Registration-Requirements`:** the documents a parent must bring, fees varying by nursery, applications
January to end of April, approvals applied from September, parents told before June, no increase before
three years of operation, and *Cabinet Resolution No. (57) of 2016 on nursery fees* — all present in served
text.

---

## GUARDRAILS (#19) — THE BRIEF'S NINE RULINGS, EACH CHECKED IN THE PROSE

1. **Nothing about what the test pages are FOR** — carried. **And this cell removed an ambiguity it had
   introduced itself**: the new role-sentence paragraph first read *the department's only published
   statement of what it is for*, where *it* reads as the department and could be read as the test pages.
   Rewritten to *its own purpose* before the commit.
2. **No 200 read as existence, no path typed** — carried; every one of the 343 addresses in this cell's
   sweep was lifted from the index's own `<loc>` values and none was composed.
3. **`/en/404` answering 200 is not a soft 404** — carried, in the body's own words, and extended to
   `/en/502` and `/en/500` in the same register.
4. **Every locale read as a SEGMENT** — carried; the sweep's `/en/` and `/ar-AE/` split is on the path
   segment and the 171 / 170 / 2 it returns sums to 343.
5. **No character count printed as the page's own** — carried; every served-character figure in both bodies
   is framed as what the address *serves*, with the ruler named in its own source entry, and this cell's
   own additions follow the same convention. **The method is now written out in full in the new source
   entry of both editions**, which is the first time this row has published the ruler rather than named it.
6. **Nothing about the Arabic prose until a cell fetches it** — carried four cells running; this cell
   fetched all six Arabic documents again.
7. **The error pages and the health check are reported and nothing is built on them** — carried, and tested
   rather than assumed: the section's position in the piece is unchanged, the title, the lead and the close
   name none of these addresses, and **one sentence this cell had added to the body was removed to the
   annotation** (`/en/500`'s index date) because it was the point at which reporting began to argue.
8. **No comparison with another emirate or authority** — carried; nothing outside `adek.gov.ae` is named.
9. **#28a / #28b** — carried; `ADEK` is expanded by the register's own quoted sentence and `stlvchkr` is
   printed and not interpreted.

---

## SCHEMA, FLAG AND RAILS

- **Dek:** EN **188** of 200 code points, AR **178** of 200. **Title:** EN **60**, AR **66**. Unchanged by
  this cell.
- **Frontmatter:** both files parse as YAML, 13 keys EN and 14 AR, **13 source entries each** after this
  cell added one to each. **Zero raw tags in either frontmatter** — the 2026-12-16 rule held through this
  cell's own additions, every `<title>`, `<body>` and `<script>` in the new entries escaped.
- **Guillemets:** 0 in the English body; 33 balanced pairs in the Arabic.
- **Flag (#18):** `approved: false` in both editions, checked on disk. **No stale duplicate anywhere** —
  the pair is still in `content-drafts/drafts/` and reaches the collection at cell 7, so the row contributes
  no page, no sitemap entry and no bytes.
- **`related:`** — all four targets resolve to files present and `approved: true` in BOTH editions:
  `2026-12-09-brazil-alfabetiza-four-dead-links`, `2026-05-31-indonesia-permen-13-coding-ai`,
  `2026-07-06-morocco-ecoles-pionnieres`, `2026-05-28-ghana-cbe-curriculum`. **Not re-priced here, and
  deliberately so** — the flag cannot move before 2026-12-28 and cell 8 re-counts against the board of that
  day.
- **Still and og card:** **not on disk and not owed at this cell.** They are cell 7's.

---

## WHAT CELL 7 IS OWED

1. **The still, the og card, the placed pair** and the `#114` provenance bill measured against the SERVED
   body rather than the draft file — the 2026-12-02 Brunei lesson, which this edition's row 3 met again on
   2026-12-17 at one row's difference.
2. **The two new source entries are new registers for `qa_claim_registers` and `qa_citation_identity`
   purposes only if their URLs are new, and they are NOT** — both point at `sitemap.xml`, already cited by
   this piece's first entry. *So this cell added no register to either gate, which cell 7 should confirm
   rather than assume.*
3. **Nothing in this verdict is a figure cell 7 must re-derive.** Every absolute in both bodies now either
   reproduces at two desks or carries its method in the sentence.

**THE FLAG MAY NOT MOVE BEFORE 2026-12-28.**
