# Edition 08 recon — Panama, MEDUCA: five figures a reader sees and a reader cannot read

**Read at this desk on 2026-12-14, directly from this runner, no archive in the loop.** Five first-party
registers opened in served text and one PDF fetched and decoded in full. **This is a TENTH candidate for
Edition 08, built from the slate's own instruction** — `content-drafts/recon/2026-12-08-ed08-slate.md`
ranked Panama's MEDUCA second-widest of the nineteen registers it swept (200, 380,597 bytes, 16,977
extracted characters) and then built **no candidate on it**, so the door with the second-largest body on
the slate was the one nobody walked.

**Panama is a geography this publication has never covered, and that is DERIVED rather than remembered:**
`grep -l '^country: Panama' web/src/content/articles/*.md` returns **zero**, and a sweep of all 81 English
source files for the string `Panama` returns **zero files**. *The Iraq row's defect was a coverage claim
asserted from memory; the derivation is one command over one directory.*

---

## 0. The registers, and the method note that has to come first

| register | status | raw bytes | normalised bytes | normalised sha256 |
|---|---|---|---|---|
| `https://www.meduca.gob.pa/` | 200 | 377,082 | **376,863** | `245df10643ff9dec0c2726111cca49b9d1cac011ae3a08cfc7f59fe76116f6c4` |
| `https://www.meduca.gob.pa/autoridades/` | 200 | 263,198 | **263,075** | `4dc58fdc6d301c4f08f25b618ab6896096ef9270f56b06150e5911b9229e5570` |
| `https://www.meduca.gob.pa/transparencia/estadisticas/` | 200 | 533,261 | **533,138** | `2cdd0698579c2812586a8598f3fcd4490708024e6abe8b5f88a88ccffa9bf04d` |
| `https://www.meduca.gob.pa/transparencia/` | 200 | 265,197 | — | not digested; cited for its own list only |
| `…/wp-content/uploads/2026/10/Act-Centros-Educativos-14-10-2026.pdf` | 200 | **579,365** | n/a, static | **plain** `3fca71ae75d14b0b270db103d539573da7ba7813c1c77cc36d8de6500af888cf` |

**THE BYTE LENGTH IS CONSTANT AND THE RAW DIGEST IS NOT, WHICH IS THE CASE A STABLE LENGTH MOST MISLEADS.**
Three readings of each HTML page returned **three distinct raw digests at an identical byte count**. The
recipe is **one token**, found by diffing two same-hour readings against each other rather than by guessing
a name:

```
replace  nocache=<digits>  with  nocache=
```

It is a WordPress plugin's cache-buster, `var JetBlogSettings = {"ajaxurl":"…?nocache=1797207164&…"}`, and
it is the **only** differing span on any of the three pages — a line diff of two readings reports exactly
**two** differing lines, which is one changed line on each side.

**PROVED IN BOTH DIRECTIONS, because a normalisation that hides a nonce can hide a correction.** It
**COLLAPSES**: three readings of the front page produce **one** normalised digest. It still **BITES**: one
changed letter of the register's own prose — `INICIAL-PREESCOLAR` to `INICIAL-PREESCOLAX` — produces a
different normalised digest.

**The PDF gets a PLAIN digest and that is #167 applied rather than excepted:** it is a static file and two
fetches returned the same sha256 to the byte.

---

## 1. THE FINDING: FIVE NATIONAL FIGURES THAT ARE IN THE BYTES AND NOT IN THE TEXT

The ministry's front page carries five large counters under five labels. **Extracted as text, all five read
`0`.** The figures live in an HTML attribute:

| label, the register's own capitalisation | served text | `data-to-value` |
|---|---|---|
| `ESTUDIANTES DE INICIAL-PREESCOLAR` | `0` | **80850** |
| `ESTUDIANTES DEL SUBSISTEMA REGULAR DEPENDENCIA OFICIAL (PRIMARIA, PREMEDIA Y MEDIA)` | `0` | **805503** |
| `CENTROS EDUCATIVOS` | `0` | **3112** |
| `MAESTROS Y PROFESORES` | `0` | **53639** |
| `REGIONES EDUCATIVAS` | `0` | **16** |

The markup is `<span class="elementor-counter-number" data-duration="2000" data-to-value="80850"
data-from-value="0" data-delimiter=",">0</span>`. **There are exactly five such spans on the page and
exactly five `data-to-value` attributes**, counted; the strings `80850` and `80,850` each occur **zero**
times in the page's extracted text, counted both ways.

**THIS IS RULING #163 MET IN SOMEBODY ELSE'S REGISTER, AND IT CUTS THE OTHER WAY FROM THE USUAL CASE.** The
colour defect of 2026-11-29 was this publication's own instrument being blind to an attribute and
concluding the property was absent. Here the same blindness would make a desk report that a ministry
publishes its headline figures **as zero** — which is what a text extractor says and is not what a reader
sees. *An instrument's silence about a property it does not extract is not evidence that the property is
absent, and the first draft of this recon had five zeros in it.*

