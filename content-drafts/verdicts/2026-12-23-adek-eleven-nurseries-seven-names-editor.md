# Editor's five-test verdict — `2026-12-20-adek-eleven-nurseries-seven-names`

**Edition 10, row 9. Cell 3 of 8.**

**VERDICT: PASS — FAIL WITH ITEMS, EIGHT ITEMS, ALL EIGHT APPLIED IN-RUN.**

Desk: the content run of 2026-12-23 (Asia/Dubai). **This desk wrote neither the brief nor the draft** —
cell 1 and cell 2 were both the 2026-12-22 second content run — and read both for the first time today.
The 2026-09-06 rule reserves cell 6 and does not reach this cell, but the independence is there anyway and
is stated because it is what makes the items below worth anything.

Draft: `content-drafts/drafts/2026-12-20-adek-eleven-nurseries-seven-names.md`.
Brief: `content-drafts/briefs/2026-12-20-adek-eleven-nurseries-seven-names-brief.md`, eleven binding rulings.

---

## Test 1 — Sourcing reality

**The registers resolve and are the documents the piece claims.** All three were re-fetched at this desk,
direct from the host, a client presenting as a browser, no archive and no third-party summary in the path,
**zero redirects on any**:

| register | this desk, 2026-12-23 | the drafting desk, 2026-12-22 |
|---|---|---|
| English page | 200, **129,911** bytes, sha256 `d2121e0ad211f5ba…` | 129,911, `d2121e0ad211f5ba…` — **identical** |
| Arabic page | 200, **134,210** bytes, sha256 `f9ae4223a3564a64…` | 134,210, `f9ae4223a3564a64…` — **identical** |
| `sitemap.xml` | 200, **193,378** bytes, **347** `<url>` blocks | 193,378, 347 — **identical** |

That is the **seventh consecutive day** the index has answered identically, and the first time this row's two
page readings have been reproduced by a desk that did not take them.

**Every figure the brief required re-derived at the cell that prints it (ruling 11) was re-derived here
independently, and all of them reproduce.** Counted at this desk with an instrument written here:

- `11` in each edition's served text: **three and three**, and all six are the three prose statements, read
  in context — the English *11 private nurseries have adopted the program so far*, *already launched in 11
  private nurseries across Abu Dhabi*, *The 11 private nurseries currently implementing…*; the Arabic
  «في 11 حضانة، مع خطة لتوسيع النطاق», «في 11 حضانة خاصة على مستوى إمارة أبوظبي», «في 11 حضانة خاصة هي:».
- Tag-stripped **without inserting a space**: three and three again.
- **Arabic-Indic digits anywhere in either document, in any element or attribute: ZERO.** The control is
  stronger than the claim, exactly as the draft says.
- Attribute values containing `11`: **forty** in the English and **forty-two** in the Arabic, and the
  attribute names are `d`, `transform`, `fill`, `stroke`, `src`, `id` and `data-variantitemid` — path data,
  colours, an address, an element id and a GUID. **Not one is a count.**
- Eleven entries, **seven distinct names**, Redwood ×3, Little Helpers ×2, Blossom ×2.
- **Eight** English entry names contain *Nursery*; **three** do not (Liwa International School, Blossom ×2).
- **Ten** English location fields end *Abu Dhabi*, **one** ends *Al Ain*.
- «حضانة» in **none** of the eleven Arabic entries; «مدرسة» in exactly **one**.
- «إمارة أبوظبي» **twice** in the Arabic served text.
- `21%` **once** in each edition.
- The index declares **four** Al Saff addresses with `<lastmod>` **2025-12-17, 2025-12-17, 2025-12-04,
  2025-11-04** — all four as stated.

### The two findings the hand-off asked this cell to test hardest are CONFIRMED, and by a better route

