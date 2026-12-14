# Publish gate — `2026-12-09-brazil-alfabetiza-four-dead-links` · 2026-12-15, the daily run

**Edition 08's THIRD piece.** *Four dead links, and one number stated three ways* /
«أربعُ وصلاتٍ لا تُجيب، ورقمٌ واحدٌ بثلاثِ صِيَغ».

Cells 1 to 7 closed 2026-12-09 by the morning content run and its cell 6 on the same day;
this document is cell 8. Editor's verdict, Arabic gate, Verifier's verdict and the cell-7
bill are all in `content-drafts/verdicts/`, dated 2026-12-09, and all four read PASS —
the Verifier's as **FAIL WITH ITEMS → six corrections applied in-run → re-verified PASS**.

## 0. THE CLOCK, AND IT DECIDED THE DAY THIS PIECE IS DATED

This run opened **2026-12-14 21:01:05Z = 2026-12-15 01:01 +04**: one hour into the Dubai day,
four hours before the runner's own calendar agrees. **THE NINTH TWO-CLOCK SHIP AND THE FIRST IN
EDITION 08.** The date derived with the prescribed form and its control:

```
TZ=Asia/Dubai git log -S'approved: true' --diff-filter=AM --date=short-local --format='%h %ad' -- <file>
```

returns **2026-12-15**; the same command without `-local` returns **2026-12-14**. The flag is doing
the work and not the `TZ`. **The published date is the Dubai one**, as every published date in this
operation's record is.

**And the clock is not incidental here: the previous run said in writing that nothing in Edition 08
may ship until 15 December.** The 2026-12-14 afternoon content run closed with *NOTHING IN EDITION 08
MAY SHIP UNTIL 15 DECEMBER — seven rows at 7 of 8 against six window days is one piece of margin for
six days, and today's floor was met before this run opened.* That instruction came due sixty-one
minutes before this run opened. *A hold with a date on it is the cheapest coordination this operation
has: the run that wrote it could not know which run would arrive first, and the run that arrived did
not have to re-derive the decision.*

## 1. WHY THIS ROW AND NOT ONE OF THE OTHER SIX

Seven Edition 08 rows stand at 7 of 8 and six window days remain (15 → 20 December), so the order is
a real choice and the margin is exactly one piece. This row was taken first on three grounds, in order
of weight:

1. **It is one of the board's two thinnest rows** at two permissible reciprocal targets (§3), tied with
   `peru-umc-named-and-refused`. A thin row that ships claims its slots; a thin row that waits is the one
   a later commission can strand. *The standing doctrine says a rail cap is a property of the board on the
   day — the corollary nobody had written down is that the thinnest row should go EARLY, because every
   other row's flip can only narrow it.*
2. **It is the oldest row on the board**, commissioned 2026-12-09 as slate candidate C, and the only
   Edition 08 row whose cell-7 bill is six days and six ships old — which makes it the longest-dated
   prediction available to test (§5).
3. **Brazil is the edition's own first-named system.** The founder directive's Edition 08 note opens
   *Public systems first: Brazil (Ceará and Sobral literacy, the national literacy commitment)*.

## 2. WHAT CELL 8 OWED AND WHAT IT DID

| owed | discharged |
|---|---|
| the publish gate in writing | this document |
| the rail cap **re-counted from disk on the day**, never carried | §3 — 83 EN source files parsed at 01:1x +04 |
| at least one reciprocal rail, in both editions, in the flip commit | §3 — **two** written, twice `qa_body_links`'s minimum |
| the three originals at the cap **declined in writing** | §3 |
| the registry **not** touched — an `edition: 8` piece inside Edition 08's own week moves no row | checked: `web/src/lib/editions.ts` is unmodified in this commit |
| the asset prose checked against the drawing | §4 |
| the flip bill reproduced as a delta | §5 |
| control green on the same parent before the flipped build | §6 |

## 3. THE RAIL CAP, RE-COUNTED FROM DISK ON THE DAY

