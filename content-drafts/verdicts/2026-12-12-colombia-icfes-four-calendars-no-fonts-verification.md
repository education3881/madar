# Verifier's verdict — `2026-12-11-colombia-icfes-four-calendars-no-fonts`

**Cell 6. 2026-12-12 (Asia/Dubai), EVENING content run. Edition 08, row 8.**

**VERDICT: FAIL WITH ITEMS — FIVE ITEMS, ALL FIVE REPAIRED IN-RUN → PASS.**

**The piece's finding is confirmed and one of its two spine measurements is wrong.** Colombia's four 2027
state-examination calendars contain no text, no font and no object stream — re-derived here with a third
instrument, to the digit, on all four files. What is wrong is the sentence that says what the page
*does* contain: the page's content is **two** streams, not one, and the image the quoted seventy-eight
bytes paint is **1,055 by 1,491 pixels and 92% of the file**, not the 1,800 by 2,545 the piece names.
**The piece named the overlay and missed the photograph.** The error is in both bodies, in all four PDF
entries of both annotations, and in the brief that licensed them.

---

## Independence, and what makes this a second channel

Cells 1, 2, 4 and 7 were the **2026-12-11 evening content run's**; cell 3 was the **2026-12-12 morning
content run's**. This is a third run, so the 2026-09-06 rule is satisfied with room: **the drafter is not
the verifier and the editor is not the verifier.**

The Editor's cell re-fetched the same registers and re-ran the same spans, and said so in writing — *"this
cell's re-derivations are NOT a substitute for it: they re-read the same registers over the same spans,
where the Verifier's remit is a differently-routed channel."* **The route taken here is different in four
ways**, and the items below are all things the first two routes could not see:

| the two cells before | this cell |
|---|---|
| regex over a whitespace-collapsed reading | **`html.parser`, per-element**, regions taken as `<p>` index ranges and claims attributed to their **element path** |
| raw-byte token counts over the PDFs | **the page object resolved**: `/Contents` followed through its array, `/Resources` → `/XObject` resolved name by name to object numbers and dimensions |
| weekday arithmetic from the civil calendar | same arithmetic, independently written, plus **paragraph distance** checked as an integer |
| one normalisation | **six declared normalisations**, to find which figures are properties of the document and which of the reader |

---

## The figure trace. Eight axes, and the nine non-numeric rows beside them

**The spine reproduces.** Independently fetched at this desk on 2026-12-12, browser-shaped UA, direct, no
archive in the loop.

### The four calendars — a third reading, a second day

| file | bytes | sha256 (head) | piece's figure |
|---|---|---|---|
| `V1_2027_Calendario11A.pdf` | 2,234,326 | `ce1a3305…` | **agrees** |
| `V1_2027_Calendario11B.pdf` | 2,202,500 | `1dfdd260…` | **agrees** |
| `V1_2027_CalendarioTyT1erSem.pdf` | 2,269,755 | `7733de12…` | **agrees** |
| `V1_2027_CalendarioTyT2doSem.pdf` | 2,286,949 | `37664108…` | **agrees** |

`11B` now has **three readings across four days and two desks** at one length and one digest — the slate
of 2026-12-08, the drafting cell of 12-11, this cell today.

**The zero-font finding is confirmed with its control, by a third route.** In all four: `/Font`,
`/FontFile`, `/FontFile2`, `/FontFile3`, `/ToUnicode`, `/Widths` **zero** in raw bytes; `/ObjStm`
**zero**; `/Font` **zero** inside every one of the **ten** inflatable streams of **eighteen**;
**thirty-six** objects of the form `N 0 obj`. `/Image` **7**, `/XObject` **25**, `/DCTDecode` **1**,
`/Subtype/Form` **10**. One page: `/Type/Pages` carries `/Count 1`, and `MediaBox` is
`[0 0 595.27557 841.88977]`, which is A4. **Brief ruling 1 and ruling 2 both hold, and the zero is now two
instruments and three routes deep.**

### What the page actually paints — ITEM 1, and it is the piece's own second spine

The page object is `4 0 obj` in all four files and it reads, verbatim:

```
<</Contents 17 0 R /CropBox[ 0 0 595.27557 841.88977]/MediaBox[ 0 0 595.27557 841.88977]
  /Parent 2 0 R /Resources<</ExtGState<</FXE1 14 0 R >>/ProcSet[/PDF/ImageC]
  /XObject<</FXX1 15 0 R /Fm0 6 0 R /Im0 11 0 R >>>>/Rotate 0/Trans<<>>/Type/Page>>
```