Cell 2 named its own risk: the Arabic entry with no city and the Arabic first statement without «خاصة» were
both found by splitting each edition's entries on that edition's own separator, and *an en dash inside a
name rather than between a name and a location would split an entry in the wrong place and produce exactly
this result.* The hand-off asked the Editor to read the eleven Arabic lines by eye against the English's
eleven. **Done, and both findings hold — and the risk is not merely absent, it is impossible here:**

- **every one of the eleven Arabic entries contains exactly ONE en dash**, counted; there is no name with an
  en dash in it for the splitter to trip on;
- and the city-absence shows itself by a **second, separator-independent route**: ten of the eleven Arabic
  entries contain exactly one Arabic comma (U+060C) and **«كيدز فانتسي – الخالدية» contains ZERO**, which is
  the same finding read off a character the splitter never touches.

*A hand-off that names its weak point and hands the Editor the test to run is the cheapest independence this
pipeline has, and the second route was four lines of code.*

### Twenty-seven quoted spans, re-checked

Every bold-quoted span in the body was byte-compared at this desk against the saved served text of **its own
edition**, with tags removed and **closed up** rather than space-joined — the stricter method, and the one
that catches a quotation written across an element boundary. **At cell 2: twenty of twenty-two literal
closed-up.** After this cell's repairs and its five new spans: **twenty-seven of twenty-seven.**

### The eight items

**ITEM 1 — `level: pre-primary` IS NOT A VALUE THIS REPOSITORY ACCEPTS, AND IT WOULD HAVE STOPPED CELL 7
DEAD.** `web/src/content.config.ts:30` declares `level: z.enum(['ECE', 'K-12', 'Both'])`. The corpus uses
K-12 77 times, Both 17 and ECE 4, and `pre-primary` **zero** times. The Astro content schema **refuses the
sync**, before any of the forty gates runs. Repaired to **`ECE`**, which is what a classroom for children
aged two to four is in this publication's own vocabulary. *The hand-off certifies that `country`, `region`,
`level` and `themes` were "checked against the values in use in the corpus"; three of the four were, and the
one that was not is the one with an enum behind it.* **No cell before cell 7 builds, so a frontmatter value
the schema refuses is invisible to cells 1 through 6 by construction** — which is the same sentence Edition
10 row 8's cell 7 wrote four days ago about a one-element `countries:` list, now earned a second time in the
same edition and caught one cell earlier.

**ITEM 2 — THE PIECE'S ONLY DECLARED TRANSCRIPTION FOLD UNDERCOUNTS ITSELF AND ASSERTS A UNIQUENESS THE
BYTES REFUSE.** Annotation 1 declared *the tenth list entry carries a non-breaking space (U+00A0) before its
separator … and it is the only non-breaking space inside either list.* There are **two**: entry 10 carries
one before its separator and **entry 11 carries one at its very end**, after *Abu Dhabi*. Both are written
in the markup as the entity `&nbsp;` and are U+00A0 only after entity decoding — **not U+00A0 in the bytes**,
which matters in a piece whose own standard is that a quotation is a claim about bytes. The Arabic list
carries none. Repaired: two folds declared, both located, the entity form named, and the note that the
trailing one falls outside the name this piece quotes. *The substance never moved; the certificate was
wrong, and a certificate that says "the only" is making a stronger claim than the fold it declares.*

**ITEM 3 — BOTH DATELINES WERE QUOTED ACROSS AN ELEMENT BOUNDARY.** The body carried the English
**"22 Oct 2025, 12:00 PM Abu Dhabi"** and the Arabic **«22/10/2025 12:00:00 م أبوظبي»**. The register writes
the instant and the place of issue in **two elements**, so with tags closed up the served text reads
`22 Oct 2025, 12:00 PMAbu Dhabi` and `22/10/2025 12:00:00 مأبوظبي`. **These were the only two of the
draft's twenty-two bold-quoted spans that were literal under space-joining and not under closing-up**, and
the annotation certified all of them *after tag closure*. Repaired in the body as the two spans the register
writes, in both editions, with the reason stated — *the space a reader sees between them is the browser's
and is in no byte this host served* — and declared in both annotations. **This is Edition 10 row 8's
concatenation lesson, one day old and recurring: a quotation mark around a concatenation is a quotation
mark around text nobody wrote, and the separator is the part nobody checks.**

