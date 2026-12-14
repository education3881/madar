# Cell 7 — Edition 08, row 9 — the still, the card, the pair placed, and the bill paid

**Piece** `2026-12-14-panama-five-numbers-read-as-zero`
**Cell 7, taken 2026-12-14 (Asia/Dubai) by the day's SECOND content run**, the same run that took cell 6.
Permitted: the 2026-09-06 binding falls on the VERIFIER and this run was that verifier; nothing bars one
run from drawing the still after it.

---

## THE STILL, AND ITS GRAMMAR IS A DECISION RATHER THAN A STYLE

`web/public/stills/2026-12-14-panama-five-numbers-read-as-zero.svg`. Five identical open rings down the
left of a cream page, each with one identical ink rule running right from it, and nothing whatever to the
right of where those rules stop.

**The five rings are identical because the five things they stand for are identical**: in the served text
each of the register's five counters contains the single character `0`, and all five carry
`data-from-value="0"`, `data-duration="2000"` and `data-delimiter=","`. **The five rules are identical in
length because the thing that distinguishes the five counters — their figures — is not in the text at all,
and the drawing holds only what the text holds.** The 310 pixels of blank paper to the right of x = 758,
inside the page's own margin, is where each counter's year would be written and is not.

**AND THE COMPOSITION AVOIDS ITS SIBLING ON PURPOSE.** `2026-12-12-sierra-leone-eight-counters-no-year` is
drawn as a horizontal rule with fourteen strokes crossing it and eight orange squares floating above. The
obvious drawing for this piece — figures floating free of a rule, nothing joining them — is that drawing
again. **Two findings that cost this operation an hour to pull apart in prose at cell 5 are not drawn the
same way at cell 7**, so this one is vertical, its marks are separate, and nothing crosses anything. *A
sibling collision is a property of the artefacts, and a hero still is an artefact.* The `<desc>` says so in
its own last sentence.

## THE PROSE WAS ASSERTED AGAINST THE FILE'S OWN COORDINATES, AND THE HARNESS WAS PROVED TO BITE

**36 predicates, 0 false** — radii, the shared centre line, the 96-pixel spacing, the 384-pixel span, the
symmetry about the page's half-height, the 540-pixel rules, the 16 pixels of clearance between every ring
and its rule, the emptiness right of 758, the single orange appearing exactly five times, and the absence
of any `text`, `tspan` or `textPath`.

**One of those 36 could not fail when it was written and was repaired before it was trusted.** The
predicate *the file carries no numerals in desc or aria-label* ended in `or True` — a tautology that prints
`ok` on any input, which reads exactly like a passing control. Replaced by the claim actually worth making,
that the DRAWING carries no numerals, which is a test of the markup rather than of the prose about it.

**Three bites, each with the control green either side:**

| bite | what was injected | what red |
|---|---|---|
| 1 | one ring moved 4 px off the shared centre line | *every circle centre shares x = 180* |
| 2 | one rule shortened by 20 px | *ends at 758*, *exactly 540 long*, *identical in length* — three limbs |
| 3 | a `<text>2026</text>` added | *no text element*, *the drawing carries no numerals* — two limbs |

*Bite 3 is caught by two limbs, which by the 2026-11-05 provenance practice would normally argue one of
them is unnecessary. It is kept, because the two ask different questions: one forbids any text node at all
and one forbids the three elements that can paint a glyph. They overlap on this bite and not in general.*

## THE CARD

`web/public/og/2026-12-14-panama-five-numbers-read-as-zero.png`, rendered by
`web/scripts/make-og-card.mjs` from the still. **1200 x 600, 2,166 bytes** — well under the corpus's ~11 KB
average, because the drawing is unusually sparse at ten marks on a plain ground. **It was opened and looked
at**, not merely rendered: the rings read as rings at raster size, the hairline rules survive, the orange
is the only colour, and the empty right third reads as deliberate rather than as a crop.

## THE PAIR IS PLACED, HELD, AND THE HOLD IS CHECKED RATHER THAN ASSERTED

Both files are in the collection with `approved: false`, each carrying a six-entry `sources[]`, the hero
block, and its own edition's `hero.alt` — the Arabic alt **composed**, not translated, with every figure in
Arabic-Indic digits and every register token left in Latin, which is this piece's own convention.

