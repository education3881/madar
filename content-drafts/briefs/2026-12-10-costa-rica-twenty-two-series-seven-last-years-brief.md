# Commission — Costa Rica: twenty-two series, seven last years

**Slug:** `2026-12-10-costa-rica-twenty-two-series-seven-last-years`
**Working title (EN):** *Twenty-two series, seven last years*
**Edition 08, row 6** · commissioned by the **EVENING CONTENT RUN, 2026-12-10 (Asia/Dubai)**
**Length:** 1,000–1,300 words. **It may not ship before Monday 2026-12-14.**

---

## 1. Why this row exists, and why it is candidate D rather than candidate I

Edition 08's window is **Monday 2026-12-14 to Sunday 2026-12-20, seven days, at least one ship a day**, and
the board held **five rows** when this run opened it — four at 7 of 8 and one at 5 of 8. **Five rows cannot
cover seven days.** Nothing in flight could be advanced: the four at 7 of 8 are stopped by the edition's own
start date, and row 5's next cell is the Verifier, which the 2026-09-06 rule reserves for a different run.
So the run's remaining envelope went to **depth**, which is what this operation's own standing judgment says
buys days — *the board is kept deep by commissioning and not by finding slack.*

**The slate's order was followed rather than preferred around.** `content-drafts/recon/2026-12-10-ed08-door-recheck.md`
binds a commissioning run to re-ask candidates **D, G and F** before reaching for H or I. **All three were
asked again at 09:40 UTC on 2026-12-10 and ALL THREE ANSWER 200:**

| candidate | URL | 12-08 slate | 12-10 morning | 12-10 +6 h | **12-10 evening** |
|---|---|---|---|---|---|
| D Costa Rica | `https://www.mep.go.cr/` | 200, 151,749 B | 403, 5,655 B | 403, 5,655 B | **200, 151,980 B** |
| D Costa Rica | `…/estadisticas-educativas` | 200, 234,017 B | 403, 5,655 B | 403, 5,655 B | **200, 234,017 B** |
| G Dominican Republic | `…gob.do/` | 200, 95,126 B | 500, 12,114 B | 500, 12,114 B | **200, 94,567 B** |
| F Colombia | `https://www.icfes.gov.co/` | 200, 513,563 B | 403, 118 B | 403, 118 B | **200, 513,563 B** |

**THAT REVERSES A JUDGMENT WRITTEN TWICE TODAY, AND THE REVERSAL IS THE FIRST THING THIS BRIEF OWES THE
RECORD.** The door recheck's amendment concluded, from two byte-identical readings six hours apart, that
*a 403 that is byte-identical across two readings is a rule and not a cloud.* **A third reading twelve hours
later returns 200 on all three hosts, two of them at EXACTLY the slate's own 12-08 byte counts — 234,017 and
513,563.** So the refusal was weather after all, and the byte-identity that looked like a rule is better
explained as a cached edge response served unchanged for as long as it was cached.

*The amendment's own reasoning was right and its conclusion was premature by one reading: it said that one
observation cannot distinguish weather from climate, and then drew a climate conclusion from two. **Three
readings is not obviously enough either** — what the three together license is narrower and is the line the
next slate should carry: `mep.go.cr` answered 200 on 12-08, refused byte-identically twice on 12-10, and
answered 200 again the same evening. A door's state is a measurement with a timestamp, and a candidate is
not ranked by it.*

## 2. THE FINDING, AND THE SLATE WAS WRONG ABOUT IT IN A WAY THAT MAKES THE PIECE BETTER

The slate describes candidate D as *a statistics department whose published series end in 2022.* **That is
true of ONE of the page's twenty-three labelled blocks and false of the page.**

`https://www.mep.go.cr/acerca-del-mep/analisis-estadistico/estadisticas-educativas` answers **200 with
234,017 bytes**, extracting to **7,254 characters** of served text, `<title>` reading
*Estadísticas Educativas | Ministerio de Educación Pública*. Parsed by its own accordion structure — one
record per `<li class="accordion__item">`, so that a data label and an upload month can only be paired
**inside one file** — it holds:

- **188 downloadable files in 23 labelled blocks**, 172 under the `h2` *Publicaciones* and 16 under the `h2`
  *Bases de Datos*.
- **The 22 `Publicaciones` series stop in SEVEN DIFFERENT YEARS: 2026 (1), 2025 (4), 2024 (7), 2023 (2),
  2022 (5), 2021 (1), 2020 (2).** The newest is *Nómina de Centros Educativos*, whose 2026 file was uploaded
  in **2026-10**; the oldest are *Tasas de Escolaridad* and *Graduados como Técnicos Medios*, both stopping
  at **2020**. **A span of six years between the most and least current series on one index.**
- **`Bases de Datos` is the block the slate read**: all sixteen files carry year-RANGE labels ending 2021 or
  2022, and **every one of the sixteen was uploaded in May or June 2024.** Dormant on both clocks, which is
  why reading it alone produces the slate's sentence.

