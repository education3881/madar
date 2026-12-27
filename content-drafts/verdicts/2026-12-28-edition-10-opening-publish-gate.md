# Publish gate — Edition 10's opening pair, 2026-12-28

**Cell 8 for `2026-11-22-abu-dhabi-irtiqaa-biennial-yield` AND `2026-12-16-adek-five-test-pages`, served in
ONE commit with the registry row, which the row's floor of TWO demands rather than the board choosing.**
By the first content run of the Dubai day 2026-12-28, which opened **2026-12-27 23:15:51Z = 2026-12-28
03:15:51 +04** and is killed **02:15:51Z = 06:15 +04**, so the whole of it sits inside one Dubai day.

Derived with the prescribed form and its control:

```
TZ=Asia/Dubai git log -S'approved: true' --diff-filter=AM --date=short-local --format='%h %ad' -- <file>
```

returns **2026-12-28** for all four files and the same command without `-local` returns **2026-12-27**, so
this is **the NINETEENTH two-clock ship and the THIRD in three days — AND THE TALLY WAS DERIVED HERE
RATHER THAN INHERITED, WHICH FOUND THE RUNNING COUNT ONE SHORT SINCE 2026-12-09.** *A two-clock ship is a
judgment only for a run whose window contains the boundary; this run opened three hours past Dubai midnight
and is killed eighteen hours short of the next, so both clocks were fixed before it took a turn. It is a
reading.*

**THE CORRECTION, AND ITS SUBJECT IS AN EDITION OPENING, WHICH IS WHAT THIS GATE IS.** The count was
re-derived over every approved file in the corpus, grouping by the flip COMMIT rather than by the file,
because a commit that serves two pieces is one ship. That returns **eighteen** two-clock ship commits before
this one, against the **seventeen** the prose has carried since the 2026-12-27 Luminos flip, and the
uncounted one is **`1e36d7c`, Edition 07's own opening pair on 2026-12-08** — `2026-12-05-hong-kong-enrolment-one-level-crosses`
and `2026-12-05-china-seven-penalties-one-clause-later`, landed **02:07:24 +04 = 2026-12-07 22:07:24Z**.
Every artefact records that pair as *BOTH on 2026-12-08* and the floor of two as the reason, and not one of
them noticed that its two clocks named two days; the tally has read one short on every ship from the
2026-12-09 China PISA flip onward. *(A nineteenth candidate was found and REJECTED: `b3b4041`, `Madār v0.1 —
initial publish`, 2026-05-26 00:44 +04. It answers `git log -S'approved: true'` for exactly one file because
the founding import introduced the whole corpus at once, and it is not a ship in this operation's sense. **A
derivation over a corpus returns the instrument's own artefacts as well as the subject's**, which is #163's
family read in the direction that INFLATES a count rather than hiding one.)* **The lesson is the one
`CLAUDE.md`'s maintenance rule reached on 2026-12-14 by striking a member from its own list: a running
tally kept in prose is maintained by whoever happens to look, and this one is derivable in one command over
the whole corpus.** *An ordinal is not a measurement until somebody counts the population.*

**The assignment was not re-decided.** The 2026-12-27 weekly review assigned this pair to Mon 28 Dec, one
row per day for all seven days, and named the two reciprocal rails. This run executed that assignment and
re-measured every operand of it from disk.

---

## 1. The control, before anything

| | measured at the top of this run |
|---|---|
| build | **exit 0, zero FAIL and zero REFUSED of forty** |
| sitemap | **274** `<loc>` |
| `dist/browse` | **43** facet directories |
| both opener slugs in `dist` | **0 files, 0 sitemap rows** — the four standing assertions about a held piece |
| prior deploy | `astro-pages.yml` run **52138183926**, conclusion **success**, head `73749038f9ff`, **strand 0** — the origin is serving the tip |
| the live origin | `https://education3881.github.io/madar/sitemap-0.xml` fetched from this desk, **http 200, 112,824 bytes, 274 `<loc>`** — equal to the control build, and **neither new slug on it** |

