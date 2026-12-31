# Cell 6 — Verifier's verdict · `2026-12-31-kuwait-moe-forty-two-routes-no-dates`

**FAIL WITH ITEMS. FIVE items, all five applied in run in both editions.** The row stood at **5 of 8** when
this cell opened and stands at **6 of 8** at its close, owing cell 7 and its flag.

**Desk** · the **DAILY run of 2026-12-31**, which is a different run from the one that wrote cells 1, 2, 3, 4
and 5 — all five of which were the first content run's. **This cell is the whole of this piece's
independence** (the 2026-09-06 rule), both the Editor's verdict and the Arabic gate say so in writing, and
both named the same first checks. **Every reading below was taken from bytes this desk fetched itself**, with
a reading chain this desk wrote rather than the drafter's, no archive and no search summary in the path.

---

## The named first checks, executed

The Editor's verdict said *point it at the three repaired claims first*. The Arabic gate named the same three
and added a fourth: *then the Arabic-only measurement, which no desk but this one has yet read.* All four ran.

### 1. The `Sitemap:` line — the published absence cell 3 struck. **CONFIRMED, and the count beside it is not.**

`robots.txt` re-fetched: **200, 536 bytes**, twenty-six lines of content. **Line 23 reads
`Sitemap: https://www.moe.edu.kw/sitemap.xml`**, under line 22's `# Sitemap location`, which is the fourth
line from the bottom. The blanket `Allow: /` is on line 5 and the five explicit `Allow` lines are on 8 to 12
with `/Diagram/` the fifth of them, so six in all. `Crawl-delay: 1` closes the file. Cell 3 was right on every
one of these and the repair it made is correct.

**ITEM 1.** The entry then says *the string occurring three times in the file*, and does not say in which
case. Capitalised, **`Sitemap` occurs TWICE** — line 22's comment and line 23's directive. The third is the
lower-case `sitemap` inside the file name at the end of line 23. **So the figure of three is case-insensitive
and the entry did not say so**, which is ruling #175's family: a count bounded by a character class states the
class. Repaired in the English annotation; **the Arabic annotation never carried the claim**, so this one is
EN-only and the Arabic edition did not inherit it.

### 2. The struck *exactly 128*. **CONFIRMED, and a third draw puts a number outside cell 3's own six.**

Four refusals fetched fresh and compared across all six pairs by this desk: **126, 126, 127, 127, 128 and
129**, against cell 3's **124, 126, 127, 127, 127 and 128**. The differing span runs byte 12468 to 12596,
**width 129**, and lies wholly inside one `__RequestVerificationToken` value, **155 characters on every
reading**. All four bodies are **68,530 bytes** and no two are identical.

The strike stands and is now stronger than cell 3 could make it: a third independent draw reaches **129**, the
top of the window, which is outside the list cell 3 measured. *Cell 3 found that a figure did not reproduce;
this cell found that the window is what reproduces and the count inside it never will.* The body's published
form — the distribution, the window, and the sentence that the bytes cannot be asserted — is right as it
stands and needs no change.

### 3. The section heading with its rules. **CONFIRMED exactly, in the file's own order.**

The index's comment blocks were parsed rather than searched: **14 comment blocks, 12 of them headings**, and in
the file's own order they read *Home*, *News*, *FAQ*, **`============ Diagram (temporarily hidden) ============`**,
*About / Institutional*, *Calendar / events*, *Education programs*, *Students / parents*, *Teachers / staff*,
*E-services*, *Information & data*, *Cyber & terms*. The quoted heading is byte for byte what the body prints,
rules included, and it is the **fourth** — which is the positional defect cell 2 caught in itself, confirmed
repaired.

### 4. The Arabic-only measurement. **CONFIRMED — and only after this cell nearly broke it.**

The Arabic edition carries a section the English does not: *the index that describes this Arabic site holds
zero Arabic characters.* This cell set out to test it and tested its own instrument first, by accident.

**The accident is the finding.** Asked for the three name strings the front-page annotation cites, a grep over
the raw bytes of `/Home/Media` returned **zero for all three**. That host serves its Arabic as **numeric
character references**: the page carries **1,514** literal Arabic characters in its raw bytes and **126,667**
after unescaping, over **125,153** hex references. So on this register, *no Arabic here* is exactly what a
blind instrument returns, and this desk's first instrument was blind.

**The index was then re-asked with that in hand, and the zero survives the strongest test available:**
`sitemap.xml` and `robots.txt` carry **zero bytes above 127** and **zero numeric character references of any
kind** — not one, in either file. The zero is a property of the two documents and not of the reading.

**That is a control the piece did not have and could not have had**, because the question only arises once you
have met the encoding somewhere else on the same host. It is written into the Arabic body in its own words.
*#163 fired on this desk's own first instrument, which by the run log's count is the fifth time in one Dubai
day and the fourth on an instrument of ours rather than somebody else's register.*

