# Commission — `2026-12-11-colombia-icfes-four-calendars-no-fonts`

**Cell 1. Editor's brief. 2026-12-11 (Asia/Dubai), EVENING content run. Edition 08, row 8.**

**Working title (EN):** *Four calendars, no fonts, and the year you read off a weekday*
**Arabic title:** composed at cell 4. Not translated and not drafted here.
**Slug:** `2026-12-11-colombia-icfes-four-calendars-no-fonts`
**Country:** Colombia · **region:** LatAm-Caribbean · **level:** K-12 · **edition:** 8
**themes:** `[assessment, government-led programs, access]`

Recon: `content-drafts/recon/2026-12-11-ed08-colombia-icfes-calendars-first-party-read.md` — every figure
below is in it, read in served text today, direct from this runner.
Slate: `content-drafts/recon/2026-12-08-ed08-slate.md` §6, candidate **F**, ranked **sixth of nine**.

## Why this row exists, and it is not a day

**Edition 08's seven-day window is already covered one row per day by rows 1 to 7, every one of them at
7 of 8.** This row is commissioned for **SLACK AGAINST A FAILURE, which is a different argument from the
one the plan makes** — the plan's floor of three in flight is about not leaving a day empty, and that floor
is met six times over. What the board does not have is a spare: a board of seven rows for seven days loses
a day the moment one row parks at its gate. **This row is that spare, and it is also the eighth piece of an
edition whose floor is six.** *The board is kept deep by commissioning and not by finding slack.*

It is also the candidate the slate ranked sixth and declined to rank higher **for a reason this run
discharged**: the slate said *"the door is open and the room behind it is unmeasured."* The room is now
measured, and it is better than the four candidates ranked above it had.

## The finding, in three joined parts

**ICFES — the Instituto Colombiano para la Evaluación de la Educación, which runs Colombia's state
examinations — published the calendars for all four of its 2027 state examinations on 23 November 2026.
All four are pictures.**

1. **The four documents contain no text of any kind.** `V1_2027_Calendario11A`, `11B`,
   `CalendarioTyT1erSem` and `CalendarioTyT2doSem`, each about 2.2 MB, each a single A4 page whose entire
   content stream is 78 bytes long and paints one image 1800 × 2545 pixels. **Zero `/Font` objects, zero
   `/FontFile`, zero `/ToUnicode`, zero `/Widths`, zero `/Resources`→`/Font`, and zero `/ObjStm`** — the
   last of which is what makes the others admissible rather than an instrument's silence. So not one date
   in Colombia's 2027 examination calendar is selectable, searchable, copyable, or speakable by a screen
   reader.
2. **The dates exist as text in exactly one place: the announcement.** `…/icfes-publica-calendario-de-pruebas-de-estado-para-2027/`,
   dated *Bogotá, 23 de noviembre de 2026*. It carries **36 weekday-and-date claims** in 7,583 characters
   of body prose — **and only 10 of the 36 state a year.**
3. **The weekday is the only thing that supplies the missing year, and it is load-bearing in both
   directions.** Of the 26 year-less claims, three resolve to **2026** and not to the announced 2027
   — «martes 1° de diciembre» twice and «lunes 7 de diciembre», which are a Tuesday and a Monday in 2026
   and a Wednesday and a Tuesday in 2027. And of the 10 that do state a year, **one states the wrong one**:
   «el domingo 18 de abril de 2026», where 18 April 2026 was a **Saturday** — while the same release twice
   dates the same three examinations to *«el domingo 18 de abril de 2027»*, and 18 April 2027 **is** a
   Sunday.

*So the register's own day-names are the instrument that both exposes its year error and repairs it — and
they are available only because this one document is HTML. In the four calendars, which are the
authoritative documents, there is nothing to check.*

**And the page named for the schedule does not schedule anything.**
`…/evaluaciones-icfes/cronograma-de-evaluaciones/` serves 7,406 characters under an `<h1>` reading
*Cronograma de Evaluaciones*, describes what Saber TyT and Saber Pro are and who may sit them, and carries
**`calendario` zero times, `2027` zero times, `abril` zero times, `agosto` zero times, and not one link to
any of the four calendars.**

## Rulings this brief lays down. All eight bind the draft.

**1. NOTHING FROM INSIDE THE FOUR CALENDARS MAY BE CITED — no date, no figure, no string.** They contain
no text; the prohibition is the finding and not a hedge. The piece says so in its own prose and says why.

**2. The zero-font claim is printed with its control or it is not printed.** The sentence that reports zero
fonts carries, in the same sentence or the next, that there are no compressed object streams either, so the
zero is not a reader's silence. *A raw-byte grep for `/Font` is blind to a font dictionary inside an
`/ObjStm`, and a zero from that grep alone would be #163 against this desk's own code.*

