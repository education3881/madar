# Arabic Editor's gate — `2026-12-05-hong-kong-enrolment-one-level-crosses` · cell 5 · 2026-12-05

**Arabic Editor · 2026-12-05 (daily run) · RESULT: APPROVED, with SIX REPAIRS to the Arabic body and
ONE AMENDMENT TO BOTH ANNOTATIONS, all applied in this run.**

Composed at cell 4 by the morning content run. **This gate is a different run from the drafter and from
the composer**, so the independence the 2026-09-06 rule demands of cell 6 is also available here, and it
was spent: the spine was re-derived from the register a third time and the quotation test was re-run on a
corpus built from scratch rather than re-read from cell 4's note.

---

## 0. The register, re-opened and re-digested at a second desk

| File | http | bytes | sha256 against the annotation's own claim |
|---|---|---|---|
| `enrol-by-level-sex_EN.xlsx` | 200 | 15,311 | `3f750abc…061f` — **REPRODUCED to the digit** |
| `enrol-by-level.xlsx` | 200 | 13,772 | `a196f838…2d9d` — **REPRODUCED to the digit** |
| `https://www.edb.gov.hk/en/` | 200 | **344,710** | `55804f5a…4132` — **DOES NOT REPRODUCE.** See §3 |

## 1. The spine, derived a THIRD way

Cell 2 walked the worksheet by rows. Cell 3 threw the row logic away and read cells by reference with
arithmetic row offsets. **This pass parsed the sheet into a reference-keyed grid with `ElementTree` under
the worksheet namespace, joined the shared-string runs with NO separator, and printed all 76 populated
rows in full before any claim was tested** — so every figure in both bodies was checked against a printed
grid rather than against a query.

| Claim | Cell 2 | Cell 3 | **This gate** |
|---|---|---|---|
| School-level pairs, male > female | 51 of 51 | 51 of 51 | **51 of 51, exceptions: none** |
| Post-secondary pairs, female > male | 14 of 14 | 14 of 14 | **14 of 14, exceptions: none** |
| Widest / narrowest / current gap | +12.3 / +3.4 / +9.2 | same | **+12.3 (2013/14) / +3.4 (2020/21) / +9.2** |
| `N.A.` cells at post-secondary | 3 years | 6 cells | **6 cells, 2009/10–2011/12** |
| Gap widened in each year since the low | — | — | **5 of 5, monotonic: 4.0, 4.7, 6.0, 8.0, 9.2** |
| Pre-primary rose in each of six years to 2015/16 | asserted | — | **6 of 6 intervals positive** |
| Pre-primary fell in 9 of 10 since, rise 0.1 in 2019/20 | repaired at cell 3 | — | **confirmed, 9 falls, one +0.1** |
| Secondary's three rises on the way down | repaired at cell 3 | — | **confirmed: +0.1, +1.2, +0.9** |
| 26.7 below its first year · 146.9 below 2009/10 | asserted | — | **both exact** |
| 36.4 jump, no other interval above 24.5 | asserted | — | **confirmed; ranked 36.4, 24.5, 21.2, −10.4** |
| Third consecutive year below 2009/10 at pre-primary | added at cell 3 | — | **exactly three: 138.3, 127.7, 115.3 against 142.0** |

**Three methods, one answer, and the third method's own printed grid is in the run log.** The partition
holds and the Editor's two monotonicity repairs were correct.

## 2. The quotation test, re-run on a corpus built here

Every Latin-bearing guillemet span in the Arabic and every double-quoted span in the English body was
matched against a corpus assembled in this run from the two workbooks' shared strings, their relationship
parts and the front page's extracted text.

- **Arabic: 39 Latin-bearing spans, 32 byte-exact, 7 reproducing only after whitespace folding, ZERO
  missing.** The seven folds are markdown line wraps in the source file, which the renderer collapses by
  specification, plus the register's own double space that cell 4 declared unrepairable. Both are the
  declared floor and not defects.
- **English body: 13 double-quoted spans, 5 byte-exact, 8 folded, ZERO missing.**
- **The non-breaking space cell 4 repaired is on disk in both editions** — `please click`+U+00A0+`here.`,
  two occurrences in each file, body and annotation — and it matches the register byte for byte.
- **Zero Arabic-script spans sit inside quotation marks**, so standing-queue item 173's class — a house
  tashkeel habit crossing into a quotation — **cannot arise in this piece at all**, and the gate says so
  by count rather than by inspection: 15 body guillemet spans, 0 containing Arabic script, 0 containing a
  tashkeel mark.

