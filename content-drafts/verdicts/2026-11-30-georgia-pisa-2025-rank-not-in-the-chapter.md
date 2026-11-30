# Editor's five-test verdict — `2026-11-30-georgia-pisa-2025-rank-not-in-the-chapter` · cell 3 · 2026-11-30

**PASS, with three repairs applied in-run.** Edition 06's ninth piece, drafted and judged on the day it was
commissioned. Cell 6 may not be taken by this run or by the drafter (2026-09-06; drafter is not verifier);
cell 3 is the Editor's own and is taken here.

## The three repairs, and the first one would have RED THE BUILD

| # | Found | Repair |
|---|---|---|
| 1 | **`dek` was 212 characters against a schema maximum of 200.** `content.config.ts` line 7 declares `dek: z.string().max(200)`, so this draft could not have entered the collection at cell 4 | recut to **197**, by replacing *"What it prints is a table of changes ranked by science, and Georgia is its top row at 38"* with *"It prints a table of changes ranked by science, and Georgia tops it at 38"* |
| 2 | **The opening movement read as a takedown for 240 words** before conceding that the first place is real. A reader who stopped at the third paragraph would leave believing a minister had invented a rank | one sentence added at the close of the opening movement, before the first heading: ***"None of which makes the minister wrong."*** The concession now arrives inside the opening rather than after it |
| 3 | *"stood up in Bratislava and announced"* — a flourish, and this house has no flourishes | *"told an audience in Bratislava that his country had come first"* |

**Repair 1 is the one worth recording.** The dek is the only frontmatter field in this schema with a length
ceiling, and a 212-character dek is invisible until an Astro build tries to parse the collection — which
would have happened at **cell 4**, two cells from here, in a run that had no reason to suspect the draft.
*A ceiling declared in a schema is a gate; a ceiling remembered by a drafter is a habit.* Measured rather
than eyeballed: `title` **50**/100, `dek` **197**/200.

## Test 1 — Is it true?

**Pass, and the sourcing is unusually tight for a piece written on its commission day.**

Four registers, every one read **direct from this runner today**, each hashed in `sources[]`:

- the OECD Chapter 2 capture `20261104162528`, **re-fetched independently in this run and reproduced at
  2,426,000 bytes and sha256 `e5a429b0…8a71` exactly** — so its tables are quoted rather than described;
- `mesy.gov.ge/ka/siakhleebi/8087`, **200, 200,122 bytes**, sha256 `d94a2ce3…54c9`;
- `naec.ge/post/getById/3087`, **200, application/json, 126,339 bytes**, sha256 `2ace4e74…2a49`;
- `naec.ge/post/list` in five queries, each hashed, totalling **over 47 MB** of served JSON parsed in full.

**Every figure in the body is either in a table this desk parsed or in a register post this desk fetched.**
Georgia's chapter rows were re-derived here and not carried from the recon: I.2.6 **38 / 10 / 26** as the
table's **first data row**, I.2.1 **422**, I.2.3 **422** against an OECD average row of **482**, I.2.4
**413**, I.2.8 **−19.6 / +0.6**, I.2.9 **10 / −17 / 8**, I.2.10 **55 / 29 / −27**, I.2.12 **38 / 38 / 0**.
**Ten of fourteen tables carry a Georgian row**, counted.

**The two negatives are the part a verdict has to be hardest on, and both are measured with a control that
bites.** *The chapter prints no ranking and no total*: the string `91` occurs **exactly once in the whole
document, as a bibliography page range**, and Table I.2.1 is built to name statistical ties rather than
positions. *The centre has published nothing on this cycle*: `PISA 2025` → **0**, control `PISA 2022` →
**6**, `2025` alone → **20 pages**, and all three pages of `PISA` parsed to **24 posts whose newest is
2023-12-05**. **A null result from an untested probe is a statement about the probe**, and this one was
tested in both directions before it was printed.

**One narrowing the Editor requires and the draft already honours:** the body says the ministry's *sixteen
most recent* archive pages carry one PISA item, and names the window — **13 May to 18 November 2026** — rather
than saying the ministry has never mentioned PISA. Pages beyond 16 were not swept. *The draft says "not
swept" by saying what was swept, which is the honest form of the same sentence.*

## Test 2 — Is it specific?

**Pass.** A named minister with his post and the register's own date. A quoted Georgian sentence, carried in
Georgian with a translation outside the quotation marks. A table named, its sort order named, Georgia's
position in it named, and the five rows below it listed with all fifteen of their figures. A 24-post corpus
with its newest date. Two registers measured separately and reported separately.

