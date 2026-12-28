# Cell 7 — hero still, og card, the pair placed HELD, and the flip bill measured, paid and proved

**Piece** · `2026-12-27-maldives-moe-two-founding-years` — *One school, two founding years, and a calendar
only one edition keeps*
**Cell** · 7 of 8. The row stood at 6 of 8 when this cell opened and stands at **7 of 8** at its close,
owing nothing but its flag.
**Desk** · the first content run of the Dubai day 2026-12-28, the same run that closed cell 6. Cell 7 is not
barred to a run that has drafted or verified the piece — the 2026-09-06 rule binds **cell 6 only**, and the
whole of this row's independence was spent there, which its own verdict says in writing.
**Edition** · Edition 10 (the UAE, Abu Dhabi focus) is open as of this day. **This piece carries no
`edition:` field**: it is an untagged single, like the Kuwait row shipped on 2026-12-27, and its flip
therefore moves no registry row.

---

## 1. The hero still

`web/public/stills/2026-12-27-maldives-moe-two-founding-years.svg` — **3,836 bytes**, 1200 × 600, no
`<text>` element anywhere in it, so nothing in the drawing needs a font and nothing in it is a sentence.

The drawing is the piece's own finding and not a decoration of it: **two editions of one page, one carrying
a bracketed calendar the other does not.**

- **Eight horizontal rules**, x = 500 → 700, centred on x = 600. Seven of them at y = 180, 220, 260, 300,
  340, 380 and 420, at a pitch of **40**; the eighth at y = 480, **60 below the seventh**, which is the
  footnote row the two editions do not share with the list above them.
- **Eight left marks**, x = 360 → 470, one beside each rule — the Dhivehi edition's eight bracketed dates.
- **One right mark in ink**, y = 540, x = 730 → 840, with **no rule beside it** — a row that exists on one
  side and nothing on the other.
- **One right mark in orange**, `#D94F2A`, at y = 480: the single row both editions carry. The colour
  occurs **exactly once** in the file.
- **Two uprights**, y = 100 → 150, at x = 420 and x = 780 — **360 apart, which is nine times the 40-pixel
  pitch**, each standing 180 from the centre line.
- Span x 360–840, y 100–540, inside 1200 × 600, with no line touching an edge.

**Forty-two prose clauses were asserted against coordinates re-parsed out of the written file, and all
forty-two passed on the first run.** Every measurement in the paragraphs above, and every measurement in
the `<desc>` and in both `hero.alt` fields, is one of those forty-two. *This is the class six cell 8s have
caught since 2026-12-02 — an asset's description is the only served prose in this pipeline that no
editorial cell is pointed at — met here by asserting the prose against the drawing before the drawing was
finished rather than by reading it afterwards.*

## 2. The og card

`web/public/og/2026-12-27-maldives-moe-two-founding-years.png` — rendered by `web/scripts/make-og-card.mjs`
from the still, and **read back** rather than assumed: **1200 × 600, 658 bytes**.

## 3. The pair placed in the collection, HELD

Both editions are in `web/src/content/` with `approved: false`:

- `articles/2026-12-27-maldives-moe-two-founding-years.md` — **25,804 bytes**
- `articles-ar/2026-12-27-maldives-moe-two-founding-years.md` — **42,905 bytes**

The drafts' non-served hand-off section was **dropped** in the move, and a `hero:` block was inserted before
`contains_composites:` in each. `qa_pair_frontmatter` is **CLEAN on the first run** — this pair declares no
asymmetry, because it carries no self-citation and therefore cannot meet the shape the two rows before it
met.

**One controlled-vocabulary row was added**: `Maldives: 'المالديف',` in `COUNTRY_AR`, `web/src/lib/i18n-geo.ts:123`,
in append order and not alphabetical, which is that map's own convention. The term is the one the piece's
own Arabic body already uses eight times. *A new entry in a controlled vocabulary is a flip cost like any
other and it is invisible to every cell before cell 8, because nothing before cell 8 builds the Arabic page
— the Iraq flip of 2026-12-02 red `qa_ar_language` on exactly this, and this row paid it one cell early.*

## 4. The page-count prediction, made from the bars and not from a guess

**The facet model was VALIDATED before it was used to predict anything: 43 of 43, name for name, against
this build's own `dist/browse/*/*` directories, zero in either direction.** It is rebuilt from the bars in
`web/src/lib/taxonomy.ts:109-114` — a `region` page at `n >= 1`, a `topic` page at `n >= 2 && n < total/2`,
a `country` page at `n >= 2` — with `themes:` read as a YAML block list and `facetSlug` folding diacritics
through `collationKey`.

Tallied twice over the approved corpus, with and without this piece, at a corpus of **91 → 92**:

| facet | without | with | crosses a bar? |
|---|---|---|---|
| `topic/government-led programs` | 76 | 77 | no — stays above `total/2` and is emitted either way |
| `topic/statistics` | 14 | 15 | no — inside the band both ways |
| `topic/language and heritage preservation` | 8 | 9 | no — inside the band both ways |
| `region/Asia` | 21 | 22 | no — above 1 both ways |
| `country/Maldives` | 0 | 1 | **no — 1 is below the bar of 2, so no country page is earned** |

**Predicted at the flip: sitemap 278 → 280, a delta of exactly +2 — the piece's own two article pages and
nothing else — with `dist/browse` unchanged at 43 and the net facet change ZERO.**

*(The first script printed +4 and was wrong, counting one piece as two article pages per edition. Corrected
by hand before anything was predicted off it. A derivation is not correct until its units are, and a page
per edition is a unit.)*

## 5. The three flip-sensitive bills — measured, PAID and PROVED before the flag

