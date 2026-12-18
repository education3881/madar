# Editor's five-test verdict — `2026-12-18-adek-twenty-headlines-cut-in-one-edition`

**Edition 10, row 7, cell 3. Taken 2026-12-19 by the first content run of the Dubai day.**

## The independence of this cell, stated before anything else

**THIS CELL IS THE DRAFTING DESK'S OWN, AND IT SAYS SO RATHER THAN LETTING A LATER CELL DISCOVER IT.** Cell 1
was the 2026-12-18 second content run; **cells 2, 4 and 7 are this run's, and so is this one.** The 2026-09-06
rule binds the VERIFIER to a different run and does not bind the Editor, and this operation has run the
pattern before — Iraq and Malaysia were each commissioned, drafted and judged inside one day. What that rule
does not do is make a self-review worth anything on its own.

**So this cell did not re-read its own arithmetic. It re-ran the piece's central claim through a DIFFERENT
KIND OF INSTRUMENT**, which is the one thing a same-desk cell can do that is worth the turns, and it is also
what the brief asked for in writing: *the sentence a reader will remember is the one about the quotation
mark, and everything else in the piece is a count over a declared population and is cheap to re-derive.*

**CELLS 5 AND 6 THEREFORE OWE OTHER RUNS, and cell 6 is the only structural independence this row will get.**

---

## Test 1 — Sourcing reality. **PASS, and the central claim is now proved by a conforming parser rather than asserted by a regular expression.**

All nine cited URLs resolve today to the documents the piece claims, http 200 on every one, fetched fresh at
this cell.

**THE PIECE'S LOAD-BEARING SENTENCE IS *any conforming parser must read the prefix*, AND THE INSTRUMENT THAT
PRODUCED THE FINDING CANNOT TEST IT.** A regular expression asserts the parse; it does not perform one. So
this cell read the same documents with Python's `html.parser` — an actual tokenising parser, written by
somebody else, with its own attribute handling — and compared character counts:

| address | parser: `title` | parser: `og:title` | verdict | regex figures |
|---|---|---|---|---|
| `/ar-AE/…Abu-Dhabi-Education-Landscape-Expands` | 91 | **0** | truncates | 91 / 0 |
| `/ar-AE/…Interactive-Experiences-at-the-Abu-Dhabi-International-Book-Fair` | 103 | **0** | truncates | 103 / 0 |
| `/ar-AE/…ADEK-and-PureHealth-Partner…` | 111 | 33 | truncates | 111 / 33 |
| `/en/…ADEK-and-PureHealth-Partner…` | 101 | 101 | **EQUAL** | equal |
| `/en/…Abu-Dhabi-Education-Landscape-Expands` | 82 | 82 | **EQUAL** | equal |
| `/en/…ADEK-Honors-Educators…` | 111 | 74 | truncates | 111 / 74 |
| `/ar-AE/About/Customer-Happiness-Charter` | 46 | 22 | truncates | 46 / 22 |
| `/ar-AE/…Education-Partnership-Schools-EPS-programme` | 84 | 68 | truncates | 84 / 68 |
| `/en/…Students-of-Determination-Explore-Career-Pathways` | 90 | 90 | **EQUAL** | equal |

**Every figure reproduces to the character, and `twitter:title` equals `og:title` on all nine.** The two
empty values are empty under a real parser too: the attribute closes at the second character and the parser
hands back the empty string.

**#163's control is satisfied in the only direction that matters here: the parser reads a WHOLE value
WHOLE on three of the nine.** An instrument that truncated everything would have produced the same
truncation column and would have been worthless; the three EQUAL rows are what make the other six evidence.
**And the third of those three is the apostrophe case the 12-18 recon retracted** —
`Students-of-Determination-Explore-Career-Pathways` reads 90 against 90 — so a conforming parser confirms
that retraction independently.

**ALSO AT THIS CELL: THIS PROBE HAD ITS OWN DEFECT AND IT WAS CAUGHT BY LOOKING AT THE NUMBER.** Its first
run reported `<title>` lengths of 751 to 816 characters on all nine documents. The cause is that these pages
carry inline SVG and **an `<svg>` element has a `<title>` of its own**, so a parser that collects every
`title` element concatenates the document's headline with every icon's label. Corrected to take the FIRST
`title` element only, after which the figures above fall out. *A cell written to test an instrument built
its own instrument, and the second one was wrong first. An 800-character headline should be read as an
alarm, which is the 12-18 recon's own lesson about a 1,124,599-character text extraction, met again one row
later at one more remove.*

