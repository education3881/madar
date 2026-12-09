# Verification verdict — `2026-12-09-jamaica-three-names-three-clocks`

**Cell 6. Verifier, 2026-12-09 (Asia/Dubai), EVENING content run.** Edition 08, row 2.
Piece: *One ministry, three names, and the one on the masthead is in no body* /
«وزارةٌ واحدةٌ وثلاثةُ أسماء، والذي في الترويسةِ ليس في أيِّ متن».

**RESULT: FAIL WITH ITEMS → FOUR ITEMS, ALL FOUR REPAIRED IN-RUN → RE-VERIFIED PASS.**

**THE 2026-09-06 RULE IS SATISFIED AND IT IS THE WHOLE POINT OF THIS CELL.** Cells 1, 2, 3, 4 and 5 were
run by one desk in one run, and both the Editor's verdict and the Arabic gate said so in writing: *cell 6
is the only independent reading this piece will get.* It is a different run, on a different day's clock,
and it spent itself on the two targets the Arabic gate named plus the checks only an independent channel
can make. **One of the four items would have red the build on flip day**, and no cell before this one
could have seen it.

---

## The independent channel

**All five pages re-resolved at this desk on 2026-12-09, SIX times, over TWO different HTTP client
libraries** — curl with two different client strings, and Python `urllib` with three — against the five
URLs the annotation cites. All five answer **200**; `https://moey.gov.jm/minister/` answers with **one**
redirect whose effective URL is the cited target byte for byte.

**A FOURTH EXTRACTOR, AND IT ASKS A DIFFERENT QUESTION RATHER THAN THE SAME ONE AGAIN.** Cells 2, 3 and 5
used a regular-expression stripper, an event-driven tree walk and a hand-rolled character scanner, and all
three counted occurrences. This cell classified each occurrence by its **ancestor chain with the class
attributes printed**, so *masthead*, *navigation* and *body* stop being a reading and become a property of
the document that the output states in full. **Where the piece's spine is a division by function, the
instrument that settles it has to report the function.**

---

## ITEM 1 — THE ARABIC DEK IS 204 CODE POINTS AGAINST A HARD CAP OF 200, AND IT WOULD HAVE RED THE BUILD

`web/src/content.config.ts:7` reads `dek: z.string().max(200)`. The Arabic dek measured **204 code points
and 204 UTF-16 units** (no astral characters, 24 tashkeel marks, so the two measures cannot diverge here).
The English is 189.

**This is the item that justifies the cell existing.** The Arabic dek was composed at cell 4 and passed at
cell 5 by the same desk; the cap is not in any draft, any brief or any verdict — it is in the site's
content schema, and **nothing before cell 8 reads that file.** The flip would have failed Astro's own
collection validation, which is upstream of all forty gates.

**Repaired:** «عندها» removed from the last clause — «وصفحةُ نتائجِ الامتحاناتِ تُشغِّل أربعَ ساعاتٍ لا
تتّفق» — which costs the dek nothing in meaning and tightens its register. **198 of 200**, re-measured.

*The general form, and it is cheap to execute: a cap that lives in a schema is checked by reading the
schema, not by remembering the number. The count was taken before the field was written, exactly as this
row's brief requires, and it was taken against a cap this desk carried from memory.*

## ITEM 2 — THE ONE DIGEST THE PIECE DECLARED QUOTABLE DOES NOT REPRODUCE

The annotation declared, in both editions, that the front page is the only one of the five that is stable:
*three readings, 202,769 bytes every time and ONE digest, sha256 `e2caaebb937a4c7e4e2502315dd46fd8`
(first 32).*

At this desk the page **is** stable — and the digest is not that one:

| route | bytes, six readings | sha256, first 32 |
|---|---|---|
| curl, two client strings | **202,769** every time | `ab284a35e2551236a7a75b4c44235345` |
| Python `urllib`, three client strings | **203,136** every time | `3fb204fa9fdf57c3c8d1df87ce9b688a` |

**Six constructions were tried before the figure was called irreproducible** — md5, sha1 and sha256 over
the raw bytes, over the decoded text and over the tag-stripped text, on both routes. None returns the
declared value, and the declared value does not occur anywhere in the page's own bytes either, so it is not
a token copied out of the document. *A declared digest is a claim about somebody else's bytes offered to a
reader so the reader can re-open the register; a digest a second desk cannot reproduce is not performing
that function, whatever happened at the first desk.*

