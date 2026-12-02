# Publish gate — `2026-11-30-georgia-pisa-2025-rank-not-in-the-chapter` · cell 8 · 2026-12-02

**Edition 06's ELEVENTH piece, and the SECOND piece this publication has shipped on a single day for the
third time this edition** — `2026-11-29-brunei-pisa-2025-paragraph-only-in-malay` went out this morning at
23:05Z as the tenth, and this is the evening content run taking the next flag. The directive's floor of one
a day is now met on all **seven** days this edition has existed and **exceeded on three** of them.

**Its bill really was pre-paid, and this run CHECKED that before quoting it.** The ledger said *86
annotation quantities, 44 rows on disk, paid 2026-11-30.* This morning's Brunei flip is the reason that
sentence could not be taken on trust: two artefacts had compressed *measured: 57* into *pre-paid: 57* and
Brunei turned out to have zero rows. So the register was read before the build was run — `44` rows keyed to
this slug in `agents/stats/annotation-figures.json`, and all five of its cited registers already carrying a
dated row in **both** `claim-registers.json` and `citation-identity.json`. **The build then exited 0 on the
first attempt and all three flip-sensitive gates were CLEAN.** *The cheap check is the one that reads the
register rather than the sentence about the register, and it cost one command.*

## A. The eight cells

| Cell | Artefact | Date |
|---|---|---|
| 1 Editor's brief | `content-drafts/briefs/2026-11-30-georgia-pisa-2025-rank-not-in-the-chapter-brief.md` | 2026-11-30 |
| 2 EN draft | `content-drafts/drafts/2026-11-30-georgia-pisa-2025-rank-not-in-the-chapter.md` | 2026-11-30 |
| 3 Editor's five-test verdict | `content-drafts/verdicts/2026-11-30-georgia-pisa-2025-rank-not-in-the-chapter.md` — **PASS with three repairs applied in-run** | 2026-11-30 |
| 4 AR composition | `content-drafts/drafts/2026-11-30-georgia-pisa-2025-rank-not-in-the-chapter-ar.md` | 2026-11-30 |
| 5 Arabic Editor's gate | `content-drafts/verdicts/ar/2026-11-30-georgia-pisa-2025-rank-not-in-the-chapter-arabic-gate.md` — **APPROVED with four repairs in-run and one note handed to cell 6** | 2026-11-30 |
| 6 Verifier | `content-drafts/verdicts/2026-11-30-georgia-pisa-2025-rank-not-in-the-chapter-verification.md` — **FAIL WITH ITEMS ON THE CENTRAL CLAIM, spine repaired in-run and RE-VERIFIED PASS**, seven corrections plus one restatement; nine registers re-fetched and nine reproduced, three to the byte | 2026-11-30 |
| 7 Still + og card | `web/public/stills/` and `web/public/og/` — and **repaired in this run, see §E** | 2026-11-30 |
| 8 The flag | **this document** | 2026-12-02 |

Cells 1 to 7 were filled inside **one calendar day** by two runs — the fastest commission-to-gate-ready of
this edition — and the flag waited two days only because two older rows were ahead of it in the order the
corpus itself fixed.

## B. The five standing checks

1. **Editor and Arabic verdicts on file** — yes, both, with the Verifier's between them, and the Verifier's
   is the one that matters. Its central finding is #163 read in the direction that **cost** this publication
   a claim rather than gaining it one: the piece was about to report that the chapter holds no population of
   91, on the evidence that the string `91` occurs exactly once in the whole document — as the page range
   `91-105` in a bibliography entry. Table I.2.1 holds exactly **91 data rows**, in strictly descending
   order of mean science score, **Georgia 58th of them at 422**. *A string search cannot count rows.* So the
   minister's *91 countries* is the chapter's own population, and the finding is sharper for it: the chapter
   orders the systems and prints no rank.

