# Cell 7 — hero still, share card, pair placed, flip bill measured AND PAID

**`2026-12-09-brazil-alfabetiza-four-dead-links`** · Edition 08, row 3 · Designer and Web Developer,
**2026-12-09 (Asia/Dubai), DAILY run** — the same run that took cell 6.

**The row stands at 7 of 8 and owes nothing but its flag, which may not move before Monday 2026-12-14.**

---

## 1. The frontmatter diff, done by parsing rather than by reading

| field | EN | AR | result |
|---|---|---|---|
| `date` | 2026-12-09 | 2026-12-09 | **match** |
| `country` | Brazil | Brazil | **match** |
| `region` | LatAm-Caribbean | LatAm-Caribbean | **match** |
| `level` | K-12 | K-12 | **match** |
| `themes` | government-led programs, assessment | the same two, same order | **match** |
| `type` | curated | curated | **match** |
| `edition` | 8 | 8 | **match** |
| `related` | three slugs | the same three, same order | **match** |
| `contains_composites` | false | false | **match** |
| `approved` | false | false | **match** |
| `sources` | 7 entries, 7 URLs | the same 7 URLs, same order | **match** |

`title` and `dek` differ, as they must, and both were recounted here: EN **49**/100 and **192**/200,
AR **47**/100 and **186**/200. The cross-link pair is reciprocal and each half equals the slug.

## 2. The vocabulary cost is ZERO, and it was read rather than assumed

`web/src/lib/i18n-geo.ts` already holds `Brazil: 'البرازيل'` (line 48), `'LatAm-Caribbean'` (line 120),
`assessment: 'التقويم'` (line 143) and `'government-led programs'` (line 148). **`qa_geo_fields` and
`qa_ar_language` are both green on the placed pair with no line added** — the first Edition 08 row to cost
nothing here, because row 2 paid for `Jamaica` two days ago and this country has been in the map since
June.

## 3. The hero still — six lines leaving one rule, two arriving and four stopping short

`web/public/stills/2026-12-09-brazil-alfabetiza-four-dead-links.svg`, and the share card at
`web/public/og/2026-12-09-brazil-alfabetiza-four-dead-links.png`, **1,136 bytes**.

The piece's finding is a register whose own links do not reach its own content, so the drawing is **six
lines leaving one upright and only two of them arriving**:

| element | geometry | what it is |
|---|---|---|
| one upright ink rule | x = 200, y 84 → 516, length **432** | the area page |
| six horizontal lines | y = 120, 192, 264, 336, 408, 480 — spacing **72** | its six distinct links |
| two long lines | x 200 → 1000, length **800**, each ending on a 28-px ink tick | the FAQ and the news item, the two that answer |
| four short lines | x 200 → 560, length **360** | the four that return 404 |
| **two orange ticks** | x = 1000, y 250→278 and 322→350, 28 tall, stroke 3.2 | the method and the results — content standing in the column their own line never reaches |
| rows five and six | nothing at x = 1000 | `resultados-1`, which 404s at both shapes, and the news listing, which has no counterpart of its own |

**Every mark is one of the piece's own verified counts** — six links, two live, four dead, two with
content elsewhere, two with none — and the drawing holds **no numeral and no label**. The gap between a
short line's end and the far column is **440 pixels**, which is the whole point of the picture: the orange
is not near the line that should have reached it.

**THE `<desc>` AND BOTH `hero.alt` FIELDS WERE CHECKED AGAINST THE COORDINATES BY SCRIPT AND NOT BY EYE.**
Every claim in all three — the 432-pixel upright, the 72-pixel interval, the six y values, 800 against 360,
the 440-pixel gap, four ticks all exactly 28 tall, the orange on rows three and four only, rows five and
six empty, orange stroke heavier than every ink stroke, two colours and no numerals — was parsed out of the
file's own `x1 y1 x2 y2` attributes and compared. **Five asset-prose defects in eight days is the reason
this is a script and not a reading**, and the Edition 07 China piece's own cause is the one being avoided
here: `+dy` is DOWNWARD, so every vertical claim in this prose was derived from the numbers rather than
from the picture in the author's head.

## 4. The pair placed, HELD, and proved to contribute no bytes

Both files are in the collection with `approved: false` and a `hero:` block carrying `src`, `alt` and
`caption` (`سكون · The Still · Brazil` / `سكون · الصورةُ الساكنة · البرازيل`).

**Served bodies: English 1,368 words, Arabic 1,108** — and **both draft headings were stale by four words
when this cell opened**, because cell 6's own lead repair added four words to each after the heading was
last updated. Moved to the served figures, which is the Jamaica rule: *the number in the draft is the
number on the page.* Against the brief's 1,300 the English is **68 over, every one of the 68 a
correction**, and the overrun is taken rather than paid for by cutting evidence.

