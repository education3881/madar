# Verification verdict — `2026-12-11-dominican-republic-three-sittings-two-years-no-aplica`

**Cell 6. Verifier. 2026-12-11 (Asia/Dubai), by the EVENING content run.**
Result: **FAIL WITH ITEMS — four items, three of them substantive. All four repaired in-run, in both
editions. The row moves to 7 of 8.**

**The structural point first, because the Editor wrote it into cell 3 before cells 4, 5 and 7 existed and
it is the reason this cell exists on this row.** Cells 1, 2, 3, 4, 5 and 7 were one hand's work on one
morning. This cell is the only structural independence the piece will ever get, and it was spent on the
piece's own central quoted sentence, which is where it should have been spent. **Three of the four items
were invisible to every cell before it, and two of the three were invisible for the same reason: the
instrument that cleared them normalises the register's markup before comparing.**

Drafter ≠ verifier is satisfied structurally: a different run, a second desk, a different user agent
(`Madar-Verifier/1.0`), every register re-fetched from scratch rather than read out of the morning's
record.

---

## The four items

### Item 1 — FAIL. Row B, quotation. The piece's central quoted requirement is a splice, and so is one more.

Two of the ten spans the first source entry declares **verbatim** occur **zero times** in the served
bytes:

| declared span | served as |
|---|---|
| `Conocer: Convocatoria de Pruebas Nacionales. Año Escolar.` | `<p>Conocer:</p> <ul> <li>Convocatoria de Pruebas Nacionales.</li> <li>Año Escolar.</li> </ul>` |
| `colocar las informaciones correspondientes a: Año Escolar. Convocatoria de Pruebas Nacionales` | `...correspondientes a:</p> <ul> <li>Año Escolar.</li> <li>Convocatoria de Pruebas Nacionales</li> <li>Código de Estudiante (Numero de Registro Estudiantel (RNE))</li> </ul>` |

Tested as literal substrings of this desk's own fetch of the service page (82,503 bytes): **ABSENT, both.**
Tested against the **same bytes with tags stripped and whitespace collapsed: PRESENT, both.** Every one of
the other eight spans is present as declared.

The first of the two is the piece's **blockquote** — the sentence the title, the dek and the whole frame
rest on. The second silently drops the list's **third** item, which the body then recovers outside the
quotation marks.

**And the instrument that was silent is the one this piece's own finding indicts.** The piece reports, as a
measurement, that the news index's headlines live in `title` attributes and `href` slugs, *"so a
tag-stripping reader sees none of them... a reading of this page that reported no dated items would be a
measurement of the reader."* The same reader fails in the opposite direction at the same time: it deletes
a `</p><ul><li>` boundary and **manufactures a sentence the register never served.** One instrument, two
opposite errors, both inside one piece — one of them found, published and credited as the finding; the
other unnoticed, inside the piece's own quotation marks, in the one span the title depends on.

*A normalising reader under-reports what markup carries and over-reports what markup separates. Both
errors are #163's family, and a piece that has already published the first is not thereby protected from
the second.*

**Repaired in both editions:** both quotations now carry the register's own structure — a lead-in and its
list items, quoted per element. The blockquote is a lead-in plus a two-item list; the procedure sentence
names its three list items in the register's order. The declared span list in both annotations is restated
per element, the dropped third item is named with the register's own folded `Numero` and misspelled
`Estudiantel` attributed to the register, and a method sentence in each annotation states that the two
concatenations occur zero times in the bytes and only in a tag-stripped reading. **Re-tested after repair:
55 Spanish spans across both bodies, 0 absent from the served bytes.**

**CANDIDATE RULING, recorded and deliberately NOT filed** (this run is a content run and files no
rulings): *a quotation assembled across an element boundary is not a quotation, and the reader that
clears it is the same reader that under-counts attribute-borne text. Where a register serves a lead-in and
a list, the quotation keeps the structure or the boundary moves.* Handed to the daily or weekly run.

