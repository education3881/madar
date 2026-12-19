# Edition 10, row 8 — cell 2: the 343-address sweep, re-run with this cell's own instrument

**`2026-12-19-adek-one-address-for-two-editions`. 2026-12-19 (Asia/Dubai), by the DAILY RUN — a different
run from cell 1, which was the first content run of the same Dubai day.**

The row's own ledger line fences this cell: **`CELL 2 OWES THE 343 SWEEP BEFORE IT MAY WRITE A NUMBER`**,
and ruling 1 of its brief forbids carrying any figure the brief inherited. *This is not ceremony — row 7's
five headline figures were all provisional and all five moved when its sweep was re-run with an extractor
that could not truncate, and the contamination ran in both directions.*

**So the sweep was run again from the index down: one request to `sitemap.xml`, one request to each address
it declares, a fresh parser, nothing carried.**

---

## 1. The index, re-derived

```
https://www.adek.gov.ae/sitemap.xml      http 200, 193,378 bytes
  <loc> entries declared ............... 347
  distinct addresses ................... 343
  declared more than once .............. 4   (two news items, each in both editions)
```

**Byte-identical in length to row 7's reading and identical in both counts.** The four duplicates are the
two items row 7's annotation names — `Khotwa-Opens-Registration-for-Second-Intake-Bound-for-Overseas-Studies`
and `Abu-Dhabi-Private-Schools-Welcome-Return-of-Students-as-the-new-Academic-Year-Begins` — each declared
twice under `/en` and twice under `/ar-AE`, which is where the surplus of four comes from.

### The one figure that did NOT reproduce, and it is a defect in a sibling row

| quantity | this sweep |
|---|---|
| **DECLARED** entries, 347: `/en` / `/ar-AE` | **174 / 173** |
| **DISTINCT** addresses, 343: `/en` / `/ar-AE` | **172 / 171** |

**Row 7's `sources[]` entry, in both editions, read *343 DISTINCT addresses, 174 under /en and 173 under
/ar-AE* — and 174 + 173 is 347, not 343.** The two numbers are correct and they are a split of the wrong
total; the duplicates are two per edition, so the distinct split is two lower on each side. Repaired in both
editions of row 7 in the same commit as this file, by stating both splits with their own totals.

**Where it was caught is the part worth recording.** Row 7's Arabic gate, closed by this same run two hours
earlier, declined to re-verify the population figures and **said so in writing** — *a gate that cannot
afford to re-run a sweep says so rather than letting seven verified registers read as nine.* This cell is
the sweep that gate could not afford, and it found one of the figures named in that list wrong. *A named
limitation is not a weaker verdict; it is the thing that tells the next cell what to open first.*

---

## 2. The population, swept once each

```
addresses swept .............................. 343
http 200 ..................................... 343  of 343   (no other status at all)
serving an og:url ............................ 312
serving NO og:url ............................  31
og:url EQUAL to the address fetched .......... ZERO of 312
og:url dropping the language prefix .......... 312  of 312
og:url containing a SPACE .................... 300  of 312
```

**All four inherited figures reproduce exactly** — 312, zero, 312 and 300 — with a fresh instrument, a
fresh capture and a different run. Ruling 1 is discharged and the brief is not wrong.

### The twelve without a space, which are the finding at its clearest

```
https://www.adek.gov.ae/            https://www.adek.gov.ae/About/About-Us
https://www.adek.gov.ae/404         https://www.adek.gov.ae/Get-In-Touch
https://www.adek.gov.ae/502         https://www.adek.gov.ae/Sitemap
```

**Six values, each served by TWO addresses** — the `/en` page and the `/ar-AE` page of the same page. These
are the twelve of the 312 whose path has no hyphen to render as a space, so what is left is the bare
identity claim with nothing else wrong with it.

### The thirty-one set aside are a class, not a scatter

The 31 serving no `og:url` are **16 `/en` and 15 `/ar-AE`**, and **only 2 of the 31 serve a `<title>` at
all.** The rest answer http 200 with **16,042 to 16,053 bytes** — `/500`, `/Media-Centre/Public-Holidays`,
`/Public-Holidays/Eid-Al-Adha`, `/Public-Holidays/Eid-Al-Fitr` and their siblings — shells the index
declares and the register does not fill. *Row 7 counted them and set them aside, correctly, because a page
with one headline cannot disagree with itself. This cell can say more: they are mostly not pages.*

---

## 3. Ruling 2 discharged — the absence is now 343 documents, with its controls

