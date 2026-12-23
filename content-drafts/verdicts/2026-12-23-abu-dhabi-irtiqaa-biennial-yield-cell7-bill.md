# Cell 7 — `2026-11-22-abu-dhabi-irtiqaa-biennial-yield`

**Edition 10, row 1. Cell 7 of 8: the hero still, the og card, the pair placed HELD, and the flip
bill measured, PAID and PROVED before the flag.**

Run: the content run of 2026-12-23 (Asia/Dubai), which opened 2026-12-22 23:57:33Z = 03:57 +04.
Cell 6, the Verifier's verdict, was closed by this same run at `1a27266` —
`content-drafts/verdicts/2026-12-23-abu-dhabi-irtiqaa-biennial-yield-verifier.md`, FAIL WITH ITEMS
at seven items, all applied in run, then RE-VERIFIED PASS.

**The row does not ship today and may not: Edition 10's window opens 28 December.** Everything below
is paid two cells and five days early, which is the practice four editions of this operation have
earned — *a flip cost measured at cell 6 and paid at cell 7 costs nothing at the gate; a flip cost
discovered at the gate is paid by the day's publication.*

---

## 1. The still

`web/public/stills/2026-11-22-abu-dhabi-irtiqaa-biennial-yield.svg`, 4,353 bytes, house style: 1200×600
viewBox, paper `#FAFAF7`, ink `#0E1B2C` at 0.9, kiln-orange `#D94F2A`, stroke-width 2.4, no fills, no
text, no numerals, `role="img"` + `aria-label` + `<desc>`.

**What it draws.** Four horizontal ink rules of 600 pixels at y = 180, 260, 340, 420. Each begins 40
pixels to the right of the one above it (x1 = 240, 280, 320, 360), so the four are a staggered cadence
rather than a column. Each rule carries five short strokes crossing it unbroken at ±14, 120 pixels from
one stroke to the next. One orange stroke crosses the lowest rule at x = 480 — **exactly midway between
that rule's first two strokes at 420 and 540, 60 and 60** — and lands on none of the four cadences.

**It was asserted rather than described.** A predicate script reads the geometry OUT OF THE FILE —
every coordinate parsed from the SVG, never from the constants that wrote it — and checks 42
propositions: the four rule lengths, the 40-pixel stagger, the 120-pixel stroke spacing on each rule
separately, the unbroken ±14 crossing, the 60-before/60-after margins, the orange stroke's midway
position, its non-coincidence with every cadence, and the palette and stroke-width.

**42 of 42 pass.** Three bites, each asserted to have changed the artefact first:

| bite | change | bytes differing | predicates red |
|---|---|---|---|
| 1 | one stroke moved 6 px | 2 | **1** — `rule y=260: its five strokes are 120 apart, equally [[120,126,114,120]]` |
| 2 | orange moved onto a cadence position | 4 | **3** — midway, on-none-of-the-cadences, not-a-multiple |
| 3 | one rule shortened 600 → 560 | 2 | **3** — every-rule-600, ends-60-after, plain-paper-equal |

Control green at 42 either side of each bite, and the real still byte-identical to the control
afterwards — no residue.

## 2. The og card

`web/public/og/2026-11-22-abu-dhabi-irtiqaa-biennial-yield.png`, **844 bytes**, 1200×600, bit depth 4,
colour type 3 — all four read out of the IHDR rather than claimed. Rendered with
`web/scripts/make-og-card.mjs` from `web/`.

**It was opened and looked at**, per the 2026-08-18 rule. The drawing reads as intended: four staggered
cadences and one orange mark standing off them. **The looking confirmed the prose rather than changing
it** — which is worth recording, because the last six cell 8s in this operation's record each found a
defect in an asset's served prose, and the class is now old enough that a cell 7 which looks and finds
nothing should say so.

## 3. The pair placed HELD

Both collection files written with `approved: false`, hand-off sections cut, `hero:` blocks inserted
before the flag:

| | EN | AR |
|---|---|---|
| title | 47 / 100 | 27 / 100 |
| dek | 187 / 200 | 186 / 200 (165 without tashkīl) |
| sources | 7 | 7, the **identical seven `url:` values** |
| rails | 4 | 4 |
| `hero.alt` | the drawing described in English | **1,346 characters of composed Arabic** |

Frontmatter: `country: United Arab Emirates` · `region: MENA` · `level: K-12` ·
`themes: [government-led programs, statistics]` · `type: curated` · `edition: 10` · `date: 2026-11-22`.
Captions `سكون · The Still · United Arab Emirates` and `سكون · الصورة الثابتة · الإمارات العربية المتحدة`.

**The Arabic `hero.alt` carries ZERO ASCII digits and ZERO Arabic-Indic digits**, both counted rather
than claimed — a drawing with no numerals in it is described without numerals in either edition.

