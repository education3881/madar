# Editor's verdict — `2026-12-08-argentina-190-days-three-hour-floors`

**Cell 3. Editor, 2026-12-08 (Asia/Dubai), EVENING content run.** Draft:
`content-drafts/drafts/2026-12-08-argentina-190-days-three-hour-floors.md`. Brief:
`content-drafts/briefs/2026-12-08-argentina-190-days-three-hour-floors-brief.md`. Edition 08, row 1.

## Verdict

**RETURN WITH ITEMS → FOUR CORRECTIONS APPLIED IN-RUN → RE-VERIFIED PASS.** All five tests pass after the
corrections. **Cleared to enter verification, which is cell 6 and must be a different run (2026-09-06).**
Per `agents/02_editor.md`: this approval is clearance to enter verification, not clearance to ship.

---

## Test 1 — Sourcing reality. **PASS after one repair, and the pass is the expensive half of this cell.**

**EVERY QUOTED SPAN WAS RE-CHECKED AGAINST BYTES FETCHED FRESH AT THIS DESK, NOT AGAINST CELL 2's HAND-OFF.**
Four registers re-fetched into a clean directory, extracted to text, and every one of the draft's
twenty-five Spanish spans counted in all four:

| register | today | note |
|---|---|---|
| `/noticias/nuevo-consejo-federal-de-educacion` | **200, 38,308 B**, sha256 `69bb2c67dbbf7c30…` | **THIRD consecutive byte-identical reading** |
| `/capital-humano/educacion` | **200, 52,054 B**, sha256 `0d03f7457d5ae6ce…` | **a SIXTH distinct digest at the same length** |
| `/educacion/consejofederal` | **200, 32,327 B** | |
| `/capital-humano/educacion/calendario-escolar-2026` | **200, 37,679 B** | |

**RESULT: 24 OF 25 SPANS VERBATIM, ONE NOT FOUND — ruling #159's exact shape, arrived at the same way, by
an Editor re-running rather than accepting a count.** The failure:

> the draft wrote the 2026 calendar page's scope as *fechas de inicio, receso invernal y finalización de
> clases en todas las provincias y en la Ciudad Autónoma de Buenos Aires* — and the register writes
> **`Fechas`**, with a capital F, because it is the opening of its own sentence. Counted: `Fechas de
> inicio` **1**, `fechas de inicio` **0**.

*A quotation mark around text no register wrote is the class the GCC Arabic gate caught five times on
2026-12-02, and lowercasing a sentence-initial capital to fit a lead-in is the mildest member of it and a
member all the same.* **Corrected to the register's own capital.** The other twenty-four — including the
whole floor sentence, both programme names, both bios, all three posts and both unit names — are verbatim
and are tabulated in the draft's hand-off.

**AND TEST 1 FOUND A REGISTER THE DRAFT NEVER READ, WHICH TURNS OUT TO CARRY THE PIECE'S CENTRAL
PROHIBITION.** The 2026 calendar page's closing line is *Información suministrada por las jurisdicciones*
followed by a link this desk followed: **`rcfe_508-25-6-calendario.pdf`, HTTP 200, 198,031 bytes,
`application/pdf`, sha256 `bc5a17f36318b6cf…`, whose first two heading lines read `RESOLUCIÓN CFE N° 508/2025` and `CALENDARIO ESCOLAR AÑO 2026`,
with no connector between them.** So the published predecessor is not a web table at all: it is a Federal Council resolution with an
annex, and the annex is what is linked.

**Read in full with a zlib extractor written for it — 29 streams, 57,474 characters — the annex states NO
DAY COUNT AND NO HOUR FLOOR:** `190`, `760`, `570`, `900`, `días de clase`, `horas reloj`, `piso mínimo`,
`mínimo`, `jornada` and `hora` all occur **zero** times. **It also contains `ARTÍCULO` zero times, so it is
the annex and not the resolution's resolutive text, and the draft must say so.** *That narrowing is the
difference between "the resolution states no floor", which this desk cannot support, and "the annex the
register publishes states no floor", which it can.*

**THE FIRST SEARCH OF THAT PDF SEARCHED A FORM THAT CANNOT OCCUR, AND IT RETURNED THE RIGHT ANSWER BY
LUCK.** The extractor emits glyphs individually — `0 2 / 0 3 / 2 0 2 6` — so a query for `190` cannot match
even where 190 is printed, and the first pass's four zeroes were an artefact of the instrument rather than a
reading of the document. Re-run on space-stripped text with **five positive controls proving the strip
works** (`508/2025` 1, `CALENDARIOESCOLAR` 2, `RESOLUCIÓNCFE` 1, `02/03/2026` 15, `JURISDICCIÓN` 1), the
zeroes hold. **The single `180` in the file sits inside its Microsoft time-stamp signature blob
(`180615211111Z`) and is not prose**, so it is disqualified on inspection rather than counted.
*#163's family for the second time in one cell: an instrument's silence about a form it cannot emit is not
evidence. A zero that is right for the wrong reason is indistinguishable from a zero that is right.*

