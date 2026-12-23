# Publish gate — `2026-12-13-education-above-all-five-figures-two-clocks`, cell 8

**Piece:** *Five figures, two clocks, and a summary with no date* /
«خمسةُ أرقامٍ وساعتان، وخلاصةٌ بلا تاريخ»

**Edition 09, row 4. Edition 09's FOURTH piece. Judged and flipped 2026-12-23 (Asia/Dubai) by the first
content run of the Dubai day, which opened 2026-12-22 23:57:33Z = 2026-12-23 03:57 +04 and is killed
2026-12-23 02:57Z = 06:57 +04.**

---

## 0. The clock, and why there is no scheduling judgment in this gate at all

**THE RUN SITS WHOLLY INSIDE ONE DUBAI DAY** — it opened at 03:57 +04 and is killed at 06:57 +04, so
every artefact it writes carries 2026-12-23 and the same commit cannot be a redundant ship in one clock
and the day's first in the other. *A run on one side of Dubai midnight has no choice to make*, which is
the 2026-12-21 opening pair's reading and the opposite of the last three flips of Edition 08 and the
third of Edition 09.

**It is nonetheless a two-clock DATE and the derivation is run with its control**, because the UTC day
beneath it is 2026-12-22. The prescribed form and its control are in section 8.

**This flip executes the assignment the first content run of 2026-12-22 wrote into the ledger rather than
re-deciding it:** 12-23 → row 4, one row per day, oldest row first. *A hold with a date on it is the
cheapest coordination this operation has, and this is the third consecutive edition in which a held row's
ship date was decided by a run before the one that shipped it.*

---

## 1. THE PRIOR DEPLOY FAILED AND THE PUBLICATION DID NOT, AND THAT DISTINCTION WAS READ RATHER THAN HOPED FOR

`qa_prior_publication --observe`, run at minute 10 of this run and inside the 66-minute credential window,
returns `astro-pages.yml` run **51117567610** on `7ea23728`, **conclusion FAILURE**, last successful deploy
`32fb540d`, **strand 9**.