**AND THE INSTRUMENT'S FIRST READING REPORTED ONE MISS THAT WAS ITS OWN.** `«English version»` — the
workbook's worksheet name — was reported absent from the register, because a corpus built from
`sharedStrings.xml` does not contain `xl/workbook.xml`, where a sheet's NAME lives. *A quotation test
scoped to a workbook's strings cannot see the name of the sheet those strings are in. That is #163's
family for the fourth time on this one piece, and the fourth time the instrument was this operation's
own.* Corpus extended, re-run, zero misses.

## 3. THE AMENDMENT TO BOTH ANNOTATIONS, AND IT IS THE DAY'S SHARPEST FINDING

### 3a. A digest that does not reproduce, beside two that do, in one annotation block

The front page's declared `sha256 72b102b9…` **does not reproduce**. Re-fetched from this runner at 17:36
Dubai time the same URL answers 200 with **344,710 bytes** and `55804f5a…4132`.

**So three readings have returned three byte figures — 55,075 on 12-04, 344,089 this morning, 344,710 this
evening — and the cause was measured rather than guessed: three consecutive fetches inside this run
returned ONE identical digest.** The page's bytes move between readings and not between fetches, and the
page carries a *What's New* listing that explains it.

The annotation already declared the BYTE FIGURE as this reading's own. It did not extend that disclosure
to the **digest**, and in this publication's conventions a `sha256` reads as a handle a reader can
re-check. **Beside it, in the same block, two digests that DO reproduce exactly** — both workbooks, at a
second desk, hours later. *One word, `sha256`, was doing two different jobs three source entries apart:
for a static file it is a verification handle, and for a page with a news listing it is the record of one
fetch. Both editions now say which is which.* Ruling #112's subject arrived from the other side: that
ruling asks whether the document we cited is still the document somebody serves; this asks whether the
token we published was ever a token anybody could use.

### 3b. A GENDER DETERMINATION NEITHER EDITION DECLARED — and the English annotation makes it too

Ruling #86 binds the Arabic composer to read a named human's gender **off the register's own pronoun or
gendered title, never off the name**, and where no register carries it, to write the determination down in
the annotation as this edition's own, with its date.

**No Education Bureau register read today carries it.** Measured:

- the front page prints exactly `Dr Choi Yuk-lin, JP` and `Secretary for Education` — `Dr` and `JP` are
  not gendered;
- the Bureau's own **welcome page** (`/en/about-edb/info/welcome/index.html`, 200, 279,305 bytes) prints
  the identical pair twice and **zero instances of `Ms`, `Mrs`, `Miss`, `she` or `her`**, counted;
- the Bureau's **index of the Secretary's own speeches** (`/press/speeches/sed/index.html`, 200, 275,883
  bytes) names **nobody at all** — zero occurrences of `Choi` — which is the China recon's *front pages
  are shells* finding at a fourth address.

The Arabic body carries «الدكتورة» and «أمينةً للتعليم», both feminine, and Arabic has no neutral
agreement for a role noun, so the construction **cannot be declined**. That is #101 exactly: a question
one edition is FORCED to answer.

**AND THE ENGLISH EDITION ANSWERS IT TOO, WITHOUT BEING FORCED AND WITHOUT SAYING SO.** Its body names her
as the register does, with no gendered construction — and its own **annotation** reads *NO VIEW … IS
ATTRIBUTED TO **HER***. *The English escape was taken in the body and surrendered in the annotation, which
is the 2026-11-30 Uruguay lesson in a new costume: a discipline that holds in the body and lapses in the
annotation is the same rule with one channel exempted by habit.* #86's own count — the Arabic edition
gendering 24 of 43 named humans against the English edition's 5 — was taken over bodies. **One of this
piece's two editions would have been in that count and the other in neither, and both made the same
unsourced determination.**

Both annotations now declare the determination as this desk's, dated 2026-12-05, with the three registers
and their silence named. Neither pretends to have read it.

---

## 4. The six repairs to the Arabic body

### Repair 1 — THE FILE'S OWN MARK WAS NAMED AS A DIFFERENT CHARACTER

The Arabic read «والشُّرطةُ المائلةُ علامتُه لِـ«Provisional figures.»» — *and the OBLIQUE STROKE is its
mark for provisional figures*. **The register's mark is `#`.** Its own key cell, row 68 column B, holds
`#` against `Provisional figures.`; `*` sits in row 69 against `Revised figures.`; the slash occurs in
that file only inside `school/academic` and the year labels.

**The English edition says *the hash* and is correct.** The Arabic named a character the file does not use
as a mark — and the Arabic body prints the glyph nowhere, so the description was the only place an Arabic
reader could learn what the mark is. Repaired to quote the register's own two key cells, **«*» and «#»**,
which is cheaper than any rendering and cannot be wrong. *A mark is a byte the register serves; quote it
rather than describe it.*

### Repair 2 — ONE RISE REPORTED WHERE THE REGISTER AND THE ENGLISH BOTH HAVE TWO

