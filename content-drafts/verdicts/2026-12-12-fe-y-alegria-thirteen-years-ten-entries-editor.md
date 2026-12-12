# Editor's verdict — cell 3

**Piece:** `2026-12-12-fe-y-alegria-thirteen-years-ten-entries` — *Thirteen years named, ten listed, and three you can read*
**Edition 09, row 1.** Brief: `content-drafts/briefs/2026-12-12-fe-y-alegria-thirteen-years-ten-entries-brief.md`
**Judged 2026-12-12 (Asia/Dubai) by the content run.**

## Verdict

**RETURN WITH ITEMS → THREE CORRECTIONS APPLIED IN-RUN → RE-VERIFIED PASS.**

Three defects were found, all three in the same place and all three with one cause: **a document the body
counts among its central three had no `sources[]` entry, and with nothing to contradict it the body
carried the wrong size for it.** All three are repaired in the draft and the repair is recorded in the
new annotation's own words.

The five tests are passed as corrected. The piece's spine was re-derived independently at this cell and
**every structural claim reproduced exactly.**

---

## What was re-derived at this cell, independently

Nothing was taken from the hand-off. The `Cifras` page saved at the research desk was re-parsed and the
grid counted from the markup:

| Claim in the body | Re-derived at this cell | Agrees |
|---|---|---|
| The grid holds exactly ten items | `<ul class="memorias-grid">` → **10** `<li>` | ☑ |
| Labels 2024, 2023, 2020, 2019, 2018, 2016, 2015, 2014, 2013, 2012 | identical, read off visible text | ☑ |
| 2017, 2021 and 2022 absent from the heading's range | absent | ☑ |
| Eight of the eleven are `issuu.com` addresses | **8 issuu, 2 pdf** in the grid, plus the `MEMORIA 2025` block = 11 | ☑ |
| `MEMORIA 2025` appears once, above the grid | **1** occurrence | ☑ |
| Three of the eleven answer with the document | 3 — 2025, 2024, 2023 | ☑ |
| The federation's account of **eight of thirteen** years is not in what its links return | 13 named = 8 issuu + 2 pdf + 3 absent | ☑ |
| Title 56 of 100, dek 191 of 200 | **56** and **191** | ☑ |
| Served body inside the 1,150-word envelope | **1,140** by this cell's counter | ☑ |
| Three paths among the eleven carry a three-digit year | `…019-espanol`, `…018-espanol`, `memoriaFIFYA025` = **3** | ☑ |

**The last row is the one worth naming**, because cell 2 deleted the sentence that carried it and claimed
the fact survived in the `MEMORIA 2025` annotation. It does, and the count it asserts there is right. *A
cut that preserves its own fact is the only kind of cut an envelope should buy.*

---

## Test 1 — Sourcing reality: **FAIL as submitted, PASS as corrected**

**Correction 1. A document the body counts among its three had no source entry.** The body says *three
answer with the report* and names the 2025, 2024 and 2023 documents. Cell 2's frontmatter cited the 2025
and the 2024 and **nothing at all for the 2023** — no status, no content type, no byte length recorded as
a fetch. A document claimed as read is a cited register.

Fetched at this cell: **http 200, `application/pdf`, 4,586,290 bytes**, at
`…/uploads/2024/12/30100348/memoria-FyA-web-2023-ES.pdf`. A ninth `sources[]` entry now carries it, and
the entry states in its own words why it exists.

**Correction 2. With no entry to contradict it, the body carried the wrong size.** The sentence read:

> The 2025 document is 33.8 megabytes of `application/pdf`; the 2024 is 8.4 megabytes of the same; so is
> the 2023.

*So is the 2023* carries the 2024 document's size onto a document **3.8 megabytes smaller**. Repaired to
*the 2025 document is 33.8 megabytes of `application/pdf`, the 2024 is 8.4 megabytes of it and the 2023
is 4.6*, which is one word shorter and names three figures where the original named two and implied a
third.

**The two defects are one defect.** A figure with no annotation behind it has nothing to be checked
against, and the only instrument in this pipeline that would have caught it — `qa_annotation_figures`,
which compares body quantities against the annotation block — reads a **served** body and this piece is
held. *The gate that would have found this is structurally blind to a piece at cell 3, so cell 3 is where
it had to be found.*