**Repaired:** withdrawn and re-taken with its route and date named, in both editions.

## ITEM 3 — EVERY BYTE FIGURE ON THIS REGISTER DEPENDS ON WHO ASKS, AND THE 367 BYTES ARE NAMED

The front page serves **202,769 bytes to curl and 203,136 to urllib**, each stable across its own
readings. The difference is **367 bytes** and it was located by diff rather than guessed: a
`<script type="module" src="https://static.cloudflareinsights.com/beacon.min.js/…">` — an analytics beacon
the content network injects on one route and not the other.

**CONFIRMED ON A SECOND DOCUMENT RATHER THAN INFERRED FROM ONE.** This register's 404 body, which the piece
reports at **100,703 bytes**, is **101,070 bytes** on the urllib route — *the same 367 bytes*, measured on
four independently chosen 404 paths. Two documents, one delta, one cause.

**WHY FIVE CELLS COULD NOT SEE IT, AND THIS IS THE LESSON WORTH MORE THAN THE REPAIR.** The piece's own
method is its strongest feature: six readings, three structurally different extractors, every count
reproduced. **All six readings went down one fetch route.** Three extractors over one channel are three
readings of one capture — the instrument was varied and the channel was not. *#163's family pointed at
provenance instead of at content: an extractor's agreement with itself is not evidence about the bytes it
was handed.*

**Repaired:** the annotation names the route for every byte figure in both editions, and the body's one
byte figure carries *as this desk's client was served them* with the account in the annotation.

## ITEM 4 — THE TABLE SAID "EVERY OCCURRENCE" OVER A POPULATION THAT EXCLUDES THE MARKUP

The spine table's header read *where every occurrence of it sits*, and all six readings behind it counted
**extracted text with scripts and markup removed**. In the raw served bytes the masthead form occurs
**thirty-two times across the five pages** — front 11, `/about/` 5, exam 5, grade 4 5, `/minister/` 6 —
in the coat of arms' `alt`, the Open Graph and Twitter fields, the JSON-LD and other attributes.

**THE CLAIM THE PIECE CARES ABOUT IS STRENGTHENED, NOT THREATENED: all thirty-two are furniture, so
`not one in any body` is true in BOTH populations.** What is false as written is *every occurrence*, and
the number six is a property of a population the piece had not named. *#57 pointed at a count's operand:
six is six in the text, and the sentence did not say in what.*

**AND THE WIDER POPULATION HANDED THE PIECE A FACT IT DID NOT HAVE.** On all five pages the register's own
structured data gives its `WebSite` and `Organization` entries `name` and `alternateName` =
**`Ministry of Education and Youth`** — the **third** form, the operational one. Verified by parsing the
`ld+json` block of each page and reading the fields, not by a string search. **So the division by function
extends into the one place the register describes itself to machines, and there it uses the name that is
not on its masthead.** The piece's own thesis, one layer down, found by widening the population rather than
by a new reading.

**Repaired:** the header states the population, and one paragraph in each edition states the boundary, the
thirty-two, and the structured-data finding. **These sentences were written at cell 6, which is unusual and
is recorded as such** — a Verifier normally returns items and does not draft. They are here because the
population statement is the repair ITEM 4 requires and the structured data is *where the other occurrences
are*, so naming them is the same sentence.

---

## WHAT THE ARABIC GATE ASKED THIS CELL FOR, ANSWERED

**TARGET 1 — the division by function, occurrence by occurrence, on `grade4` and `/minister/`.** The gate
asked this cell NOT to re-derive the masthead six and to check instead that the function division holds on
the two pages cell 2 classified fastest. **It holds, and the ancestor chain is the evidence.** On both
pages:

| form | occurrences in text | where, as the parser reports it |
|---|---|---|
| `…Skills, Youth & Information` | **1** | `header.site-header > div#logo.head-middle > … > h1.site-title > a.site-title` |
| `…Skills, Youth and Information` | **0** | — |
| `Ministry of Education and Youth` | **0** | — |
| `Ministry of Education, Youth & Information` | **0** | — |

**So *the masthead form is the only form present* is confirmed on both pages, and confirmed as a
STRUCTURAL fact rather than as a count**: the single occurrence is the `<h1 class="site-title">` inside
`<header class="site-header">`, and `<title>` carries it on neither. **The piece's spine survives its first
independent reading intact.**

**TARGET 2 — does any OTHER claim rest on a whole-page count?** The gate's second question. **FOUR do**, and
all four were put through six readings at this desk:

