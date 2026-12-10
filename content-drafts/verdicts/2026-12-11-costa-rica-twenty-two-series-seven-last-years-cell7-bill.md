# Cell 7 — `2026-12-10-costa-rica-twenty-two-series-seven-last-years`

**Hero still, share card, pair placed held, and the flip bill measured, paid and proved.**
Desk: the 2026-12-10 daily run, written across the Dubai midnight, so this artefact is dated
**2026-12-11**. Row state: **6 of 8 → 7 of 8.** The piece may not ship before **Monday 2026-12-14**
(Edition 08 opens on the 14th; the row is tagged `edition: 8`).

---

## 1. The still

`web/public/stills/2026-12-10-costa-rica-twenty-two-series-seven-last-years.svg`, 3,635 bytes.
`web/public/og/2026-12-10-costa-rica-twenty-two-series-seven-last-years.png`, 597 bytes, 1200×600,
4-bit indexed, the house four-entry palette unchanged.

**One geometry, two files.** Both were emitted by a single generator from one table of rules, so the
card cannot disagree with the still about a coordinate. The drawing is the piece's finding and nothing
else: twenty-two horizontal rules from one left origin at x = 170, each as long as the last data year
of one of the index's twenty-two publication series at exactly **110 pixels to the year above 2019**,
ordered longest at the top. The seven distinct last years therefore give **seven distinct lengths —
770, 660, 550, 440, 330, 220, 110** — and the right-hand ends fall away in a staircase whose tread
depths are the counts: **1, 4, 7, 2, 5, 1, 2**. The deepest tread is the third. The top rule, the only
series reaching 2026, is the single orange element. Longest minus shortest is **660 px**, which is the
six years at the same scale.