*274 is the figure the 2026-12-27 second content run re-derived after its own ship, against the 272 the
weekly review's rehearsal had read. It is confirmed here on the origin's own bytes and not only in `dist`.*

## 2. The four pre-splice assertions, and the fourth proved both ways

| # | assertion | reading |
|---|---|---|
| 1 | `periodEn`'s dash is U+2013 with a space either side | the only dash codepoint in the literal is `0x2013`, and ` – ` is present. **Control:** the four weekly rows already in the registry carry U+2013 — `26 November – 6 December 2026`, `7 – 13 December 2026`, `14 – 20 December 2026`, `21 – 27 December 2026` |
| 2 | the row's `accent` equals the cover's own `.kick` fill | `edition-10.svg` declares **#1F5C63** and the literal carries **#1F5C63** |
| 3 | the row's `ground` equals the cover's own ground rect fill | the SVG's ground rect declares **#EFEDE6** and the literal carries **#EFEDE6** |
| 4 | the provenance comment carries **zero** forms `qa_composition` limb 2 parses as a row | the gate's own two patterns, `number:\s*(\d+)` and `accent:\s*'([^']+)'` (`qa_composition.py:197-198`), return **[] and []** over the comment |

**Assertion 4's bite: the same comment with those two forms written into one added sentence returns `['10']`
and `['#1F5C63']` — CAUGHT.** *An injection that fails to change the reading reads exactly like a passing
control, and this is the defect that cost the Edition 09 opening its first build on 2026-12-21.*

## 3. The splice

| | what was done |
|---|---|
| extraction | both blocks taken from `_STANDING_LEDGER.md`'s Edition 10 section **by parsing its fenced blocks** — the section bounded by its own heading and the next top-level one, 696 lines, holding **exactly one `ts` block and exactly one unlabelled block**, both asserted before either was used. Never grepped, never retyped |
| Edition 09 | `status` moved to the closed state, targeted by position after its own ordinal rather than by a global replace, and its provenance comment gained the dated record |
| Edition 09's count | **EIGHT pieces against the plan's floor of six, and all SEVEN days of its window served** — read off the corpus at this commit (`edition: 9` AND approved) and each ship date derived in the Dubai clock from the commit that introduced the flag, never from a dateline: 12-21 two, then 12-22, 12-23, 12-24, 12-25, 12-26 and 12-27 one each |
| Edition 10 | the comment and the literal appended before the array close, with one sentence added recording that the move happened — *the four sentences before it are still written forward, because the block was extracted unaltered* |
| `hasOpenEdition` | its doc comment records this edition too; the value itself is derived and never stated |
| post-splice reading, with the gate's own patterns | **ten rows against ten accents**, and **exactly one** open edition among the ten rows — the interface's own union line being the eleventh match of a naive status count and not a row |

## 4. The flags and the rails

Both editions of both openers, one commit. **THREE reciprocal rails written in both editions, and the
third is not in the assignment:**

| target | rails | why |
|---|---|---|
| `2026-11-12-england-ofsted-exempt-cohort` | **5 → 6** | row 1's **only** permissible target, at room 1. Three of its four sit at the cap |
| `2026-05-31-indonesia-permen-13-coding-ai` | **3 → 4** | row 2's roomiest, at room 3 |
| `2026-07-06-morocco-ecoles-pionnieres` | **5 → 6** | row 2's second permissible target, **which the 12-27 review reserved *for whoever needs it* — and the answer, re-counted from disk this morning, is that NOBODY does: zero held rows name it.** So declining it would have been a payment with no payee |

**Declined, with the reason, because the 2026-12-20 split cap makes a decline with room a decision:**

| declined | room under the cap of six | room under the split cap | reason |
|---|---|---|---|
| `2026-10-23-bahrain-bqa-five-cycles` | **0** | 2 | free bookkeeping under the flat cap; under the split, surplus — row 1's inbound is already met |
| `2026-05-26-bahrain-bqa-public-grades` | **0** | 2 | the same |
| `2026-06-20-oman-school-performance-ratings` | **0** | 2 | the same |
| `2026-12-09-brazil-alfabetiza-four-dead-links` | **0** | 2 | **a named held row wants it** — `2026-12-26-japan-mext-topics-archive-served-empty` |
| `2026-05-28-ghana-cbe-curriculum` | **0** | 2 | surplus: row 2's inbound already stands at twice the limb's minimum |

*The split cap exists for a loop the Editor has already passed, and taking a target past six is spent where
it is needed rather than wherever it is available.*

## 5. The build

**Exit 0 with ZERO FAIL AND ZERO REFUSED OF FORTY on the FIRST build with the flags already flipped**, and
exit 0 again on the second, with the third rail added.

| | control | flipped |
|---|---|---|
| sitemap | 274 | **278** — exactly the **+4** derived from `taxonomy.ts`'s own facet bars before any sitemap was read |
| `dist/browse` | 43 | **43** — net facet change **ZERO**, nothing gained and nothing lost |
| `qa_composition` | 21 inlined style blocks | **23 blocks, and 20 cover kicker(s) each printing its own registry accent** — so the new cover's `.kick` fill and the new row's accent were paired by the gate rather than by this desk |
| `qa_selector_coverage` | CLEAN | **CLEAN**, 457 of 499 |
| `qa_body_links` | PASS | **PASS** — the inbound limb satisfied at each new slug separately |
| `build_job_gates` | all 12 green | **all 12 green** |

**All four URLs are in the sitemap and rendered on disk**, `articles/` and `ar/articles/` for both slugs.
**All THIRTEEN remaining held slugs are absent from `dist` and from the sitemap throughout** — the twelve
still in the collection plus `2026-12-27-maldives-moe-two-founding-years`, whose pair is in
`content-drafts/drafts/`.

**The three flip-sensitive bills came back free, measured on the flipped tree rather than discovered at the
gate:** `qa_annotation_figures` **OK**, `qa_claim_registers --check` **CLEAN at 605 registers**,
`qa_citation_identity --check` **CLEAN at 469**. **Zero provenance rows hand-written** — and 605 and 469 are
the two figures the 2026-12-27 second content run predicted for this commit, landing to the digit.

**Each rail was asserted to have changed the artefact, in all six rendered pages:**
`england-ofsted-exempt-cohort` serves **6** related links where it served 5, `indonesia-permen-13-coding-ai`
serves **4** where it served 3, and `morocco-ecoles-pionnieres` serves **6** where it served 5 — each in both
editions, each naming the new slug. Inbound at the new slugs: **1** at row 1, which is the limb's minimum
exactly, and **2** at row 2, twice it.

## 6. The board after the opening, re-scored from disk

**Thirteen held rows. Bipartite feasibility over all thirteen against their targets' remaining capacity:
FEASIBLE 13 of 13 under the cap of six AND under the split cap of eight.** *A tally is not a matching, and
the question the inbound limb asks is whether every held row can pay at the same time.*

**THE BOARD MINIMUM IS ONE, AND THIS FLIP WROTE DOWN THE SLOT IT DID NOT SPEND:**
`2026-12-20-adek-eleven-nurseries-seven-names` holds exactly **one** permissible target,
`2026-05-27-uae-madrasa-tiktok`, **and not one of this commit's three rails touches it.** That row is
assigned to Tue 29 Dec. *The mechanism that has protected a held row's last target five times costs nothing
and works only if the flip before it writes the decline down.*

**One row paid for this opening and it is the one the assignment said would:**
`2026-12-17-adek-nursery-slug-school-page` goes **4 → 3** permissible targets, losing `england-ofsted`
exactly as the 12-27 review predicted in writing. It is assigned to **Fri 1 Jan**, a day on which its own
margin has already absorbed the cost, and its cell 8 declines `england-ofsted` at the cap.

---

**VERDICT: BOTH PIECES SHIP. Edition 10 opens at 2 of 6 on the first of its seven days, and Edition 09
closes at 8 of 6 with every one of its seven days served.**
