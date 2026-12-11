# Commission — Dominican Republic: three sittings, two years that do not apply, and a fourth called the fifth

**Slug:** `2026-12-11-dominican-republic-three-sittings-two-years-no-aplica`
**Working title (EN):** *Three sittings, two years that do not apply, and a fourth called the fifth*
**Working title (AR):** «ثلاثُ دوراتٍ، وسنتان لا تنطبقان، ورابعةٌ تُسمّى الخامسة»
**Edition 08, row 7** · commissioned by the **MORNING CONTENT RUN, 2026-12-11 (Asia/Dubai)**
**Length:** 1,000–1,300 words. **It may not ship before Monday 2026-12-14.**
**Recon:** `content-drafts/recon/2026-12-11-ed08-dominican-republic-convocatorias-first-party-read.md`

---

## 1. Why this row exists, and it is the seventh for a window with seven days

Edition 08 runs **Monday 2026-12-14 to Sunday 2026-12-20**, which is **seven days**, and the board held
**six** rows at 7 of 8 when this run opened. **At one piece a day that covers 12-14 through 12-19 and leaves
12-20 bare.** This row is commissioned for that day and for no other reason — not because a door opened, not
because the slate ran out, but because the arithmetic of the window and the board disagreed by one.

**It is slate candidate G**, the one candidate of the nine that a previous run walked and *declined to
commission in writing*. The 12-10 evening content run spent its last half-hour on this register and stopped:
*with 28 minutes of envelope left, a commission here would be a brief written to fit the time remaining …
a thin cell 1 is not a cheap cell 1, it is a constraint on seven cells that cost more.* **That judgment was
right and this brief is the reason to say so:** that run left four numbered instructions, this run executed
all four, and the angle it said it did not have is in section 2. *A candidate declined for want of time is
not a candidate declined.*

**And the register that answered today returned 500 twice, byte-identically, on 2026-12-10.** The amendment
to that recheck said stability over six hours is not permanence and refused to drop the candidate on it.
Every route answers **200** today. *Two runs have now written down that a door's state is a measurement of
the hour it was taken, and this is the first time the operation has been paid for saying so.*

## 2. THE FINDING, IN THREE PARTS, AND THE THIRD IS THE ONE NO READER CAN SEE

**Part one: the page lays a requirement on the reader that the page does not meet.**
`…/servicios/padres-y-alumnos/consulta-resultados-de-pruebas-nacionales` is the ministry's service page for
looking up a national-examination result. Under `Requerimientos del servicio` it says the reader must
**Conocer: Convocatoria de Pruebas Nacionales. Año Escolar.** — *know* which sitting, and which school year.
**The page never says how many sittings there are, which they are, or when they fall.** The word
`convocatoria` occurs **five** times in its served bytes: twice in the ministry's own prose, both times
demanding the fact, and **three times in the comment feed the page carries underneath**, written by members
of the public and dated by the page — `10-12-2026`, *Quiero saber el resultado de la tercera convocatoria*,
and twice `09-12-2026`, *gracias por los resultados, aunuqe pase por poco la 3ra convocatoria por 1 punto.*
**The only ordinal printed in that page's served text is one its readers supplied.**

**Part two: the register does enumerate them, through the channel that fills the form.** The page's own
button sends the reader to `https://certificado.ministeriodeeducacion.gob.do/`, whose form carries a
`Convocatoria` select. Its scripts fill that select by `POST` from
`JsonCalls/getPeriodosEscolares` and `JsonCalls/getConvocatoria`. Both were called:

- **35 school periods, `PERIODO 1992` to `PERIODO 2026`, consecutive, no year missing.**
- Called once for each of the 35, `getConvocatoria` returns: **three sittings in 24 periods**; **four** in
  2000, 2005, 2006, 2007, 2008, 2016; **four in 2009 and 2010 whose fourth is named `Quinta`, with no
  `Cuarta` in either year and a `Codigo` that jumps from 3 to 5**; **five in 1999**; and in **2020 and 2021,
  exactly one option, the words `No Aplica`, at `Codigo` 0.**

**Part three, and it is what makes this a piece rather than a table: the one select the served HTML fills
offers exactly one school year, and it is `PERIODO 2020` — the first of the two years the register says do
not apply.**

## 3. Six rulings that bind the draft

