# Cell 7 — hero still, og card, and the flip bill measured and PAID before the flag

**Piece** `2026-12-11-dominican-republic-three-sittings-two-years-no-aplica`
**Edition** 08, row 7 — the row commissioned on 2026-12-11 for 2026-12-20, the one bare day of a
seven-day window.
**Cell** 7 of 8. **Run** the 2026-12-11 morning content run. **Clock** Asia/Dubai.
**Status at the close of this cell** 6 of 8 — cells 1, 2, 3, 4, 5 and 7 filled; cell 6 (Verifier) and
cell 8 (the flag) open. Cell 6 must be a different run (2026-09-06).

Cell 7 ran out of order, ahead of cells 5 and 6, and not by choice: `heldAssets.mjs` refuses a held pair
whose still and og card are not on disk, so placing the pair in the collection at cell 4 made the assets
due immediately. Recorded because the ordering is a property of the build and will recur on every row.

---

## 1. The assets

| Artefact | Path | Size |
|---|---|---|
| Hero still | `web/public/stills/2026-12-11-dominican-republic-three-sittings-two-years-no-aplica.svg` | 13,125 B |
| og card | `web/public/og/2026-12-11-dominican-republic-three-sittings-two-years-no-aplica.png` | 606 B, 1200 x 600 |

The still is **one row of thirty-five slots**, one per school year the register returns, each holding one
short horizontal stroke per option that year offers. **111 strokes: 109 ink and 2 orange.** It was
generated from a single geometry — `X0, PITCH, HALF = 160, 28, 10` and `BASE, STEP = 440, 40` — so every
spacing claim in its prose is a consequence of two constants rather than of thirty-five hand placements.
No `<text>` element, no numerals, no `<title>`: house convention.

## 2. Twenty-six predicates tested against the finished file

The drawing was not inspected; it was **asserted**. `26 predicates, 0 failures`, read off the file's own
`<line>` coordinates: 35 distinct centres at a single gap of 28.0; one length, 20.0; every line
horizontal; one baseline at y=440 and one row interval, 40.0; 24 slots of three, 8 of four, exactly 1 of
five and that one eighth from the left; two of the eight four-stroke slots with an 80-point step between
the third and fourth stroke; **three stacks level at the highest row and only one of the three full**;
exactly two orange strokes, in two adjacent slots near the right, one each, on the baseline, with nothing
above either; 109 ink of 111; ground `#FAFAF7`; everything inside the viewBox at x 150 to 1122.

## 3. The defect the predicates found, and the one the harness manufactured

**A real defect in the asset's own served prose.** The `<desc>` and `aria-label` called the five-stroke
stack *the tallest stack on the page*. It is not: the two holed four-stroke stacks have their fourth
stroke two intervals up, so all three reach y=280. **Three stacks reach the highest row and only one of
them is full** — which is a better sentence than the superlative was, because it is the piece's own
finding in the drawing. Repaired in both places; **the drawing was not touched.**

That is the **seventh asset-prose defect in ten days** and the class is now fully stable: cells 3, 5 and 6
test the body against the registers, and nothing in this pipeline tests a `desc` against the drawing
except a cell-7 predicate list. The six before it: Georgia's wrong ordinal (12-02), Malaysia's missing
`hero:` block (12-04), Lebanon's false *narrowest gap* (12-05), Malaysia's two rules described
identically (12-06), China PISA's three inverted rule directions (12-09), and the Hunan kindergarten
still's *unequal* five and uncounted *scattered blocks* (12-10).

**And one of the two reported failures was a bug in the test.** The hole predicate was first written as
`sorted(y)[0] - sorted(y)[1] == 80` with the y-sign backwards. In SVG **`+dy` is downward**, so the
higher stroke has the *smaller* y and the subtraction had the wrong sign. That is the 2026-12-09 China
PISA lesson arriving in the instrument instead of in the prose: *a derivation is not correct until its
UNITS are, and the direction of a y-axis is a unit.* The lesson is one remove sharper here — the unit
error was in the **verifier**, where it reads exactly like a found defect.

## 4. The annotation bill: measured, and ZERO of it about education

