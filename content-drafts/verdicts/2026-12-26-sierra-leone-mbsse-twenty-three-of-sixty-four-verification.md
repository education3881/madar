# Verifier's verdict — `2026-12-25-sierra-leone-mbsse-twenty-three-of-sixty-four`

**Cell 6. Run 2026-12-26 (Asia/Dubai) by the DAILY run, on a day whose floor was already met at 03:5x +04
by the first content run. Commissioned as a single, no edition tag (S2).**

**PASS WITH REPAIRS — FOUR items, all four applied in this run, in both editions. Not one of them touches
the finding, and the finding re-derives exactly.**

## Independence, stated before anything else, because it is the only independence this row gets

Five of this row's cells were closed by the two content runs of 2026-12-25 and 2026-12-26 at one desk, and
**both of those verdicts said so in writing and left this cell unspent on purpose.** The Arabic gate's
closing paragraph named the job: *"this cell found all three of its own items by counting rather than by
reading … cell 6's cheapest route to a real finding is to re-derive one of them from the register rather
than from this piece."* That is what was done. **Every figure below was taken from the register at this
desk with an instrument written for this cell, a day after the draft's readings, and nothing below is a
re-reading of prose this desk wrote.** Where a number here and a number in the piece agree, they agree
because two instruments met on one register.

## 1 — The counts re-derived, and they reproduce

| claim in the piece | re-derived here, 2026-12-26 | verdict |
|---|---|---|
| `page-sitemap1.xml` http 200, 8,701 bytes, **64** `<loc>` | 200, **8,701**, **64** `<url>` elements each with one sitemap-namespace `<loc>`, 64 distinct | **EXACT** |
| all 64 fetched, **all 64** answer 200 | 64 fetched at this desk, status counter `{200: 64}` | **EXACT** |
| **23** replaced, **41** the ministry's | classified on the title marker: 41 titles name MBSSE, **23** do not | **EXACT** |
| `sitemap.xml` 200, 3,791 bytes, **24** `<loc>`, generator comment, dates `2026-12-14` | 200, **3,791**, **24**, `IncludeHelp` present, one distinct `<lastmod>` = `2026-12-14` | **EXACT** |
| set identity: in it and not replaced **1** (the front page); replaced and not in it **0**; intersection **23 of 23** | computed on de-duplicated sorted sets: `B minus A` empty, the intersection of A and B = 24, and the one member of B that is not among the 23 is `https://mbsse.gov.sl/` | **EXACT** |
| ranks 1–3 by served length **679,345 / 401,617 / 396,971**, rank 4 **301,461**, gap **95,510** | 679,345 (`/syllabus/`), 401,617 (`/policies/`), 396,971 (`/jobs/`), rank 4 301,461 (`/directorate-of-inspectorate/`) | **EXACT** |
| `geo.region` = `ID` on **20 of 23**, three exceptions | **20 of 23**; the three without it are exactly the three with explicit titles, i.e. ranks 1, 2 and 3 | **EXACT**, and the exception set is the superlative set |
| canonical names `mbsse.gov.sl` on **23 of 23** | **23 of 23** | **EXACT** |
| `/fqse/` **299,473** bytes, sha256 `b6e853f9…e9e92c6fa`, stable over three fetches, same on three routes | three fetches, **299,473** each, one sha256 **`b6e853f9121359dd24b011f1f762393978d124ecbd0120f5107be85d9e92c6fa`** — the annotation's digest character for character; slash, no-slash and plain `http` all 299,473 | **EXACT** |
| `/emis/` **299,626** bytes | **299,626** | **EXACT** |
| `/europe-union/` **404**, **156,549** bytes, title `404 - Page not found - MBSSE`, none of the markers | **404**, **156,549**, that title, `MJ89` count **0**, no `geo.region` | **EXACT** |
| `/npse-analysis/` 200, **170,210** bytes, the 2021 paragraph quoted verbatim | 200, **170,210**; the whole quoted span is present in the served text whitespace-normalised, `161,691` once, `4,296 primary schools` once, `comprised of` twice, both dates once each | **EXACT** |
| front page 200, **308,742** bytes; **20** of the 23 linked; **48** href occurrences; exactly **three** unlinked, named | 200, **308,742**; **20** of 23; **48** occurrences under the declared chain; the three unlinked are `/directorate-of-inspectorate/`, `/forms/`, `/policies/` | **EXACT** |
| archive: 25 May **104,553** `FQSE – MBSSE`, 11 July **184,480** `FQSE – MBSSE`, 11 Sep **742,553** not the ministry's; the 26 Sep snapshot carries the 11 Sep title character for character | all four `id_` fetches 200 at **104,553 / 184,480 / 742,553 / 742,553**, titles as stated, the 26 Sep title identical to the 11 Sep one | **EXACT** |
| `/policies/` snapshot of 21 May is `Policies – MBSSE` | 200, 117,898 bytes, that title | **EXACT** |
| our own registers: `citation-identity.json` holds the front page and six PDFs and **no row** for either replaced page; `claim-registers.json` holds `/fqse/` snapshot `2026-09-26` `"state": "archived"` and `/policies/` snapshot `2026-05-21` | read from the register files: **7** rows for this host, the front page `partial` and six PDFs `unreadable-format`, **zero** rows for `/fqse/` or `/policies/`; the two claim-register rows exactly as quoted | **EXACT** |
| brand strings: the archived title printed **once** per edition, **zero** in either body, no brand string in any body | `HOKI234` fm 1 / body 0 in both editions; `MJ89` **0** everywhere; `togel`, `slot`, `Slot88` zero in both bodies | **EXACT** |
| four prior Sierra Leone pieces, this the fifth | `grep -l '^country: Sierra Leone'` over the EN tree returns five files including this one | **EXACT** |

