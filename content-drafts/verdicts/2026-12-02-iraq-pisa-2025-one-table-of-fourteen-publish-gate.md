# Publish gate — `2026-12-01-iraq-pisa-2025-one-table-of-fourteen` · cell 8 · 2026-12-02

**Edition 06's TWELFTH piece, and the THIRD served on one day — which this publication has never done
before.** Brunei went out at 23:05Z as the tenth, Georgia at 06:10Z as the eleventh, and this is the same
evening content run taking a piece from **cell 5 to cell 8 in a single run**: the Verifier's verdict, the
hero still, the og card, the pair placed in the collection, the flip cost paid and proved, and the flag.

**The first piece of this edition whose flip cost was PAID AND THE PAYMENT TESTED BEFORE THE FLAG MOVED.**
When this run reached cell 6 all six of this piece's `gov.krd` registers had **zero rows** in both archive
registers — which is the Brunei flip's first two red gates sitting in wait — and the annotation bill was
unmeasured. All three were settled at cell 7 and then **demonstrated** on a scratch tree with
`approved: true` set in both editions. At this flip the three gates came back **CLEAN, CLEAN and OK** at
exactly the numbers the scratch tree predicted: **405** cited registers, **283** quotation-bearing
registers, every annotation quantity covered. *A payment shown is one command more than a payment claimed,
and this morning is what that command costs when nobody runs it.*

## A. The eight cells

| Cell | Artefact | Date |
|---|---|---|
| 1 Editor's brief | `content-drafts/briefs/2026-12-01-iraq-pisa-2025-one-table-of-fourteen-brief.md`, amended before any drafting to forbid the padded denominator of fourteen | 2026-12-01 |
| 2 EN draft | `content-drafts/drafts/2026-12-01-iraq-pisa-2025-one-table-of-fourteen.md` | 2026-12-01 |
| 3 Editor's five-test verdict | `content-drafts/verdicts/2026-12-01-iraq-pisa-2025-one-table-of-fourteen.md` — **PASS with two repairs in-run** | 2026-12-01 |
| 4 AR composition | `content-drafts/drafts/2026-12-01-iraq-pisa-2025-one-table-of-fourteen-ar.md` — and this cell's own compose-time walk of `gov.krd` produced a whole second row for the board | 2026-12-01 |
| 5 Arabic Editor's gate | `content-drafts/verdicts/ar/2026-12-01-iraq-pisa-2025-one-table-of-fourteen-arabic-gate.md` — **APPROVED with two corrections and one addition**, the addition being the Arabic search tree that negates in English | 2026-12-02 |
| 6 Verifier | `content-drafts/verdicts/2026-12-01-iraq-pisa-2025-one-table-of-fourteen-verification.md` — **FAIL WITH ITEMS on two body claims, both repaired in-run and RE-VERIFIED PASS**; four corrections, one addition | 2026-12-02 |
| 7 Still + og card | `web/public/stills/` and `web/public/og/`, and the pair placed in the collection held | 2026-12-02 |
| 8 The flag | **this document** | 2026-12-02 |

## B. The five standing checks

1. **Editor and Arabic verdicts on file** — yes, both, with the Verifier's between them, and the Verifier's
   found **two defects in the body that the other two cells had passed over**:

   - **the opening paragraph's ordinal.** It read *"The eighty-seventh is not a country"* and the Kurdistan
     Region (Iraq) is the **eighty-sixth** of Table I.2.1's 91 data rows, at 352, with Guatemala 87th at
     351. Derived twice — positionally, and by counting the 85 systems that score strictly above 352 with
     352 held by exactly one system, which closes every tie convention. **The cause is a header row counted
     as a system**: 92 table rows, 91 data rows, and the error sat in the same sentence as the words
     *ninety-one education systems*.
   - **the Cambodia set identity.** It read *"nine of the eleven tables — the same nine as Mongolia"*. The
     counts are right for all four systems and the sets are not: Cambodia holds I.2.7 and I.2.9 and is
     **absent from I.2.3 and I.2.4**, which is this piece's own paper-based mechanism, while Mongolia, the
     Palestinian Authority and the Ukrainian regions hold I.2.3 and I.2.4 and not I.2.7 or I.2.9. *A
     sentence written to show that paper is not the whole reason had asserted that a paper system's tables
     are a computer system's.* Both repaired in both editions, and the piece is stronger for the second.

