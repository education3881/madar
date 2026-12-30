# Publish gate — cell 8

**Piece:** `2026-12-16-abu-dhabi-nursery-seats-two-announcements` · Edition 10, row 3
**Title as served:** *Four thousand seats, then twelve thousand, and no announcement naming both*
«أربعةُ آلافِ مقعد، ثمّ اثنا عشرَ ألفًا، ولا إعلانَ يسمّي الاثنين»
**Gate run:** 2026-12-30, the FIRST CONTENT RUN of the Dubai day
**Verdict: PASS — FLAG MOVED IN BOTH EDITIONS.**

---

## 0 · The clock, derived rather than assumed

The run opened **2026-12-30T00:57:16Z = 04:57:16 +04** and is killed **03:57:16Z = 07:57:16 +04**, so the
whole of its window sits inside one Dubai day and no flag could have been held across a boundary. **NOT A
TWO-CLOCK SHIP, AND THE CONTROL SAYS SO RATHER THAN THE HABIT:** the prescribed form returns **2026-12-30**
and the same command without `-local` returns **2026-12-30**, so the tally of twenty two-clock ships stands
unmoved for the third consecutive ship.

**This is the day's FIRST ship and the day's floor was NOT met before it.** 2026-12-29's floor was met three
times over; 2026-12-30 had nothing. So this flip is the directive's one-a-day floor for today, and it is the
row the 2026-12-27 review and the 2026-12-29 pre-flight both assigned to this exact day.

## 1 · Shipped means served, measured on the origin before any edit

| | read at this desk, 2026-12-30 |
|---|---|
| prior deploy | `astro-pages.yml` run **52579614955**, conclusion **success**, head `0d1cb60953af` |
| origin tip | `0d1cb60953af` — **strand 0**, the origin is serving the tip |
| live `sitemap-0.xml` | **288** `<loc>`, equal in count to this run's own control build |
| yesterday's three ships, both editions | **200** on all six URLs |
| the nine held slugs | **404** in both editions and **0** occurrences in the live sitemap, all nine |

**AND THE FIRST READING OF THOSE SIX URLS RETURNED 404 ON ALL SIX, WHICH WAS THIS DESK'S OWN ERROR AND NOT A
PUBLICATION FAILURE.** The path was built as `/<slug>/` where the register serves `/articles/<slug>/`,
read afterwards off the live sitemap's own `<loc>` entries rather than reconstructed. *A 404 from a wrong URL
is byte-identical to a 404 from an unserved page, and the only thing that separates them is reading the
address out of the artefact instead of composing it.* #163's family, pointed at a URL: an instrument's
silence is not evidence, and an instrument asking the wrong question is not evidence either.

## 2 · The rail board, RE-COUNTED from disk rather than inherited

The 12-29 pre-flight named three rails to write and one to decline. **Re-counted here over the `related:`
blocks of all 105 EN source files, and it agrees exactly** — the two contested room-1 targets, the per-row
permissible counts and the exclusive margins all reproduce.

| this row's four rail targets | rails before | room under the cap of six | wanted by another held row |
|---|---|---|---|
| `2026-12-10-chile-categoria-desempeno-seven-years-two-counts` | 5 | 1 | no — **exclusive** |
| `2026-12-06-hunan-idle-campuses-eight-afterlives` | 5 | 1 | no — **exclusive** |
| `2026-05-27-egypt-ekb-decade` | 5 | 1 | no — **exclusive** |
| `2026-12-10-peru-umc-named-and-refused` | 5 | 1 | **YES** — `2026-12-25-sierra-leone-mbsse-twenty-three-of-sixty-four` |

**THREE RECIPROCAL RAILS WRITTEN IN BOTH EDITIONS, 5 → 6 to the cap, AND `peru-umc` DECLINED WITH ROOM IN
IT.** The decline is the 12-29 instruction executed, and the reason is re-measured here rather than quoted:
the mbsse single held **two** permissible targets and **ZERO exclusive** ones, both of its targets being the
board's two contested room-1 slots. Spending `peru-umc` would have left it with two targets and still zero of
its own.