**Correction 3. Two quoted upload paths disagreed with the citation beside them.** The `Cifras`
annotation quoted the two newest items' paths as `/uploads/2025/15120856/…` and
`/uploads/2024/30100348/…`. The served paths carry a month segment: **`/uploads/2025/10/15120856/…`** and
**`/uploads/2024/12/30100348/…`** — and the first entry's own sibling `url:` field carried the month all
along, so **the annotation contradicted the URL printed four lines below it.** Both repaired.

This one matters more than its size suggests, because those two paths are **the evidence for the piece's
own note about method** — the thing that made 2023 look absent to a first instrument. The note's
substance is untouched: the year in each path is still one ahead of its label, 2025 over a 2024 report
and 2024 over a 2023 one. *A quotation defect inside the provenance for a self-correction is the one
place a reader has no second channel.*

**What test 1 otherwise finds, and it is the piece's strength:** eight leaned-on registers were read in
served text direct from this runner with no archive in the loop, every count in the body appears in the
annotation of the entry it came from, and **two figures the register offers are named in the annotation
as read and deliberately not used** — the people-reached figure and the national-funding share — with the
reason stated: tracing either would mean reading inside a report, and the reachability of those reports
is this piece's whole subject. *An annotation that records what it declined to print is doing more than
provenance; it is fencing the next desk.*

## Test 2 — Specificity: **PASS**

