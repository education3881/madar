# Cell 7 bill — `2026-12-31-kuwait-moe-forty-two-routes-no-dates`

**2026-12-31 (Asia/Dubai), by the DAILY run, IN ORDER and AFTER cell 6** — which this run also closed. The
row now stands at **7 of 8**, owing nothing but its flag, and that flag is fenced to **2027-01-04**, when
Edition 11 opens and the registry floor of two requires it to flip **together with row 2**.

**Taking cell 7 after cell 6 is the whole reason this bill is final**, and it is #183 read in the direction
that pays. That ruling was earned two days ago by a row whose cell 7 ran out of order and whose cell 6 then
added a source entry, reding `qa_annotation_figures` at the flip on a bill four artefacts recorded as paid.
**This run's own cell 6 touched FIVE source entries**, so an out-of-order cell 7 here would have met exactly
that failure. *The only cell left that can move `sources[]` is cell 8, and cell 8 writes `related:` rails and
nothing else.*

## The still

`web/public/stills/2026-12-31-kuwait-moe-forty-two-routes-no-dates.svg` — **4,852 bytes, 1200 × 600, and NO
`<text>` element anywhere.**

**Forty-four lines: forty-two in ink and two in kiln-orange.** Forty-two uprights stand in one row at
x = 180, 202, 224 and so on to x = 1082, **a single pitch of 22 pixels** and a span of 902 from the first to
the last; **every one of the forty-two is identical**, running y = 150 to y = 330, 180 pixels, at a stroke
weight of 2 — so all forty-two begin on one horizontal and end on one horizontal, and none differs from
another in length, in the position of either end, or in weight.

**A forty-third upright stands at x = 1126, in kiln-orange, over exactly the same stretch**, y = 150 to 330.
Its distance from the last ink upright is **44 pixels, exactly twice the pitch**, so it stands on the row's
own grid with one place left empty between it and the row. **It differs from the forty-two in TWO properties
and not one** — orange at weight 3.2 against ink at 2, and set one empty place off the row — and in nothing
else: not in length, not in the position of either end, not in the horizontal it stands on. *That is the
2026-12-30 lesson applied at the drawing rather than at the gate: a `<desc>` that claims one distinguishing
property where the drawing has two is a defect, so both are named.*

**The only other mark in the file is ONE unbroken orange rule** at y = 460, running 946 pixels from x = 180 to
x = 1126 — its left end on the first upright's vertical, its right end on the forty-third's, spanning the
whole row including the empty place. **It is the only horizontal line in the drawing**, and the band between
the uprights' feet and it, y = 330 to 460, is **130 pixels of nothing at all.**

**That emptiness is the composition and the `<desc>` says so**: the subject's index declares forty-two
addresses and **zero `<lastmod>` elements**, so the row where a date would be stated has nothing in it, and
the one date line in the picture is the neighbour's — Bahrain's index, which carries a `<lastmod>` for every
one of its addresses and the **same value** for all of them, drawn as one unbroken rule rather than as a
hundred and forty-eight marks.

**Thirty-nine prose clauses were asserted against coordinates re-parsed out of the written file, and the
first run returned 39 of 39** — including the single pitch, the gap's identity with twice that pitch, the
forty-third standing on the row's own grid modulo the pitch, the two-property clause, the exactly-one
horizontal, the 130-pixel void with nothing drawn inside it, the absence of `<text>`, the absence of any
numeral in the `aria-label`, and that no line touches any edge. *Second still of this run of editions to pass
on the first attempt; eleven asset-prose defects have been found since 2026-12-01 and the cheapest place to
not have a twelfth is before the drawing is finished.*

## The og card

`web/public/og/2026-12-31-kuwait-moe-forty-two-routes-no-dates.png` — **1,565 bytes, read back out of its own
IHDR header at 1200 × 600, colour type 3, bit depth 8, three-entry palette.**

**Rendered FROM THE SVG'S OWN COORDINATES, parsed out of the written file rather than restated**, so the card
and the still cannot disagree about the drawing: **44 segments read, 44 drawn.** And it was **decoded again
after writing and its pixels counted by palette index**:

| Palette index | Pixels | Predicted | Why |
|---|---|---|---|
| ink | **15,120** | 15,120 | 42 uprights × 180 px of length × 2 px of stroke, exactly |
| orange | **4,504** | 4,504 | the upright at 180 × 4 = 720 plus the rule at 946 × 4 = 3,784, and the two do not intersect |
| paper | **700,376** | 700,376 | 1200 × 600 less the above |