**`npm run build` EXIT 0**, zero red gates, **all twelve build-job gates green** against this tree's dist,
and `qa_held_assets` CLEAN. **The sitemap is unmoved at 228 URLs and neither the still nor the card reaches
`dist`** — checked by listing for them, not assumed. *A held piece contributes no bytes; the non-negotiable
holds and was tested rather than quoted.*

## THE VOCABULARY BILL, PAID AT THE CELL IT FALLS DUE AT

`Panama: 'بنما'` is in `web/src/lib/i18n-geo.ts`. **`qa_geo_fields` reads SOURCE files**, so this bill falls
due when the pair is PLACED and not when the flag moves — the Jamaica row paid it two cells early and the
Iraq row discovered its twin at the flip, where it cost a red gate on a piece the run had just served.
`qa_geo_fields` CLEAN.

## THE #114 BILL: MEASURED, PAID AND PROVED, ALL THREE AT THIS CELL

**107 annotation quantities across both editions — 62 EN, 45 AR — in 43 distinct tokens.** Run against a
real flags-flipped scratch tree, `qa_annotation_figures` red with **36 rows**, over **21 distinct tokens**,
the register being keyed on slug and token rather than on language.

**21 provenance rows written by hand, and the gate then returns `OK` on the same flipped tree, exit 0**,
with the seeded backlog unmoved at 228. The control is the real tree, which stayed `approved: false`
throughout and is green too.

**AND THE YIELD IS THE HIGHEST THIS OPERATION HAS MEASURED, FOR A REASON THAT IS NOT A LAPSE.** Of the 21
rows, **four are figures about education** — `805503`, `3112`, `53639` and `231`. Against Sierra Leone's
0 of 54 two days ago, Brunei's 3 of 28, Georgia's 6 of 44 and Uzbekistan's 1 of 12, four of twenty-one is
**19%** where the running rate had been near 11%.

