# Cell 7 — hero still, share card, pair placed, flip bill measured AND PAID

**`2026-12-10-chile-categoria-desempeno-seven-years-two-counts`** · Edition 08, row 4 · Designer and Web
Developer, **2026-12-10 (Asia/Dubai), EVENING content run.**

**The row stands at 7 of 8 and owes nothing but its flag, which may not move before Monday 2026-12-14.**

---

## 1. The frontmatter diff, done by parsing rather than by reading

All ten twin fields match (`date`, `country`, `region`, `level`, `themes`, `type`, `edition`, `related`,
`contains_composites`, `approved`). The cross-link pair is reciprocal and both halves equal the slug
(`arabicVersion` / `englishVersion`). **The two source URLs are identical and in the same order.** `title`
and `dek` differ, as they must: EN `title 58/100 · dek 191/200`, AR `title 62/100 · dek 166/200`.
`web/src/lib/i18n-geo.ts` already carried `Chile: 'تشيلي'`, so **this row owed no controlled-vocabulary
entry** — the first Edition 08 row of which that is true.

**The served bodies are EN 1,443 words and AR 1,181 — equal to the drafts' own recorded figures to the
word**, because the placement extracted the published segment and nothing else, and **the HAND-OFF section
was dropped at placement** rather than carried into the collection. *The Iraq lesson: a draft's hand-off
is not served, so a bill measured against the draft FILE understates itself. The operand here is the
served body.*

## 2. The hero still — two lines, one scale, one origin, and no ceiling

`web/public/stills/2026-12-10-chile-categoria-desempeno-seven-years-two-counts.svg`, 3,711 bytes.

The piece's finding is three-part — seven years, two counts, and a total neither page prints — so the
drawing is three-part in the same order:

| element | geometry | what it is |
|---|---|---|
| one ink baseline | y = 520, x 150 → 1050, length **900** | ten years at **90 pixels to the year** |
| four ink ticks, 14 tall | x = 150, 240, 420, 1050 | the four years 2016, 2017, 2019, 2026; gaps **90, 180, 630** |
| **one orange overdraw** | y = 520, x 420 → 1050, length **630**, weight 3.2 over the baseline's 2 | **the seven years**, which is seven times the first gap and seven tenths of the whole baseline |
| upper ink line, weight 2.4 | (150, 140.2) (420, 314.2) (1050, 389.2) | básica in Insuficiente: heights **379.8, 205.8, 130.8** |
| lower ink line, weight 2.4 | (240, 317.2) (420, 418.6) (1050, 446.2) | media in Insuficiente: heights **202.8, 101.4, 73.8** |
| two faint hairlines | from each line's first point down to y = 520 | the two **different start years** measured against one origin |
| six ink discs, r = 5 | on the six vertices | the six published counts |

**Every mark in the drawing is one of the piece's own verified counts at one common scale**, and the scale
is the thing worth recording: at **six tenths of a pixel to the establishment**, `(520 − y) / 0.6` returns
**633, 343, 218, 338, 169, 123** — the register's six figures, exactly, with no rounding. **And 0.6 is the
ONLY scale in 0.001 to 2.000 that decodes all six vertices to those counts**, so the drawing's scale is
recoverable from the drawing plus the piece and could not have been anything else.

**The drawing's own proportions ARE the agency's two percentages.** The upper line gives up **249 of its
379.8 pixels**, which is 65.56 per cent against the register's *una disminución de un 65,6%*; the lower
gives up **129 of 202.8**, which is 63.61 per cent against *un 63,6%*. A reader with a ruler recovers both
reported falls from the ink.

**AND THE ABSENCE IS DRAWN BY BEING ABSENT, WHICH IS THE ONE THING THIS STILL DOES THAT NO OTHER IN THE
CORPUS DOES.** There is no rule along the top, no left axis, and nothing above the highest point but the
five-pixel radius of the disc that marks it. That is the piece's central negative made geometric: **a
height cannot be read as a proportion without a ceiling, and neither of the two documents prints one.**
The check confirms it structurally — only two horizontal lines exist in the file and both are the baseline;
and **every vertical line's top end is exactly a polyline vertex**, which is the precise statement that
none of them is an axis.