## Test 3 — Does it matter to an educator, a parent or a regulator?

**Pass, and the reason is sharper than the brief anticipated.** A regulator reading *first place among 91
countries* and a regulator reading Table I.2.6 are holding two different claims, and only one of them is in
the report. But the draft found the more useful thing: **the minister's own two clauses are on the chapter's
two different clocks, and each is right on its own.** *"In every main area"* is true of I.2.6 over three
years and false of I.2.9 over ten, where reading is **−17** — and his other clause says *best result of the
last decade in **mathematics and science***, exactly the two subjects I.2.9 has positive. **He distinguished
the clocks. Most readers of his statement will not.**

That is `2026-11-27-saudi-pisa-2025-two-clocks-disagree`'s property found in a minister's grammar rather than
in a table, and it is the piece's real service: it hands a reader the two clocks and shows that the careful
reading of the statement is the generous one.

## Test 4 — Is the voice right?

**Pass after repairs 2 and 3.** Plain, declarative, unhurried. No exclamation, no marketing register, no
posture. The hedge in the citation appears in the sentence that uses it: the minister's *however our
country's results still fall below the international average* is quoted in the body, not relegated to the
annotation, and the chapter is then shown to agree with it — **422 against 482**.

**The forbidden things are absent, checked one by one against the brief's §4:** no reason is offered for
either silence and the draft says so in terms (*"Nothing read for this piece says why, and nothing here
supplies a reason"*); this publication prints no rank of its own and describes I.2.6 as *a table ranked by
the change in science* rather than awarding a position; the 91 figure is attributed to the minister and
un-adjudicated; no Georgian span is transliterated inside quotation marks; and the ministry's behaviour on
earlier cycles is not implied.

**One sentence the Editor weighed and kept:** *"Table I.2.1, the closest thing to a league table in the
report."* It is a characterisation rather than a quotation. Kept because the sentence immediately explains
the characterisation by describing how the table is actually built, so the reader is handed the evidence in
the same breath, not asked to take it.

## Test 5 — Is it ours?

**Pass, and this is the strongest of the five.** The piece exists only because this desk reopened two doors
it had itself written off four days earlier — `mes.gov.ge` recorded as *"302 with no body"* when it was a
change of address, and `naec.ge` recorded as a **wall** on a reading of its HTML when the register serves its
whole corpus as JSON to its own front end. **Ruling #163 and standing-queue item 171, applied rather than
cited.**

The closing section says so in five short paragraphs, under its own heading, **in the first person plural and
without self-congratulation** — *"One thing is worth saying plainly, because this publication got it wrong
first."* The Editor requires that it stay exactly that length. *An operation that publishes its own reversals
earns the negatives it prints elsewhere; one that publishes them at length is writing about itself.*

## What cell 4 inherits, and one thing it must NOT do

**The Arabic composition must be composed, not translated** — unchanged. Two things specific to this piece:

1. **Georgian is quoted in Georgian in the Arabic edition too**, with the Arabic rendering outside the
   quotation marks. `qa_arabic_shaping` and `qa_arabic_joining` have never seen Georgian script in an Arabic
   body; expect to read their output rather than assume it.
2. **This register supplies NO gendering token for any of the three people named.** Georgian marks no
   grammatical gender on `მინისტრი`, `დირექტორი` or `მოადგილე`. Uruguay's `Coordinadora` licensed a feminine
   form; **nothing here licenses anything**, and the Arabic composer may not read a gender off a name
   (#86, #134). Either avoid the gendered role noun or carry the limit in the annotation. **This is the one
   way cell 4 can fail this piece.**

**And the scope call is the Editor's, is arguable, and is recorded rather than assumed:** Georgia is filed
`region: Asia` on the UN M49 geoscheme, with the reasoning in the brief's addendum, **flagged for the
2026-12-06 weekly review, which may reclassify it and hold the piece.** `docs/10_geo_scope.md` does not
resolve a transcontinental country, and the 11-28 door test declined Montenegro on the same rule — Montenegro
is not transcontinental and Georgia is. *This run wanted a particular answer and says so; the reasoning has
to stand without that.*

**Owed at cell 7: Georgia is not in the Arabic display map** (`web/src/lib/i18n-geo.ts`), which
`qa_geo_fields` requires — the cell Brunei Darussalam needed on 2026-11-29.
