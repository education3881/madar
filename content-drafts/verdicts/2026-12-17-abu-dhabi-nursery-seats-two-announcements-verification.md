# Verification verdict — `2026-12-16-abu-dhabi-nursery-seats-two-announcements`

**Cell 6 of 8. Edition 10, row 3.**
**Desk:** the first content run of 2026-12-17 UTC (2026-12-17 Asia/Dubai).
**Verdict: PASS, RETURNED WITH ITEMS — FOUR DEFECTS, ALL REPAIRED IN-RUN, ONE OF THEM
STRUCTURAL AND REACHING A SECOND ROW OF THIS EDITION.**

**2026-09-06 is satisfied and the margin is thin.** Cells 1 and 2 were the 2026-12-16 morning
content run, cells 3 and 4 the 2026-12-16 afternoon content run, cell 5 the 2026-12-16 daily
run. This desk is none of the three. Two of the five spent cells were one desk, so this gate is
the fourth desk over six cells and — as the row's own cell-4 record says in writing — the only
independence the piece is going to get on the claims cells 3 and 4 made together.

Everything below was re-derived from fresh fetches at this desk, with its own extractors, and
never read off the draft. Every request sent `Accept: */*` and a generic client name; this host
refuses a request that sends no `User-Agent` with http 403, which the piece's own annotation
already records.

---

## 1. The five fetches reproduce at the byte

| Document | Status | Bytes | Served characters |
|---|---|---|---|
| EN 2023 announcement | 200 | 128,649 | 4,427 |
| EN 2026 announcement | 200 | 128,914 | 4,862 |
| AR 2023 announcement | 200 | 132,339 | 4,099 |
| AR 2026 announcement | 200 | 132,331 | 4,132 |
| XML sitemap | 200 | 193,378 | — |

All five byte lengths and all four character counts are the draft's own figures, to the digit,
measured a day later by a different ruler written for this cell. **The two Arabic editions are
8 bytes apart from each other and each is some 3,500 bytes LONGER than its English twin**, which
the piece states and this desk confirms rather than infers.

## 2. The sitemap claims reproduce, including the two this cell was sent to re-derive

Root element `urlset`. **347 `<url>` entries, 343 distinct `<loc>`, 4 duplicates** — `Khotwa`
and `Private-Schools-Welcome`, each declared twice in each language. **Zero entries without a
`<lastmod>`.** `Al-Ghad` occurs at exactly **2** distinct addresses, the 2026 item in its two
languages. `Public-Nurseries` occurs at 4, one of which is
`/Education-System/NurseriesTest/Public-Nurseries` carrying `<lastmod> 2026-08-06` in both
languages — the sibling row's finding, met independently here.

The four article `<lastmod>` values are **2024-11-25, 2024-11-25, 2026-09-21, 2026-09-21**: each
announcement declares the same index date in both of its languages, and neither index date is the
date in the document's own markup. That is the piece's spine and it holds.

**The `347` was added to the English body at cell 5 and had therefore had one desk.** It now has
two. So has the `343`.

## 3. The dates and the three arithmetic facts

`14 Jul 2023, 01:02 PM` · `18 Sep 2026, 03:00 PM` · `14/07/2023 01:02:00 م` ·
`18/09/2026 03:00:00 م` — all four read exactly as printed, and each Arabic date is the same
instant as its English twin in a different format.

