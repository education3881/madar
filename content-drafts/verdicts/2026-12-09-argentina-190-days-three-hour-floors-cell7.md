# Cell 7 — hero still, share card, pair placed, flip bill measured AND PAID

**`2026-12-08-argentina-190-days-three-hour-floors`** · Edition 08, row 1 · Designer and Web Developer,
**2026-12-09 (Asia/Dubai), morning content run.**

**CELL 7 IS CLOSED. The row stands at 7 of 8 and owes nothing but its flag, which may not move before
Monday 2026-12-14.**

---

## 1. The frontmatter diff the returning verdict demanded in writing

Cell 6 returned an item to cell 2 and instructed cell 7 to **diff the two frontmatter blocks field by field
before placing the pair, and to say in writing that it did.** Done, by parsing both blocks with the YAML
library rather than by reading them:

| field | EN | AR | result |
|---|---|---|---|
| `date` | 2026-12-08 | 2026-12-08 | **match** |
| `country` | Argentina | Argentina | **match** |
| `region` | LatAm-Caribbean | LatAm-Caribbean | **match** |
| `level` | K-12 | K-12 | **match** |
| `themes` | government-led programs, statistics, access | same three, same order | **match** |
| `type` | curated | curated | **match** |
| `edition` | 8 | 8 | **match** |
| `related` | six slugs | the same six, same order | **match** |
| `contains_composites` | false | false | **match** |
| `approved` | false | false | **match** |

**All ten match.** The cross-link pair is reciprocal and both halves equal the slug
(`arabicVersion` / `englishVersion`). The **five source URLs are identical and in the same order** in both
editions. `title` and `dek` differ, as they must: the Arabic is composed, not translated.

## 2. The hero still — one pixel to the hour, so the shortfall is literally fifty pixels

`web/public/stills/2026-12-08-argentina-190-days-three-hour-floors.svg`, 2,786 bytes.

The piece's finding is a division: 570 ÷ 190 = 3 exactly, 760 ÷ 190 = 4 exactly, and 900 ÷ 190 = 4.7368…
The drawing is that division at **a scale of exactly one pixel to the hour**, which is the one decision in
the file and the reason every coordinate is an integer:

| element | geometry | why |
|---|---|---|
| six faint verticals | x = 130, 320, 510, 700, 890, 1080 — spacing **190** | the whole-hour multiples of 190 days |
| ink rule, y = 200 | 130 → **700**, length **570** | ends **on** the fourth vertical |
| ink rule, y = 300 | 130 → **890**, length **760** | ends **on** the fifth vertical |
| ink rule, y = 400 | 130 → **1030**, length **900** | ends on **nothing** |
| one orange rule, y = 400 | **1030 → 1080**, length **50** | the only colour on the page: the fifty hours |

**Every claim in the `<desc>` and in both `hero.alt` fields was checked against the file's own coordinates
by script after the file was written, not asserted beside it** — the six verticals, the 190 spacing, the
100-pixel stack interval, each rule's length, which vertical each ends on, the 50-pixel gap, that the
orange is heavier than the ink and is the only orange element, that the longest rule is the only one not
ending on a vertical, and that the file contains no `<text>` at all. **Thirteen checks, thirteen true.**

*This is the class that has produced five defects in eight days — Georgia's wrong ordinal, Malaysia's
missing `hero:` block, Lebanon's false superlative, Malaysia's two rules described identically, China's
inverted directions — and the cause every time was prose written beside a drawing instead of derived from
it. An asset's description is the only served prose in this pipeline no editorial cell is pointed at, so
cell 7 has to point itself at it.*

**The raster share card** is `web/public/og/2026-12-08-argentina-190-days-three-hour-floors.png`,
**1200 × 600, 1,256 bytes**, rendered from the still by `web/scripts/make-og-card.mjs`.

## 3. The pair placed, HELD, and proved to contribute no bytes

Both files are in the collection with `approved: false` and a `hero:` block carrying `src`, `alt` and
`caption`. **Served bodies: English 1,482 words, Arabic 1,105.**

**Control — the held build:** `npm run build` **exit 0**, all 12 build-job gates green, sitemap **210**
URLs, **211** served documents, and `qa_held_assets` CLEAN. Argentine bytes in `dist`: **0 assets,
0 pages**, with both assets present on disk under `public/` — which is standing assertion 12's requirement
in both directions.

