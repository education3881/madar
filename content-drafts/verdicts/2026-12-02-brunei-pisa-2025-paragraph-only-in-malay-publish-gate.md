# Publish gate — `2026-11-29-brunei-pisa-2025-paragraph-only-in-malay` · cell 8 · 2026-12-02

**Edition 06's TENTH piece, and the directive's floor of one a day met on all SEVEN days this edition has
existed.** The floor of six was met on 2026-11-28, the target of seven on 2026-11-29, and the eighth, ninth
and tenth went out on 11-30, 12-01 and today, with four days of window left.

**The recorded order was executed, not re-decided — for the third consecutive day.** Six artefacts written
between 2026-11-29 and 2026-12-01 carry the same plan: *Uruguay 11-30, Mongolia 12-01, Brunei 12-02 — an
order the corpus fixes rather than the run choosing.* Mongolia shipped yesterday and discharged this piece's
rail. This run is the day the plan named and it took this flag as its FIRST job.

## A. The eight cells

| Cell | Artefact | Date |
|---|---|---|
| 1 Editor's brief | `content-drafts/briefs/2026-11-29-brunei-pisa-2025-paragraph-only-in-malay-brief.md` | 2026-11-29 |
| 2 EN draft | `content-drafts/drafts/2026-11-29-brunei-pisa-2025-paragraph-only-in-malay.md` | 2026-11-29 |
| 3 Editor's five-test verdict | `content-drafts/verdicts/2026-11-29-brunei-pisa-2025-paragraph-only-in-malay.md` — **PASS WITH FIVE REPAIRS, all closed in-run**; word count accepted at 1,754 | 2026-11-29 |
| 4 AR composition | `content-drafts/drafts/2026-11-29-brunei-pisa-2025-paragraph-only-in-malay-ar.md` | 2026-11-29 |
| 5 Arabic Editor's gate | `content-drafts/verdicts/ar/2026-11-29-brunei-pisa-2025-paragraph-only-in-malay-arabic-gate.md` — **APPROVED WITH SIX CORRECTIONS**, register-quotation count unchanged at 10 | 2026-11-29 |
| 6 Verifier | `content-drafts/verdicts/2026-11-29-brunei-pisa-2025-paragraph-only-in-malay-verification.md` — **FAIL WITH ITEMS on the third section, spine repaired in-run and RE-VERIFIED PASS**, six corrections, two structural (ruling #163) | 2026-11-29 |
| 7 Still + og card | `web/public/stills/` and `web/public/og/` | 2026-11-29 |
| 8 The flag | **this document** | 2026-12-02 |

## B. The five standing checks

1. **Editor and Arabic verdicts on file** — yes, both, with the Verifier's between them. The Verifier's
   verdict is the one that matters here and it is **not a correction, it is a retraction**: the draft said
   Table I.2.9 marks significance by cell colour and that *a colour is not text*, so the narrowing that
   reconciles the ministry's **four** with the chapter's **six** could not be tested. The mark is in the
   served bytes, the narrowing took four minutes, and it gives **five** — so the register's figure is still
   unexplained, and it is now unexplained *after* the obvious explanation was tested and ruled out. That is
   ruling **#163**, and this is the piece that earned it.

2. **Hero still and share card on disk** — yes, and now *served* rather than withheld. **Both were looked at
   rather than assumed** (the 2026-08-18 rule), and the still was re-derived from its own geometry rather
   than read off its `desc`:

   - the rule runs x = 250 → 950, **700 px for the ten years 2015 to 2025 at exactly seventy pixels to the
     year**;
   - its four ticks stand at **250, 460, 740, 950** — gaps of 210, 280, 210 px, which at 70 px/year is
     **3-4-3**, the real spacing of 2015, 2018, 2022 and 2025 and not a design choice;
   - the orange upright stands at **x = 600, the rule's exact midpoint**, and rises 400 → 265, **135 px at
     five pixels to the score point = +27**, the average decennial trend in reading in Table I.2.9. It
     stands at the midpoint because a regression slope across four cycles has no date;
   - the ink upright stands at **x = 845, the exact midpoint of 740 and 950**, and drops 400 → 420,
     **20 px = −4**, the three-year change in reading in Table I.2.6, at the midpoint of its own span for
     the same reason;
   - 20/135 is **one seventh**, which is the alt text's claim about the two uprights, and 135/600 is
     **22.5%**, which is its *a little over a fifth of the page's height*.

   **Two scales, both declared, both from a true zero, and the two uprights are one quantity on two
   clocks** — which is the piece's own argument drawn rather than captioned. The og card is valid
   **1200×600**, five PNG chunks, **all CRCs correct**, 797 bytes. **And the still's `desc` carries the
   #163 correction** rather than the retracted claim — checked here because *an asset is served bytes too*,
   the lesson of 2026-11-29, when four stills were found carrying it.

3. **`astro build` clean with the flags already flipped** — run **before** this commit was written, which
   is the rule the UAE flip earned on 2026-11-28. It took **three** attempts. See §D.

4. **Assertions green** — the full postbuild set of 28, plus the **twelve build-job gates run locally** out
   of `astro-pages.yml` by `npm run gates`: *all 12 green against this tree's `dist`*. 40 of 43.

5. **Held-slug leak zero** — `2026-11-30-georgia-pisa-2025-rank-not-in-the-chapter` has **no page in
   `dist`** in either edition and **neither of its two assets** is in `dist/stills` or `dist/og`, withheld
   by `heldAssets.mjs`. Brunei's own page and both its assets ARE in `dist`, in both editions, which is the
   same check read in the other direction.

## C. The rails, derived at cell 8 and not read off cell 1

Per the 2026-11-27 amendment: the forward edges are derived from **this piece's own final `related:`**, not
from the list its brief made. Its six rails, and what each one was owed:

| Target | Rails before | Action |
|---|---|---|
| `2026-11-27-uzbekistan-pisa-2025-only-in-students` | 5 | **written, 5 → 6** |
| `2026-11-28-mongolia-pisa-2025-second-cycle` | 4 | **written, 4 → 5** |
| `2026-11-27-thailand-pisa-2025-fourth-list` | 5 | **written, 5 → 6** |
| `2026-11-27-saudi-pisa-2025-two-clocks-disagree` | 6 | declined at the cap |
| `2026-11-26-qatar-pisa-2025-two-of-three` | 6 | declined at the cap |
| `2026-11-26-pisa-2025-three-lists-of-risers` | 6 | declined at the cap |

Three written in both editions in this commit, three declined at the proven cap of six. **The ratio is
worth naming because it is worse than Mongolia's two-and-two and it is moving in one direction:** every
piece this edition ships raises its neighbours' rail counts, so the share of reciprocal edges that can be
written falls with each ship. Mongolia declined 2 of 4; Brunei declines 3 of 6. A cap of six over an
edition of ten is arithmetic, not a judgment, and the first piece whose every target sits at the cap will
be unflippable without deleting a published edge. **Named here rather than queued, because the repair is
editorial: the cap is the Editor's to re-read, and nothing is wrong today.**

## D. What this flip cost, and the ledger said it was already paid

**THREE RED GATES, and the headline is not the gates — it is that two artefacts said this bill was settled
two days ago and it was not.** The standing ledger's in-flight note and the 2026-12-01 morning content run
log both read *flip cost pre-measured at 57 annotation quantities and **pre-paid on 2026-11-30***. The
2026-11-30 QA log, which is the artefact that did the work, says something narrower and exact: *`qa_annotation_figures` owes
86 annotation quantities their provenance — the flip cost, measured rather than discovered at the gate:
Mongolia 103, Georgia 86, Brunei 57, Uzbekistan 12.* It **measured** four pieces and **paid** one, Georgia,
whose 44 rows are on disk. Brunei had **zero rows in the register** this morning.

*A measurement of a cost and a payment of it are different events, and a sentence that names both in one
breath will be read as the second.* The 11-30 run did exactly what it said; the two artefacts that
summarised it compressed *measured: 57* into *pre-paid: 57*, and the compression survived two runs because
nobody asked the register.

The three gates, in the order they red:

1. **`qa_claim_registers --check`** — the three `moe.gov.bn` registers had no archive row, because no gate
   can ask anything about a held piece. Cleared by the network `--emit`, 4 asked, 400 rows now on file.
2. **`qa_citation_identity --check`** — the same three registers supply quoted identity tokens and had no
   reading on file. Cleared by `--emit`, 274 quotation-bearing registers now all dated.
3. **`qa_annotation_figures`** — **57 annotation quantities, exactly the 11-30 figure**, collapsing to
   **28 distinct tokens** once the register's (slug, token) key is applied. All 28 hand-written today with
   the register and clause each was read from, per #114 clause 2.

**And what the 28 are is the finding worth carrying forward.** Of the 28: **three** are figures about
education (437, 442, 432 — Brunei's science subscales in Table I.2.3); **one** is a figure about education
that the digit boundary cut into a fragment (`3, -14`, which is Table I.2.6's `OECD average-35` row of −3,
−14 and −9 with its first two cells severed); **two** are counts this publication made (216 figure cells in
I.2.9, 3,162 characters in the register's English half); and the remaining **twenty-two** are instrument
metadata — six byte counts, four HTTP statuses, two archive timestamps, a clock hour, a view counter, two
Hijri years, **four table identifiers read as decimals** and **three references to this publication's own
rulings (#117, #141, #161) read as quantities**.

*So 22 of 28 are not claims about Brunei at all, and three of those are claims about Madār.* That is the
Uzbekistan shape — 12 rows of which exactly one was a figure about education — at a scale where it is no
longer anecdote. **#114's licence is that a digit is an exact boundary the artefact supplies**, and it is:
the boundary is exact and the *population* it bounds is mostly not figures. The gate is still worth its
cost, because it is the only instrument that reads the annotation at all, and the three subscale scores it
caught are real published figures outside every other numeric check this operation owns. **But the honest
statement of its yield on this piece is 3 of 28, and the register now says so in each row's own words**
rather than leaving a reader to infer that 28 figures went untraced.

## E. The decision

**SHIPPED.** All eight cells filled, three gates red and cleared, build exit 0 with the flags flipped,
twelve build-job gates green locally, held-slug leak zero, three reciprocal rails written in both editions
in this same commit (the 2026-06-14 rule, applied to the graph).

Edition 06 stands at **10 of 6** — the floor exceeded by four, the target of seven passed by three, and the
daily floor met on **all seven days this edition has existed**.

**Next: `2026-11-30-georgia-pisa-2025-rank-not-in-the-chapter`**, at 7 of 8, rails naming no held slug by
construction, flip cost 86 annotation quantities **and 44 of its rows already on disk** — which is this
document's own §D read the right way round: Georgia's bill really was paid on 11-30, and the register is
where that can be checked.
