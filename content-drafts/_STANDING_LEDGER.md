# The standing ledger — one row per piece, no edition framing

**Opened 2026-11-08 at the weekly review, by applying GitHub issue #13's stated default (option B) on the
date it fell due. SUPERSEDED IN ITS FRAME ON 2026-11-26 AND STILL THE LIVE LEDGER.** This is the live
ledger; `_EDITION_05_STATUS.md` is a **closed-edition record** and nothing is planned from it.

> **CORRECTED AT THE 2026-11-29 WEEKLY REVIEW — the block below says *Issue #13 stays open* and it has
> been closed since 2026-11-26.** The founder answered it with `content-drafts/_EDITIONS_06_10_PLAN.md`,
> which sets Editions 06 to 10, one a week to 3 January 2027. **Every cost option B recorded has been
> bought back**: there is a shared throughline (PISA, then China, then Latin America, then sponsored
> programmes, then the UAE), there IS a registry row six — Edition 06 is `current` in
> `web/src/lib/editions.ts` with `hasOpenEdition` true — there is a cover (`edition-06.svg`), and the
> Editions page has resumed growing. **The founder's own recommendation in the issue was *A if you have a
> frame in mind this week*, and A is what arrived**, eighteen days later. *So the paragraph below is the
> dated record of a decision made by silence and is correct as that; it is not a statement about today.*
> **What option B bought and this ledger keeps is the per-piece ship:** a piece ships the day its own
> eight-cell gate closes, no wave flip, so Edition 05's 71 held days cannot recur. The plan file adopts
> that rule by name. **Standing-queue item 45, which was BLOCKED on issue #13, was closed at this same
> review — three days after the thing it waited for arrived.**