2. **Hero still and share card on disk** — yes, and **both were looked at rather than assumed** (the
   2026-08-18 rule). The still was **re-derived from its own line elements**: eleven horizontal rules 38 px
   apart from y 110 to y 490 — one per table that carries a row per system — **one orange upright crossing
   the topmost rule only, at x = 536.11**, which is 85/90 along a rule running 130 → 560 and therefore the
   86th of 91; and five strokes beside them at 95 px spacing, **the lower two at 170 px against the upper
   three at 90 px**, because the fourth and fifth passages in the chapter's own order are the two
   superlatives. **Zero `<text>` elements.** The three tables carrying no system row are deliberately not
   drawn and the `desc` says why — *a table with no system row can neither hold nor withhold this one, and a
   denominator of fourteen would be padded*, which is the brief's own amendment stated in the asset.

   The og card was **generated from the still** with sharp/librsvg, never drawn twice (the 2026-08-18 rule),
   and then decoded pixel by pixel: **1,361 bytes**, 1200×600, five chunks, **all CRCs correct**, a
   nine-entry palette carrying the exact paper-cream `(250,250,247)` and kiln-orange `(217,79,42)`. The
   orange sits at **x 535–536, y 97–122**, and the page carries **thirteen** horizontal ink bands, which is
   the exact union of eleven rule positions and five stroke positions with three coinciding. Ink is
   **1.70%** of the card, inside the house range (Brunei 0.30%, Georgia 2.31%).

3. **`astro build` clean with the flags already flipped** — run **before** this commit was written, the rule
   the UAE flip earned. **It took two attempts, and the thing that red is the thing this check exists for:
   see §D.**

4. **Assertions green** — the full `postbuild` set of **28**, plus the **twelve build-job gates run locally**
   out of `astro-pages.yml`: *all 12 green against this tree's `dist`.* 40 of 43. 178 sitemap URLs, each with
   exactly one `lastmod`; 88 Arabic pages.

5. **Held-slug leak zero** — `2026-12-01-kurdistan-region-three-registers-one-ministry` has **no page in
   `dist`** in either edition and no asset in `dist/stills` or `dist/og`. This piece's own two pages and both
   its assets ARE in `dist`, in both editions.

## C. The rails, derived at cell 8

| Target | Rails before | Action |
|---|---|---|
| `2026-11-28-mongolia-pisa-2025-second-cycle` | 5 | **written, 5 → 6** |
| `2026-05-28-iraq-mosul-library` | 5 | **written, 5 → 6** |
| `2026-11-27-uzbekistan-pisa-2025-only-in-students` | 6 | declined at the cap |
| `2026-11-26-jordan-pisa-2025-counts-from-2022` | 6 | declined at the cap |
| `2026-11-26-pisa-2025-three-lists-of-risers` | 6 | declined at the cap |

**Two written, three declined.** The decline ratio across four consecutive flips now reads **50% (Mongolia
2 of 4), 50% (Brunei 3 of 6), 67% (Georgia 1 of 3), 60% (here, 2 of 5)** — the growth function's trend is
real and is not monotone, because it depends on how many of a piece's own targets happen to be full.

**And the second rail is this edition's own correction paying a dividend.** `2026-05-28-iraq-mosul-library`
is the piece five artefacts said did not exist: the brief, the cell-3 verdict, the standing ledger,
`CLAUDE.md` and the run log all called this *the first piece this publication has ever commissioned on
Iraq*, and a single `grep -l '^country: Iraq'` settles it — the Mosul library piece shipped on 2026-05-28 in
Edition 01 and has been served ever since. **The correction gave this piece a fifth rail, and that rail had
room, so Iraq's two editions now point at Iraq's other two across 188 days.** *A geography's coverage is
derivable, and the reward for deriving it instead of remembering it is a cross-link nobody would otherwise
have written.*

## D. What this flip cost — one red gate, and it is the only kind a paid bill leaves behind

**The three gates that red the Brunei flip came back CLEAN on the first build**, at the numbers §0 of the
Verifier's verdict predicted from the scratch tree. What red instead was `qa_ar_language`, in the build-job
set:

```
/ar/articles/2026-12-01-iraq-pisa-2025-one-table-of-fourteen/index.html  byline meta  ['assessment']
/ar/articles/2026-12-01-iraq-pisa-2025-one-table-of-fourteen/index.html  marginalia   ['assessment']
```