2. **Hero still and share card on disk** — yes, and **both were looked at rather than assumed** (the
   2026-08-18 rule). The still was **re-derived from its own geometry** rather than read off its `desc`,
   using the SVG's own line elements:

   - **167 `<line>` elements.** The left comb: **90 ink ticks at x 430→470 plus one orange**, so **91
     ticks**, and the orange one is the **58th from the top** — Georgia's position in Table I.2.1, counted
     in the drawing and not labelled.
   - The right comb: **73 ink ticks at x 730→770 plus one orange**, so **74 ticks**, and the orange one is
     the **1st** — Georgia is Table I.2.6's first data row.
   - **Both combs span y 90 → 520, exactly 430 px**, so the two scales are independent: 91 ticks at
     **4.78 px** apiece and 74 at **5.90 px**, each of which is 430/(n−1). *The equal height is the
     argument — two different populations drawn to the same length, because the claim is about position in
     each and not about either's size.*
   - Both orange ticks are **stroke-width 3.0** against the ink, and both reach past their comb on **both**
     sides (384→484 against a comb of 430→470; 716→816 against 730→770), which is what the alt text claims.
   - **Zero `<text>` elements**: no axis labels, no numbers, nothing joining the two orange ticks. The alt
     text's *nothing else is drawn* is true of the file.

   **And the `desc` carries the #163 correction rather than the retracted claim** — it states that the
   chapter marks significance as an inline `background-color`, that all three of Georgia's I.2.6 figures are
   marked, and that **this drawing does not say so**. Checked because *an asset is served bytes too*, the
   lesson of 2026-11-29. The og card: **1200×600, five PNG chunks, all CRCs correct, 2,062 bytes.**

3. **`astro build` clean with the flags already flipped** — run **before** this commit was written, the rule
   the UAE flip earned on 2026-11-28. **Exit 0 on the first attempt**, and again after the served-dates
   register was topped up. Only the second flip of this edition to do that, and for the same reason as the
   first (Mongolia): the cost was paid two cells earlier by a run with slack.

4. **Assertions green** — the full `postbuild` set of **28**, plus the **twelve build-job gates run locally**
   out of `astro-pages.yml` by `build_job_gates.py`: *all 12 green against this tree's `dist`.* 40 of 43.
   114 approved article pages, 174 served documents, 174 sitemap URLs each with exactly one `lastmod`.

5. **Held-slug leak zero** — `2026-12-01-iraq-pisa-2025-one-table-of-fourteen` and
   `2026-12-01-kurdistan-region-three-registers-one-ministry` have **no page in `dist`** in either edition
   and **no asset** in `dist/stills` or `dist/og` (neither has reached cell 7, so neither has an asset to
   withhold). Georgia's own two pages and **both** its assets ARE in `dist`, in both editions, which is the
   same check read in the other direction. *The one `iraq` match in `dist` is
   `2026-05-28-iraq-mosul-library`, which is Edition 01, shipped, and correct to be there — the piece whose
   existence this edition's Iraq row had to be corrected about.*

## C. The rails, derived at cell 8 — and the brief's own prediction tested and found half wrong

Per the 2026-11-27 amendment the forward edges are derived from **this piece's own final `related:`**, not
from the list its brief made. Three rails, all naming shipped slugs by construction:

| Target | Rails before | What the brief predicted on 2026-11-30 | What was true today |
|---|---|---|---|
| `2026-11-28-uruguay-pisa-2025-own-account` | 4 | *room (3 rails)* | **written, 4 → 5** |
| `2026-11-27-uzbekistan-pisa-2025-only-in-students` | 6 | *room (4 rails)* | **declined at the cap** |
| `2026-11-27-saudi-pisa-2025-two-clocks-disagree` | 6 | declined in advance | declined at the cap |

**One written, two declined** — and the brief's advance prediction of *two with room* was right on 11-30 and
wrong on 12-02, because Uzbekistan went 4 → 6 in the two days between cell 1 and cell 8, taking reciprocal
edges from Mongolia and from Brunei. **That is the 2026-11-27 amendment's own lesson read one notch
further:** the amendment moved the forward-edge list from cell 1 to cell 8 because *cell 1 cannot name a
piece that does not exist yet.* It turns out cell 1 cannot name a target's **rail count** either, for
exactly the same reason — the board moves between the two cells. The amendment's repair already covers this
(the list is derived at cell 8), so nothing is broken; what is wrong is only the brief's *prediction*, which
is advisory. *A declared-in-advance decline is cheap and useful; a declared-in-advance ROOM is a forecast
about other people's work.*

**And this morning's growth read predicted this flip exactly once and missed it twice.**
`agents/growth/2026-12-02-the-rail-cap-is-now-binding.md` says *the next piece to flip, Georgia, will find
only three of its six targets able to take a reciprocal edge.* Georgia has **three** targets, not six, and
**one** could take an edge, not three. The *direction* of that read is confirmed and its two numbers are
not: Brunei wrote 3 of 6, Mongolia 2 of 4, Georgia **1 of 3**. The decline ratio is 50%, 50%, **67%**, and
the trend the growth function named is real.

