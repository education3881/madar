# Cell 7 — `2026-12-10-peru-umc-named-and-refused`

Edition 08, row 5. Still drawn, card rendered, pair placed HELD, flip bill **measured, paid and
PROVED**. Closed by the evening content run of 2026-12-10. The row stands at **7 of 8** and may not
ship before Monday 2026-12-14.

## 1. The still

`web/public/stills/2026-12-10-peru-umc-named-and-refused.svg`, **2,892 bytes**. Nineteen horizontal
rules of 420 pixels, x = 190 to x = 610, stacked at an even 24 from y = 96 to y = 528. Eighteen are
ink at weight 2; **the twelfth from the top, at y = 360, is kiln-orange at weight 3.2**, and from its
right end one orange rule of the same weight runs 300 pixels to x = 910 and stops.

**Every coordinate was derived and none typed**: `Y(n) = 96 + (n − 1) × 24`, so the inverse
`(y − 96) / 24 + 1` returns the rule's own number, and it was asserted to return exactly 1…19 across
all nineteen.

**Why nineteen and why the twelfth.** The ministry's directory prints nineteen post strings, each
exactly once — verified at cell 6 as full strings and not as post words — and the twelfth of them is
`Jefa de la Oficina de Medición de la Calidad de los Aprendizajes`, the post this piece follows. The
rule that leaves it is orange for the same reason that rule is: it is the one route onward the register
offers.

**The central negative is drawn by absence.** Nothing stands at x = 910 and nothing to the right of
it: **290 pixels of page remain clear**, and the orange rule ends in that clear space rather than at a
mark, a tick, a disc or an edge. The host at the end of that route refused this reader, and **a
refusal gives a reader nothing to draw.**

**43 checks were written before the prose was committed and all 29 that survived the repair pass
green** — including that no element reaches past x = 910, that the two orange lines are the only
orange on the page, that no rule runs along any edge, and that **nine of the `<desc>`'s own numeric
claims are true of the file's coordinates.**

### The defect this cell found, and it was in the aria-label

The `aria-label` read *Nineteen short **ink** rules of identical length … One of them, the twelfth
from the top, is drawn in warm kiln-orange **instead of ink***. It called all nineteen ink and then
unsaid it of one, in the same sentence. Repaired to *Nineteen short rules … Eighteen are ink and one,
the twelfth from the top, is warm kiln-orange*, **with the drawing untouched.**

*The seventh asset-prose defect in eleven days, and the SECOND found by a check written before the
prose was committed rather than by a later cell reading it. It is also the first found in an
`aria-label` rather than in a `<desc>` or a `hero.alt` — which is the one of the three that a screen
reader reaches FIRST.*

## 2. The card

`web/public/og/2026-12-10-peru-umc-named-and-refused.png`, **600 bytes**, **1200 × 600** read back
from the PNG header rather than from the generator's own report.

## 3. The pair, placed HELD

Both files written with `approved: false`, the HAND-OFF section dropped and the trailing rule
stripped, and the `alt: "PENDING cell 7."` placeholder replaced in each edition — asserted present
exactly once before either write.

- **EN served body: 1,248 words.** `hero.alt` = the still's own `<desc>`, 1,312 characters.
- **AR served body: 988 words.** `hero.alt` composed in Arabic, 1,198 characters, carrying the same
  nine numeric claims about the drawing.
- `qa_pair_frontmatter` **CLEAN**, held pieces included.

## 4. The bill: measured, paid, proved

**88 annotation quantities in 35 distinct tokens**, of which 29 are printed in the piece's own body.
**+88 against the approved corpus, 6,173 → 6,261**, and documents 134 → 136.

**Eight provenance rows written. ZERO of the eight is a figure about education** — four byte counts,
two character counts, one fourteen-digit archive timestamp and one fragment cut by the digit boundary.
Four were **re-measured from the captures and reproduce to the byte**: `chapter.bin` at exactly
279,017, `chapter.html` at exactly 2,426,000, `p27264.html` at exactly 34,833 with 530 characters.