Measured on a `git worktree` at `/tmp/flip` with both flags flipped, which is the only way to price a
held piece (every gate's population is the approved corpus).

| Reading | Before | After the flip | Delta |
|---|---|---|---|
| annotation quantities, both editions | 6,237 | **6,403** | **+166** |
| annotation-only — the half that owes provenance | 1,824 | **1,880** | **+56** |
| pieces carrying annotation-only quantities | 63 | **64** | +1 |
| seeded `UNTRACED` backlog | 228 | **228** | **0 — unmoved** |

**The bill is 56 annotation quantities collapsing to 23 distinct tokens**, and the yield is the sharpest
instance of #114 this operation has recorded: **not one of the 23 is a figure about education.** Fourteen
are byte counts of served pages (82,870 / 82,503 / 26,076 / 5,945 / 7,198 / 1,401 / 35 / 128 / 159 /
94,887 / 94,520 / 94,669 / 79,851 / 79,484), one is an HTTP status (301), one a character count (40), one
a line number (25), one a page number quoted from a pager (427), two are decoded unix timestamps
(1796954832 and 1796954834) and three are this publication's own ruling numbers (86, 101, 172). One token,
`35`, carries **two** readings at once — the count of school periods and the byte length of the 2020 and
2021 responses — and the provenance row says so rather than picking one.

**The bill and the total are two different deltas and the distinction is the whole measurement.** The
piece adds **166** annotation quantities and only **56** of them owe anything: the other 110 are printed
in the piece's own body, where the gate asks for nothing. *A flip bill is the annotation-ONLY delta, and
the first draft of this verdict derived the total by subtracting the bill from the after-reading instead
of reading the before-reading — which produced 6,347, a number no gate has ever printed.* Both are read
here, from `qa_annotation_figures` on the main tree and on the flipped worktree.

**#114's yield across the measured pieces now reads 11 of 153, 7.2%** (Uzbekistan 1 of 12, Brunei 3 of 28,
Georgia 6 of 44, Kurdistan 1 of 13, Dominican Republic **0 of 23**). A digit boundary is exact and the
population it bounds is mostly not figures about education; a sixth piece has now said so.

**23 provenance rows written, and the register's own formatting is part of the payment.** The first
attempt round-tripped the whole file through `json.dumps(indent=1)` and produced **9,801 insertions and
9,572 deletions for 23 rows** — a diff in which the payment is invisible. Reverted and re-applied as a
text insertion before the closing bracket, matching the file's 4-space list indent and 6-space key indent:
**229 insertions, 0 deletions.** *A register is a served artefact of this repository's own; rewriting
1,164 rows to add 23 is a change nobody can review.*

## 5. Proved before the flag, on the flipped tree

```
qa_annotation_figures      OK      6,403 quantities over 70 approved pieces, 1,880 annotation-only, all registered
qa_claim_registers --check CLEAN   every one of 461 cited registers has a dated observation  (453 before, +8)
qa_citation_identity --check CLEAN every one of 331 quotation-bearing registers has a dated reading  (325 before, +6)
```

Both register gates **failed first**, on the eight new Dominican registers, and were cleared by running
the **network `--emit` halves inside the flipped worktree** — the check halves and the emit halves are
blind to a held piece in exactly the same way, so a scratch tree is how a held piece's register bill gets
settled at all. All eight came back `archived`. The topped-up registers were copied back into the main
tree. This is the practice that has made nine consecutive flips cost nothing at the gate: **measure at
cell 6, pay and PROVE before the flag.**

## 6. What the emit found that no gate would have: TWO REAL DEFECTS in a body about to be served

`qa_citation_identity --emit` returned `partial` on four Dominican registers and `absent` on one. Neither
verdict reds a build — only the coverage halves gate — so this section exists because the Uruguay flip
(2026-11-30) established that the ungated half is where a real defect in a served body turns up. It
turned up twice.

**Defect 1 — a quoted span filed under a register that does not carry it.** The `/bundles/Utility` entry
ended *"The base is built in the form page's own markup as `'window.location.origin'`"*. The prose
attributes it correctly, to the form page; the **entry** is the bundle, and
`qa_citation_identity` reads every quoted span in an entry against **that entry's own URL**. Checked
against the live bytes: the string is in the form page (26,076 B) and **is not in the bundle (7,198 B) at
all.** Repaired in both editions by moving the span into the form-page entry, where it is now PRESENT, and
restating the bundle entry as *neither address carries a host in this file.* **An attribution that is
right in the sentence can still be wrong in the entry, and the entry is what the instrument reads.**

**Defect 2 — the register's own quotation marks folded out to fit the house's.** The `Index.js` entry
quoted line 26 as `...drpPeriodoEscolar.find(:selected).val()...` and the register serves
`...drpPeriodoEscolar.find(':selected').val()...`. The two inner single quotes were dropped because the
house convention wraps a quoted span in single quotes and nesting was impossible. **This is the exact
mirror of the class the 2026-12-02 GCC Arabic gate named** — there, quotation marks around text no
register wrote; here, quotation marks the register *did* write, removed to fit our own punctuation.
Repaired in both editions and the full 137-character span asserted present in the register and in both
files.

