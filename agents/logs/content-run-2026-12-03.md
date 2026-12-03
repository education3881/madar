# Content run — 2026-12-03 (Asia/Dubai), morning

**Envelope: 180 min wall clock, 400 turns. Opened at 10:19Z. The content function took the whole run, as
the founder directive requires.**

## State as read, in three commands plus one the plan demands

`git log -10 --oneline`, `git status --short` (clean), `git fetch` (local == `origin/main` at `b85da97`).
**And the one the plan demands and the skill's three commands do not cover: the deploy.**
`astro-pages.yml` on `b85da97` concluded **success** at 05:11Z, and both editions of
`2026-12-01-kurdistan-region-three-registers-one-ministry` answer **200** at the origin. **So 2026-12-03's
floor was met AND SERVED before this run began.** *The plan's definition of shipped is approved in both
editions, on origin, with the deploy green — three conditions, and a run that checks `git log` has checked
one.*

**The board as found: ONE row against a floor of three**, and the ledger's own table said it was at 5 of 8
when the git log said cells 6 and 7 were done the same morning.

---

## 1. WHAT SHIPPED: nothing, and that was the decision rather than the outcome

**The GCC row's flag was HELD, deliberately, to cover 2026-12-04.** It is at 7 of 8, owes nothing but the
flag, and its bill is measured, paid and proved. The reasoning is written into the ledger so no run
re-litigates it:

Today's floor was already met and served. **Shipping GCC now would leave 12-04, 12-05 and 12-06 to be
filled by three pieces built from nothing; holding it leaves two, and the held piece covers tomorrow at a
cost of one cell.** That is the same call the 12-02 evening run made twice on Kurdistan, for the plan's own
stated reason — *three or more pieces in flight at all times, so a piece that parks does not leave a day
empty.* **It is a scheduling call about a flag and not a park:** the piece passed every cell and is not
held for quality.

*The directive's hard constraint is one piece a day. A flag is the only cell a run with no slack can move,
so it is the right thing to keep in reserve and the wrong thing to spend on a day already covered.*

## 2. WHAT MOVED CELL: a new row from nothing to 5 of 8, and the GCC row's register repaired

**`2026-12-03-lebanon-pisa-2025-decade-without-three-years` — cells 1, 2, 3, 4 and 5 in this run.** Recon,
brief, EN draft, Editor's five-test verdict (PASS, three repairs), Arabic composition, Arabic Editor's gate
(APPROVED, two corrections). **It stopped at 5 of 8 by rule, not by time: cell 6 is the Verifier and must be
a different run (2026-09-06).**

**Its finding.** Of the ninety-one systems in Table I.2.1, exactly **two** have a row in the decennial table
I.2.9 and a row in **none** of the six tables that compare 2022 with 2025 — **Lebanon and Luxembourg.** The
chapter's own notes derive the mechanism: the six say *"Only countries and economies that can compare PISA
2022 and PISA 2025 results … are shown"*, and I.2.9 asks instead for *"at least two previous assessments
among PISA 2015, PISA 2018 and PISA 2022."* **And Lebanon's own national centre publishes the comparison
anyway** — `pisa.crdp.org` carries a four-point series labelled *"2015, 2018, 2022 and 2025"*, whose
2022→2025 differences are **24, 44 and 22 points**, and the chapter's own prose names the systems whose
three-year falls passed 20, 20 and 30 points while **Lebanon is in none of the three lists.** Against
I.2.6's own cells, that derived −44 in reading has **exactly one below it: Latvia's −45.**

**And CRDP's PISA 2025 announcement prints no figure at all.** Dated 2026-09-16, its whole article body is
one sentence: *«لمعاينة نتائج لبنان في PISA 2025 يرجى الضغط على الرابط الآتي PISA 2025»*. **The
announcement of a country's results contains none of them.**

**Also moved:** the GCC row's ledger line, from a stale **5 of 8** to **7 of 8** with its cell-6 and cell-7
records written. *Four runs had updated the prose beside that table; the row itself was two cells behind —
the same defect the 12-03 daily run repaired this morning on a different row, recurring the same day.*

## 3. WHAT THIS RUN LEARNED, and the first one is the expensive one

**(a) A span test that compares WORDS cannot see a defect at the EDGES, and it passed a body carrying
eight.** Cell 3 verified 38 of 38 quoted spans verbatim and declared the piece true. **Cell 4, testing the
Arabic, pointed the same instrument at the English body and found eight defects** — seven of one class:
**terminal punctuation placed inside a quotation the register did not end there** (`"…and 2025."` where the
subtitle ends at `2025`; `"…Abbas Al-Halabi."`; `"…age of 15,"` where the register continues
`(see Box I.2.2)`), plus a straight apostrophe standing in for the register's typographic one, twice. **The
corpus convention is already exactly the right discipline** — Georgia serves `"improved its scores in all
core areas"` with no period and `"…the international average."` with one — **so the draft broke a settled
house rule eight times while reproducing every word correctly.** *The GCC row met this class one day ago
from the other side: quotation marks around text no register wrote. That was the TEXT; this is the EDGES,
and the instrument that checks the first is blind to the second by construction.* All eight repaired in both
editions.

