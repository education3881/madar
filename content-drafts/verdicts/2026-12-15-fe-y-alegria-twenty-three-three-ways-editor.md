# Editor's five-test verdict — `2026-12-14-fe-y-alegria-twenty-three-three-ways`

**Edition 09, row 6. Cell 3. Judged 2026-12-15 (Asia/Dubai) by the CONTENT RUN — the THIRD desk on this
row.** Cell 1 was closed by the 12-14 afternoon content run, cell 2 by the 12-15 content run. So cell 6 is
owed to a run that is none of these three (2026-09-06).

> **CORRECTION APPENDED 2026-12-16 BY THE ARABIC EDITOR'S GATE (cell 5) — THIS VERDICT'S ITEM 1 IS
> OVERTURNED, AND IT IS CORRECT ONLY AS THE RECORD OF WHAT THIS DESK CONCLUDED ON 2026-12-15.** Item 1
> below finds the two panel-boundary offsets *stale by one reading*, at 37,773 and 65,273 against 37,840
> and 65,382, and attributes the +67 and +109 to the page's recorded 204-byte growth. **Neither the growth
> nor the drift happened.** Measured in one fetch at this desk on 2026-12-16: `/donde-estamos` is
> **273,535 bytes and 273,331 characters**, a difference of exactly **204**; `/cifras` is **101,215 and
> 100,901**, a difference of exactly **314**; and `PAÍSES FEDERADOS` begins at **character 37,773 and byte
> 37,840**, `PAÍSES EMERGENTES` at **character 65,273 and byte 65,382**. All four pairs are one unchanged
> document measured in two units, and the page returned 273,535 bytes on four consecutive fetches,
> compressed and uncompressed. **The repair this verdict ordered in four places wrote a figure that was
> not wrong into prose explaining a change that did not occur**; both bodies and six annotation entries
> are repaired in the 12-16 gate. Gate:
> `content-drafts/verdicts/ar/2026-12-16-fe-y-alegria-twenty-three-three-ways-arabic-gate.md`. *Item 1's
> own closing sentence — "the clause is true as written because an offset is not a count, which is exactly
> why it was unsafe" — was right about the danger and wrong about where it was: both operands were safe
> and the SUBTRACTION between them was not.*

## VERDICT: **PASS — RETURNED WITH NOTES, FOUR ITEMS, ALL REPAIRED IN-RUN**

Approval is clearance to enter verification and not clearance to ship. Cell 6 is owed, and the two
preconditions in the last section of this verdict are owed at cell 8.

---

## Test 1 — Sourcing reality

**PASS, on every one of the six registers, re-fetched at this desk and re-measured at this cell.** Not one
figure was read from the hand-off; the comparand list was read from row 1's own file and not from this
row's annotation copy of it.

| register | today | the draft | |
|---|---|---|---|
| `/donde-estamos` | 200, **273,535** bytes, 4,875 served chars | 273,535 | reproduced |
| `PAÍSES FEDERADOS` ×1, `PAÍSES EMERGENTES` ×1 | 1 and 1 | 1 and 1 | reproduced |
| `HOY ESTAMOS PRESENTES EN 23 PAÍSES` | ×1 | ×1 | reproduced |
| `Trabajamos en 23 países.` | ×1 | ×1 | reproduced |
| federated panel | **46 anchors, 23 distinct cards**, first `fe-y-alegria-internacional` | same | reproduced |
| emergent panel | **12 anchors, 6 cards**, including `burundi-y-ruanda` | same | reproduced |
| `Cuba` in served text of `/donde-estamos` | **0** | 0 | reproduced |
| `wp-sitemap.xml` | 200, 913 bytes, **8** member sitemaps, two country post types | same | reproduced |
| `pais_fya` | **30 URLs**, the only non-card exactly `cuba`, no card missing | same | reproduced |
| `pais_federado` | **2 URLs**, `argentina` and `bolivia` | same | reproduced |
| `/cifras` | 200, 101,215 bytes, 13,986 served chars, `23 pa` ×**2**, `Cuba` ×0 | same | reproduced |
| `/pais/cuba` | 200, **56,471** bytes, titled `Cuba \| Fe y Alegría Internacional` | 55,816 on 2026-12-14 | **item 4** |
| the two panel heading offsets | **37,840 and 65,382** | 37,773 and 65,273 | **item 1** |

**THE SET DIFFERENCE WAS RE-DERIVED AT THIS DESK FROM THE TWO LISTS RATHER THAN READ OFF THE TABLE**, which
is what the hand-off asked cell 3 to do first. The federated panel's 23 slugs were extracted between the two
heading offsets; `fe-y-alegria-internacional` was removed; row 1's 23-name list was read from
`web/src/content/articles/2026-12-12-fe-y-alegria-thirteen-years-ten-entries.md`, where it prints in full.
**The chart's twenty-three minus Cuba is the panel's twenty-two, name for name, with no exception in either
direction, and the panel's twenty-three minus the federation is the same twenty-two.** The table holds.

