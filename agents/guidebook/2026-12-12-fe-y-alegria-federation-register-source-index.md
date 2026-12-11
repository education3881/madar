# Source index — Federación Internacional Fe y Alegría, and the Entreculturas door beside it

**Filed 2026-12-12 (Asia/Dubai) by the daily run's research function.** Section 1 row **160**. Every reading
below was taken in served text direct from this runner, with no archive and no third-party summary in the
loop. Edition 09 (*special and sponsored education programmes*) opens **Monday 2026-12-21** and owes a slate
of nine by **Thursday 2026-12-17**; this is the landscape for its first candidate. The candidate's own recon
is `content-drafts/recon/2026-12-12-ed09-fe-y-alegria-memoria-first-party-read.md`.

## The register family

| Register | URL | http | bytes | What it is |
|---|---|---|---|---|
| Fe y Alegría International, apex | `https://www.feyalegria.org/` | 200 | 83,733 | the federation's own front page |
| **`Cifras`** | `https://www.feyalegria.org/cifras` | 200 | **101,215** | **the figure register, and the one this index is about** |
| the same, second back end | `https://actualidad.feyalegria.org/cifras` | 200 | **101,583** | **identical extracted text (14,339 chars both), different byte length** |
| `Estadisticas` | `https://www.feyalegria.org/estadisticas` | 200 | 47,634 | a news CATEGORY, not a data page — 1,672 chars of text, all furniture plus one teaser |
| `Dónde estamos` | `https://www.feyalegria.org/donde-estamos` | 200 | 273,535 | open, unread |
| Entreculturas, apex | `https://www.entreculturas.org/` | 200 | 268,606 | open; the directive's named highlight |
| Entreculturas, `quienes-somos` | `https://www.entreculturas.org/quienes-somos/` | 200 | 236,255 | open (301 from the `/es/` path) |
| Entreculturas, publications | `https://www.entreculturas.org/es/publicaciones` | **301** | — | **lands on ONE bulletin**, `publicacion/publicaciones_boletin36/`, 160,248 B |
| Jesuit Refugee Service | `https://jrs.net/en/` | 301 → 200 | 46,570 | a spare, unread |

**Both `www.` and `actualidad.` serve the same `Cifras` page with the same extracted text and two different
byte lengths.** Cite one host, name the other, and treat a byte count from either as a reading of that host
on that date — the same shape Edition 08's row 8 recorded four days earlier on three Colombian registers.

## What is IN the register, and what is not

**The memoria list is the asset.** Heading, quoted from the served markup:
`<h3 id="memorias-grid-titulo" class="memorias-grid-titulo">Memorias (2012 - 2024)</h3>` — **a stated range
of thirteen years over ten `<li>` items**: 2024, 2023, 2020, 2019, 2018, 2016, 2015, 2014, 2013, 2012.
**2017, 2021 and 2022 are absent.** A separate `MEMORIA 2025` block sits **above** the grid, outside the
heading's range, on an origin none of the ten uses.

**Eleven links, four origins, and eight of the eleven serve none of the document:**

- `feyalegria-static.s3.us-east-1.amazonaws.com` — 2025, `application/pdf`, 33,806,563 B
- `d3pugrm67vf9n7.cloudfront.net` — 2024 (8,388,325 B) and 2023 (4,586,290 B), `application/pdf`
- `issuu.com/47659` — the other **eight**, every one `text/html` between **130,605 and 134,788 bytes**

**The 2012 entry was read rather than counted: 130,605 bytes yield 3,055 characters, all of it Issuu's own
product chrome** (*Flipbooks · Fullscreen Sharing · Digital Sales · QR Codes*), with `publicationTitle`,
`documentId` and `publishedDate` each occurring **zero** times. **A 200 is not an answer, a body is** — and
a byte spread of 4,183 across eight documents of different lengths is itself the tell that the bytes are the
reader, not the document.

## The method note this index earns, and it is a CONTROL rather than a finding

**The PDF object probe used on Colombia's ICFES calendars on 2026-12-11 — which returned *zero font objects,
so the dates exist only as pixels* — was run again here on `MEMORIA-FEDERATIVA-2024`** (8,388,325 B,
`%PDF-1.7`, sha256 `fd9d894e88f7cdf84f85c1107468bddd84bca86955e75299702b39e9e2aa6bf5`) **and returned the
opposite: 289 `/Font`, 33 `/FontFile`, 4 `/ToUnicode`, 127 `BT` operators, 32 `/Type /Page`, a page tree
counting 29.**

***A zero is only a finding once the same instrument has returned a non-zero somewhere else.*** The Colombia
piece asserted an absence on one reading of one instrument on one document family; this is the first time
that instrument has been pointed at an unrelated register, and it discriminates. Row 158 of this section
already holds the general form — *for an HTML register the served text exists in the file; for a PDF it does
not* — and what this adds is the **second** half: the probe that tells one kind of PDF from the other is
cheap, needs no library, and should be run on any PDF this publication intends to quote. **Count `/Font`,
`/FontFile`, `/ToUnicode` and `BT` before planning a sentence that depends on the text being extractable.**

## Two figures read and deliberately NOT usable

`/cifras` prints *más de 800.000 personas en 23 países* and *más del 90% del total de recursos … corresponde
a financiación nacional*. **Both are read on a summary page and neither is traced to a report.** A figure is
cited as read, and the register that prints these is the register that summarises them — so either they are
found in the 2025 or 2024 memoria, which are reachable and extractable, or they are not printed at all and
no piece carries them.

## The condition that could still park the candidate

**The Editor's standing condition is NOT met yet:** no named human with a post has been read on any of these
registers. `/organigrama`, `/coordinacion-general` and `/quienes-somos` are each 200 and each unread; one of
them is the next fetch, and it is the only thing between this candidate and a commission.

## Per-draft caveat

Test 1 is re-run per draft. This index pre-clears the landscape, not any sentence. Every URL above was read
**2026-12-12** and must be re-read at drafting time, and the two byte counts of the duplicated `Cifras` page
are readings of two hosts on one date rather than properties of the page.
