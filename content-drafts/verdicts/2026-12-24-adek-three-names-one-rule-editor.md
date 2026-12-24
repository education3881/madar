# Editor's verdict — `2026-12-24-adek-three-names-one-rule`

**Edition 10 · row 10 · cell 3 · judged 2026-12-24 by the SECOND CONTENT RUN of the Dubai day.**

**Verdict: PASS on Tests 1, 2, 4 and 5. FAIL WITH ITEMS on Test 3. SIX items, all six applied in-run.**

## The independence of this cell, stated plainly because it is this verdict's weakest property

**This desk wrote the brief and the draft, and it is judging them.** That is permitted — the 2026-09-06
rule binds the VERIFIER at cell 6 and not the Editor at cell 3 — and the Iraq row of 2026-12-01 ran the
same path. It is still the weakest cell 3 this edition has had: rows 1 and 9 were judged at desks that
wrote neither artefact. **So this cell spent its effort on the two things a same-desk reading can still do
honestly — re-deriving the piece's central counts with a DIFFERENT instrument, and enumerating the claim
that is easiest to be selective about — rather than on re-reading prose it had just written.**
*Cell 6 remains the independence this row is owed, and it is owed to a different RUN.*

## Test 1 — Sourcing reality. **PASS, and the reproduction is proved rather than asserted.**

**All five cited URLs were re-fetched at this desk about an hour after the draft's readings, and all five
answered http 200 with zero redirects and identical byte counts:** 128,900 · 132,594 · 134,315 · 140,217 ·
193,378. **The two pages the piece's counts rest on reproduce TO THE SHA256** —
`490beefb2f8d6e80…` and `ab4110742eda6482…`, byte-identical across two fetches. The index reproduces at
347 `<url>` blocks and 193,378 bytes.

**And the counts were re-derived by a second instrument that shares no code with the first.** The draft's
figures came from an `HTMLParser` subclass walking text nodes; the check used a regex tag-strip over the
raw markup with entity unescaping — a different method with different failure modes.

| | first instrument | second instrument |
|---|---|---|
| English, occurrences of the phrase | 11 | **11** |
| English, preceded by a form of *student* | 8 | **8** |
| English, not so preceded | 3 | **3** |
| Arabic, occurrences of «أصحاب الهمم» | 10 | **10** |
| Arabic, preceded by a form of «طلبة» | 8 | **8** |
| Arabic, not so preceded | 2 | **2** |

**Both instruments name the same three and the same two**, and the bare occurrences are the breadcrumb, the
card link and the footer self-link in English, and the card link and the footer self-link in Arabic.
*A count of occurrences is a fact about an instrument before it is a fact about a document, so it is worth
exactly as much as the second instrument that agrees with it.*

