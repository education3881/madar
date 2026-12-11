# Recon — Colombia, ICFES and the four 2027 examination calendars

**Read in served text 2026-12-11 (Asia/Dubai) by the EVENING content run, direct from this runner with no
archive in the loop, with the operation's own source-check user agent. Edition 08, slate candidate F.**

Slate: `content-drafts/recon/2026-12-08-ed08-slate.md` §6, which ranked F sixth of nine and named one
risk in writing: *"The PDF was fetched and its 2.2 MB were not read as text today — this runner has no PDF
extraction and the brief must require it be read in served text before any figure inside it is cited."*

**That risk was discharged today, and the answer inverts the candidate: the four calendars cannot be read
as text by anyone, because they contain no text. Each is one raster image. The risk the slate recorded as
a limit of this desk is a property of the documents.**

## 1. The registers, as read today

| register | http | bytes | sha256 |
|---|---|---|---|
| `https://www.icfes.gov.co/` | 200 | 513,908 | `f4d808c24d6c73d332370400f446f37213d6b5e459548a110c011bce103d69cd` |
| `…/icfes-publica-calendario-de-pruebas-de-estado-para-2027/` | 200 | 273,134 | `5e5e95ffac8e508f12b1be762b7865ae1f718048281c465dd32c21212a4a270d` |
| `…/evaluaciones-icfes/cronograma-de-evaluaciones/` | 200 | 494,439 | `5ce1545e76fb7302c3d887a98724f1f43813327754ac15b23c782744b11449a4` |
| `…/resultados/` | 200 | 503,765 | `c20a42a6ce0aa88188472f291a671784a53ad848611b38de5cab0c75eafc500e` |

| the four calendars | http | bytes | sha256 |
|---|---|---|---|
| `…/wp-content/uploads/2026/11/V1_2027_Calendario11A.pdf` | 200 | 2,234,326 | `ce1a3305e1bf4e9a1793b9c6dfdf4b495b44d1f04366ceff51e49f8a02ac7c18` |
| `…/V1_2027_Calendario11B.pdf` | 200 | **2,202,500** | `1dfdd260c4ec0cec28d9c3a925b66f44e9a83b6620eae63c63a2386377e6b799` |
| `…/V1_2027_CalendarioTyT1erSem.pdf` | 200 | 2,269,755 | `7733de12f8e313b71dc33fa9d7ca8dc6ad37589e1d494b7ff526c5d438a3fdd5` |
| `…/V1_2027_CalendarioTyT2doSem.pdf` | 200 | 2,286,949 | `37664108ba5c83c5a200851a59528db823b3a5da5377e5e412d2777324f66cac` |

**11B's 2,202,500 bytes are the slate's own figure of 2026-12-08, to the digit, three days later** — so
that document is byte-stable across three days and two desks, which is the control the HTML pages on this
register cannot give.

**Front page, counted over its served bytes:** `V1_` **11**, `2027` **73**, and **five** hrefs matching
`calendario` — the four PDFs plus the announcement page. Six uploaded PDFs are linked in all; the other
two are a 2025 privacy policy and a room-use document.

## 2. The four calendars carry no text, and the claim is controlled four ways

This is the candidate's spine and it is asserted only because every route agrees.

| measurement | 11A | 11B | TyT1 | TyT2 |
|---|---|---|---|---|
| `/Font` in raw bytes | **0** | **0** | **0** | **0** |
| `/Font` inside every inflatable stream | **0** | **0** | **0** | **0** |
| `/FontFile`, `/FontFile2`, `/FontFile3` | 0 | 0 | 0 | 0 |
| `/ToUnicode` | 0 | 0 | 0 | 0 |
| `/Widths` | 0 | 0 | 0 | 0 |
| `/Resources …/Font` entries | **0** | **0** | **0** | **0** |
| `/ObjStm` (compressed object streams) | **0** | **0** | **0** | **0** |
| `/Image` XObjects | 7 | 7 | 7 | 7 |
| `/DCTDecode` (JPEG) | 1 | 1 | 1 | 1 |
| largest declared image | **1800 × 2545** | 1800 × 2545 | 1800 × 2545 | 1800 × 2545 |
| page content stream | **78 bytes** | 78 | 78 | 78 |

**The `/ObjStm` row is the one that makes the others admissible.** A raw-byte grep for `/Font` is blind to
a font dictionary stored inside a compressed object stream, so a zero from that grep alone would be an
instrument's silence rather than an absence (#163). There are no object streams in any of the four, and
every inflatable stream was additionally inflated and searched. **Two independent routes, one answer.**

**The page content stream, verbatim, identical in all four:**

```
q
595.2756 0 0 841.8898 0 0 cm
/Im0 Do
Q
/ADBE_FillSign BMC
q
/Fm0 Do
Q
EMC
```

That is: paint image `Im0` scaled to **595.2756 × 841.8898 pt**, which is A4 to four decimal places
(210 × 297 mm), then draw one form. **The whole document is a picture of a page.**

## 3. THE INSTRUMENT THAT LIED FIRST, AND IT WAS THIS DESK'S OWN

Before the structure was read, a text extractor was written here: inflate every stream, pull every
`(literal)` preceding a `Tj`/`TJ`, join. **It returned `# extracted characters: 1124599` and a megabyte of
noise** — `V [ [ Y X*Z*[*[*[+[+\+\+],^,_,_,`,`…` — which is raw RGB pixel data whose bytes happen to fall
inside the parenthesis-literal grammar.

A later probe for `BT` (begin-text) operators reported **13, 5, 10 and 5** blocks. Those are false
positives of the same kind: the bytes `0x42 0x54` occurring inside image data. One of them is visible in
the dump as `@BT\x02\x02` in the middle of a pixel run, and the "blocks" are 361,654 and 825,075
characters long.

