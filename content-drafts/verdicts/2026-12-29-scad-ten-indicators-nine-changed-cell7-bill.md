# Cell 7 — hero still, og card, the pair placed HELD, and the flip bill measured, paid and proved

**Piece** · `2026-12-29-scad-ten-indicators-nine-changed` — *Ten indicators, nine of them changed, and all
of it in the part the page removes*
**Cell** · 7 of 8 **out of order**. The row stood at 5 of 8 when this cell opened and stands at **6 of 8**
at its close, owing **cell 6 and its flag**.
**Desk** · the second content run of the Dubai day 2026-12-29 — **the same run that wrote cells 1 to 5.**
Cell 7 is not barred to that run: the 2026-09-06 rule binds **cell 6 only**, and this row's whole
independence is reserved for it, which both of this row's verdicts say in writing. **Cell 7 is taken BEFORE
cell 6 here on the Mongolia precedent of 2026-11-28**, where one run took a row from commission to its hero
still and the next morning closed its cell 6.
**Edition** · Edition 10 (the UAE, Abu Dhabi focus). The piece carries `edition: 10`, so its flip **moves no
registry row** — an `edition: 10` piece shipping inside Edition 10's own week.

---

## 1. The hero still

`web/public/stills/2026-12-29-scad-ten-indicators-nine-changed.svg` — **4,450 bytes**, 1200 × 600, **no
`<text>` element anywhere**, so nothing in the drawing needs a font and nothing in it is a sentence.

The drawing is the piece's finding and not a decoration of it: **one list of ten, read three times, with
exactly one row the same in two of the readings and two figures shortened in the third.**

- **Three columns of ten horizontal marks** on **one** set of ten levels — y = 120 to 480 at a pitch of
  **40**, the ten spanning **360**, which is nine times the pitch. The three columns are the 2026-12-12
  capture, today's fetched bytes, and the painted grid.
- **The left and middle columns are drawn identically**, x = 200 → 320 and x = 480 → 600, every mark **120**
  long, all twenty beginning and ending on four verticals.
- **The right column begins on one vertical and does not end on one**: eight marks reach x = 880 at the same
  120, and **two reach only x = 820, which is 60, exactly half**. The two short ones are at y = 240 and
  y = 280 — **the fourth and fifth levels**, which are the two figures the painted grid rounds.
- **Exactly one mark crosses a gap**, at y = 360, the **seventh** level, from x = 320 to x = 480 — **160
  pixels, the whole of the space between the left column and the middle one.** It is the one indicator
  identifier on both dates, and it is **the only kiln-orange in the file**, which occurs once.
- **A bracket** stands **30** clear of the middle column: an upright at x = 660 from y = 100 to y = 500,
  **400** tall, standing **20 past the ten rows at each end**, with two arms of **30** at each end. It
  encloses the middle column alone; **the right column stands 100 past its upright and is outside it.**
- Span x 200–880, y 100–500 inside 1200 × 600, with no line touching an edge. **34 lines, 1 in orange.**

**Thirty-four prose clauses were asserted against coordinates re-parsed out of the written file, and the
first run returned 33 of 34.** The failure is the `<desc>`'s own account of the bracket: it said the upright
is *40 pixels taller than the ten rows at each end*, and **it stands 20 past the rows at each end and is 40
taller in all.** Repaired in the `<desc>` with **the drawing untouched**, re-run at **34 of 34**. *Tenth
asset-prose defect of this run of editions and the first one caught before the drawing was finished rather
than at cell 8 — the class is an asset's description being the only served prose no editorial cell is
pointed at, and the cheap answer is to assert it against the coordinates in the cell that writes it.*

## 2. The og card

`web/public/og/2026-12-29-scad-ten-indicators-nine-changed.png` — rendered by
`web/scripts/make-og-card.mjs` from the still and **read back** rather than assumed: the PNG signature,
then **1200 × 600, 1,040 bytes** out of its own IHDR.

## 3. The pair placed in the collection, HELD

Both editions are in `web/src/content/` with `approved: false`:

- `articles/2026-12-29-scad-ten-indicators-nine-changed.md`
- `articles-ar/2026-12-29-scad-ten-indicators-nine-changed.md`

The English draft's non-served `### Hand-off` section was **dropped** in the move; the Arabic draft carried
none. **`qa_pair_frontmatter` is CLEAN on the first run** and this pair declares **no asymmetry**: the
English cites eight entries and the Arabic seven, and the gate compares the URL **set** — six distinct
registers on each face, `en_only` and `ar_only` both empty.

