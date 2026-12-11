# Edition 09 recon — Fe y Alegría's record of itself, read first-party

**2026-12-12 (Asia/Dubai), daily run. Every figure below was read in served text direct from this runner,
with no archive and no third-party summary in the loop.** Edition 09 opens **Monday 2026-12-21** (*special
and sponsored education programmes, Entreculturas the highlight piece*) and the plan owes its slate of nine
by **Thursday 2026-12-17**. This is the first candidate on that slate and the day's knowledge increment.

## 1. The doors, walked

| URL | http | bytes | verdict |
|---|---|---|---|
| `https://www.entreculturas.org/` | **200** | **268,606** | open |
| `https://www.entreculturas.org/quienes-somos/` | **200** | 236,255 | open (via a 301 from `/es/quienes-somos`) |
| `https://www.entreculturas.org/es/publicaciones` | **301 → 200** | 160,248 | **a listing path that lands on ONE item**, `…/publicacion/publicaciones_boletin36/` |
| `https://www.feyalegria.org/` | **200** | 83,733 | open |
| `https://www.feyalegria.org/cifras` | **200** | **101,215** | open, and it is the register this note is about |
| `https://actualidad.feyalegria.org/cifras` | **200** | **101,583** | **the same page from a second back end** |
| `https://www.feyalegria.org/estadisticas` | **200** | 47,634 | open, and **empty of statistics** — see §4 |
| `https://www.feyalegria.org/donde-estamos` | **200** | 273,535 | open, not yet read |
| `https://jrs.net/en/` | **301 → 200** | 46,570 | open, a spare |
| `https://www.unicef.org/education/inclusive-education` | **200** | 224,030 | open, a spare and not a first party |

## 2. THE FINDING: a list that names its own range, and three years missing inside it

`https://www.feyalegria.org/cifras` carries a section whose heading is, quoted exactly from the served
markup, **`<h3 id="memorias-grid-titulo" class="memorias-grid-titulo">Memorias (2012 - 2024)</h3>`**. The
heading states a range of **thirteen years.** The `<ul class="memorias-grid">` beneath it holds **TEN
`<li>` items**, each a year with a `Ver más` link, and they are:

**2024 · 2023 · 2020 · 2019 · 2018 · 2016 · 2015 · 2014 · 2013 · 2012**

**So 2017, 2021 and 2022 are absent from a list whose own heading names the range that contains them.** Ten
items in thirteen years, counted off the `<li>` elements and not off the rendered page.

**And the newest memoria is not in the list at all.** A separate block **above** the grid reads
**`MEMORIA 2025`** and links to `https://feyalegria-static.s3.us-east-1.amazonaws.com/memoria/memoriaFIFYA025-Espanol.pdf`
— outside the stated range, on an origin none of the ten uses. *A range that ends in 2024 is not wrong about
2025; what it is, is a heading that stopped being maintained while the thing above it kept moving.*

## 3. THE SECOND MECHANISM, and it is the one that makes this a piece rather than a note:
   eight of the eleven links answer 200 and serve none of the document

Every one of the eleven links was followed from this runner:

| memoria | host | http | bytes | what the bytes ARE |
|---|---|---|---|---|
| **2025** | `feyalegria-static.s3.us-east-1.amazonaws.com` | 200 | **33,806,563** | `application/pdf` |
| **2024** | `d3pugrm67vf9n7.cloudfront.net` | 200 | **8,388,325** | `application/pdf` |
| **2023** | `d3pugrm67vf9n7.cloudfront.net` | 200 | **4,586,290** | `application/pdf` |
| 2020 | `issuu.com/47659` | 200 | 134,788 | `text/html` |
| 2019 | `issuu.com/47659` | 200 | 132,340 | `text/html` |
| 2018 | `issuu.com/47659` | 200 | 131,488 | `text/html` |
| 2016 | `issuu.com/47659` | 200 | 130,684 | `text/html` |
| 2015 | `issuu.com/47659` | 200 | 130,659 | `text/html` |
| 2014 | `issuu.com/47659` | 200 | 130,774 | `text/html` |
| 2013 | `issuu.com/47659` | 200 | 130,642 | `text/html` |
| 2012 | `issuu.com/47659` | 200 | **130,605** | `text/html` |