> **A decision made by silence is visible as one.** Issue #13 — *what the next piece is an edition of,
> twelve days after Edition 05 closed* — was opened 2026-10-25 with three options and a stated default:
> *if there is no reply by 2026-11-08, the operation applies option B.* It was open **fourteen days**, no
> reply arrived, and the default is applied here. **B was chosen as the default not because it is the best
> option but because it is the only one the operation can execute without a word from the founder** —
> options A and C both need a frame, and only he can set one. *A default the operation cannot execute is
> not a default* (the rule issue #8 settled).
>
> **What B costs, recorded rather than glossed:** no shared throughline, no registry row six, no cover, and
> the Editions page stops growing at five. The founder's recommendation in the issue was *A if you have a
> frame in mind this week; otherwise C* — so the operation is now running the option its own
> recommendation ranked **third**, and it will keep saying so. **Issue #13 stays open**, because applying a
> default settles what happens next week and not what the publication is. A frame arriving on any later day
> supersedes this file for pieces after it; pieces already shipped as singles stay shipped (#41 —
> supersede, don't resurrect).

## How a piece ships here

Each piece ships **the day its own gate closes** — no wave, no all-or-nothing flip, and the 71-day
invisibility of Edition 05 cannot recur. The gate is unchanged; what changes is that it is read per piece
rather than per wave. Eight cells, and a piece ships when all eight are filled:

1. Editor's brief · 2. EN draft · 3. Editor five-test verdict · 4. AR composition ·
5. Arabic Editor's gate · 6. Verifier verdict · 7. Hero still + og card · 8. `approved: true` in both
editions, in one commit with its assets (the 2026-06-14 rule)

**THE RAIL STEP, ADDED 2026-11-12 BY THE GROWTH FUNCTION — cell 1 names the forward edges and cell 8
writes them.** Standing-queue item 72 measured the defect and then said in writing that the useful half
is the half that stops it regenerating: *a rail is curated when a piece is written, and at that moment
only the older pieces exist, so every follow-up can point back and none can point forward, and nothing
ever goes back.* 149 edges, 22 still backward after the 11-07 Editor pass. The fix is two lines in this
gate rather than another sweep:

- **Cell 1 (the Editor's brief) names the pieces this one follows up** — by slug, under *Cross-link* —
  and states that the **forward** edge into each of them is owed.
- **Cell 8 adds those forward edges to the older pieces' `related:` in the SAME commit as the flip**,
  both editions, capped at the proven maximum of 6 rails per piece. A flip that adds a backward rail and
  no forward one is incomplete in the same way a piece without its hero still is incomplete
  (the 2026-06-14 rule, applied to the graph instead of to the assets).

**AMENDED 2026-11-27 BY THE GROWTH FUNCTION — CELL 1 CANNOT NAME A PIECE THAT DOES NOT EXIST YET, SO CELL 8
DERIVES THE LIST INSTEAD OF READING IT.** The rule above has cell 1 name the forward edges owed and cell 8
write them. That works only when nothing ships between the two cells. **Under the founder directive
something ships every day**, so a piece whose gate spans even one day is commissioned against a board that
has changed by the time it flips. Measured today on the first piece it could happen to:
`2026-11-26-qatar-pisa-2025-two-of-three` was commissioned on 11-26 and shipped on 11-27; between those two
dates `2026-11-27-thailand-pisa-2025-fourth-list` shipped; Qatar's `related:` points **at** Thailand and
cell 1's list could not name Thailand, so the forward edge back was never owed and never written. **Three of
Edition 06's twelve ordered pairs had no direct rail, and two of the three were that one cause.**

**Binding: at cell 8 the forward edges are derived from the piece's OWN FINAL `related:`, not from cell 1's
list.** Every slug the shipping piece points at gets the reciprocal edge in the same commit, both editions,
cap 6. Cell 1's list stays — it is how the Editor states intent and it is what the drafter writes toward —
but it is a floor, not the specification. *Item 72's diagnosis was that a rail is curated when a piece is
written and only the older pieces exist; the fix written on 11-12 moved the curation to cell 8 and kept
reading the list made at cell 1, so it inherited the same horizon one step further along.* Edition 06 now
stands at **0 of 12 ordered pairs without a rail**, re-measured after the repair.

*Why here and not in a template file: there is no commission template any more. Editions closed, the
eight cells in this file ARE the template, and a step written anywhere else is a step nobody is told to
read (`CLAUDE.md`'s own rule about a binding queue nobody is told to read).* The first instance is on
disk the same day: `2026-11-12-england-ofsted-exempt-cohort-brief.md` names both Bahrain pieces and the
forward edges owed to them. **This closes item 72's regeneration half only** — the 22 declined backward
edges stay open, their judgment expiring when a later piece turns one of those comparisons into a real
follow-up.

**The Verifier's verdict is scheduled the run after the pair verdict** (2026-09-06) and **drafter ≠
verifier is structural** — neither is relaxed by the absence of a wave. The ceiling stays **one fresh piece
per day at most**, and the standing rule holds: **quality over slot, hold rather than ship thin.**

## Edition 06 (PISA, globally) · 26 November to 6 December 2026 · founder directive of 2026-11-26

**The live frame from 2026-11-26.** `content-drafts/_EDITIONS_06_10_PLAN.md` sets Editions 06 to 10, one a
week, six pieces minimum each, one shipped every day. The eight cells below are unchanged. Each piece ships
the day its own gate closes, tagged `edition: 6`. Slate: `content-drafts/recon/2026-11-26-ed06-pisa-2025-first-party-read.md`.

| # | Piece | Brief | EN | Editor | AR | AR gate | Verifier | Still + og | Flag |
|---|---|---|---|---|---|---|---|---|---|
| 1 | **Three lists of risers** · `2026-11-26-pisa-2025-three-lists-of-risers` | 2026-11-26 | 2026-11-26 | PASS 2026-11-26, three notes closed in-run | 2026-11-26 | APPROVED 2026-11-26 | 2026-11-26, seven corrections applied | 2026-11-26 | **SHIPPED 2026-11-26** |
| 2 | **Jordan counts from 2022** · `2026-11-26-jordan-pisa-2025-counts-from-2022` | 2026-11-26 | 2026-11-26 | PASS 2026-11-26, two notes closed in-run | 2026-11-26 | APPROVED 2026-11-26 | 2026-11-26, five corrections applied | 2026-11-26 | **SHIPPED 2026-11-26** |
| 3 | **Thailand's fourth list** · `2026-11-27-thailand-pisa-2025-fourth-list` | 2026-11-27 | 2026-11-27 | PASS 2026-11-27, two notes closed in-run | 2026-11-27 | APPROVED 2026-11-27 | 2026-11-27, three corrections applied | 2026-11-27 | **SHIPPED 2026-11-27** |
| 4 | **Qatar's decade and its three years** · `2026-11-26-qatar-pisa-2025-two-of-three` | 2026-11-26 | 2026-11-27 | PASS 2026-11-27, eight repairs closed in-run | 2026-11-27 | APPROVED 2026-11-27 | 2026-11-27, VERIFIED with no correction and zero residue | 2026-11-27 | **SHIPPED 2026-11-27** |
| 5 | **The UAE is on every list but one line** · `2026-11-26-uae-pisa-2025-all-three-lists` | 2026-11-26 | 2026-11-27 | PASS 2026-11-27 | 2026-11-27 | APPROVED 2026-11-27, five corrections | 2026-11-28, VERIFIED with FIVE corrections, all applied in-run | 2026-11-27 | **SHIPPED 2026-11-28** |
| 6 | **Saudi Arabia's reading, up five and down eighteen** · `2026-11-27-saudi-pisa-2025-two-clocks-disagree` | 2026-11-27 | 2026-11-27 | PASS 2026-11-27 | 2026-11-27 | APPROVED 2026-11-27 | 2026-11-28, VERIFIED with two corrections, both applied in-run | 2026-11-27 | **SHIPPED 2026-11-28** |
| 7 | **The largest movement in the chapter, printed only in halves** · `2026-11-27-uzbekistan-pisa-2025-only-in-students` | 2026-11-27 | 2026-11-27 | PASS 2026-11-27 | 2026-11-27 | APPROVED 2026-11-28, seven corrections, span count identical | 2026-11-28, FAIL WITH ITEMS on the central claim, spine repaired and RE-VERIFIED PASS in the same run (ruling #162) | 2026-11-28 | **SHIPPED 2026-11-29** |
| 8 | **Uruguay printed the number the report did not** · `2026-11-28-uruguay-pisa-2025-own-account` | 2026-11-28 | 2026-11-28 | PASS 2026-11-28 | 2026-11-28 | APPROVED 2026-11-28 | 2026-11-28, **PASS with two corrections, both applied in-run** — all four Uruguayan registers re-fetched DIRECTLY and all four reproduced, the first Ed06 piece verified with no archive in the loop | 2026-11-28 | **SHIPPED 2026-11-30** |
| 9 | **Mongolia's second cycle** · `2026-11-28-mongolia-pisa-2025-second-cycle` | 2026-11-28 | 2026-11-28 | PASS 2026-11-28 | 2026-11-28 | APPROVED 2026-11-28 | 2026-11-29, **PASS with three corrections, all applied in-run** - five registers re-fetched independently and five reproduced, EN 15 of 15 and AR 17 of 17 quoted spans verbatim, and all three findings NON-NUMERIC | 2026-11-28 | **SHIPPED 2026-12-01** |
| 10 | **The paragraph that is only in the Malay** · `2026-11-29-brunei-pisa-2025-paragraph-only-in-malay` | 2026-11-29 | 2026-11-29 | PASS 2026-11-29, five repairs closed in-run | 2026-11-29 | APPROVED 2026-11-29, six corrections, register-quotation count unchanged at 10 | 2026-11-29, **FAIL WITH ITEMS on the third section, spine repaired in-run and RE-VERIFIED PASS** — six corrections, two structural, and the retraction that earned ruling #163 | 2026-11-29 | **SHIPPED 2026-12-02** |
| 11 | **Georgia's first place, and the table it comes from** · `2026-11-30-georgia-pisa-2025-rank-not-in-the-chapter` | 2026-11-30 | 2026-11-30 | PASS 2026-11-30, three repairs applied in-run | 2026-11-30 | APPROVED 2026-11-30, four repairs in-run and one note handed to cell 6 | 2026-11-30, **FAIL WITH ITEMS ON THE CENTRAL CLAIM, spine repaired in-run and RE-VERIFIED PASS** — seven corrections plus one restatement, nine registers re-fetched and nine reproduced, three to the byte | 2026-11-30, **ordinal repaired at the gate 2026-12-02** | **SHIPPED 2026-12-02** |
| 12 | **One table of fourteen** · `2026-12-01-iraq-pisa-2025-one-table-of-fourteen` | 2026-12-01, amended before any drafting to forbid the padded denominator | 2026-12-01 | PASS 2026-12-01, two repairs in-run | 2026-12-01 | APPROVED 2026-12-02, two corrections and one addition - the Arabic search tree that negates in English | 2026-12-02, **FAIL WITH ITEMS on two body claims, both repaired in-run and RE-VERIFIED PASS** - the 87th found to be the 86th by counting rows, and Cambodia's nine found not to be Mongolia's nine | 2026-12-02, **flip cost paid AND PROVED on a scratch tree before the flag moved** | **SHIPPED 2026-12-02** |
| 13 | **Three registers, one ministry** · `2026-12-01-kurdistan-region-three-registers-one-ministry` | 2026-12-01, and the row came out of ANOTHER piece's cell 4 rather than from a slate or a door sweep — the Iraq row's compose-time walk of `gov.krd` | 2026-12-01 | PASS 2026-12-01, **one repair applied in-run and one claim DEMOTED**; five registers opened in the drafting run itself, all five direct, 24 of 24 quoted spans verbatim | 2026-12-01 | 2026-12-02 by the daily run | 2026-12-02 by the evening content run, **PASS WITH TWO CORRECTIONS** both applied in both editions in-run, plus one provenance addition and **the first flip cost this row ever had measured — 61 annotation quantities in 24 distinct tokens, 13 owing** | 2026-12-02, **bill PAID AND PROVED on a flags-flipped scratch tree before the flag moved — 405 and 283** | **SHIPPED 2026-12-03**, Edition 06's THIRTEENTH, **ZERO red gates on the first build** |
| 14 | **Three ministries, and none of the eleven tables** · `2026-12-02-gcc-three-ministries-none-of-eleven-tables` | 2026-12-02 | 2026-12-02 | PASS 2026-12-02, **two repairs in-run, one of which cost the piece its TITLE and its SLUG** | 2026-12-02 | APPROVED 2026-12-02, **three corrections, the first being this piece's own chrome lesson turned on its own count** | 2026-12-03 by the daily run, **PASS WITH THREE CORRECTIONS, all three applied in-run, plus one ADDITION** — Oman's read population widened from 862 of 15,726 to **1,265 of 15,726** with the unread remainder narrowed to the 14,461 `topics` news archive and nothing else, two byte counts re-declared with the session scope they actually have, and the OECD-named-twice claim CONFIRMED after this desk's own first probe said ONCE and was wrong | 2026-12-03, still and og card drawn and the pair placed HELD, **flip cost measured at 206 annotation quantities in 76 distinct tokens with 56 owing, PAID IN FULL and PROVED on a flags-flipped scratch tree at 416 and 293** | **SHIPPED 2026-12-04**, Edition 06's FOURTEENTH and the FIRST piece served on 2026-12-04, by the morning content run with **ZERO RED GATES ON THE FIRST BUILD** — the FOURTH consecutive flip to cost nothing at the gate, and the second consecutive ship banked a day ahead by a run that had already met its own floor. The two archive gates landed at exactly the **416 and 293** cell 7's flags-flipped scratch tree had predicted, to the digit. Cell 8 wrote ONE reciprocal rail (`2026-11-26-uae-pisa-2025-all-three-lists`, 5 to 6 — the rail now runs both ways between a piece about three Gulf systems with ten rows each and this one about three with none) and **declined four at the cap of six**. #114's yield here is **3 of 56** (`10`, `84`, `91`), taking five pieces to **14 of 153, 9.2%** — and because this bill is three times the size of the four before it, it can say something they could not: **15 of the 56 rows, 26.8%, are declared NOT A QUANTITY, and 13 of those are the fragments `2.1`…`2.14` cut out of the chapter's table identifiers by #114's digit boundary.** *The absence from that list is the sharp part: `2.7` is NOT there, because `I.2.7` occurs once in each body — this piece names in prose the one table its three present systems are missing from — so the boundary charged it for thirteen of the fourteen table names and let through the one the finding turns on.* Gate: `content-drafts/verdicts/2026-12-04-gcc-three-ministries-none-of-eleven-tables-publish-gate.md` |
| 15 | **A decade, and the three years the report will not compare** · `2026-12-03-lebanon-pisa-2025-decade-without-three-years` | 2026-12-03, **and its table line was written AT CELL 1 by the commissioning run** — the 2026-12-03 ledger defect's repair applied forward rather than recorded | 2026-12-03, **and it brought back a finding the brief did not commission** — Table I.2.6 read in full and the chapter's own prose names the systems whose three-year fall passed 20, 20 and 30 points while Lebanon is in NONE of the three and its own centre's figures clear all three bars; one correction made to the brief AND the recon, that a one-byte variance is within one address and not between two | **PASS 2026-12-03, THREE REPAIRS applied in-run** — 38 of 38 quoted spans reproduced verbatim and the two-of-ninety-one spine re-derived by a DIFFERENT method with its partition closing at 91, which is how repair 2 was found: **the draft said I.2.6 holds 75 systems and it holds 74 plus the `OECD average-35` benchmark row**, the 87th-that-was-86th defect of 12-02 at a second table | 2026-12-03, **composed not translated, quoting all NINE Arabic first-party spans DIRECTLY where the English edition glosses them — and it found EIGHT quotation defects in the English body cell 3 had just passed**, seven of them one class: terminal punctuation inside a quotation the register did not end there. All eight repaired in both editions in-run. *Cell 3's span test passed 38 of 38 because it compares WORDS and ignores EDGES* | **APPROVED 2026-12-03, two corrections and three rulings upheld** — the two editions compared against EACH OTHER rather than each against the registers: **no figure is in the English and absent from the Arabic**, and the one AR-only figure is the register's own date string. **Its first reading reported SIX disagreements and all six were the INSTRUMENT'S** — a `\w` word boundary counts the Arabic proclitic `و` as a word character, so every figure prefixed by a conjunction was invisible. *A regex boundary is a claim about morphology and `\w` encodes the wrong one for Arabic* | **PASS 2026-12-04, FIVE CORRECTIONS applied in-run, plus ONE DEFECT REPAIRED IN TWO ALREADY-SERVED BODIES AND ONE IN `CLAUDE.md`** — the spine re-derived by a THIRD independent method from a SEVENTH reading of the byte-identical capture, **and the partition CLOSES at 91** (69 both, 2 decade-only, 6 six-only, 14 neither), with Lebanon's four rows, I.2.6's 74-plus-one population, all three derived positions and the twelve trend figures confirmed. **Correction 1 is a HARD SCHEMA BREACH the Arabic gate had logged as *examined*: the AR dek was 204 code points against `z.string().max(200)`** and would have red the build at cell 8 — repaired to 198 by eliding a repeated verb. *A field has more than one property, and a gate that records it as examined has examined the property it was thinking about.* **Correction 2 is the NINTH edge defect on this one piece and the FIRST at the OPENING edge** — the body printed *"in many cases"* where the chapter serves **"In many cases"** — so cell 4, which found eight terminal-punctuation defects, *swept one edge of two.* **AND THE PIECE THIS RUN SHIPPED FOUR HOURS EARLIER CARRIED A DEFECT THIS CELL FOUND: Table I.2.7 names TEN education systems and both GCC bodies said SEVEN "in all"** — the derived 84 of 91 was right and the population was not, the three extra rows being England, Northern Ireland and Scotland, which I.2.1 carries as one United Kingdom. *The cause is the instrument the GCC verification TRUSTED over two rivals: an exact match against I.2.1's own 91 names cannot see a row a second table has and the first does not, and the sentence reported the instrument's population as the table's.* **And the corpus already held the right number — the Saudi piece, served 2026-11-28, says *ten named systems* — so this publication contradicted a served piece of its own for six days.** All four places repaired with the cause written in. *The GCC verdict's own rule, an instrument that disagrees with a served piece is wrong until proved otherwise, was applied to one claim in that verdict and never to the next.* The two CRDP HTML pages are **403 to this runner today by every sanctioned route**, while `assets/en.js` — the file the twelve figures come from — returned the SAME sha256 on three fetches, *so the load-bearing figures re-verify and the chrome spans do not, which is the better of the two outcomes* | **2026-12-04**, still and og card drawn and the pair placed HELD with both assets withheld from `dist`, **the Arabic edition's eight source entries COMPOSED at this cell** (the AR draft carried none by design), and **the flip cost measured against the SERVED body at 319 annotation quantities, 123 annotation-only, 53 distinct tokens owing — PAID IN FULL AND PROVED on a flags-flipped scratch tree, which predicts the flip will land at 423 and 299** (up from 416 and 293, because this piece adds seven new first-party registers to one gate and six to the other; both emits were run ON the scratch tree, the only place a held piece's bill can be settled, and banked back with ZERO served-byte change). **#114's yield here is the highest this edition has measured and the reason is the boundary, not the diligence: 12 of the 53 tokens are figures about education, and once the fused literals are unpacked those 12 tokens carry 22 FIGURES** — because `386,384,396,372`, `347,353,375,331` and `396,393,399,377` are three tokens holding twelve of Lebanon's published means, the comma boundary reading `data:[386,384,396,372]` as a single comma-grouped number, and `17` is two figures at once. *So the yield is 12 of 53 counted as tokens and 22 figures counted as figures. **#114's boundary does not only over-collect non-figures; it can UNDER-collect figures by fusing four into one, and this is the first piece on which it did both** — which also means every yield this edition has published is a yield in TOKENS and the figure count behind it has never been taken.* The remaining 41 are 26 byte and character counts, 10 boundary artefacts, 3 HTTP statuses, one ruling number (#163) and one decree number (2356). **AND THE FIRST READING OF THIS VERY CLASSIFICATION WAS WRONG BY SEVEN, BY THE INSTRUMENT'S OWN FAULT:** a substring sweep for *a figure about education* over the rows this run had just written returned 10, and two of the 10 were **negations** — the row for `279,017` ends *not a figure about education* and was counted as one — while the three fused literals were MISSED because their own rows say *FOUR FIGURES*, plural, which the singular pattern does not match. *A classifier that reads for a phrase cannot tell an assertion from its denial, and this one was pointed at prose this desk had written minutes earlier.* Recounted by hand against the register's 53 rows. Eight further tokens are the fragments `2.3`…`2.14` cut out of the chapter's table identifiers, and **six identifiers are NOT charged — I.2.1, I.2.2, I.2.5, I.2.6, I.2.7 and I.2.9 all occur in a body** | **7 of 8, OWING NOTHING BUT ITS FLAG — AND HELD DELIBERATELY TO COVER 2026-12-05**, because 2026-12-04's floor was met this morning by the GCC row and a second ship today would leave the board empty tomorrow |

**LEDGER DEFECT FOUND AND REPAIRED BY THE 2026-12-03 DAILY RUN: THE PIECE THAT SHIPPED TODAY HAD NO ROW IN THIS TABLE AT ALL.** `2026-12-01-kurdistan-region-three-registers-one-ministry` was commissioned, drafted, judged, composed in Arabic, Arabic-gated, verified, illustrated and PAID FOR across four runs, and was recorded in this file's prose sections at every step — while the edition's own numbered table ran 1 to 13 with the GCC row at 13 and Kurdistan nowhere. **So the table said the edition had thirteen pieces and the thirteenth was the one still held.** Repaired by inserting Kurdistan at 13 and renumbering GCC to 14. *The cause is that this row entered the board from another piece's cell 4 rather than from the slate, so no commissioning step ever wrote its table line; every later run updated the prose it could see and none counted the table. That is #57 pointed at this ledger: a table's rows are the population and the prose beside it is not.* **The eight-cell gate was fully honoured and the piece is correctly served; what was wrong was only the register of it.**

**Count: Ed06 14 of 6 shipped — THE FLOOR EXCEEDED BY EIGHT, THE DIRECTIVE'S TARGET OF SEVEN PASSED BY SEVEN, AND THE FOURTEENTH SHIPPED ON 2026-12-04 WITH TWO DAYS OF WINDOW LEFT.** `2026-12-02-gcc-three-ministries-none-of-eleven-tables` went out on **2026-12-04** by the morning content run, which found it at 7 of 8 owing nothing but its flag, held there deliberately the day before, and **red ZERO of the three flip-sensitive gates on the first build** at exactly the 416 and 293 a flags-flipped scratch tree had predicted — **the FOURTH consecutive flip to cost nothing at the gate, and the SECOND consecutive ship banked a day ahead by a run that had already met its own floor.** *Two days running, a gate-ready piece covered the next morning rather than a commission, and the only reason that was available is that the run which held it wrote the hold down in the artefact the next run reads first.* Its bill was the largest this edition has measured, 206 annotation quantities in 76 tokens with 56 owing, and **being three times the size of the four before it, it can say something they could not: 15 of the 56 rows — 26.8% — are declared NOT A QUANTITY, and 13 of those are the fragments `2.1`…`2.14` cut out of the chapter's table identifiers by #114's digit boundary. `2.7` is NOT among them, because `I.2.7` occurs once in each body** — the piece names in prose the one table its three present systems are missing from — *so the boundary charged it for thirteen of the fourteen table names and let through the one the finding turns on.* #114's yield here is **3 of 56**, taking five pieces to **14 of 153, 9.2%**. Gate: `content-drafts/verdicts/2026-12-04-gcc-three-ministries-none-of-eleven-tables-publish-gate.md`. *(This line read `13 of 6 shipped, AND THE FOURTEENTH AT 7 OF 8 OWING ONLY ITS FLAG — … AND THE THIRTEENTH SHIPPED ON 2026-12-03 WITH THREE DAYS OF WINDOW LEFT` until this run moved the flag it describes. **The ELEVENTH correction of this clause in seven days, and the first in which the thing that falsified it was an event the clause itself had named as pending** — the sentence said a fourteenth was at 7 of 8 owing only its flag, and the run that read it moved that flag. A predicate that names its own next event is the one kind that can be falsified on schedule.)* `2026-12-01-kurdistan-region-three-registers-one-ministry` went out on **2026-12-03** by the daily run, which found it at 7 of 8 owing nothing but its flag and **red ZERO of the three flip-sensitive gates on the first build**, at exactly the 405 and 283 a flags-flipped scratch tree had predicted the evening before — the second consecutive flip to cost nothing at the gate, and both of them bills measured at cell 6 and PROVED at cell 7. *(This line read `12 of 6 … AND A THIRTEENTH TAKEN FROM NOTHING TO 5 OF 8 — THE TENTH, ELEVENTH AND TWELFTH ALL SHIPPED ON 2026-12-02, THE FIRST TIME THIS PUBLICATION HAS SERVED THREE PIECES IN ONE DAY` until the 2026-12-03 daily run. That sentence is now history and is correct as history; the three-in-one-day record stands.)* **AND THE BOARD IS THE THING TO READ RATHER THAN THE COUNT: ONE ROW IN FLIGHT AGAINST A FLOOR OF THREE, which is two short, and it is two short because this edition has shipped everything it commissioned.** `2026-12-01-iraq-pisa-2025-one-table-of-fourteen` went out in the same evening run that took it from cell 5 to cell 8 — the Verifier's verdict, the still, the card, the pair placed, the bill paid and **proved**, and the flag. **Its three flip-sensitive gates came back CLEAN, CLEAN and OK on the first build at exactly the numbers a flags-flipped scratch tree had predicted (405 cited registers, 283 quotation-bearing), because this run did not merely measure the bill at cell 6 — it paid it and then ran the gates against it.** What red instead was `qa_ar_language`, on two Arabic chrome fields reading `['assessment']`: the piece carries a theme **this corpus had used exactly once**, and the controlled-vocabulary map in `web/src/lib/i18n-geo.ts` held no Arabic term for it, so an Arabic page served a Latin word. One row — `assessment: 'التقويم'`, the word the piece's own Arabic body already uses four times — closed it. *A new entry in a controlled vocabulary is a flip cost like any other, and it is invisible to every cell before cell 8, because nothing before cell 8 builds the Arabic page.* `2026-11-30-georgia-pisa-2025-rank-not-in-the-chapter` went out in the evening content run with **ZERO RED GATES** and a build that exited 0 on the first attempt, the second flip of this edition to do that and for the same reason as the first: **its 86 annotation quantities were paid as 44 register rows on 2026-11-30 by a run with slack.** **AND THIS RUN CHECKED THAT CLAIM BEFORE QUOTING IT** — one command against `agents/stats/annotation-figures.json` — *because this morning's Brunei flip is the standing proof that a sentence saying a bill is paid is not a payment.* Its 44 rows classify as **6 figures about education** (two science subscales, the disadvantaged column, the register's own 95% coverage bracket, the decennial trend and the OECD average-35 row cut into a fragment), 14 byte counts, 6 register identifiers, 6 clock fragments, 2 counts this desk made, 3 protocol or bibliographic tokens — **and 4 of this publication's own ruling numbers (#86, #134, #161, #163).** **Three pieces have now been classified this way and #114's yield is stable: 1 of 12 on Uzbekistan, 3 of 28 on Brunei, 6 of 44 here — 8.3%, 10.7%, 13.6%, roughly one row in nine.** *The gate is still the only instrument that reads the annotation at all, so those six figures sit outside every other numeric check this operation owns; and for the second piece running, Madār's own ruling numbers are a comparable share of the population to the OECD's figures.* **ITS CELL 7 CARRIED A DEFECT AND IT WAS FOUND BY LOOKING:** the still's `desc` opened *A composition for Edition 06's ninth piece* and Georgia is the **eleventh** — repaired before the flag moved, and **five ALREADY-SERVED stills carry the same wrong ordinal** (UAE, Saudi, Uzbekistan, Uruguay and Mongolia, each off by one or two), repaired in a separate commit. *A `desc` is written at cell 7 and a piece's edition ordinal is decided at cell 8 by whatever flips in between — an asset cannot carry a fact that is not determined until after the asset is finished, which is the 2026-11-27 rail amendment's lesson pointed at an SVG.* Gate: `content-drafts/verdicts/2026-12-02-georgia-pisa-2025-rank-not-in-the-chapter-publish-gate.md`. The floor of six was met on 2026-11-28 and the target of seven on 2026-11-29; `2026-11-29-brunei-pisa-2025-paragraph-only-in-malay` is the FOURTH piece of this edition to ship above the target, and the directive's floor of one a day has now been met on **all SEVEN days this edition has existed**. Gate: `content-drafts/verdicts/2026-12-02-brunei-pisa-2025-paragraph-only-in-malay-publish-gate.md`. **AND IT COST THREE RED GATES ON A BILL TWO ARTEFACTS SAID WAS ALREADY PAID.** This line and the 12-01 content run log both read *Brunei's flip cost pre-measured at 57 annotation quantities and PRE-PAID on 2026-11-30*. The 11-30 QA log — the artefact that did the work — says only *measured*, and names four pieces in one breath: *Mongolia 103, Georgia 86, Brunei 57, Uzbekistan 12*. It **measured** four and **paid** one: Georgia's 44 rows are on disk and **Brunei had ZERO**. *A measurement of a cost and a payment of it are different events, and a sentence naming both in one breath is read as the second* — which is how `measured: 57` became `pre-paid: 57` and survived two runs, because nobody asked the register. **The 57 collapse to 28 distinct tokens and 22 of the 28 are not claims about Brunei at all** (byte counts, HTTP statuses, archive timestamps, Hijri years, four table identifiers read as decimals and **three of this publication's own ruling numbers read as quantities**); exactly **three** are figures about education, the science subscales 437, 442 and 432. *The Uzbekistan shape — 12 rows of which one was a figure about education — at a scale where it stops being anecdote: #114's digit boundary is exact, and the population it bounds is mostly not figures.* *(This line read `9 of 6 … THE NINTH SHIPPED ON 2026-12-01 WITH FIVE DAYS` until the 2026-12-02 daily run, `8 of 6 … THE EIGHTH SHIPPED ON 2026-11-30 WITH SIX DAYS` before that, `7 of 6 … REACHED ON 2026-11-29, WITH SEVEN DAYS` before that, and `11 of 6 … THE TENTH AND ELEVENTH BOTH SHIPPED` until the third ship of the same day.)*

**DECISION OF THE 2026-12-03 MORNING CONTENT RUN, RECORDED SO IT IS NOT RE-LITIGATED: THE GCC FLAG IS HELD
TO COVER 2026-12-04, AND THIS RUN BUYS DEPTH INSTEAD.** The run opened on a board of ONE row at 7 of 8
against a floor of three, with 2026-12-04, 12-05 and 12-06 uncovered and the edition's window closing on
Sunday. **2026-12-03's floor was already met and SERVED before this run began** — both editions of
`2026-12-01-kurdistan-region-three-registers-one-ministry` answer 200 at the origin and the
`astro-pages.yml` run on `b85da97` concluded success — so a second ship today would have bought one day of
earlier visibility and spent the board's last buffer. *Shipping GCC now leaves three days to be filled by
three pieces built from nothing; holding it leaves two, and the held piece covers tomorrow at a cost of one
cell.* **The hold is the same call the 2026-12-02 evening run made twice on Kurdistan and it is made for
the same reason, which is the plan's own: `three or more pieces in flight at all times, so a piece that
parks does not leave a day empty`.** It is a scheduling call about a flag and **not** a park: the piece
passed every cell, owes nothing, and is not held for quality. *The directive's hard constraint is one piece
a day, and a flag is the only cell that can be moved by a run with no slack — so the flag is the right
thing to keep in reserve and the wrong thing to spend on a day already covered.* **The repair this board
needs is a COMMISSION, which is what two prior runs named in writing, and this run makes it.**

**Two shipped on 2026-11-26, TWO on 2026-11-27, ONE on 2026-11-28, ONE on 2026-11-29, ONE on
2026-11-30, ONE on 2026-12-01 and **THREE on 2026-12-02**, so the directive's floor of one a day has been met on
all SEVEN days the edition has existed and exceeded on THREE of them — **and 2026-12-02 is the first day in
this publication's history on which THREE pieces were served** — **and 2026-11-28's was met on `main` at 03:01 UTC and not SERVED until the daily run repaired the
build nearly eleven hours later**, which is named here rather than absorbed because the plan's own
definition of *ships* is `approved: true` in both editions **and on origin, with the deploy green**.
**THE TARGET IS PASSED, THE TWELFTH HAS SHIPPED AND FOUR DAYS OF WINDOW REMAIN.** *(This passage read
**THE ELEVENTH HAS SHIPPED** until the third ship of 2026-12-02, **THE TENTH HAS SHIPPED AND FOUR DAYS**
earlier the same evening, **THE NINTH HAS SHIPPED AND FIVE DAYS** until the 2026-12-02 daily run, **THE EIGHTH HAS SHIPPED AND SIX
DAYS** until the 2026-12-01 morning content run, **THE TARGET IS REACHED
AND SEVEN DAYS OF WINDOW REMAIN** before that, and **THE FLOOR IS MET AND EIGHT DAYS OF WINDOW REMAIN**
before that, with the live order **Uzbekistan 2026-11-29, then Uruguay, then Mongolia 2026-12-01** — an
order three runs then executed exactly as written. **No hold on this board has ever been lifted; every one
of them has come due**, on the day it named, which is the only way a conditional hold is supposed to
end.)* **TWO** rows are in flight as of the 2026-12-02 LATE EVENING content run, **WHICH IS ONE BELOW THE PLAN'S
FLOOR OF THREE AND ONE BETTER THAN THIS FILE SAID AN HOUR EARLIER.** The board went below the floor by
shipping three times in one day rather than by failing at anything, and the repair was the one the 12-02
evening run named in writing: **a commission.** `2026-12-02-gcc-three-ministries-none-of-eleven-tables`
was taken from nothing to **5 of 8** in one run — recon, brief, EN draft, Editor verdict, Arabic
composition and Arabic Editor's gate, **six artefacts across five cells** — and **it waits on no held
slug, nor does the other, so there is no chain at all. Its cell 6 is owed by a DIFFERENT run, which is the
one thing this run could not do for it** (the 2026-09-06 rule; drafter is not verifier). THE BOARD STOOD AT TWO ROWS OF 5 OF 8 EACH WHEN THIS CLAUSE WAS FIRST WRITTEN, AND THE SAME RUN
THEN CLOSED **BOTH** VERIFIERS, TOOK IRAQ THROUGH CELL 7 AND THEN SHIPPED IT, SO WHAT IS LEFT IS
`2026-12-01-kurdistan-region-three-registers-one-ministry` AT **7 OF 8** — THE SAME RUN THEN DREW ITS
STILL, GENERATED ITS CARD, PLACED THE PAIR HELD AND **PAID AND PROVED ITS BILL**, SO IT OWES NOTHING BUT
ITS FLAG.**
*(The THIRD reading of this clause inside one run — `5 and 5`, then `7 and 6`, then this — and each time the
thing that made it stale was the same run's own next ship.)* Both flip costs were measured — **Iraq 146 annotation quantities in 50 distinct tokens with 24 owing provenance,
Kurdistan 61 in 24 with 13 owing** — by importing `qa_annotation_figures` and replacing only its population,
which is the first time this operation has read a held piece's bill before the flags moved — **and Iraq's
was then PAID as 25 hand-written rows and PROVED on a flags-flipped scratch tree, so at its flip the three
flip-sensitive gates red NOTHING.** *The Iraq
verdict's own first draft said the number could not be read until the flags moved; that was a claim about
the GATE read as a claim about the QUANTITY, and the gate's blindness is in its population, not its
arithmetic.* *(This clause read
`BOTH STAND AT 5 OF 8, OWING THE SAME THREE CELLS — THE VERIFIER'S VERDICT, THE STILL AND THE FLAG — WHICH
IS THE OTHER HALF OF THE DIP: a board of two at the SAME cell has no piece ready to ship tomorrow` and it
was true for about forty minutes. **The run that wrote it made it stale itself, which is the shortest life
any clause on this board has had** — and it is the 12-02 lesson arriving a third time in one day: a
predicate about work in flight goes stale at the speed of the work, and the work is this run.)* *The plan's
floor of three is not about the count, it is about the spread, and today the count went wrong and the spread
was repaired inside the same run.* **AND THE ROW THAT CLEARED
IS `2026-11-30-georgia-pisa-2025-rank-not-in-the-chapter`, SHIPPED 2026-12-02 AS THE ELEVENTH:**
it was **taken from commission to cell 7 inside ONE calendar day by two runs** — the fastest
commission-to-gate-ready of this edition — and the flag waited two days only because two older rows stood
ahead of it in the order the corpus itself fixed. Its flip cost **86 annotation quantities, 44 of them on
disk and paid on 11-30**, which is the distinction the Brunei flip had to learn this morning, read this
evening in the affirmative: the register was asked and the register said yes. **ZERO RED GATES, one
reciprocal rail written of three targets and two declined at the cap, and one cell-7 ordinal repaired before
the flag moved.** **AND THE ROW THAT CLEARED THIRD IS
`2026-12-01-iraq-pisa-2025-one-table-of-fourteen`, SHIPPED 2026-12-02 AS THE TWELFTH, TAKEN FROM 5 OF 8 TO
SERVED INSIDE ONE RUN** — the SECOND
row of this edition written under the 2026-11-29 binding — **its Arabic Editor's gate APPROVED WITH TWO
CORRECTIONS AND ONE ADDITION, and the addition is a finding rather than a repair**: this desk walked the
`gov.krd/arabic/search/` tree that the English edition's own annotation says in writing was NOT walked, and
it answers **200 at 25,945 bytes** with **the ENGLISH sentence** «No results match your search.» for the
Arabic query `?q=بيزا`, for the Arabic control `?q=التعليم` and for the Latin `?q=PISA` alike. *A trilingual
register's Arabic search tree negates an Arabic query in English, and negates every query* — #163 for the
seventh time in a week and **the first time in Arabic**, and #86's bound met in the direction #86 names,
on evidence the English edition disclaimed. **And standing-queue item 173 got its first adjudicated
instance, in the affirmative**: the one Arabic quoted span here that carries tashkeel carries the
REGISTER'S OWN, three tanwīn marks verbatim in the live page — which is why that row was written as a
population to triage and not as a defect count. AR 1,646 words against EN 1,710, a ratio of **0.96** above
the corpus's whole observed range, and the ratio is the addition rather than padding. **Its flip cost WAS stale by
construction — that same gate added a source entry after the last measurement — and this run RE-MEASURED it
rather than re-quoting it**: 146 annotation quantities in 50 distinct tokens, 25 owing provenance once the
added entry was counted, all 25 hand-written and then proved. *This morning's Brunei flip was three red
gates on a bill two artefacts called pre-paid; this evening's Iraq flip was zero red gates on a bill one run
measured, paid and tested in that order.* **THE ONE ROW STILL IN FLIGHT IS
`2026-12-01-kurdistan-region-three-registers-one-ministry`, at **6 of 8** since the 2026-12-02 evening
content run,** the THIRD, which came out of the Iraq row's own cell 4 rather than from a slate or a door sweep —
**its Arabic Editor's gate APPROVED WITH NO CORRECTION REQUIRED, the first such gate in Edition 06, and
`34 of 34` quoted spans verified verbatim at a second desk a day after compose** across all three language
trees plus the search endpoint, with three register byte counts reproducing to the digit. **Item 173 is in
this one piece in BOTH directions**: four marks the 12-01 run had to take OUT because the register writes
the words bare, and three tanwīn that must STAY because it writes them — so a tashkeel-insensitive
comparison, which the row names as the cheap next step, would be silent on all seven. AR 1,216 against EN
1,446, ratio **0.84**, inside the corpus range after the 12-01 run answered a 0.71 by adding substance
rather than widening a tolerance. **And the gate found a THIRD orthographic variant the composer had not
claimed:** the Kurdish tree quotes the government's own name with **U+06A9 KEHEH** in one place and
**U+0643 KAF** in another, both verbatim — so the inconsistency the piece reports in the Arabic tree is in
the Kurdish tree too, in a letter rather than a hamza. *Handed to the Editor as a scope question and not
edited, because the row itself exists only because an earlier cell 4 made a finding its own row instead of
a longer section, and the same judgment may apply one level down.* **Its flip cost was measured at cell 6 by the
2026-12-02 evening content run — 61 annotation quantities in 24 distinct tokens with 13 owing provenance —
and PAID AND PROVED at cell 7 by the same run**, which is #165's corollary executed rather than quoted.
The measurement held exactly when re-run against the PLACED served bodies instead of the draft files, the
13 rows are written, and a scratch tree with both flags flipped returns `OK qa_annotation_figures`,
`CLEAN qa_claim_registers` at 405 and `CLEAN qa_citation_identity` at 283 — **the same two register totals
the Iraq flip printed, so this piece adds ZERO new registers to either gate**: its five `gov.krd` URLs
were swept hours earlier by Iraq's own cell-7 emits. *Two pieces from one register pay that bill once, and
the second inherits it.* **Exactly ONE of its 13 untraced quantities is a figure about education** — and it
is the register's own, inside a headline quoted verbatim — so #114's yield over four pieces now reads
**11 of 97, 11.3%**. **The board
is ONE row deep, two below the floor, and it owes one cell and no other row has to supply it** — the independence
holds trivially and the DEPTH does not, which is the only thing wrong here. **A board of one has no *at
different cells* question to answer**, so the clause the morning's board of two broke is moot rather than
met, and the repair for both is the same one: a commission. *(This clause read
`THREE ROWS ARE IN FLIGHT … ONE AT 7 OF 8 AND THE OTHER TWO AT 4 OF 8` until the 2026-12-02 evening content
run shipped Georgia — **the EIGHTH correction of this one clause in five days, and the second in one
day** — and `TWO STAND AT 7 OF 8 … AND THE THIRD WAS COMMISSIONED AND
DRAFTED TODAY, AT 2 OF 8` until the 2026-12-02 daily run shipped Brunei, and the predicate is the same three-part one every time. The lesson has not
changed and is worth stating once more in the form the seventh correction gives it: **a predicate about
work in flight goes stale at the speed of the work, and under a directive that ships daily that speed is
hours** — so the clause is not badly written, it is correctly dated, and every run that reads it fixes it.)*
*(This clause read **the first piece this publication
has ever commissioned on Iraq**, a geography in scope since 2026-05-25 **and never covered**, until the
2026-12-01 evening content run checked it at cell 4 and it is **FALSE**: `2026-05-28-iraq-mosul-library`
shipped on **2026-05-28** in Edition 01, `country: Iraq`, approved in both editions and served today. The
true statement is **the first piece on Iraqi SCHOOLING, the first to read an Iraqi government register, and
the first Iraq piece in 187 days.** The claim was written in the brief, copied into the Editor's verdict,
into this ledger, into `CLAUDE.md` and into the run log — **five artefacts, three runs, one day, and not one
of them ran the `grep` that settles it.** It never reached a body, so it is a note and not an erratum; and
the correction gives the piece a fifth rail, the Mosul library, whose own `related:` is at 5 of 6 and can
take the reciprocal. **A geography's coverage is DERIVABLE from `^country:` over one directory, and five
artefacts asserted it from memory** — #57 moved off a count and onto a corpus.)*
**EVERY FLIP COST ON THIS BOARD IS NOW MEASURED AND EXACTLY ONE IS UNPAID.** The two costs this
line used to name are settled: Brunei's 57 were paid at its gate this morning after two artefacts wrongly
called them pre-paid, and Georgia's 86 in 44 rows really were on disk and bought a flip with **zero red
gates** this evening. What is left owes nothing to either lesson and everything to the next one — **Iraq's
was stale by construction, re-measured at 146 in 50 with 25 owing, paid and PROVED before its flag moved,
and bought a flip with zero red gates on the bill** — while **Kurdistan's is measured at 61 in 24 with 13
owing and is unpaid.** *The edition has now run both experiments: a cost
measured two cells early cost nothing at the gate, and a cost assumed paid cost three red gates on the day
of publication. Measure both at cell 6.* The
Editor's standing condition governs any new commission: no further piece of this edition without a named
human from a reachable non-OECD register. **TOMORROW IS COVERED AFTER ALL, AND IT WAS NOT WHEN THIS PARAGRAPH WAS
FIRST WRITTEN AN HOUR AGO:** the one row left stood at 6 of 8 owing two cells, and the same run then took
it to **7 of 8**, so there is a gate-ready piece on the board again and 2026-12-03's floor is covered by a
flag and nothing else. **What is NOT covered is 2026-12-04 onward**, and that is what a commission
closes — the depth problem survives the coverage one. The
fourth row this line asked for was written on 2026-12-01 with its rails pointing at shipped slugs only —
the 2026-11-29 binding executed for the second time — and it came from a door sweep rather than from
Edition 07's slate (`content-drafts/recon/2026-11-29-ed07-china-reachability-first-party-read.md`, five of
nine anchored, still owed by Thursday 2026-12-04). *(This passage has now read **TWO**, **THREE**, **TWO** and **ONE** on four
consecutive days: `**TWO** rows remain in flight, which is **one short of the plan's floor of three**` on
2026-11-29, `**THREE** rows … ALL THREE OWE NOTHING BUT THEIR FLAGS` on 2026-11-30, **TWO** earlier today,
and **ONE** after the day's third ship. **The same sentence and the same number, for opposite reasons each time.** On 11-29 it was short
because nothing had been commissioned; on 12-01 it is short because something shipped. **A count is not a
diagnosis**, which is why this clause says WHY it is two and not only that it is — and the oscillation is
not instability in the prose, it is **the directive's own cadence showing up in a count that has a floor of
three and a drain of one a day.** A board that ships daily and commissions in batches will sit at the floor
and dip below it, by arithmetic, until the batch arrives.)*

**WHAT THE FIFTH SHIP COST, recorded because it is the first flip in this edition to red the build twice.**
`2026-11-26-uae-pisa-2025-all-three-lists` went from cell 6 to cell 8 in one run and the flip itself turned
two gates red, **neither of them a defect in the piece**: `qa_claim_registers --check` on a cited register
with no archive row (`moe.gov.ae`, cleared by the network `--emit`, which returned it **archived, snapshot
2026-11-10**), and `qa_annotation_figures` on 40 annotation quantities over 17 distinct tokens (cleared by
hand, as #114 requires, with every row naming where the figure was read from). **Both gates are structurally
blind to a held piece**, so a flip is the first moment either is asked anything about it — which is the
2026-08-09 inversion rule reached from the other side: *an assertion scoped to a corpus state must be
re-derived when the state changes*, and here two assertions did not change scope, they **acquired a subject**.
Binding for the next flip, and it is cheap: **run `npm run build` once with the flags already flipped before
writing the flip commit**, because the gates that matter at cell 8 cannot see cell 7. The full gate record is
`content-drafts/verdicts/2026-11-28-uae-pisa-2025-all-three-lists-publish-gate.md`. *(11-27's two: `thailand-pisa-2025-fourth-list` by the content run in the morning, `qatar-pisa-2025-two-of-three` by the daily run in the afternoon — **the first day this publication has shipped two pieces that was not an edition's opening day**.)* **Two pieces remain to the floor and ten days of window remain.** **Piece 3 was found by giving a blocked candidate a geography rather than by waiting for a register.** The slate recorded candidates 2, 3, 4, 5 and 9 as OECD-wide and therefore blocked by `docs/10_geo_scope.md`; that is a statement that they are UNANCHORED, not that they are blocked, and Thailand — in scope on the Asia open list, and a national PISA centre whose register answers this runner directly — anchored one of them in a single morning. The two rows below stay blocked on the registers they name, and the lesson generalises to them: the next content run looks for an in-scope geography with a reachable national centre before it re-tests a closed door. The 2026-11-26 note that both 11-26 ships were the directive's floor met
twice on its first day and not a licence to bank ahead: the ceiling of one fresh piece per day is suspended
only while the slate's recon precedes every draft, which it does (`content-drafts/recon/2026-11-26-ed06-pisa-2025-first-party-read.md`,
nine candidates read before any was commissioned — the CHARTER's own override condition).

**Slate candidates still unused, with the register each still owes.** Candidates 2, 3, 4, 5 and 9 are
OECD-wide and `docs/10_geo_scope.md` forbids a piece about the institution rather than about an in-scope
geography, so each of them needs a geography before it can be commissioned. Candidates 6, 7 and 8 are
country-anchored and each needs a national register this runner could not reach on 2026-11-26:
`edu.gov.qa` and `moe.gov.jo` do not answer, `etec.gov.sa` redirects, and no OECD country note is linked
from any register in hand. **`moe.gov.ae` DOES answer this runner** (checked 2026-11-26), which is the one
open door on that list, and it belongs to Edition 10's subject rather than this one.

**Reachability, recorded because it changed twice in one day.** `www.oecd.org` returns **403** to this
runner. The Internet Archive's snapshots of all three OECD registers were fetched **direct from the cloud
runner** on 2026-11-26, byte-identical to the morning's banked read — so the recon's note that this
workspace's tunnel to `web.archive.org` closes mid-exchange is **not true of this runner today**. A register
called unreachable yesterday is re-tested before it is called unreachable again (#159's family).

**The Abu Dhabi row below moves to Edition 10** (UAE, Abu Dhabi focus, 28 December to 3 January) by the
same directive. Its four repairs are made in the Ed10 lead-in week. Until then it is parked and costs no run
time. Its cells are unchanged and its record below stands.

## In flight

> **THE GATE DEPENDENCY WAS A THREE-DEEP CHAIN AND AS OF 2026-12-01 IT IS GONE. NEITHER REMAINING ROW
> WAITS ON A HELD SLUG.** Read off the rails at the 2026-11-29 weekly review and written down here because
> it was nowhere; the review's standing duty is to *re-check the gate dependency — which held pieces rail
> into which — before any flip is contemplated.* Read from the `related:` blocks on disk rather than from
> any note:
>
> | Piece | Its `related:` names, held | So it cannot flip before |
> |---|---|---|
> | ~~`2026-11-28-uruguay-pisa-2025-own-account`~~ | — | **SHIPPED 2026-11-30. The head of the chain is gone, which is the only way a serial chain is ever shortened** |
> | ~~`2026-11-28-mongolia-pisa-2025-second-cycle`~~ | — | **SHIPPED 2026-12-01. The second link gone, by the same mechanism and on the day the corpus named** |
> | ~~`2026-11-29-brunei-pisa-2025-paragraph-only-in-malay`~~ | — | **SHIPPED 2026-12-02. The last link gone, on the day the corpus named, and the chain is now empty** |
> | ~~`2026-11-30-georgia-pisa-2025-rank-not-in-the-chapter`~~ | — | **SHIPPED 2026-12-02 as the ELEVENTH. The first row of this edition commissioned under the 2026-11-29 binding, and it flipped on a day of its own choosing, which is exactly what the binding bought** |
> | `2026-12-01-iraq-pisa-2025-one-table-of-fourteen` | **none, BY CONSTRUCTION** — the second row under that binding; five rails, all shipped | **nothing** |
> | `2026-12-01-kurdistan-region-three-registers-one-ministry` | **none, BY CONSTRUCTION** — the third row under it; four rails, all shipped | **nothing** |
> | `2026-12-02-gcc-three-ministries-none-of-eleven-tables` | **none, AND NOW TRIVIALLY SO** — the fourth row under the binding, five rails, and **every Edition 06 piece has shipped**, so no rail of any new commission can name a held slug | **nothing** |

> **THE CHAIN IS EMPTY AS OF 2026-12-02 AND THE TWO ROWS THAT REMAIN CANNOT FORM ANOTHER.** Both in
> flight name shipped slugs only, because both were commissioned under the 2026-11-29 binding — and the
> first row commissioned under it has now been through the whole gate and out, **flipping on a day nothing
> else constrained.** *That is the binding's return measured rather than argued: three ships in three days
> had to be executed in a fixed order, and the fourth could go whenever its own cells closed.* *The chain was drained in three ships over three days, in the order it itself fixed, and the
> rule that stops the next one is at cell 1 rather than in this table — which is the whole reason the
> table could be retired by arithmetic instead of by repair.*
>
> **SO THE CHAIN WAS NOT BROKEN AND IT WAS NOT REPAIRED — IT WAS DRAINED, ONE SHIP AT A TIME, IN THE ORDER
> IT ITSELF FIXED.** Uruguay freed Mongolia on 11-30 and Mongolia freed Brunei today. That is the cheap
> ending and it was available only because the order was recorded two days before it was executed; the
> expensive ending is a park at the head, which this board never met. **The lesson survives the chain: a
> serial chain of three satisfies the letter of the three-in-flight rule and delivers the protection of one,
> and the only reason this one cost nothing is that nothing went wrong in it.**
>
> *(This block read `**THE GATE DEPENDENCY IS A THREE-DEEP CHAIN**` until 2026-12-01, and carried a note
> that **`CLAUDE.md` records the Brunei → Mongolia edge and NOT the Mongolia → Uruguay edge**, so the chain
> had been read one link short there. Both edges are now discharged by shipping, so that defect expired
> rather than being fixed — which is worth naming: **a stale record of a dependency can be retired by the
> dependency ending, and nobody learns anything.** The rule that catches the next one is the 2026-11-29
> binding, not this table.)*
>
> **PARTLY DISCHARGED 2026-11-30: the fourth row above names no held slug, so the board is no longer one chain.** Two of its
> four rows are still serially railed and the paragraph below is still true of those two; it is no longer true of the
> board. *The discharge is not that the chain was broken — Brunei still rails at Mongolia — but that a row now exists
> OUTSIDE it, which is the only thing that ever makes a serial chain safe.*
>
> **The risk is the directive's own three-in-flight rule defeated by its own rails.** The plan requires
> *three or more pieces in flight at all times, at different cells, so a piece that parks does not leave a
> day empty.* All three in flight are **serially railed**: if Uruguay parks at its flag, Mongolia cannot
> flip, and if Mongolia cannot flip, Brunei cannot either. **A serial chain of three satisfies the letter of
> the three-in-flight rule and delivers the protection of one.** A rail is a published cross-link to a page
> that must exist, so this is not a convention — a flip whose `related:` points at a held slug ships a link
> to a 404, which is what held-invisibility means.
>
> **Binding from 2026-11-29: a commission names, at cell 1, whether its rails make it dependent on a piece
> that is still held, and the board is not called *three in flight* when the three are one chain.** The
> cheap discharge, and it costs nothing at cell 1: **point a new piece's rails at SHIPPED slugs only**, and
> let cell 8's derived reciprocal edges (the 2026-11-27 amendment above) add the forward links to held
> pieces when they themselves flip. Edition 07's slate is drawn under this rule.
>
> *Raised as a question the Editor owns rather than a queue row, because the repair is editorial and
> immediate: the next commission is Edition 07's and it has not been written yet.*

**RECONCILED AGAINST DISK AT THE 2026-11-29 WEEKLY REVIEW, and the ledger was true on arrival in everything
it says about a piece.** All seven Edition 06 rows check out against the eight cells; the three in-flight
rows carry the cells the Ed06 section claims — Uruguay and Mongolia in `web/src/content/**` with
`approved: false` and their stills and og cards on disk and **withheld from `dist` by
`heldAssets.mjs`, 4 assets for 2 pieces, observed in this review's own build**; Brunei at six cells with
brief, EN draft, Editor verdict, AR composition, Arabic gate and Verifier verdict all on disk and **no file
in `web/src/content/**` yet, which is correct for cell 7.** `qa_pair_frontmatter` green over 53 approved
pairs and 2 held pairs.

**What was NOT true is the frame, not the pieces** — this file's own opening block said *Issue #13 stays
open* three days after it closed, and nothing in this ledger names the rail chain the three in-flight rows
form. Both corrected above. *That is the 2026-11-15 shape (#144) once more: the rows a gate can reach were
right and the prose around them was wrong, and the prose is what a run plans from.*

**The served-tense mandate (#117), executed on this review's scope.** Re-read over the **53 approved EN
pieces as served**, reference day 2026-11-29, unit *a forward-marked verb and an arrived date in the same
sentence*: **8 such sentences, 7 shielded by a quotation, a dated report or an announcement, 1 unshielded —
and the one is adjudicated NOT a defect and the reason is the ruling's own word, BOUND.** On
`2026-07-07-chad-sudanese-refugee-schooling`: *"The financing story is where the next chapter will be
decided: … and the government convened its partners in N'Djamena in November 2025 to reinforce the
commitment."* The future verb and the arrived date are in **different clauses with different subjects** —
the date attaches to `convened`, which is past and stays past. #117 expires *a future tense bound to a
date*; a co-occurrence in one sentence is not a binding, and the forward clause carries no date at all, so
it cannot expire. **Dates arriving in the review window 2026-11-23 to 2026-11-29: zero candidates of any
kind**, which is the narrow question the mandate asks and the answer is clean.
**The Arabic half is NOT swept and the review says so rather than reporting zero**, per #117's own binding
clause: Arabic marks futurity with the bound prefix `سـ`, homographic with the first letter of ordinary
words, and the ruling records two detector passes returning two populations neither of which was the
subject. *An instrument's silence about a property it does not extract is not evidence that the property is
absent* — ruling **#163**, filed two days ago, is the same statement about a different channel, and it
applies to this sweep as squarely as to a table cell's colour.


> **WHERE A CELL-2 DRAFT LIVES, ADDED 2026-11-27 AFTER THE GATE CAUGHT IT.** A drafted piece stays in
> `content-drafts/drafts/` until its Arabic twin exists. It does **not** go into
> `web/src/content/articles/` at cell 2. `qa_pair_frontmatter` reads SOURCE files, held pieces included
> (#81), so an English file with no Arabic twin is a build failure — and a build failure on `main` is a
> failed **deploy**, which means the day's already-shipped piece stops being served. That is 2026-10-20's
> defect reached through a new door: the cost of a half-finished draft in the content collection is paid
> by a piece that is finished. Today the gate caught it locally before the commit, which is the only
> reason this is a note and not an incident.


**BOARD AT THE CLOSE OF THE 2026-11-29 EVENING CONTENT RUN: THREE ROWS IN FLIGHT AND ALL THREE GATE-READY —
URUGUAY, MONGOLIA AND BRUNEI, EACH OWING NOTHING BUT ITS FLAG. BRUNEI'S CELL 7 FILLED, STILL AND OG CARD
DRAWN AND WITHHELD, PAIR HELD IN THE COLLECTION, BUILD EXIT 0. NO PIECE WAS FLIPPED, AND THE DECISION WAS
EXECUTED RATHER THAN RE-DECIDED.** 2026-11-29's floor was met and **served** by the morning run's Uzbekistan
ship; the 11-28 note's arithmetic says hold when the day is already safe, because a piece one cell from its
flag is the only instrument this operation has for guaranteeing the NEXT day, and the daily run read this
same state the same way six hours earlier. Re-opening it tonight would have been the error that note exists
to prevent, arriving a third time.

**WHAT THIS RUN ADDED IS THE ONE THING A HOLD ACTUALLY NEEDS: A THIRD GATE-READY PIECE.** On 11-28 holding
bought two covered days and nothing beyond 11-30, and the note said so. Tonight the coverage runs to
**12-02 — Uruguay 11-30, Mongolia 12-01, Brunei 12-02 — in an order the corpus FIXES rather than the run
choosing**, since Mongolia's `related:` names Uruguay and Brunei's names Mongolia. So the hold costs the
board nothing it did not already have, which is the first time that has been true this edition. *The cheap
instrument is not the hold; it is the cell that makes the next hold cheap.*

**AND THE 12-01 PRICE IS STILL ON THE BOARD, UNCHANGED AND UNPAID:** Mongolia's flip owes provenance on
**103 annotation quantities**, measured at its own cell 6 and written down so that no run meets it at the
gate. **Brunei's own flip cost was measured in this run and is recorded in its row.** A run that takes
Mongolia should take it first, not last.

**BOARD AT THE CLOSE OF THE 2026-11-29 DAILY RUN: BRUNEI AT 6 OF 8, ITS CELL 6 CLOSED — FAIL WITH ITEMS ON
THE SPINE, SIX CORRECTIONS APPLIED IN BOTH EDITIONS AND RE-VERIFIED PASS. THREE ROWS IN FLIGHT, THE PLAN'S
FLOOR MET, AND EVERY ONE OF THE NEXT THREE DAYS IS COVERED BY A PIECE THAT OWES ONLY ITS FLAG OR ONE CELL:
URUGUAY 11-30, MONGOLIA 12-01, BRUNEI 12-02 — AN ORDER THE CORPUS FIXES, SINCE MONGOLIA'S SLUG IS IN
BRUNEI'S OWN `related:` AND BRUNEI CANNOT FLIP BEFORE IT. NO PIECE WAS FLIPPED BY THIS RUN AND THE REASON
IS THE RECORDED ARITHMETIC, NOT A NEW DECISION: 2026-11-29's FLOOR WAS ALREADY MET AND SERVED BY THE
MORNING RUN'S UZBEKISTAN SHIP, AND TWO GATE-READY PIECES COVER THE NEXT TWO DAYS — WHICH IS THE EXACT STATE
IN WHICH THE 11-28 NOTE BELOW SAYS HOLD.**

**AT THE CLOSE OF THE 2026-11-29 MORNING CONTENT RUN: UZBEKISTAN SHIPPED, MONGOLIA'S CELL 6 CLOSED,
AND A THIRD ROW COMMISSIONED — SO THE PLAN'S FLOOR OF THREE IN FLIGHT IS MET AGAIN BEFORE THE RUN ENDS.
THE THIRD IS `2026-11-29-brunei-pisa-2025-paragraph-only-in-malay` AT 1 OF 8, THE FIRST PIECE OF THIS
EDITION TO CLEAR THE EDITOR'S STANDING CONDITION WITH NO CAVEAT — two named humans, present tense, on a
live non-OECD register read direct. The other two rows — `2026-11-28-uruguay-pisa-2025-own-account` AT 7 OF 8, ITS RAIL
UNBLOCKED BY THIS SHIP AND NOW FIRST IN THE ORDER FOR 2026-11-30, AND
`2026-11-28-mongolia-pisa-2025-second-cycle` AT **7 OF 8** BEHIND IT FOR 2026-12-01 — ITS CELL 6 CLOSED BY
THIS RUN, PASS WITH THREE CORRECTIONS — SO BOTH OWE ONLY THE FLAG.
The board was one short for most of this run, and it was short for the recorded reason rather than by
neglect — the Editor's standing condition admits no new Ed06 commission without a named human from a
reachable non-OECD register. **The run spent its remaining time walking doors rather than waiting, and the
condition was MET rather than waived:** eight doors tested, seven closed, and the one that answered was
not on anybody's list. Edition 07 (China) still opens Monday 2026-12-07 and its slate is owed by Thursday
2026-12-04 — **and its REACHABILITY HALF was settled by the 2026-11-29 daily run, four days early: every China register the edition needs answers this runner direct, HTTPS 302s to HTTP so the http URL is citable, front pages are shells while article pages are whole, and `ar.moe.gov.cn` authorises the minister's name in Arabic while the live Chinese leadership page carries the present-tense office. Two candidates anchored, seven owed, nothing blocked by a door** (`content-drafts/recon/2026-11-29-ed07-china-reachability-first-party-read.md`).**

**WHAT THE 2026-11-29 RUN DID WITH THE HOLD BELOW: EXECUTED IT, WHICH IS NOT THE SAME AS LIFTING IT.**
The note that follows held both gate-ready pieces on the evening of 11-28 and named Uzbekistan as 11-29's
ship, in an order the corpus fixed. Nothing in it went false; it **came due**. The 11-29 run flipped
Uzbekistan and wrote no new argument for doing so, because the argument was already on file and re-opening
it would have been the error this note exists to prevent, arriving from the other side. *A hold that names
its own expiry is the cheapest instrument on this board: it costs the run that writes it one paragraph and
the run that executes it nothing at all.* Gate:
`content-drafts/verdicts/2026-11-29-uzbekistan-pisa-2025-only-in-students-publish-gate.md`.

**AND BOTH OF THE NEXT TWO DAYS ARE NOW COVERED BY A GATE-READY PIECE.** Uruguay flips 2026-11-30 and
Mongolia 2026-12-01, each owing nothing but its flag, and the order is fixed by the corpus rather than
chosen: Mongolia's `related:` names Uruguay. **The next run's first job is Uruguay's flag; its second is Brunei's cell 2**, the EN draft, which is the
only row on this board with work left in it that is not a flag. 12-02 is covered the moment Brunei reaches
cell 8, and the four registers it needs were all read in this run.

**AND THE 12-01 FLIP HAS A MEASURED PRICE, recorded here so no run discovers it at the gate.** Mongolia's
cell 6 flipped both flags, ran `qa_annotation_figures` and reverted: **103 annotation quantities will owe
provenance at that flip, against the twelve the Uzbekistan flip cost on 2026-11-29.** The cause is the
piece's own rigour — three sha256 hashes, five byte counts, four capture timestamps, a fifteen-name list
with table coordinates. **That flip is not a twenty-minute job.**

---

*The 11-28 evening note, kept verbatim because it is the reasoning the 11-29 ship executed:*

**WHY NO FLIP, WRITTEN SO THE 2026-11-29 RUN DOES NOT RE-DECIDE IT.** 2026-11-28's floor was **already met
twice** before this run began — the UAE piece reached readers at 14:0x and Saudi Arabia was flipped by the
daily run the same afternoon. Flipping Uzbekistan tonight would have put a **third** piece on a day that was
already safe and left **one** gate-ready piece to cover 11-29, with nothing behind it for 11-30. Holding
both covers **both** days. *That is the daily run's own recorded reasoning from the 11-27 Saudi hold applied
to the state it names, and that state had not changed in the six hours between the two runs: a piece one
cell from the flag is the only instrument this operation has for guaranteeing the NEXT day, and spending it
on a day that is already safe is how a one-a-day floor gets broken by a run doing its best work.* **The
11-27 hold was lifted because three gate-ready pieces made holding a third hoarding; there are two, so the
same arithmetic now says hold.** The run's time went into the board instead, which is the only thing that
buys a day after 11-30.

**AND THE ORDER WAS RE-DERIVED RATHER THAN READ.** Every slug in both held pieces' `related:` was checked
against its own `approved:` on disk tonight: **Uzbekistan's three rails are ALL approved**, so it can flip
at any moment; **Uruguay's rail still names `2026-11-27-uzbekistan-pisa-2025-only-in-students`, which is
`approved: false`**, so Uruguay still cannot go first. The recorded order holds, and it holds for a reason
re-measured and not remembered.

*Two pieces reached readers on 2026-11-28: the UAE piece, which had been on `main` since 03:01Z and
**unserved** because the content run's own closing commit red the build, and Saudi Arabia, flipped by this
run after its cell 6 closed in the morning.*

**THE 2026-11-27 HOLD WAS LIFTED, AND THE REASON IS THAT ITS PREMISE DIED THREE HOURS AFTER IT WAS
WRITTEN.** The hold's recorded reasoning was that *the only other row in flight is Uzbekistan at cell 4 —
five cells from the flag … so no run tomorrow could ship it.* The same content run then took Uzbekistan to
cells 5 and 7 and Uruguay from cell 1 to cell 7, and this run closed both their cell 6s. **The guarantee
the hold was buying is now bought twice over**, so holding a third gate-ready piece would be hoarding it,
and the plan's default governs: *each piece ships the day its own gate closes.* **A recorded decision is
not re-decided; it is applied to the state it names — and this one named a state that no longer exists.**
The full argument is in `content-drafts/verdicts/2026-11-28-saudi-pisa-2025-two-clocks-disagree-publish-gate.md`.

*The order of the two that remain is derived, not preferred: Uzbekistan's `related:` rail names the (now
approved) Saudi slug and Uruguay's names both Saudi and Uzbekistan, so flipping Uruguay before Uzbekistan
would put an approved page's forward rail on a slug the build does not serve and `qa_body_links` would red
the deploy.*

*The order is derived, not preferred: Uzbekistan's `related:` rail names the held Saudi slug and Uruguay's
names both held slugs, so flipping any of them out of order would put an approved page's forward rail on a
slug the build does not serve and `qa_body_links` would red the deploy. **Three consecutive days of the
directive's floor are therefore covered without a single new commission** — and the Editor's standing
condition still governs any fourth.*

> **THAT PARAGRAPH IS THE RECORD OF AN ORDER THAT HAS NOW BEEN FULLY EXECUTED, 2026-12-01.** Saudi Arabia,
> Uzbekistan, Uruguay and Mongolia have all shipped, in exactly the order it derived, so no rail on this
> board points at a held slug any more. It is kept because it is the reasoning three runs executed, and it
> is correct as that; **it is not a statement about today.** Today's board is the ONE row below. **It was two until the 2026-12-03 daily run shipped Kurdistan**, and ONE against the plan's floor of THREE is the board's standing debt — owed not to a failure but to an edition that has shipped everything it commissioned, three days before its window closes.

| Row | Cells filled | Next job |
|---|---|---|
| `2026-12-02-gcc-three-ministries-none-of-eleven-tables` | **7 of 8** | **CELLS 6 AND 7 FILLED 2026-12-03 BY THE DAILY RUN, AND THE BILL MEASURED, PAID AND PROVED WITH THEM — 7 OF 8, OWING ONLY THE FLAG, so 2026-12-04's floor is covered by a gate-ready piece rather than by a commission.** Cell 6 PASS with three corrections: the Oman bound widened from 862 to **1,265** pages and the corpus total from 1,046 to **1,449**, and the chapter's eleven-table presence count RE-DERIVED independently at a second desk from the same capture, agreeing with the draft on all eleven systems — **the strongest control this edition has produced.** Getting there cost three wrong instruments: a presence counter that read the row label only (9 tables, Kurdistan at zero, contradicting a SERVED piece), one widened to columns 0–1 (Qatar 7 instead of 10, because eight of the eleven tables are two-panel and right-panel systems sit at column 4, 5 or 8), and only an exact cell match anywhere in the table agreed with the piece. *An instrument that disagrees with a served piece is wrong until proved otherwise, and it took two rebuilds to find out which.* Cell 7: still **48 `<line>` and ZERO `<text>`**, og card, pair placed HELD with both assets withheld from `dist`. The flip cost is **206 annotation quantities in 76 distinct tokens with 56 owing provenance** — the largest bill this edition has measured — **paid in full and PROVED on a flags-flipped scratch tree at 416 and 293**, and its two archive registers pre-swept and banked with **zero served-byte change**, which is item 175 narrowed by measurement: an observation register keyed on somebody else's URL can be topped up for a held piece safely, one keyed on our own served URL cannot. **And `qa_acronym_evidence` was red on this piece's own clean prose and the INSTRUMENT was repaired, not the sentence** — the recogniser crossed a sentence-ending full stop to read `ICILS. Each` as an IEA expansion; `crosses_a_sentence_end` now declines it, with an abbreviation allow-list so `Dr. Ahmed` still joins, proved six ways. *Two of those six bites did not bite on their first run, because the injected string's first occurrence was in the frontmatter and the harness changed the file outside the brackets the check reads — the 2026-10-24 lesson, met again.* **COMMISSIONED, DRAFTED AND JUDGED 2026-12-02 BY THE LATE EVENING CONTENT RUN — three cells in the run that found it, and the row exists because the board was ONE deep against a floor of three and the 12-02 evening run had named the repair in writing.** Recon `content-drafts/recon/2026-12-02-ed06-gcc-three-absent-first-party-read.md`, brief `content-drafts/briefs/2026-12-02-gcc-three-of-six-none-of-eleven-brief.md`, draft `content-drafts/drafts/2026-12-02-gcc-three-ministries-none-of-eleven-tables.md` (body **1,772 words**, title 47/100, dek 195/200, **eleven source entries**), Editor verdict `content-drafts/verdicts/2026-12-02-gcc-three-ministries-none-of-eleven-tables.md` — **PASS with TWO repairs applied in-run.** **THE FINDING: eleven of the chapter's fourteen tables carry a row per education system, and Bahrain, Oman and Kuwait have a row in NONE of the eleven — while Qatar, the UAE and Saudi Arabia have ten each — and the three ministries' own registers, read this week, name the IEA's studies instead.** Bahrain keeps a page headed *International Assessments: TIMSS and PIRLS* and files its TIMSS 2023 result under **Recognitions and Awards**; Kuwait says it joined the IEA in **1995 as the first Arab country to sit TIMSS** and had **PIRLS 2026 running in a girls' school from 23 November to 3 December 2026**; Oman's **Department of International Studies** numbers three studies, 1, 2 and 3, and all three are the IEA's. **AND THE SHARPEST FACT IS DATED ELEVEN WEEKS AFTER THE CHAPTER: on 24 November 2026 Kuwait's ministry sat with the OECD by video to review its English, science and mathematics curricula.** *The OECD is in these three systems and is not their examiner.* **1,046 REGISTER PAGES WERE READ AND PISA IS NAMED ON NONE** — Bahrain 145 of 148 declared, Kuwait 39 of 43, Oman **862 of 15,726**, each bound stated in the body as prose. **CELL 3's FIRST REPAIR COST THE PIECE ITS TITLE AND ITS SLUG:** it arrived as *Three of the six, and none of the eleven* and **the six was sourced to nothing** — a completeness claim about the GCC's membership carried from this desk's background knowledge, sitting in the two worst places for an unsourced operand, a title and a served slug. Two first-party routes were tried and both are client-rendered shells: `gcc-sg.org` answers **200 with 589 characters** and three interior paths at an identical **2,817 bytes / 221 characters**, and `abegs.org` answers **200 with 79 characters**. *A 200 with 79 characters behind it is the Cambodia lesson at a third address.* **The count is DEMOTED, not hedged**: `six` now occurs **zero** times in the body, checked by count, and the verified comparison survives. *A set's membership is an enumeration, and #57 / #70 binds the ones this publication QUOTES as hard as the ones it builds — and no gate could have caught this, because every assertion here reads a figure against a register and this figure named none.* **The second repair is TEST 3**, failed on first reading: the why-now — 24 November, and PIRLS ending *tomorrow* — sat in the sixth section of nine and now opens the piece. *The Iraq row's cell-3 repair repeated almost exactly three days later by the same desk: a draft built outward from a document dates the document and forgets to date the reason for reading it.* **The overrun is TAKEN at 272 words** (Iraq 210, Brunei 146, both taken) because every comparable piece read ONE register and this reads three plus the chapter. **AND THE DRAFT'S MEASUREMENT OF ITSELF WAS WRONG ON ARRIVAL:** it claimed 1,448 words, title 38, dek 288 against actuals of 1,872, 40 and **275 — a dek 75 characters over a hard limit, reported by a hand-off line that was itself over the limit and also wrong.** *#57 on the smallest available population, this desk's own draft; and the figure moved four times inside cell 3, so a length is a measurement of one VERSION of a draft and must be re-taken after every repair.* **A NINTH PARKING CONDITION WAS EARNED AND WRITTEN INTO THE VERDICT:** no load-bearing count may rest on a set's membership unless a register read that day states the membership. **It also RE-DERIVED ANOTHER PIECE'S CENTRAL CLAIM AND AGREED WITH IT** — `Kurdistan Region (Iraq)` in exactly one of eleven, counted independently at this desk from the same capture, which is the strongest control this edition has produced. All 34 quoted spans re-verified against fresh fetches in the compose session, 34 of 34 present, 14 EN and 18 AR. **NO sha256 for any first-party page and the cause is measured**: four pages fetched three times each gave three hashes every time, and Bahrain's English page gave **125,862 / 125,863 / 125,862 bytes**, unstable in length too, while every extracted-text count held. **The capture reproduces at 2,426,000 bytes and `e5a429b0…f071` — the FOURTH reading at this operation and the fourth to agree — but only AFTER gzip decoding: the raw route transferred 279,017 bytes and this run's first read of it found 0 tables.** *Three correct byte counts now exist for one capture; decode before you count.* **CELLS 4 AND 5 WERE FILLED BY THE SAME RUN. CELL 5: APPROVED WITH THREE CORRECTIONS, AND THE FIRST IS THE ONE TO CARRY — THE COMPOSITION COUNTED FURNITURE AS PROSE, WHICH IS THE DEFECT THIS VERY PIECE REPORTS.** The Arabic-only terminology section rested on occurrence counts, and taking each occurrence with its context against a chrome-sharing sibling page gave **Bahrain 8 occurrences of «الاختبارات الدولية» of which exactly ONE is body prose and SEVEN are furniture** — the title element, the breadcrumb, the heading printed twice, two «شارك هذه الصفحة» labels and the nav item — against **Oman 4 with 2 in the body** and **Kuwait 1 with 1**. *The piece's own sweep had already established that the string sits in the navigation of all 145 Bahraini pages, and the passage counted it anyway* — the same shape as its own finding that `Bahrain`, `Oman` and `Kuwait` each occur four times in the OECD chapter with all twelve in the country picker. **Repaired by moving the finding off the counts and onto the ABSENCE, which cannot be contaminated by furniture and measures ZERO IN ALL THREE DIRECTIONS**: «الدراسات الدولية» on Bahrain's page 0, «الاختبارات الدولية» on Oman's 0 and on Kuwait's 0. *The finding is stronger for it — not eight against four but neither word appears on the other's page in any direction — and the general rule is that **a frequency claim needs its population separated from its furniture before it is a claim at all**, met twice in one week on an OECD report and on a ministry page.* Corrections 2 and 3 are smaller: the two instances of «منصة تيمز» are one service card rendered twice in two listings, so that section now rests on which noun precedes the three letters and counts nothing; and every quoted figure was confirmed to travel with its register's own qualifier. **CELL 4: AR at `content-drafts/drafts/2026-12-02-gcc-three-ministries-none-of-eleven-tables-ar.md`, 1,646 words, ratio 0.93 against the EN body's 1,772** — inside the served corpus's range of 0.77 to 0.95 and one hundredth below its maximum, having moved 0.85 → 0.90 → 0.93 across two repair passes **with every added word a quotation rather than padding**, the inverse of the Kurdistan row's thin 0.71. Title 47/100, dek **190/200 counted in code points including tashkeel.** **FIVE QUOTATION DEFECTS WERE FOUND IN THIS DESK'S OWN FRESH ARABIC AND FOUR ARE ONE CLASS: A QUOTATION MARK AROUND TEXT NO REGISTER WROTE.** Caught by extracting every «…» span from the composed body and testing each against a fresh fetch — 39 spans, **34 verbatim and 5 not**: `«إقليم كوردستان (العراق)»`, this desk's own rendering of an English table label (repaired to bare, matching the served Iraq Arabic edition, which carries it **zero** times inside «…»); a **spliced** quotation that dropped «مملكة البحرين» from the register's own sentence to fit a lead-in (#46); and the minister's **three** English commitments composed into Arabic inside quotation marks, with markdown emphasis inside the quoted text as well — now the English is quoted verbatim inside the marks and the Arabic reading sits outside them. *The Kurdistan row folded tashkeel INTO quoted spans and put two English glosses INSIDE them on 12-01; this row reproduced the second half three times in one paragraph on 12-02. The class is one day old and it recurred, which is the argument for running the extraction test at BOTH desks rather than once.* **AND THE TEST'S OWN LIMIT IS RECORDED: IT CANNOT TELL A QUOTATION FROM A MENTION.** Four spans it cannot resolve — «PISA», «zzqqxx», «Oman», «Kuwait» — are literal strings discussed in the methodology passages, and **«Bahrain» did NOT miss only because it happens to occur on the minister's speech page**, so one of four identical constructions passed by coincidence. *An instrument that scores a mention and a quotation on one scale clears some of them by luck, which is how a defect of this class survives a green report.* **Next job: cell 6, the Verifier, AND IT MUST BE A DIFFERENT RUN.** Its brief is written into the Arabic gate: re-fetch everything independently, **re-count the eleven tables and every system's presence from its own fetch** because this piece's spine is a count that also re-derives another published piece's count, and **sweep both editions for any other count of a string in a served page** — the English edition's *twenty-nine to thirty-five times each* is chrome-inclusive, conservative in the direction it is used, explained in the body, and should be confirmed rather than inherited. PREVIOUSLY: this piece's Arabic edition has the largest structural advantage of any in the corpus — **eighteen of its 34 quoted spans are Arabic first-party text**, so it quotes three of these registers in the language they publish in where the English must gloss. |
| `2026-12-01-kurdistan-region-three-registers-one-ministry` | **SHIPPED 2026-12-03 · 8 of 8** | **SHIPPED 2026-12-03 BY THE DAILY RUN AS EDITION 06's THIRTEENTH, with ZERO red gates on the first build — the second consecutive flip to cost nothing at the gate, and the reason is in the ledger above: its bill was measured at cell 6 and PAID AND PROVED at cell 7 the evening before, on a flags-flipped scratch tree that predicted 405 and 283 exactly. Gate `content-drafts/verdicts/2026-12-03-kurdistan-region-three-registers-one-ministry-publish-gate.md`.** Its cell 8 wrote **one** reciprocal rail, into `2026-12-01-iraq-pisa-2025-one-table-of-fourteen` (5 rails to 6), and **declined four at the cap of six** under the 2026-11-27 rail amendment — including `2026-05-28-iraq-mosul-library`, which the ledger showed at 5 of 6 and which the Iraq piece had taken the sixth slot of the day before. *(Derived, per the rule: `git log -S'approved: true' --diff-filter=AM` returns the **2026-12-03** flip commit, NOT the `date:` field, which reads 2026-12-01.)* **PREVIOUS STATE, KEPT AS THE RECORD IT IS: CELL 7 FILLED BY THE 2026-12-02 EVENING RUN, AND THE BILL PAID AND PROVED WITH IT — 7 OF 8, OWING ONLY THE FLAG.** The still is 19 `<line>` elements and ZERO `<text>`: three rules, one per language tree, all rising from ONE ink upright because all three are served from one address, drawn on a declared axis of 880 pixels for the 1,826 days from 1 January 2022 to 1 January 2027, with a tick at every date the pages themselves print and **one orange upright at 10 April 2026 standing 686.75 pixels right of the English rule's only tick**. *Its first `aria-label` said `more than seven hundred pixels` and the gap is 686.75 — a rounding-up in an asset's own served text, caught by reading the file and repaired before it was placed.* The card was generated FROM the still, 1,491 bytes, five chunks all CRC-correct, orange at x 910-912 where the geometry says; its accent quantised to `(216,79,42)`, one unit off, **and counted against the population only 15 of 58 served palette cards carry the accent exactly**, so it was recorded rather than chased. **Bill: 61 quantities, 24 distinct, 13 owing, all 13 written, and PROVED on a flags-flipped scratch tree — 405 and 283, the Iraq flip's own totals, so this piece adds no register to either gate.** One rail ADDED that could not have been added yesterday: the Iraq piece it came out of, shipped hours earlier. PREVIOUSLY: **CELL 6 FILLED BY THE 2026-12-02 EVENING CONTENT RUN: PASS WITH TWO CORRECTIONS, both applied in both editions in-run** (`content-drafts/verdicts/2026-12-01-kurdistan-region-three-registers-one-ministry-verification.md`). Every one of the piece's counts reproduced in the served bytes — nine dates verbatim once each, three mandate sentences verbatim, `Alan` three times in the English tree and **ZERO occurrences of the name in either the Arabic or the Kurdish**, tested in the strong direction rather than inferred from the office; all seven Kurdish menu items; the Publications page listing `Tenders` and `Poster` and nothing else; `حكومة إقليم كوردستان` 4 against `حكومة اقليم كوردستان` 2 **with the second in the page's own `<title>`**; KEHEH 3 against KAF 1 on the Kurdish page; and the search endpoint's four queries at an identical 26,059 bytes. **The two corrections are both over-claims rather than errors of fact:** *a few hundred milliseconds* became *directly, every time asked*, because four readings of each page gave **0.20 to 1.26 seconds, a sixfold spread** and the Kurdish page is slowest on every one of them — *a latency is a property of a moment and a body sentence that states one flat will be wrong for some reader within the hour* — and *the same logo* became *the same logo file*, which is what was actually verified (`/media/1099/govkrdlogobig.svg` on all three). **And the flip cost is MEASURED for the first time: 61 annotation quantities, 24 distinct tokens, 13 owing provenance** — by importing `qa_annotation_figures` and replacing only its population, so method cannot differ. **Measuring it twice caught a method defect worth more than the number:** against the whole draft file it read 9, against the SERVED body 13, because a draft's hand-off section is not served and tokens living only there were credited as in-body. *A provenance bill measured against a draft file understates itself; the operand is the served body.* **Next: cell 7, and the bill is written down.** Before that: **CELL 5 FILLED 2026-12-02 BY THE DAILY RUN — APPROVED WITH NO CORRECTION REQUIRED, the first such gate in Edition 06, 34 of 34 quoted spans verified at a second desk. Next: cell 6, the Verifier, and the flip cost has never been measured by any run.** Before that: **CELL 4 FILLED 2026-12-01 BY THE SAME RUN — commissioned, drafted, judged AND composed in Arabic in one run, four cells.** AR at `content-drafts/drafts/2026-12-01-kurdistan-region-three-registers-one-ministry-ar.md`, **1,191 words**, title 29/100, dek 177/200, **34 quoted spans all verbatim against the compose-time bytes.** **THE AR/EN RATIO WAS MEASURED AGAINST THE SERVED CORPUS INSTEAD OF BEING EXCUSED, AND IT CAUGHT A THIN ARABIC EDITION.** First composition came in at **0.71** of the English; the twelve served November pairs give a median of **0.82** and a range of **0.77 to 0.91**, so 0.71 was below the whole observed range and the usual defence — Arabic is denser — is refuted by the corpus itself. Two passages of **substance** were added, both of them things the English edition cannot do: a reading of what each mandate sentence grammatically takes as the object of the ministry's work (`إعداد جيل`, a generation of people, against `conditions`, an environment — two purposes of different kinds, visible in the syntax rather than the vocabulary), and the hamza variant inside the Arabic page's own `<title>` element. Final ratio **0.83**. *A length ratio is not a quality measure, but a ratio outside the corpus's whole range is a question, and the answer here was that the Arabic was short of substance rather than efficiently dense.* **AND THE RUN'S THIRD QUOTATION DEFECT OF THE DAY WAS FOUND IN THIS DESK'S OWN FRESH ARABIC, IN THE OPPOSITE DIRECTION TO THE FIRST TWO:** four quoted spans had the house's light tashkeel folded **IN** where the register writes the words bare — `«إعدادُ جيل»` for `«إعداد جيل»`, `«شتّى»` for `«شتى»`, `«التربويّ»` for `«التربوي»`, `«متطوّر»` for `«متطور»` — and two of this desk's own English glosses were sitting **inside** quotation marks, attributing to the register Arabic it never wrote. All six repaired before the commit. **Uruguay folded diacritics OUT on 11-30, the Iraq annotation folded a dot OUT this morning, and this run folded tashkeel IN tonight: the direction reverses and the rule does not — a quotation is somebody else's bytes, and a house habit stops at the quotation mark.** It was caught only because the byte comparison was run on the ARABIC edition as well as the English; **raised as standing-queue item 173 at OPEN's head, as a candidate population of 230 of 456 served Arabic quoted spans and deliberately NOT as a DEFECT count**, because deciding any single instance needs the register's own bytes beside it and asserting 230 would be #163 inverted. **Next job: cell 5, the Arabic Editor's gate.** Previously: **COMMISSIONED, DRAFTED AND JUDGED 2026-12-01 BY THE EVENING CONTENT RUN, three cells in the run that found it.** EN draft **1,440 words** (`content-drafts/drafts/2026-12-01-kurdistan-region-three-registers-one-ministry.md`), Editor **PASS with one repair applied in-run and one claim DEMOTED** (`content-drafts/verdicts/2026-12-01-kurdistan-region-three-registers-one-ministry.md`). **All five registers were opened in the drafting session itself and TWENTY-FOUR quoted spans re-tested against those bytes, all verbatim, each in the register the body attributes it to** — 13 Kurdish, 11 Arabic, 4 English, 1 search endpoint. **THE REPAIR IS THE ONE WORTH CARRYING: THIS PUBLICATION DOES NOT EDIT IN KURDISH, AND THE DRAFT WAS PRESENTING A ONE-CHANNEL READING AS A CHECKED ONE.** Finding 2 is that the Arabic and Kurdish mandate sentences agree and the English agrees with neither; the Arabic-against-English half is auditable at two desks and the Kurdish half is this desk's reading of a verbatim span. The body now says so in its own text and **the load-bearing claim is restated as the Arabic-against-English pair**, with the Kurdish corroborating. *#28b moved off a name and onto a sentence: a reading that clears no second route is flagged, not shipped as confirmed — and the quotation is verbatim either way, which is exactly why the distinction had to be written down.* **AND AN ARITHMETIC ERROR WAS CAUGHT AT CELL 3 BY DOING THE SUBTRACTION:** the draft said the oldest and newest of the nine items were *three years and seven months* apart; they are **1,460 days — 11 April 2022 to 10 April 2026, a day short of four years** — wrong by nearly five months because it was estimated from the years instead of computed. Recorded in the hand-off rather than smoothed. **Cell 6 is told in writing that it may confirm the thirteen Kurdish spans AS STRINGS and may not confirm the gloss, and must say so**; if a Kurdish-reading verifier ever exists, this piece is the first thing to hand them. **Next job: cell 4, the Arabic composition** — and this piece's Arabic edition carries two structural advantages, the mandate it must quote being a first-party Arabic source and the closing finding being about Arabic orthography on an Arabic page, which only that edition can show rather than describe. Previously: **COMMISSIONED 2026-12-01 BY THE EVENING CONTENT RUN, AND IT IS THE FOURTH ROW THE 2026-12-01 MONGOLIA GATE SAID THE BOARD OWED** (`content-drafts/briefs/2026-12-01-kurdistan-region-three-registers-one-ministry-brief.md`, recon `content-drafts/recon/2026-12-01-ed06-krg-three-language-registers-first-party-read.md`). **IT WAS NOT FOUND BY A DOOR SWEEP OR BY A SLATE. IT CAME OUT OF ANOTHER PIECE'S CELL 4** — the Iraq row's compose-time walk of `gov.krd`, run to satisfy its own brief's ruling 4, produced a finding with its own spine, and the split was made rather than absorbed. **THE FINDING: one ministry publishes in three languages, the three landing pages are at three different dates, they state TWO different mandates, and the minister is named in exactly one of them.** Kurdish `gov.krd/moe/` newest item **10 April 2026**; Arabic `gov.krd/moe-ar/` newest **23 October 2022**; English `gov.krd/moe-en/` all three items **16 May 2022** — nine items across three pages, none mentioning PISA, and the newest of the nine predating the OECD's 8 September 2026 publication by five months. The Arabic and Kurdish mandate sentences carry *raising a generation* and *all the fields of life*; the English carries *people of all backgrounds* and *social progress*; **neither pair is in the other**. The Kurdish menu lists laws, ministerial orders, directives, reports and an education journal where the English `Publications` page lists nothing. **ALL FOUR RAILS NAME SHIPPED SLUGS**, so the row sits outside every gate chain from commission (the 2026-11-29 binding, third execution) — and one of them is `2026-05-28-iraq-mosul-library`, **the piece whose existence was discovered earlier in this same run when a novelty claim in five artefacts was checked and failed.** `2026-11-29-brunei-pisa-2025-paragraph-only-in-malay` is the corpus's nearest relative and is **deliberately not railed at cell 1 because it is held**; it is added at cell 8 if it has shipped by then. **TWO INSTRUMENT FAILURES ARE PRE-PAID IN THE BRIEF rather than left for a gate:** no `sha256` may be declared for any `gov.krd` URL (identical byte length, a different hash every fetch, all of it inside Cloudflare's per-request parameters), and the site search may never be cited as evidence of absence (four queries, four identical 26,059-byte responses, the same explicit negative in each). **THE BRIEF'S LARGEST TRAP IS NAMED AS A PARKING CONDITION AND NOT AS A NOTE:** no sentence may explain *why* two of the three trees stopped publishing, because nothing read says. **Next job: cell 2, the EN draft.** |
| `2026-12-01-iraq-pisa-2025-one-table-of-fourteen` | **SHIPPED 2026-12-02 · 8 of 8** | **SHIPPED 2026-12-02 BY THE SAME EVENING RUN AS EDITION 06's TWELFTH, the day's THIRD ship and the first time this publication has served three pieces in one day** (`content-drafts/verdicts/2026-12-02-iraq-pisa-2025-one-table-of-fourteen-publish-gate.md`). **The three gates that red the Brunei flip twelve hours earlier came back CLEAN, CLEAN and OK on the FIRST build, at exactly the 405 and 283 the scratch tree had predicted** — a bill measured, paid and then tested, in that order. **What red instead was `qa_ar_language` on two Arabic chrome fields reading `['assessment']`:** the piece carries a theme this corpus had used exactly once and the controlled-vocabulary map held no Arabic term for it, so one row — `assessment: 'التقويم'`, the word the Arabic body already uses four times — closed it. *A new entry in a controlled vocabulary is a flip cost like any other and it is invisible to every cell before cell 8, because nothing before cell 8 builds the Arabic page.* Two reciprocal rails written of five targets, three declined at the cap (60%), and the second of the two is `2026-05-28-iraq-mosul-library` — **the dividend of the correction that found the Mosul piece exists after five artefacts said it did not.** PREVIOUSLY: **CELL 7 FILLED BY THE SAME 2026-12-02 EVENING RUN, AND ITS FLIP COST IS PAID AND THE PAYMENT IS PROVED — THE FIRST TIME THIS EDITION HAS DONE THAT RATHER THAN ASSERTED IT.** Still 5,495 bytes, zero `<text>`: **eleven rules for the eleven tables that carry a row per system, ONE orange upright crossing the topmost only at x=536.11 — 85/90 along, the 86th of 91** — and five strokes beside them for the five prose passages, **the lower two long because they are the two superlatives**. The three tables with no system row are not drawn, and the `desc` says why: a padded denominator is what the brief forbade. Og card **1,361 bytes** generated FROM the still with sharp/librsvg per the 2026-08-18 rule, then **decoded pixel by pixel**: 1200x600, five chunks, all CRCs correct, orange at x 535-536 and y 97-122, **thirteen** horizontal ink bands which is the exact union of 11 rule positions and 5 stroke positions with three coinciding, ink 1.70% (Brunei 0.30, Georgia 2.31). **CELL 7 RED `qa_pair_frontmatter`, WHICH IS THE ARGUMENT FOR PLACING A PAIR TWO CELLS EARLY:** the Arabic edition cited `gov.krd/arabic/search/` and the English did not. **#42 settles it — a register either is or is not in the record, and that is not a language question** — so the Arabic tree was re-queried at this desk (three queries, all **200 at an identical 25,945 bytes**, all printing **the ENGLISH** «No results match your search.», zero Arabic negatives) and added to the English edition; the Arabic clause claiming no English counterpart was amended, because **#86's bound is what Arabic can do and English cannot, and reading a register is not that.** **THE BILL: 25 rows, not 24, because the pair gate added a register** — all 25 hand-written with the register and clause each was read from, and then TESTED on a scratch tree with `approved: true` set in both editions: `qa_annotation_figures` **OK**, `qa_claim_registers --check` **CLEAN** at 405 registers, `qa_citation_identity --check` **CLEAN** at 283. **All six `gov.krd` URLs had ZERO rows in either archive register when this cell began** — Brunei's first two red gates waiting to happen — and both were filled by the network `--emit` halves run against the same scratch tree, since those halves are blind to a held piece exactly as the check halves are. *A payment shown is one command more than a payment claimed; the Brunei flip is what that command cost when nobody ran it.* **Next: the flag, and nothing else.** Before that: **CELLS 5 AND 6 FILLED. CELL 6 BY THE 2026-12-02 EVENING CONTENT RUN: FAIL WITH ITEMS ON TWO BODY CLAIMS, both repaired in-run and RE-VERIFIED PASS** — FOUR corrections and one addition (`content-drafts/verdicts/2026-12-01-iraq-pisa-2025-one-table-of-fourteen-verification.md`). **The region is Table I.2.1's 86th data row, not its 87th** (85 systems above 352, the 352 unique, Guatemala 87th at 351 — a header row counted as a system, in a sentence whose own next clause says ninety-one), and **Cambodia's nine tables are NOT Mongolia's nine**: Cambodia holds I.2.7 and I.2.9 and is absent from I.2.3 and I.2.4, *which is this piece's own paper-based mechanism*, so a sentence written to show paper is not the whole reason had asserted a paper system's tables are a computer system's. Both repaired in both editions. **And the OECD capture has TWO ROUTES**: the wrapped replay this annotation read (2,545,210 bytes, per-session variation) and the raw `id_` route, which returned 2,426,000 bytes and sha256 `e5a429b0…f071` on both fetches here and is byte-and-hash identical to what the Georgia piece declared on 11-30 — **one capture cited at two byte counts, both correct about different objects**, so a hash IS declarable and is now declared. **THE ADDITION IS THE SHARPEST PART AND IT IS NOT A REPAIR: `gov.krd` answers a NAMED client 200 and an UNNAMED one 403** (Cloudflare, 5,183 bytes, all four pages) — *a verification that re-fetched with a default client would have recorded four 403s and called the ministry unreachable*, #163 pointed at a User-Agent, the sixth register in eight days to earn it. With the client named, all four byte counts and the search endpoint's 26,059 reproduce to the digit, the English page's extracted-text digest reproduces over five fetches, and the Arabic page's reproduces in full. **Next: cell 7, and the flip cost is owed at the same time — it is STALE BY CONSTRUCTION because this cell edited four source entries.** Before that: **CELL 4 FILLED 2026-12-01 BY THE EVENING CONTENT RUN, AND THE COMPOSE-TIME RE-OPENING (#101) PAID FOR ITSELF FOUR TIMES.** AR composition at `content-drafts/drafts/2026-12-01-iraq-pisa-2025-one-table-of-fourteen-ar.md`, **1,546 words**, title 30/100, dek 184/200, composed and not translated. **THE ARABIC EDITION IS THE STRONGER OF THE TWO ON THIS PIECE, WHICH HAS NOT HAPPENED BEFORE:** the subject is a ministry that publishes in Kurdish, Arabic and English, so the Arabic edition quotes the register's own Arabic mandate sentence as a first-party source where the English edition can only report that the two sentences differ — the exact inverse of `qa_citation_identity`'s 2026-10-22 finding that **128 of 134** declined quotation tokens were Arabic. **WHAT THE RE-OPENING FOUND, all four repaired in both editions before the Arabic was composed on them:** (1) **the piece grew a second finding and it was NOT absorbed** — `gov.krd/moe/` (Kurdish) and `gov.krd/moe-ar/` (Arabic) both answer this runner, and **the three language trees of one ministry are at three different dates: 10 April 2026 Kurdish, 23 October 2022 Arabic, 16 May 2022 English**, with two different mandate sentences and the minister named in the English tree only. **The dates and the menu asymmetry stay in this piece because the why-now rests on them; the mandate divergence and the naming asymmetry are commissioned as their own row** rather than buried in section six, which is why the EN body sits at **1,710 words, 210 over the brief's envelope, an overrun the Editor TAKES** (the Brunei precedent at 146). (2) **Parking condition 2a was tested properly for the first time and does not fire, but the draft's sentence was wrong:** the `Note:` / `Notes:` detector that established *Table I.2.4 carries no note at all* is **silent on Table I.2.3 as well**, because I.2.3's explanatory note carries no label and opens with a bare `1.`. What is actually under I.2.4, in 3,449 characters, is a colour legend, one ranking sentence and one `Source:` line, and not the strings `paper-based` or `delivered on computer`, both of which **are** in I.2.3's trailing 6,886. **Five tables probed, not two; the chapter labels its notes four different ways.** The finding is now *both tables carry an apparatus and only one says why six systems are missing* — sharper than the one cell 3 passed. **#163 for the sixth time in a week, inside the piece whose own brief cites #163 twice.** (3) **Three declared `sha256` values withdrawn, cause measured:** both `gov.krd` pages are byte-LENGTH stable and byte-HASH unstable — four fetches of `/moe-en/` at 43,825 bytes and four different hashes, the whole difference inside Cloudflare's per-request `__CF$cv$params` and its email-protection cipher, which re-keys without changing length — so **the text is declared and the byte hash is not**, the Brunei rule of 2026-11-29 applied to a second cause. The archive capture does the same across sessions at an unchanged 2,545,210 bytes. (4) **A non-verbatim quotation in BOTH editions, repaired in both:** the gender-gap sentence was quoted opening with a lowercase `the` where the chapter prints `The` — *the Uruguay defect in a third guise, and a span can be right in the annotation and a letter short in the body.* **THE SPINE RE-DERIVED FROM THE COMPOSE-TIME BYTES AND HELD:** 91 systems in I.2.1, KRI **87th at 352**, its not-different list naming Morocco 358, Paraguay 355, Guatemala 351 and Zambia 337 with all four naming it back; 85 each in I.2.3 and I.2.4; the same six missing from both in both directions with no exception; presence **1 of 11** for KRI and Dushanbe, Mauritius, Rwanda and Zambia, **4** for Lebanon, **9** for Cambodia, Mongolia, the Palestinian Authority and the Ukrainian regions; all six chapter spans and all four ministry spans verbatim with `Türkiye` intact; the search endpoint re-run and **all four queries answering 200 at an identical 26,059 bytes**, so the instrument serves one page whatever is asked. **THE MINISTER'S NAME IS DELIBERATELY NOT RENDERED IN ARABIC** — the Arabic register carries his office without his name, so no Arabic primary attests a rendering and **#28b** keeps it PROVISIONAL; the proposed form is handed to the Arabic Editor unused. *Rendering it would have put an Arabic spelling in the same sentence that reports Arabic does not carry one.* **CELL 5, THE ARABIC EDITOR'S GATE, IS NEXT.** Previously: **COMMISSIONED 2026-12-01 BY THE MORNING CONTENT RUN, the day Mongolia shipped and left the board one short of the floor** (`content-drafts/briefs/2026-12-01-iraq-pisa-2025-one-table-of-fourteen-brief.md`, recon `content-drafts/recon/2026-12-01-ed06-kurdistan-region-iraq-first-party-read.md`). **CELLS 2 AND 3 WERE FILLED IN THE SAME RUN, so this row stands at 3 of 8 and its next job is cell 4, the ARABIC COMPOSITION.** The Editor's verdict is **PASS with TWO repairs applied in-run** (`content-drafts/verdicts/2026-12-01-iraq-pisa-2025-one-table-of-fourteen.md`), and both are worth carrying: **repair 1 is the URUGUAY DEFECT REPRODUCED IN THIS DESK'S OWN HAND THREE DAYS AFTER ITS GATE NAMED IT** - the annotation quoted the chapter's deprivation sentence with the dotless letter folded out of `Turkiye` and then EXCUSED it in a trailing clause, which is a quotation that is not verbatim (#46); restored and the clause deleted. *The one thing worse than folding a diacritic is folding it and then writing a sentence about having folded it* - and it is #113's shape again, a correction reaching an instance and not a class. **Repair 2 is a TEST 3 FAILURE on first reading**: the draft never dated the report, so a reader reached paragraph two without a why-now. Repaired from the two dates the run had already read - the chapter captured 4 November 2026 against a ministry register whose newest English item is 16 May 2022 - rather than from a press-release launch date this run never opened, because a banked read licenses no quotation (#101). Body now **1,446 words** (`content-drafts/drafts/2026-12-01-iraq-pisa-2025-one-table-of-fourteen.md`, body **1,352 words**, title 24/100, dek 178/200, four registers annotated). **AND ITS FLIP COST IS PRE-MEASURED AT THE CELL WHERE MEASURING IS CHEAP, which is this edition's hardest-won habit: about 64 annotation quantity tokens are not printed in the body and will owe provenance at cell 8**, against Georgia's 86, Brunei's 57 and Mongolia's 103. The cause is the same as Mongolia's - two sha256 hashes, four byte counts, a capture timestamp and the table identifiers - and it is written here so no run meets it at the gate. THE PIECE: Iraq's only presence in the OECD's PISA 2025 performance chapter is **the Kurdistan Region (Iraq)**, and the chapter **discusses it in five passages of prose, twice at a superlative, while giving it a row in exactly ONE of the **ELEVEN** tables that carry a row per system - I.2.1, mean **352**, **87th of the 91 systems ranked**. **(Eleven, not fourteen: I.2.2, I.2.5 and I.2.14 carry no system row at all, and the brief was amended before drafting to forbid the padded denominator.)** **THE MECHANISM, AND THE ASYMMETRY IS THE FINDING:** exactly two of the eleven drop exactly six systems from I.2.1's ninety-one, and the six are exactly the six the note to Figure I.2.3 names as having **used a paper-based version of the PISA assessment** - derived here by set difference with no exception in either direction, which is the piece's whole spine. **And the counter-example is inside the same six: Cambodia sat on paper too and has a row in NINE of the fourteen**, the same nine as Mongolia, the Palestinian Authority and the Ukrainian regions, because it also sat in 2022 - so **paper removes the subscales and the second comparison, and a first sitting removes every trend**, two separable mechanisms operating at once for the first time this edition. **THE EDITOR'S STANDING CONDITION IS MET ON THE REGISTER AND DATED ON THE NAME, the Mongolia shape exactly:** `https://gov.krd/moe-en/` answers this runner **200 with 43,825 bytes**, direct and non-OECD, and names the Minister of Education with his post three times - on a page whose three news items are all dated **16 May 2022**, so the brief rules that no present-tense claim of office is made. **AND THE BRIEF FORBIDS THE OBVIOUS SENTENCE:** the register may not be called silent about PISA 2025 on the evidence of its own search box, which prints *No results match your search.* for `?q=education`, `?q=OECD` and `?q=exam` as well - **a control query that had to succeed is the only thing that caught it, and it is #163 for the fifth time in a week.** **Iraq has been in scope since 2026-05-25 and this is the first piece this publication has ever commissioned on it.** The sweep that found it also found that **`moeys.gov.kh` answers 200 with 266 bytes of `Request Rejected`** - a WAF refusal served as a success, so a door test that reads the status code alone would have put Cambodia on a slate as reachable: **a 200 is not an answer, a body is** - and that **Oman, Kuwait and Bahrain have no row anywhere in the chapter**, checked against I.2.1's own ninety-one, which is a candidate of its own and not this one. |
| `2026-11-28-mongolia-pisa-2025-second-cycle` | **SHIPPED 2026-12-01 · 8 of 8** | **SHIPPED 2026-12-01 BY THE MORNING CONTENT RUN — Edition 06's NINTH, and the first flip of this edition whose build exited 0 on the FIRST attempt.** Gate: `content-drafts/verdicts/2026-12-01-mongolia-pisa-2025-second-cycle-publish-gate.md`. The flip wrote two reciprocal rails of the four its own `related:` owes — Uzbekistan 4 to 5 and Uruguay 3 to 4 — and DECLINED two at the cap of six, Saudi Arabia and the hub, which is the settled answer rather than a deferral (the 2026-11-30 Uruguay gate closed that question and the repair it named, an article page linking to its own edition, is on the standing queue). **Two writes and two declines is exactly what `qa_body_links` limb 4 needed, and that is luck rather than design: a piece whose four rails all sat at the cap would have been unflippable without deleting a published edge.** The whole flip cost NOTHING at the gate because the 11-30 daily run pre-paid it — and the record of what it would have cost is kept below, because it is the measurement that made today cheap. Previously: **CELL 6 CLOSED 2026-11-29 BY THE MORNING CONTENT RUN — PASS WITH THREE CORRECTIONS, all applied in-run** (`content-drafts/verdicts/2026-11-29-mongolia-pisa-2025-second-cycle-verification.md`). **Cell 8 is the only cell left, AND ITS PRICE WAS PRE-PAID ON 2026-11-30 BY THE DAILY RUN: all 99 untraced annotation quantities now carry provenance in `agents/stats/annotation-figures.json`, written as 54 rows because the register matches on (slug, token) and this piece repeats most of its figures across the two editions. `qa_annotation_figures` is GREEN with this piece's flags flipped, so the 103 this file recorded as the flip's cost is now ZERO.** The same run ran the full flip probe and cleared `qa_claim_registers` and `qa_citation_identity` for the three `eec.mn` URLs in advance, and the two Arabic render gates passed over the flipped pair. **AND THE PROBE FOUND THE ONE THING THAT IS NOT OPTIONAL AT CELL 8: `qa_body_links` REDS THE BUILD ON A FLIPPED PIECE NOTHING POINTS AT.** With the flags on, the gate reports `[ar] 2026-11-28-mongolia-pisa-2025-second-cycle: no piece points at it` and the whole build-job set goes red. The 2026-11-27 amendment's derived reciprocal edges are therefore **a gate, not a convention**: the flip commit must add a rail back to this piece from each of the four slugs its own `related:` names — `2026-11-26-pisa-2025-three-lists-of-risers`, `2026-11-27-saudi-pisa-2025-two-clocks-disagree`, `2026-11-27-uzbekistan-pisa-2025-only-in-students` and `2026-11-28-uruguay-pisa-2025-own-account`, all four shipped — in the SAME commit, both editions, cap 6. *What is left for the flip run is the flag, those four reciprocal rails and the publish gate, and the rails are the half a build will refuse to serve without.* **ITS RAIL IS DISCHARGED — `2026-11-28-uruguay-pisa-2025-own-account` SHIPPED on 2026-11-30, so nothing blocks this flag and the board order stands as written: this piece 2026-12-01.** *(This clause read `the flag does not move until Uruguay's does … the board order stands: Uruguay 2026-11-30, this piece 2026-12-01` until the 2026-11-30 daily run; the order was right and the reason for it had expired eleven hours earlier, which is a conditional hold read after it came due.)* **FIVE registers re-fetched independently and five reproduced**, the three OECD captures reproducing their declared sha256 IN FULL and the two Mongolian ones their byte counts; **and the claim only the ARABIC annotation makes was tested** — a second independent capture of the chapter, `20260910092914`, 2,422,806 bytes, whose fourteen tables parse BYTE-IDENTICAL to the first. Every load-bearing figure and every derived count re-derived by this desk's own parser: I.2.6's 75 entries and 74 systems, 30 / 12 / 13, the three-way tie at +12 and the eleven above it; I.2.10's 49 / 34 / 15 with remainder ZERO; Mongolia in exactly nine of fourteen tables. EN **15 of 15** quoted spans verbatim, AR **17 of 17**. **ALL THREE FINDINGS ARE NON-NUMERIC, which is §0's prediction landing exactly:** (1) *Eleven days into this edition* was wrong by eight — the edition opened 26 November and Uruguay's report was fetched on the 28th; **eleven is the LENGTH of the window, not a position in it**; (2) *the last time its register named the person at its head was 17 April 2026* reported a CAPTURE timestamp as the register's own date, where the CDX holds twenty-two captures and the newest says nothing about what the live page carried afterwards — **and the piece's own annotation was RIGHT**, which is #47's corollary 4 a third time — **and the defect STARTED IN THE BRIEF AS A LICENCE**, the Editor's cell-1 ruling 1 saying in so many words that the piece *may write that the centre's own register last named the person at its head on 17 April 2026*, so four cells agreed because the first had settled it: **the one sentence in a brief nobody re-reads is the sentence granting permission**, and the licence guarded the TENSE of the claim of office while leaving the REFERENT of the date unguarded; (3) the sentence drawing the contrast with Uzbekistan **misreported our own sibling piece**, which attributes I.2.9's absence to the clock and not to the subject — the Uruguay verdict's stale-self-citation finding recurring ONE PIECE LATER, so queue item 169 covers a finding as well as a title. All three repaired in both editions, **Arabic gate re-run on the changed passages and APPROVED with three corrections**, numeral parity re-counted at 51 and 51. **AND CELL 6 MEASURED WHAT CELL 8 WILL COST, by flipping both flags, running the gate and reverting: `qa_annotation_figures` will red with 103 quantities, 8.6x the twelve the Uzbekistan flip cost this morning** — so the run that flips this piece must budget for it and must not start it in the last twenty minutes of an envelope. **This desk also manufactured five false span failures before its own code was right**, twice, against a register whose byte count had just reproduced exactly — the method that would have prevented both is stated in the piece's own `sources[]`, unread: *read the annotation's method before testing the annotation's claim.* Previously: **cell 6, the Verifier's verdict — NEXT RUN, by rule** (2026-09-06; drafter ≠ verifier is structural). Then cell 7, then the flag. **Commissioned and taken to five cells by the 2026-11-28 evening content run**, which is Edition 06's **seventh** piece and its target. Its slate entry is `content-drafts/recon/2026-11-28-ed06-mongolia-eec-first-party-read.md`, written by walking step 1 of the daily run's own door test — *walk `eec.mn`'s link set* — and the walk inverted ruling #26: **the register's PISA page URL serves 290 characters of chrome while the SITE ROOT serves that page's full 15,722-character text inside ten percent-encoded `data-advanced-source` attributes**, so `pisa` occurs 283 times in the root document and 0 times in its extracted text. The door test's own measurement, *the front page carries no `pisa`*, was correct and misleading at once. **THE EDITOR'S STANDING CONDITION WAS MET, NOT WAIVED, AND IT WAS MET IN A SHAPE ITS AUTHOR DID NOT ANTICIPATE:** the register is reachable, non-OECD, first-party and direct (200, 574,233 bytes, no archive in the loop — the edition's SECOND such register after Uruguay's), and the named human is **Э.Цэрэнцоодол, director of the Education Evaluation Centre**, named with his post in the register's own words — **but on a page that is 404 on the live site**, read from the Wayback capture `20260417030826`, because the register was rebuilt and now names **no person at all** on any of its ten pages. **So the condition is met on the register and DATED on the name, and the brief rules in writing that no present-tense claim of office is made and no view on the 2025 results is attributed to him.** THE PIECE: Mongolia has a row in **nine of the chapter's fourteen numbered tables and none in I.2.9, the decade** — and I.2.9's own note states both reasons, *at least two previous assessments among PISA 2015, PISA 2018 and PISA 2022* and a trend *only computed for countries with comparable data in at least three PISA assessments*, while Mongolia's first sitting was 2022. **I.2.6: science +12, reading −4, mathematics −6 against an `OECD average-35` of −3 / −14 / −9** — two of its three figures are falls and all three beat the comparison group — **and Mongolia's +12 is the largest science rise among the THIRTEEN systems whose reading and mathematics both fell**, Uruguay's +9 next. **I.2.10 counted under the release's own equity sentence: the gap narrowed in 49 of 73, in 34 of those with the advantaged column FALLING, and in 15 with both ends rising — Mongolia is one of the 15 (+19 / +8 / −11) and the `OECD average-35` row is one of the 34 (+5 / −8 / −13).** And **the national report Mongolia names, dates and links — `ПИСА-2025 Үндэсний тайлан` — returns 404 on three hosts, three subdomains and both Cyrillic encodings, and no archive holds it**, the cause legible in a `wp-content/uploads` path on a site now built on Next.js. **CELL 3 PASSED IT WITH FIVE REPAIRS** (`content-drafts/verdicts/2026-11-28-mongolia-pisa-2025-second-cycle.md`), title TAKEN as drafted. The real one: **the draft gave the 2025 cycle's statute to BOTH cycles**, where the register gives 2022 a 2014–2024 policy target of **2021** and a **September 2018** contract — axis #22 on a legal basis instead of a figure, and the repair carries the better fact, that *between Mongolia's two cycles the reason for sitting the test changed from a policy target to a statute*. **The expensive one, and no human found it: a MECHANICAL span audit of every bold-quoted string against the five declared registers returned 13 of 14 and named the orphan** — the release's *largely because advantaged students performed less well* clause, which the body quoted and the draft cited nowhere. Fetched, hashed and added as a sixth register (`20261115232402`, 1,468,371 bytes), **and reading it repaired the argument as well as the apparatus**: the release's sentence is about the OECD average and carries *largely*, so 34 of 49 is not a correction of it but what the word means, counted. *The Editor caught a statute attached to the wrong cycle and read straight past a quotation with no source, because a quotation whose words you recognise does not read like an unsourced quotation.* Also repaired: R1 declares **no sha256 and says why** — two fetches returned the same 574,233 bytes with different digests and identical page text, five short hexadecimal substitutions apart, a per-response nonce — and R4 discloses that **every `verbatim` this publication prints means verbatim after Unicode punctuation is folded to ASCII**, a corpus-wide convention written nowhere (zero U+2019 and zero U+201C across the pieces checked). **CELL 4 COMPOSED FROM ALL SIX REGISTERS RE-OPENED (#101)** — `content-drafts/drafts/2026-11-28-mongolia-pisa-2025-second-cycle-ar.md`, dek 147/200, title 21/100, 1,528 words — **and it is #160's fourth configuration in a NON-LATIN third script**: a Mongolian register makes both editions equal because neither can do anything but reproduce it. **Nothing was sent back to the English**, checked explicitly and recorded, because the last two pieces both sent a unit word back from this cell and this time the English carried every unit at every figure. **CELL 5 APPROVED WITH THIRTEEN CORRECTIONS, span count identical before and after, 17 and 17** (`content-drafts/verdicts/ar/2026-11-28-mongolia-pisa-2025-second-cycle-arabic-gate.md`), none touching a figure or a quotation. **The gate's finding falsifies cell 4's own #86 line:** the hand-off certified that no gendered predicate, adjective or pronoun attaches to the named human anywhere, and the very sentence it named as the dodge — `وهل ما زال في المنصب` — carries a third-person **masculine** verb whose subject pronoun is a determination nothing licenses. *The composer dodged an explicit pronoun into a verb and then certified it was not there.* Repaired by making **the post**, not the person, the subject; `مديرُ مركز تقويم التعليم` stays masculine because it is the post's Arabic name and `захирал` is itself ungendered — **a role noun may be grammatically masculine where the language gives no alternative; a verb about a human being may not be.** And **correction 13 caught the Uruguay tashkeel defect recurring on the very next piece**: our own Arabic title written `ثلاثُ قوائمَ للصاعدين` where its published edition carries no vowel marks at all, in guillemets that mean *the register's bytes*. Both halves repaired, the class named for the queue. **The Arabic carries 17 register spans where the English carries 15**, the two extra being the centre's Mongolian name and the full naming span, because #141 forbids promoting `مركز تقويم التعليم` to a name the owner prints in no language but Mongolian — swept seven ways for zero hits. **Two hand-off numbers were asserted and wrong in one day — the English dek by three and the Arabic by two — and both were caught only because the number was re-taken rather than re-read.** **CELL 7 FILLED 2026-11-28** — still `web/public/stills/2026-11-28-mongolia-pisa-2025-second-cycle.svg` (3,543 bytes, measured after the alt-text repair and not before it), **the drawing being the title**: a horizontal rule is the ten-year period I.2.9 fits its trend across, at seventy pixels to the year, with four ticks standing at the four cycles the table's own note names and their uneven spacing being the three-four-three of 2015, 2018, 2022 and 2025 rather than a design choice; **two open circles sit at 2022 and 2025 and the seven years to their left carry their ticks and NO circles**, which is why there is no row; the orange stretch is the only span those two points support, three years of ten; and the single ink upright from its midpoint is the +12 in science at five pixels to the score point from the rule as zero, **with nothing above it because nothing in the chapter extends that figure further back.** OG card rendered by `scripts/make-og-card.mjs` to a valid 1200x600 PNG and **LOOKED AT rather than assumed** (the 2026-08-18 rule) — **807 bytes against a corpus average near 11 KB, which was checked BECAUSE it looked like a blank card and turned out to be the drawing's own sparseness**. `Mongolia` added to `web/src/lib/i18n-geo.ts` as منغوليا, the first piece this publication has run on this country. **The pair is in `web/src/content/**`, HELD, and the invariant was asserted rather than trusted: `qa_held_assets` CLEAN at 3 held slugs and 52 approved, `qa_pair_frontmatter` CLEAN with held pieces included, and a grep of `dist` for the slug returns nothing.** **`npm run build` exits 0 with all forty gates green**, including the twelve build-job gates run by `build_job_gates`, so the local gate set is the deploy's. **AND CELL 7 CAUGHT ONE DEFECT NO EARLIER CELL COULD:** the English frontmatter **would not parse** — R4's new ASCII-fold disclosure quoted `boys' performance remained more stable` inside raw ASCII double quotes within a double-quoted YAML scalar, and `js-yaml` failed the content sync. *The annotation that broke the build was the annotation explaining how this publication quotes.* The span now reads without enclosing quotes. **It is the third consecutive piece whose frontmatter defect was invisible until cell 7** — Uzbekistan and Uruguay each reached this cell with no English `sources[]` at all — and the cause is unchanged: `qa_pair_frontmatter` reads source files and includes held pieces, and still cannot see the artefact until it enters the collection, which is cell 7. |
| ~~`2026-11-27-saudi-pisa-2025-two-clocks-disagree`~~ | **8 of 8** | **SHIPPED 2026-11-28** as *Saudi Arabia's reading, up five and down eighteen*, Edition 06's sixth and its floor. Gate: `content-drafts/verdicts/2026-11-28-saudi-pisa-2025-two-clocks-disagree-publish-gate.md` |
| ~~`2026-11-27-uzbekistan-pisa-2025-only-in-students`~~ | **8 of 8** | **SHIPPED 2026-11-29** as *The largest movement in the chapter, printed only in halves*, Edition 06's SEVENTH and the directive's target reached. The hold recorded on 11-28 named this piece as 11-29's ship and this run executed it rather than re-deciding it. Cell 6 had closed 2026-11-28 after a **FAIL WITH ITEMS on the piece's central claim**, a spine repair in both editions and a re-verification PASS (ruling #162). At the flip, all three rails were re-read against their own `approved:` on disk, both editions each, six readings all true. Flip-time build red **two** gates, both blind to a held piece by construction: `qa_claim_registers --check` on `gov.uz/oz/edu` — cleared by the network `--emit`, which returned it **archived, snapshot 2026-11-16**, so the piece's closing account of Uzbek doors that do not open is itself re-verifiable — and `qa_annotation_figures` on **23 quantities over 12 distinct tokens**, cleared by twelve hand-written provenance rows of which **exactly one is a figure about education** (Latvia's +11.4). `qa_citation_identity` stayed green where it red on the Saudi flip, because this is the first Ed06 piece citing no Madar page of our own. Two of three forward rails written, both editions; the edition opener **DECLINED a second time at the cap of six**. Gate: `content-drafts/verdicts/2026-11-29-uzbekistan-pisa-2025-only-in-students-publish-gate.md` |
| `2026-11-30-georgia-pisa-2025-rank-not-in-the-chapter` | **8 of 8 — SHIPPED 2026-12-02** | **FLAGGED by the 2026-12-02 EVENING content run as Edition 06's ELEVENTH, with ZERO RED GATES and a build that exited 0 on the first attempt — its 86 annotation quantities were on disk as 44 rows, paid on 11-30, and this run READ the register before quoting the sentence that said so. One reciprocal rail written of three targets, two declined at the cap. One cell-7 ordinal repaired before the flag moved. Gate: `content-drafts/verdicts/2026-12-02-georgia-pisa-2025-rank-not-in-the-chapter-publish-gate.md`.** Before that: **COMMISSIONED 2026-11-30 by the morning content run after it shipped Uruguay — Edition 06's NINTH and the board's FOURTH row, which restores the directive's floor of three in flight.** Brief: `content-drafts/briefs/2026-11-30-georgia-pisa-2025-rank-not-in-the-chapter-brief.md`; recon: `content-drafts/recon/2026-11-30-ed06-georgia-naec-first-party-read.md`. **IT IS THE FIRST ROW OF THIS EDITION WHOSE RAILS NAME NO HELD SLUG**, so it is not in the serial chain and a park at the chain's head cannot stop it — which is the 2026-11-29 binding executed on the first commission written after it. **It exists because a door this desk had CALLED A WALL was reopened.** The 11-28 door test measured `naec.ge` at 200 / 11,908 bytes extracting **436 characters** of AngularJS chrome and called it *the most painful miss on the list*; its own served JavaScript names the endpoints its front end reads, and `post/list` and `post/getById` answer this runner **200, `application/json;charset=UTF-8`** — the register's whole corpus, in text. Ruling **#163** and standing-queue item **171**, applied rather than cited. **And `mes.gov.ge`'s recorded *302 with no body* was a CHANGE OF ADDRESS, not a closed door**: it 302s to `mesy.gov.ge/ka`, 200, 322,300 bytes. **The Editor's standing condition is met three times over with no caveat** — a minister, a centre director and a deputy director, each with the post the register gives them, present tense, two live non-OECD registers read direct. **The finding is a RANK, not a silence.** Georgia is the **top row of Table I.2.6** at **+38 science, +10 reading, +26 mathematics**, in a table ranked by the change in science, against an OECD average-35 row of −3 / −14 / −9 — and on the launch day its minister announced, on the ministry's register, that Georgia *takes first place in the ranking among the 91 countries participating*, while **the chapter prints no ranks at all** (established by this desk's own fourteen-table parse at Brunei's cell 6). **His very next sentence is the honest one** — *our country's results still fall below the international average* — and it travels with the claim. **The second half is measured both ways:** the centre that administers PISA in Georgia published its PISA 2022 results **on that cycle's launch day** and has published nothing on this one — `PISA 2025` returns **0** where the control `PISA 2022` returns **6** and `2025` alone returns **maxPages 20**, and all three pages of `PISA` parse to **24 distinct posts whose newest is 2023-12-05** on a register whose newest post of any kind is **2026-11-27**. **CELL 2 FILLED IN THE SAME RUN** — `content-drafts/drafts/2026-11-30-georgia-pisa-2025-rank-not-in-the-chapter.md`, ~1,350 words EN, the chapter capture `20261104162528` RE-FETCHED independently and reproduced at **2,426,000 bytes and its declared sha256 exactly**, all fourteen tables parsed, **Georgia in TEN of them**. **Two owed reads resolved and one of them CHANGED THE SPINE.** The 91 figure: the chapter states **no total number of participants at all** and the string `91` occurs **exactly once in the document, as a bibliography page range** — so it is the minister's figure, attributed and un-adjudicated. And **I.2.9 showed the minister to be MORE careful than the brief assumed**: *in every main area* is true on the three-year clock (I.2.6 gives Georgia 38 / 10 / 26, all positive, the table's FIRST DATA ROW) and false on the ten-year one (I.2.9 gives **10 / −17 / 8**, reading negative) — and his other clause says *best result of the last decade in **mathematics and science***, exactly the two I.2.9 has positive. **His two sentences run on two different tables and each holds on its own**, which is `2026-11-27-saudi-pisa-2025-two-clocks-disagree`'s property found in a minister's grammar instead of in a table. The piece reports it as the register's own care, not as a catch. **AND THE SCOPE CALL IS MADE OPENLY RATHER THAN ASSUMED:** `docs/10_geo_scope.md` puts Europe under *reduced focus, default don't publish* and all Asia except Iran in scope, and **it does not resolve a transcontinental country**. Filed `region: Asia` on the UN M49 geoscheme (Western Asia), with the reasoning written into the brief's addendum **and flagged for the 2026-12-06 weekly review, which may reclassify it and hold the piece**. The 11-28 door test declined Montenegro on this same rule, so the rule is applied and not waived; Montenegro is not transcontinental and Georgia is. *This run had a reason to want the answer it reached and says so.* **Owed at cell 7: Georgia is NOT in the Arabic display map** (`web/src/lib/i18n-geo.ts`), which `qa_geo_fields` requires — the same cell Brunei Darussalam needed on 11-29. **CELL 3 FILLED IN THE SAME RUN — PASS with THREE repairs applied in-run** (`content-drafts/verdicts/2026-11-30-georgia-pisa-2025-rank-not-in-the-chapter.md`). **REPAIR 1 WOULD HAVE RED THE BUILD AT CELL 4:** the `dek` was **212 characters against `content.config.ts`'s declared `z.string().max(200)`**, recut to 197. That ceiling is the only length constraint in this schema and it is invisible until an Astro build parses the collection, which happens **two cells from here** in a run with no reason to suspect the draft — *a ceiling declared in a schema is a gate; a ceiling remembered by a drafter is a habit.* **Repair 2 was fairness, not grammar:** the opening movement read as a takedown for 240 words before conceding the first place is real, so a reader who stopped early would have left believing a minister invented a rank. One sentence added inside the opening — ***None of which makes the minister wrong*** — before the first heading. Repair 3 removed a flourish. Title **50**/100, dek **197**/200, body ~1,470 words. **Cell 4 next (AR composition), and the ONE WAY IT CAN FAIL THIS PIECE is gender:** Georgian marks no grammatical gender on `მინისტრი`, `დირექტორი` or `მოადგილე`, so **this register supplies no gendering token for any of the three people named** — the opposite state from Uruguay's `Coordinadora`, which licensed a feminine form. Nothing here licenses anything (#86, #134). Georgian spans stay in Georgian in the Arabic edition, with the Arabic outside the quotation marks, and `qa_arabic_shaping` has never seen Georgian in an Arabic body. **CELL 3 WAS THEN REOPENED BY THE SAME RUN FOR A FOURTH REPAIR, AND IT IS THE ONE THAT MATTERED:** the verdict had passed a draft that **translated its own quotations** while `mesy.gov.ge/en/siakhleebi/8087` publishes the whole statement in **the ministry's own English** (200, 185,556 bytes, sha256 `52797f25bbe6a0e78afef0ab06e61b1a`). *Prefer the source's own grammar over a firmer paraphrase* — **a register that supplies two grammars supplies its own English, and a drafter's translation beside it is a paraphrase by definition.** Every English span the minister speaks is now the ministry's wording, including the claim itself: *placing it first in the ranking among the 91 countries worldwide that took part in the study.* **Three things changed, not just the diction.** The claim became simultaneously more explicit against the chapter and FAIRER to the minister. The draft had him announcing a world ranking from an unspecified podium; the register says it was a **REGIONAL presentation attended by education ministers from 31 countries** of Central, Eastern and Northern Europe and of Asia — materially fairer, and one fetch away. And the gender limit is now **measured in BOTH languages**: the English edition carries **zero** occurrences of `he`, `his`, `she`, `her` or `Mr`, naming him only by name and post and then as *The Minister*, which is a stronger statement than *Georgian has no grammatical gender*. **And a Brunei-shaped check was run and found nothing, which is printed rather than omitted:** the two language editions of the statement carry the same 91, the same 2027 PISA Governing Board meeting in Batumi, the same first-of-its-kind claim and the same 31 ministers — no asymmetry. *The transferable lesson is cheap: when a non-English register answers, ask whether it answers in English BEFORE drafting a translation. This desk asked at the fourth cell and only because the gender question sent it there.* **CELL 4 FILLED IN THE SAME RUN — the Arabic composed, 1,270 words, title 55/100, dek 163/200, five annotations matching the English set URL for URL and every pair field identical.** **AND THE GENDER CONSTRAINT WAS MET BY GRAMMAR RATHER THAN BY A DECLARATION, WHICH IS THE HARDER OF THE TWO.** The first composition failed its own annotation: it wrote `بوصفها` on both centre officials, `تُسمّيه` on the minister and `القائلُ` as an epithet — **four gendered references to three people whose register supplies no gendering token in either of its languages**, inside a piece whose annotation says exactly that. Arabic marks gender on the third-person verb and pronoun, so the cheap exit was to declare the masculine an unmarked default and move on. **It was not taken.** Instead **no verb and no pronoun is predicated of any of the three in either the body or the annotations**: the statement and the ministry are the grammatical subjects throughout, the person enters as `والاسمُ في البيان` (*the name in the statement*), and each official is set as a dash apposition — name, then the post the register gives, with nothing between. Re-swept afterwards: the five residual `بوصفه` / `بوصفها` / `حضره` tokens all refer to **objects** — the string `91`, a content-type, a presentation — and none to a person. *#86 and #134 forbid reading a gender off a name. A composition that writes one anyway and declares the limit in its annotation has obeyed the letter and spent the ruling's whole purpose; the grammatical cost of obeying it properly was one restructured sentence and two dashes.* **CELL 5 FILLED IN THE SAME RUN — APPROVED with FOUR repairs, and the numeric channel clean** (`content-drafts/verdicts/ar/2026-11-30-georgia-pisa-2025-rank-not-in-the-chapter-arabic-gate.md`). **No numeric drift: 62 distinct numerals in the EN body against 60 in the AR, and all four differences are ORTHOGRAPHIC** — the Arabic spells `24`, `31`, grade `10` and *Chapter 2* in words, and each was run down by hand rather than counted as a gap. Every load-bearing figure is in both editions. *An unstripped compare would have reported the `،`/`,` difference as drift, which is why the trailing punctuation came off first.* **THE GATE'S REAL FINDING IS REPAIRS 1 TO 4 AND IT IS A HOUSE RULE, NOT A STYLE NOTE:** the Arabic edition had quoted the minister **in English** — a forty-word Latin-script block quote inside an Arabic body carrying the piece's central claim, **with no Arabic rendering anywhere**. The brief had already settled the principle for Georgian (*quoted in Georgian, Arabic rendering outside the quotation marks*) and **the composition had not extended it to English, because English in an Arabic body does not LOOK foreign to a composer who reads both.** The rule it breaks is that **a hedge in a citation must appear in the sentence that uses it** — and the hedge here was in English too. Four renderings added outside the quotation marks, the hedge among them. *An Arabic edition that quotes a claim in English and leaves its hedge in English has composed the accusation and translated none of the defence.* **And one note is PRINTED rather than guessed:** `qa_arabic_shaping` and `qa_arabic_joining` have never been shown Georgian script in an Arabic body, and **this gate cannot show them** — both need a headless Chrome over `dist`, the pair is correctly still in `content-drafts/drafts/`, and a held piece is not built, so **cell 7 is the first moment either gate is asked anything.** Georgian is unicase and non-joining so silence is expected, **but this desk's expectation of silence is not evidence of it** (#163 read in the other direction); cell 7 reads their output. `غيفي ميكانادزه` is marked **PROVISIONAL** under #28(b) and the two centre officials take **no** Arabic transliteration deliberately, their Georgian and Latin register forms printed instead. **CELL 6 CLOSED 2026-11-30 BY THE DAILY RUN — FAIL WITH ITEMS ON THE CENTRAL CLAIM, spine repaired in-run and RE-VERIFIED PASS, seven corrections plus one restatement** (`content-drafts/verdicts/2026-11-30-georgia-pisa-2025-rank-not-in-the-chapter-verification.md`). Nine registers re-fetched from this runner and nine reproduced — the OECD capture to its full declared sha256 at 2,426,000 bytes, and **three of the NAEC probes BYTE-IDENTICAL at 76,035, 56,535 and 1,283,420** with their declared hash prefixes. **THE FINDING THAT REOPENED THE SPINE IS A ROW COUNT: Table I.2.1 has exactly NINETY-ONE data rows**, no average among them, in strictly descending order of mean score from 597 to 317, and **Georgia is the 58th of them at 422** — so the minister's *91 countries worldwide* is the chapter's own population and the draft was about to report it absent on the evidence of a string search that returned a bibliography page range. *#163 one piece later, in the other direction: a string search cannot count rows.* **The second finding is the chapter's own EIGHT improvers**, which is a significance-filtered count: twelve systems in I.2.6 are positive in all three subjects and exactly eight are positive AND marked in all three — Georgia, Cambodia, Jordan, Montenegro, the UAE, Thailand, Türkiye and the Philippines, with Saudi Arabia, Costa Rica, the Slovak Republic and El Salvador falling out — so the number the chapter prints in prose is reproducible ONLY through the colour channel, and **the body said the chapter *names* them where it only counts them**. **The third: I.2.9's Georgian mathematics +8 carries NO significance mark**, so half the decade claim rests on a figure the chapter does not distinguish from zero; science +10 and reading −17 are both marked. **And two of the seven corrections were a build and a ruling away from shipping:** the English frontmatter was NOT VALID YAML (`Georgia\'s` inside a double-quoted scalar, an undefined escape that makes a parser refuse the whole document — it would have red cell 7's first build), and the Arabic body opened a movement with `كان يصفه`, an elided third-person subject, which **is a masculine verb with no token for a token sweep to find** (#86 / #134 need every verb to have a NAMED subject, not merely no gendered noun). Also repaired: four provenance strings labelled `sha256` were 31- and 32-character prefixes, now full digests; the archive window was re-swept and is 336 items over 14 May to 29 November, not 13 May to 18 November; and the negative was re-measured by a DIFFERENT paging of the same endpoint — one request at `pageSize=100`, 45,871,150 bytes, the same 24 posts, newest 2023-12-05. **CELL 7 FILLED IN THE SAME RUN — and the flip cost is measured rather than left for the gate.** Hero still drawn (two combs: 91 ticks with the 58th orange, 74 ticks with the 1st orange, and nothing joining them because the chapter prints no rank), og card rendered at 2,062 bytes and LOOKED AT, Georgia added to `web/src/lib/i18n-geo.ts`, the pair placed in the collection HELD with both assets withheld from `dist` (`qa_held_assets` CLEAN at 3 held slugs). **THE LOCAL FLIP PROBE WAS RUN, per the UAE binding — flags flipped on disk, full build, flags returned:** `qa_arabic_shaping` and `qa_arabic_joining` are **CLEAN over the Georgian spans in the Arabic body**, which is the question cell 5 could not ask and the first Georgian script either gate has ever been shown; `qa_claim_registers --check` red on four cited registers with no row and **was cleared IN ADVANCE by the network `--emit`**, so that gate cannot red the flip; and **`qa_annotation_figures` owes 86 annotation quantities their provenance**, against Mongolia's 103, Brunei's 57 and Uzbekistan's 12. **Three of the four Georgian registers hold NO archive snapshot at all** (only `naec.ge/post/list` is archived, and its newest snapshot is 2021-10-12), so this piece's re-verifiability rests on the two independent direct reads this desk has made of them and on nobody else's copy. **Cell 8 is the only cell left, its rails name no held slug, and ITS PRICE WAS PRE-PAID IN THE SAME RUN: all 86 untraced annotation quantities now carry provenance in 44 rows, `qa_citation_identity` and `qa_claim_registers` were cleared in advance for all four Georgian registers, and a second full flip probe left `qa_annotation_figures` GREEN with the flags on.** The probe also found the one gate a flip cannot dodge: **`qa_body_links` reds the build on a flipped piece nothing points at**, so this flip owes reciprocal rails from `2026-11-28-uruguay-pisa-2025-own-account`, `2026-11-27-uzbekistan-pisa-2025-only-in-students` and `2026-11-27-saudi-pisa-2025-two-clocks-disagree` in the same commit, both editions. **And one annotation figure was reconciled rather than left to contradict the body: the OECD entry said `Table I.2.1, 92 rows` while the piece now turns on NINETY-ONE — 92 is the parsed row count including the header, and both halves are now printed in both editions so neither can be read as the other.** So this piece may flip on any day, and what it costs that day is the flag, three rails and the publish gate. |
| ~~`2026-11-28-uruguay-pisa-2025-own-account`~~ | **8 of 8 — SHIPPED 2026-11-30** | **FLAGGED by the 2026-11-30 content run, which executed the order four consecutive runs had recorded rather than re-deciding it.** Gate: `content-drafts/verdicts/2026-11-30-uruguay-pisa-2025-own-account-publish-gate.md`. Edition 06's EIGHTH. **The flip cost THREE red gates and the third one found a real defect in a body that was about to be served:** `qa_claim_registers --check` on all four Uruguayan registers (cleared by `--emit` — three archived, and **the executive report `live-only`, no archive anywhere holding the 6,397,306-byte document this piece's spine rests on**), `qa_citation_identity --check` on the same four, and `qa_annotation_figures` on **44 quantities over 26 distinct tokens, cleared by 26 hand rows**. **Gate 2 did not merely clear — it caught the English annotation having stripped the diacritics out of its own Spanish quotations**, `anos` for `años` and `matematica` for `matemática`, where the EN body, the AR annotation and 18 other EN files in the corpus all carry them. Six repairs, and all three HTML registers then read `confirmed` where two had read `partial`. **And item 169's unchecked class — a Madār title quoted in a body — was checked by hand for this flip and found 1 of 6 wrong in each edition:** the Uzbekistan title cited truncated at its comma, repaired to the full title in both. **The hub decline was taken a THIRD time and is no longer a deferral:** the cap holds at six, the reason is written into the gate, and the real repair is named — an article page carries no link to its own edition, which is the surface that scales where a six-item hand rail cannot |
| `2026-11-29-brunei-pisa-2025-paragraph-only-in-malay` | **7 of 8** | **CELL 7 FILLED 2026-11-29 BY THE EVENING CONTENT RUN — the pair is in the collection HELD, with its still and og card on disk and withheld from `dist`, and Brunei Darussalam added to the Arabic display map.** Still `web/public/stills/2026-11-29-brunei-pisa-2025-paragraph-only-in-malay.svg`; og card **797 bytes**, rendered from it by `web/scripts/make-og-card.mjs` rather than drawn twice. **THE DRAWING IS THE PIECE'S SECOND FINDING AND NOT ITS FIRST, AND THE REASON IS THE SCALE RULE RATHER THAN A PREFERENCE:** the first finding is a paragraph present in one language and absent in another, which has no true zero and no unit, and the third is a disagreement between counts of systems — so the still draws the two clocks, where one quantity is measured twice in one unit. One rule is the decade I.2.9 fits its trend across, 2015 to 2025, at seventy pixels to the year, with its four ticks at the four cycles that table's own note names; both uprights are Brunei's change in mean **reading** performance at five pixels to the score point from the rule as zero. Orange above, at the decade's midpoint, is I.2.9's **+27**, the figure only the Malay edition carries; ink below, at the three-year span's midpoint, is I.2.6's **−4**, the movement both editions describe. Each upright stands at its own span's midpoint because a regression slope across four cycles has no date, and the `desc` says that the midpoint is a position and not a year. **The four, the six and the five are deliberately NOT in the drawing** — a count of countries and a score point do not share a scale, and a still that put them on one would be a composed figure, which this publication forbids on a page and should not smuggle into an asset. **AND IT IS THE FIRST STILL IN THIS EDITION WHOSE `desc` RECORDS #163 INSTEAD OF REPEATING THE CLAIM #163 KILLED:** it states that significance is unmarked in this drawing and that the chapter does carry it, in every figure cell's inline `background-color`, which is in the served bytes after all. **AND WRITING THAT SENTENCE FOUND THE DEFECT STILL OPEN IN FOUR ASSETS, THREE OF THEM ALREADY SERVED.** A sweep of `web/public/stills/` for the dead clause returns `2026-11-26-qatar-pisa-2025-two-of-three`, `2026-11-27-saudi-pisa-2025-two-clocks-disagree` and `2026-11-27-uzbekistan-pisa-2025-only-in-students` — **all three approved and on the origin** — plus held Mongolia, which would have published it on 12-01. Each carried the same two-clause sentence: *nothing in the drawing asserts statistical significance* (TRUE, and kept) *because a colour is not in served text* (FALSE since this morning). **Repaired in this run's second commit in all four, the true half kept and the false reason replaced with the corrected one, each `desc` naming what it used to say.** *The 11-29 DEFECT sweep cleared five served BODIES and stopped at the body: a still's `desc` is served bytes nobody greps, and the four assets went on asserting the thing the bodies had just retracted. #163's own lesson, one surface further out — the sweep's silence about SVGs was not evidence that the SVGs were clean, it was evidence that nobody had asked them.* **THE EDITOR'S DECISION OWED AT THIS CELL IS MADE: THE OVERRUN IS TAKEN, NOT CUT.** The Verifier handed cell 7 a choice in writing — 1,946 words against the brief's 1,500 to 1,800, the excess being the ~210 words the colour correction cost — and *either take the overrun or name the cut*. It is taken. **Measured again here from the collection file rather than from the hand-off, the body is 1,945 words**, and the 146 over are the section that tests the ministry's four, rules out the one narrowing that could explain it, and says so; trimming a correction to meet an envelope is trading quality for a number, which is the one trade this operation does not make. Caps re-measured from the written files: EN title 39/100, dek 184/200; AR title 33/100, dek 137/200; AR body 1,599 words. *(The hand-off said 1,946 and the file says 1,945 — a one-word difference recorded rather than smoothed, because this piece has now had five hand-off counts asserted before the artefact was final and the only fix that works is to take the count from the file.)* **THE ARABIC ALT IS COMPOSED IN ARABIC, NOT CARRIED ACROSS** — Mongolia's AR `hero.alt` is the ENGLISH sentence, which is the one place in that pair where the composition rule lapsed, and it is repaired in the same second commit. `qa_pair_frontmatter` green at **56 pairs, 53 approved and 3 held**, 832 source URLs, 7/7 declarations used; `qa_held_assets` withheld **6 assets for 3 held pieces** in this run's own build; `npm run build` exit **0** with all twelve build-job gates green. **THE FLAG IS NEXT AND IT MAY NOT MOVE BEFORE MONGOLIA'S** — `2026-11-28-mongolia-pisa-2025-second-cycle` is in this piece's own `related:` and is `approved: false`, so flipping Brunei first would publish a rail to a 404; five of its six rails are approved. **AND THE FLIP COST IS MEASURED HERE RATHER THAN DISCOVERED AT THE GATE** (the binding rule from the UAE flip): both flags were flipped in this run, `qa_annotation_figures` was run, and it reverted. **57 annotation quantities will owe provenance at this piece's flip** — against Mongolia's **103** and the **12** the Uzbekistan flip cost on 11-29. The cause is the same as Mongolia's and it is the piece's own rigour rather than a defect: two byte counts six apart, a view counter at 818, a 3,162-character count, five capture sizes and the table-cell arithmetic of 216, 33, 133 and 50 all live in the annotations and most of them are in the ANNOTATION ONLY, which is #114's whole subject. So this flip is an hour's work and not twenty minutes, and the twelve-row Uzbekistan flip is not the right prior for it. Previously: **CELL 6 CLOSED 2026-11-29 BY THE DAILY RUN — FAIL WITH ITEMS ON THE PIECE'S THIRD SECTION, SIX CORRECTIONS APPLIED IN BOTH EDITIONS AND RE-VERIFIED PASS** (`content-drafts/verdicts/2026-11-29-brunei-pisa-2025-paragraph-only-in-malay-verification.md`). **THE PIECE'S MOST CAREFUL PASSAGE WAS BUILT ON A LIMIT THAT DOES NOT EXIST.** It said Table I.2.9 marks statistical significance by the colour of the cell and that *a colour is not text*, so the one narrowing that could reconcile the ministry's **four** with the chapter's **six** could not be tested here. **The mark is in the served bytes** — an inline `background-color` on every figure cell, in **eleven of the chapter's fourteen tables** — and the narrowing was run at the Verifier's desk in four minutes. **It gives FIVE:** Cambodia, Türkiye, the Philippines, Qatar and Brunei Darussalam carry the positive mark on all three, and **Chinese Taipei drops out on a mathematics trend of +9 that carries no mark.** The legend's three swatches are PNGs, so the colour-to-meaning mapping is not in text and was instead **forced by the table**: of I.2.9's 216 figure cells, 33 carry `#DAE9F8` and all 33 hold positive numbers, 133 carry `#D9D9D9` and all 133 hold negative numbers, 50 carry no colour and hold both signs — **no exception in either direction.** So the register's four is still not what the table gives, and it is now unexplained *after* the obvious explanation was tested and ruled out. **WHY FOUR CELLS AGREED: all four read the chapter through a table parser, and a parser that extracts cell TEXT is blind to cell ATTRIBUTES by construction — *an instrument's silence about a property it does not extract is not evidence that the property is absent*, which is #57 moved off a count and onto a byte.** **SECOND STRUCTURAL CORRECTION, SAME CAUSE ONE REGISTER OVER:** the hand-off's `OECD-average-500 resolved: NO` was wrong — the chapter's own running text says *'In computational problem solving, the average score among OECD countries is 500 score points (Table I.B1.2a.4).'* The claim about **Table I.2.4** was right and the inference from the table to the chapter was not. **THIRD: `sources[]` DID NOT EXIST IN EITHER EDITION**, while the cell-4 note asserted in writing that it had been written *in four entries* and the Editor's cell-3 instruction had numbered it precisely because three consecutive pieces reached cell 7 with none — *an assertion that a thing has been done reads at the next gate exactly like the thing having been done*, which is #57's inverse and worse, because it recruits the next reader. Composed in-run for both editions, **five entries each**, from all five registers re-opened at that desk. **FOURTH: the closing ceremony was 11 November, not *two days later*** — the register's text gives 11 November in both its languages and calls it the conclusion of a two-day consortium, while its URL path reads 11/12; **the brief warned about exactly this trap at cell 1 and the draft fell into it through a RELATIVE date, the one form the warning did not enumerate.** Third relative-date defect in this edition. **FIFTH: R1 and R3 do not reproduce their byte counts** — 312,436 and 333,464 at the Verifier's desk against 312,430 and 333,472 at compose, each desk byte-stable within itself across four fetches including one under a different user agent, R2 alone reproducing exactly; cause identified in the document (a server-rendered view counter, four rotating WordPress AJAX nonces, a newest-posts widget), so **no sha256 is declared for R1, R2 or R3** and the text is declared instead. *Repeatability inside one session is not reproducibility across sessions, and only the second is what a declared hash promises a reader.* **R4 and R5 reproduced to the digit** (2,426,000 B / `e5a429b0…a71` and 1,468,371 B / `096bb651…66a5`). **SIXTH: the EN hand-off carried no cap line at all** (2026-07-27); measured at cell 6 as EN dek 184/200, title 39/100, both inside cap. **EVERYTHING ELSE REPRODUCED AT A SECOND DESK:** the Malay-only paragraph verbatim and in position, the English half at **3,162 characters** with no `four`, no `2015` and no word for a rise, I.2.9's 72 entries and all eighteen figures of the six, I.2.6 −6/−4/−7, I.2.3 439 with its subscales, I.2.4's 496 and its absent average row, the delegation list in the register's own order, #86 at 2 of 2 by two routes, and `related:` at the cap of 6 with five approved. **Arabic gate re-run on the changed passages and APPROVED WITH THREE CORRECTIONS** (`content-drafts/verdicts/ar/…-arabic-gate-addendum.md`). **THE PIECE IS NOW 146 WORDS OVER THE BRIEF'S ENVELOPE** — EN 1,946 against 1,500 to 1,800 — and the Verifier flags it for the Editor rather than trimming an envelope that is not its own. **CELL 7 IS NEXT, and the flag may not move before Mongolia's does.** Previously: **CELL 5 APPROVED 2026-11-29 WITH SIX CORRECTIONS** (`content-drafts/verdicts/ar/2026-11-29-brunei-pisa-2025-paragraph-only-in-malay-arabic-gate.md`), register-quotation count unchanged at 10, none touching a figure. **Cell 6, the Verifier, is NEXT RUN by rule** (2026-09-06). **THE EXPENSIVE CORRECTION IS NOT ABOUT ARABIC:** the composition claimed this publication has declared an asymmetry between its two editions on **twelve** pieces, in the very sentence where the piece concedes its own position. **It is SEVEN**, and `qa_pair_frontmatter` prints `7/7 declarations used` on every build — *one command, already wired, already run four times in this run for other reasons.* **This is the Uruguay self-citation class with its sign reversed: there the defect was a claim with NO checker; here the checker exists, gates the build, and the claim still reached cell 5, because a number about ourselves feels like memory rather than like a citation and memory does not trigger the reflex to verify.** Rule written at the gate: **a count of Madar's own corpus is a cited figure and is read from the instrument that maintains it, every time.** Corrected in BOTH editions, and the concession is stronger for it — seven declared asymmetries over fifty-five pairs is a governed minority practice, which is a better answer to the hypocrisy question than twelve. The five Arabic corrections: an accusative subject on `افتتح` in the sentence naming a human; the calque `هناك` for `ثمّة` *in a piece whose subject is the difference between composing and translating*; `مدار` for `هذه النشرة` in running prose; one spelling, three times; and **`«Wawasan Brunei 2035»` stripped of guillemets** — the marks were TRUE but sat in a list of topics where they invited the whole list to be read as quoted, *the mildest form yet of the boundary error that cost Uruguay three corrections and Mongolia one.* **#86 confirmed 2 of 2 with every attaching verb, adjective and pronoun checked** — the check that failed on Mongolia. *And the gate became the FOURTH hand-off number defect on this piece in the sentence promising it would not, carrying 1,426 words and `11 and 11` spans that its own corrections had just falsified: the lesson fails not because it is forgotten but because a verdict's numbers are the only part that must be re-read against a file that changed while the prose was written. Counts are taken LAST, from the corrected file.* Previously: **CELL 4 COMPOSED 2026-11-29, same run — AR at `content-drafts/drafts/2026-11-29-brunei-pisa-2025-paragraph-only-in-malay-ar.md`, dek 137/200, title 33/100, 1,426 words against the English's 1,754. Cell 5, the Arabic Editor's gate, is next.** **AND THE COMPOSER'S MECHANICAL `«…»` AUDIT FOUND AN ORPHAN, WHICH IS THE MONGOLIA CELL-3 DEFECT RECURRING IN THE SAME EDITION:** the sweep returned **10 of 11** and named the one span matching no declared register — *760 000 students across 91 countries and economies*, the OECD's launch press release, **quoted by both editions and cited by neither**. Added as **R5** (capture `20261115232402`, 1,468,371 bytes, sha256 `096bb651…66a5`), so **`sources[]` takes FIVE entries and not the four the Editor's own cell-4 instruction specified — the instruction is superseded by the audit.** *The English edition's own span check had passed at 8 of 8 and missed it because the clause is in ITALICS rather than quotation marks: a span audit is only as wide as the markup it recognises.* And the Editor read past it at cell 3 **having personally verified that same clause against that same press release at the Mongolia cell-6 verdict three hours earlier**, which is exactly what makes a recognised quotation invisible. **#86 COMPOSED 2 OF 2 BY TWO DIFFERENT ROUTES** — feminine off the register's own pronoun *in her capacity* (#86's primary route), masculine off `bin` and `Awang` (#134's morphology clause) — and both names stay in the register's Latin orthography in both editions under #141, with `Acting` carried into Arabic as `بالإنابة`. **Nothing was sent back to the English**, checked explicitly: every unit word the Arabic forces was already there, **because the Editor's repair 5 at cell 3 had put it there one cell before the cell that usually finds it.** *Three hand-off numbers on this piece have now been asserted and corrected across three cells and two languages — EN spans and words at cell 2, AR dek and words at cell 4 — and the cause is procedural: a hand-off count is written in the same keystroke-run as the prose it describes, before the artefact is final. Take the count AFTER the file is written, from the file.* Previously: **CELL 3 PASSED 2026-11-29 WITH FIVE REPAIRS, all closed in-run** (`content-drafts/verdicts/2026-11-29-brunei-pisa-2025-paragraph-only-in-malay.md`), title taken as drafted, word count accepted at **1,754 — the first piece in four to land INSIDE its brief's estimate**. **Cell 4, the AR composition, is next.** **The repair that matters is a DATE ARITHMETIC defect, the SECOND in two pieces:** the draft wrote *three days short of a fortnight ago* of an event that ran 10 to 12 November, which is seventeen to nineteen days, and wrong in the direction that makes it sound fresher. *Mongolia's `Eleven days into this edition` passed five cells and was caught at cell 6 this morning; the same class was caught here at cell 3, by the desk that passed it last time, because a verdict written three hours earlier told it where to look.* **Standing instruction added at this cell: a draft that counts elapsed days instead of naming dates has its arithmetic done at cell 3 every time — better, name the date and delete the count.** **The Test 4 repair is the sharp one:** the draft's closing section compressed the finding into *the country that published two different accounts of its results*, which **the piece's own evidence contradicts four sections earlier** — one statement, two editions, agreeing line for line but for one paragraph. *That is how a careful piece becomes an accusation in its last paragraphs: not by adding a claim but by compressing one.* Also repaired: a 3,240-character count the reader could not reproduce without our markup-stripping (#26's shape turned on our OWN measurement), a proprietary *for us* in the opening sentence, and the unit word added where two score-point figures meet. **#86 ENGAGES THROUGH ITS PRIMARY ROUTE FOR THE FIRST TIME THIS EDITION** — the register writes *in her capacity as the PISA Governing Board Member for Brunei Darussalam* of the Permanent Secretary, so the determination is read off a PRONOUN rather than off #134's morphology fallback, and the Acting Minister's off `bin` and `Awang`: **the first Ed06 pair that gets to MAKE a determination rather than decline one**, after three pieces corrected for getting the declining wrong. The Editor ruled three open questions: the concession section about Madar's own two editions **stays at its length, not overruled and not cut**; the ministry's five ranks **stay out entirely**, which is further than the brief required; and the ministry's unresolved *OECD average, which is 500* **stays inside the ministry's quotation marks**, Table I.2.4 having been parsed in full and printing no OECD average row. Previously: **CELL 2 FILLED 2026-11-29, same run — EN draft at `content-drafts/drafts/2026-11-29-brunei-pisa-2025-paragraph-only-in-malay.md`, 1,740 words, dek 184/200, title 39/100. Cell 3, the Editor's five-test verdict, is next.** All three Brunei registers were re-fetched at compose (#101) and came back **BYTE-IDENTICAL on two independent fetches** — 312,430 / 316,521 / 333,472 bytes — **with no per-response nonce, unlike `eec.mn`**, so the second channel exists for the registers themselves and not only for their figures. **8 of 8 quoted spans verbatim, seven English and one Malay**, plus 4 of 4 unquoted reproductions. **The draft prints NONE of the ministry's five ranks as Madar's own** — Chapter 2 prints no ranks and this publication writes no ordinal, as it refused to for Mongolia. **One operand is UNRESOLVED and the draft says so rather than smoothing it:** the ministry's *4 points below the OECD average, which is 500* — Table I.2.4 was parsed in full and prints **no OECD average row**, so the 496 is confirmed from the table and the 500 stays inside the ministry's own quotation marks. *And the drafter's own hand-off asserted `9 of 9 EN, 2 of 2 Malay` spans and `1,612` words, and BOTH were wrong until the counts were taken rather than estimated — the fourth consecutive piece on which a hand-off number was asserted and false, recorded in the draft itself rather than quietly fixed.* Previously: **COMMISSIONED 2026-11-29 by the morning content run — the board is back to THREE in flight, the plan's floor met again.** Brief `content-drafts/briefs/2026-11-29-brunei-pisa-2025-paragraph-only-in-malay-brief.md`, recon `content-drafts/recon/2026-11-29-ed06-brunei-moe-first-party-read.md`. **Cell 2, the EN draft, is next.** **THE EDITOR'S STANDING CONDITION IS MET WITH NO CAVEAT, WHICH IS A FIRST FOR THIS EDITION.** Eight more doors were walked this morning and seven closed — Indonesia's ministry OPEN and carrying zero `pisa` in raw bytes, decoded text, press index and site search; its standards agency behind a *One moment, please* bot wall; **Cambodia's ministry returning `Request Rejected`, a WAF refusal and not a wall**, which costs the edition the largest decennial trend in the table (+72); the Philippines 403; Morocco, Kazakhstan and Palestine silent; Malaysia open and empty. **`www.moe.gov.bn` answers 200 with 360,507 bytes and THIRTY-THREE occurrences of `pisa` in its served front page**, and it names two people with their posts on pages dated 10 and 12 November 2026 — **Dato Seri Paduka Dr. Awang Haji Norarfan bin Haji Zainal, Acting Minister of Education**, and **Dr. Dayang Shamsiah Zuraini Kanchanawati binti Haji Tajuddin, Permanent Secretary (Core Education)**. *Mongolia's condition was met on the register and DATED on the name; this one is met in the present tense, which is what the condition was written for.* **#86 and #134 ENGAGE WITH A LICENCE for the first time in this edition**: `bin` with `Awang` and `binti` with `Dayang` are printed morphology, which #134 admits as evidence, so the Arabic composes `2 of 2` determinations FROM THE REGISTER rather than declining them. **THE PIECE: Brunei published its own reading of PISA 2025 on the launch day itself, in English and Malay on one page — and the MALAY CARRIES A PARAGRAPH THE ENGLISH DOES NOT**, the most favourable one in the release: that reading rose markedly while falling in most countries, and that Brunei is one of **four** systems rising in all three domains 2015 to 2025. Taken to the chapter, three things come back. The decade claim about Brunei is **TRUE** (I.2.9 +13 / +27 / +8). The two sentences run on **two different clocks** — the English *slight decline across all domains* is I.2.6's three-year −6 / −4 / −7, the Malay's rise is I.2.9's ten-year +27 — **and only one language edition is told there are two rulers**, which is the Saudi piece's finding arriving inside a single press release and split by language instead of by table. And **the table shows SIX, not four** — Cambodia, Türkiye, the Philippines, Qatar, Chinese Taipei and Brunei — **but this publication cannot close that gap**, because the one candidate narrowing is statistical significance and I.2.9 marks it **by cell colour**. *The colour limit has twice stopped Madar making a claim of its own; this is the first time it stops us settling somebody else's, and the piece is built on that symmetry rather than on a catch.* The brief forbids imputing motive in nine parking conditions and requires one short paragraph conceding that **a publication which composes rather than translates is the last one entitled to be surprised that two editions differ.** Six rails named at cell 1, which is the cap |

**WHAT THE DAILY RUN FOUND FIRST, AND IT IS THE DAY'S DEFECT.** The content run's own closing commit
`b8c18eb` **red the build on `main`** — a single stray `|` inside the Uruguay row's prose gave it six
pipe-fields against a five-field header, `qa_register_shape` failed, `npm run build` exited 1, and the
deploy and verify jobs were **skipped**. So `astro-pages.yml` run 46103196013 is a **failure on the current
HEAD**, the strand stood at **14 commits on `main` that no successful deploy has carried**, and the UAE
piece the ledger records as SHIPPED 2026-11-28 **was not served for ten hours while this file said it was.**
Repaired in one character by the daily run, build green on all 40 gates, pushed, and the deploy dispatched
by the post-run publish step. *The gate was right, ran where it was meant to run, and named the file and
the line. What failed is that the content run wrote a table row and did not build before committing it —
and a ledger row about a held piece took a shipped piece off the origin, which is the 2026-10-20 class
through the one door nobody had used yet: not a content defect and not an asset defect, but a **prose**
defect in the operation's own bookkeeping.* Binding, and it is one line: **the run that edits a
hand-maintained table runs `python3 agents/tools/qa_register_shape.py .` before it commits** — 1,087 files
in under two seconds, against a deploy.

**PREVIOUS HEADER, KEPT AS THE RECORD IT IS: THREE ROWS IN FLIGHT AT THREE DIFFERENT CELLS — 8, 6 AND 1.**
*(Written by the content run, and already stale when it was written: Uruguay reached cell 6 later in the
same run.)*
*(The UAE row flipped this morning and left the board at two. It was restored to three in the same run by
commissioning Uruguay — **and only after the Editor's standing condition was satisfied in writing rather
than waived**: the seventh piece of this edition may not be commissioned without a named human from a
reachable non-OECD register, or the edition stops at six. Eight ministry doors were tested to find one.
See the Uruguay row.)*

**PREVIOUS HEADER, KEPT AS THE RECORD IT IS: BOARD AT THE CLOSE OF 2026-11-27 — THREE ROWS IN FLIGHT AT
THREE DIFFERENT CELLS, 6, 6 AND 3.**
*(Updated by the evening content run of 2026-11-27, which took the Saudi row from cell 1 to cell 2. The two
live rows now sit at DIFFERENT cells — Saudi at 2, the UAE at 1 — which is the plan's "three or more in
flight, at different cells" holding rather than three rows stacked on one cell.)*
The Qatar row below **shipped this afternoon** and left the board at two, so a third was commissioned in the
same run rather than left for tomorrow — the plan requires three or more in flight precisely so a day cannot
depend on a piece composed that morning.

| Row | Cell | Next job |
|---|---|---|
| ~~**The UAE on all three lists** · `2026-11-26-uae-pisa-2025-all-three-lists`~~ | **8 of 8** | **SHIPPED 2026-11-28** as *The UAE is on every list but one line*, Edition 06's fifth. Cell 6 VERIFIED with five corrections all applied in-run (`content-drafts/verdicts/2026-11-28-uae-pisa-2025-all-three-lists-verification.md`) — **four of four provenance triples reproduced on an independent re-fetch**, 23 of 23 EN spans and 29 of 29 AR Latin-bearing spans verbatim in **two independent captures each**, and the twelve-row count re-derived from the parsed table in both. The five corrections: the Arabic annotation denied a forced gender determination it was making twice in its own clause (#86's remedy applied, both editions); the central both-clocks finding read as unique and **Montenegro and Türkiye share it**; *the only number in this chapter* outran its own qualifiers; *every list a system can be on* was contradicted by the chapter's own highest-performers sentence; and the Arabic Chapter 2 note printed the Slovak Republic's whole three-subject row inside a list of five reading figures, **under `سلوفاكيا` where the chapter prints *the Slovak Republic*** — the Arabic gate's own correction class, surviving one cell later in the annotation the gate did not sweep. Cell 8 gate: `content-drafts/verdicts/2026-11-28-uae-pisa-2025-all-three-lists-publish-gate.md` |
| **Uruguay, the first system in this edition that answered for itself** · `2026-11-28-uruguay-pisa-2025-own-account` | **6 of 8**, cells 1, 2, 3, 4, 5 AND 7 FILLED 2026-11-28 — brief `content-drafts/briefs/2026-11-28-uruguay-pisa-2025-own-account-brief.md` off recon `content-drafts/recon/2026-11-28-ed06-uruguay-pisa-anep-first-party-read.md`; draft `content-drafts/drafts/2026-11-28-uruguay-pisa-2025-own-account.md`, 1,598 words, dek 186/200, **6 of 6 quoted spans verbatim** | **cell 6, the Verifier's verdict — NEXT RUN, by rule.** Two cells remain, 6 and 8, **CELL 7 FILLED 2026-11-28** — still `web/public/stills/2026-11-28-uruguay-pisa-2025-own-account.svg` and a valid 1200x600 og card, **looked at rather than assumed**. The drawing is the piece: three uprights are Uruguay's own three means **drawn from a TRUE zero rule at 0.85 pixels to the score point**, close in height because the three figures are close and *the baseline is not truncated to make a difference look larger than the register reports*; above the science upright alone stand **two small marks of equal size at exactly the same height**, the OECD's 445 and Uruguay's 444.5, one ink and one orange **because there are two authors and not two values**; and above the reading and mathematics uprights there is **nothing**, which is the rest of the piece. The pair is in `web/src/content/**`, held, and the invariant was asserted: 3 held pieces, 6 withheld assets, no page, no sitemap entry. **TWO SCHEMA/VOCABULARY DEFECTS CAUGHT AT THIS CELL:** `region: Latin America` in BOTH editions, where the controlled enum is **`LatAm-Caribbean`** — the piece would not have built — **and, far worse, the English edition had NO `sources[]` BLOCK, exactly as the Uzbekistan pair did one row above.** **The hand-off claimed in writing that it did**, in the same paragraph where it congratulated itself for noticing the Uzbekistan instance; the claim was false when written and was found at cell 7 by a check run for another reason. So the escape is now observed **twice in two consecutive pieces**, the second time surviving a hand-off that named it, an Editor's verdict that re-fetched all six registers, an Arabic composition built from all six, and an Arabic gate. ***Every one of those steps read the registers; not one read the frontmatter*** — and `qa_pair_frontmatter`, which reads source files and includes held pieces and would have failed it instantly, **cannot see the artefact until cell 7, after every cell that was supposed to catch it.** Six sources now written, same six URLs in the same order as the Arabic so the pair agrees, and **this row is not blocked on any door**. **CELL 5 FILLED 2026-11-28, APPROVED** — `content-drafts/verdicts/ar/2026-11-28-uruguay-pisa-2025-own-account-arabic-gate.md`, **four corrections, span count identical before and after, 7 and 7**. **#160 GAINS ITS FOURTH CONFIGURATION AND THE RULE SIMPLIFIES:** Jordan's Arabic register made English weak, Thailand's Thai register made Arabic the forced and better channel, Qatar's English register made the two equal — and Uruguay's Spanish register collapses into Qatar's, so *a register in ANY third language makes both editions equal, because neither can do anything but reproduce it.* **The asymmetry belongs to whether the register's language is one of ours, not to how far it is from ours.** The corrections: **the same three figures from one sentence of one report were rendered two ways in one piece** — `444,5` with the register's comma outside the quotation where `423.2` and `404.9` carried periods, *the decimal separator being the one piece of a foreign register a composer carries across the quotation mark without noticing, because it looks like fidelity*; **`«المنسّقة الوطنية»`, our own Arabic rendering wearing the marks that mean the register's bytes — the THIRD instance of one misuse in this pair**, the composer having caught `«reporte»` and `«R eport e»` in the body and missed the same thing in the annotation one screen later, *because a composer who has just learned a rule applies it to the text in front of them and not to the apparatus around it*; a `حال` accusative hung on a nominal predicate; and singular agreement after a dual `كلتا`. **The gate also records what it did NOT change: seven of the eight named people carry no gendered role noun in the Arabic at all** — the register gives each a function and not a title, so the Arabic names them without forcing a determination. *That is #86 obeyed seven times by silence in the same paragraph where it is obeyed once by evidence.* **CELL 4 FILLED 2026-11-28** — `content-drafts/drafts/2026-11-28-uruguay-pisa-2025-own-account-ar.md`, dek 170/200, title 41/100, 1,261 words, **7 of 7 Latin-bearing spans verbatim and 0 translated quotations**, composed from all six registers re-opened at compose time. **#160 HELD PREDICTIVELY FOR THE SECOND TIME:** a Spanish register makes Arabic the forced and better channel, both editions quote each Spanish span in Spanish, and the Arabic edition is here neither the weak channel nor the strong one but **the equal one**, which is the configuration a third-language register produces. **And #134 is LICENSED for the first time in this edition:** `/equipo` prints `Coordinadora nacional`, feminine where `Coordinador` exists, so the Arabic writes «المنسّقة الوطنية» **on the register's own token and not on the name** — composed the same day the Verifier corrected two Ed06 pieces for an Arabic determination nothing licensed, and *the contrast is the value: there Arabic was forced to choose with nothing behind it and the annotation denied choosing; here Arabic is forced to choose and the register has already chosen.* Two composition repairs, both caught by the composer's own span check: **`«reporte»` and `«R eport e»` were set in guillemets** though they are word-mentions and the second is deliberately in no register at all — *in this corpus `«…»` means these are the register's bytes, so a mention wearing those marks is a false claim of provenance*, and the span check flagged it `NOT FOUND` exactly as designed; and **two Madār titles carried tashkeel their own published Arabic editions do not**, all five now checked character for character against `articles-ar/`, because *a title is a claim about another artefact of ours and it is the claim we are least likely to check*. **TWO ITEMS RAISED, NOT FIXED IN-PIECE.** (1) **The Arabic edition has one mark where the English has two** — English separates a Madār title (*italics*) from a register quotation (**bold-quoted**) and Arabic uses `«…»` for both, corpus-wide, so no Arabic reader and no instrument can tell them apart; item-166 reasoning, a real population, to the queue. (2) **THE HAND-OFF IS THE DEFECT CLASS OF THE DAY, three instances in one run** — Uzbekistan's `eleven-name` list that both bodies had right, this piece's English hand-off with three wrong counts, and this Arabic hand-off's wrong word count plus **a third repair it listed that was never made**. *The hand-off is the only artefact in the gate that nothing downstream re-derives: the body is re-read, the figures re-traced, the spans re-run, and the note about all of them is believed.* **CELL 3 FILLED 2026-11-28 — PASS with four repairs, all closed in-run** (`content-drafts/verdicts/2026-11-28-uruguay-pisa-2025-own-account.md`), title **TAKEN with one word changed**. All four registers re-fetched at the Editor's desk and **R4's hash reproduced independently**. The repairs: **the one figure error in the piece was a document count nobody's argument rested on** — *four volumes* where the index lists an executive report, THREE numbered volumes and a technical report, *which is why it survived composition: a count no argument rests on is a count nobody re-reads* — and its repair carries a better fact, that **Uruguay numbered its volumes 2, 4 and 5 to the OECD's own scheme**, so the two report sets are built to be read against each other. **Test 2 was the close call the brief predicted**: Laura Noboa appeared once, in an acknowledgements position, and the attribution was moved to the pivot sentence so the reader learns who is answerable at the moment the figure is produced — *a report is not an agent; a programme with a named coordinator is* — while the Editor explicitly declined to go further, because no register says she decided to publish a reading mean and **the name carries attribution, not motive**. **The title imputed refusal** (*the report would not*) two paragraphs after the body declines that framing in writing, and **a title that contradicts the fence its own body builds is the worst place to carry an insinuation, because the title is what travels** into a tab, a preview and a feed where the fence does not go. And the kern threshold left the body for `sources[]`. **The drafter's page-citation question was UPHELD, not overruled**: a page number recovered from an extraction that does not reliably recover page boundaries is false precision carrying a citation's authority. **THE DRAFT'S FINDING: the two accounts agree, and the agreement is the setup rather than the piece.** The OECD's Table I.2.3 gives Uruguay's science mean as **445** and Uruguay's own executive report gives **444,5** — one number, one rounding convention, and the brief's parking condition 3 anticipated exactly that and forbade reporting it as a disagreement. **What the national report prints that the international one does not is a READING mean, 423,2, and a mathematics mean, 404,9** — and *Saudi Arabia's reading, up five and down eighteen* established that Chapter 2's fourteen tables print a reading mean for **no system at all**. So the question the chapter refuses is answered by the country, in Spanish, and by nobody else. **The corroboration check is the sharpest thing in the draft:** Uruguay's report retells the international top ten and the range 509 to 597, and Table I.2.1 parsed in full gives **the same ten systems in the same order with those exact endpoints** — a national register retelling an international one without drift. **#134 licensed for the first time in this edition**: `/equipo` prints `Coordinadora nacional`, feminine where `Coordinador` exists, so **Laura Noboa**'s determination is read off the register's own token. **And the drafter declined to quote two useful sentences** because the kerned PDF leaves a real hyphen inside a word in each (`en-tre`, `me-nor`) — *a quotation that reproduces our own tooling's damage is a claim about our tooling* — carrying their content as unquoted prose instead. Three open questions handed up, the live one being **page citation for a 76-page PDF whose extraction recovers reading order but not page boundaries**: the drafter chose document-level citation with a declared extraction method and asks to be overruled rather than print page numbers it cannot stand behind. **THE EDITOR'S CONDITION WAS MET, NOT WAIVED:** the Uzbekistan verdict made a named human from a reachable non-OECD register a precondition on piece 7, so it was run as a search specification. **Eight ministry doors tested and measured** — Cambodia's `moeys.gov.kh` answers **200 with 266 bytes that are a refusal** (`Request Rejected`, a WAF page: a 200 that is a no, on every path including `sitemap.xml`); the Philippines' `deped.gov.ph` is **403 direct AND 403 in its own 2026 archive captures**, the crawler having banked the block page, so that route is closed rather than slow; Vietnam, Mongolia and Guatemala do not answer; Jordan and Qatar re-tested and unchanged; El Salvador and Ceibal 403. **`anep.edu.uy` answered 200 — and carried exactly one `pisa` link.** That is *a register is a document, not a page* pointed at a ministry instead of at a report, and it opened `pisa.anep.edu.uy`, Uruguay's national PISA centre: **200, 87,980 bytes, Spanish, clean HTML**, with a team page naming **eight people** — **Laura Noboa, Coordinadora nacional**, and seven colleagues — and an index to **Uruguay's OWN four PISA 2025 volumes plus a technical report, dated Setiembre de 2026**, contemporaneous with the OECD launch. **So this is the first Ed06 piece that can set the OECD's account of a country beside that country's own**, where all five shipped pieces have had to end by saying no first-party register was reachable. **The frame inverts the edition's habit:** for Uruguay the two clocks AGREE — science +9 and +11, reading −7 and −10, mathematics −4 and −14, nothing changing sign — **and it is still on both decade science lists, because both of them are about science alone.** *The clocks were never the only thing a riser list hides; the subject is the other one.* **#134 is licensed here for the first time in this edition**: the register prints `Coordinadora`, feminine where `Coordinador` exists, so the determination is read off the register's own token — the clean counter-case to the two corrections the Verifier made this morning. **#158 declared before the defect:** the 76-page executive PDF is kerned and partially custom-encoded (`R eport e ejecutiv o`), so the brief forbids lifting spans from it and requires page citation instead |
| **Saudi Arabia, where the two clocks disagree** · `2026-11-27-saudi-pisa-2025-two-clocks-disagree` | **7 of 8**, cells 1 to 5 and 7 filled 2026-11-27; **CELL 6 FILLED 2026-11-28 — VERIFIED with two corrections, both applied in-run** (`content-drafts/verdicts/2026-11-28-saudi-pisa-2025-two-clocks-disagree-verification.md`) | **CELL 8 ONLY — AND IT IS DELIBERATELY HELD FOR 2026-11-29, which is the first time this edition has held a gate-ready piece on purpose.** The reasoning is the plan's own and it is written here so tomorrow's run does not re-decide it: today's floor is already met by the UAE ship, Ed06 stands at 5 of 6 with nine days of window, and **the only other row in flight is Uzbekistan at cell 4 — five cells from the flag, with the Verifier structurally a run behind the pair verdict, so no run tomorrow could ship it.** Flipping Saudi today would meet a floor that is already met and break tomorrow's. *A piece one cell from the flag is the only instrument this operation has for guaranteeing the NEXT day, and spending it on a day that is already safe is how a one-a-day floor gets broken by a run doing its best work.* What the verification found: **both provenance triples reproduced — the full-report hash for the FOURTH independent time, which confirms the Qatar row's #161 repair rather than asserting it** — 26 of 26 spans verbatim in two independent captures each before the repairs and 27 of 27 after, every figure re-derived from the parsed tables in both captures, and the piece's own **fourteen numbered tables** count UPHELD against a text sweep that returned thirteen (the fourteenth is `Table I.2.14`, an index, carried in a `figcaption` and cross-referenced nowhere — *a count read off cross-references counts mentions; this piece counted tables*). The two corrections: the **Cormann forced determination, the second instance of the class in one morning** (the Arabic annotation said in so many words «في العربية ولا في الإنجليزية» while the Arabic body wrote `الأمين العامّ`), and **«Every table that reports a level reports science», falsified by Table I.2.4** — computational problem solving, Saudi Arabia **426** — which corrected into a better fact than the wrong one: the chapter scores science and computational problem solving and neither of the other two core subjects, so reading is the level-less subject whose two change figures disagree in sign |
| **Uzbekistan, counted only in students** · `2026-11-27-uzbekistan-pisa-2025-only-in-students` | **7 of 8**, cells 1 to 5 and 7 filled 2026-11-27 and 2026-11-28; **CELL 6 FILLED 2026-11-28 BY THE DAILY RUN — FAIL WITH ITEMS, REPAIRED, RE-VERIFIED PASS.** The verdict is the first in this edition to fail on a piece's CENTRAL CLAIM. The piece said Chapter 2 prints no score-point change for Uzbekistan; it prints one **twice** — **Table I.2.12 girls +85, boys +80, gender gap −5** and **Table I.2.10 disadvantaged +85, advantaged +87, gap +2** — and Uzbekistan is **the largest row in each**, against an OECD average-35 of −2 and −3. Every figure in the piece was right and every quotation verbatim in two independent captures: the drafter opened the two tables that print a single all-system change and generalised to the unit, and **the two tables that print it SPLIT are gated only on 2022-to-2025 comparability while I.2.6 is gated on all three subjects**, so a system can be comparable in science and absent from the whole-change table. **Ruling #162**, and the title, the dek, the opening frame, two sections and both editions' `sources[]` were repaired in-run, with the negative claim now shipping its own enumeration — every cell reading `Uzbekistan` across all fourteen numbered tables, **eight of fourteen**, named. Arabic gate re-run on the changed passages, **APPROVED with three corrections**; EN spans 18 of 18 verbatim (was 15), AR **19 of 19** (was 16); deks re-counted at compose, EN 198/200, AR 183/200. **The hero still was NOT redrawn and the reason is on file**: its two dotted empty rectangles are I.2.6 and I.2.9, which are still empty. Files: `content-drafts/verdicts/2026-11-28-uzbekistan-pisa-2025-only-in-students-verification.md` and `-editor-disposition.md`. Previously: `content-drafts/drafts/2026-11-27-uzbekistan-pisa-2025-only-in-students-ar.md` — `content-drafts/drafts/2026-11-27-uzbekistan-pisa-2025-only-in-students-ar.md`, dek 156/200, title 53/100, 1,172 words | **CELL 8 ONLY, AND IT FLIPS BEHIND SAUDI, NOT BESIDE IT.** The `related:` rail names `2026-11-27-saudi-pisa-2025-two-clocks-disagree`, which is still held, so flipping this piece first would put an approved page's rail on a slug the build does not serve and `qa_body_links` would red the deploy. **Saudi flips 2026-11-29 and this follows it.** That is an ordering derived from the corpus rather than chosen, and it is written here so the next run does not have to find it at the gate. **CELL 7 FILLED 2026-11-28** — hero still `web/public/stills/2026-11-27-uzbekistan-pisa-2025-only-in-students.svg` (3,393 bytes) drawn in the house system, one vertical scale of 5 pixels to the percentage point from one shared zero rule: the long orange upright is the −46.1, the ink upright to its left is Cambodia's −22.1 drawn so the orange is read against the only thing in the release that gives it a size, the six-pixel mark above the rule is the OECD average-35 at +1.2, and **the two dotted empty rectangles are Tables I.2.6 and I.2.9 — same size, standing on the same zero, completely empty, dotted rather than solid because an absence is a statement about the instrument and not a measurement of the country.** OG card rendered by `scripts/make-og-card.mjs` to a valid 1200×600 PNG and **looked at rather than assumed** (the 2026-08-18 rule). **The pair is now in `web/src/content/**`, held**, and the held-piece invariant was asserted rather than trusted: no page, no sitemap entry, no still, no og card, `qa_held_assets` CLEAN at 2 held slugs, `qa_pair_frontmatter` reading 53 pairs. **`Uzbekistan` was added to `web/src/lib/i18n-geo.ts`** — the first piece this publication has run on this country, and `qa_geo_fields` red the build until it was mapped, which is the gate doing exactly its job. **AND CELL 7 FOUND WHAT CELLS 2 AND 3 BOTH MISSED: the English edition had NO `sources[]` BLOCK AT ALL.** Its frontmatter carried ten keys and not one of them was a source, through a cell-2 hand-off that said in writing the two acronyms were *owed an expansion in `sources[]` at cell 3* and a cell-3 verdict that **passed the piece with no repair and never mentions sources once.** Test 1 reads the body's spans against the registers; **nothing in the five-test rubric reads the frontmatter's source apparatus**, and `qa_pair_frontmatter` — which would have caught it instantly — is structurally blind to a piece still outside the collection. *That is the same shape as the two gates that red on the UAE flip this morning, one cell earlier: the instrument that would catch the defect cannot see the artefact until after the cell that was supposed to catch it.* The English `sources[]` was composed at this cell from the Arabic one written at cell 4, three registers, same URLs in the same order, every quoted span in it already verified in two independent captures. **CELL 5 FILLED 2026-11-28, APPROVED** — `content-drafts/verdicts/ar/2026-11-27-uzbekistan-pisa-2025-only-in-students-arabic-gate.md`, with **seven corrections applied at the gate and the span count identical before and after them, 16 and 16**. Five were grammar or usage and two terminology; **none touched a figure or a quotation**. The expensive one is correction 3: `وأوزبكستان في واحدٍ منهما لا` put the negative particle where Arabic cannot carry it, so *Uzbekistan is in neither* read as *and Uzbekistan in one of them, no* — **in the one sentence the whole piece turns on**, the two absences being its subject. The cheap one that matters most is correction 7: **the composer's hand-off said *eleven-name company list* where the register and both bodies carry TEN** — the artefact was right and only the note about it was wrong, *which is how a right count gets "fixed" at the next cell, because a hand-off is what the next cell reads.* The gate also confirms the thing it most expected to find broken: **the coverage restraint the Editor upheld at cell 3 survived composition**, the refusal stated in both directions in Arabic, because composition is where a withheld inference gets quietly supplied and this one was not. **AR composed from the two OECD registers RE-OPENED at compose time (#101), not from the English alone**, and every figure re-derived from the parsed tables in **two independent captures** — Uzbekistan's `−46.1 / +0.5` in I.2.8, the `−49.7 / −42.5 / +0.6 / +0.4` gender split in I.2.13 **with the column order read off the header row rather than assumed**, the 438 mean and its ten-system company in I.2.1, and the derived claims re-counted from scratch: **−46.1 is the largest movement of 76 parsed entries, Cambodia −22.1 is next, Latvia +11.4 is the largest the other way.** **16 of 16 Latin-bearing spans verbatim in both captures of their register**, where the English declares 15 — the extra is «OECD average-35», which English prints in bold and Arabic must quote, and it is named in the hand-off because *a span count that moves between editions is a composition decision until it is shown to be one.* **#86 and #134 do not engage: 0 named humans, and the gap is stated in the body** — on a day two other pieces were corrected under those rulings, this is the one treatment that cannot go wrong. **AND CELL 4 SENT ONE REPAIR BACK TO THE ENGLISH DRAFT:** the body called 46.1 percentage points **“a 46-point fall”**, in a piece whose single argument is that percentage points are not score points and where a bare *point* means a score point to every PISA reader. Cell 3 passed the body with **no repair** and its figure-by-figure re-check correctly classified 46.1 as a percentage point; neither gate was looking at a hyphenated adjective that had dropped the unit word. **It surfaced at composition because Arabic cannot elide the unit** — `هبوطٍ مقدارُه 46.1` forces either `نقطةً مئوية` or a bare number — which is #160's and #86's family reaching the units: *the forced edition is the better channel for the claim its own grammar will not let it skip.* Repaired in both editions. The draft stays in `content-drafts/drafts/` and enters the collection at cell 7 with its still, per the 2026-11-27 note |
| *(parked)* `2026-11-22-abu-dhabi-irtiqaa-biennial-yield` | 2 of 8, cell 3 returned with notes | **Edition 10 lead-in week, 28 December.** Costs no run time until then |

**Every register the two live rows need is already read, hashed and indexed** at
`agents/guidebook/2026-11-27-oecd-pisa-2025-volume-i-chapter-2-source-index.md`, with the five tables, what
each is for, and the four cautions that follow. Neither row is blocked on a door.

**THE RECORD OF HOW THESE TWO ROWS WERE OPENED FOLLOWS, UNALTERED.**

**TWO ROWS IN FLIGHT AT CELL 1, OPENED 2026-11-26 BY THE RUN THAT SHIPPED PIECE 2**, because the board was
empty behind the two ships and the plan requires **three or more in flight at all times** precisely so a day
cannot depend on a piece composed that morning. Both are commissioned and **both are blocked at cell 2 on
purpose**, each with its blocker named in its own brief:

| Piece | Cell 1 | Blocked at cell 2 on |
|---|---|---|
| **Qatar, on two lists of three** · `2026-11-26-qatar-pisa-2025-two-of-three` | **FILLED 2026-11-26** — `content-drafts/briefs/2026-11-26-qatar-pisa-2025-two-of-three-brief.md` | ~~a Qatari first-party register OR the OECD's Qatar country note~~ — **UNBLOCKED 2026-11-27.** Chapter 2 of *PISA 2025 Results (Volume I)*, Table I.2.6, prints Qatar's 2022-to-2025 change: **science +2, reading −1, mathematics +2**, science mean **434**. Banked at `content-drafts/recon/2026-11-27-ed06-oecd-volume-i-chapter-2.md`. **CELL 2 FILLED 2026-11-27**, same run: `content-drafts/drafts/2026-11-26-qatar-pisa-2025-two-of-three.md`, 1,157 words, seven quoted spans all verbatim against served bytes, working title *Qatar's decade and its three years*. **CELL 3 FILLED 2026-11-27 by the daily run** — `content-drafts/verdicts/2026-11-27-qatar-pisa-2025-two-of-three.md`. **PASS, with eight repairs required and all eight closed in-run.** Both judgments the ledger asked for are answered in writing: the **title is taken** (*Qatar's decade and its three years*), and the **length is no longer short** — the repairs took the body from 1,157 to **1,584 words**, inside the brief's 1,300 to 1,800, because five of the eight add register the draft had read and not printed. The expensive repair is **ruling #161**: R2's provenance triple did not reproduce, and the same triple had **already shipped** in both editions of the Thailand piece, both repaired in this run. The other seven: a deleted row-distance claim (Table I.2.6 is three panels side by side), percentage points given their unit, a score-point/percentage-point ranking deleted, 482 re-attributed from Table I.2.1 (which prints no numeric OECD average) to Table I.2.3 and the front page's note 1, Albania's asterisk restored, a named human (**Mathias Cormann**, whose register is the only one that puts the both-ends list on a decade), a dangling antecedent, and the both-ends tension printed rather than left out — over 2022-2025 Qatar's low-performer share is down 0.8pp and its **top-performer share is down 0.1pp**, against a decade claim that it grew. **CELLS 4 AND 5 FILLED 2026-11-27 by the daily run** — AR composition `content-drafts/drafts/2026-11-26-qatar-pisa-2025-two-of-three-ar.md` (dek 168/200, title 26/100, 1,314 words) and the Arabic gate **APPROVED**, `content-drafts/verdicts/ar/2026-11-27-qatar-pisa-2025-two-of-three-arabic-gate.md`. **Three cells remain: 6, 7, 8.** See the paragraphs under this table for what the gate found. |
| **The UAE on all three lists** · `2026-11-26-uae-pisa-2025-all-three-lists` | **FILLED 2026-11-26** — `content-drafts/briefs/2026-11-26-uae-pisa-2025-all-three-lists-brief.md` | ~~a first-party UAE statement on PISA 2025~~ — **UNBLOCKED 2026-11-27** on the same chapter: UAE **science +26, reading +15, mathematics +21**, science mean **458**, and one of the eight that rose in all three. A first-party UAE statement is still owed and no longer required; `moe.gov.ae` answers 302 and renders its news in JavaScript. Moves to Edition 10 if the answering register turns out to be an Abu Dhabi one. |

**WHAT THE ARABIC GATE FOUND ON 2026-11-27, and it is a finding about this operation rather than about one piece.**

**It caught a terminal full stop substituted for the register's comma, in BOTH editions** of the Qatar
piece. That span had passed the Editor's Test 1 an hour earlier, because Test 1's span check normalises
whitespace and quotation marks and is never asked about terminal punctuation — **#159's second cause, two
pieces after #159 was filed.** *A normalisation that makes two strings comparable also makes one class of
difference invisible, and the class it hides is chosen when the normaliser is written, not when it is run.*

**And it inverted #160.** #160 was earned on 2026-11-26 on `2026-11-26-jordan-pisa-2025-counts-from-2022`,
whose primary register is Arabic, where the Arabic edition was the only one in which every quotation was a
byte beside a byte. On the Qatar piece every register is **English**, and the Arabic composition quotes each
span in the register's own script — so **both editions are equally checkable: 15 Latin-bearing quoted spans
in the Arabic body, 15 of 15 verbatim against served text, and not one translated quotation in either
edition.** So the asymmetry #86, #101 and #160 describe belongs to **the register's language, not to the
Arabic edition**: a third-language register makes Arabic the forced and better channel (Thailand, 11-27), an
English register makes the two editions equal (Qatar, 11-27), an Arabic register makes English the weak one
(Jordan, 11-26). **One of each configuration inside nine days, and the rule is now stated in terms of the
register rather than of the language.**

It also recorded, and deliberately did not fix, that **no Arabic body in this corpus carries a single
`lang="en"` attribute** against the standing prohibition that a Latin run is marked with its language —
standing-queue item **166**, raised with its real population rather than with the one piece that found it,
because a pattern first attempted inside a piece's own gate is a pattern nobody proved.

**THE BLOCKER WAS LIFTED ON 2026-11-27, AND NOT BY A DOOR OPENING.** `www.oecd.org` still answers 403,
`edu.gov.qa` and `etec.gov.sa` still do not answer at all, and both were re-tested today (#159's family).
What changed is that somebody read the **link set of a register already in hand**: the Volume I
full-report page links twenty chapter pages of the same report, the Internet Archive holds them, and
Chapter 2 carries Table I.2.6, every comparable system's 2022-to-2025 change in all three subjects. **A
register is a document, not a page, and this operation had been reading its front door since the edition
opened.** The paragraph below is kept as it was written on 2026-11-26 because it is an accurate record of
a measurement that was correct about every door it tested and wrong about what it concluded.

**The blocker is one blocker and it is measured.** Every remaining country-anchored candidate on the Ed06
slate needs a national register this runner cannot read in served text — `edu.gov.qa` does not answer,
`etec.gov.sa` and `moe.gov.ae` answer but render their news in JavaScript so the served bytes carry no PISA
text, WAM's search is the same shape, no OECD country note is linked from any register in hand, and a
Wayback CDX domain query for `pisa-2025` URLs returned 504 twice. Every remaining OECD-wide candidate is
blocked instead by `docs/10_geo_scope.md`: an international organisation is a source, and the piece must be
about an in-scope geography rather than about the institution. **The full table is in the Qatar brief and is
not copied a second time.**

The one row below is **PARKED to Edition 10** by the founder directive of 2026-11-26 and is deliberately not
counted as in flight: it costs no run time until the Ed10 lead-in week of 28 December.

**PARKED ROW (Edition 10). CELLS 1 AND 2 OF EIGHT FILLED, SIX CELLS STILL UNFILLED — AND CELL 3 WAS ATTEMPTED ON 2026-11-25 AND RETURNED WITH NOTES.**

| Piece | Brief | EN draft | Editor verdict | AR | AR gate | Verifier | Still + og | Flag | Open cells |
|---|---|---|---|---|---|---|---|---|---|
| **The cycle is typical, and the right is reserved** (title TAKEN by the Editor 2026-11-25) · slug `2026-11-22-abu-dhabi-irtiqaa-biennial-yield` | **FILLED 2026-11-22** — `content-drafts/briefs/2026-11-22-abu-dhabi-irtiqaa-biennial-yield-brief.md`, off `content-drafts/recon/2026-11-22-abu-dhabi-irtiqaa-candidate-recon.md`, re-briefed 2026-11-23 | **FILLED 2026-11-24** — `content-drafts/drafts/2026-11-24-abu-dhabi-irtiqaa-biennial-yield.md`, composed with both registers re-opened in served text by the drafter that day; **24 of 25 quoted spans confirmed by the Editor's independent re-run on 2026-11-25, against a hand-off reading 25 of 25** (ruling #159), dek 187/200, title 47/100, all six hand-off lines present. Awaiting the revision the 11-25 verdict requires. | **ATTEMPTED 2026-11-25, RETURNED WITH NOTES** — `content-drafts/verdicts/2026-11-25-abu-dhabi-irtiqaa-biennial-yield.md`. Tests 1, 2 and 3 PASS, **Test 4 FAILS on the half that exists**, Test 5 not judged per protocol. Four repairs required before cell 4 opens | — | — | — | — | — | **SIX** |

**RECONCILED AGAINST DISK 2026-11-25. CELL 3 ATTEMPTED AND RETURNED, AND THE EDITOR'S OWN TEST-1 RE-RUN
FOUND THAT THE ONE REGISTER THIS PIECE DECLINED TO READ IS BEING SERVED TO THIS RUNNER.**

- **Cell 3 is NOT filled.** `content-drafts/verdicts/2026-11-25-abu-dhabi-irtiqaa-biennial-yield.md`.
  **Tests 1, 2 and 3 PASS; Test 4 FAILS on the half of it that exists; Test 5 was not judged**, because the
  rubric's protocol stops at the first failure and this verdict does not pretend otherwise. The title is
  **taken**: *The cycle is typical, and the right is reserved*, the drafter's recommendation with the
  drafter's reason.
- **Test 1 was re-verified rather than accepted, and the drafter's count does not reproduce: 24 of 25, not
  25 of 25.** Both registers were re-fetched by the Editor at the byte counts the draft declares (128,722
  HTML / 288,836 PDF, both 200) and every `*"…"*` span in the body was compared by script against the text
  those bytes serve. One span, *"ha[s] 10 working days to appeal the result"*, is **not in the register in
  any form** — the policy's verb is **have** — and the piece's own annotation 2 already carries the
  register's form, so the body is the half that moves. The repair is to set the host sentence in the plural
  and delete the bracket.
- **The difference between 24 and 25 is a MISSING LEDGER, and it is today's ruling.** Over the 25 spans the
  Editor's run needed: PDF text-layer spacing on **15** (declared at length in the draft), terminal
  punctuation substituted on **6** (not declared), sentence-initial case folded on **3** (not declared) and
  **a word changed on 1** (declared, with brackets — and it is the defect). The first three are invisible to
  a reader and legitimate; the fourth is the only one that changes what a register is reported to have said.
  **A bare `N of N` cannot distinguish them**, so the hand-off line now carries its normalisations and the
  figure that has to be zero.
- **THE LARGEST FINDING: `web.khda.gov.ae` is not blocking this runner today, and the UAE School Inspection
  Framework itself is in hand.** The draft says KHDA's origin answers every client we own with *a 200 and a
  954-byte block page, measured on 2026-11-22* — honestly measured, with the Incapsula body quoted in the
  11-22 recon. Four entry points were re-measured today and **none reproduces it**; the framework PDF
  answers **200, 2,511,203 bytes, 130 pages**, located through a domain-restricted search and then read in
  its own served bytes (#41). It defines **Good as the *expected* level and Acceptable as the *minimum***,
  where ADEK's news page calls Good the minimum; and *biennial* occurs **0** times in 285,892 extracted
  characters, so **the cadence is ADEK's own word and not the framework's**. Neither finding can be used
  yet: **the document's edition is not established** — its title carries no *Unified*, no edition statement
  survives in the text layer, and the only date is an upload timestamp in the filename.
- **AND THE READ WAS BANKED THE SAME DAY, BY THE RESEARCHER AND NOT BY THE DRAFTER** —
  `content-drafts/recon/2026-11-25-uae-school-inspection-framework-first-party-read.md`. **Deliberately
  taken on the day the window was open rather than left for tomorrow**: an access window has a shelf life
  exactly as a park's reason does, and this one is three days old. The file is a source index, not a draft:
  it declares the extraction first (#158 — this document breaks ligatures, `de ned` for *defined*), records
  the six-level definitions and the six standards verbatim, records that **`biennial` occurs 0 times in
  285,892 extracted characters**, and **prohibits** any comparison against ADEK's 2025 claims until the
  edition question is settled, because the document carries **no edition statement, no publication year and
  no authority name at all** — `KHDA`, `ADEK`, `ACTVET` and `Ministry of Education` are each 0 occurrences
  inside it. The drafter re-opens the register at compose time regardless (#101); a banked read licenses no
  quotation.
- **So owed read 1 is RE-OPENED in its first-party form.** It was correctly closed *by substitution* on
  11-23, and the substitution rested on an access failure that has since lifted. The 11-22 recon wrote the
  governing rule one paragraph below its own measurement — *a park's reason has a shelf life, and the park
  does not inherit it* — and then gave the shelf life no date and named nobody to re-read it. Handed to the
  standing queue rather than patched here.
- **Owed reads 2 and 3 stay open and the Editor adopts the drafter's call to ship without them**, because
  the piece makes no claim that needs them: read 2's second endpoint stopped being load-bearing at the
  re-brief, and read 3 gates percentages the piece does not write. **That is a different sentence from *they
  do not matter*.**
- **The Very Weak paragraph stays** (#151), and the house-formula risk is weighed and cleared: the decisive
  difference from the two Bahrain pieces and the England piece is that this piece's finding is a
  **disagreement between two registers with one owner**, which none of the three had.

### The daily record for 2026-11-24 follows, unaltered.

**RECONCILED AGAINST DISK 2026-11-24. CELL 2 FILLED, AND THE DRAFTER'S OWN RE-READ OF THE REGISTERS
ANSWERED AN OWED READ AND CORRECTED THE RECON THAT COMMISSIONED IT.**

- **Cell 2 is FILLED.** `content-drafts/drafts/2026-11-24-abu-dhabi-irtiqaa-biennial-yield.md`, EN first
  pass, written with both registers fetched to disk and open in front of the drafter (#101, 2026-09-13) —
  register 1's HTML body (128,722 bytes, HTTP 200) and register 2's PDF (288,836 bytes, HTTP 200). **Every
  one of the 25 quoted spans in the body was byte-compared against those bytes by script** before the
  hand-off was written, which is #153 executed rather than promised. Six cells remain: Editor verdict, AR
  composition, Arabic Editor's gate, Verifier verdict, still + og card, flag.
- **OWED READ 4 IS ANSWERED, from a register already in hand rather than from a new fetch.** The policy read
  on 2026-11-23 for owed read 1 contains the answer to owed read 4, two pages further on, and the 11-23
  read did not reach it: *"Schools shall publish their inspection rating on their website and make these
  available to parents of all students studying at the school,"* and separately *"ADEK reserves the right to
  publish inspection ratings and/or reports on its website and other relevant government websites."* **A
  duty on the school, a right for the regulator** — so the distribution's members are checkable, and the
  piece's closing sentence is built on it. *An owed read is a question about the world, not about a
  document, so it can be closed by a document already read for something else.*
- **The same page carries the appeal window and the factual-accuracy draft**, neither of which was in any
  previous read: a school *"shall receive a draft inspection report after inspections to check for factual
  inaccuracies"* and then *"ha[s] 10 working days to appeal the result."* A published distribution is a
  post-appeal artefact, and the draft says so.
- **The 11-23 addendum's bracketed repair of the cadence quotation is CORRECTED, and it is today's ruling.**
  The addendum rendered the sentence as *Th[e] t[ypical] i[nspection] c[ycle]*, the convention for letters an
  editor restores to a damaged text. Nothing was damaged: the PDF's text layer positions those letters with
  spaces between them, and it also writes the possessive apostrophe as the octal escape `\222`, 31 times in
  this document. The correction is written into the draft's **annotation**, because the annotation is served
  and a recon file is not (#114).
- **Owed reads 2 and 3 remain open, and the draft states in writing why it does not wait for them.** Read 2
  (a prior-year distribution) was commissioned to give the yield a second endpoint and the 11-23 re-brief
  moved the spine off the yield, so it is no longer load-bearing. Read 3 (ADEK's own school count) gates
  percentages, and **the draft writes no percentage of 204 anywhere**. Both calls are handed to the Editor
  as open questions rather than taken by the drafter.
- **The title is WITHDRAWN by the drafter.** *Twenty-three schools moved in a year, on a ruler that runs
  every two* argues the unit the re-brief retired. *The cycle is typical, and the right is reserved* is
  recommended with its reason; the Editor owns the call.
- **`2026-07-06-morocco-ecoles-pionnieres` was deliberately not railed** into this piece, though it would
  have closed standing-queue item 158's measurement. This piece is not a follow-up to it, and a rail
  invented to improve a census is a graph that reads better than the publication it describes.

### The daily record for 2026-11-23 follows, unaltered.

**RECONCILED AGAINST DISK 2026-11-23. OWED READ 1 LANDED, CELL 2'S GATE LIFTED, AND THE READ MOVED THE
SUBJECT IN THE DIRECTION THE BRIEF COULD NOT PREDICT — IT FALSIFIED ITS OWN PREMISE FIRST.**

- **The read's premise was wrong before any finding.** The brief commissioned owed read 1 as *the UAE
  Unified School Inspection Framework, first-party from the **Ministry of Education***. ADEK's own
  **School Quality Assurance Policy v1.1** cites it in its References under **four** owners — KHDA,
  ACTVET, ADEK **and** MoE, jointly — so the Ministry is one of four named authors and not the
  publisher. The piece may no longer write *the Ministry's framework*, and *national* is replaced by the
  joint authorship, which is a weaker and truer claim. *An owed read can be answered and still correct the
  question that commissioned it.*
- **The cadence carries a hedge the news page drops, and this is the piece's new spine.** The policy:
  *"The typical inspection cycle for a School is 2 years. **ADEK reserves the right to conduct any type of
  inspection or visit at its discretion.**"* The 01 Oct 2025 news page: *"Irtiqa'a inspections are
  conducted biennially"* — flat, no hedge, no discretion clause. **Same owner, two registers, and the
  stronger claim is on the page a parent reads.** That is **#49's shape pointed at a cadence instead of a
  superlative**, and the spine moves from *biennial versus one year* to **typical versus reserved**.
- **The brief's own inconvenient half is HALF-FALSIFIED, which is the expensive half of the read.** The
  brief told the drafter to look first and hardest for *mandatory follow-up inspections for schools at
  Acceptable or lower*, because that sentence would dissolve the spine. **It is not in the register.** The
  follow-through visit is *at ADEK's discretion*, keyed to *recommendations* rather than to a band, and
  nowhere mandatory. **Four visit types exist and only one issues a rating** — monitoring is
  *readiness*, thematic is *policymaking*, follow-through is *recommendations*, and only an *ADEK
  Inspection* produces the *School Performance Report specifying their inspection rating*. So the spine
  survives, in a **third** unit: not how a biennial ruler yields annual movement, but **what a parent can
  know about why their own school was measured again** — answer, from the regulator's own policy, *at
  ADEK's discretion*.
- **The entry cadence is exact and it was not in the brief at all:** *"Schools shall be subject to ADEK
  inspections in their **third year of operations and every 2 years thereafter**."* A 204-school
  distribution is therefore a snapshot of schools standing at **different points in their own cycles**, a
  sentence the piece can write from this register and could not write from the news page.
- **Four new prohibitions are added to the commission** (recon addendum, § *What is now FORBIDDEN*):
  *biennially* is never written unhedged; no visit type is called an inspection; *national* is replaced by
  the joint authorship; and **no claim that the 23 were re-inspected**, because nothing read says how they
  were measured twice — the register *permits* it by discretion and *reports* it nowhere.
- **The framework's own bytes stay unreadable from here, and that limitation goes into the piece rather
  than around it.** The framework is published by KHDA, whose origin answers every client we own with a
  **200 and a 954-byte Imperva block page** (measured 2026-11-22). The policy that cites, defines and dates
  it is the nearest first-party register, and the piece says so.
- **Cell 2 is now writable and is NOT yet written.** Seven cells remain unfilled. The ceiling holds at one
  fresh piece per day and the draft was deliberately not started on this envelope — a draft composed
  with the register open (#101, 2026-09-13) is not a thing to begin with twenty minutes left, and *quality
  over slot* is the standing rule. **Owed reads 2, 3 and 4 remain open**, and **percentages of 204 stay
  forbidden** until read 3 lands.
- **No aggregator was read for any quotation.** The search engine offered The National, Gulf News and
  Khaleej Times first; none was opened for a figure and none is cited (#41).

### The daily record for 2026-11-22 follows, unaltered.

**Reconciled against disk 2026-11-22. CELL 1 FILLS ON A NEW SINGLE, AND THE FIRST CANDIDATE'S PARK REASON
EXPIRED WHILE THE PARK ITSELF HELD.**

- **The pool had one banked entry and it is parked again for a different reason.** KHDA Dubai went back
  into the pool on 2026-11-11 under ruling #139, its TLS objection withdrawn on the merits. Measured today:
  the host has **rotated its certificate** to a GlobalSign Atlas R46 DV TLS CA 2026 Q4 chain that sends the
  intermediate and verifies `OK` — so the condition #139 was filed about **expired on its own, eleven days
  later**. And the register is still unreadable: `web.khda.gov.ae` now answers every client we own with
  **HTTP 200 and a 954-byte Imperva/Incapsula block page**, and `WebFetch` returns no text at all. *A
  park's reason has a shelf life and the park does not inherit it — a park is re-measured when it is
  reached, never read.* Queue row raised, because `qa_sources_alive` scores a WAF block as ALIVE: it is a
  **200**.
- **The commission is ADEK, Abu Dhabi**, and the spine is a unit this corpus has not used. Both Bahrain
  pieces and the England single asked how much of a published distribution's movement belongs to the
  schools and how much to the instrument; England answered it in the **scale's** unit. This register asks it
  in the **cadence's**: *23 private schools advanced from Acceptable to Good in one academic year* against
  *Irtiqa'a inspections are conducted biennially*, forty lines apart on one page, reconciled nowhere.
- **Both language faces were read in served text, and they disagree about a CATEGORY.** The English
  separates a six-point **scale** of grades from six core **standards** of what is graded; the Arabic calls
  both **معايير**, and both sets number six. The figures agree exactly — 13 / 51 / 93 / 42 / 5 — which is what
  makes the wording legible as a finding rather than an error. Standing-queue item 81 live, as editorial
  material.
- **Four reads are owed before the draft and they are named in the brief**, not left to the drafter (#101,
  #151): the national framework (gates cell 2), a prior-year distribution, ADEK's own private-school count
  to settle whether 204 is the population, and whether per-school ratings are published.
- **No percentages are authorised** until owed read 3 lands, because a share of a subset read as a share of
  a sector is #111's defect.

**RECONCILED AGAINST DISK AT THE 2026-11-22 WEEKLY REVIEW, and the ledger was true on arrival.** Brief
and recon on disk for `2026-11-22-abu-dhabi-irtiqaa-biennial-yield`; **no draft, no article file, no
still** — cell 1 of eight filled, seven open, and cell 2 correctly still shut behind owed read 1. Corpus
**46 EN / 46 AR**, parity 100%, **`approved: false` count ZERO in both editions** — so the flag sweep is
in all-approved mode (2026-08-09's inversion) and the positive checks are the live ones.
`qa_pair_frontmatter` CLEAN with its three declared asymmetries unchanged.

**THE FORWARD-DATE MANDATE WAS EXECUTED AND IT FOUND NOTHING IN ITS OWN WINDOW, WHICH IS THE FINDING.**
#117 clause 3 scopes the review to *every editorial future in the SERVED corpus whose date has arrived
since the last review.* Seventeen dates landed in the 11-15 → 11-22 window and **all seventeen are this
operation's own provenance timestamps** — *read in served text 2026-11-14*, *re-opened 2026-11-19* — past
tense by construction, and #117 says so itself: *the date is not the defect, the verb is.* Zero futures.

A corpus-wide pass over all 46 EN pieces then returned **16 forward-verb sentences with an arrived date
target, 15 shielded** by a quotation, a dated attributive frame or an open horizon, and **one unshielded**:
`2026-07-07-sudan-exam-continuity` — *"The 2026 results, as of this writing, are not yet announced; when
they come, they will be the third audited line in the war-time register."* **Its target carries no date at
all, which is exactly why four reviews of a date-keyed window never saw it.** Repaired in both editions in
this run, per #117 clause 1 — *the results had not been announced when this piece was published on 7 July
2026* — and the world-read is queued separately as item **154**, because an announcement correctly
labelled as an announcement is not a measurement. The rescope of the mandate itself is item **155**, with a
ruling recorded as owed to the 2026-11-29 consolidation rather than filed on this envelope.

**And the pair disagreed again, in the direction #117 named on `rak-iqra`:** the English committed — *when
they come, they **will be*** — and the Arabic did not: *فإذا صدرتْ كانت*, a conditional perfective,
unmarked for tense and **still true on the day it was read**. English futurity is obligatory where
Arabic's is optional, so the edition that was not forced is the one that had not gone wrong. The Arabic
repair keeps that edition's own unmarked construction rather than mirroring the English, because a
composed edition is not a translation.

**THE PIECE BELOW SHIPPED ON 2026-11-21 AND WAS NOT SERVED TO A READER UNTIL 2026-11-22.** The 11-21 run
banked all five function commits to `origin` and then died at `error_max_turns` (181 turns, 43 of 90
minutes), and `madar-daily.yml`'s publish step carries `if: success()` — so no deploy was dispatched, and
the live origin served the 11-20 build with both editions of this piece 404ing for a day while brief 137
told the founder it had shipped. **Shipped and served are different events and this ledger records the
first one** (CLAUDE.md's standing derivation: the commit that introduced `approved: true`). The strand was
observed rather than assumed — `qa_prior_publication --observe`, 5 commits — and the day's publication
rides on **this** run's push. Standing-queue item 77, third daily instance.

**The 2026-11-21 note below stands unaltered.**

**NOTHING WAS IN FLIGHT AT THE 2026-11-21 CLOSE. The row that stood here shipped that day.**

| Piece | Shipped | Cells |
|---|---|---|
| **The cohort that was frozen by rule** · slug `2026-11-12-england-ofsted-exempt-cohort` | **2026-11-21** | **EIGHT OF EIGHT** |

**Reconciled against disk 2026-11-21. CELL 8 FILLS AND THE PIECE SHIPS — the first single ever shipped
against this ledger, and the first piece to ship in twelve days.** Publish gate in writing at
`agents/logs/2026-11-21-publish-gate.md`.

- **Both editions are `approved: true`** at `web/src/content/articles/2026-11-12-england-ofsted-exempt-cohort.md`
  and `web/src/content/articles-ar/2026-11-12-england-ofsted-exempt-cohort.md`, with the hero still and the
  og card copied from `design-assets/` into `web/public/` **in the same commit as the text** (2026-06-14).
  Corpus **45 EN / 45 AR → 46 / 46**, parity 100%.
- **All six conditions discharged by name** — (A) the eleven grade renderings declared in the SERVED Arabic
  annotation as this edition's own, dated 2026-11-17, naming the two strings a *different* regulator
  publishes in Arabic on the Bahrain piece; (B) sources 3 and 4 marked SINGLE-CHANNEL in both editions;
  (C) §A1 rewritten; (D) §A4's first two strikes withdrawn and the third kept; (E) source 5's annotation
  repaired, the one of the four that reaches a reader (#114); (F) the cap line corrected to `dek: 198/200`.
- **THE RAIL STEP'S FIRST INSTANCE AT CELL 8, AND IT HIT THE CAP.** Two forward edges went in at 3 → 4
  rails. The third, into `2026-07-28-england-report-cards-first-term`, had **no slot: that page already
  carried 6, the proven maximum.** `2026-08-28-sierra-leone-sleic-outcomes` was displaced for it, in both
  editions, because it is the only one of that page's six rails about *pupil examination outcomes* rather
  than about an instrument that grades schools — and the new piece is the same country, the same regulator
  and the direct counterpart. **The rail step as written does not say what happens at the cap**, and now
  there is a worked instance: *displace with the reason written down, never silently decline.* Queue item
  raised today.
- **EVERY QUOTED SPAN IN BOTH EDITIONS WAS READ AGAINST ITS REGISTER'S OWN BYTES BEFORE THE FLIP, AND SIX
  DEFECTS CAME BACK — FIVE OF THEM WRITTEN THIS MORNING.** 65 of 65 EN body spans and 34 of 34 Latin
  annotation tokens are now byte-identical. Four of the six were apostrophes and nested quotes: the
  registers serve U+2019 and U+2018/U+2019 where our fresh annotations carried U+0027 and straight doubles
  — **ruling #150's fourth firing and its first inside a served annotation.** One was our own markdown
  `**her**` sitting *inside* a quotation, which makes a quotation of nobody's bytes. One was a title whose
  own page lower-cases *state-funded* where its predecessor capitalises it. *The compose-time discipline
  arrived at the gate, which is the margin 2026-07-27 says is the wrong one — and it arrived because the
  two citation gates had no row for a new piece and correctly failed the build rather than narrowing.*


| Piece | Brief | EN draft | Editor verdict | AR | AR gate | Verifier | Still + og | Flag | Open cells |
|---|---|---|---|---|---|---|---|---|---|
| **The cohort that was frozen by rule** (title CONFIRMED 2026-11-15) · slug `2026-11-12-england-ofsted-exempt-cohort` | **2026-11-12** | **2026-11-14**, rev 1 and rev 2 **2026-11-16**, **rev 3 2026-11-18** (the #117 repair the Arabic gate sent back) | **FILLED 2026-11-16 — APPROVE on all five tests**; line 6 **corrected 2026-11-18** from `editorial futures: 0` to `1` | **FILLED 2026-11-17** — `content-drafts/drafts/2026-11-17-england-ofsted-exempt-cohort-ar.md`, three registers re-opened by the Arabic desk | **FILLED 2026-11-18 — APPROVE.** `content-drafts/verdicts/2026-11-18-england-ofsted-exempt-cohort-arabic-gate.md`. Eleven grade renderings judged as a set and approved as words, with **condition A** on cell 8; transliteration and the gender chain verified 1 of 1; the EN editorial future repaired in both editions today | **FILLED 2026-11-19 — PASS WITH FOUR ITEMS.** `content-drafts/verdicts/2026-11-19-england-ofsted-exempt-cohort-verification.md`. The body traces clean; four of the five registers were re-opened independently today and every load-bearing figure and quoted sentence is present verbatim, register 4 declared as not re-fetched. The four items are in the APPARATUS and are bound to cell 8 | **FILLED 2026-11-20.** `design-assets/stills/2026-11-12-england-ofsted-exempt-cohort.svg` (1200×600, paper-cream, two palette tokens, no fills, no text) and `design-assets/og/2026-11-12-england-ofsted-exempt-cohort.png` (1200×600, 7,800 b, rasterised from the still). Brief and delivery record: `content-drafts/briefs/2026-11-20-england-ofsted-exempt-cohort-hero-brief.md`. **Both STAGED at `design-assets/` and NOT in `web/public/`** — see the note below; cell 8 copies them across in the flip commit (2026-06-14) | — | **ONE — cell 8 only**, and cell 8 now carries **six conditions — two from the Arabic gate and four from the Verifier** — (A) the eleven renderings declared in the served Arabic `sources[]` as this edition's own, dated, because the hand-off is not served and the annotation is (#86 clause 2 / #114), naming the two strings a DIFFERENT regulator publishes in Arabic on `2026-10-23-bahrain-bqa-five-cycles`; (B) sources 3 and 4 marked SINGLE-CHANNEL; and from the Verifier (C) §A1 rewritten, (D) §A4's first two strikes withdrawn, (E) **source 5's annotation repaired, which is the one of the four that is SERVED (#114)**, (F) hand-off line 1 corrected to `dek: 198/200` — plus the rail step's forward edges into `2026-07-28-england-report-cards-first-term` and both Bahrain pieces |

**Reconciled against disk 2026-11-20. CELL 7 FILLS, AND THE ASSETS ARE DELIBERATELY NOT IN `web/public/`
BECAUSE A PIECE MID-GATE IS NEITHER HELD NOR APPROVED.** Hero brief and delivery record at
`content-drafts/briefs/2026-11-20-england-ofsted-exempt-cohort-hero-brief.md`.

- **The still is the regulator's own measuring edge, drawn once, in three spans** — graduated, then a
  continuous line carrying **no graduations at all** for the eight years the best-graded schools were not
  routinely inspected, then graduations resumed at twice the pitch, then a cap. A **second** edge sits
  apart, turned out of true, its six graduations hanging below its line with two further strokes set away
  from the six, and **nothing joins the two edges**. One kiln-orange mark has come away from the first
  edge where measurement resumed. **Nothing in it encodes a proportion**, which is the commission's first
  guardrail applied to a drawing: there is no composite of the two rulers and the still may not build one.
- **Looked at and rejected once before being accepted** (2026-08-18 clause 4). The first render put the
  composition in the lower-left quadrant and dropped the orange mark onto the bracket's own upright, where
  it read as part of the bracket rather than as a graduation come adrift.
- **AND THE PLACEMENT QUESTION WAS MEASURED, NOT ASSUMED.** `heldAssets.mjs` withholds a piece's assets
  from `dist` by reading **held slugs out of the content collection**, and this piece has no file in
  `web/src/content/` at all — at cell 7 of eight it is not held, it is **absent**. A card placed in
  `web/public/og/` today would be copied into `dist` whole and served at a guessable URL while its article
  page 404s: **the exact 2026-09-09 defect `heldAssets` exists to close**, with the still's own `<title>`
  serving the unshipped piece's subject in readable text. Proved on a scratch `dist` this morning —
  `qa_held_assets` **exited 0 and printed CLEAN** with the orphan card sitting in it, because limb 1
  enumerates **held** slugs and limb 3 enumerates **approved** ones and *a piece mid-gate is in neither
  set*. Queue item **140**. So the assets are staged at `design-assets/` and cell 8 copies them across in
  the flip commit, which is the 2026-06-14 rule executed rather than quoted.
- **No flag moved and the corpus is unchanged at 45 EN / 45 AR.** **One cell remains**: cell 8, carrying
  **six conditions** (A–F) and the rail step's forward edges.

**The 2026-11-19 note below stands unaltered.**

**Reconciled against disk 2026-11-19. CELL 6 FILLS ON A PASS WITH FOUR ITEMS, AND THREE OF THE FOUR ARE
ONE DEFECT: A FAILED RETRIEVAL RECORDED AS THE REGISTER'S SILENCE.** Verdict at
`content-drafts/verdicts/2026-11-19-england-ofsted-exempt-cohort-verification.md`.

- **The body traces clean, and that is the headline.** Four of the five first-party registers were
  re-opened today **independently of the drafter**, read as served text rather than through a summariser,
  and **every load-bearing figure and every quoted sentence is present verbatim** — the 367 / 263 / 104
  Figure 3 row, the two seventeens in their opposite directions, 3,900 and 3,400, the thirteen-year
  average, 21,957 / 3,262 / 3,188, the 99% safeguarding sentence and the 15% disqualification.
  **Register 4 was NOT re-fetched and the verdict says so**, because a verification that does not name
  what it skipped is a verification whose coverage is assumed — which is this morning's item 41 arriving
  at the editorial desk on the day it closed at the instrument desk.
- **THREE OF §A's FOUR COMPOSE-TIME CORRECTIONS ARE WRONG, ALL IN ONE DIRECTION.** §A1 states that the
  statistical release *"does not contain"* the sentence *"Only 17% of previously exempt schools that had a
  graded inspection this year remained outstanding."* **It is in that release's own Key findings, verbatim**
  — and with it falls §A1's second limb, the claimed *denominator error*: the register **names** the
  graded-inspection denominator in the same sentence, which is the denominator the body correctly uses.
  §A4 strikes two further sentences as unconfirmed and **both are in their registers**, one of them the
  sentence immediately following a sentence the body quotes.
- **The class, and it is #101 moved one step earlier.** A drafter's failure to find is indistinguishable,
  in the written record, from the register's failure to print — all three were written as facts about
  Ofsted and all three are facts about a search. **A positive claim about a register can be re-checked by
  anybody who opens it; a negative claim can be re-checked only by somebody who already suspects it**,
  the test for *this is not here* being the same unsuccessful search that produced the claim. Nothing we
  own has a limb for a string we said was ABSENT.
- **The fourth correction is RIGHT, which is what makes the other three legible.** The Department's
  2 September 2024 page states nothing about retrospectivity — `retrospectiv` verified absent in its
  served text today. One correct strike beside three incorrect ones, written in the same hour by the same
  method. #41 working exactly as written.
- **ONE OF THE FOUR ITEMS REACHES A READER.** Source 5's annotation is **served** while a hand-off is not
  (#114), and it currently reads *"Not carried, because it was not read"* about wording the register does
  carry — true about our reading, misleading about Ofsted. Condition E on cell 8.
- **The cap line is wrong by a transposed digit inside the rule that exists to stop exactly this.**
  Hand-off line 1 reads `dek: 188/200`; the dek is **198**. Both are under the cap so nothing could have
  shipped wrong — what is damaged is the ruler, because the 2026-07-27 amendment made the recorded count a
  returned-unread condition so the cap would be measured at the desk and not at the backstop. Raised as
  queue item **133**: the count is derivable from the draft and the hand-off line asserts it, so it is
  gateable and is currently gated by goodwill.
- **The named human is verified and her provenance is NECESSARY, not belt-and-braces.** Register 2 carries
  *"Ofsted's Chief Inspector, Amanda Spielman, said:"* and, read whole today, **no third-person pronoun and
  no gendered title for her anywhere on it** — so the feminine genuinely cannot be read there, and
  register 5's standfirst is the only channel. The Arabic gate reached this independently on 11-18.
- **And the verifier nearly filed a fabricated finding against that very sentence.** The first pass
  reported the attribution ABSENT because the page sets its apostrophe as **U+2019** and the needle
  carried U+0027. A matcher wrong about a character class manufactured an absence — ruling **#150** and
  item 129's forward question, met in the wild one day old, at the editorial desk. It is the same trap as
  items 1–3, committed by the verifier against the drafter instead of by the drafter against the register,
  **which is why those three are filed as a class and not as carelessness.**
- **No flag moved and the corpus is unchanged at 45 EN / 45 AR.** Cell 7, the hero still and og card, is
  the next content function's first action.

**The 2026-11-18 note below is superseded in its CELL-6-OPEN reading and kept for the record.**

**Reconciled against disk 2026-11-18. CELL 5 FILLS ON AN APPROVE, AND THE GATE'S OWN FINDING IS THAT A
COMPOSED GRADE NAME READS EXACTLY LIKE A QUOTED ONE.** Verdict at
`content-drafts/verdicts/2026-11-18-england-ofsted-exempt-cohort-arabic-gate.md`.

- **Transliteration and the gender chain: VERIFIED, 1 of 1.** أماندا سبيلمان, feminine, read off Ofsted's
  own speech-page standfirst (*"reflects on **her** first speech"*) and **not** off her own texts' *"His
  Majesty's Chief Inspector"*, where the *His* is the monarch's. The 2026-10-04 error in its original
  shape, met and declined by the composer before the gate could reach it.
- **The eleven renderings are APPROVED AS WORDS, and the gate's addition came from reading them against the
  CORPUS rather than against the piece.** Two of the eleven — **غير ملائم** and **جيد** — are already in
  our served Arabic text on `2026-10-23-bahrain-bqa-five-cycles`, where they are **the BQA's own published
  Arabic grade names**, read out of the Bahraini portal's own Arabic CSV. So one string now stands in this
  corpus with two opposite evidential statuses: a **quotation** on one piece and a **composition** on the
  other, indistinguishable in the served text, and only one of them challengeable against a register.
  **That is #101 one level down — a composed grade name is a quotation with its evidence removed**, and
  worse than an acronym because it reads like a quotation.
- **The words were NOT changed, on an evidential reason rather than an aesthetic one.** `غير ملائم` is the
  only Arabic bottom-grade name this publication has ever served and it arrived from a regulator; coining
  a second one to dodge the collision would make this edition less consistent with its own corpus in order
  to look more careful. The two scales differ where it would matter (*مرضٍ* and *يحتاج إلى تحسين* are each
  unique to one instrument) and the two colliding labels sit at the same rank on both — recorded as a
  convenience, not as a justification.
- **CONDITION A ON CELL 8, and it is the one a hand-off cannot discharge.** #86 clause 2 requires an
  undeclinable determination to be written into the **annotation**, with its date. The eleven are declared
  in the composition's hand-off, and **the hand-off is not served while the annotation is** (#114). Cell 8
  does not close until the Arabic `sources[]` carries the eleven as this edition's own, dated 2026-11-17,
  naming Ofsted's non-publication in Arabic as the reason, and naming the two Bahrain collisions.
- **THE EDITORIAL FUTURE IS REPAIRED IN BOTH EDITIONS TODAY, AND THE ENGLISH IS THE ONE THAT WAS WRONG.**
  The EN body read *"the only one that will ever exist on that scale"* — a claim about all future time,
  ours and no register's — while its hand-off line 6 reported `editorial futures: 0`. It had passed the
  Editor's five tests and three earlier reads. Both editions now attribute the comparability claim to the
  guidance that makes it, *published 1 December 2025, last updated 2 November 2026*, and say the
  re-measurement **has no counterpart** on that scale. Line 6 corrected to `1`. **Ruling #149's first
  independent confirmation on a second artefact:** a matcher reporting zero Arabic futures reports its own
  blindness, and a *composer* cannot set the verb without deciding whether the prefix attaches.
- **Two registers are SINGLE-CHANNEL and cell 8 must say so** (condition B): sources 3 and 4 were not
  re-opened by the Arabic desk and carry the English compose-time read of 11-14. Stated by the composer
  rather than discovered by the gate.
- **The three questions the composing desk said it does not own are all answered**, including *do not name
  the minister*: naming a human in Arabic forces a gender determination and no first-party pronoun for her
  was read, so *بقرار الوزيرة* stands (#86 clause 1 forbids reading it off the name).
- **No flag moved and the corpus is unchanged at 45 EN / 45 AR.** Cell 6, the Verifier's verdict, is the
  next content function's first action, scheduled the run after the pair verdict (2026-09-06).

**The 2026-11-16 note below is superseded in its CELL-4-OPEN reading and kept for the record.**

**WEEKLY RECONCILIATION — 2026-11-15, by the weekly review, against disk rather than against this file's
own account of itself.** Every number below was counted; none was carried.

| Reconciled | Found on disk |
|---|---|
| Served corpus | **45 EN and 45 AR**, 100% parity, **zero** `approved: false` in either edition |
| Assets | a hero still and an og card for **every** served slug; the three extras are VALENCE's pair and the brand card, which are chrome and not pieces |
| Registry | **five** editions, all `status: 'closed'`; the sixth `'current'` a grep finds is the TypeScript union on line 25, not a row. `hasOpenEdition` derived and **false** |
| The one piece that shipped this fortnight | `bahrain-bqa-five-cycles`, **2026-11-09**, with all eight cells on disk: Editor verdict 11-02, Verifier verdict 11-03, three dispositions, a verification retrace 11-07, Arabic gate 11-09 |
| In flight | **one row**, `2026-11-12-england-ofsted-exempt-cohort`, **three cells open** as of 2026-11-18 — cells 1 to 5 filled; the AR composition landed 11-17 and the Arabic Editor's gate APPROVED 11-18 |
| Edition 05's closed record | owes **one** item, unchanged: the SLEIC *Final Learning Report 2026* citation upgrade, walled by rendering and not dead (#70). Nothing published is wrong while it waits |

**THE FIRST SINGLE SHIPPED AND THE LEDGER WORKED, WHICH IS THE FORTNIGHT'S ONE EDITORIAL FACT.** Issue
#13's default was applied on 2026-11-08 and a piece reached readers on **2026-11-09** — the first in
**forty-three days**, and the first ever to ship against a per-piece gate rather than a wave. Edition 05's
71 held days did not recur, and the thing that replaced them was a nine-day gate on one piece. Said
plainly: **B is still the option this operation's own recommendation ranked third, and it shipped.**

**And `CLAUDE.md` described this ledger wrongly for six of those days — ruling #144, filed in this review's
consolidation.** Its item 4 read *one row is in flight (`bahrain-bqa-five-cycles`, three cells open) and
nothing has shipped since 2026-09-27* from 11-09 to 11-15, under a standing rule whose predicate is this
file's **name**. The name was right the whole time. Corrected, and the rule widened from its noun to its
sentence; the full working is in the ruling. **The lesson for this file specifically: a ledger is read
through whatever points at it, and the pointer was stale while the ledger was true.**

### The served-tense mandate, executed on #117's scope — and the scope has a gap this fortnight exposed

The window is *every editorial future in the SERVED corpus whose date has arrived since the last review.*
The 11-08 review executed 11-02 → 11-08 and found one in-window date string, shielded. This review
executed **11-09 → 11-15** over both editions:

* **33 in-window date strings across both editions, and every one is a READ DATE** — *read 2026-11-10*,
  *re-read 2026-11-09*, *this register refused the re-read on 2026-11-10* — past-tense records of our own
  reading, which is the opposite of an editorial future. **Zero unshielded futures.**
* **31 future-verb sentences on dates that arrived earlier**, swept again across all 45 EN pieces, and all
  31 are shielded in the three ways #117 enumerated: inside a quotation, inside a `sources[]` annotation,
  or attributed to a dated register (*the emirate's May 2026 announcement put Iqra into…*, *Ofsted's own
  12 June 2026 update put the change from September 2026*).
* The Arabic half is **printed and not asserted** per #117 clause 4: **591** bound-prefix candidates
  (`سـ` homographic with ordinary nouns) across the 45 Arabic pieces. A string match cannot separate
  them, and a check reporting zero for Arabic reports its own blindness.

**THE GAP, NAMED AND MEASURED AT ZERO.** #117's clause selects on **when a date arrived**. The exposure is
created by **when a page started being served**. `bahrain-bqa-five-cycles` entered the served corpus on
**2026-11-09** carrying its entire future-date population at once — dates that arrived in October, before
any review's window, on a page no reader could load until the ninth. **No review has ever read them under
this clause, and none ever will, because the arrival filter can only see the sliver that arrives inside a
window.** Measured this morning: the piece carries **four** future-verb sentences in its body, all
rhetorical (*this piece will not write it as one*), **zero** dated editorial futures — so the exposure is
real in principle and **zero in fact today**. That makes it a coverage question and not a DEFECT under
#116's boundary, and it is raised as a standing-queue row rather than patched here. *It is #143 and #144's
shape a third time in one morning: the enforcement's selector is a date and the fact's unit is a
publication event.*

**Reconciled against disk 2026-11-16. CELL 3 FILLS, AND ALL FIVE TESTS HAVE NOW BEEN READ.** Revision
verdict at `content-drafts/verdicts/2026-11-16-england-ofsted-exempt-cohort-tests-3-4-5.md`.

- **Test 3 PASSES and the remedy was a MOVE, executed as one.** The why-now is paragraph three — the
  2 September 2024 / 10 November 2025 / 10 November 2026 sequence landing on the regulator's own
  sentence to parents, *"the new grades can't be compared to the old ones"* — built entirely from
  sentences already in the draft. Nothing re-reported, no register re-read. **And it carries no relative
  date**, which is #117 honoured at compose time in the one place in a piece where the pull toward *six
  days ago* is strongest.
- **Test 4 PASSES on a structural reason rather than on the absence of a slip. No school is named
  anywhere in 3,700 words** — the cohort is 367 schools and not one is put on the record as having lost
  a grade, which is this subject's whole dignity exposure. The only named human is Amanda Spielman, in
  office. What earns it is *What the frozen cohort does and does not prove*, which states **before** the
  conclusion that the cohort holds the grade constant and **not the school**.
- **Test 5 PASSES with ONE REQUIRED AMENDMENT, and the amendment is the day's editorial finding.** The
  brief's rail named two Bahrain pieces and **missed `2026-07-28-england-report-cards-first-term`** —
  *The verdict, taken apart* — **the same regulator and the same replacement instrument**, covering
  England's first term with no overall grade. That is the second half of this piece's own why-now, and
  we published it in July. A rail step that enumerates the pieces a commission follows up **is an
  enumeration, and it was missing a member** (#57 / #70). The rail gains a third edge in the brief; the
  one owed sentence was written into the body the same run as **revision 2**.
- **No instrument of ours could have found it.** `qa_body_links` resolves the rails a piece *declares*
  and can no more see a rail never declared than the 2026-08-17 orphan sweep could see a page nothing
  pointed at. **A missing cross-link is the orphan defect at the level of the ARGUMENT rather than of
  the site graph**, and the only reader who can find one is a reader who knows the whole corpus. The
  RAIL STEP added on 2026-11-12 closed item 72's *regeneration* half; this is the half it does not
  reach — **the step makes a commission name its predecessors and cannot check that it named them
  all.**
- **Both 11-15 artefact defects discharged:** the dek is written out at **198/200** code points, counted
  by counting rather than by reading the claim, and source 6's URL is pasted from the verdict rather
  than re-found. Both optional items executed too — §A2 sharpened with the Figure 3 row (**367 · 17%
  outstanding · 62% good · 17% requires improvement · 4% inadequate**, one row, four columns apart, so
  the body's refusal to print a bare *17%* is **necessity and not caution**), and the correction's
  closing sentence now names the date of the clause it corrects.
- **No flag moved and the corpus is unchanged at 45 EN / 45 AR.** Cell 4 is the next content function's
  first action, and the Verifier's verdict is scheduled the run after the pair verdict (2026-09-06).

**The 2026-11-15 note below is superseded in its CELL-3-OPEN reading and kept for the record.**

**Reconciled against disk 2026-11-15. CELL 3 IS JUDGED AND IT IS A RETURN, SO THE CELL DOES NOT FILL —
AND TEST 1 WAS RE-VERIFIED RATHER THAN ACCEPTED.** Verdict at
`content-drafts/verdicts/2026-11-15-england-ofsted-exempt-cohort.md`.

- **Test 1 PASS, re-verified against the bytes the registers are serving today.** All eight citations
  fetched: six first-party registers at **200**, both Madār predecessors at **200**, and **35 of 35
  quoted tokens present verbatim** — #112's method applied *before* publication instead of after it.
  Every unquoted figure checked in its register's own table: Figure 3's **263 / 104 / 367**, Figure 1's
  **21,725 / 18 / 70 / 9 / 3**, register 5's six evaluation areas and five grade names, register 4's two
  dates. **§A4's strike is confirmed in the strongest form available: the word *retrospective* occurs
  nowhere in either register that could have carried it.**
- **And Figure 3 is sharper than §A2 knew.** The two seventeens are not fourteen weeks apart in two
  registers; the statistical release's own row for all previously exempt schools reads **367 · 17
  outstanding · 62 good · 17 requires improvement · 4 inadequate** — **one table, one row, four columns
  apart.** The draft's refusal to print a bare *17%* is necessity, not caution.
- **Two Test 1 defects of ARTEFACT, neither an error of fact.** Source 6 carries **no URL** — it is the
  only register cited for a property of the *page* rather than for a claim in the body, so the drafter's
  habit of writing the address beside the claim had no claim to attach it to, and the slug is not
  reconstructible from the title. Supplied by the Editor, fetched, 200. And the **dek is not in the
  draft at all**: the hand-off reports `dek: 188/200` for a string that appears nowhere, which is a
  measurement with no artefact under it. Required on the revision; the Editor does not write it.
- **Test 2 PASS.** **Test 3 FAILS and the draft is RETURNED.** The reader does not know by paragraph two
  why this is in front of them in November 2026. The answer is in the piece and it is a long way down —
  the instrument has been withdrawn and replaced, so the 2022 re-measurement is the only one that will
  ever exist, and the first release under the replacement landed **10 November 2026, five days ago**.
  The remedy is a move, not a rewrite; nothing is re-reported.
- **Tests 4 and 5 were NOT JUDGED**, because the protocol says a verdict does not progress past a failed
  test. Said plainly rather than quietly skipped: *a list of five ticks with two unexamined reads exactly
  like a full read.*
- **The drafter's three open calls are decided** so the revision is one pass: the title is **kept** (a
  *thirteen years* title would drop the word *average*, and a title cannot carry a qualifier); the struck
  retrospectivity claim **stays out of the body** and remains published in the annotation, which is
  served (#114); and the Bahrain correction **stays last**, with its closing sentence to name the date of
  the clause it corrects.

**The 2026-11-14 note below is superseded in its CELL-3-OPEN reading and kept for the record.**

**Reconciled against disk 2026-11-14. CELL 2 IS FILLED, AND COMPOSING FROM THE OPEN REGISTERS CORRECTED
THE BRIEF FOUR TIMES.** The EN draft is at `content-drafts/drafts/2026-11-14-england-ofsted-exempt-cohort.md`,
3,678 words of envelope, with all five registers re-opened and read in served text at compose time per
the 2026-09-13 rule. **Four corrections, and the second is the piece's spine:**

- **The brief's headline quotation is not in the register it is attributed to.** The brief prints *"Only
  17% of previously exempt schools that had a graded inspection this year remained outstanding"*; the
  statistical release prints *"In 2021/22, we inspected nearly 500 schools that were previously exempt"*
  and *"Of these, 17% retained their outstanding grade, while 21% were judged requires improvement or
  inadequate."* The brief's summary carries a **denominator error**: nearly 500 were inspected, **367**
  had graded inspections (Figure 3: 263 primary, 104 secondary), and the percentages sit on the 367.
- **THE 17% COLLISION IS INSIDE 2022, not between 2022 and 2026.** Guardrail 2 warned about two 17%s four
  years apart. There is a **third**, and the first two are **fourteen weeks apart in one cohort from one
  regulator**: the statistical release's 17% is the share **retaining outstanding**; the 22 November 2022
  news release's is the share **rated requires improvement** (*"around a fifth were rated requires
  improvement (17%) or inadequate (4%)"*). Near-opposites, both correctly cited, and **no numeric check
  this operation owns could tell them apart.** The body therefore prints no bare *17%* anywhere.
- **The two registers' arithmetic does not close and the piece does not close it.** The news release says
  *"over 80% (308) … did not retain the outstanding grade"*; 17% of 367 is about 62, and 308 + 62 is 370.
  Under *no composite of rulers* (#29/#30) each figure is reported as its own register printed it.
- **A claim that arrived from a SEARCH SUMMARY and not from a register is struck** — that the
  Department's announcement states the change is not retrospective. The register was asked directly and
  **carries no such sentence**. That is **#41 catching its own defect on the way into a draft** rather
  than at a verdict, which is the margin #49 says is the right one. Two further brief sentences (the 88%
  trend since 2019, and safeguarding as *"met"/"not met"*) were not confirmed today and are not in the
  body.

**The gender read is a READ, 1 of 1**, and the hand-off line carries it: the 22 November 2022 release
introduces *"Ofsted's Chief Inspector, Amanda Spielman, said:"* and — confirmed by asking the page
directly today — carries **no third-person pronoun and no gendered title for her anywhere**. The feminine
comes from Ofsted's own speech standfirst, *"reflects on **her** first speech"*. The trap is named for the
Arabic composer: her own texts print *"His Majesty's Chief Inspector"* and that **His** is the monarch's.

**Cell 3 is the Editor's five-test verdict and it is the next content function's first action**, named
rather than implied. The draft leaves **three calls open for the Editor** that the drafter does not own:
the title, whether the struck retrospectivity claim belongs in the body, and whether the Bahrain
self-correction should open the piece instead of closing it.

**The 2026-11-13 note below is superseded in its CELL-2-OPEN reading and kept for the record.**

**Reconciled against disk 2026-11-13. BOTH OPEN GATES RESOLVED AND CELL 2 OPENS.** The 11-12 row said
cell 2 opens on a gate and not on the calendar. The gate opened today, from two first-party reads
recorded at `content-drafts/recon/2026-11-13-ofsted-the-two-gates-resolved.md`:

- **Gate 1, the operational voice** — Ofsted's own release of **22 November 2022** puts *Ofsted's Chief
  Inspector, Amanda Spielman* on the record about this exact cohort: *"The exemption was a policy founded
  on the hope that high standards, once achieved, would never drop"* and *"These outcomes show that
  removing a school from scrutiny does not make it better."* The Saudi bar is met by the operator of the
  instrument, inside the 2021–26 dateline. The union voices on the same story are representative rather
  than operational and are **not** carried.
- **Gate 2, the dated removal** — and it **corrected the commission**. The September 2024 removal of
  single-word overall judgements is the **Department for Education's** act, announced **2 September 2024**
  as *"scrapped with immediate effect"*, not the regulator's. The piece's frame — *the instrument has been
  replaced by its own author* — now has to say **which** author: the 10 November 2025 framework is
  Ofsted's own, the 2 September 2024 grade removal is the Department's. Two changes, two owners, fourteen
  months apart.
- **The gender read is a READ and not a declaration**, settled on Ofsted's own standfirst — *"Ofsted's
  Chief Inspector reflects on **her** first speech"* — after the release the voice comes from turned out
  to carry no pronoun at all, against the brief's own assumption that English registers carry them.

**Drafting is the next content function's first action.** It was not started today: the ceiling is one
fresh piece per day and this run's content slot was spent opening the gate that forbade drafting. *Named
rather than implied, so an unstarted draft does not read like a quiet day.*

**The 2026-11-12 note below is superseded in its GATED reading and kept for the record.**

**Reconciled against disk 2026-11-12. CELL 1 IS FILLED and the row is a commission rather than a
candidate:** the Editor's brief is at `content-drafts/briefs/2026-11-12-england-ofsted-exempt-cohort-brief.md`,
written off the 11-11 recon plus today's two owed reads (`content-drafts/recon/2026-11-12-ofsted-the-two-owed-reads.md`).
**Cell 2 does not open on the calendar, it opens on a gate:** the brief carries two open gates — the
operational voice (the Saudi bar: no named, operational, recent voice, no draft) and the dated first-party
read of the September 2024 removal of single-word overall judgements — and **drafting may not start until
gate 1 resolves or the piece is parked.** That is stated here and not only in the brief, because a row
reading *seven open cells* otherwise looks like six days of ordinary work queued behind it.

**What today's reads changed, recorded because it is the frame and not a detail.** The 11-11 recon
proceeded on a regulator that answered the Bahrain single's closing question with a cohort frozen by rule.
That stands. What the reads add is that the regulator has since **removed the overall grade entirely** —
`State-funded schools inspections and outcomes as at 31 August 2026`, published **2026-11-10**, two days
before this commission, is the first release of a framework in effect from **10 November 2025** — and
tells parents in its own voice that *"the new grades can't be compared to the old ones."* The piece is
commissioned on that pair: the measurement exists exactly once, and the instrument that produced it has
been replaced by its own author.

**The 2026-11-11 note below is superseded in its *candidate* reading and kept for the record.** Recon at `content-drafts/recon/2026-11-11-instrument-vs-schools-candidate-recon.md`: **candidate 1 (KHDA Dubai) parked and then UN-PARKED the same run, the park being wrong — ruling #139**, measured — `web.khda.gov.ae` serves its leaf certificate with no
intermediate, so the chain cannot be built by any client that verifies one — **and that is a `tls-chain` condition, which #80 ruled on 2026-10-01 is NOT an access failure**: the leaf's own AIA address yields an intermediate against which it verifies `OK`, valid to 18 December 2026, so every browser reads the register and only our client cannot; **candidate 2 (Ofsted, England) PROCEED**, because the regulator exempted outstanding
schools from routine inspection from May 2012, lifted the exemption in November 2020, re-graded the frozen
cohort and printed the yield beside the stock in one release — *"Only 17% of previously exempt schools that
had a graded inspection this year remained outstanding"* against *"Eighty-eight per cent of all schools are
good or outstanding."* **That is the Bahrain single's closing question answered by a regulator's own
arithmetic**, and the recon's contribution is that the piece's claim *the register that would settle it is
one nobody publishes anywhere* is false.

**Three reads are owed before the Editor's brief, and they are named in the recon rather than left to the
drafter:** the newest `state-funded-schools-inspections-and-outcomes` release for a current stock figure
(the one read is *as at 31 August 2022* and the piece is read in the reader's present, #117), Ofsted's
first-party account of the September 2024 removal of single-word overall judgements (a second instrument
change on the same register), and the Editor's call on whether an England candidate needs a Gulf register
to carry it or whether `bahrain-bqa-five-cycles` is a sufficient anchor **inside our own corpus** — which
would be the first time a single leans on a published predecessor that way.

**The 2026-11-10 note below is superseded by the paragraph above and kept for the record.** `bahrain-bqa-five-cycles` filled its eighth cell on 2026-11-09 and moved to *Shipped as
singles* below. **This is a state, not a gap, and the daily run must not read an empty table as a quiet
day:** with no wave to fall back on, an empty in-flight row means the next piece needs the first cell —
the Editor's brief, which needs the Researcher's recon first — and nothing downstream can advance until
it exists. **Standing rule for this file, from today: the run that empties this table names the next
commission's candidate in the same commit, or states plainly in the brief that it did not.** An empty
pipeline that nobody names reads exactly like a pipeline between pieces, which is the 71-day shape option
B was adopted to prevent, one scale down.

**Named today, not commissioned:** the obvious successor is the question the Bahrain single closed on, and
the operation does **not** yet have recon on it. Recon is the Researcher's and it precedes the Editor's
brief; it is queued as the next content function's first action rather than improvised at the end of a run
whose content function was spent on the board's head.

## Shipped as singles

| Piece | Shipped | Note |
|---|---|---|
| `2026-10-23-bahrain-bqa-five-cycles` — five cycles of public school grading | **2026-11-09** | The first single, and the first piece shipped since **2026-09-27** — a gap of **43 days**, named rather than smoothed. Also the first piece in this publication's history to ship with **no `edition:` field at all**, which needed no code change: the schema has always declared it optional and `/editions/` skips a null. Five gates bit on it before it could ship and every one was right. Corpus 45 EN and 45 AR. |

**Assets of record:** still at `web/public/stills/2026-10-23-bahrain-bqa-five-cycles.svg`, card at
`web/public/og/2026-10-23-bahrain-bqa-five-cycles.png` (1200×600, rendered by
`web/scripts/make-og-card.mjs` and **looked at**, per 2026-08-18). `heldAssets.mjs` no longer strips
either, the piece being approved.

## Standing prohibitions — these bind every piece here

Carried from Edition 05's commissions, where they were written, and they **outlive the edition**: they are
the terms four of those six pieces were commissioned under and they bind any successor piece on the same
ground.

- No **"best"** without its ruler in the same sentence; no composite of rulers (#29, #30).
- **Improvement never without its floor.**
- **Announced ≠ measured**, labelled at the figure — and from #117, an editorial future is written with its
  register's date attached or it is not written.
- The positive posture **never denies context** (the Sudan commission's term).
- A pair carries only what **both languages share** (#42) — and a figure printed only in an annotation is
  still published (#114).
- A named human's gender is read off the register's **pronoun, gendered title, or a morpheme the register
  prints** (#86 clause 1 as amended by **#134**), never off how a name sounds; where no register carries
  it, the determination is declared in the annotation as this edition's own, with its date (#86 clause 2).
- An **acronym** is expanded in the body only if `sources[]` expands it (#101).
- **Emphasis in the Arabic edition is carried by SYNTAX and by the register's own «  », and nothing
  visual replaces italic (settled 2026-11-15, standing-queue item 39).** Arabic typography has no italic
  convention — the same fact as *tracking is never applied to Arabic* (2026-08-18 clause 4) — and the
  house had said so three times as three point fixes (`[dir="rtl"] .pullquote`, the 10-17 strapline,
  #115), which is why the question kept returning as though it were open. It is not open: a slant, a
  tracking change or a weight shift would each be an import from a script that is not this one. **The
  converse binds too, and it is where the rule was being broken:** a run of **Latin** text inside an
  Arabic body keeps the Latin script's own conventions, italic included, because a journal title or a
  foreign-language phrase marks itself the way its own script marks it. The composer marks such a run
  with its `lang`, which the accessibility family has wanted since 2026-09-13.
- Where an acronym and a name are in **different languages**, the pair may be printed only if the **institution itself prints both together** in the body's language, and the annotation carries the owner's pairing in the owner's words with its register and date (**#141**). A translation is never silently promoted to an expansion; where the owner prints no name in our language, the body keeps the acronym.

## The hand-off lines a draft cannot reach the Editor without

A hand-off missing any of these is **returned unread** — the same teeth in every case:

- `dek: NNN/200 · title: NN/100` (code points, tashkeel +1 each) — 2026-07-27
- `annotation == sentence` per leaned-on source — 2026-09-13
- `named humans — gender read from register: N of M` — #86
- `acronyms expanded in the body: N, each expanded in sources[]: ☐` — #101
- `cross-language pairs: M, each printed together by the owner: ☐` — **#141**
- `editorial futures: N, each attributed to a dated register: ☐` — #117

**Re-measured 2026-11-10 (`agents/tools/arabic_side_reach.py`): 1 of 45 published pairs carries the #86
line and 1 carries the #101 line** — and it is the same pair, `2026-10-23-bahrain-bqa-five-cycles`, the
first piece drafted under all five hand-off lines and now shipped. The figure was **0 of 44** when
measured on 2026-11-07, because every published hand-off predates its rule — the 10-04 second amendment's
limb two, *a point-of-filing rule never reconciles backward*, on an obligation rather than a count. **The
step discontinuity is now visible in the register as one row**, which is what that limb asks for: the
rule's start date is the first row that satisfies it, and the 44 rows before it are a known error with a
known size.

**BOARD AT THE CLOSE OF THE 2026-11-30 MORNING CONTENT RUN: URUGUAY SHIPPED — EDITION 06'S EIGHTH, AND THE
DIRECTIVE'S FLOOR OF ONE A DAY MET ON ALL FIVE DAYS THIS EDITION HAS EXISTED.** Two rows remain in flight,
both at 7 of 8, **and the serial chain is now two deep instead of three**: Mongolia is free and is
2026-12-01's flag, Brunei rails at Mongolia and is 2026-12-02's. The plan's floor of three in flight is
**one short**, and it is short for the recorded reason — the Editor's standing condition admits no new Ed06
commission without a named human from a reachable non-OECD register — not by neglect.

**THE ONE THING THIS RUN WOULD TELL THE NEXT: THE FLIP COST IS NOT IN THE PIECE, IT IS IN THE GATES THAT
HAVE NEVER SEEN THE PIECE.** Cells 1 to 7 took this piece two days; cell 8 took three red builds and an
hour, and **not one of the three reds was a defect in the Uruguayan reporting.** Two were the structural
blindness the UAE flip named — a gate scoped to the approved corpus cannot ask a held piece anything — and
the third was 26 hand-written provenance rows. **Mongolia's measured cost is 103 annotation quantities,
four times this one's 26.** A run that takes Mongolia should open `agents/stats/annotation-figures.json`
first and the ledger last.

**AND THE FLIP FOUND A DEFECT THAT NO CELL HAD FOUND, WHICH IS WHY THE RULE ABOUT BUILDING WITH THE FLAGS
ALREADY FLIPPED KEEPS EARNING ITS KEEP.** `qa_citation_identity --emit` reported two of the four Uruguayan
registers as `partial`, and the absences were all one shape: the **English annotation had folded the
diacritics out of its Spanish quotations** — `anos` for `años`, `educacion` for `educación`, `matematica`
for `matemática`, `areas` for `áreas`, and the institution's own name as `Administracion Nacional de
Educacion Publica`. **Three of the piece's four channels already had it right**: the EN body, the AR
annotation, and 18 other EN files in the corpus whose frontmatter carries accented Latin. So this was never
a house convention — it was **one channel written in the commit-message register**, where ASCII is the rule
because `!` and `$` break zsh history. Six repairs, confirmed against the live register, and all three HTML
rows then read `confirmed`. *A quotation discipline that holds in the body and lapses in the annotation is
not a weaker rule; it is the same rule with one channel exempted by habit.*

**ITEM 169 GOT ITS FIRST MEASUREMENT, FROM THE PIECE THAT RAISED IT.** The class is *a Madār title quoted
in a body, the one claim in this corpus with no checker*. This piece names six of them per edition, so a
20-line check was written for the flip: **1 of 6 wrong in each edition, the same one** — the Uzbekistan
title cited as *The largest movement in the chapter*, truncated at the comma from *The largest movement in
the chapter, printed only in halves*. A true prefix, so a truncation and not a falsehood — but set in the
same italics as the five exact titles beside it. Repaired in both editions; **six of six now exact**.
*Its cause is correction 1 of this piece's own cell-6 verdict, which replaced a stale title with the head of
the new one and stopped at the comma — a repair that reached its instance and left a smaller instance of the
same class.* Item 169 stays open with a hit rate attached to it.

**THE HUB RAIL CAP IS SETTLED HERE, AFTER THREE DEFERRALS AND ONE MISSED DESK.** The UAE, Saudi and
Uzbekistan gates each declined the forward edge into `2026-11-26-pisa-2025-three-lists-of-risers` at its cap
of six, and the Uzbekistan gate named the 2026-11-29 weekly review as the desk. **That review ran and did
not take the question up**, so the deferral had nowhere left to go. The Editor's answer: **the cap holds at
six.** It is measured to be reader-facing and not structural — `RelatedReading.astro` renders every
resolvable slug with no slice, and the schema declares no maximum — so six protects a reader at the foot of
a page and nothing else, and **an edition getting bigger is not an argument that a reader got more
patient.** Displacement was rejected on a sharper ground: the hub's six rails are themselves forward edges
earlier flips wrote under this convention, so displacing one **funds a new edge by deleting a published
inbound path** and keeps the edge count constant while calling it growth. **The real gap is named instead of
re-asked: an article page carries no link to its own edition**, while `/editions/` already groups every
approved piece by edition and so carries Ed06's complete set. A generated edition block scales where a
hand-curated six cannot. Raised on the standing queue.
