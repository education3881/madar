# Edition 08, candidate G — the Dominican Republic's national examinations, read through the channel that fills the form

**Read direct from this runner on 2026-12-11 (Asia/Dubai), no archive in the loop, with the operation's own
source-check user agent (`Mozilla/5.0 (compatible; MadarSourceCheck/1.0; +https://education3881.github.io/madar/)`).**

**This file executes, in order, the four instructions the 2026-12-10 evening content run left in
`content-drafts/recon/2026-12-10-ed08-dominican-republic-door-walk.md` §5**, and it finds the angle that run
said it did not have. **The candidate is COMMISSIONABLE.**

## 1. The doors, today

| route | status | bytes | sha256 (full) |
|---|---|---|---|
| `https://www.ministeriodeeducacion.gob.do/` | **200** | 94,520 | `0620f8b635dfa30bf4a492e62700bc4a58ee265a161857a863813c16385a8a7b` |
| `…/comunicaciones/noticias` | **200** | 72,442 | `a3761e63ae0a6b8088ca14f60e3f709bc9a825a47a467b99a564d37874fe3b81` |
| `…/comunicaciones/noticias/todas` | **200** | 79,484 | `5a4211beace658b2eb19845442e2645f9bbc5f1c8967580532df26774db72769` |
| `…/servicios/padres-y-alumnos/consulta-resultados-de-pruebas-nacionales` | **200** | 82,503 | `37b207e31decd4ddf214e4cd2f6b7eba97bf676be38e7a74afd01bff6aaebbe1` |
| `http://certificado.ministeriodeeducacion.gob.do` | **301** → https | 0 | — |
| `https://certificado.ministeriodeeducacion.gob.do/` | **200** | 26,076 | `2ec56a917b8c2875f8d39656e17437877e92a9fca5415c903370effaea406611` |

The 500s the 12-10 recheck recorded twice, byte-identically, are **gone**: every route answers 200 today.
*Which is the 12-10 amendment's own lesson collecting its third reading — stability over six hours is not
permanence, and that file said so in writing rather than dropping the candidate.* **Every path in this file
was copied out of an `href` in the bytes and none was inferred from a slug**, which was instruction 4.

## 2. Instruction 1 — the news index read in full, and what it measures