The hand-off's reason for asking — row 5's Arabic gate re-derived six published figures yesterday and all
six were wrong — is the right reason, and the derivation is cheap: two lists and a set operation.

---

## Test 2 — Specificity

**PASS with two items.** Every population in the piece is a count of a listing, each taken in the markup, and
the piece names which instrument produced each. Twenty-nine of the thirty sitemap URLs are the twenty-nine
cards, checked by set and not by subtraction.

**ITEM 1 — TWO BYTE OFFSETS STATED IN THE PRESENT TENSE, MEASURED ON A DOCUMENT THAT NO LONGER EXISTS, AND
STANDING BESIDE A SENTENCE ASSERTING REPRODUCTION.** The body said the panel headings *stand at byte offsets
37,773 and 65,273 of the served document*; on the 273,535-byte response this desk read today they stand at
**37,840 and 65,382**, +67 and +109. The two figures are cell-1 measurements on the 273,331-byte response.
Cell 2 re-read the page, recorded the new byte length in its own annotation, and carried the offsets
unchanged — into an entry whose own next clause says the page grew by 204 bytes and that *every count in
this entry reproduced exactly*.

*The clause is true as written, because an offset is not a count. That is exactly why it was unsafe: it
asserted stability in the one word that exempted the one class of figure the growth it had just recorded
necessarily moves.* The 204 bytes distribute as 67 before the first heading, 42 between the two and 95
after, which is internally consistent and is the whole mechanism.

**Repaired in four places** — the body's method section, the body's drift paragraph, and two clauses of the
`/donde-estamos` annotation entry — **and the repair makes the drift paragraph evidential instead of a
hand-wave.** The piece now prints both readings of both offsets and says why they differ from the counts:
*an offset is a property of one response; a count is a property of a listing.* This is ruling #167's class
read one layer down — that ruling withholds a DIGEST from a register whose measure moves between readings;
an offset into a growing document is the same instability with a smaller blast radius, and the right answer
is the same one: date it or do not print it.

**ITEM 2 — AN UNBOUNDED SUPERLATIVE WITH A 1,500-CHARACTER WINDOW BEHIND IT.** The body said *the only
number this page gives about itself is the twenty-three in its prose*, and the annotation showed its
working: *zero digits occur in the 1,500 characters of served text after the emergent heading, counted.*
The window is real and the generalisation is not: counted across the whole served text at this cell, the
page carries **eleven numeral runs**, of which two are the 23s and the other nine are its footer contact
block — `Calle 35 # 21-19`, `CP: 110311`, `Teléfono (+57) 601 771 2362` and a 2026 copyright year.

*A frequency claim needs its population separated from its furniture before it is a claim at all* — the GCC
row earned that sentence on 2026-12-02 against a register whose navigation carried the string on all 145 of
its pages, and this is the same shape with the furniture in the footer instead of the chrome. **Repaired by
measuring the page rather than by hedging the sentence**: the body now enumerates the other numerals and
says what the page actually does, which is give one figure for where it works and give it twice. The
annotation keeps the window measurement and adds the population one, with the cell-2 form named as the
error.

---

## Test 3 — Why now

**PASS, and the brief's declaration is accepted as written.** The brief says *the why-now is not a date and
the brief says so rather than reaching for one*; the why-now is that one register, read on one afternoon,
gives three populations behind one published figure, and the instrument that settles it is the one on that
host no reader consults.

**The body reaches for no urgency and this was counted rather than read for**: `this week`, `today`,
`yesterday`, `on Monday`, `recently`, `currently`, `announced` and `launch` occur **zero** times in it.
A piece whose subject is a standing listing has no event, and the honest form is to print none — which is
what the brief instructed and what the draft does.

---

## Test 4 — Dignity

**PASS, and the Cuba fence holds at the strongest available form.** `Cuba` occurs **seven** times in the
body, and every one of them is a slug, a URL, a listing member, a table row or an operand of the set
difference. **The piece carries one sentence refusing the inference in so many words** — *Nothing here says
what is on that page, nor whether the federation is present in Cuba, nor absent from it, nor why the page
is not linked* — followed by the distinction that licenses the refusal: *a page that exists and is not
linked is a fact about a listing. What an organisation does in a country is a different fact, and this desk
did not read it.*

That is rulings 1 and 2 of the brief met not by silence but by a stated boundary, which is better, because
silence reads as an absence of interest and a boundary reads as a decision.

**The federation itself is treated the same way.** Its own card sitting inside a panel headed *federated
countries* is reported as a listing's property and not as a claim about the organisation's honesty; the
piece names none of the three populations as the correct one and says so twice.

---

## Test 5 — Fit with the long arc