### What the decline bought, measured from disk AFTER the writes

| `2026-12-25-sierra-leone-mbsse-twenty-three-of-sixty-four` | before | after |
|---|---|---|
| permissible targets | 2 | **2 — unmoved** |
| **exclusive** targets | **0** | **1** (`peru-umc`, room 1) |

**The count did not move and the payment is invisible to it**, which is the 12-29 doctrine confirmed on a
second row rather than restated: *a decline at the cap is free bookkeeping, a decline with room is a payment,
and the unit the payment is denominated in is exclusive targets and not permissible ones.* `peru-umc` is no
longer a contested target at all, because the only other row that wanted it has now shipped.

### The board re-scored from disk after the writes

**Maximum matching FEASIBLE 8 of 8 under the cap of six and 8 of 8 under the split cap of eight.** Board
minimum **2 by count**; board minimum **0 by exclusivity**, at `2026-12-19-adek-two-editions-one-address`
alone — the row assigned the window's **last day**, exactly where the pre-flight predicted it would sit. The
split cap of eight was available and **not used**: no held row names any of the three targets written, so a
decline there would have had no payee.

**What the next three flips inherit, unchanged and re-verified here:** Thu 31 Dec holds four exclusive
targets and contests nothing. Fri 1 Jan shares `2026-07-07-nz-ncea-corequisite` (room 2) with the Sunday row
— spend it only down to room 1, or decline it. Sat 2 Jan shares
`2026-12-11-colombia-icfes-four-calendars-no-fonts` (room 2, wanted by three held rows) — its exclusive
`panama-five-numbers-read-as-zero` covers the limb alone. Sun 3 Jan is the row the week can strand and it
ships last.

## 3 · The builds

| | measured |
|---|---|
| control build, this tree, flags down | **exit 0**, **zero FAIL and zero REFUSED of forty**, all twelve build-job gates CLEAN against the same `dist` |
| flipped build, FIRST attempt | **exit 0**, **zero FAIL and zero REFUSED of forty**, all twelve build-job gates CLEAN |
| sitemap | **288 → 290**, exactly the **+2** derived from `taxonomy.ts`'s own facet bars **before any flipped sitemap was read** |
| `dist/browse` | **43 → 43** — the derived net facet change of **ZERO** |
| the facet model | **VALIDATED at 43 of 43 NAME FOR NAME** against the control build's own browse directories before it predicted anything |
| `qa_pair_frontmatter` | 105 pairs — **97 approved, 8 held** |
| `qa_annotation_figures` | **OK**, 11,652 → **11,745** quantities over 96 → **97** approved pieces |
| `qa_claim_registers --check` | **CLEAN**, 630 → **634** cited registers |
| `qa_citation_identity --check` | **CLEAN**, 491 → **495** quotation-bearing registers |
| provenance rows hand-written at this gate | **ZERO** |

**All three flip-sensitive bills came back free at exactly the 634 and 495 the 12-29 pre-flight predicted, to
the digit**, on a corpus one pair larger than the one it measured — the 12-29 second content run having closed
row 11's cell 7 in between, which puts a held pair in the collection. *A cell-7 bill's DELTAS are properties
of the piece and its ABSOLUTES are counts over every other run's work too; these absolutes survived because
the pair that landed between them is held, and a held pair contributes no page, no sitemap entry and no
bytes.*

## 4 · The injection asserted to have changed the artefact

| assertion | result |
|---|---|
| the new pair is served in both editions | **ok** — both pages exist, each serving **4** related items, its own rail |
| each of the **six** rendered twins names the new slug **exactly once** | **ok**, 6 of 6 |
| each of the six serves **6** related items where the control served **5** | **ok**, 6 of 6 |
| inbound at the new slug | **0 → 3 in each edition** — three times the limb's minimum of one |
| the declined target untouched | **ok** — `peru-umc` serves **5** in both editions and names the new slug **0** times |
| the eight remaining held slugs | **0** files anywhere in `dist` and **0** occurrences in the sitemap, all eight |
| the new pair in the sitemap | **2** `<loc>` entries, one per edition, plus 4 hreflang alternates |