**Every claim of the `<desc>` and the `aria-label` was tested against the finished file's own
coordinates, not against the generator's variables: 29 predicates, 29 pass.** Then proved to bite —
three injections into copies of the finished SVG (one rule lengthened by 10 px, the orange recoloured,
one rule's length swapped), each asserted to have changed the artefact first, reddening **8, 2 and 5**
limbs, with the control green either side.

**The card was decoded back and its geometry re-derived from its own pixels**: 22 painted bands, the
same seven run lengths, one left edge at 170, one band in palette index 3 ending at 940, 260 px clear
to the right. The two files agree because they were never written twice.

**Two prose defects were avoided by measuring rather than by reading.** The first draft of the `desc`
said the orange was *the one length nothing else on the page shares* — and the 220 of the sixth tread
is a singleton too, so the superlative was false and the true sentence is that **exactly two of the
seven lengths are carried by one rule each**. The second: the `aria-label` said the orange series
*reaches this year*, a predicate that is true tonight and silently false on 1 January. Both repaired
before the file was installed. *An asset's description is still the only served prose no editorial cell
is pointed at (the 12-05 Lebanon gate's class, now nine days old and met seven times).*

## 2. The pair, placed held

Both editions carry the real `hero.src`, the composed `alt` — **the Arabic is composed, not translated,
and describes the same physical drawing rather than a mirrored one** — and `approved: false`.
`qa_pair_frontmatter` CLEAN with held pieces included.

*Noted and not fixed here, because nothing served is wrong:* `2026-12-10-peru-umc-named-and-refused`
carries `hero.src: ""` in **both** editions while its still exists on disk. Five other held rows carry
the real path. Raised as a queue row; its cell 8 must set it or the flip serves a piece with no hero.

## 3. The bill — measured, paid, proved

**Cell 6 said this bill was stale upward by construction, and it was: 28 → 46.** The cell-2 reading is
superseded twice over, once by cell 6's three new annotation clauses and once by this cell's own
repairs.

| | occurrences | distinct tokens |
|---|---|---|
| annotation quantities on the pair | **104** | — |
| printed in their own body | 58 | — |
| **owing provenance** | **46** | **22** |
| of the 22, in both editions | — | 13 |
| of the 22, English only by the gate | — | 9 |

**22 provenance rows were hand-written** into `agents/stats/annotation-figures.json` (1,119 → 1,141),
and proved on a flags-flipped scratch tree: **`OK qa_annotation_figures`**, against the same tree
reading `FAIL … 46` before the rows landed.

**#114's yield on this piece is ZERO of 22, and it is the second such piece and much the largest.**
Every one of the 22 is a property of a *reading* — byte counts, character counts, a byte offset, three
Unix seconds, two href counts, a filename fragment, two 404 body sizes — because this piece's subject
*is* a register's own apparatus. The 2026-12-07 China row was twelve of twelve; this is 22 of 22.

**A METHOD DEFECT WORTH MORE THAN THE NUMBER: a bill read off the gate's printed output understates
itself.** `qa_annotation_figures` caps its FAIL listing at **40 rows** (`:40` in the source) and prints
`… and 6 more`. Read through the printed list, this bill measured 40 occurrences in 22 tokens; read by
importing the module and calling `sweep()` over the scratch root, it is **46 in 22**. Six rows were
invisible, and two tokens looked English-only that are not. *#163 again, and in the most ordinary
place: an instrument's output is not its measurement. Measure a bill through the module, never through
the page it prints.*

## 4. Two defects in annotation prose, found by re-reading the registers

Cell 7 retook all three `mep.go.cr` registers. **All three answered 200**, and two of the three had
moved.

| register | bytes cited | bytes at cell 7 | Δ | characters cited | at cell 7 | Δ |
|---|---|---|---|---|---|---|
| the Estadísticas Educativas index | 234,017 | **233,999** | **−18** | 7,252 | **7,252** | 0 |
| the ministry front page | 151,980 | **152,468** | **+488** | 4,953 | **4,935** | −18 |
| the departmental page | 46,855 | **46,855** | **0** | 4,152 | **4,150** | −2 |

**DEFECT 1 — the stability claim was an overclaim, and this reading refutes it.** The annotation said,
in capitals, *THIS RESPONSE IS BYTE-LENGTH-STABLE AND NEVER BYTE-IDENTICAL*. It is byte-length-stable
across the **six seconds** it was measured over and not across a day: 233,999 bytes, eighteen fewer,
with the same fixed-width Cloudflare block present, its `t` decoding to **1796935172** and the block
now at offset **232,917** rather than 233,073. Repaired in both editions to say which window the
stability belongs to. **The reassuring half is the same reader returning exactly 7,252 characters out
of eighteen fewer bytes, so the eighteen bytes are markup and not prose** — which the repaired
annotation now says, with the measurement.

*This is ruling #172 confirmed by a third capture and then widened by it: the digest is a reading of
the request instant, and so, it turns out, is the length and the offset. #171's "quote the hour" repair
reaches none of the three.*

**DEFECT 2 — the 190 had no unit, and a figure offered to make another instrument legible must state
the method.** The annotation gave *190 hrefs of the form `/sites/default/files/YYYY-MM/`* expressly so
that an instrument returning 190 would be read correctly. At cell 7 that form counts **195
occurrences** and **191 distinct paths** against **188 downloads**, so 190 matches neither unit on any
reading taken since. The surplus is now enumerated: two main-menu PDFs, already named, **and one image,
`/sites/default/files/2024-03/microsoftteams-image-11_0.png`, which appears five times and is the whole
of the gap between 195 and 191**. Repaired in both editions with both units and the method named. *A
number offered so that another instrument's output is read correctly is a claim about that instrument's
method, and without the method stated it cannot be read at all.*

**And the piece's own central counts reproduced exactly on the later capture: 188 `title="Descargar"`
downloads and 188 `accordion__item` list items, by both of the routes the annotation names.** The
finding is unmoved; what moved is the apparatus around it.

## 5. An 18% blind spot in standing assertion 38, measured and NOT acted on

The gate reported `191` as English-only on a pair whose Arabic annotation prints it. The cause is
**licence (b) of ruling #114** — *a numeral touching a letter is an identifier* — and Arabic writes the
conjunction `و` and the preposition `بـ` **joined to the following word**, so an Arabic numeral that
opens a clause touches a letter by orthography. `م.quantities("و191 مسارًا")` returns `[]`;
`" 191 مسارًا"` returns `['191']`.

Measured over the whole approved corpus: **629 Arabic annotation quantities are swallowed that way
against 2,886 counted — 17.9% of the Arabic bill is invisible to assertion 38.** It is why this piece's
bill splits 13 both / 9 EN-only / **0 AR-only**, a shape no real asymmetry would produce.

**Not repaired tonight, by the founder directive: no served page is wrong, so this is not a DEFECT.**
Raised as a queue row. *#113's lesson meets its boundary — "find the boundary the artefact supplies"
holds, and the boundary a numeral's neighbours supply is a property of the SCRIPT. A test written in
Latin orthography is a test about Latin.*

## 6. The two other flip-sensitive gates

Both registers held **zero** rows for `mep.go.cr` when this cell began — the Brunei flip's first two red
gates waiting to happen, and invisible to a held piece by construction. Swept on the flipped scratch
tree:

- `qa_claim_registers --emit` → all three registers archived with snapshots; `--check` **CLEAN at 452
  cited registers**.
- `qa_citation_identity --emit` then `--check` → **CLEAN at 324 quotation-bearing registers.**

**And its emit printed 13 ABSENT tokens on these three registers against 23 found, every one of them
explainable, which is recorded here so that the next run does not read the list as misquotation.** Four
are method descriptions carrying placeholders rather than quotations — `li class=accordion__item`,
`title=Descargar <ext> <label>`, `href=/sites/default/files/YYYY-MM/` and the bare path form. Three are
URL paths on the front-page row. One is **this publication's own retracted sentence**, quoted in the
annotation precisely as the thing the first pass got wrong, and it is right that no register serves it.

**The remaining five are the interesting ones, and the piece is not wrong: they are five filenames —
`CENomina2026.xlsx`, `AprobadosAplazadosReprobados2022.xlsx`,
`InfraestructuraEscuelasColegios2022.xlsx`, `ProblemasSalud2022.xlsx` and
`AdecuacionesCurricularesEducTradicional2015.pdf` — and all five are present in the served bytes
EXACTLY ONCE EACH, checked at this desk against the cell-7 capture.** They read absent because
`qa_citation_identity` compares against extracted served *text*, and a filename that lives only inside
an `href` or a `title` attribute is not in the text layer at all. *The same shape as §5 one gate over:
an instrument's channel decides what it can see, and the silence of a text comparison about an attribute
is not evidence the attribute is missing — #163, twice in one cell on two different instruments.*

## 6b. A YAML DEFECT IN THE HELD FRONTMATTER THAT ONLY THIS CELL COULD FIND

**The first build with the pair in place failed outright** — `bad indentation of a mapping entry`,
`articles/…:19:3506` — and the cause had been sitting in the draft since cell 2 in **both** editions:
the annotation quotes the page's own download attribute as `title="Descargar ..."`, and a raw `"`
inside a double-quoted YAML scalar is not valid YAML. One scalar per edition, repaired by escaping
(`title=\"Descargar ...\"`), in the drafts and the placed copies alike. Build then exit 0.

**It is invisible to every cell before this one, and the reason is a parser.** `qa_pair_frontmatter`
reads frontmatter with regular expressions — deliberately, because it must see held pieces — and
`qa_annotation_figures`, `qa_claim_registers` and `qa_citation_identity` all read the same block the
same way. All four were CLEAN on this file for a day. **Only `astro build` parses the block as YAML,
and the build cannot see a piece until a cell places it in the collection.** *So cell 7 is this
pipeline's first YAML check, and that is a property of the architecture rather than of this draft: any
annotation that quotes a markup attribute is a held defect until the pair is placed.* Carried forward
as the cheap habit: an annotation that contains a `"` wants it escaped at the cell that writes it.

## 7. The flip's page-count bill, predicted as a DELTA and as a RACE

Derived from `web/src/lib/taxonomy.ts:109-114` before any build, the Hunan gate's method: `region` at
`n >= 1`, `topic` at `n >= 2 && n < total/2`, `country` at `n >= 2`. Tallied over the approved corpus
twice, with and without this piece:

- `region/latam-caribbean` 4 → 5 — **already served, no new page.**
- `topic/government-led programs` 55 → 56 — above the ceiling either way, **no page.**
- `topic/enrolment` 2 → 3 — **already served, no new page.**
- `country/costa-rica` 0 → 1 — **below the floor of 2, no page.**
- **`topic/statistics` 1 → 2 — CROSSES THE FLOOR. One new browse page per edition.**

**So the sitemap delta is +4 — two article pages and two browse pages — AND IT IS CONDITIONAL ON SHIP
ORDER, WHICH IS NEW.** `2026-12-08-argentina-190-days-three-hour-floors` is held and also carries
`statistics`. **Whichever of the two ships first pays the two browse pages; the second pays +2 and not
+4.** *A facet crossing is a race between held rows, so a cell-7 promise about a page count must name
the other rows that can win it. The Hunan gate proved the arithmetic is readable in advance; this one
finds that the arithmetic has an operand no single row owns.*

## 8. What cell 8 owes

1. **Re-take the rail sweep from disk on the day.** The five `related:` targets read +2 free at cell 2
   and the board has moved three times since. A cap is a property of the board on the day.
2. The flag in both editions in one commit, with the assets, after Edition 08 opens on **2026-12-14**.
3. Nothing else: the bill is paid and proved, both citation registers are swept, and the still and the
   card are tested.
