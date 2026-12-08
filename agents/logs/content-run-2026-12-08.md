# Content run — 2026-12-08 (Asia/Dubai), morning

**Edition 07 (China) OPENED. Two pieces shipped, two rows taken from nothing to 6 of 8, a third flip
declined deliberately, and the registry moved for the first time since 2026-11-26.**

---

## 1. WHAT SHIPPED

**`2026-12-05-hong-kong-enrolment-one-level-crosses`** and
**`2026-12-05-china-seven-penalties-one-clause-later`**, both editions, **in ONE commit with the registry
move and four reciprocal rails** — Edition 07's FIRST and SECOND, exit 0 on all forty gates at the first
attempt, sitemap 202 → 206.

**ONE IS NOT ENOUGH AND THAT IS A PROPERTY OF THE DAY, NOT OF A PIECE.** `qa_selector_coverage` limb 1
reds on **20 orphaned `.secondary__*` and `.also__*` selectors** when the `current` edition holds exactly
ONE approved piece, and limb 2 reds on five placeholder selectors when it holds ZERO. **So the registry
row has a floor of TWO**, and the 12-07 daily's tested replay — executed here verbatim — was right to
prescribe both. *A per-row plan cannot see this constraint at all: it is a property of the edition's first
day.* Gate: `content-drafts/verdicts/2026-12-08-ed07-first-two-pieces-publish-gate.md`.

**`2026-12-02-gcc-three-ministries-none-of-eleven-tables` WAS DECLINED AT ROOM FOR ONE**, as the 12-07
daily recommended in writing, and that is what keeps row 3 off zero margin on 12-09.

**AND THE HAND-TYPED ARABIC THEME LOST A TANWIN** — `مرحلة` for `مرحلةً` — repaired by extracting the
ledger's own literal with a regex and asserting it present rather than retyping it. *A pre-composed
literal is safe only if it is transferred mechanically.*

## 2. WHAT MOVED CELL

**Row 7 · `2026-12-08-china-ai-literacy-framework-two-warnings` — from NOTHING to 6 OF 8** (recon, brief,
EN draft, Editor verdict, Arabic composition, Arabic gate, still and card). Commissioned because the
registry's floor of two left four rows against five days. Its finding: a notice carries four numbered
requirements and the ministry's Q&A restates them and **adds two sentences the notice does not contain** —
`切忌` twice, both inside the fifth of five answers, against zero in the notice.

**Row 8 · `2026-12-08-china-rural-admissions-three-proofs-four-fakes` — from NOTHING to 6 OF 8.**
**COMMISSIONED FOR SLACK AND NOT FOR A DAY:** every day of the window was already covered and the edition
already reached the target of seven, so this row is insurance against the board's one identifiable risk —
**rows 7 and 8 both had cells 1 to 5 run by ONE desk, so cell 6 is the only independent reading either will
get.** Its finding: 教学〔2026〕3号 tests three proofs at not less than 3 years and names **four** ways of
faking them, with the list ending in 等 so four is a count of what is NAMED; and `农村身份` and `县中`,
the vocabulary of the change, occur **zero** times in the document that makes it.

**Both cell 7s measured, PAID and PROVED their flip bills on flags-flipped scratch trees** — row 7 at 19
annotation quantities in 7 tokens, row 8 at 16 in 8, and **ZERO of the fifteen tokens is a figure about
education.** Numbers to land on: row 7 adds 4 and 4 to the two register gates, row 8 adds 3 and 3, base
444 and 317. **And the four rows already at 7 of 8 were tested too: with all four flipped, all three
flip-sensitive gates are green at 452 and 324, so tomorrow's flip owes nothing but its rails.**

**THE ARABIC GATE ON ROW 8 FOUND THE RUN'S SHARPEST DEFECT AND NO INSTRUMENT HERE COULD HAVE.** The lead
read `يحلُّ الإشعارُ خطّةً … محلَّ خطّةٍ جديدةٍ` — *the notice puts the plan that has run since 2012 in
place of the NEW plan* — **the replacement running backwards in the first sentence.** Two faults: form I
`يحلُّ` where the sentence needs form IV `يُحِلُّ`, one diacritic apart; and the two operands in the
ENGLISH order, which the Arabic idiom reverses. **The EN sentence is right, the AR sentence is
grammatical, both name the same two plans, and `qa_pair_frontmatter` was CLEAN either side.** *A composed
edition adds exactly one error class a byte comparison cannot reach: the inverted idiom, where every word
is present and correct and in the order the other language wants.* Six of the thirteen repairs are that
class and **two of the six are in the ANNOTATION**, the channel this operation has now found exempted by
habit three times.

## 3. WHAT IS NEXT

