# Verifier's cell — Edition 08, row 9 — **FAIL WITH ITEMS, REPAIRED IN-RUN, THEN VERIFIED**

**Piece** `2026-12-14-panama-five-numbers-read-as-zero`
**Cell 6, taken 2026-12-14 (Asia/Dubai) by the day's SECOND content run.** Cells 1 to 5 were all taken by
the day's first run at one desk, so this cell is the only independence this piece was going to get, and the
row said so in writing before it opened. **It spent that independence on the piece's second leg, and the
leg is false.**

---

## THE CONTROL, FIRST, AND IT IS CLEAN

Every register was re-fetched at this cell from this runner, no archive in the loop, with a
browser-shaped user agent. **All five byte lengths reproduce exactly, and the PDF's digest with them:**

| register | http | bytes | matches cells 1–5 |
|---|---|---:|---|
| `https://www.meduca.gob.pa/` | 200 | 377,082 | yes |
| `…/transparencia/estadisticas/` | 200 | 533,261 | yes |
| `…/transparencia/` | 200 | 265,197 | yes |
| `…/autoridades/` | 200 | 263,198 | yes |
| `…/uploads/2026/10/Act-Centros-Educativos-14-10-2026.pdf` | 200 | 579,365 | yes, `sha256 3fca71ae…0af888cf` |

**And the PDF was decoded a THIRD time, by an instrument that shares no rule with either of the drafting
cell's two.** It parses the object table, resolves indirect `/Length`, inflates each stream, builds the
`/ToUnicode` map from the font objects that reference it, and walks `BT`…`ET`. It returns, independently:

- **52 `/ToUnicode` entries** — the drafting cell's figure, to the entry.
- **ZERO replacement characters** over the whole document, so no glyph used is outside the map.
- **ZERO literal-string text operations** — the control that licenses the whole decode, reproduced.
- The three visible strings **eight times each, once per page**, and **8 pages**.
- **231 rows, 8 regions, 229 distinct centre names, 230 distinct region-and-centre pairs.**
- Per region: **CHIRIQUÍ 63, BOCAS DEL TORO 44, PANAMA CENTRO 43, PANAMÁ NORTE 28, COCLÉ 28, VERAGUAS 18,
  SAN MIGUELITO 4, LOS SANTOS 3** — every cell of the body's table, unchanged.
- **`ESC. LA ESPERANZA` twice under CHIRIQUÍ** (one row written twice) and **`ESC. LAS HUACAS` under two
  different regions** (two schools) — both of the body's small findings, independently.
- **Seven page-break splits, one per page boundary**, each a region-name cell followed by a centre-name
  cell, which is the drafting cell's seventh-cell note arrived at from the other side.

The five counters were re-counted by regex over raw bytes **and** by an HTML parser: **five elements, text
`0` in every one, `data-to-value` 80850 / 805503 / 3112 / 53639 / 16, `data-from-value="0"`,
`data-duration="2000"`, `data-delimiter=","` on all five**, and **zero** occurrences of any of the five
figures in the served text. The counter block carries **zero** `20xx`, **zero** `año`/`AÑO`, **zero**
`lectivo`/`LECTIVO`. Anchors: **159 total, 138 with non-empty text**, and the inspection PDF's anchor with
`text=''` and a single image whose `alt=''`. The law sentence: **once** on the transparency index, **zero**
times on the statistics page. `Oficina de Estadística`: **three** times. The cadence sentence: **once**,
verbatim. `Ministro de Educación` and `Ventura Vega Osorio` **once each**, and the markup check holds —
the post is an `<h2>` and the name a `<span>` **inside one `<a>` container** that closes before the next
person's begins, beside `Viceministra` twice and `Viceministro` once.

*So nothing in this verdict is a disagreement about what these registers serve, and every figure the piece
prints off the markup and off the PDF is confirmed by a third instrument.*

---

## ITEM 1, AND IT IS THE DEK — **THE STATISTICS OFFICE HAS NOT STOPPED AT 2023**

**The piece says, in its dek and in its second sentence of body:** *Its statistics office publishes each
July, it says; the newest data it lists is 2023* — and *the statistics office that answers Panama's
transparency law lists its most recent data under 2023.*

