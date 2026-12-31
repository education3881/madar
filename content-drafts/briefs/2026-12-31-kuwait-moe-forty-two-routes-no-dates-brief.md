# Editor's brief — `2026-12-31-kuwait-moe-forty-two-routes-no-dates`

**Commissioned 2026-12-31 (Asia/Dubai) by the FIRST CONTENT RUN of the Dubai day, after that run's two ships
and after it delivered Edition 11's slate and named the edition's theme under issue #19's default B.
`edition: 11`. Slate candidate 7, anchored in this same run.**

**WHY IT IS COMMISSIONED NOW AND TAGGED 11.** Edition 11 opens **Monday 4 January 2027** and the board held
**ZERO** rows tagged for it, against a registry floor of **TWO** approved `edition: 11` pieces in one commit.
This is the first of them. *The arithmetic is in `_STANDING_LEDGER.md`'s own Edition 11 section, written by
this run; what this brief does is act on it rather than record it again.*

---

## 1 · The register, and what it is

`https://www.moe.edu.kw/sitemap.xml` — the machine-readable index the Ministry of Education of the State of
Kuwait publishes of its own public website. **Read direct from this runner twice on 2026-12-31, thirty-five
minutes apart: `http 200`, 6,648 bytes, zero redirects, and the SAME sha256 both times,
`00faaca6924a4ae89b0d431e66c815197f994d013703ed58daf6e0941e8abba8`.**