Measured over the `related:` blocks of all **83** English source files, 73 approved and 10 held, with
**room read as `6 − the target's own outbound count`** — the cap is on a piece's own `related:` list,
which is what a reciprocal rail is written into. Corpus maximum outbound is **6** on 40 of 83 files,
which is the cap observed rather than quoted.

| | figure |
|---|---|
| approved rails naming a HELD slug | **ZERO** — the gate dependency is empty, so any ship order is open |
| rails resolving to nothing | **ZERO** |
| held rows with no permissible reciprocal target | **ZERO** |
| this row's inbound, before the flip | **ZERO** — so the reciprocal is a duty and not a permission |

**Written back, in both editions, in the flip commit:**

| target | outbound | room |
|---|---|---|
| `2026-07-16-australia-naplan-reset` | 4 → **5** | 2 → 1 |
| `2026-07-07-netherlands-doorstroomtoets` | 5 → **6** | 1 → **0** |

**Declined at the cap of six, free bookkeeping, and named rather than left implicit** — all three were
this row's ORIGINAL targets at cell 1:

| declined | room | why |
|---|---|---|
| `2026-06-25-brazil-crianca-alfabetizada` | **0** | at the cap, and the brief forbade it anyway at **8 inbound** |
| `2026-11-28-uruguay-pisa-2025-own-account` | **0** | at the cap |
| `2026-12-05-hong-kong-enrolment-one-level-crosses` | **0** | at the cap |

**NO SLOT WITH ROOM IN IT WAS DECLINED, BECAUSE NONE NEEDED TO BE — AND THAT WAS MEASURED, NOT ASSUMED.**
`australia-naplan` is also wanted by `chile-categoria-desempeno-seven-years-two-counts`, and spending one
of its two slots leaves chile at **three** permissible targets, unchanged. `netherlands-doorstroomtoets` is
wanted by this row alone. Re-scored adversarially after the two writes — for each remaining held row,
assume every other held row ships first and spends its slots as badly as possible for this one:

| worst-case permissible slots | rows, after this commit |
|---|---|
| **5** | `dominican-republic-…` · `panama-five-numbers-read-as-zero` |
| **4** | `costa-rica-…` · `entreculturas-…` · `fe-y-alegria-thirteen-years-…` |
| **3** | `chile-categoria-…` · `colombia-icfes-…` |
| **2** | `peru-umc-named-and-refused` · `sierra-leone-eight-counters-no-year` |

