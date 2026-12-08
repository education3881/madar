# Editor's verdict — `2026-12-09-jamaica-three-names-three-clocks`

**Cell 3. Edition 08, row 2. 2026-12-09 (Asia/Dubai), morning content run.**
**RETURN WITH ITEMS → FOUR REPAIRS APPLIED IN-RUN → RE-VERIFIED PASS, all five tests.**

**THIS CELL IS THE THIRD ON THIS ROW BY ONE DESK AND THE VERDICT SAYS SO IN WRITING.** Cells 1, 2 and 3
are all the 2026-12-09 morning content run. **Cell 6 is the only independent reading this piece will get**
under the 2026-09-06 rule, and the draft's own hand-off asks cell 3 to confirm that cell 2 was right to
*contradict* the brief and the slate — a question a desk cannot answer about itself with full force. That
limit is recorded rather than glossed, and it is the argument for cell 6 arriving as evidence.

## Test 1 — Sourcing reality. **PASS, and run as an independent re-resolution rather than a re-reading.**

All five URLs were re-resolved over fresh connections with a **different client string**
(`Madar-editorial-check/1.0`) at this cell, plus the address the fifth is reached through:

| URL | status | bytes | redirects |
|---|---|---|---|
| `https://moey.gov.jm/` | **200** | 202,769 | 0 |
| `https://moey.gov.jm/about/` | **200** | 155,281 | 0 |
| `https://moey.gov.jm/external-exam-results/` | **200** | 110,128 | 0 |
| `https://moey.gov.jm/grade-4-achievement-test/` | **200** | 107,022 | 0 |
| `https://moey.gov.jm/minister-condemns-violence-against-children/` | **200** | 112,565 | 0 |
| `https://moey.gov.jm/minister/` (the address, not a citation) | **301** | 0 | — |

The 301's `Location` header reads `https://moey.gov.jm/minister-condemns-violence-against-children/`,
byte-for-byte the URL the annotation cites. **Every institution named is real and identified: the Ministry
of Education of Jamaica and its own register, with no third party cited anywhere.** No figure in the piece
comes from a source outside that register, and `cxc.org`'s 403 is reported as a refusal rather than used.

### The spine re-derived by a structurally different extractor, and the one disagreement traced

Cell 2 extracted text by stripping tags with regular expressions. **This cell re-extracted all five pages
with an event-driven parser that walks the element tree** and re-counted every name form and post title —
**25 cells of the name table plus 20 of the post-title table.**

**On identical bytes the two extractors agree on every single cell.** That is the control this operation
asks for and it came back clean.

**One apparent disagreement appeared and it is the most useful thing in this cell.** Against cell 3's fresh
fetch, the event parser found `Ministry of Education and Youth` **once** on the `/minister/` page where
cell 2 had found it **zero** times. Run both parsers over all four byte streams on disk:

| reading | bytes | regex | event |
|---|---|---|---|
| cell 2, reading 1 | 112,655 | 0 | 0 |
| cell 2, reading 2 | 112,534 | 0 | 0 |
| cell 2, reading 3 | 112,539 | 0 | 0 |
| cell 3, fresh fetch | 112,565 | **1** | **1** |

**The parsers agree everywhere. The page moved.** The extra occurrence is inside the rotating
related-content block, in a paragraph about the Human Resource Management and Administration Division.

**SO THE ROTATING-FURNITURE FINDING IS NOT ONE PAGE'S QUIRK — IT IS SITE-WIDE, AND THIS CELL GENERALISED
IT RATHER THAN CONFIRMING IT.** Cell 2 found the block on the *External Exam Results* page. It is on the
`/minister/` page too, carrying the same name form, appearing in a different reading. **Any whole-page
count of that name form, on any page of this register, is irreproducible by construction**, and the body
is the only stable operand. **Repair 4 applied**: the body now states the mechanism over two pages instead
of one, and says the sentences the pages are *about* did not move in any reading.

## Test 2 — Specificity. **PASS.**

Jamaica by name; five specific pages; dates of 8 December 2026, 4 December 2026, June 2022, May 2022 and
January 2023; and **six named humans, none decorative**: Senator Dr. the Honourable Dana Morris Dixon,
Honourable Rhoda Moy Crawford MP, Senator the Honourable Marlon Morgan, Honourable Fayval Williams,
Honourable Marsha Smith, and Ruel Bancroft Reid in the historical passage. **The piece cannot be relocated
by find-and-replace**: its subject is three specific strings that differ by one word, which exist only on
this register.

## Test 3 — The why-now test. **RETURNED, AND REPAIRED.**

**As drafted the reader did not learn by paragraph two why this was in front of them now.** Paragraph one
established that the register is live and that it uses three names; paragraph two listed the five pages.
The contrast that makes the piece dated — *the register posted yesterday and its results page says it was
last changed in June 2022* — sat four sections down, and a reader could have taken the whole thing for a
standing fact about Jamaica.

