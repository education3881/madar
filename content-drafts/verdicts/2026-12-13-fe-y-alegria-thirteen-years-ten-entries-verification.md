# Verifier's verdict — `2026-12-12-fe-y-alegria-thirteen-years-ten-entries`

**Cell 6. 2026-12-13 (Asia/Dubai), morning content run. Edition 09, row 1.**

**VERDICT: FAIL WITH ITEMS — SIX ITEMS, ALL SIX REPAIRED IN-RUN → PASS.**

**The piece's spine reproduces to the digit and the piece's own emphasised sentence about it is false.**
The heading that names thirteen years, the list that holds ten, the three absent years, the eleven links,
the three readable documents and the twenty-four chart entries were all re-derived here from an
independent fetch, and every one of them agrees — several by a route the first three cells did not take.
What does not survive is **what the piece says is NOT on the Issuu pages**: both of the two it measured
serve the report's own title and the day the federation put it there, in served text, so *"No word of the
report is"* is wrong on the bytes it was measured against, and the three JSON field names behind it are an
instrument's vocabulary rather than the document's description. **That is ruling #163 in the direction
that costs a claim, and the control was already in the drafting desk's hand** — the 3,055 characters of
extracted text it had quoted from.

Four of the six items are in both editions. One is in the English annotation alone, with **the Arabic
already correct**. One is in both annotations.

---

## Independence, and what makes this a second channel

Cells 1, 2, 3 and 4 were the **2026-12-12 morning content run's**; cell 5 was the **2026-12-12 evening
content run's**. This is a third run on a later day, so 2026-09-06 is satisfied with room: **the drafter is
not the verifier, the editor is not the verifier, and the Arabic gate is not the verifier.**

The row's own flag cell said in writing what this cell owed: *"the piece's central claims — thirteen years
named against ten listed, three readable documents of eleven links — have still been derived at ONE desk
only."* Both are now derived at two, and the route is different in five ways:

| the four cells before | this cell |
|---|---|
| the ten years read off each `<li>`'s visible text | the ten read that way **and** the grid counted as `<li>` containers, then the chart counted as **`directorio-item` containers** rather than as title strings |
| two of the eight Issuu addresses opened | **all eight opened**, and their served text parsed for the publisher block rather than searched for field names |
| string counts over the chart's bytes | **each of the twenty-four entries enumerated with its name, its title and its territory**, printed in full |
| a page's character total | the total **decomposed** into nav, body and footer against a second page of the same register |
| byte lengths compared across desks | byte lengths compared **across readers of one file**, with the line endings counted |

**Three of the six items are things no re-fetch of the same spans could have found**, because the figure
and the register agree and the error is in what the sentence conditions the figure on.

---

## The figure trace. Eight axes, and the nine non-numeric rows beside them

Independently fetched at this desk on 2026-12-13, browser-shaped UA, direct, no archive in the loop.

### The five HTML registers — byte lengths, and one of them is a measurement of the reader

| register | this desk, binary | piece's figure | verdict |
|---|---|---|---|
| `/cifras` | **101,215** | 101,215 | **agrees** |
| `/estadisticas` | **47,634** | 47,634 | **agrees**, third reading across three days |
| `/organigrama` | **58,471** | 58,471 | **agrees** |
| `/quienes-somos` | **50,202** | 50,202 | **agrees** |
| `/coordinacion-general` | **58,007** | 58,007 / 58,005 | **ITEM 6** |
| `actualidad.feyalegria.org/cifras` | **101,583** | 101,583 | **agrees** (brief ruling 8) |

And the `www` page's markup links to `actualidad.feyalegria.org/cifras#memoria-federativa` **exactly
once**, re-counted — so the register names its own second back end, as ruling 8 requires.

### Character counts, by this desk's own instrument, declared method

Script, style and noscript elements removed, comments removed, tags stripped, entities unescaped,
whitespace collapsed:

| register | this desk | drafting cell | Arabic gate's third instrument |
|---|---|---|---|
| `/organigrama` | **3,072** | 3,072 | 3,094 |
| `/coordinacion-general` | **3,188** | 3,188 | 3,218 |
| `/quienes-somos` | **3,217** | 3,217 | 3,238 |
| `/estadisticas` | **1,512** | 1,512 | — |

**Four for four to the digit, at a fourth desk.** The annotation's standing declaration — *a character
count of served text is a property of the reader as well as of the document* — is right, and the spread it
declares is between the drafting desk and the Arabic gate, not between either and this one. *The figure
that reproduces is the one whose method is written down.*