**`/Contents` is an ARRAY of two streams** — `17 0 obj` is `[ 5 0 R 16 0 R ]` — and they inflate to
**78 bytes and 123 bytes, 201 in all**:

```
q / 595.2756 0 0 841.8898 0 0 cm / /Im0 Do / Q / /ADBE_FillSign BMC / q / /Fm0 Do / Q / EMC
q / 0 0 0 RG 0 0 0 rg 1 w 0 J 0 j / /FXE1 gs /SPenSDK_PAGE_LIST BMC / q 595.55127 0 0 842.78046 0 -.89068604 cm /FXX1 Do Q / EMC / Q
```

Resolved against the page's own resource dictionary:

| name | object | what it is | data |
|---|---|---|---|
| `/Im0` | 11 | **Image 1,055 × 1,491**, DeviceRGB, FlateDecode | **2,066,858 bytes in `11A` — 92.50% of the file** |
| `/Fm0` | 6 | Form, `ADBE_FillSign` `/Subtype/page`, BBox the whole page | 43 bytes, and it draws one more empty form |
| `/FXX1` | 15 | **Image 1,800 × 2,545**, DeviceRGB, SMask `13 0 R` (1,800 × 2,545 DeviceGray) | **14,056 bytes + a 5,353-byte mask — 0.87% of the file** |

**So the piece's sentence is wrong on three counts at once:** the page is not drawn by *a* content stream
but by two; the 78-byte stream paints `/Im0`, which is 1,055 × 1,491 and **not** 1,800 by 2,545; and it
does not paint one image *and nothing else* — it then draws `/Fm0`. The 1,800 × 2,545 image is painted
by the **other** stream and is **under one per cent of the bytes**, while the image the piece failed to
name is **92%** of them. Uniform across all four, re-measured per file:

| file | `/Im0` data | share | `/FXX1` data | its mask |
|---|---|---|---|---|
| `11A` | 2,066,858 | 92.50% | 14,056 | 5,353 |
| `11B` | 2,032,405 | 92.28% | 14,647 | 6,105 |
| `TyT1erSem` | 2,099,310 | 92.49% | 14,602 | 6,076 |
| `TyT2doSem` | 2,118,219 | 92.62% | 14,174 | 5,508 |