The three sum to **720,000**, which is the frame. *A card asserted to carry the drawing rather than assumed
to, and the ink figure is exact because — unlike the 12-30 card — no line in this drawing crosses another.*

## The pair, placed held

Both files are in the collection with `approved: false`, each carrying a `hero:` block naming the still, and
**zero files anywhere in `dist` carry this slug as a filename stem**, with **zero occurrences of the slug in
the sitemap** — checked after the build rather than assumed, the `madar:withhold-held-assets` integration
doing its work and `qa_held_assets` asserting it independently. `qa_pair_frontmatter` **CLEAN with no
asymmetry declared**, which is worth a line: the two rows at cell 7 before this one both arrived carrying the
Jordan shape, an Arabic annotation citing the English URL of this publication's own piece. **This one does
not, because it cites no piece of this publication's at all** — every one of its five source entries is a
Kuwaiti or Bahraini government document.

**Both `hero.alt` fields were written from the drawing's own coordinates.** The English alt is the still's own
`aria-label`, **character for character**. The Arabic alt is **composed and not translated** — 716 characters
carrying **zero Western numerals, zero Arabic-Indic numerals and zero Latin letters**, every count in it
written in Arabic words, which matches the drawing's own claim to carry no numerals. Neither is a placeholder.

**No controlled-vocabulary row is owed and that was checked here rather than at cell 8**, because the 12-02
Iraq flip red `qa_ar_language` on exactly this: `country: Kuwait` (line 64), `region: MENA` (line 128) and
both themes — `government-led programs` (line 159) and `statistics` (line 166) — are all present in their maps
in `web/src/lib/i18n-geo.ts`, read by line rather than remembered.

## The #114 bill — MEASURED BY RUNNING THE GATE, PAID, AND PROVED BOTH WAYS

**Priced per #176 by running the gate on a flags-flipped tree, never by re-implementing its predicate.**
With both flags set to `true`, `qa_annotation_figures` read **12,460 annotation quantities over 101 approved
pieces** and **FAILED at 25** on this slug — **13 distinct tokens**, the register being keyed on slug and
token: 12 seen in the English annotation, 8 in the Arabic, union 13.

**ZERO of the thirteen is a figure about education, and two are not quantities at all.** Paid as **13 rows**
at the file's own indentation, with the disposition written into each row's own words rather than left for a
reader to infer:

- **Two are LINE NUMBERS** in a 26-line text file — `robots.txt` line 23, the `Sitemap:` directive, and line
  22, the comment above it, both read by printing all twenty-six lines in order and counting from one.
- **One is this publication's own RULING NUMBER**, `#175`, cited because the gate that struck a false absence
  from this piece did so on #175's grounds. A pointer to `agents/guidebook/INDEX.md`, not a measurement.
- **One is a UNICODE CODE POINT**, `U+0600`, named in the Arabic annotation to state the range over which the
  index's zero Arabic characters were counted. The digit boundary reads `0600` as a decimal. *Fifth instance
  in this register of a code point, an address or an identifier entering the population as a number.*
- **Four are `priority` VALUES THE REGISTER ITSELF ASSIGNS** — 0.9, 0.8, 0.6 and 0.4 — quoted rather than
  computed, and read as decimals by the same boundary. Their four siblings (1.0, 0.7, 0.5, 0.3) are printed
  in both bodies; these four are not, which is why they owe rows rather than being wrong.
- **Two are counts of the register's own entries** — 17 entries at `changefreq yearly` and 10 at
  `priority 0.5` — counted on the parsed elements with the namespace pinned. Their siblings are in both
  bodies and these two are not.
- **Three are byte lengths of somebody else's served documents** — Bahrain's index at 25,551, and
  `/Home/Media` at 1,013,388 and 1,013,414, **which is ruling #184's own pair**: the piece cites them to show
  that the page moved, not to state its size, and the annotation says in its own words that no cause is
  inferred and neither reading is preferred.

**Proved both ways.** On the flipped tree: `OK qa_annotation_figures`. The flags were then reverted and both
files **compared byte for byte against copies taken before the flip** — identical, printed as such.

## The two archive bills, and this is the cell where a held piece can pay them at all

