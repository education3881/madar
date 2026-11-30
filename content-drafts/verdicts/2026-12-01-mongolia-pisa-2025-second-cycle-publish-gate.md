# Publish gate — `2026-11-28-mongolia-pisa-2025-second-cycle` · cell 8 · 2026-12-01

**Edition 06's NINTH piece, and the directive's floor of one a day met on all SIX days this edition has
existed.** The floor of six was met on 2026-11-28, the target of seven on 2026-11-29, the eighth shipped on
2026-11-30, and this is the ninth with five days of window left.

**The recorded order was executed, not re-decided — for the second consecutive day.** Five runs between
2026-11-29 and 2026-11-30 wrote the same plan: *Uruguay 11-30, Mongolia 12-01, Brunei 12-02 — an order the
corpus fixes rather than the run choosing.* Uruguay shipped yesterday and discharged this piece's rail. This
run is the day the plan named, and it took this flag as its FIRST job because three separate artefacts told
it to.

## A. The eight cells

| Cell | Artefact | Date |
|---|---|---|
| 1 Editor's brief | `content-drafts/briefs/2026-11-28-mongolia-pisa-2025-second-cycle-brief.md` | 2026-11-28 |
| 2 EN draft | `content-drafts/drafts/2026-11-28-mongolia-pisa-2025-second-cycle.md` | 2026-11-28 |
| 3 Editor's five-test verdict | `content-drafts/verdicts/2026-11-28-mongolia-pisa-2025-second-cycle.md` — **PASS** | 2026-11-28 |
| 4 AR composition | `content-drafts/drafts/2026-11-28-mongolia-pisa-2025-second-cycle-ar.md` | 2026-11-28 |
| 5 Arabic Editor's gate | `content-drafts/verdicts/ar/2026-11-28-mongolia-pisa-2025-second-cycle-arabic-gate.md` — **APPROVED** | 2026-11-28 |
| 6 Verifier | `content-drafts/verdicts/2026-11-29-mongolia-pisa-2025-second-cycle-verification.md` — **PASS with three corrections, all applied in-run**; five registers re-fetched independently and five reproduced, EN 15 of 15 and AR 17 of 17 quoted spans verbatim | 2026-11-29 |
| 7 Still + og card | `web/public/stills/` and `web/public/og/` | 2026-11-28 |
| 8 The flag | **this document** | 2026-12-01 |

## B. The five standing checks

1. **Editor and Arabic verdicts on file** — yes, both, with the Verifier's between them, and the Verifier's
   three findings were **all non-numeric**, which is that verdict's own §0 prediction landing exactly.
2. **Hero still and share card on disk** — yes, and now *served* rather than withheld. **Both were looked at
   rather than assumed** (the 2026-08-18 rule), and the still was re-derived from its own geometry rather
   than read off its `desc`: the rule runs x = 250 → 950, **700 px for the ten years 2015 to 2025 at exactly
   seventy pixels to the year**; its four ticks stand at 250, 460, 740 and 950, which is **3-4-3**, the real
   spacing of 2015, 2018, 2022 and 2025 and not a design choice; the two open circles sit at **740 and 950
   only**, Mongolia's two sittings, and the seven years to their left carry ticks and no circles; the orange
   stretch is 740 → 950, **210 of 700 px = 30%**, which is the alt text's *a little under a third*; and the
   single upright rises from **x = 845, the exact midpoint of the orange span**, from y = 330 to y = 270,
   **60 px at five pixels to the score point = the +12 in science**, with nothing above it. The og card is
   valid **1200×600**, five PNG chunks, **all CRCs correct**, 807 bytes.
   **And the still is clean of the #163 colour claim** — its `desc` carries the dated 2026-11-29 correction,
   checked here because *an asset is served bytes too*.
3. **`astro build` clean with the flags already flipped** — run **before** this commit was written, which is
   the rule the UAE flip earned on 2026-11-28. **And this is the first flip in Edition 06 where that build
   exited 0 on the FIRST run.** See §D: the reason is not luck.
4. **Assertions green** — the full postbuild set, plus the **twelve build-job gates run locally out of the
   workflow file** (`build_job_gates`, CLEAN, 12 of 12), so the local gate set is the deploy's gate set.
   **40 of 43 gate the deploy.**
5. **Held-slug leak** — the invariant **inverts** at a flip (the 2026-08-09 rule), so it is asserted both
   ways. `qa_pair_frontmatter` reads **57 pairs, 55 approved, 2 held** (was 57 / 54 / 3), and
   `qa_held_assets` is **CLEAN at 2 held slugs, 55 approved** — so this piece now contributes bytes and the
   two still held contribute none. `qa_census`: **171 served, 170 in the sitemap, 110 article pages, 114
   content pieces (approved 110 / held 4)**.