**AND TWO WORD COUNTS IN THE DRAFT WERE WRONG, FOUND BY EXTRACTING THE BODY RATHER THAN BY READING IT.**
The draft's own section heading said **1,373 words** while its field record, updated the same day, said
**1,483** — two figures for one body in one file. Neither is the served body: **1,482**. The field record's
1,483 counted the draft segment's closing `---` separator, which is not served. Both repaired, with the
operand named. *The Brunei provenance lesson in the opposite direction: a draft-file measurement
understated a bill there and overstates a word count here, and the fix is the same — the operand is the
served body.*

## 4. The flip bill: MEASURED, PAID, AND PROVED, in that order

**Measured** by importing `qa_annotation_figures` and replacing only its population, so the two readings
cannot disagree about method:

| | approved corpus today | with the held pair flipped | this piece |
|---|---|---|---|
| documents | 132 | 134 | **+2** |
| annotation quantities | 5,943 | 6,073 | **+130** |

Of the 130, **89 are in the piece's own body** and **41 owe provenance in 27 distinct tokens**, with
**zero** already in the register.

**Paid**, as 27 hand-written rows in `agents/stats/annotation-figures.json` (978 → 1,005 entries), each
located in its annotation context first rather than guessed at:

| class | tokens | n |
|---|---|---|
| byte and character lengths, raw and normalised | 38,612 · 38,613 · 38,386 · 38,308 · 52,357 · 52,359 · 52,024 · 52,054 · 51,946 · 32,632 · 32,321 · 37,982 · 37,983 · 37,984 · 37,757 · 305 · 56,839 | **17** |
| this publication's own ruling numbers | 167 · 163 | 2 |
| fragments of one timestamp, cut by #114's digit boundary | 32 · 59-03 | 2 |
| a fragment of a date this desk itself wrote | 09 | 1 |
| font-weight axis values inside a stylesheet URL — furniture | 700 · 800 | 2 |
| a cross-reference to another Madār piece's corrected figure | 91 | 1 |
| **figures about education** | **180 · 157** | **2** |

**EXACTLY TWO OF THE TWENTY-SEVEN ARE FIGURES ABOUT EDUCATION, and both are counted absences or
ordinals rather than measurements of anybody's attainment** — `180` is recorded as occurring **zero** times
on the assembly note, beside `190` occurring once, and `157` is the assembly's own ordinal, which the
English body carries as words. **#114's yield on this piece is 2 of 27, 7.4%**, which sits inside the
roughly one-in-nine this operation has measured over five pieces.

*One timestamp, `2026-11-06T14:32:59-03:00`, yields TWO untraceable tokens — `32` and `59-03` — because the
digit boundary does not break on a colon. That is the clearest instance this register holds of #114's
boundary being exact while the population it bounds is mostly not figures.*

**Proved** on a flags-flipped scratch tree, all three flip-sensitive gates:

| gate | before the rows | after the rows |
|---|---|---|
| `qa_annotation_figures` | — | **OK** |
| `qa_claim_registers --check` | exit **1**, five URLs uncovered | **CLEAN**, 449 registers |
| `qa_citation_identity --check` | exit **1**, five URLs uncovered | **CLEAN**, 322 registers |

The two reds are the structural blindness a flip always meets — a register keyed to the approved corpus
cannot hold an observation about a piece that is not in it — and **the network `--emit` halves are blind to
a held piece in exactly the same way**, which is why both were run **from the flipped tree** and the
resulting registers copied back. All five Argentine URLs now carry a dated observation in both.

## 5. And the gate that was not blind found something — in our own prose, and then in itself

`qa_citation_identity --emit` returned **`partial`** on all four HTML registers and
**`unreadable-format`** on the PDF, and the token list showed a **120-character span of this desk's own
Arabic commentary** being read as a quotation attributed to the register:

> *…لا يستطيع أن يُطابِق حتّى لو كان مطبوعًا؛ وقياسُها الأوّلُ كان صحيحًا بالحظِّ لا بالطريقة.** وضوابطُ
> موجَبةٌ خمسةٌ تُثبِت أنّ الإسقاطَ يعمل*