**One of these assertions failed on its first run and the failure was the instrument's.** The sitemap check
counted raw occurrences of the slug and read **6** against an expected 2, because a sitemap names each URL in
its `<loc>` and again in the hreflang alternates of both twins. Re-counted on `<loc>` elements it is exactly
2. *A count of a string is not a count of the thing the string identifies — the same error as the 404 above,
twice in one gate, and both times the repair was to read the artefact's own structure rather than its bytes.*

## 5 · The still's prose asserted against the drawing — ONE DEFECT, REPAIRED

Thirty-three clauses of the `<desc>` were asserted against coordinates re-parsed out of the written file, and
the first run returned **32 of 33**. The failure:

> *…so exactly one upright under each rule is orange and **the only thing distinguishing it from its
> neighbour is its colour**.*

**It is not the only thing.** The orange group is drawn at `stroke-width="3.2"` and the ink group at
`stroke-width="2"`, and **the same `<desc>` states both weights two clauses earlier.** The prose was not
wrong about the drawing; it was wrong about its own previous sentence.

Repaired in the `<desc>` alone, to name **two** properties and not one — colour and weight, 3.2 against 2 —
while recording what the two uprights genuinely do share, the same height and the same 60 pixels of length,
so that the sentence still carries the point it was reaching for. **The drawing was PROVED untouched** by
comparing every byte from `<rect` onward before and after the write, and the `aria-label` and **both**
`hero.alt` fields were checked and are **clean** — neither ever made the claim.

*Tenth asset-prose defect of this run of editions, and the SECOND CONSECUTIVE ONE whose defect is a statement
about the document's own other sentences rather than about the page.* The 12-29 row's `<desc>` summarised
claims it then made correctly; this one contradicts a measurement it had already printed. *An asset's
description is the only served prose in this pipeline that no editorial cell is pointed at, and the class has
now narrowed twice: what fails is not the observation but the generalisation drawn from it.*

## 6 · The ledger's own label for this row was stale, and it is the row shipping today

Row 3's table label in `_STANDING_LEDGER.md` read **…and no sentence naming both** — the title the Editor
**struck at cell 3 on 2026-12-16**, in item 7 of its own verdict, because *no sentence naming both* is false of
the register and true only of the two announcements. The served title in both editions has been *…and no
**announcement** naming both* for fourteen days. Repaired in this commit.

**This is the same class the ledger records against row 5, where a struck working title survived in the label
until cell 6 read it against the draft on 2026-12-18.** *The class was named in writing twelve days ago and
recurred on a different row, which makes it a property of the table and not of either row: a retitle at cell 3
moves the frontmatter and the verdict, and the label beside the row is maintained by whoever happens to look.*
Nothing gates it, because a working title is prose no schema pins (#93) — and the derivation is one command,
the frontmatter's own `title:`.

## 7 · The count, derived off the corpus at this commit

**Edition 10 goes to 6 of 6 — THE FOUNDER DIRECTIVE'S FLOOR MET, ON THE THIRD DAY OF A SEVEN-DAY WINDOW AND
WITH FOUR DAYS OF IT LEFT.** Six `edition: 10` files carry `approved: true`, counted at this commit and not
incremented: the opening pair, the eleven-nurseries row, the parent-survey row, the three-names row and this
one. All three of the window's days so far are served. **The registry was NOT touched** — an `edition: 10`
piece shipping inside Edition 10's own week moves no row, and `editions.ts` already carries this edition as
`current`.

**Four rows remain against the window's four remaining days, one each**, which is the 12-27 assignment still
exact after three days of executing it.

---

**Gate: PASS.** The flag moved in both editions in one commit with the three rails, the `<desc>` repair and
the ledger repairs.