**Both `hero.alt` fields were written from the drawing's own coordinates and asserted against them: 38 of 38
clauses, first run.** The assertion includes that **neither alt is still the placeholder** both drafts
carried by design from cell 2, that the English alt carries each of the eight numerals the geometry states,
that the Arabic alt carries all eight **in words**, and that **the Arabic alt contains no Western numeral at
all.** *The Arabic alt is composed and not translated: it is the same drawing described in Arabic, and the
house rule that an Arabic page spells its numbers is a property of the composition rather than of the
rendering.*

**No controlled-vocabulary row is owed.** Every value the pair carries is established: `United Arab
Emirates`, `MENA`, `K-12`, `statistics` and `government-led programs` each have an entry in
`web/src/lib/i18n-geo.ts`, and `type: curated` is carried by 104 approved English pieces and is not in that
map at all. *The Iraq flip of 2026-12-02 red `qa_ar_language` on exactly this, so it is checked at cell 7
rather than discovered at cell 8.*

## 4. The page-count prediction, made from the bars and not from a guess

**The facet model was VALIDATED before it was used to predict anything: 43 of 43, name for name, against
this build's own `dist/browse/*/*` directories, zero in either direction.** Rebuilt from the bars in
`web/src/lib/taxonomy.ts:109-114` — a `region` page at `n >= 1`, a `topic` page at `n >= 2 && n < total/2`,
a `country` page at `n >= 2` — with `themes:` read as a YAML block list and `facetSlug` folding diacritics
through `collationKey`.

Tallied twice over the approved corpus, with and without this piece, at a corpus of **96 → 97**: **no facet
is gained and none is lost.** `country/united-arab-emirates`, `region/mena` and both topics are above their
bars either way, and `topic/government-led programs` stays above `total/2` and is emitted in neither tally.

**Predicted at the flip: sitemap 288 → 290, a delta of exactly +2 — the piece's own two article pages and
nothing else — with `dist/browse` unchanged at 43 and the net facet change ZERO.**

## 5. The three flip-sensitive bills — measured, PAID and PROVED before the flag

All three are scoped to the approved corpus, so a held piece's bill is invisible to them. Measured on a
**flags-flipped scratch tree** and **not free**:

| gate | flags flipped, before paying | after paying |
|---|---|---|
| `qa_annotation_figures` | **FAIL — 106 annotation quantities** owing provenance | **OK** |
| `qa_claim_registers --check` | **FAIL — 6 cited registers with no row** | **CLEAN at 636** |
| `qa_citation_identity --check` | **FAIL — 6 registers with no row** | **CLEAN at 496** |

**The 106 collapse to 40 distinct tokens, and the yield is the other half of the measurement: ZERO of the 40
are figures about education.** Nineteen are **identifiers the register prints, read as decimals** — today's
ten `data-indicator-id` attributes and nine of the capture's ten, the tenth being the shared 2582. Fifteen
are **this desk's own measurements of served bytes** — one HTTP status standing for ten identical fetches,
six binary lengths, six served-character counts, one count of CRLF pairs, and the byte length of the
archive's own 429 page. **One is an instrument setting and not a measurement at all**, the millisecond value
this desk passed to Chrome's `--virtual-time-budget`. **Two are fragments of a timestamp** the archive
prints, the hour and the minute of `01:23:33`. **And three are this publication's own ruling numbers read as
quantities** — #101, #86 and #134. So #114's yield on this piece is **0 of 40**, against the running figure
of roughly one row in nine.

*Every education figure this piece carries — 95.48, 221, 332, 24291, 1288, 718, 474, 7 and the capture's
470 — is printed in its own body, which is why none of them is in the bill. The bill is what the piece
measured about documents, and the register's own numbers are in the table.*

**All 40 provenance rows were hand-written** into `agents/stats/annotation-figures.json` (entries 1,933 →
1,973), because that gate's `--emit` writes nothing by design. **And the first write was reverted and redone:
it serialised the register with `indent=1` where the file is written at `indent=2`, and `git diff --stat`
reported 14,515 insertions and 14,235 deletions for 40 rows.** Re-applied at the file's own indentation the
same change is **280 insertions and zero deletions**, which is exactly 40 rows of seven lines. *A register
written back in the wrong shape reports a rewrite of everybody else's work as this cell's diff, and nothing
in the gate would ever have told anyone: the assertion is about coverage, not about formatting.*

The two register bills were paid by `--emit`, which asks an archive about each register under a request
budget. **Five of this piece's six registers came back `not-yet-asked`: the budget ran out before them.**
`--check` is CLEAN because it asserts that every cited register has a **dated row**, not that the row
carries an answer — so coverage is paid and the reading is still owed, and a later `--emit` will top it up.
*That is the gate's own design and not a defect, and it is written down here so that nobody reads CLEAN as
"the archive has been asked".*