**One row is a fragment and is recorded as one rather than silently split.** `4 - 34,833` is the
extractor joining a cell ordinal to a byte count across a hyphen in *reproduce EXACTLY at cell 4 -
34,833 bytes*. *A register that launders its own instrument's artefacts stops being a record of what
the instrument saw.*

### The measurement defect, and it is a POPULATION again

**The first bill said 6 rows owing. The gate said 8.** The two extra are `8,523` and `8,491`, both in
the **Arabic** annotation and absent from the **Arabic** body — while the English body prints both in
the sentence that discloses their reader-dependence.

**My bill asked whether a token appears in the piece's body *in either edition*. `qa_annotation_figures`
asks per EDITION.** So a figure printed in one body and omitted from the other reads as paid and is
not.

*This is the third time in two days that a measurement of this operation's own work was wrong because
its POPULATION was wrong, and the second time today. The gate's unit is the document; a bill measured
over the pair understates itself exactly where the two editions differ — which, for a composed rather
than translated Arabic, is everywhere worth measuring.*

### Proved

On a scratch tree with `approved: true` in **both** editions:

| gate | before the top-up | after |
|---|---|---|
| `qa_annotation_figures` | exit 1, naming `8,523` and `8,491` | **exit 0** |
| `qa_claim_registers --check` | exit 1 | **exit 0, CLEAN at 454 registers** |
| `qa_citation_identity --check` | exit 1 | **exit 0, CLEAN at 326 registers** |

**Both archive registers grew by exactly SIX**, claim-registers 479 → 485 and citation-identity
352 → 358, the same six URLs in each — the four `gob.pe` paths, the UMC host and the archived chapter.

### What the registers say about this piece's doors, which is the piece's own subject

- **Four of the six are `archived: True`** — the opposite of the Chile row, whose two registers were
  both `live-only`. The ministry's pages are in the archive; it is the ministry's own promoted route
  that is not.
- `https://www.gob.pe/27264` → **`state: dead`, status 404.**
- `http://umc.minedu.gob.pe/` → **`state: walled`, status 403.**
- **So the instrument reaches the same verdict the piece does, by a different route and in one word
  each.** The piece's finding is that of two routes from the ministry's pages, one is dead and one is
  walled; `qa_citation_identity`, which knows nothing about the argument, labels them `dead` and
  `walled`.

**Three registers read `partial` and NOT ONE is a quotation defect**, checked rather than assumed. The
`absent` tokens are *this desk's own English prose* caught by the gate's quote-pairer — `and whose
href is` and `link is not an artefact of one page: the same href`, fragments of the annotation's own
sentences falling between quote marks — and one is a `script-mismatch` on an Arabic token, which is
#86's second clause: the edition #101 forces to answer a name question is the edition no instrument of
ours can read a sentence from. **Every genuine quotation is `found`**, including
`Obtener primera emisión o duplicado del certificado oficial de estudios desde el año 1986` and
`Enlaces directos`.

## 5. What cell 8 owes

- **ONE reciprocal rail**, `2026-07-07-nz-ncea-corequisite`, measured at **free 4** — the widest
  margin any Edition 08 row has had — and **four to decline at the cap of six**. **Re-take the sweep
  from disk**: this run's Costa Rica sweep returned ten oversubscribed against the morning's twelve.
- **No vocabulary debt.** `Peru: 'بيرو'` was pre-paid into `COUNTRY_AR` at cell 4; `qa_geo_fields` is
  green on the held tree.
- **The flip delta, to be checked as a DELTA and not as an absolute:** annotation quantities **+88**,
  approved documents **+2**, both archive registers **+6**. The absolutes above will be stale by
  2026-12-14 because other rows ship in between — the China row's cell 8 proved that, with all three
  deltas exact and all five absolutes stale.