**Read which step failed before planning a repair (#63), and it was read:**

| job | conclusion |
|---|---|
| `build` | **success** |
| `deploy` | **success** |
| `verify` | **failure — step 4, *Feed cache validators work for a polling reader*** |

**So the bytes are served and the strand of 9 is an artefact of the one step whose failure cannot unpublish
anything.** That is the known open patch — `CLAUDE.md` records the feed-cache patch as still open behind
issue #7 — and it is not this run's to apply.

**ASSERTED ON THE ORIGIN AND NOT ON THE RUN RECORD, WHICH IS THE ONLY EVIDENCE THAT SETTLES IT:** the live
`sitemap-0.xml` was fetched from this desk at **200, 104,408 bytes, 254 `<loc>`s**, and its URL set was
compared against this run's flipped build element by element. **The built set is the live set plus exactly
the two new article URLs and minus nothing** — zero URLs live that the build does not carry. *The origin is
serving this tree.*

**AND THE INSTRUMENT'S OWN READING IS WORTH WRITING DOWN BECAUSE IT WILL RECUR:** `--observe` computes the
strand off the run-level `conclusion`, so a red `verify` step makes every commit after it look uncarried.
**The number is right and the word SUCCESSFUL is doing work the run record cannot support** — a deploy whose
`deploy` job succeeded has carried its commit whatever the verify job then said about a feed cache. The gate
prints and does not assert this (#128), so nothing is blocked; it is raised here as an observation and
**belongs to the run that owns quality**, because a content run does not edit one of the forty assertions.

---

## 2. The seven cells, read off disk and not off the prose that says so

| cell | state, read at this desk |
|---|---|
| 1 brief | `content-drafts/briefs/2026-12-13-education-above-all-five-figures-two-clocks-brief.md`, **16,875 bytes** — 2026-12-13, the early CONTENT RUN |
| 2 EN draft | in the collection; `title 52/100 · dek 197/200`; **885 served body words** as cell 2 measured them, against an envelope of 1,150 |
| 3 Editor | **FAIL AS RECEIVED → SIX CORRECTIONS IN-RUN → PASS** (2026-12-13, the day's second content run, the first cell taken by a different desk). `content-drafts/verdicts/2026-12-13-education-above-all-five-figures-two-clocks-editor.md` |
| 4 AR composition | composed, not translated, the section order the Arabic's own; `title 39/100 · dek 192/200`. **THREE defects found in-cell** (2026-12-14, a third desk that took neither cell 2 nor cell 3) |
| 5 Arabic gate | **PASS WITH REPAIRS — SIXTEEN APPLIED IN-RUN ACROSS BOTH EDITIONS, FOURTEEN OF THEM ONE CLASS** (2026-12-14, a fourth desk that took none of cells 2, 3 or 4). `content-drafts/verdicts/2026-12-14-education-above-all-five-figures-two-clocks-arabic-gate.md` |
| 6 Verifier | **FAIL WITH ITEMS → NINE CORRECTIONS IN-RUN, SIX IN BOTH EDITIONS → RE-VERIFIED PASS** (2026-12-15, the DAILY run, a fifth desk that took none of cells 2 to 5). `content-drafts/verdicts/2026-12-15-education-above-all-five-figures-two-clocks-verifier.md` |
| 7 still + og | `web/public/stills/<slug>.svg` **4,310 bytes**; `web/public/og/<slug>.png` **1,224 bytes, 1200 x 600 read out of the file's own IHDR at this desk**. Bill: `content-drafts/verdicts/2026-12-15-education-above-all-five-figures-two-clocks-cell7-bill.md` (2026-12-15, the MORNING content run, a sixth desk that took none of cells 1 to 6) |

**2026-09-06 IS SATISFIED WITH MORE MARGIN THAN ANY OTHER ROW OF THIS EDITION HAS BOUGHT: SIX DISTINCT
DESKS ACROSS SEVEN CELLS AND NOT ONE CELL REPEATED.** The verifier at cell 6 took none of the five cells
before it, and the cell-7 desk took none of the six.

**AND THE PRACTICE PAID THREE CONSECUTIVE TIMES, WHICH IS THE ONE THING THIS GATE CARRIES FORWARD ABOUT
METHOD RATHER THAN ABOUT NUMBERS.** The fourth desk found a quotation defect in **fourteen** spans that
three desks and forty gates had passed — the register serves `14.8million+` and `3.6million+` with no
whitespace anywhere, and both editions had printed a space inside code spans, presented as the register's
own bytes. The fifth desk found **six more** of the same class in a piece whose subject is a register's own
characters, including three training sentences the page punctuates three different ways and the annotation
had flattened to one. The sixth desk **composed an Arabic annotation and made five of the same class
itself**, and caught them inside its own cell by fetching the register rather than trusting any desk's note
of it. *The cheapest evidence for buying independence is the desk that caught the defect being the desk that
made it.*

---

## 3. The page cost, PREDICTED from the repository's own bars before either sitemap was read

Derived from `web/src/lib/taxonomy.ts:109-114` alone — region at `n >= 1`, topic at `n >= 2 && n < total/2`,
country at `n >= 2`, with `countriesOf` tallying `country` **plus** `countries[]`.

**THE MODEL WAS VALIDATED AGAINST THIS TREE'S OWN `dist` BEFORE IT WAS USED TO PREDICT ANYTHING:** over the
83 approved pieces it returns **region 7 · topic 14 · country 18 = 39 facets**, and the control build's
`dist/browse` holds exactly **39** second-level directories. The unit was checked too — **a facet is TWO
sitemap URLs**, the browse pages being bilingual.

| operand | without the piece | with it | bar | crosses? |
|---|---|---|---|---|
| `country/Qatar` | 3 | 4 | `n >= 2` | **no — already a facet** |
| `region/MENA` | present | present | `n >= 1` | **no** |
| `topic/statistics` | 7 | 8 | `n >= 2 && n < 42` | **no — already a facet, and nowhere near the ceiling** |
| `topic/access` | 56 | 57 | `n >= 2 && n < 42` | **no — above the ceiling now and before, so nothing is gained and nothing is DELETED** |

**Net facet change ZERO. Predicted sitemap delta: +2 article URLs and no browse URLs — `254 → 256`.**

---

## 4. The reciprocal rails, RE-COUNTED FROM DISK ON THE DAY as cell 7 required

The cell-3 pricing is eight days old and six days of Edition 08 flips and three Edition 09 ships sit in
between, so **room was re-counted from the files rather than carried.** Room is `6 − the target's own
outbound count`, identical in EN and AR as the twin limb requires.

| target | outbound before | room under 6 | written | after |
|---|---|---|---|---|
| `2026-05-28-kuwait-ccet-arabic-tests` | 5 | **1** | **yes** | 6 |
| `2026-07-07-sudan-exam-continuity` | 4 | **2** | **yes** | 5 |
| `2026-07-07-syria-certificate-recognition` | 4 | **2** | **yes** | 5 |
| `2026-07-07-lebanon-crisis-schooling` | 5 | **1** | **yes** | 6 |

**ALL FOUR WRITTEN IN BOTH EDITIONS, NOTHING DECLINED, AND THE SPLIT CAP IS NOT EXERCISED** — every one of
the four lands at or below six, so the 2026-12-20 permission is not needed here. *The flip before this one
spent it for the first time; this one does not need it, which is the right reason not to use a permission.*

**Inbound at the new slug: 0 → 4, four times the limb's minimum of one.**

**ASSERTED ON THE SERVED ARTEFACT AND NOT ON THE FRONTMATTER.** Counted in the flipped build's own HTML, the
four target pages render the new slug exactly once each in **all eight documents** (four slugs × two
editions), and their rendered related-reading blocks carry **6 · 5 · 5 · 6** links where they carried 5 · 4 ·
4 · 5. `qa_body_links` is **green at 168 approved pages**, which is 84 × 2.

### Can the four strand anybody? NO — asked as a feasibility over the whole board, not as a per-row count

Re-scored from disk **after** the four writes, over all **thirteen** remaining held rows:

| | under the cap of six | under the split cap of eight |
|---|---|---|
| rows with at least one permissible target | **13 of 13** | **13 of 13** |
| board minimum | **1** | **2** |

**ONE ROW MOVED AND IT IS NAMED: `2026-12-19-luminos-sixty-two-counters-none-in-the-text` went from THREE
permissible targets to TWO**, because `2026-07-07-lebanon-crisis-schooling` is a target of both this piece
and that row and its room of one has now been spent. **It is not a decline-with-room case and the test is
written down rather than felt:** the 2026-12-12 doctrine withholds a slot when spending it would take a named
row to **zero**; luminos keeps two targets under the cap of six and **three** under the split cap, and its
day is 12-27, four days out. *A decline at the cap is free bookkeeping, a decline with room is a payment, and
a payment made where nobody would have gone hungry is just a slot left idle.*

**AND ROW 9's LAST SLOT IS WRITTEN DOWN AGAIN RATHER THAN DISCOVERED.** The board's minimum under the cap of
six belongs to `2026-12-21-education-cannot-wait-two-totals-one-heading`, whose single permissible target is
`2026-12-12-fe-y-alegria-thirteen-years-ten-entries` at room 1. **This flip did not touch it**, and that is
recorded here as the four flips before it recorded the slots they declined to spend, because the write-down
is the only thing that has ever protected a held row's last target. Under the split cap that row holds
**four**.

---

## 5. The three flip-sensitive bills, MEASURED ON THE FLAGS-FLIPPED TREE AND NOT QUOTED

A gate scoped to the approved corpus is blind to a held piece in both directions, so the only way to price a
flip is to flip it and ask.

| bill | reading on the flipped tree |
|---|---|
| `qa_annotation_figures` | **OK** — 9,661 annotation quantities over **84** approved pieces, 6,302 printed in their own body, 3,359 annotation-only and **3,359 of 3,359 registered** |
| `qa_claim_registers --check` | **CLEAN** at **541** cited registers, every one with a dated observation |
| `qa_citation_identity --check` | **CLEAN** at **411** quotation-bearing registers |

**ALL THREE OWE NOTHING. ZERO PROVENANCE ROWS HAND-WRITTEN AT THIS CELL** — and all three land on exactly
the numbers the 2026-12-22 pre-flight predicted, 9,661 / 541 / 411, measured a day earlier on a corpus of
the same size.

---

## 6. The build

| | result |
|---|---|
| control, before anything | **exit 0, ZERO FAIL AND ZERO REFUSED OF FORTY**, sitemap **254**, `dist/browse` **39** — and 254 is the live origin's own count, element-for-element |
| flipped, with all four rails, **first attempt** | **exit 0, ZERO FAIL AND ZERO REFUSED OF FORTY**, sitemap **254 → 256**, the predicted **+2 exactly**, `dist/browse` **39 → 39** |
| the injection changed the artefact | **asserted, not assumed** — both new article pages exist in `dist` (**80,291** and **102,393** bytes), the sitemap carries both URLs, and the eight target documents each render the new slug once |

**THE FLAGS-ONLY BUILD IS NOT RE-RUN AND THE REASON IS THAT IT WAS ALREADY RUN.** The 2026-12-22 pre-flight
built this exact flip with the flags set and **no rails** and recorded `qa_body_links` **exit 1 in both
editions, *no piece points at it***. The inbound limb reds at a flip by construction and is cleared only by
rails written in the flip commit, which is why a cell 7 cannot pre-pay it. *The bite was proved a day early
by the run that had slack; re-proving it today would cost a build and buy a number this desk already holds.*

---

## 7. The registry

**NOT TOUCHED.** Edition 09's row went into `web/src/lib/editions.ts` on 2026-12-21 with the opening pair,
per the 2026-12-06 amendment, and an `edition: 9` piece shipping inside Edition 09's own week moves no row.
`qa_composition` limb 2 is green, which is the gate that reads that file's own `number:` fields.

---

## 8. The ship date, derived with the prescribed form and its control

```
TZ=Asia/Dubai git log -S'approved: true' --diff-filter=AM --date=short-local --format='%h %ad' -- <file>
```

Run against the flip commit itself, in both editions:

| | `%h %ad` |
|---|---|
| `--date=short-local`, `TZ=Asia/Dubai` | **`e6e7d9f 2026-12-23`** — EN and AR identically |
| control, the same command **without** `-local` | **`e6e7d9f 2026-12-23`** — EN and AR identically |

**THE TWO CLOCKS AGREE, AND THIS IS THEREFORE *NOT* A TWO-CLOCK SHIP — THE FIRST FLIP IN ELEVEN DAYS OF
WHICH THAT IS TRUE.** The last five ships of Editions 08 and 09 each carried two different dates in the two
clocks; this one does not, because the run opened at 23:57:33Z on the 22nd and the flip commit landed
**after 00:00Z**, so the UTC day moved before the commit did and both clocks now read 2026-12-23.

*The control is doing exactly what it was added for: it says nothing is being done by the `TZ`, which on
a two-clock ship is the evidence that the FLAG is doing the work, and on this one is the evidence that
nothing needed to be.* **A run wholly inside one Dubai day can still straddle UTC midnight, and the
derivation that catches a two-clock ship is the same derivation that proves this is not one.**

---

## 9. The day arithmetic after this ship

| | |
|---|---|
| Edition 09 count | **4 of 6** shipped, floor two away with four window days left |
| window days remaining | **four** — 24, 25, 26, 27 December |
| Edition 09 rows still held | **six** — rows 5, 6, 7, 8, 9, 10 |
| assigned, one per day | row 6 → 12-24 · row 9 → 12-25 · row 7 → 12-26 · row 8 → 12-27 |
| margin | **TWO rows** — row 5 and row 10, both at 7 of 8, both flippable, neither assigned a day |

**The assignment written on 2026-12-22 is not re-decided and needs no re-deciding.** Every day of the window
is covered and two rows of slack sit behind it against a failure rather than against a day. *A spare row buys
slack against a FAILURE and not a day of cover* — and this is the first time this edition has had two of
them.

---

## VERDICT: **SHIP.**

Seven cells closed at six distinct desks with no cell repeated, three bills free on a flipped tree, four
reciprocal rails permissible and written in both editions with nothing stranded and nothing declined, the
page cost predicted from the bars and delivered to the URL, and a prior deploy whose only red step cannot
unpublish a byte.