**Nothing in the finding moved. The register serves today exactly what the piece says it served yesterday,
measured by a different instrument.** That is the strongest control this row could have been given, and it
is why the four items below are all paperwork rather than findings.

## 2 — ITEM ONE. The sitemap index carries THREE dates and the piece named the wrong one. Both bodies and one annotation.

**The defect.** Both bodies read *"the ministry's WordPress sitemap index, at `/sitemap_index.xml`, is dated
26 January 2024"*, and the second source entry read *"the WordPress sitemap index at `/sitemap_index.xml`
carries `<lastmod>2024-01-26T10:18:46+00:00`"*.

**What the index actually is**, parsed row by row at this desk on 2026-12-26, http 200, 609 bytes:

| sub-sitemap | its own `<lastmod>` |
|---|---|
| `post-sitemap1.xml` | `2024-01-26T10:18:46+00:00` |
| **`page-sitemap1.xml` — the file this whole piece counts** | **`2026-07-14T08:02:08+00:00`** |
| `category-sitemap1.xml` | `2026-12-26T11:05:36+00:00`, then `2026-12-26T11:05:58+00:00` on the next fetch — the moment of the request |

**So the annotation's sentence is true as a string and the bodies' sentence is false as a statement.** The
index is not dated; it dates three files, and the 2024 date belongs to the one sub-sitemap this piece never
reads. **The date that is comparable with the second sitemap's 14 December 2026 is 14 July 2026** — five
months earlier, where the body offered a gap of two years and eleven months.

**The class, named because this operation keeps meeting it.** A value was read off the FIRST element that
matched rather than off the element that belongs to the subject. The ledger's own Iraq entry calls this
`#163`'s family — *a row count that did not know what a row was* — and the Kuwait row's cell 3 this morning
calls it *an element count that did not know what a live element was*. **Here it is an element count that
did not know which element it was standing next to.** And it is `#135`'s shape beside it: one annotation
true and one body sentence false, each internally tidy, in one artefact.

**The repair, applied in both editions.** The bodies now name all three rows and the file each one
describes, and state which date is the comparable one. The annotation re-reads the index at this desk,
prints the three rows, says that the category row carries the request's own clock and advanced between two
fetches, and records that cell 6 found the entry and both bodies naming the first of the three. **The
finding does not move**, because the finding is a set identity and no date is an operand in it.

## 3 — ITEM TWO. A quoted span that is not the register's bytes, in both annotations, and the bodies had it right.

**The defect.** The front-page entry claims the minister's sentence as *"a literal substring of its served
text"* and then prints it with the HTML entity for the right single quotation mark, closing with *"WITH THE
REGISTER'S OWN RIGHT SINGLE QUOTATION MARK, U+2019"*. **The entity is not in the served text.** Re-read at
this desk: that six-character string occurs **ZERO** times in the page's 308,742 bytes and **U+2019** occurs
**four**. The sentence names the codepoint correctly and then prints something else, inside one clause.

**Both BODIES carried the character correctly all along**, checked by counting: one occurrence of the
entity in each FILE, and it is in the annotation. *So this is a defect of the annotation alone, in both
editions — which is the half of a pair no editorial cell is pointed at, and the second time in three days
that the quoted-span class has been found there.* The Kuwait row met it on 2026-12-26 on whitespace, twice;
this row meets it on an entity. **The class is three days old in this operation's record and has now
recurred in three consecutive rows.**

**The repair, applied in both editions.** The span now prints the character the register serves. The entity
is **not** reprinted anywhere, and the entry says why: an annotation is served through the same renderer as
a body, so printing the entity would show the mark and not the entity — *the one thing a sentence about the
difference between them cannot afford.* The counts are stated as counts.

## 4 — ITEM THREE. The piece declares a chain for a character count and not for a URL count, and its own 404 entry says why that is wrong.

**The defect.** The `/europe-union/` entry states, in capitals, *"THE CHAIN IS DECLARED BECAUSE THE COUNT IS
THE CLAIM AND BECAUSE A DIFFERENT CHAIN GIVES A DIFFERENT NUMBER"*, and then declares its text-extraction
chain in six clauses. **Four entries later the same list prints `57 DISTINCT internal page URLs after asset,
upload and API paths are excluded` and declares nothing else** — and a URL count has at least as many free
parameters as a character count.

