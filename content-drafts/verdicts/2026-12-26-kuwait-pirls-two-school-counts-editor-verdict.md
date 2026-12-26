# Editor's verdict — `2026-12-26-kuwait-pirls-two-school-counts`

**Cell 3. Written 2026-12-26 (Asia/Dubai) by the first content run of the Dubai day, the same run that
wrote cells 1 and 2.** The 2026-09-06 rule permits it: that rule bounds **cell 6** against cells 2 and 3
and says nothing about cells 1 to 3 sharing a run. The independence this row will get is cell 6's, and
this verdict says so in writing so the run that arrives at cell 6 knows what it is carrying.

**VERDICT: APPROVE for production, with TWO defects found at this gate and REPAIRED IN-RUN before this
verdict was written.** Both were in the draft. Neither was in a register.

---

## Test 1 — Sourcing reality. **PASS, and it is the test that did the work.**

**Every one of the nine cited documents was RE-FETCHED at this gate, independently of the bytes cell 2
read**, and every claim in the draft was re-asserted against the new fetch rather than against the
hand-off. That is ruling #159 executed rather than quoted: a hand-off that reads *25 of 25* and an
independent re-run that reads *24 of 25* are the same artefact until somebody runs it.

The eight ministry documents, re-fetched 2026-12-26 with `Crawl-delay: 1` honoured and every request
issued singly:

| path | status | bytes | matches the entry |
|---|---|---|---|
| `/Pages/pirls` | 200 | 75,250 | yes |
| `/News/AllNews` | 200 | 1,190,787 | yes |
| `/sitemap.xml` | 200 | 6,650 | yes |
| `/robots.txt` | 200 | 536 | yes |
| `/Pages/SiteMap` | 200 | 77,066 | yes |
| apex `/` | 200 | 246,448 | yes |
| `/Pages/ThisPageDoesNotExistMadar` | **404** | 68,053 | yes — the control still separates |
| `/Pages/Statistics` | 200 | 111,803 | yes |

**74 assertions were run over those bytes and 74 pass.** They cover: every quoted Arabic span, found once
each; the named human and his post, at 11 and 13 occurrences; the arithmetic 108 + 24 + 24 + 17 = 173 and
178 − 173 = 5; every sitemap element count in both the raw and the comment-stripped reading; the four lines
of the sitemap's own header comment, verbatim; the `robots.txt` directive counts and the `Disallow: /api/`
line this desk obeyed; the nine `news-page` blocks with eight `hidden`; the fifty item ids `/news/1458` to
`/news/1507` with zero gaps; the entity trap in both directions; the statistics page's eight live-database
sources and its request-time stamps; and the whole index comparison in both the raw and the live reading.

### Defect 1 — **every sitemap figure in this draft was one too high, and the cause is the method the entry claimed to be using.**

The draft, the recon, the brief and the ledger row all said **43 `<url>` blocks**, with 43 `<loc>`, 43
`<changefreq>`, 43 `<priority>` and zero `<lastmod>`. With the comments stripped the file holds **42**.

A complete `<url>` element for `/Diagram/OrganizationalChartHerarchy` is **inside an HTML comment**, under
the ministry's own line `<!-- ============ Diagram (temporarily disabled) ============ -->`. The single
occurrence of `lastmod` in the bytes is the instruction to write one, in the header comment.

**The source entry said, in its own words, that the count had been taken on the elements and not on a
string search of the text *because the file's own comment would otherwise pollute the count*.** It was
taken over the raw bytes. **The instrument knew a comment can pollute a string count and never asked
whether a comment can hold an element.** It can.

*That is #163's family and the Iraq lesson at one more remove. The 87th-of-91 was a row count that did not
know what a row was; this was an element count that did not know what a live element was. Both were taken
by an instrument whose narrowness was stated in the sentence beside its own number.*

**And the re-count found a second thing nobody had asked for: the 42 live blocks declare only 41 DISTINCT
paths, because `/Pages/eLibrary` is declared twice, in two separate `<url>` blocks.** An index generated
from a route table can hold one route twice, and this one does. That is now in the body, because it belongs
to the same sentence as the missing `<lastmod>`: this file describes routes, not documents.

Repaired: the body now reads 42 live blocks, names the commented one and its ministry label, names the
duplicate, and the index comparison moved from **23 of 42** to **22 of 41**. The source entries carry the
raw and the live figures side by side with the correction stated in each. The recon's Finding 1 table and
Finding 5 table and the brief's own line were corrected in the same commit. **The finding does not move: it
is still zero one way and twenty-two the other, and `/Pages/pirls` is still among them.** *Which is why
this is filed as the correction of a number and not the reversal of a finding.*

### Defect 2 — **a quoted span was not the register's bytes.**

The entry for `/Pages/pirls` quoted the ministry's own Latin-script expansion of the acronym as
`PIRLS: (Progress in International Reading Literacy Study)`. **That string does not occur in the
document.** The register writes `PIRLS:   (Progress in International Reading Literacy Study)` — **three
spaces after the colon, two before the tag closes** — inside an element the ministry has spelt `<spna>`.

Repaired by **declaring the normalisation in the entry** rather than by dropping the quotation: the words
and their order are the register's, the single spaces are this desk's, and the entry now says so. The
hand-off's acronym line says it too, because #101 clause 1 rests on this span.

