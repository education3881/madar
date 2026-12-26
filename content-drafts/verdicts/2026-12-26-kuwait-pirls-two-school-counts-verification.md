# Verifier's verdict — `2026-12-26-kuwait-pirls-two-school-counts`

**Cell 6. Run 2026-12-26 (Asia/Dubai) by the DAILY run, the second row this run verified. Commissioned as a
single, no edition tag (S3).**

**PASS WITH REPAIRS — FOUR items, all four applied in this run across both editions. Every substantive claim
re-derived exactly. All four items are METHOD, and three of the four are the same defect: a figure that is
right and a description of how it was taken that is wrong.**

## Independence, and why this cell could be taken today at all

**Five of this row's eight cells were closed by the FIRST CONTENT RUN of this same Dubai day, at one desk,
and that run's own Arabic gate said in writing that cell 6 is the only independent read this row will get.**
This is a different run. The 2026-09-06 rule binds the verifier against the drafter's run and this run
drafted nothing. **Every byte below was re-fetched at this desk and every count re-taken with an instrument
written for this cell**; nothing here is a re-reading of the drafts' prose.

**`robots.txt` was honoured, as the piece says it was.** Every fetch was issued singly with a pause longer
than the register's own `Crawl-delay: 1`, and **no path under `/api/` was requested**, so the one figure the
piece declares missing is still missing and still for the register's own stated reason.

## 1 — Every document re-fetched, and every byte length reproduces

| document | http | bytes | the annotation's figure |
|---|---|---|---|
| `/Pages/pirls` | 200 | **75,250** | 75,250 — **exact** |
| `/News/AllNews` | 200 | **1,190,787** | 1,190,787 — **exact** |
| `/sitemap.xml` | 200 | **6,650** | 6,650 — **exact** |
| `/robots.txt` | 200 | **536** | 536 — **exact** |
| `/Pages/SiteMap` | 200 | **77,066** | 77,066 — **exact** |
| the front page | 200 | **246,448** | 246,448 — **exact** |
| `/Pages/ThisPageDoesNotExistMadar` | **404** | **68,053** | 404 at 68,053 — **exact**, so the status code separates |
| `/Pages/Statistics` | 200 | **111,803** | 111,803 — **exact** |

**And the no-User-Agent control reproduces**: a request sending no `User-Agent` at all is answered 200 at
the identical 75,250 bytes.

## 2 — Every substantive claim re-derived from the register

| claim | re-derived here | verdict |
|---|---|---|
| the programme page says **178** schools of **449** eligible, more than **55** countries | each string occurs once in the served text | **EXACT** |
| the future tense is the register's own morpheme, `س` on `ستطبق` and `ستشارك` | both present, once each | **EXACT** |
| the programme page targets **grade four**, the news item **grade five** | `الصف الرابع` on the page, `الصف الخامس` in the item | **EXACT**, and the disagreement is the piece's subject |
| the news item gives **5,620** pupils across **173** schools | both present | **EXACT** |
| the itemisation is **108 + 24 + 24 + 17** and it sums to 173 | all four present; 108+24+24+17 = **173** | **EXACT** |
| the listing holds **fifty distinct items**, `/News/1458` to `/News/1507`, **zero gaps** | 50 item hrefs, range 1458–1507, the gap list is **EMPTY** | **EXACT** |
| pagination is client-side: **nine** `news-page` divs, **eight** carrying `hidden` | 9 divs, **8** with the attribute | **EXACT** |
| **exactly one** of the fifty mentions this study | the listing was segmented on its own item hrefs and the study is named inside **one** segment, item **1458** | **EXACT**, and it is the load-bearing count of the piece |
| the item names a human with his post in the register's own words | both strings present | **EXACT** |
| `sitemap.xml`: comments stripped → **42** `url`, `loc`, `changefreq`, `priority` and **zero** `lastmod`; comments kept → **43** and **1** | 42 / 42 / 42 / 42 / **0**, and 43 / 43 / 43 / 43 / **1** | **EXACT**, both readings |
| the forty-third block is a complete `url` for `/Diagram/OrganizationalChartHerarchy` inside an HTML comment under the ministry's own *temporarily disabled* label | present, and the label with it | **EXACT** |
| the root element is `urlset`, not `sitemapindex`, and names no continuation | `{sitemaps}urlset` | **EXACT** |
| of the 42 live `loc` values: **35** under `/Pages/`, **3** under `/FAQ/`, **2** under `/Home/`, **1** apex, **1** `/News/AllNews`, summing to 42 | 35 + 3 + 2 + 1 + 1 = **42** | **EXACT** |
| the set comparison: **41** sitemap paths, **17** linked on `/Pages/SiteMap`, **0** in the page and not in the sitemap, **24** in the sitemap and not linked there, **25** on the front page, **22 of 41 linked from neither**, and `/Pages/pirls` among the 22 | 41, 17, **0**, 24, 25, **22**, and `/pages/pirls` is in the 22 | **EXACT**, every figure |
| the Statistics page carries eight series, all eight sourced `مباشر من قاعدة البيانات`, with an update stamp that moves with the request | re-read and the stamps move; no `/api/` path requested | **EXACT**, and not pursued further for the reason the register states |

