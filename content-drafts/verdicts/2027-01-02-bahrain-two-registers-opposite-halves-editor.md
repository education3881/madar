# Editor's five-test verdict — `2027-01-01-bahrain-two-registers-opposite-halves`

**Cell 3 of 8. 2027-01-02 (Asia/Dubai), by the first content run of the Dubai day — the SECOND desk on this
row, cells 1 and 2 having both been taken by the second content run of 2027-01-01.** So this is the row's
first independent reading, and cells 5 and 6 remain other desks, which keeps the three the row was
commissioned to have.

**VERDICT: PASS WITH THREE REPAIRS, ALL APPLIED IN THIS RUN.** The piece enters verification. Cell 4 (Arabic
composition) is clear to open.

---

## 0 · What this cell did instead of re-reading its own arithmetic

The Mongolia and Kurdistan precedent: the one thing a cell on the same row can do worth the turns is **re-run
the piece's central claim through a different kind of instrument**, not re-read the prose. So every
load-bearing figure in this draft was re-derived at this desk, with this desk's own code, against documents
fetched one day after the draft's own reading — **247 requests in all**, and the five cited URLs re-checked
first.

**Every figure but one reproduced. The one that did not is not a citation defect; it is a figure that has no
referent, and finding that out took three measurements rather than one.**

---

## Test 1 — Sourcing reality · **PASS, with repair 1 required and applied**

**All five cited URLs resolve today to the documents the piece claims.** `moe.gov.bh/sitemap.xml` 200 and
**the identical `sha256 b60e58d01a7713e0c956b8cf368aee74` the annotation publishes** — the same document, one
day on. `moe.gov.bh/` 200 `lang="ar-BH" dir="rtl"`; `moe.gov.bh/ar` the same; `moe.gov.bh/en` 200
`lang="en-US" dir="ltr"`; `www.bqa.gov.bh/` 200 `lang="en-US"`; `www.bqa.gov.bh/ar/` 200 `dir="rtl" lang="ar"`.

**The index, re-parsed with the namespace pinned rather than string-searched**, which is how the brief's
ruling 1 requires it: **148 `url` elements and 148 `loc`; ONE apex; 147 under `/ar`; ZERO under `/en`; 148
`lastmod` elements holding ONE distinct value, `2025-10-07T14:02:11+00:00`; 148 `priority` elements in four
tiers, `1.00`×1, `0.80`×66, `0.64`×72, `0.51`×9; and ZERO `changefreq`, both as elements and as a substring
anywhere in the file.** Every number the piece leads with, to the digit.

**The central classification, re-run as 147 sequential requests with no redirect followed and classified on
content rather than status:** 142 at `200` and 5 at `302`, and of the 142 **exactly 137 real English pages and
5 carrying the sentence *The page might have been moved or no longer exists* under a status of `200`.** The
137 carry **108 distinct titles**, and the repeats are the register's own hub sections — *Customer Service
Center* **9**, *Frequently Asked Questions* **6**, *News* **5** — the three counts the annotation names, in
that order. **The `137 / 5 / 5` is this publication's second independent derivation of it and the instruments
share no code.**

**The decisive test was re-run in the form the index actually declares, which is the Arabic one:** all five
`/ar/community-engagement` addresses answer **`200`** with the Arabic rendering of the page whose text prints
**`404`**, including the one whose query string carries placeholder Latin and the three that are one slug with
numbers accreting. The claim is about the index, not about this publication's rewriting, and it holds.

**Zero `rel="canonical"` and zero `hreflang` across all three of the ministry's documents**, counted on each.
**The switcher is `javascript:void(2730)` today against `javascript:void(7166)` yesterday**, carrying
`lang="en-US"` and, verbatim, «انقر هنا للانتقال إلى النسخة الإنجليزية من هذه الصفحة» — so the per-request
integer is confirmed by two readings a day apart rather than asserted.