**3. THE DRAFT CARRIES THE STORY OF THE INSTRUMENT THAT LIED, because it is this desk's own and it is the
cheapest lesson here.** A text extractor written in this run returned **1,124,599 characters** from
`11B`'s 2.2 MB, every one of them raw pixel data falling inside the parenthesis-literal grammar; a
`BT`-operator probe reported 13, 5, 10 and 5 text blocks that are the bytes `0x42 0x54` inside image data.
Both were believed for minutes. **One sentence in the body, no more**, and it is about method and not about
Colombia. *An extractor that cannot fail reports success on noise.*

**4. Every 2027 date is an editorial future and is attributed in its own sentence to the announcement of
23 November 2026** (#117). No 2027 date is written as a fact about 2027.

**5. The weekday arithmetic is stated as arithmetic.** Each of the four disagreements prints the day-name
the register wrote, the weekday the civil calendar gives for the year the register named, and the weekday
it gives for the other year. **The piece does not say which year ICFES meant** beyond what the day-name
determines, and where the day-name determines it the piece says *the weekday determines it* rather than
*ICFES made a typo*.

**6. «Icfes», not «ICFES», in running prose.** Nine occurrences to zero in the announcement's own body.
The expansion *Instituto Colombiano para la Evaluación de la Educación* may appear in the body because the
register expands it there in those words (#101 satisfied by the register, not by this desk).

**7. The named human is the register's and her title is read off its morphemes.** *«…», sostuvo la
Directora General (e) del Icfes, Maribel Castro Flórez* — the feminine article and the feminine title are
printed by the register, so #86 clause 1 as amended by #134 needs **no determination of this desk's own**.
The `(e)` marks an acting appointment and is carried, in the register's own parenthesis. **She is quoted on
the act of publishing the calendars, which is this piece's subject, so Test 2's named-human limb is met
substantively** — the opposite of the 2026-12-11 Dominican row, which met this register's shape and had to
accept the failure in writing.

**8. Two readings of each HTML register, minutes apart, before any byte length or digest is printed.** This
is WordPress behind a CDN and the 2026-12-11 Dominican row spent a cell learning that a digest can be a
reading of a request. Where a length moves, it is reported as a property of the fetch. **`11B` already has
its control: 2,202,500 bytes here today and 2,202,500 on the slate of 2026-12-08** — three days, two
desks, one length.

**9. THE HEADING THAT LOOKS LIKE `202 7` IS NOT ONE, AND THIS FENCE EXISTS BECAUSE THE DRAFTER WILL RUN
THE SAME EXTRACTION THIS BRIEF DID.** A whitespace-collapsing read of the announcement renders one section
heading as *Saber Pro y TyT primer semestre 202 7*. The served markup is
`<strong><u>Saber Pro y TyT primer semestre 202</u></strong><strong>7</strong>`: **the year is contiguous
in the served text — `202 7` occurs ZERO times in the bytes — and what actually stops one digit short is
the underline.** The piece may report the underline as a styling fact in at most one clause, or not at all,
and **may not report a broken year.**

*This is the THIRD false reading produced in this run by a text extraction crossing an element boundary,
and the three fail in two opposite directions.* This morning, on a different register, two spans quoted as
verbatim turned out to exist only in a tag-stripped reading, because collapsing `</p><ul><li>` **deleted**
a boundary and made one sentence of three. Here collapsing `</u></strong><strong>` **inserted** a space
where the register has none. **A normalising reader over-reports what markup separates and under-reports
what markup carries, and both errors look exactly like findings.** Every string this piece quotes is
therefore tested as a **literal substring of the served bytes** before the Editor sees it — not against a
normalised reading — and the draft's hand-off says so.

**Standing prohibitions apply unchanged**, and two bite here: no *best* without its ruler, and **no figure
about any student, school, teacher or sum of money is asserted anywhere in this piece** — none is taken
from any of these pages.

## Envelope

**1,250 body words in English, hard.** The spine is four documents and 36 date claims; it does not need
1,400.

**AMENDED AT CELL 2 ON 2026-12-11, IN THE SAME RUN, TO 1,520 — AND THE AMENDMENT IS RECORDED HERE RATHER
THAN THE OVERRUN LEFT UNSAID.** The draft came in at **1,511**, which is 261 words past this envelope, and
every one of the four passages that carry the overrun is a CORRECTION the drafting cell made to this
brief's own figures rather than an elaboration of them: the weekday census had to declare its REGION,
because the thirty-six claims this brief counted are the whole page's and the prose carries thirty-three;
the cronograma page's `abril` and `agosto` zeros are true of the served TEXT and false of the FILE, where
each occurs twice inside a date-picker's month list; the twenty-three no-year claims were classified
against both years, which yields twenty-one fitting 2027 only and two fitting 2026 only, with none
ambiguous; and all three HTML registers were found to serve **six digests and two lengths over six
readings**, from two back ends at different software versions, with the served text identical on both.
*The Dominican row of 2026-12-11 raised its own envelope by 140 words rather than cut a correction to fit
it, and the reasoning is the same here at a larger figure: an envelope is a discipline against padding and
not against provenance.* The Editor may still cut at cell 3; what this cell may not do is leave the
overrun unexplained.

**The Arabic is composed and not translated**, and its order may differ: an Arabic reader meets
*Saber 11* for the first time here, so the composition may open on the calendar that cannot be read and
arrive at the weekday, where the English opens on the publication and arrives at both.

**Dek ≤ 200 code points, title ≤ 100, both counted BEFORE the fields are written** — row 2 of this edition
arrived at 204 and the Dominican row at 257 and 226, and **no editorial cell before cell 8 reads that cap**.

## Cross-link — the forward edges this piece owes, and the arithmetic is done for the FLOOR as well as the ceiling

**Four targets, all `approved: true` in both editions, all with room, EN and AR rail counts identical as
the twin limb requires** — re-counted from disk today:

| target | why it is a rail | EN/AR rails | room | held-row demand |
|---|---|---|---|---|
| `2026-09-19-egypt-baccalaureate-published-first` | what a register publishes about an examination, and in what order | 4/6 · 4/6 | **2** | 2 |
| `2026-05-28-kuwait-ccet-arabic-tests` | the form an examination's own material reaches a reader in | 3/6 · 3/6 | **3** | 1 |
| `2026-07-07-singapore-psle-sbb` | how an examination result is permitted to be reported | 5/6 · 5/6 | **1** | 0 |
| `2026-11-30-georgia-pisa-2025-rank-not-in-the-chapter` | a ministry announcing what its own source document does not print | 5/6 · 5/6 | **1** | 1 |

**Total room 7 against a gate minimum of ONE, so the floor is met with margin six**, and cell 8 will decline
the surplus at the cap, which is the Kurdistan precedent.

**THIS TABLE EXISTS IN THIS FORM BECAUSE OF WHAT THIS RUN FOUND ON ROW 3 TWO HOURS AGO.**
`2026-12-09-brazil-alfabetiza-four-dead-links` was commissioned on 2026-12-09 with three targets that were
**already at 6/6 on the day it was commissioned**, so it reached 7 of 8 unable to pay its rail bill at all.
Its cell 1 *did* do the rail arithmetic and says so — but it did the arithmetic for the **surplus**, naming
which targets to refuse, and the quantity the gate's **minimum** turns on is whether any target can receive
a rail at all. **Cell 1 prices the ceiling and the gate asserts the floor, and a row can satisfy every word
of the ceiling rule while having no floor to stand on.** This brief therefore states the room beside every
target, and **declares the floor met in a number.**

**And two targets were deliberately NOT taken**, for a reason measured in the same sweep:
`2026-07-07-india-parakh-hpc` and `2026-07-07-nz-ncea-corequisite` are the **last worst-case slots** of
`2026-12-07-china-preschool-records-thirteen-grounds` and `2026-12-10-peru-umc-named-and-refused`
respectively. Both would have been good rails here. *A new commission is the one thing that can take a held
row's last slot, because no sibling on the board can; so a commissioning run is the only run that has to
check.*

**Cell 8 re-derives the forward edges from this piece's OWN FINAL `related:` and not from this list** (the
2026-11-27 amendment), and **re-reads the room from disk on the day**, because rows ship between now and
then.

## The hand-off lines this draft cannot reach the Editor without

- `dek: NNN/200 · title: NN/100` (code points, tashkeel +1 each)
- `annotation == sentence` per leaned-on source
- `named humans — gender read from register: 1 of 1` (#86 — and here it is read off a title, not a name)
- `acronyms expanded in the body: N, each expanded in sources[]: ☐` (#101 — `Icfes` is the live one)
- `cross-language pairs: M, each printed together by the owner: ☐` (#141)
- `editorial futures: N, each attributed to a dated register: ☐` (#117 — every 2027 date is one)

## What cell 3 should be hardest on

**The weekday census is the piece's spine and it is this desk's arithmetic, not the register's.** The
Editor should re-derive at least the four disagreeing dates independently, by hand, against a calendar —
and should check that the 36 and the 10 are counted over the **body region and not the `<main>` region**,
because this register serves its whole navigation menu twice and the first reading of the announcement at
this desk put its body at 13,846 characters when the body is 7,583. *A count over a region that includes
the furniture is the error this edition has now made on four registers.*
