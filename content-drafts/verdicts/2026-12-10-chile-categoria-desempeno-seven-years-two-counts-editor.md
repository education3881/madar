# Editor's five-test verdict — cell 3 · `2026-12-10-chile-categoria-desempeno-seven-years-two-counts`

**2026-12-10 (Asia/Dubai), morning content run. PASS, with FOUR corrections applied in-run.**
Edition 08 row 4. **1,268 words** against a brief asking 1,000–1,300. `dek: 191/200 · title: 58/100`.

**The spine was re-derived at this cell by an instrument that shares no step with the drafter's, on a
SECOND fetch of both registers.** The drafter read the pages with a regular-expression tag stripper; this
cell read them with Python's own `html.parser`, whose `handle_comment` discards comments as a matter of
construction rather than by a rule somebody remembered to write. **Every load-bearing figure in the piece
reproduced**, each one captured by its own pattern out of the second reading:

| figure | re-derived |
|---|---|
| básica Insuficiente series | `633 / 2016 · 343 / 2019 · 218 / 2026` |
| básica fall | `65,6%` |
| media Insuficiente series | `338 / 2017 · 169 / 2019 · 123 / 2026` |
| media fall | `63,6%` |
| básica comparable set and triple | `4.890 · 2019–2026 · 25,1 / 54,3 / 20,6` |
| media comparable set and triple | `2.750 · 16 / 64,2 / 19,8` |
| the pause | `siete` in the news item, `7` in the FAQ |
| 2020 | `En 2020 se replicó la CD 2019` |
| the gap | `Entre 2021 y 2025` |
| rounds required | `2 o 3 mediciones Simce consecutivas válidas` |
| 2026 inputs | `4° básico · 2023, 2024, 2025` |
| weights | `50 / 33,33 / 16,67` |
| size floor | `30 estudiantes` |
| the 2016–2019 example | `69%` |
| composition of the result | `67% Estándares de Aprendizaje · 33% IDPS` |
| `Categoría 2026 *próximamente` | **4 occurrences** |
| the chronology's dates | **absent, in this reader too** |

**And the two arithmetic claims the piece makes in its own voice were recomputed here:** (633−218)/633 =
65.56 per cent and (338−123)/338 = 63.61 per cent, so the register's own percentages are what its own
counts give; and both trajectory triples sum to exactly 100.0. The weights sum to 100.

## Test 1 — Sourcing reality: PASS, and it produced the sharpest of the four corrections

Both URLs resolve today, to the documents the piece says they are, read direct from this runner with no
archive in the loop. Both are first-party: the Agencia de Calidad de la Educación is the body that
calculates the categories, and the news item is its own account of the ministry's event.

**CORRECTION 1 — THE DIGEST IS NOT A PROPERTY OF THE DOCUMENT AND BOTH ANNOTATIONS PUBLISHED IT AS IF IT
WERE.** Fetched a second time, both pages returned **identical byte counts and different sha256 digests** —
128,293 bytes with `45e59104ecf947f0` then `5831e3f41636d679`, and 189,320 bytes with `ab3d6156682527e5`
then `b15c5fa2e7a2da2a`. A digest published without that fact invites the next desk to read a change where
there is none, which is the inverse of the defect the digest exists to prevent.

**The variance was bounded by comparing the two responses character by character rather than inferred.**
The categorisation page differs in **exactly 10 characters in ONE run**: a slider plugin's `SR7.E.nonce`
inside a `<script>`. The news item differs in **exactly 100 characters across ELEVEN runs**: the same
nonce, plus ten gallery identifiers of the form `lightbox[rel-9320-NNNNNNNNNN]` inside `data-lightbox`
attributes. **Not one differing character is in the served prose, and the served text is byte-identical
across both readings** — 9,485 and 21,695 characters, with their own stable digests `f836d07249d24053` and
`260b1505c79229f0`.

So the stable provenance token for this register is **a digest of its served text**, and a digest of the
raw response is a statement about one request. Both annotations now publish both and say which is which.
*This publication has recorded byte-identical second readings four times this fortnight and read that
identity as a property of the register. On a WordPress install with a per-request nonce it is not available
at all, and a desk that had relied on it would have reported a document as changed because a slider
asked for a new token.*

**The seven axes, read at the axis and not at the number.** **Vintage:** every 2026 figure is the
launch-day presentation's own, and the piece says so in its first sentence. **Position:** every series
point carries its year inside the quoted span, so no figure is separable from its place in the series.
**Scope:** the básica series runs from 2016 and the media series from 2017, and the piece makes that
difference a sentence rather than letting the two percentages read as one period — which is the axis this
piece exists on. **Condition:** the 25.1 per cent is the share of *comparable* establishments and the 218
is a count with no stated denominator; the piece separates the two populations explicitly and declines to
convert either. **Direction:** the falls are reported as falls in a count, never as falls in a rate.
**Administration and coverage:** the method's scope is quoted from the register — every school with
Reconocimiento Oficial, SLEP, municipal, subvencionado or particular pagado. **Funnel stage:** the piece
distinguishes the calculation (done), its national presentation (9 December) and its per-school publication
(forthcoming), and that distinction is its closing paragraph.

