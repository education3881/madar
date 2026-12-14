# Publish gate — Edition 08's opening pair · 2026-12-14, the content run

**SHIPPED, BOTH OF THEM, IN ONE COMMIT WITH THE REGISTRY MOVE.** `2026-12-08-argentina-190-days-three-hour-floors`
is Edition 08's **FIRST** and `2026-12-09-jamaica-three-names-three-clocks` its **SECOND**, served in both
editions on the opening Monday of the edition's own window. Edition 07 moved to `'closed'` at **eight**
pieces against a floor of six and Edition 08 to `'current'` in the same commit.

Build **exit 0 with ZERO RED GATES on the first build with the flags already flipped**, against a control
build of the same parent also exit 0 on all forty. Sitemap **222 → 228**, at exactly the **+6** derived
before either sitemap was read. **The ELEVENTH CONSECUTIVE FLIP TO COST NOTHING AT THE GATE** — and the
first of the eleven to move the registry.

**THE TWO CLOCKS AGREE ON THIS SHIP, which is worth stating because eight of the last ships did not.** The
run opened `2026-12-13T23:52:31Z = 2026-12-14 03:52 +04`, so it began eight minutes after UTC midnight and
is on the same calendar day in both clocks. No piece had shipped on 2026-12-14 before this commit; the
directive's floor of one a day is met by it.

---

## 1. WHY THE PAIR AND NOT A PIECE: AN EDITION'S REGISTRY ROW HAS A FLOOR OF TWO

The pair is not a choice and it is not generosity. `qa_selector_coverage` limb 1 reds when the `current`
edition holds exactly **one** approved piece and limb 2 reds when it holds **none** — measured on two trees
on 2026-12-08 when Edition 07 discovered it, and re-measured on 2026-12-13's worktree rehearsal, where a
registry moved with zero approved pieces red **both limbs at once**: with no piece to lead, the home page
renders its empty branch, so the five `CONDITIONAL` register entries start matching while the forty-three
selectors of the populated branch stop. *An edition cannot be opened with one piece and cannot be opened
with none.*

So the opening commit has a fixed shape — registry move, two flips, and the reciprocal rails — and that
shape was **built once in full before today**, on a throwaway worktree, by the 2026-12-13 daily run. This
run executed a rehearsed commit rather than composing one at minute fifty.

## 2. WHAT THIS RUN OWED AND WHAT IT DID

The 12-13 rehearsal and the 12-14 weekly review between them left four duties. All four are discharged.

| owed | discharged |
|---|---|
| the publish gate in writing | this document |
| the rail cap **re-counted from disk on the day** | §4 — re-counted at 00:0x UTC / 04:0x +04, 81 EN source files parsed |
| the registry move, Ed07 `'closed'` and Ed08 `'current'`, **in the same commit as the flags** | §3 |
| each row's own cell-8 items | §5 |

## 3. THE REGISTRY ROW WAS EXTRACTED, NOT RETYPED — AND THE EXTRACTION WAS ASSERTED FIRST

The rehearsal's own finding was that this file held **two** different Edition 08 rows for a while and that
a run extracting "the" row would have pulled one of two. The duplicate was deleted on 12-13; this run
asserted the count before quoting:

```
ts blocks total: 2   carrying `number: 8` -> 1     (assert len == 1)
```

The block was written to a file and pasted whole, then asserted present **verbatim** in
`web/src/lib/editions.ts` with an `in` test after the edit. *The 2026-12-08 transfer of the Edition 07 row
was retyped from the eye and the two differed by one tanwin, in the one channel no English-reading cell
checks.*

**Three of the ten fields were checked against the cover's own bytes rather than taken on trust**, because
two of them are gated:

| field | the cover says | why it is not a choice |
|---|---|---|
| `accent: '#7A3B4E'` | `.kick{…fill:#7A3B4E…}` | `qa_composition` limb 2 asserts an inlined cover's kicker fill equals its registry accent |
| `ground: '#F3EEE9'` | `<rect x="40" y="40" … fill="#F3EEE9" …>` | the ground rect, read rather than matched by frequency |
| `themeEn` | the `<desc>`'s closing sentence, verbatim | an asset's description and the registry are two statements of one fact |

`qa_composition` returned **CLEAN at 16 cover kickers, each printing its own registry accent**, which is
the accent confirmed by the gate and not by the reading.

Edition 07 went to `'closed'` in the same commit, at **8** approved pieces against the plan's floor of six
— owed rather than conditional — and the `hasOpenEdition` doc comment was moved with it, because that
sentence names which edition carries the flag.