**The piece carries `themes: [learning outcomes, assessment]`, and `assessment` is a theme this corpus has
never used** — 51 pieces use *government-led programs*, 36 *access*, 26 *value of teachers*, 12 *learning
outcomes*, and exactly **one** uses *assessment*. The controlled-vocabulary map in `web/src/lib/i18n-geo.ts`
had no Arabic term for it, so the Arabic chrome fell through to the English fallback and served the Latin
word on an Arabic page.

Repaired by adding **one row** to that map — `assessment: 'التقويم'` — and the word is not invented for the
map: **it is the word this piece's own Arabic body already uses four times** for the assessment, so the
chrome and the body now say the same thing. Same shape as Brunei's cell 7, which added *Brunei Darussalam*
to the country half of the same map.

*The lesson is small and exact: a new entry in a controlled vocabulary is a flip cost like any other, and it
is invisible until the Arabic page is built — which is to say, invisible to every cell before this one. A
piece that introduces a theme owes a map row, and nothing before cell 8 can tell it so.*

## E. The correction paid a second dividend, and this one is a page

`served_dates.py --update` reported **four new URLs**, and two of them are not article pages:

```
+ /madar/articles/2026-12-01-iraq-pisa-2025-one-table-of-fourteen/
+ /madar/ar/articles/2026-12-01-iraq-pisa-2025-one-table-of-fourteen/
+ /madar/browse/country/iraq/
+ /madar/ar/browse/country/iraq/
```

A country browse page is built when the country has **two or more** approved pieces — the served tree holds
ten of them — and this flip took Iraq from one to two. Counted against the corpus rather than assumed:
Iraq 2, Uruguay 2, Jordan 1, Mongolia 1. **So Iraq is the only country in Edition 06 with a browse page of
its own, and it has one because the Mosul library piece exists** — the piece five artefacts said did not.

*Had the brief's claim stood, this flip would still have produced the article pages and the rails would
have been written to four targets instead of five; the two browse pages are a thing the corpus did on its
own, and they exist because somebody finally ran the `grep`.* A geography's coverage is derivable, and
what deriving it bought here is a reciprocal rail across 188 days **and two pages in two languages.**

## F. The decision

**SHIPPED.** All eight cells filled, the flip cost paid at cell 7 and proved on a flags-flipped scratch
tree before the flag moved, one red gate found and repaired with one line, build exit 0, twelve build-job
gates green locally, held-slug leak zero, two reciprocal rails written in both editions in this same commit
and three declined at the cap.

**Its finding stands as the Verifier re-derived it.** Iraq's only presence in the OECD's PISA 2025
performance chapter is `Kurdistan Region (Iraq)`, which the chapter **discusses in five passages of prose,
twice at a superlative**, while giving it a row in exactly **one of the eleven** tables that carry a row per
system — I.2.1, mean **352**, the **86th** of 91. Two of the eleven drop exactly six of those 91 systems,
and the six are exactly the six the note to Figure I.2.3 names as having sat a paper-based version: a set
identity with no exception in either direction. **One of those two tables explains itself in its own note
and the other carries no note at all.** And the counter-example is inside the same six: **Cambodia sat on
paper too and has a row in nine of the eleven** — not the same nine as the computer-based systems that also
have nine, because paper removes the subscales while a first sitting removes every trend, two separable
mechanisms the chapter's tables keep apart without saying so.

Edition 06 stands at **12 of 6** — the floor exceeded by six, the directive's target of seven passed by
five, **three pieces served on 2026-12-02**, and four days of window left.

**Next:** the board drops to **one row in flight**,
`2026-12-01-kurdistan-region-three-registers-one-ministry` at **6 of 8**, owing the still and the flag, its
own flip cost measured at 61 annotation quantities in 24 distinct tokens with **13 owing provenance**, and
**four of its five registers already dated in both archive registers by this run's emits**. Cell 7 is the
next job. **Two rows below the plan's floor of three is the real state of this board, and it is the price of
a day that shipped three** — the remedy is a commission, not a withheld piece, and Edition 07's slate
(`content-drafts/recon/2026-11-29-ed07-china-reachability-first-party-read.md`, five of nine anchored) is
owed by Thursday 2026-12-04.
