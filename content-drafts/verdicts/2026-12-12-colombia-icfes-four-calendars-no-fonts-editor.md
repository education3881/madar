# Editor's verdict — `2026-12-11-colombia-icfes-four-calendars-no-fonts`

**Cell 3. The Editor's five tests. 2026-12-12 (Asia/Dubai), MORNING content run. Edition 08, row 8.**

**VERDICT: RETURN WITH ITEMS → FIVE CORRECTIONS APPLIED IN-RUN → RE-VERIFIED PASS, all five tests.**

The piece is right about Colombia and it was wrong about itself five times. Every load-bearing figure in
it reproduced at this desk from a fresh read; the five corrections are all in the apparatus, and four of
the five are claims this desk made about its own instruments rather than about the register.

---

## Test 1 — Sourcing reality. RETURN, then PASS.

Every one of the eight cited documents was re-fetched at this cell on 2026-12-12 with a browser-shaped
user agent, direct from this runner, no archive in the loop. **Seven of eight resolve to the document the
piece claims, and the eighth resolves to it at a different address.**

**The four calendars are a byte-identical control one day and one desk later.** All four lengths and
**all four sha256 digests** come back exactly as the annotation records them:

| file | bytes | sha256 (head) | annotation agrees |
|---|---|---|---|
| `V1_2027_Calendario11A.pdf` | 2,234,326 | `ce1a3305…` | yes |
| `V1_2027_Calendario11B.pdf` | 2,202,500 | `1dfdd260…` | yes |
| `V1_2027_CalendarioTyT1erSem.pdf` | 2,269,755 | `7733de12…` | yes |
| `V1_2027_CalendarioTyT2doSem.pdf` | 2,286,949 | `37664108…` | yes |

**And the zero-font finding was re-derived with a differently-written probe, including its control.** In
all four files: `/Font`, `/FontFile`, `/FontFile2`, `/FontFile3`, `/ToUnicode`, `/Widths` all **zero** in
raw bytes; `/ObjStm` **zero**, which is what makes the other zeros admissible; `/Font` **zero** inside
every one of the ten inflatable streams; `/Image` 7, `/XObject` 25, `/DCTDecode` 1. **The page content
stream is 78 bytes and reads verbatim what the annotation quotes it as reading.** Brief ruling 2 is
satisfied and the satisfaction is now two independent instruments deep.

**The weekday census — the spine, and what this cell was told to be hardest on — reproduces to the
item.** Re-derived here by a regex over the served text of a fresh reading, with the weekday arithmetic
taken from the civil calendar and not from the register:

- Whole page: **36** claims of the form weekday-day-month, **10** stating a year, **26** not.
- Body region: **33** claims, **10** with a year, **23** without. Teaser above the dateline: **3**, none
  with a year. Both populations as the draft states them.
- Of the 10 dated: **9 correct on their weekday**, and one not — `domingo 18 de abril de 2026`, where
  18 April 2026 was a **Saturday**. 18 April 2027 **is** a Sunday.
- Of the 23 body claims with no year: **21 fit 2027 only, 2 fit 2026 only, none is ambiguous and none is
  wrong in both years.** The two are `martes, 1° de diciembre` (Tue 2026, Wed 2027) and
  `lunes 7 de diciembre` (Mon 2026, Tue 2027).
- Dateline `Bogotá, 23 de noviembre de 2026` — a **Monday**, as the body says.

**Every quoted span was tested as a literal substring of the served bytes**, not of a normalised reading:
all ten Spanish spans occur, nine of them exactly once. **`202 7` occurs zero times**, so brief ruling 9
held. `Icfes` **9** and `ICFES` **0** in the body region, so ruling 6 held.

**The `Cronograma de Evaluaciones` page reproduces on every count:** 7,406 characters of served text,
1,045 words, `calendario` and `Calendario` **0/0**, `2027` **0/0**, `abril` **2 raw / 0 text** and
`agosto` **2 raw / 0 text** inside `monthNames` and `monthNamesShort`, `Cronograma` 19/7 and
`cronograma` 38/5, the `<h1>` as quoted, and **the only PDF linked from it is the 2025 privacy policy** —
not one of the four calendars. **The front page reproduces too:** 13,756 characters of served text,
`V1_` 11, `2027` 73, five `calendario` hrefs, six uploaded PDFs with the other two being the privacy
policy and the room-use document.

### The five items, and all five are repaired in both editions