The why-now paragraph read «أكبرُ المستويين ارتفاعًا تَسِمه الهيئةُ» — a superlative over a dual, which in
Arabic names **the elder OF the two levels**, one of them, with a singular rise and a singular pronoun.
The English says *the two oldest levels post rises*. **The register has two: secondary 353.3 → 361.4# and
post-secondary 330.2 → 354.7#, both marked provisional in all three of their rows.**

Repaired to «المستويان الأخيران — الثانويُّ وما بعد المدرسة — ارتفاعين … بأنّهما مؤقّتان», which names
them. *An Arabic superlative over a dual is a singular, and the construction that looked like a faithful
compression of the English was an undercount of the register.*

### Repair 3 — the provisional mark did not travel in the sentence that reported the rise

The brief's guardrail is explicit: *any sentence reporting the rise says the figure is provisional, in the
same sentence.* The Arabic reported 361.4 and 354.7 bare and carried the provisional statement in a
separate sentence afterwards. Both now carry the file's `#` and say so in their own clause. **The English
table marks both inline; the Arabic, having turned the tables into prose, had no cell to carry the mark
and lost it** — which is the cost of that composition decision, paid here rather than at the gate.

### Repair 4 — numeral gender

«وإحدى عشرةَ بايتًا» → «وأحدَ عشرَ بايتًا». `بايت` is masculine; the feminine form of the compound
numeral disagreed with its own counted noun. The value, 15,311, is right.

### Repair 5 — demonstrative agreement

«تلت تلك الحدَّ الأدنى» → «تلت ذلك الحدَّ الأدنى».

### Repair 6 — a register term rendered into something an Arabic reader cannot place

«الدرجاتَ المشاركةَ» for the note's `associate degree or equivalent` reads as *participating degrees*;
`مشارك` carries the academic sense of *associate* only in a rank of teaching staff. Repaired to «الدرجاتِ
الجامعيّةَ المتوسّطة» **with the register's own English beside it in quotation marks**, which is what the
composition note already promised for the file's labels.

---

## 5. The hand-off lines, each MEASURED rather than read

| Line the hand-off cannot reach the Editor without | Result |
|---|---|
| `dek ≤ 200 code points (tashkeel incl.)` | **EN 188, AR 172** — `len()` printed, both editions, after the repairs |
| `title ≤ 100` | **EN 44, AR 40** |
| `annotation == sentence` | every quoted span re-matched against the register's served bytes; **0 misses in either edition** |
| `acronyms expanded in the body, each expanded in sources[]` | **DAE and DYJ in both bodies, both expanded in the register's own quoted note; `JP` kept as the register prints it and expanded nowhere, which #101 permits** |
| `named humans — gender read from register: N of M` | **0 of 1**, and the determination is now declared in both annotations with its date (§3b) |
| `editorial futures, each attributed to a dated register` | **EN 1, AR 0** — and the one is *"the register will only support fourteen"*, a modal of capability with no date and no event, outside #117's scope |
| figure parity across the pair | **AR numerals ⊂ EN numerals, with ZERO in AR and not EN.** The 47 EN-only values are exactly the fourteen-row table the Arabic turned into prose, and the Arabic body tells the reader in its own text that the annotation holds all fourteen pairs (#42 satisfied by declaration) |
| `related:` names SHIPPED slugs only | **6 of 6 shipped and approved**, measured on disk |

## 6. Rail arithmetic, re-measured at this cell because the board has no margin elsewhere

Counted over both editions, identical in EN and AR:

| Target in this piece's `related:` | rails | room |
|---|---|---|
| `2026-12-02-gcc-three-ministries-none-of-eleven-tables` | 5 | **1** |
| `2026-07-16-australia-naplan-reset` | 3 | **3** |
| `2026-07-07-chile-simce-return` | 2 | **4** |
| `2026-05-28-ghana-cbe-curriculum` | 3 | **3** |
| `2026-11-27-thailand-pisa-2025-fourth-list` | 6 | 0 |
| `2026-11-26-pisa-2025-three-lists-of-risers` | 6 | 0 |

**ELEVEN permissible reciprocal rails across four targets**, against Malaysia's one and Palestine's one.
The Editor's verdict named three and missed the GCC piece's remaining slot. *This row has margin because
cell 1 did the arithmetic before the drafting; the two Edition 06 rows with none were commissioned into a
corpus already at the cap.*

---

## Verdict

**APPROVED.** Six repairs to the Arabic body and one amendment to both annotations, all applied in this
run. The row stands at **5 of 8** and goes to cell 6.

**Handed forward to cell 6:** the spine now has three independent derivations and the Editor's third
route — the register's own published totals against its sex rows — is the one still unspent. The flip
bill is unmeasured; measure it here and pay it at cell 7, which is five for five.
