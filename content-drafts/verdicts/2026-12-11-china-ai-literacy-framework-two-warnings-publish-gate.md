# Publish gate — `2026-12-08-china-ai-literacy-framework-two-warnings`

**Cell 8. 2026-12-11 (Asia/Dubai), morning content run. Verdict: SHIP. Edition 07's SIXTH piece, which
is the plan's FLOOR of six MET two days before the window closes.**

*Four requirements, and the two warnings in only one document* / «أربعةُ مطالبَ، وتحذيرانِ في وثيقةٍ
واحدةٍ وحدها»

## 0. The one clock, stated rather than assumed

This run opened at **2026-12-11T01:38:22Z**, which is **2026-12-11 05:38 +04**, so the two clocks agree on
this ship and it is NOT one of the edition's two-clock ships. The flag commit's own date is derived with the
prescribed form and its control after the fact, at the foot of this verdict.

## 1. The seven cells, read from disk rather than from the ledger's prose

| cell | state on 2026-12-11 |
|---|---|
| 1 Editor's brief | `content-drafts/briefs/2026-12-08-china-ai-literacy-framework-two-warnings-brief.md` |
| 2 EN draft | `web/src/content/articles/2026-12-08-...md`, 22,962 bytes |
| 3 Editor five-test verdict | PASS WITH THREE REPAIRS, applied in-run, 2026-12-08 |
| 4 AR composition | `web/src/content/articles-ar/2026-12-08-...md`, 32,280 bytes |
| 5 Arabic Editor's gate | APPROVED with two repairs to the body, 2026-12-08 |
| 6 Verifier | **FAIL WITH ITEMS — eight corrections, all applied in-run in both editions, RE-VERIFIED**, 2026-12-08 evening run, a different run from the drafter's (2026-09-06 honoured) |
| 7 Still + og card | `web/public/stills/2026-12-08-...svg` 2,263 bytes; `web/public/og/2026-12-08-...png` 1200x600 |

## 2. THE ASSET-PROSE CHECK, AND IT IS THE FIRST ONE IN NINE DAYS THAT FOUND NOTHING

**Six asset-prose defects in nine days**, which is the count `CLAUDE.md` carries: Georgia's wrong ordinal
(12-02), Malaysia's missing `hero:` block (12-04), Lebanon's false superlative about four uprights (12-05),
China PISA's inverted y-direction on all three orange rules (12-09), and on 12-10 both the kindergarten
still's two defects and the Thailand still's nine uprights of *unequal height* where two measure the same. **The class is that an asset's
description is the only served prose in this pipeline no editorial cell is pointed at.** So every predicate
in this drawing's four channels — the `<desc>`, the `aria-label`, the EN `hero.alt` and the AR `hero.alt` —
was tested against the file's own coordinates, one at a time:

| predicate | coordinates | verdict |
|---|---|---|
| four rules at **equal intervals of seventy-two pixels** | y = 192, 264, 336, 408 → 72, 72, 72 | TRUE |
| all beginning at **one common left margin** | x1 = 160 on all four | TRUE |
| all four **run the same length** | x2 = 700 on all four; length 540 each | TRUE |
| the upright **stands at the right end of all four** | upright at x = 700 | TRUE |
| the upright's **head level with the topmost, foot with the lowest, past neither** | upright y 192 → 408 | TRUE |
| the two continuing rules are the **two inner ones, second and third, adjacent** | orange at y = 264 and y = 336 | TRUE |
| **the topmost and the lowest both stop** | no orange at 192 or 408 | TRUE |
| each continuation at the **same weight** as the rule it continues | `stroke-width="2.4"` on all seven lines | TRUE |
| each continuation **exactly half the length** of that rule's ink part | 970 − 700 = **270**; 700 − 160 = **540**; 270 = 540 / 2 | TRUE, and exact |
| both continuations **end in open page**, neither reaching the right edge | 970 < 1200 | TRUE |
| **nothing else on the page is orange** | `#D94F2A` occurs on exactly two lines | TRUE |
| **nothing is labelled and there are no numerals** | zero `<text>` elements | TRUE |
| a **paper-cream** page | ground `#FAFAF7` | TRUE |

**Thirteen predicates, four channels, zero defects**, and the AR alt was read claim for claim against the
EN one rather than assumed to be its twin: it carries the same thirteen, and its two directional words —
«حاشيةٍ يُسرى» for the common margin and «الحافةَ اليُمنى» for the edge neither continuation reaches — are
right about the *drawing*, which does not mirror on an RTL page. **And the prose makes no claim about this
piece's edition ordinal**, which is the Georgia defect's own cause: an ordinal is decided at cell 8 by
whatever flips in between and an asset is finished at cell 7.

## 3. The rail bill, re-taken from disk today because a rail cap is a property of the board on the day