*This is the class this desk met one day earlier from the other side, on the Sierra Leone row's Arabic
gate — a quotation mark around text no register wrote — and it recurred inside twenty-four hours, in a
different edition, in a different script, on a whitespace run. A class named in writing is not a class
closed.*

**Neither defect is a stale or fabricated citation.** Every URL resolves today to the document the piece
claims. Test 1 passes.

## Test 2 — Specificity. **PASS.**

Country: Kuwait, by `^country:`. Institution: the Ministry of Education, named, with eight of its own
addresses. Named school: **مدرسة مشرف الابتدائية للبنات**, named because the ministry named it. Named
human: **المهندس حمد الحمد، الوكيل المساعد للشؤون التعليمية**, present at the testing he is reported at,
with the masculine forms the register prints of him — #86 clause 1 as amended by #134 satisfied off printed
morphemes.

> **AMENDED THE SAME DAY BY THE ARABIC EDITOR'S GATE, AND THE AMENDMENT IS THIS TEST'S OWN WORDING READ
> AGAINST ITS OWN EVIDENCE.** When this verdict was written **the named human appeared in NEITHER body**.
> He was in `sources[]`, in both hand-offs' `named humans: 1 of 1` line, and in the paragraph above — and
> in no sentence a reader reads. *Test 2 asks whether **the piece** names a human; this gate checked the
> annotation and wrote down the answer as though it had checked the piece, which is the same move as
> counting a sitemap element inside a comment, one test earlier in the same verdict.* **The repair is not
> that he was added to pass the test** — a human added to satisfy Test 2 is decorative by construction,
> which is the one thing Test 2 forbids. He is in both bodies now because the news item's own attribution
> structure is this piece's subject: the ministry says it sent him *to establish the extent of compliance
> with the approved controls and standards*, and then **attributes the 173 to itself in the next sentence**.
> Who a figure is and is not attributed to is what this piece is about. Both quoted spans were verified
> verbatim against the re-fetched listing before either body was changed. Dates: 23 November 2026, 3 December 2026, 2001, 1995, and this dateline. **This piece cannot be
relocated by find-and-replace**: its subject is two numbers published by one ministry on two of its own
pages.

## Test 3 — Why now. **PASS, and the why-now is a date arithmetic the reader can do.**

The ministry's own news channel says the administration window ran to **3 December**. The programme page is
in the future tense throughout, on the register's own `س` morpheme. **This dateline is 23 days after that
window closed**, and the piece says so in its second section. The reader knows by paragraph two.

## Test 4 — Dignity. **PASS.**

A senior Kuwaiti educator reading this would find a piece that: alleges no error; offers no theory about
why two numbers differ; states plainly that samples are drawn and redrawn and that none of that is written
on the register; refuses to read the grade difference as a contradiction, **because the ministry states its
own exception and the piece quotes it**; says nothing about whether anyone at the ministry has noticed; and
declines to fetch the one dataset that would settle the count, because the ministry's own `robots.txt`
forbids it. **The piece's sharpest sentence is about this publication's own instrument, not about the
ministry's** — the entity-encoding trap that would have reported the ministry silent about the study it is
running.

**One fence is checked explicitly at this gate**: the piece nowhere says either figure *is* the sample's
size, nowhere prefers one, and nowhere implies a preference by word order. Brief ruling 1 holds.

## Test 5 — Long arc. **PASS, as a curated note, which is what it is typed as.**

`type: curated`. It is the third register in a week to publish an index of itself that does not describe
itself, and the first on which this desk could prove the index was generated from a route table **because
the file says so in its own comment**. Kuwait is in the GCC priority cluster; this board's last fifteen
rows were Latin America, Sierra Leone and Abu Dhabi. **It is Kuwait's second piece by `^country:` and the
first anchored on this register.**

---

## Schema caps, checked at this desk per the 2026-08-05 note

- `dek`: **200 of 200** code points. At the cap exactly, measured, not estimated.
- `title`: **29 of 100** code points.
- Served-body length: **1,488 words** excluding the hand-off, against a December median of 1,705 over 43
  pieces.
- `sources[]`: **9 entries**, one per document read, each carrying status, byte length, served-character
  count, fetch date and — where a count is the claim — the counting method **before** the number.

## What cell 6 is handed, by name

1. **Re-derive the two school counts from the two pages**, not from this verdict. They are the spine.
2. **Re-count the sitemap's live elements with the comments stripped**, and check the `/Pages/eLibrary`
   duplicate. This gate found 42 and 41 where three artefacts said 43. **A third reading is cheap and this
   number has already been wrong once.**
3. **Re-run the index comparison at 22 of 41** and confirm `/Pages/pirls` is among them.
4. **Check that no sentence in either edition prefers a figure**, including by word order, and that the
   grade sentence is not written as a contradiction.
5. **The one thing this gate could not test:** whether anything beyond the fifty items the listing serves
   names a first phase. The bound is in the body as prose. It is not closable from this runner, and cell 6
   should not try to close it by widening the claim.

**Cell 4 next: the Arabic composition.** Nine source entries, every quoted span already Arabic, one named
human whose gender is read off printed morphemes, and one acronym whose expansion is the register's own
with its whitespace normalisation declared.