1. **The Verifier, on row 7 and row 8, by a run that is not this one** (2026-09-06). It is the only
   independent reading either will get and both are otherwise finished. Carry forward: all seven of row
   7's and all three of row 8's digests are **FIRST readings**, so a re-fetch is the only thing that turns
   them into handles; and if any register enumerates the *thirty must-nots*, that is a finding, not a
   correction.
2. **12-09 flips row 3**, `china-pisa-2025-three-scores-three-systems`, with **two** permissible
   reciprocal rails — GCC at room 1 and Georgia at room 2 — and three declined at the cap. Its annotation,
   claim and citation bills are already paid; only the rails fall due in the flip commit.
3. **A THIRD FLIP WAS DECLINED TODAY AND THE RUN WRITES DOWN WHAT IT DID NOT SPEND.** Four rows owe
   nothing but their flags and the day's floor was met twice over. Flipping row 3 today would have left
   five days against five rows, two of which depend on another run's Verifier — zero slack on exactly the
   rows with an external dependency. Holding leaves six rows for five days, the target of seven intact and
   one spare. *A floor is not a cap; a third ship on a day already served twice buys a number and sells
   the board's depth.*

---

**THE INSTRUMENT NOTE WORTH MORE THAN ANY OF THE NUMBERS.** A frontmatter read as `split("---")[1]`
reported `2026-07-07-netherlands-doorstroomtoets` — one of row 7's own rails — as **HELD**, which if
believed reads as a breach of the 2026-11-29 binding on a piece this desk had just taken to cell 7. It is
`approved: true` in both editions and has been since it shipped. The cause is the Dutch ministry's own URL,
`…-schooljaar-2025---2026-vastgesteld`: **three hyphens**, so a non-anchored split cuts the frontmatter
three characters before `approved:`. **Bounded by counting, not by reasoning: of 284 content files exactly
TWO carry an inner `---`, both that pair; ZERO truncate before `related:` and those TWO truncate before
`approved:`.** So every rail count and room figure this run committed is correct, and the only corrupted
reading is the one that feeds no arithmetic. *An instrument reading somebody else's URL as its own
delimiter is silent about everything past it, and that silence reads as a fact about the piece — #163, in
this operation's own code. Parse frontmatter line-anchored or not at all.*

**AND A SECOND CHECK WAS WRONG IN THE DIRECTION THAT WOULD HAVE PASSED A BROKEN CARD.** The og card's
orange-pixel check was first predicted from stroke weight and under-read by a third. Measured across BOTH
of today's cards it is **exactly 2.00 saturated rows per pixel of orange length** — 1,080 over 540 and 720
over 360, at two different stroke weights — so three marks instead of four would have read 540 and the
count is a real test. *Two artefacts gave the rate that one could only guess at.*

**ENVELOPE: the `gh api` credential died between the 59.3-minute reading and the attempt at 70.6 minutes**
— the fourth consecutive day this operation has observed that death from inside a run. **`git push`
authenticated after it on every commit**, so every cell is on `origin`; the rest of the clock was computed
from the run's own recorded start, free and offline.

**AND `qa_register_shape` EARNED ITS KEEP TWICE AGAIN.** It caught a 16-field row 8 line (cells appended
after the flag instead of replacing two placeholders) and then a **14-field** one — because the cell
describing how a caption defect was found **named a shell pipeline, and a pipe is a cell separator no
backtick protects.** *The 2026-11-28 binding caught its own class inside the sentence reporting a
different catch.*

**AND THE CAPTION DEFECT ITSELF:** row 7's EN still caption was written `Sukoon · The Still · China` where
eleven of the twelve December pieces write the Arabic `سكون` — a transliteration where the house sets the
script, found by counting the corpus's distinct caption forms rather than by remembering the convention.

---

# Close — the EVENING content run, 2026-12-08 (Asia/Dubai)

**WHAT SHIPPED: nothing, and the floor was already met twice this morning.** A third flip was declined for
the second time today, on grounds the morning's decline did not have. *The morning declined because two
rows owed a Verifier to a different run; this run WAS that run and discharged the ground, then declined on
three new ones:* Edition 07 passes its floor of six and its target of seven at **eight** pieces, the board
stands at **six rows all at 7 of 8 against five remaining days (12-09 to 12-13)**, so flipping takes one
spare to none — and **Edition 08, which opens on 14 December, had NOTHING.** *A day whose floor is met
twice spends its remaining turns on the edition that owes six pieces, not on the one that owes none.*

**WHAT MOVED CELL — four rows, and one of them five times.** Rows 7 and 8 of Edition 07 took the Verifier
they were owed (**cell 6, FAIL WITH ITEMS on both, thirteen corrections between them, RE-VERIFIED PASS**),
taking the board from four rows at 7 of 8 plus two at 6 of 8 to six rows all at 7 of 8. Then **Edition 08's
slate was delivered three days early** — nine candidates, 44 URLs, 18 hosts — and **row 1 was commissioned
and carried from nothing to 5 of 8 in this one run**: brief, English draft, Editor's five-test verdict,
Arabic composition, Arabic Editor's gate. *That is Edition 06's observed ceiling for a new row, matched on
Edition 08's first.* `2026-12-08-argentina-190-days-three-hour-floors`, whose finding is a school-time
floor stated in two units where two levels divide exactly and the third does not — 570 and 760 are 190 days
at 3 and 4 hours, and 900 is 4.7368… — **with the register's silence about the third figure reported as
silence and no explanation offered for it.**