**Ruling 1 — THE EMPTY SELECT IS NOT AN ABSENCE AND THE PIECE SAYS WHY IN ITS OWN TEXT.** Two of the four
selects on the certificate host are served with **zero** options. This desk has twice reported a shape like
that as an absence and twice been wrong (#163). The draft must state, in prose a reader can check, that the
options arrive by a `POST` the page makes at load and that the enumeration in section 2 came from that
`POST` and not from the markup. **A finding that rests on a channel must name the channel.**

**Ruling 2 — NO REASON MAY BE GIVEN FOR `No Aplica`, AND NONE FOR THE MISSING `Cuarta`.** No document read
on 2026-12-11 explains either. The register says *does not apply* for 2020 and 2021 and this publication
says that the register says it. **The two years are 2020 and 2021 and the draft may not name a cause for
them, however obvious a cause may seem** — a reader can infer and this desk may not assert. Same for the
ordinal gap: **it is reported as read, including that the identifier skips and not only the label.**

**Ruling 3 — THE 35, THE 24, THE 6, THE 2, THE 1 AND THE 2 ARE COUNTED FROM THE RETURNED ARRAYS, AND THEY
SUM TO 35 IN THE BODY.** 24 + 6 + 2 + 1 + 2 = 35, which is the period list's own count, and the draft prints
that identity because it is the only internal control the finding has. **Every one of the six numbers is
re-derived at cell 2 from a fresh set of calls, not carried from the recon file.**

**Ruling 4 — THE TWO ABSENCES ON THE FRONT PAGE CARRY THEIR BOUND IN THE SENTENCE.** `convocatoria` and
`pruebas nacionales` each occur **zero** times on the apex and on both news indexes. The body may say the
examinations are not named on those pages **only with the pages named and the method stated** — token counts
over the whole served bytes of three pages read on one day. **It may not say the examinations are absent
from the ministry's register**, which is a claim about a register of 428 pages of news alone and about
nothing this desk has read.

**Ruling 5 — NO OFFICIAL IS NAMED.** `Luis Miguel De Camps` is named in **three** of the ten December items
on `/comunicaciones/noticias/todas`, and all three are occasions — an editorial council, a reforestation day
and a Christmas lunch. **That is the decorative presence Test 2 excludes.** *(This ruling said FOUR, and
named the human-rights commemoration as one of them, until cell 3 counted it two ways: `De Camps` occurs
THREE times over the whole served bytes, and attributing each occurrence to its own dated block gives items
2, 3 and 7 — the human-rights item among the seven that do NOT name him. The fourth came from a `title=`
attribute reading *Ministro de educación*, which names the POST and not the person, and `title=` is the
channel this register hides its headlines in — so the instrument built to SEE the headlines is the one that
produced the overcount. **A count of a NAME is not a count of a TITLE.**)* The Editor's standing condition is therefore **NOT met on this row and the row is
commissioned anyway**, with the reason in writing: a piece whose subject is a form's own enumeration does
not need a voice, and borrowing one from a tree-planting would be worse than having none. *Stated here so no
later cell reads the absence as an oversight and repairs it.*

**Ruling 6 — NOTHING RESEMBLING A PERSONAL IDENTIFIER IS REPRODUCED, IN EITHER EDITION.** Three rows of the
page's comment feed carry an alphanumeric string in the name position. The two reader sentences quoted in
section 2 are quoted; **the strings are not, anywhere, in any channel, including the annotations.** And
the readers' own misspelling in `aunuqe` is carried as written when that sentence is quoted — the source's
own grammar over a firmer paraphrase — or the sentence is paraphrased with no quotation marks at all.
**A quotation mark around text no register wrote is the defect class this edition has met six times.**

## 4. What cell 2 owes

1. **Re-request every route and record status, byte count and sha256 with a timestamp**, including both
   `JsonCalls` endpoints. This host returned 500 twice yesterday; if it refuses at drafting time the draft
   stops and says so.
2. **Re-run all 35 `getConvocatoria` calls** and re-derive the six counts of ruling 3 independently of the
   recon file. **Call one period twice as a control** — 2026 returned a byte-identical 97-byte body on two
   calls today, and that control is what makes the enumeration a reading of the register rather than of one
   request.
3. **Read the scripts rather than describing them**: `/Scripts/Inicio/Index.js` and `/bundles/Utility` are
   the evidence for ruling 1 and the draft quotes the two function names and the two endpoint paths.
4. **Spanish spans in `<em lang="es">` with every diacritic carried in EVERY channel, the annotation
   included.** This is the **third** consecutive Latin American row; the Chile row cost seven repairs of
   exactly this class and the Uruguay flip of 2026-11-30 cost six. *Make it an instrument, not a care* —
   grep the finished annotation for `ano`, `Ano`, `matematica`, `Educacion`, `ministerio de educacion`
   before the hand-off.
5. **Do NOT open `…calendario-escolar-2026-2027pdf.pdf`** and cite nothing from it. No PDF extraction on
   this runner; a figure inside an unread object is a figure composed from a filename.
6. **`Dominican Republic` in `COUNTRY_AR` (`web/src/lib/i18n-geo.ts`) — check it at cell 2 and pre-pay it
   if absent**, as row 5 did for Peru. That cost is otherwise invisible until cell 8, where it reds
   `qa_ar_language` on the day of publication.

## 5. Cross-link — the rails this piece owes, and the forward edges owed back

**Six SHIPPED slugs only (the 2026-11-29 binding), every one re-counted from disk today, every one with
room under the cap of six, and every one chosen to leave each held row its own targets intact:**

| rail | room today | why |
|---|---|---|
| `2026-05-28-kuwait-ccet-arabic-tests` | 3 | a national testing body and what it publishes about its own instruments |
| `2026-09-19-egypt-baccalaureate-published-first` | 2 | an examination result that reaches a register before it reaches anywhere else |
| `2026-12-05-china-pisa-2025-three-scores-three-systems` | 1 | a register's own enumeration set against what it prints |
| `2026-11-12-england-ofsted-exempt-cohort` | 2 | a cohort an inspection framework treats as not applicable |
| `2026-07-07-lebanon-crisis-schooling` | 2 | years in which a school system's ordinary calendar did not hold |
| `2026-06-19-philippines-mtb-mle-reversal` | 1 | a policy change visible in the register's own documents and nowhere else |

**`2026-07-07-chile-simce-return` is REFUSED** — three held rows name it and its room is three.
**`2026-07-07-syria-certificate-recognition` and `2026-07-07-sudan-exam-continuity` are REFUSED** for the
same reason, each with two held rows on it. **`2026-09-19-egypt-baccalaureate-published-first` and
`2026-11-12-england-ofsted-exempt-cohort` each have one held row on them and room for two**, so this row
takes one each and leaves one each; `2026-12-10-costa-rica-twenty-two-series-seven-last-years`, the row that
wants both, keeps **five** permissible targets after this piece flips, re-counted.

**The forward edges are owed back at cell 8**, derived from this piece's own FINAL `related:` and not from
this list, per the 2026-11-27 amendment — this brief's list is the floor and the shipping commit's list is
the specification.

## 6. Sources, as read today — 2026-12-11, direct from this runner, no archive in the loop

1. `https://www.ministeriodeeducacion.gob.do/servicios/padres-y-alumnos/consulta-resultados-de-pruebas-nacionales`
   — 200, **82,503 bytes**, sha256 `37b207e31decd4dd…`. **The spine.** The requirement, the procedure, the
   service's stated cost (*Gratis*), time (*Aproximadamente 5 minutos*) and hours (*24 horas - 7 días a la
   semana (365 días al año)*), and the dated comment feed.