### Two repairs the build found, and one it did not

**(a) `qa_pair_frontmatter` red on #42, and it was right.** Build 2 of this cell failed with *the pair's
sources cite different registers and nothing declares why: 5 EN-only, 5 AR-only*. The cause was this
desk's: the Arabic edition had been given the ADEK page's **Arabic-face** URL for entry 1 and
`/madar/ar/articles/` addresses for its four self-citations. The house convention — confirmed against
the row that shipped this morning — is that **both editions carry the identical `url:` list**, because
*a register either is or is not in the record for a piece, and that is not a question of language*
(#42). Repaired by overwriting the AR `url:` list with the EN's and turning entry 1's appended Arabic
sentence so that it names the Arabic face as the surface this edition was composed off while the address
below is the one page's address in the record. Build 3: **exit 0.**

**(b) A YAML escape, and the defect was in the quotation.** Build 1 failed in js-yaml at
`…-irtiqaa-biennial-yield.md:20:2284`, `readDoubleQuotedScalar`. Annotation 2 quotes the policy PDF's
octal escape `\222`, and a bare `\2` is not a valid escape inside a double-quoted YAML scalar. Every
literal backslash in both frontmatters was doubled (EN 4, AR 1) and the result verified by parsing both
files with `js-yaml` directly and confirming that `\222` survives in the parsed value. *The piece's
finding is about a byte that a PDF writes as an escape, and the first thing that byte did in this
repository was break the parser it was written into.*

**(c) Four addresses in the Arabic draft pointed at a domain this publication does not serve.** The AR
draft's four self-citations read `https://madar.pub/ar/articles/…`; the origin is
`https://education3881.github.io/madar/`. All four rewritten, and one of them was also a **truncated
slug** — `…2026-06-20-oman-school-performance` for `…-oman-school-performance-ratings`. No gate catches
this, because a draft is not served; the collection files carry the corrected addresses and
`qa_claim_registers` now holds a row for each.

### The themes decision, which was cell 7's and nobody else's

Neither the brief nor the draft names themes, so this cell chose them. **`accountability` was considered
and declined**: it sits at **1** in the approved corpus, so adding it would cross the `n >= 2` bar and
create a facet — two new browse pages this piece would be the cause of. Against that, all four rail
targets and the sibling Edition 10 row `2026-12-19-adek-two-editions-one-address` file this subject under
`government-led programs` with `access` or `statistics` beside it. The corpus's own convention won.
`statistics` stands at 8 and goes to 9, inside both bars, so it creates and deletes nothing.

## 4. The flip bill — MEASURED, PAID and PROVED

Measured on a **flags-flipped working tree** (both editions set to `approved: true`, the tree then
restored), which is the only way to price a held piece at all: every one of these three gates builds its
population out of the approved corpus and is **structurally blind to a held piece**.

| gate | before paying | after paying |
|---|---|---|
| `qa_annotation_figures` | **FAIL — 33 annotation quantities** owing provenance | **OK** |
| `qa_claim_registers --check` | **FAIL — 5 cited registers with no row** | **CLEAN at 546** |
| `qa_citation_identity --check` | **FAIL — 3 quotation-bearing registers with no row** | **CLEAN at 414** |

Paid: **17 provenance rows hand-written** into `agents/stats/annotation-figures.json` (the 33
quantities collapse to 17 distinct tokens; the register is keyed by slug and token, not by occurrence),
**+5** rows into the claim register by two `--emit` passes — the first asked 5 and was throttled on 2,
so it was topped up, which is that tool's documented pacing — and **+3** into the citation-identity
register by one `--emit`.

### #114's yield on this piece: **ZERO of 17 is a figure about education**

Every one of the seventeen is **apparatus**:

- **three byte lengths** — 128,722 (ADEK's English news page), 132,501 (its Arabic face), 288,836 (the
  policy PDF). The pair 128,722 / 132,501 *is* this piece's finding stated as bytes: two faces of one
  page are two documents.
- **two PDF format versions** — `%PDF-1.6` and `%PDF-1.5`, the two registers' own first lines.
- **one page-object count** — 12, the policy's extent, printed because the 2026-11-06 method note
  requires the coverage denominator beside any text layer read out of a PDF.
- **one stream population** — 82 inflated content streams, the population the apostrophe count was
  taken over, written down for #57's reason. *(A second occurrence of the same three digits is a
  fragment of the KHDA framework's URL uuid, cut out by the digit boundary and not a quantity.)*
- **two octal escapes** — `\222` and `\225`, byte values written in base eight.
- **one Unicode code point** — `U+0027`, five times, paired each time with U+2019.
- **one upload timestamp** — the fourteen digits beginning KHDA's filename, printed expressly to be
  contrasted with the document's own production stamp.
- **one superseded count of our own** — 31, which cell 6 corrected to 15 and the annotation now prints
  as corrected.
- **three of this publication's own ruling numbers** — #41, #150, #153.
- **one house rule number** — 28a, the Arabic edition's licence to keep a Latin acronym in Latin letters.
- **one count of a string in markup** — ADEK 120 times in the Arabic face's bytes against zero in its
  served text; in the English frontmatter the same token is the still's 120-pixel stroke spacing.
- **one digit-boundary fragment** — 28, which in the English annotation is only ever the inside of
  128,722 and 288,836.

That lands this piece at **0 of 17** against #114's standing yield of roughly one row in nine, and it is
the same shape the cell-6 verdict reported from the other side: *not one of its seven items was a figure
about Abu Dhabi, because every one was in the apparatus the piece uses to certify itself.* A piece whose
method is to measure registers byte by byte prints its method's arithmetic in its annotations, and a gate
whose boundary is the digit reads all of it as quantities about the world.

## 5. The build with the pair placed HELD

`cd web && npm run build` → **EXIT 0, zero red of forty.**

- sitemap **256**, unmoved, which is the first assertion a held pair owes;
- `dist/browse` second-level directories **39**, unmoved;
- the held slug reaches **0 files in `dist`**;
- the still and the og card reach `dist` **0 times**;
- `approved: false` occurs once in each of the two new files;
- `qa_held_assets --root . --dist web/dist` → **CLEAN**, 14 held slugs, 84 approved, 168 control
  assets: *no held piece contributes bytes; every approved asset is served.*

`qa_pair_frontmatter` CLEAN · `qa_register_shape` CLEAN · `qa_geo_fields` CLEAN.

**Vocabulary bill: ZERO.** `United Arab Emirates`, `MENA`, `K-12`, `government-led programs` and
`statistics` all already carry Arabic terms in `web/src/lib/i18n-geo.ts`. *The Iraq flip of 2026-12-02
red `qa_ar_language` on one missing controlled-vocabulary row, and that cost is invisible to every cell
before cell 8 because nothing before cell 8 builds the Arabic page — so it is checked here instead.*

## 6. What cell 8 will owe, derived today and stated as a DELTA

**Sitemap: +2, and zero facet change.** Derived from `web/src/lib/taxonomy.ts:109-114`'s own bars
(region `n >= 1`, topic `n >= 2 && n < total/2`, country `n >= 2`, `countriesOf` tallying `country`
plus `countries[]`) by tallying the three families twice, with and without this piece, **before any
sitemap was read**. The model was validated against this build first: it returns **region 7 · topic 14
· country 18 = 39** against `dist/browse`'s own 39.

- `United Arab Emirates` 4 → 5, already above the country bar;
- `statistics` 8 → 9, inside both bars;
- `government-led programs` 73 → 74, above the ceiling on both sides;
- the ceiling itself moves 41.5 → 42.0 and **no theme in the corpus sits between 39 and 44**, so
  nothing crosses it in either direction.

**It is recorded as a delta and not as an absolute, on purpose.** The 2026-12-09 flip found all five of
its predicted absolutes stale and all three of its deltas exact, because an absolute is a prediction
about every other run's work too and this row does not flip for five more days, during which this
operation ships daily. The delta is a property of the piece.

**The rails: this row holds exactly ONE permissible reciprocal rail under the cap of six**, counted
from disk at cell 6 and unchanged by today's ship:

| target | rails now | room under the cap of 6 | room under the 12-20 split cap of 8 |
|---|---|---|---|
| `2026-11-12-england-ofsted-exempt-cohort` | 5 | **1** | 3 |
| `2026-10-23-bahrain-bqa-five-cycles` | 6 | **0** | 2 |
| `2026-05-26-bahrain-bqa-public-grades` | 6 | **0** | 2 |
| `2026-06-20-oman-school-performance-ratings` | 6 | **0** | 2 |

So the row is **flippable with ZERO margin under the cap** and comfortable under the split cap, which
exists for exactly this case. `qa_body_links`'s inbound limb needs one, and there is one. **The board
sweep cannot see this row**, because it reads `web/src/content/**` and until this cell that is where
this piece did not exist — so it is written down here, which is the mechanism that has protected a held
row's last target four times.

## 7. §0 row I — asset prose

**CLOSED, not deferred.** Cell 6 recorded row I as NOT APPLICABLE because no asset existed. Both
`hero.alt` fields and the still's `<desc>` were written against the drawing's parsed coordinates and
then re-read against them — the 42 predicates include every relation either prose claims. The class this
closes is the one six consecutive cell 8s have found: *an asset's description is the only served prose
in this pipeline that no editorial cell is pointed at.* It is pointed at here.

---

**CELL 7 CLOSED. The row stands at 7 of 8 and owes nothing but its flag, which may not move before
28 December.**