**Nothing in the finding moved.** The two school counts, their itemisation, the single mention among fifty
and the 22 of 41 are all the register's own, re-taken by a second instrument. **The four items below are
therefore paperwork, and they are the kind of paperwork this piece is least entitled to get wrong**, because
its own subject is a register that states one quantity two ways.

## 3 — ITEM ONE. The declared extraction chain is not the chain that produced a single one of the figures.

**The defect.** The first entry declares the ruler as *"script, style and noscript elements removed with
their contents, comments removed, every remaining tag replaced by a newline, lines trimmed, empties dropped
and the rest joined."* **That chain reproduces none of this piece's six character counts.** Run over the same
bytes it returns 4,677 / 930,944 / 2,173 / 3,107 / 1,903 / 38,972 against the piece's 4,546 / 155,141 /
2,088 / 2,254 / 1,794 / 8,509.

**The chain was recovered by experiment: six candidates were run over the same documents and exactly one
reproduces the figures.** It is: script, style and noscript removed with their contents; comments removed;
every remaining tag replaced by a **single space**; all runs of whitespace **collapsed** to one and the
result trimmed; and **HTML entities unescaped last**.

| document | declared chain | recovered chain | the annotation says |
|---|---|---|---|
| `/Pages/pirls` | 4,677 | **4,546** | 4,546 |
| `/Pages/SiteMap` | 2,173 | **2,088** | 2,088 |
| `/Pages/Statistics` | 3,107 | **2,254** | 2,254 |
| the 404 control | 1,903 | **1,794** | 1,794 |

**Four of six, to the character, from a description that mentions neither the space nor the entities.** The
entity step is the load-bearing one: this register writes Arabic headings as numeric character references, so
a count taken without unescaping is a count of `&#x627;` rather than of `ا`.

***This is this piece's own cell-3 finding read in the other direction.*** Cell 3 found an entry whose words
said the count was taken on elements and not on a string search, taken over the raw bytes — *a correct
description executed wrongly*. Here the execution is consistent across four documents and the description is
wrong — *a correct execution described wrongly*. **A method sentence is a claim, and this row has now had one
of each kind in one day.**

## 4 — ITEM TWO. Two of the six character counts do not reproduce under the recovered chain either.

- **The front page reads 8,517, not 8,509** — and it reads 8,517 on **three separate reads** of a document
  that is byte-length stable at 246,448. The difference is eight characters and the instrument is stable.
- **The news listing reads 155,581, not 155,141** — a difference of 440.

