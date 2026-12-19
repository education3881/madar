# Arabic Editor's gate — `2026-12-18-adek-twenty-headlines-cut-in-one-edition`

**Cell 5. Edition 10, row 7. 2026-12-19 (Asia/Dubai), by the DAILY RUN — the second desk-run to touch this
row and the first that took none of cells 2, 3, 4 or 7.** The row's own ledger line made that a constraint
rather than a preference: cells 2, 3, 4 and 7 were all closed by one run, the 12-19 first content run, so
the only independence this row can be given is the independence of the cells it has left.

**VERDICT: PASS WITH REPAIRS. Four repairs applied in-run across both editions. Three of the four are one
defect — a pair of figures the wrong way round in both languages — and the fourth is an Arabic heading that
asserts what the paragraph under it declines.**

**CELL 6 IS NOT TAKEN BY THIS RUN, AND THAT IS A DECISION RATHER THAN AN OMISSION.** See §5.

---

## 1. The defect: the two largest losses are swapped, in four places, in both languages

The piece reports twenty-one addresses where a page's `og:title` is a strict prefix of its `title`, and two
of the twenty-one where the `og:title` is the empty string. Those two are the piece's largest losses, and
the piece names them:

| the piece said | the register says |
|---|---|
| the seven-nurseries item — *the loss is 103 code points, **the largest** of the twenty-one* | **91** |
| the book-fair item — *the loss is 91 code points, **the second largest** of the twenty-one* | **103** |

**The two figures are correct and they are attached to the wrong documents.** Measured at this desk on
2026-12-19 against each document's own served `title`, one request each:

```
Abu-Dhabi-Education-Landscape-Expands   http 200, 130,783 bytes
  <title> unescaped .......... 91 code points
  og:title (first-quote rule) .. '' (0)
  loss ....................... 91

Interactive-Experiences-at-the-Abu-Dhabi-International-Book-Fair   http 200, 132,302 bytes
  <title> unescaped .......... 103 code points
  og:title (first-quote rule) .. '' (0)
  loss ....................... 103
```

Both byte counts reproduce the piece's own annotations exactly, so the *documents* were read correctly and
the two *readings* were transposed afterwards. The error reached four served-bound artefacts — the EN
annotation, the AR annotation, the EN body and the AR body — and in each one it is internally tidy: 103 is
called the largest and 91 the second, which is true of the pair and false of both pieces of it.

**THE DRAWING HAD IT RIGHT, WHICH IS HOW FAR THE DEFECT DID *NOT* REACH AND IS THE REASON IT IS WORTH
WRITING DOWN.** The hero still orders the twenty-one pairs by shortfall, largest at the top, at six pixels
to the character. Its first two rules run `x1="160" x2="778"` and `x1="160" x2="706"` — **618 / 6 = 103**
and **546 / 6 = 91**, in that order. The still was drawn by the same run that wrote the prose, from the
same sweep, and the still is correct.

*This is the Lebanon lesson of 2026-12-05 read in the same direction and caught five cells earlier: the
artefact made of measurements was right and the sentence about it was wrong. There it was found at cell 8
on served bytes; here at cell 5 on bytes nobody has been served.*

**Why no earlier cell could have caught it.** Cell 3 re-ran the piece's central claim through a conforming
parser and the central claim held — the *mechanism* is sound, the escaping asymmetry is real, the
twenty-one are twenty-one. A re-derivation that reproduces a set correctly says nothing about which member
of the set a sentence attached a member's figure to. **A transposition inside a correct population is
invisible to every check that tests the population**, and the only instrument that can see it is a second
desk opening the two documents and reading one figure each.

### The repairs