## C. The rail step — and the gate that made it a gate

The 2026-11-27 amendment is binding: at cell 8 the forward edges are derived from the piece's **own final
`related:`**. Four slugs, so four reciprocal edges were owed. **Two were written, in both collections —
four file edits — and two are declined at the cap:**

| Older piece | Rails before | After | Note |
|---|---|---|---|
| `2026-11-27-uzbekistan-pisa-2025-only-in-students` | 4 | **5** | written, under the cap |
| `2026-11-28-uruguay-pisa-2025-own-account` | 3 | **4** | written, under the cap |
| `2026-11-27-saudi-pisa-2025-two-clocks-disagree` | **6** | **6** | **DECLINED — at the cap** |
| `2026-11-26-pisa-2025-three-lists-of-risers` | **6** | **6** | **DECLINED — the fourth consecutive decline on the hub** |

**The decline is no longer a deferral and this gate does not re-argue it.** The 2026-11-30 Uruguay gate
settled the question in writing after three gates had deferred it: *the cap holds at six, the decline is the
convention's settled answer rather than a waiting room, and the thing that was actually missing is that an
article page does not link to its own edition.* That is on the standing queue as the repair that retires the
question for Editions 07 to 10. **Re-measured here rather than quoted: the corpus-wide rail distribution over
the 55 approved EN pieces is 2 × 8, 3 × 13, 4 × 9, 5 × 7, 6 × 18 — and nothing above six**, which is what an
honoured convention with no code behind it looks like. `RelatedReading.astro` still renders every resolvable
slug with no slice and `content.config.ts` still declares no `max`.

**What is new is that the reciprocal edge stopped being a convention and became a GATE, and the 11-30 flip
probe is why this run knew it in advance.** With the flags on and no inbound rail, `qa_body_links` reports
`[ar] 2026-11-28-mongolia-pisa-2025-second-cycle: no piece points at it` and the whole build-job set goes
red — because limb 4 asserts that every approved page *is pointed at by at least one piece*. So a flip
commit that writes the flag and not the reciprocal edges does not merely leave the graph thin; it **fails the
deploy**. Verified in this run from the other side: the built pages carry **4 rendered rails out of Mongolia
in each edition** and **4 inbound rail pages point in** — Uzbekistan and Uruguay, both editions — and
`qa_body_links` exits 0.

*Two declines and two writes is exactly the number limb 4 needs, and that is luck rather than design. A piece
whose four rails all happened to sit at the cap would have been unflippable without displacing a published
edge — which is the sharper form of the question the hub decline keeps raising, and it is recorded here for
the run that meets it.*

## D. What the flip-time build found — NOTHING, and that is the finding

**This is the first flip in Edition 06 whose build exited 0 on the first attempt.** The four before it red
two or three gates each: the UAE flip red two, Uzbekistan two, Uruguay three. **The reason this one did not
is that the 2026-11-30 daily run paid the price in advance rather than meeting it at the gate:**

| Gate | What it would have cost | When it was paid |
|---|---|---|
| `qa_annotation_figures` | **103 annotation quantities** owing provenance, measured at cell 6 on 2026-11-29 by flipping both flags, running the gate and reverting | **2026-11-30**, by the daily run: all 99 untraced quantities given provenance as **54 rows** in `agents/stats/annotation-figures.json`, the register matching on (slug, token) so a figure repeated across the two editions is one row |
| `qa_claim_registers --check` | the three `eec.mn` URLs with no archive row | **2026-11-30**, by the network `--emit` half, in advance |
| `qa_citation_identity --check` | the same three registers' quoted identity tokens | **2026-11-30**, by the network `--emit` half, in advance |
| `qa_body_links` | **the build, entirely** — see §C | **today**, by the two reciprocal edges |

Read in this run: `qa_annotation_figures` **OK over 3,618 annotation quantities across 55 approved pieces**;
`qa_claim_registers` **CLEAN, every one of 392 cited registers carries a dated observation**;
`qa_citation_identity` **CLEAN, every one of 271 quotation-bearing registers carries a dated reading**.

**The lesson is the one the ledger recorded on 11-29 and it is now proved on a flip: a measured price is a
cheap price.** Cell 6 measured 103 and said in writing *that flip is not a twenty-minute job*; the daily run
paid it on a day when it had the time; this run spent the time on the ship instead of on the gate. **A flip
cost that is discovered at the gate is paid by the day's publication. A flip cost that is measured two cells
earlier is paid by a run with slack.**

## E. What ships

**"Mongolia's second cycle"** · `2026-11-28-mongolia-pisa-2025-second-cycle` ·
EN title 23/100, dek **179**/200; AR title 21/100, dek **147**/200; `edition: 6`.
AR: «دورةُ منغوليا الثانية».