**AND NOT ONE OF THE FIVE CARRIES A YEAR.** The counter block was isolated and searched: **zero**
occurrences of any year `20xx`, and zero occurrences of `año`, `AÑO`, `lectivo` or `LECTIVO`. No source,
no date, no school year, no note. *The figures are not wrong and they are not dated; what the page
publishes is five quantities with nothing to anchor them to.*

## 2. THE STATISTICS OFFICE SAYS IT PUBLISHES EVERY JULY, AND ITS NEWEST "RECENT" ITEM IS LABELLED 2023

`…/transparencia/estadisticas/` is item **10.4 Estadísticas** on the ministry's transparency index, which
opens by naming the law it answers: *"En cumplimiento con lo estipulado en la Ley n° 6 del 22 de enero de
2002 que dicta Normas para la Transparencia en la Gestión Pública."*

Its own sentence about its own cadence, verbatim:

> Las publicaciones se realizan en julio de cada año, y el registro de la data que se utiliza para el
> boletín es enviado al Instituto de Estadística y Censo (INEC) como parte del cumplimiento al Sistema de
> Estadística Nacional (SEN).

**Its block headed `DATOS ESTADÍSTICOS RECIENTES` holds FIVE entries and the newest year on any of them is
2023**, read in the page's own order:

| year as the page prints it | entry |
|---|---|
| **2023** | `Indicadores Educativos 2017–2022` |
| 2022 | `Centros Educativos con acceso a electricidad, internet y agua` |
| 2022 | `Cantidad de Centros Educativos` |
| 2022 | `Estadísticos de Matrícula y Cantidad de Centros Educativos (Primer Trimestre)` |
| 2021 | `Estadísticos de Matrícula y Cantidad de Centros Educativos` |

**There is no 2024, no 2025 and no 2026 entry in that block**, and the series the 2023 label carries ends
at **2022** in its own title. A second block, `BUENAS PRÁCTICAS DE LOS PROCESOS ESTADÍSTICOS`, runs 2017 to
2022 and stops there too. *A register that states it publishes in July of each year, read in December 2026,
whose most recent published data is labelled 2023 and whose newest indicator series ends in 2022.* **That
is the Edition 08 thread exactly, and Panama is its fifth country.**

*The upload paths of those five documents mostly read `/wp-content/uploads/2025/04/`, which is when the
FILES were put on this server and not what YEAR the data is — the distinction is stated here so no draft
quietly converts one into the other.*

## 3. THE ONE DOCUMENT DATED TO THIS YEAR IS REACHABLE ONLY THROUGH AN IMAGE WITH NO TEXT AND NO ALT

`Act-Centros-Educativos-14-10-2026.pdf`, 579,365 bytes, headed in its own first two lines **`LISTADO DE
CENTROS EDUCATIVOS INSPECCIONADOS`** and dated **`14 de octubre de 2026`** on every one of its **eight**
pages.

**Its link on the front page carries no text at all.** The anchor is 999 bytes and wraps a single `<img>`
whose `alt` is the empty string; the anchor's extracted text is `''`. The only label for this document is
inside the pixels of `CE-Inspeccionados_banner-web-scaled.png`. *A reader using text gets a link with no
name, which is the same defect as the counters at one remove: the register puts the words in a channel the
text does not carry.*

**THE PDF HAD TO BE DECODED AND THE INSTRUMENT WAS LYING FIRST.** Its content streams set text as glyph
IDs with a custom encoding; a plain literal sweep over the decompressed streams returned **zero
characters** of text. The eight `/ToUnicode` CMaps were parsed out of objects 10 and 18 — 30 and 45 entries
— and the glyph IDs mapped back. **The control came first**: the decoded output had to reproduce three
strings the document visibly carries, `LISTADO DE CENTROS EDUCATIVOS`, `INSPECCIONADOS` and `14 de octubre
de 2026`, and it does. *#163 again, on this publication's own extractor rather than on somebody else's
search box, and for the second time in a fortnight after the Argentine annex.*

**WHAT IT CONTAINS, COUNTED:**

| | figure |
|---|---|
| pages | **8** |
| rows under the heading `REGIONALCENTRO EDUCATIVO` | **231** |
| distinct region names | **8** |
| distinct centre names | **229** |
| distinct `(region, centre)` pairs | **230** |

| region, the document's own spelling | inspected centres |
|---|---|
| `CHIRIQUÍ` | 63 |
| `BOCAS DEL TORO` | 44 |
| `PANAMA CENTRO` | 43 |
| `COCLÉ` | 28 |
| `PANAMÁ NORTE` | 28 |
| `VERAGUAS` | 18 |
| `SAN MIGUELITO` | 4 |
| `LOS SANTOS` | 3 |

