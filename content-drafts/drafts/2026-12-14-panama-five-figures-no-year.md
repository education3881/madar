# EN draft — `2026-12-14-panama-five-figures-no-year`

**Cell 2. Edition 08, row 9. Written 2026-12-14 (Asia/Dubai) by the content run, the same run that
briefed it — permitted, because the 2026-09-06 rule binds the VERIFIER to a different run and not the
drafter.** All five registers were re-opened and re-read at this cell; nothing below is quoted from the
brief.

```
dek: 197/200 · title: 47/100
annotation == sentence: 5 of 5 leaned-on sources
named humans — gender read from register: 1 of 1
acronyms expanded in the body: 2, each expanded in sources[]: YES
cross-language pairs: 0, each printed together by the owner: n/a
editorial futures: 1, each attributed to a dated register: YES
```

**Title:** Five figures, and the year none of them carries

**Dek:** Five national counts sit on Panama's ministry front page as an attribute, not as text, and
none carries a year. Its statistics office publishes each July, it says; the newest data it lists is
2023.

---

Panama's Ministerio de Educación puts five numbers at the top of its front page: pre-primary students,
students in the official regular subsystem, education centres, teachers, education regions. A reader with
a browser sees them count up. A reader whose instrument reads text sees five zeros.

The reason to read this register today is on the register: on **14 October 2026** the ministry published a
list of the education centres it had inspected, dated on every one of its eight pages, and that document
is the newest thing here with a date on it. Beside it, the statistics office that answers Panama's
transparency law lists its most recent data under **2023**. The five numbers at the top of the page carry
no date at all.

They are real and they are in the served bytes. They are not in the served text. Each sits in an
attribute on the element that displays it:

> `<span class="elementor-counter-number" data-duration="2000" data-to-value="80850" data-from-value="0"
> data-delimiter=",">0</span>`

The figure a reader is shown is `80850`. The character the element actually contains is `0` — and the
element says so itself: `data-from-value="0"` is where the count starts and `data-duration="2000"` is how
long it takes. The zero in the text is the first frame of an animation, not a published quantity. Read at
this desk on 14 December 2026, parsed with an HTML parser rather than searched for as a string, the page
carries exactly five such elements, every one of them with the same three settings and with
`data-delimiter=","`, which is why the thousands are grouped with commas below:

| the ministry's own label | what the text says | what the attribute says |
|---|---|---|
| ESTUDIANTES DE INICIAL-PREESCOLAR | 0 | **80,850** |
| ESTUDIANTES DEL SUBSISTEMA REGULAR DEPENDENCIA OFICIAL (PRIMARIA, PREMEDIA Y MEDIA) | 0 | **805,503** |
| CENTROS EDUCATIVOS | 0 | **3,112** |
| MAESTROS Y PROFESORES | 0 | **53,639** |
| REGIONES EDUCATIVAS | 0 | **16** |

This publication has made the mistake these five numbers invite. On 29 November a verifier found that a
claim four of our own pieces had published — that an OECD table's significance marks could not be tested
because a colour is not text — was false: the mark was an attribute on every cell, and a parser that reads
text is blind to attributes by construction. An instrument's silence about a property it does not extract
is not evidence that the property is absent. Here the same silence would have us report that a ministry
publishes its headline figures as zero.

So the finding is not that the figures are missing. It is the channel they are in, and the one thing that
channel does not carry.

## The thing none of them carries

Not one of the five figures has a year on it.

The block was cut out of the page and searched on its own terms: no occurrence of any year, and none of
*año*, *AÑO*, *lectivo* or *LECTIVO*. There is no school year beside the counters, no note, no link to a
source, no date of any kind.

The register states that 80,850 children are in pre-primary education. It does not say when they were
counted, and a reader cannot tell whether that is this year's figure or 2019's. Nothing here says it is
wrong. What is missing is the one thing that would make it usable.

## *Las publicaciones se realizan en julio de cada año*

The ministry does keep a statistics office, and it publishes under the transparency law. Item **10.4
Estadísticas** on the ministry's transparency index leads to a page run by the **Oficina de Estadística**,
which is named on it three times and gives a telephone extension and an address. That page states its own
cadence in its own sentence:

> Las publicaciones se realizan en julio de cada año, y el registro de la data que se utiliza para el
> boletín es enviado al Instituto de Estadística y Censo (INEC) como parte del cumplimiento al Sistema de
> Estadística Nacional (SEN).