**Neither figure can be reconstructed from any of the six chains.** Both are printed in the repair as cell 6
measured them, with the earlier figures named as superseded rather than silently replaced, **and neither
reaches a body in either edition**, checked by counting: `8,509`, `155,141`, `4,546`, `2,088`, `2,254` and
`1,794` each occur **zero** times in the EN body and **zero** in the AR body. *That is why this is an item and
not a hold: an annotation figure is a published figure (#114), and a published figure whose instrument cannot
be reconstructed is one a reader cannot check — but nothing argued in either body rests on it.*

## 5 — ITEM THREE. The e-library is not one path declared twice; it is two addresses that one normalisation collapses.

**The defect, and it is in both BODIES as well as both annotations.** The entry and the bodies read *"the 42
live blocks declare only 41 distinct paths, because `/Pages/eLibrary` is declared twice, in two separate
blocks."* **The two `loc` values are different URLs:**

- `https://www.moe.edu.kw/Pages/elibrary`
- `https://www.moe.edu.kw/Pages/elibrary?isuniversityexams=1`

**The 42 `loc` values are 42 distinct strings**, counted here; they become 41 only under this piece's own path
normalisation, which drops the query — and the parameter it drops, `isuniversityexams=1`, names a different
thing. *So the register did not repeat itself. The reading flattened two addresses and then reported the
flattening as the register's defect,* which is the one inversion a piece about a register's own bookkeeping
cannot afford.

**And the spelling is the same lesson one letter over.** The register writes `elibrary` in lower case in the
file being described; both editions wrote `eLibrary` with a capital. **The entry four places down in the same
list is a method note about normalising case on `/Pages/Statistics` against `/pages/Statistics`** — so the
piece states the rule and breaks it about a path in the very file the rule was written for.

**Nothing downstream moves.** The comparison in section 2 is run on normalised paths throughout and 41 is its
correct denominator, which this cell confirmed by re-running the whole comparison: 41, 17, 0, 24, 25, 22.

## 6 — ITEM FOUR. The moving bytes are the application's, not the page's, and the count of them is a property of the draw.

**Two corrections in one.** The programme-page entry says the two documents *"differ at exactly 129 character
positions, all of them inside the `value` of one hidden `__RequestVerificationToken` input of fixed length."*

- **The count is draw-dependent.** The token's value is **155 characters** and its first **26** are identical
  in every draw, so two reads differ somewhere inside a window of about 129 and the number that actually
  differ is whatever the two draws give. **This cell drew 123, then 128, then 127.** *The constant is the
  LOCATION; the count is a property of the pair, which the entry states correctly of "the two documents" and
  which no reader would take that way.*
- **The property is not this page's.** The **front page** behaves identically — byte-length stable at
  246,448, digest unstable across three reads, differing only inside the same field. So it belongs to the
  application that serves this register. **That is why the apex comparison in the front-page entry is a
  comparison of lengths**: `https://moe.edu.kw/` answering *"at the identical 246,448 bytes"* could never have
  been a comparison of digests, and the entry now says so.

## 7 — What this cell looked for and did NOT find

- **No figure in either body is unsourced.** Every one traces to a re-fetched document.
- **The piece's central superlative is a count of one**, and it was settled by segmenting the listing on its
  own item hrefs rather than by searching the document: **one** of fifty.
- **No claim is made about why the two counts differ**, and none should be; the piece does not.
- **The study name and the acronym are the register's own**, which cells 4 and 5 had already repaired and
  this cell re-checked against the register rather than against their verdicts.
- **One adjacent fact found and declined for the body in writing**: the duplicate e-library block
  distinguishes a university-examinations view of the same page, which is a fact about that application's
  routing and not about this piece's subject. It belongs in the annotation, where it now is.

## 8 — Verdict

**PASS WITH REPAIRS. Four items, all applied in both editions: two in annotations only, one in both bodies and
both annotations, one in annotations only. Zero items in the finding, which re-derived exactly on every one
of twenty measured claims.**

*The register was read with care and described with less. Three of the four items are the same defect — a
figure that is right beside a sentence about how it was taken that is wrong — and on a piece whose whole
subject is a ministry stating one number two ways, the method sentences are the last place this desk can
afford to be approximate.*

## STATE AFTER THIS CELL

**6 of 8. Owes cell 7 (hero still + og card) and cell 8 (the flag).**

**For cell 7, in writing, and the first item is already owed by cell 4's own hand-off:** the pair's
self-citation is per-language under the settled rule of 2026-11-27, and following it makes the two editions'
`sources[]` URL sets differ, which `qa_pair_frontmatter` fails unless the pair is declared inside the gate's
own source — a repair outside a content run's lane and the one the 2026-12-14 pair made at cell 7 on a
flags-flipped scratch tree. **Second: this cell changed both bodies, so every flip-sensitive bill must be
measured on a flags-flipped tree at cell 7 and not carried from any earlier reading.** **Third: the two
superseded character counts are now named in both annotations as superseded, so a future sweep that finds
8,509 or 155,141 anywhere else in this repository is finding an artefact this cell did not reach.**