**ITEM 4 — AN ABSENCE CLAIM THAT NAMES NO CHANNEL, IN THE PIECE WHOSE SUBJECT IS CHANNELS.** The body read
*The word "emirate" occurs zero times in the English page, in any case.* Zero in the served text; the
document holds the string **once**, in an image address in the footer, `the-emirates-logo.svg`. That is not
a word on the page and the piece's point survives whole — **but this piece scans attribute values separately
from words for `11` and says in its own body that it does, and then made an absence claim about the English
page without saying which channel it measured.** Repaired to name the served text, to print the one markup
occurrence and what it is, and to say why the channel is named. *#163 read at the one place it costs the
most: the instrument that produced the zero is the instrument the piece is about.*

**ITEM 5 — THE DEK APPLIED A QUALIFIER TO BOTH EDITIONS THAT THE BODY SPENDS A SECTION SPLITTING.** It read
*says three times that eleven private nurseries run its Emirati classroom*, unscoped, where the body's own
section **The word *private*, in three statements and in two** reports that the English says *private* three
times and the Arabic says «خاصة» twice. Repaired to *says three times in English*, **199 of 200 code points**
re-counted after the repair. *Test 1's scope axis (#22) on the one sentence most likely to be quoted away
from its body — and the defect is not that the dek was wrong about the English, it is that nothing in it
said English.*

**ITEM 6 — A SECTION'S ARGUMENT RESTED ON BACKGROUND KNOWLEDGE NO REGISTER READ FOR THIS PIECE STATES.** The
body read *Al Ain is in the emirate of Abu Dhabi and is not in the city of it.* Nothing read here says that.
Repaired to rest on the register's own structure instead — **the location field treats Al Ain as a peer of
Abu Dhabi and not as a place inside it** — with the administrative relation expressly not stated. *The GCC
piece's ninth parking condition, 2026-12-02: no load-bearing claim may rest on a set's membership unless a
register read that day states it. Here it is not a count but a containment, and it was carrying the whole
emirate/city reading.*

**ITEM 7 — THE LEDGER'S OWN CELL-2 RECORD DISAGREES WITH THE DRAFT'S HAND-OFF ABOUT TWO QUANTITIES.** The
standing ledger's cell-2 column says **EIGHT source annotations** and the frontmatter holds **NINE**,
counted; and it says **1,909** body words where the hand-off says **2,053**. Measured here two ways, the
body ran **2,090** words counting the table's cells and **1,896** without them — so each artefact's figure
is near one of those and they are near *different* ones, and **neither names its ruler**. Repaired in the
ledger: nine, and the word count restated with the ruler named and re-measured after this cell's repairs.
*Two artefacts of one row, one quantity, two numbers — #135's shape with no gate in it, and nothing in this
pipeline counts a draft's words.*

**ITEM 8 — BRIEF RULING 4 WAS SET ASIDE AT CELL 2, AND IT IS BINDING.** See Test 2.

---

## Test 2 — Specificity

**FAILED, AND REPAIRED IN FULL.**

The place is named to the district on all eleven entries, the time is named twice over, and the piece could
not be relocated by find-and-replace. **It named no human at all** — and the register names one, with her
post, quoted, in both languages: *Mariam Al Hallami, Executive Director of the Early Education Sector at
ADEK* and «سعادة مريم الحلامي، المدير التنفيذي لقطاع التعليم المبكر في دائرة التعليم والمعرفة».

**Brief ruling 4 is not a licence, it is an instruction:** *THE QUOTATION IS QUOTED, NOT TRANSLATED, IN BOTH
EDITIONS … The body may state that the two published wordings differ and may NOT present either as the
other's rendering.* Cell 2 drafted her in and cut her, reasoning in the hand-off that *the quotation says
nothing about the list* and inviting this cell to restore it. **The reasoning is good and it does not reach
the ruling.**