**All eight issuu entries fall inside 130,605 to 134,788 bytes — a spread of 4,183 across eight documents of between 29 and an unknown number of pages, which is itself the tell: the bytes are the reader and not the document.** **The 2012 page was then read rather than counted, and its 130,605 bytes yield 3,055 characters of extracted
text, every one of them Issuu's own product chrome:** *Skip to main content · Issuu · Flipbooks · Fullscreen
Sharing · Deliver a distraction-free reading experience · Statistics · Social Posts · GIFs · QR Codes ·
Digital Sales*. **Not one word of the memoria is in the served bytes.** `publicationTitle` occurs **0**
times, `documentId` **0**, `publishedDate` **0**; `pageCount` occurs once. *A 200 is not an answer, a body
is — and here the body is somebody else's brochure.*

**So the federation's record of itself is complete as a LIST and readable in three of eleven entries.** The
three readable ones are the three newest; the eight older ones are behind a client-rendered reader.

## 4. The third thing, and it cost one more fetch: a page titled `Estadisticas` with no statistics on it

`https://www.feyalegria.org/estadisticas` answers 200 at **47,634 bytes** and yields **1,672 characters of
extracted text**. Reading them: the entire body is navigation furniture plus **one** news teaser —
*Datos y un nuevo plan marcarán el rumbo del Movimiento … El 22 de octubre, en el marco del Congreso de
Lima …* — and a breadcrumb reading `INICIO > ACTUALIDAD > ESTADISTICAS`. **There is no statistic on the
statistics page**; the figures live two clicks away under `Cifras`, where §2's list is. *The breadcrumb says
why: `ESTADISTICAS` is a news CATEGORY, not a data page, and the nav presents it beside `Cifras` as though
it were the same kind of thing.*

## 5. The three-digit years, counted over all eleven paths

| path carries | memorias |
|---|---|
| a **four**-digit year | 2024, 2023, 2020, 2016, 2015, 2014, 2013, 2012 — **eight** |
| a **three**-digit year | `memoriaFIFYA025-Espanol.pdf` (2025), `memoriafifya019-espanol` (2019), `memoriafifya018-espanol` (2018) — **three** |

**`025`, `019` and `018`.** Three of eleven paths drop the leading `2` of their own year while eight keep it.
*Nothing is broken by it — every one of the three resolves — and it is reported here as what it is: a naming
convention that lapsed three times in a list of eleven, which is a measurement about the register's own
housekeeping and not a defect in the reader's path.*

## 6. The PDF probe, and it is a deliberate control on Edition 08 row 8

`memoria-2024` was fetched in full (8,388,325 bytes, `%PDF-1.7`, sha256
`fd9d894e88f7cdf84f85c1107468bddd84bca86955e75299702b39e9e2aa6bf5`) and probed with the **same object count**
the 12-11 evening content run used on Colombia's ICFES calendars, where the answer was *zero font objects, so
the dates exist only as pixels*:

| token | count |
|---|---|
| `/Font` | **289** |
| `/FontFile` (embedded font programs) | **33** |
| `/ToUnicode` (text-extraction maps) | **4** |
| `/Image` | 201 |
| `/Type /Page` | **32** |
| `BT` (begin-text operators) | **127** |
| `/Count` in the page tree | 20, 9, **29** |

**So this document is text and Colombia's calendars were pictures, measured by one probe on two registers four
days apart.** *That is the control the Colombia piece could not give itself: a zero is only a finding once the
same instrument has returned a non-zero somewhere else.*

## 7. Commissionability

**Commissionable as it stands, on the Edition 09 frame.** It has, in served text read today: a first-party
register (two back ends), a counted absence inside a stated range, a second and independent mechanism in the
eight unreadable entries, a third-party dependency named by the register's own hrefs, and a reachable
document to read the newest figures out of. **What it does NOT yet have is the Editor's standing condition —
a named human with a post, from a reachable non-OECD register.** `/organigrama`, `/coordinacion-general` and
`/quienes-somos` are all 200 and unread; one of them is the next fetch and it is the one thing that could
park this candidate.

**Two figures were read and are NOT yet usable**, because a figure is cited as read and these were read on a
page, not in a report: *más de 800.000 personas en 23 países* and *más del 90% … corresponde a financiación
nacional*, both on `/cifras`. **Either they are traced into the 2025 or 2024 memoria or they are not printed
at all** — and the piece must not carry a figure whose only home is the page that summarises it.

**Entreculturas, the directive's named highlight, is a SEPARATE candidate and its door is open at 268,606
bytes.** Its one finding so far is §1's: `/es/publicaciones`, which reads as a listing path, 301s to a single
bulletin — `publicaciones_boletin36` — so the publication index is either elsewhere or is one item. That is
worth a walk of its own and is not this candidate.