The row's ruling 2 says **the absence is TWO DOCUMENTS until it is 343**, and every document's row must
carry the control.

| | result |
|---|---|
| documents serving a `rel="canonical"` link | **0 of 343** |
| documents serving ANY `hreflang` attribute | **0 of 343** |
| **CONTROL** — documents serving a `<title>` | **314 of 343** |
| **CONTROL** — documents serving an `og:title` | **312 of 343** |
| **CONTROL** — `<link>` elements seen | **46,216**, min 0 and max **137** in one document |

**The instrument sees the element kind and the property kind it reports absent.** It found 46,216 `<link>`
elements and no `rel="canonical"` among them; it found 312 `og:*` properties and no `hreflang` anywhere.
*#163 in the direction that costs something: an instrument's silence is not evidence unless the instrument
has been shown to speak.*

**So the piece's central sentence is now a claim about the population: `og:url` is the only channel on which
these 343 pages state their own address, and what it states is that the Arabic page and the English page are
ONE page, at an address that is neither of them.**

---

## 4. The twin test over the population, which cell 2 adds

Row 7's twin test compares two headlines. This row's twin test compares two **addresses**, and it had only
ever been run on one pair.

```
twin pairs in the index .................................. 156
pairs covering ........................................... 312 of 312 og:url-serving addresses
pairs whose two editions serve the SAME og:url ........... 156
pairs whose two editions DIFFER .......................... ZERO
```

**One hundred and fifty-six pairs, no exceptions in either direction.** The identity is not a property of
`/About/About-Us`; it is a property of every page in the index that declares an address at all.

### This cell's own instrument was wrong first, and looking caught it

The first run of the pair-matcher returned **155 pairs and two unpaired addresses**, and the two were
`https://www.adek.gov.ae/en` and `https://www.adek.gov.ae/ar-AE` — **the two edition home pages.** The
matcher keyed a twin by replacing `/en/` or `/ar-AE/` mid-path, and on those two the prefix is the whole
path, so it could not pair them. They are a pair, and they are **the sharpest instance in the set**: the two
language home pages of the register both declare `https://www.adek.gov.ae/`, which is neither of them.

*An instrument that reports two exceptions is reporting on itself until somebody opens the two. Ruling 3
recorded cell 1's 404 as a desk error rather than a register finding; this is cell 2's, in the same
spirit — and unlike cell 1's it changed a published number, 155 to 156, before any draft existed.*

---

## 5. What cell 2 did NOT settle, handed forward by name

- **Ruling 9, independence from row 7, is still cell 3's and is still a PARK condition.** Nothing in this
  sweep touches a headline, which is one half of the test; the other half — *strike every sentence that
  mentions a headline and see whether what is left is still a piece* — can only be applied to a draft.
- **Ruling 4 is untested here because there is nothing to test:** this sweep makes no statement about what
  any consumer does with these channels, and none is derivable from it.
- **The 31 shells were characterised and not explained.** Why the index declares an address the register
  serves as a 16 KB shell is not in these bytes and this cell does not guess.
- **No figure here is about a student, a school, a teacher or a sum of money**, and the register's own
  `og:url` strings are quoted exactly as served, spaces included.

**Raw capture:** 343 documents, one request each, http 200 on 343, fetched at this desk on 2026-12-19
between 11:1x and 11:2x UTC (15:1x Dubai) with a declared research user agent. Per-address rows retained for
the run only; every figure above is reproducible from the index in one pass.

---

## 6. This cell is a PRECONDITION and not cell 2, and the ledger said so wrong first

**The row's flag column read `OWES CELLS 2 TO 8, AND CELL 2 OWES THE 343 SWEEP BEFORE IT MAY WRITE A
NUMBER`, and cell 2 of this gate is the EN DRAFT.** This sweep is what that fence demanded; it is not the
cell. The first version of the ledger line written by this run read **`2 of 8 — CELL 2 CLOSED`** and was
corrected inside the same run. *A run that discharges a precondition and books the cell has given itself a
number it did not earn, and the error is easy precisely because the fence was written into the FLAG column
rather than into the cell it guards.*

**And the draft was not then written, for the row's own ruling 9 rather than for the clock.** That ruling
makes independence from row 7 a condition: the two share a register, a sweep, a date and a desk, and they
may not share a sentence. This run closed row 7's cell 5 two hours earlier and repaired four of its
sentences. **Row 7's prose is the one thing this desk cannot unread**, so a draft written here would be
written in the worst available condition for the test cell 3 must apply.

*The figures are now this row's own and the sentences are still unwritten, which is the right way round.*