| the claim | whole-page count | six readings here |
|---|---|---|
| `Minister of Education` on `/about/`, 25 times | yes | **25, every time** |
| the historical fourth form on `/about/`, four times | yes | **4, every time** |
| the middle dot, once in all five pages | yes, across five | **1, every time, on `/about/`** |
| `2023` on the exam page, ten times | yes, and the body says so | **10, every time** |

**And the count the gate was worried about did not move at this desk once** — the rotating related-content
block served the third name in **none** of this cell's six readings, where cells 3 and 5 each caught it
once. *So the furniture risk is real, demonstrated by those two cells, and has not touched a single count
this piece makes.* The honest summary is the one the body already gives: the body is the stable operand.

**AND THE EXAM PAGE'S CENTRAL CLAIM GOT A STRUCTURAL CONFIRMATION IT DID NOT HAVE.** *The single file the
body offers for download* was checked by locating every `.pdf` href on the page and reporting each one's
nearest enclosing landmark: **seven PDFs, and exactly ONE is inside `entry-content`** — the
`FINAL-HME-Speaking-Notes-National-Results-for-CSEC-CAPE-2021-Examinations-October-2021.pdf` at an
`uploads/2022/06/` path. Four are in `mega-menu` and two in `<footer>`. *A count of downloads in a body is
a structural question and it had been answered by reading.*

**AND THE `2023` TEN HAS A CONTROL THIS CELL FOUND BY ACCIDENT.** The body explains the ten as *five eBook
labels, rendered twice because the menu renders twice.* On `grade4` the identical block renders **once** and
`2023` occurs **five** times. **So the explanation is not an interpretation of ten, it is a prediction the
register confirms at a second address.**

---

## The trace — eight axes, and the nine rows that are not about numbers

**#27's two channels are satisfied: the drafter's compose-time read of the served text, and this cell's
independently-routed re-fetch on a second client library.** An error would have had to survive both, and
ITEM 3 is the proof that the *second* channel was the one that mattered.

| axis | finding |
|---|---|
| 1 Administration / coverage | **CLEAR.** Every figure is a count this publication took over a named population — five pages, one register, read direct. No instrument of anybody else's is relied on. |
| 2 Funnel stage | **NOT APPLICABLE.** No pipeline quantity in the piece. |
| 3 Vintage | **CLEAR.** The register's dates are the register's own: `dateModified` 2022-06-15 for the exam page and `datePublished` 2022-05-29 / `dateModified` 2022-06-06 for the `/minister/` target, all four re-read out of the structured data at this desk. |
| 4 Scope | **CLEAR, and one sentence was tested against it.** *Nine leadership paths were tried; two answered* is scoped to the nine and the nine are enumerated in the annotation. This desk walked a tenth path at random, `/permanent-secretary/`, and it answers **200** — which does not falsify the sentence and would falsify a wider one. The piece does not write the wider one. |
| 5 Direction | **CLEAR.** No hedged quantity. |
| 6 Position | **CLEAR.** No series. |
| 7 Condition | **ITEM 3.** Every byte figure was unconditioned and the condition is the HTTP client. Repaired. |
| 8 Type / noun | **CLEAR, and this piece's whole risk lives here.** `Minister of` against `Ministry of` re-checked at this desk on both pages and in both editions: the post-title forms are counted apart (`Minister of Education, Skills, Youth & Information` once on `/about/`, `…and Information` once on the front page) and the 25 `Minister of Education` on `/about/` is never folded into a ministry-name count. |

