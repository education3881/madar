# Sibling disclosure and slug repair — `2026-12-14-panama-five-numbers-read-as-zero`

**Written 2026-12-14 (Asia/Dubai) by the content run, after cell 5 and before cell 6, by the same desk that
briefed, drafted, judged, composed and gated this row.** It is filed because the collision it reports was
found by reading the board rather than by reading the piece, and because the repair costs a slug.

---

## WHAT WAS FOUND

**Edition 09 already holds a row whose finding shares half of this one's, and this desk commissioned this
row without knowing it.** `2026-12-12-sierra-leone-eight-counters-no-year`, row 3 of Edition 09, at 5 of 8
since 2026-12-13:

> **Eight numbers with no year, and fourteen documents dated twice**

Against this row's own first title:

> **Five figures, and the year none of them carries**

**Two pieces, two days apart, both titled on a count of undated counters on an education ministry's front
page.** The second was commissioned, drafted, judged, composed and gated by a desk that had read the
Edition 08 slate and the Edition 08 ledger section and had not read Edition 09's.

## WHY IT WAS NOT CAUGHT EARLIER, STATED PLAINLY

The recon derived Panama's coverage by grep — `grep -l '^country: Panama'`, zero — which answers *has this
geography been covered* and says nothing about *has this FINDING been commissioned*. **A geography is
derivable from frontmatter and a finding is not**, and nothing in this operation's eight-cell gate asks the
second question. The Editor's Test 5 asks whether a piece advances the publication's long arc; it is
pointed at the arc and not at the board, and it passed this piece correctly on the evidence it was given.

*The Iraq row's defect was a coverage claim asserted from memory and the repair was a grep. This is the
same shape one level up: a NOVELTY claim asserted from the edition a desk happens to be working in, and no
grep exists for it.*

## WHAT THE TWO PIECES ACTUALLY FIND, SIDE BY SIDE

The halves were separated by reading the Sierra Leone brief's own evidence table rather than its title.

| | Sierra Leone, MBSSE | Panama, MEDUCA |
|---|---|---|
| counters on the front page | **eight** | **five** |
| are the figures in the served TEXT? | **YES** — `103000000000` occurs once in the served text, counted | **NO** — the text node is `0`; the figure is in `data-to-value` |
| does a text reader see the figures? | **yes** | **no** |
| do they carry a period or a year? | **no**, measured in three channels | **no**, measured over the isolated block |
| the second half of the finding | **four are exact to the unit and four are rounded to the billion**, presented in one row of identical tiles | **the zero is an animation's first frame by the register's own declaration** — `data-from-value="0"`, `data-duration="2000"` |
| the third half | fourteen documents carrying two dates each | one 2026 document behind a link with no text and no `alt`, naming eight of sixteen regions |

**They share ONE clause — undated counters — and differ on the mechanism, on the channel, on the second
finding and on the third.** On that reading they are two pieces. **But the first title made the shared
clause the headline of both, and a reader meeting them a week apart would meet one claim twice.**

## THE REPAIR, AND IT COSTS A SLUG

**This row's finding is the CHANNEL and its title now says so.** The undated half stays in the body and in
the dek, where it belongs and where it is one claim among four.

| | was | is |
|---|---|---|
| slug | `2026-12-14-panama-five-figures-no-year` | **`2026-12-14-panama-five-numbers-read-as-zero`** |
| title EN | Five figures, and the year none of them carries | **Five numbers that read as zero** (30/100) |
| title AR | خمسةُ أرقامٍ، ولا سنةَ لواحدٍ منها | **خمسةُ أرقامٍ تُقرَأُ أصفارًا** (28/100) |

Five files were renamed with `git mv` and **every reference updated and then asserted gone**: a recursive
grep for the old slug across `content-drafts/` returns zero. The recon file is not renamed — it is named
for the register it reads, `2026-12-14-ed08-panama-meduca-first-party-read.md`, and carries no slug.

*The GCC row of 2026-12-02 lost its title and its slug at cell 3 because a completeness claim in them was
sourced to nothing. This one loses its slug at cell 5 because a novelty claim in it was sourced to one
edition's ledger. Both are the same rule: a title is the most expensive place in the publication to put a
claim the desk cannot support, and a slug is the second.*

## WHAT CELL 6 IS ASKED TO DECIDE, AND IT IS NOT A FORMALITY

**The Verifier is asked to judge, independently, whether the pair is two pieces or one.** This desk's
reading is above and this desk wrote both the piece and the reading, which is exactly the independence the
2026-09-06 rule exists to supply. The decision is the Verifier's and three outcomes are permissible:

1. **Two pieces.** The retitling stands and nothing else moves.
2. **Two pieces that must cite each other.** Then `2026-12-12-sierra-leone-eight-counters-no-year` belongs
   in this row's `related:` — **and it is HELD**, so the 2026-11-29 binding forbids it until that row
   ships, which it cannot before 2026-12-21. A rail from the Sierra Leone row back to this one is the
   cheaper direction and is available to whichever ships second.