`/comunicaciones/noticias/todas` paginates. Its own pager prints `1 2 3 4 5 6 7 8 … 427 428`, ten items to
the page on the first page, so the register's news population is of the order of four thousand items — and
**the apex's seven items plus a `/todas` link is a front-page window and not the population**, exactly as
the 12-10 run predicted. Ten dated items on page 1, every date in December 2026: **Thursday 10 (two items),
Wednesday 9, Monday 7 (two), Sunday 6, Saturday 5, Thursday 3 (two), Tuesday 1.** *(This sentence read `eight of the first ten
days` until cell 2 counted the DISTINCT dates: the ten items fall on **seven** dates, with two items each
on the 3rd, the 7th and the 10th. Ten items is not ten days, and the first draft of this file read a count
of ITEMS as a count of DAYS — #57 inside one sentence.)* A register that published on seven of the first
ten days of the month is a live register, and that is as far as this reading goes: a cadence over 428 pages
is a claim this desk has not made and would need the other 427 to make.

**AND THE ITEMS' TEXT LIVES WHERE A TAG-STRIPPER CANNOT SEE IT.** The 12-10 run reported the front page as
furniture with no dated items because the headlines sit in `title=` attributes and `href` slugs. This
reading extracted both channels explicitly, which is why the ten dates above exist at all. *#163 again, and
the repair is in the instrument rather than in the claim.*

## 3. Instruction 2 — the `3ra convocatoria` thread, pulled, and it is the piece

`convocatoria` occurs **five** times in the service page's served bytes, and the distribution is the finding:

- **Twice in the ministry's own prose**, both times as a *requirement laid on the reader*:
  under `Requerimientos del servicio` — *Conocer: Convocatoria de Pruebas Nacionales. Año Escolar.* — and
  again inside the procedure, *colocar las informaciones correspondientes a: Año Escolar. Convocatoria de
  Pruebas Nacionales.*
- **Three times in the comment feed the page carries underneath**, written by members of the public and
  dated by the page itself: `10-12-2026` — *Quiero saber el resultado de la tercera convocatoria* — and
  twice `09-12-2026` — *gracias por los resultados, aunuqe pase por poco la 3ra convocatoria por 1 punto.*

**So the page requires the reader to KNOW which convocatoria they sat, and the page never says how many
there are, which they are, or when they fall.** The only ordinal printed anywhere in its served text is in
the sentences readers wrote on it.

**`convocatoria` occurs ZERO times on the apex, ZERO on `/comunicaciones/noticias` and ZERO on
`/comunicaciones/noticias/todas`, and so does `pruebas nacionales` — all four counts taken over the whole
served bytes of each page.** The examinations are not named on the ministry's front page at all.

## 4. THE REGISTER DOES ENUMERATE THEM, AND NOT IN ANY HTML — AND THE EMPTY SELECT WAS NOT READ AS AN ABSENCE

The service page's own button — `Solicitar servicio en línea (Clic aquí)` — points at
**`http://certificado.ministeriodeeducacion.gob.do`**, in plain http, which 301s to the https form, so the
https URL is the citable one. That host serves a form with four `<select>` elements, and read as served
bytes they are nearly empty:

| select | options in served HTML |
|---|---|
| `drpPeriodoEscolar` | **0** |
| `drpConvocatorias` | **0** |
| `drpPeriodoEscolarProvisional` | **1** — `PERIODO 2020` |
| `drpTipoEstudios` | **1** — `Conclusión de Estudios Medio` |

**Two empty selects are exactly the shape this desk has twice reported as an absence and twice been wrong
about, so the question was asked of the page's own scripts instead of of its markup.**
`/Scripts/Inicio/Index.js` line 25 and 26 call `getAnioEscolar(drpPeriodoEscolar, false)` and
`getConvocatorias(drpConvocatorias, …)` at load; `/bundles/Utility` defines both as `POST` calls to
`JsonCalls/getPeriodosEscolares` and `JsonCalls/getConvocatoria`, the second taking `{periodoEscolar: …}`.
**An empty select on this page is a property of the shell and is NOT evidence that the register lists
nothing** — #163, and this time it was caught before it reached a sentence rather than after.

**Both endpoints were then called, read as JSON, and they are the register's own enumeration.**

`POST /JsonCalls/getPeriodosEscolares`, 200, **1,401 bytes**, sha256
`6c1f66ae5bdd351f2d40f623fb2013a4fed966b802b953ce16c0298811948057` — **THIRTY-FIVE school periods, `PERIODO
1992` to `PERIODO 2026`, consecutive with no year missing**, each carrying `Codigo` equal to its year.

`POST /JsonCalls/getConvocatoria` was then called **once for every one of the thirty-five**, each answering
200. **The full table, as the register returned it:**

| periods | options | the register's own `Nombre` values, in its own order | `Codigo` values |
|---|---|---|---|
| 1992–1998, 2001–2004, 2011–2015, 2017–2019, 2022–2026 — **24 periods** | **3** | Primera, Segunda, Tercera | 1, 2, 3 |
| 2000, 2005–2008, 2016 — **6 periods** | **4** | Primera, Segunda, Tercera, Cuarta | 1, 2, 3, 4 |
| **2009, 2010 — 2 periods** | **4** | Primera, Segunda, Tercera, **Quinta** | 1, 2, 3, **5** |
| **1999 — 1 period** | **5** | Primera, Segunda, Tercera, Cuarta, Quinta | 1, 2, 3, 4, 5 |
| **2020, 2021 — 2 periods** | **1** | **No Aplica** | **0** |

24 + 6 + 2 + 1 + 2 = **35**, which is the period list's own count.

**THREE FACTS IN THAT TABLE ARE THE PIECE:**

1. **Three sittings is the rule — 24 of 35 periods — and it is not the whole history.** Nine periods carry
   four or five, and they are not recent: eight of the nine fall between 1999 and 2010.
2. **2009 and 2010 list a fourth sitting named *Quinta*, with no *Cuarta* anywhere in either year, and the
   `Codigo` jumps from 3 to 5.** It is not a labelling quirk in a display string: the identifier skips too.
3. **2020 and 2021 offer the reader exactly one option and it is the words *No Aplica*, at `Codigo` 0** —
   and `drpPeriodoEscolarProvisional`, the one select the served HTML does fill, offers exactly one year and
   it is **PERIODO 2020**.

**THE READING WAS CONTROLLED.** `getConvocatoria` for 2026 was called a second time and the response is
**byte-identical**, sha256 `1a5ce7faaa2ff6e5b571a70e8c527c4a442707aa8d7fe10b26e72664a840751f` both times,
97 bytes — so the enumeration is the register's state and not an artefact of one request. *The 2026-12-11
ruling that a content hash can be a reading of an instant rather than an identity of a document cuts the
other way here: two identical digests on a 97-byte body with no nonce in it are evidence of one answer.*

## 5. The Editor's standing condition, and instruction 3

**NOT MET, and it must not be forced.** `Luis Miguel De Camps` is named with his post — *ministro de
Educación* — in THREE of the ten December items *(this read FOUR until cell 3 counted it two ways: `De Camps` occurs three times over the whole served bytes, and the fourth was a `title=` attribute naming the POST, Ministro de educacion, and not the person. A count of a NAME is not a count of a TITLE)* on `/comunicaciones/noticias/todas`, so the minister is
reachable on the register in the present tense. **But every one of those four is a ceremony**, a Christmas
lunch, a reforestation day, an editorial council and a human-rights commemoration, which is the decorative
presence Test 2 excludes. *A piece whose subject is a form's own enumeration does not need a voice and must
not borrow one from a tree-planting.* The brief is written so no cell may quote a named official to warm up
a finding that rests on a JSON array.

**Instruction 3 honoured:** `media/…calendario-escolar-2026-2027pdf.pdf` was NOT opened and nothing in this
file or the piece it commissions rests on it. This runner has no PDF extraction and a figure inside an
unread object is a figure composed from a filename.

## 6. What this candidate is NOT allowed to say

- **It may not call the examinations absent from the ministry's front page on the evidence of two token
  counts**, without also stating that both counts were taken over the whole served bytes of pages read
  today and name them. The counts are in §3 and the bound goes in the body as prose.
- **It may not report the empty `drpConvocatorias` as an absence.** §4 is the whole reason, and the piece
  states the mechanism in its own text.
- **It may not say why 2020 and 2021 say *No Aplica*.** No document read today gives a reason. The register
  says *does not apply* and this publication says that the register says it.
- **It may not say why 2009 and 2010 skip *Cuarta*.** Same discipline. The gap is reported as read.
- **It may not quote a reader's comment in a way that carries anything resembling a personal identifier.**
  Three of the feed's comment rows carry an alphanumeric string in the name position; it is not reproduced
  here and may not be reproduced in the piece, in either edition.