**Three things in that table are findings and not arithmetic.**

1. **Eight regions against the front page's sixteen.** The counter says `REGIONES EDUCATIVAS` **16**; this
   document names **eight**. What that gap means is NOT established by these two documents and must not be
   asserted: the list is of centres *inspected*, so eight is a property of the inspection and not
   necessarily of the register's completeness.
2. **The same word is spelled two ways in one column.** `PANAMA CENTRO` without the accent and `PANAMÁ
   NORTE` with it, in the same table, counted on both.
3. **One name appears twice inside one region** — `ESC. LA ESPERANZA` under `CHIRIQUÍ`, twice — which is why
   231 rows carry 230 distinct pairs. A second repeat, `ESC. LAS HUACAS`, falls under two **different**
   regions and is therefore two schools rather than one row written twice.

## 4. THE EDITOR'S STANDING CONDITION IS MET WITH NO CAVEAT

`…/autoridades/` names **four** people with their posts, in the present tense, on a live first-party
register read direct from this runner. Read as the page's own heading sequence, in document order:

| post, verbatim | name, verbatim |
|---|---|
| `Ministro de Educación` | **Ventura Vega Osorio** |
| `Viceministra Académica de Educación` | **Agnes De León Chacón de Cotes** |
| `Viceministra de Infraestructura de Educación` | **Delia Marcela Herrera** |
| `Viceministro Administrativo de Educación` | **William Rafael González** |

**The pairing has an independent control and it is grammatical:** the two posts written `Viceministra`
pair with the two women's names and the `Ministro` and `Viceministro` with the other two, so the
alternation is confirmed by the register's own agreement and not only by document order. **A drafting run
must still confirm each pairing against the page's card structure before attributing a post to a name**,
because heading order is a weaker instrument than a card boundary and this desk has only the first.

**No view on any figure in this piece is attributed to any of the four.** None of the four is quoted
anywhere on the subject of the counters or the statistics office.

## 5. DOORS WALKED AND WHAT THEY RETURNED

| door | result |
|---|---|
| `https://www.meduca.gob.pa/` | 200, 377,082 B — **the candidate** |
| `…/autoridades/` | 200, 263,198 B |
| `…/transparencia/` | 200, 265,197 B |
| `…/transparencia/estadisticas/` | 200, 533,261 B |
| `…/memoria-meduca/` | **301 with a zero-byte body** — not followed today |
| `https://www.mineduc.cl/` | **curl exit 28**, second timeout, 12-08 and 12-14 |
| `https://www.mec.gov.py/` | **curl exit 28**, second timeout |
| `https://educacion.gob.ec/` | **curl exit 28**, second timeout |
| `https://pcentrales.anep.edu.uy/` | 200, 42,325 B — the slate's un-walked Uruguayan path, now walked |
| `https://www.dgeip.edu.uy/` | **200 with 293 bytes** — the Cambodia shape at a fifth address |

**The three apexes that timed out on 2026-12-08 timed out again on 2026-12-14.** That is now **two**
fetches on two days a week apart, and it is still an observation about fetches: the slate's rule stands,
a timeout is a reason to re-ask and not a wall. **But it is no longer a single reading**, and a run that
needs Chile's ministry rather than its agency should expect to be refused.

**`dgeip.edu.uy` answers 200 with 293 bytes**, which closes the slate's candidate I from the Uruguayan side
rather than leaving it open: the slate named `pcentrales.anep.edu.uy` and `dgeip.edu.uy` as the two
cheapest places for a tenth candidate, and one of the two is 293 bytes of nothing.

---

## Verdict

**COMMISSIONABLE AS IT STANDS, and it is the strongest unwalked door the Edition 08 slate left behind.**
Five first-party registers read in served text today, every figure in this document read off bytes this
desk holds, a named human with a post in the present tense, a geography the publication has never covered,
and a finding that is the edition's own declared thread with a mechanism no other piece in the edition has:
**the year a register's record of itself stops, plus five current-looking figures that carry no year at
all and are not in the text a reader's instrument can read.**

**What a brief must forbid, and these are written here so the drafting run does not discover them:**

1. **The five counters may NOT be reported as zero**, and the piece may not call them hidden either: they
   are in the served bytes and a browser paints them. The sentence is about the CHANNEL.
2. **No cause may be asserted for the eight-against-sixteen gap.** The inspection list is a list of
   inspections.
3. **The upload path's year is not the data's year.**
4. **The post-to-name pairing must be re-derived from the card structure**, not from heading order.
5. **Nothing may be said about what Panama's statistics office has or has not published since 2023**
   beyond what this page's own two blocks list, which is the only register read.
