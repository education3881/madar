# Editor's verdict — `2026-12-14-panama-five-numbers-read-as-zero`

**Cell 3. 2026-12-14 (Asia/Dubai), the content run. PASS, with FIVE corrections applied in-run and ONE
question raised rather than settled.** All five tests cleared. Draft:
`content-drafts/drafts/2026-12-14-panama-five-numbers-read-as-zero.md`.

---

## Test 1 — Sourcing reality. **PASS, and it was RE-RUN rather than accepted**

Every cited URL was fetched a **third** time at this cell, from a third temporary directory, and every
quoted span was counted against those fresh bytes by a script that takes the draft's attribution as its
input. **Five URLs, five 200s, and every claimed digest reproduced:**

| register | http | raw bytes | normalised digest vs the draft's |
|---|---|---|---|
| `https://www.meduca.gob.pa/` | 200 | 377,082 | **MATCH** |
| `…/transparencia/estadisticas/` | 200 | 533,261 | **MATCH** |
| `…/transparencia/` | 200 | 265,197 | cited for its index line only |
| `…/autoridades/` | 200 | 263,198 | **MATCH** |
| `…/Act-Centros-Educativos-14-10-2026.pdf` | 200 | 579,365 | **MATCH**, plain sha256, third identical fetch |

**Eighteen quoted spans checked, eighteen found, and every span for which the draft states an occurrence
count agrees with the register at a third reading** — including the three the draft leans hardest on:
`Las publicaciones se realizan en julio de cada año` at **1**, `Oficina de Estadística` at **3**, and
`ESTUDIANTES DEL SUBSISTEMA REGULAR DEPENDENCIA OFICIAL (PRIMARIA, PREMEDIA Y MEDIA)` at **1**.

**And the one claim that is an ABSENCE was checked as an absence**: the transparency-law sentence occurs
**zero** times on the statistics page and **once** on the transparency index, which is the misattribution
the draft caught in the brief and did not inherit.

**THE SEVEN AXES, read at the axis rather than at the number.** The draft's load-bearing figures are five
counts with **no vintage at all**, and that is the piece's subject rather than a defect in it — but the
first draft asserted one of them as a present fact (*Eighty thousand eight hundred and fifty children are
in pre-primary education*) and **that is #21 exactly**: a figure whose vintage the register does not state,
carried as though the register had stated it. **Corrected in-run** to *The register states that 80,850
children are in pre-primary education. It does not say when they were counted.* Every other figure in the
piece carries its own position: the 231 rows carry their document and its date, the eight regions carry
the table they come from, and the five counts carry the attribute they are read out of.

## Test 2 — Specificity. **PASS**

Country named, and a country this publication has never covered — derived, not remembered. A specific
date on the register, **14 October 2026**, printed eight times in the document that carries it. Eight
named regions with their own spellings and a named school, `ESC. LA ESPERANZA`, listed twice. One named
human with his post in the present tense, **Ventura Vega Osorio, Ministro de Educación**, and he is not
decorative: he is the register's own answer to who is answerable for it, and no view is attributed to him.

**The piece cannot be relocated by find-and-replace.** Its spine is three documents on one host and the
relation between them.

## Test 3 — Why now. **RETURNED AND REPAIRED IN-RUN**

**The first draft failed this test and it failed it cleanly.** Its paragraph two was the `<span>` markup
— true, verified, and an answer to *what*, not to *why today*. A reader reaching the end of the second
paragraph knew how an Elementor counter is built and nothing about why this register is worth reading in
December 2026.

**Repaired by moving a dated register event into paragraph two**, which is the form #117 asks for: *on
**14 October 2026** the ministry published a list of the education centres it had inspected, dated on
every one of its eight pages, and that document is the newest thing here with a date on it. Beside it, the
statistics office that answers Panama's transparency law lists its most recent data under **2023**. The
five numbers at the top of the page carry no date at all.*

*A why-now built out of the register's own dates needs no news hook, and this piece had one available in
its own evidence the whole time.*

## Test 4 — Dignity. **PASS**

The subject is a publication practice, not the people who run it or the children counted. Nothing here
condescends to Panama's education system and nothing is inferred about it: the piece says what the
register publishes and in what channel, and declines to say whether the figures are accurate, why they
carry no year, or what the eight-against-sixteen gap means. **A senior Panamanian educator reading this
would find the ministry's own statistics office named with its telephone extension, its legal basis and
its stated July cadence, which is the opposite of a register treated as negligent.**

**One sentence was softened in-run** because it read as a verdict rather than a reading: *Here the same
silence would make a desk report that a ministry publishes its headline figures as zero* became *would
have us report*, which puts the error where it belongs — at this desk's instrument.

## Test 5 — The long arc. **PASS, and this is the strongest of the five**

Edition 08's declared thread is *the year each register's own record of itself stops*, met in Jamaica
(2021), Brazil (2023 under a 2026 modification date), Costa Rica (2022), Chile (Simce 2022) and Colombia.
**Panama is the sixth and it carries a mechanism none of the other five has:** not a record that stops,
but five current-looking figures that stop nowhere because they were never dated, in a channel a text
reader cannot see.

**It is also the first piece in this corpus whose finding is a property of an HTML attribute in somebody
else's register**, which is ruling #163 read from the outside after four of our own pieces met it from the
inside. *A publication that has published its own instrument's blindness is the one that can report the
same shape in a ministry without sneering at it.*

---

## The five corrections applied in-run

1. **#21, vintage.** A counter figure asserted as a present fact, repaired to the register's own statement
   with its missing date named. (Test 1.)
2. **The why-now moved into paragraph two**, attributed to a dated register event. (Test 3.)
3. **Two fetches became three**, because this cell made a third and the sentence had to say so.
4. **The zero is now proved to be an animation's first frame**, not an editorial choice: all five elements
   declare `data-from-value="0"`, `data-duration="2000"` and `data-delimiter=","`, checked at this cell.
   *The draft asserted that the zero is not a published quantity; the attribute says it in the register's
   own markup, and the stronger evidence was one fetch away.*
5. **Envelope.** The draft arrived at **1,365** prose words against a brief asking 1,000–1,300. Six
   paragraphs were condensed, none of them losing a figure or a qualifier, to **1,288**.

## The question raised and NOT settled

**The accessibility statement dated `diciembre 13, 2026` on all four HTML pages.** The draft reads it,
declines to use it, and says why: this desk cannot separate a stored date from one the server computed
when it answered, and every reading taken here falls inside a single Panamanian day, so the two hypotheses
predict the same bytes. **The decline is correct and the experiment that would settle it is cheap** — one
fetch taken after Panamanian midnight, which is 05:00 UTC. **This cell did not have that hour and says so
rather than guessing**; the Verifier at cell 6 may well have it, and if the date moves the register is
printing a clock, while if it holds it is printing a date.

*This is `qa_emitted_dates` limb 5's own reasoning pointed at somebody else's register: a clock-derived
date agrees with itself across any two readings taken in the same period, so no comparison of bytes can
test it — only a comparison taken across the boundary can.*

## What cell 4 inherits

The Arabic is **composed, not translated**, with its own section order. **One vocabulary cost is already
named and falls due at CELL 7, not at the flip:** `Panama: 'بنما'` must enter `web/src/lib/i18n-geo.ts`,
because `qa_geo_fields` reads SOURCE files and a held piece counts — the Jamaica row paid exactly this two
cells early and the Iraq row discovered its twin at the flip.

**The Spanish spans keep their diacritics in both channels and both editions.** The markup quotation is a
code span and must stay one in the Arabic; a Latin run inside an Arabic body keeps its own script's
conventions and carries its `lang`.