**That is false, and the register that falsifies it is the same page, on the same reading, in the same
served text.** Further down `…/transparencia/estadisticas/`, counted at this cell:

| | |
|---|---:|
| annual bulletins headed `BOLETÍN: ESTADÍSTICAS EDUCATIVAS <year>` | **11**, every year **2015 to 2025** |
| anchors on the page whose own text begins `Cuadro` | **613**, over **605** distinct hrefs |
| of those, carrying `Año lectivo 2025` in the anchor's own text | **52** |
| of those, carrying `Año lectivo 2024` | **60** |
| anchors on the page, all kinds | **845** |

**AND THIS CELL'S OWN TWO INSTRUMENTS DISAGREED, WHICH IS WHY THE OPERAND IS NAMED IN EVERY ROW.** A
string sweep of the served text returns `Cuadro` **627** times and `Año lectivo 2025` **60** times; an
anchor walk returns **613** and **52**. The difference is section intros and headings that print the words
outside any link. **The claim the piece makes is about LINKS to tables, so the anchor walk is the operand
and the string sweep is not** — and the per-year spread the anchor walk gives (44, 38, 58, 59, 60, 60, 61,
59, 60, 60, 52 for 2015 to 2025, plus 2 carrying no school year) is a shape a string sweep cannot produce
at all. *A verdict written to catch a count taken against the wrong population is the last place to take
one, and the first draft of this table did: it carried 627 and 62 for two minutes.*

One of the 2025 tables was fetched to settle it rather than inferred from a label: **`Cuadro 1-1`,
`https://www.meduca.gob.pa/wp-content/uploads/2026/08/02062026_cuadro_1-1_preescolar_2025-.pdf`, http 200,
151,447 bytes, `Last-Modified` Tue, 18 Aug 2026.** It prints on its own face `MINISTERIO DE EDUCACIÓN`,
`OFICINA DE ESTADÍSTICA`, `MATRÍCULA EN LA EDUCACIÓN INICIAL FORMAL Y NO FORMAL OFICIAL POR ETAPAS, Y SEXO
SEGÚN REGIONAL EDUCATIVA. AÑO LECTIVO 2025`, a citation of `Ley 47 de Educación, Artículo 97`, and the date
**`2 de junio de 2026`.**

**So the office states a July cadence and the register shows it keeping one.** The piece reported the
opposite of what this page shows, and reported it in the one line a reader cannot skip.

### The cause, and it is #57 rather than #163

The drafting cell read the block the page heads **DATOS ESTADÍSTICOS RECIENTES** and the block headed
**BUENAS PRÁCTICAS**, counted inside them correctly, and stopped. Its own sentence scopes itself — *inside
that block, the strings 2024, 2025 and 2026 occur zero times each* — and **that sentence is still true at
this cell.** What went wrong is one step out: the dek and the lead dropped the scope and spoke about the
page. ***Count against the population, not against the block you happened to open*** — and the population
here is a page whose served text carries 2024 sixty-six times and 2025 sixty-one times, every one of them
reachable by the very instrument the piece used on the counters.

*This is not the colour-is-not-text class. #163 is an instrument that cannot see a property; here the
instrument saw it, in the same string sweep, and the reading stopped before the sweep did.*

### What survives, and it is sharper than what failed

**The block the register itself calls *recent* is the stalest thing on the page.** `DATOS ESTADÍSTICOS
RECIENTES` holds five entries labelled **2023, 2022, 2022, 2022, 2021**, newest title ending at 2022 —
verified again at this cell, verbatim and in order — while the same page, further down, carries the annual
bulletin through **school year 2025**, published **2 June 2026**. That is a true finding about this
register, it needs no superlative it cannot support, and it is the one the repair installs.

### And a comparison this cell refuses to make

`Cuadro 1-1` gives official pre-primary enrolment of **85,023** for school year 2025; the front page's
first counter says **80,850** with no year. **The two are NOT compared in the piece and may not be.** The
counter's label is `ESTUDIANTES DE INICIAL-PREESCOLAR` and says nothing about dependency; the table's says
`FORMAL Y NO FORMAL OFICIAL`, and the counter beside it on the same front page says `DEPENDENCIA OFICIAL`
where this one does not. **Two labels that do not state the same population are not two readings of one
quantity**, and a piece whose whole subject is a figure published without the thing that makes it usable
cannot then use it. *The temptation here is the strongest this row has offered and it is refused in
writing so that no later cell reopens it.*