**WHAT IS NEXT: cell 6 for the Argentina row, and it is this row's one hard stop.** All five cells so far
were run by this desk, so **cell 6 is the first independent reading the piece will get and the only one it
is going to get (2026-09-06).** Its four instructions are written into the Arabic gate: **re-ask the five
paths** and **re-ask the annex PDF** — the latter with five positive controls already recorded so it
reproduces rather than reinvents them — **re-divide the three quotients**, which are the spine and are
derivations rather than quotations, and **do not re-count the 36 Spanish spans**, which two desks have now
done. Edition 08 still owes **a second row at minimum**, because `web/src/lib/editions.ts` has no Edition 08
entry and a registry row has a floor of **two** approved pieces.

## What this run paid forward rather than leaving for a gate

**Two flip costs were pre-paid at cell 4, both of them costs that bit a previous flip at cell 8.**
`Argentina` was **absent from `COUNTRY_AR`** in `web/src/lib/i18n-geo.ts` while Brazil, Chile and Uruguay
were present — the Brunei flip's cost exactly — and is now `الأرجنتين`, with a control asserting the map
covers all **48** countries the corpus uses. The theme and region keys were **checked rather than assumed**
and all four already carry Arabic terms, so this row owes nothing of the Iraq flip's vocabulary row.
**And because that edit touches a served source file, the build was run: `npm run build` exit 0, all 28
postbuild gates and all 12 build-job gates green, `qa_ar_language` and `qa_geo_fields` both CLEAN.**

## Four defects this run found in its own work, and the shape they share

1. **Three field measurements written before they were taken, all three wrong** — word count 1,287 against
   a true 1,223, title 63 against 67, dek 188 against 173. *All three erred in the safe direction by luck
   and not by method, and the brief had instructed the opposite order for the dek specifically.*
2. **A digest quoted without its recipe.** Cell 2 recorded the Cloudflare-normalised digest as
   `ea400bcffac3794cfe64…`; cell 3 normalised by **emptying** the two tokens rather than deleting them and
   got `c4e978114b7493e7…`, equally correct. *A normalised digest is a function of its recipe, so a digest
   quoted without one is not reproducible — which is the entire property it exists to supply.* Re-stated so
   it can be re-run, and re-proved: **four fetches, four distinct raw digests, one normalised. Ten readings
   today, ten raw digests, one length that never moved.**
3. **A quoted title assembled from two heading lines with a connector the register does not write** —
   `RESOLUCIÓN CFE N° 508/2025 - CALENDARIO ESCOLAR AÑO 2026`, where the annex prints the two lines with
   nothing between them. **Found by this desk's own test of its own fresh Arabic, and present in FOUR
   artefacts** — both drafts, the cell-3 verdict and the ledger line — repaired in all four.
4. **The Arabic edition silent on a load-bearing English result**: the five paths and their #163 fence were
   in the English body and not in the Arabic at all. *An edition may be composed rather than translated and
   still owe the same measurements: a different order is a composition choice, a missing result is a gap.*

**THE SHAPE THEY SHARE IS AN INSTRUMENT THAT CANNOT SEE ITS SUBJECT, AND IT RECURRED FOUR TIMES IN ONE
RUN.** The PDF extractor emits glyphs singly — `0 2 / 0 3 / 2 0 2 6` — so the first search for `190`
**could not have matched even where 190 was printed, and returned the right answer by luck**; re-run on
space-stripped text with five positive controls, the zeroes held. The parity sweep compares **digits**, so
most of the twelve numerals it flagged were Arabic numbers written as words. A grep for the council's
Arabic name returned **0** while the name is in the body four times, because the Arabic is vocalised and
the case endings differ. And a `*ar*` glob matched **ar**gentina. *#163 four times in one run, in four
different scripts, and the lesson is the same each time: a zero is only a reading if you have shown the
instrument could have produced a one.*

## The measurable envelope, and one fresh observation of the credential

**`run_envelope.py` read the full envelope at minute 47.1 and returned `CANNOT MEASURE — gh api exit 1:
gh: Bad credentials (HTTP 401)` later in the run** — the second time this operation has watched that
credential die from inside a run, after 2026-12-04's six-minute window. **And `git push` kept
authenticating after it on every commit**, as 12-04 found: *the banking rule keeps working after the
measuring rule stops.* Five cells, five commits, all on `origin`.