Restored as a new section, **The one person the page names**, executing ruling 4 to the letter: the English
wording verbatim in the English edition, the Arabic wording verbatim, **no translation marker on either**,
and the difference between the two stated as the register's own — **the Arabic says «في إمارة أبوظبي» where
the English says *Abu Dhabi's youngest learners***, which is this piece's own finding arriving inside a
quotation attributed to one person. Her honorific and the department's full name in the Arabic against the
English's bare acronym are reported in the same breath, counted at this desk.

**It crosses no boundary.** Brief ruling 7 records that `Hallami` occurs **zero** times in Edition 10 row 4's
body, so the one person this register names is unclaimed by the sibling row that read the same two
documents.

*The section also pays for itself on Test 1: it is five new quoted spans and all five are literal
closed-up.* And it is why **she says nothing about the list** is written into the body — a named human
restored to satisfy a test must not be made to look load-bearing when nothing rests on her.

## Test 3 — The "why now"

**PASS.** The reader knows by the second paragraph: the department is **asking parents to go and ask**, the
list is the only published statement of where the classroom already is, and the piece is about that list.
The why-now is correctly the openness of the invitation and **not** recency — which the draft states and
which neither the dateline (22 Oct 2025) nor the index (`<lastmod>` 2025-12-17) would support.

## Test 4 — The dignity check

**PASS, and it is the draft's strongest property.** It declines, in writing, to say that seven names are
seven businesses, that eleven entries are eleven operators, that two entries sharing a name share an owner,
why three of eleven are not called nurseries, or what population the 21% is a share of. Neither edition's
wording for that population is called the correct one. A senior educator in Abu Dhabi would find the list
read accurately and nothing imputed to anybody. **The one thing a reader could have taken as a slight — that
three of the eleven are not nurseries — is immediately given three innocent explanations and no verdict.**

## Test 5 — Fit with the long arc

**PASS.** A register read in served text, a count the register states three times in prose and never in the
list it is counting, and two language editions of one page that do not say the same thing: this is Madār's
own method, and it is the fourth Edition 10 row to read ADEK's two faces against each other. **Its own
subject is an instrument's reach** — a count carried by an `<ol>` element is a count no word search can find
— which is the publication's standing lesson #163 arriving as a finding rather than as an erratum.

---

## What this cell did NOT do, written down so no later cell assumes it

- **The Arabic edition does not exist.** Cell 4 is open. Nothing here is a judgment of Arabic composition.
- **The flip bill is still unpriced**, and cannot be priced until cell 7 places the pair in
  `web/src/content/` — all three of its gates are scoped to the approved collection.
- **The still and the og card do not exist**, and `hero.alt` still reads `PLACEHOLDER — cell 7.`
- **The second `<ol>`.** Each document holds **two** `<ol>` elements: a breadcrumb of four `<li>` and the
  nursery list of eleven. The draft's count is of the right one, verified by reading both lists out in full,
  and this is recorded because an instrument that looks for *an `<ol>` with eleven `<li>`* would have found
  the right answer for a reason it could not state.
- **The body is long.** After this cell's repairs it runs **2,501 words counting the table's cells and 2,317
  without them**, against a house usual of 1,300 to 1,550 that the brief does not impose. It is not cut: the
  2026-11-29 Brunei precedent took a Verifier's overrun rather than trimming a correction to fit an
  envelope, and every word added here was added by a binding ruling or a repair. **Cell 6 may still cut it,
  and the number is stated so that nobody has to re-measure it to decide.**

---

**CELL 3 CLOSED. The row stands at 3 of 8 and cell 4, the Arabic composition, is next — at a desk that
composes about the ARABIC face, which this piece's own findings require, since three of its eight findings
exist only in that edition.**