**FOURTEEN QUOTED SPANS TESTED AS LITERAL SUBSTRINGS OF FRESH SERVED BYTES, 0 ABSENT** — including every
verbatim markup fragment in both bodies, the escaped `&quot;` forms and the bare-quote `content=""` forms.
Ruling 8 is satisfied: where an Arabic headline is quoted it is quoted, and no rendering into English stands
in for one.

## Test 2 — Specificity. **FAIL ON THE NAMED-HUMAN LIMB, ACCEPTED IN WRITING, AND THE REASON IS THE SUBJECT.**

Place, time and instrument are exact: Abu Dhabi, one named department, 343 addresses from that department's
own index, read on one named day from one runner, each document named by its own address. The piece cannot
be relocated by find-and-replace: every figure is a property of these bytes.

**It names no human, and no honest repair is available.** The department does name officials on its news
items — this edition's other rows quote them — but **not one of the twenty-one truncated headlines carries a
person's name**, and a person quoted elsewhere on a page whose *markup* is the subject would be decorative
in exactly the way Test 2 exists to refuse. **The limb is accepted as failed rather than satisfied by
decoration**, which is the precedent of `2026-12-11-dominican-republic-three-sittings-two-years-no-aplica`
eight days ago, and this is the second row to use it.

*The honest form of this acceptance is narrow: a piece about what a register does to its own text is a piece
with no people in it, and the right response is to say so, not to borrow one.*

## Test 3 — Why now. **PASS.**

The reader knows by the second sentence: the index declared these 343 addresses on 19 December 2026 and the
sweep was taken that day. The piece is a measurement of a register on a date, and it says so twice — once in
the opening and once in the closing section — and it states what a page the index does not declare is: out of
the measurement.

## Test 4 — Dignity. **PASS, with one sentence checked and left.**

A senior Abu Dhabi educator would find this accurate and would not find it sneering. The piece does not call
the department careless; it reports two channels of one document disagreeing and says in terms that it does
not know why, that the department publishes no account of how these pages are built, and that it was not
asked. Ruling 3 holds throughout: the words bug, system and policy appear nowhere as a cause.

**The sentence examined and kept** is *the page knows how to escape the character, does it in the channel a
browser puts in a tab, and does not do it in the channel a share card reads.* It reads as a judgment and it
is a description — both halves are in the bytes, and the escaping asymmetry is the finding rather than a
rebuke. **It is also true in both editions and in the same register**, which was checked.

## Test 5 — Long arc. **PASS.**

This is the sixth Edition 10 piece to read Abu Dhabi's own register in served text, and the third to find
that a document of that register disagrees with itself. It belongs to a line the publication has been
building for a month: a register's own published artefact failing the reader it was made for. **Its two rails
are the clearest statement of that line the board can currently make** — four calendar documents with no text
in them, and five published numbers a reader reads as zero.

---

## RULING 11, DECIDED AS THE BRIEF REQUIRES THIS CELL TO DECIDE IT: `og:url` IS AN EIGHTH ROW, NOT THIS ROW'S SECOND FINDING

The measurement is cell 2's and is register-wide: `og:url` is served on **312 of 343** and equals the address
it was fetched from on **ZERO** of the 312, all 312 dropping the language prefix and 300 carrying a space.

**It does not belong in this piece, and the reason is structural rather than a matter of length.** This
piece's spine is the twin comparison — *not one of the twenty-one has a twin that also truncates* — and
`og:url` is wrong on **both** editions of **every** page. **A finding that is identical in both editions
cannot sit inside a piece whose whole argument is that the two editions differ**; it would contradict the
organising sentence on the page that carries it.

**So it is commissioned separately, and the board wants it:** Edition 10 holds six unparked rows against a
seven-day window and one parked row with an Editor's return on file, so an eighth row is the spare this
edition has not had. **This cell does not commission it** — that is a brief's job and this run is not the
one to write it — **but it records the decision so the next run does not re-make it**, with the measurement
already on disk in `content-drafts/recon/2026-12-19-ed10-row7-343-raw-markup-pass.md` and the population
already derived.

*Ruling 10's spirit read in the direction that costs something: a finding large enough to need its own
structure is a new row, which is the 2026-12-01 rule this edition has now applied three times.*

---

## Verdict

**PASS, with Test 2's named-human limb accepted as failed and recorded.** No repair was applied to either
body at this cell: nothing in the draft was found false, nothing unsourced, and the one sentence that could
have read as a rebuke is a description of the bytes. **Ruling 11 is decided.** Cells 5 and 6 are owed to
other runs, and **cell 6 is this row's only structural independence** — it should re-take the 343-address
sweep from a fresh fetch with its own instrument, and it should be told that two instruments at this desk
have now been wrong about this register's headlines in two days, in opposite directions.