The piece is built out of counts that are each taken against their own population (#57): ten items in a
list, eleven links, three documents, eight `issuu` addresses, 3,055 and 3,061 characters of product
chrome, twenty-four entries in a chart, twenty-two national directors, seventeen `SJ` suffixes punctuated
nine ways with a comma and eight without, 1,512 characters where a statistic should be, zero accented
spellings against five unaccented.

**Three zeros carry a control query that had to succeed**, which is #163 honoured rather than cited:
`Directora` zero against `Director` **twenty-three** as a whole word on the same bytes; an href
containing `estadisticas` zero on the `Cifras` page against that page's own interior links; the accented
spellings zero against five unaccented. *A claim that a string does not occur is a claim about the reader
until a control proves the reader was looking.*

**The `/estadisticas` character count was held at this desk's own figure and that is correct.** The brief
told cell 2 to cut the section if the research desk's 1,672 could not be reproduced; cell 2 got **1,512**
by the same described method on the same 47,634 bytes and kept the section, printing its own figure with
its method named and recording the disagreement in the annotation. **That reads the brief's rule for what
it is** — a rule against printing an unreproducible claim, not a rule against a reproducible one that an
instrument counts differently. *The finding is not a character count: there is no statistic on the page,
and the breadcrumb says why.*

## Test 3 — Why-now: **PASS, and thinner than the piece's other tests**

The dated why-now is in the register: a block reading `MEMORIA 2025` sits above a heading that stops at
2024, so the newest report is published and the range naming the series has not moved. The body states it
without overclaiming — *a range ending in 2024 is not wrong about 2025; what it is, is a heading that
stopped moving while the thing above it kept moving.*

**It is recorded as the weakest of the five** because nothing in the register dates the heading, so the
piece cannot say how long it has been behind. It does not try to, which is why this is a pass. *A why-now
that rests on a thing's existence rather than on a thing's date is weaker and is still a why-now.*

## Test 4 — Dignity: **PASS, and it is the piece's best test**

Three refusals, each written as a refusal:

1. **It assigns gender to one person and declines for twenty-three.** The chart genders exactly one post
   — the masculine `Coordinador`, with `Coordinadora` at zero — and the piece says so, then says *a
   reader cannot learn from it which of the federation's national directors are women* and **does not
   supply what the register withholds** (#86 clause 1 as amended by #134).
2. **`SJ` is carried ungloss**, with the measurement behind the decision stated: the page printing it
   seventeen times never names the order, the two pages naming the order three times between them print
   the suffix zero times. The piece reports the federation's Jesuit promotion **only in the register's own
   words**, `promovido por la Compañía de Jesús`, and offers no commentary of any kind on the order, the
   Church or faith-based schooling — which is the edition's standing prohibition met exactly.
3. **It is fair to the service it is reporting on.** *The report is presumably behind that page, and a
   reader with a browser and patience may well reach it* — then narrows to what the bytes support. A
   piece whose finding is that eight links return chrome could easily have implied the documents are
   gone; this one says the opposite and still keeps its finding.

## Test 5 — Long arc: **PASS**

The subject is whether an organisation's own record can be reached from its own register, which is this
publication's standing question read on a non-state body for the first time in this edition. It sits
beside the Colombian calendars of a day earlier (a register whose documents carry no fonts), the Brunei
paragraph (a register whose two languages do not say the same thing), and the Kurdistan registers (one
ministry, three landing pages, three dates). **And it now has a direct sequel**: Edition 09's row 2,
commissioned at this run on the federation's Spanish member.

---

## The three calls cell 2 left open, decided here

Cell 2 declined three calls in writing and handed them up. All three are decided, and **one of them could
not have been decided at cell 2 at all.**

**1. The method note stays at the end.** Cell 2 asked whether it belongs inside the heading-and-list
section where the error happened. It does not. The note is about **this desk's instrument**, not about the
register, and a reader meeting it inside the finding is asked to hold a correction about Madār's probe
while still assembling the register's own shape. At the end it reads as what it is — a disclosure. *An
instrument confession placed among findings starts to read like one.*

**2. The Entreculturas line stays a single clause, and the reason arrived after cell 2 closed.** This run
commissioned **Edition 09 row 2 on that exact register** —
`2026-12-12-entreculturas-spanish-in-july-english-in-october` — and ruling 6 of its brief binds the two
rows not to report the same thing twice: **row 1 owns the federation's chart printing `Directora` zero
times over twenty-four people, and row 2 owns its Spanish member printing `Directora` four times in one
sentence.** A paragraph here would spend row 2's opening. *Cell 2 was right to decline this one: the
answer depended on a row that did not exist when it asked.*

**3. `level: K-12` is kept.** Cell 2 asked whether it is right for a movement whose register also
describes serving `personas adultas`. The schema's enum is `ECE | K-12 | Both` — there is no adult value
— and `Both` would assert an early-childhood claim this piece sources nowhere. **The field describes the
piece's subject, which is the federation's reporting, not its service population.** Keep `K-12`.

---

## Rails: confirmed, and cell 2's repair of cell 1 was right

Cell 1 named a **held** slug as a rail target — `2026-12-11-colombia-icfes-four-calendars-no-fonts`, Edition
08's row 8 — and cell 2 replaced it under the 2026-11-29 binding. **Re-derived from disk at this cell:**
all four targets are approved, each has room under the cap of six, and **not one is named by any of the
ten held rows**, so this row strands nothing:

| Target | Room | Inbound |
|---|---|---|
| `2026-09-01-sudan-cant-wait-to-learn` | 2 | 4 |
| `2026-07-06-morocco-ecoles-pionnieres` | 2 | 3 |
| `2026-07-07-chad-sudanese-refugee-schooling` | 2 | 4 |
| `2026-05-31-qatar-humanity-spark-strategy` | 2 | 4 |

**Cell 8 must re-derive this list on the day it flips** (the 2026-11-27 amendment) and must write **at
least one** reciprocal rail, or `qa_body_links`'s inbound limb reds the build on a piece with
`inbound == 0`.

**Note for cell 8, measured here:** row 2 of this edition rails at `sudan-cant-wait-to-learn`,
`chad-sudanese-refugee-schooling` and `qatar-humanity-spark-strategy` as well — three of this row's four.
Each has room 2, so **both rows can be served without contention**, but whichever flips second must
re-count rather than trust this table. *A rail cap is a property of the board on the day and not of a
piece.*

## Flip costs, confirmed from cell 2 rather than re-measured

- `Colombia` is in `COUNTRY_AR` — no geo entry owed.
- All three themes are in `THEME_AR` — `government-led programs`, `statistics`, `access`.
- **The countries named in the body are not put in geo fields**, deliberately and correctly: Spain,
  Paraguay, Madagascar and Venezuela have no entry in the display map, and *a finding does not go in a geo
  field.* **Row 2 of this edition owes `Spain: 'إسبانيا'` for a different reason** — it is filed under
  Spain — so that entry is coming to `i18n-geo.ts` from the sibling row regardless.

## Cells still owed

| Cell | Owed to |
|---|---|
| 4 — Arabic composition | any run |
| 5 — Arabic Editor's gate | any run |
| **6 — Verifier** | **a run that is neither cell 2's nor this one** (2026-09-06) |
| 7 — hero still + og card, and the #114 bill measured, paid and proved on a flags-flipped scratch tree | any run |
| 8 — the flag | **not before 2026-12-21**, the edition's window |

---

*Judged by the content run of 2026-12-12 (Asia/Dubai). Three corrections applied in-run and re-verified.
Cell 3 of eight.*
