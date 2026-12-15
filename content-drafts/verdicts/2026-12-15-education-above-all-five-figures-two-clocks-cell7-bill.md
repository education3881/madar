# Cell 7 — hero still, share card, and the flip bill
## `2026-12-13-education-above-all-five-figures-two-clocks`

**2026-12-15 (Asia/Dubai), the morning content run. Cell 7 CLOSED. The row moves from 6 of 8 to 7 of 8
and owes nothing but its flag, which may not move before 2026-12-21.**

**THE SIXTH DESK ON THIS ROW, AND THE FIRST TO TAKE NONE OF CELLS 1 TO 6.** Cells 1 and 2 closed
2026-12-13 by the early content run, cell 3 by that day's second content run, cell 4 on 2026-12-14 by the
content run, cell 5 by that day's afternoon run, cell 6 on 2026-12-15 by the daily run. *This row has now
carried six distinct desks across seven cells and has spent none of its independence; it is the only row
of this edition of which that is true, and the practice has paid at the fourth desk, at the fifth, and
again here.*

---

## 1. The still

`web/public/stills/2026-12-13-education-above-all-five-figures-two-clocks.svg`, **4,310 bytes**,
`viewBox="0 0 1200 600"`, paper `#FAFAF7`, ink `#0E1B2C` at 0.9 opacity, kiln-orange `#D94F2A`, stroke
width 2.4 throughout. No text, no numerals, nothing labelled.

**The drawing is the finding and nothing else: five blocks, two dates twelve months apart, and two
printings of all five with no date at all.**

Across the middle runs one horizontal rule, **576 pixels**, drawn to one scale from one origin at its
left-hand end: **36 pixels to the month**, sixteen months wide, with two months of plain rule left clear
at each end. **Two short strokes cross it**, one for each of the two dates the register gives the five
figures, each 24 pixels above the rule and 24 below, **432 pixels apart, which on this rule is twelve
months** — December 2024 to December 2025.

Above the rule stand **five identical squares, 48 pixels on a side**, one for each figure the page gives
a block of its own and dates. **Four stand above the right-hand stroke, in two rows of two**, the block of
four centred exactly on it; **one stands alone above the left-hand stroke**, centred exactly on it. The
five are identical because the drawing makes no claim about the figures themselves, only about which date
each block carries.

Above all of that, and again below all of it, stands **an open rectangle outlined in the orange, 376 by
56, each holding five short orange strokes** 24 tall and 75 apart, at the same five positions in both.
They are the page's two printings of all five figures together, and they are the only colour on the page.
**Neither touches the rule, neither has a stroke of its own on it, and nothing joins either to anything**
— the band of empty paper above the squares measures 72 pixels and the band below the strokes measures 72
also, the same.

**WHAT IS DELIBERATELY NOT DRAWN.** The figures' values, their names, the two that arrive with no unit,
the four ways the scale word attaches — and **the ORDER, which is the piece's second disagreement.** The
two printings run the five in different sequences, and the only way to draw that with no numerals is to
give the five marks five distinct sizes; **a reader reads size as magnitude**, and this piece makes no
claim about any figure's size. So the ten orange strokes stand at the same five positions in both
rectangles, and the drawing is silent about the order rather than wrong about the values.

### The description was asserted against the drawing, 35 predicates, and the assertion was proved to bite

The `<desc>`, the `aria-label` and both `hero.alt` fields were evaluated as **35 testable predicates
against the finished file's own `<rect>` and `<line>` elements. All 35 pass.**

**That is weaker evidence than the Sierra Leone row's and the weakness is named rather than left to be
discovered:** there the prose was written by hand and then asserted, and three of its sentences were
false. Here the prose and the coordinates were generated from one set of constants, so a shared error
would pass both. **What the assertion therefore buys is a bite test, and three were run**, each with the
control green on all 35 either side:

| bite | what was changed | predicates red |
|---|---|---|
| 1 | the left stroke moved one month right | **3** — the twelve months, the two months clear, the lone square's centring |
| 2 | the lower orange rectangle moved up onto the rule band | **3** — both 72-pixel bands and the composition's centring |
| 3 | a sixth ink square added | **2** — the count of five, the four-and-one split |

