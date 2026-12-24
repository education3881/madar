# Edition 10 — candidate B re-anchored: SCAD's register read in full

**Desk:** content run, 2026-12-24 (Asia/Dubai). **Register:** Statistics Centre – Abu Dhabi, `scad.gov.ae`.
**Why this file exists:** this run spent Edition 10's last commissionable spare (candidate G, now row 10),
so it owes the board a replacement. It walked candidate B and found B's **recorded angle is false today**,
and three stronger findings beside it. Nothing here is commissioned. A later run picks one.

---

## 1. The headline: candidate B's stated finding does not survive a reading

The 2026-12-16 slate records candidate B as: *SCAD's education theme says `Showing 10 Indicators` and
serves a figure for none of them.* **Read today, the page serves figures.** Both editions of
`/education` carry a block under the heading **Key Statistics Indicators – Abu Dhabi** holding five
figures with their reference periods and their source line:

| Indicator, as the register names it | Figure | Period as printed |
|---|---|---|
| Students in School Education – Annually in Abu Dhabi | **466111** People | `(2026)` |
| Schools by District – Annually in Abu Dhabi | **7** Number | `(Jan 2026)` |
| Classrooms by District – Annually in Abu Dhabi | **332** Number | `(Jan 2026)` |
| Secondary School Graduates by Gender – Annually in Abu Dhabi | **24291** People | `(Jan 2026)` |
| Graduates in Applied Technology Schools by Gender – Annually in Abu Dhabi | **1288** People | `(Jan 2026)` |

The Arabic edition carries the same five figures with the same digits, under
«المؤشرات الإحصائية الرئيسية - أبوظبي». `466111` occurs **twice in each edition** — once in the summary
sentence, once in a card that repeats it with `Reference period: 2026` beside `Jan 2026`.

**This desk cannot say from one reading whether the page changed or the 12-16 reading was taken by a
method that missed the block, and it does not guess.** Either way the recorded angle may not be
commissioned as written. *A slate entry is a measurement with a date on it, and eight days is long enough
for a register to move under it.*

## 2. A method warning earned inside this reading, and it would have reached a body

A flattened text extraction of `/education` prints the word **`Hidden`** immediately before the figure
block, which reads exactly like a heading over it — *the register serves its own headline figures under a
heading that says Hidden* is a sentence a drafter would write from that extract. **It is false.** The
markup is:

```html
<form action="#" aria-hidden="true" class="hide" id="hrefFm" method="post" name="hrefFm">
  <span></span><button hidden type="submit">Hidden</button></form>
```

— the label of a hidden submit button in an unrelated platform form that sits beside the block in document
order. The Arabic edition carries the same artefact as «مخفي». *#163's family read from the other side: an
instrument that flattens a document reports adjacency as structure. The figures are under
`Key Statistics Indicators`, and nothing on this register calls them hidden.*

## 3. Finding A — the register serves its own diagnostic to readers, and the two editions do not say the same thing

Both editions of `/education` serve a template diagnostic in body text, **three times each**:

- **English, 3 occurrences**, and all three name the collection that failed —
  `No ThemeID specified in the URL. Unable to filter publications.` / `… Unable to filter dashboards.` /
  `… Unable to filter methodologies.`
- **Arabic, 3 occurrences** of «لم يتم تحديد معرف الموضوع (ThemeID) في الرابط»; the verb «يتعذر»
  ("cannot") occurs **once**, so **two of the three Arabic diagnostics are bare** — they report a missing
  identifier and do not say what could not be shown.

Beside them, both editions print `No Results Were Found` / «لم يتم العثور على نتائج» with
*Please try selecting another category or explore other statistics.*

**The asymmetry is the finding, not the error**: a reader of the English page is told which of three
collections failed; a reader of the Arabic page is told twice that an identifier is missing. The literal
string `ThemeID` is served to an Arabic reader in Latin script inside an Arabic sentence.

## 4. Finding B — every page serves two canonicals, and on the Arabic pages they name two different documents

Measured over eight documents fetched at this desk on 2026-12-24, all **200**, all zero redirects:

| Path | `<link rel=canonical>` × | agree? | `og:url` × | agree? |
|---|---|---|---|---|
| `/education` | 2 | **yes** | 2 | **yes** |
| `/statistical-publications` | 2 | **yes** | 2 | **yes** |
| `/download-publications` | 2 | **yes** | 2 | **yes** |
| `/publications-and-methodologies` | 2 | **yes** | 2 | **yes** |
| `/ar/education` | 2 | **NO** | 2 | **NO** |
| `/ar/statistical-publications` | 2 | **NO** | 2 | **NO** |
| `/ar/download-publications` | 2 | **NO** | 2 | **NO** |
| `/ar/publications-and-methodologies` | 2 | **NO** | 2 | **NO** |

**Four of four English pages agree with themselves; four of four Arabic pages do not.** In every Arabic
case the first member names the Arabic page and the second names its English twin — e.g.
`https://www.scad.gov.ae/ar/education` and `https://www.scad.gov.ae/education`. Each page also carries
**six** `hreflang` occurrences.

**This is a different and sharper shape than Edition 10 row 8's ADEK finding**, which is *no canonical at
all plus one `og:url` shared by two addresses*. Here there are two of each, the English edition is
self-consistent, and only the Arabic edition points half of its own identity at the other language. **A
boundary declaration against row 8 is required and is easy to write**, because the registers differ, the
shapes differ and the directions differ.

## 5. Finding C — a title in the wrong language, and a title shorter than its own path

- **`/ar/download-publications` serves `<title>Download Publications - SCAD</title>`** — an English title
  on an Arabic page — while `/ar/statistical-publications` serves «الإصدارات الإحصائية - SCAD» and
  `/ar/publications-and-methodologies` serves «المنشورات والمنهجيات - SCAD». So the defect is one page of
  three, not a property of the Arabic edition.
- **`/publications-and-methodologies` serves `<title>Publications - SCAD</title>`**, dropping the *and
  Methodologies* that its own path carries and that its Arabic twin keeps in «المنشورات والمنهجيات».
- Both editions print the literal `Jan 2026` **22 times each**, so an Arabic reader meets an English month
  abbreviation twenty-two times on one page.

## 6. The index, read in full — what the register declares about itself

- `https://www.scad.gov.ae/` **200, 522,823 bytes**; `scad.gov.ae/` 200, 522,104; `/robots.txt` 200,
  1,676; `/sitemap.xml` 200, 19,754. The path the slate names, `/en/pages/statisticsbysubject.aspx`, is
  **404** — an address from an earlier platform.
- `/sitemap.xml` is a **`sitemapindex` with 115 members, every member a parameterised Liferay URL with an
  opaque layout UUID, no path name, and ZERO `<lastmod>`**. All 115 were fetched; **99 answered with
  `<loc>` entries and 16 did not**.
- The members declare **369 distinct paths — 176 carrying `/ar/` and 193 not**, so the register declares
  **seventeen more non-Arabic paths than Arabic ones**. The twelve publication paths are the exception:
  perfectly mirrored, six and six.
- **Eleven scaffolding paths are declared in the public index**: `test-ksi`, five `duplicate` variants
  including `mbzuai-training-program-duplicate-1-duplicate-3-1`, and two whose slugs carry figures. *This
  is candidate C's class at a second register.*
- **Twelve yearbooks, `statistical-yearbook-of-abu-dhabi-2009-1` through `-2020-1`, every one carrying the
  `-1` suffix, and none after 2020.**

## 7. Ranking, for whichever run picks this up

1. **Finding B, the two canonicals** — the strongest. One measurement, eight documents, a clean 4–0 split
   on language, re-fetched and reproduced within this run, and a declarable boundary against row 8.
2. **Finding A, the served diagnostic and its EN/AR asymmetry** — strong, and the closest in shape to row
   10, so its boundary is the one to write first.
3. **Finding C plus the yearbooks** — real, smaller, and best as a second section rather than a spine.
4. **Candidate B as recorded** — **not commissionable as written.** Whoever re-reads it must re-measure
   first.

**Unestablished, and named so that nobody assumes it:** whether a reader's browser *paints* the five
figures (they are in the served bytes; this desk ran no render); why the diagnostic appears at all;
whether `466111` agrees with any other Abu Dhabi register; what changed between 12-16 and today; and
whether the 16 silent sitemap members are empty or refused. **No intent is inferred anywhere above.**

**Every figure in this file was read at this desk on 2026-12-24 from served bytes, and every URL named
answered 200 at that reading.**