**THE CLAIM MOST EXPOSED TO SELECTION WAS CHECKED BY ENUMERATION AND IT HOLDS.** *Three distinct strings*
is the kind of claim a reader cannot audit and a writer can reach by stopping early. Every text node and
every `title`, `content`, `alt` and `aria-label` attribute of the English document was swept for any string
naming this page. **Exactly three are returned** — `Education of People of Determination`,
`Education for People of Determination` and `Inclusive Education for Every Child` — with the *for* form in
three attributes (`og:title`, `twitter:title`, the breadcrumb anchor's `title`) and the *of* form in two
text nodes (breadcrumb, footer) and one attribute, **which is the `og:url` the body already reports and
excludes.** No fourth string exists. *The enumeration is in the piece's own `sources[]` entry 4 so a reader
can repeat it.*

## Test 2 — Specificity. **PASS with one item.**

The piece names a department, a city, two languages, five documents, a federal law by number and year, two
`lastmod` dates and a count with its window and method. **Item 1 below is the one place a sentence is less
exact than the measurement behind it.**

## Test 3 — The "why now" test. **FAIL WITH ITEMS.**

**A reader does not know by paragraph two why this is in front of them, and the piece cannot borrow one: its
subject page carries a `lastmod` of 2025-12-04 and its control is dated 2022-07-18.** Neither is news. A
draft with no why-now reads as a permanent encyclopedia entry, which is the exact failure this test exists
to catch, and this one read like a clerical audit of a content-management system.

**And the repair is the same sentence the dignity check wants** — see item 2.

## Test 4 — The dignity check. **PASS after item 2, and it was the item worth finding.**

**The fences hold.** Neither term is preferred, glossed or corrected; the only standard applied to the page
is the one the page states for itself and sources to a federal law; nothing is claimed about provision,
about the children, or about anyone's intent. A senior educator in Abu Dhabi would find the facts here
exact and the posture neutral.

**What the first draft did not have is anyone in it.** A piece about what a register calls children with
disabilities, written with no sentence about the person who reaches that register, treats the naming of a
population as a clerical curiosity. **It is not one: a family looking for this page meets one name in the
footer, another in the breadcrumb and a third at the top of the page.** That sentence is both the why-now
and the dignity repair, which is why the two tests resolve together.

*The fences a brief writes protect a piece from saying something wrong. They do not make it say the thing
that matters, and a draft can clear every fence and still be about nothing.*

## Test 5 — Fit with the long arc. **PASS.**

A first-party register read in both its languages, measured against a rule the register states for itself,
with every count carrying its method and every byte figure taken from the bytes. **First piece this
publication has written on the term, derived at zero files across both editions.** It is the house subject
exactly: what a register says about itself, read in served text.

## The six items, all applied in this run

1. **The second paragraph overstated the finding.** It read *In the body of that page the rule is followed.
   In the channels that name the page itself it is not.* **Of the three names, one engages the rule not at
   all** — `Inclusive Education for Every Child` uses neither term — **and two use the other one.** So *is
   not* is false of a third of the subject. Repaired to say exactly which and how many. *A sentence that
   generalises over three things when the measurement distinguishes them is a figure composed from a
   pattern, which is the one thing this publication does not do.*
2. **No why-now and nobody in the piece** — Tests 3 and 4 above, repaired with one addition to the opening
   naming the reader who reaches the page and what that reader meets. **It states no figure and adds no
   claim**: everything in it is already counted in the body.
3. **`level: K-12` against a page that says *from early childhood through to adulthood*.** Changed to
   `Both`, which the controlled vocabulary holds and which the page's own sentence supports. *A frontmatter
   field is a claim too, and this one disagreed with a sentence the piece quotes.*
4. **The acronym in this desk's own prose.** The body opened with the department's full name and then wrote
   *the quotation of it is ADEK's, presented as ADEK's* — the bare acronym, never paired for the reader, in
   a sentence of ours rather than in a quotation. Replaced with *the department's*. **The acronym now
   appears in the body only inside strings the register itself published**, which is what #101 is for, and
   the hand-off line's `0` is now true of the body in substance and not only in form.
5. **`Eight and eight` was offered as significance with no reading attached.** The two bodies are one
   document in two languages, so parity in the body is expected rather than remarkable; **what the parity
   establishes is that the editions do not diverge in their prose at all, and that every divergence is in a
   channel that names the page.** The clause now says that.
6. **A hedge the draft had in its brief and not in its body.** The brief named the Arabic/English marking
   difference as *the single likeliest error in the piece*; the draft carried it, correctly, and the
   verdict records it as checked rather than assumed: **«أصحاب الهمم» stands in all ten Arabic occurrences
   and is never replaced**, counted, where the English head noun changes. No repair needed and the item is
   recorded so cell 6 does not have to rediscover that it was considered.

## What cell 6 should go after, named so it is not left to taste

- **The 8 / 8 parity.** Both numbers came from one window of thirty characters. **Try a different window.**
  A count whose value depends on an arbitrary parameter is a count with a free variable in it.
- **The word *breadcrumb*.** The piece calls a thing a breadcrumb because the register's own CSS class says
  `breadcrumb`. That is sound, and it is still a name this desk did not read in prose.
- **The claim that the footer link carries the same item identifier in each of four documents.** Verified
  here at one occurrence per document; **four documents is not a register**, and the body says four.
- **Federal Law No. 29 of 2006 is NOT read.** If cell 6 can open it in served text, say so; if it cannot,
  confirm that no sentence describes what the law says on this desk's authority.