### The heading and the list — confirmed, and the grid counted structurally

`<h3 id="memorias-grid-titulo" class="memorias-grid-titulo">Memorias (2012 - 2024)</h3>`, **quoted
character for character including the spaced hyphen.** Thirteen years.

The `<ul class="memorias-grid">` holds **exactly ten `<li class="memorias-item">`**, counted as elements.
Their visible labels, read off their own text: **2024, 2023, 2020, 2019, 2018, 2016, 2015, 2014, 2013,
2012.** So **2017, 2021 and 2022** are absent. **Agrees.**

**Brief ruling 2 holds and the trap is real.** Items 1 and 2 are served from `/uploads/2025/10/15120856/`
under the label 2024 and `/uploads/2024/12/30100348/` under the label 2023 — a first-four-digits reading
does return 2025 and 2024 and does make 2023 look absent. The piece reports it as a filing date and makes
no claim of discrepancy. **Carried.**

`MEMORIA 2025` sits at byte offset **69,689** and the grid opens at **79,717**, so *above* is confirmed
positionally and not by reading. Its target is on `feyalegria-static.s3.us-east-1.amazonaws.com`, which
**none of the ten list items uses** — re-checked over all ten hrefs. **Agrees.**

### The eleven links — three documents, and all eight of the other eight opened

| | bytes | content type | piece's figure |
|---|---|---|---|
| MEMORIA 2025 | **33,806,563** | `application/pdf` | 33.8 MB · **agrees** |
| MEMORIA FEDERATIVA 2024 | **8,388,325** | `application/pdf` | 8.4 MB · **agrees** |
| memoria 2023 | **4,586,290** | `application/pdf` | 4.6 MB · **agrees**, and to the digit against the Editor's cell |

All **eight** Issuu addresses answer **200**, `text/html`, 130,636 to 134,788 bytes, and yield 3,055 to
3,092 characters. The 2012 address returns **130,636 bytes and 3,055 characters** and the 2013 returns
**3,061** — **both agree to the digit.** `publicationTitle`, `documentId` and `publishedDate` return
**zero** on all eight, and `pageCount` returns **one**; `Fe y Alegr` returns **seven** on the 2012 page.
Every figure in the body agrees. **See ITEM 1 for what the sentence beside them says.**

### The chart — twenty-four entries, enumerated

Counted as `<div class="directorio-item">` containers, which is a second route to a number the first three
cells took off title strings: **24 containers, 24 entries.** One `Coordinador General`, **22**
`Director Nacional`, **1** `Director de`. `Directora` **0** and `Coordinadora` **0**, taken with the
control that had to succeed — `Director` as a whole word **23**, `Directores` a further **1**. `SJ` as a
whole word **17**, punctuated **9** with a preceding comma and **8** without. `Compañía de Jesús` **0** on
this page against **1** on `/coordinacion-general` and **2** on `/quienes-somos`. **Every one of these
eleven counts agrees with the draft.**

`Dani Villanueva SJ · Coordinador General · Fe y Alegría Internacional`, `Villanueva` occurring exactly
once. `Martín Iriberri, SJ · Director de · Fe y Alegría España-Entreculturas`. The footer's two literal
spans, `Calle 35 # 21-19 La Soledad, Bogotá,` and `Colombia. CP: 110311`, each once. **All agree.**

**And the enumeration settles the cross-check the piece asserts** — see ITEM 3.

### Brief ruling 7 — the two forbidden figures

`800.000`, `800,000`, `90%` and `más del 90`: **zero occurrences in either edition.** No figure about any
student, school, teacher or sum of money is anywhere in this piece. **Carried.**

### Brief ruling 6 — the diacritics

Every ASCII-folded Spanish form that occurs in the English file was located positionally: **all of them
except one sit inside source 1's own record of the Arabic gate's repair**, and the one outside is the
English phrase *the Society of Jesus*, which owes no diacritic. The Arabic file carries **none** of them.
**Carried in both editions** — and the hits are 2026-09-14's lesson exactly: the folded forms' legitimate
home is the prose about the fold.

### Schema caps, rails, assets, flag

- **EN title 56 / 100, dek 191 / 200. AR title 62 / 100, dek 190 / 200.** All four inside.
- **`related:` four slugs, all four resolving, all four `approved: true` in BOTH editions**, identical
  lists in EN and AR.