**EVERY CLAIM IN THE `<desc>`, THE `aria-label` AND BOTH `hero.alt` FIELDS WAS CHECKED AGAINST THE FILE'S
OWN COORDINATES BY SCRIPT AFTER THE FILE WAS WRITTEN — FORTY-THREE CHECKS.** The first run returned
**41 of 43**, and the two failures were worth more than the forty-one passes:

- **One was a real prose defect.** The `<desc>` said *no mark of any kind above the highest point*, and the
  disc that marks the highest point extends five pixels above it. **False by the radius of the thing doing
  the marking.** Repaired to name the radius; the drawing was not touched.
- **The other was my own instrument overreaching.** It asserted *no vertical line reaching the top of the
  drawing*, which the drop hairline at x = 150 satisfies only by starting at a data point. The claim was
  restated as the thing that is actually true and actually distinguishing — every vertical's top end is a
  vertex — and it passes.

**43 of 43 after both repairs.** *This is the sixth asset-prose defect in ten days and the FIRST caught by a
check written before the prose was committed rather than at the next cell. The class is now closed by
construction for any still drawn this way: the file's coordinates are the only vocabulary the prose may
use.*

**A SECOND CHECK WENT THE OTHER WAY — every numeral and number-word in all four asset-prose artefacts was
extracted and resolved against the file's coordinate set: 81 of 81.** Seventy-seven resolve directly, one
is *nine hundred* = 900, and the last is the scale 0.6, which the file alone cannot supply because it is the
bridge between the drawing and the piece — so it was verified the other way and uniquely, as above.
**Four flags in the first run were my matcher reading `nine` inside `ninety`, `forty-nine`, `seventy-nine`
and `twenty-nine`**, and the printed summary of that run asserted they were all inside *nine hundred*,
which the check's own next line contradicted. *An instrument's noise is not evidence of presence either,
and a summary of a check is not the check.*

**And the counts themselves are deliberately NOT in the asset prose.** `633`, `343`, `218`, `338`, `169`,
`123`, `65,6` and `63,6` appear in none of the four artefacts, checked by string. The prose describes
geometry; the geometry decodes to the counts. *An asset's description is written at cell 7 and cannot carry
a fact it is not the operand of.*

**The raster share card** is `web/public/og/2026-12-10-chile-categoria-desempeno-seven-years-two-counts.png`,
**1200 × 600, 3,302 bytes**, rendered from the still by `web/scripts/make-og-card.mjs` with its dimensions
read back out of the PNG header rather than assumed.

## 3. The pair placed, HELD, and proved to contribute no bytes

Both files are in the collection with `approved: false` and a `hero:` block carrying `src`, `alt` and
`caption` (`سكون · The Still · Chile` / `سكون · الصورة الثابتة · تشيلي` — the dominant recent form in this
corpus, counted at ten uses against six and four for the alternatives).

**Control — the held build:** `npm run build` **exit 0**, all twelve build-job gates green and all forty
assertions, **`qa_held_assets` CLEAN at 8 held slugs and 67 approved**, `qa_pair_frontmatter` CLEAN at 75
pairs, sitemap **212** URLs — *unchanged from before the pair was placed.* Chilean bytes in `dist`:
**0 pages, 0 stills, 0 og cards**, with both assets present on disk under `public/`, which is standing
assertion 12's requirement in both directions.

## 4. The flip bill: MEASURED, PAID, AND PROVED, in that order

**Measured** by importing `qa_annotation_figures` and replacing only its `read_corpus`, so the two readings
cannot disagree about method:

| | approved corpus today | with this held pair flipped | this piece |
|---|---|---|---|
| documents | 134 | 136 | **+2** |
| annotation quantities | 6,173 | 6,347 | **+174** |

Of the 174, **37 distinct tokens are in the piece's own body** and **27 owe provenance**, with **zero**
already in the register.

**Paid**, as 27 hand-written rows in `agents/stats/annotation-figures.json` (1,084 → 1,111 entries), each
located in its own annotation first by parsing, never by memory:

| class | tokens | n |
|---|---|---|
| **figures about education** | 25,1 · 54,3 · 20,6 · 64,2 · 19,8 · 278.000 | **6** |
| arithmetic expressions read as ranges by #114's boundary | 633-218 · 338-123 | 2 |
| byte lengths of somebody else's documents | 128,293 · 128,263 · 128,283 · 189,320 · 4,755 · 4,628 · 3,824 · 649 | 8 |
| character counts this desk extracted | 9,485 · 21,695 · 4,467 · 3,795 · 127 | 5 |
| per-request identifiers, not quantities at all | 610126199 · 3953935167 · 9320 | 3 |
| counts of markup elements | 14 | 1 |
| HTTP status codes | 200 | 1 |
| this desk's own method figure | 100.0 | 1 |

**SIX OF THE TWENTY-SEVEN ARE FIGURES ABOUT EDUCATION, WHICH IS THE HIGHEST SHARE THIS OPERATION HAS
MEASURED — 22.2 per cent against a running yield of roughly one row in nine.** The cause is not thrift and
not luck: **five of the six are the register's own percentages written with a COMMA decimal**, so the body
prints `25.1` and the annotation prints `25,1`, and #114's boundary reads two different strings for one
figure. *The yield is a property of NOTATION here, not of subject — and the sharpest line in the bill is
the one that proves it: the first member of the media triple is `16`, which carries no comma, is identical
in both notations, and is therefore NOT in this register at all. One triple, three figures, two of them
untraced and one not, decided entirely by whether the number happened to have a decimal.*

**The sixth is the one real untraced education figure**, *más de 278.000 estudiantes de 2° básico* — and its
point is a Spanish **thousands** separator, so the token is two hundred and seventy-eight thousand pupils
and not two hundred and seventy-eight. It is **quoted and not used**: no sentence in either body rests on
it, because the pupil total belongs to the reading-fluency instrument and not to the categories.

**Proved** on a flags-flipped scratch tree:

| gate | flipped tree, BEFORE the emits | flipped tree, AFTER | real tree, pair held |
|---|---|---|---|
| `qa_annotation_figures` | **exit 0** | exit 0 | exit 0 |
| `qa_claim_registers --check` | exit **1**, two URLs uncovered | **exit 0**, 450 registers | exit 0, 448 |
| `qa_citation_identity --check` | exit **1**, two URLs uncovered | **exit 0**, 322 registers | exit 0, 320 |

The two initial reds are the structural blindness a flip always meets — a register keyed to the approved
corpus cannot hold an observation about a piece that is not in it — and the network `--emit` halves are
blind to a held piece in exactly the same way, so both were run **from the flipped tree** and the resulting
registers copied back. **All three gates now exit 0 in BOTH directions**, which is the whole bill settled
two cells before it falls due.

**And the two register figures are recorded as DELTAS and not as absolutes, applying the 2026-12-09 China
lesson rather than repeating it:** this piece adds **+2** rows to each register. The absolutes 450 and 322
are predictions about every other run's work as well as this one's, and under a directive that ships daily
they go stale at the speed of the cadence. **The deltas are properties of the piece.**

## 5. AND THE ARCHIVE SAYS SOMETHING THIS EDITION HAS NOT HEARD BEFORE: BOTH OF THIS PIECE'S REGISTERS ARE LIVE-ONLY

`qa_claim_registers --emit`, run from the flipped tree, wrote both Chilean registers into the register at
479 rows — and **both came back `archived: false`, `archive_note: "no snapshot"`, `origin: 200`, state
`live-only`.**

**Neither is walled.** Both answer this runner at 200; the archive simply holds nothing. And the host is not
the problem — **three other `agenciaeducacion.cl` URLs in the same register ARE archived**, including
`/simce/` at a 2026-07-12 snapshot, so this is two documents without snapshots on a host that has them.

*The Jamaica row two days ago recorded all five of its registers holding a dated snapshot and called that
the property #111 exists to assert. This row is that measurement's opposite number, and the honest reading
is narrower than alarming: **the news item is ONE DAY OLD**, and a page published on 9 December has had one
day to be crawled. The register page has no such excuse.* **What it means for cell 8 is concrete and is
written here so the publish gate does not have to rediscover it: every figure in this piece rests on a
document that no third party can currently re-open, so the piece's own byte counts, character counts and
digests are not decoration — they are the only durable record of what these two pages said on 10 December
2026.** That is the argument for the eleven measurement tokens in the bill above, and it is the reason this
cell declined to thin them.

## 6. What cell 8 owes, and what it no longer owes

**No longer owed:** the annotation bill (paid, 27 rows, proved OK on a flipped tree); the
controlled-vocabulary entry (`Chile` was already in the display map); the asset prose (43 of 43 and 81 of 81).