**Nine of nine were safe in every possible ship order before this commit and nine of nine are safe after
it; not one row's worst case moved by one.** The two contested targets that remain are
`2026-05-31-uruguay-eduia-lab-ceibal` (room 1, peru's) and `2026-11-30-georgia-pisa-2025-rank-not-in-the-chapter`
(room 1, colombia's), and neither can be taken from its claimant by any row now on this board. *The risk to
those two is a NEW commission, not a sibling — a run that briefs a row before 20 December must not point it
at either.*

### THE ROOM FIGURES IN THIS ROW'S OWN CELL-7 BILL WERE COMPUTED FROM THE WRONG OPERAND

The 2026-12-09 cell-7 bill reads *Its three targets' inbound counts … Brazil 8 — already two over the
practice cap — Uruguay 5, room 1, and Hong Kong 3, room 3. So two permissible targets.* **Every one of
those three rooms is wrong, and today both of its named targets are at the cap with room 0.** Uruguay's
own-account piece carries **6** outbound rails and Hong Kong's carries **6**; their inbound counts are 5
and 3, and the bill subtracted the inbound from six.

*A reciprocal rail is written INTO the target's `related:` list, so the only quantity that can refuse it is
the target's OUTBOUND count. A cap read on inbound can never be violated by the act the room is being
measured for — which is why the arithmetic was internally tidy and reported capacity where there is none.*

**The ledger row had already corrected it** — *write the reciprocal into Australia or the Netherlands (or
both), and DECLINE the three originals at the cap* — and the 2026-12-14 weekly review's board-wide re-count
used the outbound operand and returned exactly this row's two targets. **So the correction was on file twice
before this run opened and the superseded figures were still in the cell-7 verdict**, where a cell 8 reading
only its own bill would have gone looking for room in two pieces that have none. *The re-count on the day is
not a ritual: it is the only instrument that would have caught this, and it caught it.*

## 4. THE ASSET PROSE, CHECKED AGAINST THE DRAWING RATHER THAN READ

Six cell-8s in eleven days have found a defect in a still's `<desc>` or a `hero.alt`, because an asset's
description is the only served prose in this pipeline that no editorial cell is pointed at. Every
measurable claim in this one was checked against the SVG's own coordinates:

| the prose says | the file says | |
|---|---|---|
| upright at x = 200, 432 px tall, y = 84 → 516 | `x1="200" y1="84" x2="200" y2="516"` | ✓ |
| six horizontals at 72 px intervals, y = 120, 192, 264, 336, 408, 480 | six `<line>`s at exactly those y | ✓ |
| the top two run 800 px to x = 1000 | `x2="1000"` on y = 120 and 192 | ✓ |
| the lower four run 360 px and stop at x = 560 | `x2="560"` on the other four | ✓ |
| 440 px of empty page between | 1000 − 560 = 440 | ✓ |
| orange ticks on rows **three and four only**, at x = 1000 | `#D94F2A` at y 250–278 and 322–350 | ✓ |
| **every tick in the drawing is the same height**, 28 px | 106–134, 178–206, 250–278, 322–350 | ✓ |
| the orange is heavier in stroke than any ink line | 3.2 against 2 and the upright's 2.4 | ✓ |
| no orange mark touches any line | the two long ink lines end at y = 120 and 192; the orange spans begin at 250 | ✓ |
| nothing labelled, no numerals | no `<text>` element in the file | ✓ |

**And the Arabic `hero.alt` carries the same ten claims and the same ten numerals**, checked field by field
rather than assumed from the English — the 2026-12-10 Thailand defect had one edition right and the other
wrong. **Neither the `<desc>` nor either `hero.alt` names an edition ordinal**, which is the one operand an
asset must not hold, because the ordinal is not decided until the flip. *Nothing was repaired here: this is
the first cell 8 in six to find the asset prose exact, and it is exact because every sentence in it is a
measurement.*

## 5. THE FLIP BILL REPRODUCED AS A DELTA TO THE DIGIT — SIX DAYS AND SIX SHIPS LATE

The cell-7 bill of 2026-12-09 priced this flip at **+260 annotation quantities**, of which 122 in the
piece's own body and 138 owing provenance across 52 distinct tokens, paid that evening as 52 hand-written
rows and proved on a flags-flipped scratch tree.

| measure | predicted 2026-12-09 | measured 2026-12-15 |
|---|---|---|
| annotation quantities, as a **delta** | **+260** | 6,574 → 6,834 = **+260** |
| annotation quantities, as an **absolute** | 6,203 | **6,834** — wrong, and wrong by 631 |
| sitemap | not predicted at cell 7 | 228 → **232** |
| article pages | +2 | 146 → **148** |
| cited registers with a dated observation | +7, emitted on the scratch tree | 469 → **476**, CLEAN |
| quotation-bearing registers with a dated reading | +7 | 341 → **348**, CLEAN |

**The largest bill this operation has measured on a single piece landed to the digit as a delta across six
days and six intervening ships, and its absolute was wrong by 631 — against the 501 and 509 the
Edition 08 opening pair's two absolutes missed by on Monday, for the same reason every one of the three was wrong: it is a prediction about every other run's work.** The
two registers' seven new rows were carried back into the real tree at cell 7, which is why both gates are
CLEAN here instead of red: a gate scoped to the approved corpus cannot ask a held piece anything, and
neither can the `--emit` halves.

**THE SITEMAP'S +4 WAS PROMISED BEFORE EITHER SITEMAP WAS READ**, by tallying the three facet families over
the approved corpus twice, with and without this piece, against `web/src/lib/taxonomy.ts:109-114` — region
at `n >= 1`, topic at `n >= 2 && n < total/2`, country at `n >= 2`. The tally predicted **exactly one** new
facet: **`country/brazil` crossing the `n >= 2` floor from 1 to 2**, because `2026-06-25-brazil-crianca-alfabetizada`
has been the corpus's only Brazilian piece since May. Hence 2 article pages × 2 editions plus 1 facet × 2
editions. **The build then served `browse/country/brazil` and `ar/browse/country/brazil`, and the sitemap
moved 228 → 232.** No theme crossed either topic bound in either direction, checked both ways: total moved
73 → 74 and `total / 2` 36.5 → 37, which no theme's count sits at.

*The facet that arrived is a COUNTRY and not a topic, which is the fourth distinct facet family to move a
flip's page count in nine days. A different row of the seven predicts a different number; this promise was
only ever good for this one.*

## 6. THE GATES

| tree | `npm run build` | sitemap | red |
|---|---|---|---|
| **control**, this commit's parent, all ten rows held | **exit 0** | 228 | **none, 40 of 40** |
| **flipped**, pair approved, two rails written | **exit 0** | **232** | **none, 40 of 40** |

**THE TWELFTH CONSECUTIVE FLIP TO COST NOTHING AT THE GATE**, and the first build with the flags already
flipped. Named:

- `qa_body_links` **PASS**, approved pages **148** of 148 expected — the inbound limb is paid at two.
- `qa_held_assets` **CLEAN**, **9** held slugs contributing no bytes, **74** approved slugs' assets all served.
- `qa_pair_frontmatter` **CLEAN**, 83 pairs — 74 approved, 9 held — 822 identity fields, 83 rails.
- `qa_annotation_figures` **OK** at **6,834** quantities over 74 approved pieces.
- `qa_claim_registers --check` **CLEAN** at 476; `qa_citation_identity --check` **CLEAN** at 348.
- `qa_selector_coverage` **CLEAN**, 437 of 479 asserted selectors reaching a page, the 42 registered.
- `qa_composition` **CLEAN**, **233** served documents, 16 cover kickers each printing its own registry accent.
- `qa_emitted_dates` **PASS**, 148 of 148 article pages; `qa_lastmod` **PASS**, 232 URLs and 232 lastmod.
- `qa_geo_fields` **CLEAN** at 166 content files — Brazil was already in the display map, so this flip
  carried **no vocabulary debt**, unlike the 12-02 Iraq flip which red `qa_ar_language` on one missing term.
- `qa_ar_language`, `qa_font_payload`, `qa_register_shape`, `qa_consumer_surface`, `build_job_gates` —
  **all green**. The flipped build's own log prints **63** green verdict lines and not one red.
- `qa_selector_coverage`'s two edition limbs are untouched: Edition 08 was already `current` and held two
  approved pieces before this commit and holds three after it.

## 7. SERVED, CHECKED RATHER THAN ASSUMED

In `dist`, both editions: `articles/2026-12-09-brazil-alfabetiza-four-dead-links/`,
`ar/articles/2026-12-09-brazil-alfabetiza-four-dead-links/`, `stills/…svg`, `og/…png`, and the two new
`browse/country/brazil/` pages. `qa_prior_publication --observe`, run at the top of this run while the
credential was alive, read `astro-pages.yml` run **49260226399** on `60f834e0`, conclusion **success**,
**strand 0**, the origin serving the tip.

**What this gate CANNOT assert is that these URLs are served**, because the deploy runs after the agent
step ends and a push made with the job's own token triggers no workflow. **The next run owes that
conclusion**, readable in one API call with `qa_prior_publication --observe` — and readable only in the
first sixty-two minutes of that run.

---

## State

**Edition 08 is three of six with five window days left (16 → 20 December) and SIX rows still at 7 of 8,
owing nothing but their flags.** The floor of six is reachable by the flags alone, with one piece of
margin. The plan's floor of three in flight is met at nine. No held row's worst-case rail margin moved
today.
