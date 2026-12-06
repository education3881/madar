# Cell 7 — `2026-12-05-china-seven-penalties-one-clause-later` · 2026-12-06

Still drawn, og card rendered and **looked at**, the pair placed in the collection HELD, the flip cost
measured, paid in full and **proved on a flags-flipped tree that ran the WHOLE build and not only the
three offline gates.**

## The still, and its one measurement

`web/public/stills/2026-12-05-china-seven-penalties-one-clause-later.svg` — **10 `<line>` elements, ZERO
`<text>`**, `viewBox="0 0 1200 600"`, three colours only: `#0E1B2C` ink, `#D94F2A` kiln-orange,
`#FAFAF7` paper-cream.

**The 10 lines partition exactly:** 7 horizontal rules + 1 upright crossing them + 1 upright standing
alone + 1 orange rule.

- The seven rules sit at y = 120, 180, 240, 300, 360, 420 and 480 — six gaps of 60 — and all begin at
  x = 160.
- Six of them end at x = 520, where an upright runs y = 120 → 480. **The seventh, the lowest, runs to
  x = 700**, past the upright, and ends in open page with no terminator of any kind. *That is Article 5's
  open seventh item, and it is the only line on the page that is not closed by something.*
- **THE DRAWING CARRIES ONE MEASUREMENT AND IT IS EXACT.** The seven rules span y = 120 → 480, which is
  **360 px for the order's 5,811 CJK characters**, a scale of 0.0619515 px per character. The lone
  upright on the right runs y = 164 → 480: **316 px, and 5,101 × 0.0619515 = 316.01.** The two documents
  are drawn to one scale from one baseline — both feet at y = 480 — so the difference a reader sees is
  the difference the two bodies have.
- The orange rule runs x = 960 → 1040 at **y = 322, which is exactly (164 + 480) / 2**, the midpoint of
  the upright it crosses. **Its height carries no claim**: the piece makes no statement about where in the
  article the single mention falls, and the midpoint is by construction. One orange mark against seven
  ink rules.
- **Nothing else on the page is orange**, confirmed by colour count over all ten lines.
- The `desc` and both `hero.alt` fields were written FROM these coordinates rather than from the
  intention, which is the Lebanon gate's hand-off of 2026-12-05 executed at cell 7 for the first time
  instead of at cell 8. Every clause in them was re-checked against the numbers above.

`web/public/og/…png` — **1,326 bytes**, 1200×600, rendered by `web/scripts/make-og-card.mjs` and **looked
at**: the seven rules, the upright closing six of them, the seventh running clear, and the lone shorter
upright with its orange cross. It is the still.

## The bill: 158 quantities, 63 distinct tokens, 42 owing — PAID

Measured at cell 6 by importing `qa_annotation_figures` and replacing only its population, re-measured
here against the files as placed. **42 hand-written rows added to `agents/stats/annotation-figures.json`.**

**#114's yield here is 1 of 42.** Thirty-six are byte lengths, character counts, HTTP statuses and gzip
wire lengths; **five are this publication's own ruling numbers** (86, 134, 163, 166, 167) read as
quantities by the digit boundary; **one is a figure about education** — `38`, the size of the ministry's
own English documents register, which is what bounds the piece's claim that Order No. 53 is not in it.

## Proved, with all three held rows flipped

The archive halves were run on the scratch tree, because an `--emit` is as blind to a held piece as a
`--check` is:

| Gate | Before the emit | After |
|---|---|---|
| `qa_claim_registers --check` | FAIL, this piece's five `moe.gov.cn` URLs unasked | **CLEAN · 444** |
| `qa_citation_identity --check` | FAIL, same cause | **CLEAN · 317** |
| `qa_annotation_figures` | FAIL on **one** token | **OK · 5,796 over 65 pieces** |

**The one token was mine.** `55,168` — the gzip wire length this run measured for the EDB front page while
repairing the Hong Kong annotation an hour earlier — was added to a served-bound annotation and not paid
for. *A repair to an annotation is a new annotation and incurs the same bill; the proof caught it, and
nothing before the proof could have.*

**THEN THE WHOLE BUILD, AND IT RED A GATE THE THREE OFFLINE ONES CANNOT SEE.** With the flags flipped and
one reciprocal rail simulated per row, `qa_jsonld` failed: **`JSON-LD does not parse` on the English page
alone.** The cause is this run's own cell-6 repair: it quoted the eighty-two bytes of
`en.moe.gov.cn/documents/` **in full, including the literal closing `script` tag**, and that annotation is
served verbatim inside the page's own `application/ld+json` block, where a closing script tag terminates
the block early. **The Arabic page passed by accident** — its guillemets left the closing tag incomplete,
so the Arabic carried the same sentence and not the same defect. Repaired by describing the tags and
quoting only the assignment, with the cause written into the annotation itself.

*An annotation is served into more than one channel and one of them is parsed by machines. The three
offline gates would have passed this piece and the build would have red on the day it shipped.*

**End to end with all three held rows flipped, one rail each: `npm run build` EXIT 0, all forty gates
green, sitemap 206 URLs.** Reverted to held and rebuilt as a control: **exit 0, 196 URLs, six held files,
`qa_held_assets` CLEAN.**

## Handed to cell 8

1. **If this row flips after Palestine (12-07) and Hong Kong (12-08), the two archive gates land at 444
   and 317 and the sitemap at 206.** Those are the all-three-flipped figures measured here, not inferred.
2. **The rail margin is ZERO: `2026-11-12-england-ofsted-exempt-cohort` at 3 is the only permissible
   target**, Zambia and Bahrain being at the cap of six, and `qa_body_links` requires at least one. **No
   run may spend England's room before 2026-12-09.**
3. The controlled vocabulary needs nothing: `China: 'الصين'` was paid at cell 1 and `qa_ar_language` and
   `qa_geo_fields` are both CLEAN on the flipped tree.