**Still owed at cell 8:**

1. **The flag**, in both editions, in one commit with the assets — not before Monday 2026-12-14.
2. **The reciprocal rails.** The cap is six and `qa_body_links`'s inbound limb fails any approved piece with
   `inbound == 0`, so **at least one must be written in the flip commit.** This row's targets must be
   re-counted from disk in the flip commit's own tree, because two Edition 08 rows have shipped since the
   arithmetic was last taken and **a rail bill is the one flip cost that cannot be pre-paid.**
3. **The binding `próximamente` re-count**, named by cell 6: the body states that the per-school page reads
   `Categoría 2026 *próximamente` in **all four** of its audience panels, and that count must be re-read on
   the flip day, because it is the one claim in the piece about a page that is expected to change.
4. **Nothing in `web/src/lib/editions.ts`.** Edition 08 opens on 2026-12-14 and its registry row is the
   FIRST ship of that edition's business, not this cell's.

---

## 7. The identity gate's own reading of the two pages, and three absences adjudicated

`qa_citation_identity --emit`, run from the flipped tree, read both registers in full. **The news item came
back `state: confirmed` — all 26 identity tokens found in its served bytes**, so every quotation this piece
attributes to the 9 December news item reproduces at the origin. The register page came back
**`state: partial`, 24 tokens with THREE absences, and not one of the three is a quotation defect:**

1. **`== CRONOGRAMA (oculto temporalmente) ==`** — absent because the gate reads SERVED TEXT and this string
   lives inside an HTML comment, which the extractor strips by design. **The piece says so itself**: that
   comment is the 3,795-character block the body reports as hidden. *An instrument's silence about a
   property it does not extract is not evidence the property is absent — #163, and here the piece and the
   gate are describing the same bytes from opposite sides of one convention.*
2. **`Sistema de Aseguramiento de la Calidad`** — absent from the register page, and **that absence is the
   piece's own finding, already written into the annotation before the gate ran.** The two pages expand SAC
   differently, and the captures settle it by count: the register page carries *Sistema de Aseguramiento de
   Calidad* once and *de la Calidad* **zero** times, while the news item carries *de la Calidad* **five**
   times and *de Calidad* zero. Source 2's annotation records both forms precisely because they disagree —
   **so the gate read the news item's wording, quoted inside the register's annotation for comparison, as a
   claim about the register.** *An annotation that documents a discrepancy between two registers must quote
   the other register's words, and a per-URL identity gate attributes every quoted span in an annotation to
   that annotation's own URL. The gate is right about the bytes and wrong about whose claim it is.*
3. **This desk's own English prose**, *The question this answers is quoted too, because it carries its own
   span of years* — which carries no quotation marks at all in the file. The gate's quote-pairer joined the
   closing `'` of one Spanish quotation to the opening `'` of the next across it. **Its Arabic counterpart
   was flagged as `script-mismatch`**, which is #86's second clause doing exactly what it says.

**A THROWAWAY RE-CHECK OF MY OWN WAS WRITTEN, RAN WORSE THAN THE GATE, AND IS RECORDED AS THE DEFECT IT
WAS.** It reported 1 of 36 body spans and 6 of 35 annotation spans unmatched, and then 8 folded Spanish
diacritics — **and every one of the fifteen was an artefact of the instrument.** The span misses are the same
apostrophe parity bug: `Cortez's` and `one category's` shift the quote count by one, after which the pairer
reads prose as quotation. The eight diacritic flags are worse, because they are a different error: three
(`desempeno`, `categoria`, `region`) are the piece's own ASCII **slug** and a frontmatter **field name**,
where an accent would be a defect; the other five (`Desarrollo`, `como`, `esta`, `este`, `inicio`) are
correctly-spelled Spanish words being matched against **different lexemes** that happen to carry an accent —
*desarrolló* is not *Desarrollo*, and *cómo* is not *como*. **A fold check that cannot tell an unaccented
word from a different word reports the language's own grammar as a defect.** *This is the third instrument
blind spot of the day and the second that manufactured findings rather than missing them. The gate that
already existed answered the question better than the one I wrote in five minutes, and the lesson is the
cheaper half of #163: before building an instrument, read what the built one already says.*