All three are scoped to the approved corpus, so a held piece's bill is invisible to them. Measured on a
**flags-flipped scratch tree** and **not free**:

| gate | with the flags flipped, before paying | after paying |
|---|---|---|
| `qa_annotation_figures` | **FAIL — 64 annotation quantities** owing provenance | **OK** |
| `qa_claim_registers --check` | **FAIL — 4 registers with no row** | **CLEAN at 609** |
| `qa_citation_identity --check` | **FAIL — 4 registers with no row** | **CLEAN at 472** |

**The 64 collapse to 25 distinct tokens, and the yield is the other half of the measurement: ZERO of the 25
are figures about education.** Twenty-two are this desk's own measurements of served bytes — two HTTP
statuses, two lengths of somebody else's challenge interstitial, nine byte lengths and served-character
counts of the four documents on two different days, three paragraph lengths and their sum, one count of
`href=` and one derived character excess. **Three are this publication's own ruling numbers read as
quantities** — #163, #86 and #141. **Two are numbers the register itself prints** and they count
photographs: two of the six photo counts in the gallery on the ministry's English front page. So #114's
yield on this piece is **0 of 25**, against the Brunei reading of 3 of 28 and the running figure of roughly
one row in nine.

**All 25 provenance rows were hand-written** into `agents/stats/annotation-figures.json` (entries 1,908 →
1,933), because that gate's `--emit` writes nothing by design. The two register bills were paid by
`--emit`.

**Proved both ways.** With the flags flipped: `OK` / `CLEAN at 609` / `CLEAN at 472`. With the scratch flags
**reverted and the piece held again**: `OK` / `CLEAN at 605` / `CLEAN at 469` — which are the Edition 10
opening's own two figures from this morning, so the payment survives the piece being held and adds nothing
to the held corpus. **The 609 and 472 are this cell's prediction for the flip commit, as DELTAS of +4 and
+3 on whatever the corpus holds on the day** — not as absolutes, because an absolute is a prediction about
every other run's work too, and the 12-09 China bill learned that at the cost of five stale numbers.

## 6. The identity emit found a false quotation token, and it was THIS RUN'S OWN SENTENCE

Paying the citation-identity bill is what exposed it. `qa_citation_identity --emit` returned
`https://www.moe.gov.mv/en/about-us` at **`state: partial`** with one token **`absent`**, and the token was

> `a 200 is not an answer, a body is`

— **this publication's own standing aphorism, which this run had put inside quotation marks in the English
annotation an hour earlier, at cell 6.** A quotation mark in an annotation is a claim that the register
served the span inside it, and no register ever served that sentence. It is the 2026-12-02 Gulf class
exactly, met again twenty-six days later, and met this time **by the desk that had itself just written the
class into a verdict**.

Repaired in both editions: the sentence now names itself as this desk's wording and says, in the annotation,
why it carries no quotation marks. **After the re-emit the register moved from `partial` to `confirmed`
with all SEVEN of its tokens FOUND.**

A second token on `https://www.moe.gov.mv/dv/about-us` read `script-mismatch`:

> `occurs ONCE here and ZERO times in the English`

— which no annotation ever asserted either. It is an **extractor artefact**, built by pairing the closing
quote of `'1659'` with the opening quote of `'1668'` and capturing the prose between them, and it has been
there since cell 2. Repaired by writing both year counts **without quotation marks**, with the reason in the
annotation: a count of a four-digit run is not a quotation of the register.

**Re-extracted from the repaired annotation with the tool's own extractor, the piece momentarily flipped for
the reading: `/dv/about-us` now yields NO quotation token at all**, that false one having been the only one
it ever had. Its register row is therefore a **surplus** row observed 2026-12-27 and carrying a token the
annotation no longer produces; `--check` asserts coverage, and a row for a register that is no longer
quotation-bearing is a surplus and not a gap. **This is also the whole of the 473 → 472 move between this
run's two readings of that gate**, which is now explained by measurement rather than left looking like
drift.

*And one thing this cell got wrong on the way and should not be read as a finding:* a diagnostic listing the
single-quoted spans the extractor "can pair" in that entry returned five, among them `'s month, the ruler'`
and `'s words, which is why the register'` — **possessive apostrophes read as quote delimiters**. The tool's
own `QUOTE_PATTERNS` produce none of them. *A probe wider than the rule it targets manufactures the defect it
was aimed at, and a manufactured defect reads exactly like a found one* — 2026-11-01's lesson, earned there
on an `hr.rule` injection and met here on a regex.

## 7. The build, with the piece still held

`npm run build` — **exit 0, zero FAIL and zero REFUSED of forty**, 26 OK/CLEAN/PASS verdict lines.

- sitemap **278 `<loc>`, unchanged** — the piece contributes no page, no sitemap entry and no bytes
- `dist/browse/*/*` **43, unchanged**
- **0 files** anywhere in `dist` matching the held slug
- the two assets are in `web/public/` and are withheld from the reader by the piece being held

## 8. What cell 8 owes

1. **The flag**, in both editions, in one commit with the assets.
2. **The reciprocal rails.** `qa_body_links`'s inbound limb fails any approved piece with `inbound == 0`,
   and that bill is payable **only in the flip commit or after it**. The rails must be re-counted from disk
   on the day: a rail cap is a property of the board on the day and not of a piece, and three of the board's
   rows moved this morning.
3. **The predicted deltas to check**: sitemap **+2**, browse **+0**, net facet change **zero**, and the
   three bills free at **+4 claim registers** and **+3 citation-identity registers** with **zero provenance
   rows hand-written**.
4. **Nothing else.** The registry is not touched: this is an untagged single.

**The row stands at 7 of 8.**