The finding: **Mongolia has sat PISA twice, and that is why the chapter's ten-year table has no row for it.**
Table I.2.9's own note asks for at least two previous assessments among 2015, 2018 and 2022, and Mongolia has
one; the fitted trend asks for at least three assessments in total, and Mongolia has two. So the country
appears in **nine of the chapter's fourteen numbered tables and in none of the decade's**. What the
three-year table does print is **science +12, reading −4, mathematics −6** — and of the thirteen systems in
Table I.2.6 that rose in science while both reading and mathematics fell, **Mongolia's +12 is the largest**,
with Uruguay's 9 next. That count is this publication's own, made by reading the table's rows in full, and
the OECD does not print it.

**And the reason for sitting the test changed between the two cycles, which the national register says and
the chapter does not.** The first sitting came out of a contract signed in **September 2018** against a
policy that had named **2021**; the second comes out of the General Education Law's **article 35.6** —
**"Боловсролын чанарыг гурван жил тутам олон улсын эрх бүхий байгууллагаар үнэлүүлнэ"**, the quality of
education is to be assessed every three years by an authorised international body. **7,276** students in
2022; **191 schools and 7,146 students** in 2025.

**The piece also carries this edition's repair of the #163 colour claim, and carries it as a finding rather
than as an erratum.** It was drafted saying a colour is not text; every figure cell in the chapter declares
its own inline `background-color`, in eleven of fourteen tables, and the mapping is forced by the table
itself. Applied to Mongolia's own three cells in I.2.6: **the +12 in science carries the positive mark, and
the −4 and the −6 carry no mark at all.** So the one movement the OECD will stand behind is the rise, and on
its own test the two falls are not falls. **A correction that the piece had to make became the only
significance reading in Edition 06 that rests on the register's own authority.**

**The Editor's standing condition was met, not waived, and it is met in two parts:** `eec.mn` is reachable,
non-OECD, first-party and direct — **200, 574,233 bytes, no archive in the loop**, the edition's second such
register after Uruguay's — and the named human is **Э.Цэрэнцоодол, director of the Education Evaluation
Centre**, named with his post in the register's own words but on a page the rebuilt site now serves as 404,
read from the Wayback capture `20260417030826`. **So the condition is met on the register and dated on the
name**, and the brief ruled in writing that no present-tense claim of office is made and no view on the 2025
results is attributed to him. That ruling is honoured in the served bodies, checked here.

**Served and verified in this run, in `dist`, before the commit:** EN page **88,216** bytes, AR page
**108,106** bytes, still **3,921** bytes, og card **807** bytes, **both URLs in `sitemap-0.xml`** with
reciprocal hreflang in both directions, **three entries in each feed**, and **4 rendered rails out of each
edition with 4 inbound rail pages pointing in**.

**Edition 06: 9 of 6 — the floor exceeded by three, the target of seven passed, on 2026-12-01, with five
days of window left.** The directive's floor of one a day is met on **all six days this edition has
existed**, and exceeded on two of them.

## F. What the board looks like after this flip, and the one thing it now owes

**Two rows in flight, both at 7 of 8, which is ONE SHORT of the plan's floor of three — and short for the
good reason rather than the bad one: something shipped.**

| Row | Cells | Rail dependency | Day it covers |
|---|---|---|---|
| `2026-11-29-brunei-pisa-2025-paragraph-only-in-malay` | 7 of 8 | its `related:` names **this slug**, now shipped → **free** | **2026-12-02** |
| `2026-11-30-georgia-pisa-2025-rank-not-in-the-chapter` | 7 of 8 | **none, by construction** | **any day** |

**Brunei's rail is discharged by this flip**, exactly as this piece's rail was discharged by Uruguay's, so
the serial chain of three that the 2026-11-29 weekly review wrote down is now **gone** rather than
shortened: neither remaining row waits on a held slug. **Both flip costs are already measured** — Brunei 57
annotation quantities, Georgia 86 in 44 rows, pre-paid on 2026-11-30 — so neither is a twenty-minute job
discovered at a gate.

**What the board owes is a FOURTH ROW, and the 2026-11-29 binding says what shape it must have: rails that
point at shipped slugs only.** Two days are covered; the third is not. The Editor's standing condition still
governs any new Edition 06 commission — no further piece without a named human from a reachable non-OECD
register — and Edition 07's slate
(`content-drafts/recon/2026-11-29-ed07-china-reachability-first-party-read.md`) is where the reachability
half is already settled.

**Tomorrow, 2026-12-02: `2026-11-29-brunei-pisa-2025-paragraph-only-in-malay`**, free as of this commit.