**Proved both ways.** With the flags flipped: `OK` / `CLEAN at 636` / `CLEAN at 496`. With the scratch flags
**reverted and the piece held again**: `OK` / `CLEAN at 630` / `CLEAN at 491` — so the payment survives the
piece being held and adds **nothing** to the held corpus. **The deltas are +6 and +5**, and they are recorded
as deltas rather than as absolutes, because an absolute is a prediction about every other run's work too.

## 6. Paying the identity bill exposed THREE false attributions, and TWO of the three were in the English

A quotation mark inside a source entry is a claim that **that entry's register** served the span. The emit
read three of this piece's registers and returned one `script-mismatch` and one `partial`, and running the
tool's **own extractor** over the repaired files proved each repair rather than asserting it.

1. **`http://archive.org/wayback/available?url=www.scad.gov.ae/education`, `script-mismatch`, one token:
   `https://www.scad.gov.ae/ar/education`.** The English annotation had put the **Arabic address** in
   quotation marks inside the entry for a query about the **English** address. It is an address this desk
   typed into a query and no register served it. **Repaired into code marks with the reason in the
   annotation**, and the entry now yields **zero** tokens in both editions — which is the whole of the
   `497 → 496` move in that gate's population between this cell's two readings, explained by measurement
   rather than left looking like drift.
2. **The capture entry, `partial`: the token `Reference period: 2026` read `absent`.** Correctly: that span
   is **today's** page and the capture serves 2025. The sentence attributed it honestly in prose and the
   quotation marks attributed it to the capture. **Repaired by printing today's two figures without
   quotation marks**, with the reason in the annotation, which is the 2026-12-28 Maldives repair applied to
   a reference period instead of to a year count. The entry's tokens go **8 → 6**.
3. **And the third was in the ARABIC edition, where no verdict of this gate would have shown it.** The
   Arabic capture entry carried «المدارس حسب المنطقة والقطاع - سنوي» — the indicator's **Arabic** name — in
   guillemets, inside an entry whose register is the **English** capture. The gate reported it
   `script-mismatch`, which is the ordinary Arabic decline this corpus has carried since #112 and says
   nothing about attribution, **so it was found by reading and not by the gate.** Repaired by **not
   re-quoting the name there at all**: the Arabic live register's own entry above carries it, and the
   capture entry now says in its own words why it does not repeat it. **Zero tokens from that entry
   afterwards, proved with the extractor.**

**Two tokens remain `absent` and are NOT defects**, and the cause is the instrument's basis rather than the
prose: `<section id="scad-ksi-ssr"` and `.scad-ksi-ssr {display:none;}`. The tool records the capture as
`written_in: latin:5900` — it compares against **extracted text**, and a markup attribute and a CSS
declaration are not text. **This piece's central evidence is markup, so the one instrument that could have
checked its quotations is blind to them by construction**, which is #163 in its own words: an instrument's
silence about a property it does not extract is not evidence that the property is absent.

*Three false attributions in one cell, on a piece whose cell 3 matched 47 quoted spans against the served
bytes of all eight documents and found three defects of this family. Cell 3's instrument asked whether a
span is served ANYWHERE in the piece's registers; this one asks whether it is served by the register it is
filed under. They are different questions, and the second one is the one a reader is owed.*

## 7. The build, with the piece still held

`npm run build` — **exit 0, zero FAIL and zero REFUSED of forty**, 26 OK/CLEAN/PASS verdict lines.

- sitemap **288 `<loc>`, unchanged** — the piece contributes no page, no sitemap entry and no bytes
- `dist/browse/*/*` **43, unchanged**
- **0 files** anywhere in `dist` matching the held slug
- the two assets are in `web/public/` and are withheld from the reader by the piece being held

## 8. What cells 6 and 8 owe

**Cell 6 is a different run's, and it is this row's only independence.** Its four first checks are written
by name in the Arabic gate; the fourth is that cell's own addition, the two equal counts — `Showing 10
Indicators` twice on each face and `Jan 2026` eighteen times on each — on which the Arabic section's first
uniqueness claim collapsed.

**Cell 8 owes:**

1. **The flag**, in both editions, in one commit with the assets.
2. **The reciprocal rails, re-counted from disk on the day.** `qa_body_links`'s inbound limb fails any
   approved piece with `inbound == 0`, and that bill is payable only in the flip commit or after it. This
   row's four targets were chosen at cell 1 **because all four had room and three of them are the whole of
   this corpus's starved tail at inbound 1** — but a rail cap is a property of the board on the day, and
   three rows shipped on 2026-12-29 alone.
3. **The predicted deltas to check**: sitemap **+2**, browse **+0**, net facet change **zero**, and the
   three bills free at **+6 claim registers** and **+5 citation-identity registers** with **zero provenance
   rows hand-written**.
4. **Nothing in the registry.** An `edition: 10` piece shipping inside Edition 10's own week moves no row.

**The row stands at 6 of 8.**