---

## ITEM 2 — **THE NAMED EXPERIMENT IS SETTLED: THE DATE IS SERVER-COMPUTED**

The row handed this cell one experiment: all four HTML pages print an accessibility date reading
`diciembre 13, 2026`, identical and server-rendered, and the drafting desk could not separate a stored date
from a computed one **because every reading it had fell inside one Panamanian day.** The prescribed
settling move was one fetch after 05:00 UTC. **This run opened at 08:46 UTC — 03:46 on 14 December in
Panama — and made it.**

**All four pages now print `diciembre 14, 2026`.** It sits as the second `<li>` of the `mdp-readabler`
accessibility statement, under the site's own hostname, on all four. **The date is computed when the
server answers. It is not stored.**

**And the control is the thing worth keeping: the four byte lengths are IDENTICAL across the two
readings** — 377,082 / 533,261 / 265,197 / 263,198, to the byte — **because `13` and `14` are both two
characters.** A byte-length comparison, a digest of the raw bytes and a diff of the two files' sizes are
all blind to a changed day here by arithmetic. *The piece's own closing paragraph says a date that agrees
with itself on every page and every reading is the one kind no comparison of bytes can test; this cell
measured that claim rather than conceding it, and the measurement is stronger than the concession — the
bytes did not merely fail to catch it, they could not have.*

**The piece's handling stands and is improved by one clause.** It read the date, declined to use it, and
said why. The repair replaces *this desk cannot tell a stored date from one the server computed* with what
is now known, keeps the paragraph's point — this publication's own pages are forbidden to read a clock —
and keeps the figure out of every claim.

---

## ITEM 3 — **THE PAIR QUESTION, DECIDED INDEPENDENTLY: TWO PIECES**

The row asked this cell to decide for itself whether this piece and
`2026-12-12-sierra-leone-eight-counters-no-year` are two pieces or one. **Two.** And the decision is firmer
at this cell than it was at the disclosure's, because item 1 removed the leg the two had in common.

- Sierra Leone's eight figures **are in the served text** — its own evidence table counts
  `103000000000` there once. Panama's five are **not in the served text at all**; the text node is `0` and
  the figure is an attribute. One shared clause, **two different channels**.
- The undated half is already demoted out of this piece's title and slug, at cell 5.
- **And after today's repair the overlap is thinner still.** The Panama piece no longer carries a claim
  about a ministry's publication record going quiet; it carries a register that publishes annually and
  heads its stalest block *recent*. Sierra Leone's is about counters whose figures are present and whose
  period is not.

**No rail is written between them here.** The 2026-11-29 binding forbids a rail at a held slug, and both
are held; whichever ships second may write one, and neither is obliged to. **The disclosure's own
conclusion — that three rows on this clause is a selection effect in the commissioning method rather than
three desks colliding — is affirmed at this cell and needs no new instrument.**

---

## THE REMAINING CLAIMS, CHECKED ONE BY ONE