Publications are made in July of each year, and the data used for the bulletin is sent to the National
Institute of Statistics and Census as part of compliance with the National Statistical System.

That page's block headed **DATOS ESTADÍSTICOS RECIENTES** — recent statistical data — holds five entries.
Read in the page's own order, with the year labels it prints:

| the page's year label | the entry |
|---|---|
| **2023** | Indicadores Educativos 2017–2022 |
| 2022 | Centros Educativos con acceso a electricidad, internet y agua |
| 2022 | Cantidad de Centros Educativos |
| 2022 | Estadísticos de Matrícula y Cantidad de Centros Educativos (Primer Trimestre) |
| 2021 | Estadísticos de Matrícula y Cantidad de Centros Educativos |

Inside that block, read on 14 December 2026, the strings 2024, 2025 and 2026 occur **zero** times each,
counted. The newest label is 2023, and the series it carries ends in 2022 in its own title. A second
block, on statistical good practice, runs from 2017 to 2022 and stops.

Each of those five documents sits under a server path beginning `/wp-content/uploads/2025/04/`. That is
when the files were uploaded, not what year the data is.

## The one document dated to this year, behind a link with no name

One document on this register is dated to 2026, and it is dated precisely: **LISTADO DE CENTROS
EDUCATIVOS INSPECCIONADOS**, *14 de octubre de 2026*, printed on each of its eight pages. It is a PDF of
579,365 bytes, and three separate fetches at this desk returned it identical to the byte.

It is linked from the ministry's front page, and the link has no name. The anchor wraps a single banner
image whose `alt` attribute is empty, and the anchor's own text is the empty string. The only words
identifying the document are inside the banner's pixels. This is not how the rest of the page behaves: of
159 links on it, **138 carry text**.

Inside, it lists inspected education centres by region. Counted twice at this desk by two instruments
built on different rules, with the same result: **231 rows**, naming **229 distinct centres** across
**eight regions**.

| the document's own spelling | inspected centres |
|---|---|
| CHIRIQUÍ | 63 |
| BOCAS DEL TORO | 44 |
| PANAMA CENTRO | 43 |
| COCLÉ | 28 |
| PANAMÁ NORTE | 28 |
| VERAGUAS | 18 |
| SAN MIGUELITO | 4 |
| LOS SANTOS | 3 |

The front page's fifth counter says sixteen education regions. This document names eight. It is a list of
inspections, so eight counts where inspections are recorded and nothing else; the gap between eight and
sixteen is stated here and explained by neither document.

Two smaller things are in the table itself. **PANAMA CENTRO** is written without its accent and **PANAMÁ
NORTE** with it, in one column of one table. And **ESC. LA ESPERANZA** appears twice under CHIRIQUÍ, which
is why 231 rows hold 230 distinct region-and-centre pairs. A second repeated name, **ESC. LAS HUACAS**,
falls under two different regions and is two schools rather than one row written twice.

## What the register does say about itself, plainly

The ministry's `/autoridades/` page answers directly and names four people with their posts in the present
tense. The one this piece needs is the **Ministro de Educación, Ventura Vega Osorio**, and the post was
paired to the name from the page's own card structure rather than from the order its headings fall in: one
container holds that post and that name and nothing else. No page read here attributes any view to him,
and none is attributed to him here. He is cited for one thing — that this register names, in public and in
the present tense, who is answerable for it.

## What is not claimed

No reason is asserted for the counters carrying no year: no page read here gives one. Nothing is said
about whether the five figures are accurate — no second register was read against them, and none is
repeated anywhere on the four pages read — nor about what Panama has or has not published since 2023
beyond what one page's two blocks list.

One date on these pages was read and deliberately not used. All four HTML pages carry an accessibility
statement dated *diciembre 13, 2026* — the day before this reading, in the Panamanian clock the day of it
— and this desk cannot tell a stored date from one the server computed when it answered. A date that
agrees with itself on every page and on every reading is the one kind of date no comparison of bytes can
test, which is the reason this publication's own pages are forbidden to read a clock at all.

---

## Hand-off