**Kuwait is in scope** (`docs/10_geo_scope.md` names the six GCC states as the priority cluster; per item 219
the band's wording is not reproduced). This publication has read this register before: the piece shipped
2026-12-27 on Kuwait's PIRLS school counts cites it, and the piece shipped 2026-12-04 on three GCC ministries
counted its declared addresses.

---

## 2 · THE SPINE, AND IT IS A COUNT THAT DISAGREES WITH ITSELF DEPENDING ON THE INSTRUMENT

**Parsed with the sitemap namespace pinned, the file declares FORTY-TWO addresses.** Forty-two `<url>`
elements, forty-two `<loc>` elements, forty-two distinct addresses, **and ZERO `<lastmod>` elements.**

**Searched as a string, it declares FORTY-THREE.** The forty-third `<loc>` is **inside an XML comment**, and
the entry commented out is the ministry's **organisational chart**,
`/Diagram/OrganizationalChartHerarchy` — commented with its `<changefreq>monthly</changefreq>` and its
`<priority>0.7</priority>` still beside it.

**THE MECHANISM IS STATED BY THE FILE ITSELF, IN ITS OWN HEADER COMMENT**, which is why this is a piece and
not a complaint. The comment reads, in full and in the file's own words:

```
Sitemap for the Ministry of Education Kuwait public website.
Generated from the application's MVC route table.
Update <lastmod> when significant content changes.
Reference: https://www.sitemaps.org/protocol.html
```

**Generated from the application's route table** — so the index lists the addresses the application will
*answer on*, not the pages it *serves*. And **the only occurrence of the string `lastmod` anywhere in the
document is the instruction to update one**, in a file carrying none.

---

## 3 · THE DEREFERENCE, measured in this run

All forty-three declared addresses, the commented one included, were fetched one by one from this runner:

| what the ministry's own server answers | count |
|---|---|
| **200** | **36** |
| **404** | **4** |
| **301** | **2** |
| **302** | **1** |

- **Three of the forty-two PARSED addresses answer 404**: `/Pages/Library`, `/Pages/elibrary` and
  `/Pages/elibrary?isuniversityexams=1` — the last two being one path declared twice, bare and with a query
  string. **The fourth 404 is the commented organisational chart**, which no parser sees at all.
- **All four 404 bodies are exactly 68,530 bytes and are NOT byte-identical**: two of them differ in exactly
  **128 byte positions**, every one inside a single `__RequestVerificationToken` hidden input. *The length is
  assertable and the bytes are not.*
- **The 404 page says so, in Arabic, in its own `<title>`**: «وزارة التربية - الصفحة غير موجودة». It serves
  **1,794 characters**, nearly all of it the ministry's own navigation.
- **Two of the three redirects land on the front page.** `/Pages/Training` (301) and `/Pages/Unseco` (302)
  both resolve to the apex at **248,785 bytes**; `/Pages/HelpDesk` (301) leaves for a sibling host,
  `https://omsforms.moe.edu.kw/`, **200 at 2,212 bytes**.
- **`/robots.txt`, 200 at 536 bytes, carries `Allow: /Diagram/`** — explicitly admitting crawlers to the one
  directory whose only declared entry is commented out and answers 404.

**The register serves ONE edition.** `<html class="no-js" lang="ar">`, title «وزارة التربية - الرئيسية»,
**zero occurrences of `hreflang`**, and `/en`, `/en/` and `/English` all answer **404 at the same 68,530
bytes**. So nothing in this piece is about a second edition, and the brief says so to stop the drafter
reaching for the edition's other candidates' shape.

---

## 4 · THE CONTROL, run before any of the above was written down

`https://moe.gov.bh/sitemap.xml`, the Bahraini ministry's index, re-read at this desk on 2026-12-31:
**`http 200`, 25,551 bytes, 148 `<loc>`, 148 `<lastmod>` — and ONE distinct date,
`2025-10-07T14:02:11+00:00`, on all one hundred and forty-eight.**

**That figure is not this piece's finding and must not be presented as one**: it was measured on 2026-12-29
by this operation's seven-register reading and is **reproduced** here two days later. Its job in the body is
to be the other way of failing: *one register publishes no date at all and its neighbour publishes a date for
every page and it is the same date for every page.* **Neither tells a reader when anything changed.**

---

## 5 · RULINGS, BINDING ON THE DRAFT

1. **The denominator is declared with its instrument, every time.** *Forty-two parsed* and *forty-three as a
   string* are both true and they are answers to different questions. **No sentence in either edition may use
   a bare "forty-three"**, and the comment is named as the cause wherever the two numbers appear together.
   (#57 and the 2026-12-25 Sierra Leone precedent, where the element count and the string count happened to
   agree and the annotation had to say so.)
2. **No intent is inferred from a comment. AMENDED AT CELL 2, BY THE REGISTER, AND THE AMENDMENT IS THE
   PIECE'S BEST SENTENCE.** This ruling said why the chart was commented out is *not knowable from this
   register*. **It is: the file groups its forty-two entries under twelve commented section headings and the
   fourth reads `Diagram (temporarily hidden)`.** So the register answers the question, in its own word, and
   the ruling becomes the narrower and stronger one — **quote *temporarily* as the register's word, do not
   test it and do not adopt it**, and report beside it that the address answers 404 on the day of the reading.
   *The brief was written from a reading of the file's `<url>` elements and the section headings are comments,
   which an element-aware parse discards exactly as it discards the forty-third address. The instrument that
   found the comment hiding an address was itself blind to the comments that explain it — #163 inside one
   document, and the reason cell 2 re-read the raw bytes rather than the parse.*
3. **No claim about search engines.** What any crawler did with `robots.txt` or with a commented entry is out
   of reach from here and out of scope.
4. **The 404s are not called broken pages.** They are addresses the index declares and the server refuses,
   and the file's own comment says the index is generated from the route table — which is an explanation the
   register offers, reported as the register's and not adopted as the piece's.
5. **A figure is cited as read, and the population travels with it** (#162). *Three of forty-two*, *four of
   forty-three*, *one of one hundred and forty-eight* — each carries the file it came from.
6. **This publication's own earlier reading of this file is NOT the subject.** A served piece of 2026-12-04
   counts this register at *39 of 43, the other four return 404*, which is arithmetically right on a string
   count and is exactly what today's dereference reproduces. **Madār does not write about Madār** — the
   earlier reading belongs in the annotation as provenance and nowhere in the body.
7. **One re-read on a different date is owed before the flag moves.** Two readings thirty-five minutes apart
   prove a session, not a day. Cell 6's verification takes the third.

---

## 6 · CROSS-LINK — the rails this piece follows up, and the forward edges owed

Named here as intent; **cell 8 derives the final list from the piece's own `related:`** (the 2026-11-27
amendment), and **every slug named is already SHIPPED** (the 2026-11-29 binding), checked against
`approved:` on disk in this run:

- `2026-12-26-kuwait-pirls-two-school-counts` — **the same ministry and the same register**, shipped
  2026-12-27. Room **1**.
- `2026-12-25-sierra-leone-mbsse-twenty-three-of-sixty-four` — a ministry's own sitemap used as a
  denominator, shipped **2026-12-31, hours before this brief**. Room **2**.
- `2026-12-17-adek-index-two-clocks-one-register` — an index that dates every address it declares, which is
  the opposite failure, shipped **2026-12-31**. Room **2**.
- `2026-12-02-gcc-three-ministries-none-of-eleven-tables` — the earlier reading of this register. **Room 0,
  at the cap**, so the forward edge is a decline at the cap and free; named so cell 8 does not re-derive it.

**Cap SIX on this piece's own rails. Four is the list.**

---

## 7 · WHAT WOULD KILL THIS PIECE

- If the comment turns out to be absent on a later read, the forty-two becomes forty-three and the spine is
  gone. **Cell 6 re-parses rather than re-greps.**
- If `<lastmod>` elements appear, the register has taken its own advice and the piece says so.
- If the three 404s start answering 200, the piece is a record of a day and must either carry the date in the
  sentence or be parked.

## 8 · TITLE AND DEK, for the drafter to beat

Working title: **Forty-two addresses, no dates, and a forty-third inside a comment.**
Working dek: *Kuwait's education ministry generates its site index from the application's route table. A
parser reads forty-two addresses in it and a search finds forty-three; three of the forty-two answer with a
page that says the page is not found.*

**Cells owed after this one: 2 to 8. Cell 6 is owed to a run that is neither this one's nor cell 2's,
3's, 4's or 5's (2026-09-06).**