**The annotation was half right and the body took the wrong half.** All four annotation entries say
*its largest declared image is 1800 by 2545 pixels*, which is **true** — it is the largest by pixel
dimensions — and then say *ITS ENTIRE PAGE CONTENT STREAM IS 78 BYTES*, which is **false**, and the body
joined the two into one sentence that attributes the largest image's dimensions to the stream that does
not paint it. *An axis error of the eighth kind (#45, type/noun): the operand was a different object with
the same name in a different dictionary.*

**The provenance of the error is its own finding: it was licensed at cell 1.** The brief's §"The finding"
reads *each a single A4 page whose entire content stream is 78 bytes long and paints one image 1800 × 2545
pixels*. Four cells then carried it: EN draft, AR composition, EN annotation, AR annotation, and the
Editor's cell re-verified the 78 and the 1800 × 2545 **separately**, which is how a true figure and a true
figure make a false sentence. *The three defects this row has now inherited from a licence in its own
brief are the second instance of that class in nine days.*

### What the four files declare about themselves — added, not corrected

Read here for the first time, and it is better evidence for the finding than the sentence it replaces:

- `/Creator` and `/Producer` are **`Samsung Electronics`** in all four. `%PDF-1.7`.
- `/CreationDate` is **empty** — `()` — in all four occurrences in every one of the four files.
- `/ModDate`, last of four, Colombian time: `11A` **19 Nov 2026 15:43:40**, `TyT1erSem` **15:44:17**,
  `11B` **15:44:59**, `TyT2doSem` **15:45:45**. The first `/ModDate` in each carries no offset and matches
  the catalogue's `PieceInfo/SPenSDK_PAGE_LIST/LastModified` exactly: 15:40:34, 15:42:16, 15:43:53,
  15:44:47. **Every stamp that declares an offset declares `-05'00'`.**
- Each file holds **four** `%%EOF` markers and four `startxref` — three incremental saves after the
  first — and one `/Info 3 0 R` throughout.

**All four were written inside five minutes and eleven seconds on 19 November 2026, four days before the
notice that announced them, by software that names a handset maker as both its creator and its producer.**
That is the same class of fact as the zero fonts and it is checkable; one sentence of it is now in both
bodies.

### The weekday census — confirmed to the item, by element path

| population | claims | with a year | without |
|---|---|---|---|
| whole page, element text | **36** | **10** | **26** |
| body region, `<p>` index 2 to 26 inclusive — 25 elements, 25 non-empty | **33** | **10** | **23** |
| the two `<li>` items above the dateline | **3** | **0** | **3** |

Attributed by element path rather than by position in a string, which is how the third population was
found to be what it is: **31 claims sit in `p > strong`, 2 in a second `p`, and the remaining 3 in
`ul > li > em > u`.** 31 + 2 = the 33; the 3 are the teaser.

- Of the **10** dated: **9 correct on their weekday**; one not — `domingo 18 de abril de 2026`, and
  **18 April 2026 was a Saturday**. `domingo 18 de abril de 2027` occurs **once** and 18 April 2027 **is**
  a Sunday. The nine are 29 Jan 2027, 12 Feb 2027 twice, 18 Apr 2027, 11 Jun 2027, 22 Aug 2027,
  15 Mar 2027, 4 Jun 2027, 18 Feb 2028, exactly as the body lists them.
- Of the **23** undated in the body region: **21 fit 2027 only, 2 fit 2026 only, 0 both, 0 neither.**
- Of the **26** undated on the page: **23 fit 2027 only, 3 fit 2026 only.**
- Dateline `Bogotá, 23 de noviembre de 2026` — **a Monday.**

**And the paragraph distances the body states are integers, so they were checked as integers.** Counting
`<p>` elements from the dateline: the no-year `domingo 18 de abril` is in the dateline paragraph itself
(**p+0**); `domingo 18 de abril de 2026` is in **p+3** — the body says *three paragraphs later*; and
`domingo 18 de abril de 2027` is in **p+7** — the body says *four paragraphs further on*. **Both exact.**
`martes, 1° de diciembre` is in p+3 and opens a `registro y recaudo ordinario`; `lunes 7 de diciembre` is
in p+13 and opens a `preinscripción`. **Both carry the act the body names.**

### Quotations — twelve spans, each a literal substring of the served bytes

All ten Spanish spans the annotation lists occur in the raw bytes; nine occur exactly once and
`domingo 18 de abril` occurs five times. The en-dash entity span and the underline span both occur once.
**`202 7` occurs zero times**, so brief ruling 9 holds. `Icfes` **9** and `ICFES` **0** in the body region,
so ruling 6 holds. **Every diacritic is the register's own, in the annotation as well as the body**, in
both editions — the Uruguay class is clean here.

### The other two HTML registers

**Front page**: `V1_` **11**, `2027` **73**, **five** distinct hrefs matching `calendario` — the four PDFs
and the notice — and **six** uploaded PDFs in all, the other two being
`politica_tratamiento_proteccion_privacidad_datos_personales_icfes.pdf` (2025) and
`condiciones-de-uso-de-las-salas-vf.pdf`. Every figure agrees.

**`Cronograma de Evaluaciones`**: `<h1>` as quoted; `calendario`/`Calendario` **0/0**; `2027` **0**;
`abril` **2 raw / 0 text** and `agosto` **2 raw / 0 text**, both inside `monthNames` and
`monthNamesShort`; `Cronograma` **19/7** and `cronograma` **38/5**; the **only** PDF linked is the 2025
privacy policy, and **not one** of the four calendars is linked from it. Every figure agrees.
**Its byte length moved 494,439 → 494,818**, which is the two-back-end pair this register shows everywhere
— the same 379-byte step as the notice's 273,134/273,511 — so the body's *none of the three Icfes pages
can be identified by its bytes* is now confirmed on the third page by a **length** move as well as a
digest move, where the annotation had only two readings at one length.

### The two back ends — the identity claim confirmed, which is the one that matters

**Eight readings of the notice: eight distinct digests, two lengths — 273,134 seven times, 273,511 once.**
The mapping the annotation asserts is exact: **273,134 ↔ `WordPress 7.1.5` ↔ `jquery-migrate ver=3.4.1`**
and **273,511 ↔ `WordPress 7.2` ↔ `ver=3.6.0`**. And the claim the piece leans on is normalisation-free
and was tested as such: **the served text of a 273,134 reading and of a 273,511 reading have the same
sha256**, 13,811 characters under this cell's normalisation. *A comparison survives a change of ruler; an
absolute does not — which is item 4.*

---

## The five items

**1. The page content claim, in six places.** Both bodies (*"The page is drawn by a content stream
seventy-eight bytes long, which paints a single image measuring 1,800 by 2,545 pixels and nothing else"*)
and all four PDF entries in **both** annotations (*"ITS ENTIRE PAGE CONTENT STREAM IS 78 BYTES"*).
**Repaired in all of them**, with the two streams quoted, the three resources resolved by name to object,
dimension and data length, and `/Im0`'s 92% share stated. The conclusion is untouched: no font, no text,
one page, pictures.

**2. The census sentence names the wrong region, and the two editions do not say the same thing.** The
English annotation reads *THE WEEKDAY CENSUS, taken over the body region … THIRTY-SIX claims … of which
TEN state a year and TWENTY-SIX state none* — those are the **whole page's** figures under the **body
region's** name, and the English annotation carries the 33/23 population **nowhere**, while the body rests
a paragraph on it. **The Arabic annotation carries both populations correctly** — *ستٌّ وثلاثون … على
الصفحة كلِّها، وثلاثٌ وثلاثون منها في النثر* — and mis-names the region in the same clause. Repaired in
both: the census now declares the page and the prose separately and names neither as the other.
*This is the Editor's own item 3 one sentence further on — that cell repaired the region-declaration
sentence and left the sentence that counts over it.*

**3. The third 2026-only occurrence does not live where the English annotation puts it, and the Arabic
annotation had it right.** The English attributes it to *the page's own `og:description` meta*. It lives in
a **visible two-item `<ul>` above the dateline**, as `ul > li > em > u` — which is exactly what the Arabic
entry says, *«والثلاثُ الزائداتُ كلُّها في المقتطف الذي تخدمه الصفحةُ فوق سطر التأريخ»*, and what both
bodies say. **So this item is an English-only defect, and it is the second place in one entry where the
Arabic annotation was the more accurate of the two.** What neither edition had is the shape of the meta:
the `og:description` is a **truncation of that list**, carrying the whole of the first item and the first
six words of the second before stopping at an ellipsis entity, so it holds **two** of the teaser's three
claims and not the third, `domingo 22 de agosto`. **Repaired in both** — the channel in the English, the
truncation in both — because each body says the page *hands* the teaser to link previews, and what it
hands is shorter than what it serves. *The Arabic entry also records, correctly and alone, that this page
serves two disagreeing description tags; a third reading at this cell adds that there are **two**
`og:description` metas with different content plus one `name="description"`, and the two that are not the
teaser both carry a YouTube address.*

**4. Four served-text character counts and one word count are printed to the digit with no normalisation
named.** Measured here under six declared normalisations, the figures move:

| figure, as published | this cell's like-for-like | band across six normalisations |
|---|---|---|
| notice, whole page **13,828** | 13,811 | 13,811 – 13,918 |
| front page **13,756** | 13,740 | 13,740 – 13,834 |
| `Cronograma` **7,406** | 7,394 | 7,394 – 7,478 |
| body region **7,326** | 7,314 | 7,290 – 7,334 |
| `Cronograma` **1,045 words** | 1,033 | tokenisation-dependent |

**Every published figure sits inside its band and none is reproduced by a differently-routed reader**, and
the offsets are consistent at +17, +16, +12 and +12 — one method applied consistently, not an arithmetic
slip. The counts are properties of the document **and** of the reader, and a count whose ruler is unnamed
cannot be re-taken. **Repaired by naming the ruler** — character references resolved, `script`, `style`
and `noscript` removed, whitespace collapsed, paragraphs joined by one space — in the annotation of both
editions, and the body's one digit-exact pair now carries the method in the same sentence. *The body's
`about 7,300` was already right; the apparatus was the exact one.* *A derivation is not correct until its
units are, and a normalisation is a unit.*

**5. A vintage fact the piece does not carry, and the notice declares it.** The page serves
`article:published_time` **2026-11-23T07:09:51+00:00** and `article:modified_time`
**2026-12-04T21:13:46+00:00**. So the text quoted here is the **4 December state of a 23 November
notice**, eleven days on, and the self-contradiction about 18 April may have been in the document as
published or may have entered at that edit — **this desk cannot date it, and asked**:
`archive.org/wayback/available` returns `"archived_snapshots": {}` and the CDX index returns `[]`, so
**no capture of this notice exists anywhere to compare against.** Repaired by carrying both declared
timestamps and the undatability as a fence, in both editions. *Axis: vintage (#21). The piece says the
notice contradicts itself, which is true of the served document; it may not say when the contradiction was
written, and before today it did not know there was a question.*

**None of the five is a fabricated or a stale citation.** Every institution is real, every URL resolves at
the address the piece now cites, every figure the finding rests on reproduces at a third desk on a second
day. **Four of the five are claims this desk made about its own instruments or its own regions** — the
fifth is a question it had not asked.

---

## The nine non-numeric rows

| row | ruling | state |
|---|---|---|
| register | #43 | **PASS.** Eight entries, eight registers, each read in served text at the address cited; the 301 was repaired at cell 3 and the serving address is cited. |
| quotation | #46 | **PASS.** Twelve spans tested as literal substrings of the served bytes; diacritics the register's own in both editions, body and annotation alike. |
| clock | #46 | **PASS with item 5.** All weekday arithmetic is the civil calendar's; the notice's own two timestamps are now carried. |
| description-date | #47 | **PASS.** The still's `<desc>` and both `hero.alt` fields describe the drawing and not the register; the drawing is exact (verified at cell 3, re-read here). |
| seam | #48 | **PASS.** The three false readings the brief fenced — pixel data as text, `BT` in image bytes, `202 7` — are each reported as method and none as a finding. |
| re-read scope | #53 | **ITEM 4.** A region's name was repaired at cell 3; its ruler is repaired here. |
| date referent | #62 | **PASS.** Every 2027 date is attributed to the announcement of 23 November 2026 (ruling 4, #117). |
| forced determination | #86 / #134 | **PASS.** The one named human's title is read off the register's own feminine article and feminine title in one clause; no determination of this desk's own. Hand-off reads 1 of 1. |
| asset prose | row I | **PASS.** Both `alt` fields were repaired at cell 3; re-read here against the SVG — 4 rects at 106 × 150, 36 lines at pitch 26, 26 at height 40 and 10 at 120, the orange at ordinal 7. Exact. |

---

## Schema, assets, flag

- **Caps.** EN `title 61/100`, `dek 199/200`. AR `title 50/100`, `dek 175/200`. **The English dek is one
  code point from the cap and the repairs above do not touch it. Cell 8 re-reads it.**
- **`related:` resolves, four of four**, each `approved: true` in **both** editions, EN and AR rail counts
  identical: egypt-baccalaureate 4, kuwait-ccet 3, singapore-psle 5, georgia-pisa 5 — **room 2, 3, 1, 1,
  total 7 against the inbound limb's minimum of one.** Re-read from disk at this cell; **cell 8 re-reads
  it again on the day**, per the 2026-11-27 amendment.
- **Assets on disk.** `web/public/stills/2026-12-11-colombia-icfes-four-calendars-no-fonts.svg` 4,956
  bytes, 5 `<rect>` and 36 `<line>`; `web/public/og/…png` 1,189 bytes.
- **Flag.** `approved: false` in both editions, and **`grep -rl '^approved: true'` over every file whose
  path carries this slug returns nothing** — no stale staging duplicate (#18, the 07-11 trap).
- **Observation, not an item, and not this run's lane:** this still carries a `<desc>` and **no
  `<title>`**, and **21 of the 80 stills on disk are the same** — a convention that drifted, on served
  assets. Nothing served is wrong. Raised for the daily run; a content run does not open it.

---

## What cell 8 owes

1. **Re-read the English dek** — 199 of 200 code points.
2. **Re-derive the rail room from disk** and write the reciprocal edges from this piece's own final
   `related:`, both editions, in the flip commit.
3. **It may not ship before Monday 2026-12-14**, and it carries no day: rows 1 to 7 cover 12-14 to 12-20.
   **This row is the edition's spare and its eighth piece against a floor of six.**

## The envelope, recorded rather than left unsaid

The brief's envelope was 1,250 words and was amended at cell 2 to **1,520**; cell 3 measured the body at
**1,531** and did not cut it, for the brief's stated reason — *an envelope is a discipline against padding
and not against provenance.* **The five repairs above add 145 words of body prose in English and 149 in
Arabic**, so the body now runs about **1,676** by cell 3's method, **156 over**. Every added word is one of
three things and none is an elaboration: the two-stream account that replaces a false sentence (and the
one sentence of what the four files declare about themselves, which is the evidence the false sentence was
standing in for); the two declared timestamps and the absent archive, which is a fence the piece did not
have; and the normalisation beside the two digit-exact character counts. **The Verifier does not own the
envelope and is not claiming a dispensation**: the overrun is itemised here so cell 8 can see what it is
made of, and the Editor may still cut at any of the three.

*The parity of the increment is itself a check: +145 English and +149 Arabic, on five repairs applied to
both editions in the same cell.*

**PASS. The row stands at 7 of 8 and owes nothing but its flag.**