**Control — the held build:** `npm run build` **exit 0**, all twelve build-job gates green,
`qa_held_assets` CLEAN, sitemap **210** URLs — *unchanged from before the pair was placed.* Brazilian bytes
in `dist`: **0 pages, 0 stills, 0 og cards**, with both assets present on disk under `public/`.

## 5. The flip bill: MEASURED, PAID, AND PROVED, in that order

**Measured** by importing `qa_annotation_figures` and replacing only its `read_corpus`, so the two readings
cannot disagree about method:

| | approved corpus today | with this held pair flipped | this piece |
|---|---|---|---|
| documents | 132 | 134 | **+2** |
| annotation quantities | 5,943 | 6,203 | **+260** |

Of the 260, **122 are in the piece's own body** and **138 owe provenance in 52 distinct tokens**, with
**zero** already in the register. **That is the largest bill this operation has measured on a single
piece** — twice Jamaica's 27 tokens two days ago — and the reason is the method, not the subject: this
piece's annotations quote **seven pages' worth of moving byte lengths and twice-measured region digests**,
because ruling #167 made the measurement itself the evidence.

**Paid**, as 52 hand-written rows in `agents/stats/annotation-figures.json` (1,032 → 1,084 entries), each
located in its own annotation context first:

| class | n |
|---|---|
| region byte lengths of somebody else's document — six regions measured twice, plus one measured once | **13** |
| whole-document byte lengths, each one reading inside a declared range | **21** |
| fragments of timestamps, cut by #114's digit boundary | **12** |
| character counts of somebody else's extracted text | 2 |
| a count of markup on somebody else's page (ten anchor elements) | 1 |
| an HTTP status code (302) and a response-body length (52 bytes) | 2 |
| this publication's own ruling number (#167) | 1 |
| **figures about education** | **ZERO** |

**THE SECOND CONSECUTIVE ZERO, AND THE SECOND PIECE RUNNING WHOSE ENTIRE UNTRACED POPULATION IS ABOUT
DOCUMENTS RATHER THAN ABOUT CHILDREN.** Every figure this piece prints about Brazilian literacy — 743, 341,
291, 251, 206, 64, 56 — is **in its own body**, so none of them owes anything. *#114's yield is a function
of the subject: a piece whose subject is a register's account of itself has an annotation made of
measurements, and not one of them is a claim about a school.*

**AND SIX OF THE FIFTY-TWO WERE PUT THERE BY CELL 6 ITSELF.** The region re-measurement written into both
annotations this evening added `10,198`, `11,273`, `16,224`, `17,634`, `32,372` and `336,685` to the bill.
*A correction has a price at the gate, it is payable in the same run, and it is the right trade: the
alternative was a served digest a reader could not reproduce.*

**Proved** on a flags-flipped scratch tree, with the two structurally blind gates settled there rather than
at the flip:

| gate, run on the flipped tree | first run | after the register was topped up |
|---|---|---|
| `qa_annotation_figures` | **OK** — exit 0 on the first attempt, 1,849 annotation-only quantities all registered | — |
| `qa_claim_registers --check` | **FAIL, exit 1** — 7 cited registers with no row | **exit 0** after `--emit` |
| `qa_citation_identity --check` | **FAIL, exit 1** — the same 7 registers | **exit 0** after `--emit` |

*Both failures are the structural blindness a flip always meets and not a defect in this piece: a gate
scoped to the approved corpus cannot ask a held piece anything, and the `--emit` halves are blind to a held
piece in exactly the same way, so a scratch tree with the flags up is the only place a held piece's bill
can be settled at all.* **Both registers' new rows were carried back into the real tree**, where they are
observations about seven URLs and have nothing to do with any flag.

## 6. What cell 8 inherits

1. **The flag, not before Monday 2026-12-14.** Edition 08's registry row has a floor of **two** approved
   pieces (`qa_selector_coverage` limb 1 at one, limb 2 at zero), and rows 1, 2 and 3 are all at 7 of 8, so
   the floor can be met on the window's opening morning with a row to spare.
2. **The reciprocal rail bill, which no flip can pre-pay.** `qa_body_links`'s inbound limb fails any
   approved piece nothing rails at, so this row owes **at least one** reciprocal written in its own flip
   commit. Its three targets' inbound counts, re-derived from disk at cell 6: Brazil **8** — already two
   over the practice cap and **declined by the brief in writing**, which this row must not repair —
   Uruguay **5**, room 1, and Hong Kong **3**, room 3. **So two permissible targets and the minimum of one
   is available twice over.**
3. **Nothing on this board contests either of them**, checked at cell 1 and unchanged: the intersection of
   this row's targets with Edition 07's five held rows' targets is empty.