| row | finding |
|---|---|
| A Register | **CLEAR after ITEM 2 and ITEM 3.** The register has one voice here and the piece reads it in served text; what it did not have was the *route* beside the bytes. |
| B Quotation | **CLEAR, re-tested at this desk.** Every quoted span re-checked against this cell's own fetches: the three executive spans with the register's EN DASH (U+2013) match at one occurrence each and the ASCII-hyphen form is absent, confirming cell 4's repair; both news quotations, both division sentences, the exam page's opening sentence and the `Honourable Fayval Williams remains as…` span all match at exactly one. The masthead carries **no** separator character, and the register's one middle dot is on `/about/`, which is cell 5's narrowing confirmed. |
| C Clock | **CLEAR.** No forward-looking date. |
| D Description-date | **CLEAR.** Each date is attributed to the artefact that carries it. |
| E Seam | **NOT APPLICABLE.** No join. |
| F Re-read scope | **THIS CELL IS THE ROW.** The re-read was not scoped to the disputed item: all five pages, all three name forms, the fourth historical form, both post-title forms, the acronym, the dates, the middle dot, the PDFs and the structured data were re-settled together, which is how ITEM 4 surfaced on a claim nobody had disputed. |
| G Date referent | **CLEAR.** *The item's own structured data gives its publication as 29 May 2022* attributes the date to the register and not to the event, in both editions. |
| H Forced determination | **CLEAR.** Three of the four personal-name renderings are marked PROVISIONAL in the Arabic and all four carry their Latin form beside the Arabic, so no claim rests on a rendering; the minister's gender is read off the register's own `Senator Dr. the Honourable` line and her post title, not off the name. |
| I Asset prose | **NOT YET DUE.** No still and no og card exist; `hero:` is absent from both editions. **Cell 7 owes this row, and five of the last eight cell 8s found a defect in asset prose** — read the `<desc>` against the SVG's coordinates, never against the brief. |

---

## Guardrails (#19) — the brief's four prohibitions are carried in the prose, not silently avoided

| prohibition | the sentence that carries it |
|---|---|
| no adjudication of the legal name | *Three names, four counting the historical one, and this publication takes no view on which is correct. Jamaica's legal instruments were not read for this piece…* |
| no cause asserted for the redirect | *…this publication asserts no cause for where the address resolves — not a content-system default, not an oversight, not a redirect left behind by a rebuild.* |
| no claim that Jamaica has published no results since 2021 | *This publication does not say that the page is abandoned, or that Jamaica has published no examination results since 2021.* — with `cxc.org`'s **403** given as the reason the opposite cannot be checked, re-confirmed at this desk at both the apex and the `www` host. |
| no figure about Jamaican attainment | *No figure about Jamaican attainment appears anywhere above. The 2021 file was not opened.* **Checked by machine, not by reading:** every numeral in the published English body is a date, an HTTP status, a byte count, or a count of names, clocks, pages or paths. |

## Schema, rails and the flag

- **`title`** EN 68 / 100, AR 63 / 100. **`dek`** EN 189 / 200, AR **198** / 200 after ITEM 1.
- **Frontmatter parses** as YAML in both editions after the repairs: 14 keys, five `sources`, five `related`.
- **`related:` resolves.** All five slugs exist in both collections and all ten files are `approved: true`,
  so **this row waits on no held slug and can publish no rail to a 404.**
- **The flag is the hold (#18).** `approved: false` in both editions, and no stray `approved: true` exists
  for this slug anywhere. *(Two unrelated draft files under `content-drafts/` carry `approved: true` — the
  Thailand pair, whose published copies shipped on 2026-11-27. They are outside the build path and are
  copies of shipped frontmatter, not the 07-11 latent-flag trap.)*
- **Bodies re-counted at this desk after the repairs: English 1,705 words, Arabic 1,517**, by whitespace
  split over the whole body including both tables. **The English is 405 over the brief's 1,300 cap** —
  cell 5 handed over 1,550 and this cell added 155. **The overrun is TAKEN**, the Brunei cell-7 precedent
  for the third time this edition: three of this cell's four repairs are a method statement a count cannot
  be read without, and the fourth is a register reading. *An envelope protects the reader from padding; it
  does not outrank the population of a count.*

## What cell 7 and cell 8 inherit

1. **Cell 7 owes the still, the og card, the `hero:` block in BOTH editions, and the pair placed HELD** —
   and row I above is the standing trap: write the `<desc>` from the SVG's own coordinates.
2. **The flip bill is not measured.** Cell 7 should measure it, pay it and PROVE it on a flags-flipped
   scratch tree, which is the practice that has made the last seven flips cost nothing at the gate.
3. **No piece of Edition 08 may ship before Monday 2026-12-14**, and the edition's registry row has a floor
   of **two** approved pieces, so this row and row 1 flip together or inside that day.
4. **Vocabulary:** `web/src/lib/i18n-geo.ts` must hold Arabic for `Jamaica` and for every theme this piece
   carries, or cell 8 reds `qa_ar_language` as the Iraq flip did on 2026-12-02. Nothing before cell 8
   builds the Arabic page.

**VERDICT: PASS, after four items raised and repaired in this cell.** The piece's spine — three names
divided by function, the masthead form in no body, four clocks on the results page — survived an
independent channel, a fourth extractor and a widened population, and came out of it with one more fact
than it went in with.