**The raw-bytes control (#163, brief ruling 2) reproduced in both directions.** On
`moe.gov.bh/ar/the-ministers-speech`, «وزير التربية والتعليم» occurs **0** times in the raw bytes and
**1** time in the unescaped served text — *exactly* the "ONCE" the annotation claims — and the minister's name
occurs 0 and 2. The English twin prints **H. E. Dr. Mohamed Bin Mubarak Juma** twice and *Minister of
Education* twice. **The gender reading holds: «الدكتور» and «وزير» are printed and «الدكتورة» and «وزيرة»
occur ZERO times each**, so #86 clause 1 as amended by #134 is satisfied on the register and not on a guess.

**BQA reproduced whole, including #184's own control, which is the part worth keeping.** `robots.txt` **200,
250 bytes, `sha256 0f72f4b74e7ddb47…` on three consecutive reads**; `sitemap_index.xml` **200, 4,089 bytes,
`sha256 39cd61d338f8549c…` on three** — both prefixes matching the published ones exactly. **29 children, 29
`lastmod`, 20 distinct, oldest `2026-05-12T05:10:04+00:00`, newest `2026-12-31T10:50:20+00:00`.**
`page-sitemap.xml`: **111 addresses, 55 under `/ar/`, 56 not, 111 `lastmod`.** And the control that withdrew
the word *refuses*: `/en` → 301 → `/en/` → 301 → apex, **an invented path → 301 → apex, and an invented path
under `/ar/` → 301 → `/ar/`**, on cold connections. *The 8.4 withdrawal is confirmed by a second desk running
the same control, which is the only way a withdrawal gets stronger.*

**And the client-name finding reproduced at a second desk a day later**, which matters because cell 6 is
required to re-read this register: `curl/8.18.0` → **403, 118 bytes** of nginx furniture; no `User-Agent`
header at all → **200**. The control holds: the same default client gets **200** from `bqa.gov.bh`, so the
refusal is the ministry's edge and not this runner.

**The five rails are all `approved: true` on disk**, so the 2026-11-29 binding holds by construction and no
rail can point at a 404.

### The one figure that does not reproduce, and why it is a repair rather than a park

The piece published, twice, that normalising two classes of per-request token leaves **two documents of
442,162 characters each with one identical `sha256 02099f8d6a8adb63b287ccd1…`**.

**The identity reproduces perfectly. Neither figure reproduces at all, under any method.** Measured here by
running the same stated normalisation three ways — collapsing each token to a short fixed string, padding each
to its own original width, and using a four-character placeholder:

| replacement for the same two token classes | normalised length | normalised checksum | the two documents identical? |
|---|---|---|---|
| collapse to a short fixed string | 442,145 | `29a25f746aa44fe6…` | **YES** |
| pad each token to its own width | 442,643 | `91a261db297667c7…` | **YES** |
| four-character placeholder | 442,199 | `a935e0793ab18f2f…` | **YES** |
| **what the piece published** | 442,162 | `02099f8d6a8adb63…` | — |

**A normalised document's length and its checksum are properties of the replacement string, not of the page.**
Cell 2's figures were correct readings of cell 2's own normalisation and are not facts about `moe.gov.bh`; the
annotation did not state the replacement, so no reader and no later cell could reproduce them. **And both are
length-class figures on the one host where this piece's own brief, at 8.6, withdrew every length for exactly
this reason.** *#184 said a byte count on a host whose pages redraw per request is a reading and not a
property. This is that rule one level deeper: a checksum of a normalised document is a checksum of the
normalisation, and it wears the clothes of the most reproducible figure there is.*

**Repair 1, applied:** both figures struck from the body and the annotation; the claim now rests on the
identity, which every method agrees on. The annotation records the three-way re-derivation, names the three
lengths and says in terms that the earlier two figures are **withdrawn rather than corrected** — the 2026-12-09
precedent, so the record still shows where the figure entered. **The sentence is shorter and stronger: the
force of it was always *two addresses, one document*, and the number was never carrying it.**

This is a **repair and not a park** and the distinction is stated rather than assumed: Test 1 kills a draft on
a **fabricated or stale citation**. The citation is neither — the document is the document, re-fetched and
checksummed today — and what failed is a derived measurement. *A park here would refuse a piece whose every
register answers and whose every other figure reproduced at a second desk.*

---

## Test 2 — Specificity · **PASS**

Place: the Kingdom of Bahrain, and two named registers of one government rather than a country as a backdrop.
Time: this reading on 1 January 2027, against the index's own `2025-10-07T14:02:11+00:00` and the authority's
`2026-12-31T10:50:20+00:00`.

**The named human is load-bearing and that is unusual for this edition's rows.** H. E. Dr. Mohamed Bin Mubarak
Juma, Minister of Education, is named on his own page — **and his page is one of the 137 English pages the
index does not declare, while its Arabic twin is declared.** The piece's whole finding lands at one address
that belongs to a named person. *Two of this edition's sibling rows accepted test 2's named-human limb as
failed in writing; this one does not need the precedent.*

The find-and-replace test: the 148-against-zero split, the catch-all that prints `404` under `200`, the
placeholder Latin inside a declared query string and the inversion between two registers of one government
cannot be relocated by substitution. **It is not a piece about Bahrain that could be a piece about anywhere.**

---

## Test 3 — The "why now" test · **PASS, and the reason is recorded rather than waved**

By the end of paragraph two the reader has the finding: an index declares 148 addresses and names the English
edition in none of them. **The why-now is a state read on a date rather than an event**, which is the form
this publication has now used for four consecutive register pieces, and the sharpest instance of it is in this
piece's own comparison: one register's newest declared date is **the day before the reading** and the other's
is **one timestamp from fifteen months before it**. That contrast is a statement about now and nothing else.

*Recorded because it is the test this form is weakest on: a register piece has no news peg and earns its
present tense from the clock the register itself publishes. Here the register publishes two clocks and the
piece reads both.*

---

## Test 4 — The dignity check · **PASS, with repairs 2 and 3 applied**

Would a senior Bahraini educator or ministry official recognise this as accurate and fair? **Yes**, and the
draft's own discipline is why. It infers no intent anywhere — brief ruling 4 held through the whole body. It
says in terms that it does not know why the placeholder strings are in the index. It **withdrew the word
*refuses*** about the authority on its own control. It opens its closing section with *Neither is hiding
anything; both serve both editions to anyone who asks.* The placeholder-Latin finding, which is the one that
could read as ridicule, is written as a description of a template and not as a joke.

**Repair 2, applied — the method fence the draft knew and did not carry.** The brief's ruling 7 licensed the
client-name table in the annotation in full and one sentence in the body; the draft carried it in **neither**.
That is the one thing in this piece a reader or a re-checker needs and could not get: asked with an ordinary
default client, this register answers **403**. One clause now sits in the annotation of the English-edition
entry with its control and both dates. *#19 asks that a flagged risk be fenced in the prose, and the risk here
is not to the reader's understanding but to anybody's ability to check the piece at all.*

**Repair 3, applied — the #141 pair claim the hand-off flagged for this desk, and the hand-off was right to.**
The annotation asserted *THE MINISTER IS NAMED WITH HIS POST IN BOTH EDITIONS*, which pairs two renderings
across two languages. **Verified here: neither page carries the other's rendering at all**, checked by
searching each document for the other's string. So the pairing is this publication's, its evidence is
positional — the two editions of one address, each printing the same post — and under #141 the owner's own
pairing is the evidence a specification needs. The entry now **states the evidence and then the inference, in
that order**, records that no page prints the two together, and closes with #141's fifth clause in its own
words. The body was already correct and is untouched: it carries the English rendering alone and makes no
pair claim in prose. *The drafter named this in the hand-off, named the exact repair, and named the entry. A
cell that flags its own weakest claim costs the next desk one check instead of a search.*

---

## Test 5 — Fit with the long arc · **PASS**

**Edition 11's theme, named by the Editor on 2026-12-31 under issue #19's default B, is *the register's own
account of itself*** — what a ministry publishes about its own pages. This piece is that theme's clearest
instance so far, and it adds the axis its three siblings do not have: **two registers of one government,
compared**, so the finding is not *a ministry is careless* but *a government holds two answers to the same
question*. Bahrain sits in the GCC priority cluster, which this desk's own rule makes the tiebreak, and the
band is not reproduced here per item 219.

The institution objection is answered by the frame rather than waved: the edition's subject **is** registers,
so a piece about what a register says about itself is the theme and not an exception to it.

---

## What cell 4 inherits, and what cell 6 owes

- **Compose the Arabic, do not translate it.** Two things in this piece resist translation and must be
  composed: the difference between *declared* and *reachable*, and the register's own switcher title, which
  the piece quotes in Arabic and glosses in English — **in the Arabic edition the guillemets carry the
  register's own words and the gloss has nothing to gloss.** The glossed translation is this desk's and is
  marked as such; it should simply not appear in Arabic.
- **The vocabulary bill is ZERO** — both themes and the country already carry Arabic terms in
  `web/src/lib/i18n-geo.ts`, checked at cell 2 and not re-asserted here.
- **Cell 6 owes the re-read on a different date** (brief ruling 8), and it now owes it knowing that this desk
  already re-read the registers on 2027-01-02. **The third reading should be on a third date**, and it should
  take the one thing neither reading has taken: whether the authority declares addresses that do not exist, as
  the ministry does — the drafter named it as unmeasured and out of frame, and the piece implies no answer, so
  cell 6 may close it or leave it closed.
- **No byte count of any `moe.gov.bh` document appears anywhere**, checked by search after the repairs, and
  the two `bqa.gov.bh` lengths that do appear were earned by three reads each, re-earned here.

**Caps at verdict time: title 76 of 100, dek 191 of 200, body 1,583 words, five source entries, five rails.**

**APPROVED FOR PRODUCTION. Enter verification.**