---

## 2. The share card

`web/public/og/2026-12-13-education-above-all-five-figures-two-clocks.png`, **1,224 bytes**,
**1200 × 600 read out of the PNG header** (bit depth 4, colour type 3) rather than from the script's
promise, rendered by `web/scripts/make-og-card.mjs` from the still.

**OPENED AND LOOKED AT** (the 2026-08-18 rule), and the looking changed the prose: the `<desc>` read
*one stands above the left-hand stroke, centred exactly on it, with plain paper where the other three
would be*, and **the other three is a phrase with no referent** — the four on the right are four, not
three, and nothing on the page is missing from the left. Replaced with *one stands alone above the
left-hand stroke*. The card was re-rendered after the repair. *A sentence can satisfy every coordinate
assertion and still be unreadable; the assertions test what is drawn and a reader tests what is said.*

---

## 3. The pair is in the collection, HELD, and the invariant is asserted rather than trusted

Both editions moved from `content-drafts/drafts/` into `web/src/content/articles/` and
`web/src/content/articles-ar/`, **with the Editor and Arabic Editor hand-offs cut** — a collection file is
the served body — and with the `hero:` block inserted before `approved: false`. Captions follow the
corpus convention: `سكون · The Still · Qatar` and `سكون · الصورة الثابتة · قطر`.

**The Arabic `alt` is COMPOSED, not translated**: 2,041 characters of Arabic describing the same
coordinates, with **every figure in Arabic words rather than numerals** — zero ASCII digits, counted — as
the corpus convention requires of an alt text.

**THE ARABIC `sources[]` WAS COMPOSED AT THIS CELL**, four entries against the English's four, **the same
four URLs** because a register either is or is not in the record for a piece and that is not a language
question.

| assertion | result |
|---|---|
| `npm run build` | **exit 0**, all forty gates |
| `build_job_gates` | **CLEAN — all twelve build-job gates green**, so the local set is the deploy's |
| `qa_pair_frontmatter` | **CLEAN**, held pieces included |
| `qa_held_assets` | **CLEAN — no held piece contributes bytes** |
| `qa_register_shape` | **CLEAN** |
| held slug anywhere in `dist` | **zero files** |
| sitemap on this tree | **232 URLs, unmoved** |
| `approved:` in both new collection files | `false`, once each |

**The vocabulary bill is ZERO and it was checked rather than assumed**: `Qatar`, `MENA`, `K-12`,
`statistics` and `access` all resolve in `web/src/lib/i18n-geo.ts`, and `qa_geo_fields` and `qa_ar_language`
are both green.

---

## 4. FIVE QUOTED SPANS WERE WRONG IN THE ARABIC ANNOTATION, AND THIS DESK WROTE THEM

The Arabic annotation did not exist before this cell. Composing it introduced **five quoted spans carrying
an ordinary space where the register writes a NON-BREAKING one** — the global-reach sentence's
`across 78` and `employment opportunities`, and all three training sentences' `: ` — **in a
piece whose central finding is what a register does with the characters between its words.**

**The English annotation had them right.** The Verifier's cell repaired that class there on 2026-12-15,
twelve hours before this one, and the defect was re-made from scratch at the next cell **because the
Arabic spans were TYPED rather than LIFTED.** The repair is the method and not the characters: the five
spans are now **extracted from the English annotation programmatically and substituted**, with the English
form asserted present first, and the ordinary-space form asserted to occur **zero** times in either
edition afterwards. *This is the Edition 08 registry row's rule — extracted and asserted present verbatim,
never retyped — reaching a quotation instead of a block of TypeScript. A keyboard writes an ordinary
space; a register's bytes are the only place the other one can come from.*

**AND NINE SENTENCES IN THE ARABIC ANNOTATION CLAIMED A HISTORY THE ARTEFACT DOES NOT HAVE.** Composed
from the English entries, they carried over *this annotation printed X until the Editor's cell read the
markup* — nine times, in an annotation written today that has never printed anything. All nine now name
**the English annotation**, which is the artefact those repairs actually happened to. *A composed Arabic
edition inherits its English sibling's FINDINGS; it does not inherit its sibling's errata, and a sentence
that says `this annotation` is a claim about the file it is in.*