**AND THE TWO ARTEFACTS WERE COMPARED CELL BY CELL, WHICH IS A CONTROL THAT CLEARS THE REGISTER RATHER THAN
CONVICTING IT.** The web table and the annex table each carry **24 jurisdiction rows**, 23 of the 24 keys
matching on an accent-folded join, and across **all three date columns — inicio, receso invernal,
finalización — there are ZERO disagreements.** *This publication's house finding is two registers of one
thing that differ; here the same register's page and its own linked annex agree on every date, and that is
worth stating in the piece precisely because the opposite was the expected result.*

**THREE OF THE 24 NAMES DO DIFFER, AND THE DIFFERENCE IS CONFIRMED AGAINST A POSITIVE CONTROL RATHER THAN
TRUSTED TO THE EXTRACTOR:** the annex writes `TUCUMAN` and `RIONEGRO` where the page writes **TUCUMÁN** and
**RÍO NEGRO**, and the annex's row reads `TIERRA DEL FUEGO` where the page gives the full constitutional
name, *TIERRA DEL FUEGO, ANTÁRTIDA E ISLAS DEL ATLÁNTICO SUR* — `ANTÁRTIDA` and `ATLÁNTICO` occurring
**zero** times in the annex. **The control: the same extractor preserves `CÓRDOBA`, `ENTRERÍOS`, `NEUQUÉN`,
`JURISDICCIÓN`, `FINALIZACIÓN` and `RESOLUCIÓN` in the same file**, six accented capitals, so the two
missing accents are the annex's and not the instrument's. *Without that control this would have been a
fabricated defect of exactly the `hr.rule` class — a probe wider than its target manufacturing the thing it
was aimed at.*

**No fabricated or stale citation. No placeholder institution.** Test 1 passes.

## Test 2 — Specificity. **PASS.**

Argentina, named. The Consejo Federal de Educación's assembly **N.° 157**, dated **2026-11-06T14:32:59-03:00**
in the register's own `datePublished` and `dateModified`. The school years **2026** and **2027**. **Two named
humans with their posts in the present tense**, neither decorative and neither carrying an attributed view:
**Carlos Horacio Torrendell**, Secretario de Educación, and **José Manuel Thomas**, Secretario General del
Consejo Federal de Educación, whose Mendoza years **2019–2023** the register prints. This piece cannot be
find-and-replaced into another country: its spine is one Argentine sentence's four figures and the
Ministerio de Capital Humano's own URL structure.

## Test 3 — Why now. **PASS, and the register sharpened it inside this cell.**

The undertaking is *se publicará en diciembre* against an item dated 6 November, **and December arrived
eight days ago** — so the why-now is not an anniversary, it is a promise whose month is running. The draft
carries it by paragraph two.

## Test 4 — Dignity. **PASS.**

No judgement is passed on Argentine schooling, on any province or on any official. The arithmetic is shown
and the silence around the third figure is reported as silence; **the brief's prohibition on explaining the
900 is honoured and I checked that paragraph against it specifically, as the draft asked.** The provincial
ministers are named collectively because the register names them collectively. A senior Argentine educator
would recognise the instrument, the council and the two officials, and would find no claim about outcomes
anywhere in the piece.

## Test 5 — Long arc. **PASS, and it opens the edition on this publication's own method.**

Edition 08 is Latin America and public education. This is a piece whose whole finding is a division
performed on a register's own four figures, with the explanation withheld because the register withholds it.
**It could not appear anywhere else**, and it establishes the edition's register-first footing on its first
row.

---

## The four corrections applied in-run

1. **`fechas` → `Fechas`** — the register's own sentence-initial capital, restored inside the quotation.
2. **The annex added**, with its URL, byte count, title, and the narrowing that it is the **annex** and not
   the resolutive text (`ARTÍCULO` zero).
3. **The floor's absence re-based from the web page onto the annex**, which is the published instrument —
   so the claim is now about what the Federal Council published and not only about what a page displays.
4. **The cell-by-cell agreement added**, 24 rows and zero date disagreements, with the three name
   differences in one clause.

## Measured and DECLINED, on the record

**A jurisdiction COUNT is now available and is still not taken.** Two artefacts read today each enumerate
**24 rows**, and they agree. The brief forbade a count because no register read then stated one, and the
register still does not **state** one — 24 is a number this desk would be counting, not quoting. *Georgia's
`87th of 91` was a row count that did not know what a row was, and it survived three cells and two draft
bodies.* **So the draft continues to say *las jurisdicciones*, the register's own word, and the count is
recorded here where a later run can decide with the measurement in front of it.**

## Handed forward

- **Cell 6 must be a different run.** Its standing instruction — check whether the 2027 resolution has been
  published — was discharged at cell 2 and must be **RE-ASKED**, because that is the one thing about this
  row the world can change, and the five paths are in the draft.
- **Cell 6 should re-ask the annex too.** It is a PDF behind a `sites/default/files` path, and this desk's
  reading of it rests on an extractor written this afternoon. **The controls are recorded above so the
  re-ask can reproduce them rather than re-invent them.**
- **Edition 09 inherits** the special-education framework and the `articulación fl uida` ligature split,
  unspent here.