**1. A citation at an address that does not serve it.** The eighth entry cited
`https://www.icfes.gov.co/resultados/` and recorded it `http 200`. **That address answers 301** — three
readings — to `…/evaluaciones-icfes/resultados/`. The document was read: the redirect target serves
**503,765** bytes on two of three readings today, which is the entry's own figure to the digit, so the
drafting cell followed the redirect and wrote the status of the destination against the address of the
origin. Repaired to the serving address with the 301 recorded. *The China reachability read of
2026-11-29 settled this shape in the other direction — `moe.gov.cn` 302s to the http form, "so the http
URL is the citable one". A status is a property of the address asked, not of the document received.*

Its served text also moved **8,869 → 8,762 characters in one day**, with the byte lengths matching the
two-back-end pair. It is cited for no claim, so this costs the piece nothing; it is recorded because an
unrecorded 107 reads as a measurement error, and because the body's stability claim is about the two back
ends on one day and says nothing about across days.

**2. A stream count that was an object count. `35` → `18`.** The annotation said *every one of this
file's 35 streams was decompressed where decompressible, 10 of them*. The file holds **eighteen**
`stream`/`endstream` pairs — counted three ways that agree, the keyword, its terminator and the
non-greedy pairing — and **thirty-six** objects of the form `N 0 obj`. **The 35 is the object count, one
short, wearing the word STREAM.** Uniform across all four files: 18 streams, 10 inflatable, 36 objects.
The conclusion is untouched, because the route that carries it is the ten that inflate and `/Font` is
zero inside all ten. *A figure printed only in an annotation is still published (#114), and this one was
wrong in both editions.*

**3. A region that named itself smaller than it had measured.** The annotation declared the body region
as *from the `p` element opening with the dateline to the end of the element closing the last dated
sentence* and gave it as **25 `p` elements and 7,326 characters**. That boundary yields **23 and 6,839**.
The 25 and the 7,326 are the region reaching **two paragraphs further**, to the end of the notice's last
prose paragraph before its contact block — re-measured here, 25 of 25 non-empty and 7,326 characters, to
the digit. **The boundary clause is repaired and the figures are not.** The claim counts are unaffected in
either reading, because neither extra paragraph carries a date of that form, *which is exactly why the
error survived the drafting cell's own arithmetic: the number it would have broken was not the number it
was attached to.* The brief told this cell to check that the 36 and the 10 were counted over the body
region and not the `<main>` region. They were. What was wrong was the region's **name**, and a region's
name is as load-bearing as its number.

**4. A claim about the user agent, withdrawn.** The annotation said *a bare `curl/8.5.0` user agent is
served 4,940 bytes instead, so the figures above belong to a browser-shaped request.* Re-measured: a bare
`curl/8.5.0` is served the **whole** page on five consecutive readings — 513,908 once and 513,563 five
times, the same two-back-end pair a browser gets — a request with **no `User-Agent` header at all** is
served 513,563, and the notice answers a bare `curl/8.5.0` at 273,511. **The 4,940 does not reproduce in
seven readings.** Its honest reading is a transient refusal recorded as a property of the request: 4,940
bytes is the shape of a challenge page, not of this register — `moeys.gov.kh` at 266 bytes of
*Request Rejected*, one register further on. **The entry's figures stand on better ground than the
withdrawn sentence gave them**, because they now reproduce under every user agent tried rather than
under one.

**5. A hero alt that contradicted itself in both languages.** Both `hero.alt` fields read *thirty-six
**short** uprights stand on one level* and then *Twenty-six are short … Ten stand three times as tall.*
The adjective is removed in both. **The still's own `<desc>`, written in the same cell, is correct** —
and its geometry was verified here against the drawing: 4 rects 106×150 at x = 170, 320, 470, 620, pitch
150 and gap 44; 36 lines at pitch exactly 26 from x = 170 to x = 1080, all on y = 520, **26 at height 40
and 10 at height 120, exactly three times**; the ten tall at ordinals **6, 7, 8, 10, 11, 13, 14, 21, 29,
36**, which is the census's own set in document order; the one orange upright at x = 326, **ordinal 7**,
the middle of the three consecutive tall ones, which is `domingo 18 de abril de 2026`. The drawing is
exact to the item and the prose beside it was not. *Seventh asset-prose defect in ten days, and the
first found in an `alt` while the `desc` of the same drawing was right.*

**None of the five is a fabricated or a stale citation**, which is what Test 1 parks a draft for. Every
institution is real, every URL resolves, every figure the piece leans on reproduces. **Four of the five
are claims about this desk's own instruments** — a count's noun, a region's name, a fetch's cause, a
drawing's description — which is the same class the brief's own ruling 3 was written about.

## Test 2 — Specificity. PASS.

Colombia; one named agency with its short form as the agency writes it; four named documents; 23 November
2026; the 2027 calendar; a registration window opening 1 December. **The named human is substantive and
not decorative:** `la Directora General (e) del Icfes, Maribel Castro Flórez`, quoted on the act this
piece is about, with the `(e)` carried in the register's own parenthesis. **Her title's gender is read
off two morphemes the register prints in one clause** — the feminine article and the feminine title — so
#86 clause 1 as amended by #134 needs no determination of this desk's own, and the hand-off line reads
1 of 1 correctly. The piece cannot be relocated by find-and-replace: its spine is four specific files and
one notice's own arithmetic.

## Test 3 — The why-now. PASS.

Paragraph one gives the date of publication. The reader learns in the first two paragraphs that the
calendars for next year's four state examinations are out and that all four are pictures. The
registration window the notice announces opened eight days after it. That is a live reason, not an
encyclopedia entry.

## Test 4 — The dignity check. PASS.

A senior Colombian educator would recognise this. **The piece says the good thing plainly and in its own
voice** — *"The timeliness is real and worth saying plainly: the calendar was published in November 2026
and the first sitting is in April, so a family planning around Saber 11 calendar B has five months'
notice"* — and it gives the agency its own stated purpose in the agency's own words before reporting what
the documents cannot do. The accessibility consequence is stated once, flatly, without moralising. **No
figure about any student, school, teacher or sum of money is asserted anywhere**, which the brief
required and which this cell verified by reading for one. The year error is reported as the register's
own contradiction repaired by the register's own day-names, not as a lapse of anyone's.

## Test 5 — Fit with the long arc. PASS.

This is the fifth Edition 08 piece whose finding is the **form** a public register publishes in rather
than the content of what it publishes, and the set is becoming the edition's argument: dead links in
Brazil, a host that refuses a reader in Peru, three names and three clocks in Jamaica, a fourth sitting
called the fifth in the Dominican Republic, and here four authoritative documents with no text in them.
It could not appear in another education publication, because no other publication is reading these
documents as documents.

---

## Dispositions, and what the next two cells owe

1. **Caps.** `title 61/100`, `dek 199/200` in English; `title 50/100`, `dek 176/200` in Arabic. The
   English dek is **one code point** from the cap and is left as it stands, because it is accurate and
   nothing in it is padding. **Cell 8 re-reads it anyway.**
2. **Envelope.** 1,531 body words by this cell's count against the brief's amended 1,520. Within noise of
   the drafter's 1,511 (the two counts differ on dash tokens) and **not cut**, for the brief's own stated
   reason: the overrun is provenance, not padding. The five corrections above add apparatus and no body
   prose, so the served body is unchanged in length.
3. **HANDED TO CELL 5, AND IT IS A REGISTER QUESTION THIS CELL DOES NOT OWN.** The Arabic composition
   renders *claim* as «مطالبة» throughout — 9 occurrences across the dek, the body and the alt. «مطالبة»
   is a demand for something owed; an assertion of the form weekday-day-month is not one. The
   composition's own verb for the same act is «تذكر» (*it states*), so «ذِكر» or «عبارة» is the word the
   Arabic is already reaching for. **The Arabic Editor's gate decides and repairs it; this cell only
   names it**, because the English has no equivalent error and the fix is a choice inside Arabic.
4. **Cell 6 may be taken by any run but this one's drafter.** Cells 1, 2, 4 and 7 were the 2026-12-11
   evening content run's and cell 3 is this run's, so the 2026-09-06 rule binds the Verifier to a run
   that is neither. **This cell's re-derivations are NOT a substitute for it:** they re-read the same
   registers over the same spans, where the Verifier's remit is a differently-routed channel.
5. **The row keeps its day: none.** It may not ship before Monday 2026-12-14 and it is Edition 08's
   spare, carrying no date of its own. Rows 1 to 7 cover 12-14 to 12-20.
6. **The rail arithmetic in the brief is NOT carried forward by this cell.** Cell 8 re-reads the room
   from disk on the day, per the 2026-11-27 amendment, from this piece's own final `related:`.