The ledger's row recorded six permissible targets with zero declined and zero contested, measured in the
12-08 simulation. **Re-counted from disk this morning over both editions, and the EN and AR lists agree on
every one of the six, as the twin limb requires:**

| target | rails before (EN/AR) | room | written | rails after |
|---|---|---|---|---|
| `2026-12-05-china-seven-penalties-one-clause-later` | 3 / 3 | 3 | YES | 4 / 4 |
| `2026-05-27-egypt-ekb-decade` | 4 / 4 | 2 | YES | 5 / 5 |
| `2026-05-27-uae-madrasa-tiktok` | 3 / 3 | 3 | YES | 4 / 4 |
| `2026-07-07-india-parakh-hpc` | 3 / 3 | 3 | YES | 4 / 4 |
| `2026-07-07-singapore-psle-sbb` | 4 / 4 | 2 | YES | 5 / 5 |
| `2026-07-07-netherlands-doorstroomtoets` | 4 / 4 | 2 | YES | 5 / 5 |

**All six written, in both editions, in the flip commit. NONE declined — the first flip of this edition to
spend every slot its piece names.** Total room was 15 against a bill of 6, which is the deepest margin this
edition has measured, and all six targets are `approved: true` in both editions. Inbound at this slug goes
**0 to 6**, so `qa_body_links`'s inbound limb — which reds any approved piece nothing rails at — is paid six
times over rather than once.

**AND THE STRANDING CHECK WAS RUN AS A SIMULATION OVER THE WHOLE BOARD, NOT AS SIX INDEPENDENT READINGS**,
because the only honest question is what has room at each held row's own turn. All **eight** remaining held
rows were read from disk with every target's room:

- **Ed07 row 6, `2026-12-07-china-preschool-records-thirteen-grounds`** — three targets, and one is
  `2026-09-27-rwanda-teacher-certification` **at the cap of six already**, so its permissible set is
  India PARAKH and `2026-05-26-bahrain-bqa-public-grades` at room 1. This flip takes India PARAKH from
  room 3 to room 2. **The row still has two permissible targets and its scarce one, Bahrain at room 1, was
  NOT touched by this flip.**
- **Ed07 row 8, `2026-12-08-china-rural-admissions-three-proofs-four-fakes`** — six targets; this flip
  spends room in two of them (penalties 3 → 2, India PARAKH 3 → 2) and leaves four untouched. Five
  permissible remain.
- **Ed08 rows 1, 4, 5, 6** — not one of their targets is touched by this flip.
- **Ed08 row 2, `2026-12-09-jamaica-three-names-three-clocks`** — penalties goes room 3 to 2, and the row
  keeps three permissible targets.

**WHAT THE SWEEP FOUND THAT IS NOT THIS PIECE'S BUSINESS AND IS RAISED HERE BECAUSE NOTHING ELSE WOULD SEE
IT: `2026-12-09-brazil-alfabetiza-four-dead-links` HAS ZERO PERMISSIBLE RECIPROCAL TARGETS.** All three of
its `related:` slugs — `2026-06-25-brazil-crianca-alfabetizada`, `2026-11-28-uruguay-pisa-2025-own-account`
and `2026-12-05-hong-kong-enrolment-one-level-crosses` — stand at the cap of **six** in both editions today.
That row stands at 7 of 8 and may not ship before Monday 2026-12-14, so there is time; but its cell 8 cannot
pay the inbound limb the prescribed way, and the payment it CAN make is a rail written into some other
approved piece that has room and a reason. **Nothing this flip did caused it and nothing this flip could do
would fix it** — it is recorded so the run that flips that row does not meet it at the gate.

## 4. The build, with the flags already flipped

`cd web && npm run build` → **exit 0**, first attempt, flags already true in both editions and all twelve
reciprocal rails written. **40 of 40 gates green: the twenty-eight from `postbuild` and the twelve the
`build_job_gates` runner parses out of `astro-pages.yml`.** That is the **NINTH CONSECUTIVE FLIP TO COST
NOTHING AT THE GATE.**

## 5. The bill: the DELTA landed to the digit and the ABSOLUTES went stale, exactly as the 12-09 gate said

Cell 7 priced this row at **19 annotation quantities in 7 tokens** and recorded the two register gates
*landing at 448 and 321 on a flags-flipped scratch tree* on 2026-12-08. Measured today on a `git worktree`
at HEAD against this tree:

| reading | pre-flip (worktree at HEAD) | post-flip | delta | cell 7's 12-08 prediction |
|---|---|---|---|---|
| `qa_annotation_figures` annotation-only quantities | 1,805 across 62 pieces | 1,824 across 63 pieces | **+19** | **19 — exact** |
| `qa_annotation_figures` UNTRACED | 228 | 228 | **0** | nothing new owed |
| `qa_claim_registers --check` cited registers | 449 | **453** | +4 | 448 |
| `qa_citation_identity --check` quotation-bearing registers | 321 | **325** | +4 | 321 |