- **The rail arithmetic, re-counted from disk today over a board that has grown since cell 2 measured it.**
  Each of the four targets carries 4 outbound rails, so room **2** each, identical in EN and AR — total
  room **8** against `qa_body_links`'s inbound minimum of **1**. The board is now **eleven** held rows, not
  the nine cell 2 counted — eight Edition 08 rows in the collection and three Edition 09 rows in drafts —
  and **Edition 09 row 2, commissioned the same day, wants three of these four targets.** Cell 2's
  conclusion *"none is contested"* is therefore stale and **its consequence is stronger than contention-free**:
  each contested target has room **2** and exactly **2** claimants, so both rows can pay in full and
  neither can strand the other. Morocco is uncontested. *A rail cap is a property of the board on the day,
  so it was re-counted rather than re-quoted.*
- **Still and og card: correctly absent.** Cell 7 is the next cell; the pair is still in
  `content-drafts/drafts/` and reaches the collection at cell 7 by design.
- **Flag state (#18): `approved: false` in both editions, exactly one occurrence each, and `grep -rn
  "approved: true"` over every file bearing this slug returns NOTHING.** No stale staging duplicate. The
  flag may not move before **2026-12-21**.

---

## The six items

### ITEM 1 — *"No word of the report is"* is false, and the three zeros behind it are the instrument's vocabulary. BOTH BODIES.

The body reads:

> The federation's name is in those bytes — seven times, in the page's title and metadata. **No word of
> the report is.** […] Counted over the raw bytes of both, the fields a document would be described by
> return nothing: `publicationTitle` zero, `documentId` zero, `publishedDate` zero.

Both pages' **served text** carries the report's own title, its publisher and the date it was put on the
service:

| address | title in served text | published on | publisher |
|---|---|---|---|
| `memoriafifya2012` | **Memoria FIFyA - 2012** | **Jun 10, 2021** | Federación Internacional de Fe y Alegría |
| `memoriafifya2013-espanol` | **Memoria FIFyA - 2013/ES** | **Jun 10, 2021** | Federación Internacional de Fe y Alegría |

Each of those spans is a **literal substring of the raw bytes**, server-rendered, not a script value:
`Published on` returns 1 in the raw bytes of all eight, and `Memoria FIFyA` is literal in seven of them.

So the title of the report *is* a word of the report, and **the document IS described** — by title,
publisher and upload date — in exactly the 3,055 characters the drafting desk had already extracted and
quoted from. The three zeros are the names of three JSON keys this page does not happen to use; an
instrument that asks for three field names and finds none has measured its own vocabulary. **#163, in the
direction that costs a claim, and the control was in the drafting desk's own hand.**

**And the repair is a stronger piece, with a figure it did not have.** All eight addresses were read here:
**seven of the eight were put on the service on ONE DAY, 10 June 2021** — the labels 2012, 2013, 2014,
2015, 2016, 2018 and 2019 — and the eighth, 2020, on **1 February 2022**. The federation did not lose
eight years of its record; it uploaded seven of them in one batch, nine years after the oldest of them,
to a service whose answer to a request is its own product page. **The claim the bytes support is that the
service serves the report's title and the day the federation put it there, and nothing of its contents.**
That is brief ruling 3 satisfied more exactly than the sentence it licensed: the claim is now about
**content** and about nothing else.

**REPAIRED in both bodies and in source 6's annotation in both editions.**

### ITEM 2 — *"about 3,200 characters on what the Coordinador General is"* is the whole page, and the piece separates furniture from body two sections earlier. BOTH BODIES.

3,188 is `/coordinacion-general`'s entire served text. Decomposed here:

| run | characters | what it is |
|---|---|---|
| page head to the banner | **900** | the title line and the nav menu this register repeats on every page |
| the banner to `Noticias relacionadas` | **1,112** | **the post** |
| of which the three paragraphs alone | **889** | the post's prose |
| `Noticias relacionadas` to the end | **1,176** | four news teasers — UNICEF, an acción pública meeting in Bogotá, Venezuela, the Dominican Republic |
| the shared footer | **380** | identical, character for character, with `/estadisticas`, `/quienes-somos` and `/organigrama` |

So the figure is **roughly three times its subject**, and the subject's own measurement is 1,112. **The
piece makes this exact distinction about the page two sections later** — *"Its whole body is the navigation
furniture the register repeats on every page"* — and drops it here. *A frequency or extent claim needs its
population separated from its furniture before it is a claim at all: met on an OECD report, on a ministry
register, and now twice inside one body, two sections apart.*

**REPAIRED in both bodies: the measured 1,112 with the furniture named, and the 3,188 kept as the page's
total.**

### ITEM 3 — *"its twenty-three national directors"* contradicts the body's own count two paragraphs earlier. BOTH BODIES, BOTH ANNOTATIONS.

The body says, correctly, *"one Coordinador General, twenty-two titled `Director Nacional`, and one titled
`Director de`"*, and then calls all twenty-three **national directors**. The chart gives that title to
**twenty-two**; the twenty-third is `Director de Fe y Alegría España-Entreculturas`, which the body itself
distinguishes. Source 1's annotation carries the same noun — *"the chart independently carries 23 national
directors."* **Axis 8: same digits under a different noun are a different figure.**

**And the repair makes the cross-check stronger, because the twenty-three were enumerated here and name
twenty-three DISTINCT territories with no duplicate:** Argentina, Bolivia, Brasil, Chad, Chile, Colombia,
Cuba, Ecuador, El Salvador, España, Guatemala, Haití, Honduras, Italia, Madagascar, Nicaragua, Panamá,
Paraguay, Perú, República Democrática del Congo, República Dominicana, Uruguay, Venezuela. The drafting
cell asserted the 23 as a count of directors and never enumerated the countries; the independent check on
`23 países` is a **list**, and it is now on file.

**REPAIRED in both bodies and in source 1's and source 2's annotations in both editions.**

### ITEM 4 — the acronym-and-its-meaning sentence breaches the brief's ruling 5, which the piece's own annotation obeys. BOTH BODIES.

Brief ruling 5: *"What it may not do is present the second as the expansion of the first."* The body's
closing sentence of that paragraph reads *"The register holds the acronym and its meaning in different
rooms"* — which asserts that `la Compañía de Jesús` is the meaning of `SJ`, a pairing no page of this
register makes. **Source 3's annotation states the fence correctly in its own words** — *"nothing on these
three pages states that the suffix means the Society of Jesus"* — so the annotation and the body disagree
about whether the register says it.

**#19: the guardrail must be in the sentence.** Repaired to say where each sits without asserting the
pairing. The preceding clauses — *it never says what the letters stand for* — were already right and are
untouched.

**REPAIRED in both bodies.**

### ITEM 5 — *"The footer also reads 'Copyright 2026'"* is a quotation no register wrote. ENGLISH ANNOTATION ONLY; THE ARABIC IS ALREADY CORRECT.

The register writes `<p>Copyright &copy; 2026 Federación Internacional <strong>Fe y Alegría</strong></p>`,
which renders *Copyright © 2026 Federación Internacional Fe y Alegría*. The span `Copyright 2026` occurs
**zero** times in the served bytes and **zero** times tag-stripped. **The Arabic annotation of the same
entry reads `'Copyright © 2026'` and is a literal substring.**

This is the **fifth** instance of the class the Arabic gate repaired four of hours earlier, and it survived
that sweep because **its cause is different**: the four had one cause, this register setting its own name
in bold, and this one's cause is an HTML entity. *A sweep scoped to the cause it found cannot reach an
instance of the class with another cause — and the edition that was right this time is the Arabic one,
which is the second time this fortnight the asymmetry has run that way.*

**REPAIRED: the `©` restored.**

### ITEM 6 — the "two-byte move with no change of document" is a property of the READER, not of the fetch. BOTH ANNOTATIONS.

Source 3 reports *58,007 bytes at the Arabic gate's reading against 58,005 at the drafting cell's, A
TWO-BYTE MOVE WITH NO CHANGE OF DOCUMENT, so the length is a property of the fetch.* It is not.

`/coordinacion-general` holds **exactly two CRLF line endings** and **zero lone CR**. A reader that opens
the bytes in text mode with universal-newline translation loses one byte per CRLF and gets **58,005**; a
reader that counts the bytes gets **58,007**. Both readings are of byte-identical documents.

**The control is the other four pages of this piece, read by the same two instruments: `/cifras`,
`/organigrama`, `/quienes-somos` and `/estadisticas` hold ZERO CRLF, and all four reproduce to the digit
across three desks.** This is the only page in the piece whose length has ever disagreed, and it is the
only one with a CRLF in it. *An instrument's own normalisation reported as a property of the world — the
same family as ITEM 1, from the other end, and the cheapest control this piece had available.*

**REPAIRED in both annotations: the cause named and the two readings stated as byte-identical.**

---

## What is NOT an item, and was checked

- **The Issuu chrome quotation.** The body prints seven spans separated by `·`. Each is a literal
  substring of the served text, and the `·` is a list separator, not an ellipsis inside one quotation —
  source 6 lists them individually in quotation marks, which is the form that licenses it. The run as
  served is longer (*Skip to main content Issuu Search Read Features Flipbooks…*), and the body does not
  claim to print it whole. **Clean.**
- **Brief ruling 4, the gender fence.** The chart names `Liliana Cortés` and `Nicolasa Ortiz Maldonado`
  among its twenty-four, and both carry the masculine `Director Nacional`. The piece names neither, assigns
  no gender to anyone but Dani Villanueva, reads his off the printed `Coordinador` with `Coordinadora` at
  zero, and says in its own text that the chart tells a reader nothing about which of its directors are
  women. **#134 carried exactly.** `named humans — gender read from register: 1 of 1` stands.
- **Respect for religion.** `SJ` on seventeen of twenty-four entries is reported as the register prints it
  with no commentary on the order, the Church or faith-based schooling. The directive's Edition 09 note and
  the brief's standing prohibition are both carried. **Clean.**
- **Brief ruling 1.** Not one date, figure or string from inside any of the three PDFs or any of the eight
  Issuu documents appears anywhere in either edition — re-checked after ITEM 1's repair, which cites the
  **service's** page and not the document. **Clean, and the repair tightens it.**
- **The `/estadisticas` character disagreement.** 1,512 at this desk, matching the drafting cell against
  the research desk's 1,672. The annotation declares the disagreement and prints its own figure with its
  method. **Correctly handled, and the finding — no statistic on the page — reproduces in full**, including
  the breadcrumb `INICIO > ACTUALIDAD > ESTADISTICAS`, the single news teaser, the zero hrefs containing
  `estadisticas` on `/cifras`, and the one on the page itself being its own category feed.
- **`Estadisticas` four and `ESTADISTICAS` once against zero accented forms.** Agrees over the raw bytes.
  *(A served-text reading returns three for the first; the annotation says "counted over these bytes", which
  is the raw-byte figure, so the ruler is named.)*
- **The envelope, and this cell BREAKS IT AND SAYS SO.** The drafting desk held the body at **1,158**
  against a hard 1,150 and wrote down why. The six repairs are net **+89 words** measured at this desk on
  one instrument before and after — 1,217 → **1,306** — which puts the body at about **1,247** on the
  drafting desk's own convention, **97 words over a hard envelope**. *(The first draft of this verdict said
  +71 before the count was taken, and the count was taken. A verdict about figures does not get to estimate
  its own.)* **It was cut twice to get there**, by the test the drafting cell itself wrote: the
  enumeration of the twenty-three territories went to the annotation where it is published anyway (#114),
  and three sentences of commentary on the batch upload went out entirely. What is left is the correction
  and its evidence. **This overrun is 97 against the ICFES row's 261 that the brief names as the length not
  to acquire**, and the Editor owns the call; the alternative is a body that keeps a false sentence to stay
  inside a word count. **AR 1,070 against EN 1,306 is a ratio of 0.82, inside the house band**, so the two
  editions moved together.

---

## Verdict

**FAIL WITH ITEMS — six items. All six repaired in-run, in both editions, and re-verified.** The piece's
finding stands and is now derived at two desks by two routes: the federation's own heading names thirteen
years, its list holds ten, and of the eleven documents it links three are the document. **Cell 6 closes.
The row stands at 6 of 8 and owes cell 7 and its flag. The flag may not move before 2026-12-21.**

*The six divide cleanly into two kinds, and the division is the thing worth carrying. Two are quotations
and nouns — a missing `©`, twenty-two directors called twenty-three — and any careful reader of the
register beside the draft would find them. Four are not about the register at all: they are about what an
instrument's silence was taken to mean, what a page-level total was conditioned on, and which operand a
disagreement belongs to. **Every one of those four reads, at the figure, as a confirmed number** — the
3,188 is right, the three zeros are right, the 58,005 and the 58,007 are both right — and that is why four
cells and three desks passed over them. A figure can be correct and its sentence false, and the only
instrument that separates them is a reader who asks what the number is conditioned on.*