## Test 2 — Specificity: PASS after a correction

A specific country, a specific instrument, a specific day, and four dated series points per level. Nothing
here survives find-and-replace: the figures are Chile's and the instrument is Chile's.

**CORRECTION 2 — THE PIECE HAD NO NAMED HUMAN IN ITS BODY WHO DOES ANY WORK, AND ITS OWN HAND-OFF SAID IT
HAD TWO.** The draft named Gino Cortez once, and named the minister nowhere, while the hand-off line read
*only two of the four are named in the body*. **María Paz Arzola, *la ministra de Educación*, is the person
who relaunched the system this piece is about**, and she is now in the body with her post and her own
words, quoted from the register. The hand-off line carries its own correction. *A hand-off roster written
against the brief rather than against the body describes a piece that was planned, not one that was
written.*

**#86 is satisfied on all four: `la ministra`, `el subsecretario`, `el secretario ejecutivo`, `el alcalde`
— four gendered articles the register itself prints**, and no determination taken from how a name sounds.

## Test 3 — The why-now test: PASS

The first sentence dates the event to Wednesday 9 December 2026, the day before publication, and the last
paragraph is about what has and has not been published as of the day of writing. The reader knows why this
is in front of them before the end of the first paragraph.

## Test 4 — The dignity check: PASS

The subject is a register's arithmetic, not a school's failure, and no school is named. **The sentence
about the thirty-pupil floor was the one paragraph read twice for this test.** It states what the register
says about who is counted, and then says in its own words that this publication is not claiming any school
has left the count. A senior Chilean educator would recognise both the instrument and the reservation. The
agency's secretary is quoted on the system's remaining difficulties in his own words, including
*especialmente en educación media*, so the piece does not report the improvement without the agency's own
caveat beside it.

## Test 5 — Fit with the long arc: PASS, and it is this publication's own subject twice over

A count read against the denominator it is missing is what Madār does; this is the fourth piece in a
fortnight whose finding is a property of a register's own arithmetic rather than of a school system's
performance. **And it carries Edition 08's declared thread in the present tense rather than the past.** The
slate found four Latin American registers whose published record of themselves stops years before now; this
register's record does not stop — **its announcement is one day ahead of its own publication**, which is
the same subject read forwards.

## The other two corrections

**CORRECTION 3 — A CASE CHANGE INSIDE QUOTATION MARKS, TWICE, AND THE SECOND WAS FOUND ONLY BECAUSE THE
CHECK WAS RE-RUN AFTER THE FIRST REPAIR.** All 31 italic Spanish spans in the body were asserted against
the served bytes of the **second** reading. The body quoted *uno de cada cuatro* where the register prints
`Uno`, and *la ley exige…* where the register prints `La ley exige…`. Both are one character, both are
inside quotation marks, and row B permits an emendation only if it is **marked** — neither was. Repaired by
quoting the span the register actually writes in each case, which meant restructuring two sentences so the
quotation begins where the register's own sentence begins. **31 of 31 now reproduce.** *The first repair
was made, the check was re-run, and the second instance appeared: a quotation sweep is not finished when
its first failure is fixed.*

**CORRECTION 4 — *THE LOWEST CATEGORY* WAS THIS DESK'S ORDERING AND NOT THE REGISTER'S WORD.** The draft
called Insuficiente *the lowest category* three times and neither page uses that word. The ordering is
sound and is now **shown** rather than assumed: the body quotes the agency's enumeration,
*Los establecimientos son clasificados en cuatro categorías: Alto, Medio, Medio-Bajo e Insuficiente*, and
then the two descriptions that place it last — *muy por debajo de lo esperado* against Medio-Bajo's *por
debajo de lo esperado*. The later uses then read as earned. *A ranking an institution's descriptions imply
is a derivation, and a derivation is published with its operands.*

## Verdict

**PASS. Four corrections applied in-run; the piece goes to cell 4, the Arabic composition.**

Two things the Arabic composer must carry and one it must not. **Carry:** every Spanish span, in Spanish,
with its own `lang`, because a run of Latin text inside an Arabic body keeps its own script's conventions;
and the decimal comma inside quotation marks against this publication's own decimal point outside them.
**Do not carry:** any guillemeted span that is not a register's own words. Every register behind this piece
is in Spanish and none has an Arabic edition, so **the Arabic body's correct count of «…» around a
register's words is ZERO** — the same condition the Hunan row's Arabic gate met on 2026-12-06, where three
such spans wrapped this desk's own prose.

One thing the Verifier must do that no cell before it can: **read the chronology question from a third
instrument.** This cell confirmed from two readers that the *Etapas y fechas* block is inside an HTML
comment, and both readers are this desk's. A third route — a browser's own DOM — would settle whether a
reader ever sees it, and the piece's claim that it is unserved is the one claim here resting entirely on
this desk's parsers.