**So two instruments written in this run reported text in a document that has no font, and both were
believed for a few minutes.** *An extractor that cannot fail reports success on noise — and a count of
1,124,599 characters out of a 2.2 MB file should have been read as an alarm rather than as a yield.* The
operative conclusion is a prohibition, written into the brief: **no figure, date or string from inside
these four documents may be cited by this publication, and the reason is that they contain no text, not
that this desk lacks a reader.**

## 4. Where the dates DO exist as text

One place: the announcement page, `…/icfes-publica-calendario-de-pruebas-de-estado-para-2027/`, dated in
its own first line **Bogotá, 23 de noviembre de 2026** (a Monday). Its post-content region is **9,135
bytes of markup, 26 `<p>` elements of which 25 are non-empty, and 7,583 characters of served text.**
*(A first reading of this file put 13,846 characters here; that figure is the wider `<main>` region, which
on this register carries the whole navigation menu twice over. The body figure is 7,583 and the furniture
is the difference.)*

It names a human substantively: **la Directora General (e) del Icfes, Maribel Castro Flórez**, quoted at
length and **quoted on the act of publishing the calendars themselves** — *«En el Icfes, iniciamos el
proceso de transformación de la evaluación, publicando oportunamente los calendarios de las diferentes
Pruebas de Estado…»*. The `(e)` is the register's own and marks an acting appointment. **Test 2's
named-human limb is met and is not decorative: she is quoted on this piece's exact subject.**

## 5. The weekday census — 36 claims, and the year is missing from 26 of them

Every `<weekday> <day> de <month> [de <year>]` construction in the post-content region was extracted and
checked against the civil calendar.

| | count |
|---|---|
| weekday + date claims | **36** |
| of those, stating a year | **10** |
| of those, **stating no year at all** | **26** |
| explicit-year claims whose weekday is **WRONG** | **1** |

**The one wrong claim: «el domingo 18 de abril de 2026».** 18 April **2026** was a **Saturday**. Three
paragraphs later the same three examinations are dated *«el domingo 18 de abril de 2027»*, and 18 April
**2027 is a Sunday**. So the register contradicts itself on the year of its own first sitting, **and its
own weekday label resolves the contradiction**: the day-name is right for 2027 and wrong for 2026.

**And the instrument runs the other way too, which is the better half.** Three of the 26 year-less claims
do **not** match 2027 and **do** match 2026:

| the claim | 2026 | 2027 |
|---|---|---|
| «martes 1° de diciembre» (twice) | **Tuesday ✓** | Wednesday ✗ |
| «lunes 7 de diciembre» | **Monday ✓** | Tuesday ✗ |

Both are days after the release's own 23 November 2026 dateline, in a document announcing the 2027
calendar. **The weekday is the only thing in the text that says which year is meant, and it is load-bearing
in both directions — exposing one error and repairing another.** The remaining 23 year-less claims are all
consistent with 2027.

## 6. The page named for the schedule does not schedule anything

`…/evaluaciones-icfes/cronograma-de-evaluaciones/` is the menu item a reader looking for the calendar
would follow. It answers 200 with 494,439 bytes and **7,406 characters of served text**, carries an `<h1>`
reading **Cronograma de Evaluaciones** and sections headed *Examen Saber TyT* and *Examen Saber Pro* which
describe what those examinations are and who may sit them.

Counted over its whole served bytes: **`calendario`/`Calendario` ZERO**, **`2027` ZERO**, **`abril` ZERO**,
**`agosto` ZERO**, and **not one of the four calendar PDFs is linked from it.** `Cronograma` occurs 12
times, in its own title and navigation.

**It is not empty and must not be reported as empty.** The first probe read its
`elementor-widget-theme-post-content` region as 0 bytes and that was a measurement of the selector; the
page uses a different container and serves 7,406 characters, separated from the front page's chrome by
word-set difference (61 words present here and absent there). *A page that describes the examinations and
prints no date is a sharper fact than an empty page, and it is the true one.*

## 7. Risks, for the brief to carry as fences

1. **Nothing inside the four calendars may be cited.** §3. The prohibition is not a hedge; it is the
   finding.
2. **The four PDFs' byte lengths are a property of the fetch until shown otherwise.** 11B reproduced the
   slate's figure exactly across three days, which is evidence for stability on that one document; the
   other three have one reading each at this desk and must be stated as such.
3. **The HTML pages are WordPress/Elementor and were not tested for per-request variation.** The brief
   must require two readings of each HTML register minutes apart before any byte length or digest is
   printed, which is the 2026-12-11 Dominican lesson at a second host.
4. **«Directora General (e)»** — the acting marker is the register's own and is carried. Her gender is read
   off two morphemes the register prints in one clause — the feminine article and the
   feminine title in *«…», sostuvo la Directora General (e) del Icfes, Maribel Castro Flórez* — which
   satisfies #86 clause 1 as amended by #134 **with no determination of this desk's own**, and is read off
   the title and never off the name.
5. **`Icfes` / `ICFES` expansion.** The announcement expands it in its own words — *el Instituto Colombiano
   para la Evaluación de la Educación – Icfes* — so #101 is satisfied by the register and the expansion may
   appear in the body. The register writes the short form as **`Icfes`** and not `ICFES`:
   counted over the announcement's post-content region, `Icfes` occurs **9** times and `ICFES` occurs
   **ZERO** times, while the chrome and the page title carry the capitalised form. The piece follows the
   register's prose form and says so.
6. **No figure about any student, school or sum of money is taken from any of these pages.** No enrolment
   count, no fee, no result is asserted anywhere in this candidate.
7. **A 2027 date is an editorial future and carries its register's date** (#117): every one of them is
   attributed to the announcement of 23 November 2026 in the sentence that prints it.