**PASS.** Edition 09 is the special and sponsored programmes window, and this row is the edition's second
piece on this federation. Row 1 counted what the register NAMES; this row counts what the register LISTS,
on three of its own instruments, and the two readings meet at exactly one member in each direction. That is
the slate's own test — *a third route to one figure is worth a row when the first two agree, because the
interesting outcome is the one where the third does not* — returned in the affirmative.

**The title keeps `países` in Spanish, and that is a decision this cell makes rather than defers.** Cell 2
offered the change and the change would break the piece: an English title reading *Twenty-three countries*
asserts the very figure the body disproves, because the panel's country count is **twenty-two**. The
register's own word is the only one that can stand in the title without the title taking a side. The slug
is unchanged either way.

**ITEM 3 — THE DRAFT CARRIED THE FIRST IN-BODY INTERNAL LINK IN THIS CORPUS, AND ITS TARGET IS HELD.**
Line 87 linked the credit to row 1 as `](/madar/articles/2026-12-12-fe-y-alegria-thirteen-years-ten-entries/)`.
Measured over the whole corpus: **zero of the approved articles in either edition carry an in-body
`](/madar/articles/` link.** `agents/tools/qa_body_links.py:180` dereferences every in-body internal link
against `dist` and fails the build when it does not resolve, and row 1 is `approved: false` in both
editions, so **this row could not have been flipped before row 1 was served without reding one of the
forty gates.**

Row 1 stands at 7 of 8 and may not move before 2026-12-21, and this row owes five more cells, so the
ordering would almost certainly have resolved itself — which is the argument for leaving it in and is
exactly the argument the 2026-11-29 binding refuses. *A chain satisfies the letter of the three-in-flight
rule and delivers the protection of one, and this one would have been stronger than a rail: a rail is
checked against approval, an in-body link is checked against `dist`.*

**Repaired by removing the link and naming the piece in prose instead**, by title, with the date of its
verifying cell. Brief ruling 6 requires the organigrama list to be *credited to that piece*, and a prose
credit plus the annotation entry discharges it; the link was never what the ruling asked for, and the
corpus convention for pointing at another piece is the `related:` rail.

**ITEM 4 — THE ONE REGISTER CELL 2 DID NOT RE-READ.** The `/pais/cuba` entry was dated 2026-12-14 at 55,816
bytes while the other five entries were re-read on 12-15. Re-fetched at this cell: **200, 56,471 bytes**,
+655, and the `<title>` byte-identical. The claim the piece makes about that address — that it answers, and
that it answers with a whole page — is unaffected and is the entire claim. **Re-dated to this cell's reading
with both byte lengths printed**, so all six registers now carry one date.

---

## What was checked and found sound, recorded so cell 6 need not re-ask

- **Theme drop declared.** `government-led programs` is dropped and the hand-off says so, as the brief
  permitted. `themes: [statistics, access]`, both in the controlled vocabulary.
- **Schema re-counted at this cell:** title **39**/100, dek **192**/200, after the repairs. Cell 2's own
  note records that its first draft of that line asserted 38 and 199 while the dek ran to 202, over cap,
  and that measuring caught it — the right habit, recorded.
- **Frontmatter parses.** `yaml.safe_load` over the block returns 14 keys and 7 sources. No raw `"` and no
  backslash in any scalar, which is the class that red the build twice on this row's sibling yesterday.
- **Rails.** All four provisional targets are `approved: true` in both editions. Not re-priced here: the
  hand-off priced them at cell 2 and instructs a re-count at cell 8, which is where a rail cap is a
  property of the board on the day.
- **Body length** 1,051 → **1,162** words after the four repairs, which is inside the house range.
- **Figures about education in the body: zero**, per brief ruling 9, and the body names the exception in so
  many words.

## Two preconditions owed at CELL 8, and neither is a gate

1. **The flag may not move before 2026-12-21**, the edition's window. Unchanged from the brief.
2. **It may not move before row 1 is SERVED.** Source 7 cites
   `https://education3881.github.io/madar/articles/2026-12-12-fe-y-alegria-thirteen-years-ten-entries/`,
   which **404s today** because row 1 is held. Self-citation is established convention — nine approved
   pieces in this corpus cite a Madār URL — but every one of those nine points at a page that was already
   served. **No gate catches this**: `qa_body_links` asserts a source URL is rendered as a link, not that it
   resolves, and `qa_sources_alive` does not gate the build. *So removing the in-body link removed the
   gated half of this dependency and left the honest half, which is a citation this publication would not
   accept from anyone else's register.* Row 1 at 7 of 8 makes it cheap to satisfy; it is written down here
   because nothing else will stop it.
3. **If row 1 is served at cell 8, add its slug to `related:` in both editions** — that is the corpus's own
   way of pointing at another piece, and it is the reciprocal-rail arithmetic's business on the day. If it
   is not served, the rail is forbidden for the reason item 3 gives.