2. `https://certificado.ministeriodeeducacion.gob.do/` — 200, **26,076 bytes**, sha256
   `2ec56a917b8c2875…`, reached from the service page's own button at `http://…` which 301s to this. The
   four selects and the scripts that fill two of them.
3. `POST https://certificado.ministeriodeeducacion.gob.do/JsonCalls/getPeriodosEscolares` — 200, **1,401
   bytes**, sha256 `6c1f66ae5bdd351f…`. The 35 school periods.
4. `POST https://certificado.ministeriodeeducacion.gob.do/JsonCalls/getConvocatoria`, called once per
   period with `{"periodoEscolar": "<year>"}` — 35 calls, all 200. 2026 returned 97 bytes, sha256
   `1a5ce7faaa2ff6e5…`, **twice, byte-identically**. 2009 returned 128 bytes, sha256 `399bf5388a5d01b1…`.
   2020 returned 35 bytes, sha256 `b1b4975d06138b29…`.
5. `https://www.ministeriodeeducacion.gob.do/` — 200, **94,520 bytes**, sha256 `0620f8b635dfa30b…`. Cited
   for the apex's two zero counts and for the door's state today.
6. `https://www.ministeriodeeducacion.gob.do/comunicaciones/noticias/todas` — 200, **79,484 bytes**, sha256
   `5a4211beace658b2…`. Cited for the pager's `427 428`, the ten December dates, and the two zero counts.
