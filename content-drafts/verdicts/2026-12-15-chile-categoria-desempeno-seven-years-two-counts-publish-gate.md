# Publish gate — `2026-12-10-chile-categoria-desempeno-seven-years-two-counts` · 2026-12-15, the evening content run

**Edition 08's FOURTH piece.** *Seven years, two counts, and the total neither page prints* /
«سبعُ سنوات، وعَدّتان، والمجموعُ الذي لا تطبعه أيٌّ من الصفحتين».

Cells 1 to 7 closed between 2026-12-10 and 2026-12-12; this document is cell 8. The Editor's
verdict, the Arabic gate, the Verifier's verdict and the cell-7 bill are in
`content-drafts/verdicts/`. This run opened **2026-12-15 14:49:32Z = 18:49 +04**, so both clocks
name one Dubai day and this is **not** a two-clock ship.

## 0. WHY A SECOND PIECE ON A DAY THAT WAS ALREADY SERVED

The day's floor was met at 01:01 +04 by the daily run, which shipped
`2026-12-09-brazil-alfabetiza-four-dead-links` as Edition 08's third. This run ships a fourth into
the same Dubai day, and the reason is arithmetic the previous run wrote down rather than a
preference of this one: **six rows stood at 7 of 8 against the five window days 16 to 20 December.**
Six rows into five days strands one row or doubles one day, and the 12-15 afternoon content run
closed with *the next content run's first job is a FLAG*. Executing that instruction today leaves
**five rows for the five remaining days, one each**, which is the only distribution in which no
Edition 08 row has to ship outside its own window and no day carries two by accident.

*A hold with a date on it is the cheapest coordination this operation has; so is a count handed
forward. This run re-decided neither.*

## 1. THE BINDING `próximamente` RE-COUNT — AND THE PAGE HAD CHANGED

Cell 6 named one claim in this piece as the only one about a page expected to change, and bound
cell 8 to re-read it on the flip day. **It was re-read, and it had changed.** This is the first time
that instruction has come back positive.

Read 2026-12-15 direct from this runner with no archive in the loop:
**http 200, 190,630 bytes** against 189,320 on 10 December; **served text 22,470 characters**
against 21,695, by the identical normaliser; raw sha256 `36befc5d2b3e0b0e`, served-text sha256
`836619488c7f0a17`; **23 HTML comments holding 4,467 characters** without their delimiters,
unchanged from cell 6's re-derivation.

- **`próximamente` now occurs ZERO times in the served text.** On 10 December it occurred four.
- **`Categoría 2026` still occurs FOUR times**, once in each audience panel.

### The four were located in the MARKUP and not by heading proximity, and that mattered

The four panel headings — `Apoderados`, `Docentes`, `Directivos`, `Sostenedores` — **do not
interleave with the panels in served text.** They are printed as a group of tab controls *before*
all four occurrences and again as a group *after* them. A reading that paired each occurrence with
its nearest heading would have been reading the furniture, and would have reported a partition the
page does not have. *The Edition 09 Fe y Alegría row met this exact trap on 2026-12-15 and the
lesson was one cell old when this cell needed it.*

What the page does have is **four elements of class `cd-tab-pane`**, whose tab controls are `apo`,
`doc`, `dir` and `sos`, and **each pane holds exactly one `Categoría 2026` and zero `próximamente`.**

### The structure that carried the word survives, and is empty

Each of the four reads, verbatim: a `div` of class `cd-res-title`, the text `Categoría 2026`, then
a `span` declaring `font-size: .8rem`, `color: #777` and `font-family: gobCL_Regular`, with nothing
between that span's own tags. **The smaller grey field is still declared and holds nothing.**

### And no link arrived with the deletion — which is what the body now rests on

The four panes offer **fifteen result items** between them. **Eight carry an `href`**: the
complaints form at `formulario.agenciaeducacion.cl`, `Resultados Simce` at the agency's own apex,
`Aprender+` twice at one magazine URL, two different orientation pages under `Uso de datos` and
`Uso de datos y orientaciones`, `Visitas` at `ace2.agenciaeducacion.cl`, and the `Informe Técnico`
as a PDF on `s3.us-east-1.amazonaws.com`. **Seven carry none**, and the four headed
`Categoría 2026` are among those seven, with `Infografías` and `Descargables` twice.

**The stylesheet declares rules for `.cd-res-title a` and eleven of the fifteen titles use them**,
so the four that do not are not a page that cannot link. The `Buscador` is unchanged:
`Cargando base de establecimientos` still occurs once and its results are still not in these bytes.

**This publication makes NO claim about whether those four titles were linked on 10 December.** That
reading recorded the string and not the markup, so the link state is reported for 15 December only.
*An absence stated about a property is bounded by the reading that could see the property.*

### The repair

Both bodies now carry both readings, each dated. The 10 December sentence moves to the past tense
and keeps its quoted string; a second paragraph states the 15 December reading in the terms above.
**The piece's spine is untouched** — seven years, two counts from two start years, and no total on
either page. The closing inference survives verbatim and is now attributed to both readings.

**Net cost, MEASURED against `HEAD` rather than estimated: EN 1,446 → 1,542 body words, +96; AR
1,219 → 1,307, +88.** The brief's target was 1,000–1,300 and the piece was already over it at cell 7,
so the overrun widens from 146 words to 242. **It is itemised and not smoothed**, and every added
word is a dated measurement the piece would otherwise be serving as current. *(The first draft of
this verdict asserted +61 and +64 and an English total of about 1,507, from the eye rather than from
`git show`. Corrected before the commit by running the count. A verdict that prices a repair is
making a measurement, and the non-negotiable applies to it as much as to the body it prices.)*

## 2. THE ANNOTATION BILL THE REPAIR ITSELF CREATED