**Eleven of the thirteen remaining absences are artefacts of the probe, and each was run down rather than
classified.** Four `drp*` identifiers, `csrf-token`, `__CF$cv$params`, `window.location.origin`,
`convocatoria` on the form page and `JsonCalls/getPeriodosEscolares` are in the served **markup or script**
and not in extracted text. `'427 428'` is present in **normalised** served text and absent only because
the probe did not collapse whitespace. `'Ministro de educación'` is served as
`Ministro de educaci&oacute;n` and absent only because the probe did not decode entities — the real tool,
which does, reports it FOUND. **And seven absences at one URL are a structural fact worth more than the
repair:** `JsonCalls/getConvocatoria` is **one address serving thirty-five different documents**, one per
school year, so the labels `Cuarta`, `Quinta` and `No Aplica` are absent from the single 2026 response the
probe POSTed and present in other years'. *A single-reading identity check is structurally incapable of
verifying an entry whose register answers differently to every request*, which is ruling #172's own
subject reached from the citation side rather than the digest side.

**Two readings of `'Pruebas Nacionales'` came back `absent` and both are the annotation CONFIRMED.** The
front page and the news index are cited *for the string occurring ZERO times*, and
`qa_citation_identity` reads a quoted span as a presence claim and must report it absent. **A verdict of
`absent` against an absence claim is agreement with an inverted sign** — the instrument cannot tell a
quotation from a count of zero, so on an absence-finding piece its `absent` rows are the evidence and not
the defect. Recorded for the weekly review: this is a readable limb, because the entry states the zero in
its own words beside the span.

**And one scare was my own arithmetic.** The form page read 26,032 against the annotation's 26,076, which
would have moved the piece's control for #172. Re-measured: 26,032 was a **character** count of a decoded
string and 26,076 is the **byte** count, four multi-byte characters apart. Two fresh readings 1.5 seconds
apart are byte-identical at 26,076 with one digest, so the control now holds across **five readings, two
desks and three user agents** — and it held because the operand was re-derived in the right unit. *Third
unit error in this one cell, and the third to read exactly like a finding.*

## 7. The flip cost, predicted as a DELTA

Per the 2026-12-09 amendment, an absolute is a prediction about every other run's work and goes stale at
the cadence; only the delta belongs on the record.

Tallied over the approved corpus twice, with and without the piece, against the facet bars in
`web/src/lib/taxonomy.ts:109-114` — `region` at `n >= 1`, `topic` at `n >= 2 && n < total/2`, `country` at
`n >= 2`:

| Quantity | Without | With | Delta |
|---|---|---|---|
| approved pieces | 69 | 70 | **+1** |
| facet pages emitted | 35 | 35 | **0** |
| sitemap URLs | — | — | **+2** |
| annotation quantities, both editions | 6,237 | 6,403 | **+166** |
| of those, annotation-only | 1,824 | 1,880 | **+56** |

**No facet crosses a bar.** `Dominican Republic` reaches n=1 and the country bar is 2, so it emits no
country page; `LatAm-Caribbean` already exists; all three themes are already above 2 and none crosses
`total/2`. So the piece adds **its own two article pages and nothing else: +2**.

**The absolute is read and not inferred, and the deploy's two clocks make it easy to get wrong.** The
ORIGIN served **216** URLs when this cell closed and this tree BUILDS **218**, because the 12-11 China AI
flip is in the tree and its deploy had not run - a push made with the job's own token triggers no
workflow. So the base for this flip is **218** and it lands at **220** on any tree that already carries
the 12-11 ship. *The first draft of this verdict read 216 off the origin and predicted 218, which is the
2026-12-09 lesson exactly: an absolute is a prediction about every other run's work, and here about a
deploy that had not happened yet. The DELTA is +2 either way, which is why the delta is what goes on the
record.*

*The 12-11 Hunan gate overturned two flips' conclusion that a URL count is unpromisable, and the same day
the 12-11 China AI flip predicted +4 and delivered +2 because the themes parser read only the inline
`themes: [a, b]` form and missed six files using a block list. The model used here reads both forms. That
correction is what makes this prediction worth writing down.*

## 8. What cell 6 is owed, and what it must not take on trust

The Verifier is a different run by rule, and three of this row's first five cells were one desk on one
morning, so cell 6 is the only independence this piece will get. It should spend it on:

1. **The enumeration of thirty-five periods**, which no HTML on the register carries — it is recovered
   from the form's own JSON channel by POST, and the count, the five distinct bodies and the two
   `No Aplica` years are the piece's spine.
2. **The two orange strokes**, 2020 and 2021 — one option each, and the claim that this is what the
   register says rather than what the piece infers about the pandemic.
3. **The three sittings of 2026 against the four of most years**, and whether the title's arithmetic
   survives a reading that does not already believe it.
4. **Ruling #172 reproduced at a second host**, which this piece asserts; the control is the certificate
   form, byte-identical across five readings, and §6 above re-proves it in the right unit.

Nothing in §6 may be taken on trust: both repairs are verifiable in one fetch each, and the eleven probe
artefacts are listed so a second desk can disagree with any of them individually.
