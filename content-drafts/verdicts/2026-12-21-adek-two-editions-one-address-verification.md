# Verifier's verdict — `2026-12-19-adek-two-editions-one-address`, cell 6

**Edition 10, row 8.** Closed **2026-12-21 (Asia/Dubai)** by the second content run of the 2026-12-21 UTC
day — a run that took none of cells 1 to 5. *(This line and this file's own name read **2026-12-22** until
the 2026-12-22 cell-7 run derived them: the commit that introduced this verdict, `3cf2c2a`, reads
**2026-12-21 22:43:22 +0400** and **2026-12-21 18:43:22 +0000**, so BOTH clocks say 12-21 and there was no
two-clock question to get wrong. The run that wrote it went on to ship a piece at 00:00:41 +04 on 12-22,
and this cell took that run's SHIP date for its own. **A cell's date is the date of its own commit, not the
date of its run's last one** — which is the two-clock discipline read one level down: the operand is the
commit, and a run that crosses midnight has more than one.)* Cell 1 was the 12-19 content run, cell 2 the first content run
of 12-19, cell 3 the first content run of 12-20, cells 4 and 5 runs of 12-21. **2026-09-06 is satisfied with
margin rather than exactly.**

## VERDICT: **FAIL WITH ITEMS — SEVEN ITEMS, ALL SEVEN REPAIRED IN-RUN, SIX OF THEM IN BOTH EDITIONS, THEN PASS.**

The whole sweep was redone at this desk from fresh requests on 2026-12-21: the sitemap, all 343 declared
addresses, and then **every one of the 156 distinct declared `og:url` values**, with an attribute scanner
written here and not borrowed from the drafting cell. 343 documents were kept and re-read.

---

## 1. WHAT REPRODUCED — nineteen figures, every one of them exactly

| the piece says | measured independently at this desk |
|---|---|
| 347 declared entries naming 343 distinct addresses | **347 / 343** |
| 342 answer 200, one answers 302 | **342 / 1** |
| 312 serve an `og:url`, 31 serve none | **312 / 31** |
| all 312 values begin `https://www.adek.gov.ae/` | **312 of 312** |
| zero carry a language prefix | **0** contain `/en/` or `/ar-AE/` |
| the value equals its own fetch address on zero of the 312 | **0** |
| the 312 collapse to exactly 156 distinct addresses | **156** |
| of the 156 twin paths where both editions serve the channel, all 156 identical and none differ | **156 identical, 0 differing, and no path where only one edition serves it** |
| 300 of the 312 contain a space | **300** |
| twelve carry no space, being six paths in both editions | **12**, and they are exactly the six named: the two front pages, `/404`, `/502`, `/About/About-Us`, `/Get-In-Touch`, `/Sitemap` |
| all twelve equal their own address minus the language prefix | **12 of 12**, checked string by string |
| `canonical` occurs zero times in all 343 | **0**, case-insensitive, whole document |
| `hreflang` occurs zero times in all 343 | **0** |
| 340 of 343 serve at least one `<link>`, the largest 137 | **340**, max **137** |
| three serve none: `/en/Services` 209 bytes, the two `stlvchkr` 218 each | **exactly those three, at 209, 218 and 218** |
| 312 documents serve exactly two og properties each | **312 at two, 31 at zero, nothing between** |
| the prefix-free `/About/About-Us` is 127,859 bytes and byte-identical to `/en/About/About-Us` in the same minute; the Arabic is 130,585 and a different digest | **127,859 / 127,859 identical sha256; Arabic 130,585, different** |
| the space-carrying value percent-encoded answers 200 at 134,250 bytes, byte-identical to the English page | **200, 134,250, identical sha256** |
| `/en/Services` answers 302 off the domain to the Abu Dhabi government's services portal | **302, 209-byte *Object moved* naming `https://www.tamm.abudhabi/en/abu-dhabi-government-entities/departmentofeducationandknowledge`** |

**And the pair's own hygiene:** title **53**/100 and **49**/100, dek **193**/200 and **180**/200 — under the
schema cap in both editions, cell 3's repair of the 247 holding. Eight headed sections in each. Seven
source entries in each, with **identical `url` lists**. Zero `<em>` in either frontmatter. **Figure parity
zero in each direction over 35 shared tokens** after this cell's repairs, re-counted with punctuation
stripped. The Arabic body uses **Latin digits throughout, zero Arabic-Indic**, so standing-queue item 211's
blindness does not touch this row.

---

## 2. THE SEVEN ITEMS

### Item 1 — `themes: [government-ledprograms, statistics]`, in BOTH editions. A controlled-vocabulary term with its space missing.