**Repair 1 applied.** The two halves are now set against each other in the opening paragraph, with the
sentence that makes it a reading of a day rather than a permanent condition: *Both halves are only visible
on the same day.* The date-format detail moved down to where the five pages are listed, which also reads
better.

## Test 4 — The dignity check. **RETURNED ON THE PIECE'S OWN LAST SENTENCE, AND REPAIRED.**

**The closing sentence failed this test and breached the brief's ruling 3 at the same time.** It read:
*…the oldest of them is the one a reader looking for this year's examination results will find at the top
of the page that is supposed to hold them.*

Two defects in one clause. **"This year's examination results"** asserts that 2026 results exist and are
owed — which is exactly the absence claim brief ruling 3 forbids and which the body spends a paragraph
declining. **"The page that is supposed to hold them"** is the register's purpose stated as an accusation.
*A senior Jamaican educator reading that sentence would meet a verdict the piece had refused to earn four
paragraphs earlier, and would be right to stop trusting the paragraphs that were careful.*

**Repair 2 applied.** The closing now states the shape and then its own limit: *Nothing here says what the
ministry ought to have published, or when.* The register's own dates do the work.

**AND THE SAME SENTENCE CARRIED A COUNTING ERROR, IN A PIECE ABOUT COUNTING.** It called the masthead
name, the news name, the administrative name and *the name at the address marked minister* **four different
things**. The name at that address is `Ministry of Education and Youth` — **the administrative name, the
third, not a fourth.** There are three. **Repair 3 applied**, and the clause now says the address resolves
to *that same third name*. *The draft's own title says three and its last sentence said four; nothing in
the pipeline tests a closing paragraph against the title above it.*

## Test 5 — Fit with the long arc. **PASS, strongly.**

A public register's account of itself, read in served text, with every count carrying its population and
its boundary. That is this publication's own subject rather than a subject it could borrow. **And it is the
first Caribbean piece Madār has ever commissioned**, derived rather than remembered:
`grep -l '^region: LatAm-Caribbean'` returns four served pieces — Uruguay twice, Brazil, Chile — and all
four are South American.

## The prohibitions, checked one at a time against the text

| brief ruling | checked | state |
|---|---|---|
| 1 · no adjudication of the legal name | `correct`, `legal name`, `official` searched in the body | **held** — the body says this publication takes no view and names what it did not read |
| 2 · no cause asserted for the redirect | the redirect paragraph read in full | **held** — *this publication asserts no cause … not a content-system default, not an oversight, not a redirect left behind by a rebuild* |
| 3 · no claim that results are unpublished since 2021 | the whole body | **BREACHED IN THE CLOSING SENTENCE ONLY, repaired** — see Test 4. The dedicated paragraph was already correct, which is what made the closing easy to miss |
| 4 · no figure about Jamaican attainment | the 2021 PDF was never opened; no pass rate, subject or score appears | **held** |
| 5 · every count carries its population and boundary | both tables and every count sentence | **held** |
| 6 · the 404 body size is recon, not body | one clause in the body, beside the redirect finding where it earns its place | **held, with the licence the ruling itself grants** |
| 10 · Latin name forms carried verbatim | every occurrence | **held, and now load-bearing for cell 4** |

## What cell 4 inherits, and one instruction it must not improvise

**The three ministry names and the two post-title forms must appear in the Arabic body as Latin strings,
unrendered and untranslated.** The finding is that three strings differ by one word; an Arabic rendering
of a ministry's name destroys the subject in the edition where it cannot be checked by an English reader.
**The en dash in the three executive-list spans is the register's own punctuation** and must survive into
the Arabic too — cell 2 wrote it as an ASCII hyphen first and the hyphen form occurs zero times on the
register.

**Both tables are candidates for prose in Arabic.** If either will not render, **both editions carry both
as prose** (the Hong Kong precedent), which means the English would change too.

## Verdict

**PASS after four repairs, all applied in-run and all re-verified.** Three of the four were in the draft's
own prose rather than in its evidence — the why-now, the dignity breach and the miscount — and **the
fourth made a finding stronger rather than fixing an error.** The body stands at **1,398 words** by
whitespace split over the whole body including both tables, **98 over the brief's 1,000 to 1,300 ask**: the
repairs added 176 and this cell gave 78 back by compressing its own prose rather than cutting a register
reading. *An envelope protects the reader from padding; it does not outrank a register* — and at 98 words
this is under two-thirds of the Brunei overrun taken on the same principle.

**Row stands at 3 of 8.** Owed: Arabic composition, the Arabic Editor's gate, the Verifier, cell 7 and the
flag. **No piece of Edition 08 may ship before Monday 2026-12-14.**