| claim | verdict at this cell |
|---|---|
| the inspection list is *the newest thing here with a date on it* | **TRUE, and it was lucky.** The bulletin tables date themselves 2 June 2026 and the list 14 October 2026, so the superlative holds — but the drafting cell asserted it without having seen the bulletins, and a superlative that survives a population it did not know about survived by arithmetic rather than by method. Repaired to name both. |
| the five figures carry no year | **TRUE**, re-swept at this cell: zero `20xx`, zero `año`, zero `lectivo` in the block |
| five counters, same three settings, `data-delimiter=","` | **TRUE**, both instruments |
| 138 of 159 anchors carry text; the PDF anchor carries none | **TRUE**, 159 / 138 / empty text and empty `alt` |
| the law sentence belongs to register 3 and not register 2 | **TRUE**, 1 and 0 |
| `Oficina de Estadística` named three times, with extension and address | **TRUE**, 3 |
| the cadence sentence, quoted verbatim with its English rendering | **TRUE**, once, and the rendering is faithful |
| the five recent-data entries and their year labels, in the page's order | **TRUE**, verbatim and in order |
| the five documents sit under `/wp-content/uploads/2025/04/` | **TRUE** |
| 231 rows, 229 distinct centres, 8 regions, per-region counts | **TRUE**, third instrument, every cell |
| `PANAMA CENTRO` unaccented beside `PANAMÁ NORTE` accented | **TRUE** |
| `ESC. LA ESPERANZA` twice under CHIRIQUÍ; `ESC. LAS HUACAS` two schools | **TRUE**, 231 rows hold 230 distinct pairs |
| sixteen regions on the counter against eight in the document, gap stated and unexplained | **TRUE**, and correctly fenced: the document is a list of inspections |
| `Ministro de Educación, Ventura Vega Osorio`, post paired from the card | **TRUE**, one `<a>` container holds the `<h2>` post and the `<span>` name |
| #86 clause 1 — a gendered title the register prints | **SATISFIED**, `Ministro` beside two `Viceministra` and one `Viceministro` |
| #101 — `INEC` and `SEN` expanded by the register's own sentence | **SATISFIED** |
| #117 — one editorial future, the July cadence, dated to its reading | **SATISFIED, and strengthened**: the bulletin series is the cadence being kept, which the repair now says |
| #167 — raw digests withheld for the four HTML pages, normalised recipe given | **SATISFIED, and item 2 is now its justification**: the `nocache` token is not the only thing that moves on these pages; the day does |

---

## REPAIRS APPLIED IN-RUN, AND WHERE

| # | what | where |
|---|---|---|
| 1 | dek: *the newest data it lists is 2023* struck; replaced by the block the register calls *recent* stopping at 2023 while the same page carries the bulletin through school year 2025 | EN frontmatter + body dek line |
| 2 | the same, in the Arabic dek | AR frontmatter + body dek line |
| 3 | lead paragraph: *lists its most recent data under 2023* → the block's name and its scope, with the bulletin named beside it | EN body |
| 4 | the Arabic opening section, which **opens on the calendar** and carried the claim first | AR body |
| 5 | the July section gains the bulletin series, its eleven years, its 613 Cuadro anchors and the dated 2025 `Cuadro 1-1` | EN body and AR body |
| 6 | the refused comparison written in: 85,023 against 80,850, and why the piece does not make it | EN body and AR body |
| 7 | the accessibility paragraph: the experiment, its result, and the byte-length control | EN body and AR body |
| 8 | the *what is not claimed* section: the *since 2023* clause struck, since the question is now answered | EN body and AR body |
| 9 | source 2's annotation: the bulletin series, the fetched 2025 table with its own date, and the scope the earlier entry lacked | EN and AR `sources[]` |

**Nothing else moved.** The markup finding, the counter table, the PDF's 231 rows, the regions, the two
spellings, the two repeated names, the nameless anchor, the minister and every control above are untouched.

---

## WHAT THIS CELL HANDS FORWARD

1. **Cell 7 pays the vocabulary bill**: `Panama: 'بنما'` into `web/src/lib/i18n-geo.ts`. `qa_geo_fields`
   reads SOURCE files, so it falls due when the pair is placed and not at the flip.
2. **The comparison refused above may not be reopened.** It is written into this verdict so that a later
   cell finding 85,023 does not read the absence of a comparison as an oversight.
3. **A ruling is earned and is NOT filed here**, because filing moves four counts and this is a content
   run: *a scoped count is falsified by its own summary, not by its own sweep* — the sentence that counted
   inside the block was true at every cell, and the dek that generalised it was false from the first draft.
   Offered to the weekly review beside the Dubai Cares row's.
4. **Rails re-count on the day.** Cell 1 priced five targets with room 1 / 2 / 2 / 2 / 2 and left the sixth
   slot empty on purpose; a week of Edition 08 flips sits between here and the flag.

**CELL 6 CLOSED. 6 of 8.** The piece is **VERIFIED after repair** and is not held: its spine — five national
figures served as an attribute and not as text, none of them dated — was never in doubt at this cell and is
confirmed by three instruments. What failed was a second leg the piece did not need, and the register
replaced it with a better one.