***The cause is a thousands separator.*** Three of those four are front-page counters whose `data-to-value`
holds `805503` and whose body sentence prints `805,503`, because the element's own
`data-delimiter=","` asks for the grouping and the piece honours it. **The annotation quotes the attribute's
string and the body quotes the figure, and #114's digit boundary sees two different tokens.** The other
seventeen are what this register family usually catches: nine byte lengths and link counts, three of this
publication's own ruling numbers (#167, #101, #86), an index label, two numbers of a Panamanian education
law quoted off a table's face, and **one fragment of a clock** — `19`, cut out of `Tue, 18 Aug 2026
19:24:19 GMT`. *#114's boundary is exact and most of what it bounds is still not figures about education;
what moved the rate here is one register's own punctuation.*

## THE FLIP IS PREDICTED FROM THE BARS, NOT GUESSED

Tallied over the approved corpus twice, with and without this piece, against the three facet families and
their bars in `web/src/lib/taxonomy.ts:109-114` — `region` at `n >= 1`, `topic` at `n >= 2 && n < total/2`,
`country` at `n >= 2` — **before any post-flip sitemap exists**:

| | |
|---|---:|
| approved pieces | 73 → **74** |
| facets | 34 → **34** |
| facets added | **none** |
| facets removed (a theme crossing the ceiling deletes a page) | **none** |
| **predicted sitemap** | **228 → 230, exactly +2** |

`country/panama` does **not** appear: this is the first piece this publication has commissioned on Panama
and the bar is `n >= 2`. The ceiling moves from 36.5 to 37 and no theme crosses it.

**AND THE INSTRUMENT THAT PRODUCED THIS TABLE WAS WRONG ON ITS FIRST RUN, IN THIS RUN'S OWN SUBJECT.** It
reported 72 → 73 against the gate's 74, because it split each file's frontmatter on the first two
occurrences of `---` **anywhere in the text**, and `2026-07-07-netherlands-doorstroomtoets` carries a source
URL containing `---`. One piece fell out of the population silently. Repaired to a line-anchored match and
re-run; the totals then agree with `qa_annotation_figures`'s own count of the same corpus, which is the
control. *A prediction is a count, a count is only as good as its population, and this is the third
population defect this one run has found in its own instruments — after the parity sweep's Arabic
word-boundary at cell 6 and the piece's own scoped block.*

---

## WHAT THIS CELL HANDS FORWARD

1. **CELL 8 IS THE FLAG, AND IT MUST RE-COUNT THE RAILS FROM DISK ON ITS OWN DAY.** Cell 1 priced five
   targets at room 1 / 2 / 2 / 2 / 2 and left the sixth `related:` slot empty on purpose. **Six Edition 08
   rows at 7 of 8 flip between this cell and that one**, every one of them writing reciprocal rails, so the
   room is a property of the board on the day and not of this piece.
2. **`2026-07-07-chile-simce-return` is the one target another held row wants** —
   `chile-categoria-desempeno-seven-years-two-counts`, which holds three permissible targets. If the count
   on the day leaves it thin, **decline it and write the decline down**, which is the 12-12 doctrine.
3. **The flip is predicted at +2 with zero new facets.** If it lands elsewhere, the facet bars are the
   first place to look and the second is whether another piece shipped in between — an absolute is a
   prediction about every other run's work, a delta is this piece's own.
4. **NOTHING IN ANY REGISTER IS OWED AT THE FLIP. All three were paid at this cell, not left for it.**
   The #114 bill is paid and proved; `qa_geo_fields` is paid; and the two register gates were emitted from
   the flags-flipped scratch tree and the rows carried back, which is the only way to settle a held
   piece's bill — both gates' `--emit` halves are blind to a held piece by construction, exactly as their
   `--check` halves are.

| gate | flipped tree, before | flipped tree, after | real held tree |
|---|---|---|---|
| `qa_annotation_figures` | FAIL, 36 rows over 21 tokens | **OK** | OK |
| `qa_citation_identity --check` | FAIL, 6 registers | **CLEAN at 347** | CLEAN at 341 |
| `qa_claim_registers --check` | FAIL, 6 registers | **CLEAN at 475** | CLEAN at 469 |

---

## AND THE IDENTITY GATE FOUND A DEFECT IN THIS RUN'S OWN ANNOTATION, WHICH IS THE 2026-11-30 URUGUAY CLASS RECURRING

`qa_citation_identity --emit` compared this run's quoted spans against the registers' own bytes and
returned `absent` on nine of them. **Every one was the same defect: the ENGLISH ANNOTATION HAD FOLDED THE
DIACRITICS OUT OF ITS SPANISH QUOTATIONS.**

| the annotation wrote | the register prints |
|---|---|
| `Ministro de Educacion` | `Ministro de Educación` |
| `Oficina de Estadistica` | `Oficina de Estadística` |
| `DATOS ESTADISTICOS RECIENTES` | `DATOS ESTADÍSTICOS RECIENTES` |
| `BOLETIN: ESTADISTICAS EDUCATIVAS` | `BOLETÍN: ESTADÍSTICAS EDUCATIVAS` |
| `Ano lectivo 2025` | `Año lectivo 2025` |
| `10.4 Estadisticas` | `10.4 Estadísticas` |
| `...en julio de cada ano ... el boletin ... Estadistica` | `...cada año ... el boletín ... Estadística` |
| `...la Ley n' 6 ... la Gestion Publica` | `...la Ley n° 6 ... la Gestión Pública` |
| `MINISTERIO DE EDUCACION ... MATRICULA ... SEGUN ... ANO LECTIVO 2025 ... Articulo 97` | all five accented |

**AND THE CONTROL IS WHAT MAKES IT A CLASS RATHER THAN A SLIP: the BODY of the same file carries every one
of them correctly, and so does the ARABIC annotation this run composed an hour earlier.** Measured over
both channels: `Educación` 3 in the body and 0 in the annotation; `Estadística` 5 and 0; `CHIRIQUÍ` 2 and
0. **One channel out of three, in one run, by habit.**

*This is the Uruguay defect of 2026-11-30 at a second address, and `CLAUDE.md` names its cause in so many
words — the commit-message ASCII rule applied where it does not belong. The rule governs a commit subject
line. An annotation is served bytes and quotes somebody else's.* **Nineteen spans repaired, and all 22
quoted spans then checked directly against the four fetched HTML files: ZERO absent**, with
`BOLETÍN: ESTADÍSTICAS EDUCATIVAS` returning 11 and `Año lectivo 2025` returning 60, which is the bulletin
count of this run's own cell-6 item arrived at from a third direction.

*The 11-30 run found this by reading; this one found it because a gate was run on a held piece before its
flag moved. That is the argument for paying a register bill at cell 7 rather than at cell 8, independent
of what the payment costs.*

**CELL 7 CLOSED. 7 of 8.**