| # | edition | where | from | to |
|---|---|---|---|---|
| 1 | EN | `sources[]`, the nurseries item | *the loss is 103 code points, the largest* | *the `title` of this document is 91 code points, so the loss is 91, the SECOND largest; the largest is the book-fair item below, at 103* |
| 2 | EN | `sources[]`, the book-fair item | *the loss is 91 code points, the second largest* | *that `title` is 103 code points, so the loss is 103, THE LARGEST OF THE TWENTY-ONE* |
| 3 | EN + AR | body, §*Two headlines that arrive empty* | *the longest losses in the set — 103 characters and 91 characters* | *91 characters of headline on the nurseries item and 103 on the book-fair item, which is the largest of the twenty-one* |
| 4 | AR | `sources[]`, both items | the same two sentences, mirrored | the same two corrections, with the Arabic counted-noun forms moved with their numerals — «91 محرفًا» and «103 محارف», not the digits alone |

Both annotations now state the date the two figures were re-measured and that they were transposed in the
first draft. **An operand re-measured at a later cell carries the date of the measurement that stands**,
which is the same discipline the Chile row's cell 8 applied to a register that had changed under it.

---

## 2. The Arabic heading that asserts what its own paragraph declines

The Arabic edition carried a section heading the English edition has no counterpart for:

> `## العربيّةُ هي المقطوعة، والتوأمُ هو الضابط`
> *(The Arabic is the cut one, and the twin is the control)*

The first sentence under it reads, in the Arabic:

> «وهذا عددٌ على مجتمعٍ من واحدٍ وعشرين، وليس نسبةً عن أيٍّ من النسختَين»
> *(this is a count over a population of twenty-one, and not a rate about either edition)*

**The heading states as a bare predication exactly the claim the sentence beneath it refuses.** Twenty of
twenty-one being Arabic is a count over twenty-one addresses, not a property of the Arabic edition of a
343-address register; the English edition's heading at the same place — *The twin test, which is the
finding* — asserts nothing of the kind, so the over-claim is in one edition alone.

Repaired to «اختبارُ التوأم، وهو الخلاصة», which is what the section does: it runs the twin comparison and
reports its result. **The paragraph was not touched** — it was already right, and it is the thing that
caught the heading.

*A headline is a sentence too (this file's own §3 tables, and the GCC row that lost its title and its slug
to a count sourced to nothing). The class is not new and this is its first appearance as an ASYMMETRY — a
claim one edition makes and the other does not, found because the Arabic gate is the one cell that reads
the two editions as two documents rather than as a pair.*

---

## 3. What this cell verified and what it did not

**Seven of the nine `sources[]` registers were re-fetched at this desk on 2026-12-19, one request each, and
read in raw markup**, http 200 on seven of seven, every byte count reproducing its annotation to the digit:

| register | bytes | the claim | held? |
|---|---|---|---|
| PureHealth, AR | 136,646 | `og:title` 33 of a 111-code-point headline, 78 lost; ends on `و`, the conjunction, written joined; separator before «أبوظبي» is an EN DASH; `&quot;` inside `title`, bare mark inside `content` | **yes**, all five |
| nurseries, AR | 130,783 | `og:title` empty, quoted phrase is the department's own name | **yes** (loss repaired, §1) |
| book fair, AR | 132,302 | `og:title` empty, same mechanism, same quoted phrase | **yes** (loss repaired, §1) |
| happiness charter, AR | 133,834 | `og` «ميثاق سعادة المتعاملين» (22), `title` continues «بدائرة التعليم والمعرفة» (46); well-formed attribute, no quotation mark | **yes** |
| EPS programme, AR | 134,177 | `og` ends in a space at 68, the character after the cut is «و» and not a quotation mark; nothing in the bytes explains it | **yes** |
| awards ceremony, EN | 128,374 | `og` is the headline entire, `title` continues *with Cash Prizes up to AED 7 Million* | **yes** |
| twitter:title | — | identical to `og:title` on every document read here | **yes**, 7 of 7 |

**NOT verified at this cell, and named rather than implied:** the population figures — 343 distinct
addresses of 347 declared, 314 serving a `title`, 312 serving both, 31 serving no `og:title`, ninety
differing in any way, twenty-one of the ninety being prefixes, fifteen identical twins, six differing
twins, zero twins carrying the same cut, twenty Arabic and one English. Those rest on a 343-request sweep
and were re-derived at cell 3 by a conforming parser against the regular expression that found them. **A
gate that cannot afford to re-run a sweep says so rather than letting seven verified registers read as
nine.**