---

## ITEM 2 — THE FIGURE THAT DOES NOT REPRODUCE, AND IT IS IN BOTH BODIES SIX TIMES

**`248,785` is not what the front page serves at this hour, and neither is `8,860`.**

| | drafting cell | cell 6, three readings, hours later |
|---|---|---|
| front page, bytes | **248,785** | **248,899**, **248,899**, **248,899** |
| front page, served characters | **8,860** | **8,842**, **8,842**, **8,842** |
| `/Home/Media`, bytes | **1,013,388** | **1,013,414** |

The three cell-6 readings are the **same length** each time, **no two byte-identical** (the token again), and
their **served text is identical**. So the page is still within an hour and moved **114 bytes and 18 served
characters** across the day.

**THE METHOD IS RULED OUT AS THE CAUSE RATHER THAN ASSUMED, AND THAT IS WHAT MAKES THE ITEM PUBLISHABLE.**
This desk wrote its own extraction chain and it reproduces **seven** of this piece's figures to the digit:

- `sitemap.xml` — **6,648 bytes**, and `sha256 00faaca6924a4ae89b0d431e66c815197f994d013703ed58daf6e0941e8abba8`,
  which is a **third** reading of the same file on the same day returning the drafter's own checksum
- `robots.txt` — **536 bytes**
- every refusal — **68,530 bytes**
- the refusal page's served text — **1,794 characters**
- the anti-forgery token — **155 characters**
- the Bahraini index — **25,551 bytes**, 148 `<loc>`, 148 `<lastmod>`, **one** distinct value
  `2025-10-07T14:02:11+00:00`
- the sibling host — **2,212 bytes**

**One chain, seven agreements, three disagreements, and the three are exactly the two documents on this host
that carry content** — the front page and the media page. The one dynamic page that did *not* move is the
404, which carries nothing but chrome.

**The repair is a strike and a replacement, not a re-based number.** Both editions now identify the redirect
destination by **the document** — `/Pages/Training` and `/Pages/Unseco` both name `/` in their own `Location`
header and both resolve to a page whose `<title>` element is byte-identical to the apex's, re-fetched here and
reproduced — and neither length is published as a measurement of anything. The movement itself is published,
in a new section of both bodies, with **neither reading preferred and no cause inferred**.

**AND THE REPLACEMENT IS BETTER THAN THE FIGURE IT REPLACES, WHICH IS WHY IT IS A SECTION AND NOT A
FOOTNOTE.** The front page is the entry the index gives `changefreq` **daily** and `priority` **1.0**, verified
on the parsed element here, and it is one of the forty-two with no `<lastmod>`. **The register predicts that
this page changes every day, the page demonstrably changed during the day, and the register has nowhere to say
so.** The piece's whole subject, measured on the piece's own register, by the two desks that read it.

*This is the THIRD figure struck in one Dubai day for failing to reproduce — the Maldives row's byte length at
its cell 2, the refusal diff at this row's cell 3, and this. Three strikes in three cells is not three slips;
it is a register class. A figure is cited as read, and on a content-bearing page of an application-rendered
register, "as read" has a timestamp inside it.*

---

## ITEM 3 — AN IDENTITY CLAIMED ABOUT A DOCUMENT NOBODY CAN LOAD

Both bodies said **two of the forty-two entries are the same page**, and then said, correctly, that both
answer 404. **If neither address serves a document, no document can be compared with another.** What is
verifiable is the pair of declarations — one path, with and without a query string — and the two refusals.

Narrowed in both editions to *one path declared twice*, with the sentence now saying in so many words that
whether they are the same page is not a thing this desk can say. **The route-table reading, which is the
point, is untouched**: the application answers on both, so both are in the index.

---

## ITEM 4 — A QUOTATION OF A DECODED TITLE, SAID OUT LOUD

Both bodies quote two Arabic titles. **On the wire neither is literal Arabic:** the front page's reads
`وزارة التربية -  &#x627;&#x644;&#x631;&#x626;&#x64A;&#x633;&#x64A;&#x629;` and the refusal page's reads
`وزارة التربية - &#x627;&#x644;&#x635;&#x641;&#x62D;&#x629; &#x63A;&#x64A;&#x631; &#x645;&#x648;&#x62C;&#x648;&#x62F;&#x629;`.

**Both quotations are correct and both are quotations of the decoded value**, which is what a `<title>`
element's value *is* — a character reference is syntax, and every parser and every renderer agree. The same
reasoning the Arabic gate already wrote down for the whitespace applies here, so the practice is consistent;
what was missing is that nobody had written it down for the encoding.