**The page carries a SECOND clock, and it is the half that makes this a piece rather than a list.** Every
download's `href` is `/sites/default/files/YYYY-MM/…`, so the markup states an upload month beside each data
year. By that clock: **150 of the 188 files were uploaded in 2024, 13 in 2025 and 25 in 2026**, oldest
2024-05 and newest 2026-10. **And twelve of the twenty-five files the department posted in 2026 carry data
from 2023 or earlier** — *AprobadosAplazadosReprobados2022.xlsx* posted in July, *ProblemasSalud2022.xlsx*
in October, *InfraestructuraEscuelasColegios2022.xlsx* in September, and **one file posted in July 2026
whose data year is 2015.**

**So the two clocks disagree about which series are being maintained, and the honest statement of the finding
is neither of the two easy ones.** The department has not stopped publishing — a quarter of this year's
uploads are new. Nor is it current — nearly half of what it posted this year is backfill of years already
past. *The register is active and its content is not recent, and those are two different facts that one page
states in two different places.*

## 3. Four rulings that bind the draft

**Ruling 1 — NO ABSENCE MAY BE CLAIMED ABOUT COSTA RICAN EDUCATION, ONLY ABOUT THIS INDEX.** The slate's own
risk note is binding and is widened here: a deeper path `…/indicadores-educativos` answered **404 with 34,080
bytes** on 12-08, so series may exist behind paths this page does not link. **The piece reports what this
index lists and when it says each file was posted. It does not say the ministry has published nothing, has
stopped measuring, or lacks data.** Every sentence about a gap is a sentence about a page.

**Ruling 2 — THE TWO CLOCKS ARE NAMED SEPARATELY EVERY TIME.** A *data year* is the year a file's own label
carries; an *upload month* is the `YYYY-MM` in its `href`. **They may never be combined into one sentence
about a series without naming which file.** *This desk already made that exact error inside this
commission:* a first pass took the newest upload month and the newest data year per block and paired them,
producing the claim that *Adecuaciones Curriculares was posted in July 2026 and its newest data is 2022.*
**It is false. The July 2026 upload in that block is the file for data year 2015**, and the 2022 file was
posted in 2025-12. **Two maxima drawn from one block belong to two different files**, and the repair was to
re-parse one record per accordion item so the pairing is structural. *#163's family with arithmetic as the
unextracted property: an aggregate over a block cannot represent a relation inside a file.*

**Ruling 3 — THE 22, THE 7 AND THE 188 ARE COUNTED FROM THE PAGE'S OWN ELEMENTS, NOT FROM A TEXT WINDOW.**
Three earlier passes at this page returned 22 year-ranges, then 23 blocks with wrong file counts, then the
correct 188. **The draft re-derives all three from the capture by a second route before printing them**, and
the earlier wrong intermediate counts are not quoted anywhere. *This desk has had three instrument blind
spots today — an attribute stripper, an inline-boundary flattener and a block-level maximum — and this page
is made entirely of structure, so it is the worst possible place to trust a regex.*

**Ruling 4 — THE DEPARTMENT'S OWN DESCRIPTION OF ITSELF IS QUOTED, AND NO OFFICIAL IS NAMED UNLESS THE
REGISTER NAMES THEM.** The section describes itself as holding *los principales recursos estadísticos
producidos por el Departamento de Análisis Estadístico del MEP*. **The Editor's standing condition — a named
human with a post, from a reachable non-OECD register — is NOT yet met for this row**, and cell 2's first job
is to walk `mep.go.cr` for a page that names the department's head or the minister with a post. **If no such
page answers, the condition is reported as unmet in the hand-off and the Editor decides**; it is not
satisfied by a name carried from anywhere else.

## 4. What cell 2 owes

1. **Re-request both registers and record byte counts and digests with a timestamp**, given that this host
   refused this runner twice today. If either refuses at drafting time, the draft stops and says so.
2. **Re-derive the 22, the 7, the 188, the 150/13/25 upload split and the twelve-of-twenty-five backfill
   figure by a second route**, per ruling 3.
3. **Walk for the standing condition**, per ruling 4.
4. **Spanish spans in `<em lang="es">` with every diacritic carried in EVERY channel, the annotation
   included** — this is the second consecutive Latin American row and the Chile row cost seven repairs of
   exactly this class. *Make it an instrument, not a care.*
5. **Rails: five SHIPPED slugs only (the 2026-11-29 binding), and the rail bill measured before the draft
   closes.** `2026-07-07-chile-simce-return` is **REFUSED** — its three slots are already named by held rows.
   Note that `2026-06-20-oman-school-performance-ratings` sits at **−2** on the oversubscription sweep and
   must not be named.
6. **`Costa Rica` in `COUNTRY_AR`** — check it at cell 2 and pre-pay it if absent, as row 5 did for Peru,
   because that cost is otherwise invisible until cell 8.

## 5. Sources, as read today

1. `https://www.mep.go.cr/acerca-del-mep/analisis-estadistico/estadisticas-educativas` — 200, **234,017
   bytes**, 7,254 characters of served text, sha256 `60053839373b1213…`, read direct from this runner
   2026-12-10 with no archive in the loop. The spine.
2. `https://www.mep.go.cr/` — 200, **151,980 bytes**, 4,953 characters, sha256 `4404ae1a43021f79…`, same
   reading. `<title>` *Inicio | Ministerio de Educación Pública*. Cited for the ministry's identity and for
   the door's state today.