3. **One piece.** Then this row is parked and the Sierra Leone row absorbs the channel finding, which costs
   this edition a row of depth it currently does not need: Edition 08 holds six rows at 7 of 8 against six
   remaining days.

**Whatever it decides, the duty this row has already discharged is the disclosure**, and the duty it hands
forward is one line in the next commissioning run's method: **before a brief is written, grep the whole
ledger and not the edition's own section.**

## One further check this desk ran before filing

**Neither piece's register is the other's.** `mbsse.gov.sl` and `meduca.gob.pa` share no host, no platform
finding and no document. And the two counter implementations are not the same product: Sierra Leone's
figures are served as text in the element, Panama's are an Elementor counter widget with the value in an
attribute. *The shared clause is a shared editorial practice in two ministries, not one technical artefact
seen twice — which is an argument for two pieces and is offered to cell 6 as evidence rather than as a
conclusion.*

---

## APPENDIX, ADDED THE SAME RUN: THE DUTY THIS FILE HANDED FORWARD WAS TESTED AND IT IS NOT ENOUGH

The paragraph above hands one line forward — *before a brief is written, grep the whole ledger and not the
edition's own section.* **That line was built as an instrument and run over the whole board before this
file was committed, and it does not catch the collision it was written for.**

**First attempt, and its population was wrong in exactly the way that caused the collision.** A sweep over
every `web/src/content/articles/*.md` frontmatter found **ten** held rows and **zero** title collisions —
and `2026-12-12-sierra-leone-eight-counters-no-year` **was not in its population at all**, because a row
at 5 of 8 has no article file yet. *The instrument built to find mid-flight collisions could not see
mid-flight rows.* **That is the same blind spot one level further in: frontmatter is the population of the
SERVED corpus, and the rows a commissioning run can collide with are the ones that have not reached it.*

**Second attempt, over the right population: the ledger's own table rows plus the corpus.** 84 rows — **38
parsed out of `_STANDING_LEDGER.md`'s table cells**, which is where a mid-flight row's title actually
lives, and 46 corpus-only. At a threshold of two shared content words it reports **two** collisions, both
between pieces already served and both benign on inspection:

| pair | shared | reading |
|---|---|---|
| `qatar-pisa-2025-two-of-three` · `lebanon-pisa-2025-decade-without-three-years` | *decade*, *years* | two different findings about two countries; the shared words are the chapter's own units |
| `turkiye-earthquake-school-recovery` · `zambia-free-education-act` | *finish*, *line* | **one metaphor used twice**, 49 days apart — worth a house note, not a repair |

**AND THE CONTROL IS THE POINT: the sweep does NOT flag today's pair, and it would not have flagged it
before the rename either.** *Eight numbers with no year* against *Five figures, and the year none of them
carries* share **one** content word at this threshold, because the two titles say one clause in two
vocabularies — `figures` against `numbers`, `no year` against `the year none of them carries`. A string
overlap cannot see a synonym.

***So the handed-forward duty is corrected before it is handed: a grep over the whole ledger is necessary
and is not sufficient, because the relation it has to find is a SHARED CLAIM and the instrument can only
express a SHARED STRING.*** That is #163's family for the second time in this row's file — an instrument's
silence about a relation it cannot express is not evidence the relation is absent — and the honest
instruction is the expensive one: **a commissioning run READS the ledger's table of in-flight titles, all
of them, and asks what each piece claims.** Thirty-eight rows is four screens.

*The sweep is kept anyway and is worth its one minute: it found a metaphor served twice, which nobody was
looking for.*

## AND A THIRD ROW TOUCHES THE SAME CLAUSE, WHICH TURNS THIS FROM A COLLISION INTO A SELECTION EFFECT

Reading the Edition 09 table through, as the corrected duty requires, found a **third** row on the undated
half: `2026-12-13-education-above-all-five-figures-two-clocks`, Edition 09 row 4, at 3 of 8 —
*Five figures, two clocks, and a summary with no date.* **Its finding is genuinely different** — five
figures printed **twice** on one page a year apart, under `As of December 31, 2024` in one printing and
nothing in the other — but its third clause is *a summary with no date*, and its headline count is *five
figures*.

**Three rows in two editions, commissioned on 12 December, 13 December and 14 December, each resting in
part on a register that prints a figure without dating it.** None of the three desks knew about the others.

***That is not three desks colliding; it is one desk finding what it has learned to look for.*** This
operation spent November and December building the habit of asking a register what it dates, and the habit
now returns a candidate of that shape from almost any ministry front page, because almost any ministry
front page has one. **A commissioning method that reliably finds one class of finding will fill a board
with that class and report it as nine independent candidates.**

**The repair is not another instrument.** It is that a slate's ranking and a commissioning run's choice must
both ask *what claim is already on the board*, and the Editor's Test 5 — does this advance the publication's
long arc — is the cell where that question belongs, pointed at the board as well as at the arc. **This row
passed Test 5 on 2026-12-14 and the test was right on the evidence it was given; what it was not given was
the other edition's table.**