**Sources, five, each read in served text at this desk on 2026-12-14 direct from this runner with no
archive in the loop.** Raw digests are **withheld** for the four HTML pages under ruling #167 and the
normalised digest is offered with its recipe: three readings of each returned three distinct raw digests
at an **identical** byte count, and the single varying token is a WordPress cache-buster,
`nocache=<digits>`, found by diffing two same-hour readings against each other. Proved both ways — three
readings collapse to one normalised digest, and one changed letter of the register's own prose still
produces a different one. The PDF carries a **plain** sha256, which is #167's fixed case: it is static and
two fetches agreed to the byte.

| # | register | http | raw bytes | normalised sha256 |
|---|---|---|---|---|
| 1 | `https://www.meduca.gob.pa/` | 200 | 377,082 | `245df106…6116f6c4` (376,863 B) |
| 2 | `https://www.meduca.gob.pa/transparencia/estadisticas/` | 200 | 533,261 | `2cdd0698…fa9bf04d` (533,138 B) |
| 3 | `https://www.meduca.gob.pa/transparencia/` | 200 | 265,197 | cited for its own index line only |
| 4 | `https://www.meduca.gob.pa/autoridades/` | 200 | 263,198 | `4dc58fdc…229e5570` (263,075 B) |
| 5 | `…/wp-content/uploads/2026/10/Act-Centros-Educativos-14-10-2026.pdf` | 200 | 579,365 | plain `3fca71ae…0af888cf` |

**The law sentence belongs to register 3 and not to register 2**, counted on both: *En cumplimiento con lo
estipulado en la Ley n° 6 del 22 de enero de 2002 que dicta Normas para la Transparencia en la Gestión
Pública* occurs once on the transparency index and **zero** times on the statistics page.

**The PDF's extraction is disclosed with the control that licenses it.** Its content streams set text as
glyph identifiers under a custom encoding, and a plain literal sweep of the decompressed streams returns
**zero** characters. The `/ToUnicode` CMaps were parsed out of the file and the identifiers mapped back —
52 entries, and the decoded output contains **zero** replacement characters, so no glyph used in the
document is outside the map. Before any count off it was believed, the output had to reproduce three
strings the document visibly carries: `LISTADO DE CENTROS EDUCATIVOS`, `INSPECCIONADOS` and `14 de octubre
de 2026`, each appearing eight times, once per page.

**Both load-bearing counts were taken twice, by instruments sharing no rule.** The five counters: once by
regular expression over the raw bytes, once by an HTML parser walking elements — five both times, the same
five values. The PDF: once by splitting the decoded stream on its own line breaks and once by decoding each
`BT`…`ET` text block separately — 231 rows and eight regions both times, with the second instrument also
reporting the seven cells where a region name falls alone because a page break splits its row.

**One instrument error is recorded rather than smoothed.** The second PDF pass first derived its region
vocabulary from the data — a region being any cell that also appears as a prefix of other cells — and found
**five** regions, not eight, because only five of the eight straddle a page break. A vocabulary derived from
an artefact of pagination is incomplete by construction. Supplying the three missing names resolved all 25
unresolved rows and reproduced 231 exactly.

**#86, gender.** One named human. `Ventura Vega Osorio` is referred to with masculine pronouns here on the
strength of the gendered title the register itself prints over the name, `Ministro de Educación`, in a card
whose two neighbours print `Viceministra` over two other names. That is clause 1 — a gendered title the
register prints — and not an inference from how a name sounds.

**#101, acronyms.** Two acronyms are expanded in the body, `INEC` and `SEN`, and both are expanded by the
register's own sentence quoted in source 2 — *Instituto de Estadística y Censo (INEC)* and *Sistema de
Estadística Nacional (SEN)* — in the register's own words and its own order.

**#117, editorial futures.** One: that the statistics office publishes in July of each year. It is the
register's own present-tense statement, carried with the date it was read, 2026-12-14, and it is not
restated as a prediction about July 2027.

**Spanish diacritics** are carried in the body and in every annotation, both channels: `Estadísticos`,
`Matrícula`, `CHIRIQUÍ`, `COCLÉ`, `PANAMÁ`, `Educación`, `año`, `n°`.

**Body words: 1,288 of prose, 1,407 counting the four tables' cells — MEASURED at this cell and not
asserted, and both figures are given because the brief's 1,000–1,300 band does not say which rule it
means. The first draft of this hand-off claimed 1,118 words, a 196-code-point dek and a 44-code-point
title, and all three were wrong before anybody read them: the dek measured 250 and was cut to 197, the
title measures 47. A hand-off line is a measurement, and three of this one's numbers were estimates
wearing a measurement's format.**