### Item 2 — FAIL. Row A, register. The comment feed duplicates its own rows, and the piece's reader count inherits it.

The service page's comment feed serves **thirteen rows** which collapse to **seven** distinct
combinations of name, date and text — measured at this desk by extracting each row's three fields and
counting distinct triples. Some rows are served two or three times over.

So the three `convocatoria` occurrences in the feed are **two comments by two commenters**, the
09-12-2026 one served **twice, character for character**:

| x | name position | date | text |
|---|---|---|---|
| 1 | *(a reader's name, withheld)* | 10-12-2026 | `Quiero saber el resultado de la tercera convocatoria` |
| **2** | *(a reader's name, withheld)* | 09-12-2026 | `gracias por los resultados, aunuqe pase por poco la 3ra convocatoria por 1 punto.` |

The body said *"The other three were written by readers... **Two more**, both dated 9 December 2026, say
the same thing in the past tense... **Both** are quoted as the page serves them."* A reader finishes that
paragraph believing three people asked. **Two did.**

**The occurrence count of five is correct and survives** — it is carefully framed as occurrences in served
bytes throughout, and it was re-confirmed here by location. What failed is the characterisation beside it.
*This is the piece's own 12-02 GCC lesson met on a comment feed: a frequency claim needs its population
separated from its furniture before it is a claim at all — and here the furniture is the register's own row
duplication.*

**Repaired in both editions:** both bodies now carry the thirteen-to-seven measurement, say that three
occurrences are not three readers, give the count as **two readers**, and name the duplicate as the source
of the third occurrence. Both annotations carry the measurement and its method. The annotation also now
records that the feed carries 08-12-2026 rows, so the three dates it prints on this reading are the 8th,
9th and 10th.

**The same test was then run on the news index, because one register duplicating in one component is not
evidence either way about another.** It does **not** duplicate: **ten distinct article `href`s** on page
one. The two-items-each on the 3rd, 7th and 10th are genuinely distinct articles sharing a date, and the
piece's *ten items on seven dates* is correct. *The check that found item 2 is the check that cleared this
one.*

### Item 3 — FAIL. The English annotation did not source a figure the English body prints.

Both bodies print *"218 bytes shorter than its second."* The **Arabic** front-page annotation carries the
third reading — 94,669 bytes, 218 fewer than the second, both zeros unchanged across all three. The
**English** front-page annotation named only two readings, 94,520 and 94,887, a +367 delta. So the English
body's 218 had **no provenance in the English served channel**, while the Arabic's had.

#42's class in mirror image, and the reason no cell caught it is exact: **the Arabic Editor's figure-parity
limb compares in one direction.** It asks what the English carries that the Arabic lacks. Run symmetrically
here, the Arabic frontmatter carried **exactly two** ASCII tokens the English did not — `218` and `94,669`
— the two halves of one missing reading. *A parity limb that runs one way is not a parity limb; and the
edition it under-serves is whichever one was composed second.*

**Repaired:** the third reading is in the English annotation. **Re-run symmetrically after repair: zero
AR-only figures in either channel, zero EN-only figures in the body.**

### Item 4 — NIT. A digest quoted as a digest that is sixteen of its sixty-four characters.

The `getConvocatoria` entry lists the five body digests that are the piece's own strongest control. Four
are full 64-character sha256; the fifth, the six-year `Cuarta` group, read `18b142a202318008`. The prefix
is correct. The full value, measured here, is
`18b142a2023180088c8edd4c9476f4e4a978b4733e0ee305b2d6d242bbd50a35`. *A truncation in a list of full-length
siblings reads as the value and is not it — and it sat in the one entry the piece names as its only
internal control.* **Repaired in both editions.**

---

## What was confirmed, and by what second route

**Every load-bearing figure in this piece was confirmed twice by different routes (#27): the drafter's
served-text read at compose, and this desk's independent re-fetch below.** An error would have had to
survive both.

### The enumeration — the finding's spine, re-run at a second desk

The Editor's first owed item, and the reason it was owed: the morning ran the 35 calls twice and both runs
were its own.

| claim | this desk |
|---|---|
| `getPeriodosEscolares` → 1,401 bytes, sha256 `6c1f66ae…8057` | **identical, both** |
| 35 objects, `Codigo` == year, consecutive 1992–2026, none missing | **35, true, true, none** — asserted against the full range, not read off the ends |
| all 35 `getConvocatoria` calls answer 200 | **35 of 35** |
| 24 periods list three, `1 Primera / 2 Segunda / 3 Tercera` | **24**, and the 24 years are the annotation's exact set |
| 6 list four, the same three plus `4 Cuarta` | **6** — 2000, 2005, 2006, 2007, 2008, 2016 |
| 2 list four whose fourth is `5 Quinta` with **no** `Cuarta`, sequence 1, 2, 3, 5 | **2** — 2009 and 2010 |
| 1 lists five, `1`–`5` | **1** — 1999 |
| 2 list exactly one option, `0 No Aplica` | **2** — 2020 and 2021 |
| 24 + 6 + 2 + 1 + 2 = 35, the period list's own count | **35** |
| the 35 answers collapse to exactly **five** distinct bodies | **five**, and **all four full digests and all five byte lengths identical** |

**The grouping is the arrangement, and it reproduced at a second desk with a different user agent hours
later. This is the strongest control this edition has produced on a JSON channel.**

### The absences, recounted (the Editor's second owed item)

| | `convocatoria` | `Pruebas Nacionales` |
|---|---|---|
| front page | **0** | **0** |
| news index | **0** | **0** |
| service page | **5** | **14** |

All four zeros reproduced. *The one claim in the piece shaped like an absence, re-measured rather than
re-quoted.*

### The five-way split, by location (the Editor's third owed item)

Re-read by **locating each of the five occurrences** rather than totalling, in this desk's own bytes:

- **1** at char 40181 — the ministry's prose, under `Requerimientos del servicio:` → `Conocer:`
- **2** at char 40816 — the ministry's prose, inside the procedure
- **3** at char 47680 — a `post-description` block, `10-12-2026`
- **4** at char 57317 and **5** at char 58446 — `post-description` blocks, both `09-12-2026`, **and these
  two are the duplicated row of item 2 above**

Two ministry, three feed. **Confirmed — and the location read is what produced item 2. Totalling would
have cleared it.**

### Diacritics and reader identifiers (the Editor's fourth and fifth owed items)

**Diacritics: CLEAN.** Both editions carry `Educación`, `Año Escolar`, `Número`, `días al año`,
`en línea`, `Clic aquí`, `Conclusión`, `código`; no ASCII-folded form of any Spanish word this piece uses
appears in either. The cell-2 repair held. Note accepted and recorded: `drpTipoEstudios`'s one option is
served as the entity `Conclusi&#243;n de Estudios Medio` and the annotation quotes its **text**,
`Conclusión de Estudios Medio`, which is the served character and not a folding.

**Reader identifiers: CLEAN, and cleaner than the promise.** The annotation undertakes only to withhold
the alphanumeric string in the name position. Searched across both editions **and every working artefact of
this row**: that string occurs **0** times — and so does **every other commenter's name**, all seven of
them. Nothing from the name position of that feed is anywhere in this operation's files.

### The rest of the register, each re-fetched here

- Three registers **byte-identical by full sha256 at this desk**: `/Scripts/Inicio/Index.js` 5,945 /
  `ec75cc7c…d78e`; `/bundles/Utility` 7,198 / `0251f93d…a380c`; the form page 26,076 / `2ec56a91…6611`.
- `Index.js` **lines 25 and 26** verbatim as quoted, including both Spanish comments, **at those line
  numbers**.
- Each `JsonCalls` path occurs **exactly once** in the bundle. `window.location.origin` occurs **twice in
  the form page and zero times in the bundle** — **the cell-7 repair that moved that entry is confirmed
  correct from the other side.** `find(':selected')` carries the register's own single quotes.
- The four selects **by element**: `drpPeriodoEscolar` **0**, `drpConvocatorias` **0**, `drpTipoEstudios`
  **1**, `drpPeriodoEscolarProvisional` **1** with `value="2020"`, `PERIODO 2020`. The two empty selects
  are stated as filled at load and not reported as an absence — the guardrail is in the sentence (#19).
- `http://certificado.ministeriodeeducacion.gob.do` → **301, `Content-Length: 0`**, `Location:` the https
  form. Exactly as cited.
- News index: pager's last two numbers **427 428**; **ten distinct hrefs**; the ten dates, **seven
  distinct**, two each on the 3rd, 7th and 10th; **all seven weekdays correct against the calendar**
  (row C) — 1 Tue, 3 Thu, 5 Sat, 6 Sun, 7 Mon, 9 Wed, 10 Thu.
- `De Camps` **3** times, and the three items are an **editorial council** (`Consejo Editorial Educativo
  celebra primera reunión ordinaria`), a **reforestation day** and a **Christmas lunch** — every
  characterisation exact (row D). The cell-3 correction from four to three is confirmed. The body names no
  official; the surname appears in the annotation only, as the token that was counted.

### #172, reproduced and strengthened

The piece says a digest of the three Laravel/Cloudflare pages is a reading of a request. **Re-read six
times at this desk: six distinct sha256 digests and ONE length, 94,520 bytes every time.** The
digest claim is confirmed independently and more strongly than the piece makes it. The **length** claim —
*367 longer, then 218 shorter* — is a report of three specific readings and is **not reproducible here**,
which is what the service-page annotation already says in its own words: a byte length is reported as a
property of the fetch. **Both annotations now carry the six-reading control and say the three lengths are
three readings and not a trend.** A bare `curl/8.5.0` user agent is served a 4,940-byte challenge instead;
any browser-shaped agent gets the document.

### Row I — asset prose, re-derived from the SVG and not from the brief

| predicate in `<desc>` and both `hero.alt` | the file |
|---|---|
| 35 slots in one row, evenly spaced 28 px | **35 distinct x, pitch exactly 28.0, no other spacing** |
| strokes of equal length | **111 strokes, every one horizontal, every one 20.0 long** |
| one common baseline, equal intervals of 40 px | **y ∈ {280, 320, 360, 400, 440}, spacing exactly 40.0** |
| most slots hold three | **24 of 35** |
| eight hold four | **8** |
| in two of the eight the fourth stands two intervals above the third, leaving a hole | **ordinals 18 and 19, levels 4, 2, 1, 0** |
| one slot, **the eighth from the left**, holds five, and is the only one | **ordinal 8, five strokes, unique** |
| its top is level with the two holed stacks' tops, so **three** stacks reach the highest row and **only one** is full | **3 stacks at y = 280 — ordinals 8, 18, 19 — and only ordinal 8 has no gap** |
| two adjacent slots near the right hold one stroke each, on the baseline, in orange; the only orange marks; nothing above either | **ordinals 29 and 30, adjacent, y = 440, both `#d94f2a`, and the file holds exactly 2 orange strokes** |
| every other stroke is ink | **109 of 111 are `#0e1b2c`** |
| nothing labelled, no numerals | **zero `<text>` elements** |

**And the mapping to the register is exact**: ordinal 8 = 1999 (five), ordinals 18 and 19 = 2009 and 2010
(the holed stacks), ordinals 29 and 30 = 2020 and 2021 (`No Aplica`), and the eight four-stacks are
ordinals 9, 14, 15, 16, 17, 18, 19, 25 = 2000, 2005, 2006, 2007, 2008, 2009, 2010, 2016 — the register's
set, with no member added and none dropped. **Row I: PASS, including the cell-7 repair that put the
three-stacks-reach-the-top measurement into the prose.** The drawing was not touched.

### Structural checks

- **Flag state (#18): `approved: false` in both editions.** The hold is intact. No `approved: true` exists
  for this slug anywhere outside the build path.
- **Deks:** 196 EN and 175 AR code points, both under 200.
- **`related:` resolution:** all six targets exist and are `approved: true` in **both** editions —
  `2026-05-28-kuwait-ccet-arabic-tests`, `2026-09-19-egypt-baccalaureate-published-first`,
  `2026-12-05-china-pisa-2025-three-scores-three-systems`, `2026-11-12-england-ofsted-exempt-cohort`,
  `2026-07-07-lebanon-crisis-schooling`, `2026-06-19-philippines-mtb-mle-reversal`.
- **Assets on disk:** still 13,125 bytes, og card present.
- **`qa_pair_frontmatter`: CLEAN.** **`npm run build`: exit 0**, 40 of 40, after the repairs.

---

## Verdict

**FAIL WITH ITEMS, four items, all four repaired in-run in both editions. Cell 6 is CLOSED and the row
stands at 7 of 8, owing nothing but its flag.**

**It may not ship before Monday 2026-12-14**; its day is 2026-12-20, the one day Edition 08's six other
rows leave bare.

**What cell 8 still owes is unchanged by this cell and is restated so it is not re-derived:** the flag in
both editions in one commit with its assets; the reciprocal rails **re-counted from disk on the day**,
because a rail cap is a property of the board on the day and five rows ship between now and then; and the
forward edges derived from this piece's **own final `related:`** rather than from cell 1's list (the
2026-11-27 amendment). Cell 1 priced six rails and refused three targets there; `2026-12-10-costa-rica-twenty-two-series-seven-last-years`
was left five permissible targets by that pricing and that arithmetic is **a cell-1 reading, not a
cell-8 one**.

## The repairs were re-priced rather than assumed, and the first attempt to price them was wrong

**The cell-7 bill was declared paid and proved, and a repair cell that edits annotations can make that
statement stale. So it was re-measured, on a flipped worktree, after the repairs.**

The first attempt to price them was a hand count of digit runs in the frontmatter, and it read **+75
across both editions** (EN +40, AR +35) — mostly the hex fragments of the digest Item 4 restored to full
length. On that reading this verdict was about to record that cell 8 inherits a bill. **Run against the
gate instead of against a regex, the real figure is +5 and +3:**

| reading | cell-7 bill | this cell, flipped worktree, repaired bodies |
|---|---|---|
| annotation quantities, both editions | 6,403 | **6,408** (+5) |
| annotation-only — the half that owes provenance | 1,880 | **1,883** (+3) |
| of those, registered | all | **all 1,883** |
| seeded `UNTRACED` backlog | 228 | **228 — unmoved** |

**`OK qa_annotation_figures`.** *A quantity is whatever the gate counts, and a regex written to approximate
it overstated this bill fifteen-fold. The lesson is the one this operation keeps paying for in the other
direction: import the instrument, do not imitate it.*

**Both register gates re-run on the same tree and both land on the cell-7 bill's own totals:**
`qa_claim_registers --check` **CLEAN at 461**, `qa_citation_identity --check` **CLEAN at 331**. Item 1
restructured quoted spans inside URLs that were already registered and introduced no new register and no
new quotation-bearing register, which is why the second of those two is the one that could have moved and
did not.

**And the whole flip was re-proved rather than inferred: `npm run build` on the flipped worktree, exit 1
on exactly ONE gate** — `qa_body_links`, its **inbound** limb, two rows, `[en]` and `[ar]`, *no piece
points at it*. **That is the known un-pre-payable rail bill and nothing else**, against the main tree's
exit 0 on all forty. **The sitemap went 218 to 220**, which is the cell-7 prediction of **+2 URLs and zero
new facet pages** confirmed to the digit after the repairs: the piece's own two article pages and no
browse page.

**So the one thing this cell adds to cell 8's list is nothing, and that is now a measurement rather than a
hope.**

— Verifier, 2026-12-11, evening content run