**Measured, by running four chains over one document at this desk:**

| chain | distinct | occurrences at a replaced address |
|---|---|---|
| **declared**: every `href`; non-`mbsse.gov.sl` dropped; asset extensions, `.php`, `/wp-content/`, `/wp-json/`, `/wp-admin/`, `/wp-includes/`, `/feed` dropped; trailing slash NORMALISED; `/category/` dropped; the front page KEPT | **57** | **48** |
| the same without slash normalisation | 59 | 47 |
| the same keeping the one `/category/` archive | 58 | 48 |

**Both of the piece's numbers are right and neither was reachable from what the entry said.** The 59/47
reading exists because this page links both `/contact-us` and `/contact-us/`; the 58 exists because one
`/category/news-and-events/` archive is a page by one definition and not by another. *A count whose ruler is
not written down is a number a verifier cannot confirm — it can only produce a different one and have no way
to tell which of them the piece meant.* **This cell produced three before it produced the piece's.**

**What does NOT move under any of the four chains: the 20 linked, the 3 unlinked and their names.** That is
recorded, because it is the difference between a ruler question and a finding question.

**The repair, applied in both editions.** The entry declares the chain in the 404 entry's own manner, prints
all four readings, and says which operand each difference turns on.

## 5 — ITEM FOUR. `page-sitemap1.xml` is refused by a conforming XML parser, and "counted on the element" could not have been executed as written.

**The defect, and it is a method declaration rather than a number.** The first entry says the 64 was
*"counted on the element and not on a string."* This file **begins with two newline bytes before its `<?xml`
declaration**, so a conforming parser refuses the whole document — `XML or text declaration not at start of
entity` — which this cell discovered by having it happen. **Every element count of this file, including the
piece's and including this cell's, is taken after leading whitespace is stripped, and no artefact said so.**

**And the second half is this cell's own error, kept in the record because it is the more instructive one.**
The file declares the Google image namespace and carries **five** `<image:loc>` elements. A parse that
matches the local name `loc` without pinning the namespace returns **69**, and that is what this cell's first
reading returned — *a verifier's instrument, pointed at the number it was sent to check, disagreeing with the
piece because the instrument was wrong.* Pinned to `{sitemap}url` → `{sitemap}loc`, it returns 64. **The raw
string `<loc>` occurs 64 times, so on this file the string count and the element count happen to agree**,
which makes the entry's boast about method true in its conclusion and unearned in its reasoning.

**The repair, applied in both editions.** The entry now states the two-newline refusal, states that the count
is taken after a declared strip, names the five image elements and the 69 they produce, and says in its own
words that the agreement between the two counts here is a property of this markup and not a licence.

## 6 — What this cell looked for and did NOT find

- **No figure in either body is unsourced**, checked against the re-fetched registers one by one.
- **No superlative rests on a comparison of members**: the three heaviest were re-ranked over all 23.
- **No brand string reaches a body** in either edition, counted.
- **No claim is made about WHY or WHEN the pages were replaced.** The bracket stays a bracket; the strings
  *"at least 105 days"* and the two capture dates are the only temporal claims and all three hold.
- **No gendered form of any person** appears that this register does not print of him.
- **The register's own dead link** `/europe-union/` is linked from the ministry's front page and answers 404
  — found here, and **deliberately not added to either body**: the piece's subject is the twenty-three, and a
  fourth kind of broken address would dilute a set identity that has no exception in either direction. *A
  verifier's job is to test the claims the piece makes, and a new fact it turns up is a candidate and not a
  correction.*
- **One further adjacent fact declined for the same reason**: the sitemap index's category row carries the
  request's own clock, so that file reports itself modified at the instant anybody asks. It is in the
  annotation as a measurement and in no sentence of either body.

## 7 — Verdict

**PASS WITH REPAIRS. Four items, all applied, all in paperwork — two in annotations only, one in annotations
only, one in both bodies and an annotation. Zero items in the finding, which re-derived exactly on fifteen
separate claims measured by a second instrument a day later.**

The piece may proceed to cell 8 on the strength of its finding. **What it should not be credited with is a
method it did not declare**: three of the four items above are the same defect wearing three costumes — a
count or a quotation presented as if the instrument that produced it were obvious. *The register was read
honestly and the reading was described loosely, and on a piece whose entire subject is the difference
between what a register answers and what it serves, that is the gap worth closing before the flag moves.*

## STATE AFTER THIS CELL

**7 of 8. Owes cell 8 (the flag) and nothing else.**

**For cell 8, in writing:** the two bodies changed in this cell, so any sitemap or page-count prediction made
before today is stale by this commit's bytes and the flip's own bills must be re-measured on a flags-flipped
tree rather than carried. The row's `related:` names four slugs, every one of them approved and served, so
the reciprocal arithmetic is the only flip cost that cannot be pre-paid.