**The annotation is right and the instrument mis-paired.** The Arabic annotation quotes `'190'` and
`'508/2025'` correctly; the extractor paired the **closing** quote of the first with the **opening** quote
of the second and swallowed the prose between them. Its apostrophe rule — a `'` is an apostrophe exactly
when a letter stands on both sides — was measured on English possessives, and that measurement's own
recorded conclusion was *0 Arabic spans are affected in either direction*. **One is.** A digit before and
an Arabic letter after is a case the rule does not resolve.

*That is #163's family and the **third** instrument in this one run to be wrong before the prose was, after
the Jamaica span checker that split on English possessives and the figure-parity checker that did not know
Arabic case marking. Three in one day is no longer a coincidence: an instrument this desk writes to audit
its own prose is itself unaudited prose.*

**The repair is in OUR file, not in the tool** — a content run does not amend a standing assertion. The
Arabic annotations' **83 straight-single quotation pairs are now guillemets**, which is the Arabic
edition's own convention and which the tool's own header names as the convention with no such ambiguity.
Re-extracted with the tool's own `tokens_from`: the self-quoting span is **gone**, the longest remaining
token is a genuine register quotation, and both editions still parse. **This is the fourth
quotation-punctuation repair of this run and the first whose cause was an instrument rather than a hand.**

## 6. The flip cost, stated as a DELTA — and the reciprocal-rail bill pre-counted

Per the 2026-12-09 amendment: an absolute is a prediction about every other run's work and goes stale at
the shipping cadence, so what belongs on the record is the **delta**.

| measure | held (control) | flipped (bite) | **delta** |
|---|---|---|---|
| sitemap URLs | 210 | 214 | **+4** |
| served documents | 211 | 215 | **+4** |
| article pages with a `dateModified` | 132 | 134 | **+2** |
| annotation quantities | 5,943 | 6,073 | **+130** |
| red build-job gates | **0 of 12** | **1 of 12** | `qa_body_links` |

**The one red is the reciprocal-rail bill, and it is measured for this piece rather than inherited:** the
flipped build reds `qa_body_links` on exactly two rows, `[en]` and `[ar]`, both reading *no piece points at
it*. It is payable only in the flip commit. *(The flipped build had to be run in the working tree and then
reverted — a copied tree is not a git work tree, so `sitemapLastmod` correctly refuses to emit a
`<lastmod>` it cannot derive. The revert was verified: `approved: true` occurs **zero** times in both
files.)*

**And this row has the widest rail margin of any row this edition has measured.** All six targets,
re-counted from disk today:

| target | rails in EN / AR | room to the cap of six | rails back at us? |
|---|---|---|---|
| `2026-07-07-rohingya-myanmar-curriculum` | 2 / 2 | **4** | no |
| `2026-07-07-chile-simce-return` | 3 / 3 | **3** | no |
| `2026-07-07-ukraine-wartime-schooling` | 3 / 3 | **3** | no |
| `2026-07-07-sudan-exam-continuity` | 3 / 3 | **3** | no |
| `2026-05-28-ghana-cbe-curriculum` | 4 / 4 | **2** | no |
| `2026-05-31-uruguay-eduia-lab-ceibal` | 5 / 5 | **1** | no |

**Sixteen permissible reciprocal rails against a minimum of one**, every target `approved: true` in both
editions, and **no held slug among the six**, so the 2026-11-29 binding holds and this row waits on
nothing. *Malaysia's margin was zero three days ago and it survived only because another gate wrote down
the slot it declined to spend. This row cannot be stranded by anybody.*

---

## State

**7 of 8.** The flag is all that is left, and **no piece of Edition 08 may ship before Monday
2026-12-14** — on which day the edition's registry row needs **two** approved pieces, because
`qa_selector_coverage` limb 1 reds at exactly one and limb 2 at zero. This is one of the two. The other is
row 2, `2026-12-09-jamaica-three-names-three-clocks`, at 5 of 8 and owing the Verifier, cell 7 and its
flag.

Cell 8 owes, and all three are pre-counted above: **a publish gate in writing**, **at least one reciprocal
rail written in both editions in the flip commit**, and **a flip that touches
`web/src/lib/editions.ts`** — because this will be the **first piece OF Edition 08**, which is the one case
in which the registry row moves.