## 4. THE RAIL CAP, RE-COUNTED FROM DISK ON THE DAY

Measured over the `related:` blocks of all **81** English source files (73 approved after the flip, 8
held), room read as `6 − the target's own outbound count`, permissible meaning `approved: true` in **both**
editions, under the cap, and not already railing back. The rehearsal's arithmetic reproduced **intact** —
no ship has happened since it was taken.

**Four rails were written back, in both editions, in the flip commit — twice `qa_body_links`'s inbound
minimum of one per piece:**

| flipped row | written back | after |
|---|---|---|
| argentina | `2026-07-07-rohingya-myanmar-curriculum` | 2 → 3 |
| argentina | `2026-07-07-ukraine-wartime-schooling` | 3 → 4 |
| jamaica | `2026-07-07-chile-simce-return` | 3 → 4 |
| jamaica | `2026-12-05-china-seven-penalties-one-clause-later` | 5 → 6 |

**And six slots with room in them were declined, every one for a named row's sake.** This is the third and
fourth decline-with-room on this operation's record, after the 12-12 and 12-13 gates:

| declined | room | left for |
|---|---|---|
| `2026-05-31-uruguay-eduia-lab-ceibal` | **1** | `peru-umc-named-and-refused`, which holds only **two** targets and this is one of them |
| `2026-11-30-georgia-pisa-2025-rank-not-in-the-chapter` | **1** | `colombia-icfes-four-calendars-no-fonts` |
| `2026-07-07-chile-simce-return` (from **argentina**; jamaica took one of its three) | 3 → 2 | `chile-categoria-desempeno-seven-years-two-counts`, the third claimant |
| `2026-07-07-sudan-exam-continuity` | 3 | `costa-rica-twenty-two-series-seven-last-years` |
| `2026-05-28-ghana-cbe-curriculum` | 2 | surplus |
| `2026-12-01-kurdistan-region-…` and `2026-11-29-brunei-…` | **0** | nothing — declined at the cap, free bookkeeping |

**The decision was PROVED and not reasoned about.** The eight remaining held rows were re-scored against a
simulated post-commit board, and every one of them holds **the same number of permissible targets after
the four writes as before them** — only the room inside those targets moved:

| held row | permissible targets, before → after |
|---|---|
| `brazil-alfabetiza-four-dead-links` | 2 → 2 |
| `chile-categoria-desempeno-seven-years-two-counts` | 3 → 3 |
| `costa-rica-twenty-two-series-seven-last-years` | 5 → 5 |
| `peru-umc-named-and-refused` | 2 → 2 |
| `colombia-icfes-four-calendars-no-fonts` | 4 → 4 |
| `dominican-republic-three-sittings-two-years-no-aplica` | 6 → 6 |
| `entreculturas-spanish-in-july-english-in-october` | 4 → 4 |
| `fe-y-alegria-thirteen-years-ten-entries` | 4 → 4 |

***Nothing on this board was stranded, and that is a measurement and not an intention.***

## 5. EACH ROW'S OWN CELL-8 ITEMS

**Row 1 (argentina) named three, all three done:** the publish gate in writing (this), at least one
reciprocal rail in both editions in the flip commit (two were written), and the move of
`web/src/lib/editions.ts`, which is the one case in which the registry row moves — the FIRST PIECE OF an
edition.

**Row 2 (jamaica) named five:**

1. **The reciprocal rail is a duty, not a permission.** Paid at two.
2. **Re-read the rail cap from disk on the day.** §4.
3. **The bill's prediction is a delta and not an absolute.** §6 — and this is the sharpest thing in the
   gate.
4. **The vocabulary debt is already paid.** `qa_geo_fields` CLEAN at 162 content files and `qa_ar_language`
   CLEAN; `Jamaica: 'جامايكا'` went in at cell 7, two cells early.
5. **Row I needs nothing.** Checked rather than quoted: neither still's `<desc>` nor either `hero.alt`
   carries an edition ordinal, which is the one operand an asset must not hold because it is not decided
   until the flip. The only occurrences of the word *edition* in either pair are the frontmatter field and
   one annotation reserving a register defect for the Edition 09 run.

## 6. BOTH BILLS REPRODUCED EXACTLY AS DELTAS AND BOTH WERE WRONG AS ABSOLUTES — FIVE DAYS AFTER THEY WERE WRITTEN