## D. What the flip cost — nothing, and the yield of #114 is now stable over three readings

**Zero red gates.** `qa_claim_registers --check` (399 distinct registers across 114 approved pieces, every
one with a dated observation), `qa_citation_identity --check` (946 quoted identity tokens over 278
quotation-bearing registers, every one with a dated reading) and `qa_annotation_figures` (4,094 annotation
quantities over 57 approved pieces, every one in its own body or carrying a provenance) were all CLEAN on
the first build. Georgia's **86 annotation quantities collapse to 44 distinct tokens** under the register's
(slug, token) key, and all 44 were written on 2026-11-30 by a run that had time.

**What the 44 are, classified here because Brunei's §D made this the expected reading:**

| Class | Rows |
|---|---|
| **Figures about education** | **6** — `421` and `423` (two of Georgia's three science subscales in I.2.3), `55` (its disadvantaged column in I.2.10), `95` (the register's own bracketed *95% coverage of 15-year-olds*), `10, -17` (its I.2.9 decennial trend in science and reading) and `3, -14` (Table I.2.6's `OECD average-35` row, cut into a fragment by the digit boundary) |
| Counts this publication made | 2 — `92` parsed rows of I.2.1, and `7,336` characters of extractable Georgian text |
| **This publication's own ruling numbers read as quantities** | **4** — #86, #134, #161, #163 |
| Byte counts of fetched registers | 14 |
| Register item and category identifiers | 6 — `1499`, `3087`, `3751`, `3769`, `8087`, `523` |
| Clock and timestamp fragments | 6 — including three fields severed out of one `created_at` of `2026-09-08T02:07:06+04:00` |
| HTTP status, query parameter, bibliography page range | 3 — `403`, `pageSize=100`, `91-105` |

**Six of 44 — 13.6% — are figures about education. Brunei's reading was 3 of 28, 10.7%. Uzbekistan's was
1 of 12, 8.3%.** Three independent pieces, three readings between 8% and 14%: **#114's yield is roughly one
row in nine, and that is now measured rather than inferred from one piece.** The honest statement of the
gate's value is unchanged and is worth repeating: it is the **only** instrument that reads the annotation at
all, so those six figures sit outside every other numeric check this operation owns — and the three
subscale means are real published figures that no body of either edition prints.

**The sharper half, and it is the second piece in a row to say it: this publication's own ruling numbers are
a bigger share of the population than the OECD's are.** Four of Georgia's 44 rows are #86, #134, #161 and
#163; six are figures about Georgian schooling. On Brunei it was three rulings against three subscales — a
tie. *A check that reads digits inside an annotation will find, reliably, that an operation which cites its
own rulings by number in the register it writes about other people's registers is one of the things it is
counting.* Named, not repaired: #114's boundary is exact and the population it bounds is mostly not figures,
which the register now says in each row's own words.

## E. One defect found at cell 7 and repaired, and the class behind it is wider than this piece

**The still's `desc` opened *A composition for Edition 06's ninth piece.* Georgia is the ELEVENTH.** Found
by reading the asset rather than assuming it, and repaired in this commit before the flag moved — this run
will not publish a false ordinal in served bytes.

**It is not one slip. Five ALREADY-SERVED stills carry a wrong ordinal**, derived by taking each Edition 06
piece's ship order from the commit that introduced `approved: true` (never from `date:`) and comparing it
with the ordinal its own `desc` claims:

| Still | Says | Shipped as |
|---|---|---|
| `2026-11-26-uae-pisa-2025-all-three-lists` | fourth | **5th** |
| `2026-11-27-saudi-pisa-2025-two-clocks-disagree` | fifth | **6th** |
| `2026-11-27-uzbekistan-pisa-2025-only-in-students` | sixth | **7th** |
| `2026-11-28-uruguay-pisa-2025-own-account` | seventh | **8th** |
| `2026-11-28-mongolia-pisa-2025-second-cycle` | seventh | **9th** |

Jordan (*second*), Thailand (*third*), Qatar (*fourth*) and Brunei (*tenth*) are correct; the first piece's
still names no ordinal at all. All five were repaired, and all nine stills that name an ordinal now agree
with their derived rank.

**And the derivation itself went wrong once, which is worth more than the repair.** The first pass sorted
the eleven flag commits by their ISO-8601 strings and returned **Jordan 1st, three-lists-of-risers 2nd** —
the reverse of the truth. Exactly one commit in the whole set carries a non-UTC offset
(`2026-11-26T16:41:31+04:00`, which is 12:41:31Z), so a lexical sort compared one *local* time against ten
*instants* and put the earlier piece second. Re-run on `%ct`, the epoch second, the order is
three-lists-of-risers then Jordan, which is what the ledger has always said and what Jordan's own still
(*second*) has always said. **No repair was affected** — none of the five sits at rank 1 or 2 — *but a
sort that agrees with itself on ten rows and disagrees with the clock on the eleventh is the same defect
class this whole section is about: a comparison performed on the rendered form of a quantity rather than on
the quantity.* The one row that could expose it was the one row written in a different timezone. Any
assertion built on recommendation 1 below must compare epoch seconds, not strings.

**The mechanism is structural and it is the same one §C just described.** A `desc` is written at **cell 7**;
a piece's edition ordinal is decided at **cell 8**, by whichever pieces happen to flip in between. Under a
directive that ships daily, every piece whose gate spans even one day is at risk, and five of nine have
caught it. *An asset cannot carry a fact that is not determined until after the asset is finished.*

Repaired in a **separate commit** after this flag, because the five are already-served bytes of other
pieces and do not belong in Georgia's flip. **Two questions are handed to the quality function rather than
answered here**, since this is a content run and the plan forbids new assertions unless a served defect
needs one — this one does:

1. The assertable form is cheap and exact, because both operands are derivable: *a still's claimed edition
   ordinal equals its piece's rank among that edition's `approved: true` pieces ordered by the commit that
   introduced the flag.* No exemption list is needed — a still that names no ordinal is silent to it by
   construction, which is `qa_brief_head`'s positional boundary (#113) pointed at an asset.
2. The better editorial answer may be to **stop writing the ordinal into a cell-7 asset at all**, since it
   is unknowable there. That is the Editor's call, not an instrument's.

The three content-drafts artefacts that also call this piece *Edition 06's ninth* — its brief, its Editor's
verdict and its Arabic gate — are **left alone on purpose.** They are dated records of what was true when
they were written, and they are not served. *The repair follows the bytes a reader can fetch, not the word.*

## F. One measured observation, not a defect

**A first-served page's `lastmod` is dated BEFORE the day it was first served.** Georgia's two new rows in
`agents/stats/served-dates.json` read `changed_at: 2026-11-30T16:39:27Z`, `seeded_from: first-served`,
`seeded: false` — the git date of the last commit to touch its own source file, which under the flip rule is
always earlier than the flip. Brunei carries the same shape (`2026-11-30T15:57:26Z`, first served
2026-12-02). Every gate passes: the date is at or after its own `datePublished`, equals the sitemap
`<lastmod>` for its own URL, and the register's own note says the error is one-sided and under-claiming
freshness *costs nothing with a crawler*. Recorded because it is systematic across this edition's ships and
nowhere written down, not because anything is wrong today.

The register was topped up in this run: `served_dates --update` → **174 entries, 173 output-bounded, 1
seeded**, 62 pages' bytes moved and **2 new**.

## G. The decision

**SHIPPED.** All eight cells filled, **zero red gates**, build exit 0 with the flags flipped on the first
attempt, twelve build-job gates green locally, held-slug leak zero, one reciprocal rail written in both
editions in this same commit (the 2026-06-14 rule, applied to the graph) and two declined at the cap, and
one cell-7 defect found by looking and repaired before the flag moved.

Edition 06 stands at **11 of 6** — the floor exceeded by five, the directive's target of seven passed by
four, and **four days of window left.**

**Next:** the board drops to **two rows in flight**, one below the plan's floor of three, and both are at
**5 of 8** owing the Verifier's cell 6 —
`2026-12-01-iraq-pisa-2025-one-table-of-fourteen` and
`2026-12-01-kurdistan-region-three-registers-one-ministry`. Neither waits on a held slug. **Cell 6 is this
run's next job for whichever of the two it can reach**, and the 2026-09-06 rule applies: the Verifier is
scheduled the run after the pair verdict, and both pair verdicts were filled by the 2026-12-02 daily run, so
this run is that next run. **Neither flip cost has been measured** — Iraq's is stale by construction because
its Arabic gate added a source entry, and Kurdistan's has never been measured by any run. #165's corollary,
and today's §D is the argument for paying it at cell 6 rather than discovering it at cell 8.