---

## 5. A FIFTH READING, A FOURTH VALUE, AND BOTH ANNOTATIONS CORRECTED

The five spans above were checked **against the register's raw bytes**, fetched fresh at this cell rather
than against any desk's note of them. That fetch returned **601,052 bytes** — the **fifth** reading of
`https://educationaboveall.org/` by this operation and its **fourth distinct value**, larger than any
before it.

Both annotations said *FOUR readings, three distinct values, and the fourth EQUAL to the third, so the
series does repeat and nothing monotonic may be read out of it.* **True when written, and false the moment
anybody read the page again.** Both now say five readings and four distinct values, one a repeat and the
newest the largest, so the series **neither settles nor runs in one direction** — which is a stronger
version of the same conclusion. *A predicate about how many times a page has been read goes stale the next
time anybody reads it, and this cell read it.*

**What the fetch CONFIRMED, each counted in the raw bytes:**

| span | occurrences |
|---|---|
| `Al Fkahoora</a>:&nbsp;</strong>31,688` | **1** |
| `Innovation Development</a>:</strong>&nbsp;&nbsp;12,388` | **1** |
| `Educate A Child</a>:&nbsp;</strong>2,650,676` | **1** |
| `Latin America</b>, supporting` — nothing between the name and the comma | **1** |
| `employment&nbsp;opportunities` | **1** |
| `across&nbsp;<b>78` — the non-breaking space AND an opening tag | **1** |
| `Al Fkahoora` / `Al Fakhoora` | **1** / **4** |
| `As of December 31, 2024` | **1** |

So the Verifier's repairs of twelve hours ago hold at a sixth desk, and the body's three-way claim about
that one sentence — *joins `across` to `78` with a non-breaking space, `employment` to `opportunities`
with another, and `Latin America` to its comma with nothing at all* — is exact.

---

## 6. The #114 provenance bill — MEASURED, PAID AND PROVED, all three at this cell

Measured by importing `qa_annotation_figures` and replacing only its population with this one pair:

- **122 annotation quantities**, of which **65 are printed in their own body**
- **57 annotation-only rows in 29 distinct tokens**
- **29 of 29 owed provenance, and 0 were already on the register**

**All 29 are written, by hand, one row each.** The cell-3 measurement read 48 distinct tokens with **26**
owing, against an English annotation alone; the Arabic annotation composed at this cell and the fifth
reading added at it take it to 29.

**NOT ONE OF THE 29 IS A FIGURE ABOUT EDUCATION.** Enumerated: 7 byte lengths of the three registers, 5
character counts of their served text, 4 HTTP statuses, 3 byte lengths of redirect and error responses, 3
stem counts of the word `found` in somebody else's prose, 1 day-of-month fragment of a date, and **6 of
this publication's own ruling numbers** (#57, #86, #101, #134, #141, #163). *The Sierra Leone row returned
0 of 54 and this row's own cell 3 predicted 0 of 26; #114's running yield of about one row in nine is
carried entirely by pieces whose figures are about their subject, and this edition keeps producing pieces
whose figures are about the reading.*

**PROVED on a flags-flipped scratch tree** built from the working tree with `approved: true` set in both
editions: `qa_annotation_figures` returns **OK**, every annotation-only quantity registered.

### The two gates that are structurally blind to a held piece, and what they cost

The same scratch tree ran the other two flip-sensitive gates and **both red**, as every flip since
2026-11-30 has:

- **`qa_claim_registers --check`** — the piece's three registers had never been asked, the gate's
  population being the approved corpus. **PAID: `--emit` on the scratch tree, re-check returns
  `CLEAN qa_claim_registers — every one of 480 cited registers has a dated observation`.**
- **`qa_citation_identity --check`** — the same blindness. **PAID the same way:
  `CLEAN qa_citation_identity — every one of 352 quotation-bearing registers has a dated reading on file`.**