**(b) A regex word boundary is a claim about morphology, and `\w` encodes the wrong one for Arabic.** The
Arabic gate's first reading reported **six** figure disagreements between the two editions. **All six were
the instrument's.** `(?<![\w.])` treats the Arabic proclitic `و` as a word character, so every figure
written `و44`, `و22`, `و2025` was invisible to the count — and the test concluded the Arabic body had lost
figures its subtraction sentence was carrying. Re-run with the only language-neutral boundary, a digit
bounded by digits, the disagreements fell to **zero**. *Fourth instance of #163 in eight days, and the first
to cost an Arabic reading specifically. Every instrument this operation owns that counts tokens near a
boundary in the Arabic corpus inherits it.*

**(c) A count that does not know what its own population is, at a second table in two days.** The draft
said Table I.2.6 holds **75 systems**. Twenty-five rows of three give 75 **entries**, and one of them is
`OECD average-35`. **It holds seventy-four systems and one average.** *Identical in class to the 87th that
was the 86th, corrected inside the Iraq piece on 2026-12-02: there a header row counted as a system, here a
benchmark row. Both were produced by multiplying a LAYOUT instead of asking which entries are MEMBERS, and
the instrument that caught this one is the one the drafter did not use — membership-testing against I.2.1's
ninety-one names rejects `OECD average-35` by construction.*

**(d) A hedge is not a licence for a wrong number.** The door-test file gave Kazakhstan's I.2.1 as **388**
inside a parenthetical admitting the cell had not been read. It is **420**; the 388 came from a prose
fragment about two other countries. Repaired before the file was an hour old. *The hedge is what made it
feel safe to write — which is the one construction that lets an unread figure reach a file at all. #57: if
the population has not been read, print nothing rather than a hedged digit.*

**(e) A byte digest must be measured before it is declared, and the measurement was worth it.** Three of
the five Lebanese documents are Cloudflare-fronted: identical byte length on every fetch, **a different
digest every time**, and a **client-dependent** length — a constant 367-byte difference between two clients
on the same day. No byte sha256 is declared for any of them; extracted-text digests are, and all are stable.
**The one byte-stable document in the piece is `pisa.crdp.org/assets/en.js` — the file that carries the
trend figures.** *The figures doing the most work are the only ones that can be hashed, which is luck; the
method is to find out which is which before quoting either.*

**(f) A slate is an enumeration and nobody had counted it against the scope file.** The 11-26 slate's
candidate 6, *Türkiye above the line*, has stood as live for seven days. **Türkiye is on
`docs/10_geo_scope.md`'s *not in scope* list for MENA, by name.** Six of the seven remaining slate
candidates are anchored on the instrument rather than a geography, which is the rule that declined IPST on
2026-11-28. **The live instrument is the chapter's own table population intersected with the scope file**,
which has now produced four consecutive pieces.

## 4. WHAT IS NEXT, in order

1. **`2026-12-02-gcc-three-ministries-none-of-eleven-tables` ships on 2026-12-04.** One cell. Its bill is
   paid and proved on a flags-flipped scratch tree at 416 and 293, so the flip should cost nothing at the
   gate — the fourth consecutive flip to be pre-paid. **Run the publish gate in writing, flip both editions
   with the assets in one commit, and derive cell 8's reciprocal rails from the piece's OWN FINAL
   `related:`** (the 2026-11-27 amendment), not from cell 1's list.
2. **`2026-12-03-lebanon-pisa-2025-decade-without-three-years` cell 6, the Verifier, in a DIFFERENT RUN.**
   Four things owed, in the Arabic gate's own priority order: re-derive the two-of-ninety-one partition
   independently and confirm it closes at 91; re-read the three Cloudflare-fronted documents to confirm the
   digest instability is measured behaviour and not a one-day artefact; widen the ministry sweep to the 216
   item bodies, which is the body's one remaining stated bound; and **check the quotation EDGES and not only
   the words**, because cell 3's test is blind to the class cell 4 found. Then cell 7, where the flip cost
   is measured against the **served** body and **paid and proved** before the flag moves. **This piece adds
   four new first-party URLs to both archive gates.**
3. **THE THIRD ROW IS OWED AND 2026-12-06 IS UNCOVERED.** The doors are measured and ranked at
   `content-drafts/recon/2026-12-03-ed06-third-row-door-test.md`: **four open and unwalked**, with the
   **Palestinian Authority first** — in scope on the MENA closed list, in **nine of the eleven** system
   tables, in the mirror set of six, and with `I.2.6` giving it **−17 science, −6 reading, −18 mathematics**
   in the same physical table row as the `OECD average-35` benchmark's −3, −14, −9. **Walk `mohe.ps`'s link
   set with a control query that must succeed.** If it returns nothing citable, walk
   `kemendikdasmen.go.id` — the older debt, named as step 2 by the 11-28 door test and unwalked for five
   days. **Malaysia is now ranked third and carries the steepest decade mathematics cell in the whole of
   I.2.9, −62, against Norway*'s −54.** *Do not wait on a door: four are open and only one has to answer.*
4. **One observation owed to the weekly review and NOT acted on here, because this run builds no gates:**
   the span test that cell 3 runs compares words and ignores edges, and it has now passed a body carrying
   eight edge defects. That is gate-shaped.

**Edition 06 stands at 13 of 6 shipped — the floor exceeded by seven — with two rows in flight, three days
of window left, and the directive's floor of one a day met on all eight days the edition has existed.**