**The Arabic gate's whitespace reading is independently reproduced byte for byte: TWO spaces after the dash in
the front page's title, ONE in the refusal page's**, and two leading spaces on both. Added as one clause to
the English front-page annotation, which is where both quotations are evidenced. *This operation caught five
of this exact class at the 2026-12-02 GCC gate and three more in fresh Arabic earlier today; writing the
reason down is cheaper than catching it a ninth time.*

---

## ITEM 5 — TWO NAME COUNTS THE ANNOTATION ASSERTED WITHOUT NUMBERS

The front-page annotation says the register names the minister in a long form and in *the form the register
uses most*, and names an undersecretary by office. **All three are true and now carry their counts**, taken
after decoding: the long form **8**, the short form **33**, the undersecretary's office **3**. The comparative
*uses most* is therefore measured rather than asserted. **His name is printed in neither body**, which is
correct: the Editor's standing condition asks whether a register names who is answerable for it, and no view
is attributed to him.

---

## Everything else, re-measured and reproduced

**The index, parsed with the namespace pinned, by this desk's own parser:**

| claim | body says | cell 6 reads |
|---|---|---|
| `<url>` elements | 42 | **42** |
| `<loc>` elements, parsed · distinct | 42 · 42 | **42 · 42** |
| `<lastmod>` elements | 0 | **0** |
| `<loc>` as a string | 43 | **43** |
| `lastmod` as a string | 1 | **1**, in the header comment's third line |
| commented `<loc>` | 1, the organisational chart, with its `changefreq monthly` and `priority 0.7` | **1**, both siblings present |
| `changefreq` | yearly 17, monthly 14, weekly 8, daily 3 | **17 · 14 · 8 · 3**, sum 42 |
| `priority` | 1.0 ×1, 0.9 ×2, 0.8 ×6, 0.7 ×7, 0.6 ×8, 0.5 ×10, 0.4 ×7, 0.3 ×1 | **identical**, sum 42 |
| entries missing either field | none | **0 and 0** |
| 1.0 is the front page | yes | **yes**, and its `changefreq` is `daily` |
| 0.5 the commonest, at ten | yes | **yes** |

**The forty-three addresses, dereferenced one request each with redirects unfollowed:** **36 × 200, 4 × 404,
2 × 301, 1 × 302**, and the four refused are `/Diagram/OrganizationalChartHerarchy`, `/Pages/Library`,
`/Pages/elibrary` and `/Pages/elibrary?isuniversityexams=1` — three of the parsed forty-two and the commented
one. Every figure as published.

**The front page's three cited properties:** root element `<html class="no-js" lang="ar">`, `hreflang`
**zero** occurrences, and `/en`, `/en/`, `/English` all **404 at 68,530 bytes**. All three reproduce.

**The header comment** is quoted verbatim and in full and is verbatim and in full.

---

## The four non-numeric rows

- **Noun (#45).** *Route table*, *sitemap*, *index*, *organisational chart*, *anti-forgery token* — each used
  in the register's own sense throughout, and the one noun the register supplies for itself, *temporarily
  hidden*, is quoted as its word and neither tested nor adopted, as the brief's narrowed ruling 2 requires.
- **Quotation (#46).** Five quoted machine spans checked character by character against the bytes: the
  header comment, the commented entry, the heading with its rules, `Allow: /Diagram/` and the `Sitemap:`
  line with its comment. All exact. The two Arabic titles are item 4 and are now declared.
- **Clock (#46).** One reading date, 31 December 2026, Asia/Dubai, in both bodies and every annotation; the
  Bahraini figure is dated to its own 29 December reading and labelled a reproduction. The new section is
  dated to the day and names two desks rather than one.
- **Description-date (#47).** The Bahraini date is *7 October 2025, to the second* and is called **fourteen
  months old** — 450 days, 14.8 months, so the published figure is the floor and is true.

## What this hands to cell 7

1. **The page cost is +2**, which the Editor's verdict derived and this cell did not re-derive, Kuwait being
   above the facet bar at three approved pieces.
2. **The #114 provenance bill is NOT measured here and must be measured at cell 7 against the annotations as
   they now stand**, because this cell changed `sources[]` in both editions — five entries touched. The
   2026-12-16 rule points at cell 8 as the hazard to a paid bill; this is the same hazard one cell earlier,
   and the cheap half is that cell 7 has not run yet, so nothing is being re-opened, only measured late.
3. **Cell 8 may not flip before 2027-01-04**, and then only as half of the opening pair the registry floor of
   two requires.

**The forward question this cell could not answer:** every figure this piece publishes about a
*content-bearing* page of this register is a reading with an hour inside it, and nothing in this operation's
instruments carries an hour — `sources[]` carries a date, the gates compare bytes against bytes, and
`qa_citation_identity` asks whether a quoted span is still served, not whether a quoted *quantity* still
measures. **On how many of the 100 served pieces does a published byte count or character count name a
register that re-serves a different number today?** Nobody here has asked, and the instrument is the one this
cell just wrote.