The corpus writes **`government-led programs`** and 81 approved pieces carry it; `government-ledprograms`
occurs nowhere else in this publication. **`web/src/content.config.ts:33` is `z.array(z.string()).min(1)`
with no enum, so the schema cannot catch it**, and `web/src/lib/i18n-geo.ts` holds an Arabic term for
`government-led programs` and none for the typo. Two consequences, both measured rather than assumed:
`taxonomy.ts:113` would tally the typo as a key of its own at **n = 1**, below the `n >= 2` bar, so the
piece would be silently absent from the facet 81 of its siblings share; and the untranslated Latin string
would reach Arabic chrome, where **`qa_ar_language.py:119`'s stray-Latin limb** — `[A-Za-z][A-Za-z ]{2,}`,
which is the limb that red on `['assessment']` at the Iraq flip of 2026-12-02, not the `LATIN_VOCAB`
enumeration — would red the build. **Repaired in both editions.** *The typo would have cost the flip day
and a browse page, and the only cell that could have caught it before cell 8 is this one.*

### Item 2 — "The index declares 171 English addresses and 170 Arabic ones." The census is 172 and 171.

Counted here over all 343: **172 `/en` addresses and 171 `/ar-AE` addresses, which is 343 exactly.** The
printed pair sums to **341**, two short of the population the same piece declares in its first paragraph.
The cause is the two **front pages**, `/en` and `/ar-AE`, which the index declares and this sentence does
not count — **while the body's very next section counts them in so many words**, *"That includes the two
front pages."* **Repaired in both editions to 172 and 171 with the sum named.** The mirror claim survives
untouched and was re-derived independently: of the 31 pages serving no `og:url`, **15 paths are present in
both editions and the only unpaired one is `/Services`, English-only.** *One piece, one population, two
counts of it — #135's shape with no gate in it, and the arithmetic gives it away without any fetch.*

### Item 3 — the date was restated in a form the register does not print, and the annotation beside it had it right

The body said the news item was *"dated on its own page as 17 October 2021."* The page's served text
carries exactly **one** date-shaped string and it is **`10/17/2021 1:30:00 PM`**. **The piece's own
annotation already said `10/17/2021 1:30:00 PM`**, so the body disagreed with the annotation it is built on
— the annotation-versus-sentence class, #45 to #47 — in a piece whose entire subject is what a register's
own bytes say. **And the Arabic edition made the same move for the opposite reason:** its body printed
«17 أكتوبر 2021» while its cell-4 hand-off withheld the Arabic page's own string *"only because carrying it
would put a date in one edition and not the other"*, on the stated ground that **"The English piece already
quotes the English string."** It did not. *A hand-off reasoned carefully from a premise about the other
edition and nobody checked the other edition, so both editions ended up printing a rendering and neither
printed the register's form.*

**Repaired, and the repair is better than the sentence it replaces**, because both forms were read here:
the English page prints `10/17/2021 1:30:00 PM` and the Arabic page prints `17/10/2021 01:30:00 م`, **each
the only date-shaped string its own page serves, with the month and the day transposed between two editions
of one news item.** Both editions of this piece now print both strings, which breaks no parity and says in
its own words that the piece does not decide which number is the month — *nothing on either page says, and
the two pages disagree about it.*

### Item 4 — a full stop inside a quotation the register continues with a comma, in both editions

The English span *"developing and enhancing digital stakeholder service delivery as part of our ongoing
digital transformation"* occurs **once** in the served text, verbatim — and the register's sentence goes on,
*", which is in full alignment with Abu Dhabi's…"*. The body closed the quotation with a period **inside**
the marks. The Arabic edition carries the same shape: «تُبرز مشاريعنا التزام الدائرة بتطوير قنوات تقديم
الخدمات الرقمية لمختلف المستفيدين» occurs **once** verbatim, diacritic and all, and the register continues
«، ما ي…». **This is the GCC class of 2026-12-02 in its punctuation form** — a mark asserting text the
register did not write — and it is the class this edition has now met at four registers. **Repaired in both
editions**, each of which now says the closing mark is this publication's and that the register's sentence
does not end there. *The Arabic quotation is composed from the Arabic page and not translated from the
English, and this cell confirmed that independently: name, post and clause are the Arabic register's own
bytes.*

### Item 5 — **the self-citation pointed at a domain this repository's own brand document calls NOT YET REGISTERED**