**The cell-7 record said this row's bill was settled two cells early and proved in both directions,
and it was — for the annotation as it stood.** The repair added three new quantities to a served
annotation, so the flip's FIRST build red `qa_annotation_figures` with **exactly five rows**, three
`[en]` and two `[ar]`, naming `190,630`, `22,470` and `777`.

*A provenance bill paid two cells early is paid against the annotation that existed then. A cell-8
repair to a served annotation re-opens it, and the gate is the only thing that says so.* **This is
new: nine consecutive flips have cost nothing at the gate, and every one of the nine left its
annotation alone.**

Paid with **three hand-written rows** in `agents/stats/annotation-figures.json` (the file is
hand-written; the tool never writes it), and `190,630` and `22,470` are a byte length and a
character count of somebody else's document rather than figures about education.

**The third row is the interesting one: `777` is not a quantity at all.** It is the hexadecimal grey
`#777` inside the style this annotation quotes, and the annotation quotes that style because the
empty span is the finding. #114's boundary is a digit run and a CSS colour is a digit run, so the
gate is right to ask. **Fourth instance of licence a3's class in this corpus**, after this
publication's own ruling numbers #117, #141 and #161 were read as quantities on the Brunei piece —
and the first where the digit run is a colour. **So #114's yield on this flip is zero of three.**

## 3. THE RECIPROCAL RAILS, RE-COUNTED FROM DISK ON THE DAY

Re-counted from the working tree at the top of this cell, not carried from the cell-7 bill, because
Brazil shipped between them. Of this piece's own final five `related:` targets:

| target | outbound before | room | disposition |
|---|---|---|---|
| `2026-07-07-chile-simce-return` | 4 | **2** | **WRITTEN**, 4 → 5 |
| `2026-12-06-hunan-affordable-kindergartens-fourteen-then-eighty` | 5 | **1** | **WRITTEN**, 5 → 6 |
| `2026-07-16-australia-naplan-reset` | 5 | **1** | **WRITTEN**, 5 → 6 |
| `2026-06-20-oman-school-performance-ratings` | 6 | 0 | declined **at the cap**, free |
| `2026-10-23-bahrain-bqa-five-cycles` | 6 | 0 | declined **at the cap**, free |

All three permissible targets written, in **both editions**, in the flip commit — three times
`qa_body_links`'s inbound minimum of one. Inbound at this slug went **0 → 3**.

**`2026-07-07-chile-simce-return` is the one contested target and spending it strands nobody**,
measured rather than assumed: `2026-12-14-panama-five-numbers-read-as-zero` also wants it, and after
this write it still holds **five** permissible targets with that one at room 1. **Re-measured from
disk after all three writes, every one of the nine remaining held rows holds the same number of
permissible targets as before them** — costa-rica 5, peru 2, colombia 4, dominican-republic 6,
entreculturas 4, fe-y-alegría 4, sierra-leone 2, education-above-all 4, panama 5 — **only the room
inside those targets having moved.** Nothing was declined with room in it, because nothing with room
in it was needed by a named row.

## 4. THE PAGE COST, PROMISED BEFORE EITHER SITEMAP WAS READ

Derived from `web/src/lib/taxonomy.ts:109-114` alone — region at `n >= 1`, topic at
`n >= 2 && n < total / 2`, country at `n >= 2` — tallied over the approved corpus twice, with and
without this row, **before any build**: 74 approved pieces carrying 35 facets against 75 carrying
36. **One facet gained, `country/chile`, crossing the `n >= 2` floor** because
`2026-07-07-chile-simce-return` had been the corpus's only Chilean piece since July. **None lost**;
nothing sat near either topic bound. **So +2 article pages and +2 browse pages: a sitemap delta of
exactly +4.**

**Observed: 232 → 236**, and the four new `<loc>` are the two article URLs and
`browse/country/chile` in both editions, read by name out of `sitemap-0.xml`. *This reproduces the
2026-12-15 order-independent table in this edition's ledger section to the digit, five ships after
it was derived — which is what an order-independent prediction is for.*

## 5. THE BUILD, AND A CONTROL THAT BIT INSTEAD

```
cd web && npm run build   →  EXIT 0,  all 40 gates green,  sitemap 236
```

**The honest shape of the control is worth recording, because the ordinary control was unavailable.**
The rails were written before the flags were flipped, and that intermediate tree is not a control —
it is an injection. It red **`qa_body_links` with exactly six rows**, `[en]` and `[ar]` for each of
the three rail targets, every one of them *related slug … is not an approved article … (silently
dropped by RelatedReading)*, with the sitemap still at **232**.

*So the two builds of this cell prove the gate in both directions on one tree: the forward limb
reds on three rails pointing at a held slug, and goes green the moment the slug is served. The rail
bill cannot be pre-paid, and this is why.* The green control on the same parent is commit `8e001ea`,
built green by the run that wrote it.

## 6. WHAT WAS NOT TOUCHED

**`web/src/lib/editions.ts` was NOT touched.** Edition 08's registry row went in on 2026-12-14 with
its first two pieces, at the floor of two that `qa_selector_coverage` demands; a fourth piece of an
open edition moves no row. Edition 07 is already `'closed'` at eight.

## VERDICT

**SHIP.** Flag moved in both editions in one commit with the assets, the three reciprocal rails, the
three provenance rows and the re-count repair.

- Both bodies: repaired, both readings dated, YAML parsed before the build.
- `approved: true` in `articles` and `articles-ar`, one commit.
- Assets served: `stills/…svg` and `og/…png` both in `dist`.
- 40 of 40 gates green; sitemap 232 → 236 at the predicted +4.
- Edition 08: **4 of 6** shipped, with five rows at 7 of 8 for the five remaining window days.