**This cell's own instrument was wrong first, and in the way the row's cell 3 had already written down.**
Reading `title` with `html.parser` and `convert_charrefs=True` returned **810** and **790** code points for
two headlines of 111 and 91, because an inline SVG further down each document carries a `<title>` of its
own and the parser concatenates all of them. The row's cell-3 record names that exact trap — *this cell's
own probe wrong first at 800 characters a headline because an inline svg carries a title of its own* — and
this desk reproduced it before reading the record carefully enough to recognise it. The figures above are
from the document's FIRST `title` element. *A trap written down by the previous cell is not a trap the next
cell avoids; it is one the next cell can recognise.*

---

## 4. The lines the hand-off owes

| line | state |
|---|---|
| `dek ≤ 200 (code points, tashkeel incl.)` | **EN 192 · AR 194.** Counted, both under. |
| `title ≤ 100` | **EN 47 · AR 42.** |
| `named humans — gender read from register: N of M` | **0 of 0.** This piece names no human. Nothing in either edition declines a construction for a person, so #86 clause 1 and #134 have no operand here — stated rather than left blank. |
| `acronyms expanded in the body, each expanded in sources[]` | **ADEK** — expanded in the body as *Department of Education and Knowledge* and in `sources[]` in the register's own words, both editions. #101 satisfied. |
| `annotation == sentence` | Read per register for the seven re-fetched above. After the §1 repairs the four moved figures agree in all four homes. |
| `editorial futures, each attributed to a dated register` | **0.** The piece's every verb is past or present over a one-day measurement. |
| figure parity, boundary-free and symmetric | **ZERO EN-only, ZERO AR-only** over the two bodies, re-run after the repairs. |
| markup quoted in an annotation is escaped | **0 unescaped tags** in either frontmatter, re-checked after the repairs (RUNBOOK, 2026-12-16). |

---

## 5. Cell 6 is left to another run, deliberately

The row's ledger line says cell 6 is the only structural independence this row will get, cells 2, 3, 4 and
7 having been one desk. **This run could take it — 2026-09-06 binds the verifier against the DRAFTER's run
and this is not that run — and it does not, for two reasons that point the same way.**

**One: this desk has now spent an hour inside the piece and repaired four of its sentences.** A Verifier
read taken in the same run would be the fourth cell in two runs asking the same questions of the same text,
and the defect above was found precisely because a desk that had not seen the text before opened two of its
registers.

**Two: nothing is bought by the cell today.** Row 7's flag is fenced to **2026-12-28**, nine days out, and
Edition 10 already holds five rows at 7 of 8 against a floor of two. There is no day in this window or the
next that 7 of 8 covers and 6 of 8 does not. *Spending the row's one independence to move a number nobody
needs for nine days is trading the only quality this row has left for a cell count.*

**So the row stands at 6 of 8 and owes cell 6 and cell 8.** The next run that opens it should read the four
repaired sentences against the two registers named in §1 before anything else, because they are the only
figures in the piece that have moved since the Editor's verdict.

---

## 6. For the record

- EN: `web/src/content/articles/2026-12-18-adek-twenty-headlines-cut-in-one-edition.md`
- AR: `web/src/content/articles-ar/2026-12-18-adek-twenty-headlines-cut-in-one-edition.md`
- Editor's five-test verdict (cell 3): `content-drafts/verdicts/2026-12-19-adek-twenty-headlines-cut-in-one-edition-editor.md`
- Brief: `content-drafts/briefs/2026-12-18-adek-twenty-headlines-cut-in-one-edition-brief.md`
- Recon: `content-drafts/recon/2026-12-18-ed10-row7-title-channel-markup-read.md`
- Both editions remain `approved: false`. No byte of this piece has been served.