**The piece's own bill reproduced exactly and both absolutes are five and four above what cell 7 named,
because `2026-12-06-hunan-affordable-kindergartens-fourteen-then-eighty` and
`2026-12-06-hunan-idle-campuses-eight-afterlives` shipped in between and every absolute here is a count over
the whole approved corpus.** All three gates are CLEAN, which is the only thing that was ever asserted.
*This is the second consecutive flip to run that experiment with the same result, and the practice the 12-09
gate wrote is confirmed rather than merely restated: a flip cost is a property of the PIECE and belongs on
the record as a DELTA; an absolute is a prediction about every other run's work too, and under a directive
that ships daily it goes stale at the speed of the cadence.*

## 6. THE URL COUNT WAS PROMISED, THE PROMISE WAS WRONG, AND THE CAUSE IS AN OPERAND AND NOT THE METHOD

The 12-11 gate overturned two flips' standing conclusion and established that **a cell 8 can promise a URL
count with no build at all**, because the facet bars are arithmetic written down in
`web/src/lib/taxonomy.ts:109-114`: a `region` page at `n >= 1`, a `topic` page at `n >= 2 && n < total / 2`,
a `country` page at `n >= 2`. This gate ran that arithmetic before reading either sitemap and **predicted
+4: two article pages plus `browse/topic/curriculum` crossing the floor from 1 to 2 in both editions.**

**The build served 218 against the origin's 216. The delta is +2, the two article pages, and NO facet
moved.** Diffed URL against URL, the added set is exactly
`articles/2026-12-08-china-ai-literacy-framework-two-warnings/` and its `ar/` twin, with nothing removed.

**The cause is not the bars and not the method. It is that the tally read only ONE of the two YAML spellings
this corpus uses for `themes:`.** Seventy-one of the seventy-seven article files write it inline as
`themes: [a, b, c]` and **six write it as a block list** under `themes:` — and the instrument's regex
matched the inline form only, so those six pieces contributed **no themes at all** to a count whose whole
purpose was to find a theme on the floor. `2026-05-31-indonesia-permen-13-coding-ai` is one of the six and
it carries `curriculum`, so curriculum stood at **2** before this flip and `browse/topic/curriculum` has
been served since that piece shipped. The same blind spot hid `national identity` and `sustainability`
entirely and reported the facet population as **30** where it is **35**.

**Re-run with both spellings read, the model predicts 35 facets before and 35 after, zero facet delta, and a
sitemap of exactly 218 — the build's own number.** *So the 12-11 conclusion survives intact and gains its
first qualification: the arithmetic is promisable, and it is only as good as the parse of its operands. A
count that is arithmetically consistent and six pieces short reports a crossing that happened six months
ago — which is #57 pointed at an instrument instead of a corpus: count against the population, and a
population defined by a regex is defined by that regex's blind spots.* Raised for the standing queue as a
note rather than a defect: nothing served is wrong, and what was wrong was a prediction this verdict
corrects in the same breath as it records.

## 7. What was NOT touched, and why

**`web/src/lib/editions.ts` is untouched.** This is an `edition: 7` piece shipping inside Edition 07's own
week, so it moves no registry row; Edition 07 has been `status: 'current'` since 2026-12-08 and Edition 06
`'closed'` since the same commit. **A tag is not a deadline and an ordinal is not a registry event.**
Vocabulary cost zero, as cell 1 predicted and as `qa_ar_language` and `qa_geo_fields` confirm green: China
and all three themes already resolve in `web/src/lib/i18n-geo.ts`.

## VERDICT

**SHIP.** Edition 07's **SIXTH** piece, the plan's floor of six met on 2026-12-11 with two days of window
left, and the second piece served on 2026-12-11. The board keeps **two** Edition 07 rows at 7 of 8 for the
two remaining days — `2026-12-07-china-preschool-records-thirteen-grounds` and
`2026-12-08-china-rural-admissions-three-proofs-four-fakes` — plus six Edition 08 rows at 7 of 8 that may
not move before Monday 2026-12-14.

**The order the next runs should take, stated here so neither has to re-derive it:** row 8 next, row 6 last
on 2026-12-13 — **not the reverse.** Row 6's permissible set is two targets wide and one of them,
`2026-05-26-bahrain-bqa-public-grades`, has room for exactly **one** rail; row 8 wants that same slug and has
five other options. **The earlier row declines, because the later row has fewer alternatives**, which is the
12-07 simulation's own resolution rule read in the only direction it has ever been right in — so a run
flipping row 8 on 2026-12-12 must write down that it did NOT spend Bahrain, and leave row 6 the slot it
cannot replace.