Both emitted registers were carried back into the real tree. **The citation gate is what found the five
spans of section 4**: it read `https://educationaboveall.org/` as `partial` and returned `found` for the
OLD flattened `Al Fkahoora : 31,688` while returning `absent` for the corrected form — because **the
gate's own reader is a space-joining tag-stripper, the very instrument this piece is about.** *It agreed
with the defect and disagreed with the repair, and that is not a fault in it: it is the piece's finding
arriving from a sixth direction.*

---

## 7. A MEASURED BLIND SPOT IN #114's POPULATION, REPORTED AND NOT REPAIRED HERE

While measuring the bill: **`qa_annotation_figures` cannot see an Arabic annotation figure that carries
the prefixed conjunction `و`.** Its identifier rule — a numeral touching a letter is an identifier, not a
quantity — is exact in English, where a numeral touching a letter really is a table number or a version
string. **Arabic attaches `و` to the following word with no space**, so `و601,020` reads to this gate as
an identifier and the figure leaves the population in silence.

Measured over the **approved** Arabic corpus:

| | figure |
|---|---|
| figures dropped by the non-ASCII letter boundary | **865**, across **59** files |
| of those, **also absent from their own served body** | **287**, across **40** files |

So **287 published figures stand outside #114 entirely**, in a gate that is green today. This is **#163's
family pointed at one of this operation's own instruments**: the gate's silence about a figure is a
property of its boundary rule and not of the annotation.

**It is reported here and NOT acted on**, because the founder directive suspends assertion work in a
content run except where a defect blocks a ship or breaks a served page, and this breaks neither: every
figure concerned is in a served annotation whose claims the Arabic Editor's own figure-parity limb checks
by a different route. **The next daily run owns it.** *A boundary rule is a measurement, and a measurement
written for one script is a measurement of that script.*

---

## 8. The flip bill, predicted before the day, with its arithmetic rather than a guess

The sitemap stands at **232 URLs** on this tree.

**The arithmetic is `web/src/lib/taxonomy.ts:109-114`.** A `region` facet at `n >= 1`, a `topic` facet at
`n >= 2 && n < total / 2`, a `country` facet at `n >= 2`. Tallied over the approved corpus twice, with and
without this piece:

| facet | now | after this flip | crosses? |
|---|---|---|---|
| `region/MENA` | 25 | 26 | no, already emitted |
| `country/Qatar` | 3 | 4 | no, already emitted |
| `topic/statistics` | 2 | 3 | no — cleared the floor on 2026-12-14 |
| `topic/access` | 44 | 45 | no — above the ceiling of `total / 2` either way |

**Total facets 35 before and 35 after: ZERO new browse pages.** The predicted delta is **+2 article pages
and nothing else**, and nothing in it sits near a bar — `access` would need the corpus to reach 90
approved pieces before 45 fell below half, and `statistics` cleared its floor the day Edition 08 opened.

*Stated as a DELTA. The absolute is a prediction about every other run's work, and six days of Edition 08
flips sit between this sentence and 2026-12-21.*

**The `country/Qatar` count of 3 is the fourth annotation entry's own claim re-derived independently
here**, from the frontmatter rather than from that entry: `countriesOf` tallies `country` plus
`countries[]`, so the browse page already stands on three pieces and this is its fourth, while the piece is
only the **third** whose primary `country` field is Qatar. Two populations, two ordinals, both named.

---

## 9. What is left

**Cell 8 only: the flag, in both editions, in one commit, on or after 2026-12-21.**

- **The reciprocal rails.** Four targets, all `approved: true` in both editions, priced at cell 3 with ten
  slots and none oversubscribed. **Cell 8 must re-count on the day** — a rail cap is a property of the
  board on the day, and six days of Edition 08 flips sit between this sentence and that one.
- **The registry.** Edition 09's row goes in with `status: 'current'` on the day its FIRST piece ships,
  and the registry row has a floor of TWO. This row is not Edition 09's first; it costs no registry move.
- **Nothing else.** The vocabulary is zero, the provenance bill is paid and proved, both register gates are
  cleared, and the assets are drawn, rendered and withheld.

**Verdict: cell 7 CLOSED. 7 of 8.**