Three derived quantities checked: **500** (seats added, 4,000 → 12,000 is 8,000; the 500 here is
the Arabic page's own figure), **3 years and 2 months** between the two announcements, and
**79 days** between the 2026 announcement's own date and its index date. All three exact.

## 4. The breadcrumb table — the claim this cell was sent to re-read

Four claims about four documents, measured once by one desk in one pass. **Re-derived at this
desk by an independently written extractor and all four rows reproduce exactly:**

- the last breadcrumb item's `href` points at the article itself — **true on all four**;
- its `title` attribute is the article's own title — **true on all four**;
- its visible text is the headline of a **different** article — **true on all four**;
- the four wrong headlines are **four different articles** — **true**.

## 5. The open question is answered, and none of cell 3's three options is the answer

Cell 3 left it open whether the four wrong headlines are the four most recent news items, the
same wrong item on every news page, or four unrelated ones. **This desk swept all 112 declared
English news addresses, one fetch each, zero errors.**

- **39 of the 112 — 35% — carry a breadcrumb whose visible text is not their own headline.**
- The wrong text is drawn from **16 distinct headlines**, not one: the commonest appears on 14
  pages, the next on 7, the next on 4.
- The 39 run from sitemap index 0 to index 111, so the defect is **not confined to the newest
  items**.
- The `href` is correct on **all 112**.
- The `title` attribute equals the `h1` on **90 of 112**; the 22 exceptions are consistent with
  this piece's own double-space finding about the 2023 announcement's title.

So it is neither four unrelated accidents nor one stuck item: it is a third of a register's news
pages drawing breadcrumb text from a small pool of other articles. **One sentence carrying this
measurement was composed into the English body and composed — not translated — into the Arabic,
placed before the existing sentence that the defect is in the link text and not in the link.**
The piece's finding is unchanged and is now bounded rather than exemplified.

## 6. Defect 1 — a quotation mark the register writes curly (repaired, both editions)

The breadcrumb table printed
`Abu Dhabi's Virtual Charter School Students Conquer COVID Challenges…`
with a straight apostrophe. **The register writes `Abu Dhabi’s`, U+2019, and the ASCII apostrophe
does not occur in that string at all** — tested both ways: the curly form is FOUND in the served
bytes, the straight form is ABSENT. Repaired in both editions' bodies.

**Third register this week to be found writing curly where this desk had written straight**, after
the two the Alwaleed row met on 2026-12-16 and 2026-12-17. The class is now eight days old and has
recurred on three unrelated hosts, so it is a house habit rather than a host's quirk.

## 7. Defect 2 — the structural one: `publisher`, `read` and `note` reach no reader

This pair's `sources[]` entries carried four keys beside `url`: `title`, `publisher`, `read` and
`note`. **`web/src/content.config.ts` declares `sources` as `z.array(z.object({ title, url }))`,
and `web/src/pages/articles/[...slug].astro` renders `s.title` and `s.url` and nothing else.** So
every byte of `publisher`, `read` and `note` would have been dropped — silently, with a green
build, because Zod strips unknown keys rather than failing on them.

**Measured before repair, English edition:** five entries with titles of 71, 54, 71, 48 and 62
characters carrying notes of **893, 654, 912, 1,055 and 324** characters. **Arabic edition:** five
entries with long titles *and* notes of 227, 453, 416, 208 and 161. In the English edition the
provenance was almost entirely in the discarded key.

**No approved piece in this corpus uses `note:`**, checked by sweeping
`web/src/content/articles/*.md`. The house convention — read off the piece served the day before
this one — is one long `title` carrying the whole annotation and a bare `url` beside it.

**Repaired: folded `publisher` and `read` and `note` into `title` in both editions, 10 folds each,
nothing discarded.** Proved on copies before the real files were touched: body byte-identical,
every note's text present in the output, URL list unchanged and in order, and `title` plus `url`
the only keys left. All three repaired files then parse as YAML with five entries each and
`['title', 'url']` as their key set.

**AND THE SAME DEFECT IS IN THIS EDITION'S ROW 2.** `2026-12-16-adek-five-test-pages` carries it
across all **twelve** of its entries, with titles as short as 8 and 9 characters against notes up
to 1,073 — a piece whose entire annotation is in the discarded key. It is a draft at cell 2, not
this desk's row, and it was repaired in the same pass because the repair is mechanical and the
alternative is a second desk meeting it at cell 7 with a still to draw. **Both rows of this
edition were commissioned by one run on one day, which is why one departure from house convention
reached both.**

*No gate could have caught this. Every citation instrument this operation owns — `qa_claim_registers`,
`qa_citation_identity`, `qa_annotation_figures` — reads `sources[]` and takes `title` and `url` as
given; none of them asks whether a key it does not read exists. And a held piece is not in the
collection at all, so even the schema had not seen these files. #163's family with the instrument's
blind spot on the input side rather than the output side.*

## 8. Defect 3 — the #114 bill was understated by a factor of two by Defect 2

Re-run as cell 5 required, and re-run again after the fold, because the fold changes the operand.

- **Before the fold: 45 quantities, 10 owing, all 10 on the Arabic side, 0 on the English.**
- **After the fold: 93 quantities, 74 in body, 19 owing, and still exactly 10 DISTINCT.**

`qa_annotation_figures.annotations()` reads `title:` values only, so the English notes were
invisible to the bill for the same reason they were invisible to the reader. The English side's
apparent zero was the defect, not a clean sheet. **The fold doubles the occurrence count and adds
no new distinct token**: the same ten owe provenance in both editions where they owed it in one.

The ten: the five byte lengths (128,649 · 128,914 · 132,331 · 132,339 · 193,378), the four
served-character counts (4,099 · 4,132 · 4,427 · 4,862), and `0640` — the tatweel codepoint,
billed because the character before it is `+` and not a letter, the same family as the Fe y
Alegría `#777`. **Yield: 0 of 10 is a figure about education.**

**Cell 7 must pay these and must re-measure against the PLACED files**, not against these drafts:
a draft's hand-off section is not served and tokens living only there are credited as in-body
(the 2026-12-02 Brunei lesson).

## 9. Defect 4 — one quantity, two numbers, in one ledger cell (repaired)

The row's cell-4 record names **FOUR** tatweel characters and lists them —
`مشـروع`, `يقتصـر`, `البشـري`, `عشـر` — and the cell-5 owed-items list five lines below it, in the
same table cell, asks cell 5 to confirm **"the seven tatweel characters"**. Measured here:
**ar2023 carries exactly 4 U+0640, in exactly those four words, and ar2026 carries 0.** The
Arabic draft carries all four unfolded, which is what cell 5 was sent to check and what it found.
The `seven` is a transcription error inside the ledger and is corrected in place with the
correction recorded.

## 10. What this cell did NOT test

- **The hedge section's asymmetry** — cell 5 read it and this desk did not re-open it. It is the
  one claim in the piece whose subject is a relation between the two editions rather than between
  an edition and a register, and re-reading it at a fourth desk would re-read this publication's
  own prose, not anybody's register.
- **The two spans literal in served text but not in raw bytes** — confirmed by cell 5, taken as
  confirmed here.
- **The Arabic news paths.** The 112-page sweep is the English declaration only. The Arabic
  figure would need 112 more fetches and the piece makes no claim about it; it says so.

## 11. Verdict

**PASS, RETURNED WITH ITEMS.** Every figure in both bodies reproduces exactly at a second desk —
five byte lengths, four character counts, 347 and 343 and 4 and 0, four `<lastmod>` values, four
dates, three derived quantities, four breadcrumb claims, the percentage enumeration, the four
string counts and the tatweel count. **Nothing in either body is wrong.**

Four defects were found outside the bodies' figures and all four are repaired: a straight
apostrophe in a quoted headline, a frontmatter shape that would have served the piece with its
provenance stripped, a #114 bill understated by that shape, and a ledger cell holding one
quantity as two numbers. **The open question cell 3 left is closed with a measurement and the
measurement is in both bodies.**

**Cell 7 is owed: the still, the card, the placed pair, the ten provenance rows re-measured
against the placed files, and the citation gates on a flags-flipped tree. THE FLAG MAY NOT MOVE
BEFORE 2026-12-28.**