The two cell-7 verdicts of 2026-12-09 priced these flips. The deltas were re-measured today by importing
`qa_annotation_figures` and replacing only its population, which is how a held piece's bill is read at all:

| measure | predicted 2026-12-09 | measured 2026-12-14 |
|---|---|---|
| argentina, annotation quantities | **+130** | **+130** |
| jamaica, annotation quantities | **+122** | **+122** |
| sitemap, the pair | +6 (rehearsal) | **222 → 228** |
| article pages with a `dateModified` | +4 | **142 → 146** |

**And every absolute in those two bills is wrong.** Argentina's predicted 6,073 annotation quantities and
jamaica's 6,065; the corpus today holds **6,574**, because four pieces shipped in between. *A flip cost is
a property of the PIECE and reproduces to the digit across five days and four other ships; an absolute is a
prediction about every other run's work.* The argentina bill said so itself and was right.

**The +6 was derived independently of the rehearsal before the build ran**, by tallying the three facet
families over the approved corpus twice, with and without the pair, against
`web/src/lib/taxonomy.ts:109-114`: region at `n >= 1`, topic at `n >= 2 && n < total/2`, country at
`n >= 2`. The tally predicted **exactly one** new facet — `topic/statistics` crossing the floor from 1 to 2
on argentina, which carries that theme where jamaica does not — hence 2 article pages × 2 editions plus 1
facet × 2 editions. **The build then served `browse/topic/statistics` in both editions and the sitemap
moved 222 → 228.** Neither piece crossed a country facet: Argentina and Jamaica are each measured by one
piece, under the `n >= 2` bar. *A different pair of the eight predicts a different number; this promise
was only ever good for this pair.*

## 7. THE GATES

| tree | `npm run build` | sitemap | red |
|---|---|---|---|
| **control**, Ed07 `current`, all eight Ed08 rows held | **exit 0** | 222 | **none, 40 of 40** |
| **flipped**, registry moved, pair approved, four rails written | **exit 0** | **228** | **none, 40 of 40** |

Named, because the rehearsal predicted exactly one red here and the real commit has none — the difference
being that the rails are in this commit:

- `qa_body_links` **PASS**, approved pages 146 of 146 expected — the inbound limb is paid.
- `qa_selector_coverage` **CLEAN**, 437 of 479 asserted selectors reach a page, 42 registered and
  classified. Both limbs green on a `current` edition holding two.
- `qa_held_assets` **CLEAN**, 8 held slugs contributing no bytes, 73 approved slugs' assets all served.
- `qa_composition` **CLEAN**, 229 served documents, 16 cover kickers each printing its own registry accent.
- `qa_annotation_figures` **OK** at 6,574 quantities over 73 approved pieces.
- `qa_claim_registers --check` **CLEAN**, 469 registers each with a dated observation.
- `qa_citation_identity --check` **CLEAN**, 341 quotation-bearing registers each with a dated reading.
- `qa_emitted_dates` **PASS**, 146 of 146 article pages, one copyright year across 228 served documents.
- `qa_pair_frontmatter` **CLEAN**, 81 pairs — 73 approved, 8 held.
- `qa_geo_fields`, `qa_ar_language`, `qa_lastmod` (228 URLs, 228 lastmod), `qa_font_payload`,
  `build_job_gates` **all green**.

Both bills were paid and proved on flags-flipped scratch trees at cell 7 on 2026-12-09, five days early,
and that is why this gate had nothing to pay. *The edition has now opened with one known cost instead of
two unknown ones, and the difference is five days.*

## 8. SERVED, CHECKED RATHER THAN ASSUMED

Both pieces' pages and both pieces' assets are in `dist` in both editions:
`articles/2026-12-08-argentina-190-days-three-hour-floors`,
`ar/articles/2026-12-09-jamaica-three-names-three-clocks` and their twins, the stills and the og cards.
`qa_prior_publication --observe`, run at the top of this run while the credential was alive, read
`astro-pages.yml` run **49161385972** on `12db8ea4`, conclusion **success**, **strand 0**, the origin
serving the tip.

**What this gate CANNOT assert is that these four URLs are served**, because the deploy runs after the
agent step ends. The next run owes that conclusion.

---

## State

**Edition 08 is open. Two of six. Six rows remain at 7 of 8, owing nothing but their flags, and the
edition's window has six days left — so the floor of six is reachable by the flags alone.** The board's
thinnest row still holds two permissible rail targets. The plan's floor of three in flight is met at six.