Both editions cited this publication's own standing assertion at **`https://madar.press/`**.
**`docs/BRAND.md:29` reads: *"Not yet registered. Free GitHub Pages subdomain in the trial phase; paid
custom domain (e.g., `madar.press`, `madar.education`, `readmadar.com`) considered at the migration
milestone."*** It is one of three worked EXAMPLES in a sentence about a domain this operation does not hold.
`madar.press` answers this desk **http 200 with 1,099,611 bytes** of `lang="ar"` content with no `<title>`,
and **nothing in this repository outside this piece's own drafts names it** — `astro.config.mjs` declares
`site: 'https://education3881.github.io'` with `base: '/madar'`, and **all ten self-citations in the
approved corpus use `https://education3881.github.io/madar/`.** **Repaired in both editions** to the served
origin, with the derivation named in the annotation. *A served source annotation would have sent a reader
to a third party's site under this publication's name — and it is this piece's own finding turned on the
publication: a page declaring an address that is not its own. The piece says in its last section that it
asserts something about itself; the address it asserted it at was aspirational.*

### Item 6 — "two of the addresses this desk requested answered 247 bytes." The true figure is 125 of 156, and the census strengthens the piece's central claim from four addresses to thirty.

The sentence is true of what the earlier desks did and it makes the dominant answer look incidental.
**Every one of the 156 distinct declared values was requested here, percent-encoded: 156 of 156 answer http
200, and 125 — four in five — answer with the same 247-byte *Request Rejected* body.** The 125 are the news
items and the service pages; the 31 that answer with a document are the front page and the structural
paths. **Each of those 31 was then compared by sha256 against all 343 saved documents: THIRTY are
byte-identical to an ENGLISH document of this same index and ZERO to an Arabic one.** **Repaired and
enlarged in both editions.** *The piece asserted its central claim on four paths; it now holds on thirty,
and the Arabic edition is at none of them. That is what a verification cell is for, and it is the one item
here that makes the piece stronger rather than less wrong.*

### Item 7 — the thirty-first is undetermined, and it is undetermined for a reason worth printing

The one address of the 31 matching neither edition byte-for-byte is the **prefix-free front page**, and the
cause is in the register: **two requests minutes apart returned 146,971 and 146,972 bytes.** Its length is a
random variable, so a digest comparison there compares two draws and not two documents. **Reported as
undetermined in both editions rather than counted in either direction**, which is why the figure is thirty
of thirty-one. *This is the Sierra Leone class of 2026-12-14 at a third register — a page whose byte length
is drawn per request — and the honest unit is 30 of 31 with the thirty-first named.*

---

## 3. A FABRICATED DEFECT THIS CELL MADE AND CAUGHT, RECORDED BECAUSE THE NEXT DESK WILL MAKE IT TOO

This desk's first twin count returned **155** against the body's **156** and was one keystroke from being
written up as item 8. **The body is right and the instrument was wrong:** the pairing keyed on paths
beginning `/en/` and `/ar-AE/` **with the trailing slash**, which excludes `/en` and `/ar-AE` themselves, so
the front-page pair fell out of the population. Re-run with the two front pages in, it returns **156, all
156 identical, and no path where only one edition serves the channel.** *A bite narrower than the
population it targets manufactures a defect in the artefact it was aimed at, and a manufactured defect
reads exactly like a found one — 2026-11-01's lesson, met here from the other side: there a probe wider
than its rule invented a published defect, here a probe narrower than its population invented one.*

---

## 4. WHAT THIS CELL DID NOT TOUCH

- **The sentence cell 2 asked cell 3 to test hardest** — *a space is not a character a URL may carry
  unencoded* — is **not in the repaired body**; cell 3 removed it, and what stands in its place is a
  statement about this desk's own client refusing the raw form, which is a measurement. Nothing to do.
- **The two editions' quotations are not a word-for-word pair**, which the cell-4 hand-off offered as
  either a sentence or a row of its own. **Left as a candidate row**, not folded in: both editions now
  quote their own register's clause and say so, which is the correct per-edition treatment, and the
  comparison between the two clauses is a different finding needing its own structure.
- **The byte counts of the news item's two editions**, which cell 4 measured and withheld for parity. Still
  withheld, and now for a weaker reason than before: this cell added both date strings to both editions, so
  the parity objection no longer binds. **It is the Editor's call and is named here so it is not lost.**

---

## 5. THE CELLS REMAINING

**7 of 8 is NOT reached by this verdict: cell 7 — hero still and og card — is still owed**, and so is the
flag. This row stands at **6 of 8**. Its flip bills cannot be measured until cell 7 puts the pair into
`web/src/content/`, because every citation and annotation gate is scoped to the collection; **what IS
already measured, at this desk today over this edition's six rows that have reached the collection, is that
`qa_citation_identity` owed seven rows for the SIBLING row `2026-12-18-adek-twenty-headlines-cut-in-one-edition`
and they are now PAID.** The page cost of this row, when it arrives, will be **+2** on the same arithmetic
that gives every Edition 10 row +2: `country: United Arab Emirates` and `region: MENA` are long past their
bars and neither theme is near one — **and that is now true of the REPAIRED themes, which was not a safe
thing to assume before item 1.**