With the flags flipped, **`qa_claim_registers --check` FAILED at one register and `qa_citation_identity
--check` at two** — `https://www.moe.edu.kw/Pages/elibrary` on both, and `https://moe.gov.bh/sitemap.xml` on
the second. *Both gates' `--emit` halves are scoped to the approved corpus exactly as their `--check` halves
are, so a held piece's registers are invisible to them and the scratch tree is the only place the bill can be
settled.*

Both emits were run **inside the credential window and with the flags up**, and both `--check` halves then
came back clean on the same tree:

| Gate | After the emit |
|---|---|
| `qa_claim_registers --check` | **CLEAN — every one of 653 cited registers has a dated observation** |
| `qa_citation_identity --check` | **CLEAN — every one of 515 quotation-bearing registers has a dated reading on file** |
| `qa_annotation_figures` | **OK** |

**So all three flip-sensitive bills are PAID AND PROVED before the flag, and the flip commit has nothing to
discover** — which is the 2026-12-02 experiment's conclusion applied rather than quoted: measure at cell 6,
pay and prove at cell 7, and the gate costs nothing on the day.

## The facet arithmetic, with the model validated before it predicted anything

**The model was VALIDATED at 43 of 43 NAME FOR NAME** against this build's own `dist/browse` directories —
zero in either direction — **before being used to predict anything**, rebuilt from the bars in
`web/src/lib/taxonomy.ts:109-114` (`region` at `n >= 1`, `topic` at `n >= 2 && n < total/2`, `country` at
`n >= 2`) with both of the 12-26 pre-flight's corrections folded in.

Tallied twice over the approved corpus, with and without this piece: **no facet is gained and none is lost**,
because `Kuwait` already stands above the country bar, `MENA` above the region bar, and both themes above the
topic bar and below its ceiling. **Net facet change ZERO.**

**So the flip's predicted cost is: sitemap 296 → 298, exactly +2, the piece's own two article pages and
nothing else; `dist/browse` 43 → 43.** Measured on this build: sitemap **296**, browse **43**.

## The rail arithmetic for cell 8, pre-paid as arithmetic and payable only in the flip commit

Re-counted from disk, **identical in EN and AR as the twin limb requires**:

| Target | Rails | Room |
|---|---|---|
| `2026-12-26-kuwait-pirls-two-school-counts` | 5 | **1** |
| `2026-12-25-sierra-leone-mbsse-twenty-three-of-sixty-four` | 4 | **2** |
| `2026-12-17-adek-index-two-clocks-one-register` | 4 | **2** |
| `2026-12-02-gcc-three-ministries-none-of-eleven-tables` | 6 | **0 — declined at the cap** |

**THREE permissible reciprocal targets, against the inbound limb's minimum of ONE.** All four are
`approved: true` and served, so **no rail here can point at a 404** — the 2026-11-29 binding honoured by
construction rather than by luck.

**And the board was scored from disk as a maximum matching, not as a tally** (#176's sibling lesson from the
12-28 flip): **seven held rows, feasible 7 of 7 under the cap of six**, board minimum **TWO**, held by five
rows. **None of this row's three targets is wanted by any other held row** — its target set is disjoint from
every one of the other six — so cell 8 may spend all three and **a decline here would buy nothing and cost
something**, which is the 12-12 and 12-29 distinction read in the third direction: a decline at the cap is
free bookkeeping, a decline with room is a payment, and *a decline nobody is waiting on is neither.*

## What this cell leaves for cell 8

1. **The flag, fenced to 2027-01-04**, and it must move **in the same commit as row 2's** — a `current`
   edition holding exactly one approved piece reds `qa_selector_coverage` limb 1 and holding none reds
   limb 2.
2. **The registry row.** This IS the first piece of an edition, so `web/src/lib/editions.ts` **does** move:
   Edition 11 enters at `status: 'current'` and Edition 10 goes to `'closed'`, in the same splice. *And the
   12-21 lesson binds that splice: `qa_composition` limb 2 parses the registry with two plain patterns, so
   the provenance comment above the new row must name its ordinals in WORDS and not in the registry's own
   field syntax.*
3. **Up to three reciprocal rails**, written in both editions, with the declined target's room recorded.
4. **Nothing else.** The #114 bill is final, the two archive registers are clean, the vocabulary is present,
   the assets are drawn and asserted, and the pair is in the collection held.
